import { useRef, useState } from 'react'
import emailjs from 'emailjs-com'

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const sending = useRef(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (sending.current) return

    const form = event.currentTarget
    const formData = Object.fromEntries(new FormData(form))
    sending.current = true
    setStatus('sending')
    try {
      await emailjs.send(
        "service_0z72f9j",
        "template_m828t8j",
        {
          from_name: formData.fullName,
          user_email: formData.email,
          user_number: formData.phoneNumber,
          user_subject: formData.subject,
          message: formData.message,
        },
        "bChhXrA-98eBmns_H"
      )
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    } finally {
      sending.current = false
    }
  }

  return (
    <section className="container page contact-layout">
      <div>
        <h1>Get in touch</h1>
        <p className="intro">Have a project, role or collaboration in mind? Send me a message.</p>
        <a className="text-link" href="https://github.com/Luminous3941">Find me on GitHub</a>
      </div>
      <form className="panel contact-form" onSubmit={handleSubmit}>
        <label>Full name<input name="fullName" autoComplete="name" required /></label>
        <label>Email<input type="email" name="email" autoComplete="email" required /></label>
        <label>Phone (optional)<input type="tel" name="phoneNumber" autoComplete="tel" /></label>
        <label>Subject<input name="subject" required /></label>
        <label>Message<textarea name="message" rows="5" required /></label>
        <button className="button primary" disabled={status === 'sending'} type="submit">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <div role="status">
          {status === 'sent' && 'Thanks. Your message was sent.'}
          {status === 'failed' && 'The message could not be sent. Please try again.'}
        </div>
      </form>
    </section>
  )
}
