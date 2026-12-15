/* Three concept demos. Each runs only while its section is on screen,
   pixel ratio is capped, and reduce-motion gets still frames. */
;(() => {
  const T = window.THREE
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const small = innerWidth < 760
  const ok = (() => {
    try {
      const c = document.createElement('canvas')
      return !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch (e) {
      return false
    }
  })()
  if (!T || !ok) {
    document.documentElement.classList.add('nogl')
  }

  const STAGES = [
    {
      k: 'Hero',
      a: 'Built to sell.',
      b: 'Made to grow.',
      p: 'Design, build and growth for brands that sell online. One senior team, start to finish.',
    },
    {
      k: 'Build',
      a: 'Websites and stores',
      b: 'that sell.',
      p: 'Shopify and custom builds, fast to load and made to convert.',
    },
    {
      k: 'Grow',
      a: 'Traffic that',
      b: 'pays back.',
      p: 'Paid ads and SEO run by the same people who built the pages.',
    },
    {
      k: 'AI',
      a: 'AI, where it',
      b: 'actually helps.',
      p: 'Agents for routine work, and search work so AI answers can find you.',
    },
    {
      k: 'Next step',
      a: 'Start with a',
      b: 'free audit.',
      p: '15 minutes on your site, ads and search. A short list of fixes within 24 hours.',
    },
  ]
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 }
  addEventListener(
    'pointermove',
    (e) => {
      mouse.x = (e.clientX / innerWidth) * 2 - 1
      mouse.y = -((e.clientY / innerHeight) * 2 - 1)
    },
    { passive: true }
  )
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
  const smooth = (a, b, v) => {
    const t = clamp((v - a) / (b - a))
    return t * t * (3 - 2 * t)
  }

  // HUD: stage copy + progress bar per track
  function hud(track) {
    const st = track.querySelector('[data-stage]'),
      bar = track.querySelector('[data-bar]')
    bar.innerHTML = STAGES.map(() => '<span><i></i></span>').join('')
    const fills = [...bar.querySelectorAll('i')]
    let cur = -1
    const show = (i) => {
      const s = STAGES[i]
      st.innerHTML = `<div class="k"><i></i>${s.k}</div><h3><span>${s.a}</span>${s.b}</h3><p>${s.p}</p>`
    }
    return (p) => {
      const i = Math.min(STAGES.length - 1, Math.floor(p * STAGES.length))
      fills.forEach((f, j) => {
        f.style.transform = `scaleX(${clamp(p * STAGES.length - j)})`
      })
      if (i !== cur) {
        if (cur < 0 || reduced) {
          cur = i
          show(i)
          return
        }
        cur = i
        st.classList.add('swap')
        setTimeout(() => {
          show(i)
          st.classList.remove('swap')
        }, 260)
      }
    }
  }

  function run(trackSel, mountId, build, opts = {}) {
    const track = document.querySelector(`.track[data-c="${trackSel}"]`)
    const el = document.getElementById(mountId)
    const setHud = hud(track)
    const prog = () => {
      const r = track.getBoundingClientRect()
      return clamp(-r.top / (r.height - innerHeight))
    }
    let r,
      s,
      c,
      api,
      ready = false,
      vis = false,
      raf = 0
    const size = () => {
      const w = el.clientWidth,
        h = el.clientHeight
      r.setSize(w, h, false)
      c.aspect = w / h
      c.updateProjectionMatrix()
    }
    const init = () => {
      r = new T.WebGLRenderer({
        antialias: !small,
        alpha: true,
        powerPreference: 'high-performance',
      })
      r.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.25 : 1.6))
      r.setClearColor(0, 0)
      el.appendChild(r.domElement)
      s = new T.Scene()
      c = new T.PerspectiveCamera(opts.fov || 35, 1, 0.1, 200)
      c.position.z = opts.z || 7
      api = build({ scene: s, camera: c, el, track })
      size()
      ready = true
    }
    const frame = (t) => {
      mouse.sx += (mouse.x - mouse.sx) * 0.05
      mouse.sy += (mouse.y - mouse.sy) * 0.05
      const p = prog()
      setHud(p)
      if (ready) {
        api.update(t / 1000, p)
        r.render(s, c)
      }
    }
    const loop = (t) => {
      if (!vis) return
      frame(t)
      raf = requestAnimationFrame(loop)
    }
    setHud(0)
    if (!T || !ok) {
      addEventListener('scroll', () => setHud(prog()), { passive: true })
      return
    }
    new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            if (!ready) init()
            if (!vis) {
              vis = true
              raf = requestAnimationFrame(loop)
            }
          } else {
            vis = false
            cancelAnimationFrame(raf)
          }
        }),
      { rootMargin: '100px 0px' }
    ).observe(track)
    new ResizeObserver(() => ready && size()).observe(el)
    if (reduced)
      addEventListener(
        'scroll',
        () => {
          if (vis) frame(4000)
        },
        { passive: true }
      )
  }
  if (!T || !ok) return

  /* A. The Loop: one liquid-glass ribbon whose path morphs per stage */
  run(
    'loop',
    'cLoop',
    ({ scene: s }) => {
      const L = small ? 360 : 640,
        R = small ? 14 : 22
      const n = (L + 1) * (R + 1)
      const aT = new Float32Array(n),
        aA = new Float32Array(n),
        pos = new Float32Array(n * 3),
        idx = []
      for (let i = 0; i <= L; i++)
        for (let j = 0; j <= R; j++) {
          const k = i * (R + 1) + j
          aT[k] = i / L
          aA[k] = (j / R) * Math.PI * 2
        }
      for (let i = 0; i < L; i++)
        for (let j = 0; j < R; j++) {
          const a = i * (R + 1) + j,
            b = a + R + 1
          idx.push(a, b, a + 1, b, b + 1, a + 1)
        }
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.BufferAttribute(pos, 3))
      g.setAttribute('aT', new T.BufferAttribute(aT, 1))
      g.setAttribute('aA', new T.BufferAttribute(aA, 1))
      g.setIndex(idx)
      const mat = new T.ShaderMaterial({
        uniforms: { uS: { value: 0 }, uT: { value: 0 } },
        vertexShader: `
        attribute float aT; attribute float aA; uniform float uS; uniform float uT;
        varying vec3 vN; varying vec3 vV; varying float vT;
        vec3 sh(int i,float t){
          float th=6.2831853*t;
          if(i==1){ float c=cos(th),s=sin(th); return vec3(2.3*sign(c)*pow(abs(c),0.25),1.35*sign(s)*pow(abs(s),0.25),0.10*sin(th*3.0)); }
          if(i==2){ return vec3(mix(-2.8,2.8,t),-1.25+2.4*pow(t,1.4)+0.26*sin(t*14.0),0.4*sin(t*6.2831)); }
          if(i==3){ return 0.5*vec3(sin(th)+2.0*sin(2.0*th),cos(th)-2.0*cos(2.0*th),-sin(3.0*th)*1.3); }
          return vec3(1.6*cos(th),1.6*sin(th),0.25*sin(th*3.0+uT*0.6));
        }
        vec3 path(float t){
          float s=clamp(uS,0.0,4.0); int a=int(floor(s)); int b=a<4?a+1:4; float f=smoothstep(0.0,1.0,s-float(a));
          return mix(sh(a,t),sh(b,t),f);
        }
        void main(){
          float t=aT; vec3 P=path(t);
          vec3 Tg=normalize(path(min(t+0.002,1.0))-path(max(t-0.002,0.0))+vec3(1e-5));
          vec3 up=abs(Tg.z)>0.9?vec3(0.0,1.0,0.0):vec3(0.0,0.0,1.0);
          vec3 N=normalize(cross(Tg,up)); vec3 B=cross(Tg,N);
          float r=0.085*(0.85+0.15*sin(t*40.0-uT*2.0));
          vec3 nn=cos(aA)*N+sin(aA)*B;
          vec4 mv=modelViewMatrix*vec4(P+nn*r,1.0);
          vN=normalize(normalMatrix*nn); vV=normalize(-mv.xyz); vT=t;
          gl_Position=projectionMatrix*mv;
        }`,
        fragmentShader: `
        uniform float uT; varying vec3 vN; varying vec3 vV; varying float vT;
        void main(){
          vec3 n=normalize(vN); float f=pow(1.0-max(dot(n,vV),0.0),2.0);
          vec3 L=normalize(vec3(-0.4,0.7,0.6)); vec3 H=normalize(L+vV);
          float spec=pow(max(dot(n,H),0.0),80.0); float diff=max(dot(n,L),0.0);
          vec3 deep=vec3(0.047,0.204,0.212); vec3 aqua=vec3(0.522,0.808,0.820);
          vec3 iri=0.5+0.5*cos(6.2831*(f*0.6+vec3(0.0,0.12,0.25)));
          vec3 c=mix(deep,aqua,0.55+diff*0.4+f*0.3);
          c=mix(c,vec3(0.85,0.97,0.96),f*0.25);
          float flow=smoothstep(0.92,1.0,sin(vT*70.0-uT*3.0));
          c+=vec3(0.85,1.0,1.0)*(spec*1.2+flow*0.35);
          gl_FragColor=vec4(c,1.0);
        }`,
      })
      const mesh = new T.Mesh(g, mat)
      mesh.frustumCulled = false
      const grp = new T.Group()
      grp.add(mesh)
      s.add(grp)
      return {
        update(t, p) {
          mat.uniforms.uT.value = t
          mat.uniforms.uS.value += (Math.min(4, Math.max(0, p * 5.6 - 0.6)) - mat.uniforms.uS.value) * 0.09
          grp.position.x = innerWidth > 820 ? 1.5 : 0
          grp.position.y = innerWidth > 820 ? 0.3 : 0.9
          grp.rotation.set(-0.25 + mouse.sy * 0.25, t * 0.12 + mouse.sx * 0.45, 0)
          const sc = innerWidth > 820 ? 1 : 0.72
          grp.scale.setScalar(sc)
        },
      }
    },
    { z: 8 }
  )

  /* B. The Dive: colour deepens with scroll; splash, plankton, glow, rising bubbles */
  const NOISE = `vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x,289.0);}vec4 tis(vec4 r){return 1.79284291400159-0.85373472095314*r;}
  float snoise(vec3 v){const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+2.0*C.xxx;vec3 x3=x0-1.0+3.0*C.xxx;i=mod(i,289.0);vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));float n_=1.0/7.0;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);vec4 nm=tis(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=nm.x;p1*=nm.y;p2*=nm.z;p3*=nm.w;vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`
  const diveStick = document.getElementById('diveStick')
  const stops = [
    [0, [133, 206, 209]],
    [0.22, [42, 141, 146]],
    [0.45, [12, 52, 54]],
    [0.7, [6, 22, 24]],
    [0.86, [12, 52, 54]],
    [1, [133, 206, 209]],
  ]
  const colAt = (p) => {
    for (let i = 1; i < stops.length; i++)
      if (p <= stops[i][0]) {
        const [a, ca] = stops[i - 1],
          [b, cb] = stops[i]
        const f = (p - a) / (b - a)
        return ca.map((v, k) => Math.round(v + (cb[k] - v) * f))
      }
    return stops[stops.length - 1][1]
  }
  run(
    'dive',
    'cDive',
    ({ scene: s }) => {
      const blobM = new T.ShaderMaterial({
        transparent: true,
        uniforms: { uT: { value: 0 }, uO: { value: 1 } },
        vertexShader:
          NOISE +
          `uniform float uT;varying vec3 vN;varying vec3 vV;varying float vz;void main(){float n=snoise(normal*1.5+uT*0.3)+0.35*snoise(normal*3.2-uT*0.4);vz=n;vec4 mv=modelViewMatrix*vec4(position+normal*n*0.3,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
        fragmentShader: `uniform float uO;varying vec3 vN;varying vec3 vV;varying float vz;void main(){float f=pow(1.0-max(dot(normalize(vN),vV),0.0),2.2);vec3 c=mix(vec3(0.05,0.25,0.27),vec3(0.9,0.98,0.98),smoothstep(-0.5,1.0,vz)*0.5+f*0.7);gl_FragColor=vec4(c,uO*0.95);}`,
      })
      const blob = new T.Mesh(new T.IcosahedronGeometry(1.3, small ? 24 : 48), blobM)
      s.add(blob)
      const N = small ? 2500 : 5000,
        pp = new Float32Array(N * 3),
        sp = new Float32Array(N)
      for (let i = 0; i < N; i++) {
        pp.set(
          [(Math.random() - 0.5) * 14, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 6],
          i * 3
        )
        sp[i] = 0.3 + Math.random()
      }
      const pg = new T.BufferGeometry()
      pg.setAttribute('position', new T.BufferAttribute(pp, 3))
      const pm = new T.PointsMaterial({
        color: 0x9fe3e6,
        size: 0.035,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: T.AdditiveBlending,
      })
      s.add(new T.Points(pg, pm))
      const nodes = []
      for (let i = 0; i < 40; i++)
        nodes.push(
          new T.Vector3(
            (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 3.6,
            (Math.random() - 0.5) * 3
          )
        )
      const lp = []
      nodes.forEach((a, i) =>
        nodes.forEach((b, j) => {
          if (j > i && a.distanceTo(b) < 1.5) lp.push(a.x, a.y, a.z, b.x, b.y, b.z)
        })
      )
      const lg = new T.BufferGeometry()
      lg.setAttribute('position', new T.Float32BufferAttribute(lp, 3))
      const lm = new T.LineBasicMaterial({
        color: 0x85ced1,
        transparent: true,
        opacity: 0,
        blending: T.AdditiveBlending,
      })
      const nm = new T.PointsMaterial({
        color: 0xe6fbfb,
        size: 0.12,
        transparent: true,
        opacity: 0,
        blending: T.AdditiveBlending,
      })
      const net = new T.Group()
      net.add(new T.LineSegments(lg, lm))
      net.add(new T.Points(new T.BufferGeometry().setFromPoints(nodes), nm))
      s.add(net)
      return {
        update(t, p) {
          const c = colAt(p)
          diveStick.style.background = `rgb(${c})`
          diveStick.parentElement.parentElement.classList.toggle('light', p < 0.12 || p > 0.92)
          blobM.uniforms.uT.value = t
          blobM.uniforms.uO.value = 1 - smooth(0.12, 0.3, p) + smooth(0.88, 1, p)
          const back = smooth(0.86, 1, p)
          blob.position.set(
            (innerWidth > 820 ? 2 : 0) + mouse.sx * 0.3,
            -p * 9 * (1 - back) + back * 0.2 + mouse.sy * 0.2,
            0
          )
          blob.rotation.set(t * 0.1, t * 0.14 + mouse.sx * 0.4, 0)
          pm.opacity = smooth(0.15, 0.3, p) * (1 - smooth(0.92, 1, p)) * 0.9
          const rise = smooth(0.72, 0.9, p)
          for (let i = 0; i < N; i++) {
            let y = pp[i * 3 + 1] + (0.002 + rise * 0.05) * sp[i] * (reduced ? 0 : 1)
            if (y > 4.5) y = -4.5
            pp[i * 3 + 1] = y
          }
          pg.attributes.position.needsUpdate = true
          const nOn = smooth(0.5, 0.62, p) * (1 - smooth(0.76, 0.86, p))
          lm.opacity = nOn * 0.35
          nm.opacity = nOn
          net.rotation.y = t * 0.08 + mouse.sx * 0.3
          net.position.x = innerWidth > 820 ? 1.6 : 0
        },
      }
    },
    { z: 8 }
  )

  /* C. Proof-first: real project frames in a lit space, camera travels past them */
  run(
    'proof',
    'cProof',
    ({ scene: s, camera: c }) => {
      s.fog = new T.Fog(0x0b0d0e, 6, 22)
      const items = [
        { src: 'silvanza-hero.jpg', x: 1.4 },
        { src: 'silvanza-rooms.jpg', x: -1.4 },
        { draw: 'gf1', x: 1.4 },
        { draw: 'gf2', x: -1.4 },
        { draw: 'cta', x: 0 },
      ]
      const drawCard = (kind) => {
        const cv = document.createElement('canvas')
        cv.width = 1024
        cv.height = 640
        const x = cv.getContext('2d')
        if (kind === 'cta') {
          const g = x.createLinearGradient(0, 0, 1024, 640)
          g.addColorStop(0, '#85CED1')
          g.addColorStop(1, '#2a8d92')
          x.fillStyle = g
          x.fillRect(0, 0, 1024, 640)
          x.fillStyle = '#0b0d0e'
          x.font = '700 64px Instrument Sans, sans-serif'
          x.fillText('Your project', 70, 330)
          x.font = '500 30px monospace'
          x.fillText('next case study', 72, 390)
          return new T.CanvasTexture(cv)
        }
        const g = x.createRadialGradient(760, 100, 40, 600, 320, 760)
        g.addColorStop(0, '#d9b54a')
        g.addColorStop(0.5, '#6c8a2e')
        g.addColorStop(1, '#16300f')
        x.fillStyle = g
        x.fillRect(0, 0, 1024, 640)
        const ph = (px, py) => {
          x.fillStyle = '#0b0d0e'
          x.beginPath()
          x.roundRect(px, py, 230, 470, 34)
          x.fill()
          x.fillStyle = '#f6f3e6'
          x.beginPath()
          x.roundRect(px + 12, py + 12, 206, 446, 26)
          x.fill()
          x.fillStyle = '#1d3a12'
          x.font = '700 22px sans-serif'
          x.fillText('Golden Farms', px + 30, py + 56)
          const rows =
            kind === 'gf1'
              ? ['#d9b54a', '#e7dfbf', '#e7dfbf', '#2f5b1d', '#e7dfbf']
              : ['#2f5b1d', '#e7dfbf', '#d9b54a', '#e7dfbf', '#e7dfbf']
          rows.forEach((cl, k) => {
            x.fillStyle = cl
            x.beginPath()
            x.roundRect(px + 28, py + 80 + k * 72, 174, 56, 12)
            x.fill()
          })
        }
        ph(560, 80)
        ph(820, 120)
        x.fillStyle = 'rgba(255,255,255,.92)'
        x.font = '500 26px monospace'
        x.fillText('placeholder · app screens to come', 60, 590)
        return new T.CanvasTexture(cv)
      }
      const loader = new T.TextureLoader(),
        planes = []
      items.forEach((it, i) => {
        const mat = new T.MeshBasicMaterial({ color: 0xffffff, fog: true })
        if (it.src)
          loader.load(it.src, (tx) => {
            mat.map = tx
            mat.needsUpdate = true
          })
        else mat.map = drawCard(it.draw)
        const m = new T.Mesh(new T.PlaneGeometry(3.6, 2.25), mat)
        const z = -i * 5
        m.position.set(it.x, 0, z)
        m.rotation.y = -it.x * 0.12
        const glow = new T.Mesh(
          new T.PlaneGeometry(3.9, 2.55),
          new T.MeshBasicMaterial({ color: 0x85ced1, transparent: true, opacity: 0.12, fog: true })
        )
        glow.position.set(it.x + 0.12, -0.14, z - 0.05)
        glow.rotation.y = m.rotation.y
        s.add(glow)
        s.add(m)
        planes.push(m)
      })
      const dots = new Float32Array(1200 * 3)
      for (let i = 0; i < 1200; i++)
        dots.set(
          [(Math.random() - 0.5) * 16, (Math.random() - 0.5) * 9, 4 - Math.random() * 30],
          i * 3
        )
      const dg = new T.BufferGeometry()
      dg.setAttribute('position', new T.BufferAttribute(dots, 3))
      s.add(
        new T.Points(
          dg,
          new T.PointsMaterial({
            color: 0x85ced1,
            size: 0.025,
            transparent: true,
            opacity: 0.6,
            fog: true,
          })
        )
      )
      return {
        update(t, p) {
          const f = p * (items.length - 1),
            i = Math.floor(f),
            k = smooth(0.25, 0.75, f - i)
          const a = items[Math.min(i, items.length - 1)],
            b = items[Math.min(i + 1, items.length - 1)]
          const zx = -(i + k) * 5
          const wide = innerWidth > 820
          c.position.set(
            (a.x + (b.x - a.x) * k) * (wide ? -0.35 : 0.9) + mouse.sx * 0.25,
            0.15 + mouse.sy * 0.15,
            zx + (wide ? 4.6 : 6.2)
          )
          c.lookAt((a.x + (b.x - a.x) * k) * (wide ? 0.6 : 1), 0, zx)
        const W = innerWidth, H = innerHeight
        if (wide) c.setViewOffset(W, H, -W * 0.27, 0, W, H)
        else c.clearViewOffset()
          planes.forEach((m, j) => {
            m.position.y = Math.sin(t * 0.6 + j) * 0.05
          })
        },
      }
    },
    { z: 5, fov: 40 }
  )
})()
