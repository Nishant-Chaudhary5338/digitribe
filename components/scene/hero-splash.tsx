'use client'

import { useThreeScene, pointer, type SceneCtx } from './use-three-scene'
import { SIMPLEX_3D } from './noise'
import { cn } from '@/lib/utils/cn'

function build({ T, scene, small }: SceneCtx) {
  const dark = () => document.documentElement.getAttribute('data-mode') === 'dark'
  const uT = { value: 0 }
  const uAmp = { value: 0.26 }
  const uD = { value: new T.Color('#3fa9ae') }
  const mat = new T.ShaderMaterial({
    transparent: true,
    uniforms: {
      uT,
      uAmp,
      uA: { value: new T.Color('#85CED1') },
      uD,
      uL: { value: new T.Color('#f4fbfb') },
    },
    vertexShader:
      SIMPLEX_3D +
      `uniform float uT; uniform float uAmp; varying vec3 vN; varying vec3 vV; varying float vNz;
      void main(){
        float n=snoise(normal*1.4+vec3(uT*0.22));
        float n2=snoise(normal*3.0-vec3(uT*0.35))*0.35;
        vNz=n+n2;
        vec4 mv=modelViewMatrix*vec4(position+normal*(n+n2)*uAmp,1.0);
        vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: `uniform vec3 uA; uniform vec3 uD; uniform vec3 uL; varying vec3 vN; varying vec3 vV; varying float vNz;
      void main(){
        float f=pow(1.0-max(dot(normalize(vN),normalize(vV)),0.0),2.2);
        vec3 c=mix(uD,uA,smoothstep(-0.6,0.9,vNz)*0.75+f*0.6);
        c+=uL*pow(f,5.0)*0.9;
        gl_FragColor=vec4(c,0.95);
      }`,
  })
  const blob = new T.Mesh(new T.IcosahedronGeometry(1.6, small ? 24 : 56), mat)
  scene.add(blob)
  return {
    update(t: number) {
      const k = Math.min(1, scrollY / innerHeight)
      uT.value = t
      uAmp.value = 0.26 + k * 0.32
      uD.value.set(dark() ? '#0b3a3c' : '#3fa9ae')
      const wide = innerWidth > 900
      blob.position.set(
        pointer.sx * 0.35 + (wide ? 1.9 : 0),
        (wide ? -0.4 : -2.4) + k * 1.4 + pointer.sy * 0.2,
        0
      )
      blob.scale.setScalar((wide ? 1 : 0.8) * (1 + k * 0.3))
      blob.rotation.set(t * 0.08 + pointer.sy * 0.3, t * 0.12 + pointer.sx * 0.4, 0)
    },
  }
}

/** 3D moment 1: a splash of Aqua Splash water at the surface of the page. */
export function HeroSplash({ className }: { className?: string }) {
  const { ref, ready } = useThreeScene<HTMLDivElement>(build)
  return (
    <div className={cn('pointer-events-none absolute inset-0', className)} aria-hidden="true">
      <div
        className={cn(
          'absolute top-1/2 right-[-10%] size-[min(70vw,760px)] -translate-y-1/3 rounded-full transition-opacity duration-1000 max-lg:top-[62%] max-lg:right-[-30%]',
          'bg-[radial-gradient(circle_at_35%_30%,#f4fbfb_0%,#85ced1_35%,#2a8d92_70%,#0c3436_100%)] blur-[2px]',
          ready ? 'opacity-0' : 'opacity-90'
        )}
      />
      <div ref={ref} className="absolute inset-0" />
    </div>
  )
}
