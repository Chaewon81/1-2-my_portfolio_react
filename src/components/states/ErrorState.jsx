export function ErrorState({ message, onRetry }) {
  return <section className="info-panel" role="alert"><p>{message}</p>{onRetry && <button className="button button-quiet" onClick={onRetry}>Try again</button>}</section>
}
