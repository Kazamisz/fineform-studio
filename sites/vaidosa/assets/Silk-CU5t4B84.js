import{a as f,j as A}from"./motion-D6COkURF.js";import{g as P,w as U,e as j}from"./index-BQrSxEdj.js";import{R as q,P as D,M as V,T as W}from"./webgl-C63Tp3O1.js";import"./gsap-C8IefbVz.js";import"./catalog-data-lPJ-_epa.js";const _=l=>{const o=l.replace("#","");return[parseInt(o.slice(0,2),16)/255,parseInt(o.slice(2,4),16)/255,parseInt(o.slice(4,6),16)/255]},H=`
attribute vec2 position;
varying vec2 vUv;

void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,J=`
#ifdef GL_ES
precision highp float;
#endif

varying vec2 vUv;

uniform float uTime;
uniform vec3  uColor;
uniform float uSpeed;
uniform float uScale;
uniform float uRotation;
uniform float uNoiseIntensity;
uniform float uLightMode;

const float e = 2.71828182845904523536;

float noise(vec2 texCoord) {
  float G = e;
  vec2 r = G * sin(G * texCoord);
  return fract(r.x * r.y * (1.0 + texCoord.x));
}

vec2 rotateUvs(vec2 uv, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  mat2 rot = mat2(c, -s, s, c);
  return rot * uv;
}

void main() {
  float rnd = noise(gl_FragCoord.xy);
  vec2 uv = rotateUvs(vUv * uScale, uRotation);
  vec2 tex = uv * uScale;
  float tOffset = uSpeed * uTime;

  tex.y += 0.03 * sin(8.0 * tex.x - tOffset);

  float pattern = 0.6 +
                  0.4 * sin(5.0 * (tex.x + tex.y +
                                   cos(3.0 * tex.x + 5.0 * tex.y) +
                                   0.02 * tOffset) +
                           sin(20.0 * (tex.x + tex.y - 0.1 * tOffset)));

  float grain = rnd / 15.0 * uNoiseIntensity;
  vec3 result = uColor * pattern - vec3(grain);

  if (uLightMode > 0.5) {
    float fold = smoothstep(0.28, 0.9, pattern);
    float specular = smoothstep(0.72, 0.98, pattern);
    vec3 shadowColor = uColor * 0.72;
    vec3 bodyColor = min(uColor * 1.18, vec3(1.0));
    vec3 lightBase = mix(shadowColor, bodyColor, fold);
    lightBase = mix(lightBase, vec3(1.0), specular * 0.92);
    float fineNoise = noise(gl_FragCoord.xy * 0.63 + vec2(17.0, 41.0));
    float grainSignal = rnd + fineNoise - 1.0;
    float grainStrength = clamp(uNoiseIntensity * 0.038, 0.0, 0.16);
    result = lightBase + grainSignal * grainStrength;
  }

  gl_FragColor = vec4(clamp(result, 0.0, 1.0), 1.0);
}
`,$=({speed:l=5,scale:o=1,color:v="#7B7481",noiseIntensity:d=1.5,rotation:m=0,lightMode:g=!1})=>{const C=f.useRef(null),h=f.useRef(null);return f.useEffect(()=>{const t=C.current;if(!t)return;let i=null,n=null,r=null,p=null;try{if(i=new q({alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0,antialias:!1,dpr:P(),powerPreference:"high-performance"}),n=i.gl,!n)return;n.canvas.style.width="100%",n.canvas.style.height="100%",n.canvas.style.display="block";const e=s=>{s.preventDefault()};if(n.canvas.addEventListener("webglcontextlost",e,!1),t.appendChild(n.canvas),r=new D(n,{vertex:H,fragment:J,uniforms:{uTime:{value:0},uColor:{value:_(v)},uSpeed:{value:l},uScale:{value:o},uRotation:{value:m},uNoiseIntensity:{value:d},uLightMode:{value:g?1:0}}}),!r||!r.uniformLocations)return;h.current=r,p=new V(n,{geometry:new W(n),program:r})}catch(e){console.warn("Silk WebGL init failed:",e);return}const b=()=>{try{i&&p&&r&&r.uniformLocations&&i.render({scene:p})}catch(e){console.warn("Silk render failed:",e)}},L=()=>{try{const{width:e,height:s}=t.getBoundingClientRect(),O=Math.max(1,e),F=Math.max(1,s),k=Math.min(1,Math.sqrt(9e5/(O*F))/i.dpr);i.setSize(O*k,F*k),n.canvas.style.width="100%",n.canvas.style.height="100%",b()}catch{}},R=new ResizeObserver(L);R.observe(t),L();const c=window.matchMedia("(prefers-reduced-motion: reduce)");let a=0,M=0;const z=1e3/j().fps;let x=!1,y=!document.hidden;const w=e=>{var s;(s=r.uniforms)!=null&&s.uTime&&(r.uniforms.uTime.value=e*1e-4),b()},E=()=>x&&y&&!c.matches,I=e=>{a=0,E()&&(e-M>=z&&(w(e),M=e),a=requestAnimationFrame(I))},T="silk_"+Math.random().toString(36).substring(2,7),S=()=>{E()&&a===0&&(U.register(T),a=requestAnimationFrame(I))},u=()=>{a&&(cancelAnimationFrame(a),a=0,U.unregister(T))},N=new IntersectionObserver(([e])=>{x=e.isIntersecting,x?S():u()}),B=()=>{y=!document.hidden,y?S():u()},G=()=>{c.matches?(u(),w(performance.now())):S()};return N.observe(t),document.addEventListener("visibilitychange",B),c.addEventListener("change",G),w(performance.now()),()=>{var e;u(),R.disconnect(),N.disconnect(),document.removeEventListener("visibilitychange",B),c.removeEventListener("change",G),h.current=null,(e=n.canvas)==null||e.remove()}},[]),f.useEffect(()=>{const t=h.current;t&&(t.uniforms.uSpeed.value=l,t.uniforms.uScale.value=o,t.uniforms.uColor.value=_(v),t.uniforms.uNoiseIntensity.value=d,t.uniforms.uRotation.value=m,t.uniforms.uLightMode.value=g?1:0)},[l,o,v,d,m,g]),A.jsx("div",{ref:C,className:"h-full w-full","aria-hidden":"true"})};export{$ as default};
