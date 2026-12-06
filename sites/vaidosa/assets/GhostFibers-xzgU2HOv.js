import{a as F,j as de}from"./motion-D6COkURF.js";import{u as me,i as ve,g as pe,w as re,A as he}from"./index-BQrSxEdj.js";import{R as ge,T as we,P as Le,M as xe}from"./webgl-C63Tp3O1.js";import"./gsap-C8IefbVz.js";import"./catalog-data-lPJ-_epa.js";const M=r=>{const u=r.trim().replace(/^#/,""),l=u.length===3?u.replace(/./g,m=>m+m):u,s=/^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(l);return s?[parseInt(s[1],16)/255,parseInt(s[2],16)/255,parseInt(s[3],16)/255]:[1,1,1]},ue=(r,u)=>{const l=M(u);r.value[0]=l[0],r.value[1]=l[1],r.value[2]=l[2]},ye=`
attribute vec2 position;

void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,be=`
#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 uResolution;
uniform float uTime;
uniform float uSpeed;
uniform float uScale;
uniform float uRotation;
uniform float uLayers;
uniform float uWaveAmplitude;
uniform float uWaveFrequency;
uniform float uWaveSpeed;
uniform float uLayerSpeed;
uniform float uTwist;
uniform float uTwistFrequency;
uniform float uTwistSpeed;
uniform float uLineFrequency;
uniform float uLineSpacing;
uniform float uLineSharpness;
uniform float uGlowFalloff;
uniform float uGlowIntensity;
uniform float uBrightness;
uniform float uBlueBoost;
uniform float uVignette;
uniform float uGrain;
uniform float uRotationSpeed;
uniform float uLightMode;
uniform vec3 uLineColor;
uniform vec3 uGlowColor;

#define MAX_LAYERS 5

mat2 rotate2d(float angle) {
  float sine = sin(angle);
  float cosine = cos(angle);
  return mat2(cosine, -sine, sine, cosine);
}

float grainHash(vec2 point) {
  point = floor(point);
  float hash = 52.9829189 * fract(dot(point, vec2(0.065, 0.005)));
  return fract(hash);
}

float layeredGrain(vec2 fragmentPixel) {
  vec2 point = mod(fragmentPixel + vec2(uTime * 30.0, -uTime * 21.0), 1024.0);
  vec2 rotated = mat2(0.8, -0.5, 0.5, 0.8) * point;
  return 0.6 * grainHash(rotated) + 0.4 * grainHash(rotated * 2.0 + 17.0);
}

void main() {
  vec2 resolution = max(uResolution, vec2(1.0));
  vec2 uv = (2.0 * gl_FragCoord.xy - resolution) / resolution.y;
  float time = uTime * uSpeed;
  vec3 backdrop = mix(vec3(0.070588, 0.058824, 0.090196), vec3(1.0), step(0.5, uLightMode));
  vec3 centerTone = max(uLineColor * 0.85567 - uGlowColor * 0.06186, vec3(0.0));
  vec3 cloudTone = uLineColor * 0.19588 + uGlowColor * 0.2268;
  vec2 p = uv;
  p /= max(uScale, 0.05);
  p = rotate2d(radians(uRotation) + time * uRotationSpeed) * p;
  vec3 color = vec3(0.0);
  float fiberField = 0.0;

  for (int index = 0; index < MAX_LAYERS; index++) {
    float fi = float(index) + 1.0;
    if (fi > uLayers) break;

    p += uWaveAmplitude * sin(p.yx * fi * uWaveFrequency + time * (uWaveSpeed + fi * uLayerSpeed));

    float radius = length(p);
    float polarAngle = atan(p.y, p.x);
    polarAngle += sin(radius * uTwistFrequency - time * uTwistSpeed + fi) * uTwist;
    p = vec2(cos(polarAngle), sin(polarAngle)) * radius;

    float lines = abs(sin(p.x * (uLineFrequency + fi * uLineSpacing) + sin(p.y * 3.0 + time)));
    lines = pow(max(0.0, 1.0 - lines), uLineSharpness);
    fiberField += lines / fi;
    color += uLineColor * lines / fi;

    float glow = exp(-uGlowFalloff * abs(sin(p.x * 3.0 + time + fi)));
    color += uGlowColor * glow * uGlowIntensity / (fi * 2.0);
  }

  float center = exp(-2.2 * dot(uv, uv));
  color += centerTone * center;

  float cloud = exp(-1.5 * length(uv + vec2(sin(time * 0.3) * 0.25, cos(time * 0.25) * 0.18)));
  color += cloudTone * cloud;

  float vignette = 1.0 - smoothstep(0.35, 1.45, length(uv));
  color *= mix(1.0 - uVignette, 1.0, vignette);
  color = 1.0 - exp(-color * uBrightness);
  color.b *= uBlueBoost;

  vec3 outputColor;
  if (uLightMode > 0.5) {
    float edgeFade = mix(1.0 - uVignette, 1.0, vignette);
    float fibers = pow(smoothstep(0.12, 1.05, fiberField) * edgeFade, 1.5);
    float atmosphere = (center * 0.025 + cloud * 0.015) * edgeFade;
    vec3 fiberInk = mix(backdrop, uLineColor, 0.52);
    vec3 airColor = mix(backdrop, uGlowColor, 0.16);

    outputColor = mix(backdrop, airColor, atmosphere);
    outputColor = mix(outputColor, fiberInk, fibers * 0.3);
  } else {
    outputColor = backdrop + color;
  }

  float noise = (layeredGrain(gl_FragCoord.xy) - 0.5) * uGrain;
  outputColor = clamp(outputColor + noise, 0.0, 1.0);
  gl_FragColor = vec4(outputColor, 1.0);
}
`,S=new WeakMap,Ge=({lineColor:r="#2d1537",glowColor:u="#a855f7",speed:l=.2,scale:s=2,rotation:m=0,rotationSpeed:C=.25,layers:T=4,waveAmplitude:G=.015,waveFrequency:R=3,waveSpeed:A=.15,layerSpeed:W=.08,twist:B=.1,twistFrequency:I=5,twistSpeed:E=1.2,lineFrequency:k=5,lineSpacing:q=2,lineSharpness:P=16,glowFalloff:_=10,glowIntensity:V=1.6,brightness:H=2,blueBoost:z=1.25,vignette:D=.8,grain:O=.05,lightMode:N=!1,dpr:L=1,fps:j=60,paused:X=!1,className:le=""})=>{const x=F.useRef(null),v=me();return F.useEffect(()=>{const o=x.current;if(!o)return;let n=null,e=null,i=null,a=null,g=null;try{const t=ve(),h=Math.min(pe(),Math.max(L,.75));if(n=new ge({alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1,antialias:!1,dpr:h,powerPreference:"high-performance"}),e=n.gl,!e)return;i=e.canvas,i.style.width="100%",i.style.height="100%",i.style.display="block",i.setAttribute("aria-hidden","true");const se=fe=>{fe.preventDefault()};i.addEventListener("webglcontextlost",se,!1),o.appendChild(i);const ce=new we(e);if(a=new Le(e,{vertex:ye,fragment:be,uniforms:{uResolution:{value:new Float32Array([1,1])},uTime:{value:0},uSpeed:{value:.2},uScale:{value:2},uRotation:{value:0},uRotationSpeed:{value:.25},uLayers:{value:t?3:4},uWaveAmplitude:{value:.015},uWaveFrequency:{value:3},uWaveSpeed:{value:.15},uLayerSpeed:{value:.08},uTwist:{value:.1},uTwistFrequency:{value:5},uTwistSpeed:{value:1.2},uLineFrequency:{value:5},uLineSpacing:{value:2},uLineSharpness:{value:16},uGlowFalloff:{value:10},uGlowIntensity:{value:1.6},uBrightness:{value:2},uBlueBoost:{value:1.25},uVignette:{value:.8},uGrain:{value:.05},uLightMode:{value:0},uLineColor:{value:new Float32Array(M("#2d1537"))},uGlowColor:{value:new Float32Array(M("#a855f7"))}}}),!a||!a.uniformLocations)return;g=new xe(e,{geometry:ce,program:a})}catch(t){console.warn("GhostFibers WebGL initialization failed:",t);return}const Y="ghostfibers_"+Math.random().toString(36).substring(2,7);let c=0,$=0,y=performance.now(),J=-1/0,K=he,Q=!1,U=!1,Z=!document.hidden;const b=window.matchMedia("(prefers-reduced-motion: reduce)"),f=()=>{try{n&&g&&a&&a.uniformLocations&&n.render({scene:g})}catch(t){console.warn("GhostFibers render error:",t)}},p=()=>{c!==0&&(cancelAnimationFrame(c),c=0,re.unregister(Y))},d=()=>U&&Z&&!Q&&!b.matches,ee=t=>{if(c=0,!d())return;const h=Math.min((t-y)/1e3,.1);y=t,$+=h,t-J>=1e3/K&&(a.uniforms.uTime.value=$,f(),J=t),c=requestAnimationFrame(ee)},w=()=>{!d()||c!==0||(re.register(Y),y=performance.now(),c=requestAnimationFrame(ee))},te=()=>{const t=o.getBoundingClientRect(),h=Math.min(t.height,Math.max(window.innerHeight*1.25,900));n.setSize(Math.max(1,Math.floor(t.width)),Math.max(1,Math.floor(h))),i.style.width="100%",i.style.height="100%",a.uniforms.uResolution.value[0]=e.drawingBufferWidth,a.uniforms.uResolution.value[1]=e.drawingBufferHeight,f()},oe=()=>{Z=!document.hidden,d()?w():p()},ne=()=>{d()?w():(p(),f())},ie=new ResizeObserver(te);ie.observe(o);const ae=new IntersectionObserver(([t])=>{U=t.isIntersecting,d()?w():p()},{threshold:0});return ae.observe(o),document.addEventListener("visibilitychange",oe),b.addEventListener("change",ne),S.set(o,{renderer:n,program:a,mesh:g,render:f,setPaused(t){Q=t,d()?w():(p(),f())},setFps(t){K=Math.min(Math.max(t,1),120)}}),te(),f(),()=>{p(),ie.disconnect(),ae.disconnect(),document.removeEventListener("visibilitychange",oe),b.removeEventListener("change",ne),S.delete(o),i&&i.parentNode===o&&o.removeChild(i)}},[L,v.recommendedDpr]),F.useEffect(()=>{const o=x.current;if(!o)return;const n=S.get(o);if(!n)return;const e=n.program.uniforms;ue(e.uLineColor,r),ue(e.uGlowColor,u),e.uSpeed.value=l,e.uScale.value=s,e.uRotation.value=m,e.uRotationSpeed.value=C,e.uLayers.value=Math.min(Math.max(Math.round(T),1),v.isLowEnd?1:v.tier===2?2:4),e.uWaveAmplitude.value=G,e.uWaveFrequency.value=R,e.uWaveSpeed.value=A,e.uLayerSpeed.value=W,e.uTwist.value=B,e.uTwistFrequency.value=I,e.uTwistSpeed.value=E,e.uLineFrequency.value=k,e.uLineSpacing.value=q,e.uLineSharpness.value=P,e.uGlowFalloff.value=_,e.uGlowIntensity.value=V,e.uBrightness.value=H,e.uBlueBoost.value=z,e.uVignette.value=D,e.uGrain.value=O,e.uLightMode.value=N?1:0,n.setFps(Math.min(j,v.fps)),n.setPaused(X),n.render()},[r,u,l,s,m,C,T,G,R,A,W,B,I,E,k,q,P,_,V,H,z,D,O,N,j,v,X,L]),de.jsx("div",{ref:x,className:`ghost-fibers-container ${le}`.trim()})};export{Ge as default};
