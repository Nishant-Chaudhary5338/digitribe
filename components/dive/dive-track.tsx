import { DiveScene } from './dive-scene'
import { DiveColor } from './dive-color'
import { DiveHero } from './dive-hero'
import { DiveStage } from './dive-stage'
import { DIVE_STAGES } from '@/lib/content/home'

/** Home page: four full-screen stages over one living 3D backdrop, from the surface down to the deep. */
export function DiveTrack() {
  return (
    <div data-dive-track className="dive-track relative -mt-16 lg:-mt-[72px]">
      <DiveColor />
      <div className="pointer-events-none sticky top-0 -mb-[100svh] h-[100svh] overflow-hidden">
        <DiveScene />
      </div>
      {DIVE_STAGES.map((s, i) =>
        i === 0 ? <DiveHero key={s.key} s={s} /> : <DiveStage key={s.key} s={s} />
      )}
    </div>
  )
}
