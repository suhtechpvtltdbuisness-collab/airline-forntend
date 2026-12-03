/** Says plainly whether a screen is showing live data. */
export default function LiveStatus({ error, loading, sample }: { error: string; loading?: boolean; sample?: boolean }) {
  if (loading) return <p role="status" className="text-sm font-semibold text-muted">Loading live data…</p>
  if (!error) return null
  return <p role="alert" className="text-sm font-semibold text-red-600">Live service: {error}{sample && ' Showing sample options instead.'}</p>
}
