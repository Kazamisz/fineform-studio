import{a as v,j as h}from"./motion-D6COkURF.js";import{g as A,w as H,i as O}from"./index-BQrSxEdj.js";import{R as I,T as J,P as K,V as Q,M as U}from"./webgl-C63Tp3O1.js";import"./gsap-C8IefbVz.js";import"./catalog-data-lPJ-_epa.js";const X=`
attribute vec2 position;
void main(){gl_Position=vec4(position,0.0,1.0);}
`,Y=`
#ifdef GL_ES
precision mediump float;
#endif
uniform vec2 uResolution;
uniform float uTime;
uniform float uHueShift;
uniform float uNoise;
uniform float uScan;
uniform float uScanFreq;
uniform float uWarp;
uniform float uLightMode;

mat3 rgb2yiq = mat3(0.299, 0.587, 0.114, 0.596, -0.274, -0.322, 0.211, -0.523, 0.312);
mat3 yiq2rgb = mat3(1.0, 0.956, 0.621, 1.0, -0.272, -0.647, 1.0, -1.106, 1.703);

vec3 hueShiftRGB(vec3 col, float deg) {
    vec3 yiq = rgb2yiq * col;
    float rad = radians(deg);
    float cosh = cos(rad), sinh = sin(rad);
    vec3 yiqShift = vec3(yiq.x, yiq.y * cosh - yiq.z * sinh, yiq.y * sinh + yiq.z * cosh);
    return clamp(yiq2rgb * yiqShift, 0.0, 1.0);
}

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
    vec2 res = max(uResolution, vec2(1.0));
    vec2 uv = gl_FragCoord.xy / res;
    float aspect = res.x / res.y;
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 2.4;

    float t = uTime * 0.45;
    
    vec2 warp = uWarp * vec2(sin(p.y * 2.8 + t * 0.7), cos(p.x * 2.8 + t * 0.5)) * 0.35;
    p += warp;

    float f1 = sin(p.x * 2.6 + p.y * 1.9 + t * 0.85);
    float f2 = cos(p.x * 1.8 - p.y * 2.9 - t * 0.65);
    float f3 = sin((f1 + f2) * 2.3 + p.x * 1.3 + t * 0.5);
    float f4 = cos(length(p + vec2(f1, f2) * 0.35) * 3.4 - t * 0.9);

    float folds = (f1 * 0.3 + f2 * 0.3 + f3 * 0.25 + f4 * 0.15) * 0.5 + 0.5;

    // Deep noir velvet, luxury royal #47041B wine, shimmering rose crests
    vec3 colDeep = vec3(0.04, 0.005, 0.015);
    vec3 colMid  = vec3(0.2784, 0.0157, 0.1059); // Exact #47041B premium bordeaux
    vec3 colHigh = vec3(0.55, 0.04, 0.22);       // Glowing royal wine
    vec3 colCrest = vec3(0.88, 0.42, 0.62);      // Rose silk highlights

    vec3 col = mix(colDeep, colMid, smoothstep(0.08, 0.55, folds));
    col = mix(col, colHigh, pow(folds, 1.9) * 0.95);
    col = mix(col, colCrest, pow(folds, 4.0) * 0.6);

    // Subtle edge fade
    float vig = 1.0 - smoothstep(0.65, 1.65, length(uv - 0.5));
    col *= (0.8 + 0.2 * vig);

    col = hueShiftRGB(col, uHueShift);

    if (uScan > 0.01) {
        float scanline = sin(gl_FragCoord.y * uScanFreq) * 0.5 + 0.5;
        col *= 1.0 - (scanline * scanline) * uScan;
    }
    if (uNoise > 0.005) {
        col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * uNoise;
    }

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;function oe({hueShift:g=0,noiseIntensity:p=0,scanlineIntensity:w=0,speed:y=.5,scanlineFrequency:b=0,warpAmount:x=0,resolutionScale:u=1,lightMode:S=!1}){const R=v.useRef(null),[B,N]=v.useState(!1);return v.useEffect(()=>{const t=R.current;if(!t)return;const l=t.parentElement;if(!l)return;let n=null,o=null,i=null,d=null;const _=O(),z=A(),j=_?Math.min(u,.65):Math.min(u,.85),q=e=>{e.preventDefault(),console.warn("DarkVeil WebGL context lost handled.")},L=()=>{console.info("DarkVeil WebGL context restored."),f()};t.addEventListener("webglcontextlost",q,!1),t.addEventListener("webglcontextrestored",L,!1);try{if(n=new I({dpr:z,canvas:t,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0,antialias:!1,powerPreference:"high-performance"}),o=n.gl,!o)return;const e=new J(o);if(i=new K(o,{vertex:X,fragment:Y,uniforms:{uTime:{value:0},uResolution:{value:new Q(window.innerWidth||800,window.innerHeight||600)},uHueShift:{value:g},uNoise:{value:p},uScan:{value:w},uScanFreq:{value:b},uWarp:{value:x},uLightMode:{value:S?1:0}}}),!i||!i.uniformLocations)return;d=new U(o,{geometry:e,program:i}),N(!0)}catch(e){console.warn("DarkVeil WebGL init failed:",e);return}const D="darkveil_"+Math.random().toString(36).substring(2,9);let s=!1,c=!document.hidden,r=0;const f=()=>{try{n&&d&&i&&i.uniformLocations&&n.render({scene:d})}catch(e){console.warn("DarkVeil render failed:",e)}},M=()=>{var V,C;const e=l.clientWidth||window.innerWidth||800,a=l.clientHeight||window.innerHeight||600;if(!(e<=0||a<=0))try{const F=Math.min(j,Math.sqrt(9e5/(e*a))/n.dpr);n.setSize(e*F,a*F),t.style.width="100%",t.style.height="100%",(C=(V=i.uniforms)==null?void 0:V.uResolution)!=null&&C.value&&i.uniforms.uResolution.value.set(o.drawingBufferWidth,o.drawingBufferHeight),f()}catch{}},E=new ResizeObserver(M);E.observe(l),M(),f();const P=performance.now(),k=e=>{var a;r=0,!(!s||!c)&&((a=i.uniforms)!=null&&a.uTime&&(i.uniforms.uTime.value=(e-P)/1e3*y),f(),r=requestAnimationFrame(k))},W=()=>{s&&c&&r===0&&(H.register(D),r=requestAnimationFrame(k))},m=()=>{r!==0&&(cancelAnimationFrame(r),r=0,H.unregister(D))},G=new IntersectionObserver(([e])=>{s=e.isIntersecting,s?W():m()},{threshold:.01,rootMargin:"50px"});G.observe(t);const T=()=>{c=!document.hidden,c&&s?W():m()};return document.addEventListener("visibilitychange",T),()=>{m(),t.removeEventListener("webglcontextlost",q),t.removeEventListener("webglcontextrestored",L),E.disconnect(),G.disconnect(),document.removeEventListener("visibilitychange",T)}},[g,p,w,y,b,x,u,S]),h.jsxs("div",{className:"absolute inset-0 overflow-hidden","aria-hidden":"true",children:[h.jsx("div",{className:"darkveil-fallback",style:{opacity:B?.45:1}}),h.jsx("canvas",{ref:R,className:"darkveil-canvas","aria-hidden":"true"})]})}export{oe as default};
