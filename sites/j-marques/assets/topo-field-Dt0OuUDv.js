import{r as d,j as z}from"./react-DDwC_z6H.js";const M=`<!DOCTYPE html>
<html><head><meta charset="UTF-8"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#000}canvas{display:block;width:100%;height:100%}</style></head><body><canvas id="topo-canvas"></canvas><script>
window.__topoControls = {speed:1,opacity:1,active:false};
window.addEventListener('message', function(event) {
  if(event.source !== parent || !event.data || event.data.type !== 'threeui-controls') return;
  Object.assign(window.__topoControls, event.data.controls);
  if(window.__topoSync) window.__topoSync();
});
        // WebGL Topography
        const canvas = document.getElementById('topo-canvas');
        if (canvas) {
            const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false });

            if (gl) {
                const vsSource = \`
                    attribute vec2 a_position;
                    void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
                \`;

                const fsSource = \`
                    precision highp float;
                    uniform vec2 u_resolution;
                    uniform float u_time;
                    uniform float u_dpr;

                    vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
                    float snoise(vec2 v){
                        const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
                        vec2 i  = floor(v + dot(v, C.yy) );
                        vec2 x0 = v -   i + dot(i, C.xx);
                        vec2 i1; i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
                        vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
                        i = mod(i, 289.0);
                        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
                        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
                        m = m*m; m = m*m;
                        vec3 x = 2.0 * fract(p * C.www) - 1.0;
                        vec3 h = abs(x) - 0.5; vec3 ox = floor(x + 0.5);
                        vec3 a0 = x - ox; m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
                        vec3 g; g.x  = a0.x  * x0.x  + h.x  * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
                        return 130.0 * dot(m, g);
                    }

                    void main() {
                        vec2 st = gl_FragCoord.xy / u_resolution.xy;
                        st.x *= u_resolution.x / u_resolution.y;

                        // 1px physical grid rendering
                        float gridSize = 48.0 * u_dpr;
                        vec2 gridSt = gl_FragCoord.xy / gridSize;
                        vec2 gridFract = fract(gridSt);
                        float lineThickness = 1.0 / gridSize;
                        float gridLines = step(1.0 - lineThickness, gridFract.x) + step(1.0 - lineThickness, gridFract.y);
                        gridLines = clamp(gridLines, 0.0, 1.0) * 0.12; 

                        // Ultra-thin Topographic Lines
                        float noiseScale = 1.4;
                        vec2 noisePos = st * noiseScale + vec2(u_time * 0.015, u_time * 0.025);
                        float n = snoise(noisePos) * 0.5 + 0.5;
                        float numBands = 10.0;
                        float bandVal = n * numBands;
                        float triangleWave = abs(fract(bandVal) - 0.5) * 2.0; 
                        
                        // Thinner smoothstep constraint for fine industrial aesthetic
                        float topoLines = smoothstep(0.02, 0.00, triangleWave) * 0.45;

                        vec3 color = vec3(0.0);
                        color += vec3(1.0) * gridLines;
                        color += vec3(1.0) * topoLines;

                        gl_FragColor = vec4(color, 1.0);
                    }
                \`;

                function createShader(glCtx, type, source) {
                    const shader = glCtx.createShader(type);
                    glCtx.shaderSource(shader, source);
                    glCtx.compileShader(shader);
                    return shader;
                }

                const vertexShader = createShader(gl, gl.VERTEX_SHADER, vsSource);
                const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
                const program = gl.createProgram();
                gl.attachShader(program, vertexShader);
                gl.attachShader(program, fragmentShader);
                gl.linkProgram(program);
                gl.useProgram(program);

                const positionBuffer = gl.createBuffer();
                gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
                gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

                const positionLocation = gl.getAttribLocation(program, "a_position");
                gl.enableVertexAttribArray(positionLocation);
                gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

                const resolutionLocation = gl.getUniformLocation(program, "u_resolution");
                const timeLocation = gl.getUniformLocation(program, "u_time");
                const dprLocation = gl.getUniformLocation(program, "u_dpr");

                function resizeCanvas() {
                    const dpr = Math.min(window.devicePixelRatio || 1, 1.5, 4096 / window.innerHeight, 4096 / window.innerWidth);
                    canvas.width = window.innerWidth * dpr;
                    canvas.height = window.innerHeight * dpr;
                    gl.viewport(0, 0, canvas.width, canvas.height);
                    gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
                    gl.uniform1f(dprLocation, dpr);
                }

                window.addEventListener('resize', resizeCanvas);
                resizeCanvas();

                let elapsed = 0, previous = 0, frame = 0;
                const reduce = matchMedia('(prefers-reduced-motion: reduce)');
                function draw() {
                    gl.uniform1f(timeLocation, elapsed);
                    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
                }
                function render(now) {
                    frame = 0;
                    if (!window.__topoControls.active || document.hidden || reduce.matches) return;
                    elapsed += Math.min((now - previous) / 1000, 0.1) * window.__topoControls.speed;
                    previous = now;
                    draw();
                    frame = requestAnimationFrame(render);
                }
                window.__topoSync = function () {
                    canvas.style.opacity = window.__topoControls.opacity;
                    cancelAnimationFrame(frame); frame = 0;
                    draw();
                    if (window.__topoControls.active && !document.hidden && !reduce.matches) {
                        previous = performance.now();
                        frame = requestAnimationFrame(render);
                    }
                };
                reduce.addEventListener('change', window.__topoSync);
                document.addEventListener('visibilitychange', window.__topoSync);
                window.addEventListener('resize', window.__topoSync);
                window.__topoSync();
            }
        }

<\/script></body></html>`,B="#eef1f6";function i(e,t,o){return Math.min(o,Math.max(t,e))}function b(e,t=3){const o=Number(e).toFixed(t);return o.includes(".")?o:`${o}.0`}function E(){if(typeof document>"u"||typeof window>"u")return"dark";const e=document.documentElement,t=e.dataset.scheme??e.dataset.theme;return t==="light"||t==="dark"?t:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function P(e){const[t,o]=d.useState(E);return d.useEffect(()=>{if(!e||typeof document>"u"||typeof window>"u")return;const a=document.documentElement,n=window.matchMedia("(prefers-color-scheme: dark)"),r=()=>o(E()),l=new MutationObserver(r);return l.observe(a,{attributes:!0,attributeFilter:["data-scheme","data-theme"]}),n.addEventListener("change",r),r(),()=>{l.disconnect(),n.removeEventListener("change",r)}},[e]),t}function W(e,{length:t,density:o,mode:a}){let n=e.replace("float noiseScale = 1.4;",`float noiseScale = ${b(1.4*t,3)};`).replace("float numBands = 10.0;",`float numBands = ${b(10*o,2)};`);return a==="light"&&(n=n.replace("gridLines = clamp(gridLines, 0.0, 1.0) * 0.12;","gridLines = clamp(gridLines, 0.0, 1.0) * 0.55;").replace("float topoLines = smoothstep(0.02, 0.00, triangleWave) * 0.45;","float topoLines = smoothstep(0.03, 0.00, triangleWave) * 0.95;").replace(`vec3 color = vec3(0.0);
                    color += vec3(1.0) * gridLines;
                    color += vec3(1.0) * topoLines;`,`vec3 paper = vec3(0.933, 0.945, 0.965);
                    vec3 ink = vec3(0.12, 0.14, 0.18);
                    float lines = clamp(gridLines + topoLines, 0.0, 1.0);
                    vec3 color = mix(paper, ink, lines);`)),n}function D({mode:e="dark",speed:t=1,length:o=1,density:a=1,opacity:n=1,hue:r=0,saturation:l=1,brightness:A=1,className:C,style:F}){const m=d.useRef(null),T=P(e==="auto"),p=e==="auto"?T:e==="light"?"light":"dark",R=p==="light"?B:"#000000",g=i(t,0,3),f=i(o,.35,2.5),v=i(a,.25,2.5),h=i(n,.05,1),w=i(r,-180,180),x=i(l,0,2),y=i(A,.35,1.65),_=d.useMemo(()=>W(M,{mode:p,length:f,density:v}),[p,f,v]);d.useEffect(()=>{const s=m.current;if(!s)return;let L=!1;const c=()=>{var u;return(u=s.contentWindow)==null?void 0:u.postMessage({type:"threeui-controls",controls:{speed:g,opacity:h,active:L&&!document.hidden}},"*")},S=new IntersectionObserver(([u])=>{L=u.isIntersecting,c()});return S.observe(s),s.addEventListener("load",c),document.addEventListener("visibilitychange",c),()=>{S.disconnect(),s.removeEventListener("load",c),document.removeEventListener("visibilitychange",c)}},[g,h,_]);const k=w===0&&x===1&&y===1?void 0:`hue-rotate(${w}deg) saturate(${x}) brightness(${y})`;return z.jsx("iframe",{ref:m,className:C,title:"Topo Field",srcDoc:_,sandbox:"allow-scripts",loading:"lazy","aria-hidden":"true",tabIndex:-1,style:{display:"block",width:"100%",height:"100%",border:0,background:R,filter:k,...F}})}export{D as default};
