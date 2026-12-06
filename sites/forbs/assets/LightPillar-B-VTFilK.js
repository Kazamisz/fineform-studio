import{j as me}from"./index-DMP0FycY.js";import{r as t}from"./animation-C6yZqRK2.js";import{V as ve,S as xe,O as ye,W as Ce,a as be,P as Pe,M as Se,C as V,b as k}from"./three-BrxsymWQ.js";import"./react-Dc2bjeXO.js";import"./motion-2hCr2TuI.js";import"./icons-QA3NUWfh.js";const Ae=({topColor:E="#5227FF",bottomColor:M="#FF9FFC",intensity:x=1,rotationSpeed:y=.3,interactive:m=!1,className:N="",glowAmount:C=.005,pillarWidth:b=3,pillarHeight:P=.4,noiseIntensity:S=.5,mixBlendMode:O="screen",pillarRotation:I=0,quality:h="medium",lightMode:T=!1,fps:W=24,dpr:B})=>{const L=t.useRef(null),l=t.useRef(null),o=t.useRef(null),e=t.useRef(null),p=t.useRef(null),R=t.useRef(null),g=t.useRef(null),H=t.useRef(new ve(0,0)),U=t.useRef(0),$=t.useRef(y),X=t.useRef(W),[z,D]=t.useState(!0);return t.useEffect(()=>{X.current=W},[W]),t.useEffect(()=>{const r=document.createElement("canvas");r.getContext("webgl")||r.getContext("experimental-webgl")||D(!1)},[]),t.useEffect(()=>{if(!L.current||!z)return;const r=L.current,f=r.clientWidth||r.parentElement?.clientWidth||window.innerWidth,u=r.clientHeight||r.parentElement?.clientHeight||window.innerHeight,w=new xe;p.current=w;const F=new ye(-1,1,1,-1,0,1);R.current=F;const Q=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),de=Q||typeof navigator.hardwareConcurrency=="number"&&navigator.hardwareConcurrency<=4;let q=h;de&&h==="high"&&(q="medium"),Q&&h!=="low"&&(q="low");const Y={low:{iterations:18,waveIterations:1,pixelRatio:.45,precision:"mediump",stepMultiplier:1.6},medium:{iterations:24,waveIterations:1,pixelRatio:.5,precision:"mediump",stepMultiplier:1.4},high:{iterations:36,waveIterations:2,pixelRatio:.65,precision:"mediump",stepMultiplier:1.25}},v=Y[q]||Y.medium;let i;try{i=new Ce({antialias:!1,alpha:!0,powerPreference:"low-power",precision:v.precision,stencil:!1,depth:!1})}catch{D(!1);return}const he=typeof B=="number"?Math.min(B,1):v.pixelRatio;i.setSize(f,u),i.setPixelRatio(he),i.domElement.style.width="100%",i.domElement.style.height="100%",i.domElement.style.display="block",i.domElement.style.pointerEvents="none",r.appendChild(i.domElement),o.current=i;const J=s=>{const n=new V(s);return new k(n.r,n.g,n.b)},pe=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `,Re=`
      precision ${v.precision} float;

      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec2 uMouse;
      uniform vec3 uTopColor;
      uniform vec3 uBottomColor;
      uniform float uIntensity;
      uniform bool uInteractive;
      uniform float uGlowAmount;
      uniform float uPillarWidth;
      uniform float uPillarHeight;
      uniform float uNoiseIntensity;
      uniform float uLightMode;
      uniform float uRotCos;
      uniform float uRotSin;
      uniform float uPillarRotCos;
      uniform float uPillarRotSin;
      uniform float uWaveSin;
      uniform float uWaveCos;
      varying vec2 vUv;

      const float STEP_MULT = ${v.stepMultiplier.toFixed(1)};
      const int MAX_ITER = ${v.iterations};
      const int WAVE_ITER = ${v.waveIterations};

      void main() {
        vec2 uv = (vUv * 2.0 - 1.0) * vec2(uResolution.x / uResolution.y, 1.0);
        uv = vec2(uPillarRotCos * uv.x - uPillarRotSin * uv.y, uPillarRotSin * uv.x + uPillarRotCos * uv.y);

        vec3 ro = vec3(0.0, 0.0, -10.0);
        vec3 rd = normalize(vec3(uv, 1.0));

        float rotC = uRotCos;
        float rotS = uRotSin;
        if(uInteractive && (uMouse.x != 0.0 || uMouse.y != 0.0)) {
          float a = uMouse.x * 6.283185;
          rotC = cos(a);
          rotS = sin(a);
        }

        vec3 col = vec3(0.0);
        float t = 0.1;
        
        for(int i = 0; i < MAX_ITER; i++) {
          vec3 p = ro + rd * t;
          p.xz = vec2(rotC * p.x - rotS * p.z, rotS * p.x + rotC * p.z);

          vec3 q = p;
          q.y = p.y * uPillarHeight + uTime;
          
          float freq = 1.0;
          float amp = 1.0;
          for(int j = 0; j < WAVE_ITER; j++) {
            q.xz = vec2(uWaveCos * q.x - uWaveSin * q.z, uWaveSin * q.x + uWaveCos * q.z);
            q += cos(q.zxy * freq - uTime * float(j) * 2.0) * amp;
            freq *= 2.0;
            amp *= 0.5;
          }
          
          float d = length(cos(q.xz)) - 0.2;
          float bound = length(p.xz) - uPillarWidth;
          float k = 4.0;
          float h = max(k - abs(d - bound), 0.0);
          d = max(d, bound) + h * h * 0.0625 / k;
          d = abs(d) * 0.15 + 0.01;

          float grad = clamp((15.0 - p.y) / 30.0, 0.0, 1.0);
          col += mix(uBottomColor, uTopColor, grad) / d;

          t += d * STEP_MULT;
          if(t > 50.0) break;
        }

        float widthNorm = uPillarWidth / 3.0;
        col = tanh(col * uGlowAmount / widthNorm);
        
        col -= fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) / 15.0 * uNoiseIntensity;
        
        vec3 result = clamp(col * uIntensity, 0.0, 1.0);
        if (uLightMode > 0.5) {
          float energy = max(result.r, max(result.g, result.b));
          vec3 hue = result / max(energy, 0.001);
          float coverage = smoothstep(0.025, 0.95, energy);
          hue = pow(clamp(hue, 0.0, 1.0), vec3(1.25));
          result = mix(vec3(1.0), hue, coverage * 0.94);
        }
        gl_FragColor = vec4(result, 1.0);
      }
    `,K=I*Math.PI/180,ge=Math.sin(.4),we=Math.cos(.4),Z=new be({vertexShader:pe,fragmentShader:Re,uniforms:{uTime:{value:0},uResolution:{value:new ve(f,u)},uMouse:{value:H.current},uTopColor:{value:J(E)},uBottomColor:{value:J(M)},uIntensity:{value:x},uInteractive:{value:m},uGlowAmount:{value:C},uPillarWidth:{value:b},uPillarHeight:{value:P},uNoiseIntensity:{value:S},uLightMode:{value:T?1:0},uRotCos:{value:1},uRotSin:{value:0},uPillarRotCos:{value:Math.cos(K)},uPillarRotSin:{value:Math.sin(K)},uWaveSin:{value:ge},uWaveCos:{value:we}},transparent:!0,depthWrite:!1,depthTest:!1});e.current=Z;const ee=new Pe(2,2);g.current=ee;const Ee=new Se(ee,Z);w.add(Ee);let A=null;const te=s=>{if(!m||A)return;A=window.setTimeout(()=>{A=null},16);const n=r.getBoundingClientRect(),c=(s.clientX-n.left)/n.width*2-1,a=-((s.clientY-n.top)/n.height)*2+1;H.current.set(c,a)};m&&r.addEventListener("mousemove",te,{passive:!0});let G=performance.now();const re=1e3/Math.max(12,Math.min(X.current||24,60)),_=window.matchMedia("(prefers-reduced-motion: reduce)");let ne=!0,oe=!document.hidden;const j=()=>ne&&oe&&!_.matches,ue=()=>{l.current!==null&&(cancelAnimationFrame(l.current),l.current=null)},ie=s=>{if(l.current=null,!j()||!e.current||!o.current||!p.current||!R.current)return;const n=s-G;if(n>=re-1.5){const c=Math.min(n/1e3,.1);U.current+=c*$.current;const a=U.current;e.current.uniforms.uTime.value=a,e.current.uniforms.uRotCos.value=Math.cos(a*.3),e.current.uniforms.uRotSin.value=Math.sin(a*.3),o.current.render(p.current,R.current),G=s-n%re}l.current=requestAnimationFrame(ie)},Me=()=>{j()&&l.current===null&&(G=performance.now(),l.current=requestAnimationFrame(ie))},d=()=>{j()?Me():(ue(),i.render(w,F))},se=new IntersectionObserver(([s])=>{ne=s.isIntersecting,d()}),ae=()=>{oe=!document.hidden,d()};se.observe(r),document.addEventListener("visibilitychange",ae),_.addEventListener("change",d),i.render(w,F),d();let ce=f,le=u;const fe=new ResizeObserver(s=>{const n=s[0];if(!n)return;const c=Math.round(n.contentRect.width),a=Math.round(n.contentRect.height);c>0&&a>0&&(Math.abs(c-ce)>4||Math.abs(a-le)>4)&&(ce=c,le=a,o.current&&e.current&&(o.current.setSize(c,a),e.current.uniforms.uResolution.value.set(c,a)))});return fe.observe(r),()=>{fe.disconnect(),se.disconnect(),document.removeEventListener("visibilitychange",ae),_.removeEventListener("change",d),m&&r.removeEventListener("mousemove",te),ue(),o.current&&(o.current.dispose(),o.current.forceContextLoss(),r.contains(o.current.domElement)&&r.removeChild(o.current.domElement)),e.current&&e.current.dispose(),g.current&&g.current.dispose(),o.current=null,e.current=null,p.current=null,R.current=null,g.current=null,l.current=null}},[z,h]),t.useEffect(()=>{$.current=y},[y]),t.useEffect(()=>{if(!e.current)return;const r=f=>{const u=new V(f);return new k(u.r,u.g,u.b)};e.current.uniforms.uTopColor.value=r(E)},[E]),t.useEffect(()=>{if(!e.current)return;const r=f=>{const u=new V(f);return new k(u.r,u.g,u.b)};e.current.uniforms.uBottomColor.value=r(M)},[M]),t.useEffect(()=>{e.current&&(e.current.uniforms.uIntensity.value=x)},[x]),t.useEffect(()=>{e.current&&(e.current.uniforms.uInteractive.value=m)},[m]),t.useEffect(()=>{e.current&&(e.current.uniforms.uGlowAmount.value=C)},[C]),t.useEffect(()=>{e.current&&(e.current.uniforms.uPillarWidth.value=b)},[b]),t.useEffect(()=>{e.current&&(e.current.uniforms.uPillarHeight.value=P)},[P]),t.useEffect(()=>{e.current&&(e.current.uniforms.uNoiseIntensity.value=S)},[S]),t.useEffect(()=>{e.current&&(e.current.uniforms.uLightMode.value=T?1:0)},[T]),t.useEffect(()=>{if(!e.current)return;const r=I*Math.PI/180;e.current.uniforms.uPillarRotCos.value=Math.cos(r),e.current.uniforms.uPillarRotSin.value=Math.sin(r)},[I]),z?me.jsx("div",{ref:L,className:`light-pillar-container ${N}`,style:{mixBlendMode:O}}):me.jsx("div",{className:`light-pillar-fallback ${N}`,style:{mixBlendMode:O},children:"WebGL not supported"})};export{Ae as default};
//# sourceMappingURL=LightPillar-B-VTFilK.js.map
