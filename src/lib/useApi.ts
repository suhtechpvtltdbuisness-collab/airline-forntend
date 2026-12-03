import { useCallback, useEffect, useState } from 'react'
import { customerClient, errorText } from './api'

/** Loads a B2C GET endpoint. `data` stays null until it arrives, or if the request fails. */
export function useApi<T>(path: string, auth = false) {
  const [state, setState] = useState<{ path: string; data: T | null; error: string }>({ path, data: null, error: '' })
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let cancelled = false
    customerClient.call<T>(path, { auth })
      .then((data) => { if (!cancelled) setState({ path, data, error: '' }) })
      .catch((error) => { if (!cancelled) setState({ path, data: null, error: errorText(error) }) })
    return () => { cancelled = true }
  }, [path, auth, version])

  const reload = useCallback(() => setVersion((v) => v + 1), [])
  const current = state.path === path
  return { data: current ? state.data : null, error: current ? state.error : '', reload }
}
