import { Link } from '@tanstack/react-router'

export function Brand() {
  return (
    <Link className="brand" to="/" aria-label="SightFlow home">
      <svg viewBox="0 0 33 24" width="33" height="24" fill="none" stroke="currentColor" strokeWidth="3.6" aria-hidden="true"><circle cx="11.8" cy="12" r="9.6" /><circle cx="21.2" cy="12" r="9.6" /></svg>
      <span>SightFlow</span>
    </Link>
  )
}
