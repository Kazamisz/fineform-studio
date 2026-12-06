import{j as E}from"./index-DMP0FycY.js";import{r as y}from"./animation-C6yZqRK2.js";import{R as w,T,P as M,M as L}from"./graphics-B1Tck4R5.js";import"./react-Dc2bjeXO.js";import"./motion-2hCr2TuI.js";import"./icons-QA3NUWfh.js";function j(){const v=y.useRef(null);return y.useEffect(()=>{const i=v.current;if(!i)return;let r;try{r=new w({antialias:!1,dpr:.75})}catch{return}const e=r.gl,m=new T(e),s=new M(e,{vertex:`attribute vec2 position; attribute vec2 uv; varying vec2 vUv;
        void main(){vUv=uv;gl_Position=vec4(position,0.,1.);}`,fragment:`precision highp float;
        varying vec2 vUv; uniform float uTime; uniform vec2 uResolution;
        void main(){
          vec2 uv=(2.*vUv*uResolution-uResolution)/min(uResolution.x,uResolution.y);
          for(float i=1.;i<10.;i++){
            uv.x+=.42/i*cos(i*3.*uv.y+uTime);
            uv.y+=.42/i*cos(i*3.*uv.x+uTime);
          }
          vec3 color=vec3(.07,.025,.085)/max(abs(sin(uTime-uv.y-uv.x)),.035);
          gl_FragColor=vec4(color,1.);
        }`,uniforms:{uTime:{value:0},uResolution:{value:new Float32Array([1,1])}}}),b=new L(e,{geometry:m,program:s});i.appendChild(e.canvas);const c=matchMedia("(prefers-reduced-motion: reduce)");let a=0,l=!1,d=0,n=0;const u=()=>r.render({scene:b}),h=()=>{cancelAnimationFrame(a),a=0,n=0},f=t=>{t-n>=1e3/24-1&&(d+=n?Math.min((t-n)/1e3,.1):0,n=t,s.uniforms.uTime.value=d*.12,u()),a=requestAnimationFrame(f)},o=()=>{h(),l&&!document.hidden&&!c.matches?a=requestAnimationFrame(f):u()},g=new ResizeObserver(()=>{const t=Math.max(i.clientWidth,1),x=Math.max(i.clientHeight,1),R=Math.min(x,window.innerWidth<768?1280:2048);r.setSize(t,R),e.canvas.style.width="100%",e.canvas.style.height="100%",s.uniforms.uResolution.value.set([t,x]),u()});g.observe(i);const p=new IntersectionObserver(([t])=>{l=t.isIntersecting,o()});return p.observe(i),document.addEventListener("visibilitychange",o),c.addEventListener("change",o),()=>{h(),g.disconnect(),p.disconnect(),document.removeEventListener("visibilitychange",o),c.removeEventListener("change",o),m.remove(),s.remove(),e.canvas.remove(),e.getExtension("WEBGL_lose_context")?.loseContext()}},[]),E.jsx("div",{ref:v,className:"liquid-background","aria-hidden":"true"})}export{j as LiquidBackground};
//# sourceMappingURL=LiquidBackground-C6QfReDD.js.map
