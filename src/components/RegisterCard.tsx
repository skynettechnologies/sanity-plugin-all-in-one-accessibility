/**
 * Shown for a website that is not registered yet: which details are sent to Skynet
 * Technologies to create its free widget. They are sent only after the button is clicked.
 */

import {AIOA_PRIVACY_URL} from '../config'

export interface RegisterCardProps {
  domain: string
  /** The name and email that are sent (registrationDetails in ../api) */
  name: string
  email: string
  busy: boolean
  onRegister: () => void
}

export function RegisterCard({domain, name, email, busy, onRegister}: RegisterCardProps) {
  return (
    <section className="aioa-card aioa-register-card">
      <h2>Set up the free widget for {domain}</h2>
      <p>
        This website is not registered yet. To create its free accessibility widget, these details
        are sent to Skynet Technologies USA LLC:
      </p>
      <dl>
        <div>
          <dt>Website</dt>
          <dd>{domain}</dd>
        </div>
        <div>
          <dt>Name</dt>
          <dd>{name}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{email}</dd>
        </div>
      </dl>
      <p>
        Your browser&apos;s location is also checked once with ipapi.co, to tell whether you are in
        the EU. Your name and email are not sent until you click the button.{' '}
        <a href={AIOA_PRIVACY_URL} target="_blank" rel="noopener noreferrer">
          Privacy policy<span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </p>
      <button
        type="button"
        className="aioa-btn aioa-btn-primary"
        disabled={busy}
        aria-busy={busy || undefined}
        onClick={onRegister}
      >
        {busy ? (
          <>
            <span className="aioa-spinner" aria-hidden="true" />
            <span>Setting up…</span>
          </>
        ) : (
          'Set up free widget'
        )}
      </button>
    </section>
  )
}
