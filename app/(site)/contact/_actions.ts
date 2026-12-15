'use server'

import { headers } from 'next/headers'
import { contactSchema } from '@/lib/validation/contact-schema'
import { sendContactEmail } from '@/lib/email/send'
import { kv } from '@/lib/kv/store'
import { clientIp, rateLimitAll } from '@/lib/security/rate-limit'

type ActionResult =
  | { success: true }
  | { success: false; errors: Record<string, string[]> }
  | { success: false; error: string }

export async function submitContact(formData: FormData): Promise<ActionResult> {
  // Build plain object from FormData -- handle multi-value 'needs' checkboxes
  const raw: Record<string, unknown> = {}
  for (const [key, value] of formData.entries()) {
    if (key === 'needs') {
      if (!Array.isArray(raw['needs'])) raw['needs'] = []
      ;(raw['needs'] as string[]).push(value as string)
    } else {
      raw[key] = value
    }
  }

  // Honeypot check -- silently succeed so bots get no signal
  if (raw['company_url'] && String(raw['company_url']).length > 0) {
    return { success: true }
  }

  const ip = clientIp(await headers())

  // Validate
  const parsed = contactSchema.safeParse(raw)
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors }
  }

  // Rate limit per IP and per recipient, so the form can't be used to email-bomb someone
  const allowed = await rateLimitAll([
    { key: `contact:ip:${ip}`, limit: 3, windowSec: 3600 },
    { key: `contact:to:${parsed.data.email.toLowerCase()}`, limit: 2, windowSec: 86_400 },
  ])
  if (!allowed) {
    return { success: false, error: 'Too many submissions. Please try again later.' }
  }

  // Persist + send
  try {
    await kv.set(`contact:${Date.now()}:${ip}`, parsed.data, { ex: 60 * 60 * 24 * 90 })
    await sendContactEmail(parsed.data)
    return { success: true }
  } catch {
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}
