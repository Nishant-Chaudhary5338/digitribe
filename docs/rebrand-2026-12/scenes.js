/* Digitribe prototype: one WebGL scene per section.
   Performance rules: lazy init near the viewport, render only while visible,
   pixel ratio capped, lighter geometry on small screens, a single still frame
   under prefers-reduced-motion, and no WebGL at all if it is unavailable. */
{
  const T = window.THREE
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const small = innerWidth < 760
  const hasGL = (() => {
    try {
      const c = document.createElement('canvas')
      return !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch (e) {
      return false
    }
  })()
  if (!T || !hasGL) throw new Error('no-webgl: flat fallback stays')
  document.documentElement.classList.add('gl3')

  const AQUA = new T.Color('#85CED1'),
    DEEP = new T.Color('#0c3436'),
    LIGHT = new T.Color('#e6f7f7')
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 }
  addEventListener(
    'pointermove',
    (e) => {
      mouse.x = (e.clientX / innerWidth) * 2 - 1
      mouse.y = -((e.clientY / innerHeight) * 2 - 1)
    },
    { passive: true }
  )

  const progress = (el) => {
    const r = el.getBoundingClientRect()
    return Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)))
  }

  // Shared scene runner: one renderer per container, created lazily.
  function scene(id, build, opts = {}) {
    const el = document.getElementById(id)
    if (!el) return
    let r,
      s,
      c,
      api,
      vis = false,
      ready = false,
      raf = 0
    const init = () => {
      r = new T.WebGLRenderer({
        antialias: !small,
        alpha: true,
        powerPreference: 'high-performance',
      })
      r.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.25 : 1.5))
      r.setClearColor(0x000000, 0)
      el.appendChild(r.domElement)
      s = new T.Scene()
      c = new T.PerspectiveCamera(opts.fov || 35, 1, 0.1, 100)
      c.position.z = opts.z || 6
      api = build({ renderer: r, scene: s, camera: c, el })
      size()
      ready = true
    }
    const size = () => {
      const w = el.clientWidth,
        h = el.clientHeight
      if (!w || !h) return
      r.setSize(w, h, false)
      c.aspect = w / h
      c.updateProjectionMatrix()
      api.resize && api.resize(w, h)
    }
    const frame = (t) => {
      mouse.sx += (mouse.x - mouse.sx) * 0.05
      mouse.sy += (mouse.y - mouse.sy) * 0.05
      api.update(t / 1000, progress(el))
      r.render(s, c)
    }
    const loop = (t) => {
      if (!vis) return
      frame(t)
      raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting && !ready) init()
          if (e.isIntersecting && !vis) {
            vis = true
            if (reduced) frame(4000)
            else raf = requestAnimationFrame(loop)
          } else if (!e.isIntersecting && vis) {
            vis = false
            cancelAnimationFrame(raf)
          }
        }
      },
      { rootMargin: '150px 0px' }
    )
    io.observe(el)
    const ro = new ResizeObserver(() => ready && size())
    ro.observe(el)
    return { el }
  }

  const NOISE = `
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x,289.0);}
  vec4 tis(vec4 r){return 1.79284291400159-0.85373472095314*r;}
  float snoise(vec3 v){
    const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
    vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+2.0*C.xxx;vec3 x3=x0-1.0+3.0*C.xxx;
    i=mod(i,289.0);
    vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
    float n_=1.0/7.0;vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
    vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
    vec4 nm=tis(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=nm.x;p1*=nm.y;p2*=nm.z;p3*=nm.w;
    vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
    return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }`

  /* 1. Hero: liquid aqua splash */
  scene('gHero', ({ scene: s }) => {
    const geo = new T.IcosahedronGeometry(1.6, small ? 24 : 56)
    const mat = new T.ShaderMaterial({
      transparent: true,
      uniforms: {
        uT: { value: 0 },
        uAmp: { value: 0.28 },
        uA: { value: AQUA },
        uD: { value: DEEP },
        uL: { value: LIGHT },
      },
      vertexShader:
        NOISE +
        `
        uniform float uT; uniform float uAmp; varying vec3 vN; varying vec3 vV; varying float vNz;
        void main(){
          float n=snoise(normal*1.4+vec3(uT*0.25));
          float n2=snoise(normal*3.0-vec3(uT*0.4))*0.35;
          vNz=n+n2;
          vec3 p=position+normal*(n+n2)*uAmp;
          vec4 mv=modelViewMatrix*vec4(p,1.0);
          vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz);
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader: `
        uniform vec3 uA; uniform vec3 uD; uniform vec3 uL; varying vec3 vN; varying vec3 vV; varying float vNz;
        void main(){
          float f=pow(1.0-max(dot(normalize(vN),normalize(vV)),0.0),2.2);
          vec3 c=mix(uD,uA,smoothstep(-0.6,0.9,vNz)*0.75+f*0.6);
          c+=uL*pow(f,5.0)*0.9;
          gl_FragColor=vec4(c,0.94);
        }`,
    })
    const blob = new T.Mesh(geo, mat)
    s.add(blob)
    return {
      update(t, p) {
        const k = Math.min(1, scrollY / innerHeight)
        mat.uniforms.uT.value = t
        mat.uniforms.uAmp.value = 0.26 + k * 0.35
        blob.position.set(
          mouse.sx * 0.35 + 1.9 * (innerWidth > 900 ? 1 : 0),
          (small ? -3.2 : -2.25) + k * 1.6 + mouse.sy * 0.2,
          0
        )
        blob.scale.setScalar(1 + k * 0.35)
        blob.rotation.set(t * 0.08 + mouse.sy * 0.3, t * 0.12 + mouse.sx * 0.4, 0)
      },
    }
  })

  /* 2. Work: curved 3D reel */
  scene(
    'gReel',
    ({ scene: s, el }) => {
      const R = 5.2,
        N = 12
      const group = new T.Group()
      s.add(group)
      const labels = [
        'Silvanza · home',
        'Silvanza · rooms',
        'Golden Farms · ordering',
        'Golden Farms · dealers',
        'AI support agent',
        'Shopify sprint',
        'Search audit',
        'Resort campaign',
        'Brand system',
        'Analytics',
        'Booking flow',
        'Launch campaign',
      ]
      const imgs = ['silvanza-hero.jpg', 'silvanza-rooms.jpg']
      const card = (label, i) => {
        const cv = document.createElement('canvas')
        cv.width = 512
        cv.height = 320
        const x = cv.getContext('2d')
        const g = x.createRadialGradient(360, 60, 10, 260, 160, 420)
        const pal = [
          ['#85CED1', '#0c3436'],
          ['#d9b54a', '#16300f'],
          ['#c9e7e3', '#2a8d92'],
          ['#14191a', '#3fa9ae'],
        ][i % 4]
        g.addColorStop(0, pal[0])
        g.addColorStop(1, pal[1])
        x.fillStyle = g
        x.fillRect(0, 0, 512, 320)
        x.font = '500 22px monospace'
        x.fillStyle = 'rgba(255,255,255,.92)'
        x.fillRect(22, 262, x.measureText(label).width + 26, 36)
        x.fillStyle = '#0b0d0e'
        x.font = '500 22px monospace'
        x.fillText(label, 34, 288)
        return new T.CanvasTexture(cv)
      }
      const loader = new T.TextureLoader()
      for (let i = 0; i < N; i++) {
        const geo = new T.PlaneGeometry(2.3, 1.44, 24, 1)
        const pos = geo.attributes.position
        for (let v = 0; v < pos.count; v++) {
          const px = pos.getX(v)
          pos.setZ(v, R * Math.cos(px / R) - R)
          pos.setX(v, R * Math.sin(px / R))
        }
        const mat = new T.MeshBasicMaterial({
          map: card(labels[i], i),
          side: T.DoubleSide,
          transparent: true,
        })
        if (imgs[i])
          loader.load(imgs[i], (tx) => {
            mat.map = tx
            mat.needsUpdate = true
          })
        const m = new T.Mesh(geo, mat)
        const a = (i / N) * Math.PI * 2
        m.position.set(Math.sin(a) * R, 0, Math.cos(a) * R)
        m.rotation.y = a
        group.add(m)
      }
      let drag = 0,
        vel = 0,
        down = false,
        lastX = 0
      el.addEventListener('pointerdown', (e) => {
        down = true
        lastX = e.clientX
        el.setPointerCapture(e.pointerId)
      })
      el.addEventListener('pointermove', (e) => {
        if (!down) return
        vel = (e.clientX - lastX) * 0.004
        drag += vel
        lastX = e.clientX
      })
      el.addEventListener('pointerup', () => {
        down = false
      })
      return {
        update(t, p) {
          if (!down) {
            drag += vel
            vel *= 0.94
          }
          group.rotation.y = p * Math.PI * 1.4 + drag + t * 0.03
          group.rotation.x = 0.04 + mouse.sy * 0.04
          group.children.forEach((m) => {
            const wz = new T.Vector3().setFromMatrixPosition(m.matrixWorld).z
            m.material.opacity = 0.25 + 0.75 * Math.min(1, Math.max(0, (wz + R) / (2 * R)))
          })
        },
      }
    },
    { z: 9.4, fov: 34 }
  )

  /* 3. Capabilities: particle morph, one shape per capability */
  let capTarget = 0
  window.__setCapShape = (i) => {
    capTarget = i
  }
  scene('gCaps', ({ scene: s }) => {
    const n = small ? 3000 : 6000
    const shapes = [
      new Float32Array(n * 3),
      new Float32Array(n * 3),
      new Float32Array(n * 3),
      new Float32Array(n * 3),
    ]
    for (let i = 0; i < n; i++) {
      const k = i * 3,
        u = Math.random(),
        v = Math.random()
      // build: a cube lattice
      const g = 9,
        cx = (i % g) / (g - 1) - 0.5,
        cy = (Math.floor(i / g) % g) / (g - 1) - 0.5,
        cz = (Math.floor(i / (g * g)) % g) / (g - 1) - 0.5
      shapes[0].set([cx * 2.2 + (Math.random() - 0.5) * 0.05, cy * 2.2, cz * 2.2], k)
      // grow: a rising wave surface
      const gx = (u - 0.5) * 3.6,
        gz = (v - 0.5) * 3.6
      shapes[1].set(
        [gx, Math.sin(gx * 1.6) * 0.35 + Math.cos(gz * 1.4) * 0.35 + (gx + 1.8) * 0.25 - 0.4, gz],
        k
      )
      // agents: a sphere shell
      const th = u * Math.PI * 2,
        ph = Math.acos(2 * v - 1),
        rr = 1.45 + (Math.random() - 0.5) * 0.06
      shapes[2].set(
        [rr * Math.sin(ph) * Math.cos(th), rr * Math.sin(ph) * Math.sin(th), rr * Math.cos(ph)],
        k
      )
      // search: a torus ring (a lens)
      const a = u * Math.PI * 2,
        b = v * Math.PI * 2,
        R = 1.25,
        rt = 0.42
      shapes[3].set(
        [
          (R + rt * Math.cos(b)) * Math.cos(a),
          rt * Math.sin(b),
          (R + rt * Math.cos(b)) * Math.sin(a),
        ],
        k
      )
    }
    const geo = new T.BufferGeometry()
    shapes.forEach((arr, i) =>
      geo.setAttribute(i === 0 ? 'position' : 'p' + i, new T.BufferAttribute(arr, 3))
    )
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: {
        uS: { value: 0 },
        uT: { value: 0 },
        uC: { value: AQUA },
        uPR: { value: Math.min(devicePixelRatio, 1.5) },
      },
      vertexShader: `
        attribute vec3 p1; attribute vec3 p2; attribute vec3 p3;
        uniform float uS; uniform float uT; uniform float uPR; varying float vA;
        void main(){
          float s=clamp(uS,0.0,3.0); vec3 p;
          if(s<1.0) p=mix(position,p1,smoothstep(0.0,1.0,s));
          else if(s<2.0) p=mix(p1,p2,smoothstep(0.0,1.0,s-1.0));
          else p=mix(p2,p3,smoothstep(0.0,1.0,s-2.0));
          p+=0.03*vec3(sin(uT+p.y*4.0),cos(uT+p.x*4.0),sin(uT+p.z*4.0));
          vec4 mv=modelViewMatrix*vec4(p,1.0);
          gl_PointSize=uPR*3.2*(6.0/-mv.z); vA=clamp(1.2-(-mv.z-4.5)*0.35,0.25,1.0);
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader: `
        uniform vec3 uC; varying float vA;
        void main(){ vec2 d=gl_PointCoord-0.5; float a=smoothstep(0.5,0.1,length(d)); gl_FragColor=vec4(uC,a*vA*0.75); }`,
    })
    const pts = new T.Points(geo, mat)
    s.add(pts)
    return {
      update(t) {
        mat.uniforms.uT.value = t
        mat.uniforms.uS.value += (capTarget - mat.uniforms.uS.value) * 0.06
        pts.rotation.y = t * 0.15 + mouse.sx * 0.5
        pts.rotation.x = 0.35 + mouse.sy * 0.3
      },
    }
  })

  /* 4. AI: agent network with travelling pulses */
  scene(
    'gAI',
    ({ scene: s }) => {
      const N = small ? 36 : 64,
        nodes = []
      for (let i = 0; i < N; i++) {
        const th = Math.random() * Math.PI * 2,
          ph = Math.acos(2 * Math.random() - 1),
          r = 1.6 + Math.random() * 1.2
        nodes.push(
          new T.Vector3(
            r * Math.sin(ph) * Math.cos(th),
            r * Math.sin(ph) * Math.sin(th) * 0.7,
            r * Math.cos(ph)
          )
        )
      }
      const edges = []
      nodes.forEach((a, i) =>
        nodes.forEach((b, j) => {
          if (j > i && a.distanceTo(b) < 1.25) edges.push([i, j])
        })
      )
      const lp = new Float32Array(edges.length * 6)
      edges.forEach(([i, j], k) => {
        lp.set([nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z], k * 6)
      })
      const lg = new T.BufferGeometry()
      lg.setAttribute('position', new T.BufferAttribute(lp, 3))
      const group = new T.Group()
      group.add(
        new T.LineSegments(
          lg,
          new T.LineBasicMaterial({ color: AQUA, transparent: true, opacity: 0.18 })
        )
      )
      const ng = new T.BufferGeometry().setFromPoints(nodes)
      group.add(
        new T.Points(
          ng,
          new T.PointsMaterial({ color: LIGHT, size: 0.07, transparent: true, opacity: 0.9 })
        )
      )
      const P = Math.min(edges.length, 60),
        pulses = [],
        pp = new Float32Array(P * 3)
      for (let i = 0; i < P; i++)
        pulses.push({
          e: edges[(Math.random() * edges.length) | 0],
          t: Math.random(),
          sp: 0.004 + Math.random() * 0.01,
        })
      const pg = new T.BufferGeometry()
      pg.setAttribute('position', new T.BufferAttribute(pp, 3))
      group.add(
        new T.Points(
          pg,
          new T.PointsMaterial({
            color: AQUA,
            size: 0.11,
            transparent: true,
            opacity: 1,
            blending: T.AdditiveBlending,
          })
        )
      )
      group.position.x = innerWidth > 900 ? 2.2 : 0
      s.add(group)
      const tmp = new T.Vector3()
      return {
        update(t) {
          pulses.forEach((p, i) => {
            p.t += p.sp
            if (p.t > 1) {
              p.t = 0
              p.e = edges[(Math.random() * edges.length) | 0]
            }
            tmp.lerpVectors(nodes[p.e[0]], nodes[p.e[1]], p.t)
            pp.set([tmp.x, tmp.y, tmp.z], i * 3)
          })
          pg.attributes.position.needsUpdate = true
          group.rotation.y = t * 0.07 + mouse.sx * 0.35
          group.rotation.x = mouse.sy * 0.2
        },
      }
    },
    { z: 7 }
  )

  /* 5. Final CTA: aqua water surface with mouse ripples */
  scene('gWater', ({ scene: s, camera: c }) => {
    const geo = new T.PlaneGeometry(1, 1, small ? 90 : 180, small ? 60 : 110)
    const mat = new T.ShaderMaterial({
      extensions: { derivatives: true },
      uniforms: {
        uT: { value: 0 },
        uM: { value: new T.Vector2() },
        uA: { value: AQUA },
        uL: { value: LIGHT },
        uD: { value: new T.Color('#3fa9ae') },
      },
      vertexShader: `
        uniform float uT; uniform vec2 uM; varying float vH; varying vec3 vP;
        void main(){
          vec3 p=position; vec2 q=uv;
          float h=sin(q.x*9.0+uT*0.9)*0.012+sin(q.y*13.0-uT*1.1)*0.01+sin((q.x+q.y)*21.0+uT*1.6)*0.006;
          float d=distance(q,uM); h+=sin(d*60.0-uT*5.0)*0.02*exp(-d*7.0);
          p.z+=h; vH=h; vP=(modelMatrix*vec4(p,1.0)).xyz;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
        }`,
      fragmentShader: `
        uniform vec3 uA; uniform vec3 uL; uniform vec3 uD; varying float vH; varying vec3 vP;
        void main(){
          vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));
          float l=clamp(dot(n,normalize(vec3(-0.4,0.6,0.7))),0.0,1.0);
          vec3 c=mix(uD,uA,0.55+l*0.45); c=mix(c,uL,pow(l,18.0)*0.6);
          gl_FragColor=vec4(c,1.0);
        }`,
    })
    const plane = new T.Mesh(geo, mat)
    s.add(plane)
    const m = new T.Vector2(0.5, 0.5)
    return {
      resize(w, h) {
        const vh = 2 * Math.tan((c.fov * Math.PI) / 360) * c.position.z
        plane.scale.set(vh * (w / h) * 1.05, vh * 1.05, 1)
      },
      update(t) {
        m.x += ((mouse.x + 1) / 2 - m.x) * 0.08
        m.y += ((mouse.y + 1) / 2 - m.y) * 0.08
        mat.uniforms.uT.value = t
        mat.uniforms.uM.value.copy(m)
      },
    }
  })
}
