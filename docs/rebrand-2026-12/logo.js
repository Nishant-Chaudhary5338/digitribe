;(() => {
  const THEMES = {
    light: { c: ['#0b0d0e', '#2a8d92', '#85CED1'], t: '#0b0d0e', bg: '#85CED1' },
    dark: { c: ['#ffffff', '#85CED1', '#4fb0b5'], t: '#ffffff', bg: '#0b0d0e' },
    aqua: { c: ['#0b0d0e', '#0c3436', '#ffffff'], t: '#0b0d0e', bg: '#85CED1' },
  }
  const svg = (inner, bg) =>
    `<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">${bg ? `<rect width="100" height="100" rx="22" fill="${bg}"/>` : ''}${inner}</svg>`
  const text = (th, label, upper) =>
    `<span style="font:${upper ? '600' : '700'} 1em/1 'Instrument Sans',sans-serif;letter-spacing:${upper ? '.18em' : '-.045em'};color:${th.t};white-space:nowrap">${label}</span>`

  const CONCEPTS = [
    {
      id: 'rising', name: 'A · Rising', rec: true,
      blurb: 'The three i\'s of "digitribe" become three bubbles rising from the deep, growing as they rise.',
      idea: 'Hidden in the name are three dots, the three i\'s of d-i-g-i-t-r-i-b-e. We let them rise. Small at the bottom, larger near the surface, the way a bubble grows as it comes up from depth.',
      fit: ['Three dots for the three things we do: build, grow, AI. One team, one rise.', 'Rising is growth, the reason clients hire us, without a cliché arrow or chart.', 'Bubbles come up from the deep: it is the Dive concept of the website in one symbol, and the bubbles Digi the mascot blows.', 'It came from inside the name, so nobody else can own it.'],
      lives: ['Favicon and app icon: three bubbles stay sharp at 16 px.', 'Motion: the bubbles float up one by one in the preloader and on hover.', 'Pattern: rising bubble fields for social posts, decks and packaging.', 'Wordmark: the same three bubbles sit on the i\'s, each a little higher and larger than the last.'],
      watch: 'Dots are simple, so the craft has to be exact: sizes, spacing and the rise angle get drawn by hand in the identity phase.',
      mark: (th, bg) => svg(`<circle cx="27" cy="76" r="9" fill="${th.c[0]}"/><circle cx="47" cy="54" r="13" fill="${th.c[1]}"/><circle cx="71" cy="27" r="18" fill="${th.c[2]}"/><circle cx="65" cy="21" r="4.5" fill="#fff" opacity=".55"/><circle cx="43.5" cy="50" r="3.2" fill="#fff" opacity=".45"/>`, bg),
      lockup: (th) => {
        const i = (c, sz, up) => `<span style="position:relative;display:inline-block">ı<span style="position:absolute;left:50%;top:${0.07 - up}em;width:${sz}em;height:${sz}em;border-radius:50%;background:${c};transform:translateX(-50%)"></span></span>`
        return `<span style="font:700 1em/1 'Instrument Sans',sans-serif;letter-spacing:-.045em;color:${th.t};white-space:nowrap;padding-top:.16em;display:inline-block">d${i(th.c[0], 0.15, 0)}g${i(th.c[1], 0.19, 0.03)}tr${i(th.c[2], 0.23, 0.07)}be</span>`
      },
    },
    {
      id: 'waterline', name: 'B · Waterline',
      blurb: 'A surface line runs through the mark and the name: what customers see above, what makes it work below.',
      idea: 'Every business has a surface and a depth. Above the line is what a customer sees: the design, the store, the ad. Below it is what makes it work: the engineering, the data, the AI. Most agencies only do one side. The waterline says we do both.',
      fit: ['It is the agency\'s promise drawn as a single line.', 'It matches the website, where the page goes below the surface and comes back up.', 'In the wordmark, the line cuts through every letter, so the name itself shows surface and depth.'],
      lives: ['Mark: a circle, ink above the line, aqua below, with one bubble rising.', 'Motion: the line moves like a calm surface; on hover the bubble rises.', 'Section dividers on the site and in decks use the same waterline.', 'Photography can be cropped on the line: product above, process below.'],
      watch: 'Split circles are used by some water and travel brands, so the final line shape and proportions need to be distinctive.',
      mark: (th, bg) => svg(`<defs><clipPath id="wl${bg ? 'b' : 'n'}${th.t.slice(1)}"><circle cx="50" cy="50" r="38"/></clipPath></defs><g clip-path="url(#wl${bg ? 'b' : 'n'}${th.t.slice(1)})"><rect x="0" y="0" width="100" height="100" fill="${th.c[0]}"/><path d="M0 54 Q 16 46 33 54 T 66 54 T 100 54 V100 H0Z" fill="${th.c[2]}"/><circle cx="58" cy="76" r="6" fill="${bg ? th.bg === '#0b0d0e' ? '#0b0d0e' : '#ffffff' : '#ffffff'}" opacity=".9"/><circle cx="46" cy="66" r="3.5" fill="#ffffff" opacity=".7"/></g>`, bg),
      lockup: (th) => `<span style="display:inline-flex;align-items:center;gap:.25em"><span style="width:1.05em;height:1.05em;display:inline-block">${CONCEPTS[1].mark(th)}</span><span style="font:700 1em/1 'Instrument Sans',sans-serif;letter-spacing:-.045em;white-space:nowrap;background:linear-gradient(to bottom,${th.t} 0 57%,${th.c[2]} 57% 100%);-webkit-background-clip:text;background-clip:text;color:transparent">digitribe</span></span>`,
    },
    {
      id: 'bindu', name: 'C · Bindu',
      blurb: 'One point at the centre, impact rippling outward, forming a "d". Rooted in India, made for the world.',
      idea: 'In Indian thought the bindu is the point from which everything grows. We put the client\'s business at that point. Around it, our work spreads outward in rings: design, then build, then growth. Add one upright stroke and the rings become a "d".',
      fit: ['Client first: the business sits at the centre, not us.', 'Ripples are impact that keeps spreading: the long-term growth we promise.', 'Quietly carries the studio\'s Indian roots to clients in Europe, the UK and the US.', 'Rings also read as a target and a signal, useful for ads and search work.'],
      lives: ['Motion: rings ripple out from the bindu, the loading and success animation.', 'Icon: the bindu alone works as a tiny favicon dot on busy tabs.', 'Pattern: concentric rings for backgrounds and stationery.', 'The mascot can drop a pebble that makes the ripple.'],
      watch: 'Concentric rings are a common motif; the "d" construction and the exact ring breaks are what make it ours.',
      mark: (th, bg) => svg(`<circle cx="44" cy="58" r="7.5" fill="${th.c[2]}"/><path d="M44 38 A20 20 0 1 0 64 58" fill="none" stroke="${th.c[1]}" stroke-width="6" stroke-linecap="round"/><path d="M44 26 A32 32 0 1 0 76 58" fill="none" stroke="${th.c[0]}" stroke-width="6" stroke-linecap="round"/><rect x="73" y="12" width="9" height="78" rx="4.5" fill="${th.c[0]}"/>`, bg),
      lockup: (th) => `<span style="display:inline-flex;align-items:center;gap:.22em"><span style="width:1.1em;height:1.1em;display:inline-block">${CONCEPTS[2].mark(th)}</span><span style="font:700 1em/1 'Instrument Sans',sans-serif;letter-spacing:-.045em;color:${th.t};white-space:nowrap">digitribe</span></span>`,
    },
  ]

  const MARKS = {
    tab: ['light'],
    f16: ['light', 'bg'],
    f32: ['light', 'bg'],
    app: ['light', 'bg'],
    appd: ['dark', 'bg'],
    ig: ['light', 'bg'],
    post2: ['dark'],
    post3: ['light'],
    cover: ['dark'],
    cardb: ['aqua'],
    sig: ['light'],
  }
  const LOCKS = { light: 'light', dark: 'dark', post: 'aqua', a4: 'light', card: 'light' }
  let cur = 0

  function fit(el) {
    // size the lockup to its slot: by height if given, else by width
    const inner = el.firstElementChild
    if (!inner) return
    el.style.display = 'inline-flex'
    el.style.alignItems = 'center'
    if (el.style.height) {
      el.style.fontSize = parseFloat(el.style.height) * 0.92 + 'px'
      return
    }
    el.style.fontSize = '100px'
    const par = el.parentElement, cs = getComputedStyle(par)
    const inner_w = par.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
    const want = (parseFloat(el.style.width) / 100) * inner_w,
      saved = el.style.width
    el.style.width = 'max-content'
    const got = inner.getBoundingClientRect().width || 1
    el.style.width = saved
    el.style.fontSize = Math.max(10, (100 * want) / got) + 'px'
  }
  function render() {
    const C = CONCEPTS[cur]
    document.querySelectorAll('[data-mark]').forEach((el) => {
      const [th, bg] = MARKS[el.dataset.mark]
      const T = THEMES[th]
      el.style.display = 'inline-block'
      el.innerHTML = C.mark(T, bg ? T.bg : null)
      if (!el.style.height) el.style.aspectRatio = '1'
    })
    document.querySelectorAll('[data-lockup]').forEach((el) => {
      el.innerHTML = C.lockup(THEMES[LOCKS[el.dataset.lockup]])
      fit(el)
    })
    document.getElementById('why').innerHTML = CONCEPTS.map(
      (c, i) =>
        `<div style="${i === cur ? 'outline:2px solid var(--ink)' : ''}"><h3>${c.name}${c.rec ? ' · recommended' : ''}</h3><p style="margin:6px 0 10px">${c.idea}</p><b style="font-size:14px">Why it fits</b><ul style="margin:4px 0 10px;padding-left:18px">${c.fit.map((w) => `<li>${w}</li>`).join('')}</ul><b style="font-size:14px">How it lives</b><ul style="margin:4px 0 10px;padding-left:18px">${c.lives.map((w) => `<li>${w}</li>`).join('')}</ul><p style="margin:0;font-size:14px;color:var(--mute)"><b>Watch out:</b> ${c.watch}</p></div>`
    ).join('')
    document.querySelectorAll('.pick').forEach((b, i) => b.setAttribute('aria-pressed', i === cur))
  }
  const picker = document.getElementById('picker')
  picker.innerHTML = CONCEPTS.map(
    (c, i) =>
      `<button type="button" class="pick" id="pick-${c.id}" aria-pressed="false"><div class="art"><span class="pa" data-i="${i}" style="display:inline-block"></span></div>${c.rec ? '<span class="rec">recommended</span>' : ''}<h3>${c.name}</h3><p>${c.blurb}</p></button>`
  ).join('')
  picker.querySelectorAll('.pa').forEach((el) => {
    el.innerHTML = CONCEPTS[+el.dataset.i].lockup(THEMES.light)
    el.style.fontSize = '30px'
  })
  picker.addEventListener('click', (e) => {
    const b = e.target.closest('.pick')
    if (!b) return
    cur = [...picker.children].indexOf(b)
    render()
  })
  const go = () => render()
  ;(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go)
  addEventListener('resize', () => document.querySelectorAll('[data-lockup]').forEach(fit))
})()
