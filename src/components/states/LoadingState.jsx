export function LoadingState({ message = 'Loading…' }) {
  return <p className="info-panel" role="status">{message}</p>
}
