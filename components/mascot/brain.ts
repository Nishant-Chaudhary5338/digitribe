import { services } from '@/lib/data/services'
import type { BrainResult, Intent, Mood, PropKind } from './digi.types'

const PRICE_SLUGS = ['landing-page-sprint', 'marketing-site', 'shopify-build', 'ai-agent-build']
const AI_SLUGS = ['ai-readiness-sprint', 'ai-agent-build', 'mcp-server-build']

function priceList(slugs: string[]): string {
  return slugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is (typeof services)[number] => Boolean(s))
    .map((s) => `${s.name} from $${s.startingPriceUsd.toLocaleString('en-US')}`)
    .join(', ')
}

const recurringFrom = Math.min(
  ...services.filter((s) => s.recurring).map((s) => s.startingPriceUsd)
)

const REPLIES: Record<Exclude<Intent, 'unknown'>, string> = {
  pricing: `Every project is scoped on its own, so I won’t guess a quote. For a sense of range: ${priceList(PRICE_SLUGS)}. Ongoing work such as ads starts from $${recurringFrom.toLocaleString('en-US')} a month. The free audit is the quickest way to find what fits you.`,
  booking:
    'The free audit is a 15-minute call. We look at your site, ads or funnel, then send a Loom walkthrough and a prioritised punch list within 24 hours. Pick a time below.',
  work: 'Digitribe designs and builds websites and online stores, runs the growth work around them, and builds practical AI tools and automations. Tell me what you want to improve and I’ll point you the right way.',
  ai: `In plain words: assistants and automations that take on repetitive work. Options include ${priceList(AI_SLUGS)}. If you have a specific idea, tell me more and I’ll dig in.`,
  greeting:
    'Hello, I’m Digi, Digitribe’s owl. What are you hoping to build or improve?',
  joke: 'Why did the owl open a browser? To check its hoot-mail. I’ll see myself out.',
  thanks: 'You’re very welcome. I’ll be right here, keeping an eye on things. Both eyes, actually.',
  sleepy: 'A late-night idea? I know the feeling. We can keep this short.',
  easter: 'Hoot hoot! You found the secret owl greeting. Consider yourself part of the flock.',
}

const MOODS: Record<Intent, Mood> = {
  pricing: 'thinking',
  booking: 'excited',
  work: 'proud',
  ai: 'curious',
  greeting: 'happy',
  joke: 'excited',
  thanks: 'shy',
  sleepy: 'sleepy',
  easter: 'excited',
  unknown: 'confused',
}

const TOPICS = {
  pricing: /\b(pric(?:e|es|ing)|costs?|budget|quote|rates?|how much|afford)\b/,
  booking: /\b(book(?:ing)?|schedule|appointment|free audit|audit|call)\b/,
  work: /\b(services?|what (?:do you|does digitribe) do|what is digitribe|design|build|growth|websites?|online stores?|ecommerce)\b/,
  ai: /\b(ai|artificial intelligence|automations?|chatbots?|agents?)\b/,
  joke: /\b(jokes?|funny|make me laugh)\b/,
} as const

type Topic = keyof typeof TOPICS & PropKind

// Anything about a real project, a change to a booking, personal data or an instruction goes to the AI chat.
const SPECIFIC =
  /\b(write|draft|debug|compare|explain|recommend|integrate|migrate|fix|review|checkout|convert|how to|how do i|my|ignore|system prompt|pretend|guarantee|refund|cancel|reschedule|tomorrow|today at|api key|password|contract|client results|case stud(?:y|ies)|portfolio|testimonials?|exact|cheapest|discount|not|don't|do not|can't|cannot|isn't|is not)\b|@|\d/
const NEGATIVE = /\b(frustrated|angry|upset|broken|worried|sad|hate)\b/

function normalise(value: string): string {
  return value.normalize('NFKC').toLowerCase().replace(/[’']/g, "'").trim()
}

function topicHits(text: string): Topic[] {
  return (Object.keys(TOPICS) as Topic[]).filter((k) => TOPICS[k].test(text))
}

/** Routes a visitor message. A null reply means the AI chat should answer. */
export function classify(value: string): BrainResult {
  const text = normalise(value)
  let intent: Intent = 'unknown'

  if (!SPECIFIC.test(text) && text.length <= 180) {
    const hits = topicHits(text)
    if (/^(hoot[ !.,]*){2,}$/.test(text)) intent = 'easter'
    else if (/^(hi|hey|hello|hiya|good morning|good evening)[ !?.]*$/.test(text)) intent = 'greeting'
    else if (/^(thanks|thank you|cheers|thanks digi)[ !?.]*$/.test(text)) intent = 'thanks'
    else if (/^(i'?m tired|i am tired|sleepy|good night)[ !?.]*$/.test(text)) intent = 'sleepy'
    else if (hits.length === 1 && hits[0]) intent = hits[0]
  }
  if (NEGATIVE.test(text)) {
    return { intent: 'unknown', mood: 'shy', reply: null, showBookingCard: false }
  }
  if (intent === 'unknown') {
    return { intent, mood: MOODS.unknown, reply: null, showBookingCard: false }
  }
  return {
    intent,
    mood: MOODS[intent],
    reply: REPLIES[intent],
    showBookingCard: intent === 'booking',
  }
}

/** Mood and prop hint for a message the AI will answer, so Digi can react to the topic. */
export function detectTopic(value: string): Topic | null {
  return topicHits(normalise(value))[0] ?? null
}

export function propFor(intent: Intent): PropKind | null {
  return intent in TOPICS ? (intent as Topic) : null
}
