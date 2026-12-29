// Grava cada site da vitrine rolando sozinho, com as animações originais, em relógio controlado (sem engasgos).
// Uso: sirva a pasta do site em http://localhost:8123/fineform-studio/, instale playwright e ffmpeg, crie a pasta grava/ e rode
//   node gravar.js ID pc|cel   e depois   bash comprimir.sh ID pc|cel
const {chromium}=require('playwright');const {spawn}=require('child_process');const {once}=require('events');
const [,,id,tipo,seg='16']=process.argv;const pc=tipo=='pc';const FPS=30,D=1000/FPS,N=Math.round(+seg*FPS);
// Ajustes só da gravação: css corrige o que não se lê; fim diz até que altura rolar.
const AJUSTE={'bola-7':{css:'#faq-localizacao h2,#faq-localizacao h2 *{color:#FAF8F5!important;-webkit-text-fill-color:#FAF8F5!important;background:none!important}',fim:pc?8190:8600}}[id]||{};
const V=pc?{viewport:{width:1440,height:900},deviceScaleFactor:.75}:{viewport:{width:390,height:844},deviceScaleFactor:1.3,isMobile:true,hasTouch:true};
(async()=>{const b=await chromium.launch();const c=await b.newContext(V);const p=await c.newPage();p.on('pageerror',e=>console.log(id,tipo,'ERR',e.message.slice(0,120)));
await p.clock.install({time:new Date('2026-12-29T10:00:00-03:00')});
await p.goto('http://localhost:8123/fineform-studio/sites/'+id+'/',{waitUntil:'load'});
const passo=async(y)=>{await p.evaluate(([y,D])=>{if(y!=null)scrollTo({top:y,behavior:'instant'});
  const m=window.__an||(window.__an=new WeakMap());
  for(const a of document.getAnimations()){if(a.timeline&&!(a.timeline instanceof DocumentTimeline))continue;
   if(!m.has(a)){if(a.playState!='running')continue;a.pause();m.set(a,+a.currentTime||0)}
   if(a.playState!='paused')continue;
   const t=m.get(a)+D*(a.playbackRate||1);m.set(a,t);const f=a.effect.getComputedTiming().endTime;if(t>=f)a.finish();else a.currentTime=t}},[y,D]);await p.clock.runFor(D)};
if(AJUSTE.css)await p.addStyleTag({content:AJUSTE.css});
await p.clock.runFor(500);await p.evaluate(()=>document.fonts.ready.then(()=>0)).catch(()=>{});await new Promise(r=>setTimeout(r,600));
// aquece as imagens preguiçosas sem disparar as animações
await p.evaluate(()=>document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager'));await new Promise(r=>setTimeout(r,900));
const H=await p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);const fim=Math.min(H,AJUSTE.fim||(pc?9000:8600));
const e=t=>{const m=.08,v=1/(1-m);t=Math.min(1,Math.max(0,t));return t<m?v*t*t/(2*m):t>1-m?1-v*(1-t)**2/(2*m):v*(t-m/2)};
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',''+FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-crf','12','-preset','ultrafast','-pix_fmt','yuv420p','-vf','crop=trunc(iw/2)*2:trunc(ih/2)*2',`grava/${id}-${tipo}.mp4`]);ff.stderr.on('data',d=>console.log(''+d));
const t0=Date.now();const cdp=await c.newCDPSession(p);
for(let k=0;k<N;k++){const t=k/FPS;await passo(fim*e((t-2)/(+seg-3)));
 const s=await p.screenshot({type:'jpeg',quality:92,animations:'allow',caret:'initial'});if(!ff.stdin.write(s))await once(ff.stdin,'drain')}
ff.stdin.end();await once(ff,'close');console.log(id,tipo,'H',H,'ate',fim,'s',((Date.now()-t0)/1000).toFixed(0));await b.close()})().catch(e=>{console.log(id,tipo,'FALHA',e.message.slice(0,300));process.exit(1)})
