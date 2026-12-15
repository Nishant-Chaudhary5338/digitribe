/* Digibot mascot concept: one state machine, two characters (octopus, owl),
   seasonal outfits and canvas effects. Plain SVG to show behaviour; the real
   build would use a Rive file driven by the same inputs. */
;(() => {
  const NS = 'http://www.w3.org/2000/svg'
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const $ = (id) => document.getElementById(id)
  const tank = $('tank'),
    botEl = $('bot'),
    sayEl = $('say'),
    stateEl = $('state')
  const log = $('log'),
    chips = $('chips'),
    form = $('f'),
    input = $('q')

  const S = {
    char: 'octo',
    season: '',
    mood: 'idle',
    moodUntil: 0,
    pokes: 0,
    lastInput: 0,
    spin: 0,
    blink: 0,
    col: [133, 206, 209],
  }
  const COL = {
    idle: [133, 206, 209],
    listen: [133, 206, 209],
    think: [120, 196, 200],
    happy: [150, 222, 196],
    price: [79, 176, 181],
    book: [160, 225, 205],
    work: [133, 206, 209],
    ai: [110, 214, 222],
    laugh: [170, 224, 200],
    confused: [92, 140, 150],
    dance: [190, 160, 230],
    sleepy: [92, 150, 160],
    wave: [150, 222, 196],
  }

  /* ---------- character drawing ---------- */
  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag)
    for (const k in attrs) e.setAttribute(k, attrs[k])
    if (parent) parent.appendChild(e)
    return e
  }
  let svg,
    body,
    head,
    refs = {}
  function build() {
    botEl.innerHTML = ''
    svg = el('svg', { viewBox: '-200 -230 400 440' }, botEl)
    const defs = el('defs', {}, svg)
    const g1 = el('radialGradient', { id: 'gb', cx: '40%', cy: '30%', r: '75%' }, defs)
    el('stop', { offset: '0', 'stop-color': '#ffffff', 'stop-opacity': '.55' }, g1)
    el('stop', { offset: '.45', 'stop-color': '#ffffff', 'stop-opacity': '0' }, g1)
    body = el('g', {}, svg)
    refs = {}
    if (S.char === 'octo') drawOcto()
    else drawOwl()
    drawProps()
    drawOutfit()
  }
  function eyes(parent, y, dx, r, iris) {
    refs.eyes = []
    for (const s of [-1, 1]) {
      const g = el('g', { transform: `translate(${s * dx},${y})` }, parent)
      el('circle', { r, fill: '#fff' }, g)
      if (iris) el('circle', { r: r * 0.62, fill: iris }, g)
      const pupil = el('circle', { r: r * 0.42, fill: '#0b0d0e' }, g)
      el('circle', { r: r * 0.14, cx: -r * 0.18, cy: -r * 0.2, fill: '#fff' }, g)
      const cid = 'eyeclip' + ++eyes.n
      const cp = el('clipPath', { id: cid }, g)
      el('circle', { r }, cp)
      const lid = el(
        'rect',
        { x: -r - 2, y: -r - 2, width: 2 * r + 4, height: 0, fill: 'var(--lid)', 'clip-path': `url(#${cid})` },
        g
      )
      refs.eyes.push({ pupil, lid, r })
    }
  }
  eyes.n = 0
  function drawOcto() {
    refs.arms = []
    const armG = el('g', {}, body)
    for (let i = 0; i < 6; i++) {
      const p = el(
        'path',
        { fill: 'none', 'stroke-width': 24, 'stroke-linecap': 'round', class: 'limb' },
        armG
      )
      refs.arms.push(p)
    }
    head = el('g', {}, body)
    refs.skin = [
      el(
        'path',
        {
          d: 'M-118,-30 C-118,-150 118,-150 118,-30 C118,30 80,50 0,50 C-80,50 -118,30 -118,-30Z',
          class: 'skin',
        },
        head
      ),
    ]
    el(
      'path',
      {
        d: 'M-118,-30 C-118,-150 118,-150 118,-30 C118,30 80,50 0,50 C-80,50 -118,30 -118,-30Z',
        fill: 'url(#gb)',
      },
      head
    )
    for (const [x, y, r] of [
      [-70, -95, 7],
      [-52, -112, 4],
      [76, -88, 5],
    ])
      el('circle', { cx: x, cy: y, r, fill: '#fff', opacity: '.35' }, head)
    eyes(head, -30, 42, 26)
    refs.cheeks = [-78, 78].map((x) =>
      el('ellipse', { cx: x, cy: 8, rx: 16, ry: 9, fill: '#ff8fab', opacity: '.35' }, head)
    )
    refs.mouth = el(
      'path',
      { fill: 'none', stroke: '#0b0d0e', 'stroke-width': 5, 'stroke-linecap': 'round' },
      head
    )
    refs.top = -150
  }
  function drawOwl() {
    refs.wings = []
    const wingL = el(
      'path',
      { d: 'M-95,-10 C-150,30 -140,110 -80,135 C-95,80 -92,30 -95,-10Z', class: 'skin2' },
      body
    )
    const wingR = el(
      'path',
      { d: 'M95,-10 C150,30 140,110 80,135 C95,80 92,30 95,-10Z', class: 'skin2' },
      body
    )
    refs.wings = [wingL, wingR]
    refs.skin = [el('ellipse', { cx: 0, cy: 40, rx: 105, ry: 120, class: 'skin' }, body)]
    const belly = el('ellipse', { cx: 0, cy: 70, rx: 68, ry: 82, fill: '#eaf7f7' }, body)
    for (let r = 0; r < 4; r++)
      for (let c = -1; c <= 1; c++)
        el(
          'path',
          {
            d: `M${c * 28 - 10},${30 + r * 30} q10,10 20,0`,
            fill: 'none',
            stroke: '#9fcfd1',
            'stroke-width': 3,
            'stroke-linecap': 'round',
          },
          body
        )
    for (const x of [-30, 30])
      el(
        'path',
        {
          d: `M${x - 14},158 l8,14 m6,-14 l0,16 m6,-16 l-6,14`,
          stroke: '#f2c14e',
          'stroke-width': 5,
          'stroke-linecap': 'round',
        },
        body
      )
    head = el('g', {}, body)
    refs.skin.push(
      el(
        'path',
        {
          d: 'M-110,-60 C-110,-150 110,-150 110,-60 C110,0 60,20 0,20 C-60,20 -110,0 -110,-60Z',
          class: 'skin',
        },
        head
      )
    )
    el(
      'path',
      { d: 'M-96,-120 L-112,-175 L-62,-140Z M96,-120 L112,-175 L62,-140Z', class: 'skin2' },
      head
    )
    el(
      'path',
      {
        d: 'M-110,-60 C-110,-150 110,-150 110,-60 C110,0 60,20 0,20 C-60,20 -110,0 -110,-60Z',
        fill: 'url(#gb)',
      },
      head
    )
    for (const s of [-1, 1]) el('circle', { cx: s * 46, cy: -62, r: 44, fill: '#eaf7f7' }, head)
    eyes(head, -62, 46, 32, '#85CED1')
    el('path', { d: 'M-12,-30 L12,-30 L0,-8Z', fill: '#f2c14e' }, head)
    refs.cheeks = [-88, 88].map((x) =>
      el('ellipse', { cx: x, cy: -22, rx: 12, ry: 7, fill: '#ff8fab', opacity: '.3' }, head)
    )
    refs.glasses = el('g', { opacity: 0 }, head)
    for (const s of [-1, 1])
      el(
        'circle',
        { cx: s * 46, cy: -62, r: 38, fill: 'none', stroke: '#0b0d0e', 'stroke-width': 5 },
        refs.glasses
      )
    el(
      'path',
      { d: 'M-8,-64 q8,-8 16,0', fill: 'none', stroke: '#0b0d0e', 'stroke-width': 5 },
      refs.glasses
    )
    refs.top = -150
  }
  function drawProps() {
    const P = el('g', {}, svg)
    refs.props = {}
    const kb = el('g', { transform: 'translate(0,165)' }, P)
    el('rect', { x: -80, y: -14, width: 160, height: 32, rx: 8, fill: '#0b0d0e' }, kb)
    for (let i = 0; i < 9; i++)
      el(
        'rect',
        { x: -70 + i * 16, y: -6, width: 12, height: 8, rx: 2, fill: '#85CED1', opacity: '.8' },
        kb
      )
    refs.props.think = kb
    const calc = el('g', { transform: 'translate(120,60)' }, P)
    el('rect', { x: -26, y: -40, width: 52, height: 76, rx: 8, fill: '#0b0d0e' }, calc)
    el('rect', { x: -18, y: -32, width: 36, height: 16, rx: 3, fill: '#dff2f3' }, calc)
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 3; c++)
        el(
          'rect',
          { x: -18 + c * 13, y: -10 + r * 13, width: 10, height: 10, rx: 2, fill: '#85CED1' },
          calc
        )
    refs.props.price = calc
    const cal = el('g', { transform: 'translate(-125,50)' }, P)
    el(
      'rect',
      {
        x: -34,
        y: -34,
        width: 68,
        height: 64,
        rx: 8,
        fill: '#fff',
        stroke: '#0b0d0e',
        'stroke-width': 4,
      },
      cal
    )
    el('rect', { x: -34, y: -34, width: 68, height: 18, rx: 6, fill: '#e0565b' }, cal)
    const t = el(
      'text',
      {
        x: 0,
        y: 20,
        'text-anchor': 'middle',
        'font-size': 30,
        'font-weight': 700,
        'font-family': 'Instrument Sans',
      },
      cal
    )
    t.textContent = '15'
    refs.props.book = cal
    const fr = el('g', { transform: 'translate(125,40) rotate(8)' }, P)
    el(
      'rect',
      {
        x: -46,
        y: -34,
        width: 92,
        height: 66,
        rx: 6,
        fill: '#fff',
        stroke: '#0b0d0e',
        'stroke-width': 4,
      },
      fr
    )
    el('rect', { x: -38, y: -26, width: 76, height: 50, rx: 3, fill: '#2f5b1d' }, fr)
    el('path', { d: 'M-38,18 L-12,-6 L6,10 L18,0 L38,18Z', fill: '#d9b54a' }, fr)
    refs.props.work = fr
    const ant = el('g', { transform: `translate(0,${refs.top + 4})` }, P)
    el('line', { x1: 0, y1: 0, x2: 0, y2: -34, stroke: '#0b0d0e', 'stroke-width': 4 }, ant)
    refs.antBall = el(
      'circle',
      { cx: 0, cy: -38, r: 9, fill: '#85CED1', stroke: '#0b0d0e', 'stroke-width': 3 },
      ant
    )
    refs.props.ai = ant
    refs.zz = el(
      'text',
      {
        x: 90,
        y: refs.top + 20,
        'font-size': 34,
        'font-weight': 700,
        fill: '#ffffff',
        opacity: 0,
        'font-family': 'Instrument Sans',
      },
      P
    )
    refs.zz.textContent = 'z z'
    Object.values(refs.props).forEach((g) => g.setAttribute('opacity', 0))
    refs.propG = P
  }
  function drawOutfit() {
    const O = el('g', {}, head)
    refs.outfit = O
    const top = refs.top
    if (S.season === 'xmas') {
      el(
        'path',
        {
          d: `M-80,${top + 22} C-60,${top - 70} 70,${top - 80} 92,${top - 10} L120,${top + 10} L80,${top + 26}Z`,
          fill: '#d6334a',
        },
        O
      )
      el('rect', { x: -92, y: top + 14, width: 184, height: 24, rx: 12, fill: '#fff' }, O)
      el('circle', { cx: 122, cy: top + 12, r: 14, fill: '#fff' }, O)
      refs.lights = []
      for (let i = 0; i < 9; i++)
        refs.lights.push(
          el(
            'circle',
            {
              cx: -100 + i * 25,
              cy: (S.char === 'octo' ? 46 : 18) + Math.sin(i) * 6,
              r: 6,
              fill: ['#ffd447', '#e0565b', '#7cd992', '#85CED1'][i % 4],
            },
            S.char === 'octo' ? body : head
          )
        )
    } else if (S.season === 'ny') {
      el('path', { d: `M-30,${top + 16} L10,${top - 70} L46,${top + 14}Z`, fill: '#7b5cff' }, O)
      for (let i = 0; i < 4; i++)
        el('circle', { cx: -10 + i * 14, cy: top - 6 - i * 16, r: 5, fill: '#ffd447' }, O)
      el('circle', { cx: 10, cy: top - 74, r: 10, fill: '#ffd447' }, O)
    } else if (S.season === 'diwali') {
      for (const x of [-60, 0, 60]) {
        const d = el('g', { transform: `translate(${x},${S.char === 'octo' ? 150 : 185})` }, svg)
        el('path', { d: 'M-22,0 Q0,22 22,0Z', fill: '#c4622d' }, d)
        refs.flames = refs.flames || []
        refs.flames.push(el('path', { d: 'M0,-2 Q-7,-14 0,-28 Q7,-14 0,-2Z', fill: '#ffcc33' }, d))
      }
    } else if (S.season === 'night') {
      el(
        'path',
        {
          d: `M-90,${top + 26} C-70,${top - 50} 60,${top - 60} 96,${top}  C120,${top + 30} 150,${top + 60} 140,${top + 80} L80,${top + 26}Z`,
          fill: '#3b4b8a',
        },
        O
      )
      el('circle', { cx: 142, cy: top + 84, r: 13, fill: '#fff' }, O)
    }
  }

  /* ---------- behaviour ---------- */
  const say = (t, ms = 2200) => {
    sayEl.textContent = t
    sayEl.classList.add('on')
    clearTimeout(say.t)
    say.t = setTimeout(() => sayEl.classList.remove('on'), ms)
  }
  const setMood = (m, ms = 0) => {
    S.mood = m
    S.moodUntil = ms ? performance.now() + ms : 0
    stateEl.textContent = m
  }
  const ptr = { x: 0, y: 0 }
  addEventListener(
    'pointermove',
    (e) => {
      ptr.x = e.clientX
      ptr.y = e.clientY
    },
    { passive: true }
  )

  function armPath(i, t) {
    const n = 6,
      base = -95 + (i * 190) / (n - 1),
      side = base < 0 ? -1 : 1
    let len = 120,
      wig = Math.sin(t * 2 + i) * 18,
      lift = 0,
      tipX = base + side * 30 + wig,
      tipY = 40 + len
    const m = S.mood
    if (m === 'think' && (i === 2 || i === 3)) {
      tipX = i === 2 ? -30 : 30
      tipY = 150 + Math.abs(Math.sin(t * 18 + i * 1.7)) * -14
    }
    if ((m === 'wave' || m === 'happy') && i === 5) {
      tipX = 175
      tipY = -40 + Math.sin(t * 10) * 26
    }
    if (m === 'wave' && i === 0) {
      tipX = -175
      tipY = -40 + Math.sin(t * 10 + 1) * 26
    }
    if (m === 'price' && i === 5) {
      tipX = 120
      tipY = 70
    }
    if (m === 'book' && i === 0) {
      tipX = -125
      tipY = 70
    }
    if (m === 'work' && i === 5) {
      tipX = 110
      tipY = 60
    }
    if (m === 'dance') {
      tipX = base + side * 60 + Math.sin(t * 8 + i) * 50
      tipY = 60 + Math.cos(t * 8 + i) * 60
    }
    if (m === 'book' && S.celebrate > performance.now()) {
      tipX = base * 1.6
      tipY = -60 + Math.sin(t * 12 + i) * 20
    }
    const c1x = base + side * 10,
      c1y = 70,
      c2x = (base + tipX) / 2 + Math.sin(t * 3 + i * 2) * 30,
      c2y = (70 + tipY) / 2 + 20
    return `M${base},30 C${c1x},${c1y} ${c2x},${c2y} ${tipX},${tipY + lift}`
  }


  /* ---------- free-roaming activities (only while idle) ---------- */
  const A = { name: null, t0: 0, dur: 0, x: 0, y: 0, sx: 1, sy: 1, rot: 0, air: false, next: performance.now() + 3500, hops: [], said: false, bubble: null }
  const style = document.createElement('style')
  style.textContent = '#bot{width:min(50%,270px)!important}'
  document.head.appendChild(style)
  const ACTS = ['hop', 'swim', 'peek', 'juggle', 'coffee', 'read', 'selfie', 'yoga', 'chase', 'hop']
  const bounds = () => { const b = botEl.getBoundingClientRect(); return { bx: Math.max(0, (W - b.width / A.sx) / 2 - 10), by: Math.max(0, (H - b.height / A.sy) / 2 - 40) } }
  const rnd = (a) => (Math.random() * 2 - 1) * a
  function actProps() {
    const G = el('g', {}, svg); svg.__act = G; const P = {}
    P.juggle = el('g', {}, G); P.shells = [0, 1, 2].map((i) => el('path', { d: 'M-12,6 Q0,-16 12,6 Q0,12 -12,6Z', fill: ['#ffb3c7', '#ffd447', '#ffffff'][i], stroke: '#0b0d0e', 'stroke-width': 2 }, P.juggle))
    P.coffee = el('g', { transform: 'translate(-118,70)' }, G)
    el('rect', { x: -18, y: -20, width: 36, height: 40, rx: 6, fill: '#fff', stroke: '#0b0d0e', 'stroke-width': 4 }, P.coffee)
    el('path', { d: 'M18,-8 q14,0 14,10 q0,10 -14,10', fill: 'none', stroke: '#0b0d0e', 'stroke-width': 4 }, P.coffee)
    P.steam = [-8, 4].map((x) => el('path', { d: `M${x},-26 q-6,-10 0,-20 q6,-10 0,-20`, fill: 'none', stroke: '#ffffff', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.8 }, P.coffee))
    P.read = el('g', { transform: 'translate(0,110)' }, G)
    el('path', { d: 'M-70,-30 L0,-20 L0,40 L-70,30Z', fill: '#fff', stroke: '#0b0d0e', 'stroke-width': 4 }, P.read)
    el('path', { d: 'M70,-30 L0,-20 L0,40 L70,30Z', fill: '#f1f8f8', stroke: '#0b0d0e', 'stroke-width': 4 }, P.read)
    for (let i = 0; i < 3; i++) { el('line', { x1: -58, y1: -14 + i * 14, x2: -12, y2: -8 + i * 14, stroke: '#9fb0b0', 'stroke-width': 3 }, P.read); el('line', { x1: 12, y1: -8 + i * 14, x2: 58, y2: -14 + i * 14, stroke: '#9fb0b0', 'stroke-width': 3 }, P.read) }
    P.selfie = el('g', { transform: 'translate(150,-70) rotate(-12)' }, G)
    el('rect', { x: -22, y: -40, width: 44, height: 80, rx: 9, fill: '#0b0d0e' }, P.selfie)
    el('rect', { x: -17, y: -33, width: 34, height: 62, rx: 5, fill: '#85CED1' }, P.selfie)
    P.mat = el('rect', { x: -130, y: 190, width: 260, height: 14, rx: 7, fill: '#e0565b', opacity: 0.85 }, G)
    ;['juggle', 'coffee', 'read', 'selfie'].forEach((k) => P[k].setAttribute('opacity', 0)); P.mat.setAttribute('opacity', 0)
    svg.__P = P
  }
  function flash() { const f = document.createElement('div'); f.style.cssText = 'position:absolute;inset:0;background:#fff;opacity:.9;pointer-events:none;transition:opacity .5s'; tank.appendChild(f); requestAnimationFrame(() => requestAnimationFrame(() => (f.style.opacity = 0))); setTimeout(() => f.remove(), 600) }
  function start(name, now) {
    const { bx, by } = bounds()
    A.name = name; A.t0 = now; A.said = false; A.from = { x: A.x, y: A.y }
    if (name === 'hop') { A.hops = [0, 1, 2].map(() => ({ x: rnd(bx), y: rnd(by * 0.6) })); A.dur = 2400 }
    else if (name === 'swim') { A.dir = Math.random() < 0.5 ? -1 : 1; A.dur = 4200 }
    else if (name === 'peek') A.dur = 3600
    else if (name === 'chase') { A.target = { x: rnd(bx), y: rnd(by * 0.6) }; A.dur = 2600; A.bubble = { x: W / 2 + A.target.x, y: H / 2 + A.target.y - 40 } }
    else A.dur = 4200
  }
  const ease = (p) => p * p * (3 - 2 * p)
  function hopTo(from, to, p, h = 110) {
    const sq = p < 0.15 ? 1 - p / 0.15 : p > 0.85 ? (p - 0.85) / 0.15 : 0
    const air = p >= 0.15 && p <= 0.85; const q = air ? (p - 0.15) / 0.7 : p < 0.15 ? 0 : 1
    A.x = from.x + (to.x - from.x) * ease(q); A.y = from.y + (to.y - from.y) * ease(q) - Math.sin(q * Math.PI) * h
    A.sx = air ? 0.92 : 1 + sq * 0.16; A.sy = air ? 1.1 : 1 - sq * 0.18; A.rot = air ? (to.x - from.x) * 0.03 : 0; A.air = air
  }
  function runActivity(now, t) {
    if (!svg.__act) actProps()
    const P = svg.__P
    const free = (S.mood === 'idle' || S.mood === 'sleepy') && !reduced
    if (!free) { A.name = null; A.next = now + 5000 }
    if (!A.name && free && S.mood === 'idle' && now > A.next) start(ACTS[(Math.random() * ACTS.length) | 0], now)
    ;['juggle', 'coffee', 'read', 'selfie'].forEach((k) => P[k].setAttribute('opacity', A.name === k ? 1 : 0))
    P.mat.setAttribute('opacity', A.name === 'yoga' ? 0.85 : 0)
    A.air = false
    if (!A.name) {
      A.x += (0 - A.x) * 0.06; A.y += (0 - A.y) * 0.06; A.sx += (1 - A.sx) * 0.15; A.sy += (1 - A.sy) * 0.15; A.rot *= 0.85
    } else {
      const p = Math.min(1, (now - A.t0) / A.dur), n = A.name
      if (n === 'hop') {
        const seg = Math.min(2, Math.floor(p * 3)), sp = p * 3 - seg
        hopTo(seg === 0 ? A.from : A.hops[seg - 1], A.hops[seg], sp)
        if (!A.said) { say(S.char === 'owl' ? 'wheee!' : 'boing!', 1200); A.said = true }
      } else if (n === 'swim') {
        const { bx } = bounds(); const q = ease(p)
        A.x = A.dir * (-bx + 2 * bx * q); A.y = Math.sin(p * Math.PI * 4) * 30; A.rot = A.dir * 8 + Math.sin(p * 20) * 4; A.sx = 1 + Math.sin(p * 30) * 0.04; A.sy = 1 - Math.sin(p * 30) * 0.04; A.air = true
        if (!A.said) { say(S.char === 'owl' ? 'quick lap around the shop' : 'just keeping fit', 1600); A.said = true }
      } else if (n === 'peek') {
        const low = H * 0.36
        A.y = p < 0.2 ? A.from.y + (low - A.from.y) * ease(p / 0.2) : p < 0.45 ? low : p < 0.65 ? low - ease((p - 0.45) / 0.2) * H * 0.18 : low - H * 0.18 + ease((p - 0.65) / 0.35) * (H * 0.18 - low)
        A.x = A.from.x * (1 - p)
        if (p > 0.5 && !A.said) { say('peekaboo!', 1200); A.said = true }
      } else if (n === 'juggle') {
        P.shells.forEach((s, i) => { const a = t * 5 + (i * Math.PI * 2) / 3; s.setAttribute('transform', `translate(${Math.cos(a) * 60},${-190 - Math.abs(Math.sin(a)) * 60}) rotate(${a * 60})`) })
        A.y = Math.sin(t * 10) * 4
        if (!A.said) { say('look, juggling!', 1500); A.said = true }
      } else if (n === 'coffee') {
        P.steam.forEach((s, i) => s.setAttribute('transform', `translate(${Math.sin(t * 3 + i) * 3},${-((t * 20 + i * 10) % 14)})`))
        A.rot = Math.sin(t * 1.5) * 3
        if (!A.said) { say('coffee break', 1500); A.said = true }
      } else if (n === 'read') {
        A.rot = Math.sin(t * 0.8) * 2
        if (S.char === 'owl') refs.glasses.setAttribute('opacity', 1)
        if (!A.said) { say('reading up on Shopify…', 1600); A.said = true }
      } else if (n === 'selfie') {
        A.rot = -6
        if (p > 0.45 && !A.said) { say('say cheese!', 1200); flash(); A.said = true }
      } else if (n === 'yoga') {
        const s = Math.sin(p * Math.PI * 4); A.sy = 1 + s * 0.14; A.sx = 1 - s * 0.08; A.rot = Math.sin(p * Math.PI * 2) * 8
        if (!A.said) { say('stretch break', 1400); A.said = true }
      } else if (n === 'chase') {
        hopTo(A.from, A.target, Math.min(1, p / 0.7), 70)
        if (A.bubble && p < 0.72) { ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(A.bubble.x, A.bubble.y + Math.sin(t * 3) * 6, 26, 0, 7); ctx.stroke() }
        if (p >= 0.72 && A.bubble) { burst('spark', 24, A.bubble.x, A.bubble.y); A.bubble = null; say('pop!', 900) }
      }
      if (p >= 1) { A.name = null; A.next = now + 2500 + Math.random() * 3500 }
    }
    botEl.style.transform = `translate(calc(-50% + ${A.x}px), calc(-50% + ${A.y}px)) rotate(${A.rot}deg) scale(${A.sx},${A.sy})`
    if (S.char === 'owl' && A.air) { const f = Math.sin(t * 22) * 26; refs.wings[0].setAttribute('transform', `rotate(${f},-95,-10)`); refs.wings[1].setAttribute('transform', `rotate(${-f},95,-10)`) }
    if (S.char === 'octo' && A.air) refs.arms.forEach((a, i) => a.setAttribute('d', `M${-95 + i * 38},30 C${-95 + i * 38},80 ${-95 + i * 38 - A.rot * 6},120 ${-95 + i * 38 - A.rot * 10 + Math.sin(t * 10 + i) * 14},170`))
  }

  function frame(t) {
    const now = performance.now()
    t /= 1000
    if (S.moodUntil && now > S.moodUntil) setMood(S.season === 'night' ? 'sleepy' : 'idle')
    if (S.mood === 'listen' && now - S.lastInput > 1500)
      setMood(S.season === 'night' ? 'sleepy' : 'idle')
    // colour (octopus changes colour, owl tints feathers)
    const target =
      S.season === 'diwali' && S.mood === 'idle' ? [240, 190, 120] : COL[S.mood] || COL.idle
    S.col = S.col.map((v, i) => v + (target[i] - v) * 0.06)
    const c = `rgb(${S.col.map(Math.round)})`,
      c2 = `rgb(${S.col.map((v) => Math.round(v * 0.7))})`
    refs.skin.forEach((p) =>
      p.setAttribute(
        'fill',
        S.char === 'owl' ? `rgb(${S.col.map((v) => Math.round(v * 0.62))})` : c
      )
    )
    svg.querySelectorAll('.limb').forEach((p) => p.setAttribute('stroke', c2))
    svg
      .querySelectorAll('.skin2')
      .forEach((p) => p.setAttribute('fill', `rgb(${S.col.map((v) => Math.round(v * 0.5))})`))
    svg.style.setProperty(
      '--lid',
      S.char === 'owl' ? `rgb(${S.col.map((v) => Math.round(v * 0.62))})` : c
    )
    // body motion
    const bob =
      S.mood === 'laugh'
        ? Math.abs(Math.sin(t * 14)) * -16
        : S.mood === 'dance'
          ? Math.sin(t * 8) * 14
          : Math.sin(t * 1.6) * 8
    const lean = S.mood === 'listen' ? 10 : 0
    const tilt = S.mood === 'confused' ? -12 : S.mood === 'dance' ? Math.sin(t * 8) * 10 : 0
    body.setAttribute('transform', `translate(0,${bob + lean}) rotate(${tilt})`)
    if (S.char === 'owl') {
      S.spin += ((S.spinTarget || 0) - S.spin) * 0.08
      head.setAttribute('transform', `rotate(${S.spin + (S.mood === 'listen' ? 6 : 0)},0,-60)`)
      const flap =
        S.mood === 'dance' || S.mood === 'happy' || S.mood === 'wave'
          ? Math.sin(t * 14) * 18
          : S.mood === 'think'
            ? Math.sin(t * 20) * 6
            : Math.sin(t * 2) * 3
      refs.wings[0].setAttribute('transform', `rotate(${flap},-95,-10)`)
      refs.wings[1].setAttribute('transform', `rotate(${-flap},95,-10)`)
      refs.glasses.setAttribute('opacity', S.mood === 'price' || S.mood === 'think' ? 1 : 0)
    } else {
      refs.arms.forEach((a, i) => a.setAttribute('d', armPath(i, t)))
      head.setAttribute('transform', '')
      refs.mouth.setAttribute(
        'd',
        {
          laugh: 'M-22,14 Q0,44 22,14Z',
          happy: 'M-20,14 Q0,34 20,14',
          wave: 'M-20,14 Q0,34 20,14',
          book: 'M-22,14 Q0,40 22,14Z',
          confused: 'M-16,22 Q-4,14 8,22 Q14,26 18,20',
          sleepy: 'M-10,20 Q0,24 10,20',
          think: 'M-12,20 L12,20',
        }[S.mood] || 'M-16,16 Q0,28 16,16'
      )
      refs.mouth.setAttribute('fill', S.mood === 'laugh' || S.mood === 'book' ? '#0b0d0e' : 'none')
    }
    // eyes follow pointer, blink, sleepy
    const r = botEl.getBoundingClientRect(),
      cx = r.left + r.width / 2,
      cy = r.top + r.height * 0.4
    let dx = ptr.x - cx,
      dy = ptr.y - cy
    const d = Math.hypot(dx, dy) || 1
    if (S.mood === 'think') {
      dx = 0
      dy = 40
    } else if (S.mood === 'listen') {
      const ir = input.getBoundingClientRect()
      dx = ir.left - cx
      dy = ir.top - cy
    }
    const dd = Math.hypot(dx, dy) || 1
    if (now > S.blink) S.blink = now + 2500 + Math.random() * 3000
    const blinking = S.blink - now < 140
    refs.eyes.forEach(({ pupil, lid, r: er }) => {
      const k = er * 0.42
      pupil.setAttribute('cx', (dx / dd) * k * Math.min(1, d / 200))
      pupil.setAttribute('cy', (dy / dd) * k * Math.min(1, d / 200))
      const lidH =
        S.mood === 'sleepy' ? er * 1.15 : S.mood === 'laugh' ? er * 0.9 : blinking ? er * 2 + 4 : 0
      lid.setAttribute('height', lidH)
    })
    refs.cheeks.forEach((ch) =>
      ch.setAttribute(
        'opacity',
        S.mood === 'happy' || S.mood === 'wave' || S.blush > now ? 0.75 : 0.3
      )
    )
    // props
    for (const k in refs.props) refs.props[k].setAttribute('opacity', S.mood === k ? 1 : 0)
    if (S.mood === 'ai') refs.antBall.setAttribute('fill', `hsl(${(t * 120) % 360},70%,70%)`)
    refs.zz.setAttribute('opacity', S.mood === 'sleepy' ? 0.5 + Math.sin(t * 2) * 0.4 : 0)
    if (refs.lights)
      refs.lights.forEach((l, i) =>
        l.setAttribute('opacity', 0.5 + 0.5 * Math.sin(t * 4 + i * 1.3))
      )
    if (refs.flames)
      refs.flames.forEach((f, i) =>
        f.setAttribute(
          'transform',
          `scale(${1 + Math.sin(t * 9 + i) * 0.12},${1 + Math.cos(t * 7 + i) * 0.15})`
        )
      )
    fx(t)
    runActivity(now, t)
  }

  /* ---------- effects canvas ---------- */
  const cv = $('fx'),
    ctx = cv.getContext('2d')
  let W = 0,
    H = 0,
    parts = []
  const size = () => {
    const dpr = Math.min(2, devicePixelRatio || 1)
    W = tank.clientWidth
    H = tank.clientHeight
    cv.width = W * dpr
    cv.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  const ro = new ResizeObserver(size)
  ro.observe(tank)
  size()
  const burst = (kind, n, x = W / 2, y = H / 2) => {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2,
        s = 2 + Math.random() * 5
      parts.push({
        kind,
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - (kind === 'confetti' ? 4 : 0),
        life: 1,
        hue: Math.random() * 360,
        r: kind === 'ink' ? 10 + Math.random() * 26 : 3 + Math.random() * 4,
      })
    }
  }
  function fx(t) {
    ctx.clearRect(0, 0, W, H)
    if (S.season === 'xmas' && Math.random() < 0.5)
      parts.push({
        kind: 'snow',
        x: Math.random() * W,
        y: -5,
        vx: Math.random() - 0.5,
        vy: 0.6 + Math.random(),
        life: 1,
        r: 1.5 + Math.random() * 2.5,
      })
    if (S.season === 'ny' && Math.random() < 0.025)
      burst('spark', 50, Math.random() * W, H * (0.15 + Math.random() * 0.3))
    if (S.season === 'diwali' && Math.random() < 0.15)
      parts.push({
        kind: 'glow',
        x: Math.random() * W,
        y: H + 5,
        vx: 0,
        vy: -0.5 - Math.random(),
        life: 1,
        r: 2 + Math.random() * 3,
      })
    if ((S.season === '' || S.season === 'night') && Math.random() < 0.04)
      parts.push({
        kind: 'bubble',
        x: W / 2 + (Math.random() - 0.5) * 120,
        y: H * 0.55,
        vx: 0,
        vy: -0.8 - Math.random(),
        life: 1,
        r: 3 + Math.random() * 6,
      })
    parts = parts.filter((p) => p.life > 0 && p.y < H + 40)
    for (const p of parts) {
      p.x += p.vx
      p.y += p.vy
      if (p.kind === 'confetti' || p.kind === 'spark') {
        p.vy += 0.12
        p.life -= 0.012
      } else if (p.kind === 'ink') {
        p.vx *= 0.92
        p.vy *= 0.92
        p.r += 0.4
        p.life -= 0.01
      } else if (p.kind === 'bubble' || p.kind === 'glow') {
        p.x += Math.sin(t * 2 + p.r) * 0.4
        p.life -= 0.004
      } else p.life -= 0.003
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life))
      if (p.kind === 'bubble') {
        ctx.strokeStyle = 'rgba(255,255,255,.85)'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, 7)
        ctx.stroke()
      } else {
        ctx.fillStyle =
          p.kind === 'snow'
            ? '#fff'
            : p.kind === 'ink'
              ? '#0c1a1f'
              : p.kind === 'glow'
                ? '#ffcf5a'
                : `hsl(${p.hue},85%,62%)`
        ctx.beginPath()
        p.kind === 'confetti' ? ctx.rect(p.x, p.y, p.r * 2, p.r) : ctx.arc(p.x, p.y, p.r, 0, 7)
        ctx.fill()
      }
    }
    ctx.globalAlpha = 1
  }

  /* ---------- chat ---------- */
  const add = (who, text) => {
    const m = document.createElement('div')
    m.className = 'm ' + who
    m.textContent = text
    log.appendChild(m)
    log.scrollTop = log.scrollHeight
    return m
  }
  const JOKE = {
    octo: 'Why did the octopus hire us? It wanted all eight arms on the same team.',
    owl: 'Whooo builds the site and fills it with buyers? We do.',
  }
  const intents = [
    [/\b(dance|party)\b/i, 'dance', () => 'Watch this.'],
    [
      /(price|cost|how much|budget|quote|charge)/i,
      'price',
      () =>
        'Sample answer: every project gets a fixed price agreed upfront, paid in two milestones. Want a free audit so we can scope yours?',
    ],
    [
      /(book|audit|call|meet|schedule)/i,
      'book',
      () =>
        "Sample answer: let's book your free 15-minute audit. Pick a time and you'll get a punch list within 24 hours.",
    ],
    [
      /(work|portfolio|project|case|example)/i,
      'work',
      () =>
        'Sample answer: one recent build is Silvanza Resort, an eleven-page resort site with booking enquiries and a journal.',
    ],
    [
      /\b(ai|agent|agents|chatgpt|automation|automate)\b/i,
      'ai',
      () =>
        'Sample answer: we build AI agents for routine work like support replies and reports, and help AI assistants find your business.',
    ],
    [/(joke|funny|lol|haha)/i, 'laugh', () => JOKE[S.char]],
    [
      /\b(hi|hello|hey|thanks|thank you|yo)\b/i,
      'wave',
      () => 'Hey! Ask me about prices, our work, AI, or booking a free audit.',
    ],
  ]
  let busy = false
  function reply(q) {
    if (busy) return
    busy = true
    add('me', q)
    const dots = add('bot', '')
    dots.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>'
    setMood('think')
    setTimeout(
      () => {
        const hit = intents.find(([re]) => re.test(q))
        dots.remove()
        if (hit) {
          const [, mood, fn] = hit
          add('bot', fn())
          setMood(mood, mood === 'dance' ? 4500 : 4200)
          if (mood === 'book')
            setTimeout(() => {
              add('bot', 'Booked for tomorrow, 11:00 (demo). See you there!')
              S.celebrate = performance.now() + 2500
              burst('confetti', 140, W / 2, H * 0.4)
              say('Booked!')
            }, 1600)
          if (mood === 'laugh') say(S.char === 'owl' ? 'hoo hoo!' : 'hehe!')
          if (mood === 'dance') say('♪ ♫')
        } else {
          add('bot', 'Hmm, not sure about that one. Want me to pass it to a human on the team?')
          setMood('confused', 3500)
          if (S.char === 'octo') burst('ink', 14, W / 2, H * 0.55)
          else {
            S.spinTarget = (S.spinTarget || 0) + 20
            setTimeout(() => (S.spinTarget -= 20), 1200)
          }
        }
        if (S.season === 'diwali') burst('spark', 30, W / 2, H * 0.75)
        busy = false
      },
      1100 + Math.random() * 500
    )
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const q = input.value.trim()
    if (!q) return
    input.value = ''
    reply(q)
  })
  input.addEventListener('input', () => {
    S.lastInput = performance.now()
    if (!busy) setMood('listen')
  })
  const CH = [
    'How much does a website cost?',
    'Book a free audit',
    'Show me your work',
    'Can you build AI agents?',
    'Tell me a joke',
    'dance',
  ]
  chips.innerHTML = CH.map((c, i) => `<button type="button" id="chip${i}">${c}</button>`).join('')
  chips.addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (b) reply(b.textContent)
  })

  // poke
  botEl.addEventListener('click', () => {
    S.pokes++
    const now = performance.now()
    S.blush = now + 1500
    if (S.pokes % 5 === 0) {
      if (S.char === 'octo') {
        burst('ink', 60, W / 2, H * 0.5)
        say('Oops. Sorry!')
      } else {
        S.spinTarget = (S.spinTarget || 0) + 270
        setTimeout(() => (S.spinTarget -= 270), 1400)
        say('I can turn my head 270°!')
      }
      setMood('confused', 2000)
      return
    }
    const r = [
      ['happy', 'hehe, that tickles'],
      ['laugh', S.char === 'owl' ? 'hoo!' : 'teehee'],
      ['wave', 'hi there!'],
      ['dance', '♪'],
    ][S.pokes % 4]
    setMood(r[0], 1600)
    say(r[1], 1400)
  })

  // season + character switches
  const GREET = {
    '': "Hi, I'm Digi!",
    xmas: 'Merry Christmas!',
    ny: 'Happy New Year!',
    diwali: 'Happy Diwali!',
    night: 'yawn... still here',
  }
  document.querySelectorAll('.seasons button').forEach((b) =>
    b.addEventListener('click', () => {
      document
        .querySelectorAll('.seasons button')
        .forEach((x) => x.setAttribute('aria-pressed', x === b))
      S.season = b.dataset.s
      tank.className = 'tank ' + S.season
      build()
      setMood(S.season === 'night' ? 'sleepy' : 'wave', S.season === 'night' ? 0 : 1800)
      say(GREET[S.season])
      if (S.season === 'ny') burst('spark', 80, W / 2, H * 0.25)
    })
  )
  const sw = document.createElement('div')
  sw.className = 'seasons'
  sw.style.cssText = 'bottom:auto;top:14px;left:14px;right:auto'
  sw.setAttribute('role', 'group')
  sw.setAttribute('aria-label', 'Character')
  sw.innerHTML =
    '<button type="button" data-c="octo" aria-pressed="true">Octopus</button><button type="button" data-c="owl" aria-pressed="false">Owl</button>'
  tank.appendChild(sw)
  sw.querySelectorAll('button').forEach((b) =>
    b.addEventListener('click', () => {
      sw.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b))
      S.char = b.dataset.c
      build()
      setMood('wave', 1800)
      say(S.char === 'owl' ? "Hoo! I'm Digi." : "Hi, I'm Digi!")
    })
  )

  build()
  add('bot', "Hi, I'm Digi. Ask me anything about Digitribe, or poke me.")
  setTimeout(() => {
    setMood('wave', 1800)
    say("Hi, I'm Digi!")
  }, 600)
  let vis = true,
    raf = 0
  const loop = (t) => {
    frame(t)
    if (vis && !reduced) raf = requestAnimationFrame(loop)
  }
  new IntersectionObserver((es) =>
    es.forEach((e) => {
      vis = e.isIntersecting
      if (vis) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(loop)
      }
    })
  ).observe(tank)
  if (reduced) {
    frame(0)
    setInterval(() => frame(performance.now()), 500)
  }
})()
