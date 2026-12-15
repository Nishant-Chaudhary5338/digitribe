import { NextRequest, NextResponse } from 'next/server'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { kv } from '@/lib/kv/store'
import { sendAuditConfirmationEmail } from '@/lib/email/send'

export const runtime = 'nodejs'

/** Cal.com signs the raw request body with HMAC-SHA256 using the webhook secret. */
function verifySignature(raw: string, signature: string | null, secret: string): boolean {
  if (!signature) return false
  const expected = createHmac('sha256', secret).update(raw).digest('hex')
  const a = Buffer.from(expected)
  const b = Buffer.from(signature)
  return a.length === b.length && timingSafeEqual(a, b)
}

type CalAttendee = { email?: string; name?: string; timeZone?: string }
type CalEvent = {
  triggerEvent?: string
  payload?: {
    title?: string
    uid?: string
    startTime?: string
    attendees?: CalAttendee[]
  }
}

function formatBookingTime(startTime?: string, timeZone?: string): string {
  if (!startTime) return 'time to be confirmed'
  try {
    const formatted = new Intl.DateTimeFormat('en-US', {
      dateStyle: 'full',
      timeStyle: 'short',
      timeZone: timeZone || 'UTC',
    }).format(new Date(startTime))
    return timeZone ? `${formatted} (${timeZone})` : formatted
  } catch {
    return startTime
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const raw = await req.text()
  const secret = process.env['CAL_WEBHOOK_SECRET']
  const signature = req.headers.get('x-cal-signature-256')

  if (secret) {
    if (!verifySignature(raw, signature, secret)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    }
  } else if (process.env['NODE_ENV'] === 'production') {
    // Fail closed: without a secret anyone could forge bookings and trigger emails.
    console.error('[cal-webhook] CAL_WEBHOOK_SECRET not set; rejecting webhook')
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 401 })
  } else {
    console.warn('[cal-webhook] CAL_WEBHOOK_SECRET not set; skipping verification (dev only)')
  }

  let event: CalEvent
  try {
    event = JSON.parse(raw) as CalEvent
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  await kv.set(`cal_event:${Date.now()}`, event, { ex: 60 * 60 * 24 * 30 })

  if (event.triggerEvent === 'BOOKING_CREATED') {
    // Cal retries deliveries; only act once per booking.
    const uid = event.payload?.uid
    if (uid && !(await kv.setNx(`cal_booking:${uid}`, 1, 7 * 86_400))) {
      return NextResponse.json({ received: true, duplicate: true })
    }
    const attendee = event.payload?.attendees?.[0]
    if (attendee?.email) {
      try {
        await sendAuditConfirmationEmail({
          name: attendee.name ?? 'there',
          email: attendee.email,
          bookingTime: formatBookingTime(event.payload?.startTime, attendee.timeZone),
        })
      } catch (err) {
        // Don't fail the webhook on email errors — Cal would otherwise retry indefinitely.
        console.error('[cal-webhook] confirmation email failed:', err)
      }
    }
  }

  return NextResponse.json({ received: true })
}
