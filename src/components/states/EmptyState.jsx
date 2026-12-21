export function EmptyState({ title, message }) {
  return <section className="empty-state" aria-live="polite"><h3>{title}</h3><p>{message}</p></section>
}
