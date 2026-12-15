/**
 * The hero headline. Its words rise out of the liquid on load and the coral full stop drops in
 * last. Screen readers get the plain sentence.
 */
export function HeroHeadline({ light, bold }: { light: string; bold: string }) {
  const rise = (w: string, d: number) => (
    <span key={w} className="hero-rise inline-block" style={{ animationDelay: `${d}ms` }}>
      {w}
    </span>
  )
  return (
    <h1 className="text-[clamp(3.25rem,10vw,10.5rem)] leading-[0.86] tracking-[-0.045em] text-white [text-shadow:0_2px_30px_rgba(255,255,255,0.18),0_1px_2px_rgba(0,0,0,0.25)]">
      <span className="sr-only">{`${light} ${bold}`}</span>
      <span aria-hidden="true" className="block font-normal">
        {light.split(' ').map((w, k) => (
          <span key={w}>
            {k > 0 ? ' ' : null}
            {rise(w, 150 + k * 150)}
          </span>
        ))}
      </span>
      <span aria-hidden="true" className="block font-extrabold">
        {rise(bold.replace(/\.$/, ''), 450)}
        <span
          className="hero-drop inline-block text-[#ff7a59]"
          style={{ animationDelay: '1050ms' }}
        >
          .
        </span>
      </span>
    </h1>
  )
}
