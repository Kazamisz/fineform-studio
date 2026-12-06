import{j as V}from"./index-DMP0FycY.js";import{r as R}from"./animation-C6yZqRK2.js";import{R as A,T as D,V as C,P as O,M as P}from"./graphics-B1Tck4R5.js";import"./react-Dc2bjeXO.js";import"./motion-2hCr2TuI.js";import"./icons-QA3NUWfh.js";const q=`
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,G=`
precision highp float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uIntensity;
varying vec2 vUv;

// Simplex noise implementation
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187,
                      0.366025403784439,
                     -0.577350269189626,
                      0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
        + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 uv = (vUv - 0.5) * aspect;
  vec2 mouse = (uMouse - 0.5) * aspect;
  
  float t = uTime * 0.038;
  
  // Dual-frequency organic domain warping for slow liquid silk movement
  float n1 = snoise(uv * 1.5 + vec2(t * 0.35, -t * 0.28));
  float n2 = snoise(uv * 2.6 + vec2(-t * 0.25, t * 0.42) + n1 * 0.58);
  
  float wave = sin((uv.x * 2.0 + uv.y * 1.4 + n2 * 1.1) - t * 0.75);
  wave = smoothstep(-0.65, 0.85, wave);
  
  // Subtle interactive mouse deflection
  float mouseDist = distance(uv, mouse);
  float mouseInfluence = smoothstep(0.7, 0.0, mouseDist) * 0.14;
  wave += mouseInfluence;
  
  // Luxury palette: deep nocturnal plum, rich amethyst, warm champagne gold
  vec3 cDeep = vec3(0.06, 0.03, 0.09);
  vec3 cMid = vec3(0.18, 0.07, 0.27);
  vec3 cHighlight = vec3(0.36, 0.13, 0.46);
  vec3 cGold = vec3(0.34, 0.21, 0.11);
  
  vec3 col = mix(cDeep, cMid, wave);
  col = mix(col, cHighlight, pow(wave, 2.2) * 0.72);
  col = mix(col, cGold, clamp((uv.y + 0.35) * 0.45, 0.0, 1.0) * 0.18);
  
  // Vertical smooth feathering so there is NO cut or seam at top or bottom
  float vFade = smoothstep(0.0, 0.32, vUv.y) * smoothstep(1.0, 0.68, vUv.y);
  
  // Horizontal feathering
  float hFade = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
  
  // Gentle, calm alpha: soft atmospheric velvet rather than blinding neon
  float alpha = (0.15 + wave * 0.16) * vFade * hFade * uIntensity;
  
  gl_FragColor = vec4(col, alpha);
}
`,B=({intensity:c=1,className:F=""})=>{const m=R.useRef(null);return R.useEffect(()=>{const o=m.current;if(!o)return;let i;try{i=new A({alpha:!0,antialias:!1,dpr:Math.min(1.2,window.devicePixelRatio||1)})}catch{return}const e=i.gl;e.clearColor(0,0,0,0);const I=new D(e),u=new C,d=new C(.5,.5),r=new O(e,{vertex:q,fragment:G,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:0},uResolution:{value:u},uMouse:{value:d},uIntensity:{value:c}}}),x=new P(e,{geometry:I,program:r});e.canvas.style.width="100%",e.canvas.style.height="100%",e.canvas.style.display="block",e.canvas.style.pointerEvents="none",o.appendChild(e.canvas);const h=()=>{if(!o)return;const t=Math.max(o.clientWidth,1),s=Math.max(o.clientHeight,1);i.setSize(t,s),u.set(e.canvas.width,e.canvas.height)},p=t=>{const s=o.getBoundingClientRect(),U=(t.clientX-s.left)/Math.max(s.width,1),T=1-(t.clientY-s.top)/Math.max(s.height,1);d.set(U,T)},v=window.matchMedia("(prefers-reduced-motion: reduce)");let n=0,f=!0,g=!document.hidden,w=0;const l=()=>f&&g&&!v.matches,y=()=>{n&&cancelAnimationFrame(n),n=0},b=t=>{n=0,l()&&(t-w>=1e3/24-1&&(r.uniforms.uTime.value=t*.001,r.uniforms.uIntensity.value=c,i.render({scene:x}),w=t),n=requestAnimationFrame(b))},L=()=>{l()&&!n&&(n=requestAnimationFrame(b))},a=()=>{l()?L():(y(),i.render({scene:x}))};h();const z=new ResizeObserver(()=>h());z.observe(o),window.addEventListener("pointermove",p,{passive:!0});const M=new IntersectionObserver(([t])=>{f=t.isIntersecting,a()});M.observe(o);const E=()=>{g=!document.hidden,a()};return document.addEventListener("visibilitychange",E),v.addEventListener("change",a),a(),()=>{y(),z.disconnect(),M.disconnect(),window.removeEventListener("pointermove",p),document.removeEventListener("visibilitychange",E),v.removeEventListener("change",a),e.getExtension("WEBGL_lose_context")?.loseContext(),e.canvas.remove()}},[c]),V.jsx("div",{ref:m,className:`footer-atmosphere-host w-full h-full absolute inset-0 pointer-events-none select-none overflow-hidden ${F}`,"aria-hidden":"true"})};export{B as FooterAtmosphere};
//# sourceMappingURL=FooterAtmosphere-GS55KBaV.js.map
