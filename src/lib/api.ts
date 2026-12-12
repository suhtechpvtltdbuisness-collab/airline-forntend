/**
 * Minimal client for the TwoPay backend. Every success response is
 * { success, message, data, meta }; every failure carries { error: { code, message, details } }.
 * Access tokens live in memory only; the refresh token is an httpOnly cookie.
 * Customers, partners and admins are separate audiences, each with its own client and token.
 */
const BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "/api/v1";

export class ApiError extends Error {
  status: number;
  code: string;
  details?: unknown;
  constructor(
    status: number,
    code: string,
    message: string,
    details?: unknown,
  ) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export interface Page {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
export interface Result<T> {
  data: T;
  meta: Page | null;
}
interface Options {
  method?: string;
  body?: unknown;
  auth?: boolean;
}

async function send(
  path: string,
  method: string,
  body?: unknown,
  token?: string | null,
): Promise<{ data: unknown; meta: Page | null }> {
  let response: Response;
  try {
    response = await fetch(BASE + path, {
      method,
      credentials: "include",
      headers: {
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(
      0,
      "NETWORK_ERROR",
      "Cannot reach the server. Check your connection and try again.",
    );
  }
  const json = await response.json().catch(() => null);
  if (!response.ok) {
    const error = json?.error;
    const detail =
      Array.isArray(error?.details) && error.details[0]?.message
        ? ` (${error.details.map((d: { field?: string; message: string }) => d.message).join("; ")})`
        : "";
    throw new ApiError(
      response.status,
      error?.code ?? "UNKNOWN_ERROR",
      (json?.message ??
        error?.message ??
        "Something went wrong. Please try again.") + detail,
      error?.details,
    );
  }
  return { data: json?.data, meta: json?.meta ?? null };
}

/**
 * Without a browser Origin the backend returns the refresh token in the response body instead of an
 * httpOnly cookie (this is what happens behind the dev proxy). Keep it in web storage in that case.
 */
function createClientStorage(key: string, storage: Storage) {
  const safe = <T>(action: () => T): T | null => {
    try {
      return action();
    } catch {
      return null;
    }
  };
  return {
    get: () => safe(() => storage.getItem(key)),
    set: (value: string) => safe(() => storage.setItem(key, value)),
    clear: () => safe(() => storage.removeItem(key)),
  };
}

export function createClient(prefix: string, storage: Storage = localStorage) {
  let token: string | null = null;
  const store = createClientStorage(`t2p.refresh.${prefix}`, storage);
  const remember = (data: unknown) => {
    const next = (data as { refreshToken?: unknown } | null)?.refreshToken;
    if (typeof next === "string") store.set(next);
  };
  // Refresh tokens are single-use, so concurrent refreshes must share one request.
  let refreshing: Promise<string> | null = null;

  const refresh = () => {
    const saved = store.get();
    refreshing ??= send(
      `${prefix}/auth/refresh-token`,
      "POST",
      saved ? { refreshToken: saved } : {},
    )
      .then((res) => {
        remember(res.data);
        token = (res.data as { accessToken: string }).accessToken;
        return token;
      })
      .catch((error) => {
        if (error instanceof ApiError && error.status === 401) store.clear();
        throw error;
      })
      .finally(() => {
        refreshing = null;
      });
    return refreshing;
  };

  async function full<T>(
    path: string,
    { method = "GET", body, auth = false }: Options = {},
  ): Promise<Result<T>> {
    const sendBody =
      path.endsWith("/auth/logout") &&
      !(body as { refreshToken?: string } | undefined)?.refreshToken &&
      store.get()
        ? { ...(body as object), refreshToken: store.get() }
        : body;
    if (!auth) {
      const res = (await send(path, method, sendBody)) as Result<T>;
      remember(res.data);
      return res;
    }
    try {
      return (await send(path, method, sendBody, token)) as Result<T>;
    } catch (error) {
      if (
        !(error instanceof ApiError) ||
        error.status !== 401 ||
        error.code === "SESSION_REVOKED"
      )
        throw error;
      return (await send(path, method, sendBody, await refresh())) as Result<T>;
    }
  }

  return {
    refresh,
    setToken: (value: string | null) => {
      token = value;
      if (!value) store.clear();
    },
    full,
    call: async <T>(path: string, options?: Options) =>
      (await full<T>(path, options)).data,
  };
}

export const customerClient = createClient("/b2c");
export const adminClient = createClient("/admin", sessionStorage);
export const partnerClient = createClient("/b2b");

/** Joins non-empty params into a query string. */
export const query = (params: Record<string, string | number | undefined>) => {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params))
    if (value !== undefined && value !== "") search.set(key, String(value));
  const text = search.toString();
  return text ? `?${text}` : "";
};

export const errorText = (error: unknown) =>
  error instanceof ApiError
    ? error.message
    : "Something went wrong. Please try again.";
