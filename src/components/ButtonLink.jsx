import { Link } from 'react-router-dom'

export function ButtonLink({ to, children, variant = 'primary' }) {
  return <Link className={`button button-${variant}`} to={to}>{children}</Link>
}
