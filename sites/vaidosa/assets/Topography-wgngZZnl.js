import{a as V,j as ce}from"./motion-D6COkURF.js";import{g as ve}from"./index-BQrSxEdj.js";import{R as fe,T as me,P as de,M as pe}from"./webgl-C63Tp3O1.js";import"./gsap-C8IefbVz.js";import"./catalog-data-lPJ-_epa.js";const f=n=>{const i=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(n);return i?[parseInt(i[1],16)/255,parseInt(i[2],16)/255,parseInt(i[3],16)/255]:[1,1,1]},te=n=>n==="uniform"?1:n==="alternating"?2:0,he=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,ge=`#version 300 es
precision highp float;
uniform vec2 iResolution;
uniform float iTime;
uniform float uMorphAmount;
uniform float uBands;
uniform float uThickness;
uniform float uScale;
uniform float uPixelSize;
uniform float uGlow;
uniform float uColorMode;
uniform float uContrast;
uniform float uBrightness;
uniform float uFillBands;
uniform float uOpacity;
uniform float uLightMode;
uniform vec3 uLow;
uniform vec3 uMid;
uniform vec3 uHigh;
uniform vec2 uMouse;
uniform float uMouseEnabled;
uniform float uMouseRadius;
uniform float uMouseStrength;
uniform float uMouseActive;
uniform float uGrain;
uniform float uGrainIntensity;
uniform vec4 uCtrlA;
uniform vec4 uCtrlB;
uniform vec4 uCtrlC;
uniform vec4 uCtrlD;
out vec4 fragColor;

float bez(float t, vec4 c) {
  float w = 6.2831853 * t;
  return 0.5 * (c.x * sin(w) + c.y * cos(w) + c.z * sin(2.0 * w) + c.w * cos(2.0 * w));
}

float field(vec2 uv) {
  vec2 a = vec2(bez(uv.x, uCtrlA), bez(uv.x, uCtrlB));
  vec2 b = vec2(bez(uv.y, uCtrlC), bez(uv.y, uCtrlD));
  return distance(a, b);
}

vec3 elevationColor(float e) {
  vec3 c = mix(uLow, uMid, smoothstep(0.0, 0.5, e));
  c = mix(c, uHigh, smoothstep(0.5, 1.0, e));
  return c;
}

void main() {
  vec2 res = iResolution.xy;
  vec2 uv = gl_FragCoord.xy / res;

  vec2 suv = (uv - 0.5) / max(uScale, 0.001) + 0.5;

  vec2 sampleUv = suv;
  if (uPixelSize > 1.0) {
    vec2 px = res / uPixelSize;
    sampleUv = (floor(suv * px) + 0.5) / px;
  }

  float fv = field(sampleUv);

  if (uMouseEnabled > 0.5) {
    vec2 d = uv - uMouse;
    d.x *= res.x / max(res.y, 1.0);
    float r = max(uMouseRadius, 0.001);
    float bump = exp(-dot(d, d) / (r * r)) * uMouseStrength * uMouseActive;
    fv += bump;
  }

  float f = fv * uBands;
  float frac = fract(f);
  float lineDist = min(frac, 1.0 - frac);

  float aa = fwidth(f) + 0.0001;
  float mask = 1.0 - smoothstep(uThickness - aa, uThickness + aa, lineDist);

  float glowR = uThickness + uGlow * 0.5 + aa;
  float glow = (1.0 - smoothstep(uThickness, glowR, lineDist)) * step(0.0001, uGlow);

  float elev = clamp(fv / (uMorphAmount * 2.5 + 0.001), 0.0, 1.0);

  vec3 lineCol;
  if (uColorMode < 0.5) {
    lineCol = elevationColor(elev);
  } else if (uColorMode < 1.5) {
    lineCol = uMid;
  } else {
    float parity = mod(floor(f), 2.0);
    lineCol = mix(uMid, uHigh, parity);
  }

  float coverage = clamp(mask + glow * 0.55, 0.0, 1.0);
  coverage = pow(coverage, max(uContrast, 0.001));

  vec3 outColor = lineCol;
  float outAlpha = coverage;

  if (uFillBands > 0.5) {
    vec3 fillCol = elevationColor(elev);
    float fillA = 0.1 * elev;
    outColor = mix(fillCol, lineCol, coverage);
    outAlpha = clamp(coverage + fillA, 0.0, 1.0);
  }

  if (uGrain > 0.5) {
    float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + iTime) * 43758.5453);
    outAlpha += (g - 0.5) * uGrainIntensity;
  }

  outColor *= uBrightness;
  outColor = clamp(outColor, 0.0, 1.0);

  float a = clamp(outAlpha, 0.0, 1.0) * uOpacity;
  if (uLightMode > 0.5) {
    float peak = max(outColor.r, max(outColor.g, outColor.b));
    vec3 chroma = pow(clamp(outColor / max(peak, 0.0001), 0.0, 1.0), vec3(1.18));
    fragColor = vec4(mix(vec3(1.0), chroma, a * 0.94), 1.0);
  } else {
    fragColor = vec4(outColor * a, a);
  }
}
`,N=new WeakMap,Me=[[1,-2,3,-4],[9,-8,7,-6],[5,2,5,-5],[-1,-3,8,9]],Fe=({lowColor:n="#47041B",midColor:i="#790931",highColor:w="#FF9FFC",speed:x=.25,morphAmount:y=3,morphSpeed:A=.05,bands:F=2.5,thickness:b=.015,scale:B=2,pixelSize:L=1,glow:R=.8,colorMode:T="elevation",contrast:E=3,brightness:S=1.1,fillBands:G=!0,opacity:z=.85,grain:k=!0,grainIntensity:D=.04,mouseInteraction:m=!1,mouseRadius:P=.3,mouseStrength:H=.4,lightMode:O=!1,className:ue=""})=>{const _=V.useRef(null);return V.useEffect(()=>{const u=_.current;if(!u)return;const a=new fe({webgl:2,alpha:!0,premultipliedAlpha:!0,antialias:!1,dpr:ve()}),o=a.gl;o.clearColor(0,0,0,0);const e=o.canvas;e.style.width="100%",e.style.height="100%",e.style.display="block",u.appendChild(e);const ae=new me(o),s=new de(o,{vertex:he,fragment:ge,uniforms:{iTime:{value:0},iResolution:{value:new Float32Array([1,1])},uSpeed:{value:x},uMorphAmount:{value:y},uMorphSpeed:{value:A},uBands:{value:F},uThickness:{value:b},uScale:{value:B},uPixelSize:{value:L},uGlow:{value:R},uColorMode:{value:te(T)},uContrast:{value:E},uBrightness:{value:S},uFillBands:{value:G?1:0},uOpacity:{value:z},uLightMode:{value:O?1:0},uGrain:{value:k?1:0},uGrainIntensity:{value:D},uLow:{value:new Float32Array(f(n))},uMid:{value:new Float32Array(f(i))},uHigh:{value:new Float32Array(f(w))},uMouse:{value:new Float32Array([.5,.5])},uMouseEnabled:{value:m?1:0},uMouseRadius:{value:P},uMouseStrength:{value:H},uMouseActive:{value:0},uCtrlA:{value:new Float32Array([0,0,0,0])},uCtrlB:{value:new Float32Array([0,0,0,0])},uCtrlC:{value:new Float32Array([0,0,0,0])},uCtrlD:{value:new Float32Array([0,0,0,0])}}}),d=new pe(o,{geometry:ae,program:s});N.set(u,{renderer:a,program:s,mesh:d});const $=()=>{const t=u.getBoundingClientRect(),l=Math.max(1,Math.floor(t.width)),r=Math.max(1,Math.floor(t.height)),h=Math.min(1,Math.sqrt(9e5/(l*r))/a.dpr);a.setSize(l*h,r*h),o.canvas.style.width="100%",o.canvas.style.height="100%";const g=s.uniforms.iResolution.value;g[0]=o.drawingBufferWidth,g[1]=o.drawingBufferHeight,a.render({scene:d})},X=new ResizeObserver($);X.observe(u),$();const c=[.5,.5],p=[.5,.5];let I=0,j=0;const Y=t=>{const l=e.getBoundingClientRect();p[0]=(t.clientX-l.left)/l.width,p[1]=1-(t.clientY-l.top)/l.height,j=1},J=()=>{j=0};m&&(e.addEventListener("mousemove",Y),e.addEventListener("mouseleave",J));const le=[s.uniforms.uCtrlA.value,s.uniforms.uCtrlB.value,s.uniforms.uCtrlC.value,s.uniforms.uCtrlD.value];let v=0,W=!1,q=!document.hidden;const re=performance.now(),K=t=>{const l=(t-re)*.001,r=s.uniforms;r.iTime.value=l;const h=r.uMorphAmount.value,g=r.uSpeed.value,ne=r.uMorphSpeed.value;for(let M=0;M<4;M++){const ie=le[M],se=Me[M];for(let C=0;C<4;C++){const oe=se[C];ie[C]=h*Math.sin(l*g*Math.sin(oe*ne)+oe)}}c[0]+=.05*(p[0]-c[0]),c[1]+=.05*(p[1]-c[1]),r.uMouse.value[0]=c[0],r.uMouse.value[1]=c[1],I+=.05*(j-I),r.uMouseActive.value=I,a.render({scene:d}),v=requestAnimationFrame(K)},Q=()=>{W&&q&&v===0&&(v=requestAnimationFrame(K))},U=()=>{v!==0&&(cancelAnimationFrame(v),v=0)},Z=new IntersectionObserver(([t])=>{W=t.isIntersecting,W?Q():U()},{threshold:.01,rootMargin:"300px"});Z.observe(u);const ee=()=>{q=!document.hidden,q?Q():U()};return document.addEventListener("visibilitychange",ee),a.render({scene:d}),()=>{var t;U(),X.disconnect(),Z.disconnect(),document.removeEventListener("visibilitychange",ee),m&&(e.removeEventListener("mousemove",Y),e.removeEventListener("mouseleave",J)),N.delete(u);try{u.removeChild(e)}catch{}(t=o.getExtension("WEBGL_lose_context"))==null||t.loseContext()}},[]),V.useEffect(()=>{const u=_.current;if(!u)return;const a=N.get(u);if(!a)return;const{program:o}=a,e=o.uniforms;e.uSpeed.value=x,e.uMorphAmount.value=y,e.uMorphSpeed.value=A,e.uBands.value=F,e.uThickness.value=b,e.uScale.value=B,e.uPixelSize.value=L,e.uGlow.value=R,e.uColorMode.value=te(T),e.uContrast.value=E,e.uBrightness.value=S,e.uFillBands.value=G?1:0,e.uOpacity.value=z,e.uLightMode.value=O?1:0,e.uGrain.value=k?1:0,e.uGrainIntensity.value=D,e.uLow.value=new Float32Array(f(n)),e.uMid.value=new Float32Array(f(i)),e.uHigh.value=new Float32Array(f(w)),e.uMouseEnabled.value=m?1:0,e.uMouseRadius.value=P,e.uMouseStrength.value=H},[n,i,w,x,y,A,F,b,B,L,R,T,E,S,G,z,k,D,m,P,H,O]),ce.jsx("div",{ref:_,className:`topography-container ${ue}`.trim()})};export{Fe as default};
