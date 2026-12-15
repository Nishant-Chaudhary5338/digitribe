'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils/cn'
import { createDigiRig, type DigiRig } from './digi-rig'
import type { Mood, PropKind } from './digi.types'
import { localDay, type KeepsakeState } from './keepsakes'
import './digi.css'

/** What the chat can ask Digi to do. Digi never receives message text, only a mood and a topic. */
export interface DigiHandle {
  react: (mood: Mood, words?: string) => void
  showProp: (kind: PropKind | null) => void
  typing: () => void
  celebrate: (words: string) => void
}

interface Props {
  onReady: (handle: DigiHandle | null) => void
}

const KEEPSAKE_ICONS = ['✦', '◌', '❋', '◇', '✿', '○', '✧']
const PLAY_BUTTON =
  'border-line bg-surface text-ink rounded-full border px-3 py-1.5 text-[13px] hover:border-teal'

export function DigiStage({ onReady }: Props) {
  const habitat = useRef<HTMLDivElement>(null)
  const slot = useRef<HTMLDivElement>(null)
  const effects = useRef<HTMLDivElement>(null)
  const pebble = useRef<HTMLButtonElement>(null)
  const rigRef = useRef<DigiRig | null>(null)
  const [speech, setSpeech] = useState('')
  const [keepsakes, setKeepsakes] = useState<KeepsakeState>({ days: [], persistent: true })
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!habitat.current || !slot.current || !effects.current || !pebble.current) return
    const rig = createDigiRig({
      habitat: habitat.current,
      owlSlot: slot.current,
      effects: effects.current,
      pebble: pebble.current,
      onSpeech: setSpeech,
      onKeepsakes: setKeepsakes,
      onSeason: () => undefined,
    })
    rigRef.current = rig
    onReady({
      react: rig.react,
      showProp: rig.showProp,
      typing: rig.typing,
      celebrate: rig.celebrate,
    })
    return () => {
      onReady(null)
      rig.dispose()
      rigRef.current = null
    }
  }, [onReady])

  function togglePause() {
    const next = !paused
    setPaused(next)
    rigRef.current?.setPaused(next)
  }

  const today = keepsakes.days.includes(localDay())
  return (
    <div>
      <div ref={habitat} className="digi-stage" data-season="everyday">
        <div ref={effects} className="digi-effects" aria-hidden="true" />
        <p className="digi-speech" aria-hidden="true">
          {speech}
        </p>
        <div ref={slot} className="digi-slot" />
        <button
          ref={pebble}
          type="button"
          className="digi-pebble"
          aria-label="Toss the pebble to Digi"
        >
          <span aria-hidden="true">✦</span>
        </button>
        <button type="button" className="digi-pause" aria-pressed={paused} onClick={togglePause}>
          {paused ? 'Resume motion' : 'Pause motion'}
        </button>
      </div>
      <details className="border-line bg-bg-2 border-b px-4 py-2">
        <summary className="text-mute cursor-pointer text-[13px]">Play with Digi</summary>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={cn(PLAY_BUTTON)} onClick={() => rigRef.current?.pet()}>
            Pet Digi
          </button>
          <button type="button" className={cn(PLAY_BUTTON)} onClick={() => rigRef.current?.poke()}>
            Gentle poke
          </button>
          <button type="button" className={cn(PLAY_BUTTON)} onClick={() => rigRef.current?.toss()}>
            Toss pebble
          </button>
          <button
            type="button"
            className={cn(PLAY_BUTTON)}
            onClick={() => rigRef.current?.special()}
          >
            Surprise
          </button>
        </div>
        <p className="text-mute mt-2 text-[13px]">
          {today
            ? 'Today’s keepsake is yours. Come back tomorrow for a new one.'
            : `${keepsakes.days.length}/7 keepsakes. Try three different ways to play.`}
          {!keepsakes.persistent && ' Keepsakes last for this visit only.'}
        </p>
        <div className="mt-1 flex items-center gap-1.5" aria-label="Collected keepsakes" role="list">
          {keepsakes.days.map((day, i) => (
            <span
              key={day}
              role="listitem"
              title={`Keepsake found ${day}`}
              className="bg-bg-2 text-deep grid h-7 w-7 place-items-center rounded-full border border-line"
            >
              {KEEPSAKE_ICONS[i]}
            </span>
          ))}
          {keepsakes.days.length > 0 && (
            <button
              type="button"
              className="text-mute ml-auto text-[13px] underline"
              onClick={() => rigRef.current?.clearKeepsakes()}
            >
              Clear keepsakes
            </button>
          )}
        </div>
      </details>
    </div>
  )
}
