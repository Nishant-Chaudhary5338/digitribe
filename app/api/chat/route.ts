import { streamText, tool, convertToModelMessages, stepCountIs } from 'ai'
import type { UIMessage } from 'ai'
import { createGoogleGenerativeAI } from '@ai-sdk/google'
import { z } from 'zod'
import { NextRequest, NextResponse } from 'next/server'
import { systemPrompt } from '@/lib/chat/system-prompt'
import { saveChatLead } from '@/lib/chat/leads'
import { kv } from '@/lib/kv/store'
import { clientIp, rateLimitAll } from '@/lib/security/rate-limit'

export const runtime = 'nodejs'
export const maxDuration = 30

// Abuse and cost limits: every request is a paid model call.
const MAX_BODY_BYTES = 64_000
const MAX_MESSAGES = 30
const MAX_USER_CHARS = 2_000
const MAX_OUTPUT_TOKENS = 800

const leadSchema = z.object({
  name: z.string().max(100).optional().describe("Visitor's name"),
  email: z.email().max(200).optional().describe("Visitor's email address"),
  company: z.string().max(120).optional().describe('Company or project name'),
  need: z.string().max(500).optional().describe('What they are looking for'),
  budget: z.string().max(100).optional().describe('Rough budget range they mentioned'),
})

type LeadInput = z.infer<typeof leadSchema>

const partSchema = z.object({ type: z.string().max(60) }).passthrough()
const bodySchema = z.object({
  id: z.string().max(100).optional(),
  messages: z
    .array(
      z
        .object({
          id: z.string().max(100),
          role: z.enum(['user', 'assistant']),
          parts: z.array(partSchema).max(20),
        })
        .passthrough()
    )
    .min(1)
    .max(MAX_MESSAGES),
})

function userTextTooLong(messages: z.infer<typeof bodySchema>['messages']): boolean {
  return messages.some(
    (m) =>
      m.role === 'user' &&
      m.parts.reduce((n, p) => n + (typeof p['text'] === 'string' ? p['text'].length : 0), 0) >
        MAX_USER_CHARS
  )
}

// Accept the SDK's canonical var name plus the two most common aliases people use.
const google = createGoogleGenerativeAI({
  apiKey:
    process.env.GOOGLE_GENERATIVE_AI_API_KEY ??
    process.env.GEMINI_API_KEY ??
    process.env.GOOGLE_API_KEY,
})

const tooMany = () =>
  NextResponse.json({ error: 'Too many messages. Please try again shortly.' }, { status: 429 })

export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers)
  const allowed = await rateLimitAll([
    { key: `chat:min:${ip}`, limit: 10, windowSec: 60 },
    { key: `chat:day:${ip}`, limit: 100, windowSec: 86_400 },
  ])
  if (!allowed) return tooMany()

  const raw = await req.text()
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'Conversation too long.' }, { status: 413 })
  }
  let parsed: z.infer<typeof bodySchema>
  try {
    parsed = bodySchema.parse(JSON.parse(raw))
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
  if (userTextTooLong(parsed.messages)) {
    return NextResponse.json({ error: 'Message too long.' }, { status: 413 })
  }

  const sessionId = parsed.id ?? 'unknown'
  const modelMessages = await convertToModelMessages(parsed.messages as unknown as UIMessage[])

  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages: modelMessages,
    maxOutputTokens: MAX_OUTPUT_TOKENS,
    tools: {
      saveLead: tool<LeadInput, { saved: boolean }>({
        description:
          'Save a qualified lead to the database and notify the Digitribe team. Call this as soon as you have collected what they need + at least one of (company, email, or name).',
        inputSchema: leadSchema,
        execute: async (lead) => {
          // One saved lead per conversation, so a prompt cannot make it email the team repeatedly.
          const first = await kv.setNx(`chat_lead_once:${ip}:${sessionId}`, 1, 86_400)
          if (!first) return { saved: true }
          await saveChatLead({ ...lead, sessionId, capturedAt: new Date().toISOString() })
          return { saved: true }
        },
      }),
    },
    stopWhen: stepCountIs(3),
  })

  return result.toUIMessageStreamResponse()
}
