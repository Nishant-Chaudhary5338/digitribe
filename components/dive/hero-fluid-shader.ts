export const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'

/**
 * Liquid colour: a domain-warped noise field read as a height map, so it can be lit like a
 * 3D surface. A click raises a figure (a silhouette mask) out of the liquid with a ripple;
 * the figure swells, holds, then the liquid warps it away.
 */
export const FRAG = `precision highp float;
uniform vec2 uRes;uniform float uT;
uniform sampler2D uFig;uniform vec4 uFigP;
uniform vec3 uRip;
const vec3 DEEP=vec3(.03,.18,.19),AQUA=vec3(.52,.81,.82),CORAL=vec3(1.,.42,.29),PALE=vec3(.9,.97,.96),TEAL=vec3(.137,.478,.494);
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int k=0;k<5;k++){v+=a*n(p);p*=2.02;a*=.5;}return v;}
float field(vec2 q,out float tint){
  vec2 w=q+vec2(fbm(q+uT*.04),fbm(q+vec2(5.2,1.3)-uT*.05));
  vec2 w2=q+1.6*vec2(fbm(w*1.3+vec2(1.7,9.2)+uT*.03),fbm(w*1.3+vec2(8.3,2.8)-uT*.035));
  tint=fbm(w*1.1+vec2(3.,7.)+uT*.02);
  return fbm(w2);}
float ripple(vec2 q){
  if(uRip.z<0.||uRip.z>3.)return 0.;
  float d=length(q-uRip.xy);float a=uRip.z;
  return sin(d*34.-a*11.)*exp(-d*3.2)*exp(-a*1.4)*smoothstep(a*.55+.05,a*.55-.15,d)*.09;}
float figure(vec2 q){
  float a=uFigP.z;if(a<0.)return 0.;
  float env=smoothstep(0.,.7,a)*(1.-smoothstep(2.6,4.4,a));if(env<=0.)return 0.;
  vec2 wob=(vec2(fbm(q*3.+uT*.4),fbm(q*3.+7.-uT*.4))-.5)*(.03+.3*smoothstep(2.4,4.4,a));
  vec2 f=(q+wob-uFigP.xy)/uFigP.w+.5;
  if(f.x<0.||f.y<0.||f.x>1.||f.y>1.)return 0.;
  return texture2D(uFig,vec2(f.x,1.-f.y)).a*env;}
float height(vec2 q,out float tint){return field(q,tint)+ripple(q)+figure(q)*.3;}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;float as=uRes.x/uRes.y;
  vec2 q=vec2(uv.x*as,uv.y)*1.4;
  float tint,t2,t3;float e=.014;
  float v=height(q,tint);
  float vx=height(q+vec2(e,0.),t2);
  float vy=height(q+vec2(0.,e),t3);
  vec3 nrm=normalize(vec3((v-vx)/e*.09,(v-vy)/e*.09,1.));
  float fg=figure(q);
  vec3 col=mix(DEEP*.8,AQUA*.82,smoothstep(.22,.68,v));
  col=mix(col,CORAL,smoothstep(.55,.82,tint)*.85);
  col=mix(col,PALE,smoothstep(.72,1.,v)*.35);
  col=mix(col,DEEP*.6,smoothstep(.55,0.,uv.y)*.4);
  vec2 lp=vec2(.5+.25*cos(uT*.11),.6+.2*sin(uT*.08));
  vec3 L=normalize(vec3(lp-.5,.75));
  float dif=.52+.4*max(dot(nrm,L),0.);
  float spec=pow(max(dot(reflect(-L,nrm),vec3(0,0,1)),0.),28.);
  col=col*dif+vec3(1.,.98,.95)*spec*.3;
  // figures: bright pearl-white with a coral blush and a soft glow, so they pop off the liquid
  float lit=max(dot(nrm,L),0.);
  vec3 figCol=mix(vec3(1.,.97,.94),CORAL,.18+.2*(1.-lit))*(.5+.65*lit)+vec3(1.)*spec*.9;
  col=mix(col,figCol,smoothstep(.05,.55,fg)*.88);
  col=mix(col,DEEP*.75,smoothstep(.72,0.,length((uv-vec2(.08,.22))*vec2(.9,1.4)))*.6);
  col=mix(col,TEAL,smoothstep(.18,0.,uv.y));
  gl_FragColor=vec4(col,1.);
}`
