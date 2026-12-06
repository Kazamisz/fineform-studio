import{j as M}from"./index-DMP0FycY.js";import{r as E}from"./animation-C6yZqRK2.js";import{R as F,T as A,V as R,P as C,M as P}from"./graphics-B1Tck4R5.js";import"./react-Dc2bjeXO.js";import"./motion-2hCr2TuI.js";import"./icons-QA3NUWfh.js";const V=`
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,_=`
precision highp float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
varying vec2 vUv;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

void main() {
  vec2 uv = vUv;
  vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 p = (uv - 0.5) * aspect;
  vec2 mouse = (uMouse - 0.5) * aspect;
  float t = uTime * 0.065;
  float band = sin((p.x + p.y * 0.55 + noise(p * 2.7 + t) * 0.38) * 8.0 - t * 3.0);
  float focus = 1.0 - smoothstep(0.04, 0.9, distance(p, mouse));
  float grain = hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5;
  vec3 violet = vec3(0.36, 0.03, 0.52);
  vec3 amber = vec3(0.93, 0.49, 0.16);
  vec3 color = mix(violet, amber, smoothstep(-0.45, 0.65, band + focus * 0.35));
  float alpha = 0.055 + focus * 0.08 + grain * 0.018;
  gl_FragColor = vec4(color, alpha);
}
`;function I(){const v=E.useRef(null);return E.useEffect(()=>{const i=v.current;if(!i)return;const s=new F({alpha:!0,antialias:!1,dpr:Math.min(1,window.devicePixelRatio)}),e=s.gl;e.clearColor(0,0,0,0);const L=new A(e),u=new R,l=new R(.5,.5),m=new C(e,{vertex:V,fragment:_,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:0},uResolution:{value:u},uMouse:{value:l}}}),d=new P(e,{geometry:L,program:m});i.appendChild(e.canvas);const r=()=>{s.setSize(i.clientWidth,i.clientHeight),u.set(e.canvas.width,e.canvas.height)},p=t=>{l.set(t.clientX/window.innerWidth,1-t.clientY/window.innerHeight)},a=window.matchMedia("(prefers-reduced-motion: reduce)");let n=0,f=!0,h=!document.hidden,g=0;const c=()=>f&&h&&!a.matches,w=()=>{n&&cancelAnimationFrame(n),n=0},x=t=>{n=0,c()&&(t-g>=1e3/24-1&&(m.uniforms.uTime.value=t*.001,s.render({scene:d}),g=t),n=requestAnimationFrame(x))},T=()=>{c()&&!n&&(n=requestAnimationFrame(x))},o=()=>{c()?T():(w(),s.render({scene:d}))};r(),window.addEventListener("resize",r),window.addEventListener("pointermove",p,{passive:!0});const b=new IntersectionObserver(([t])=>{f=t.isIntersecting,o()});b.observe(i);const y=()=>{h=!document.hidden,o()};return document.addEventListener("visibilitychange",y),a.addEventListener("change",o),o(),()=>{w(),b.disconnect(),window.removeEventListener("resize",r),window.removeEventListener("pointermove",p),document.removeEventListener("visibilitychange",y),a.removeEventListener("change",o),e.getExtension("WEBGL_lose_context")?.loseContext(),e.canvas.remove()}},[]),M.jsx("div",{ref:v,className:"shader-layer","aria-hidden":"true"})}export{I as AuroraShader};
//# sourceMappingURL=AuroraShader-qvB1f0gd.js.map
