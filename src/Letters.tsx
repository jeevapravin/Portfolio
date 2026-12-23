import { Postbox, ReturnLink, Stamp } from './Airmail'
import { useState, type FormEvent } from 'react'
import { Icon } from './Icon'
import { email, social } from './data'

async function post(path: string, data: object) {
  try {
    const result = await fetch('/api/' + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(21000),
    })
    return await result.json()
  } catch {
    return {}
  }
}
export function Contact({ open, paused }: { paused: boolean; open: (s: string) => void }) {
  return (
    <footer id="contact">
      <div>
        <div className="label">Post office</div>
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <a className="address" href={'mailto:' + email}>
          {email}
        </a>
        <div className="actions">
          <button className="btn primary" onClick={() => open('letter')}>
            Write a letter <Icon name="mail" />
          </button>
        </div>
      </div>
      <Postbox open={() => open('letter')} />
      <div className="end">
        <div>
          {Object.entries(social).map(([link, url]) => (
            <a key={link} href={url}>
              {link}
              <Icon name="arrow" size={16} />
            </a>
          ))}
        </div>
        <ReturnLink paused={paused} open={open} />
      </div>
      <small>© {new Date().getFullYear()} Jeeva Pravin P K • Chennai, India</small>
    </footer>
  )
}
export function Letter({
  cache,
  open,
  paused,
}: {
  open: (s: string) => void
  paused: boolean
  cache: { current: Record<string, string> }
}) {
  const [status, setStatus] = useState(''),
    [draft, setDraft] = useState('')
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fields = Object.fromEntries(new FormData(e.currentTarget))
    setDraft('')
    setStatus('Sending…')
    const r = await post('contact', fields)
    if (r.success) {
      if (['name', 'email', 'message'].every((k) => cache.current[k] === fields[k]))
        cache.current = {}
      setStatus('Your letter was sent. Thank you!')
      setDraft('')
      return
    }
    setDraft(
      'mailto:' +
        email +
        '?subject=' +
        encodeURIComponent('Portfolio letter from ' + fields.name) +
        '&body=' +
        encodeURIComponent(fields.message + '\n\n' + fields.name + ' · ' + fields.email),
    )
    setStatus(
      r.error || 'Direct delivery is unavailable. You can send this draft in your email app.',
    )
  }
  return (
    <>
      <div className="letter-head">
        <div>
          <div className="mono">Air mail &nbsp; / &nbsp; Chennai, IN</div>
          <a className="inline-link" href={'mailto:' + email}>
            {email}
          </a>
        </div>
        <Stamp />
      </div>
      <h2 id="modal-title">Dear Jeeva,</h2>
      {!status.includes('was sent') && (
        <form
          onSubmit={send}
          onChange={(e) => {
            const field = e.target
            if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return
            if (field.name !== 'website') cache.current[field.name] = field.value
            setStatus('')
            setDraft('')
          }}
        >
          <fieldset disabled={status === 'Sending…'}>
            <textarea
              aria-label="Message"
              placeholder="Write your letter here…"
              defaultValue={cache.current.message}
              name="message"
              required
              maxLength={3000}
              rows={4}
            />
            <div className="closing">Yours,</div>
            <label>
              <span className="sr-only">Your name</span>
              <input
                name="name"
                defaultValue={cache.current.name}
                placeholder="Your name"
                autoComplete="name"
                required
                pattern=".*\S.*"
                maxLength={80}
              />
            </label>
            <label>
              <span className="sr-only">Email address</span>
              <input
                type="email"
                name="email"
                defaultValue={cache.current.email}
                placeholder="Email for a reply"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
            <input name="website" hidden autoComplete="off" tabIndex={-1} />
            <div className="letter-foot">
              <time className="mono">
                {new Date().toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })}
              </time>
              <button className="btn primary" type="submit">
                Send letter <Icon name="arrow" size={18} />
              </button>
            </div>
          </fieldset>
        </form>
      )}
      <p role="status" className="mt-4">
        {status}
      </p>
      {location.pathname === '/' && status !== 'Sending…' && (
        <div className="note-actions">
          <ReturnLink paused={paused} open={open} composer />
          {!status.includes('was sent') && <small>Unsent drafts stay on this page.</small>}
        </div>
      )}
      {draft && (
        <a href={draft} className="inline-link">
          Open email draft <Icon name="mail" />
        </a>
      )}
    </>
  )
}
