import{j as ce}from"./index-DMP0FycY.js";import{r as w}from"./animation-C6yZqRK2.js";import{R as fe,T as ve,P as me,M as pe}from"./graphics-B1Tck4R5.js";import"./react-Dc2bjeXO.js";import"./motion-2hCr2TuI.js";import"./icons-QA3NUWfh.js";const b=r=>{const s=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(r);return s?[parseInt(s[1],16)/255,parseInt(s[2],16)/255,parseInt(s[3],16)/255]:[1,1,1]},de=r=>r==="horizontal"?1:r==="diagonal"?2:0,he=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,ge=`#version 300 es
precision highp float;
uniform vec2 iResolution;
uniform float iTime;
uniform float uSpeed;
uniform float uSweepSpeed;
uniform float uSweepWidth;
uniform float uSweepFalloff;
uniform float uScale;
uniform float uFrequency;
uniform float uRipple;
uniform float uBandDensity;
uniform float uLineSharpness;
uniform float uGlow;
uniform float uColorSpread;
uniform float uBrightness;
uniform float uContrast;
uniform float uSoftness;
uniform float uVignette;
uniform float uOpacity;
uniform float uScanline;
uniform float uGrain;
uniform float uGrainIntensity;
uniform float uDirection;
uniform vec2 uMouse;
uniform float uMouseEnabled;
uniform float uMouseRadius;
uniform float uMouseStrength;
uniform float uMouseActive;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
out vec4 fragColor;

const float TAU = 6.2831853;

float signalField(vec2 p, float t) {
  float w = sin(p.x * 1.3 + t * 0.7);
  w += sin(p.y * 1.7 - t * 0.52) * 0.8;
  w += sin((p.x + p.y) * 0.9 + t * 0.91) * 0.6;
  w += sin((p.x - p.y) * 1.53 - t * 0.63) * 0.42;
  return w * 0.35;
}

vec3 palette(float f) {
  f = clamp(f, 0.0, 1.0);
  f = pow(f, uContrast);
  vec3 c = mix(uColor1, uColor2, smoothstep(0.08, 0.6, f));
  return mix(c, uColor3, smoothstep(0.68, 1.0, f));
}

float scanBand(float x, float aa, float sharp) {
  float v = mix(0.5, 0.5 + 0.5 * cos(x * TAU), aa);
  return pow(v, sharp);
}

void main() {
  float aspect = iResolution.x / iResolution.y;
  vec2 uv0 = (gl_FragCoord.xy * 2.0 - iResolution.xy) / iResolution.y;
  vec2 p = uv0 / max(uScale, 0.001);

  float t = iTime * uSpeed;

  float mouseBoost = 0.0;
  if (uMouseEnabled > 0.5) {
    vec2 mUv = vec2((uMouse.x * 2.0 - 1.0) * aspect, uMouse.y * 2.0 - 1.0);
    vec2 md = uv0 - mUv;
    float r = max(uMouseRadius, 0.001);
    mouseBoost = exp(-dot(md, md) / (r * r)) * uMouseStrength * uMouseActive;
  }

  float axis;
  if (uDirection < 0.5) axis = p.y;
  else if (uDirection < 1.5) axis = p.x;
  else axis = (p.x + p.y) * 0.70710678;

  float sig = signalField(p * uFrequency, t);
  float coord = axis + sig * uRipple;

  float phase = coord / max(uSweepWidth, 0.05) - t * uSweepSpeed;
  float sweep = pow(0.5 + 0.5 * cos(phase * TAU), max(uSweepFalloff, 0.1));

  float lc = coord * uBandDensity;
  float aa = 1.0 / (1.0 + uSoftness * fwidth(lc) * 3.0);
  aa = clamp(aa * (1.0 + mouseBoost * 0.6), 0.0, 1.0);

  float bodyBase = clamp(0.5 + 0.5 * sig, 0.0, 1.0);
  float body = bodyBase * bodyBase * uGlow * sweep;

  float sharp = max(uLineSharpness, 0.1);
  float split = uColorSpread * 0.16;
  float fr = clamp(scanBand(lc + split, aa, sharp) * sweep + body, 0.0, 1.0);
  float fg = clamp(scanBand(lc, aa, sharp) * sweep + body, 0.0, 1.0);
  float fb = clamp(scanBand(lc - split, aa, sharp) * sweep + body, 0.0, 1.0);

  vec3 col = vec3(palette(fr).r, palette(fg).g, palette(fb).b);

  float inten = (fr + fg + fb) * 0.3333333 * uBrightness;
  inten *= 1.0 + mouseBoost * 0.9;

  if (uScanline > 0.5) {
    inten *= 1.0 - 0.18 * (0.5 + 0.5 * cos(gl_FragCoord.y * 1.7));
  }

  if (uGrain > 0.5) {
    float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + iTime) * 43758.5453);
    inten += (g - 0.5) * uGrainIntensity;
  }

  inten *= clamp(1.0 - uVignette * smoothstep(0.55, 1.65, length(uv0)), 0.0, 1.0);
  inten = clamp(inten, 0.0, 1.0);

  float a = clamp(inten * uOpacity, 0.0, 1.0);
  fragColor = vec4(clamp(col, 0.0, 1.0) * a, a);
}
`,B=new WeakMap;function Fe({color1:r="#5227FF",color2:s="#FF9FFC",color3:E="#FFFFFF",speed:A=.5,sweepSpeed:L=.25,sweepWidth:G=1.6,sweepFalloff:T=6,scale:V=1.5,frequency:D=2,ripple:W=.22,bandDensity:I=11,lineSharpness:O=5.5,glow:_=.22,scanDirection:q="vertical",colorSpread:P=.7,brightness:U=1,contrast:z=1.15,softness:X=1.4,vignette:Y=.45,scanline:j=!0,grain:k=!0,grainIntensity:N=.05,opacity:$=1,mouseInteraction:h=!0,mouseRadius:H=.5,mouseStrength:J=.5,className:ue="",style:ie}){const y=w.useRef(null),S=w.useRef(h);return w.useEffect(()=>{const a=y.current;if(!a)return;let l;try{l=new fe({webgl:2,alpha:!0,premultipliedAlpha:!0,antialias:!1,dpr:Math.min(window.devicePixelRatio||1,1)})}catch{return}const n=l.gl;n.clearColor(0,0,0,0);const e=n.canvas;e.style.width="100%",e.style.height="100%",e.style.display="block",a.appendChild(e);const p=new ve(n),u=new me(n,{vertex:he,fragment:ge,uniforms:{iTime:{value:0},iResolution:{value:new Float32Array([1,1])},uSpeed:{value:.5},uSweepSpeed:{value:.25},uSweepWidth:{value:1.6},uSweepFalloff:{value:6},uScale:{value:1.5},uFrequency:{value:2},uRipple:{value:.22},uBandDensity:{value:11},uLineSharpness:{value:5.5},uGlow:{value:.22},uColorSpread:{value:.7},uBrightness:{value:1},uContrast:{value:1.15},uSoftness:{value:1.4},uVignette:{value:.45},uOpacity:{value:1},uScanline:{value:1},uGrain:{value:1},uGrainIntensity:{value:.05},uDirection:{value:0},uMouse:{value:new Float32Array([.5,.5])},uMouseEnabled:{value:1},uMouseRadius:{value:.5},uMouseStrength:{value:.5},uMouseActive:{value:0},uColor1:{value:new Float32Array([1,1,1])},uColor2:{value:new Float32Array([1,1,1])},uColor3:{value:new Float32Array([1,1,1])}}}),c=new pe(n,{geometry:p,program:u});B.set(a,{renderer:l,program:u,mesh:c});const f=()=>{const o=a.getBoundingClientRect(),t=Math.max(1,Math.floor(o.width)),se=Math.max(1,Math.floor(o.height));l.setSize(t,se);const ne=u.uniforms.iResolution.value;ne[0]=n.drawingBufferWidth||1,ne[1]=n.drawingBufferHeight||1,l.render({scene:c})},v=new ResizeObserver(f);v.observe(a),f();const i=[.5,.5];let g=[.5,.5],x=0,d=0;const K=o=>{const t=e.getBoundingClientRect();t.width>0&&t.height>0&&(g=[(o.clientX-t.left)/t.width,1-(o.clientY-t.top)/t.height],d=1)},Q=o=>{if(!S.current)return;const t=e.getBoundingClientRect();o.clientX>=t.left&&o.clientX<=t.right&&o.clientY>=t.top&&o.clientY<=t.bottom&&t.width>0&&t.height>0&&(g=[(o.clientX-t.left)/t.width,1-(o.clientY-t.top)/t.height],d=1)},Z=()=>{d=0};e.addEventListener("mousemove",K),e.addEventListener("mouseleave",Z),window.addEventListener("mousemove",Q,{passive:!0});let m=0,M=!0,C=!document.hidden,ee=0;const le=1e3/24,re=performance.now(),te=o=>{if(m=requestAnimationFrame(te),o-ee<le-1)return;ee=o,u.uniforms.iTime.value=(o-re)*.001,S.current||(d=0),i[0]+=.05*(g[0]-i[0]),i[1]+=.05*(g[1]-i[1]);const t=u.uniforms.uMouse.value;t[0]=i[0],t[1]=i[1],x+=.05*(d-x),u.uniforms.uMouseActive.value=x,l.render({scene:c})},F=()=>{M&&C&&m===0&&(m=requestAnimationFrame(te))},R=()=>{m!==0&&(cancelAnimationFrame(m),m=0)},oe=new IntersectionObserver(([o])=>{M=o.isIntersecting,M?F():R()},{threshold:0});oe.observe(a);const ae=()=>{C=!document.hidden,C?F():R()};return document.addEventListener("visibilitychange",ae),F(),()=>{R(),v.disconnect(),oe.disconnect(),document.removeEventListener("visibilitychange",ae),e.removeEventListener("mousemove",K),e.removeEventListener("mouseleave",Z),window.removeEventListener("mousemove",Q),B.delete(a);try{e.parentNode===a&&a.removeChild(e)}catch{}n.getExtension("WEBGL_lose_context")?.loseContext()}},[]),w.useEffect(()=>{const a=y.current;if(!a)return;const l=B.get(a);if(!l)return;const{program:n}=l,e=n.uniforms;e.uSpeed.value=A,e.uSweepSpeed.value=L,e.uSweepWidth.value=G,e.uSweepFalloff.value=T,e.uScale.value=V,e.uFrequency.value=D,e.uRipple.value=W,e.uBandDensity.value=I,e.uLineSharpness.value=O,e.uGlow.value=_,e.uColorSpread.value=P,e.uBrightness.value=U,e.uContrast.value=z,e.uSoftness.value=X,e.uVignette.value=Y,e.uOpacity.value=$,e.uScanline.value=j?1:0,e.uGrain.value=k?1:0,e.uGrainIntensity.value=N,e.uDirection.value=de(q),e.uMouseEnabled.value=h?1:0,e.uMouseRadius.value=H,e.uMouseStrength.value=J;const p=b(r),u=b(s),c=b(E),f=e.uColor1.value;f[0]=p[0],f[1]=p[1],f[2]=p[2];const v=e.uColor2.value;v[0]=u[0],v[1]=u[1],v[2]=u[2];const i=e.uColor3.value;i[0]=c[0],i[1]=c[1],i[2]=c[2],S.current=h},[A,L,G,T,V,D,W,I,O,_,P,U,z,X,Y,$,j,k,N,q,h,H,J,r,s,E]),ce.jsx("div",{ref:y,className:`scanner-container ${ue}`.trim(),style:ie})}export{Fe as Scanner,Fe as default};
//# sourceMappingURL=Scanner-BXXsInHV.js.map
