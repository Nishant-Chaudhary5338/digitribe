import { resend } from './resend-client'
import { render } from '@react-email/render'
import { ContactNotificationEmail } from './templates/contact-notification'
import { ContactConfirmationEmail } from './templates/contact-confirmation'
import { WorkshopInterestEmail } from './templates/workshop-interest'
import { AuditConfirmationEmail } from './templates/audit-confirmation'
import type { ContactInput } from '@/lib/validation/contact-schema'
import { cleanHeader, escapeHtml } from '@/lib/security/escape'

const FROM = process.env['CONTACT_FROM_EMAIL'] ?? 'hello@digitribe.world'
const TO_FOUNDERS = process.env['CONTACT_TO_EMAIL'] ?? 'hello@digitribe.world'
const TO_WORKSHOP = process.env['WORKSHOP_TO_EMAIL'] ?? 'hello@digitribe.world'

async function sendEmail(opts: { to: string; subject: string; html: string }): Promise<void> {
  if (!resend) {
    console.log('[Email mock] Would send:', cleanHeader(opts.subject, 60))
    return
  }
  await resend.emails.send({ from: FROM, ...opts, subject: cleanHeader(opts.subject, 160) })
}

export async function sendContactEmail(data: ContactInput): Promise<void> {
  const notificationHtml = await render(ContactNotificationEmail({ data }))
  const confirmationHtml = await render(ContactConfirmationEmail({ name: data.name }))

  await Promise.all([
    sendEmail({
      to: TO_FOUNDERS,
      subject: `[Lead] ${data.company} - ${data.budget} - ${data.needs[0] ?? 'general'}`,
      html: notificationHtml,
    }),
    sendEmail({
      to: data.email,
      subject: 'Got it - one of us will be in touch',
      html: confirmationHtml,
    }),
  ])
}

export async function sendWorkshopInterestEmail(email: string): Promise<void> {
  const html = await render(WorkshopInterestEmail({ email }))
  await sendEmail({
    to: TO_WORKSHOP,
    subject: `[Workshop interest] ${email}`,
    html,
  })
}

export async function sendAuditConfirmationEmail(data: {
  name: string
  email: string
  bookingTime: string
}): Promise<void> {
  const confirmationHtml = await render(AuditConfirmationEmail(data))
  const notifyHtml = `<p>New audit booked.</p><p><strong>${escapeHtml(data.name)}</strong> (${escapeHtml(data.email)})<br/>${escapeHtml(data.bookingTime)}</p>`

  await Promise.all([
    sendEmail({
      to: data.email,
      subject: 'Your Digitribe audit is booked',
      html: confirmationHtml,
    }),
    sendEmail({
      to: TO_FOUNDERS,
      subject: `[Audit booked] ${data.name} — ${data.bookingTime}`,
      html: notifyHtml,
    }),
  ])
}
