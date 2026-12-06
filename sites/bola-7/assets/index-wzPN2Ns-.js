import{a as q,j as o,m as $e,A as on,R as Ec,u as wc}from"./motion-CsCgeiWH.js";import{r as Ac}from"./react-BffELnhn.js";import{g as mt,S as Ii,L as Tc}from"./scroll-7NEDi9ev.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Cc=Ac();/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rc=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Nc=n=>n.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,i)=>i?i.toUpperCase():t.toLowerCase()),Va=n=>{const e=Nc(n);return e.charAt(0).toUpperCase()+e.slice(1)},hl=(...n)=>n.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim(),Fc=n=>{for(const e in n)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Dc={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pc=q.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:a,...l},c)=>q.createElement("svg",{ref:c,...Dc,width:e,height:e,stroke:n,strokeWidth:i?Number(t)*24/Number(e):t,className:hl("lucide",r),...!s&&!Fc(l)&&{"aria-hidden":"true"},...l},[...a.map(([d,u])=>q.createElement(d,u)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be=(n,e)=>{const t=q.forwardRef(({className:i,...r},s)=>q.createElement(Pc,{ref:s,iconNode:e,className:hl(`lucide-${Rc(Va(n))}`,`lucide-${n}`,i),...r}));return t.displayName=Va(n),t};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lc=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],Ic=Be("arrow-down",Lc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uc=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Bc=Be("arrow-right",Uc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oc=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],fl=Be("award",Oc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kc=[["path",{d:"M17 11h1a3 3 0 0 1 0 6h-1",key:"1yp76v"}],["path",{d:"M9 12v6",key:"1u1cab"}],["path",{d:"M13 12v6",key:"1sugkk"}],["path",{d:"M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z",key:"1510fo"}],["path",{d:"M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8",key:"19jb7n"}]],zc=Be("beer",kc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gc=[["path",{d:"M16 14v2.2l1.6 1",key:"fo4ql5"}],["path",{d:"M16 2v4",key:"4m81vk"}],["path",{d:"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5",key:"1osxxc"}],["path",{d:"M3 10h5",key:"r794hk"}],["path",{d:"M8 2v4",key:"1cmpym"}],["circle",{cx:"16",cy:"16",r:"6",key:"qoo3c4"}]],ja=Be("calendar-clock",Gc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hc=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],Vc=Be("calendar",Hc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jc=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],pl=Be("check",jc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wc=[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",key:"1qvrer"}],["path",{d:"M6 17h12",key:"1jwigz"}]],Xc=Be("chef-hat",Wc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qc=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],ml=Be("chevron-down",qc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $c=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Yc=Be("chevron-left",$c);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kc=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Zc=Be("chevron-right",Kc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jc=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],Qc=Be("circle-alert",Jc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ed=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],td=Be("circle-check-big",ed);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nd=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Ss=Be("clock",nd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const id=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],rd=Be("compass",id);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sd=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]],ad=Be("credit-card",sd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const od=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],ld=Be("external-link",od);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cd=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],dd=Be("eye",cd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ud=[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]],hd=Be("facebook",ud);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fd=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],Wa=Be("flame",fd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pd=[["rect",{x:"3",y:"8",width:"18",height:"4",rx:"1",key:"bkv52"}],["path",{d:"M12 8v13",key:"1c76mn"}],["path",{d:"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7",key:"6wjy6b"}],["path",{d:"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",key:"1ihvrl"}]],md=Be("gift",pd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gd=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],xd=Be("instagram",gd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vd=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],_d=Be("lightbulb",vd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bd=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Md=Be("lock",bd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sd=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],yd=Be("mail",Sd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ed=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],wd=Be("map-pin",Ed);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ad=[["path",{d:"M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0",key:"11u0oz"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712",key:"q8zwxj"}]],Td=Be("map-pinned",Ad);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cd=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],Rd=Be("maximize-2",Cd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nd=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],Fd=Be("menu",Nd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dd=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]],gl=Be("message-circle",Dd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pd=[["path",{d:"M14 4.1 12 6",key:"ita8i4"}],["path",{d:"m5.1 8-2.9-.8",key:"1go3kf"}],["path",{d:"m6 12-1.9 2",key:"mnht97"}],["path",{d:"M7.2 2.2 8 5.1",key:"1cfko1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",key:"s0h3yz"}]],Ld=Be("mouse-pointer-click",Pd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Id=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],Ud=Be("navigation",Id);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bd=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],Od=Be("phone",Bd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kd=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],zd=Be("rotate-ccw",kd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gd=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Hd=Be("search",Gd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vd=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],Sr=Be("send",Vd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jd=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Wd=Be("shield-check",jd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xd=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Wn=Be("sparkles",Xd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qd=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],nn=Be("star",qd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $d=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",key:"slp6dd"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",key:"o0xfot"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",key:"wn3emo"}]],Xa=Be("store",$d);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yd=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],qa=Be("trash-2",Yd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kd=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",key:"1n3hpd"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",key:"rfe1zi"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18",key:"7xy6bh"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6",key:"tex48p"}]],Zd=Be("trophy",Kd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jd=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]],$a=Be("truck",Jd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qd=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],eu=Be("user",Qd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tu=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],nu=Be("users",tu);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iu=[["path",{d:"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",key:"n7qcjb"}],["path",{d:"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",key:"d0u48b"}],["path",{d:"m2.1 21.8 6.4-6.3",key:"yn04lh"}],["path",{d:"m19 5-7 7",key:"194lzd"}]],xn=Be("utensils-crossed",iu);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ru=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",key:"j28e5"}]],su=Be("utensils",ru);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const au=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],vi=Be("x",au);typeof window<"u"&&mt.registerPlugin(Ii);let rn=null,Rn=null;function ou(){return rn}function pa(){return typeof window>"u"?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches}function qn(){return typeof window>"u"?!1:window.innerWidth<768||"ontouchstart"in window}function lu(){if(typeof window>"u")return()=>{};const n=pa();rn&&(rn.destroy(),rn=null),Rn&&(mt.ticker.remove(Rn),Rn=null);const e=new Tc({duration:n?.01:.95,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),orientation:"vertical",gestureOrientation:"vertical",smoothWheel:!n,touchMultiplier:1,wheelMultiplier:1,infinite:!1,autoRaf:!1});return rn=e,e.on("scroll",()=>{Ii.update()}),Rn=t=>{e.raf(t*1e3)},mt.ticker.add(Rn),mt.ticker.lagSmoothing(500,33),document.documentElement.classList.add("lenis","lenis-smooth"),Ii.refresh(),()=>{Rn&&(mt.ticker.remove(Rn),Rn=null),e.destroy(),rn=null,document.documentElement.classList.remove("lenis","lenis-smooth")}}function xl(n,e){if(typeof window>"u")return;const t=(e==null?void 0:e.offset)??-75,i=pa()?.1:(e==null?void 0:e.duration)??2,r=(e==null?void 0:e.lerp)??.05;if(n==="#"||n==="#top"||n===""){rn?rn.scrollTo(0,{offset:0,duration:i,lerp:r,onComplete:e==null?void 0:e.onComplete}):window.scrollTo({top:0,behavior:"smooth"});return}const s=typeof n=="string"?document.querySelector(n):n;if(s)if(rn)rn.scrollTo(s,{offset:t,duration:i,lerp:r,onComplete:e==null?void 0:e.onComplete});else{const a=s.getBoundingClientRect().top+window.scrollY+t;window.scrollTo({top:a,behavior:"smooth"})}}function cu(){if(typeof window>"u")return()=>{};const n=pa(),e=qn();if(n)return Ii.getAll().forEach(i=>i.kill()),()=>{};const t=mt.context(()=>{const s=e?"play none none none":"play reverse play reverse";document.querySelectorAll("[data-gsap-section]").forEach(d=>{const u=d.querySelector("[data-gsap-title]"),p=d.querySelector("[data-gsap-subtitle]"),h=d.querySelector("[data-gsap-content]"),m=mt.timeline({scrollTrigger:{trigger:d,start:e?"top 92%":"top 88%",end:"bottom 10%",toggleActions:s,once:e}});p&&m.fromTo(p,{opacity:0,y:18,willChange:"transform, opacity"},{opacity:1,y:0,duration:.8,ease:"power2.out",onComplete:()=>{mt.set(p,{clearProps:"all"})}},0),u&&m.fromTo(u,{opacity:0,y:22,willChange:"transform, opacity"},{opacity:1,y:0,duration:.8,ease:"power2.out",onComplete:()=>{mt.set(u,{clearProps:"all"})}},p?.12:0),h&&m.fromTo(h,{opacity:0,y:20,willChange:"transform, opacity"},{opacity:1,y:0,duration:.8,ease:"power2.out",onComplete:()=>{mt.set(h,{clearProps:"all"})}},.2)}),document.querySelectorAll("[data-gsap-reveal]").forEach(d=>{mt.fromTo(d,{opacity:0,y:20,willChange:"transform, opacity"},{opacity:1,y:0,duration:.7,ease:"power2.out",onComplete:()=>mt.set(d,{clearProps:"all"}),scrollTrigger:{trigger:d,start:e?"top 92%":"top 88%",toggleActions:"play none none none",once:!0}})}),e||document.querySelectorAll("[data-gsap-parallax]").forEach(u=>{const p=u.getAttribute("data-parallax-speed"),h=p?parseFloat(p):.08,m=Math.min(Math.max(h*120,15),40);mt.fromTo(u,{y:-m,willChange:"transform, opacity"},{y:m,ease:"none",scrollTrigger:{trigger:u.closest("[data-parallax-container]")||u.parentElement,start:"top bottom",end:"bottom top",scrub:1.2,onLeave:()=>mt.set(u,{clearProps:"all"}),onLeaveBack:()=>mt.set(u,{clearProps:"all"})},onComplete:()=>{mt.set(u,{clearProps:"all"})}})}),document.querySelectorAll("[data-specialty-card]").forEach(d=>{const u=d.querySelector("[data-specialty-image]"),p=d.querySelector("[data-specialty-text]"),h=mt.timeline({scrollTrigger:{trigger:d,start:"top 88%",toggleActions:"play none none none"}});u&&h.fromTo(u,{opacity:0,scale:.99,willChange:"opacity, transform"},{opacity:1,scale:1,duration:.6,ease:"power2.out",onComplete:()=>{mt.set(u,{clearProps:"all"})}},0),p&&h.fromTo(p,{opacity:0,y:15,willChange:"transform, opacity"},{opacity:1,y:0,duration:.6,ease:"power2.out",onComplete:()=>{mt.set(p,{clearProps:"all"})}},.1)});const c=document.querySelector("#sobre");if(c){const d=c.querySelector("[data-about-text]"),u=c.querySelector("[data-about-visual]");d&&u&&(mt.fromTo(d,{opacity:0,y:22,willChange:"transform, opacity"},{opacity:1,y:0,duration:.8,ease:"power2.out",onComplete:()=>{mt.set(d,{clearProps:"all"})},scrollTrigger:{trigger:c,start:e?"top 88%":"top 82%",end:"bottom 15%",toggleActions:s,once:e}}),mt.fromTo(u,{opacity:0,y:24,willChange:"transform, opacity"},{opacity:1,y:0,duration:.8,ease:"power2.out",onComplete:()=>{mt.set(u,{clearProps:"all"})},scrollTrigger:{trigger:c,start:e?"top 88%":"top 80%",end:"bottom 15%",toggleActions:s,once:e}}))}});return Ii.refresh(),()=>{t.revert()}}function vl({className:n="",size:e="md",height:t,alt:i="Restaurante & Bar Bola 7"}){const r=t!==void 0?"":e==="sm"?"h-8 sm:h-9":e==="md"?"h-10 sm:h-12":e==="lg"?"h-14 sm:h-16":"h-20 sm:h-24";return o.jsx("img",{src:"/fineform-studio/sites/bola-7/logo-bola-7-1.webp",alt:i,className:`w-auto object-contain block select-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all duration-300 ${r} ${n}`,style:t!==void 0?{height:t}:void 0,referrerPolicy:"no-referrer",loading:"eager",fetchPriority:"high"})}function du(){const[n,e]=q.useState(!1),t=[{label:"Cardápio",href:"#cardapio"},{label:"Especialidades",href:"#especialidades"},{label:"Happy Hour",href:"#happyhour"},{label:"Reservas",href:"#reserva"},{label:"Sobre",href:"#sobre"},{label:"Dúvidas",href:"#faq"},{label:"Contato",href:"#localizacao"}],i=(r,s)=>{r.preventDefault();const a=ou();if(a){const l=s==="#"||s==="#top"||s===""?0:s;a.scrollTo(l,{lerp:.05,duration:2,offset:-85})}else xl(s,{lerp:.05,duration:2,offset:-85});e(!1)};return o.jsx("header",{className:"fixed top-3 sm:top-4 left-0 right-0 z-50 flex justify-center pointer-events-none px-3 sm:px-6",children:o.jsxs($e.nav,{id:"main-navigation",initial:{opacity:0,y:-20},animate:{opacity:1,y:0},transition:{duration:.6,ease:[.19,1,.22,1]},className:`w-full max-w-5xl bg-[linear-gradient(105deg,rgba(5,28,19,0.97)_0%,rgba(9,44,30,0.95)_52%,rgba(25,48,32,0.96)_100%)] backdrop-blur-xl border border-[#CDB37F]/50 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.72),0_0_30px_rgba(205,179,127,0.24),inset_0_1px_0_rgba(255,245,210,0.12)] py-2.5 sm:py-3 px-3.5 sm:px-6 pointer-events-auto mx-auto transition-all duration-300 ${n?"rounded-xl sm:rounded-2xl":"rounded-xl sm:rounded-2xl lg:rounded-full"}`,children:[o.jsx("div",{className:"w-full mx-auto",children:o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsxs("div",{className:"flex items-center space-x-6 xl:space-x-8",children:[o.jsx("a",{href:"#",onClick:r=>i(r,"#"),className:"flex items-center group focus:outline-none transition-transform duration-300 hover:scale-[1.03]","aria-label":"Restaurante & Bar Bola 7",children:o.jsx(vl,{size:"sm",className:"group-hover:brightness-110 transition-all duration-300"})}),o.jsx("div",{className:"hidden lg:flex items-center space-x-4 xl:space-x-6",children:t.map(r=>o.jsxs("a",{href:r.href,onClick:s=>i(s,r.href),className:"font-sans text-sm font-medium text-brand-offwhite/85 hover:text-brand-gold transition-colors duration-200 relative group py-1.5 whitespace-nowrap",children:[r.label,o.jsx("span",{className:"absolute bottom-0 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full"})]},r.href))})]}),o.jsx("div",{className:"hidden md:flex items-center space-x-4",children:o.jsxs("a",{href:"https://wa.me/5518988105644?text=Ol%C3%A1%21+Gostaria+de+fazer+um+pedido+ou+reserva.",target:"_blank",rel:"noreferrer",className:"btn-metallic-gold text-[#143827] hover:text-[#143827] px-4 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-[0_6px_20px_0px_rgba(245,222,152,0.7)] flex items-center space-x-2 relative overflow-hidden group",children:[o.jsx("span",{className:"absolute inset-x-0 top-0 h-1/2 w-full bg-gradient-to-b from-white/40 via-white/15 to-transparent pointer-events-none rounded-t-full"}),o.jsx("span",{className:"absolute -inset-y-6 -left-28 w-36 bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none animate-shimmer-sweep"}),o.jsx("span",{className:"relative z-10 font-bold",children:"Pedir no WhatsApp"})]})}),o.jsx("div",{className:"lg:hidden flex items-center space-x-2",children:o.jsx("button",{onClick:()=>e(!n),className:"text-brand-offwhite hover:text-brand-gold p-2 rounded-full hover:bg-white/10 active:scale-95 focus:outline-none cursor-pointer transition-all","aria-label":"Toggle Menu",children:n?o.jsx(vi,{size:24,className:"text-[#F5DE98]"}):o.jsx(Fd,{size:24})})})]})}),o.jsx(on,{children:n&&o.jsx($e.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:{duration:.3},className:"lg:hidden bg-[#07130E]/98 rounded-2xl mt-3 border border-[#CDB37F]/30 overflow-hidden shadow-2xl max-h-[75vh] overflow-y-auto",children:o.jsxs("div",{className:"px-4 pt-3 pb-5 space-y-2",children:[t.map(r=>o.jsxs("a",{href:r.href,onClick:s=>i(s,r.href),className:"flex items-center justify-between font-sans text-sm font-semibold text-brand-offwhite/90 hover:text-brand-gold py-2.5 px-3 rounded-xl hover:bg-white/5 border-b border-white/5 transition-colors",children:[o.jsx("span",{children:r.label}),o.jsx("span",{className:"text-brand-gold/60 text-xs",children:"→"})]},r.href)),o.jsxs("div",{className:"pt-3 flex flex-col space-y-3",children:[o.jsx("a",{href:"https://wa.me/5518988105644?text=Ol%C3%A1%21+Gostaria+de+fazer+um+pedido+ou+reserva.",target:"_blank",rel:"noreferrer",className:"w-full btn-metallic-gold text-[#143827] py-3 rounded-full text-center font-bold text-xs sm:text-sm tracking-wide transition-all flex items-center justify-center space-x-2 relative group shadow-md",children:o.jsx("span",{className:"relative z-10 font-bold",children:"Pedir no WhatsApp"})}),o.jsxs("div",{className:"text-center text-[11px] text-brand-offwhite/70 space-y-1 pt-1",children:[o.jsx("p",{children:"Ter a Sáb: 11h30 - 23h30 | Dom: 11h30 - 16h00"}),o.jsx("p",{children:"Telefone: (18) 98810-5644"})]})]})]})})})]})})}function mr(n,e=75,t=2,i=.05){xl(n,{offset:-e,duration:t,lerp:i})}function _l({sentence:n="As duas grandes estrelas da nossa brasa",blurAmount:e=4,borderColor:t="#CDB37F",glowColor:i="rgba(205, 179, 127, 0.35)",animationDuration:r=.35,className:s="",wordClassName:a="",wordsClassNames:l={},manualFocusIndex:c=null}){const d=q.useMemo(()=>n.split(" "),[n]),[u,p]=q.useState(c),h=q.useRef(null),m=q.useRef([]),[x,S]=q.useState({x:0,y:0,width:0,height:0}),g=M=>{if(M===null||M===-1)return;const y=m.current[M],w=h.current;!y||!w||S({x:y.offsetLeft-8,y:y.offsetTop-4,width:y.offsetWidth+16,height:y.offsetHeight+8})};q.useEffect(()=>{c!==null&&(p(c),g(c))},[c]),q.useEffect(()=>{u!==null&&g(u)},[u]),q.useEffect(()=>{const M=()=>{u!==null&&g(u)};return window.addEventListener("resize",M),()=>window.removeEventListener("resize",M)},[u]);const f=M=>{p(M),g(M)},v=()=>{p(c),c!==null&&g(c)},T=u!==null;return o.jsxs("div",{ref:h,onMouseLeave:v,className:`relative inline-flex flex-wrap justify-center items-center gap-x-2.5 gap-y-1 ${s}`,children:[d.map((M,y)=>{const w=u===y,R=T&&!w;return o.jsx("span",{ref:b=>{m.current[y]=b},onMouseEnter:()=>f(y),className:`relative inline-block cursor-pointer select-none py-1 transform-gpu ${a} ${l[y]||""}`,style:{filter:R?`blur(${e}px)`:"none",opacity:R?.35:1,transform:w?"scale(1.06)":"scale(1)",transition:`filter ${r}s cubic-bezier(0.16, 1, 0.3, 1), opacity ${r}s cubic-bezier(0.16, 1, 0.3, 1), transform ${r}s cubic-bezier(0.16, 1, 0.3, 1)`},children:M},y)}),o.jsxs($e.div,{className:"pointer-events-none absolute top-0 left-0 border border-[#CDB37F]/90 rounded-lg",initial:!1,animate:{x:x.x,y:x.y,width:x.width,height:x.height,opacity:T&&x.width>0?1:0,scale:T?1:.95},transition:{duration:r,ease:[.16,1,.3,1]},style:{boxShadow:`0 0 20px ${i}, inset 0 0 10px ${i}`},children:[o.jsx("span",{className:"absolute -top-[2px] -left-[2px] w-2.5 h-2.5 border-t-2 border-l-2 rounded-tl-sm shadow-[0_0_6px_rgba(205,179,127,0.6)]",style:{borderColor:t}}),o.jsx("span",{className:"absolute -top-[2px] -right-[2px] w-2.5 h-2.5 border-t-2 border-r-2 rounded-tr-sm shadow-[0_0_6px_rgba(205,179,127,0.6)]",style:{borderColor:t}}),o.jsx("span",{className:"absolute -bottom-[2px] -left-[2px] w-2.5 h-2.5 border-b-2 border-l-2 rounded-bl-sm shadow-[0_0_6px_rgba(205,179,127,0.6)]",style:{borderColor:t}}),o.jsx("span",{className:"absolute -bottom-[2px] -right-[2px] w-2.5 h-2.5 border-b-2 border-r-2 rounded-br-sm shadow-[0_0_6px_rgba(205,179,127,0.6)]",style:{borderColor:t}})]})]})}function uu(){const n=q.useRef(null),e=q.useCallback((t,i)=>{t.preventDefault(),mr(i)},[]);return q.useEffect(()=>{const t=n.current;if(!t||typeof IntersectionObserver>"u")return;const i=new IntersectionObserver(([r])=>{t.classList.toggle("hero-paused",!r.isIntersecting)},{root:null,rootMargin:"100px 0px",threshold:0});return i.observe(t),()=>i.disconnect()},[]),o.jsxs("section",{ref:n,id:"hero",className:"relative min-h-[100dvh] h-auto lg:h-[100dvh] lg:min-h-[720px] flex items-center justify-center overflow-hidden bg-brand-charcoal text-white pt-24 pb-14 sm:pt-28 sm:pb-16 lg:py-0","data-parallax-container":"true",children:[o.jsxs("div",{className:"absolute inset-0 z-0 overflow-hidden pointer-events-none",children:[o.jsx("img",{src:"https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920&auto=format&fit=crop",srcSet:"https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=480&auto=format&fit=crop 480w, https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=720&auto=format&fit=crop 720w, https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1280&auto=format&fit=crop 1280w, https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920&auto=format&fit=crop 1920w",sizes:"100vw",width:1920,height:1080,alt:"Premium Cupim Steak Grelhado na Brasa","data-gsap-parallax":"true","data-parallax-speed":"0.05",fetchPriority:"high",decoding:"async",className:"w-full h-full object-cover object-center opacity-45 transform-gpu md:will-change-transform scale-105",referrerPolicy:"no-referrer"}),o.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-brand-charcoal/90 via-brand-charcoal/40 to-brand-charcoal/80"}),o.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-brand-charcoal/80 via-transparent to-brand-charcoal/80"})]}),o.jsxs("div",{className:"relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",children:[o.jsxs($e.div,{initial:{opacity:0,y:-20},animate:{opacity:1,y:0},transition:{duration:.6},className:"inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 bg-brand-green/90 backdrop-blur-md border border-brand-gold/30 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 shadow-lg shadow-black/30 max-w-full",children:[o.jsxs("div",{className:"flex text-brand-gold shrink-0",children:[o.jsx(nn,{size:13,fill:"currentColor"}),o.jsx(nn,{size:13,fill:"currentColor"}),o.jsx(nn,{size:13,fill:"currentColor"}),o.jsx(nn,{size:13,fill:"currentColor"}),o.jsx(nn,{size:13,fill:"currentColor",className:"opacity-50"})]}),o.jsx("span",{className:"text-[11px] sm:text-xs md:text-sm font-semibold tracking-wide text-brand-offwhite leading-tight",children:"4.5 ★ +5.000 Avaliações no Google • Tradição em Araçatuba"})]}),o.jsx($e.h1,{initial:{opacity:0,scale:.95},animate:{opacity:1,scale:1},transition:{duration:.8,delay:.2},className:"font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight sm:tracking-tighter max-w-5xl mx-auto leading-[1.15] sm:leading-[1.1] hero-headline-shadow flex justify-center items-center px-1",children:o.jsx(_l,{sentence:"Boa comida aproxima pessoas.",blurAmount:3.5,borderColor:"#CDB37F",glowColor:"rgba(205, 179, 127, 0.45)",animationDuration:.35,className:"font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight sm:tracking-tighter",wordClassName:"gold-leaf-shimmer-text",wordsClassNames:{2:"italic font-medium tracking-normal"}})}),o.jsxs($e.p,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.8,delay:.4},className:"mt-4 sm:mt-6 text-sm sm:text-base md:text-xl text-[#F5EFE6] max-w-2xl mx-auto font-sans leading-relaxed tracking-wide hero-narrative-shadow px-2",children:["No ",o.jsx("span",{className:"text-[#F5DE98] font-semibold tracking-normal",children:"Restaurante Bola 7"}),", transformamos ingredientes selecionados e cortes clássicos em momentos de pura conexão e sabor desde Araçatuba."]}),o.jsxs($e.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.6,delay:.6},className:"mt-6 sm:mt-10 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 px-2 max-w-sm sm:max-w-none mx-auto",children:[o.jsxs("button",{onClick:t=>e(t,"#cardapio"),className:"w-full sm:w-auto bg-gradient-to-b from-[#2E6B4E] via-[#1F4D36] to-[#133324] text-white border border-[#489972]/70 shadow-[0_8px_24px_-3px_rgba(31,77,54,0.5),inset_0_1.5px_2px_rgba(255,255,255,0.6),inset_0_-2px_4px_rgba(10,30,20,0.6)] hover:shadow-[0_12px_32px_0px_rgba(47,111,80,0.7),inset_0_2px_4px_rgba(255,255,255,0.8)] hover:scale-[1.03] active:scale-[0.98] px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm md:text-base tracking-wide transition-all duration-300 flex items-center justify-center space-x-2 group relative overflow-hidden cursor-pointer",children:[o.jsx("span",{className:"absolute inset-x-0 top-0 h-1/2 w-full bg-gradient-to-b from-white/30 via-white/10 to-transparent pointer-events-none rounded-t-full"}),o.jsx("span",{className:"absolute inset-0 w-full h-full bg-gradient-to-r from-white/5 via-white/25 to-white/5 opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"}),o.jsx("span",{className:"absolute -inset-y-6 -left-28 w-36 bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none animate-shimmer-sweep"}),o.jsx(su,{size:16,className:"text-brand-gold relative z-10 shrink-0"}),o.jsx("span",{className:"relative z-10",children:"Explorar o Cardápio"}),o.jsx(Bc,{size:15,className:"transform group-hover:translate-x-1 transition-transform relative z-10 shrink-0"})]}),o.jsxs("button",{onClick:t=>e(t,"#reserva"),className:"w-full sm:w-auto btn-metallic-gold text-brand-green hover:scale-[1.03] active:scale-[0.98] hover:shadow-[0_10px_28px_0px_rgba(245,222,152,0.7)] px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm md:text-base tracking-wide transition-all duration-300 flex items-center justify-center space-x-2 group relative overflow-hidden cursor-pointer",children:[o.jsx("span",{className:"absolute inset-x-0 top-0 h-1/2 w-full bg-gradient-to-b from-white/40 via-white/15 to-transparent pointer-events-none rounded-t-full"}),o.jsx("span",{className:"absolute -inset-y-6 -left-28 w-36 bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none animate-shimmer-sweep"}),o.jsx(Xc,{size:16,className:"relative z-10 text-brand-green shrink-0"}),o.jsx("span",{className:"relative z-10 text-brand-green",children:"Reservar uma Mesa"})]})]}),o.jsxs($e.div,{initial:{opacity:0,y:15},animate:{opacity:1,y:0},transition:{duration:.9,delay:.7},className:"mt-8 sm:mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5 max-w-4xl mx-auto pt-3 sm:pt-6 w-full",children:[o.jsxs("div",{className:"relative overflow-hidden flex flex-col items-center text-center p-3 sm:p-4 lg:p-5 rounded-xl sm:rounded-2xl bg-[#0C2217]/50 sm:bg-white/[0.05] sm:dark:bg-[#143827]/15 backdrop-blur-sm sm:backdrop-blur-md border border-white/15 dark:border-[#CDB37F]/25 shadow-[0_8px_32px_0_rgba(0,0,0,0.25),inset_0_1px_1px_0_rgba(255,255,255,0.15)] hover:bg-white/[0.08] dark:hover:bg-[#143827]/25 hover:border-[#CDB37F]/60 hover:shadow-[0_8px_25px_0_rgba(205,179,127,0.2)] transition-all duration-300 group",children:[o.jsx("span",{className:"absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#CDB37F]/50 to-transparent"}),o.jsx("span",{className:"font-serif font-bold text-lg sm:text-2xl lg:text-3xl xl:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFF5DC] via-[#E8D1A7] to-[#C8A663] tracking-tight group-hover:scale-105 transform-gpu transition-transform duration-300 drop-shadow-[0_2px_10px_rgba(205,179,127,0.35)]",children:"6+ Horas"}),o.jsx("span",{className:"font-sans font-medium text-[10px] sm:text-xs text-[#F6F3EE]/80 dark:text-[#E2DCD5]/85 tracking-wider uppercase mt-1 sm:mt-2 leading-tight",children:"Assando o Cupim"})]}),o.jsxs("div",{className:"relative overflow-hidden flex flex-col items-center text-center p-3 sm:p-4 lg:p-5 rounded-xl sm:rounded-2xl bg-[#0C2217]/50 sm:bg-white/[0.05] sm:dark:bg-[#143827]/15 backdrop-blur-sm sm:backdrop-blur-md border border-white/15 dark:border-[#CDB37F]/25 shadow-[0_8px_32px_0_rgba(0,0,0,0.25),inset_0_1px_1px_0_rgba(255,255,255,0.15)] hover:bg-white/[0.08] dark:hover:bg-[#143827]/25 hover:border-[#CDB37F]/60 hover:shadow-[0_8px_25px_0_rgba(205,179,127,0.2)] transition-all duration-300 group",children:[o.jsx("span",{className:"absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#CDB37F]/50 to-transparent"}),o.jsx("span",{className:"font-serif font-bold text-lg sm:text-2xl lg:text-3xl xl:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFF5DC] via-[#E8D1A7] to-[#C8A663] tracking-tight group-hover:scale-105 transform-gpu transition-transform duration-300 drop-shadow-[0_2px_10px_rgba(205,179,127,0.35)]",children:"-2°C"}),o.jsx("span",{className:"font-sans font-medium text-[10px] sm:text-xs text-[#F6F3EE]/80 dark:text-[#E2DCD5]/85 tracking-wider uppercase mt-1 sm:mt-2 leading-tight",children:"Chopp Caneca Gelada"})]}),o.jsxs("div",{className:"relative overflow-hidden flex flex-col items-center text-center p-3 sm:p-4 lg:p-5 rounded-xl sm:rounded-2xl bg-[#0C2217]/50 sm:bg-white/[0.05] sm:dark:bg-[#143827]/15 backdrop-blur-sm sm:backdrop-blur-md border border-white/15 dark:border-[#CDB37F]/25 shadow-[0_8px_32px_0_rgba(0,0,0,0.25),inset_0_1px_1px_0_rgba(255,255,255,0.15)] hover:bg-white/[0.08] dark:hover:bg-[#143827]/25 hover:border-[#CDB37F]/60 hover:shadow-[0_8px_25px_0_rgba(205,179,127,0.2)] transition-all duration-300 group",children:[o.jsx("span",{className:"absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#CDB37F]/50 to-transparent"}),o.jsx("span",{className:"font-serif font-bold text-lg sm:text-2xl lg:text-3xl xl:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFF5DC] via-[#E8D1A7] to-[#C8A663] tracking-tight group-hover:scale-105 transform-gpu transition-transform duration-300 drop-shadow-[0_2px_10px_rgba(205,179,127,0.35)]",children:"100%"}),o.jsx("span",{className:"font-sans font-medium text-[10px] sm:text-xs text-[#F6F3EE]/80 dark:text-[#E2DCD5]/85 tracking-wider uppercase mt-1 sm:mt-2 leading-tight",children:"Ingredientes Frescos"})]}),o.jsxs("div",{className:"relative overflow-hidden flex flex-col items-center text-center p-3 sm:p-4 lg:p-5 rounded-xl sm:rounded-2xl bg-[#0C2217]/50 sm:bg-white/[0.05] sm:dark:bg-[#143827]/15 backdrop-blur-sm sm:backdrop-blur-md border border-white/15 dark:border-[#CDB37F]/25 shadow-[0_8px_32px_0_rgba(0,0,0,0.25),inset_0_1px_1px_0_rgba(255,255,255,0.15)] hover:bg-white/[0.08] dark:hover:bg-[#143827]/25 hover:border-[#CDB37F]/60 hover:shadow-[0_8px_25px_0_rgba(205,179,127,0.2)] transition-all duration-300 group",children:[o.jsx("span",{className:"absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#CDB37F]/50 to-transparent"}),o.jsx("span",{className:"font-serif font-bold text-lg sm:text-2xl lg:text-3xl xl:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFF5DC] via-[#E8D1A7] to-[#C8A663] tracking-tight group-hover:scale-105 transform-gpu transition-transform duration-300 drop-shadow-[0_2px_10px_rgba(205,179,127,0.35)]",children:"Espaço"}),o.jsx("span",{className:"font-sans font-medium text-[10px] sm:text-xs text-[#F6F3EE]/80 dark:text-[#E2DCD5]/85 tracking-wider uppercase mt-1 sm:mt-2 leading-tight",children:"Kids & Climatizado"})]})]})]}),o.jsxs("div",{id:"hero-scroll-indicator",role:"button",tabIndex:0,"aria-label":"Rolar suavemente para o cardápio",onClick:()=>mr("#cardapio"),onKeyDown:t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),mr("#cardapio"))},className:"absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center space-y-1 opacity-70 hover:opacity-100 cursor-pointer transition-all duration-300 z-10 select-none group hover:scale-105 active:scale-95",children:[o.jsx("span",{className:"text-[10px] tracking-[0.2em] uppercase font-sans text-brand-offwhite/80 group-hover:text-brand-gold transition-colors",children:"Deslize"}),o.jsx("div",{className:"w-1.5 h-6 rounded-full bg-brand-gold animate-hero-indicator group-hover:shadow-[0_0_8px_rgba(205,179,127,0.8)] transition-shadow"})]})]})}const hu=q.memo(uu),bl="/fineform-studio/sites/bola-7/assets/foto_01-Cir9etU4.webp",fu="/fineform-studio/sites/bola-7/assets/foto_06-C8fEK5BN.webp",pu="/fineform-studio/sites/bola-7/assets/foto_22-GzTr2CCh.webp",mu="/fineform-studio/sites/bola-7/assets/foto_30-Di-FJy3t.webp",gu="/fineform-studio/sites/bola-7/assets/foto_37-D0XjFo4q.webp",xu="/fineform-studio/sites/bola-7/assets/foto_43-BQTQnwpk.webp",vu="/fineform-studio/sites/bola-7/assets/foto_49-D91tBl78.webp",_u="/fineform-studio/sites/bola-7/assets/foto_52-v4GBtSr6.webp",ma="/fineform-studio/sites/bola-7/assets/foto_61-BhYfp_rO.webp",bu="/fineform-studio/sites/bola-7/assets/foto_67-Dyh-d3WW.webp",Mu="/fineform-studio/sites/bola-7/assets/foto_77-C4l_bBLa.webp",Su="/fineform-studio/sites/bola-7/assets/foto_666-BmC4ET17.webp",yu="/fineform-studio/sites/bola-7/assets/foto_667-BZIj2C-c.webp",Eu="/fineform-studio/sites/bola-7/assets/foto_668-6DUYt29f.webp",wu="/fineform-studio/sites/bola-7/assets/foto_661-5C-Yu5fJ.webp",Au="/fineform-studio/sites/bola-7/assets/foto_662-DgtZi1jM.webp",Tu="/fineform-studio/sites/bola-7/assets/foto_663-DuI3nzJP.webp",Cu="/fineform-studio/sites/bola-7/assets/foto_665-CyvWHqaP.webp",Ru="/fineform-studio/sites/bola-7/assets/foto_6661-Bj1Hxve3.webp",Nu=[{id:"exe-1",name:"Prato Feito Premium - Cupim Desfiado",description:"Arroz branco soltinho, feijão caseiro, farofa de alho, vinagrete fresco e nosso consagrado cupim lentamente assado na brasa e desfiado.",price:42.9,category:"executivo",image:pu,tags:["Especialidade","Mais Pedido"],serves:"Individual"},{id:"exe-2",name:"Executivo de Frango Grelhado",description:"Filé de peito de frango marinado em ervas finas e grelhado na brasa. Acompanha arroz, feijão, fritas crocantes e salada mix.",price:39.9,category:"executivo",image:_u,tags:["Fit","Sem Glúten"],serves:"Individual"},{id:"exe-3",name:"Executivo de Alcatra ao Ponto",description:"Bife de alcatra selecionada grelhado no fogo forte, acompanhado de arroz, feijão, ovo frito com gema mole e batata frita.",price:48.9,category:"executivo",image:fu,tags:["Mais Pedido"],serves:"Individual"},{id:"car-1",name:"Cupim Casqueirado Bola 7",description:"Nosso icônico cupim casqueirado de Araçatuba. Assado lentamente por mais de 6 horas e fatiado em lascas finas e crocantes. Acompanha pão de alho, vinagrete e farofa.",price:119,category:"grelhados",image:"https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=600&auto=format&fit=crop",tags:["Carro-Chefe","Incomparável"],serves:"Serve 2 a 3 pessoas"},{id:"car-2",name:"Frango Inteiro na Brasa com Polenta",description:"Frango inteiro marinado na receita secreta da família, assado na brasa até ficar dourado e suculento. Acompanha polenta frita cremosa.",price:79.9,category:"grelhados",image:bu,tags:["Tradição","Sucesso de Vendas"],serves:"Serve 3 pessoas"},{id:"car-3",name:"Picanha Premium na Chapa",description:"Corte nobre de picanha grelhada servida em chapa quente borbulhante. Acompanha cebolas caramelizadas, mandioca frita na manteiga de garrafa.",price:139.9,category:"grelhados",image:Mu,tags:["Corte Premium"],serves:"Serve 2 pessoas"},{id:"por-1",name:"Mandioca Amanteigada Cozida",description:"Mandioca da região extremamente macia, derretendo na boca, regada com manteiga de garrafa e salpicada com cheiro-verde.",price:34,category:"porcoes",image:Su,tags:["Queridinha do Happy Hour"],serves:"Serve 3 pessoas"},{id:"por-2",name:"Pastéis Mistos Bola 7",description:"Porção com 8 pastéis super recheados e fritos na hora: 4 de cupim desfiado cremoso e 4 de queijo coalho com melaço.",price:44.9,category:"porcoes",image:Eu,tags:["Crocante"],serves:"Serve 2 pessoas"},{id:"por-3",name:"Torresmo de Rolo de Araçatuba",description:"Barriga de porco selecionada, temperada com cachaça e especiarias, assada e frita até pururucar por inteiro. Servida com limão taiti.",price:59.9,category:"porcoes",image:yu,tags:["Crocante","Mais Pedido"],serves:"Serve 2 a 3 pessoas"},{id:"beb-1",name:"Chopp Premium estupidamente gelado",description:"Chopp Pilsen servido em caneca congelada a -2°C, com colarinho cremoso impecável que mantém a temperatura perfeita.",price:11.9,category:"bebidas",image:ma,tags:["Trincando","O Melhor da Região"],serves:"Caneca 350ml"},{id:"beb-2",name:"Caipirinha de Três Limões",description:"Caipirinha autoral com Limão Cravo, Siciliano e Taiti, adoçada levemente com açúcar orgânico e cachaça artesanal envelhecida.",price:24.9,category:"bebidas",image:wu,tags:["Especial da Casa"],serves:"Copo 400ml"},{id:"beb-3",name:"Suco Natural de Laranja com Morango",description:"Suco 100% natural, sem adição de água ou conservantes, feito na hora para garantir o frescor total.",price:14.9,category:"bebidas",image:Au,tags:["Sem Açúcar","Natural"],serves:"Copo 450ml"}],Fu=[{id:"spec-cupim",name:"Cupim Casqueirado Defumado",tagline:"O Segredo de Araçatuba Elevado ao Extremo",description:"Muito além do tradicional casqueirado. Selecionamos apenas peças com marmoreio superior de criadores locais de Araçatuba. Nossa carne descansa em sal grosso marinho e especiarias e passa por um processo duplo: defumação lenta em lenha frutífera por 4 horas e finalização na brasa alta para garantir a famosa casquinha crocante por fora e textura que desmancha por dentro.",cookingTime:"6 horas de preparo lento",secret:"Marmoreio selecionado & finalização casqueirada instantânea",image:Ru,features:["Carne de produtores parceiros de Araçatuba","Defumação artesanal exclusiva da casa","Casqueirado em lâminas extremamente finas","Acompanhado de farofa crocante de bacon e vinagrete"]},{id:"spec-frango",name:"Frango Caipira na Brasa com Ervas",tagline:"Suculência e Tradição na Mesa da Família",description:"Nosso frango na brasa é uma homenagem às nossas origens. O frango é marinado por 24 horas em uma infusão de cachaça mineira de alambique, sálvia, alecrim fresco, alho roxo e raspas de limão siciliano. Assado em fogo brando no espeto giratório da nossa churrasqueira, o que distribui a gordura naturalmente e deixa a carne úmida com sabor defumado perfeito.",cookingTime:"24h de marinada + 1h na churrasqueira",secret:"Infusão aromática em cachaça artesanal antes da grelha",image:Cu,features:["Frangos de alta qualidade","Marinada úmida de ervas frescas colhidas diariamente","Defumação natural no carvão de eucalipto sustentável","Servido com molho chimichurri da casa e polenta crocante"]}],Du=[{id:"faq-1",question:"Qual é o horário de funcionamento do Restaurante Bola 7?",answer:"Funcionamos de Terça a Sábado das 11:30 às 23:30 ininterruptamente, cobrindo o almoço, happy hour e jantar. Aos Domingos, funcionamos exclusivamente para o almoço em família, das 11:30 às 16:00. Fechamos às Segundas-feiras para manutenção."},{id:"faq-2",question:"Vocês trabalham com reservas para mesas ou eventos?",answer:"Sim! Aceitamos reservas para mesas de segunda a quinta-feira sem limites de horário. De sexta a domingo, devido à alta demanda, as reservas são feitas para horários selecionados (até às 12:30 para almoço e até às 20:00 para happy hour/jantar). Também realizamos confraternizações empresariais e aniversários com menus personalizados via WhatsApp."},{id:"faq-3",question:"O restaurante possui espaço kids estruturado para crianças?",answer:"Com certeza! Nosso espaço é extremamente familiar. Temos uma Área Kids com brinquedos modernos, piso de proteção anti-impacto e monitoramento para que os pais desfrutem de seu chopp e refeições com total tranquilidade e segurança."},{id:"faq-4",question:"Vocês fazem entrega (delivery) ou retirada?",answer:"Sim, atendemos de duas formas: você pode pedir no conforto de casa pelo nosso WhatsApp Delivery ou iFood (entregamos em toda a região urbana de Araçatuba), ou pode ligar para pedir adiantado e fazer a retirada rápida no local com embalagens térmicas especiais."},{id:"faq-5",question:"Quais são as formas de pagamento aceitas?",answer:"Aceitamos todos os principais cartões de crédito e débito (Visa, Mastercard, Elo, Amex), Pix, dinheiro e cartões de benefícios/refeição corporativos (Sodexo, VR, Ticket Restaurante, Alelo) para o seu almoço executivo diário."}],yi=[{id:"g-1",url:gu,title:"Entradas & Canapés Especiais",category:"porcoes"},{id:"g-2",url:ma,title:"Chopp Pilsen Trincando",category:"bebidas"},{id:"g-4",url:Tu,title:"Chopp de Vinho Refrescante",category:"bebidas"},{id:"g-3",url:mu,title:"Croquetes Artesanais com Molho Verde",category:"porcoes"},{id:"g-5",url:xu,title:"Frango a Passarinho com Fritas",category:"porcoes"},{id:"g-6",url:vu,title:"Bolinhos Tradicionais de Boteco",category:"porcoes"},{id:"g-7",url:bl,title:"Nosso Salão Principal",category:"ambiente"}];function Ml({position:n="both",height:e="h-16 sm:h-24",className:t=""}){return o.jsxs(o.Fragment,{children:[(n==="top"||n==="both")&&o.jsx("div",{className:`pointer-events-none absolute top-0 inset-x-0 ${e} z-10 bg-gradient-to-b from-[#07130E] via-[#07130E]/80 to-transparent ${t}`}),(n==="bottom"||n==="both")&&o.jsx("div",{className:`pointer-events-none absolute bottom-0 inset-x-0 ${e} z-10 bg-gradient-to-t from-[#07130E] via-[#07130E]/80 to-transparent ${t}`})]})}function Pu(n,e,t=24){const i=window.matchMedia("(prefers-reduced-motion: reduce)");let r=!1,s=0,a=!1,l=0;const c=1e3/Math.max(1,t),d=m=>{if(s=0,a||!r||document.hidden)return;const x=m-l;x>=c&&(l=m-x%c,e(m)),i.matches||(s=requestAnimationFrame(d))},u=()=>{!a&&r&&!document.hidden&&!s&&(s=requestAnimationFrame(d))},p=()=>{cancelAnimationFrame(s),s=0,u()},h=new IntersectionObserver(([m])=>{r=m.isIntersecting,p()},{rootMargin:"100px"});return h.observe(n),document.addEventListener("visibilitychange",p),i.addEventListener("change",p),{invalidate:u,dispose(){a=!0,cancelAnimationFrame(s),h.disconnect(),document.removeEventListener("visibilitychange",p),i.removeEventListener("change",p)}}}const Lu=`
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = (a_position + 1.0) * 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`,Iu=`
  precision highp float;
  varying vec2 v_uv;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_speed;
  uniform float u_intensity;
  uniform vec3 u_greenTone;
  uniform vec3 u_goldTone;
  uniform float u_goldIntensity;

  // 2D Simplex / Perlin noise primitives
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187,  // (3.0-sqrt(3.0))/6.0
                        0.366025403784439,  // 0.5*(sqrt(3.0)-1.0)
                       -0.577350269189626,  // -1.0 + 2.0 * C.x
                        0.024390243902439); // 1.0 / 41.0
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  // Optimized curl noise: forward differences with 3 simplex evaluations
  vec2 curlNoise(vec2 p, float t) {
    const float eps = 0.015;
    vec2 offset = vec2(t * 0.1, t * 0.2);
    vec2 pOff = p + offset;
    float n0 = snoise(pOff);
    float nX = snoise(pOff + vec2(eps, 0.0));
    float nY = snoise(pOff + vec2(0.0, eps));
    return vec2((nY - n0) / eps, -(nX - n0) / eps);
  }

  // Fractional Brownian Motion (fBM) with precomputed rotation matrix
  float fbm(vec2 p, float t) {
    float v = 0.0;
    float a = 0.5;
    const mat2 rot = mat2(0.87758, 0.47942, -0.47942, 0.87758);
    for (int i = 0; i < 3; i++) {
      v += a * snoise(p);
      p = rot * p * 2.0 + vec2(0.0, t * 0.15);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 st = (uv - 0.5) * aspect;

    float t = u_time * (u_speed * 0.35);

    // Subtle thermal buoyancy (heat rises from grill bottom)
    vec2 thermalUpdraft = vec2(0.0, -t * 0.45);

    // Faint mouse influence (if any)
    vec2 mouseOffset = (u_mouse - uv) * aspect;
    float mouseDist = length(mouseOffset);
    vec2 mouseForce = vec2(0.0);
    if (mouseDist < 0.35) {
      float mFactor = smoothstep(0.35, 0.0, mouseDist);
      mouseForce = normalize(mouseOffset + vec2(0.0001)) * mFactor * 0.08;
    }

    // First layer of fluid advection (vortices and curls)
    vec2 flow1 = curlNoise(st * 1.8 + thermalUpdraft, t * 0.5) * 0.35 * u_intensity;
    vec2 p1 = st * 1.4 + flow1 + mouseForce;

    // Second deeper layer with shifted frequency
    vec2 flow2 = curlNoise(p1 * 2.2 + vec2(t * 0.1, -t * 0.6), t * 0.8) * 0.25 * u_intensity;
    vec2 p2 = p1 * 1.6 + flow2;

    // Fluid density calculation with multi-scale fluid curls
    float smoke1 = fbm(p1 * 1.3, t * 1.1);
    float smoke2 = fbm(p2 * 1.9 + vec2(t * 0.08, -t * 0.4), t * 1.4);
    float smoke3 = snoise(p1 * 2.8 - vec2(t * 0.15, t * 0.25));
    
    // Normalized fluid density with richer silky tendrils
    float combinedSmoke = smoke1 * 0.5 + smoke2 * 0.35 + smoke3 * 0.15;
    float density = smoothstep(-0.20, 0.75, combinedSmoke);

    // Base background tone (deep midnight emerald of the steakhouse)
    vec3 baseBg = vec3(0.027, 0.075, 0.055); // #07130E

    // Green smoke body color (rich emerald forest tone)
    vec3 smokeGreen = u_greenTone;

    // Gold ember thermal ribbons & highlights
    vec3 goldHighlight = u_goldTone;
    // Multi-tier gold mask to create luminous gold veins and warm ember heat curls
    float goldVeins = smoothstep(0.15, 0.75, smoke2 * 0.7 + smoke3 * 0.3);
    float goldCore = smoothstep(0.40, 0.85, smoke1);
    float goldMask = clamp((goldVeins * 0.65 + goldCore * 0.5) * u_goldIntensity, 0.0, 1.0);

    // Color gradient composition with radiant gold glow
    vec3 smokeColor = mix(smokeGreen, goldHighlight, goldMask);
    
    // Add specular-like golden luminescence to the crests
    vec3 goldenGlow = goldHighlight * pow(goldMask, 1.5) * 0.45;
    vec3 finalColor = mix(baseBg, smokeColor + goldenGlow, density * 0.85);

    // Subtle edge fade to keep extremities completely dark
    float edgeVignette = smoothstep(0.0, 0.12, uv.y) * smoothstep(1.0, 0.88, uv.y);
    finalColor = mix(baseBg, finalColor, edgeVignette);

    gl_FragColor = vec4(finalColor, clamp(density * 1.2, 0.0, 1.0) * edgeVignette);
  }
`;function Uu({speed:n=.25,intensity:e=.65,opacity:t=.75,greenTone:i=[.08,.22,.15],goldTone:r=[.8,.7,.49],goldIntensity:s=.18,resolutionScale:a=1,fpsLimit:l=24,enableMouseInteraction:c=!0,className:d=""}){const u=q.useRef(null),p=q.useRef(null),[h,m]=q.useState(0);return q.useEffect(()=>{const x=u.current,S=p.current;if(!x||!S)return;const g=window.matchMedia("(prefers-reduced-motion: reduce)").matches,f=g?.03:n,v=x.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power",preserveDrawingBuffer:!1});if(!v)return;function T(oe,Le,Ue){const Te=oe.createShader(Le);return Te?(oe.shaderSource(Te,Ue),oe.compileShader(Te),oe.getShaderParameter(Te,oe.COMPILE_STATUS)?Te:(console.warn("FluidSmokeEffect shader error:",oe.getShaderInfoLog(Te)),oe.deleteShader(Te),null)):null}const M=T(v,v.VERTEX_SHADER,Lu),y=T(v,v.FRAGMENT_SHADER,Iu);if(!M||!y){v.deleteShader(M),v.deleteShader(y);return}const w=v.createProgram();if(!w){v.deleteShader(M),v.deleteShader(y);return}if(v.attachShader(w,M),v.attachShader(w,y),v.linkProgram(w),!v.getProgramParameter(w,v.LINK_STATUS)){console.warn("Fluid program link error:",v.getProgramInfoLog(w)),v.deleteProgram(w),v.deleteShader(M),v.deleteShader(y);return}v.useProgram(w);const R=v.createBuffer();v.bindBuffer(v.ARRAY_BUFFER,R),v.bufferData(v.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),v.STATIC_DRAW);const b=v.getAttribLocation(w,"a_position");v.enableVertexAttribArray(b),v.vertexAttribPointer(b,2,v.FLOAT,!1,0,0);const A=v.getUniformLocation(w,"u_resolution"),P=v.getUniformLocation(w,"u_time"),D=v.getUniformLocation(w,"u_mouse"),B=v.getUniformLocation(w,"u_speed"),I=v.getUniformLocation(w,"u_intensity"),N=v.getUniformLocation(w,"u_greenTone"),F=v.getUniformLocation(w,"u_goldTone"),H=v.getUniformLocation(w,"u_goldIntensity");let j=0,te=0;const V={x:.5,y:.5,targetX:.5,targetY:.5},K=()=>{if(!S||!x)return;const oe=S.getBoundingClientRect(),Ue=window.innerWidth<768?.65:.85,Te=Math.min(window.devicePixelRatio||1,1.5)*Ue*a;j=Math.max(1,Math.floor(oe.width*Te)),te=Math.max(1,Math.floor(oe.height*Te)),(x.width!==j||x.height!==te)&&(x.width=j,x.height=te),v.viewport(0,0,j,te),v.uniform2f(A,j,te)};K();const J=new ResizeObserver(()=>{K(),se.invalidate()});J.observe(S);const be=(oe,Le)=>{if(!S)return;const Ue=S.getBoundingClientRect();oe>=Ue.left&&oe<=Ue.right&&Le>=Ue.top&&Le<=Ue.bottom&&(V.targetX=(oe-Ue.left)/Ue.width,V.targetY=(Le-Ue.top)/Ue.height)},pe=oe=>{c&&be(oe.clientX,oe.clientY)},qe=oe=>{!c||oe.touches.length===0||be(oe.touches[0].clientX,oe.touches[0].clientY)},Ne=S.parentElement;c&&(Ne==null||Ne.addEventListener("mousemove",pe,{passive:!0}),Ne==null||Ne.addEventListener("touchmove",qe,{passive:!0}));const ze=l>0?l:24,Y=1e3/ze;let Q=0,fe=0;const ve=oe=>{const Le=oe-Q;if(Q>0&&Le<Y-1)return;const Ue=Q>0?Math.min(Le,100):Y;if(Q=Q>0?oe-Le%Y:oe,fe+=Ue*.001,V.x+=(V.targetX-V.x)*.06,V.y+=(V.targetY-V.y)*.06,v.uniform1f(P,fe),v.uniform2f(D,V.x,V.y),g)v.disable(v.SCISSOR_TEST);else{const Te=S.getBoundingClientRect(),nt=window.innerHeight||document.documentElement.clientHeight,ot=Math.max(0,Te.top-80),pt=Math.min(nt,Te.bottom+80);if(pt>ot){const Oe=Math.max(0,ot-Te.top),He=Math.min(Te.height,pt-Te.top),L=te/Math.max(Te.height,1),ht=Math.max(0,Math.floor((Te.height-He)*L)),Je=Math.min(te-ht,Math.ceil((He-Oe)*L));Je>0?(v.enable(v.SCISSOR_TEST),v.scissor(0,ht,j,Je)):v.disable(v.SCISSOR_TEST)}else v.disable(v.SCISSOR_TEST)}v.drawArrays(v.TRIANGLES,0,6)};v.uniform1f(B,f),v.uniform1f(I,e),v.uniform3f(N,i[0],i[1],i[2]),v.uniform3f(F,r[0],r[1],r[2]),v.uniform1f(H,s);const se=Pu(S,ve,ze),Ae=oe=>{oe.preventDefault(),se.dispose()},je=()=>m(oe=>oe+1);return x.addEventListener("webglcontextlost",Ae),x.addEventListener("webglcontextrestored",je),()=>{se.dispose(),x.removeEventListener("webglcontextlost",Ae),x.removeEventListener("webglcontextrestored",je),J.disconnect(),Ne==null||Ne.removeEventListener("mousemove",pe),Ne==null||Ne.removeEventListener("touchmove",qe),v&&(v.deleteProgram(w),v.deleteShader(M),v.deleteShader(y),v.deleteBuffer(R))}},[h,n,e,i[0],i[1],i[2],r[0],r[1],r[2],s,a,l,c]),o.jsx("div",{ref:p,className:`absolute inset-0 w-full h-full pointer-events-none overflow-hidden canvas-mask-both ${d}`,style:{opacity:t},"aria-hidden":"true",children:o.jsx("canvas",{ref:u,className:"w-full h-full block pointer-events-none mix-blend-screen canvas-ref"})})}function Bu(){const[n,e]=q.useState(qn);return q.useEffect(()=>{const t=()=>e(qn()),i=window.matchMedia("(max-width: 767px)");return i.addEventListener("change",t),()=>i.removeEventListener("change",t)},[]),o.jsxs("section",{id:"especialidades",className:"py-20 lg:py-28 bg-[#07130E] overflow-hidden relative transition-colors duration-500",children:[o.jsx("div",{className:"pointer-events-none absolute inset-x-0 top-0 h-16 md:h-24 bg-gradient-to-b from-[#07130E] via-[#07130E]/85 to-transparent z-[3]","aria-hidden":"true"}),o.jsx(Uu,{speed:.24,intensity:.68,opacity:n?.68:.72,greenTone:[.08,.25,.16],goldTone:[.92,.78,.48],goldIntensity:.5,resolutionScale:n?.75:1,fpsLimit:24,enableMouseInteraction:!0,className:"z-0"}),o.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(20,56,39,0.35)_0%,rgba(7,19,14,0.92)_75%)] z-0 pointer-events-none canvas-mask-both"}),o.jsx("div",{className:"absolute inset-0 bg-gradient-to-b from-[#07130E] via-transparent to-[#07130E] z-[1] pointer-events-none opacity-50"}),o.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(7,19,14,0.65)_100%)] z-[1] pointer-events-none"}),o.jsx(Ml,{position:"both",height:"h-12 sm:h-16",className:"z-[2]"}),o.jsx("div",{className:"pointer-events-none absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(217,140,48,0.09)_0%,transparent_70%)] blur-3xl z-[2] mix-blend-screen"}),o.jsx("div",{className:"pointer-events-none absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(205,179,127,0.06)_0%,transparent_70%)] blur-3xl z-[2] mix-blend-screen"}),o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:[o.jsxs("div",{"data-gsap-section":"true",className:"text-center max-w-3xl mx-auto mb-20 space-y-4",children:[o.jsxs("div",{"data-gsap-subtitle":"true",className:"inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#CDB37F]/10 border border-[#CDB37F]/40 mb-1",children:[o.jsx(Wa,{size:13,className:"text-brand-gold animate-pulse"}),o.jsx("span",{className:"text-brand-gold text-xs sm:text-sm font-bold tracking-[0.25em] uppercase font-sans",children:"Nossa Assinatura Gastronômica"})]}),o.jsxs("div",{"data-gsap-title":"true",className:"relative inline-block mx-auto",children:[o.jsx("h2",{className:"font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF8F5] tracking-tight leading-tight mb-2 flex justify-center items-center",children:n?o.jsx("span",{children:"As duas grandes estrelas da nossa brasa"}):o.jsx(_l,{sentence:"As duas grandes estrelas da nossa brasa",blurAmount:3.5,borderColor:"#CDB37F",glowColor:"rgba(205, 179, 127, 0.4)",animationDuration:.35,className:"font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF8F5]"})}),o.jsx("div",{className:"h-[2px] w-48 sm:w-72 mx-auto bg-gradient-to-r from-transparent via-[#CDB37F] to-transparent rounded-full mt-2 relative",children:o.jsx("div",{className:"absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rotate-45 border border-[#CDB37F] bg-[#07130E] shadow-[0_0_8px_rgba(205,179,127,0.8)]"})})]}),o.jsxs("div",{className:"flex items-center justify-center space-x-3 pt-1",children:[o.jsx("div",{className:"w-12 h-[1px] bg-gradient-to-r from-transparent to-brand-gold/60"}),o.jsx("div",{className:"w-1.5 h-1.5 rounded-full bg-brand-gold"}),o.jsx("div",{className:"w-12 h-[1px] bg-gradient-to-l from-transparent to-brand-gold/60"})]}),o.jsx("p",{"data-gsap-content":"true",className:"text-[#D1C9BE] text-base sm:text-lg max-w-xl mx-auto pt-2 font-sans leading-relaxed",children:"Preparações lentas, temperos secretos e muito respeito à carne. Conheça o sabor que fez o Bola 7 se tornar uma lenda viva em Araçatuba."})]}),o.jsx("div",{className:"space-y-24 md:space-y-32",children:Fu.map((t,i)=>{const r=i%2===0;return o.jsxs("div",{"data-specialty-card":"true",className:"grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center",children:[o.jsx("div",{"data-specialty-image":"true",className:`lg:col-span-6 ${r?"lg:order-1":"lg:order-2"}`,children:o.jsxs("div",{className:"relative group",children:[o.jsx("div",{className:"absolute inset-0 bg-gradient-to-br from-amber-500/20 via-emerald-900/30 to-transparent rounded-[2rem] group-hover:bg-amber-500/30 transition-all duration-500 blur-md scale-102"}),o.jsxs("div",{className:"relative rounded-[2rem] overflow-hidden border-2 border-[#CDB37F]/40 group-hover:border-[#F5DE98] shadow-2xl group-hover:shadow-[0_0_30px_rgba(212,175,55,0.45),0_20px_45px_rgba(0,0,0,0.7)] transition-all duration-500 bg-[#14291F]",children:[o.jsx("img",{src:t.image,alt:t.name,loading:"lazy",decoding:"async",className:"w-full h-[350px] sm:h-[450px] object-cover group-hover:scale-105 filter brightness-[0.97] saturate-[1.12] transition-transform duration-700",referrerPolicy:"no-referrer"}),o.jsxs("div",{className:"absolute top-6 left-6 bg-[#0B1A13]/95 backdrop-blur-md px-4 py-2 rounded-xl text-white font-sans text-xs font-bold tracking-wide shadow-lg flex items-center space-x-1.5 border border-[#CDB37F]/30 z-10",children:[o.jsx(Wa,{size:14,className:"text-brand-gold animate-pulse"}),o.jsx("span",{children:"PREPARADO NA BRASA"})]})]})]})}),o.jsxs("div",{"data-specialty-text":"true",className:`lg:col-span-6 space-y-6 ${r?"lg:order-2":"lg:order-1"}`,children:[o.jsx("span",{className:"inline-block bg-brand-gold/15 text-brand-gold px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase border border-brand-gold/20",children:t.tagline}),o.jsx("h3",{className:"font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-[#FAF8F5] leading-[1.18] bg-gradient-to-r from-white via-[#FAF8F5] to-[#EADBBE] bg-clip-text text-transparent drop-shadow-[0_2px_20px_rgba(205,179,127,0.18)]",children:t.name}),o.jsx("p",{className:"text-[#DDD5C7] text-base sm:text-lg leading-[1.75] font-light tracking-wide",children:t.description}),o.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-white/10 py-5",children:[o.jsxs("div",{className:"flex items-center space-x-2",children:[o.jsx(Ss,{size:16,className:"text-brand-gold shrink-0"}),o.jsx("span",{className:"text-xs sm:text-sm font-semibold text-[#FAF8F5]/90",children:t.cookingTime})]}),o.jsxs("div",{className:"flex items-center space-x-2",children:[o.jsx(_d,{size:16,className:"text-brand-gold shrink-0"}),o.jsxs("span",{className:"text-xs sm:text-sm font-semibold text-[#FAF8F5]/90",children:["Segredo: ",t.secret]})]})]}),o.jsxs("div",{className:"space-y-3",children:[o.jsx("h4",{className:"font-sans font-bold text-[#FAF8F5] text-sm sm:text-base uppercase tracking-wider",children:"O que torna este prato único:"}),o.jsx("ul",{className:"space-y-2",children:t.features.map((s,a)=>o.jsxs("li",{className:"flex items-start space-x-2",children:[o.jsx(pl,{size:16,className:"text-brand-gold shrink-0 mt-1"}),o.jsx("span",{className:"text-xs sm:text-sm text-[#D1C9BE]",children:s})]},a))})]}),o.jsx("div",{className:"pt-4",children:o.jsxs("a",{href:`https://wa.me/5518988105644?text=Olá! Gostaria de fazer o pedido da especialidade especial do Bola 7: *${encodeURIComponent(t.name)}*`,target:"_blank",rel:"noreferrer",className:"inline-flex items-center space-x-2 btn-metallic-gold text-[#143827] px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wide transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-[0_8px_25px_0px_rgba(245,222,152,0.7)] relative overflow-hidden group cursor-pointer",children:[o.jsx("span",{className:"absolute inset-x-0 top-0 h-1/2 w-full bg-gradient-to-b from-white/40 via-white/15 to-transparent pointer-events-none rounded-t-full"}),o.jsx("span",{className:"absolute -inset-y-6 -left-28 w-36 bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none animate-shimmer-sweep"}),o.jsx(gl,{size:16,className:"text-[#143827] relative z-10",fill:"currentColor"}),o.jsxs("span",{className:"relative z-10 font-bold",children:["Pedir ",t.name.split(" ")[0]," via WhatsApp"]})]})})]})]},t.id)})})]}),o.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-44 md:h-64 bg-gradient-to-t from-[#07130E] via-[#07130E]/85 to-transparent z-[3]","aria-hidden":"true"})]})}function Ou({corners:n=["top-left","top-right","bottom-left","bottom-right"],intensity:e="medium",className:t="",showParticles:i=!0}){const[r,s]=q.useState(!1);q.useEffect(()=>{s(qn())},[]);const l={subtle:{glow:[.08,.18,.08],staticGlow:.12,orb:[.06,.14,.06],border:"from-brand-gold/15 to-transparent"},medium:{glow:[.14,.28,.14],staticGlow:.18,orb:[.12,.24,.12],border:"from-brand-gold/30 to-transparent"},vibrant:{glow:[.2,.4,.2],staticGlow:.26,orb:[.18,.35,.18],border:"from-brand-gold/45 to-transparent"}}[e];return r?o.jsxs("div",{className:`pointer-events-none absolute inset-0 overflow-hidden select-none z-0 mix-blend-screen ${t}`,"aria-hidden":"true",children:[n.includes("top-left")&&o.jsx("div",{className:"absolute -top-20 -left-20 w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle_at_top_left,rgba(217,179,106,0.45)_0%,transparent_70%)] blur-2xl pointer-events-none",style:{opacity:l.staticGlow}}),n.includes("bottom-right")&&o.jsx("div",{className:"absolute -bottom-20 -right-20 w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle_at_bottom_right,rgba(245,222,152,0.45)_0%,transparent_70%)] blur-2xl pointer-events-none",style:{opacity:l.staticGlow}})]}):o.jsxs("div",{className:`pointer-events-none absolute inset-0 overflow-hidden select-none z-0 mix-blend-screen ${t}`,"aria-hidden":"true",children:[n.includes("top-left")&&o.jsxs("div",{className:"absolute -top-24 -left-24 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px]",children:[o.jsx($e.div,{animate:{scale:[1,1.25,.95,1],opacity:l.glow,rotate:[0,15,-10,0]},transition:{duration:12,repeat:1/0,ease:"easeInOut"},className:"w-full h-full rounded-full bg-[radial-gradient(circle_at_top_left,rgba(217,179,106,0.55)_0%,rgba(184,138,58,0.25)_35%,transparent_70%)] blur-3xl"}),o.jsx("div",{className:"absolute top-24 left-24 w-28 h-28 border-t border-l border-brand-gold/30 rounded-tl-3xl [mask-image:linear-gradient(to_bottom_right,black,transparent)]"})]}),n.includes("top-right")&&o.jsxs("div",{className:"absolute -top-24 -right-24 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px]",children:[o.jsx($e.div,{animate:{scale:[1.1,.92,1.22,1.1],opacity:l.glow,rotate:[0,-15,10,0]},transition:{duration:14,repeat:1/0,ease:"easeInOut",delay:1.5},className:"w-full h-full rounded-full bg-[radial-gradient(circle_at_top_right,rgba(245,222,152,0.5)_0%,rgba(205,179,127,0.25)_35%,transparent_70%)] blur-3xl"}),o.jsx("div",{className:"absolute top-24 right-24 w-28 h-28 border-t border-r border-brand-gold/30 rounded-tr-3xl [mask-image:linear-gradient(to_bottom_left,black,transparent)]"})]}),n.includes("bottom-left")&&o.jsxs("div",{className:"absolute -bottom-24 -left-24 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px]",children:[o.jsx($e.div,{animate:{scale:[.95,1.2,1,.95],opacity:l.glow,rotate:[0,10,-12,0]},transition:{duration:13,repeat:1/0,ease:"easeInOut",delay:2.5},className:"w-full h-full rounded-full bg-[radial-gradient(circle_at_bottom_left,rgba(217,179,106,0.5)_0%,rgba(184,138,58,0.22)_35%,transparent_70%)] blur-3xl"}),o.jsx("div",{className:"absolute bottom-24 left-24 w-28 h-28 border-b border-l border-brand-gold/30 rounded-bl-3xl [mask-image:linear-gradient(to_top_right,black,transparent)]"})]}),n.includes("bottom-right")&&o.jsxs("div",{className:"absolute -bottom-24 -right-24 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px]",children:[o.jsx($e.div,{animate:{scale:[1.15,.95,1.25,1.15],opacity:l.glow,rotate:[0,-12,14,0]},transition:{duration:15,repeat:1/0,ease:"easeInOut",delay:.8},className:"w-full h-full rounded-full bg-[radial-gradient(circle_at_bottom_right,rgba(245,222,152,0.55)_0%,rgba(205,179,127,0.25)_35%,transparent_70%)] blur-3xl"}),o.jsx("div",{className:"absolute bottom-24 right-24 w-28 h-28 border-b border-r border-brand-gold/30 rounded-br-3xl [mask-image:linear-gradient(to_top_left,black,transparent)]"})]}),i&&o.jsxs(o.Fragment,{children:[o.jsx($e.div,{animate:{y:[-10,15,-10],x:[-5,8,-5],opacity:[.2,.8,.2]},transition:{duration:6,repeat:1/0,ease:"easeInOut"},className:"absolute top-12 left-16 w-2 h-2 rounded-full bg-brand-gold blur-[1px] shadow-[0_0_10px_#CDB37F]"}),o.jsx($e.div,{animate:{y:[12,-12,12],x:[6,-6,6],opacity:[.3,.9,.3]},transition:{duration:7.5,repeat:1/0,ease:"easeInOut",delay:1},className:"absolute top-16 right-20 w-2.5 h-2.5 rounded-full bg-amber-200 blur-[1px] shadow-[0_0_12px_#F5DE98]"}),o.jsx($e.div,{animate:{y:[15,-10,15],x:[-8,6,-8],opacity:[.2,.7,.2]},transition:{duration:8,repeat:1/0,ease:"easeInOut",delay:2},className:"absolute bottom-16 left-20 w-2 h-2 rounded-full bg-brand-gold blur-[1px] shadow-[0_0_10px_#CDB37F]"}),o.jsx($e.div,{animate:{y:[-12,14,-12],x:[7,-7,7],opacity:[.25,.85,.25]},transition:{duration:7,repeat:1/0,ease:"easeInOut",delay:.5},className:"absolute bottom-14 right-16 w-2.5 h-2.5 rounded-full bg-amber-300 blur-[1px] shadow-[0_0_12px_#F5DE98]"})]})]})}const Sl=q.createContext(void 0);function ku({children:n}){const[e,t]=q.useState([]),[i,r]=q.useState("delivery"),[s,a]=q.useState(!1),[l,c]=q.useState(!1),d=q.useRef(void 0);q.useEffect(()=>()=>clearTimeout(d.current),[]);const u=q.useCallback(f=>{t(v=>v.find(M=>M.item.id===f.id)?v.map(M=>M.item.id===f.id?{...M,quantity:M.quantity+1}:M):[...v,{item:f,quantity:1}]),c(!0),clearTimeout(d.current),d.current=setTimeout(()=>c(!1),2500)},[]),p=q.useCallback((f,v)=>{t(T=>T.map(M=>{if(M.item.id===f){const y=M.quantity+v;return y>0?{...M,quantity:y}:null}return M}).filter(Boolean))},[]),h=q.useCallback(()=>{t([])},[]),m=q.useMemo(()=>e.reduce((f,v)=>f+v.item.price*v.quantity,0),[e]),x=q.useMemo(()=>e.reduce((f,v)=>f+v.quantity,0),[e]),S=q.useCallback(()=>{if(e.length===0)return;const f=i==="delivery"?"Entrega":"Retirada no balcão";let v=`Olá, Bola 7! Gostaria de fazer o seguinte pedido:

`;e.forEach(M=>{v+=`• *${M.quantity}x* ${M.item.name} (_R$ ${M.item.price.toFixed(2)} cada_)
`}),v+=`
*Forma de recebimento:* ${f}`,v+=`
*Valor Total dos Itens:* R$ ${m.toFixed(2).replace(".",",")}

`,v+=i==="delivery"?"Por favor, me informe a taxa de entrega para o meu endereço e as formas de pagamento.":"Gostaria de combinar o horário para retirada e a forma de pagamento.";const T=encodeURIComponent(v);window.open(`https://wa.me/5518988105644?text=${T}`,"_blank")},[e,i,m]),g=q.useMemo(()=>({orderTray:e,addToTray:u,updateQuantity:p,clearTray:h,fulfillmentMethod:i,setFulfillmentMethod:r,isMobileTrayOpen:s,setIsMobileTrayOpen:a,trayTotal:m,totalItemsCount:x,handleSendWhatsAppOrder:S,showTrayAlert:l}),[e,u,p,h,i,s,m,x,S,l]);return o.jsx(Sl.Provider,{value:g,children:n})}function yl(){const n=q.useContext(Sl);if(!n)throw new Error("useCart must be used within a CartProvider");return n}const zu=Ec.memo(function({item:e,onAdd:t}){return o.jsxs("div",{className:"bg-[#10241A]/95 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#CDB37F]/30 hover:border-[#F5DE98] hover:shadow-[0_0_25px_rgba(212,175,55,0.25),0_16px_36px_-6px_rgba(0,0,0,0.5)] transition-[border-color,box-shadow] duration-300 flex flex-col justify-between group shadow-xl",children:[o.jsxs("div",{className:"relative h-44 sm:h-52 overflow-hidden bg-[#0A1711]",children:[o.jsx("img",{src:e.image,alt:e.name,loading:"lazy",decoding:"async",width:400,height:250,className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 transform-gpu",referrerPolicy:"no-referrer"}),o.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none"}),o.jsxs("span",{className:"absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 bg-[#0B1A13]/90 backdrop-blur-sm text-white text-[10px] sm:text-[11px] font-sans px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full flex items-center space-x-1.5 border border-[#CDB37F]/30 shadow-sm",children:[o.jsx(eu,{size:11,className:"text-brand-gold"}),o.jsx("span",{children:e.serves})]}),e.tags&&e.tags.length>0&&o.jsx("div",{className:"absolute top-2.5 right-2.5 sm:top-3 sm:right-3 flex flex-col gap-1 items-end",children:e.tags.map((i,r)=>o.jsx("span",{className:"bg-gradient-to-r from-[#D4AF37] to-[#B88746] text-[#143827] font-sans font-bold text-[9px] sm:text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm",children:i},r))})]}),o.jsxs("div",{className:"p-4 sm:p-6 flex flex-col justify-between flex-grow space-y-3 sm:space-y-4",children:[o.jsxs("div",{className:"space-y-1.5 sm:space-y-2",children:[o.jsx("h3",{className:"font-serif font-bold text-base sm:text-xl text-[#FAF8F5] group-hover:text-brand-gold transition-colors leading-snug",children:e.name}),o.jsx("p",{className:"text-[#D1C9BE] text-xs sm:text-sm font-sans line-clamp-3 leading-relaxed",children:e.description})]}),o.jsxs("div",{className:"flex items-center justify-between pt-3 sm:pt-4 border-t border-[#CDB37F]/20",children:[o.jsxs("div",{children:[o.jsx("span",{className:"text-[9px] sm:text-[10px] text-[#9C9487] uppercase font-bold tracking-widest block font-sans",children:"Valor"}),o.jsxs("div",{className:"flex items-baseline text-[#FAF8F5]",children:[o.jsx("span",{className:"text-xs sm:text-sm font-sans font-bold text-brand-gold mr-0.5 sm:mr-1",children:"R$"}),o.jsx("span",{className:"font-dm-serif font-normal text-xl sm:text-[28px] tracking-tight leading-none text-[#FAF8F5]",children:e.price.toFixed(2).replace(".",",")})]})]}),o.jsxs("button",{onClick:()=>t(e),className:"btn-metallic-gold text-[#143827] font-sans text-xs font-bold py-2 sm:py-2.5 px-3.5 sm:px-4 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 flex items-center space-x-1.5 cursor-pointer relative group/btn overflow-hidden shrink-0",children:[o.jsx("span",{className:"absolute inset-x-0 top-0 h-1/2 w-full bg-gradient-to-b from-white/40 via-white/15 to-transparent pointer-events-none rounded-t-full"}),o.jsx("span",{className:"absolute -inset-y-6 -left-28 w-36 bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none group-hover/btn:animate-shimmer-sweep group-hover:animate-shimmer-sweep"}),o.jsx(xn,{size:13,className:"text-[#143827] relative z-10 shrink-0"}),o.jsx("span",{className:"relative z-10 font-bold",children:"Adicionar"})]})]})]})]})});function Gu(){var M;const[n,e]=q.useState("executivo"),[t,i]=q.useState(""),r=q.useDeferredValue(t),s=q.useRef(null),{orderTray:a,addToTray:l,updateQuantity:c,clearTray:d,fulfillmentMethod:u,setFulfillmentMethod:p,isMobileTrayOpen:h,setIsMobileTrayOpen:m,trayTotal:x,totalItemsCount:S,handleSendWhatsAppOrder:g,showTrayAlert:f}=yl();q.useEffect(()=>{const y=s.current;if(!y)return;const w=new IntersectionObserver(([R])=>{R.isIntersecting?y.classList.remove("menu-paused"):y.classList.add("menu-paused")},{rootMargin:"150px"});return w.observe(y),()=>w.disconnect()},[]);const v=[{id:"executivo",label:"Almoço Executivo",description:"Pratos individuais rápidos e deliciosos para o seu dia a dia."},{id:"grelhados",label:"Carnes & Grelhados",description:"Cortes premium preparados com maestria no fogo forte da brasa."},{id:"porcoes",label:"Porções & Petiscos",description:"Porções abundantes para compartilhar com quem você gosta no Happy Hour."},{id:"bebidas",label:"Bebidas & Chopp",description:"Chopp Pilsen na caneca congelada e drinks refrescantes."}],T=q.useMemo(()=>{const y=r.trim().toLowerCase();return Nu.filter(w=>{const R=w.name.toLowerCase().includes(y)||w.description.toLowerCase().includes(y)||w.tags&&w.tags.some(b=>b.toLowerCase().includes(y));return y.length>0?R:w.category===n})},[n,r]);return o.jsxs("section",{ref:s,id:"cardapio",className:"py-20 lg:py-28 bg-[#07130E] relative overflow-hidden transition-colors duration-500",children:[o.jsx("div",{className:"pointer-events-none absolute inset-x-0 top-0 h-16 md:h-24 bg-gradient-to-b from-[#07130E] via-[#07130E]/85 to-transparent z-[2]","aria-hidden":"true"}),o.jsx(Ou,{intensity:"subtle",showParticles:!1}),o.jsxs("div",{className:"absolute inset-0 z-0 overflow-hidden pointer-events-none",children:[o.jsx("div",{className:"absolute inset-0 bg-[#07130E]"}),o.jsx("img",{src:"/fineform-studio/sites/bola-7/gold_marble_bg.webp",alt:"",loading:"lazy",decoding:"async",width:1376,height:768,className:"absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-screen pointer-events-none",referrerPolicy:"no-referrer"}),o.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,48,34,0.45)_0%,rgba(7,19,14,0.9)_100%)]"}),o.jsx("div",{className:"absolute inset-0 bg-gradient-to-b from-[#07130E] via-transparent to-[#07130E]"})]}),o.jsx("div",{className:"pointer-events-none absolute -top-32 left-1/4 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(205,179,127,0.08)_0%,transparent_70%)] blur-2xl z-0 transform-gpu","aria-hidden":"true"}),o.jsx(Ml,{position:"both",height:"h-12 sm:h-16"}),o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:[o.jsxs("div",{"data-gsap-section":"true",className:"text-center max-w-3xl mx-auto mb-16 space-y-4",children:[o.jsxs("div",{"data-gsap-subtitle":"true",className:"inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#CDB37F]/10 border border-[#CDB37F]/40 mb-1",children:[o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-brand-gold"}),o.jsx("span",{className:"text-brand-gold text-xs sm:text-sm font-bold tracking-[0.25em] uppercase font-sans",children:"Cardápio & Tradição"}),o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-brand-gold"})]}),o.jsx("h2",{"data-gsap-title":"true",className:"font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15] bg-gradient-to-r from-white via-[#FAF8F5] to-[#EADBBE] bg-clip-text text-transparent drop-shadow-[0_2px_24px_rgba(205,179,127,0.22)]",children:"Pratos feitos para alegrar seu dia"}),o.jsxs("div",{className:"flex items-center justify-center space-x-3 pt-1",children:[o.jsx("div",{className:"w-12 h-[1px] bg-gradient-to-r from-transparent to-brand-gold/60"}),o.jsx("div",{className:"w-2 h-2 rotate-45 border border-brand-gold bg-[#07130E]"}),o.jsx("div",{className:"w-12 h-[1px] bg-gradient-to-l from-transparent to-brand-gold/60"})]}),o.jsx("p",{"data-gsap-content":"true",className:"text-[#DDD5C7] text-sm sm:text-base md:text-lg max-w-2xl mx-auto pt-2 font-sans font-light leading-relaxed tracking-wide",children:"Navegue pelas nossas categorias, busque seu prato favorito e monte um pedido simulado para enviar diretamente no nosso WhatsApp."})]}),o.jsxs($e.div,{initial:{opacity:0,y:25},whileInView:{opacity:1,y:0},viewport:{once:!1,amount:.15},transition:{duration:.5,delay:.05},className:"flex flex-col md:flex-row gap-3 sm:gap-4 lg:gap-6 justify-between items-stretch md:items-center bg-[#10241A]/95 backdrop-blur-md p-2.5 sm:p-4 rounded-2xl sm:rounded-3xl border border-[#CDB37F]/30 shadow-2xl mb-6 sm:mb-8 transition-colors",children:[o.jsx("div",{className:"w-full md:w-auto overflow-x-auto no-scrollbar flex items-center space-x-1.5 sm:space-x-2 py-1 px-1 overscroll-x-contain",children:v.map(y=>o.jsx("button",{onClick:()=>{e(y.id),i("")},className:`whitespace-nowrap px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full font-sans text-xs sm:text-sm font-semibold transition-all duration-300 shrink-0 cursor-pointer ${n===y.id?"bg-brand-gold text-[#0B1A13] shadow-md shadow-brand-gold/25 border border-brand-gold font-bold":"text-[#FAF8F5]/80 hover:text-brand-gold hover:bg-[#162E23] border border-transparent"}`,children:y.label},y.id))}),o.jsxs("div",{className:"relative w-full md:w-64 lg:w-72 px-1",children:[o.jsx("input",{type:"text",placeholder:"Buscar no cardápio...",value:t,onChange:y=>i(y.target.value),className:"w-full bg-[#081710] border border-[#CDB37F]/30 rounded-full py-2 sm:py-2.5 pl-9 sm:pl-10 pr-9 text-xs sm:text-sm text-[#FAF8F5] placeholder-[#9C9487] focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold shadow-inner transition-all"}),o.jsx(Hd,{size:15,className:"absolute left-3.5 top-2.5 sm:top-3 text-brand-gold pointer-events-none"}),t&&o.jsx("button",{type:"button",onClick:()=>i(""),className:"absolute right-3.5 top-2 sm:top-2.5 p-1 rounded-full text-[#9C9487] hover:text-brand-gold hover:bg-[#162E23] transition-colors cursor-pointer",title:"Limpar pesquisa","aria-label":"Limpar pesquisa",children:o.jsx(vi,{size:14})})]})]}),o.jsxs("div",{className:"mb-6 sm:mb-8 text-center lg:text-left flex items-center justify-center lg:justify-start space-x-2 px-2",children:[o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0"}),o.jsx("p",{className:"text-xs sm:text-sm font-serif italic text-[#CDB37F] leading-snug",children:t.trim()?`Buscando em todas as categorias: ${T.length} ${T.length===1?"prato encontrado":"pratos encontrados"} para "${t.trim()}".`:(M=v.find(y=>y.id===n))==null?void 0:M.description})]}),o.jsxs("div",{"data-gsap-reveal":"true",className:"grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start",children:[o.jsx("div",{className:"lg:col-span-8",children:T.length>0?o.jsx($e.div,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},transition:{duration:.25,ease:"easeOut"},className:"grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6",children:T.map(y=>o.jsx(zu,{item:y,onAdd:l},y.id))},n+(r?"-search":"")):o.jsxs("div",{className:"bg-[#10241A]/95 p-8 sm:p-12 rounded-3xl text-center space-y-3 border border-[#CDB37F]/30",children:[o.jsxs("p",{className:"text-sm sm:text-base text-[#D1C9BE] font-sans",children:['Nenhum prato encontrado com o termo "',o.jsx("strong",{children:t}),'".']}),o.jsx("button",{onClick:()=>i(""),className:"text-xs font-bold text-brand-gold hover:underline cursor-pointer",children:"Limpar busca e ver todos da categoria"})]})}),o.jsx("div",{className:"lg:col-span-4 lg:sticky lg:top-28",children:o.jsxs("div",{className:"bg-[#10241A]/95 backdrop-blur-sm rounded-3xl p-6 sm:p-7 border border-[#CDB37F]/30 shadow-2xl space-y-6",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-[#CDB37F]/20 pb-4",children:[o.jsxs("div",{className:"flex items-center space-x-2.5",children:[o.jsx("div",{className:"p-2.5 bg-[#CDB37F]/15 rounded-xl text-brand-gold border border-[#CDB37F]/30",children:o.jsx(xn,{size:20})}),o.jsxs("div",{children:[o.jsx("h3",{className:"font-serif text-lg font-bold text-[#FAF8F5]",children:"Seu Pedido"}),o.jsxs("span",{className:"text-[11px] text-[#9C9487] font-sans",children:[S," ",S===1?"item adicionado":"itens adicionados"]})]})]}),a.length>0&&o.jsx("button",{onClick:d,title:"Esvaziar pedido",className:"text-[#9C9487] hover:text-red-400 transition-colors p-1 cursor-pointer",children:o.jsx(qa,{size:16})})]}),a.length===0?o.jsxs("div",{className:"text-center py-8 space-y-3",children:[o.jsx("div",{className:"w-12 h-12 rounded-full bg-[#081710] border border-[#CDB37F]/20 flex items-center justify-center mx-auto text-[#9C9487]",children:o.jsx(xn,{size:22})}),o.jsxs("p",{className:"text-xs text-[#D1C9BE] font-sans leading-relaxed",children:["Sua bandeja está vazia.",o.jsx("br",{}),"Clique em ",o.jsx("strong",{children:"Adicionar"})," nos pratos que deseja pedir."]})]}):o.jsx("div",{className:"space-y-3 max-h-72 overflow-y-auto no-scrollbar pr-1",children:a.map(y=>o.jsxs("div",{className:"bg-[#081710] border border-[#CDB37F]/20 p-3.5 rounded-2xl flex items-center justify-between gap-3 text-xs sm:text-sm font-sans",children:[o.jsxs("div",{className:"min-w-0 flex-1",children:[o.jsx("h4",{className:"font-bold text-[#FAF8F5] truncate",children:y.item.name}),o.jsxs("div",{className:"flex items-baseline text-[#FAF8F5]",children:[o.jsx("span",{className:"text-[10px] font-sans font-bold text-brand-gold mr-0.5",children:"R$"}),o.jsx("span",{className:"font-dm-serif text-xs sm:text-sm",children:(y.item.price*y.quantity).toFixed(2).replace(".",",")})]})]}),o.jsxs("div",{className:"flex items-center space-x-2 bg-[#14291F] px-2.5 py-1 rounded-xl border border-[#CDB37F]/30",children:[o.jsx("button",{onClick:()=>c(y.item.id,-1),className:"text-[#FAF8F5] hover:text-brand-gold font-bold px-1 cursor-pointer transition-colors",children:"-"}),o.jsx("span",{className:"font-bold text-[#FAF8F5] text-xs w-4 text-center",children:y.quantity}),o.jsx("button",{onClick:()=>c(y.item.id,1),className:"text-[#FAF8F5] hover:text-brand-gold font-bold px-1 cursor-pointer transition-colors",children:"+"})]})]},y.item.id))}),a.length>0&&o.jsxs("div",{className:"space-y-4 pt-2 border-t border-[#CDB37F]/20",children:[o.jsxs("fieldset",{className:"space-y-2.5",children:[o.jsx("legend",{className:"text-sm font-semibold text-[#FAF8F5] font-sans",children:"Como deseja receber?"}),o.jsxs("div",{className:"grid grid-cols-2 gap-2.5",children:[o.jsxs("label",{className:`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${u==="delivery"?"border-brand-gold bg-brand-gold/15 text-[#FAF8F5]":"border-[#CDB37F]/20 bg-[#081710] text-[#D1C9BE] hover:border-[#CDB37F]/50"}`,children:[o.jsx("input",{type:"radio",name:"fulfillment-method",value:"delivery",checked:u==="delivery",onChange:()=>p("delivery"),className:"sr-only"}),o.jsx($a,{size:16,className:"shrink-0 text-brand-gold","aria-hidden":"true"}),"Entrega"]}),o.jsxs("label",{className:`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${u==="pickup"?"border-brand-gold bg-brand-gold/15 text-[#FAF8F5]":"border-[#CDB37F]/20 bg-[#081710] text-[#D1C9BE] hover:border-[#CDB37F]/50"}`,children:[o.jsx("input",{type:"radio",name:"fulfillment-method",value:"pickup",checked:u==="pickup",onChange:()=>p("pickup"),className:"sr-only"}),o.jsx(Xa,{size:16,className:"shrink-0 text-brand-gold","aria-hidden":"true"}),"Retirada"]})]})]}),o.jsxs("div",{className:"flex justify-between items-center text-sm font-sans",children:[o.jsx("span",{className:"text-[#D1C9BE]",children:"Subtotal"}),o.jsxs("span",{className:"font-bold text-[#FAF8F5]",children:["R$ ",x.toFixed(2).replace(".",",")]})]}),o.jsxs("div",{className:"flex justify-between items-center border-t border-[#CDB37F]/20 pt-3.5",children:[o.jsx("span",{className:"font-serif font-bold text-base sm:text-lg text-[#FAF8F5]",children:"Total Estimado"}),o.jsxs("div",{className:"flex items-baseline text-[#FAF8F5]",children:[o.jsx("span",{className:"text-sm font-sans font-bold text-brand-gold mr-1",children:"R$"}),o.jsx("span",{className:"font-dm-serif text-2xl sm:text-3xl tracking-tight text-[#FAF8F5]",children:x.toFixed(2).replace(".",",")})]})]}),o.jsxs("button",{onClick:g,className:"w-full bg-[#25D366] hover:bg-[#1EBE5B] text-white font-sans font-bold py-4 px-4 rounded-full text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-lg shadow-[#25D366]/35 hover:shadow-xl hover:shadow-[#25D366]/50 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2 cursor-pointer",children:[o.jsx(Sr,{size:15,className:"text-white relative z-10"}),o.jsx("span",{className:"relative z-10 font-bold",children:"Enviar Pedido pelo WhatsApp"})]}),o.jsx("p",{className:"text-[10px] text-center text-[#9C9487] font-sans",children:u==="delivery"?"*A taxa de entrega será calculada pelo atendente no WhatsApp de acordo com seu bairro.":"*A retirada será combinada com o atendente pelo WhatsApp."})]})]})})]})]}),o.jsx(on,{children:a.length>0&&o.jsx($e.div,{initial:{opacity:0,y:50,scale:.9},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:50,scale:.9},transition:{duration:.25},className:"fixed bottom-4 inset-x-3 sm:inset-x-6 z-40 lg:hidden flex justify-center pointer-events-none",children:o.jsxs("div",{className:"w-full max-w-lg bg-[#081F14]/95 backdrop-blur-md border border-brand-gold/60 shadow-[0_12px_36px_rgba(0,0,0,0.8),0_0_20px_rgba(205,179,127,0.3)] rounded-full p-2 pl-4 flex items-center justify-between pointer-events-auto",children:[o.jsxs("div",{className:"flex items-center space-x-2.5 min-w-0 pr-2",children:[o.jsx("div",{className:"w-8 h-8 rounded-full bg-brand-gold/20 border border-brand-gold/40 flex items-center justify-center shrink-0 text-brand-gold",children:o.jsx(xn,{size:14})}),o.jsxs("div",{className:"truncate",children:[o.jsxs("div",{className:"text-[11px] text-[#D1C9BE] font-sans truncate",children:[S," ",S===1?"item":"itens"," no pedido"]}),o.jsxs("div",{className:"flex items-baseline text-[#FAF8F5]",children:[o.jsx("span",{className:"text-[10px] font-sans font-bold text-brand-gold mr-0.5",children:"R$"}),o.jsx("span",{className:"font-dm-serif text-base font-bold text-[#FAF8F5]",children:x.toFixed(2).replace(".",",")})]})]})]}),o.jsxs("button",{onClick:()=>m(!0),className:"btn-metallic-gold text-[#143827] font-sans text-xs font-bold py-2.5 px-4 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 flex items-center space-x-1.5 cursor-pointer shrink-0 shadow-md",children:[o.jsx("span",{children:"Ver Pedido"}),o.jsx("span",{className:"text-[10px]",children:"→"})]})]})})}),o.jsx(on,{children:h&&o.jsxs("div",{className:"fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4",children:[o.jsx($e.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:()=>m(!1),className:"absolute inset-0 bg-black/80 backdrop-blur-sm"}),o.jsxs($e.div,{initial:{y:30,opacity:0,scale:.95},animate:{y:0,opacity:1,scale:1},exit:{y:30,opacity:0,scale:.95},transition:{type:"spring",damping:25,stiffness:220},className:"relative w-full max-w-lg bg-[#0E241A] border-t sm:border border-[#CDB37F]/40 rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl z-10 max-h-[85vh] flex flex-col overflow-hidden transform-gpu",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-[#CDB37F]/20 pb-3",children:[o.jsxs("div",{className:"flex items-center space-x-2",children:[o.jsx("div",{className:"p-2 bg-[#CDB37F]/15 rounded-xl text-brand-gold border border-[#CDB37F]/30",children:o.jsx(xn,{size:18})}),o.jsxs("div",{children:[o.jsx("h3",{className:"font-serif text-lg font-bold text-[#FAF8F5]",children:"Seu Pedido"}),o.jsxs("span",{className:"text-[11px] text-[#9C9487] font-sans",children:[S," ",S===1?"item":"itens"," selecionados"]})]})]}),o.jsxs("div",{className:"flex items-center space-x-2",children:[a.length>0&&o.jsx("button",{onClick:d,title:"Esvaziar pedido",className:"text-[#9C9487] hover:text-red-400 transition-colors p-2 cursor-pointer",children:o.jsx(qa,{size:16})}),o.jsx("button",{onClick:()=>m(!1),className:"text-[#9C9487] hover:text-brand-gold p-2 rounded-full hover:bg-white/10 cursor-pointer","aria-label":"Fechar",children:o.jsx(vi,{size:20})})]})]}),a.length===0?o.jsxs("div",{className:"py-10 px-4 text-center flex flex-col items-center justify-center space-y-3",children:[o.jsx("div",{className:"w-14 h-14 rounded-full bg-[#14291F] border border-[#CDB37F]/20 flex items-center justify-center text-[#CDB37F]/60",children:o.jsx(xn,{size:24})}),o.jsx("h4",{className:"font-serif text-base font-bold text-[#FAF8F5]",children:"Seu pedido está vazio"}),o.jsx("p",{className:"text-xs text-[#DDD5C7]/80 max-w-xs font-sans leading-relaxed",children:"Navegue pelo cardápio, adicione seus pratos e carnes favoritos e envie direto para o nosso WhatsApp."}),o.jsx("button",{type:"button",onClick:()=>{m(!1);const y=document.getElementById("cardapio");y&&y.scrollIntoView({behavior:"smooth"})},className:"mt-2 btn-metallic-gold text-[#143827] font-sans text-xs font-bold py-2 px-5 rounded-full shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer",children:"Explorar Cardápio"})]}):o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"flex-1 overflow-y-auto py-3 space-y-2.5 max-h-60 no-scrollbar pr-1",children:a.map(y=>o.jsxs("div",{className:"bg-[#081710] border border-[#CDB37F]/20 p-3 rounded-xl flex items-center justify-between gap-2 text-xs font-sans",children:[o.jsxs("div",{className:"min-w-0 flex-1",children:[o.jsx("h4",{className:"font-bold text-[#FAF8F5] truncate",children:y.item.name}),o.jsxs("div",{className:"flex items-baseline text-[#FAF8F5]",children:[o.jsx("span",{className:"text-[10px] font-sans font-bold text-brand-gold mr-0.5",children:"R$"}),o.jsx("span",{className:"font-dm-serif text-xs",children:(y.item.price*y.quantity).toFixed(2).replace(".",",")})]})]}),o.jsxs("div",{className:"flex items-center space-x-2 bg-[#14291F] px-2 py-1 rounded-lg border border-[#CDB37F]/30",children:[o.jsx("button",{onClick:()=>c(y.item.id,-1),className:"text-[#FAF8F5] hover:text-brand-gold font-bold px-1 cursor-pointer",children:"-"}),o.jsx("span",{className:"font-bold text-[#FAF8F5] text-xs w-4 text-center",children:y.quantity}),o.jsx("button",{onClick:()=>c(y.item.id,1),className:"text-[#FAF8F5] hover:text-brand-gold font-bold px-1 cursor-pointer",children:"+"})]})]},y.item.id))}),o.jsxs("div",{className:"border-t border-[#CDB37F]/20 pt-3 space-y-3",children:[o.jsxs("fieldset",{className:"space-y-1.5",children:[o.jsx("legend",{className:"text-xs font-semibold text-[#FAF8F5] font-sans",children:"Forma de recebimento:"}),o.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[o.jsxs("label",{className:`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${u==="delivery"?"border-brand-gold bg-brand-gold/15 text-[#FAF8F5]":"border-[#CDB37F]/20 bg-[#081710] text-[#D1C9BE]"}`,children:[o.jsx("input",{type:"radio",name:"fulfillment-method-modal",value:"delivery",checked:u==="delivery",onChange:()=>p("delivery"),className:"sr-only"}),o.jsx($a,{size:14,className:"text-brand-gold shrink-0"}),"Entrega"]}),o.jsxs("label",{className:`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${u==="pickup"?"border-brand-gold bg-brand-gold/15 text-[#FAF8F5]":"border-[#CDB37F]/20 bg-[#081710] text-[#D1C9BE]"}`,children:[o.jsx("input",{type:"radio",name:"fulfillment-method-modal",value:"pickup",checked:u==="pickup",onChange:()=>p("pickup"),className:"sr-only"}),o.jsx(Xa,{size:14,className:"text-brand-gold shrink-0"}),"Retirada"]})]})]}),o.jsxs("div",{className:"flex justify-between items-center pt-1",children:[o.jsx("span",{className:"font-serif font-bold text-sm text-[#FAF8F5]",children:"Total Estimado"}),o.jsxs("div",{className:"flex items-baseline text-[#FAF8F5]",children:[o.jsx("span",{className:"text-xs font-sans font-bold text-brand-gold mr-1",children:"R$"}),o.jsx("span",{className:"font-dm-serif text-2xl tracking-tight text-[#FAF8F5]",children:x.toFixed(2).replace(".",",")})]})]}),o.jsxs("button",{onClick:()=>{g(),m(!1)},className:"w-full bg-[#25D366] hover:bg-[#1EBE5B] text-white font-sans font-bold py-3.5 px-4 rounded-full text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-lg shadow-[#25D366]/35 flex items-center justify-center space-x-2 cursor-pointer",children:[o.jsx(Sr,{size:15,className:"text-white relative z-10"}),o.jsx("span",{className:"relative z-10 font-bold",children:"Enviar Pedido pelo WhatsApp"})]})]})]})]})]})}),o.jsx(on,{children:f&&o.jsxs($e.div,{initial:{opacity:0,y:30},animate:{opacity:1,y:0},exit:{opacity:0,y:30},className:"fixed bottom-24 left-1/2 transform -translate-x-1/2 z-40 bg-[#0B1A13] text-white px-5 py-3 rounded-full shadow-2xl border border-brand-gold/40 flex items-center space-x-2 text-xs sm:text-sm font-sans font-semibold",children:[o.jsx(Wn,{size:16,className:"text-brand-gold"}),o.jsx("span",{children:"Item adicionado ao seu pedido!"})]})}),o.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-16 md:h-24 bg-gradient-to-t from-[#07130E] via-[#07130E]/85 to-transparent z-[2]","aria-hidden":"true"})]})}function Pi(n){let e=n[0],t=n[1],i=n[2];return Math.sqrt(e*e+t*t+i*i)}function ys(n,e){return n[0]=e[0],n[1]=e[1],n[2]=e[2],n}function Hu(n,e,t,i){return n[0]=e,n[1]=t,n[2]=i,n}function Ya(n,e,t){return n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n}function Ka(n,e,t){return n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n}function Vu(n,e,t){return n[0]=e[0]*t[0],n[1]=e[1]*t[1],n[2]=e[2]*t[2],n}function ju(n,e,t){return n[0]=e[0]/t[0],n[1]=e[1]/t[1],n[2]=e[2]/t[2],n}function Or(n,e,t){return n[0]=e[0]*t,n[1]=e[1]*t,n[2]=e[2]*t,n}function Wu(n,e){let t=e[0]-n[0],i=e[1]-n[1],r=e[2]-n[2];return Math.sqrt(t*t+i*i+r*r)}function Xu(n,e){let t=e[0]-n[0],i=e[1]-n[1],r=e[2]-n[2];return t*t+i*i+r*r}function Za(n){let e=n[0],t=n[1],i=n[2];return e*e+t*t+i*i}function qu(n,e){return n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n}function $u(n,e){return n[0]=1/e[0],n[1]=1/e[1],n[2]=1/e[2],n}function Es(n,e){let t=e[0],i=e[1],r=e[2],s=t*t+i*i+r*r;return s>0&&(s=1/Math.sqrt(s)),n[0]=e[0]*s,n[1]=e[1]*s,n[2]=e[2]*s,n}function El(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function Ja(n,e,t){let i=e[0],r=e[1],s=e[2],a=t[0],l=t[1],c=t[2];return n[0]=r*c-s*l,n[1]=s*a-i*c,n[2]=i*l-r*a,n}function Yu(n,e,t,i){let r=e[0],s=e[1],a=e[2];return n[0]=r+i*(t[0]-r),n[1]=s+i*(t[1]-s),n[2]=a+i*(t[2]-a),n}function Ku(n,e,t,i,r){const s=Math.exp(-i*r);let a=e[0],l=e[1],c=e[2];return n[0]=t[0]+(a-t[0])*s,n[1]=t[1]+(l-t[1])*s,n[2]=t[2]+(c-t[2])*s,n}function Zu(n,e,t){let i=e[0],r=e[1],s=e[2],a=t[3]*i+t[7]*r+t[11]*s+t[15];return a=a||1,n[0]=(t[0]*i+t[4]*r+t[8]*s+t[12])/a,n[1]=(t[1]*i+t[5]*r+t[9]*s+t[13])/a,n[2]=(t[2]*i+t[6]*r+t[10]*s+t[14])/a,n}function Ju(n,e,t){let i=e[0],r=e[1],s=e[2],a=t[3]*i+t[7]*r+t[11]*s+t[15];return a=a||1,n[0]=(t[0]*i+t[4]*r+t[8]*s)/a,n[1]=(t[1]*i+t[5]*r+t[9]*s)/a,n[2]=(t[2]*i+t[6]*r+t[10]*s)/a,n}function Qu(n,e,t){let i=e[0],r=e[1],s=e[2];return n[0]=i*t[0]+r*t[3]+s*t[6],n[1]=i*t[1]+r*t[4]+s*t[7],n[2]=i*t[2]+r*t[5]+s*t[8],n}function eh(n,e,t){let i=e[0],r=e[1],s=e[2],a=t[0],l=t[1],c=t[2],d=t[3],u=l*s-c*r,p=c*i-a*s,h=a*r-l*i,m=l*h-c*p,x=c*u-a*h,S=a*p-l*u,g=d*2;return u*=g,p*=g,h*=g,m*=2,x*=2,S*=2,n[0]=i+u+m,n[1]=r+p+x,n[2]=s+h+S,n}const th=(function(){const n=[0,0,0],e=[0,0,0];return function(t,i){ys(n,t),ys(e,i),Es(n,n),Es(e,e);let r=El(n,e);return r>1?0:r<-1?Math.PI:Math.acos(r)}})();function nh(n,e){return n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]}class qt extends Array{constructor(e=0,t=e,i=e){return super(e,t,i),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this[0]=e}set y(e){this[1]=e}set z(e){this[2]=e}set(e,t=e,i=e){return e.length?this.copy(e):(Hu(this,e,t,i),this)}copy(e){return ys(this,e),this}add(e,t){return t?Ya(this,e,t):Ya(this,this,e),this}sub(e,t){return t?Ka(this,e,t):Ka(this,this,e),this}multiply(e){return e.length?Vu(this,this,e):Or(this,this,e),this}divide(e){return e.length?ju(this,this,e):Or(this,this,1/e),this}inverse(e=this){return $u(this,e),this}len(){return Pi(this)}distance(e){return e?Wu(this,e):Pi(this)}squaredLen(){return Za(this)}squaredDistance(e){return e?Xu(this,e):Za(this)}negate(e=this){return qu(this,e),this}cross(e,t){return t?Ja(this,e,t):Ja(this,this,e),this}scale(e){return Or(this,this,e),this}normalize(){return Es(this,this),this}dot(e){return El(this,e)}equals(e){return nh(this,e)}applyMatrix3(e){return Qu(this,this,e),this}applyMatrix4(e){return Zu(this,this,e),this}scaleRotateMatrix4(e){return Ju(this,this,e),this}applyQuaternion(e){return eh(this,this,e),this}angle(e){return th(this,e)}lerp(e,t){return Yu(this,this,e,t),this}smoothLerp(e,t,i){return Ku(this,this,e,t,i),this}clone(){return new qt(this[0],this[1],this[2])}fromArray(e,t=0){return this[0]=e[t],this[1]=e[t+1],this[2]=e[t+2],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e}transformDirection(e){const t=this[0],i=this[1],r=this[2];return this[0]=e[0]*t+e[4]*i+e[8]*r,this[1]=e[1]*t+e[5]*i+e[9]*r,this[2]=e[2]*t+e[6]*i+e[10]*r,this.normalize()}}const Qa=new qt;let ih=1,rh=1,eo=!1;class sh{constructor(e,t={}){e.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=e,this.attributes=t,this.id=ih++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let i in t)this.addAttribute(i,t[i])}addAttribute(e,t){if(this.attributes[e]=t,t.id=rh++,t.size=t.size||1,t.type=t.type||(t.data.constructor===Float32Array?this.gl.FLOAT:t.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),t.target=e==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,t.normalized=t.normalized||!1,t.stride=t.stride||0,t.offset=t.offset||0,t.count=t.count||(t.stride?t.data.byteLength/t.stride:t.data.length/t.size),t.divisor=t.instanced||0,t.needsUpdate=!1,t.usage=t.usage||this.gl.STATIC_DRAW,t.buffer||this.updateAttribute(t),t.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==t.count*t.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,t.count*t.divisor);this.instancedCount=t.count*t.divisor}else e==="index"?this.drawRange.count=t.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,t.count))}updateAttribute(e){const t=!e.buffer;t&&(e.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==e.buffer&&(this.gl.bindBuffer(e.target,e.buffer),this.glState.boundBuffer=e.buffer),t?this.gl.bufferData(e.target,e.data,e.usage):this.gl.bufferSubData(e.target,0,e.data),e.needsUpdate=!1}setIndex(e){this.addAttribute("index",e)}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}setInstancedCount(e){this.instancedCount=e}createVAO(e){this.VAOs[e.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.bindAttributes(e)}bindAttributes(e){e.attributeLocations.forEach((t,{name:i,type:r})=>{if(!this.attributes[i]){console.warn(`active attribute ${i} not being supplied`);return}const s=this.attributes[i];this.gl.bindBuffer(s.target,s.buffer),this.glState.boundBuffer=s.buffer;let a=1;r===35674&&(a=2),r===35675&&(a=3),r===35676&&(a=4);const l=s.size/a,c=a===1?0:a*a*4,d=a===1?0:a*4;for(let u=0;u<a;u++)this.gl.vertexAttribPointer(t+u,l,s.type,s.normalized,s.stride+c,s.offset+u*d),this.gl.enableVertexAttribArray(t+u),this.gl.renderer.vertexAttribDivisor(t+u,s.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:e,mode:t=this.gl.TRIANGLES}){var r;this.gl.renderer.currentGeometry!==`${this.id}_${e.attributeOrder}`&&(this.VAOs[e.attributeOrder]||this.createVAO(e),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${e.attributeOrder}`),e.attributeLocations.forEach((s,{name:a})=>{const l=this.attributes[a];l.needsUpdate&&this.updateAttribute(l)});let i=2;((r=this.attributes.index)==null?void 0:r.type)===this.gl.UNSIGNED_INT&&(i=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i,this.instancedCount):this.gl.renderer.drawArraysInstanced(t,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i):this.gl.drawArrays(t,this.drawRange.start,this.drawRange.count)}getPosition(){const e=this.attributes.position;if(e.data)return e;if(!eo)return console.warn("No position buffer data found to compute bounds"),eo=!0}computeBoundingBox(e){e||(e=this.getPosition());const t=e.data,i=e.size;this.bounds||(this.bounds={min:new qt,max:new qt,center:new qt,scale:new qt,radius:1/0});const r=this.bounds.min,s=this.bounds.max,a=this.bounds.center,l=this.bounds.scale;r.set(1/0),s.set(-1/0);for(let c=0,d=t.length;c<d;c+=i){const u=t[c],p=t[c+1],h=t[c+2];r.x=Math.min(u,r.x),r.y=Math.min(p,r.y),r.z=Math.min(h,r.z),s.x=Math.max(u,s.x),s.y=Math.max(p,s.y),s.z=Math.max(h,s.z)}l.sub(s,r),a.add(r,s).divide(2)}computeBoundingSphere(e){e||(e=this.getPosition());const t=e.data,i=e.size;this.bounds||this.computeBoundingBox(e);let r=0;for(let s=0,a=t.length;s<a;s+=i)Qa.fromArray(t,s),r=Math.max(r,this.bounds.center.squaredDistance(Qa));this.bounds.radius=Math.sqrt(r)}remove(){for(let e in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[e]),delete this.VAOs[e];for(let e in this.attributes)this.gl.deleteBuffer(this.attributes[e].buffer),delete this.attributes[e]}}let ah=1;const to={};class wl{constructor(e,{vertex:t,fragment:i,uniforms:r={},transparent:s=!1,cullFace:a=e.BACK,frontFace:l=e.CCW,depthTest:c=!0,depthWrite:d=!0,depthFunc:u=e.LEQUAL}={}){e.canvas||console.error("gl not passed as first argument to Program"),this.gl=e,this.uniforms=r,this.id=ah++,t||console.warn("vertex shader not supplied"),i||console.warn("fragment shader not supplied"),this.transparent=s,this.cullFace=a,this.frontFace=l,this.depthTest=c,this.depthWrite=d,this.depthFunc=u,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=e.createShader(e.VERTEX_SHADER),this.fragmentShader=e.createShader(e.FRAGMENT_SHADER),this.program=e.createProgram(),e.attachShader(this.program,this.vertexShader),e.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:t,fragment:i})}setShaders({vertex:e,fragment:t}){if(e&&(this.gl.shaderSource(this.vertexShader,e),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${no(e)}`)),t&&(this.gl.shaderSource(this.fragmentShader,t),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${no(t)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let i=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let a=0;a<i;a++){let l=this.gl.getActiveUniform(this.program,a);this.uniformLocations.set(l,this.gl.getUniformLocation(this.program,l.name));const c=l.name.match(/(\w+)/g);l.uniformName=c[0],l.nameComponents=c.slice(1)}this.attributeLocations=new Map;const r=[],s=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let a=0;a<s;a++){const l=this.gl.getActiveAttrib(this.program,a),c=this.gl.getAttribLocation(this.program,l.name);c!==-1&&(r[c]=l.name,this.attributeLocations.set(l,c))}this.attributeOrder=r.join("")}setBlendFunc(e,t,i,r){this.blendFunc.src=e,this.blendFunc.dst=t,this.blendFunc.srcAlpha=i,this.blendFunc.dstAlpha=r,e&&(this.transparent=!0)}setBlendEquation(e,t){this.blendEquation.modeRGB=e,this.blendEquation.modeAlpha=t}setStencilFunc(e,t,i){this.stencilRef=t,this.stencilFunc.func=e,this.stencilFunc.ref=t,this.stencilFunc.mask=i}setStencilOp(e,t,i){this.stencilOp.stencilFail=e,this.stencilOp.depthFail=t,this.stencilOp.depthPass=i}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:e=!1}={}){let t=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((r,s)=>{let a=this.uniforms[s.uniformName];for(const l of s.nameComponents){if(!a)break;if(l in a)a=a[l];else{if(Array.isArray(a.value))break;a=void 0;break}}if(!a)return io(`Active uniform ${s.name} has not been supplied`);if(a&&a.value===void 0)return io(`${s.name} uniform is missing a value parameter`);if(a.value.texture)return t=t+1,a.value.update(t),kr(this.gl,s.type,r,t);if(a.value.length&&a.value[0].texture){const l=[];return a.value.forEach(c=>{t=t+1,c.update(t),l.push(t)}),kr(this.gl,s.type,r,l)}kr(this.gl,s.type,r,a.value)}),this.applyState(),e&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}}function kr(n,e,t,i){i=i.length?oh(i):i;const r=n.renderer.state.uniformLocations.get(t);if(i.length)if(r===void 0||r.length!==i.length)n.renderer.state.uniformLocations.set(t,i.slice(0));else{if(lh(r,i))return;r.set?r.set(i):ch(r,i),n.renderer.state.uniformLocations.set(t,r)}else{if(r===i)return;n.renderer.state.uniformLocations.set(t,i)}switch(e){case 5126:return i.length?n.uniform1fv(t,i):n.uniform1f(t,i);case 35664:return n.uniform2fv(t,i);case 35665:return n.uniform3fv(t,i);case 35666:return n.uniform4fv(t,i);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return i.length?n.uniform1iv(t,i):n.uniform1i(t,i);case 35671:case 35667:return n.uniform2iv(t,i);case 35672:case 35668:return n.uniform3iv(t,i);case 35673:case 35669:return n.uniform4iv(t,i);case 35674:return n.uniformMatrix2fv(t,!1,i);case 35675:return n.uniformMatrix3fv(t,!1,i);case 35676:return n.uniformMatrix4fv(t,!1,i)}}function no(n){let e=n.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function oh(n){const e=n.length,t=n[0].length;if(t===void 0)return n;const i=e*t;let r=to[i];r||(to[i]=r=new Float32Array(i));for(let s=0;s<e;s++)r.set(n[s],s*t);return r}function lh(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ch(n,e){for(let t=0,i=n.length;t<i;t++)n[t]=e[t]}let zr=0;function io(n){zr>100||(console.warn(n),zr++,zr>100&&console.warn("More than 100 program warnings - stopping logs."))}const Gr=new qt;let dh=1;class Al{constructor({canvas:e=document.createElement("canvas"),width:t=300,height:i=150,dpr:r=1,alpha:s=!1,depth:a=!0,stencil:l=!1,antialias:c=!1,premultipliedAlpha:d=!1,preserveDrawingBuffer:u=!1,powerPreference:p="default",autoClear:h=!0,webgl:m=2}={}){const x={alpha:s,depth:a,stencil:l,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:u,powerPreference:p};this.dpr=r,this.alpha=s,this.color=!0,this.depth=a,this.stencil=l,this.premultipliedAlpha=d,this.autoClear=h,this.id=dh++,m===2&&(this.gl=e.getContext("webgl2",x)),this.isWebgl2=!!this.gl,this.gl||(this.gl=e.getContext("webgl",x)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(t,i),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(e,t){this.width=e,this.height=t,this.gl.canvas.width=e*this.dpr,this.gl.canvas.height=t*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:e+"px",height:t+"px"})}setViewport(e,t,i=0,r=0){this.state.viewport.width===e&&this.state.viewport.height===t||(this.state.viewport.width=e,this.state.viewport.height=t,this.state.viewport.x=i,this.state.viewport.y=r,this.gl.viewport(i,r,e,t))}setScissor(e,t,i=0,r=0){this.gl.scissor(i,r,e,t)}enable(e){this.state[e]!==!0&&(this.gl.enable(e),this.state[e]=!0)}disable(e){this.state[e]!==!1&&(this.gl.disable(e),this.state[e]=!1)}setBlendFunc(e,t,i,r){this.state.blendFunc.src===e&&this.state.blendFunc.dst===t&&this.state.blendFunc.srcAlpha===i&&this.state.blendFunc.dstAlpha===r||(this.state.blendFunc.src=e,this.state.blendFunc.dst=t,this.state.blendFunc.srcAlpha=i,this.state.blendFunc.dstAlpha=r,i!==void 0?this.gl.blendFuncSeparate(e,t,i,r):this.gl.blendFunc(e,t))}setBlendEquation(e,t){e=e||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===e&&this.state.blendEquation.modeAlpha===t)&&(this.state.blendEquation.modeRGB=e,this.state.blendEquation.modeAlpha=t,t!==void 0?this.gl.blendEquationSeparate(e,t):this.gl.blendEquation(e))}setCullFace(e){this.state.cullFace!==e&&(this.state.cullFace=e,this.gl.cullFace(e))}setFrontFace(e){this.state.frontFace!==e&&(this.state.frontFace=e,this.gl.frontFace(e))}setDepthMask(e){this.state.depthMask!==e&&(this.state.depthMask=e,this.gl.depthMask(e))}setDepthFunc(e){this.state.depthFunc!==e&&(this.state.depthFunc=e,this.gl.depthFunc(e))}setStencilMask(e){this.state.stencilMask!==e&&(this.state.stencilMask=e,this.gl.stencilMask(e))}setStencilFunc(e,t,i){this.state.stencilFunc===e&&this.state.stencilRef===t&&this.state.stencilFuncMask===i||(this.state.stencilFunc=e||this.gl.ALWAYS,this.state.stencilRef=t||0,this.state.stencilFuncMask=i||0,this.gl.stencilFunc(e||this.gl.ALWAYS,t||0,i||0))}setStencilOp(e,t,i){this.state.stencilFail===e&&this.state.stencilDepthFail===t&&this.state.stencilDepthPass===i||(this.state.stencilFail=e,this.state.stencilDepthFail=t,this.state.stencilDepthPass=i,this.gl.stencilOp(e,t,i))}activeTexture(e){this.state.activeTextureUnit!==e&&(this.state.activeTextureUnit=e,this.gl.activeTexture(this.gl.TEXTURE0+e))}bindFramebuffer({target:e=this.gl.FRAMEBUFFER,buffer:t=null}={}){this.state.framebuffer!==t&&(this.state.framebuffer=t,this.gl.bindFramebuffer(e,t))}getExtension(e,t,i){return t&&this.gl[t]?this.gl[t].bind(this.gl):(this.extensions[e]||(this.extensions[e]=this.gl.getExtension(e)),t?this.extensions[e]?this.extensions[e][i].bind(this.extensions[e]):null:this.extensions[e])}sortOpaque(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:e.zDepth!==t.zDepth?e.zDepth-t.zDepth:t.id-e.id}sortTransparent(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.zDepth!==t.zDepth?t.zDepth-e.zDepth:t.id-e.id}sortUI(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:t.id-e.id}getRenderList({scene:e,camera:t,frustumCull:i,sort:r}){let s=[];if(t&&i&&t.updateFrustum(),e.traverse(a=>{if(!a.visible)return!0;a.draw&&(i&&a.frustumCulled&&t&&!t.frustumIntersectsMesh(a)||s.push(a))}),r){const a=[],l=[],c=[];s.forEach(d=>{d.program.transparent?d.program.depthTest?l.push(d):c.push(d):a.push(d),d.zDepth=0,!(d.renderOrder!==0||!d.program.depthTest||!t)&&(d.worldMatrix.getTranslation(Gr),Gr.applyMatrix4(t.projectionViewMatrix),d.zDepth=Gr.z)}),a.sort(this.sortOpaque),l.sort(this.sortTransparent),c.sort(this.sortUI),s=a.concat(l,c)}return s}render({scene:e,camera:t,target:i=null,update:r=!0,sort:s=!0,frustumCull:a=!0,clear:l}){i===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(i),this.setViewport(i.width,i.height)),(l||this.autoClear&&l!==!1)&&(this.depth&&(!i||i.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!i||i.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),r&&e.updateMatrixWorld(),t&&t.updateMatrixWorld(),this.getRenderList({scene:e,camera:t,frustumCull:a,sort:s}).forEach(d=>{d.draw({camera:t})})}}function uh(n,e){return n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n}function hh(n,e,t,i,r){return n[0]=e,n[1]=t,n[2]=i,n[3]=r,n}function fh(n,e){let t=e[0],i=e[1],r=e[2],s=e[3],a=t*t+i*i+r*r+s*s;return a>0&&(a=1/Math.sqrt(a)),n[0]=t*a,n[1]=i*a,n[2]=r*a,n[3]=s*a,n}function ph(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]+n[3]*e[3]}function mh(n){return n[0]=0,n[1]=0,n[2]=0,n[3]=1,n}function gh(n,e,t){t=t*.5;let i=Math.sin(t);return n[0]=i*e[0],n[1]=i*e[1],n[2]=i*e[2],n[3]=Math.cos(t),n}function ro(n,e,t){let i=e[0],r=e[1],s=e[2],a=e[3],l=t[0],c=t[1],d=t[2],u=t[3];return n[0]=i*u+a*l+r*d-s*c,n[1]=r*u+a*c+s*l-i*d,n[2]=s*u+a*d+i*c-r*l,n[3]=a*u-i*l-r*c-s*d,n}function xh(n,e,t){t*=.5;let i=e[0],r=e[1],s=e[2],a=e[3],l=Math.sin(t),c=Math.cos(t);return n[0]=i*c+a*l,n[1]=r*c+s*l,n[2]=s*c-r*l,n[3]=a*c-i*l,n}function vh(n,e,t){t*=.5;let i=e[0],r=e[1],s=e[2],a=e[3],l=Math.sin(t),c=Math.cos(t);return n[0]=i*c-s*l,n[1]=r*c+a*l,n[2]=s*c+i*l,n[3]=a*c-r*l,n}function _h(n,e,t){t*=.5;let i=e[0],r=e[1],s=e[2],a=e[3],l=Math.sin(t),c=Math.cos(t);return n[0]=i*c+r*l,n[1]=r*c-i*l,n[2]=s*c+a*l,n[3]=a*c-s*l,n}function bh(n,e,t,i){let r=e[0],s=e[1],a=e[2],l=e[3],c=t[0],d=t[1],u=t[2],p=t[3],h,m,x,S,g;return m=r*c+s*d+a*u+l*p,m<0&&(m=-m,c=-c,d=-d,u=-u,p=-p),1-m>1e-6?(h=Math.acos(m),x=Math.sin(h),S=Math.sin((1-i)*h)/x,g=Math.sin(i*h)/x):(S=1-i,g=i),n[0]=S*r+g*c,n[1]=S*s+g*d,n[2]=S*a+g*u,n[3]=S*l+g*p,n}function Mh(n,e){let t=e[0],i=e[1],r=e[2],s=e[3],a=t*t+i*i+r*r+s*s,l=a?1/a:0;return n[0]=-t*l,n[1]=-i*l,n[2]=-r*l,n[3]=s*l,n}function Sh(n,e){return n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n[3]=e[3],n}function yh(n,e){let t=e[0]+e[4]+e[8],i;if(t>0)i=Math.sqrt(t+1),n[3]=.5*i,i=.5/i,n[0]=(e[5]-e[7])*i,n[1]=(e[6]-e[2])*i,n[2]=(e[1]-e[3])*i;else{let r=0;e[4]>e[0]&&(r=1),e[8]>e[r*3+r]&&(r=2);let s=(r+1)%3,a=(r+2)%3;i=Math.sqrt(e[r*3+r]-e[s*3+s]-e[a*3+a]+1),n[r]=.5*i,i=.5/i,n[3]=(e[s*3+a]-e[a*3+s])*i,n[s]=(e[s*3+r]+e[r*3+s])*i,n[a]=(e[a*3+r]+e[r*3+a])*i}return n}function Eh(n,e,t="YXZ"){let i=Math.sin(e[0]*.5),r=Math.cos(e[0]*.5),s=Math.sin(e[1]*.5),a=Math.cos(e[1]*.5),l=Math.sin(e[2]*.5),c=Math.cos(e[2]*.5);return t==="XYZ"?(n[0]=i*a*c+r*s*l,n[1]=r*s*c-i*a*l,n[2]=r*a*l+i*s*c,n[3]=r*a*c-i*s*l):t==="YXZ"?(n[0]=i*a*c+r*s*l,n[1]=r*s*c-i*a*l,n[2]=r*a*l-i*s*c,n[3]=r*a*c+i*s*l):t==="ZXY"?(n[0]=i*a*c-r*s*l,n[1]=r*s*c+i*a*l,n[2]=r*a*l+i*s*c,n[3]=r*a*c-i*s*l):t==="ZYX"?(n[0]=i*a*c-r*s*l,n[1]=r*s*c+i*a*l,n[2]=r*a*l-i*s*c,n[3]=r*a*c+i*s*l):t==="YZX"?(n[0]=i*a*c+r*s*l,n[1]=r*s*c+i*a*l,n[2]=r*a*l-i*s*c,n[3]=r*a*c-i*s*l):t==="XZY"&&(n[0]=i*a*c-r*s*l,n[1]=r*s*c-i*a*l,n[2]=r*a*l+i*s*c,n[3]=r*a*c+i*s*l),n}const wh=uh,Ah=hh,Th=ph,Ch=fh;class Rh extends Array{constructor(e=0,t=0,i=0,r=1){super(e,t,i,r),this.onChange=()=>{},this._target=this;const s=["0","1","2","3"];return new Proxy(this,{set(a,l){const c=Reflect.set(...arguments);return c&&s.includes(l)&&a.onChange(),c}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set w(e){this._target[3]=e,this.onChange()}identity(){return mh(this._target),this.onChange(),this}set(e,t,i,r){return e.length?this.copy(e):(Ah(this._target,e,t,i,r),this.onChange(),this)}rotateX(e){return xh(this._target,this._target,e),this.onChange(),this}rotateY(e){return vh(this._target,this._target,e),this.onChange(),this}rotateZ(e){return _h(this._target,this._target,e),this.onChange(),this}inverse(e=this._target){return Mh(this._target,e),this.onChange(),this}conjugate(e=this._target){return Sh(this._target,e),this.onChange(),this}copy(e){return wh(this._target,e),this.onChange(),this}normalize(e=this._target){return Ch(this._target,e),this.onChange(),this}multiply(e,t){return t?ro(this._target,e,t):ro(this._target,this._target,e),this.onChange(),this}dot(e){return Th(this._target,e)}fromMatrix3(e){return yh(this._target,e),this.onChange(),this}fromEuler(e,t){return Eh(this._target,e,e.order),t||this.onChange(),this}fromAxisAngle(e,t){return gh(this._target,e,t),this.onChange(),this}slerp(e,t){return bh(this._target,this._target,e,t),this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this._target[3]=e[t+3],this.onChange(),this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e}}const Nh=1e-6;function Fh(n,e){return n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n}function Dh(n,e,t,i,r,s,a,l,c,d,u,p,h,m,x,S,g){return n[0]=e,n[1]=t,n[2]=i,n[3]=r,n[4]=s,n[5]=a,n[6]=l,n[7]=c,n[8]=d,n[9]=u,n[10]=p,n[11]=h,n[12]=m,n[13]=x,n[14]=S,n[15]=g,n}function Ph(n){return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function Lh(n,e){let t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],p=e[9],h=e[10],m=e[11],x=e[12],S=e[13],g=e[14],f=e[15],v=t*l-i*a,T=t*c-r*a,M=t*d-s*a,y=i*c-r*l,w=i*d-s*l,R=r*d-s*c,b=u*S-p*x,A=u*g-h*x,P=u*f-m*x,D=p*g-h*S,B=p*f-m*S,I=h*f-m*g,N=v*I-T*B+M*D+y*P-w*A+R*b;return N?(N=1/N,n[0]=(l*I-c*B+d*D)*N,n[1]=(r*B-i*I-s*D)*N,n[2]=(S*R-g*w+f*y)*N,n[3]=(h*w-p*R-m*y)*N,n[4]=(c*P-a*I-d*A)*N,n[5]=(t*I-r*P+s*A)*N,n[6]=(g*M-x*R-f*T)*N,n[7]=(u*R-h*M+m*T)*N,n[8]=(a*B-l*P+d*b)*N,n[9]=(i*P-t*B-s*b)*N,n[10]=(x*w-S*M+f*v)*N,n[11]=(p*M-u*w-m*v)*N,n[12]=(l*A-a*D-c*b)*N,n[13]=(t*D-i*A+r*b)*N,n[14]=(S*T-x*y-g*v)*N,n[15]=(u*y-p*T+h*v)*N,n):null}function Tl(n){let e=n[0],t=n[1],i=n[2],r=n[3],s=n[4],a=n[5],l=n[6],c=n[7],d=n[8],u=n[9],p=n[10],h=n[11],m=n[12],x=n[13],S=n[14],g=n[15],f=e*a-t*s,v=e*l-i*s,T=e*c-r*s,M=t*l-i*a,y=t*c-r*a,w=i*c-r*l,R=d*x-u*m,b=d*S-p*m,A=d*g-h*m,P=u*S-p*x,D=u*g-h*x,B=p*g-h*S;return f*B-v*D+T*P+M*A-y*b+w*R}function so(n,e,t){let i=e[0],r=e[1],s=e[2],a=e[3],l=e[4],c=e[5],d=e[6],u=e[7],p=e[8],h=e[9],m=e[10],x=e[11],S=e[12],g=e[13],f=e[14],v=e[15],T=t[0],M=t[1],y=t[2],w=t[3];return n[0]=T*i+M*l+y*p+w*S,n[1]=T*r+M*c+y*h+w*g,n[2]=T*s+M*d+y*m+w*f,n[3]=T*a+M*u+y*x+w*v,T=t[4],M=t[5],y=t[6],w=t[7],n[4]=T*i+M*l+y*p+w*S,n[5]=T*r+M*c+y*h+w*g,n[6]=T*s+M*d+y*m+w*f,n[7]=T*a+M*u+y*x+w*v,T=t[8],M=t[9],y=t[10],w=t[11],n[8]=T*i+M*l+y*p+w*S,n[9]=T*r+M*c+y*h+w*g,n[10]=T*s+M*d+y*m+w*f,n[11]=T*a+M*u+y*x+w*v,T=t[12],M=t[13],y=t[14],w=t[15],n[12]=T*i+M*l+y*p+w*S,n[13]=T*r+M*c+y*h+w*g,n[14]=T*s+M*d+y*m+w*f,n[15]=T*a+M*u+y*x+w*v,n}function Ih(n,e,t){let i=t[0],r=t[1],s=t[2],a,l,c,d,u,p,h,m,x,S,g,f;return e===n?(n[12]=e[0]*i+e[4]*r+e[8]*s+e[12],n[13]=e[1]*i+e[5]*r+e[9]*s+e[13],n[14]=e[2]*i+e[6]*r+e[10]*s+e[14],n[15]=e[3]*i+e[7]*r+e[11]*s+e[15]):(a=e[0],l=e[1],c=e[2],d=e[3],u=e[4],p=e[5],h=e[6],m=e[7],x=e[8],S=e[9],g=e[10],f=e[11],n[0]=a,n[1]=l,n[2]=c,n[3]=d,n[4]=u,n[5]=p,n[6]=h,n[7]=m,n[8]=x,n[9]=S,n[10]=g,n[11]=f,n[12]=a*i+u*r+x*s+e[12],n[13]=l*i+p*r+S*s+e[13],n[14]=c*i+h*r+g*s+e[14],n[15]=d*i+m*r+f*s+e[15]),n}function Uh(n,e,t){let i=t[0],r=t[1],s=t[2];return n[0]=e[0]*i,n[1]=e[1]*i,n[2]=e[2]*i,n[3]=e[3]*i,n[4]=e[4]*r,n[5]=e[5]*r,n[6]=e[6]*r,n[7]=e[7]*r,n[8]=e[8]*s,n[9]=e[9]*s,n[10]=e[10]*s,n[11]=e[11]*s,n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n}function Bh(n,e,t,i){let r=i[0],s=i[1],a=i[2],l=Math.hypot(r,s,a),c,d,u,p,h,m,x,S,g,f,v,T,M,y,w,R,b,A,P,D,B,I,N,F;return Math.abs(l)<Nh?null:(l=1/l,r*=l,s*=l,a*=l,c=Math.sin(t),d=Math.cos(t),u=1-d,p=e[0],h=e[1],m=e[2],x=e[3],S=e[4],g=e[5],f=e[6],v=e[7],T=e[8],M=e[9],y=e[10],w=e[11],R=r*r*u+d,b=s*r*u+a*c,A=a*r*u-s*c,P=r*s*u-a*c,D=s*s*u+d,B=a*s*u+r*c,I=r*a*u+s*c,N=s*a*u-r*c,F=a*a*u+d,n[0]=p*R+S*b+T*A,n[1]=h*R+g*b+M*A,n[2]=m*R+f*b+y*A,n[3]=x*R+v*b+w*A,n[4]=p*P+S*D+T*B,n[5]=h*P+g*D+M*B,n[6]=m*P+f*D+y*B,n[7]=x*P+v*D+w*B,n[8]=p*I+S*N+T*F,n[9]=h*I+g*N+M*F,n[10]=m*I+f*N+y*F,n[11]=x*I+v*N+w*F,e!==n&&(n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n)}function Oh(n,e){return n[0]=e[12],n[1]=e[13],n[2]=e[14],n}function Cl(n,e){let t=e[0],i=e[1],r=e[2],s=e[4],a=e[5],l=e[6],c=e[8],d=e[9],u=e[10];return n[0]=Math.hypot(t,i,r),n[1]=Math.hypot(s,a,l),n[2]=Math.hypot(c,d,u),n}function kh(n){let e=n[0],t=n[1],i=n[2],r=n[4],s=n[5],a=n[6],l=n[8],c=n[9],d=n[10];const u=e*e+t*t+i*i,p=r*r+s*s+a*a,h=l*l+c*c+d*d;return Math.sqrt(Math.max(u,p,h))}const Rl=(function(){const n=[1,1,1];return function(e,t){let i=n;Cl(i,t);let r=1/i[0],s=1/i[1],a=1/i[2],l=t[0]*r,c=t[1]*s,d=t[2]*a,u=t[4]*r,p=t[5]*s,h=t[6]*a,m=t[8]*r,x=t[9]*s,S=t[10]*a,g=l+p+S,f=0;return g>0?(f=Math.sqrt(g+1)*2,e[3]=.25*f,e[0]=(h-x)/f,e[1]=(m-d)/f,e[2]=(c-u)/f):l>p&&l>S?(f=Math.sqrt(1+l-p-S)*2,e[3]=(h-x)/f,e[0]=.25*f,e[1]=(c+u)/f,e[2]=(m+d)/f):p>S?(f=Math.sqrt(1+p-l-S)*2,e[3]=(m-d)/f,e[0]=(c+u)/f,e[1]=.25*f,e[2]=(h+x)/f):(f=Math.sqrt(1+S-l-p)*2,e[3]=(c-u)/f,e[0]=(m+d)/f,e[1]=(h+x)/f,e[2]=.25*f),e}})();function zh(n,e,t,i){let r=Pi([n[0],n[1],n[2]]);const s=Pi([n[4],n[5],n[6]]),a=Pi([n[8],n[9],n[10]]);Tl(n)<0&&(r=-r),t[0]=n[12],t[1]=n[13],t[2]=n[14];const c=n.slice(),d=1/r,u=1/s,p=1/a;c[0]*=d,c[1]*=d,c[2]*=d,c[4]*=u,c[5]*=u,c[6]*=u,c[8]*=p,c[9]*=p,c[10]*=p,Rl(e,c),i[0]=r,i[1]=s,i[2]=a}function Gh(n,e,t,i){const r=n,s=e[0],a=e[1],l=e[2],c=e[3],d=s+s,u=a+a,p=l+l,h=s*d,m=s*u,x=s*p,S=a*u,g=a*p,f=l*p,v=c*d,T=c*u,M=c*p,y=i[0],w=i[1],R=i[2];return r[0]=(1-(S+f))*y,r[1]=(m+M)*y,r[2]=(x-T)*y,r[3]=0,r[4]=(m-M)*w,r[5]=(1-(h+f))*w,r[6]=(g+v)*w,r[7]=0,r[8]=(x+T)*R,r[9]=(g-v)*R,r[10]=(1-(h+S))*R,r[11]=0,r[12]=t[0],r[13]=t[1],r[14]=t[2],r[15]=1,r}function Hh(n,e){let t=e[0],i=e[1],r=e[2],s=e[3],a=t+t,l=i+i,c=r+r,d=t*a,u=i*a,p=i*l,h=r*a,m=r*l,x=r*c,S=s*a,g=s*l,f=s*c;return n[0]=1-p-x,n[1]=u+f,n[2]=h-g,n[3]=0,n[4]=u-f,n[5]=1-d-x,n[6]=m+S,n[7]=0,n[8]=h+g,n[9]=m-S,n[10]=1-d-p,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function Vh(n,e,t,i,r){let s=1/Math.tan(e/2),a=1/(i-r);return n[0]=s/t,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=s,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=(r+i)*a,n[11]=-1,n[12]=0,n[13]=0,n[14]=2*r*i*a,n[15]=0,n}function jh(n,e,t,i,r,s,a){let l=1/(e-t),c=1/(i-r),d=1/(s-a);return n[0]=-2*l,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=-2*c,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=2*d,n[11]=0,n[12]=(e+t)*l,n[13]=(r+i)*c,n[14]=(a+s)*d,n[15]=1,n}function Wh(n,e,t,i){let r=e[0],s=e[1],a=e[2],l=i[0],c=i[1],d=i[2],u=r-t[0],p=s-t[1],h=a-t[2],m=u*u+p*p+h*h;m===0?h=1:(m=1/Math.sqrt(m),u*=m,p*=m,h*=m);let x=c*h-d*p,S=d*u-l*h,g=l*p-c*u;return m=x*x+S*S+g*g,m===0&&(d?l+=1e-6:c?d+=1e-6:c+=1e-6,x=c*h-d*p,S=d*u-l*h,g=l*p-c*u,m=x*x+S*S+g*g),m=1/Math.sqrt(m),x*=m,S*=m,g*=m,n[0]=x,n[1]=S,n[2]=g,n[3]=0,n[4]=p*g-h*S,n[5]=h*x-u*g,n[6]=u*S-p*x,n[7]=0,n[8]=u,n[9]=p,n[10]=h,n[11]=0,n[12]=r,n[13]=s,n[14]=a,n[15]=1,n}function ao(n,e,t){return n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n[3]=e[3]+t[3],n[4]=e[4]+t[4],n[5]=e[5]+t[5],n[6]=e[6]+t[6],n[7]=e[7]+t[7],n[8]=e[8]+t[8],n[9]=e[9]+t[9],n[10]=e[10]+t[10],n[11]=e[11]+t[11],n[12]=e[12]+t[12],n[13]=e[13]+t[13],n[14]=e[14]+t[14],n[15]=e[15]+t[15],n}function oo(n,e,t){return n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n[3]=e[3]-t[3],n[4]=e[4]-t[4],n[5]=e[5]-t[5],n[6]=e[6]-t[6],n[7]=e[7]-t[7],n[8]=e[8]-t[8],n[9]=e[9]-t[9],n[10]=e[10]-t[10],n[11]=e[11]-t[11],n[12]=e[12]-t[12],n[13]=e[13]-t[13],n[14]=e[14]-t[14],n[15]=e[15]-t[15],n}function Xh(n,e,t){return n[0]=e[0]*t,n[1]=e[1]*t,n[2]=e[2]*t,n[3]=e[3]*t,n[4]=e[4]*t,n[5]=e[5]*t,n[6]=e[6]*t,n[7]=e[7]*t,n[8]=e[8]*t,n[9]=e[9]*t,n[10]=e[10]*t,n[11]=e[11]*t,n[12]=e[12]*t,n[13]=e[13]*t,n[14]=e[14]*t,n[15]=e[15]*t,n}class yr extends Array{constructor(e=1,t=0,i=0,r=0,s=0,a=1,l=0,c=0,d=0,u=0,p=1,h=0,m=0,x=0,S=0,g=1){return super(e,t,i,r,s,a,l,c,d,u,p,h,m,x,S,g),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(e){this[12]=e}set y(e){this[13]=e}set z(e){this[14]=e}set w(e){this[15]=e}set(e,t,i,r,s,a,l,c,d,u,p,h,m,x,S,g){return e.length?this.copy(e):(Dh(this,e,t,i,r,s,a,l,c,d,u,p,h,m,x,S,g),this)}translate(e,t=this){return Ih(this,t,e),this}rotate(e,t,i=this){return Bh(this,i,e,t),this}scale(e,t=this){return Uh(this,t,typeof e=="number"?[e,e,e]:e),this}add(e,t){return t?ao(this,e,t):ao(this,this,e),this}sub(e,t){return t?oo(this,e,t):oo(this,this,e),this}multiply(e,t){return e.length?t?so(this,e,t):so(this,this,e):Xh(this,this,e),this}identity(){return Ph(this),this}copy(e){return Fh(this,e),this}fromPerspective({fov:e,aspect:t,near:i,far:r}={}){return Vh(this,e,t,i,r),this}fromOrthogonal({left:e,right:t,bottom:i,top:r,near:s,far:a}){return jh(this,e,t,i,r,s,a),this}fromQuaternion(e){return Hh(this,e),this}setPosition(e){return this.x=e[0],this.y=e[1],this.z=e[2],this}inverse(e=this){return Lh(this,e),this}compose(e,t,i){return Gh(this,e,t,i),this}decompose(e,t,i){return zh(this,e,t,i),this}getRotation(e){return Rl(e,this),this}getTranslation(e){return Oh(e,this),this}getScaling(e){return Cl(e,this),this}getMaxScaleOnAxis(){return kh(this)}lookAt(e,t,i){return Wh(this,e,t,i),this}determinant(){return Tl(this)}fromArray(e,t=0){return this[0]=e[t],this[1]=e[t+1],this[2]=e[t+2],this[3]=e[t+3],this[4]=e[t+4],this[5]=e[t+5],this[6]=e[t+6],this[7]=e[t+7],this[8]=e[t+8],this[9]=e[t+9],this[10]=e[t+10],this[11]=e[t+11],this[12]=e[t+12],this[13]=e[t+13],this[14]=e[t+14],this[15]=e[t+15],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e[t+4]=this[4],e[t+5]=this[5],e[t+6]=this[6],e[t+7]=this[7],e[t+8]=this[8],e[t+9]=this[9],e[t+10]=this[10],e[t+11]=this[11],e[t+12]=this[12],e[t+13]=this[13],e[t+14]=this[14],e[t+15]=this[15],e}}function qh(n,e,t="YXZ"){return t==="XYZ"?(n[1]=Math.asin(Math.min(Math.max(e[8],-1),1)),Math.abs(e[8])<.99999?(n[0]=Math.atan2(-e[9],e[10]),n[2]=Math.atan2(-e[4],e[0])):(n[0]=Math.atan2(e[6],e[5]),n[2]=0)):t==="YXZ"?(n[0]=Math.asin(-Math.min(Math.max(e[9],-1),1)),Math.abs(e[9])<.99999?(n[1]=Math.atan2(e[8],e[10]),n[2]=Math.atan2(e[1],e[5])):(n[1]=Math.atan2(-e[2],e[0]),n[2]=0)):t==="ZXY"?(n[0]=Math.asin(Math.min(Math.max(e[6],-1),1)),Math.abs(e[6])<.99999?(n[1]=Math.atan2(-e[2],e[10]),n[2]=Math.atan2(-e[4],e[5])):(n[1]=0,n[2]=Math.atan2(e[1],e[0]))):t==="ZYX"?(n[1]=Math.asin(-Math.min(Math.max(e[2],-1),1)),Math.abs(e[2])<.99999?(n[0]=Math.atan2(e[6],e[10]),n[2]=Math.atan2(e[1],e[0])):(n[0]=0,n[2]=Math.atan2(-e[4],e[5]))):t==="YZX"?(n[2]=Math.asin(Math.min(Math.max(e[1],-1),1)),Math.abs(e[1])<.99999?(n[0]=Math.atan2(-e[9],e[5]),n[1]=Math.atan2(-e[2],e[0])):(n[0]=0,n[1]=Math.atan2(e[8],e[10]))):t==="XZY"&&(n[2]=Math.asin(-Math.min(Math.max(e[4],-1),1)),Math.abs(e[4])<.99999?(n[0]=Math.atan2(e[6],e[5]),n[1]=Math.atan2(e[8],e[0])):(n[0]=Math.atan2(-e[9],e[10]),n[1]=0)),n}const lo=new yr;let $h=class extends Array{constructor(e=0,t=e,i=e,r="YXZ"){super(e,t,i),this.order=r,this.onChange=()=>{},this._target=this;const s=["0","1","2"];return new Proxy(this,{set(a,l){const c=Reflect.set(...arguments);return c&&s.includes(l)&&a.onChange(),c}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set(e,t=e,i=e){return e.length?this.copy(e):(this._target[0]=e,this._target[1]=t,this._target[2]=i,this.onChange(),this)}copy(e){return this._target[0]=e[0],this._target[1]=e[1],this._target[2]=e[2],this.onChange(),this}reorder(e){return this._target.order=e,this.onChange(),this}fromRotationMatrix(e,t=this.order){return qh(this._target,e,t),this.onChange(),this}fromQuaternion(e,t=this.order,i){return lo.fromQuaternion(e),this._target.fromRotationMatrix(lo,t),i||this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e}};class Yh{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new yr,this.worldMatrix=new yr,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new qt,this.quaternion=new Rh,this.scale=new qt(1),this.rotation=new $h,this.up=new qt(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(e,t=!0){this.parent&&e!==this.parent&&this.parent.removeChild(this,!1),this.parent=e,t&&e&&e.addChild(this,!1)}addChild(e,t=!0){~this.children.indexOf(e)||this.children.push(e),t&&e.setParent(this,!1)}removeChild(e,t=!0){~this.children.indexOf(e)&&this.children.splice(this.children.indexOf(e),1),t&&e.setParent(null,!1)}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||e)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,e=!0);for(let t=0,i=this.children.length;t<i;t++)this.children[t].updateMatrixWorld(e)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(e){if(!e(this))for(let t=0,i=this.children.length;t<i;t++)this.children[t].traverse(e)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(e,t=!1){t?this.matrix.lookAt(this.position,e,this.up):this.matrix.lookAt(e,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}}function Kh(n,e){return n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[4],n[4]=e[5],n[5]=e[6],n[6]=e[8],n[7]=e[9],n[8]=e[10],n}function Zh(n,e){let t=e[0],i=e[1],r=e[2],s=e[3],a=t+t,l=i+i,c=r+r,d=t*a,u=i*a,p=i*l,h=r*a,m=r*l,x=r*c,S=s*a,g=s*l,f=s*c;return n[0]=1-p-x,n[3]=u-f,n[6]=h+g,n[1]=u+f,n[4]=1-d-x,n[7]=m-S,n[2]=h-g,n[5]=m+S,n[8]=1-d-p,n}function Jh(n,e){return n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[8]=e[8],n}function Qh(n,e,t,i,r,s,a,l,c,d){return n[0]=e,n[1]=t,n[2]=i,n[3]=r,n[4]=s,n[5]=a,n[6]=l,n[7]=c,n[8]=d,n}function ef(n){return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=1,n[5]=0,n[6]=0,n[7]=0,n[8]=1,n}function tf(n,e){let t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],p=u*a-l*d,h=-u*s+l*c,m=d*s-a*c,x=t*p+i*h+r*m;return x?(x=1/x,n[0]=p*x,n[1]=(-u*i+r*d)*x,n[2]=(l*i-r*a)*x,n[3]=h*x,n[4]=(u*t-r*c)*x,n[5]=(-l*t+r*s)*x,n[6]=m*x,n[7]=(-d*t+i*c)*x,n[8]=(a*t-i*s)*x,n):null}function co(n,e,t){let i=e[0],r=e[1],s=e[2],a=e[3],l=e[4],c=e[5],d=e[6],u=e[7],p=e[8],h=t[0],m=t[1],x=t[2],S=t[3],g=t[4],f=t[5],v=t[6],T=t[7],M=t[8];return n[0]=h*i+m*a+x*d,n[1]=h*r+m*l+x*u,n[2]=h*s+m*c+x*p,n[3]=S*i+g*a+f*d,n[4]=S*r+g*l+f*u,n[5]=S*s+g*c+f*p,n[6]=v*i+T*a+M*d,n[7]=v*r+T*l+M*u,n[8]=v*s+T*c+M*p,n}function nf(n,e,t){let i=e[0],r=e[1],s=e[2],a=e[3],l=e[4],c=e[5],d=e[6],u=e[7],p=e[8],h=t[0],m=t[1];return n[0]=i,n[1]=r,n[2]=s,n[3]=a,n[4]=l,n[5]=c,n[6]=h*i+m*a+d,n[7]=h*r+m*l+u,n[8]=h*s+m*c+p,n}function rf(n,e,t){let i=e[0],r=e[1],s=e[2],a=e[3],l=e[4],c=e[5],d=e[6],u=e[7],p=e[8],h=Math.sin(t),m=Math.cos(t);return n[0]=m*i+h*a,n[1]=m*r+h*l,n[2]=m*s+h*c,n[3]=m*a-h*i,n[4]=m*l-h*r,n[5]=m*c-h*s,n[6]=d,n[7]=u,n[8]=p,n}function sf(n,e,t){let i=t[0],r=t[1];return n[0]=i*e[0],n[1]=i*e[1],n[2]=i*e[2],n[3]=r*e[3],n[4]=r*e[4],n[5]=r*e[5],n[6]=e[6],n[7]=e[7],n[8]=e[8],n}function af(n,e){let t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],p=e[9],h=e[10],m=e[11],x=e[12],S=e[13],g=e[14],f=e[15],v=t*l-i*a,T=t*c-r*a,M=t*d-s*a,y=i*c-r*l,w=i*d-s*l,R=r*d-s*c,b=u*S-p*x,A=u*g-h*x,P=u*f-m*x,D=p*g-h*S,B=p*f-m*S,I=h*f-m*g,N=v*I-T*B+M*D+y*P-w*A+R*b;return N?(N=1/N,n[0]=(l*I-c*B+d*D)*N,n[1]=(c*P-a*I-d*A)*N,n[2]=(a*B-l*P+d*b)*N,n[3]=(r*B-i*I-s*D)*N,n[4]=(t*I-r*P+s*A)*N,n[5]=(i*P-t*B-s*b)*N,n[6]=(S*R-g*w+f*y)*N,n[7]=(g*M-x*R-f*T)*N,n[8]=(x*w-S*M+f*v)*N,n):null}class of extends Array{constructor(e=1,t=0,i=0,r=0,s=1,a=0,l=0,c=0,d=1){return super(e,t,i,r,s,a,l,c,d),this}set(e,t,i,r,s,a,l,c,d){return e.length?this.copy(e):(Qh(this,e,t,i,r,s,a,l,c,d),this)}translate(e,t=this){return nf(this,t,e),this}rotate(e,t=this){return rf(this,t,e),this}scale(e,t=this){return sf(this,t,e),this}multiply(e,t){return t?co(this,e,t):co(this,this,e),this}identity(){return ef(this),this}copy(e){return Jh(this,e),this}fromMatrix4(e){return Kh(this,e),this}fromQuaternion(e){return Zh(this,e),this}fromBasis(e,t,i){return this.set(e[0],e[1],e[2],t[0],t[1],t[2],i[0],i[1],i[2]),this}inverse(e=this){return tf(this,e),this}getNormalMatrix(e){return af(this,e),this}}let lf=0,Nl=class extends Yh{constructor(e,{geometry:t,program:i,mode:r=e.TRIANGLES,frustumCulled:s=!0,renderOrder:a=0}={}){super(),e.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=e,this.id=lf++,this.geometry=t,this.program=i,this.mode=r,this.frustumCulled=s,this.renderOrder=a,this.modelViewMatrix=new yr,this.normalMatrix=new of,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(e){return this.beforeRenderCallbacks.push(e),this}onAfterRender(e){return this.afterRenderCallbacks.push(e),this}draw({camera:e}={}){e&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=e.projectionMatrix,this.program.uniforms.cameraPosition.value=e.worldPosition,this.program.uniforms.viewMatrix.value=e.viewMatrix,this.modelViewMatrix.multiply(e.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}));let t=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:t}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}))}},Fl=class extends sh{constructor(e,{attributes:t={}}={}){Object.assign(t,{position:{size:2,data:new Float32Array([-1,-1,3,-1,-1,3])},uv:{size:2,data:new Float32Array([0,0,2,0,0,2])}}),super(e,t)}};const ws=n=>{const e=n.trim().replace(/^#/,""),t=e.length===3?e.replace(/./g,r=>r+r):e,i=/^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(t);return i?[parseInt(i[1],16)/255,parseInt(i[2],16)/255,parseInt(i[3],16)/255]:[1,1,1]},uo=(n,e)=>{const t=ws(e);n.value[0]=t[0],n.value[1]=t[1],n.value[2]=t[2]},cf=`#version 300 es
in vec2 position;

void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,df=`#version 300 es
precision highp float;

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

out vec4 fragColor;

#define MAX_LAYERS 10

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
  float grain = 0.0;
  grain += 0.40 * grainHash(rotated);
  grain += 0.25 * grainHash(rotated * 2.0 + 17.0);
  grain += 0.20 * grainHash(rotated * 4.0 + 47.0);
  grain += 0.10 * grainHash(rotated * 8.0 + 113.0);
  grain += 0.05 * grainHash(rotated * 16.0 + 191.0);
  return grain;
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
  fragColor = vec4(outputColor, 1.0);
}
`,Hr=new WeakMap,uf=({lineColor:n="#140E35",glowColor:e="#3437A0",speed:t=.2,scale:i=2,rotation:r=0,rotationSpeed:s=.25,layers:a=4,waveAmplitude:l=.015,waveFrequency:c=3,waveSpeed:d=.15,layerSpeed:u=.08,twist:p=.1,twistFrequency:h=5,twistSpeed:m=1.2,lineFrequency:x=5,lineSpacing:S=2,lineSharpness:g=16,glowFalloff:f=10,glowIntensity:v=1.6,brightness:T=2,blueBoost:M=1.25,vignette:y=.8,grain:w=.05,lightMode:R=!1,dpr:b=1,fps:A=24,paused:P=!1,className:D=""})=>{const B=q.useRef(null);return q.useEffect(()=>{const I=B.current;if(!I)return;const N=typeof b=="string"?parseFloat(b):b||1,F=new Al({webgl:2,alpha:!0,antialias:!1,dpr:Math.min(Math.max(N,.5),1.5)}),H=F.gl;if(!H)return;H.clearColor(.027,.075,.055,1);const j=H.canvas;j.style.width="100%",j.style.height="100%",j.style.display="block",j.setAttribute("aria-hidden","true"),I.appendChild(j);const te=new Fl(H),V=new wl(H,{vertex:cf,fragment:df,uniforms:{uResolution:{value:new Float32Array([1,1])},uTime:{value:0},uSpeed:{value:t},uScale:{value:i},uRotation:{value:r},uRotationSpeed:{value:s},uLayers:{value:Math.min(Math.max(Math.round(a),1),10)},uWaveAmplitude:{value:l},uWaveFrequency:{value:c},uWaveSpeed:{value:d},uLayerSpeed:{value:u},uTwist:{value:p},uTwistFrequency:{value:h},uTwistSpeed:{value:m},uLineFrequency:{value:x},uLineSpacing:{value:S},uLineSharpness:{value:g},uGlowFalloff:{value:f},uGlowIntensity:{value:v},uBrightness:{value:T},uBlueBoost:{value:M},uVignette:{value:y},uGrain:{value:w},uLightMode:{value:R?1:0},uLineColor:{value:new Float32Array(ws(n))},uGlowColor:{value:new Float32Array(ws(e))}}}),K=new Nl(H,{geometry:te,program:V});let J=0,be=0,pe=performance.now(),qe=0;const Ne=typeof A=="string"?parseFloat(A):A||60;let ze=Math.min(Math.max(Ne,1),120),Y=P,Q=!0,fe=!document.hidden;const ve=window.matchMedia("(prefers-reduced-motion: reduce)"),se=()=>F.render({scene:K}),Ae=()=>{J!==0&&cancelAnimationFrame(J),J=0},je=()=>Q&&fe&&!Y&&!ve.matches,oe=Oe=>{if(J=0,!je())return;const He=Math.min((Oe-pe)/1e3,.1);pe=Oe,be+=He,Oe-qe>=1e3/ze-.5&&(V.uniforms.uTime.value=be,se(),qe=Oe),J=requestAnimationFrame(oe)},Le=()=>{!je()||J!==0||(pe=performance.now(),J=requestAnimationFrame(oe))},Ue=()=>{const Oe=I.getBoundingClientRect(),He=Math.max(1,Math.floor(Oe.width||I.clientWidth||window.innerWidth||360)),L=Math.max(1,Math.min(Math.floor(Oe.height||I.clientHeight||1200),4096));F.setSize(He,L),V.uniforms.uResolution.value[0]=H.drawingBufferWidth,V.uniforms.uResolution.value[1]=H.drawingBufferHeight,se()},Te=()=>{fe=!document.hidden,je()?Le():Ae()},nt=()=>{je()?Le():(Ae(),se())},ot=new ResizeObserver(Ue);ot.observe(I);const pt=new IntersectionObserver(([Oe])=>{Q=Oe.isIntersecting,je()?Le():Ae()},{threshold:0});return pt.observe(I),document.addEventListener("visibilitychange",Te),ve.addEventListener("change",nt),Hr.set(I,{renderer:F,program:V,mesh:K,render:se,setPaused(Oe){Y=Oe,je()?Le():(Ae(),se())},setFps(Oe){ze=Math.min(Math.max(Oe,1),120)}}),Ue(),Le(),()=>{var Oe;Ae(),ot.disconnect(),pt.disconnect(),document.removeEventListener("visibilitychange",Te),ve.removeEventListener("change",nt),Hr.delete(I),j.parentNode===I&&I.removeChild(j),(Oe=H.getExtension("WEBGL_lose_context"))==null||Oe.loseContext()}},[b]),q.useEffect(()=>{const I=B.current;if(!I)return;const N=Hr.get(I);if(!N)return;const F=N.program.uniforms;uo(F.uLineColor,n),uo(F.uGlowColor,e),F.uSpeed.value=t,F.uScale.value=i,F.uRotation.value=r,F.uRotationSpeed.value=s,F.uLayers.value=Math.min(Math.max(Math.round(a),1),10),F.uWaveAmplitude.value=l,F.uWaveFrequency.value=c,F.uWaveSpeed.value=d,F.uLayerSpeed.value=u,F.uTwist.value=p,F.uTwistFrequency.value=h,F.uTwistSpeed.value=m,F.uLineFrequency.value=x,F.uLineSpacing.value=S,F.uLineSharpness.value=g,F.uGlowFalloff.value=f,F.uGlowIntensity.value=v,F.uBrightness.value=T,F.uBlueBoost.value=M,F.uVignette.value=y,F.uGrain.value=w,F.uLightMode.value=R?1:0,N.setFps(A),N.setPaused(P),N.render()},[n,e,t,i,r,s,a,l,c,d,u,p,h,m,x,S,g,f,v,T,M,y,w,R,A,P,b]),o.jsx("div",{ref:B,className:`ghost-fibers-container ${D}`.trim()})};function Er(){const n=new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date);return{date:n.slice(0,10),time:n.slice(11,16)}}function Xn(n){const e=Er(),t=new Date(`${n}T12:00:00`).getDay();if(!n||n<e.date||t===1||Number.isNaN(t))return[];const i=t===0?960:1410,r=[];for(let s=690;s<i;s+=30){const a=`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;(n>e.date||a>e.time)&&r.push(a)}return r}function hf(){const n=new Date(`${Er().date}T12:00:00`);for(let e=0;e<8;e++){const t=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;if(Xn(t).length)return t;n.setDate(n.getDate()+1)}return""}function ho({id:n,type:e,value:t,date:i,onChange:r}){const[s,a]=q.useState(!1),l=wc(),[c,d]=q.useState(()=>new Date(`${Er().date.slice(0,7)}-01T12:00:00`)),u=m=>{r(m),a(!1)},p=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}`,h=new Date(c.getFullYear(),c.getMonth()+1,0).getDate();return o.jsxs("div",{className:"reservation-picker",onKeyDown:m=>{m.key==="Escape"&&a(!1)},onBlur:m=>{m.currentTarget.contains(m.relatedTarget)||a(!1)},children:[o.jsx("button",{id:n,type:"button","aria-expanded":s,"aria-controls":`${n}-options`,onClick:()=>a(!s),className:"reservation-picker-trigger",children:t?e==="date"?t.split("-").reverse().join("/"):t:"Selecione"}),o.jsx(on,{initial:!1,children:s&&o.jsx($e.div,{initial:{height:0,opacity:0},animate:{height:"auto",opacity:1},exit:{height:0,opacity:0},transition:{duration:l?0:.22,ease:"easeOut"},style:{overflow:"hidden"},children:o.jsx("div",{id:`${n}-options`,className:"reservation-picker-options",children:e==="date"?o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"flex items-center justify-between mb-3",children:[o.jsx("button",{type:"button","aria-label":"Mês anterior",disabled:p<=Er().date.slice(0,7),onClick:()=>d(new Date(c.getFullYear(),c.getMonth()-1,1)),children:o.jsx(Yc,{size:18})}),o.jsx("span",{children:c.toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}),o.jsx("button",{type:"button","aria-label":"Próximo mês",onClick:()=>d(new Date(c.getFullYear(),c.getMonth()+1,1)),children:o.jsx(Zc,{size:18})})]}),o.jsxs("div",{className:"grid grid-cols-7 gap-1 text-center",children:[["D","S","T","Q","Q","S","S"].map((m,x)=>o.jsx("span",{className:"text-xs opacity-60",children:m},x)),Array.from({length:c.getDay()},(m,x)=>o.jsx("span",{},`blank-${x}`)),Array.from({length:h},(m,x)=>{const S=`${p}-${String(x+1).padStart(2,"0")}`;return o.jsx("button",{type:"button","aria-label":S.split("-").reverse().join("/"),"aria-pressed":t===S,disabled:!Xn(S).length,onClick:()=>u(S),children:x+1},S)})]})]}):o.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[Xn(i).map(m=>o.jsx("button",{type:"button","aria-pressed":m===t,onClick:()=>u(m),children:m},m)),!Xn(i).length&&o.jsx("p",{className:"col-span-3 text-sm",children:i?"Não há mais horários nesta data. Escolha outra data.":"Selecione primeiro a data da reserva."})]})})},"options")})]})}function ff(){const[n,e]=q.useState(!1),[t,i]=q.useState(!1),r=q.useRef(null);q.useEffect(()=>{const f=v=>{r.current&&!r.current.contains(v.target)&&i(!1)};return document.addEventListener("mousedown",f),()=>document.removeEventListener("mousedown",f)},[]);const s=(()=>{const f=new Date,v=f.getFullYear(),T=String(f.getMonth()+1).padStart(2,"0"),M=String(f.getDate()).padStart(2,"0");return`${v}-${T}-${M}`})(),[a,l]=q.useState({name:"",phone:"",guests:4,date:hf(),time:"",occasion:"Almoço em Família",specialRequests:""}),[c,d]=q.useState(!1),[u,p]=q.useState("");q.useEffect(()=>{e(qn())},[]);const h=["Almoço em Família","Jantar de Casal","Happy Hour de Amigos","Reunião de Negócios / Almoço Executivo","Aniversário","Confraternização / Evento Empresarial","Outro"],m=f=>{const v=f.replace(/\D/g,"").substring(0,11);return v.length<=2?v.length?`(${v}`:"":v.length<=6?`(${v.substring(0,2)}) ${v.substring(2)}`:v.length<=10?`(${v.substring(0,2)}) ${v.substring(2,6)}-${v.substring(6)}`:`(${v.substring(0,2)}) ${v.substring(2,7)}-${v.substring(7,11)}`},x=f=>{const{name:v,value:T}=f.target;let M=T;v==="phone"&&(M=m(T)),v==="date"&&(T&&T<s?p("Aviso: A data da reserva não pode ser anterior ao dia de hoje."):p("")),l(y=>({...y,[v]:v==="guests"?parseInt(M)||2:M}))},S=f=>{l(v=>{const T=v.guests+f;return{...v,guests:T>0?T:1}})},g=f=>{if(f.preventDefault(),!a.name.trim()||!a.phone.trim()||!a.date||!a.time){p("Por favor, preencha todos os campos obrigatórios (Nome, Telefone, Data e Horário).");return}if(!Xn(a.date).includes(a.time)){p("Selecione uma data e um horário futuros dentro do funcionamento do restaurante.");return}p(""),d(!0);let v=`Olá, Bola 7! Gostaria de solicitar uma reserva:

`;v+=`👤 *Nome:* ${a.name}
`,v+=`📞 *Contato:* ${a.phone}
`,v+=`👥 *Nº de Pessoas:* ${a.guests} convidados
`,v+=`📅 *Data:* ${a.date.split("-").reverse().join("/")}
`,v+=`⏰ *Horário:* ${a.time}
`,v+=`🎉 *Ocasião:* ${a.occasion}
`,a.specialRequests.trim()&&(v+=`📝 *Pedidos especiais:* ${a.specialRequests}
`),v+=`
Favor confirmar a disponibilidade de mesa, por favor! Obrigado.`;const T=encodeURIComponent(v);setTimeout(()=>{window.open(`https://wa.me/5518988105644?text=${T}`,"_blank")},1500)};return o.jsxs("section",{id:"happyhour",className:"py-20 lg:py-28 relative isolate bg-[#07130E] text-brand-offwhite transition-colors duration-500 space-y-12 lg:space-y-16 overflow-hidden w-full min-h-full",children:[o.jsxs("div",{className:"pointer-events-none absolute inset-0 w-full h-full z-0 overflow-hidden bg-[#07130E]","aria-hidden":"true",children:[o.jsx("div",{className:"absolute inset-0 w-full h-full bg-[#07130E] pointer-events-none"}),o.jsx("div",{className:"absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,rgba(20,56,39,0.40)_0%,rgba(7,19,14,0.96)_75%)] pointer-events-none"}),o.jsx("div",{className:"absolute inset-0 w-full h-full pointer-events-none",children:o.jsx(uf,{lineColor:"#020904",glowColor:"#735710",speed:.04,scale:1.67,rotation:-141,rotationSpeed:0,layers:9,waveAmplitude:0,waveFrequency:2.45,waveSpeed:-.45,layerSpeed:-.09,twist:.105,twistFrequency:3.5,twistSpeed:1.2,lineFrequency:3.2,lineSpacing:3.3,lineSharpness:2.5,glowFalloff:9.75,glowIntensity:1.55,brightness:1.65,blueBoost:1.25,vignette:1.45,grain:.05,lightMode:!1,dpr:.75,fps:24,paused:!1})}),o.jsx("div",{className:"absolute inset-0 w-full h-full pointer-events-none",style:{background:"radial-gradient(ellipse 75% 65% at 50% 50%, rgba(7, 19, 14, 0.3) 0%, rgba(7, 19, 14, 0.75) 55%, #07130E 95%)"}}),o.jsx("div",{className:"absolute inset-0 w-full h-full pointer-events-none",style:{boxShadow:"inset 0 0 140px 60px #07130E"}}),o.jsx("div",{className:"absolute inset-x-0 top-0 h-16 sm:h-24 pointer-events-none bg-gradient-to-b from-[#07130E] via-[#07130E]/70 to-transparent"}),o.jsx("div",{className:"absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/25 to-transparent opacity-50"}),o.jsx("div",{className:"absolute inset-x-0 bottom-0 h-16 sm:h-24 pointer-events-none bg-gradient-to-t from-[#07130E] via-[#07130E]/70 to-transparent"})]}),o.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-16 items-center",children:[o.jsxs($e.div,{initial:{opacity:0,scale:.95},whileInView:{opacity:1,scale:1},viewport:{once:!1,amount:.18,margin:"-40px 0px -40px 0px"},transition:{duration:.7,ease:"easeOut"},className:"lg:col-span-5 relative",children:[o.jsx("div",{className:"hidden sm:block absolute inset-0 bg-brand-gold/10 rounded-[32px] transform -translate-x-4 -translate-y-4 -z-10"}),o.jsxs("div",{className:"relative bg-[#040C08]/90 backdrop-blur-md rounded-[32px] p-8 border border-[#CDB37F]/20 hover:border-[#F5DE98] hover:shadow-[0_0_30px_rgba(212,175,55,0.35),0_20px_45px_rgba(0,0,0,0.7)] transition-all duration-500 text-center space-y-6 shadow-2xl group",children:[o.jsxs("span",{className:"inline-flex items-center space-x-1.5 bg-brand-gold/20 text-brand-gold text-xs font-bold px-3.5 py-1.5 rounded-full border border-brand-gold/30 shadow-sm",children:[o.jsx(Zd,{size:13,fill:"currentColor"}),o.jsx("span",{children:"O MELHOR CHOPP DE ARAÇATUBA"})]}),o.jsx("div",{className:"relative w-full h-64 sm:h-72 mx-auto mt-4 rounded-2xl overflow-hidden border-2 border-brand-gold/30 group-hover:border-[#F5DE98] shadow-2xl group-hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] transition-all duration-500",children:o.jsx("img",{src:ma,alt:"Chopp Trincando de Gelado Bola 7",loading:"lazy",decoding:"async",className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"})}),o.jsxs("div",{className:"grid grid-cols-2 gap-4 pt-4 border-t border-white/15 text-center",children:[o.jsxs("div",{className:"space-y-1",children:[o.jsx("span",{className:"block text-3xl font-serif font-extrabold text-brand-gold",children:"-2°C"}),o.jsx("span",{className:"text-[10px] tracking-wider text-brand-offwhite/60 uppercase font-sans",children:"Caneca congelada"})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("span",{className:"block text-3xl font-serif font-extrabold text-brand-gold",children:"Colarinho"}),o.jsx("span",{className:"text-[10px] tracking-wider text-brand-offwhite/60 uppercase font-sans",children:"Cremosidade ideal"})]})]})]})]}),o.jsxs("div",{"data-gsap-section":"true",className:"lg:col-span-7 space-y-8",children:[o.jsxs("div",{className:"space-y-3",children:[o.jsx("span",{"data-gsap-subtitle":"true",className:"text-brand-gold text-xs sm:text-sm font-bold tracking-[0.25em] uppercase font-sans block",children:"Tradição de Fim de Tarde"}),o.jsx("h2",{"data-gsap-title":"true",className:"font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15] bg-gradient-to-r from-white via-[#FAF8F5] to-[#EADBBE] bg-clip-text text-transparent drop-shadow-[0_2px_24px_rgba(205,179,127,0.22)]",children:"O melhor Happy Hour de Araçatuba espera por você"})]}),o.jsxs("p",{"data-gsap-content":"true",className:"text-[#DDD5C7] text-base sm:text-lg font-light leading-[1.8] tracking-wide",children:["Trabalho concluído, hora de descontrair. No ",o.jsx("strong",{className:"text-brand-gold font-medium",children:"Bola 7"}),", o happy hour é tratado com a devida solenidade. Nossas canecas de chopp são mantidas em um freezer especial a temperaturas negativas, garantindo aquela camada fina de gelo ao servir."]}),o.jsxs("div",{className:"space-y-5",children:[o.jsx("h4",{className:"font-sans font-bold text-brand-gold text-sm sm:text-base uppercase tracking-wider",children:"Combos Exclusivos de Happy Hour (Terça a Sexta):"}),o.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[o.jsxs("div",{className:"bg-[#040C08]/80 hover:bg-[#040C08] border border-[#CDB37F]/20 hover:border-[#F5DE98] hover:shadow-[0_0_24px_rgba(212,175,55,0.35),0_12px_28px_rgba(0,0,0,0.5)] p-5 rounded-2xl transition-all duration-300 group",children:[o.jsxs("div",{className:"flex justify-between items-start mb-2",children:[o.jsx("span",{className:"font-serif font-bold text-white text-base sm:text-lg tracking-tight group-hover:text-brand-gold transition-colors",children:"Combo Casqueirado Clássico"}),o.jsx("span",{className:"font-serif text-sm font-extrabold text-brand-gold bg-brand-gold/10 px-2.5 py-1 rounded-md shrink-0 ml-2",children:"R$ 139,00"})]}),o.jsx("p",{className:"text-xs text-[#C5BCAD] font-light leading-relaxed mb-4",children:"1 Porção Cupim Casqueirado completo + 2 Canecas de Chopp Pilsen super gelado."}),o.jsxs("a",{href:"https://wa.me/5518988105644?text=Olá! Gostaria de pedir o *Combo Casqueirado Clássico* no Happy Hour Bola 7.",target:"_blank",rel:"noreferrer",className:"inline-flex items-center space-x-1.5 text-xs text-brand-gold hover:text-white font-bold transition-colors",children:[o.jsx("span",{children:"Pedir este Combo"}),o.jsx("span",{children:"→"})]})]}),o.jsxs("div",{className:"bg-[#040C08]/80 hover:bg-[#040C08] border border-[#CDB37F]/20 hover:border-[#F5DE98] hover:shadow-[0_0_24px_rgba(212,175,55,0.35),0_12px_28px_rgba(0,0,0,0.5)] p-5 rounded-2xl transition-all duration-300 group",children:[o.jsxs("div",{className:"flex justify-between items-start mb-2",children:[o.jsx("span",{className:"font-serif font-bold text-white text-base sm:text-lg tracking-tight group-hover:text-brand-gold transition-colors",children:"Dupla do Boteco"}),o.jsx("span",{className:"font-serif text-sm font-extrabold text-brand-gold bg-brand-gold/10 px-2.5 py-1 rounded-md shrink-0 ml-2",children:"R$ 84,90"})]}),o.jsx("p",{className:"text-xs text-[#C5BCAD] font-light leading-relaxed mb-4",children:"1 Mandioca cozida amanteigada + 1 Porção de Pastéis Mistos + 1 Chopp Pilsen cortesia."}),o.jsxs("a",{href:"https://wa.me/5518988105644?text=Olá! Gostaria de pedir o *Combo Dupla do Boteco* no Happy Hour Bola 7.",target:"_blank",rel:"noreferrer",className:"inline-flex items-center space-x-1.5 text-xs text-brand-gold hover:text-white font-bold transition-colors",children:[o.jsx("span",{children:"Pedir este Combo"}),o.jsx("span",{children:"→"})]})]})]})]}),o.jsxs("div",{className:"flex flex-wrap gap-6 pt-4 text-sm font-sans border-t border-white/15 text-brand-offwhite/65",children:[o.jsxs("span",{className:"flex items-center space-x-1.5",children:[o.jsx(Ss,{size:16,className:"text-brand-gold"}),o.jsx("span",{children:"Happy Hour: Ter a Sex das 17h às 20h"})]}),o.jsxs("span",{className:"flex items-center space-x-1.5",children:[o.jsx(zc,{size:16,className:"text-brand-gold"}),o.jsx("span",{children:"Chopp Pilsen, Artesanal e Drinks"})]})]})]})]})}),o.jsx("div",{id:"reserva",className:"pt-4"}),o.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-16 items-center",children:[o.jsxs("div",{"data-gsap-section":"true",className:"lg:col-span-5 space-y-8",children:[o.jsxs("div",{className:"space-y-3",children:[o.jsx("span",{"data-gsap-subtitle":"true",className:"text-brand-gold text-xs sm:text-sm font-bold tracking-[0.25em] uppercase font-sans block",children:"Planeje Sua Visita"}),o.jsx("h2",{"data-gsap-title":"true",className:"font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15] bg-gradient-to-r from-white via-[#FAF8F5] to-[#EADBBE] bg-clip-text text-transparent drop-shadow-[0_2px_24px_rgba(205,179,127,0.22)]",children:"Garantimos a melhor mesa para o seu grupo"})]}),o.jsx("p",{"data-gsap-content":"true",className:"text-[#DDD5C7] text-base sm:text-lg font-light leading-[1.8] tracking-wide",children:"Evite filas e garanta uma experiência impecável. No Bola 7, as reservas são organizadas com carinho para que sua mesa esteja montada exatamente como você planejou."}),o.jsxs("div",{className:"space-y-4",children:[o.jsxs("div",{className:"flex items-start space-x-3",children:[o.jsx("div",{className:"p-2 bg-brand-gold/10 rounded-full text-brand-gold mt-1",children:o.jsx(md,{size:16})}),o.jsxs("div",{children:[o.jsx("h4",{className:"font-sans font-bold text-white text-sm",children:"Comemoração de Aniversário"}),o.jsx("p",{className:"text-xs text-brand-offwhite/70 mt-0.5",children:"Traga seus amigos e ganhe uma sobremesa especial Bola 7 por conta da casa para cantar os parabéns!"})]})]}),o.jsxs("div",{className:"flex items-start space-x-3",children:[o.jsx("div",{className:"p-2 bg-brand-gold/10 rounded-full text-brand-gold mt-1",children:o.jsx(fl,{size:16})}),o.jsxs("div",{children:[o.jsx("h4",{className:"font-sans font-bold text-white text-sm",children:"Estrutura Corporativa"}),o.jsx("p",{className:"text-xs text-brand-offwhite/70 mt-0.5",children:"Salão climatizado amplo, ideal para reuniões, confraternizações empresariais ou fechamento de negócios."})]})]})]})]}),o.jsx("div",{"data-gsap-reveal":"true",className:"lg:col-span-7 relative",children:o.jsx("div",{className:"bg-[#040C08]/95 backdrop-blur-sm rounded-3xl p-6 sm:p-10 border border-[#CDB37F]/30 shadow-2xl relative z-10",children:o.jsx(on,{mode:"wait",children:c?o.jsxs($e.div,{initial:{opacity:0,scale:.95},animate:{opacity:1,scale:1},className:"text-center py-12 space-y-6",children:[o.jsx(td,{size:64,className:"text-brand-gold mx-auto animate-bounce"}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("h3",{className:"font-serif text-2xl font-bold text-white",children:"Solicitação Gerada!"}),o.jsx("p",{className:"text-brand-offwhite/80 text-xs sm:text-sm max-w-md mx-auto",children:"Estamos abrindo o WhatsApp de reservas do Bola 7 para enviar os dados da mesa para o atendimento."})]}),o.jsxs("div",{className:"bg-[#0E1F18] p-5 rounded-2xl text-left max-w-sm mx-auto border border-[#CDB37F]/20 space-y-2.5",children:[o.jsx("p",{className:"text-[11px] uppercase tracking-wider text-brand-offwhite/50 font-bold font-sans",children:"Resumo da Reserva:"}),o.jsxs("p",{className:"text-xs sm:text-sm font-sans text-white",children:["👤 ",o.jsx("strong",{children:"Cliente:"})," ",a.name]}),o.jsxs("p",{className:"text-xs sm:text-sm font-sans text-white",children:["📅 ",o.jsx("strong",{children:"Data:"})," ",a.date.split("-").reverse().join("/")]}),o.jsxs("p",{className:"text-xs sm:text-sm font-sans text-white",children:["⏰ ",o.jsx("strong",{children:"Horário:"})," ",a.time," h"]}),o.jsxs("p",{className:"text-xs sm:text-sm font-sans text-white",children:["👥 ",o.jsx("strong",{children:"Grupo:"})," ",a.guests," pessoas"]}),o.jsxs("p",{className:"text-xs sm:text-sm font-sans text-white",children:["🎉 ",o.jsx("strong",{children:"Ocasião:"})," ",a.occasion]})]}),o.jsx("button",{type:"button",onClick:()=>d(!1),className:"text-xs text-brand-gold hover:text-white font-bold underline cursor-pointer",children:"Fazer Outra Reserva"})]},"booking-success"):o.jsxs($e.form,{initial:{opacity:1},exit:{opacity:0},onSubmit:g,className:"space-y-6",children:[o.jsxs("div",{className:"border-b border-white/10 pb-4",children:[o.jsx("h3",{className:"font-serif text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#FAF8F5] to-[#EBD5A9] bg-clip-text text-transparent",children:"Solicitar Reserva"}),o.jsx("p",{className:"text-xs sm:text-sm text-[#D1C9BE] font-light leading-relaxed mt-1",children:"Preencha as informações abaixo para gerar a solicitação e enviar no WhatsApp."})]}),u&&o.jsxs($e.div,{initial:{opacity:0,y:-8},animate:{opacity:1,y:0},className:"bg-red-950/65 text-red-300 text-xs sm:text-sm p-4 rounded-xl border border-red-800 font-medium flex items-center space-x-2",children:[o.jsx(Qc,{size:18,className:"shrink-0 text-red-400"}),o.jsx("span",{children:u})]}),o.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-6",children:[o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"res_name",className:"block text-xs font-bold text-brand-offwhite/80 uppercase tracking-wider font-sans",children:"Seu Nome Completo *"}),o.jsx("input",{id:"res_name",type:"text",name:"name",required:!0,placeholder:"Ex: João da Silva",value:a.name,onChange:x,className:"w-full bg-[#0E1F18] border border-[#CDB37F]/30 rounded-2xl py-3 px-4 text-xs sm:text-sm text-white focus:outline-none focus:border-brand-gold transition-all"})]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"res_phone",className:"block text-xs font-bold text-brand-offwhite/80 uppercase tracking-wider font-sans",children:"WhatsApp para Contato *"}),o.jsx("input",{id:"res_phone",type:"tel",name:"phone",required:!0,placeholder:"Ex: (18) 99999-7777",value:a.phone,onChange:x,className:"w-full bg-[#0E1F18] border border-[#CDB37F]/30 rounded-2xl py-3 px-4 text-xs sm:text-sm text-white focus:outline-none focus:border-brand-gold transition-all"})]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"res_guests",className:"block text-xs font-bold text-brand-offwhite/80 uppercase tracking-wider font-sans",children:"Número de Convidados"}),o.jsxs("div",{className:"flex items-center space-x-3 bg-[#0E1F18] rounded-2xl p-1.5 border border-[#CDB37F]/30 justify-between",children:[o.jsx("button",{type:"button",onClick:()=>S(-1),className:"w-9 h-9 rounded-xl bg-[#14291F] hover:bg-brand-gold/15 text-brand-gold font-bold text-base flex items-center justify-center transition-colors focus:outline-none cursor-pointer",children:"-"}),o.jsxs("span",{id:"res_guests",className:"font-sans font-bold text-xs sm:text-sm text-white flex items-center space-x-1",children:[o.jsx(nu,{size:14,className:"text-brand-gold mr-1"}),o.jsxs("span",{children:[a.guests," ",a.guests===1?"pessoa":"pessoas"]})]}),o.jsx("button",{type:"button",onClick:()=>S(1),className:"w-9 h-9 rounded-xl bg-[#14291F] hover:bg-brand-gold/15 text-brand-gold font-bold text-base flex items-center justify-center transition-colors focus:outline-none cursor-pointer",children:"+"})]})]}),o.jsxs("div",{className:"space-y-1.5",ref:r,children:[o.jsx("label",{htmlFor:"res_occasion",className:"block text-xs font-bold text-brand-offwhite/80 uppercase tracking-wider font-sans",children:"Ocasião da Visita"}),o.jsx("select",{name:"occasion",value:a.occasion,onChange:x,className:"sr-only",tabIndex:-1,"aria-hidden":"true",children:h.map((f,v)=>o.jsx("option",{value:f,children:f},v))}),o.jsxs("div",{id:"res_occasion",className:"relative",children:[o.jsxs("button",{type:"button",onClick:()=>i(!t),className:"w-full bg-[#0E1F18]/95 backdrop-blur-md border border-[#CDB37F]/40 rounded-2xl py-3 px-4 text-xs sm:text-sm text-white font-sans text-left flex items-center justify-between focus:outline-none focus:border-brand-gold hover:border-brand-gold hover:shadow-[0_0_20px_rgba(205,179,127,0.2)] transition-all cursor-pointer shadow-lg",children:[o.jsx("span",{className:"truncate",children:a.occasion}),o.jsx(ml,{size:16,className:`text-brand-gold transition-transform duration-300 shrink-0 ml-2 ${t?"rotate-180":""}`})]}),t&&o.jsx("div",{className:"absolute z-50 mt-2 w-full bg-[#0B1713] border border-[#CDB37F]/50 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.95)] backdrop-blur-2xl overflow-hidden py-2 animate-in fade-in zoom-in-95 duration-200",children:h.map((f,v)=>{const T=a.occasion===f;return o.jsxs("button",{type:"button",onClick:()=>{l(M=>({...M,occasion:f})),i(!1)},className:`w-full text-left px-4 py-3 text-xs sm:text-sm font-sans flex items-center justify-between transition-all cursor-pointer ${T?"bg-brand-gold/25 text-brand-gold font-bold border-l-3 border-brand-gold pl-3.5":"text-white/90 hover:bg-[#153224] hover:text-brand-gold"}`,children:[o.jsx("span",{children:f}),T&&o.jsx(pl,{size:14,className:"text-brand-gold shrink-0 ml-2"})]},v)})})]})]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"res_date",className:"block text-xs font-bold text-brand-offwhite/80 uppercase tracking-wider font-sans",children:"Data da Reserva *"}),o.jsxs("div",{className:"relative",children:[o.jsx(ho,{id:"res_date",type:"date",date:a.date,value:a.date,onChange:f=>l(v=>({...v,date:f,time:Xn(f).includes(v.time)?v.time:Xn(f)[0]||""}))}),o.jsx(Vc,{size:15,className:"absolute left-3.5 top-3.5 text-brand-offwhite/60 pointer-events-none"})]})]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"res_time",className:"block text-xs font-bold text-brand-offwhite/80 uppercase tracking-wider font-sans",children:"Horário Pretendido *"}),o.jsxs("div",{className:"relative",children:[o.jsx(ho,{id:"res_time",type:"time",date:a.date,value:a.time,onChange:f=>l(v=>({...v,time:f}))}),o.jsx(Ss,{size:15,className:"absolute left-3.5 top-3.5 text-brand-offwhite/60 pointer-events-none"})]})]})]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"res_requests",className:"block text-xs font-bold text-brand-offwhite/80 uppercase tracking-wider font-sans",children:"Observações ou Pedidos Especiais"}),o.jsx("textarea",{id:"res_requests",name:"specialRequests",rows:3,placeholder:"Ex: Gostaria de mesa próxima ao Espaço Kids, ou mesa interna climatizada...",value:a.specialRequests,onChange:x,className:"w-full bg-[#0E1F18] border border-[#CDB37F]/30 rounded-2xl py-3 px-4 text-xs sm:text-sm text-white focus:outline-none focus:border-brand-gold transition-all resize-none"})]}),o.jsxs("button",{type:"submit",className:"w-full btn-metallic-gold text-[#143827] font-bold py-4 rounded-full text-sm tracking-wide transition-all duration-300 hover:shadow-[0_8px_25px_0px_rgba(245,222,152,0.7)] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2 relative overflow-hidden group cursor-pointer",children:[o.jsx("span",{className:"absolute inset-x-0 top-0 h-1/2 w-full bg-gradient-to-b from-white/40 via-white/15 to-transparent pointer-events-none rounded-t-full"}),o.jsx("span",{className:"absolute -inset-y-6 -left-28 w-36 bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none animate-shimmer-sweep"}),o.jsx(Sr,{size:15,className:"text-[#143827] relative z-10"}),o.jsx("span",{className:"relative z-10 font-bold",children:"Solicitar Reserva via WhatsApp"})]})]},"booking-form")})})})]})})]})}const fo=8,pf=n=>{const e=n.replace("#","").padEnd(6,"0"),t=parseInt(e.slice(0,2),16)/255,i=parseInt(e.slice(2,4),16)/255,r=parseInt(e.slice(4,6),16)/255;return[t,i,r]},mf=n=>{const e=(n&&n.length?n:["#CDB37F","#1F4D36","#E5D298"]).slice(0,fo),t=e.length,i=[];for(let s=0;s<fo;s++)i.push(pf(e[Math.min(s,e.length-1)]));const r=[0,0,0];for(let s=0;s<t;s++)r[0]+=i[s][0],r[1]+=i[s][1],r[2]+=i[s][2];return r[0]/=t,r[1]/=t,r[2]/=t,{arr:i,count:t,avg:r}},gf=n=>{switch(n){case"up":return[0,1];case"down":return[0,-1];case"left":return[-1,0];case"right":return[1,0];default:return[0,-1]}},xf=`
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,vf=`
precision highp float;

uniform vec3  iResolution;
uniform vec2  iMouse;
uniform float iTime;

uniform vec3  uColor0;
uniform vec3  uColor1;
uniform vec3  uColor2;
uniform vec3  uColor3;
uniform vec3  uColor4;
uniform vec3  uColor5;
uniform vec3  uColor6;
uniform vec3  uColor7;
uniform int   uColorCount;

uniform vec3  uMouseColor;
uniform vec2  uFlow;
uniform float uSpeed;
uniform float uScale;
uniform float uTurbulence;
uniform float uFluidity;
uniform float uRimWidth;
uniform float uSharpness;
uniform float uShimmer;
uniform float uGlow;
uniform float uOpacity;
uniform float uMouseEnabled;
uniform float uMouseStrength;
uniform float uMouseRadius;

varying vec2 vUv;

#define PI 3.14159265

vec3 palette(float h) {
  int count = uColorCount;
  if (count < 1) count = 1;
  int idx = int(floor(clamp(h, 0.0, 0.999999) * float(count)));
  if (idx <= 0) return uColor0;
  if (idx == 1) return uColor1;
  if (idx == 2) return uColor2;
  if (idx == 3) return uColor3;
  if (idx == 4) return uColor4;
  if (idx == 5) return uColor5;
  if (idx == 6) return uColor6;
  return uColor7;
}

float hash(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float smin(float a, float b, float k) {
  float r = exp2(-a / k) + exp2(-b / k);
  return -k * log2(r);
}

float sinlerp(float a, float b, float w) {
  return mix(a, b, (sin(w * PI - PI / 2.0) + 1.0) / 2.0);
}

float vn(vec2 p, float s, float seed) {
  vec2 cellp = floor(p / s);
  vec2 relp = mod(p, s);
  float g1 = hash(vec3(cellp, seed));
  float g2 = hash(vec3(cellp.x + 1.0, cellp.y, seed));
  float g3 = hash(vec3(cellp.x + 1.0, cellp.y + 1.0, seed));
  float g4 = hash(vec3(cellp.x, cellp.y + 1.0, seed));
  float bx = sinlerp(g1, g2, relp.x / s);
  float tx = sinlerp(g4, g3, relp.x / s);
  return sinlerp(bx, tx, relp.y / s);
}

float dbn(vec2 p, float s, float seed) {
  float o = s / 2.0;
  float n0 = vn(p, s, seed);
  float n1 = vn(p + vec2(o, o), s, seed + 0.1);
  float n2 = vn(p + vec2(-o, o), s, seed + 0.2);
  float n3 = vn(p + vec2(o, -o), s, seed + 0.3);
  float n4 = vn(p + vec2(-o, -o), s, seed + 0.4);
  return (2.0 * n0 + 1.5 * n1 + 1.25 * n2 + 1.125 * n3 + n4) / 7.0;
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  float ref = 700.0 / max(uScale, 0.05);
  vec2 p = fragCoord / iResolution.y * ref;

  float spd = 200.0 * uSpeed;
  float t = iTime;

  vec2 dir = uFlow;
  vec2 perp = vec2(-dir.y, dir.x);

  float distort1 = vn(p + perp * (t * spd), 60.0, 10.0) * 50.0 * uTurbulence;
  float distort2 = vn(p - perp * (t * spd), 120.0, 15.0) * 100.0 * uTurbulence;

  float peaks = dbn(p + distort1 + dir * (t * spd * 0.5), 40.0, 1.0);
  float peaks2 = dbn(p + distort2 - dir * (t * spd * 0.5), 40.0, 0.0);

  float mapeaks = smin(peaks, peaks2, max(uFluidity, 0.001));

  float mGlow = 0.0;
  if (uMouseEnabled > 0.5) {
    vec2 mp = iMouse / iResolution.y * ref;
    float md = length(p - mp) / ref;
    float rr = max(uMouseRadius, 0.02);
    mGlow = exp(-md * md / (rr * rr)) * uMouseStrength;
  }

  float band = (uRimWidth - abs((mapeaks - 0.4) * 2.0)) * 5.0;
  float ltn = clamp(band - vn(p + dir * (t * spd * 0.5), 60.0, 12.0) * uShimmer, 0.0, 1.0);
  ltn = pow(ltn, uSharpness) * uGlow;
  ltn *= clamp(1.0 - mGlow, 0.0, 1.0);

  float h = clamp(0.5 + (peaks - peaks2) * 0.8, 0.0, 1.0);
  vec3 col = palette(h);

  vec3 outc = col * ltn;
  float a = clamp(max(outc.r, max(outc.g, outc.b)), 0.0, 1.0);
  fragColor = vec4(outc, a * uOpacity);
}

void main() {
  vec4 color;
  mainImage(color, vUv * iResolution.xy);
  gl_FragColor = color;
}
`,_f=({className:n,dpr:e,paused:t=!1,colors:i=["#CDB37F","#1F4D36","#E5D298"],speed:r=.1,scale:s=1.6,turbulence:a=1.1,fluidity:l=.1,rimWidth:c=.2,sharpness:d=2.5,shimmer:u=.85,glow:p=2.8,flowDirection:h="down",opacity:m=1,mouseInteraction:x=!1,mouseStrength:S=1,mouseRadius:g=.35,mouseDampening:f=.15,mixBlendMode:v})=>{const T=q.useRef(null),M=q.useRef(null),y=q.useRef(null),w=q.useRef(null),R=q.useRef(null),b=q.useRef(null),A=q.useRef([0,0]),P=q.useRef(0);return q.useEffect(()=>{const D=T.current;if(!D)return;const B=new Al({dpr:e??(typeof window<"u"?Math.min(window.devicePixelRatio||1,1.25):1),alpha:!0,antialias:!0});b.current=B;const I=B.gl,N=I.canvas;I.clearColor(0,0,0,0),N.style.width="100%",N.style.height="100%",N.style.display="block",D.appendChild(N);const{arr:F,count:H,avg:j}=mf(i),te={iResolution:{value:[I.drawingBufferWidth,I.drawingBufferHeight,1]},iMouse:{value:[0,0]},iTime:{value:0},uColor0:{value:F[0]},uColor1:{value:F[1]},uColor2:{value:F[2]},uColor3:{value:F[3]},uColor4:{value:F[4]},uColor5:{value:F[5]},uColor6:{value:F[6]},uColor7:{value:F[7]},uColorCount:{value:H},uMouseColor:{value:j},uFlow:{value:gf(h)},uSpeed:{value:r},uScale:{value:s},uTurbulence:{value:a},uFluidity:{value:l},uRimWidth:{value:c},uSharpness:{value:d},uShimmer:{value:u},uGlow:{value:p},uOpacity:{value:m},uMouseEnabled:{value:x?1:0},uMouseStrength:{value:S},uMouseRadius:{value:g}},V=new wl(I,{vertex:xf,fragment:vf,uniforms:te});y.current=V;const K=new Fl(I);R.current=K;const J=new Nl(I,{geometry:K,program:V});w.current=J;const be=()=>{const ve=D.getBoundingClientRect(),se=Math.max(1,Math.floor(ve.width||D.clientWidth||window.innerWidth||360)),Ae=Math.max(1,Math.min(Math.floor(ve.height||D.clientHeight||1200),4096));B.setSize(se,Ae),te.iResolution.value=[I.drawingBufferWidth,I.drawingBufferHeight,1]};be();const pe=new ResizeObserver(be);pe.observe(D);const qe=ve=>{const se=N.getBoundingClientRect(),Ae=B.dpr||1,je=(ve.clientX-se.left)*Ae,oe=(se.height-(ve.clientY-se.top))*Ae;A.current=[je,oe],f<=0&&(te.iMouse.value[0]=je,te.iMouse.value[1]=oe)};x&&N.addEventListener("pointermove",qe);let Ne=!0;const ze=new IntersectionObserver(([ve])=>{Ne=ve.isIntersecting},{rootMargin:"100px 0px 100px 0px"});ze.observe(D);const Y=1e3/24;let Q=0;const fe=ve=>{if(M.current=requestAnimationFrame(fe),!Ne)return;const se=ve-Q;if(!(se<Y)){if(Q=ve-se%Y,te.iTime.value=ve*.001,f>0){P.current||(P.current=ve);const Ae=(ve-P.current)/1e3;P.current=ve;const je=Math.max(1e-4,f);let oe=1-Math.exp(-Ae/je);oe>1&&(oe=1);const Le=A.current,Ue=te.iMouse.value;Ue[0]+=(Le[0]-Ue[0])*oe,Ue[1]+=(Le[1]-Ue[1])*oe}else P.current=ve;if(!t&&y.current&&w.current)try{B.render({scene:w.current})}catch(Ae){console.error(Ae)}}};return M.current=requestAnimationFrame(fe),()=>{M.current&&cancelAnimationFrame(M.current),x&&N.removeEventListener("pointermove",qe),pe.disconnect(),ze.disconnect(),N.parentElement===D&&D.removeChild(N);const ve=(se,Ae)=>{const je=se&&se[Ae];typeof je=="function"&&je.call(se)};ve(y.current,"remove"),ve(R.current,"remove"),ve(w.current,"remove"),ve(b.current,"destroy"),y.current=null,R.current=null,w.current=null,b.current=null}},[e,t,i,r,s,a,l,c,d,u,p,h,m,x,S,g,f]),o.jsx("div",{ref:T,className:`ferrofluid-container ${n??""}`,style:{...v&&{mixBlendMode:v}}})},bf=["#CDB37F","#1F4D36","#D4BC7B"];function Mf(){var d;const[n,e]=q.useState("all"),[t,i]=q.useState(((d=yi[0])==null?void 0:d.id)||""),[r,s]=q.useState(null),a=q.useRef({x:-1,y:-1}),l=[{id:"all",label:"Todos os Momentos"},{id:"carnes",label:"Grelhados & Cortes"},{id:"porcoes",label:"Porções & Fartura"},{id:"bebidas",label:"Chopp & Drinks"},{id:"ambiente",label:"Nosso Salão"}],c=q.useMemo(()=>n==="all"?yi:yi.filter(u=>u.category===n),[n]);return o.jsxs("section",{id:"galeria",className:"py-20 lg:py-28 relative isolate bg-[#07130E] text-white overflow-hidden space-y-24 lg:space-y-32 w-full min-h-full",children:[o.jsxs("div",{className:"pointer-events-none absolute inset-0 w-full h-full z-0 overflow-hidden bg-[#07130E]","aria-hidden":"true",children:[o.jsx("div",{className:"absolute inset-0 w-full h-full bg-[#07130E] pointer-events-none"}),o.jsx("div",{className:"absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_80%_60%_at_50%_35%,rgba(20,56,39,0.35)_0%,rgba(7,19,14,0.95)_75%)] pointer-events-none"}),o.jsx("div",{className:"absolute inset-0 w-full h-full pointer-events-none",children:o.jsx(_f,{colors:bf,speed:.1,scale:1.6,turbulence:1.1,fluidity:.1,rimWidth:.2,sharpness:2.5,shimmer:.85,glow:2.8,flowDirection:"down",opacity:1,mouseInteraction:!1,mouseStrength:1,mouseRadius:.35,dpr:.75})}),o.jsx("div",{className:"absolute inset-0 w-full h-full pointer-events-none",style:{background:"radial-gradient(ellipse 80% 70% at 50% 50%, rgba(7, 19, 14, 0.3) 0%, rgba(7, 19, 14, 0.75) 55%, #07130E 95%)"}}),o.jsx("div",{className:"absolute inset-0 w-full h-full pointer-events-none",style:{boxShadow:"inset 0 0 140px 60px #07130E"}}),o.jsx("div",{className:"absolute inset-x-0 top-0 h-16 sm:h-24 pointer-events-none bg-gradient-to-b from-[#07130E] via-[#07130E]/70 to-transparent"}),o.jsx("div",{className:"absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/25 to-transparent opacity-50"}),o.jsx("div",{className:"absolute inset-x-0 bottom-0 h-16 sm:h-24 pointer-events-none bg-gradient-to-t from-[#07130E] via-[#07130E]/70 to-transparent"})]}),o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:[o.jsxs("div",{"data-gsap-section":"true",className:"text-center max-w-3xl mx-auto mb-14 space-y-4",children:[o.jsxs("div",{"data-gsap-subtitle":"true",className:"inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#CDB37F]/10 border border-[#CDB37F]/30 mb-1",children:[o.jsx(Wn,{size:13,className:"text-brand-gold"}),o.jsx("span",{className:"text-brand-gold text-xs sm:text-sm font-bold tracking-[0.25em] uppercase font-sans",children:"Galeria Gastronômica & Momentos"})]}),o.jsx("h2",{"data-gsap-title":"true",className:"font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15] bg-gradient-to-r from-white via-[#FAF8F5] to-[#EADBBE] bg-clip-text text-transparent drop-shadow-[0_2px_24px_rgba(205,179,127,0.22)]",children:"Sabor e tradição também se apreciam com os olhos"}),o.jsxs("div",{className:"flex items-center justify-center space-x-3 pt-1",children:[o.jsx("div",{className:"w-12 h-[1px] bg-gradient-to-r from-transparent to-[#CDB37F]/70"}),o.jsx("div",{className:"w-2 h-2 rotate-45 border border-[#CDB37F] bg-[#07130E]"}),o.jsx("div",{className:"w-12 h-[1px] bg-gradient-to-l from-transparent to-[#CDB37F]/70"})]})]}),o.jsx("div",{"data-gsap-reveal":"true",className:"flex flex-wrap gap-2 justify-center mb-10",children:l.map(u=>o.jsx("button",{onClick:()=>{e(u.id);const p=u.id==="all"?yi:yi.filter(h=>h.category===u.id);p.length>0&&i(p[0].id)},className:`px-4 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${n===u.id?"bg-brand-gold text-[#0B1E15] shadow-lg font-bold":"bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10"}`,children:u.label},u.id))}),o.jsx("div",{"data-gsap-reveal":"true",className:"hidden md:flex gap-3 h-[480px] rounded-3xl overflow-hidden p-2 bg-[#081710]/80 backdrop-blur-md border border-[#CDB37F]/25 shadow-2xl",children:c.map(u=>{const p=t===u.id;return o.jsxs($e.div,{onClick:()=>i(u.id),onPointerMove:h=>{if(h.pointerType!=="mouse")return;const m=a.current;h.clientX===m.x&&h.clientY===m.y||(a.current={x:h.clientX,y:h.clientY},i(u.id))},className:`relative min-w-0 basis-0 rounded-2xl overflow-hidden cursor-pointer transition-[flex-grow,opacity] duration-500 ease-out motion-reduce:transition-none flex-shrink ${p?"grow-[4] shadow-2xl opacity-100":"grow opacity-70 hover:opacity-90"}`,children:[o.jsx("img",{src:u.url,alt:u.title,loading:"lazy",decoding:"async",className:"absolute inset-0 w-full h-full object-cover brightness-[0.88]",referrerPolicy:"no-referrer"}),o.jsx("div",{className:`absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-300 ${p?"opacity-90":"opacity-60"}`}),p?o.jsxs("div",{className:"absolute inset-0 p-6 flex flex-col justify-between z-10",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:"bg-brand-gold/90 backdrop-blur-md text-[#0B1E15] text-[10px] sm:text-xs uppercase font-bold tracking-widest px-3 py-1 rounded-full",children:u.category}),o.jsx("button",{onClick:h=>{h.stopPropagation(),s(u.url)},className:"p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-brand-gold hover:text-[#0B1E15] transition-colors shadow-lg cursor-pointer",title:"Ampliar Foto",children:o.jsx(Rd,{size:16})})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("h4",{className:"font-serif text-2xl font-bold text-white drop-shadow-md",children:u.title}),o.jsx("p",{className:"text-white/80 text-xs sm:text-sm font-sans max-w-sm drop-shadow",children:"Capturado nos momentos autênticos do Restaurante Bola 7."})]})]}):o.jsx("div",{className:"absolute inset-0 p-4 flex flex-col justify-end items-center z-10",children:o.jsx("span",{className:"[writing-mode:vertical-rl] rotate-180 font-sans font-bold text-xs uppercase tracking-widest text-white/80 whitespace-nowrap",children:u.title})})]},u.id)})}),o.jsx("div",{"data-gsap-reveal":"true",className:"md:hidden space-y-4",children:c.map(u=>{const p=t===u.id;return o.jsxs($e.div,{onClick:()=>i(p?"":u.id),className:`relative rounded-2xl overflow-hidden border border-[#CDB37F]/20 shadow-lg cursor-pointer transition-[height] duration-300 ease-out motion-reduce:transition-none ${p?"h-72":"h-24"}`,children:[o.jsx("img",{src:u.url,alt:u.title,loading:"lazy",decoding:"async",className:"w-full h-full object-cover filter brightness-[0.85]",referrerPolicy:"no-referrer"}),o.jsxs("div",{className:"absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-between p-4",children:[o.jsxs("div",{className:"flex justify-between items-center",children:[o.jsx("span",{className:"text-[10px] uppercase font-bold tracking-wider text-brand-gold",children:u.category}),p&&o.jsx("button",{onClick:h=>{h.stopPropagation(),s(u.url)},className:"p-1.5 bg-white/20 rounded-full text-white",children:o.jsx(dd,{size:14})})]}),o.jsx("h4",{className:"font-serif text-lg font-bold text-white",children:u.title})]})]},u.id)})})]}),o.jsx("div",{id:"sobre",className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4",children:o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-16 items-center",children:[o.jsxs("div",{"data-about-text":"true",className:"lg:col-span-7 space-y-8",children:[o.jsxs("div",{className:"space-y-3",children:[o.jsxs("div",{className:"inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#CDB37F]/10 border border-[#CDB37F]/40 mb-1",children:[o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-brand-gold"}),o.jsx("span",{className:"text-brand-gold text-xs sm:text-sm font-bold tracking-[0.25em] uppercase font-sans",children:"Nossa História e Tradição"}),o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-brand-gold"})]}),o.jsx("h2",{className:"font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15] bg-gradient-to-r from-white via-[#FAF8F5] to-[#EADBBE] bg-clip-text text-transparent drop-shadow-[0_2px_24px_rgba(205,179,127,0.22)]",children:"Sabor consagrado que faz parte da família de Araçatuba"}),o.jsxs("div",{className:"flex items-center space-x-3 pt-1",children:[o.jsx("div",{className:"w-12 h-[1px] bg-gradient-to-r from-transparent to-brand-gold/60"}),o.jsx("div",{className:"w-2 h-2 rotate-45 border border-brand-gold bg-[#07130E]"}),o.jsx("div",{className:"w-12 h-[1px] bg-gradient-to-l from-transparent to-brand-gold/60"})]})]}),o.jsxs("div",{className:"space-y-6 text-[#DDD5C7] text-base sm:text-lg font-sans font-light leading-[1.8] tracking-wide",children:[o.jsxs("p",{children:["O ",o.jsx("strong",{className:"text-white font-medium",children:"Restaurante Bola 7"})," nasceu do desejo simples e poderoso de servir a melhor comida da nossa região, em um ambiente onde cada cliente se sente em casa. Com o passar dos anos, nos tornamos mais que um restaurante: somos um ponto de encontro tradicional para famílias, amigos e confraternizações."]}),o.jsxs("p",{children:["Nossa fama foi conquistada prato a prato. O segredo? Respeito absoluto pelos ingredientes, porções sempre fartas e generosas, e técnicas de churrasco aperfeiçoadas ao longo de gerações. O nosso consagrado ",o.jsx("strong",{className:"text-brand-gold font-medium",children:"Cupim Casqueirado"})," e o icônico ",o.jsx("strong",{className:"text-brand-gold font-medium",children:"Frango na Brasa"})," são a materialização dessa paixão culinária."]})]})]}),o.jsxs("div",{"data-about-visual":"true",className:"lg:col-span-5 relative mt-10 lg:mt-0",children:[o.jsx("div",{className:"absolute inset-0 bg-[#CDB37F]/10 rounded-[32px] transform translate-x-6 translate-y-6 -z-10"}),o.jsxs("div",{className:"relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#CDB37F]/40 bg-[#0B1A13]",children:[o.jsx("img",{src:bl,alt:"Nosso salão do Restaurante Bola 7",loading:"lazy",decoding:"async",className:"w-full h-[400px] object-cover"}),o.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"}),o.jsxs("div",{className:"absolute top-6 left-6 text-left text-white z-10 bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 shadow-lg pointer-events-none",children:[o.jsx("p",{className:"text-[10px] sm:text-xs font-semibold tracking-wider text-brand-gold uppercase",children:"Nosso Ambiente"}),o.jsx("p",{className:"font-serif text-xs sm:text-sm font-bold",children:"Amplo, climatizado e confortável"})]})]})]})]})}),o.jsx(on,{children:r&&o.jsxs($e.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:()=>s(null),className:"fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 cursor-zoom-out backdrop-blur-md",children:[o.jsxs("button",{onClick:()=>s(null),className:"absolute top-6 right-6 text-white hover:text-brand-gold text-sm font-sans font-bold flex items-center space-x-1 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer",children:[o.jsx(vi,{size:18}),o.jsx("span",{children:"Fechar"})]}),o.jsx($e.img,{initial:{scale:.92},animate:{scale:1},exit:{scale:.92},src:r,alt:"Visualização ampliada do prato Bola 7",className:"max-w-full max-h-[85vh] rounded-2xl object-contain border border-brand-gold/30 shadow-2xl",referrerPolicy:"no-referrer"})]})})]})}function Sf({text:n,delay:e=.05,className:t="",animateBy:i="words",direction:r="top"}){const s=i==="words"?n.split(" "):n.split(""),a={hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:e}}},l={hidden:{filter:"blur(8px)",opacity:0,y:r==="top"?-12:12},visible:{filter:"blur(0px)",opacity:1,y:0,transition:{duration:.55,ease:"easeOut"}}};return o.jsx($e.span,{variants:a,initial:"hidden",whileInView:"visible",viewport:{once:!0,margin:"-40px"},className:`inline-flex flex-wrap ${t}`,children:s.map((c,d)=>o.jsxs($e.span,{variants:l,className:"inline-block",children:[c,i==="words"&&d<s.length-1&&" "]},d))})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ga="186",yf=0,po=1,Ef=2,gr=1,wf=2,Fi=3,$n=0,Pt=1,vn=2,bn=0,Li=1,mo=2,go=3,xo=4,Af=5,pi=100,Tf=101,Cf=102,Rf=103,Nf=104,Ff=200,Df=201,Pf=202,Lf=203,Dl=204,Pl=205,If=206,Uf=207,Bf=208,Of=209,kf=210,zf=211,Gf=212,Hf=213,Vf=214,As=0,Ts=1,Cs=2,Ui=3,Rs=4,Ns=5,Fs=6,Ds=7,Ll=0,jf=1,Wf=2,ln=0,Il=1,Ul=2,Bl=3,Ol=4,kl=5,zl=6,Gl=7,Hl=300,Yn=301,_i=302,Vr=303,jr=304,Dr=306,Ps=1e3,_n=1001,Ls=1002,Et=1003,Xf=1004,Xi=1005,Ct=1006,Wr=1007,Vn=1008,zt=1009,Vl=1010,jl=1011,Bi=1012,xa=1013,cn=1014,sn=1015,dn=1016,va=1017,_a=1018,Oi=1020,Wl=35902,Xl=35899,ql=1021,$l=1022,$t=1023,En=1026,jn=1027,Yl=1028,ba=1029,Kn=1030,Ma=1031,Sa=1033,xr=33776,vr=33777,_r=33778,br=33779,Is=35840,Us=35841,Bs=35842,Os=35843,ks=36196,zs=37492,Gs=37496,Hs=37488,Vs=37489,wr=37490,js=37491,Ws=37808,Xs=37809,qs=37810,$s=37811,Ys=37812,Ks=37813,Zs=37814,Js=37815,Qs=37816,ea=37817,ta=37818,na=37819,ia=37820,ra=37821,sa=36492,aa=36494,oa=36495,la=36283,ca=36284,Ar=36285,da=36286,qf=3200,vo=0,$f=1,Un="",kt="srgb",Tr="srgb-linear",Cr="linear",at="srgb",Xr=7680,Yf=519,Kf=512,Zf=513,Jf=514,ya=515,Qf=516,ep=517,Ea=518,tp=519,np=35044,_o="300 es",an=2e3,Rr=2001;function ip(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rp(){const n=Nr("canvas");return n.style.display="block",n}const bo={};function Mo(...n){const e="THREE."+n.shift();console.log(e,...n)}function Kl(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=Kl(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=Kl(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function gi(...n){const e=n.join(" ");e in bo||(bo[e]=!0,ke(...n))}function sp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const ap={[As]:Ts,[Cs]:Fs,[Rs]:Ds,[Ui]:Ns,[Ts]:As,[Fs]:Cs,[Ds]:Rs,[Ns]:Ui};class Jn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qr=Math.PI/180,ua=180/Math.PI;function zi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function op(n,e){return(n%e+e)%e}function $r(n,e,t){return(1-t)*n+t*e}function Ei(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Ca=class Ca{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ca.prototype.isVector2=!0;let tt=Ca;class Mi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,l){let c=i[r+0],d=i[r+1],u=i[r+2],p=i[r+3],h=s[a+0],m=s[a+1],x=s[a+2],S=s[a+3];if(p!==S||c!==h||d!==m||u!==x){let g=c*h+d*m+u*x+p*S;g<0&&(h=-h,m=-m,x=-x,S=-S,g=-g);let f=1-l;if(g<.9995){const v=Math.acos(g),T=Math.sin(v);f=Math.sin(f*v)/T,l=Math.sin(l*v)/T,c=c*f+h*l,d=d*f+m*l,u=u*f+x*l,p=p*f+S*l}else{c=c*f+h*l,d=d*f+m*l,u=u*f+x*l,p=p*f+S*l;const v=1/Math.sqrt(c*c+d*d+u*u+p*p);c*=v,d*=v,u*=v,p*=v}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,a){const l=i[r],c=i[r+1],d=i[r+2],u=i[r+3],p=s[a],h=s[a+1],m=s[a+2],x=s[a+3];return e[t]=l*x+u*p+c*m-d*h,e[t+1]=c*x+u*h+d*p-l*m,e[t+2]=d*x+u*m+l*h-c*p,e[t+3]=u*x-l*p-c*h-d*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,d=l(i/2),u=l(r/2),p=l(s/2),h=c(i/2),m=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=h*u*p+d*m*x,this._y=d*m*p-h*u*x,this._z=d*u*x+h*m*p,this._w=d*u*p-h*m*x;break;case"YXZ":this._x=h*u*p+d*m*x,this._y=d*m*p-h*u*x,this._z=d*u*x-h*m*p,this._w=d*u*p+h*m*x;break;case"ZXY":this._x=h*u*p-d*m*x,this._y=d*m*p+h*u*x,this._z=d*u*x+h*m*p,this._w=d*u*p-h*m*x;break;case"ZYX":this._x=h*u*p-d*m*x,this._y=d*m*p+h*u*x,this._z=d*u*x-h*m*p,this._w=d*u*p+h*m*x;break;case"YZX":this._x=h*u*p+d*m*x,this._y=d*m*p+h*u*x,this._z=d*u*x-h*m*p,this._w=d*u*p-h*m*x;break;case"XZY":this._x=h*u*p-d*m*x,this._y=d*m*p-h*u*x,this._z=d*u*x+h*m*p,this._w=d*u*p+h*m*x;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],l=t[5],c=t[9],d=t[2],u=t[6],p=t[10],h=i+l+p;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-d)*m,this._z=(a-r)*m}else if(i>l&&i>p){const m=2*Math.sqrt(1+i-l-p);this._w=(u-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+d)/m}else if(l>p){const m=2*Math.sqrt(1+l-i-p);this._w=(s-d)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+p-i-l);this._w=(a-r)/m,this._x=(s+d)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,l=t._x,c=t._y,d=t._z,u=t._w;return this._x=i*u+a*l+r*d-s*c,this._y=r*u+a*c+s*l-i*d,this._z=s*u+a*d+i*c-r*l,this._w=a*u-i*l-r*c-s*d,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,r=-r,s=-s,a=-a,l=-l);let c=1-t;if(l<.9995){const d=Math.acos(l),u=Math.sin(d);c=Math.sin(c*d)/u,t=Math.sin(t*d)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ra=class Ra{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(So.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(So.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,l=e.z,c=e.w,d=2*(a*r-l*i),u=2*(l*t-s*r),p=2*(s*i-a*t);return this.x=t+c*d+a*p-l*u,this.y=i+c*u+l*d-s*p,this.z=r+c*p+s*u-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*a-i*c,this.z=i*l-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yr.copy(this).projectOnVector(e),this.sub(Yr)}reflect(e){return this.sub(Yr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ra.prototype.isVector3=!0;let X=Ra;const Yr=new X,So=new Mi,Na=class Na{constructor(e,t,i,r,s,a,l,c,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,l,c,d)}set(e,t,i,r,s,a,l,c,d){const u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],l=i[3],c=i[6],d=i[1],u=i[4],p=i[7],h=i[2],m=i[5],x=i[8],S=r[0],g=r[3],f=r[6],v=r[1],T=r[4],M=r[7],y=r[2],w=r[5],R=r[8];return s[0]=a*S+l*v+c*y,s[3]=a*g+l*T+c*w,s[6]=a*f+l*M+c*R,s[1]=d*S+u*v+p*y,s[4]=d*g+u*T+p*w,s[7]=d*f+u*M+p*R,s[2]=h*S+m*v+x*y,s[5]=h*g+m*T+x*w,s[8]=h*f+m*M+x*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8];return t*a*u-t*l*d-i*s*u+i*l*c+r*s*d-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],p=u*a-l*d,h=l*c-u*s,m=d*s-a*c,x=t*p+i*h+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/x;return e[0]=p*S,e[1]=(r*d-u*i)*S,e[2]=(l*i-r*a)*S,e[3]=h*S,e[4]=(u*t-r*c)*S,e[5]=(r*s-l*t)*S,e[6]=m*S,e[7]=(i*c-d*t)*S,e[8]=(a*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,l){const c=Math.cos(s),d=Math.sin(s);return this.set(i*c,i*d,-i*(c*a+d*l)+a+e,-r*d,r*c,-r*(-d*a+c*l)+l+t,0,0,1),this}scale(e,t){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kr.makeScale(e,t)),this}rotate(e){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kr.makeRotation(-e)),this}translate(e,t){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Na.prototype.isMatrix3=!0;let Ge=Na;const Kr=new Ge,yo=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eo=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){const n={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(r.r=Mn(r.r),r.g=Mn(r.g),r.b=Mn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(r.r=xi(r.r),r.g=xi(r.g),r.b=xi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Un?Cr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return gi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return gi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Tr]:{primaries:e,whitePoint:i,transfer:Cr,toXYZ:yo,fromXYZ:Eo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:yo,fromXYZ:Eo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),n}const Ke=lp();function Mn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ti;class cp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ti===void 0&&(ti=Nr("canvas")),ti.width=e.width,ti.height=e.height;const r=ti.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ti}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Nr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Mn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mn(t[i]/255)*255):t[i]=Mn(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dp=0;class wa{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(Zr(r[a].image)):s.push(Zr(r[a]))}else s=Zr(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Zr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let up=0;const Jr=new X;class Ft extends Jn{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,i=_n,r=_n,s=Ct,a=Vn,l=$t,c=zt,d=Ft.DEFAULT_ANISOTROPY,u=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=zi(),this.name="",this.source=new wa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Jr).x}get height(){return this.source.getSize(Jr).y}get depth(){return this.source.getSize(Jr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ps:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Ls:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ps:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Ls:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Hl;Ft.DEFAULT_ANISOTROPY=1;const Fa=class Fa{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,d=c[0],u=c[4],p=c[8],h=c[1],m=c[5],x=c[9],S=c[2],g=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(p-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+S)<.1&&Math.abs(x+g)<.1&&Math.abs(d+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(d+1)/2,M=(m+1)/2,y=(f+1)/2,w=(u+h)/4,R=(p+S)/4,b=(x+g)/4;return T>M&&T>y?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=w/i,s=R/i):M>y?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=b/r):y<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),i=R/s,r=b/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-x)*(g-x)+(p-S)*(p-S)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(p-S)/v,this.z=(h-u)/v,this.w=Math.acos((d+m+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fa.prototype.isVector4=!0;let gt=Fa;class hp extends Jn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},s=new Ft(r),a=i.count;for(let l=0;l<a;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new wa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yt extends hp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Zl extends Ft{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fp extends Ft{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Fr=class Fr{constructor(e,t,i,r,s,a,l,c,d,u,p,h,m,x,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,l,c,d,u,p,h,m,x,S,g)}set(e,t,i,r,s,a,l,c,d,u,p,h,m,x,S,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=l,f[13]=c,f[2]=d,f[6]=u,f[10]=p,f[14]=h,f[3]=m,f[7]=x,f[11]=S,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ni.setFromMatrixColumn(e,0).length(),s=1/ni.setFromMatrixColumn(e,1).length(),a=1/ni.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const h=a*u,m=a*p,x=l*u,S=l*p;t[0]=c*u,t[4]=-c*p,t[8]=d,t[1]=m+x*d,t[5]=h-S*d,t[9]=-l*c,t[2]=S-h*d,t[6]=x+m*d,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,m=c*p,x=d*u,S=d*p;t[0]=h+S*l,t[4]=x*l-m,t[8]=a*d,t[1]=a*p,t[5]=a*u,t[9]=-l,t[2]=m*l-x,t[6]=S+h*l,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,m=c*p,x=d*u,S=d*p;t[0]=h-S*l,t[4]=-a*p,t[8]=x+m*l,t[1]=m+x*l,t[5]=a*u,t[9]=S-h*l,t[2]=-a*d,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,m=a*p,x=l*u,S=l*p;t[0]=c*u,t[4]=x*d-m,t[8]=h*d+S,t[1]=c*p,t[5]=S*d+h,t[9]=m*d-x,t[2]=-d,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,m=a*d,x=l*c,S=l*d;t[0]=c*u,t[4]=S-h*p,t[8]=x*p+m,t[1]=p,t[5]=a*u,t[9]=-l*u,t[2]=-d*u,t[6]=m*p+x,t[10]=h-S*p}else if(e.order==="XZY"){const h=a*c,m=a*d,x=l*c,S=l*d;t[0]=c*u,t[4]=-p,t[8]=d*u,t[1]=h*p+S,t[5]=a*u,t[9]=m*p-x,t[2]=x*p-m,t[6]=l*u,t[10]=S*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pp,e,mp)}lookAt(e,t,i){const r=this.elements;return Lt.subVectors(e,t),Lt.lengthSq()===0&&(Lt.z=1),Lt.normalize(),Nn.crossVectors(i,Lt),Nn.lengthSq()===0&&(Math.abs(i.z)===1?Lt.x+=1e-4:Lt.z+=1e-4,Lt.normalize(),Nn.crossVectors(i,Lt)),Nn.normalize(),qi.crossVectors(Lt,Nn),r[0]=Nn.x,r[4]=qi.x,r[8]=Lt.x,r[1]=Nn.y,r[5]=qi.y,r[9]=Lt.y,r[2]=Nn.z,r[6]=qi.z,r[10]=Lt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],l=i[4],c=i[8],d=i[12],u=i[1],p=i[5],h=i[9],m=i[13],x=i[2],S=i[6],g=i[10],f=i[14],v=i[3],T=i[7],M=i[11],y=i[15],w=r[0],R=r[4],b=r[8],A=r[12],P=r[1],D=r[5],B=r[9],I=r[13],N=r[2],F=r[6],H=r[10],j=r[14],te=r[3],V=r[7],K=r[11],J=r[15];return s[0]=a*w+l*P+c*N+d*te,s[4]=a*R+l*D+c*F+d*V,s[8]=a*b+l*B+c*H+d*K,s[12]=a*A+l*I+c*j+d*J,s[1]=u*w+p*P+h*N+m*te,s[5]=u*R+p*D+h*F+m*V,s[9]=u*b+p*B+h*H+m*K,s[13]=u*A+p*I+h*j+m*J,s[2]=x*w+S*P+g*N+f*te,s[6]=x*R+S*D+g*F+f*V,s[10]=x*b+S*B+g*H+f*K,s[14]=x*A+S*I+g*j+f*J,s[3]=v*w+T*P+M*N+y*te,s[7]=v*R+T*D+M*F+y*V,s[11]=v*b+T*B+M*H+y*K,s[15]=v*A+T*I+M*j+y*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],l=e[5],c=e[9],d=e[13],u=e[2],p=e[6],h=e[10],m=e[14],x=e[3],S=e[7],g=e[11],f=e[15],v=c*m-d*h,T=l*m-d*p,M=l*h-c*p,y=a*m-d*u,w=a*h-c*u,R=a*p-l*u;return t*(S*v-g*T+f*M)-i*(x*v-g*y+f*w)+r*(x*T-S*y+f*R)-s*(x*M-S*w+g*R)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],l=e[9],c=e[2],d=e[6],u=e[10];return t*(a*u-l*d)-i*(s*u-l*c)+r*(s*d-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],p=e[9],h=e[10],m=e[11],x=e[12],S=e[13],g=e[14],f=e[15],v=t*l-i*a,T=t*c-r*a,M=t*d-s*a,y=i*c-r*l,w=i*d-s*l,R=r*d-s*c,b=u*S-p*x,A=u*g-h*x,P=u*f-m*x,D=p*g-h*S,B=p*f-m*S,I=h*f-m*g,N=v*I-T*B+M*D+y*P-w*A+R*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/N;return e[0]=(l*I-c*B+d*D)*F,e[1]=(r*B-i*I-s*D)*F,e[2]=(S*R-g*w+f*y)*F,e[3]=(h*w-p*R-m*y)*F,e[4]=(c*P-a*I-d*A)*F,e[5]=(t*I-r*P+s*A)*F,e[6]=(g*M-x*R-f*T)*F,e[7]=(u*R-h*M+m*T)*F,e[8]=(a*B-l*P+d*b)*F,e[9]=(i*P-t*B-s*b)*F,e[10]=(x*w-S*M+f*v)*F,e[11]=(p*M-u*w-m*v)*F,e[12]=(l*A-a*D-c*b)*F,e[13]=(t*D-i*A+r*b)*F,e[14]=(S*T-x*y-g*v)*F,e[15]=(u*y-p*T+h*v)*F,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,l=e.y,c=e.z,d=s*a,u=s*l;return this.set(d*a+i,d*l-r*c,d*c+r*l,0,d*l+r*c,u*l+i,u*c-r*a,0,d*c-r*l,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,l=t._z,c=t._w,d=s+s,u=a+a,p=l+l,h=s*d,m=s*u,x=s*p,S=a*u,g=a*p,f=l*p,v=c*d,T=c*u,M=c*p,y=i.x,w=i.y,R=i.z;return r[0]=(1-(S+f))*y,r[1]=(m+M)*y,r[2]=(x-T)*y,r[3]=0,r[4]=(m-M)*w,r[5]=(1-(h+f))*w,r[6]=(g+v)*w,r[7]=0,r[8]=(x+T)*R,r[9]=(g-v)*R,r[10]=(1-(h+S))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ni.set(r[0],r[1],r[2]).length();const l=ni.set(r[4],r[5],r[6]).length(),c=ni.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ht.copy(this);const d=1/a,u=1/l,p=1/c;return Ht.elements[0]*=d,Ht.elements[1]*=d,Ht.elements[2]*=d,Ht.elements[4]*=u,Ht.elements[5]*=u,Ht.elements[6]*=u,Ht.elements[8]*=p,Ht.elements[9]*=p,Ht.elements[10]*=p,t.setFromRotationMatrix(Ht),i.x=a,i.y=l,i.z=c,this}makePerspective(e,t,i,r,s,a,l=an,c=!1){const d=this.elements,u=2*s/(t-e),p=2*s/(i-r),h=(t+e)/(t-e),m=(i+r)/(i-r);let x,S;if(c)x=s/(a-s),S=a*s/(a-s);else if(l===an)x=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(l===Rr)x=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return d[0]=u,d[4]=0,d[8]=h,d[12]=0,d[1]=0,d[5]=p,d[9]=m,d[13]=0,d[2]=0,d[6]=0,d[10]=x,d[14]=S,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,i,r,s,a,l=an,c=!1){const d=this.elements,u=2/(t-e),p=2/(i-r),h=-(t+e)/(t-e),m=-(i+r)/(i-r);let x,S;if(c)x=1/(a-s),S=a/(a-s);else if(l===an)x=-2/(a-s),S=-(a+s)/(a-s);else if(l===Rr)x=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return d[0]=u,d[4]=0,d[8]=0,d[12]=h,d[1]=0,d[5]=p,d[9]=0,d[13]=m,d[2]=0,d[6]=0,d[10]=x,d[14]=S,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Fr.prototype.isMatrix4=!0;let bt=Fr;const ni=new X,Ht=new bt,pp=new X(0,0,0),mp=new X(1,1,1),Nn=new X,qi=new X,Lt=new X,wo=new bt,Ao=new Mi;class Zn{constructor(e=0,t=0,i=0,r=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],l=r[8],c=r[1],d=r[5],u=r[9],p=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ze(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,d),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ao.setFromEuler(this),this.setFromQuaternion(Ao,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class Jl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gp=0;const To=new X,ii=new Mi,hn=new bt,$i=new X,wi=new X,xp=new X,vp=new Mi,Co=new X(1,0,0),Ro=new X(0,1,0),No=new X(0,0,1),Fo={type:"added"},_p={type:"removed"},ri={type:"childadded",child:null},Qr={type:"childremoved",child:null};class Ut extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ut.DEFAULT_UP.clone();const e=new X,t=new Zn,i=new Mi,r=new X(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new Ge}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(Co,e)}rotateY(e){return this.rotateOnAxis(Ro,e)}rotateZ(e){return this.rotateOnAxis(No,e)}translateOnAxis(e,t){return To.copy(e).applyQuaternion(this.quaternion),this.position.add(To.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Co,e)}translateY(e){return this.translateOnAxis(Ro,e)}translateZ(e){return this.translateOnAxis(No,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$i.copy(e):$i.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(wi,$i,this.up):hn.lookAt($i,wi,this.up),this.quaternion.setFromRotationMatrix(hn),r&&(hn.extractRotation(r.matrixWorld),ii.setFromRotationMatrix(hn),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fo),ri.child=e,this.dispatchEvent(ri),ri.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_p),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fo),ri.child=e,this.dispatchEvent(ri),ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wi,e,xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wi,vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){const p=c[d];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,d=this.material.length;c<d;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){const l=a(e.geometries),c=a(e.materials),d=a(e.textures),u=a(e.images),p=a(e.shapes),h=a(e.skeletons),m=a(e.animations),x=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(l){const c=[];for(const d in l){const u=l[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ut.DEFAULT_UP=new X(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Yi extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bp={type:"move"};class es{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const l=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(const S of e.hand.values()){const g=t.getJointPose(S,i),f=this._getHandJoint(d,S);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const u=d.joints["index-finger-tip"],p=d.joints["thumb-tip"],h=u.position.distanceTo(p.position),m=.02,x=.005;d.inputState.pinching&&h>m+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&h<=m-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Yi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function ts(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ke.workingColorSpace){if(e=op(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ts(a,s,e+1/3),this.g=ts(a,s,e),this.b=ts(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t=kt){function i(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const i=Ql[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}copyLinearToSRGB(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return Ke.workingToColorSpace(Tt.copy(this),e),Math.round(Ze(Tt.r*255,0,255))*65536+Math.round(Ze(Tt.g*255,0,255))*256+Math.round(Ze(Tt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Tt.copy(this),t);const i=Tt.r,r=Tt.g,s=Tt.b,a=Math.max(i,r,s),l=Math.min(i,r,s);let c,d;const u=(l+a)/2;if(l===a)c=0,d=0;else{const p=a-l;switch(d=u<=.5?p/(a+l):p/(2-a-l),a){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=kt){Ke.workingToColorSpace(Tt.copy(this),e);const t=Tt.r,i=Tt.g,r=Tt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Ki);const i=$r(Fn.h,Ki.h,t),r=$r(Fn.s,Ki.s,t),s=$r(Fn.l,Ki.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tt=new et;et.NAMES=Ql;class Mp extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Vt=new X,fn=new X,ns=new X,pn=new X,si=new X,ai=new X,Do=new X,is=new X,rs=new X,ss=new X,as=new gt,os=new gt,ls=new gt;class Xt{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Vt.subVectors(e,t),r.cross(Vt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Vt.subVectors(r,t),fn.subVectors(i,t),ns.subVectors(e,t);const a=Vt.dot(Vt),l=Vt.dot(fn),c=Vt.dot(ns),d=fn.dot(fn),u=fn.dot(ns),p=a*d-l*l;if(p===0)return s.set(0,0,0),null;const h=1/p,m=(d*c-l*u)*h,x=(a*u-l*c)*h;return s.set(1-m-x,x,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(e,t,i,r,s,a,l,c){return this.getBarycoord(e,t,i,r,pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,pn.x),c.addScaledVector(a,pn.y),c.addScaledVector(l,pn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return as.setScalar(0),os.setScalar(0),ls.setScalar(0),as.fromBufferAttribute(e,t),os.fromBufferAttribute(e,i),ls.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(as,s.x),a.addScaledVector(os,s.y),a.addScaledVector(ls,s.z),a}static isFrontFacing(e,t,i,r){return Vt.subVectors(i,t),fn.subVectors(e,t),Vt.cross(fn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vt.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Vt.cross(fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Xt.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Xt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,l;si.subVectors(r,i),ai.subVectors(s,i),is.subVectors(e,i);const c=si.dot(is),d=ai.dot(is);if(c<=0&&d<=0)return t.copy(i);rs.subVectors(e,r);const u=si.dot(rs),p=ai.dot(rs);if(u>=0&&p<=u)return t.copy(r);const h=c*p-u*d;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(si,a);ss.subVectors(e,s);const m=si.dot(ss),x=ai.dot(ss);if(x>=0&&m<=x)return t.copy(s);const S=m*d-c*x;if(S<=0&&d>=0&&x<=0)return l=d/(d-x),t.copy(i).addScaledVector(ai,l);const g=u*x-m*p;if(g<=0&&p-u>=0&&m-x>=0)return Do.subVectors(s,r),l=(p-u)/(p-u+(m-x)),t.copy(r).addScaledVector(Do,l);const f=1/(g+S+h);return a=S*f,l=h*f,t.copy(i).addScaledVector(si,a).addScaledVector(ai,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gi{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,jt):jt.fromBufferAttribute(s,a),jt.applyMatrix4(e.matrixWorld),this.expandByPoint(jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zi.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zi.copy(i.boundingBox)),Zi.applyMatrix4(e.matrixWorld),this.union(Zi)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jt),jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ai),Ji.subVectors(this.max,Ai),oi.subVectors(e.a,Ai),li.subVectors(e.b,Ai),ci.subVectors(e.c,Ai),Dn.subVectors(li,oi),Pn.subVectors(ci,li),On.subVectors(oi,ci);let t=[0,-Dn.z,Dn.y,0,-Pn.z,Pn.y,0,-On.z,On.y,Dn.z,0,-Dn.x,Pn.z,0,-Pn.x,On.z,0,-On.x,-Dn.y,Dn.x,0,-Pn.y,Pn.x,0,-On.y,On.x,0];return!cs(t,oi,li,ci,Ji)||(t=[1,0,0,0,1,0,0,0,1],!cs(t,oi,li,ci,Ji))?!1:(Qi.crossVectors(Dn,Pn),t=[Qi.x,Qi.y,Qi.z],cs(t,oi,li,ci,Ji))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const mn=[new X,new X,new X,new X,new X,new X,new X,new X],jt=new X,Zi=new Gi,oi=new X,li=new X,ci=new X,Dn=new X,Pn=new X,On=new X,Ai=new X,Ji=new X,Qi=new X,kn=new X;function cs(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){kn.fromArray(n,s);const l=r.x*Math.abs(kn.x)+r.y*Math.abs(kn.y)+r.z*Math.abs(kn.z),c=e.dot(kn),d=t.dot(kn),u=i.dot(kn);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>l)return!1}return!0}const _t=new X,er=new tt;let Sp=0;class Sn extends Jn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=np,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)er.fromBufferAttribute(this,t),er.applyMatrix3(e),this.setXY(t,er.x,er.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),r=Dt(r,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class ec extends Sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class tc extends Sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class yn extends Sn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const yp=new Gi,Ti=new X,ds=new X;class Aa{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):yp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ti.subVectors(e,this.center);const t=Ti.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ti,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ds.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ti.copy(e.center).add(ds)),this.expandByPoint(Ti.copy(e.center).sub(ds))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ep=0;const Ot=new bt,us=new Ut,di=new X,It=new Gi,Ci=new Gi,yt=new X;class wn extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ip(e)?tc:ec)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ot.makeRotationFromQuaternion(e),this.applyMatrix4(Ot),this}rotateX(e){return Ot.makeRotationX(e),this.applyMatrix4(Ot),this}rotateY(e){return Ot.makeRotationY(e),this.applyMatrix4(Ot),this}rotateZ(e){return Ot.makeRotationZ(e),this.applyMatrix4(Ot),this}translate(e,t,i){return Ot.makeTranslation(e,t,i),this.applyMatrix4(Ot),this}scale(e,t,i){return Ot.makeScale(e,t,i),this.applyMatrix4(Ot),this}lookAt(e){return us.lookAt(e),us.updateMatrix(),this.applyMatrix4(us.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yn(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];It.setFromBufferAttribute(s),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,It.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,It.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(It.min),this.boundingBox.expandByPoint(It.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Aa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(It.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];Ci.setFromBufferAttribute(l),this.morphTargetsRelative?(yt.addVectors(It.min,Ci.min),It.expandByPoint(yt),yt.addVectors(It.max,Ci.max),It.expandByPoint(yt)):(It.expandByPoint(Ci.min),It.expandByPoint(Ci.max))}It.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(yt));if(t)for(let s=0,a=t.length;s<a;s++){const l=t[s],c=this.morphTargetsRelative;for(let d=0,u=l.count;d<u;d++)yt.fromBufferAttribute(l,d),c&&(di.fromBufferAttribute(e,d),yt.add(di)),r=Math.max(r,i.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const l=[],c=[];for(let b=0;b<i.count;b++)l[b]=new X,c[b]=new X;const d=new X,u=new X,p=new X,h=new tt,m=new tt,x=new tt,S=new X,g=new X;function f(b,A,P){d.fromBufferAttribute(i,b),u.fromBufferAttribute(i,A),p.fromBufferAttribute(i,P),h.fromBufferAttribute(s,b),m.fromBufferAttribute(s,A),x.fromBufferAttribute(s,P),u.sub(d),p.sub(d),m.sub(h),x.sub(h);const D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(S.copy(u).multiplyScalar(x.y).addScaledVector(p,-m.y).multiplyScalar(D),g.copy(p).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(D),l[b].add(S),l[A].add(S),l[P].add(S),c[b].add(g),c[A].add(g),c[P].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let b=0,A=v.length;b<A;++b){const P=v[b],D=P.start,B=P.count;for(let I=D,N=D+B;I<N;I+=3)f(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const T=new X,M=new X,y=new X,w=new X;function R(b){y.fromBufferAttribute(r,b),w.copy(y);const A=l[b];T.copy(A),T.sub(y.multiplyScalar(y.dot(A))).normalize(),M.crossVectors(w,A);const D=M.dot(c[b])<0?-1:1;a.setXYZW(b,T.x,T.y,T.z,D)}for(let b=0,A=v.length;b<A;++b){const P=v[b],D=P.start,B=P.count;for(let I=D,N=D+B;I<N;I+=3)R(e.getX(I+0)),R(e.getX(I+1)),R(e.getX(I+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const r=new X,s=new X,a=new X,l=new X,c=new X,d=new X,u=new X,p=new X;if(e)for(let h=0,m=e.count;h<m;h+=3){const x=e.getX(h+0),S=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,g),u.subVectors(a,s),p.subVectors(r,s),u.cross(p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,S),d.fromBufferAttribute(i,g),l.add(u),c.add(u),d.add(u),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(g,d.x,d.y,d.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),p.subVectors(r,s),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(l,c){const d=l.array,u=l.itemSize,p=l.normalized,h=new d.constructor(c.length*u);let m=0,x=0;for(let S=0,g=c.length;S<g;S++){l.isInterleavedBufferAttribute?m=c[S]*l.data.stride+l.offset:m=c[S]*u;for(let f=0;f<u;f++)h[x++]=d[m++]}return new Sn(h,u,p)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wn,i=this.index.array,r=this.attributes;for(const l in r){const c=r[l],d=e(c,i);t.setAttribute(l,d)}const s=this.morphAttributes;for(const l in s){const c=[],d=s[l];for(let u=0,p=d.length;u<p;u++){const h=d[u],m=e(h,i);c.push(m)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const d=a[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const d=i[c];e.data.attributes[c]=d.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],u=[];for(let p=0,h=d.length;p<h;p++){const m=d[p];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const d in r){const u=r[d];this.setAttribute(d,u.clone(t))}const s=e.morphAttributes;for(const d in s){const u=[],p=s[d];for(let h=0,m=p.length;h<m;h++)u.push(p[h].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let d=0,u=a.length;d<u;d++){const p=a[d];this.addGroup(p.start,p.count,p.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hs=new X,wp=new X,Ap=new Ge;class In{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=hs.subVectors(i,t).cross(wp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(hs),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ap.getNormalMatrix(e),r=this.coplanarPoint(hs).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Tp=0;class Pr extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Li,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Pl,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const l in s){const c=s[l];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new In().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const gn=new X,fs=new X,tr=new X,nr=new X;class Cp{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){fs.copy(e).add(t).multiplyScalar(.5),tr.copy(t).sub(e).normalize(),nr.copy(this.origin).sub(fs);const s=e.distanceTo(t)*.5,a=-this.direction.dot(tr),l=nr.dot(this.direction),c=-nr.dot(tr),d=nr.lengthSq(),u=Math.abs(1-a*a);let p,h,m,x;if(u>0)if(p=a*c-l,h=a*l-c,x=s*u,p>=0)if(h>=-x)if(h<=x){const S=1/u;p*=S,h*=S,m=p*(p+a*h+2*l)+h*(a*p+h+2*c)+d}else h=s,p=Math.max(0,-(a*h+l)),m=-p*p+h*(h+2*c)+d;else h=-s,p=Math.max(0,-(a*h+l)),m=-p*p+h*(h+2*c)+d;else h<=-x?(p=Math.max(0,-(-a*s+l)),h=p>0?-s:Math.min(Math.max(-s,-c),s),m=-p*p+h*(h+2*c)+d):h<=x?(p=0,h=Math.min(Math.max(-s,-c),s),m=h*(h+2*c)+d):(p=Math.max(0,-(a*s+l)),h=p>0?s:Math.min(Math.max(-s,-c),s),m=-p*p+h*(h+2*c)+d);else h=a>0?-s:s,p=Math.max(0,-(a*h+l)),m=-p*p+h*(h+2*c)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(fs).addScaledVector(tr,h),m}intersectSphere(e,t){if(e.radius<0)return null;gn.subVectors(e.center,this.origin);const i=gn.dot(this.direction),r=gn.dot(gn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,l,c;const d=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return d>=0?(i=(e.min.x-h.x)*d,r=(e.max.x-h.x)*d):(i=(e.max.x-h.x)*d,r=(e.min.x-h.x)*d),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(l=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(l=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,l=this.direction,c=l.x,d=l.y,u=l.z,p=e.x-a.x,h=e.y-a.y,m=e.z-a.z,x=t.x-a.x,S=t.y-a.y,g=t.z-a.z,f=i.x-a.x,v=i.y-a.y,T=i.z-a.z,M=Math.abs(c),y=Math.abs(d),w=Math.abs(u);let R,b,A,P,D,B,I,N,F,H,j,te;if(M>=y&&M>=w?(A=c,B=p,F=x,te=f,c>=0?(R=d,b=u,P=h,D=m,I=S,N=g,H=v,j=T):(R=u,b=d,P=m,D=h,I=g,N=S,H=T,j=v)):y>=w?(A=d,B=h,F=S,te=v,d>=0?(R=u,b=c,P=m,D=p,I=g,N=x,H=T,j=f):(R=c,b=u,P=p,D=m,I=x,N=g,H=f,j=T)):(A=u,B=m,F=g,te=T,u>=0?(R=c,b=d,P=p,D=h,I=x,N=S,H=f,j=v):(R=d,b=c,P=h,D=p,I=S,N=x,H=v,j=f)),A===0)return null;const V=R/A,K=b/A,J=1/A,be=P-V*B,pe=D-K*B,qe=I-V*F,Ne=N-K*F,ze=H-V*te,Y=j-K*te,Q=ze*Ne-Y*qe,fe=be*Y-pe*ze,ve=qe*pe-Ne*be;if(r){if(Q<0||fe<0||ve<0)return null}else if((Q<0||fe<0||ve<0)&&(Q>0||fe>0||ve>0))return null;const se=Q+fe+ve;if(se===0)return null;const Ae=J*(Q*B+fe*F+ve*te);return(se>0?Ae<0:Ae>0)?null:this.at(Ae/se,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nc extends Pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Po=new bt,zn=new Cp,ir=new Aa,Lo=new X,rr=new X,sr=new X,ar=new X,ps=new X,or=new X,Io=new X,lr=new X;class un extends Ut{constructor(e=new wn,t=new nc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){or.set(0,0,0);for(let c=0,d=s.length;c<d;c++){const u=l[c],p=s[c];u!==0&&(ps.fromBufferAttribute(p,e),a?or.addScaledVector(ps,u):or.addScaledVector(ps.sub(t),u))}t.add(or)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ir.copy(i.boundingSphere),ir.applyMatrix4(s),zn.copy(e.ray).recast(e.near),!(ir.containsPoint(zn.origin)===!1&&(zn.intersectSphere(ir,Lo)===null||zn.origin.distanceToSquared(Lo)>(e.far-e.near)**2))&&(Po.copy(s).invert(),zn.copy(e.ray).applyMatrix4(Po),!(i.boundingBox!==null&&zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zn)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,h=s.groups,m=s.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,S=h.length;x<S;x++){const g=h[x],f=a[g.materialIndex],v=Math.max(g.start,m.start),T=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let M=v,y=T;M<y;M+=3){const w=l.getX(M),R=l.getX(M+1),b=l.getX(M+2);r=cr(this,f,e,i,d,u,p,w,R,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let g=x,f=S;g<f;g+=3){const v=l.getX(g),T=l.getX(g+1),M=l.getX(g+2);r=cr(this,a,e,i,d,u,p,v,T,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,S=h.length;x<S;x++){const g=h[x],f=a[g.materialIndex],v=Math.max(g.start,m.start),T=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let M=v,y=T;M<y;M+=3){const w=M,R=M+1,b=M+2;r=cr(this,f,e,i,d,u,p,w,R,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);for(let g=x,f=S;g<f;g+=3){const v=g,T=g+1,M=g+2;r=cr(this,a,e,i,d,u,p,v,T,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Rp(n,e,t,i,r,s,a,l){let c;if(e.side===Pt?c=i.intersectTriangle(a,s,r,!0,l):c=i.intersectTriangle(r,s,a,e.side===$n,l),c===null)return null;lr.copy(l),lr.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(lr);return d<t.near||d>t.far?null:{distance:d,point:lr.clone(),object:n}}function cr(n,e,t,i,r,s,a,l,c,d){n.getVertexPosition(l,rr),n.getVertexPosition(c,sr),n.getVertexPosition(d,ar);const u=Rp(n,e,t,i,rr,sr,ar,Io);if(u){const p=new X;Xt.getBarycoord(Io,rr,sr,ar,p),r&&(u.uv=Xt.getInterpolatedAttribute(r,l,c,d,p,new tt)),s&&(u.uv1=Xt.getInterpolatedAttribute(s,l,c,d,p,new tt)),a&&(u.normal=Xt.getInterpolatedAttribute(a,l,c,d,p,new X),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:l,b:c,c:d,normal:new X,materialIndex:0};Xt.getNormal(rr,sr,ar,h.normal),u.face=h,u.barycoord=p}return u}class Np extends Ft{constructor(e=null,t=1,i=1,r,s,a,l,c,d=Et,u=Et,p,h){super(null,a,l,c,d,u,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gn=new Aa,Fp=new tt(.5,.5),dr=new X;class ic{constructor(e=new In,t=new In,i=new In,r=new In,s=new In,a=new In){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=an,i=!1){const r=this.planes,s=e.elements,a=s[0],l=s[1],c=s[2],d=s[3],u=s[4],p=s[5],h=s[6],m=s[7],x=s[8],S=s[9],g=s[10],f=s[11],v=s[12],T=s[13],M=s[14],y=s[15];if(r[0].setComponents(d-a,m-u,f-x,y-v).normalize(),r[1].setComponents(d+a,m+u,f+x,y+v).normalize(),r[2].setComponents(d+l,m+p,f+S,y+T).normalize(),r[3].setComponents(d-l,m-p,f-S,y-T).normalize(),i)r[4].setComponents(c,h,g,M).normalize(),r[5].setComponents(d-c,m-h,f-g,y-M).normalize();else if(r[4].setComponents(d-c,m-h,f-g,y-M).normalize(),t===an)r[5].setComponents(d+c,m+h,f+g,y+M).normalize();else if(t===Rr)r[5].setComponents(c,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(e){Gn.center.set(0,0,0);const t=Fp.distanceTo(e.center);return Gn.radius=.7071067811865476+t,Gn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(dr.x=r.normal.x>0?e.max.x:e.min.x,dr.y=r.normal.y>0?e.max.y:e.min.y,dr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rc extends Ft{constructor(e=[],t=Yn,i,r,s,a,l,c,d,u){super(e,t,i,r,s,a,l,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ki extends Ft{constructor(e,t,i=cn,r,s,a,l=Et,c=Et,d,u=En,p=1){if(u!==En&&u!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:p};super(h,r,s,a,l,c,u,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Dp extends ki{constructor(e,t=cn,i=Yn,r,s,a=Et,l=Et,c,d=En){const u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,l,c,d),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class sc extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Hi extends wn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],d=[],u=[],p=[];let h=0,m=0;x("z","y","x",-1,-1,i,t,e,a,s,0),x("z","y","x",1,-1,i,t,-e,a,s,1),x("x","z","y",1,1,e,i,t,r,a,2),x("x","z","y",1,-1,e,i,-t,r,a,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new yn(d,3)),this.setAttribute("normal",new yn(u,3)),this.setAttribute("uv",new yn(p,2));function x(S,g,f,v,T,M,y,w,R,b,A){const P=M/R,D=y/b,B=M/2,I=y/2,N=w/2,F=R+1,H=b+1;let j=0,te=0;const V=new X;for(let K=0;K<H;K++){const J=K*D-I;for(let be=0;be<F;be++){const pe=be*P-B;V[S]=pe*v,V[g]=J*T,V[f]=N,d.push(V.x,V.y,V.z),V[S]=0,V[g]=0,V[f]=w>0?1:-1,u.push(V.x,V.y,V.z),p.push(be/R),p.push(1-K/b),j+=1}}for(let K=0;K<b;K++)for(let J=0;J<R;J++){const be=h+J+F*K,pe=h+J+F*(K+1),qe=h+(J+1)+F*(K+1),Ne=h+(J+1)+F*K;c.push(be,pe,Ne),c.push(pe,qe,Ne),te+=6}l.addGroup(m,te,A),m+=te,h+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Vi extends wn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,l=Math.floor(i),c=Math.floor(r),d=l+1,u=c+1,p=e/l,h=t/c,m=[],x=[],S=[],g=[];for(let f=0;f<u;f++){const v=f*h-a;for(let T=0;T<d;T++){const M=T*p-s;x.push(M,-v,0),S.push(0,0,1),g.push(T/l),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<l;v++){const T=v+d*f,M=v+d*(f+1),y=v+1+d*(f+1),w=v+1+d*f;m.push(T,M,w),m.push(M,y,w)}this.setIndex(m),this.setAttribute("position",new yn(x,3)),this.setAttribute("normal",new yn(S,3)),this.setAttribute("uv",new yn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.width,e.height,e.widthSegments,e.heightSegments)}}function bi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Uo(r))r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Uo(r[0])){const s=[];for(let a=0,l=r.length;a<l;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Nt(n){const e={};for(let t=0;t<n.length;t++){const i=bi(n[t]);for(const r in i)e[r]=i[r]}return e}function Uo(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Pp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ac(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const Lp={clone:bi,merge:Nt};var Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kt extends Pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bi(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(r.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new X().fromArray(r.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Bp extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Op extends Pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kp extends Pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ur=new X,hr=new Mi,Qt=new X;class oc extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ur,hr,Qt),Qt.x===1&&Qt.y===1&&Qt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ur,hr,Qt.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ur,hr,Qt),Qt.x===1&&Qt.y===1&&Qt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ur,hr,Qt.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ln=new X,Bo=new tt,Oo=new tt;class Wt extends oc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ln.x,Ln.y).multiplyScalar(-e/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ln.x,Ln.y).multiplyScalar(-e/Ln.z)}getViewSize(e,t){return this.getViewBounds(e,Bo,Oo),t.subVectors(Oo,Bo)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/d,r*=a.width/c,i*=a.height/d}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ta extends oc{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ui=-90,hi=1;class zp extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Wt(ui,hi,e,t);r.layers=this.layers,this.add(r);const s=new Wt(ui,hi,e,t);s.layers=this.layers,this.add(s);const a=new Wt(ui,hi,e,t);a.layers=this.layers,this.add(a);const l=new Wt(ui,hi,e,t);l.layers=this.layers,this.add(l);const c=new Wt(ui,hi,e,t);c.layers=this.layers,this.add(c);const d=new Wt(ui,hi,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,l,c]=t;for(const d of t)this.remove(d);if(e===an)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,l,c,d,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Gp extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Da=class Da{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Da.prototype.isMatrix2=!0;let ko=Da;function zo(n,e,t,i){const r=Hp(i);switch(t){case ql:return n*e;case Yl:return n*e/r.components*r.byteLength;case ba:return n*e/r.components*r.byteLength;case Kn:return n*e*2/r.components*r.byteLength;case Ma:return n*e*2/r.components*r.byteLength;case $l:return n*e*3/r.components*r.byteLength;case $t:return n*e*4/r.components*r.byteLength;case Sa:return n*e*4/r.components*r.byteLength;case xr:case vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _r:case br:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Us:case Os:return Math.max(n,16)*Math.max(e,8)/4;case Is:case Bs:return Math.max(n,8)*Math.max(e,8)/2;case ks:case zs:case Hs:case Vs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gs:case wr:case js:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ws:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xs:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qs:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $s:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ys:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ks:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zs:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Js:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qs:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ea:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ta:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case na:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ia:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ra:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sa:case aa:case oa:return Math.ceil(n/4)*Math.ceil(e/4)*16;case la:case ca:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ar:case da:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hp(n){switch(n){case zt:case Vl:return{byteLength:1,components:1};case Bi:case jl:case dn:return{byteLength:2,components:1};case va:case _a:return{byteLength:2,components:4};case cn:case xa:case sn:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ga}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ga);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lc(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Vp(n){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,p=d.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,d,u),l.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=n.HALF_FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:h,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,d){const u=c.array,p=c.updateRanges;if(n.bindBuffer(d,l),p.length===0)n.bufferSubData(d,0,u);else{p.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<p.length;m++){const x=p[h],S=p[m];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++h,p[h]=S)}p.length=h+1;for(let m=0,x=p.length;m<x;m++){const S=p[m];n.bufferSubData(d,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:s,update:a}}var jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,im=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Um=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,e0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,R0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,k0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,V0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Z0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,J0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Q0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ig=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,og=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ug=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_g=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:jp,alphahash_pars_fragment:Wp,alphamap_fragment:Xp,alphamap_pars_fragment:qp,alphatest_fragment:$p,alphatest_pars_fragment:Yp,aomap_fragment:Kp,aomap_pars_fragment:Zp,batching_pars_vertex:Jp,batching_vertex:Qp,begin_vertex:em,beginnormal_vertex:tm,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:rm,clipping_planes_fragment:sm,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:om,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:dm,color_pars_vertex:um,color_vertex:hm,common:fm,cube_uv_reflection_fragment:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:xm,emissivemap_fragment:vm,emissivemap_pars_fragment:_m,colorspace_fragment:bm,colorspace_pars_fragment:Mm,envmap_fragment:Sm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Em,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Um,envmap_vertex:Am,fog_vertex:Tm,fog_pars_vertex:Cm,fog_fragment:Rm,fog_pars_fragment:Nm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Dm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Lm,lights_pars_begin:Im,lights_toon_fragment:Bm,lights_toon_pars_fragment:Om,lights_phong_fragment:km,lights_phong_pars_fragment:zm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Hm,lights_fragment_begin:Vm,lights_fragment_maps:jm,lights_fragment_end:Wm,lightprobes_pars_fragment:Xm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:Km,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:Qm,map_particle_pars_fragment:e0,metalnessmap_fragment:t0,metalnessmap_pars_fragment:n0,morphinstance_vertex:i0,morphcolor_vertex:r0,morphnormal_vertex:s0,morphtarget_pars_vertex:a0,morphtarget_vertex:o0,normal_fragment_begin:l0,normal_fragment_maps:c0,normal_pars_fragment:d0,normal_pars_vertex:u0,normal_vertex:h0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:x0,opaque_fragment:v0,packing:_0,premultiplied_alpha_fragment:b0,project_vertex:M0,dithering_fragment:S0,dithering_pars_fragment:y0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:w0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:T0,shadowmap_vertex:C0,shadowmask_pars_fragment:R0,skinbase_vertex:N0,skinning_pars_vertex:F0,skinning_vertex:D0,skinnormal_vertex:P0,specularmap_fragment:L0,specularmap_pars_fragment:I0,tonemapping_fragment:U0,tonemapping_pars_fragment:B0,transmission_fragment:O0,transmission_pars_fragment:k0,uv_pars_fragment:z0,uv_pars_vertex:G0,uv_vertex:H0,worldpos_vertex:V0,background_vert:j0,background_frag:W0,backgroundCube_vert:X0,backgroundCube_frag:q0,cube_vert:$0,cube_frag:Y0,depth_vert:K0,depth_frag:Z0,distance_vert:J0,distance_frag:Q0,equirect_vert:eg,equirect_frag:tg,linedashed_vert:ng,linedashed_frag:ig,meshbasic_vert:rg,meshbasic_frag:sg,meshlambert_vert:ag,meshlambert_frag:og,meshmatcap_vert:lg,meshmatcap_frag:cg,meshnormal_vert:dg,meshnormal_frag:ug,meshphong_vert:hg,meshphong_frag:fg,meshphysical_vert:pg,meshphysical_frag:mg,meshtoon_vert:gg,meshtoon_frag:xg,points_vert:vg,points_frag:_g,shadow_vert:bg,shadow_frag:Mg,sprite_vert:Sg,sprite_frag:yg},ge={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},tn={basic:{uniforms:Nt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Nt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Nt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Nt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Nt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new et(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Nt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Nt([ge.points,ge.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Nt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Nt([ge.common,ge.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Nt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Nt([ge.sprite,ge.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Nt([ge.common,ge.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Nt([ge.lights,ge.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};tn.physical={uniforms:Nt([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const fr={r:0,b:0,g:0},Eg=new bt,cc=new Ge;cc.set(-1,0,0,0,1,0,0,0,1);function wg(n,e,t,i,r,s){const a=new et(0);let l=r===!0?0:1,c,d,u=null,p=0,h=null;function m(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){const M=v.backgroundBlurriness>0;T=e.get(T,M)}return T}function x(v){let T=!1;const M=m(v);M===null?g(a,l):M&&M.isColor&&(g(M,1),T=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(v,T){const M=m(T);M&&(M.isCubeTexture||M.mapping===Dr)?(d===void 0&&(d=new un(new Hi(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:bi(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(y,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=M,d.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(cc),d.material.toneMapped=Ke.getTransfer(M.colorSpace)!==at,(u!==M||p!==M.version||h!==n.toneMapping)&&(d.material.needsUpdate=!0,u=M,p=M.version,h=n.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new un(new Vi(2,2),new Kt({name:"BackgroundMaterial",uniforms:bi(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(M.colorSpace)!==at,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,p=M.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,T){v.getRGB(fr,ac(n)),t.buffers.color.setClear(fr.r,fr.g,fr.b,T,s)}function f(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),l=T,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,g(a,l)},render:x,addToRenderList:S,dispose:f}}function Ag(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function l(D,B,I,N,F){let H=!1;const j=p(D,N,I,B);s!==j&&(s=j,d(s.object)),H=m(D,N,I,F),H&&x(D,N,I,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(D,B,I,N),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return n.createVertexArray()}function d(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function p(D,B,I,N){const F=N.wireframe===!0;let H=i[B.id];H===void 0&&(H={},i[B.id]=H);const j=D.isInstancedMesh===!0?D.id:0;let te=H[j];te===void 0&&(te={},H[j]=te);let V=te[I.id];V===void 0&&(V={},te[I.id]=V);let K=V[F];return K===void 0&&(K=h(c()),V[F]=K),K}function h(D){const B=[],I=[],N=[];for(let F=0;F<t;F++)B[F]=0,I[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:N,object:D,attributes:{},index:null}}function m(D,B,I,N){const F=s.attributes,H=B.attributes;let j=0;const te=I.getAttributes();for(const V in te)if(te[V].location>=0){const J=F[V];let be=H[V];if(be===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(be=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(be=D.instanceColor)),J===void 0||J.attribute!==be||be&&J.data!==be.data)return!0;j++}return s.attributesNum!==j||s.index!==N}function x(D,B,I,N){const F={},H=B.attributes;let j=0;const te=I.getAttributes();for(const V in te)if(te[V].location>=0){let J=H[V];J===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(J=D.instanceColor));const be={};be.attribute=J,J&&J.data&&(be.data=J.data),F[V]=be,j++}s.attributes=F,s.attributesNum=j,s.index=N}function S(){const D=s.newAttributes;for(let B=0,I=D.length;B<I;B++)D[B]=0}function g(D){f(D,0)}function f(D,B){const I=s.newAttributes,N=s.enabledAttributes,F=s.attributeDivisors;I[D]=1,N[D]===0&&(n.enableVertexAttribArray(D),N[D]=1),F[D]!==B&&(n.vertexAttribDivisor(D,B),F[D]=B)}function v(){const D=s.newAttributes,B=s.enabledAttributes;for(let I=0,N=B.length;I<N;I++)B[I]!==D[I]&&(n.disableVertexAttribArray(I),B[I]=0)}function T(D,B,I,N,F,H,j){j===!0?n.vertexAttribIPointer(D,B,I,F,H):n.vertexAttribPointer(D,B,I,N,F,H)}function M(D,B,I,N){S();const F=N.attributes,H=I.getAttributes(),j=B.defaultAttributeValues;for(const te in H){const V=H[te];if(V.location>=0){let K=F[te];if(K===void 0&&(te==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),te==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){const J=K.normalized,be=K.itemSize,pe=e.get(K);if(pe===void 0)continue;const qe=pe.buffer,Ne=pe.type,ze=pe.bytesPerElement,Y=Ne===n.INT||Ne===n.UNSIGNED_INT||K.gpuType===xa;if(K.isInterleavedBufferAttribute){const Q=K.data,fe=Q.stride,ve=K.offset;if(Q.isInstancedInterleavedBuffer){for(let se=0;se<V.locationSize;se++)f(V.location+se,Q.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let se=0;se<V.locationSize;se++)g(V.location+se);n.bindBuffer(n.ARRAY_BUFFER,qe);for(let se=0;se<V.locationSize;se++)T(V.location+se,be/V.locationSize,Ne,J,fe*ze,(ve+be/V.locationSize*se)*ze,Y)}else{if(K.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)f(V.location+Q,K.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Q=0;Q<V.locationSize;Q++)g(V.location+Q);n.bindBuffer(n.ARRAY_BUFFER,qe);for(let Q=0;Q<V.locationSize;Q++)T(V.location+Q,be/V.locationSize,Ne,J,be*ze,be/V.locationSize*Q*ze,Y)}}else if(j!==void 0){const J=j[te];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(V.location,J);break;case 3:n.vertexAttrib3fv(V.location,J);break;case 4:n.vertexAttrib4fv(V.location,J);break;default:n.vertexAttrib1fv(V.location,J)}}}}v()}function y(){A();for(const D in i){const B=i[D];for(const I in B){const N=B[I];for(const F in N){const H=N[F];for(const j in H)u(H[j].object),delete H[j];delete N[F]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;const B=i[D.id];for(const I in B){const N=B[I];for(const F in N){const H=N[F];for(const j in H)u(H[j].object),delete H[j];delete N[F]}}delete i[D.id]}function R(D){for(const B in i){const I=i[B];for(const N in I){const F=I[N];if(F[D.id]===void 0)continue;const H=F[D.id];for(const j in H)u(H[j].object),delete H[j];delete F[D.id]}}}function b(D){for(const B in i){const I=i[B],N=D.isInstancedMesh===!0?D.id:0,F=I[N];if(F!==void 0){for(const H in F){const j=F[H];for(const te in j)u(j[te].object),delete j[te];delete F[H]}delete I[N],Object.keys(I).length===0&&delete i[B]}}}function A(){P(),a=!0,s!==r&&(s=r,d(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:A,resetDefaultState:P,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:R,initAttributes:S,enableAttribute:g,disableUnusedAttributes:v}}function Tg(n,e,t){let i;function r(c){i=c}function s(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function a(c,d,u){u!==0&&(n.drawArraysInstanced(i,c,d,u),t.update(d,i,u))}function l(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let h=0;for(let m=0;m<u;m++)h+=d[m];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function Cg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==$t&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(R){const b=R===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==zt&&R!==sn&&!b&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const u=c(d);u!==d&&(ke("WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const p=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:y,samples:w}}function Rg(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new In,l=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const m=p.length!==0||h||i!==0||r;return r=h,i=p.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,m){const x=p.clippingPlanes,S=p.clipIntersection,g=p.clipShadows,f=n.get(p);if(!r||x===null||x.length===0||s&&!g)s?u(null):d();else{const v=s?0:i,T=v*4;let M=f.clippingState||null;c.value=M,M=u(x,h,T,m);for(let y=0;y!==T;++y)M[y]=t[y];f.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,m,x){const S=p!==null?p.length:0;let g=null;if(S!==0){if(g=c.value,x!==!0||g===null){const f=m+S*4,v=h.matrixWorldInverse;l.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let T=0,M=m;T!==S;++T,M+=4)a.copy(p[T]).applyMatrix4(v,l),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}const mi=4,Ng=6,Fg=20,Dg=256,Ri=new Ta,Go=new et;let ms=null,gs=0,xs=0,vs=!1;const Pg=new X,Hn=new X;class Ho{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:l=Pg}=s;ms=this._renderer.getRenderTarget(),gs=this._renderer.getActiveCubeFace(),xs=this._renderer.getActiveMipmapLevel(),vs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,l),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ms,gs,xs),this._renderer.xr.enabled=vs,e.scissorTest=!1,fi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yn||e.mapping===_i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ms=this._renderer.getRenderTarget(),gs=this._renderer.getActiveCubeFace(),xs=this._renderer.getActiveMipmapLevel(),vs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:dn,format:$t,colorSpace:Tr,depthBuffer:!1},r=Vo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vo(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Lg(s)),this._blurMaterial=Ug(s,e,t),this._ggxMaterial=Ig(s,e,t)}return r}_compileMaterial(e){const t=new un(new wn,e);this._renderer.compile(t,Ri)}_sceneToCubeUV(e,t,i,r,s){const c=new Wt(90,1,t,i),d=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,m=p.toneMapping;p.getClearColor(Go),p.toneMapping=ln,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(r),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new un(new Hi,new nc({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1})));const S=this._backgroundBox,g=S.material;let f=!1;const v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,f=!0):(g.color.copy(Go),f=!0);for(let T=0;T<6;T++){const M=T%3;M===0?(c.up.set(0,d[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[T],s.y,s.z)):M===1?(c.up.set(0,0,d[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[T],s.z)):(c.up.set(0,d[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[T]));const y=this._cubeSize;fi(r,M*y,T>2?y:0,y,y),p.setRenderTarget(r),f&&p.render(S,c),p.render(e,c)}p.toneMapping=m,p.autoClear=h,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Yn||e.mapping===_i;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jo());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const l=s.uniforms;l.envMap.value=e;const c=this._cubeSize;fi(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Ri)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[i];l.material=a;const c=a.uniforms,d=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),p=Math.sqrt(d*d-u*u),h=d*1.25,m=p*h,{_lodMax:x}=this,S=this._sizeLods[i],g=3*S*(i>x-mi?i-x+mi:0),f=4*(this._cubeSize-S);c.envMap.value=e.texture,c.roughness.value=m,c.mipInt.value=x-t,fi(s,g,f,3*S,2*S),r.setRenderTarget(s),r.render(l,Ri),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=x-i,fi(e,g,f,3*S,2*S),r.setRenderTarget(e),r.render(l,Ri)}_blur(e,t,i,r){const s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,a),this._blurPass(s,e,i,i,a)}_blurPass(e,t,i,r,s){const a=this._renderer,l=this._blurMaterial,c=this._lodMeshes[r];c.material=l;const d=l.uniforms;d.envMap.value=e.texture,d.sigma.value=s,d.mipInt.value=this._lodMax-i;const u=this._sizeLods[r],p=3*u*(r>this._lodMax-mi?r-this._lodMax+mi:0),h=4*(this._cubeSize-u);fi(t,p,h,3*u,2*u),a.setRenderTarget(t),a.render(c,Ri)}}function Lg(n){const e=[],t=[];let i=n;const r=n-mi+1+Ng;for(let s=0;s<r;s++){const a=Math.pow(2,i);e.push(a);const l=1/(a-2),c=-l,d=1+l,u=[c,c,d,c,d,d,c,c,d,d,c,d],p=6,h=6,m=3,x=new Float32Array(m*h*p),S=new Float32Array(m*h*p);for(let f=0;f<p;f++){const v=f%3*2/3-1,T=f>2?0:-1,M=[v,T,0,v+2/3,T,0,v+2/3,T+1,0,v,T,0,v+2/3,T+1,0,v,T+1,0];x.set(M,m*h*f);for(let y=0;y<h;y++){const w=u[y*2]*2-1,R=u[y*2+1]*2-1;f===0?Hn.set(1,R,w):f===1?Hn.set(-w,1,-R):f===2?Hn.set(-w,R,1):f===3?Hn.set(-1,R,-w):f===4?Hn.set(-w,-1,R):Hn.set(w,R,-1),Hn.toArray(S,(f*h+y)*m)}}const g=new wn;g.setAttribute("position",new Sn(x,m)),g.setAttribute("outputDirection",new Sn(S,m)),t.push(new un(g,null)),i>mi&&i--}return{lodMeshes:t,sizeLods:e}}function Vo(n,e,t){const i=new Yt(n,e,t);return i.texture.mapping=Dr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fi(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ig(n,e,t){return new Kt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Dg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Lr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Ug(n,e,t){return new Kt({name:"SphericalGaussianBlur",defines:{SAMPLES:Fg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Lr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function jo(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Wo(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Lr(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class dc extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new rc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Hi(5,5,5),s=new Kt({name:"CubemapFromEquirect",uniforms:bi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pt,blending:bn});s.uniforms.tEquirect.value=t;const a=new un(r,s),l=t.minFilter;return t.minFilter===Vn&&(t.minFilter=Ct),new zp(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}function Bg(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,m=!1){return h==null?null:m?a(h):s(h)}function s(h){if(h&&h.isTexture){const m=h.mapping;if(m===Vr||m===jr)if(e.has(h)){const x=e.get(h).texture;return l(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const S=new dc(x.height);return S.fromEquirectangularTexture(n,h),e.set(h,S),h.addEventListener("dispose",d),l(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const m=h.mapping,x=m===Vr||m===jr,S=m===Yn||m===_i;if(x||S){let g=t.get(h);const f=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Ho(n)),g=x?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const v=h.image;return x&&v&&v.height>0||S&&v&&c(v)?(i===null&&(i=new Ho(n)),g=x?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function l(h,m){return m===Vr?h.mapping=Yn:m===jr&&(h.mapping=_i),h}function c(h){let m=0;const x=6;for(let S=0;S<x;S++)h[S]!==void 0&&m++;return m===x}function d(h){const m=h.target;m.removeEventListener("dispose",d);const x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(h){const m=h.target;m.removeEventListener("dispose",u);const x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function Og(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&gi("WebGLRenderer: "+i+" extension not supported."),r}}}function kg(n,e,t,i){const r={},s=new WeakMap;function a(p){const h=p.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete r[h.id];const m=s.get(h);m&&(e.remove(m),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function l(p,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(p){const h=p.attributes;for(const m in h)e.update(h[m],n.ARRAY_BUFFER)}function d(p){const h=[],m=p.index,x=p.attributes.position;let S=0;if(x===void 0)return;if(m!==null){const v=m.array;S=m.version;for(let T=0,M=v.length;T<M;T+=3){const y=v[T+0],w=v[T+1],R=v[T+2];h.push(y,w,w,R,R,y)}}else{const v=x.array;S=x.version;for(let T=0,M=v.length/3-1;T<M;T+=3){const y=T+0,w=T+1,R=T+2;h.push(y,w,w,R,R,y)}}const g=new(x.count>=65535?tc:ec)(h,1);g.version=S;const f=s.get(p);f&&e.remove(f),s.set(p,g)}function u(p){const h=s.get(p);if(h){const m=p.index;m!==null&&h.version<m.version&&d(p)}else d(p);return s.get(p)}return{get:l,update:c,getWireframeAttribute:u}}function zg(n,e,t){let i;function r(p){i=p}let s,a;function l(p){s=p.type,a=p.bytesPerElement}function c(p,h){n.drawElements(i,h,s,p*a),t.update(h,i,1)}function d(p,h,m){m!==0&&(n.drawElementsInstanced(i,h,s,p*a,m),t.update(h,i,m))}function u(p,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,m);let S=0;for(let g=0;g<m;g++)S+=h[g];t.update(S,i,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=u}function Gg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Hg(n,e,t){const i=new WeakMap,r=new gt;function s(a,l,c){const d=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=u!==void 0?u.length:0;let h=i.get(l);if(h===void 0||h.count!==p){let A=function(){R.dispose(),i.delete(l),l.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();const m=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],v=l.morphAttributes.color||[];let T=0;m===!0&&(T=1),x===!0&&(T=2),S===!0&&(T=3);let M=l.attributes.position.count*T,y=1;M>e.maxTextureSize&&(y=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*y*4*p),R=new Zl(w,M,y,p);R.type=sn,R.needsUpdate=!0;const b=T*4;for(let P=0;P<p;P++){const D=g[P],B=f[P],I=v[P],N=M*y*4*P;for(let F=0;F<D.count;F++){const H=F*b;m===!0&&(r.fromBufferAttribute(D,F),w[N+H+0]=r.x,w[N+H+1]=r.y,w[N+H+2]=r.z,w[N+H+3]=0),x===!0&&(r.fromBufferAttribute(B,F),w[N+H+4]=r.x,w[N+H+5]=r.y,w[N+H+6]=r.z,w[N+H+7]=0),S===!0&&(r.fromBufferAttribute(I,F),w[N+H+8]=r.x,w[N+H+9]=r.y,w[N+H+10]=r.z,w[N+H+11]=I.itemSize===4?r.w:1)}}h={count:p,texture:R,size:new tt(M,y)},i.set(l,h),l.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let S=0;S<d.length;S++)m+=d[S];const x=l.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",d)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Vg(n,e,t,i,r){let s=new WeakMap;function a(d){const u=r.render.frame,p=d.geometry,h=e.get(d,p);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),d.isInstancedMesh&&(d.hasEventListener("dispose",c)===!1&&d.addEventListener("dispose",c),s.get(d)!==u&&(t.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,n.ARRAY_BUFFER),s.set(d,u))),d.isSkinnedMesh){const m=d.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return h}function l(){s=new WeakMap}function c(d){const u=d.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}const jg={[Il]:"LINEAR_TONE_MAPPING",[Ul]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[Ol]:"ACES_FILMIC_TONE_MAPPING",[zl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[kl]:"CUSTOM_TONE_MAPPING"};function Wg(n,e,t,i,r,s){const a=new Yt(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null;const d=new wn;d.setAttribute("position",new yn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new yn([0,2,0,0,2,0],2));const u=new Bp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new un(d,u),h=new Ta(-1,1,1,-1,0,1);let m=null,x=null,S=!1,g,f=null,v=[],T=!1;this.setSize=function(M,y){a.setSize(M,y),l!==null&&l.setSize(M,y),c!==null&&c.setSize(M,y);for(let w=0;w<v.length;w++){const R=v[w];R.setSize&&R.setSize(M,y)}},this.setEffects=function(M){v=M,T=v.length>0&&v[0].isRenderPass===!0;const y=a.width,w=a.height;v.length>0&&l===null&&(l=new Yt(y,w,{type:dn,depthBuffer:!1,stencilBuffer:!1}),c=new Yt(y,w,{type:dn,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<v.length;R++){const b=v[R];b.setSize&&b.setSize(y,w)}},this.begin=function(M,y){if(S||M.toneMapping===ln&&v.length===0)return!1;if(f=y,y!==null){const w=y.width,R=y.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return T===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=ln,!0},this.hasRenderPass=function(){return T},this.end=function(M,y){M.toneMapping=g,S=!0;let w=a,R=l;for(let b=0;b<v.length;b++){const A=v[b];A.enabled!==!1&&(A.render(M,R,w,y),A.needsSwap!==!1&&(w=R,R=R===l?c:l))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,u.defines={},Ke.getTransfer(m)===at&&(u.defines.SRGB_TRANSFER="");const b=jg[x];b&&(u.defines[b]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(f),M.render(p,h),f=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const uc=new Ft,ha=new ki(1,1),hc=new Zl,fc=new fp,pc=new rc,Xo=[],qo=[],$o=new Float32Array(16),Yo=new Float32Array(9),Ko=new Float32Array(4);function Si(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Xo[r];if(s===void 0&&(s=new Float32Array(r),Xo[r]=s),e!==0){i.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(s,l)}return s}function Mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function St(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ir(n,e){let t=qo[e];t===void 0&&(t=new Int32Array(e),qo[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Xg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2fv(this.addr,e),St(t,e)}}function $g(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;n.uniform3fv(this.addr,e),St(t,e)}}function Yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4fv(this.addr,e),St(t,e)}}function Kg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;Ko.set(i),n.uniformMatrix2fv(this.addr,!1,Ko),St(t,i)}}function Zg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;Yo.set(i),n.uniformMatrix3fv(this.addr,!1,Yo),St(t,i)}}function Jg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;$o.set(i),n.uniformMatrix4fv(this.addr,!1,$o),St(t,i)}}function Qg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ex(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2iv(this.addr,e),St(t,e)}}function tx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3iv(this.addr,e),St(t,e)}}function nx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4iv(this.addr,e),St(t,e)}}function ix(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2uiv(this.addr,e),St(t,e)}}function sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3uiv(this.addr,e),St(t,e)}}function ax(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4uiv(this.addr,e),St(t,e)}}function ox(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ha.compareFunction=t.isReversedDepthBuffer()?Ea:ya,s=ha):s=uc,t.setTexture2D(e||s,r)}function lx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fc,r)}function cx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||pc,r)}function dx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||hc,r)}function ux(n){switch(n){case 5126:return Xg;case 35664:return qg;case 35665:return $g;case 35666:return Yg;case 35674:return Kg;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return rx;case 36295:return sx;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return dx}}function hx(n,e){n.uniform1fv(this.addr,e)}function fx(n,e){const t=Si(e,this.size,2);n.uniform2fv(this.addr,t)}function px(n,e){const t=Si(e,this.size,3);n.uniform3fv(this.addr,t)}function mx(n,e){const t=Si(e,this.size,4);n.uniform4fv(this.addr,t)}function gx(n,e){const t=Si(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xx(n,e){const t=Si(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vx(n,e){const t=Si(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _x(n,e){n.uniform1iv(this.addr,e)}function bx(n,e){n.uniform2iv(this.addr,e)}function Mx(n,e){n.uniform3iv(this.addr,e)}function Sx(n,e){n.uniform4iv(this.addr,e)}function yx(n,e){n.uniform1uiv(this.addr,e)}function Ex(n,e){n.uniform2uiv(this.addr,e)}function wx(n,e){n.uniform3uiv(this.addr,e)}function Ax(n,e){n.uniform4uiv(this.addr,e)}function Tx(n,e,t){const i=this.cache,r=e.length,s=Ir(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=ha:a=uc;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||a,s[l])}function Cx(n,e,t){const i=this.cache,r=e.length,s=Ir(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||fc,s[a])}function Rx(n,e,t){const i=this.cache,r=e.length,s=Ir(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||pc,s[a])}function Nx(n,e,t){const i=this.cache,r=e.length,s=Ir(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||hc,s[a])}function Fx(n){switch(n){case 5126:return hx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return vx;case 5124:case 35670:return _x;case 35667:case 35671:return bx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return yx;case 36294:return Ex;case 36295:return wx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Nx}}class Dx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ux(t.type)}}class Px{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fx(t.type)}}class Lx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const l=r[s];l.setValue(e,t[l.id],i)}}}const _s=/(\w+)(\])?(\[|\.)?/g;function Zo(n,e){n.seq.push(e),n.map[e.id]=e}function Ix(n,e,t){const i=n.name,r=i.length;for(_s.lastIndex=0;;){const s=_s.exec(i),a=_s.lastIndex;let l=s[1];const c=s[2]==="]",d=s[3];if(c&&(l=l|0),d===void 0||d==="["&&a+2===r){Zo(t,d===void 0?new Dx(l,n,e):new Px(l,n,e));break}else{let p=t.map[l];p===void 0&&(p=new Lx(l),Zo(t,p)),t=p}}}class Mr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);Ix(l,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const l=t[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Jo(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ux=37297;let Bx=0;function Ox(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}const Qo=new Ge;function kx(n){Ke._getMatrix(Qo,Ke.workingColorSpace,n);const e=`mat3( ${Qo.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case Cr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function el(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Ox(n.getShaderSource(e),l)}else return s}function zx(n,e){const t=kx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Gx={[Il]:"Linear",[Ul]:"Reinhard",[Bl]:"Cineon",[Ol]:"ACESFilmic",[zl]:"AgX",[Gl]:"Neutral",[kl]:"Custom"};function Hx(n,e){const t=Gx[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pr=new X;function Vx(){Ke.getLuminanceCoefficients(pr);const n=pr.x.toFixed(4),e=pr.y.toFixed(4),t=pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Di).join(`
`)}function Wx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Di(n){return n!==""}function tl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fa(n){return n.replace(qx,Yx)}const $x=new Map;function Yx(n,e){let t=Xe[e];if(t===void 0){const i=$x.get(e);if(i!==void 0)t=Xe[i],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return fa(t)}const Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function il(n){return n.replace(Kx,Zx)}function Zx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rl(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Jx={[gr]:"SHADOWMAP_TYPE_PCF",[Fi]:"SHADOWMAP_TYPE_VSM"};function Qx(n){return Jx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ev={[Yn]:"ENVMAP_TYPE_CUBE",[_i]:"ENVMAP_TYPE_CUBE",[Dr]:"ENVMAP_TYPE_CUBE_UV"};function tv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":ev[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const nv={[_i]:"ENVMAP_MODE_REFRACTION"};function iv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const rv={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[jf]:"ENVMAP_BLENDING_MIX",[Wf]:"ENVMAP_BLENDING_ADD"};function sv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":rv[n.combine]||"ENVMAP_BLENDING_NONE"}function av(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ov(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,l=t.fragmentShader;const c=Qx(t),d=tv(t),u=iv(t),p=sv(t),h=av(t),m=jx(t),x=Wx(s),S=r.createProgram();let g,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Di).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Di).join(`
`),f.length>0&&(f+=`
`)):(g=[rl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Di).join(`
`),f=[rl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ln?"#define TONE_MAPPING":"",t.toneMapping!==ln?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ln?Hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,zx("linearToOutputTexel",t.outputColorSpace),Vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Di).join(`
`)),a=fa(a),a=tl(a,t),a=nl(a,t),l=fa(l),l=tl(l,t),l=nl(l,t),a=il(a),l=il(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===_o?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_o?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const T=v+g+a,M=v+f+l,y=Jo(r,r.VERTEX_SHADER,T),w=Jo(r,r.FRAGMENT_SHADER,M);r.attachShader(S,y),r.attachShader(S,w),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function R(D){if(n.debug.checkShaderErrors){const B=r.getProgramInfoLog(S)||"",I=r.getShaderInfoLog(y)||"",N=r.getShaderInfoLog(w)||"",F=B.trim(),H=I.trim(),j=N.trim();let te=!0,V=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,S,y,w);else{const K=el(r,y,"vertex"),J=el(r,w,"fragment");it("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+K+`
`+J)}else F!==""?ke("WebGLProgram: Program Info Log:",F):(H===""||j==="")&&(V=!1);V&&(D.diagnostics={runnable:te,programLog:F,vertexShader:{log:H,prefix:g},fragmentShader:{log:j,prefix:f}})}r.deleteShader(y),r.deleteShader(w),b=new Mr(r,S),A=Xx(r,S)}let b;this.getUniforms=function(){return b===void 0&&R(this),b};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(S,Ux)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bx++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=y,this.fragmentShader=w,this}let lv=0;class cv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new dv(e),t.set(e,i)),i}}class dv{constructor(e){this.id=lv++,this.code=e,this.usedTimes=0}}function uv(n){return n===Kn||n===wr||n===Ar}function hv(n,e,t,i,r,s){const a=new Jl,l=new cv,c=new Set,d=[],u=new Map,p=i.logarithmicDepthBuffer;let h=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function S(b,A,P,D,B,I){const N=D.fog,F=B.geometry,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,j=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,te=e.get(b.envMap||H,j),V=te&&te.mapping===Dr?te.image.height:null,K=m[b.type];b.precision!==null&&(h=i.getMaxPrecision(b.precision),h!==b.precision&&ke("WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,be=J!==void 0?J.length:0;let pe=0;F.morphAttributes.position!==void 0&&(pe=1),F.morphAttributes.normal!==void 0&&(pe=2),F.morphAttributes.color!==void 0&&(pe=3);let qe,Ne,ze,Y;if(K){const dt=tn[K];qe=dt.vertexShader,Ne=dt.fragmentShader}else{qe=b.vertexShader,Ne=b.fragmentShader;const dt=l.getVertexShaderStage(b),rt=l.getFragmentShaderStage(b);l.update(b,dt,rt),ze=dt.id,Y=rt.id}const Q=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),ve=B.isInstancedMesh===!0,se=B.isBatchedMesh===!0,Ae=!!b.map,je=!!b.matcap,oe=!!te,Le=!!b.aoMap,Ue=!!b.lightMap,Te=!!b.bumpMap&&b.wireframe===!1,nt=!!b.normalMap,ot=!!b.displacementMap,pt=!!b.emissiveMap,Oe=!!b.metalnessMap,He=!!b.roughnessMap,L=b.anisotropy>0,ht=b.clearcoat>0,Je=b.dispersion>0,C=b.retroreflectivity>0,_=b.iridescence>0,k=b.sheen>0,W=b.transmission>0,Z=L&&!!b.anisotropyMap,ae=ht&&!!b.clearcoatMap,le=ht&&!!b.clearcoatNormalMap,ee=ht&&!!b.clearcoatRoughnessMap,ie=_&&!!b.iridescenceMap,ce=_&&!!b.iridescenceThicknessMap,Fe=k&&!!b.sheenColorMap,me=k&&!!b.sheenRoughnessMap,de=!!b.specularMap,De=!!b.specularColorMap,Ie=!!b.specularIntensityMap,Ve=W&&!!b.transmissionMap,O=W&&!!b.thicknessMap,ue=!!b.gradientMap,ne=!!b.alphaMap,he=b.alphaTest>0,Me=!!b.alphaHash,re=!!b.extensions;let Pe=ln;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pe=n.toneMapping);const Ce={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:qe,fragmentShader:Ne,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:se,batchingColor:se&&B._colorsTexture!==null,instancing:ve,instancingColor:ve&&B.instanceColor!==null,instancingMorph:ve&&B.morphTexture!==null,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ae,matcap:je,envMap:oe,envMapMode:oe&&te.mapping,envMapCubeUVHeight:V,aoMap:Le,lightMap:Ue,bumpMap:Te,normalMap:nt,displacementMap:ot,emissiveMap:pt,normalMapObjectSpace:nt&&b.normalMapType===$f,normalMapTangentSpace:nt&&b.normalMapType===vo,packedNormalMap:nt&&b.normalMapType===vo&&uv(b.normalMap.format),metalnessMap:Oe,roughnessMap:He,anisotropy:L,anisotropyMap:Z,clearcoat:ht,clearcoatMap:ae,clearcoatNormalMap:le,clearcoatRoughnessMap:ee,dispersion:Je,retroreflection:C,iridescence:_,iridescenceMap:ie,iridescenceThicknessMap:ce,sheen:k,sheenColorMap:Fe,sheenRoughnessMap:me,specularMap:de,specularColorMap:De,specularIntensityMap:Ie,transmission:W,transmissionMap:Ve,thicknessMap:O,gradientMap:ue,opaque:b.transparent===!1&&b.blending===Li&&b.alphaToCoverage===!1,alphaMap:ne,alphaTest:he,alphaHash:Me,combine:b.combine,mapUv:Ae&&x(b.map.channel),aoMapUv:Le&&x(b.aoMap.channel),lightMapUv:Ue&&x(b.lightMap.channel),bumpMapUv:Te&&x(b.bumpMap.channel),normalMapUv:nt&&x(b.normalMap.channel),displacementMapUv:ot&&x(b.displacementMap.channel),emissiveMapUv:pt&&x(b.emissiveMap.channel),metalnessMapUv:Oe&&x(b.metalnessMap.channel),roughnessMapUv:He&&x(b.roughnessMap.channel),anisotropyMapUv:Z&&x(b.anisotropyMap.channel),clearcoatMapUv:ae&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:me&&x(b.sheenRoughnessMap.channel),specularMapUv:de&&x(b.specularMap.channel),specularColorMapUv:De&&x(b.specularColorMap.channel),specularIntensityMapUv:Ie&&x(b.specularIntensityMap.channel),transmissionMapUv:Ve&&x(b.transmissionMap.channel),thicknessMapUv:O&&x(b.thicknessMap.channel),alphaMapUv:ne&&x(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(nt||L),vertexNormals:!!F.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(Ae||ne),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||F.attributes.normal===void 0&&nt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:fe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:pe,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Ae&&b.map.isVideoTexture===!0&&Ke.getTransfer(b.map.colorSpace)===at,decodeVideoTextureEmissive:pt&&b.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(b.emissiveMap.colorSpace)===at,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===vn,flipSided:b.side===Pt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:re&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&b.extensions.multiDraw===!0||se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function g(b){const A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)A.push(P),A.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(f(A,b),v(A,b),A.push(n.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function f(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numSunLights),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numSunLightShadows),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function v(b,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function T(b){const A=m[b.type];let P;if(A){const D=tn[A];P=Lp.clone(D.uniforms)}else P=b.uniforms;return P}function M(b,A){let P=u.get(A);return P!==void 0?++P.usedTimes:(P=new ov(n,A,b,r),d.push(P),u.set(A,P)),P}function y(b){if(--b.usedTimes===0){const A=d.indexOf(b);d[A]=d[d.length-1],d.pop(),u.delete(b.cacheKey),b.destroy()}}function w(b){l.remove(b)}function R(){l.dispose()}return{getParameters:S,getProgramCacheKey:g,getUniforms:T,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:d,dispose:R}}function fv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function r(a,l,c){n.get(a)[l]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function pv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function sl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function al(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function l(h,m,x,S,g,f){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:m,material:x,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:g,group:f},n[e]=v):(v.id=h.id,v.object=h,v.geometry=m,v.material=x,v.materialVariant=a(h),v.groupOrder=S,v.renderOrder=h.renderOrder,v.z=g,v.group=f),e++,v}function c(h,m,x,S,g,f,v){v.reversedDepth===!0&&(g=-g);const T=l(h,m,x,S,g,f);x.transmission>0?i.push(T):x.transparent===!0?r.push(T):t.push(T)}function d(h,m,x,S,g,f){const v=l(h,m,x,S,g,f);x.transmission>0?i.unshift(v):x.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,m){t.length>1&&t.sort(h||pv),i.length>1&&i.sort(m||sl),r.length>1&&r.sort(m||sl)}function p(){for(let h=e,m=n.length;h<m;h++){const x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:d,finish:p,sort:u}}function mv(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new al,n.set(i,[a])):r>=s.length?(a=new al,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function gv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new et};break;case"SpotLight":t={position:new X,direction:new X,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function xv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let vv=0;function _v(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bv(n){const e=new gv,t=xv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new X);const r=new X,s=new bt,a=new bt;function l(d){let u=0,p=0,h=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let m=0,x=0,S=0,g=0,f=0,v=0,T=0,M=0,y=0,w=0,R=0,b=0,A=0,P=0;d.sort(_v);for(let B=0,I=d.length;B<I;B++){const N=d[B],F=N.color,H=N.intensity,j=N.distance;let te=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Kn?te=N.shadow.map.texture:te=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=F.r*H,p+=F.g*H,h+=F.b*H;else if(N.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(N.sh.coefficients[V],H);P++}else if(N.isSunLight){const V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const K=N.shadow,J=t.get(N);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[x]=J,i.sunShadowMap[x]=te;const be=K.getViewportCount();for(let pe=0;pe<be;pe++)i.sunShadowMatrix[S+pe]=K.getMatrix(pe),i.sunShadowCascade[S+pe]=K._cascadeData[pe];S+=be,x++}i.sun[m]=V,m++}else if(N.isDirectionalLight){const V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const K=N.shadow,J=t.get(N);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,i.directionalShadow[g]=J,i.directionalShadowMap[g]=te,i.directionalShadowMatrix[g]=N.shadow.matrix,y++}i.directional[g]=V,g++}else if(N.isSpotLight){const V=e.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(F).multiplyScalar(H),V.distance=j,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,i.spot[v]=V;const K=N.shadow;if(N.map&&(i.spotLightMap[b]=N.map,b++,K.updateMatrices(N),N.castShadow&&A++),i.spotLightMatrix[v]=K.matrix,N.castShadow){const J=t.get(N);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=te,R++}v++}else if(N.isRectAreaLight){const V=e.get(N);V.color.copy(F).multiplyScalar(H),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),i.rectArea[T]=V,T++}else if(N.isPointLight){const V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){const K=N.shadow,J=t.get(N);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,J.shadowCameraNear=K.camera.near,J.shadowCameraFar=K.camera.far,i.pointShadow[f]=J,i.pointShadowMap[f]=te,i.pointShadowMatrix[f]=N.shadow.matrix,w++}i.point[f]=V,f++}else if(N.isHemisphereLight){const V=e.get(N);V.skyColor.copy(N.color).multiplyScalar(H),V.groundColor.copy(N.groundColor).multiplyScalar(H),i.hemi[M]=V,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;const D=i.hash;(D.sunLength!==m||D.directionalLength!==g||D.pointLength!==f||D.spotLength!==v||D.rectAreaLength!==T||D.hemiLength!==M||D.numSunShadows!==x||D.numDirectionalShadows!==y||D.numPointShadows!==w||D.numSpotShadows!==R||D.numSpotMaps!==b||D.numLightProbes!==P)&&(i.sun.length=m,i.directional.length=g,i.spot.length=v,i.rectArea.length=T,i.point.length=f,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+b-A,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,D.sunLength=m,D.directionalLength=g,D.pointLength=f,D.spotLength=v,D.rectAreaLength=T,D.hemiLength=M,D.numSunShadows=x,D.numDirectionalShadows=y,D.numPointShadows=w,D.numSpotShadows=R,D.numSpotMaps=b,D.numLightProbes=P,i.version=vv++)}function c(d,u){let p=0,h=0,m=0,x=0,S=0,g=0;const f=u.matrixWorldInverse;for(let v=0,T=d.length;v<T;v++){const M=d[v];if(M.isSunLight){const y=i.sun[p];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(f),p++}else if(M.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),h++}else if(M.isSpotLight){const y=i.spot[x];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),x++}else if(M.isRectAreaLight){const y=i.rectArea[S];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),a.identity(),s.copy(M.matrixWorld),s.premultiply(f),a.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){const y=i.point[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),m++}else if(M.isHemisphereLight){const y=i.hemi[g];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(f),g++}}}return{setup:l,setupView:c,state:i}}function ol(n){const e=new bv(n),t=[],i=[],r=[];function s(h){p.camera=h,t.length=0,i.length=0,r.length=0}function a(h){t.push(h)}function l(h){i.push(h)}function c(h){r.push(h)}function d(){e.setup(t)}function u(h){e.setupView(t,h)}const p={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:p,setupLights:d,setupLightsView:u,pushLight:a,pushShadow:l,pushLightProbeGrid:c}}function Mv(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let l;return a===void 0?(l=new ol(n),e.set(r,[l])):s>=a.length?(l=new ol(n),a.push(l)):l=a[s],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ev=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],wv=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],ll=new bt,Ni=new X,bs=new X;function Av(n,e,t){let i=new ic;const r=new tt,s=new tt,a=new gt,l=new Op,c=new kp,d={},u=t.maxTextureSize,p={[$n]:Pt,[Pt]:$n,[vn]:vn},h=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Sv,fragmentShader:yv}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const x=new wn;x.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new un(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let f=this.type;this.render=function(w,R,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===wf&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);const A=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),B=n.state;B.setBlending(bn),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const I=f!==this.type;I&&R.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=w.length;N<F;N++){const H=w[N],j=H.shadow;if(j===void 0){ke("WebGLShadowMap:",H,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);const te=j.getFrameExtents();r.multiply(te),s.copy(j.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/te.x),r.x=s.x*te.x,j.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/te.y),r.y=s.y*te.y,j.mapSize.y=s.y));const V=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=V,j.map===null||I===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Fi){if(H.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Yt(r.x,r.y,{format:Kn,type:dn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),j.map.texture.name=H.name+".shadowMap",j.map.depthTexture=new ki(r.x,r.y,sn),j.map.depthTexture.name=H.name+".shadowMapDepth",j.map.depthTexture.format=En,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Et,j.map.depthTexture.magFilter=Et}else H.isPointLight?(j.map=new dc(r.x),j.map.depthTexture=new Dp(r.x,cn)):(j.map=new Yt(r.x,r.y),j.map.depthTexture=new ki(r.x,r.y,cn)),j.map.depthTexture.name=H.name+".shadowMap",j.map.depthTexture.format=En,this.type===gr?(j.map.depthTexture.compareFunction=V?Ea:ya,j.map.depthTexture.minFilter=Ct,j.map.depthTexture.magFilter=Ct):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Et,j.map.depthTexture.magFilter=Et);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==r.x||j.map.height!==r.y)&&j.map.setSize(r.x,r.y);const K=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();H.isPointLight!==!0&&j.updateMatrices(H,b);for(let J=0;J<K;J++){const be=j.getCamera(J);if(H.isPointLight){const pe=j.camera,qe=j.matrix,Ne=H.distance||pe.far;Ne!==pe.far&&(pe.far=Ne,pe.updateProjectionMatrix()),Ni.setFromMatrixPosition(H.matrixWorld),pe.position.copy(Ni),bs.copy(pe.position),bs.add(Ev[J]),pe.up.copy(wv[J]),pe.lookAt(bs),pe.updateMatrixWorld(),qe.makeTranslation(-Ni.x,-Ni.y,-Ni.z),ll.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),j._frustum.setFromProjectionMatrix(ll,pe.coordinateSystem,pe.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,J),n.clear();else{J===0&&(n.setRenderTarget(j.map),n.clear());const pe=j.getViewport(J);a.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),B.viewport(a)}i=j.getFrustum(J),M(R,b,be,H,this.type)}j.isPointLightShadow!==!0&&this.type===Fi&&v(j,b),j.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(A,P,D)};function v(w,R){const b=e.update(S);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Yt(r.x,r.y,{format:Kn,type:dn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,b,h,S,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,b,m,S,null)}function T(w,R,b,A){let P=null;const D=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)P=D;else if(P=b.isPointLight===!0?c:l,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const B=P.uuid,I=R.uuid;let N=d[B];N===void 0&&(N={},d[B]=N);let F=N[I];F===void 0&&(F=P.clone(),N[I]=F,R.addEventListener("dispose",y)),P=F}if(P.visible=R.visible,P.wireframe=R.wireframe,A===Fi?P.side=R.shadowSide!==null?R.shadowSide:R.side:P.side=R.shadowSide!==null?R.shadowSide:p[R.side],P.alphaMap=R.alphaMap,P.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,P.map=R.map,P.clipShadows=R.clipShadows,P.clippingPlanes=R.clippingPlanes,P.clipIntersection=R.clipIntersection,P.displacementMap=R.displacementMap,P.displacementScale=R.displacementScale,P.displacementBias=R.displacementBias,P.wireframeLinewidth=R.wireframeLinewidth,P.linewidth=R.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const B=n.properties.get(P);B.light=b}return P}function M(w,R,b,A,P){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Fi)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const I=e.update(w),N=w.material;if(Array.isArray(N)){const F=I.groups;for(let H=0,j=F.length;H<j;H++){const te=F[H],V=N[te.materialIndex];if(V&&V.visible){const K=T(w,V,A,P);w.onBeforeShadow(n,w,R,b,I,K,te),n.renderBufferDirect(b,null,I,K,w,te),w.onAfterShadow(n,w,R,b,I,K,te)}}}else if(N.visible){const F=T(w,N,A,P);w.onBeforeShadow(n,w,R,b,I,F,null),n.renderBufferDirect(b,null,I,F,w,null),w.onAfterShadow(n,w,R,b,I,F,null)}}const B=w.children;for(let I=0,N=B.length;I<N;I++)M(B[I],R,b,A,P)}function y(w){w.target.removeEventListener("dispose",y);for(const b in d){const A=d[b],P=w.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}function Tv(n,e){function t(){let O=!1;const ue=new gt;let ne=null;const he=new gt(0,0,0,0);return{setMask:function(Me){ne!==Me&&!O&&(n.colorMask(Me,Me,Me,Me),ne=Me)},setLocked:function(Me){O=Me},setClear:function(Me,re,Pe,Ce,dt){dt===!0&&(Me*=Ce,re*=Ce,Pe*=Ce),ue.set(Me,re,Pe,Ce),he.equals(ue)===!1&&(n.clearColor(Me,re,Pe,Ce),he.copy(ue))},reset:function(){O=!1,ne=null,he.set(-1,0,0,0)}}}function i(){let O=!1,ue=!1,ne=null,he=null,Me=null;return{setReversed:function(re){if(ue!==re){const Pe=e.get("EXT_clip_control");re?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ue=re;const Ce=Me;Me=null,this.setClear(Ce)}},getReversed:function(){return ue},setTest:function(re){re?Q(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(re){ne!==re&&!O&&(n.depthMask(re),ne=re)},setFunc:function(re){if(ue&&(re=ap[re]),he!==re){switch(re){case As:n.depthFunc(n.NEVER);break;case Ts:n.depthFunc(n.ALWAYS);break;case Cs:n.depthFunc(n.LESS);break;case Ui:n.depthFunc(n.LEQUAL);break;case Rs:n.depthFunc(n.EQUAL);break;case Ns:n.depthFunc(n.GEQUAL);break;case Fs:n.depthFunc(n.GREATER);break;case Ds:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=re}},setLocked:function(re){O=re},setClear:function(re){Me!==re&&(Me=re,ue&&(re=1-re),n.clearDepth(re))},reset:function(){O=!1,ne=null,he=null,Me=null,ue=!1}}}function r(){let O=!1,ue=null,ne=null,he=null,Me=null,re=null,Pe=null,Ce=null,dt=null;return{setTest:function(rt){O||(rt?Q(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(rt){ue!==rt&&!O&&(n.stencilMask(rt),ue=rt)},setFunc:function(rt,Gt,Zt){(ne!==rt||he!==Gt||Me!==Zt)&&(n.stencilFunc(rt,Gt,Zt),ne=rt,he=Gt,Me=Zt)},setOp:function(rt,Gt,Zt){(re!==rt||Pe!==Gt||Ce!==Zt)&&(n.stencilOp(rt,Gt,Zt),re=rt,Pe=Gt,Ce=Zt)},setLocked:function(rt){O=rt},setClear:function(rt){dt!==rt&&(n.clearStencil(rt),dt=rt)},reset:function(){O=!1,ue=null,ne=null,he=null,Me=null,re=null,Pe=null,Ce=null,dt=null}}}const s=new t,a=new i,l=new r,c=new WeakMap,d=new WeakMap;let u={},p={},h={},m=new WeakMap,x=[],S=null,g=!1,f=null,v=null,T=null,M=null,y=null,w=null,R=null,b=new et(0,0,0),A=0,P=!1,D=null,B=null,I=null,N=null,F=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,te=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),j=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),j=te>=2);let K=null,J={};const be=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),qe=new gt().fromArray(be),Ne=new gt().fromArray(pe);function ze(O,ue,ne,he){const Me=new Uint8Array(4),re=n.createTexture();n.bindTexture(O,re),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<ne;Pe++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(ue+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return re}const Y={};Y[n.TEXTURE_2D]=ze(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=ze(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=ze(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=ze(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Q(n.DEPTH_TEST),a.setFunc(Ui),Te(!1),nt(po),Q(n.CULL_FACE),Le(bn);function Q(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function fe(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function ve(O,ue){return h[O]!==ue?(n.bindFramebuffer(O,ue),h[O]=ue,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ue),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function se(O,ue){let ne=x,he=!1;if(O){ne=m.get(ue),ne===void 0&&(ne=[],m.set(ue,ne));const Me=O.textures;if(ne.length!==Me.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Pe=Me.length;re<Pe;re++)ne[re]=n.COLOR_ATTACHMENT0+re;ne.length=Me.length,he=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,he=!0);he&&n.drawBuffers(ne)}function Ae(O){return S!==O?(n.useProgram(O),S=O,!0):!1}const je={[pi]:n.FUNC_ADD,[Tf]:n.FUNC_SUBTRACT,[Cf]:n.FUNC_REVERSE_SUBTRACT};je[Rf]=n.MIN,je[Nf]=n.MAX;const oe={[Ff]:n.ZERO,[Df]:n.ONE,[Pf]:n.SRC_COLOR,[Dl]:n.SRC_ALPHA,[kf]:n.SRC_ALPHA_SATURATE,[Bf]:n.DST_COLOR,[If]:n.DST_ALPHA,[Lf]:n.ONE_MINUS_SRC_COLOR,[Pl]:n.ONE_MINUS_SRC_ALPHA,[Of]:n.ONE_MINUS_DST_COLOR,[Uf]:n.ONE_MINUS_DST_ALPHA,[zf]:n.CONSTANT_COLOR,[Gf]:n.ONE_MINUS_CONSTANT_COLOR,[Hf]:n.CONSTANT_ALPHA,[Vf]:n.ONE_MINUS_CONSTANT_ALPHA};function Le(O,ue,ne,he,Me,re,Pe,Ce,dt,rt){if(O===bn){g===!0&&(fe(n.BLEND),g=!1);return}if(g===!1&&(Q(n.BLEND),g=!0),O!==Af){if(O!==f||rt!==P){if((v!==pi||y!==pi)&&(n.blendEquation(n.FUNC_ADD),v=pi,y=pi),rt)switch(O){case Li:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mo:n.blendFunc(n.ONE,n.ONE);break;case go:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",O);break}else switch(O){case Li:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case go:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xo:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",O);break}T=null,M=null,w=null,R=null,b.set(0,0,0),A=0,f=O,P=rt}return}Me=Me||ue,re=re||ne,Pe=Pe||he,(ue!==v||Me!==y)&&(n.blendEquationSeparate(je[ue],je[Me]),v=ue,y=Me),(ne!==T||he!==M||re!==w||Pe!==R)&&(n.blendFuncSeparate(oe[ne],oe[he],oe[re],oe[Pe]),T=ne,M=he,w=re,R=Pe),(Ce.equals(b)===!1||dt!==A)&&(n.blendColor(Ce.r,Ce.g,Ce.b,dt),b.copy(Ce),A=dt),f=O,P=!1}function Ue(O,ue){O.side===vn?fe(n.CULL_FACE):Q(n.CULL_FACE);let ne=O.side===Pt;ue&&(ne=!ne),Te(ne),O.blending===Li&&O.transparent===!1?Le(bn):Le(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const he=O.stencilWrite;l.setTest(he),he&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),pt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Te(O){D!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),D=O)}function nt(O){O!==yf?(Q(n.CULL_FACE),O!==B&&(O===po?n.cullFace(n.BACK):O===Ef?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),B=O}function ot(O){O!==I&&(j&&n.lineWidth(O),I=O)}function pt(O,ue,ne){O?(Q(n.POLYGON_OFFSET_FILL),(N!==ue||F!==ne)&&(N=ue,F=ne,a.getReversed()&&(ue=-ue),n.polygonOffset(ue,ne))):fe(n.POLYGON_OFFSET_FILL)}function Oe(O){O?Q(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function He(O){O===void 0&&(O=n.TEXTURE0+H-1),K!==O&&(n.activeTexture(O),K=O)}function L(O,ue,ne){ne===void 0&&(K===null?ne=n.TEXTURE0+H-1:ne=K);let he=J[ne];he===void 0&&(he={type:void 0,texture:void 0},J[ne]=he),(he.type!==O||he.texture!==ue)&&(K!==ne&&(n.activeTexture(ne),K=ne),n.bindTexture(O,ue||Y[O]),he.type=O,he.texture=ue)}function ht(){const O=J[K];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Je(){try{n.compressedTexImage2D(...arguments)}catch(O){it("WebGLState:",O)}}function C(){try{n.compressedTexImage3D(...arguments)}catch(O){it("WebGLState:",O)}}function _(){try{n.texSubImage2D(...arguments)}catch(O){it("WebGLState:",O)}}function k(){try{n.texSubImage3D(...arguments)}catch(O){it("WebGLState:",O)}}function W(){try{n.compressedTexSubImage2D(...arguments)}catch(O){it("WebGLState:",O)}}function Z(){try{n.compressedTexSubImage3D(...arguments)}catch(O){it("WebGLState:",O)}}function ae(){try{n.texStorage2D(...arguments)}catch(O){it("WebGLState:",O)}}function le(){try{n.texStorage3D(...arguments)}catch(O){it("WebGLState:",O)}}function ee(){try{n.texImage2D(...arguments)}catch(O){it("WebGLState:",O)}}function ie(){try{n.texImage3D(...arguments)}catch(O){it("WebGLState:",O)}}function ce(O){return p[O]!==void 0?p[O]:n.getParameter(O)}function Fe(O,ue){p[O]!==ue&&(n.pixelStorei(O,ue),p[O]=ue)}function me(O){qe.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),qe.copy(O))}function de(O){Ne.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Ne.copy(O))}function De(O,ue){let ne=d.get(ue);ne===void 0&&(ne=new WeakMap,d.set(ue,ne));let he=ne.get(O);he===void 0&&(he=n.getUniformBlockIndex(ue,O.name),ne.set(O,he))}function Ie(O,ue){const he=d.get(ue).get(O);c.get(ue)!==he&&(n.uniformBlockBinding(ue,he,O.__bindingPointIndex),c.set(ue,he))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},K=null,J={},h={},m=new WeakMap,x=[],S=null,g=!1,f=null,v=null,T=null,M=null,y=null,w=null,R=null,b=new et(0,0,0),A=0,P=!1,D=null,B=null,I=null,N=null,F=null,qe.set(0,0,n.canvas.width,n.canvas.height),Ne.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:Q,disable:fe,bindFramebuffer:ve,drawBuffers:se,useProgram:Ae,setBlending:Le,setMaterial:Ue,setFlipSided:Te,setCullFace:nt,setLineWidth:ot,setPolygonOffset:pt,setScissorTest:Oe,activeTexture:He,bindTexture:L,unbindTexture:ht,compressedTexImage2D:Je,compressedTexImage3D:C,texImage2D:ee,texImage3D:ie,pixelStorei:Fe,getParameter:ce,updateUBOMapping:De,uniformBlockBinding:Ie,texStorage2D:ae,texStorage3D:le,texSubImage2D:_,texSubImage3D:k,compressedTexSubImage2D:W,compressedTexSubImage3D:Z,scissor:me,viewport:de,reset:Ve}}function Cv(n,e,t,i,r,s,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new tt,u=new WeakMap,p=new Set;let h;const m=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(C,_){return x?new OffscreenCanvas(C,_):Nr("canvas")}function g(C,_,k){let W=1;const Z=Je(C);if((Z.width>k||Z.height>k)&&(W=k/Math.max(Z.width,Z.height)),W<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ae=Math.floor(W*Z.width),le=Math.floor(W*Z.height);h===void 0&&(h=S(ae,le));const ee=_?S(ae,le):h;return ee.width=ae,ee.height=le,ee.getContext("2d").drawImage(C,0,0,ae,le),ke("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ae+"x"+le+")."),ee}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function f(C){return C.generateMipmaps}function v(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,_,k,W,Z,ae=!1){if(C!==null){if(n[C]!==void 0)return n[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let le;W&&(le=e.get("EXT_texture_norm16"),le||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=_;if(_===n.RED&&(k===n.FLOAT&&(ee=n.R32F),k===n.HALF_FLOAT&&(ee=n.R16F),k===n.UNSIGNED_BYTE&&(ee=n.R8),k===n.UNSIGNED_SHORT&&le&&(ee=le.R16_EXT),k===n.SHORT&&le&&(ee=le.R16_SNORM_EXT)),_===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.R8UI),k===n.UNSIGNED_SHORT&&(ee=n.R16UI),k===n.UNSIGNED_INT&&(ee=n.R32UI),k===n.BYTE&&(ee=n.R8I),k===n.SHORT&&(ee=n.R16I),k===n.INT&&(ee=n.R32I)),_===n.RG&&(k===n.FLOAT&&(ee=n.RG32F),k===n.HALF_FLOAT&&(ee=n.RG16F),k===n.UNSIGNED_BYTE&&(ee=n.RG8),k===n.UNSIGNED_SHORT&&le&&(ee=le.RG16_EXT),k===n.SHORT&&le&&(ee=le.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.RG8UI),k===n.UNSIGNED_SHORT&&(ee=n.RG16UI),k===n.UNSIGNED_INT&&(ee=n.RG32UI),k===n.BYTE&&(ee=n.RG8I),k===n.SHORT&&(ee=n.RG16I),k===n.INT&&(ee=n.RG32I)),_===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),k===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),k===n.UNSIGNED_INT&&(ee=n.RGB32UI),k===n.BYTE&&(ee=n.RGB8I),k===n.SHORT&&(ee=n.RGB16I),k===n.INT&&(ee=n.RGB32I)),_===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),k===n.UNSIGNED_INT&&(ee=n.RGBA32UI),k===n.BYTE&&(ee=n.RGBA8I),k===n.SHORT&&(ee=n.RGBA16I),k===n.INT&&(ee=n.RGBA32I)),_===n.RGB&&(k===n.UNSIGNED_SHORT&&le&&(ee=le.RGB16_EXT),k===n.SHORT&&le&&(ee=le.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),_===n.RGBA){const ie=ae?Cr:Ke.getTransfer(Z);k===n.FLOAT&&(ee=n.RGBA32F),k===n.HALF_FLOAT&&(ee=n.RGBA16F),k===n.UNSIGNED_BYTE&&(ee=ie===at?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&le&&(ee=le.RGBA16_EXT),k===n.SHORT&&le&&(ee=le.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(C,_){let k;return C?_===null||_===cn||_===Oi?k=n.DEPTH24_STENCIL8:_===sn?k=n.DEPTH32F_STENCIL8:_===Bi&&(k=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===cn||_===Oi?k=n.DEPTH_COMPONENT24:_===sn?k=n.DEPTH_COMPONENT32F:_===Bi&&(k=n.DEPTH_COMPONENT16),k}function w(C,_){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==Et&&C.minFilter!==Ct?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function R(C){const _=C.target;_.removeEventListener("dispose",R),A(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&p.delete(_)}function b(C){const _=C.target;_.removeEventListener("dispose",b),D(_)}function A(C){const _=i.get(C);if(_.__webglInit===void 0)return;const k=C.source,W=m.get(k);if(W){const Z=W[_.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&P(C),Object.keys(W).length===0&&m.delete(k)}i.remove(C)}function P(C){const _=i.get(C);n.deleteTexture(_.__webglTexture);const k=C.source,W=m.get(k);delete W[_.__cacheKey],a.memory.textures--}function D(C){const _=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let Z=0;Z<_.__webglFramebuffer[W].length;Z++)n.deleteFramebuffer(_.__webglFramebuffer[W][Z]);else n.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)n.deleteFramebuffer(_.__webglFramebuffer[W]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const k=C.textures;for(let W=0,Z=k.length;W<Z;W++){const ae=i.get(k[W]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(k[W])}i.remove(C)}let B=0;function I(){B=0}function N(){return B}function F(C){B=C}function H(){const C=B;return C>=r.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,C}function j(C){const _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function te(C,_){const k=i.get(C);if(C.isVideoTexture&&L(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){const W=C.image;if(W===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(k,C,_);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+_)}function V(C,_){const k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){fe(k,C,_);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+_)}function K(C,_){const k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){fe(k,C,_);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+_)}function J(C,_){const k=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&k.__version!==C.version){ve(k,C,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+_)}const be={[Ps]:n.REPEAT,[_n]:n.CLAMP_TO_EDGE,[Ls]:n.MIRRORED_REPEAT},pe={[Et]:n.NEAREST,[Xf]:n.NEAREST_MIPMAP_NEAREST,[Xi]:n.NEAREST_MIPMAP_LINEAR,[Ct]:n.LINEAR,[Wr]:n.LINEAR_MIPMAP_NEAREST,[Vn]:n.LINEAR_MIPMAP_LINEAR},qe={[Kf]:n.NEVER,[tp]:n.ALWAYS,[Zf]:n.LESS,[ya]:n.LEQUAL,[Jf]:n.EQUAL,[Ea]:n.GEQUAL,[Qf]:n.GREATER,[ep]:n.NOTEQUAL};function Ne(C,_){if(_.type===sn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ct||_.magFilter===Wr||_.magFilter===Xi||_.magFilter===Vn||_.minFilter===Ct||_.minFilter===Wr||_.minFilter===Xi||_.minFilter===Vn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,be[_.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,be[_.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,be[_.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,pe[_.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,pe[_.minFilter]),_.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,qe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Et||_.minFilter!==Xi&&_.minFilter!==Vn||_.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ze(C,_){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",R));const W=_.source;let Z=m.get(W);Z===void 0&&(Z={},m.set(W,Z));const ae=j(_);if(ae!==C.__cacheKey){Z[ae]===void 0&&(Z[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Z[ae].usedTimes++;const le=Z[C.__cacheKey];le!==void 0&&(Z[C.__cacheKey].usedTimes--,le.usedTimes===0&&P(_)),C.__cacheKey=ae,C.__webglTexture=Z[ae].texture}return k}function Y(C,_,k){return Math.floor(Math.floor(C/k)/_)}function Q(C,_,k,W){const ae=C.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,k,W,_.data);else{ae.sort((Fe,me)=>Fe.start-me.start);let le=0;for(let Fe=1;Fe<ae.length;Fe++){const me=ae[le],de=ae[Fe],De=me.start+me.count,Ie=Y(de.start,_.width,4),Ve=Y(me.start,_.width,4);de.start<=De+1&&Ie===Ve&&Y(de.start+de.count-1,_.width,4)===Ie?me.count=Math.max(me.count,de.start+de.count-me.start):(++le,ae[le]=de)}ae.length=le+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let Fe=0,me=ae.length;Fe<me;Fe++){const de=ae[Fe],De=Math.floor(de.start/4),Ie=Math.ceil(de.count/4),Ve=De%_.width,O=Math.floor(De/_.width),ue=Ie,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,Ve,O,ue,ne,k,W,_.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function fe(C,_,k){let W=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=n.TEXTURE_3D);const Z=ze(C,_),ae=_.source;t.bindTexture(W,C.__webglTexture,n.TEXTURE0+k);const le=i.get(ae);if(ae.version!==le.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const ne=Ke.getPrimaries(Ke.workingColorSpace),he=_.colorSpace===Un?null:Ke.getPrimaries(_.colorSpace),Me=_.colorSpace===Un||ne===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let ie=g(_.image,!1,r.maxTextureSize);ie=ht(_,ie);const ce=s.convert(_.format,_.colorSpace),Fe=s.convert(_.type);let me=M(_.internalFormat,ce,Fe,_.normalized,_.colorSpace,_.isVideoTexture);Ne(W,_);let de;const De=_.mipmaps,Ie=_.isVideoTexture!==!0,Ve=le.__version===void 0||Z===!0,O=ae.dataReady,ue=w(_,ie);if(_.isDepthTexture)me=y(_.format===jn,_.type),Ve&&(Ie?t.texStorage2D(n.TEXTURE_2D,1,me,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,me,ie.width,ie.height,0,ce,Fe,null));else if(_.isDataTexture)if(De.length>0){Ie&&Ve&&t.texStorage2D(n.TEXTURE_2D,ue,me,De[0].width,De[0].height);for(let ne=0,he=De.length;ne<he;ne++)de=De[ne],Ie?O&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,ce,Fe,de.data):t.texImage2D(n.TEXTURE_2D,ne,me,de.width,de.height,0,ce,Fe,de.data);_.generateMipmaps=!1}else Ie?(Ve&&t.texStorage2D(n.TEXTURE_2D,ue,me,ie.width,ie.height),O&&Q(_,ie,ce,Fe)):t.texImage2D(n.TEXTURE_2D,0,me,ie.width,ie.height,0,ce,Fe,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ie&&Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,me,De[0].width,De[0].height,ie.depth);for(let ne=0,he=De.length;ne<he;ne++)if(de=De[ne],_.format!==$t)if(ce!==null)if(Ie){if(O)if(_.layerUpdates.size>0){const Me=zo(de.width,de.height,_.format,_.type);for(const re of _.layerUpdates){const Pe=de.data.subarray(re*Me/de.data.BYTES_PER_ELEMENT,(re+1)*Me/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,re,de.width,de.height,1,ce,Pe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,ie.depth,ce,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,me,de.width,de.height,ie.depth,0,de.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,ie.depth,ce,Fe,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,me,de.width,de.height,ie.depth,0,ce,Fe,de.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Ie&&Ve&&t.texStorage2D(n.TEXTURE_2D,ue,me,De[0].width,De[0].height);for(let ne=0,he=De.length;ne<he;ne++)de=De[ne],_.format!==$t?ce!==null?Ie?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,ce,de.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,me,de.width,de.height,0,de.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?O&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,ce,Fe,de.data):t.texImage2D(n.TEXTURE_2D,ne,me,de.width,de.height,0,ce,Fe,de.data)}else if(_.isDataArrayTexture)if(Ie){if(Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,me,ie.width,ie.height,ie.depth),O)if(_.layerUpdates.size>0){const ne=zo(ie.width,ie.height,_.format,_.type);for(const he of _.layerUpdates){const Me=ie.data.subarray(he*ne/ie.data.BYTES_PER_ELEMENT,(he+1)*ne/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,ie.width,ie.height,1,ce,Fe,Me)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ce,Fe,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,me,ie.width,ie.height,ie.depth,0,ce,Fe,ie.data);else if(_.isData3DTexture)Ie?(Ve&&t.texStorage3D(n.TEXTURE_3D,ue,me,ie.width,ie.height,ie.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ce,Fe,ie.data)):t.texImage3D(n.TEXTURE_3D,0,me,ie.width,ie.height,ie.depth,0,ce,Fe,ie.data);else if(_.isFramebufferTexture){if(Ve)if(Ie)t.texStorage2D(n.TEXTURE_2D,ue,me,ie.width,ie.height);else{let ne=ie.width,he=ie.height;for(let Me=0;Me<ue;Me++)t.texImage2D(n.TEXTURE_2D,Me,me,ne,he,0,ce,Fe,null),ne>>=1,he>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){const ne=n.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),ie.parentNode!==ne){ne.appendChild(ie),p.add(_),ne.onpaint=he=>{const Me=he.changedElements;for(const re of p)Me.includes(re.image)&&(re.needsUpdate=!0)},ne.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{const Me=n.RGBA,re=n.RGBA,Pe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Me,re,Pe,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(De.length>0){if(Ie&&Ve){const ne=Je(De[0]);t.texStorage2D(n.TEXTURE_2D,ue,me,ne.width,ne.height)}for(let ne=0,he=De.length;ne<he;ne++)de=De[ne],Ie?O&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ce,Fe,de):t.texImage2D(n.TEXTURE_2D,ne,me,ce,Fe,de);_.generateMipmaps=!1}else if(Ie){if(Ve){const ne=Je(ie);t.texStorage2D(n.TEXTURE_2D,ue,me,ne.width,ne.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,Fe,ie)}else t.texImage2D(n.TEXTURE_2D,0,me,ce,Fe,ie);f(_)&&v(W),le.__version=ae.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function ve(C,_,k){if(_.image.length!==6)return;const W=ze(C,_),Z=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);const ae=i.get(Z);if(Z.version!==ae.__version||W===!0){t.activeTexture(n.TEXTURE0+k);const le=Ke.getPrimaries(Ke.workingColorSpace),ee=_.colorSpace===Un?null:Ke.getPrimaries(_.colorSpace),ie=_.colorSpace===Un||le===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const ce=_.isCompressedTexture||_.image[0].isCompressedTexture,Fe=_.image[0]&&_.image[0].isDataTexture,me=[];for(let re=0;re<6;re++)!ce&&!Fe?me[re]=g(_.image[re],!0,r.maxCubemapSize):me[re]=Fe?_.image[re].image:_.image[re],me[re]=ht(_,me[re]);const de=me[0],De=s.convert(_.format,_.colorSpace),Ie=s.convert(_.type),Ve=M(_.internalFormat,De,Ie,_.normalized,_.colorSpace),O=_.isVideoTexture!==!0,ue=ae.__version===void 0||W===!0,ne=Z.dataReady;let he=w(_,de);Ne(n.TEXTURE_CUBE_MAP,_);let Me;if(ce){O&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,Ve,de.width,de.height);for(let re=0;re<6;re++){Me=me[re].mipmaps;for(let Pe=0;Pe<Me.length;Pe++){const Ce=Me[Pe];_.format!==$t?De!==null?O?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,Ce.width,Ce.height,De,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,Ve,Ce.width,Ce.height,0,Ce.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,Ce.width,Ce.height,De,Ie,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,Ve,Ce.width,Ce.height,0,De,Ie,Ce.data)}}}else{if(Me=_.mipmaps,O&&ue){Me.length>0&&he++;const re=Je(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,Ve,re.width,re.height)}for(let re=0;re<6;re++)if(Fe){O?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,me[re].width,me[re].height,De,Ie,me[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ve,me[re].width,me[re].height,0,De,Ie,me[re].data);for(let Pe=0;Pe<Me.length;Pe++){const dt=Me[Pe].image[re].image;O?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,dt.width,dt.height,De,Ie,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,Ve,dt.width,dt.height,0,De,Ie,dt.data)}}else{O?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,De,Ie,me[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ve,De,Ie,me[re]);for(let Pe=0;Pe<Me.length;Pe++){const Ce=Me[Pe];O?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,De,Ie,Ce.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,Ve,De,Ie,Ce.image[re])}}}f(_)&&v(n.TEXTURE_CUBE_MAP),ae.__version=Z.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function se(C,_,k,W,Z,ae){const le=s.convert(k.format,k.colorSpace),ee=s.convert(k.type),ie=M(k.internalFormat,le,ee,k.normalized,k.colorSpace),ce=i.get(_),Fe=i.get(k);if(Fe.__renderTarget=_,!ce.__hasExternalTextures){const me=Math.max(1,_.width>>ae),de=Math.max(1,_.height>>ae);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,ae,ie,me,de,_.depth,0,le,ee,null):t.texImage2D(Z,ae,ie,me,de,0,le,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),He(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,Z,Fe.__webglTexture,0,Oe(_)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,Z,Fe.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(C,_,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),_.depthBuffer){const W=_.depthTexture,Z=W&&W.isDepthTexture?W.type:null,ae=y(_.stencilBuffer,Z),le=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;He(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(_),ae,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(_),ae,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ae,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,C)}else{const W=_.textures;for(let Z=0;Z<W.length;Z++){const ae=W[Z],le=s.convert(ae.format,ae.colorSpace),ee=s.convert(ae.type),ie=M(ae.internalFormat,le,ee,ae.normalized,ae.colorSpace);He(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(_),ie,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(_),ie,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ie,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(C,_,k){const W=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=i.get(_.depthTexture);if(Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,_.depthTexture.addEventListener("dispose",R)),Z.__webglTexture===void 0){Z.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,_.depthTexture);const ce=s.convert(_.depthTexture.format),Fe=s.convert(_.depthTexture.type);let me;_.depthTexture.format===En?me=n.DEPTH_COMPONENT24:_.depthTexture.format===jn&&(me=n.DEPTH24_STENCIL8);for(let de=0;de<6;de++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,me,_.width,_.height,0,ce,Fe,null)}}else te(_.depthTexture,0);const ae=Z.__webglTexture,le=Oe(_),ee=W?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,ie=_.depthTexture.format===jn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===En)He(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,ae,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,ae,0);else if(_.depthTexture.format===jn)He(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,ae,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(C){const _=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){const W=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){const Z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",Z)};W.addEventListener("dispose",Z),_.__depthDisposeCallback=Z}_.__boundDepthTexture=W}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(k)for(let W=0;W<6;W++)je(_.__webglFramebuffer[W],C,W);else{const W=C.texture.mipmaps;W&&W.length>0?je(_.__webglFramebuffer[0],C,0):je(_.__webglFramebuffer,C,0)}else if(k){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=n.createRenderbuffer(),Ae(_.__webglDepthbuffer[W],C,!1);else{const Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=_.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,ae)}}else{const W=C.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Ae(_.__webglDepthbuffer,C,!1);else{const Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(C,_,k){const W=i.get(C);_!==void 0&&se(W.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&oe(C)}function Ue(C){const _=C.texture,k=i.get(C),W=i.get(_);C.addEventListener("dispose",b);const Z=C.textures,ae=C.isWebGLCubeRenderTarget===!0,le=Z.length>1;if(le||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=_.version,a.memory.textures++),ae){k.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[ee]=[];for(let ie=0;ie<_.mipmaps.length;ie++)k.__webglFramebuffer[ee][ie]=n.createFramebuffer()}else k.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let ee=0;ee<_.mipmaps.length;ee++)k.__webglFramebuffer[ee]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(le)for(let ee=0,ie=Z.length;ee<ie;ee++){const ce=i.get(Z[ee]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&He(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ee=0;ee<Z.length;ee++){const ie=Z[ee];k.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ee]);const ce=s.convert(ie.format,ie.colorSpace),Fe=s.convert(ie.type),me=M(ie.internalFormat,ce,Fe,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),de=Oe(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,me,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,k.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ae(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,_);for(let ee=0;ee<6;ee++)if(_.mipmaps&&_.mipmaps.length>0)for(let ie=0;ie<_.mipmaps.length;ie++)se(k.__webglFramebuffer[ee][ie],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else se(k.__webglFramebuffer[ee],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);f(_)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let ee=0,ie=Z.length;ee<ie;ee++){const ce=Z[ee],Fe=i.get(ce);let me=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,Fe.__webglTexture),Ne(me,ce),se(k.__webglFramebuffer,C,ce,n.COLOR_ATTACHMENT0+ee,me,0),f(ce)&&v(me)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,W.__webglTexture),Ne(ee,_),_.mipmaps&&_.mipmaps.length>0)for(let ie=0;ie<_.mipmaps.length;ie++)se(k.__webglFramebuffer[ie],C,_,n.COLOR_ATTACHMENT0,ee,ie);else se(k.__webglFramebuffer,C,_,n.COLOR_ATTACHMENT0,ee,0);f(_)&&v(ee),t.unbindTexture()}C.depthBuffer&&oe(C)}function Te(C){const _=C.textures;for(let k=0,W=_.length;k<W;k++){const Z=_[k];if(f(Z)){const ae=T(C),le=i.get(Z).__webglTexture;t.bindTexture(ae,le),v(ae),t.unbindTexture()}}}const nt=[],ot=[];function pt(C){if(C.samples>0){if(He(C)===!1){const _=C.textures,k=C.width,W=C.height;let Z=n.COLOR_BUFFER_BIT;const ae=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=i.get(C),ee=_.length>1;if(ee)for(let ce=0;ce<_.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);const ie=C.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ce=0;ce<_.length;ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);const Fe=i.get(_[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Fe,0)}n.blitFramebuffer(0,0,k,W,0,0,k,W,Z,n.NEAREST),c===!0&&(nt.length=0,ot.length=0,nt.push(n.COLOR_ATTACHMENT0+ce),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(nt.push(ae),ot.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ce=0;ce<_.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);const Fe=i.get(_[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,Fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){const _=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Oe(C){return Math.min(r.maxSamples,C.samples)}function He(C){const _=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function L(C){const _=a.render.frame;u.get(C)!==_&&(u.set(C,_),C.update())}function ht(C,_){const k=C.colorSpace,W=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Tr&&k!==Un&&(Ke.getTransfer(k)===at?(W!==$t||Z!==zt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",k)),_}function Je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(d.width=C.naturalWidth||C.width,d.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(d.width=C.displayWidth,d.height=C.displayHeight):(d.width=C.width,d.height=C.height),d}this.allocateTextureUnit=H,this.resetTextureUnits=I,this.getTextureUnits=N,this.setTextureUnits=F,this.setTexture2D=te,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=J,this.rebindTextures=Le,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=He,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Rv(n,e){function t(i,r=Un){let s;const a=Ke.getTransfer(r);if(i===zt)return n.UNSIGNED_BYTE;if(i===va)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_a)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vl)return n.BYTE;if(i===jl)return n.SHORT;if(i===Bi)return n.UNSIGNED_SHORT;if(i===xa)return n.INT;if(i===cn)return n.UNSIGNED_INT;if(i===sn)return n.FLOAT;if(i===dn)return n.HALF_FLOAT;if(i===ql)return n.ALPHA;if(i===$l)return n.RGB;if(i===$t)return n.RGBA;if(i===En)return n.DEPTH_COMPONENT;if(i===jn)return n.DEPTH_STENCIL;if(i===Yl)return n.RED;if(i===ba)return n.RED_INTEGER;if(i===Kn)return n.RG;if(i===Ma)return n.RG_INTEGER;if(i===Sa)return n.RGBA_INTEGER;if(i===xr||i===vr||i===_r||i===br)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_r)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===br)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Is||i===Us||i===Bs||i===Os)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Is)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Us)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bs)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Os)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ks||i===zs||i===Gs||i===Hs||i===Vs||i===wr||i===js)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ks||i===zs)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gs)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hs)return s.COMPRESSED_R11_EAC;if(i===Vs)return s.COMPRESSED_SIGNED_R11_EAC;if(i===wr)return s.COMPRESSED_RG11_EAC;if(i===js)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ws||i===Xs||i===qs||i===$s||i===Ys||i===Ks||i===Zs||i===Js||i===Qs||i===ea||i===ta||i===na||i===ia||i===ra)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ws)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xs)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qs)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$s)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ys)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ks)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zs)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Js)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qs)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ea)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ta)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===na)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ia)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ra)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sa||i===aa||i===oa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===sa)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===aa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===la||i===ca||i===Ar||i===da)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===la)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ca)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ar)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===da)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Oi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Dv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new sc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Kt({vertexShader:Nv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new un(new Vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pv extends Jn{constructor(e,t){super();const i=this;let r=null,s=1,a=null,l="local-floor",c=1,d=null,u=null,p=null,h=null,m=null,x=null;const S=typeof XRWebGLBinding<"u",g=new Dv,f={},v=t.getContextAttributes();let T=null,M=null;const y=[],w=[],R=new tt;let b=null,A=null;const P=new Wt;P.viewport=new gt;const D=new Wt;D.viewport=new gt;const B=[P,D],I=new Gp;let N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=y[Y];return Q===void 0&&(Q=new es,y[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=y[Y];return Q===void 0&&(Q=new es,y[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=y[Y];return Q===void 0&&(Q=new es,y[Y]=Q),Q.getHandSpace()};function H(Y){const Q=w.indexOf(Y.inputSource);if(Q===-1)return;const fe=y[Q];fe!==void 0&&(fe.update(Y.inputSource,Y.frame,d||a),fe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function j(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",te);for(let Y=0;Y<y.length;Y++){const Q=w[Y];Q!==null&&(w[Y]=null,y[Y].disconnect(Q))}N=null,F=null,g.reset();for(const Y in f)delete f[Y];if(e.setRenderTarget(T),m=null,h=null,p=null,r=null,M=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(R.width,R.height,!1),A!==null){const Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(Y){d=Y},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",j),r.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(R),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ve=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?jn:En,ve=v.stencil?Oi:cn);const Ae={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(Ae),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Yt(h.textureWidth,h.textureHeight,{format:$t,type:zt,depthTexture:new ki(h.textureWidth,h.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Yt(m.framebufferWidth,m.framebufferHeight,{format:$t,type:zt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await r.requestReferenceSpace(l),ze.setContext(r),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(Y){for(let Q=0;Q<Y.removed.length;Q++){const fe=Y.removed[Q],ve=w.indexOf(fe);ve>=0&&(w[ve]=null,y[ve].disconnect(fe))}for(let Q=0;Q<Y.added.length;Q++){const fe=Y.added[Q];let ve=w.indexOf(fe);if(ve===-1){for(let Ae=0;Ae<y.length;Ae++)if(Ae>=w.length){w.push(fe),ve=Ae;break}else if(w[Ae]===null){w[Ae]=fe,ve=Ae;break}if(ve===-1)break}const se=y[ve];se&&se.connect(fe)}}const V=new X,K=new X;function J(Y,Q,fe){V.setFromMatrixPosition(Q.matrixWorld),K.setFromMatrixPosition(fe.matrixWorld);const ve=V.distanceTo(K),se=Q.projectionMatrix.elements,Ae=fe.projectionMatrix.elements,je=se[14]/(se[10]-1),oe=se[14]/(se[10]+1),Le=(se[9]+1)/se[5],Ue=(se[9]-1)/se[5],Te=(se[8]-1)/se[0],nt=(Ae[8]+1)/Ae[0],ot=je*Te,pt=je*nt,Oe=ve/(-Te+nt),He=Oe*-Te;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(He),Y.translateZ(Oe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),se[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const L=je+Oe,ht=oe+Oe,Je=ot-He,C=pt+(ve-He),_=Le*oe/ht*L,k=Ue*oe/ht*L;Y.projectionMatrix.makePerspective(Je,C,_,k,L,ht),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function be(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let Q=Y.near,fe=Y.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),I.near=D.near=P.near=Q,I.far=D.far=P.far=fe,(N!==I.near||F!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,F=I.far),I.layers.mask=Y.layers.mask|6,P.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;const ve=Y.parent,se=I.cameras;be(I,ve);for(let Ae=0;Ae<se.length;Ae++)be(se[Ae],ve);se.length===2?J(I,P,D):I.projectionMatrix.copy(P.projectionMatrix),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),pe(Y,I,ve)};function pe(Y,Q,fe){fe===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(fe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ua*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Y){return f[Y]};let qe=null;function Ne(Y,Q){if(u=Q.getViewerPose(d||a),x=Q,u!==null){const fe=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let ve=!1;fe.length!==I.cameras.length&&(I.cameras.length=0,ve=!0);for(let oe=0;oe<fe.length;oe++){const Le=fe[oe];let Ue=null;if(m!==null)Ue=m.getViewport(Le);else{const nt=p.getViewSubImage(h,Le);Ue=nt.viewport,oe===0&&(e.setRenderTargetTextures(M,nt.colorTexture,nt.depthStencilTexture),e.setRenderTarget(M))}let Te=B[oe];Te===void 0&&(Te=new Wt,Te.layers.enable(oe),Te.viewport=new gt,B[oe]=Te),Te.matrix.fromArray(Le.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Le.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),oe===0&&(I.matrix.copy(Te.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ve===!0&&I.cameras.push(Te)}const se=r.enabledFeatures;if(se&&se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){p=i.getBinding();const oe=p.getDepthInformation(fe[0]);oe&&oe.isValid&&oe.texture&&g.init(oe,r.renderState)}if(se&&se.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let oe=0;oe<fe.length;oe++){const Le=fe[oe].camera;if(Le){let Ue=f[Le];Ue||(Ue=new sc,f[Le]=Ue);const Te=p.getCameraImage(Le);Ue.sourceTexture=Te}}}}for(let fe=0;fe<y.length;fe++){const ve=w[fe],se=y[fe];ve!==null&&se!==void 0&&se.update(ve,Q,d||a)}qe&&qe(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),x=null}const ze=new lc;ze.setAnimationLoop(Ne),this.setAnimationLoop=function(Y){qe=Y},this.dispose=function(){}}}const Lv=new bt,mc=new Ge;mc.set(-1,0,0,0,1,0,0,0,1);function Iv(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,ac(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,v,T,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),p(g,f)):f.isMeshPhongMaterial?(s(g,f),u(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),h(g,f),f.isMeshPhysicalMaterial&&m(g,f,M)):f.isMeshMatcapMaterial?(s(g,f),x(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),S(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&l(g,f)):f.isPointsMaterial?c(g,f,v,T):f.isSpriteMaterial?d(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Pt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Pt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const v=e.get(f),T=v.envMap,M=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(mc),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function l(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,v,T){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=T*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function p(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,v){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,f){f.matcap&&(g.matcap.value=f.matcap)}function S(g,f){const v=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Uv(n,e,t,i){let r={},s={},a=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const w=y.program;i.uniformBlockBinding(M,w)}function d(M,y){let w=r[M.id];w===void 0&&(g(M),w=u(M),r[M.id]=w,M.addEventListener("dispose",v));const R=y.program;i.updateUBOMapping(M,R);const b=e.render.frame;s[M.id]!==b&&(h(M),s[M.id]=b)}function u(M){const y=p();M.__bindingPointIndex=y;const w=n.createBuffer(),R=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,R,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,w),w}function p(){for(let M=0;M<l;M++)if(a.indexOf(M)===-1)return a.push(M),M;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const y=r[M.id],w=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,A=w.length;b<A;b++){const P=w[b];if(Array.isArray(P))for(let D=0,B=P.length;D<B;D++)m(P[D],b,D,R);else m(P,b,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,y,w,R){if(S(M,y,w,R)===!0){const b=M.__offset,A=M.value;if(Array.isArray(A)){let P=0;for(let D=0;D<A.length;D++){const B=A[D],I=f(B);x(B,M.__data,P),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(P+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(A,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function x(M,y,w){typeof M=="number"||typeof M=="boolean"?y[0]=M:M.isMatrix3?(y[0]=M.elements[0],y[1]=M.elements[1],y[2]=M.elements[2],y[3]=0,y[4]=M.elements[3],y[5]=M.elements[4],y[6]=M.elements[5],y[7]=0,y[8]=M.elements[6],y[9]=M.elements[7],y[10]=M.elements[8],y[11]=0):ArrayBuffer.isView(M)?y.set(new M.constructor(M.buffer,M.byteOffset,y.length)):M.toArray(y,w)}function S(M,y,w,R){const b=M.value,A=y+"_"+w;if(R[A]===void 0)return typeof b=="number"||typeof b=="boolean"?R[A]=b:ArrayBuffer.isView(b)?R[A]=b.slice():R[A]=b.clone(),!0;{const P=R[A];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return R[A]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(P.equals(b)===!1)return P.copy(b),!0}}return!1}function g(M){const y=M.uniforms;let w=0;const R=16;for(let A=0,P=y.length;A<P;A++){const D=Array.isArray(y[A])?y[A]:[y[A]];for(let B=0,I=D.length;B<I;B++){const N=D[B],F=Array.isArray(N.value)?N.value:[N.value];for(let H=0,j=F.length;H<j;H++){const te=F[H],V=f(te),K=w%R,J=K%V.boundary,be=K+J;w+=J,be!==0&&R-be<V.storage&&(w+=R-be),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=V.storage}}}const b=w%R;return b>0&&(w+=R-b),M.__size=w,M.__cache={},this}function f(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",M),y}function v(M){const y=M.target;y.removeEventListener("dispose",v);const w=a.indexOf(y.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function T(){for(const M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:c,update:d,dispose:T}}const Bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let en=null;function Ov(){return en===null&&(en=new Np(Bv,16,16,Kn,dn),en.name="DFG_LUT",en.minFilter=Ct,en.magFilter=Ct,en.wrapS=_n,en.wrapT=_n,en.generateMipmaps=!1,en.needsUpdate=!0),en}class kv{constructor(e={}){const{canvas:t=rp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:m=zt}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;const S=m,g=new Set([Sa,Ma,ba]),f=new Set([zt,cn,Bi,Oi,va,_a]),v=new Uint32Array(4),T=new Int32Array(4),M=new X;let y=null,w=null;const R=[],b=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let D=!1,B=null,I=null,N=null,F=null;this._outputColorSpace=kt;let H=0,j=0,te=null,V=-1,K=null;const J=new gt,be=new gt;let pe=null;const qe=new et(0);let Ne=0,ze=t.width,Y=t.height,Q=1,fe=null,ve=null;const se=new gt(0,0,ze,Y),Ae=new gt(0,0,ze,Y);let je=!1;const oe=new ic;let Le=!1,Ue=!1;const Te=new bt,nt=new X,ot=new gt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function He(){return te===null?Q:1}let L=i;function ht(E,U){return t.getContext(E,U)}let Je,C,_,k,W,Z,ae,le,ee,ie,ce,Fe,me,de,De,Ie,Ve,O,ue,ne,he,Me,re;try{const E={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ga}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Gt,!1),L===null){const U="webgl2";if(L=ht(U,E),L===null)throw ht(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(E){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Gt,!1),it("WebGLRenderer: "+E.message),E}function Pe(){Je=new Og(L),Je.init(),he=new Rv(L,Je),C=new Cg(L,Je,e,he),_=new Tv(L,Je),C.reversedDepthBuffer&&h&&_.buffers.depth.setReversed(!0),I=L.createFramebuffer(),N=L.createFramebuffer(),F=L.createFramebuffer(),k=new Gg(L),W=new fv,Z=new Cv(L,Je,_,W,C,he,k),ae=new Bg(P),le=new Vp(L),Me=new Ag(L,le),ee=new kg(L,le,k,Me),ie=new Vg(L,ee,le,Me,k),O=new Hg(L,C,Z),De=new Rg(W),ce=new hv(P,ae,Je,C,Me,De),Fe=new Iv(P,W),me=new mv,de=new Mv(Je),Ve=new wg(P,ae,_,ie,x,c),Ie=new Av(P,ie,C),re=new Uv(L,k,C,_),ue=new Tg(L,Je,k),ne=new zg(L,Je,k),k.programs=ce.programs,P.capabilities=C,P.extensions=Je,P.properties=W,P.renderLists=me,P.shadowMap=Ie,P.state=_,P.info=k}S!==zt&&(A=new Wg(S,t.width,t.height,l,r,s));const Ce=new Pv(P,L);this.xr=Ce,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=Je.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Je.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E!==void 0&&(Q=E,this.setSize(ze,Y,!1))},this.getSize=function(E){return E.set(ze,Y)},this.setSize=function(E,U,$=!0){if(Ce.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=E,Y=U,t.width=Math.floor(E*Q),t.height=Math.floor(U*Q),$===!0&&(t.style.width=E+"px",t.style.height=U+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(ze*Q,Y*Q).floor()},this.setDrawingBufferSize=function(E,U,$){ze=E,Y=U,Q=$,t.width=Math.floor(E*$),t.height=Math.floor(U*$),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(S===zt){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(J)},this.getViewport=function(E){return E.copy(se)},this.setViewport=function(E,U,$,z){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,U,$,z),_.viewport(J.copy(se).multiplyScalar(Q).round())},this.getScissor=function(E){return E.copy(Ae)},this.setScissor=function(E,U,$,z){E.isVector4?Ae.set(E.x,E.y,E.z,E.w):Ae.set(E,U,$,z),_.scissor(be.copy(Ae).multiplyScalar(Q).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(E){_.setScissorTest(je=E)},this.setOpaqueSort=function(E){fe=E},this.setTransparentSort=function(E){ve=E},this.getClearColor=function(E){return E.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,$=!0){let z=0;if(E){let G=!1;if(te!==null){const _e=te.texture.format;G=g.has(_e)}if(G){const _e=te.texture.type,ye=f.has(_e),xe=Ve.getClearColor(),Ee=Ve.getClearAlpha(),Re=xe.r,We=xe.g,Ye=xe.b;ye?(v[0]=Re,v[1]=We,v[2]=Ye,v[3]=Ee,L.clearBufferuiv(L.COLOR,0,v)):(T[0]=Re,T[1]=We,T[2]=Ye,T[3]=Ee,L.clearBufferiv(L.COLOR,0,T))}else z|=L.COLOR_BUFFER_BIT}U&&(z|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Gt,!1),Ve.dispose(),me.dispose(),de.dispose(),W.dispose(),ae.dispose(),ie.dispose(),Me.dispose(),re.dispose(),ce.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",La),Ce.removeEventListener("sessionend",Ia),Bn.stop()};function dt(E){E.preventDefault(),Mo("WebGLRenderer: Context Lost."),D=!0}function rt(){Mo("WebGLRenderer: Context Restored."),D=!1;const E=k.autoReset,U=Ie.enabled,$=Ie.autoUpdate,z=Ie.needsUpdate,G=Ie.type;Pe(),k.autoReset=E,Ie.enabled=U,Ie.autoUpdate=$,Ie.needsUpdate=z,Ie.type=G}function Gt(E){it("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Zt(E){const U=E.target;U.removeEventListener("dispose",Zt),xc(U)}function xc(E){vc(E),W.remove(E)}function vc(E){const U=W.get(E).programs;U!==void 0&&(U.forEach(function($){ce.releaseProgram($)}),E.isShaderMaterial&&ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,$,z,G,_e){U===null&&(U=pt);const ye=G.isMesh&&G.matrixWorld.determinantAffine()<0,xe=Mc(E,U,$,z,G);_.setMaterial(z,ye);let Ee=$.index,Re=1;if(z.wireframe===!0){if(Ee=ee.getWireframeAttribute($),Ee===void 0)return;Re=2}const We=$.drawRange,Ye=$.attributes.position;let we=We.start*Re,st=(We.start+We.count)*Re;_e!==null&&(we=Math.max(we,_e.start*Re),st=Math.min(st,(_e.start+_e.count)*Re)),Ee!==null?(we=Math.max(we,0),st=Math.min(st,Ee.count)):Ye!=null&&(we=Math.max(we,0),st=Math.min(st,Ye.count));const vt=st-we;if(vt<0||vt===1/0)return;Me.setup(G,z,xe,$,Ee);let ft,ct=ue;if(Ee!==null&&(ft=le.get(Ee),ct=ne,ct.setIndex(ft)),G.isMesh)z.wireframe===!0?(_.setLineWidth(z.wireframeLinewidth*He()),ct.setMode(L.LINES)):ct.setMode(L.TRIANGLES);else if(G.isLine){let wt=z.linewidth;wt===void 0&&(wt=1),_.setLineWidth(wt*He()),G.isLineSegments?ct.setMode(L.LINES):G.isLineLoop?ct.setMode(L.LINE_LOOP):ct.setMode(L.LINE_STRIP)}else G.isPoints?ct.setMode(L.POINTS):G.isSprite&&ct.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))ct.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const wt=G._multiDrawStarts,Se=G._multiDrawCounts,Rt=G._multiDrawCount,Qe=Ee?le.get(Ee).bytesPerElement:1,Bt=W.get(z).currentProgram.getUniforms();for(let Jt=0;Jt<Rt;Jt++)Bt.setValue(L,"_gl_DrawID",Jt),ct.render(wt[Jt]/Qe,Se[Jt])}else if(G.isInstancedMesh)ct.renderInstances(we,vt,G.count);else if($.isInstancedBufferGeometry){const wt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Se=Math.min($.instanceCount,wt);ct.renderInstances(we,vt,Se)}else ct.render(we,vt)};function Pa(E,U,$,z){B!==null&&E.isNodeMaterial&&B.setObject(z,E),Le===!0&&De.setState(E,$,!1),E.transparent===!0&&E.side===vn&&E.forceSinglePass===!1?(E.side=Pt,E.needsUpdate=!0,Wi(E,U,z),E.side=$n,E.needsUpdate=!0,Wi(E,U,z),E.side=vn):Wi(E,U,z)}this.compile=function(E,U,$=null){$===null&&($=E),B!==null&&B.renderStart(E,U,$),w=de.get($),w.init(U),b.push(w),$.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),E!==$&&E.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Ue=this.localClippingEnabled,Le=De.init(this.clippingPlanes,Ue),Le===!0&&De.setGlobalState(this.clippingPlanes,U),B!==null&&Ie.render(w.state.shadowsArray,$,U);const z=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const _e=G.material;if(_e)if(Array.isArray(_e))for(let ye=0;ye<_e.length;ye++){const xe=_e[ye];Pa(xe,$,U,G),z.add(xe)}else Pa(_e,$,U,G),z.add(_e)}),w=b.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(E,U,$=null){const z=this.compile(E,U,$);return new Promise(G=>{function _e(){if(z.forEach(function(ye){const Ee=W.get(ye).currentProgram;(Ee===void 0||Ee.isReady())&&z.delete(ye)}),z.size===0){G(E);return}setTimeout(_e,10)}Je.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Ur=null;function _c(E){Ur&&Ur(E)}function La(){Bn.stop()}function Ia(){Bn.start()}const Bn=new lc;Bn.setAnimationLoop(_c),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(E){Ur=E,Ce.setAnimationLoop(E),E===null?Bn.stop():Bn.start()},Ce.addEventListener("sessionstart",La),Ce.addEventListener("sessionend",Ia),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(E,U);const $=Ce.enabled===!0&&Ce.isPresenting===!0,z=A!==null&&(te===null||$)&&A.begin(P,te);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(U),U=Ce.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,U,te),w=de.get(E,b.length),w.init(U),w.state.textureUnits=Z.getTextureUnits(),b.push(w),Te.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),oe.setFromProjectionMatrix(Te,an,U.reversedDepth),Ue=this.localClippingEnabled,Le=De.init(this.clippingPlanes,Ue),y=me.get(E,R.length),y.init(),R.push(y),Ce.enabled===!0&&Ce.isPresenting===!0){const ye=P.xr.getDepthSensingMesh();ye!==null&&Br(ye,U,-1/0,P.sortObjects)}Br(E,U,0,P.sortObjects),y.finish(),B!==null&&B.updateLights(w.state.lightsArray),P.sortObjects===!0&&y.sort(fe,ve),Oe=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Oe&&Ve.addToRenderList(y,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Le===!0&&De.beginShadows();const G=w.state.shadowsArray;if(Ie.render(G,E,U),Le===!0&&De.endShadows(),(z&&A.hasRenderPass())===!1){const ye=y.opaque,xe=y.transmissive;if(w.setupLights(),U.isArrayCamera){const Ee=U.cameras;if(xe.length>0)for(let Re=0,We=Ee.length;Re<We;Re++){const Ye=Ee[Re];Ba(ye,xe,E,Ye)}Oe&&Ve.render(E);for(let Re=0,We=Ee.length;Re<We;Re++){const Ye=Ee[Re];Ua(y,E,Ye,Ye.viewport)}}else xe.length>0&&Ba(ye,xe,E,U),Oe&&Ve.render(E),Ua(y,E,U)}te!==null&&j===0&&(Z.updateMultisampleRenderTarget(te),Z.updateRenderTargetMipmap(te)),z&&A.end(P),E.isScene===!0&&E.onAfterRender(P,E,U),Me.resetDefaultState(),V=-1,K=null,b.pop(),b.length>0?(w=b[b.length-1],Z.setTextureUnits(w.state.textureUnits),Le===!0&&De.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,R.pop(),R.length>0?y=R[R.length-1]:y=null,B!==null&&B.renderEnd()};function Br(E,U,$,z){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLightProbeGrid)w.pushLightProbeGrid(E);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(oe)){z&&ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Te);const ye=ie.update(E),xe=E.material;xe.visible&&y.push(E,ye,xe,$,ot.z,null,U)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(oe))){const ye=ie.update(E),xe=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ot.copy(E.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),ot.copy(ye.boundingSphere.center)),ot.applyMatrix4(E.matrixWorld).applyMatrix4(Te)),Array.isArray(xe)){const Ee=ye.groups;for(let Re=0,We=Ee.length;Re<We;Re++){const Ye=Ee[Re],we=xe[Ye.materialIndex];we&&we.visible&&y.push(E,ye,we,$,ot.z,Ye,U)}}else xe.visible&&y.push(E,ye,xe,$,ot.z,null,U)}}const _e=E.children;for(let ye=0,xe=_e.length;ye<xe;ye++)Br(_e[ye],U,$,z)}function Ua(E,U,$,z){const{opaque:G,transmissive:_e,transparent:ye}=E;w.setupLightsView($),Le===!0&&De.setGlobalState(P.clippingPlanes,$),z&&_.viewport(J.copy(z)),G.length>0&&ji(G,U,$),_e.length>0&&ji(_e,U,$),ye.length>0&&ji(ye,U,$),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function Ba(E,U,$,z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){const we=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new Yt(1,1,{generateMipmaps:!0,type:we?dn:zt,minFilter:Vn,samples:Math.max(4,C.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const _e=w.state.transmissionRenderTarget[z.id],ye=z.viewport||J;_e.setSize(ye.z*P.transmissionResolutionScale,ye.w*P.transmissionResolutionScale);const xe=P.getRenderTarget(),Ee=P.getActiveCubeFace(),Re=P.getActiveMipmapLevel();P.setRenderTarget(_e),P.getClearColor(qe),Ne=P.getClearAlpha(),Ne<1&&P.setClearColor(16777215,.5),P.clear(),Oe&&Ve.render($);const We=P.toneMapping;P.toneMapping=ln;const Ye=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),Le===!0&&De.setGlobalState(P.clippingPlanes,z),ji(E,$,z),Z.updateMultisampleRenderTarget(_e),Z.updateRenderTargetMipmap(_e),Je.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let st=0,vt=U.length;st<vt;st++){const ft=U[st],{object:ct,geometry:wt,material:Se,group:Rt}=ft;if(Se.side===vn&&ct.layers.test(z.layers)){const Qe=Se.side;Se.side=Pt,Se.needsUpdate=!0,Oa(ct,$,z,wt,Se,Rt),Se.side=Qe,Se.needsUpdate=!0,we=!0}}we===!0&&(Z.updateMultisampleRenderTarget(_e),Z.updateRenderTargetMipmap(_e))}P.setRenderTarget(xe,Ee,Re),P.setClearColor(qe,Ne),Ye!==void 0&&(z.viewport=Ye),P.toneMapping=We}function ji(E,U,$){const z=U.isScene===!0?U.overrideMaterial:null;for(let G=0,_e=E.length;G<_e;G++){const ye=E[G],{object:xe,geometry:Ee,group:Re}=ye;let We=ye.material;We.allowOverride===!0&&z!==null&&(We=z),xe.layers.test($.layers)&&Oa(xe,U,$,Ee,We,Re)}}function Oa(E,U,$,z,G,_e){B!==null&&G.isNodeMaterial&&B.setObject(E,G),E.onBeforeRender(P,U,$,z,G,_e),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(P,U,$,z,E,_e),G.transparent===!0&&G.side===vn&&G.forceSinglePass===!1?(G.side=Pt,G.needsUpdate=!0,P.renderBufferDirect($,U,z,G,E,_e),G.side=$n,G.needsUpdate=!0,P.renderBufferDirect($,U,z,G,E,_e),G.side=vn):P.renderBufferDirect($,U,z,G,E,_e),E.onAfterRender(P,U,$,z,G,_e)}function Wi(E,U,$){U.isScene!==!0&&(U=pt);const z=W.get(E),G=w.state.lights,_e=w.state.shadowsArray,ye=G.state.version,xe=ce.getParameters(E,G.state,_e,U,$,w.state.lightProbeGridArray),Ee=ce.getProgramCacheKey(xe);let Re=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;const We=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=ae.get(E.envMap||z.environment,We),z.envMapRotation=z.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Re===void 0&&(E.addEventListener("dispose",Zt),Re=new Map,z.programs=Re);let Ye=Re.get(Ee);if(Ye!==void 0){if(z.currentProgram===Ye&&z.lightsStateVersion===ye)return za(E,xe),Ye}else xe.uniforms=ce.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,$,xe),E.onBeforeCompile(xe,P),Ye=ce.acquireProgram(xe,Ee),Re.set(Ee,Ye),z.uniforms=xe.uniforms;const we=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(we.clippingPlanes=De.uniform),za(E,xe),z.needsLights=yc(E),z.lightsStateVersion=ye,z.needsLights&&(we.ambientLightColor.value=G.state.ambient,we.lightProbe.value=G.state.probe,we.sunLights.value=G.state.sun,we.sunLightShadows.value=G.state.sunShadow,we.directionalLights.value=G.state.directional,we.directionalLightShadows.value=G.state.directionalShadow,we.spotLights.value=G.state.spot,we.spotLightShadows.value=G.state.spotShadow,we.rectAreaLights.value=G.state.rectArea,we.ltc_1.value=G.state.rectAreaLTC1,we.ltc_2.value=G.state.rectAreaLTC2,we.pointLights.value=G.state.point,we.pointLightShadows.value=G.state.pointShadow,we.hemisphereLights.value=G.state.hemi,we.sunShadowMatrix.value=G.state.sunShadowMatrix,we.sunShadowCascade.value=G.state.sunShadowCascade,we.directionalShadowMatrix.value=G.state.directionalShadowMatrix,we.spotLightMatrix.value=G.state.spotLightMatrix,we.spotLightMap.value=G.state.spotLightMap,we.pointShadowMatrix.value=G.state.pointShadowMatrix),z.lightProbeGrid=w.state.lightProbeGridArray.length>0,z.currentProgram=Ye,z.uniformsList=null,Ye}function ka(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Mr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function za(E,U){const $=W.get(E);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function bc(E,U){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;M.setFromMatrixPosition(U.matrixWorld);for(let $=0,z=E.length;$<z;$++){const G=E[$];if(G.texture!==null&&G.boundingBox.containsPoint(M))return G}return null}function Mc(E,U,$,z,G){U.isScene!==!0&&(U=pt),Z.resetTextureUnits();const _e=U.fog,ye=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,xe=te===null?P.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ke.workingColorSpace,Ee=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Re=ae.get(z.envMap||ye,Ee),We=z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ye=!!$.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),we=!!$.morphAttributes.position,st=!!$.morphAttributes.normal,vt=!!$.morphAttributes.color;let ft=ln;z.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ft=P.toneMapping);const ct=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,wt=ct!==void 0?ct.length:0,Se=W.get(z),Rt=w.state.lights;if(Le===!0&&(Ue===!0||E!==K)){const ut=E===K&&z.id===V;De.setState(z,E,ut)}let Qe=!1;z.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==Rt.state.version||Se.outputColorSpace!==xe||G.isBatchedMesh&&Se.batching===!1||!G.isBatchedMesh&&Se.batching===!0||G.isBatchedMesh&&Se.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Se.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Se.instancing===!1||!G.isInstancedMesh&&Se.instancing===!0||G.isSkinnedMesh&&Se.skinning===!1||!G.isSkinnedMesh&&Se.skinning===!0||G.isInstancedMesh&&Se.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Se.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Se.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Se.instancingMorph===!1&&G.morphTexture!==null||Se.envMap!==Re||z.fog===!0&&Se.fog!==_e||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==De.numPlanes||Se.numIntersection!==De.numIntersection)||Se.vertexAlphas!==We||Se.vertexTangents!==Ye||Se.morphTargets!==we||Se.morphNormals!==st||Se.morphColors!==vt||Se.toneMapping!==ft||Se.morphTargetsCount!==wt||!!Se.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Qe=!0):(Qe=!0,Se.__version=z.version);let Bt=Se.currentProgram;Qe===!0&&(Bt=Wi(z,U,G),B&&z.isNodeMaterial&&B.onUpdateProgram(z,Bt,Se));let Jt=!1,An=!1,Qn=!1;const lt=Bt.getUniforms(),xt=Se.uniforms;if(_.useProgram(Bt.program)&&(Jt=!0,An=!0,Qn=!0),z.id!==V&&(V=z.id,An=!0),Se.needsLights){const ut=bc(w.state.lightProbeGridArray,G);Se.lightProbeGrid!==ut&&(Se.lightProbeGrid=ut,An=!0)}if(Jt||K!==E){_.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),lt.setValue(L,"projectionMatrix",E.projectionMatrix),lt.setValue(L,"viewMatrix",E.matrixWorldInverse);const Cn=lt.map.cameraPosition;Cn!==void 0&&Cn.setValue(L,nt.setFromMatrixPosition(E.matrixWorld)),C.logarithmicDepthBuffer&&lt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&lt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,An=!0,Qn=!0)}if(Se.needsLights&&(Rt.state.sunShadowMap.length>0&&lt.setValue(L,"sunShadowMap",Rt.state.sunShadowMap,Z),Rt.state.directionalShadowMap.length>0&&lt.setValue(L,"directionalShadowMap",Rt.state.directionalShadowMap,Z),Rt.state.spotShadowMap.length>0&&lt.setValue(L,"spotShadowMap",Rt.state.spotShadowMap,Z),Rt.state.pointShadowMap.length>0&&lt.setValue(L,"pointShadowMap",Rt.state.pointShadowMap,Z)),G.isSkinnedMesh){lt.setOptional(L,G,"bindMatrix"),lt.setOptional(L,G,"bindMatrixInverse");const ut=G.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),lt.setValue(L,"boneTexture",ut.boneTexture,Z))}G.isBatchedMesh&&(lt.setOptional(L,G,"batchingTexture"),lt.setValue(L,"batchingTexture",G._matricesTexture,Z),lt.setOptional(L,G,"batchingIdTexture"),lt.setValue(L,"batchingIdTexture",G._indirectTexture,Z),lt.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&lt.setValue(L,"batchingColorTexture",G._colorsTexture,Z));const Tn=$.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&O.update(G,$,Bt),(An||Se.receiveShadow!==G.receiveShadow)&&(Se.receiveShadow=G.receiveShadow,lt.setValue(L,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(xt.envMapIntensity.value=U.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=Ov()),An){if(lt.setValue(L,"toneMappingExposure",P.toneMappingExposure),Se.needsLights&&Sc(xt,Qn),_e&&z.fog===!0&&Fe.refreshFogUniforms(xt,_e),Fe.refreshMaterialUniforms(xt,z,Q,Y,w.state.transmissionRenderTarget[E.id]),Se.needsLights&&Se.lightProbeGrid){const ut=Se.lightProbeGrid;xt.probesSH.value=ut.texture,xt.probesMin.value.copy(ut.boundingBox.min),xt.probesMax.value.copy(ut.boundingBox.max),xt.probesResolution.value.copy(ut.resolution)}Mr.upload(L,ka(Se),xt,Z)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Mr.upload(L,ka(Se),xt,Z),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&lt.setValue(L,"center",G.center),lt.setValue(L,"modelViewMatrix",G.modelViewMatrix),lt.setValue(L,"normalMatrix",G.normalMatrix),lt.setValue(L,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){const ut=z.uniformsGroups;for(let Cn=0,ei=ut.length;Cn<ei;Cn++){const Ha=ut[Cn];re.update(Ha,Bt),re.bind(Ha,Bt)}}return Bt}function Sc(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function yc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(E,U,$){const z=W.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),W.get(E.texture).__webglTexture=U,W.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:$,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){const $=W.get(E);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,$=0){te=E,H=U,j=$;let z=null,G=!1,_e=!1;if(E){const xe=W.get(E);if(xe.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(L.FRAMEBUFFER,xe.__webglFramebuffer),J.copy(E.viewport),be.copy(E.scissor),pe=E.scissorTest,_.viewport(J),_.scissor(be),_.setScissorTest(pe),V=-1;return}else if(xe.__webglFramebuffer===void 0)Z.setupRenderTarget(E);else if(xe.__hasExternalTextures)Z.rebindTextures(E,W.get(E.texture).__webglTexture,W.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const We=E.depthTexture;if(xe.__boundDepthTexture!==We){if(We!==null&&W.has(We)&&(E.width!==We.image.width||E.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(E)}}const Ee=E.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);const Re=W.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Re[U])?z=Re[U][$]:z=Re[U],G=!0):E.samples>0&&Z.useMultisampledRTT(E)===!1?z=W.get(E).__webglMultisampledFramebuffer:Array.isArray(Re)?z=Re[$]:z=Re,J.copy(E.viewport),be.copy(E.scissor),pe=E.scissorTest}else J.copy(se).multiplyScalar(Q).floor(),be.copy(Ae).multiplyScalar(Q).floor(),pe=je;if($!==0&&(z=I),_.bindFramebuffer(L.FRAMEBUFFER,z)&&_.drawBuffers(E,z),_.viewport(J),_.scissor(be),_.setScissorTest(pe),G){const xe=W.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,$)}else if(_e){const xe=U;for(let Ee=0;Ee<E.textures.length;Ee++){const Re=W.get(E.textures[Ee]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ee,Re.__webglTexture,$,xe)}}else if(E!==null&&$!==0){const xe=W.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,$)}V=-1};function Ga(E){const U=W.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=C.textureFormatReadable(E.format),U.__typeReadable=C.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,$,z,G,_e,ye,xe=0){if(!(E&&E.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=W.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){_.bindFramebuffer(L.FRAMEBUFFER,Ee);try{const Re=E.textures[xe],We=Re.format,Ye=Re.type;E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe);const we=Ga(Re);if(we.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-z&&$>=0&&$<=E.height-G&&L.readPixels(U,$,z,G,he.convert(We),he.convert(Ye),_e)}finally{const Re=te!==null?W.get(te).__webglFramebuffer:null;_.bindFramebuffer(L.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(E,U,$,z,G,_e,ye,xe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=W.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee)if(U>=0&&U<=E.width-z&&$>=0&&$<=E.height-G){_.bindFramebuffer(L.FRAMEBUFFER,Ee);const Re=E.textures[xe],We=Re.format,Ye=Re.type;E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe);const we=Ga(Re);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.bufferData(L.PIXEL_PACK_BUFFER,_e.byteLength,L.STREAM_READ),L.readPixels(U,$,z,G,he.convert(We),he.convert(Ye),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);const vt=te!==null?W.get(te).__webglFramebuffer:null;_.bindFramebuffer(L.FRAMEBUFFER,vt);const ft=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await sp(L,ft,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_e),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(st),L.deleteSync(ft),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,$=0){const z=Math.pow(2,-$),G=Math.floor(E.image.width*z),_e=Math.floor(E.image.height*z),ye=U!==null?U.x:0,xe=U!==null?U.y:0;Z.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,ye,xe,G,_e),_.unbindTexture()},this.copyTextureToTexture=function(E,U,$=null,z=null,G=0,_e=0){let ye,xe,Ee,Re,We,Ye,we,st,vt;const ft=E.isCompressedTexture?E.mipmaps[_e]:E.image;if($!==null)ye=$.max.x-$.min.x,xe=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,Re=$.min.x,We=$.min.y,Ye=$.isBox3?$.min.z:0;else{const xt=Math.pow(2,-G);ye=Math.floor(ft.width*xt),xe=Math.floor(ft.height*xt),E.isDataArrayTexture?Ee=ft.depth:E.isData3DTexture?Ee=Math.floor(ft.depth*xt):Ee=1,Re=0,We=0,Ye=0}z!==null?(we=z.x,st=z.y,vt=z.z):(we=0,st=0,vt=0);const ct=he.convert(U.format),wt=he.convert(U.type);let Se;U.isData3DTexture?(Z.setTexture3D(U,0),Se=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Z.setTexture2DArray(U,0),Se=L.TEXTURE_2D_ARRAY):(Z.setTexture2D(U,0),Se=L.TEXTURE_2D),_.activeTexture(L.TEXTURE0),_.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),_.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const Rt=_.getParameter(L.UNPACK_ROW_LENGTH),Qe=_.getParameter(L.UNPACK_IMAGE_HEIGHT),Bt=_.getParameter(L.UNPACK_SKIP_PIXELS),Jt=_.getParameter(L.UNPACK_SKIP_ROWS),An=_.getParameter(L.UNPACK_SKIP_IMAGES);_.pixelStorei(L.UNPACK_ROW_LENGTH,ft.width),_.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft.height),_.pixelStorei(L.UNPACK_SKIP_PIXELS,Re),_.pixelStorei(L.UNPACK_SKIP_ROWS,We),_.pixelStorei(L.UNPACK_SKIP_IMAGES,Ye);const Qn=E.isDataArrayTexture||E.isData3DTexture,lt=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const xt=W.get(E),Tn=W.get(U),ut=W.get(xt.__renderTarget),Cn=W.get(Tn.__renderTarget);_.bindFramebuffer(L.READ_FRAMEBUFFER,ut.__webglFramebuffer),_.bindFramebuffer(L.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let ei=0;ei<Ee;ei++)Qn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,W.get(E).__webglTexture,G,Ye+ei),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,W.get(U).__webglTexture,_e,vt+ei)),L.blitFramebuffer(Re,We,ye,xe,we,st,ye,xe,L.DEPTH_BUFFER_BIT,L.NEAREST);_.bindFramebuffer(L.READ_FRAMEBUFFER,null),_.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||W.has(E)){const xt=W.get(E),Tn=W.get(U);_.bindFramebuffer(L.READ_FRAMEBUFFER,N),_.bindFramebuffer(L.DRAW_FRAMEBUFFER,F);for(let ut=0;ut<Ee;ut++)Qn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.__webglTexture,G,Ye+ut):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,G),lt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tn.__webglTexture,_e,vt+ut):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Tn.__webglTexture,_e),G!==0?L.blitFramebuffer(Re,We,ye,xe,we,st,ye,xe,L.COLOR_BUFFER_BIT,L.NEAREST):lt?L.copyTexSubImage3D(Se,_e,we,st,vt+ut,Re,We,ye,xe):L.copyTexSubImage2D(Se,_e,we,st,Re,We,ye,xe);_.bindFramebuffer(L.READ_FRAMEBUFFER,null),_.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else lt?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Se,_e,we,st,vt,ye,xe,Ee,ct,wt,ft.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Se,_e,we,st,vt,ye,xe,Ee,ct,ft.data):L.texSubImage3D(Se,_e,we,st,vt,ye,xe,Ee,ct,wt,ft):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_e,we,st,ye,xe,ct,wt,ft.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_e,we,st,ft.width,ft.height,ct,ft.data):L.texSubImage2D(L.TEXTURE_2D,_e,we,st,ye,xe,ct,wt,ft);_.pixelStorei(L.UNPACK_ROW_LENGTH,Rt),_.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qe),_.pixelStorei(L.UNPACK_SKIP_PIXELS,Bt),_.pixelStorei(L.UNPACK_SKIP_ROWS,Jt),_.pixelStorei(L.UNPACK_SKIP_IMAGES,An),_e===0&&U.generateMipmaps&&L.generateMipmap(Se),_.unbindTexture()},this.initRenderTarget=function(E){W.get(E).__webglFramebuffer===void 0&&Z.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Z.setTextureCube(E,0):E.isData3DTexture?Z.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Z.setTexture2DArray(E,0):Z.setTexture2D(E,0),_.unbindTexture()},this.resetState=function(){H=0,j=0,te=null,_.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}const zv=({topColor:n="#5227FF",bottomColor:e="#FF9FFC",intensity:t=1,rotationSpeed:i=.3,interactive:r=!1,className:s="",glowAmount:a=.005,pillarWidth:l=3,pillarHeight:c=.4,noiseIntensity:d=.5,mixBlendMode:u="screen",pillarRotation:p=0,quality:h="high",lightMode:m=!1,vignette:x=.5})=>{const S=q.useRef(null),g=q.useRef(null),f=q.useRef(null),v=q.useRef(null),T=q.useRef(null),M=q.useRef(null),y=q.useRef(null),w=q.useRef(new tt(0,0)),R=q.useRef(0),b=q.useRef(i),[A,P]=q.useState(!0);return q.useEffect(()=>{const D=document.createElement("canvas");D.getContext("webgl")||D.getContext("experimental-webgl")||P(!1)},[]),q.useEffect(()=>{if(!S.current||!A)return;const D=S.current,B=D.clientWidth,I=D.clientHeight,N=new Mp;T.current=N;const F=new Ta(-1,1,1,-1,0,1);M.current=F;const H=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),j=H||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4;let te=h;j&&h==="high"&&(te="medium"),H&&h!=="low"&&(te="low");const V={low:{iterations:24,waveIterations:1,pixelRatio:.5,precision:"mediump",stepMultiplier:1.5},medium:{iterations:40,waveIterations:2,pixelRatio:.65,precision:"mediump",stepMultiplier:1.2},high:{iterations:80,waveIterations:4,pixelRatio:Math.min(window.devicePixelRatio,2),precision:"highp",stepMultiplier:1}},K=V[te]||V.medium;let J;try{J=new kv({antialias:!1,alpha:!0,powerPreference:te==="high"?"high-performance":"low-power",precision:K.precision,stencil:!1,depth:!1})}catch{P(!1);return}J.setSize(B,I),J.setPixelRatio(K.pixelRatio),D.appendChild(J.domElement),f.current=J;const be=He=>{const L=new et(He);return new X(L.r,L.g,L.b)},pe=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `,qe=`
      precision ${K.precision} float;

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
      uniform float uVignette;
      uniform float uRotCos;
      uniform float uRotSin;
      uniform float uPillarRotCos;
      uniform float uPillarRotSin;
      uniform float uWaveSin;
      uniform float uWaveCos;
      varying vec2 vUv;

      const float STEP_MULT = ${K.stepMultiplier.toFixed(1)};
      const int MAX_ITER = ${K.iterations};
      const int WAVE_ITER = ${K.waveIterations};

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
        if (uVignette > 0.0) {
          float vignette = 1.0 - smoothstep(0.35, 1.45, length(uv));
          result *= mix(1.0 - uVignette, 1.0, vignette);
        }
        if (uLightMode > 0.5) {
          float energy = max(result.r, max(result.g, result.b));
          vec3 hue = result / max(energy, 0.001);
          float coverage = smoothstep(0.025, 0.95, energy);
          hue = pow(clamp(hue, 0.0, 1.0), vec3(1.25));
          result = mix(vec3(1.0), hue, coverage * 0.94);
        }
        gl_FragColor = vec4(result, 1.0);
      }
    `,Ne=p*Math.PI/180,ze=Math.sin(.4),Y=Math.cos(.4),Q=new Kt({vertexShader:pe,fragmentShader:qe,uniforms:{uTime:{value:0},uResolution:{value:new tt(B,I)},uMouse:{value:w.current},uTopColor:{value:be(n)},uBottomColor:{value:be(e)},uIntensity:{value:t},uInteractive:{value:r},uGlowAmount:{value:a},uPillarWidth:{value:l},uPillarHeight:{value:c},uNoiseIntensity:{value:d},uLightMode:{value:m?1:0},uVignette:{value:x},uRotCos:{value:1},uRotSin:{value:0},uPillarRotCos:{value:Math.cos(Ne)},uPillarRotSin:{value:Math.sin(Ne)},uWaveSin:{value:ze},uWaveCos:{value:Y}},transparent:!0,depthWrite:!1,depthTest:!1});v.current=Q;const fe=new Vi(2,2);y.current=fe;const ve=new un(fe,Q);N.add(ve);let se=null;const Ae=He=>{if(!r||se)return;se=window.setTimeout(()=>{se=null},16);const L=D.getBoundingClientRect(),ht=(He.clientX-L.left)/L.width*2-1,Je=-((He.clientY-L.top)/L.height)*2+1;w.current.set(ht,Je)};r&&D.addEventListener("mousemove",Ae,{passive:!0});let je=!0;const oe=new IntersectionObserver(([He])=>{je=He.isIntersecting},{rootMargin:"100px 0px 100px 0px"});oe.observe(D);let Le=performance.now();const Te=1e3/(te==="low"?30:60),nt=He=>{if(!(!v.current||!f.current||!T.current||!M.current)){if(je){const L=He-Le;if(L>=Te){R.current+=.016*b.current;const ht=R.current;v.current.uniforms.uTime.value=ht,v.current.uniforms.uRotCos.value=Math.cos(ht*.3),v.current.uniforms.uRotSin.value=Math.sin(ht*.3),f.current.render(T.current,M.current),Le=He-L%Te}}g.current=requestAnimationFrame(nt)}};g.current=requestAnimationFrame(nt);let ot=null;const pt=()=>{ot&&clearTimeout(ot),ot=window.setTimeout(()=>{if(!f.current||!v.current||!S.current)return;const He=Math.max(1,S.current.clientWidth||B||360),L=Math.max(1,Math.min(S.current.clientHeight||I||1200,4096));He>0&&L>0&&(f.current.setSize(He,L),v.current.uniforms.uResolution.value.set(He,L))},100)};window.addEventListener("resize",pt,{passive:!0});let Oe=null;return typeof ResizeObserver<"u"&&D&&(Oe=new ResizeObserver(()=>{pt()}),Oe.observe(D)),()=>{window.removeEventListener("resize",pt),oe.disconnect(),Oe&&Oe.disconnect(),r&&D.removeEventListener("mousemove",Ae),g.current&&cancelAnimationFrame(g.current),f.current&&(f.current.dispose(),f.current.forceContextLoss(),D.contains(f.current.domElement)&&D.removeChild(f.current.domElement)),v.current&&v.current.dispose(),y.current&&y.current.dispose(),f.current=null,v.current=null,T.current=null,M.current=null,y.current=null,g.current=null}},[A,h]),q.useEffect(()=>{b.current=i},[i]),q.useEffect(()=>{if(!v.current)return;const D=B=>{const I=new et(B);return new X(I.r,I.g,I.b)};v.current.uniforms.uTopColor.value=D(n)},[n]),q.useEffect(()=>{if(!v.current)return;const D=B=>{const I=new et(B);return new X(I.r,I.g,I.b)};v.current.uniforms.uBottomColor.value=D(e)},[e]),q.useEffect(()=>{v.current&&(v.current.uniforms.uIntensity.value=t)},[t]),q.useEffect(()=>{v.current&&(v.current.uniforms.uInteractive.value=r)},[r]),q.useEffect(()=>{v.current&&(v.current.uniforms.uGlowAmount.value=a)},[a]),q.useEffect(()=>{v.current&&(v.current.uniforms.uPillarWidth.value=l)},[l]),q.useEffect(()=>{v.current&&(v.current.uniforms.uPillarHeight.value=c)},[c]),q.useEffect(()=>{v.current&&(v.current.uniforms.uNoiseIntensity.value=d)},[d]),q.useEffect(()=>{v.current&&(v.current.uniforms.uVignette.value=x)},[x]),q.useEffect(()=>{v.current&&(v.current.uniforms.uLightMode.value=m?1:0)},[m]),q.useEffect(()=>{if(!v.current)return;const D=p*Math.PI/180;v.current.uniforms.uPillarRotCos.value=Math.cos(D),v.current.uniforms.uPillarRotSin.value=Math.sin(D)},[p]),A?o.jsx("div",{ref:S,className:`light-pillar-container ${s}`,style:{mixBlendMode:u}}):o.jsx("div",{className:`light-pillar-fallback ${s}`,style:{mixBlendMode:u},children:"WebGL not supported"})};function Gv({className:n="",color:e="#CDB37F",duration:t=4}){const[i,r]=q.useState(!1);return q.useEffect(()=>{r(qn())},[]),i?o.jsx("div",{className:`pointer-events-none absolute inset-0 rounded-[32px] border border-[#CDB37F]/40 ${n}`}):o.jsxs("div",{className:`pointer-events-none absolute inset-0 rounded-[32px] overflow-hidden ${n}`,children:[o.jsx($e.div,{animate:{rotate:360},transition:{duration:t,repeat:1/0,ease:"linear"},className:"absolute -inset-[100%] w-[300%] h-[300%]",style:{background:`conic-gradient(from 0deg, transparent 0 340deg, ${e} 360deg)`}}),o.jsx("div",{className:"absolute inset-[1.5px] rounded-[30.5px] bg-[#07130E]/90 dark:bg-[#13261C]/90 backdrop-blur-md"})]})}function Hv(){const[n,e]=q.useState("faq-1"),[t,i]=q.useState(!1),[r,s]=q.useState(!1),a=h=>{switch(h){case"faq-1":return o.jsx(ja,{size:18,className:"text-[#8F6F2D] dark:text-brand-gold"});case"faq-2":return o.jsx(fl,{size:18,className:"text-[#8F6F2D] dark:text-brand-gold"});case"faq-3":return o.jsx(Wd,{size:18,className:"text-[#8F6F2D] dark:text-brand-gold"});case"faq-4":return o.jsx(xn,{size:18,className:"text-[#8F6F2D] dark:text-brand-gold"});case"faq-5":return o.jsx(ad,{size:18,className:"text-[#8F6F2D] dark:text-brand-gold"});default:return o.jsx(Wn,{size:18,className:"text-[#8F6F2D] dark:text-brand-gold"})}},[l,c]=q.useState({isOpen:!1,message:"Fechado no momento",color:"bg-red-500"});q.useEffect(()=>{i(qn());const h=()=>{const x=new Date,S=x.getDay(),g=x.getHours(),f=x.getMinutes(),v=g+f/60;S>=2&&S<=6?v>=11.5&&v<23.5?23.5-v<=1?c({isOpen:!0,message:"Aberto (Fecha em breve!)",color:"bg-amber-500 animate-pulse"}):c({isOpen:!0,message:"Aberto agora (Esperamos você!)",color:"bg-emerald-500"}):c({isOpen:!1,message:"Fechado no momento (Abre às 11:30)",color:"bg-red-500"}):S===0?v>=11.5&&v<16?16-v<=1?c({isOpen:!0,message:"Aberto (Fecha às 16:00!)",color:"bg-amber-500 animate-pulse"}):c({isOpen:!0,message:"Aberto para Almoço de Domingo!",color:"bg-emerald-500"}):c({isOpen:!1,message:"Fechado no momento (Aberto aos domingos para almoço)",color:"bg-red-500"}):c({isOpen:!1,message:"Fechado hoje (Manutenção Semanal)",color:"bg-red-500"})};h();const m=setInterval(h,6e4);return()=>clearInterval(m)},[]);const d=h=>{e(m=>m===h?null:h)};return o.jsxs("section",{id:"faq-localizacao",className:"py-20 lg:py-28 overflow-hidden relative isolate bg-[#07130E] text-[#FAF8F5] transition-colors duration-500 space-y-28 lg:space-y-36 w-full min-h-full",children:[o.jsxs("div",{className:"absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#07130E]","aria-hidden":"true",children:[o.jsx("div",{className:"absolute inset-0 w-full h-full bg-[#07130E] pointer-events-none"}),o.jsx("div",{className:"absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_80%_60%_at_50%_35%,rgba(20,56,39,0.32)_0%,rgba(7,19,14,0.96)_75%)] pointer-events-none"}),o.jsx("div",{className:"absolute inset-0 w-full h-full pointer-events-none",children:o.jsx(zv,{topColor:"#CDB37F",bottomColor:"#143827",intensity:1.2,rotationSpeed:.4,glowAmount:.008,pillarWidth:8.4,pillarHeight:1.6,noiseIntensity:.35,pillarRotation:0,interactive:!1,mixBlendMode:"normal",quality:"low",vignette:.75,className:"w-full h-full"})}),o.jsx("div",{className:"absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(6,18,12,0.6)_100%)] pointer-events-none"}),o.jsx("div",{className:"absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#07130E] via-[#07130E]/60 to-transparent pointer-events-none"}),o.jsx("div",{className:"absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07130E] via-[#07130E]/60 to-transparent pointer-events-none"})]}),o.jsxs("div",{id:"faq",className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:[o.jsxs("div",{"data-gsap-section":"true",className:"text-center mb-16 space-y-4",children:[o.jsxs("div",{"data-gsap-subtitle":"true",className:"inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#143827]/5 dark:bg-[#CDB37F]/10 border border-[#CDB37F]/40 mb-1",children:[o.jsx(Wn,{size:13,className:"text-brand-gold"}),o.jsx("span",{className:"text-brand-gold text-xs sm:text-sm font-bold tracking-[0.25em] uppercase font-sans",children:"Dúvidas Frequentes"})]}),o.jsx("h2",{"data-gsap-title":"true",className:"font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#143827] dark:text-[#FAF8F5] tracking-tight leading-[1.15] dark:bg-gradient-to-r dark:from-white dark:via-[#FAF8F5] dark:to-[#EADBBE] dark:bg-clip-text dark:text-transparent drop-shadow-[0_2px_24px_rgba(205,179,127,0.18)]",children:t?o.jsx("span",{children:"Tudo o que você precisa saber antes de nos visitar"}):o.jsx(Sf,{text:"Tudo o que você precisa saber antes de nos visitar",delay:.04,className:"font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#143827] dark:text-[#FAF8F5] dark:bg-gradient-to-r dark:from-white dark:via-[#FAF8F5] dark:to-[#EADBBE] dark:bg-clip-text dark:text-transparent justify-center"})}),o.jsxs("div",{className:"flex items-center justify-center space-x-3 pt-1",children:[o.jsx("div",{className:"w-12 h-[1px] bg-gradient-to-r from-transparent to-brand-gold/60"}),o.jsx("div",{className:"w-2 h-2 rotate-45 border border-brand-gold bg-[#FAF8F5] dark:bg-[#10241A]"}),o.jsx("div",{className:"w-12 h-[1px] bg-gradient-to-l from-transparent to-brand-gold/60"})]})]}),o.jsx($e.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.18,margin:"-40px 0px -40px 0px"},transition:{duration:.6,delay:.1},className:"space-y-4",children:Du.map(h=>{const m=n===h.id;return o.jsxs("div",{className:`backdrop-blur-md rounded-2xl overflow-hidden transition-all duration-300 ${m?"bg-gradient-to-br from-[#0D2218]/95 via-[#081710]/90 to-[#040C08]/95 border border-brand-gold/60 shadow-[0_0_28px_rgba(205,179,127,0.16),0_12px_32px_rgba(0,0,0,0.5)]":"bg-[#06140D]/80 hover:bg-[#091D13]/85 border border-[#CDB37F]/25 hover:border-brand-gold/50 shadow-lg shadow-black/40 hover:shadow-[0_0_20px_rgba(205,179,127,0.12)]"}`,children:[o.jsxs("button",{onClick:()=>d(h.id),"aria-expanded":m,className:"w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none group cursor-pointer",children:[o.jsxs("div",{className:"flex items-center space-x-4 pr-4",children:[o.jsx("div",{className:`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${m?"bg-gradient-to-br from-[#CDB37F]/30 to-[#143827]/60 border-brand-gold text-brand-gold shadow-[0_0_12px_rgba(205,179,127,0.3)] scale-105":"bg-[#091C13] border-[#CDB37F]/30 text-brand-gold group-hover:border-brand-gold/70 group-hover:bg-[#0E281B] group-hover:scale-105"}`,children:a(h.id)}),o.jsx("span",{className:"font-serif font-bold text-white text-base sm:text-lg tracking-tight group-hover:text-brand-gold transition-colors",children:h.question})]}),o.jsx("div",{className:`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${m?"rotate-180 bg-gradient-to-br from-[#CDB37F]/30 to-[#143827]/50 border-brand-gold text-brand-gold shadow-sm":"bg-[#091C13] border-[#CDB37F]/30 text-[#DDD5C7] group-hover:border-brand-gold/60 group-hover:text-brand-gold"}`,children:o.jsx(ml,{size:16})})]}),o.jsx(on,{initial:!1,children:m&&o.jsx($e.div,{initial:{height:0,opacity:0},animate:{height:"auto",opacity:1},exit:{height:0,opacity:0},transition:{duration:.3,ease:"easeInOut"},className:"overflow-hidden",children:o.jsx("div",{className:"p-5 sm:p-6 pt-0 text-[#DDD5C7] text-sm sm:text-base font-sans font-light leading-[1.8] tracking-wide border-t border-[#CDB37F]/15 mt-1",children:o.jsx("div",{className:"pt-4",children:h.answer})})})})]},h.id)})})]}),o.jsx("div",{id:"localizacao",className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-16 items-center",children:[o.jsxs("div",{"data-gsap-section":"true",className:"lg:col-span-5 space-y-8",children:[o.jsxs("div",{className:"space-y-3",children:[o.jsxs("div",{"data-gsap-subtitle":"true",className:"inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#143827]/10 via-[#CDB37F]/15 to-[#143827]/10 dark:from-[#CDB37F]/15 dark:via-[#CDB37F]/10 dark:to-[#143827]/20 border border-[#CDB37F]/50 mb-1 shadow-sm",children:[o.jsx(Wn,{size:13,className:"text-brand-gold"}),o.jsx("span",{className:"text-[#8F6F2D] dark:text-brand-gold text-xs sm:text-sm font-bold tracking-[0.25em] uppercase font-sans",children:"Localização & Funcionamento"})]}),o.jsx("h2",{"data-gsap-title":"true",className:"font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#143827] dark:text-[#FAF8F5] tracking-tight leading-[1.15] dark:bg-gradient-to-r dark:from-white dark:via-[#FAF8F5] dark:to-[#EADBBE] dark:bg-clip-text dark:text-transparent drop-shadow-[0_2px_24px_rgba(205,179,127,0.18)]",children:"Venha nos fazer uma visita ou peça em casa"}),o.jsxs("div",{className:"flex items-center space-x-3 pt-1",children:[o.jsx("div",{className:"w-12 h-[1px] bg-gradient-to-r from-transparent to-brand-gold/60"}),o.jsx("div",{className:"w-2 h-2 rotate-45 border border-brand-gold bg-[#FAF8F5] dark:bg-[#10241A]"}),o.jsx("div",{className:"w-12 h-[1px] bg-gradient-to-l from-transparent to-brand-gold/60"})]})]}),o.jsxs("div",{className:"inline-flex items-center space-x-3 bg-gradient-to-r from-white via-[#FAF6EE] to-white dark:from-[#13261C]/95 dark:via-[#193325]/90 dark:to-[#13261C]/95 backdrop-blur-md border border-brand-gold/45 p-3.5 px-5 rounded-2xl shadow-md shadow-brand-gold/5",children:[o.jsxs("span",{className:"relative flex h-3 w-3",children:[o.jsx("span",{className:`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${l.color}`}),o.jsx("span",{className:`relative inline-flex rounded-full h-3 w-3 ${l.color}`})]}),o.jsxs("span",{className:"text-xs sm:text-sm font-sans font-bold text-[#143827] dark:text-[#FAF8F5] uppercase tracking-wide",children:["Status: ",l.message]})]}),o.jsxs("div",{className:"space-y-6",children:[o.jsxs("div",{className:"flex items-start space-x-4 bg-gradient-to-br from-white/95 via-[#FDFBF7]/90 to-[#F6EDE2]/90 dark:from-[#13261C]/95 dark:via-[#162D21]/90 dark:to-[#0D1A13]/95 backdrop-blur-md p-5 rounded-2xl border border-[#EADBBE] dark:border-[#CDB37F]/35 shadow-md hover:border-brand-gold/50 transition-all duration-300",children:[o.jsx("div",{className:"p-3.5 rounded-2xl bg-gradient-to-br from-[#FAF0D7] to-[#E3C793] dark:from-[#CDB37F]/30 dark:via-[#CDB37F]/20 dark:to-[#143827]/50 border border-[#CDB37F]/60 shadow-md shadow-brand-gold/10 text-[#143827] dark:text-[#F3E2B8] shrink-0 mt-0.5 flex items-center justify-center",children:o.jsx(Td,{size:22,className:"text-[#8F6F2D] dark:text-brand-gold"})}),o.jsxs("div",{children:[o.jsxs("h4",{className:"font-sans font-bold text-[#143827] dark:text-[#FAF8F5] text-sm sm:text-base flex items-center gap-2",children:[o.jsx("span",{children:"Nosso Endereço"}),o.jsx("span",{className:"inline-block w-1.5 h-1.5 rounded-full bg-brand-gold"})]}),o.jsxs("p",{className:"text-xs sm:text-sm text-[#5C564D] dark:text-[#D1C9BE] mt-1.5 leading-relaxed",children:["Rua Marechal Deodoro, 707 - Centro",o.jsx("br",{}),"Araçatuba - SP • CEP 16010-300"]}),o.jsx("p",{className:"text-xs text-[#5C564D]/75 dark:text-[#D1C9BE]/70 mt-1.5",children:"*Fácil acesso e estacionamento conveniado nas proximidades."})]})]}),o.jsxs("div",{className:"flex items-start space-x-4 bg-gradient-to-br from-white/95 via-[#FDFBF7]/90 to-[#F6EDE2]/90 dark:from-[#13261C]/95 dark:via-[#162D21]/90 dark:to-[#0D1A13]/95 backdrop-blur-md p-5 rounded-2xl border border-[#EADBBE] dark:border-[#CDB37F]/35 shadow-md hover:border-brand-gold/50 transition-all duration-300",children:[o.jsx("div",{className:"p-3.5 rounded-2xl bg-gradient-to-br from-[#FAF0D7] to-[#E3C793] dark:from-[#CDB37F]/30 dark:via-[#CDB37F]/20 dark:to-[#143827]/50 border border-[#CDB37F]/60 shadow-md shadow-brand-gold/10 text-[#143827] dark:text-[#F3E2B8] shrink-0 mt-0.5 flex items-center justify-center",children:o.jsx(ja,{size:22,className:"text-[#8F6F2D] dark:text-brand-gold"})}),o.jsxs("div",{className:"flex-1",children:[o.jsxs("h4",{className:"font-sans font-bold text-[#143827] dark:text-[#FAF8F5] text-sm sm:text-base flex items-center gap-2",children:[o.jsx("span",{children:"Horário de Funcionamento"}),o.jsx("span",{className:"inline-block w-1.5 h-1.5 rounded-full bg-brand-gold"})]}),o.jsxs("div",{className:"text-xs sm:text-sm text-[#5C564D] dark:text-[#D1C9BE] mt-2 space-y-1.5",children:[o.jsxs("div",{className:"flex justify-between items-center gap-4 bg-white/60 dark:bg-black/25 p-2 px-3 rounded-xl border border-[#EADBBE]/40 dark:border-white/5",children:[o.jsx("span",{className:"font-medium",children:"Terça a Sábado:"}),o.jsx("span",{className:"font-bold text-[#143827] dark:text-[#FAF8F5]",children:"11:30 às 23:30"})]}),o.jsxs("div",{className:"flex justify-between items-center gap-4 bg-white/60 dark:bg-black/25 p-2 px-3 rounded-xl border border-[#EADBBE]/40 dark:border-white/5",children:[o.jsx("span",{className:"font-medium",children:"Domingo (Almoço):"}),o.jsx("span",{className:"font-bold text-[#143827] dark:text-[#FAF8F5]",children:"11:30 às 16:00"})]}),o.jsxs("div",{className:"flex justify-between items-center gap-4 bg-amber-500/10 dark:bg-amber-400/10 p-2 px-3 rounded-xl border border-amber-500/25",children:[o.jsx("span",{className:"font-medium",children:"Segunda-feira:"}),o.jsx("span",{className:"text-amber-700 dark:text-amber-300 font-bold",children:"Fechado (Manutenção)"})]})]})]})]})]}),o.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[o.jsxs("a",{href:"https://www.google.com/maps/search/?api=1&query=Restaurante+Bola+7+Avenida+Brasilia+2046+Aracatuba+SP",target:"_blank",rel:"noopener noreferrer",className:"flex-1 min-w-[160px] inline-flex items-center justify-center space-x-2.5 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#143827] via-[#1C4D36] to-[#143827] dark:from-[#CDB37F] dark:via-[#E2CF9F] dark:to-[#CDB37F] text-white dark:text-[#0B1E15] font-sans font-bold text-xs sm:text-sm shadow-md hover:shadow-lg hover:scale-[1.02] transition-all cursor-pointer border border-[#CDB37F]/30",children:[o.jsx(Ud,{size:16}),o.jsx("span",{children:"Abrir no Google Maps"})]}),o.jsxs("a",{href:"https://www.waze.com/ul?q=Restaurante+Bola+7+Aracatuba+SP&navigate=yes",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center justify-center space-x-2.5 px-5 py-3.5 rounded-xl bg-gradient-to-br from-white via-[#FAF6EE] to-[#F5ECE0] dark:from-[#13261C] dark:via-[#162D21] dark:to-[#0D1A13] border border-brand-gold/45 text-[#143827] dark:text-white font-sans font-bold text-xs sm:text-sm shadow-sm hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer",children:[o.jsx(rd,{size:16,className:"text-[#8F6F2D] dark:text-brand-gold"}),o.jsx("span",{children:"Waze"})]})]})]}),o.jsxs("div",{"data-gsap-section":"true",className:"lg:col-span-7 relative",children:[o.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-brand-gold/15 to-emerald-600/10 rounded-[36px] blur-xl opacity-70 pointer-events-none"}),o.jsxs("div",{className:"relative rounded-3xl overflow-hidden shadow-2xl border-2 border-[#EADBBE] dark:border-[#CDB37F]/30 bg-white dark:bg-[#13261C] h-[460px] sm:h-[520px] group",onMouseLeave:()=>s(!1),children:[o.jsx("div",{className:"absolute inset-0 z-10 pointer-events-none opacity-40 mix-blend-screen overflow-hidden",children:o.jsx(Gv,{color:"#CDB37F",duration:6})}),r?o.jsxs("button",{onClick:()=>s(!1),className:"absolute top-4 right-4 z-20 bg-[#143827]/95 text-white px-3.5 py-1.5 rounded-full text-xs font-sans font-bold shadow-xl border border-brand-gold/50 flex items-center space-x-1.5 hover:bg-[#1C4D36] transition-all cursor-pointer",children:[o.jsx(Md,{size:12,className:"text-brand-gold"}),o.jsx("span",{children:"Travar Cursor"})]}):o.jsx("div",{onClick:()=>s(!0),className:"absolute inset-0 z-20 cursor-pointer bg-black/5 hover:bg-black/0 transition-colors flex flex-col items-center justify-start pt-6",children:o.jsxs("div",{className:"bg-[#143827]/90 dark:bg-[#0C1913]/90 backdrop-blur-md px-4 py-2 rounded-full border border-brand-gold/50 text-xs font-sans font-bold text-white flex items-center space-x-2 shadow-xl hover:scale-105 transition-transform pointer-events-none",children:[o.jsx(Ld,{size:14,className:"text-brand-gold animate-bounce"}),o.jsx("span",{children:"Clique no mapa para ativar navegação"})]})}),o.jsx("iframe",{title:"Localização Restaurante Bola 7 - Araçatuba SP",src:"https://maps.google.com/maps?q=Rua%20Marechal%20Deodoro%2C%20707%20-%20Centro%2C%20Ara%C3%A7atuba%20-%20SP&t=&z=16&ie=UTF8&iwloc=&output=embed",width:"100%",height:"100%",style:{border:0},allowFullScreen:!1,loading:"lazy",referrerPolicy:"no-referrer-when-downgrade",className:`w-full h-full relative z-0 transition-all ${r?"pointer-events-auto":"pointer-events-none"}`})]})]})]})})]})}function Vv(){const n=new Date().getFullYear(),e=(t,i)=>{t.preventDefault(),mr(i)};return o.jsxs("footer",{id:"footer",className:"relative overflow-hidden bg-gradient-to-b from-[#06120C] via-[#091D14] to-[#040D09] text-brand-offwhite pt-20 pb-10 transition-colors duration-500",children:[o.jsx("div",{className:"pointer-events-none absolute bottom-0 left-1/4 w-[500px] h-[350px] bg-[radial-gradient(ellipse_at_bottom,rgba(16,79,48,0.15)_0%,transparent_70%)] blur-3xl mix-blend-screen","aria-hidden":"true"}),o.jsx("div",{className:"pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,transparent_20%,rgba(3,10,7,0.65)_100%)]","aria-hidden":"true"}),o.jsxs("div",{"data-gsap-reveal":"true",className:"relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 pb-12 border-b border-white/10",children:[o.jsxs("div",{className:"md:col-span-5 space-y-6",children:[o.jsx("div",{className:"flex items-center",children:o.jsx(vl,{size:"lg"})}),o.jsx("p",{className:"text-xs sm:text-sm text-brand-offwhite/80 leading-relaxed font-sans max-w-sm",children:"Tradição, sabor incomparável e momentos inesquecíveis reunindo as famílias de Araçatuba e região desde o almoço executivo diário até o happy hour trincando."}),o.jsxs("div",{className:"space-y-3 pt-2",children:[o.jsxs("div",{className:"flex items-center space-x-3",children:[o.jsx("a",{href:"https://www.instagram.com/restaurantebolasete/",target:"_blank",rel:"noreferrer",className:"w-9 h-9 rounded-full bg-white/5 hover:bg-brand-gold text-brand-offwhite hover:text-brand-green flex items-center justify-center transition-all duration-300","aria-label":"Siga-nos no Instagram",children:o.jsx(xd,{size:16})}),o.jsx("a",{href:"https://www.facebook.com/restaurantebolasete/?locale=pt_BR",target:"_blank",rel:"noreferrer",className:"w-9 h-9 rounded-full bg-white/5 hover:bg-brand-gold text-brand-offwhite hover:text-brand-green flex items-center justify-center transition-all duration-300","aria-label":"Siga-nos no Facebook",children:o.jsx(hd,{size:16})})]}),o.jsxs("div",{className:"flex items-center space-x-2 bg-black/25 p-2.5 rounded-xl max-w-[240px]",children:[o.jsxs("div",{className:"flex text-brand-gold",children:[o.jsx(nn,{size:11,fill:"currentColor"}),o.jsx(nn,{size:11,fill:"currentColor"}),o.jsx(nn,{size:11,fill:"currentColor"}),o.jsx(nn,{size:11,fill:"currentColor"}),o.jsx(nn,{size:11,fill:"currentColor"})]}),o.jsx("span",{className:"text-[10px] text-brand-offwhite/70",children:"4.5 ★ Recomendações Google"})]})]})]}),o.jsxs("div",{className:"md:col-span-3 space-y-4",children:[o.jsx("h4",{className:"font-sans font-bold text-brand-gold text-xs sm:text-sm uppercase tracking-wider",children:"Navegação"}),o.jsxs("ul",{className:"space-y-2.5 font-sans text-xs sm:text-sm text-brand-offwhite/75",children:[o.jsx("li",{children:o.jsx("a",{href:"#sobre",onClick:t=>e(t,"#sobre"),className:"hover:text-brand-gold transition-colors",children:"Sobre o Restaurante"})}),o.jsx("li",{children:o.jsx("a",{href:"#cardapio",onClick:t=>e(t,"#cardapio"),className:"hover:text-brand-gold transition-colors",children:"Cardápio Completo"})}),o.jsx("li",{children:o.jsx("a",{href:"#especialidades",onClick:t=>e(t,"#especialidades"),className:"hover:text-brand-gold transition-colors",children:"Especialidades da Brasa"})}),o.jsx("li",{children:o.jsx("a",{href:"#happyhour",onClick:t=>e(t,"#happyhour"),className:"hover:text-brand-gold transition-colors",children:"Chopp & Happy Hour"})}),o.jsx("li",{children:o.jsx("a",{href:"#reserva",onClick:t=>e(t,"#reserva"),className:"hover:text-brand-gold transition-colors",children:"Fazer Reserva Online"})})]})]}),o.jsxs("div",{className:"md:col-span-4 space-y-4",children:[o.jsx("h4",{className:"font-sans font-bold text-brand-gold text-xs sm:text-sm uppercase tracking-wider",children:"Contato & Suporte"}),o.jsxs("ul",{className:"space-y-3 font-sans text-xs sm:text-sm text-brand-offwhite/75",children:[o.jsxs("li",{className:"flex items-start space-x-2.5",children:[o.jsx(wd,{size:16,className:"text-brand-gold shrink-0 mt-0.5"}),o.jsx("span",{children:"Rua Marechal Deodoro, 707 - Centro, Araçatuba - SP"})]}),o.jsxs("li",{className:"flex items-center space-x-2.5",children:[o.jsx(Od,{size:16,className:"text-brand-gold shrink-0"}),o.jsx("a",{href:"tel:+5518988105644",className:"hover:text-brand-gold transition-colors",children:"(18) 98810-5644"})]}),o.jsxs("li",{className:"flex items-center space-x-2.5",children:[o.jsx(yd,{size:16,className:"text-brand-gold shrink-0"}),o.jsx("a",{href:"mailto:contato@restaurante-bola7.com.br",className:"hover:text-brand-gold transition-colors",children:"contato@restaurante-bola7.com.br"})]})]})]})]}),o.jsxs("div",{className:"pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-brand-offwhite/50 font-sans space-y-3 sm:space-y-0",children:[o.jsxs("p",{children:["© ",n," Restaurante Bola 7. Todos os direitos reservados."]}),o.jsx("p",{className:"flex items-center space-x-1",children:o.jsx("span",{children:"Sabor Premium em Araçatuba"})})]})]})]})}function jv(){const n=new Date().getHours();return n>=6&&n<15?{label:"Sugestões de Almoço",badge:"☀️ Almoço",items:["🍽️ Opções de Almoço Executivo","🥩 Preço do Cupim Casqueirado","🍗 Frango Caipira na Brasa","📅 Reservar mesa para hoje","🕒 Horário de funcionamento","👶 Tem Espaço Kids?"]}:n>=15&&n<20?{label:"Sugestões de Happy Hour",badge:"🍻 Happy Hour",items:["🍺 Valor do Chopp no Happy Hour","🍢 Combos e Porções de Boteco","🥩 Cupim Casqueirado Clássico","📅 Reservar mesa para agora","📍 Onde fica em Araçatuba?","👶 Tem Espaço Kids?"]}:n>=20?{label:"Sugestões de Jantar & Brasa",badge:"🌙 Jantar",items:["🥩 Cupim Casqueirado para Jantar","🥩 Picanha na Chapa com Mandioca","🛵 Como pedir Delivery / Retirada","🍺 Chopp na caneca congelada","🕒 Até que horas fica aberto?","📅 Como funciona a reserva?"]}:{label:"Sugestões para o Próximo Almoço",badge:"✨ Cardápio",items:["🥩 Cupim Casqueirado Bola 7","🕒 Horário de abertura amanhã","📅 Antecipar reserva de mesa","🍗 Frango Caipira na Brasa","📍 Localização em Araçatuba","👶 Espaço Kids do restaurante"]}}function cl(n){const e=n.toLowerCase();return e.includes("cupim")||e.includes("casqueirado")?"O consagrado **Cupim Casqueirado Bola 7** (R$ 119,00, serve 2 a 3 pessoas) é assado lentamente por mais de 6 horas e finalizado na brasa alta. Tem casquinha super crocante e interior macio. Acompanha pão de alho crocante, vinagrete e farofa artesanal da casa!":e.includes("frango")||e.includes("caipira")||e.includes("galeto")?"Nosso **Frango Caipira na Brasa com Ervas** (R$ 79,90, serve 3 pessoas) é marinado por 24h em cachaça artesanal e ervas finas e assado no espeto giratório. Acompanha polenta frita cremosa e molho chimichurri autoral!":e.includes("picanha")||e.includes("carne")||e.includes("churrasco")||e.includes("grelhado")||e.includes("chapa")?"Trabalhamos com carnes nobres na brasa! Destaques para o **Cupim Casqueirado** (R$ 119,00), a **Picanha Premium na Chapa** com mandioca na manteiga de garrafa (R$ 139,90) e opções de almoço executivo a partir de R$ 39,90.":e.includes("chopp")||e.includes("cerveja")||e.includes("happy hour")||e.includes("bebida")||e.includes("drink")?"Nosso **Chopp Pilsen Premium** (R$ 11,90) é servido na caneca congelada a -2°C com colarinho super cremoso! No Happy Hour (Terça a Sexta, das 17h às 20h), temos combos especiais como o *Combo Casqueirado Clássico* e *Dupla do Boteco*.":e.includes("horário")||e.includes("hora")||e.includes("abre")||e.includes("fecha")||e.includes("aberto")||e.includes("funcionamento")?`Nosso horário de funcionamento em Araçatuba:
• **Terça a Sábado:** 11h30 às 23h30 (Almoço, Happy Hour e Jantar)
• **Domingos:** 11h30 às 16h00 (Almoço de Domingo)
• **Segundas-feiras:** Fechado para descanso da equipe.`:e.includes("onde")||e.includes("endereço")||e.includes("local")||e.includes("localização")||e.includes("rua")||e.includes("chegar")||e.includes("araçatuba")?"Estamos localizados na **Rua Marechal Deodoro, 707 - Centro / Vila Estádio, Araçatuba - SP** (próximo à Praça Rui Barbosa). Ambiente climatizado, com Espaço Kids e fácil estacionamento!":e.includes("reserva")||e.includes("mesa")||e.includes("aniversário")||e.includes("evento")?"Você pode solicitar sua reserva diretamente pela seção de **Reservas** aqui no site ou falar conosco no WhatsApp: **(18) 98810-5644**. Aniversariantes ganham uma sobremesa especial da casa para comemorar!":e.includes("almoço")||e.includes("executivo")||e.includes("prato feito")||e.includes("pf")?"Nosso **Almoço Executivo** é servido de Terça a Sábado das 11h30 em diante! Opções: Prato Feito Cupim Desfiado (R$ 42,90), Executivo Frango Grelhado Fit (R$ 39,90) e Executivo Alcatra ao Ponto (R$ 48,90), com acompanhamentos completos.":e.includes("entrega")||e.includes("delivery")||e.includes("pedir")||e.includes("retirada")||e.includes("ifood")?"Fazemos delivery em toda Araçatuba e retirada rápida no balcão! Você pode montar o pedido pelo cardápio interativo ou enviar uma mensagem no WhatsApp oficial: **(18) 98810-5644**.":e.includes("kids")||e.includes("criança")||e.includes("brinquedo")?"Sim! O Bola 7 conta com um **Espaço Kids** moderno, seguro e higienizado com piso anti-impacto e monitoramento para que as famílias aproveitem a refeição com conforto.":"Olá! No **Restaurante Bola 7** servimos o melhor churrasco e chopp gelado de Araçatuba! Nossos destaques são o Cupim Casqueirado, o Frango Caipira na Brasa, porções fartas e o almoço executivo. Você pode reservar sua mesa pelo site ou fazer pedidos no WhatsApp: **(18) 98810-5644**."}function dl(){try{const n=window.AudioContext||window.webkitAudioContext;if(!n)return;const e=new n;e.state==="suspended"&&e.resume();const t=e.createOscillator(),i=e.createGain();t.type="sine",t.frequency.setValueAtTime(540,e.currentTime),t.frequency.exponentialRampToValueAtTime(840,e.currentTime+.07),i.gain.setValueAtTime(.001,e.currentTime),i.gain.linearRampToValueAtTime(.16,e.currentTime+.015),i.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.11),t.connect(i),i.connect(e.destination),t.onended=()=>{e.close()},t.start(e.currentTime),t.stop(e.currentTime+.12)}catch{}}function Ms(){try{const n=window.AudioContext||window.webkitAudioContext;if(!n)return;const e=new n;e.state==="suspended"&&e.resume();const t=e.createOscillator(),i=e.createGain();t.type="sine",t.frequency.setValueAtTime(1100,e.currentTime),t.frequency.exponentialRampToValueAtTime(320,e.currentTime+.035),i.gain.setValueAtTime(.001,e.currentTime),i.gain.linearRampToValueAtTime(.12,e.currentTime+.004),i.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.04),t.connect(i),i.connect(e.destination),t.onended=()=>{e.close()},t.start(e.currentTime),t.stop(e.currentTime+.045)}catch{}}function gc(n){return n.split(/(\*\*.*?\*\*|\n)/g).map((t,i)=>t.startsWith("**")&&t.endsWith("**")?o.jsx("strong",{className:"font-bold text-[#E6C990]",children:t.slice(2,-2)},i):t===`
`?o.jsx("br",{},i):t)}function Wv({text:n,isTyping:e,onUpdate:t,onComplete:i}){const[r,s]=q.useState(e?0:n.length);q.useEffect(()=>{if(!e){s(n.length);return}s(0);let c=0;const d=n.length>300?3:2,u=Math.max(10,Math.min(22,Math.floor(800/(n.length/d)))),p=setInterval(()=>{c+=d,c>=n.length?(s(n.length),clearInterval(p),i==null||i()):s(c),t==null||t()},u);return()=>clearInterval(p)},[n,e]);const a=n.slice(0,r),l=e&&r<n.length;return o.jsxs("span",{children:[gc(a),l&&o.jsx("span",{className:"inline-block w-1.5 h-3.5 bg-brand-gold ml-0.5 animate-pulse align-middle rounded-sm"})]})}const ul=()=>({id:"welcome-initial",role:"model",text:`Olá! Seja muito bem-vindo(a) ao **Restaurante Bola 7**.

É uma honra receber você. Estou à sua inteira disposição para apresentar nosso cardápio de carnes na brasa, nossos chopes artesanais, horários de atendimento ou orientar sobre reservas.

Como posso servi-lo(a) hoje?`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})});function Xv(){const{isMobileTrayOpen:n,setIsMobileTrayOpen:e,orderTray:t,totalItemsCount:i,trayTotal:r}=yl(),[s,a]=q.useState(!1),l=q.useRef(s),[c,d]=q.useState(0),[u,p]=q.useState(""),[h,m]=q.useState(!1),[x,S]=q.useState(null);q.useEffect(()=>{l.current=s},[s]);const[g,f]=q.useState(()=>[ul()]),v=q.useRef(null),T=q.useRef(null),M=q.useRef(null),[y,w]=q.useState(!1),R=q.useRef(!0),b=90,A=()=>{if(!T.current)return;const{scrollTop:F,scrollHeight:H,clientHeight:j}=T.current,V=H-F-j<=b;R.current=V,w(!V)},P=(F="smooth")=>{T.current&&(T.current.scrollTo({top:T.current.scrollHeight,behavior:F}),R.current=!0,w(!1))};q.useEffect(()=>{try{localStorage.removeItem("bola7_ai_chat_history_v2"),localStorage.removeItem("bola7_ai_chat_history_v1"),localStorage.removeItem("bola7_ai_chat_history")}catch{}},[]),q.useEffect(()=>{s&&setTimeout(()=>{var F;P("auto"),window.innerWidth>=640&&((F=M.current)==null||F.focus())},100)},[s]),q.useEffect(()=>{if(s&&window.innerWidth<640){const H=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=H}}},[s]),q.useEffect(()=>{const F=H=>{H.key==="Escape"&&s&&I()};return window.addEventListener("keydown",F),()=>window.removeEventListener("keydown",F)},[s]),q.useEffect(()=>{s&&R.current&&P("smooth")},[g,h]);const D=async F=>{const H=(F||u).trim();if(!H||h)return;const j=new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),te={id:`user-${Date.now()}`,role:"user",text:H,timestamp:j},V=[...g,te];f(V),p(""),m(!0);try{const K=new AbortController,J=setTimeout(()=>K.abort(),8e3),be=new Response(null,{status:503});if(clearTimeout(J),!be.ok)throw new Error(`HTTP ${be.status}`);const pe=await be.json(),qe=pe.reply||pe.fallbackReply||cl(H),Ne=`bot-${Date.now()}`,ze={id:Ne,role:"model",text:qe,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})};f(Y=>[...Y,ze]),S(Ne),l.current||d(Y=>Y+1),dl()}catch{const K=cl(H),J=`bot-${Date.now()}`,be={id:J,role:"model",text:K,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})};f(pe=>[...pe,be]),S(J),l.current||d(pe=>pe+1),dl()}finally{m(!1)}},B=()=>{Ms(),n&&e(!1),a(F=>{const H=!F;if(H){d(0);try{localStorage.setItem("bola7_chat_has_opened","true")}catch{}}return H})},I=()=>{Ms(),a(!1)},N=()=>{f([ul()]),S(null)};return o.jsxs(o.Fragment,{children:[o.jsx(on,{children:s&&o.jsxs($e.div,{id:"bola7-chat-panel","data-lenis-prevent":"true",role:"dialog","aria-modal":"true","aria-label":"Assistente Virtual Bola 7",initial:{opacity:0,y:16,scale:.96},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:16,scale:.96},transition:{type:"spring",damping:28,stiffness:320},onWheel:F=>F.stopPropagation(),onTouchMove:F=>F.stopPropagation(),className:`fixed inset-0 z-50 w-full h-[100dvh] max-h-[100dvh] bg-[#07130E] flex flex-col overflow-hidden overscroll-contain pointer-events-auto font-sans rounded-none border-0 shadow-none
              sm:inset-auto sm:right-6 sm:w-[410px] sm:h-[580px] sm:max-h-[calc(100dvh-6.5rem)] sm:rounded-3xl sm:border sm:border-[#CDB37F]/35 sm:shadow-[0_24px_70px_rgba(0,0,0,0.75)] ${t.length>0?"sm:bottom-[calc(6rem+4.5rem)] lg:bottom-[calc(1.5rem+4.5rem)]":"sm:bottom-[calc(1.5rem+4.5rem)]"}`,children:[o.jsxs("div",{className:"bg-gradient-to-r from-[#0F261B] via-[#143325] to-[#0F261B] pt-[max(0.875rem,env(safe-area-inset-top))] px-4 py-3 sm:py-3.5 flex items-center justify-between text-white border-b border-[#CDB37F]/25 shrink-0 shadow-md",children:[o.jsxs("div",{className:"flex items-center space-x-3",children:[o.jsxs("div",{className:"relative w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-md border border-[#CDB37F]/30 overflow-hidden bg-[#07130E]",children:[o.jsx("img",{src:"/fineform-studio/sites/bola-7/web-app-manifest-192x192.webp",alt:"Restaurante Bola 7",loading:"lazy",decoding:"async",className:"w-10 h-10 rounded-2xl object-cover"}),o.jsx("span",{className:"absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-[#143325]"})]}),o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center space-x-2",children:[o.jsx("h4",{className:"font-serif font-bold text-sm sm:text-base tracking-wide text-white",children:"Assistente Bola 7"}),o.jsx("span",{className:"text-[9px] font-bold bg-[#CDB37F]/20 text-[#E8D1A7] px-1.5 py-0.5 rounded-full border border-[#CDB37F]/30",children:"IA"})]}),o.jsx("span",{className:"text-[11px] text-[#FAF8F5]/80 font-medium",children:"Tire dúvidas sobre pratos, reservas e horários"})]})]}),o.jsxs("div",{className:"flex items-center space-x-1",children:[o.jsx("button",{type:"button",onClick:N,title:"Limpar histórico da conversa",className:"text-[#FAF8F5]/75 hover:text-white transition-colors w-10 h-10 sm:w-8 sm:h-8 flex items-center justify-center rounded-xl hover:bg-white/10 cursor-pointer","aria-label":"Limpar histórico",children:o.jsx(zd,{size:16})}),o.jsx("button",{type:"button",onClick:I,className:"text-[#FAF8F5]/75 hover:text-white transition-colors w-10 h-10 sm:w-8 sm:h-8 flex items-center justify-center rounded-xl hover:bg-white/10 cursor-pointer","aria-label":"Fechar Chat",children:o.jsx(vi,{size:20})})]})]}),o.jsxs("div",{ref:T,"data-lenis-prevent":"true",onScroll:A,onWheel:F=>F.stopPropagation(),onTouchMove:F=>F.stopPropagation(),className:"flex-1 p-4 bg-[#07130E] overflow-y-auto space-y-3.5 relative overscroll-contain",style:{scrollbarWidth:"thin",scrollbarColor:"rgba(205,179,127,0.25) transparent"},children:[g.map(F=>{const H=F.role==="model",j=x===F.id;return o.jsxs("div",{className:`flex flex-col ${H?"items-start":"items-end"}`,children:[o.jsx("div",{className:`p-3.5 sm:p-4 rounded-2xl text-xs sm:text-sm leading-relaxed max-w-[88%] shadow-sm ${H?"bg-[#122A1E] text-[#FAF8F5] border border-[#CDB37F]/25 rounded-tl-none":"bg-gradient-to-r from-[#D4AF37] via-[#E8D1A7] to-[#C8A663] text-[#07130E] font-medium rounded-tr-none shadow-md"}`,children:H?o.jsx(Wv,{text:F.text,isTyping:j,onUpdate:()=>{R.current&&P("auto")},onComplete:()=>{x===F.id&&S(null)}}):o.jsx("div",{children:gc(F.text)})}),o.jsx("span",{className:"text-[10px] text-[#A6B7AF] mt-1 px-1",children:F.timestamp})]},F.id)}),h&&o.jsx("div",{className:"flex items-start space-x-2",children:o.jsxs("div",{className:"bg-[#122A1E] p-3 rounded-2xl rounded-tl-none border border-[#CDB37F]/25 shadow-sm flex items-center space-x-1.5",children:[o.jsx("span",{className:"text-[11px] text-[#E8D1A7] font-medium",children:"Bola 7 digitando"}),o.jsx("span",{className:"w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce"}),o.jsx("span",{className:"w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce [animation-delay:0.2s]"}),o.jsx("span",{className:"w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce [animation-delay:0.4s]"})]})}),o.jsx("div",{ref:v}),y&&o.jsxs("button",{type:"button",onClick:()=>P("smooth"),className:"sticky bottom-2 left-1/2 -translate-x-1/2 bg-[#143325]/95 hover:bg-[#143325] text-[#FAF8F5] text-[11px] font-semibold py-1.5 px-3 rounded-full shadow-lg border border-[#CDB37F]/40 flex items-center space-x-1.5 backdrop-blur-sm transition-all hover:scale-105 active:scale-95 cursor-pointer z-10",children:[o.jsx(Ic,{size:13,className:"text-[#D4AF37] animate-bounce"}),o.jsx("span",{children:"Rolar para as mais recentes"})]})]}),(()=>{const F=jv();return o.jsxs("div",{className:"px-3.5 py-2.5 bg-[#0A1A12] border-t border-[#CDB37F]/20 flex flex-col gap-1.5 shrink-0",children:[o.jsxs("div",{className:"flex items-center justify-between px-0.5",children:[o.jsxs("span",{className:"text-[10px] font-bold text-[#E8D1A7] uppercase tracking-wider flex items-center gap-1",children:[o.jsx(Wn,{size:11,className:"text-[#D4AF37]"}),F.label]}),o.jsx("span",{className:"text-[9px] font-semibold bg-[#CDB37F]/15 text-[#E8D1A7] px-1.5 py-0.5 rounded-full border border-[#CDB37F]/30",children:F.badge})]}),o.jsx("div",{className:"flex gap-1.5 overflow-x-auto no-scrollbar py-0.5",children:F.items.map((H,j)=>o.jsx("button",{type:"button",onClick:()=>D(H),disabled:h,className:"whitespace-nowrap text-[11px] bg-[#122A1E] hover:bg-[#1A3B2B] text-[#FAF8F5] hover:text-[#E8D1A7] font-medium py-1.5 px-3 rounded-full border border-[#CDB37F]/30 shadow-xs transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0 disabled:opacity-50",children:H},j))})]})})(),o.jsxs("div",{className:"p-3 sm:p-3.5 bg-[#0A1A12] border-t border-[#CDB37F]/20 flex flex-col gap-2 shrink-0 pb-[max(0.75rem,env(safe-area-inset-bottom))]",children:[o.jsxs("form",{onSubmit:F=>{F.preventDefault(),D()},className:"flex gap-2 items-center",children:[o.jsx("input",{ref:M,type:"text",placeholder:"Pergunte sobre pratos, reservas, horários...",value:u,onChange:F=>p(F.target.value),disabled:h,className:"flex-1 min-w-0 bg-[#07130E] border border-[#CDB37F]/35 rounded-full py-2.5 px-4 text-xs sm:text-sm text-[#FAF8F5] placeholder-[#7E9689] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"}),o.jsx("button",{type:"submit",disabled:!u.trim()||h,className:"w-10 h-10 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B88746] hover:brightness-110 active:scale-95 disabled:opacity-40 text-[#07130E] flex items-center justify-center transition-all shadow-md shrink-0 cursor-pointer","aria-label":"Enviar Mensagem",children:o.jsx(Sr,{size:15,className:"text-[#07130E] translate-x-0.5"})})]}),o.jsxs("div",{className:"flex items-center justify-between px-1 text-[11px] text-[#A6B7AF]",children:[o.jsx("span",{children:"Quer falar com um atendente humano?"}),o.jsxs("a",{href:"https://wa.me/5518988105644",target:"_blank",rel:"noreferrer",className:"text-[#E8D1A7] hover:text-white font-bold hover:underline flex items-center space-x-1 transition-colors",children:[o.jsx("span",{children:"WhatsApp"}),o.jsx(ld,{size:11})]})]})]})]},"ai-chat-window")}),o.jsx(on,{children:!n&&o.jsx($e.div,{id:"floating-chat-container",initial:{opacity:0,scale:.85,y:15},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.85,y:15},transition:{duration:.28,ease:[.16,1,.3,1]},className:`fixed right-4 sm:right-6 z-45 flex flex-col items-end pointer-events-none font-sans transition-[bottom] duration-300 ${t.length>0?"bottom-20 sm:bottom-24 lg:bottom-6":"bottom-6"} ${s?"hidden sm:flex":"flex"}`,children:o.jsxs("div",{className:"flex flex-col items-end space-y-3 pointer-events-auto",children:[o.jsxs("div",{className:"relative hidden lg:flex items-center justify-end group",children:[i>0&&o.jsx("span",{id:"floating-cart-count-badge",className:"absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] px-1.5 bg-[#B88746] text-[#07130E] font-sans font-extrabold text-[11px] rounded-full flex items-center justify-center border-2 border-[#FAF8F5] shadow-[0_0_12px_rgba(205,179,127,0.85)] z-50 pointer-events-none animate-pulse",children:i>99?"99+":i}),o.jsxs("div",{role:"tooltip",className:"absolute right-[calc(100%+14px)] top-1/2 -translate-y-1/2 whitespace-nowrap bg-brand-green/95 backdrop-blur-md text-white text-xs font-bold py-2 px-3.5 rounded-2xl shadow-xl border border-brand-gold/30 flex items-center space-x-2 pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 z-50",children:[o.jsx(xn,{size:14,className:"text-brand-gold shrink-0"}),o.jsx("span",{className:"tracking-wide",children:i>0?`Ver Pedido (${i} ${i===1?"item":"itens"} • R$ ${r.toFixed(2).replace(".",",")})`:"Ver Pedido / Carrinho"}),o.jsx("span",{className:"absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-brand-green/95 border-r border-t border-brand-gold/30 rotate-45"})]}),o.jsxs("button",{id:"floating-cart-trigger-btn",type:"button",onClick:()=>{Ms(),s&&a(!1),e(!n)},className:"w-14 h-14 bg-[radial-gradient(130%_130%_at_20%_20%,#FFFFFF_0%,#FFF8E1_16%,#F5DE98_32%,#D4AF37_58%,#A88118_85%,#684C06_100%)] text-brand-green hover:scale-105 active:scale-95 active:saturate-[1.65] active:brightness-105 active:shadow-[0_4px_18px_rgba(212,175,55,0.8),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-2px_6px_rgba(95,68,5,0.6)] rounded-full flex items-center justify-center shadow-[0_8px_25px_-4px_rgba(212,175,55,0.5),inset_0_2px_3px_rgba(255,255,255,0.95),inset_0_-2.5px_5px_rgba(95,68,5,0.45)] border border-[#FFF0B8]/80 relative transition-all duration-200 transform cursor-pointer group focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F4D36] focus-visible:ring-2 focus-visible:ring-brand-gold overflow-hidden metallic-btn-hover-glow","aria-label":"Abrir Pedido / Carrinho",children:[o.jsx("span",{className:"absolute inset-0 w-full h-full rounded-full bg-gradient-to-tr from-transparent via-white/45 to-transparent opacity-75 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"}),o.jsx("span",{className:"absolute inset-x-0 top-0 h-1/2 w-full bg-gradient-to-b from-white/40 via-white/15 to-transparent pointer-events-none rounded-t-full"}),o.jsx("span",{className:"absolute -inset-y-6 -left-20 w-32 bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none animate-shimmer-sweep"}),o.jsx(xn,{size:24,strokeWidth:2.25,className:"text-[#0E281C] relative z-10 drop-shadow-xs transform transition-transform duration-200 group-hover:rotate-[10deg]"})]})]}),o.jsxs("div",{className:"relative flex items-center justify-end group",children:[!s&&c>0&&o.jsx("span",{id:"floating-chat-unread-badge",className:"absolute top-0 right-0 min-w-[22px] h-[22px] px-1.5 bg-red-600 text-white font-sans font-extrabold text-[10px] rounded-full flex items-center justify-center border-2 border-white drop-shadow-md z-50 pointer-events-none",children:c>9?"9+":c}),!s&&o.jsxs("div",{role:"tooltip",className:"absolute right-[calc(100%+14px)] top-1/2 -translate-y-1/2 whitespace-nowrap bg-brand-green/95 backdrop-blur-md text-white text-xs font-bold py-2 px-3.5 rounded-2xl shadow-xl border border-brand-gold/30 flex items-center space-x-2 pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 z-50",children:[o.jsx(Wn,{size:14,className:"text-brand-gold shrink-0"}),o.jsx("span",{className:"tracking-wide",children:"Fale com nossa IA"}),o.jsx("span",{className:"absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-brand-green/95 border-r border-t border-brand-gold/30 rotate-45"})]}),o.jsxs("button",{id:"floating-chat-trigger-btn",type:"button",onClick:B,className:"w-14 h-14 bg-[radial-gradient(130%_130%_at_20%_20%,#FFFFFF_0%,#FFF8E1_16%,#F5DE98_32%,#D4AF37_58%,#A88118_85%,#684C06_100%)] text-brand-green hover:scale-105 active:scale-95 active:saturate-[1.65] active:brightness-105 active:shadow-[0_4px_18px_rgba(212,175,55,0.8),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-2px_6px_rgba(95,68,5,0.6)] rounded-full flex items-center justify-center shadow-[0_8px_25px_-4px_rgba(212,175,55,0.5),inset_0_2px_3px_rgba(255,255,255,0.95),inset_0_-2.5px_5px_rgba(95,68,5,0.45)] border border-[#FFF0B8]/80 relative transition-all duration-200 transform cursor-pointer group focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F4D36] focus-visible:ring-2 focus-visible:ring-brand-gold overflow-hidden metallic-btn-hover-glow","aria-label":s?"Fechar Chat com IA do Bola 7":"Abrir Chat com IA do Bola 7",children:[o.jsx("span",{className:"absolute inset-0 w-full h-full rounded-full bg-gradient-to-tr from-transparent via-white/45 to-transparent opacity-75 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"}),o.jsx("span",{className:"absolute inset-x-0 top-0 h-1/2 w-full bg-gradient-to-b from-white/40 via-white/15 to-transparent pointer-events-none rounded-t-full"}),o.jsx("span",{className:"absolute -inset-y-6 -left-20 w-32 bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none animate-shimmer-sweep"}),s?o.jsx(vi,{size:26,strokeWidth:2.75,className:"text-[#0E281C] relative z-10 drop-shadow-xs transform transition-transform duration-200 group-hover:rotate-[10deg]"}):o.jsx(gl,{size:26,strokeWidth:2.25,fill:"#0E281C",className:"text-[#0E281C] relative z-10 drop-shadow-xs transform transition-transform duration-200 group-hover:rotate-[10deg]"})]})]})]})},"floating-chat-container")})]})}function qv(){const[n,e]=q.useState(!1),[t,i]=q.useState(!1),[r,s]=q.useState(!1),[a,l]=q.useState(!1),[c,d]=q.useState(!1),u=q.useRef(null),p=q.useRef(null),h=q.useRef({x:-100,y:-100}),m=q.useRef({x:-100,y:-100}),x=q.useRef(null);return q.useEffect(()=>{const S=typeof window<"u"&&(window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0),g=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(S||g){d(!0);return}document.body.classList.add("has-custom-cursor");const f=b=>{h.current.x=b.clientX,h.current.y=b.clientY,u.current&&(u.current.style.transform=`translate3d(${b.clientX}px, ${b.clientY}px, 0)`),n||e(!0)},v=()=>l(!0),T=()=>l(!1),M=b=>{const A=b.target;if(!A)return;const P=A.tagName==="INPUT"||A.tagName==="TEXTAREA"||A.getAttribute("contenteditable")==="true"||A.classList.contains("cursor-text")||A.closest("input")!==null||A.closest("textarea")!==null,D=P||A.tagName==="A"||A.tagName==="BUTTON"||A.tagName==="SELECT"||A.closest("a")!==null||A.closest("button")!==null||A.getAttribute("role")==="button"||A.classList.contains("interactive")||A.classList.contains("cursor-pointer");i(D),s(P)},y=()=>e(!1),w=()=>e(!0);window.addEventListener("mousemove",f,{passive:!0}),window.addEventListener("mousedown",v,{passive:!0}),window.addEventListener("mouseup",T,{passive:!0}),window.addEventListener("mouseover",M,{passive:!0}),document.addEventListener("mouseleave",y),document.addEventListener("mouseenter",w);const R=()=>{const b=m.current.x,A=m.current.y,P=h.current.x,D=h.current.y,B=b+(P-b)*.28,I=A+(D-A)*.28;m.current.x=B,m.current.y=I,p.current&&(p.current.style.transform=`translate3d(${B}px, ${I}px, 0)`),x.current=requestAnimationFrame(R)};return x.current=requestAnimationFrame(R),()=>{document.body.classList.remove("has-custom-cursor"),window.removeEventListener("mousemove",f),window.removeEventListener("mousedown",v),window.removeEventListener("mouseup",T),window.removeEventListener("mouseover",M),document.removeEventListener("mouseleave",y),document.removeEventListener("mouseenter",w),x.current&&cancelAnimationFrame(x.current)}},[n]),c||!n?null:o.jsxs("div",{id:"custom-cursor-layer",className:"pointer-events-none fixed inset-0 z-[9999] overflow-hidden",children:[o.jsx("div",{ref:u,id:"custom-cursor-dot",className:"fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none will-change-transform",style:{transform:"translate3d(-100px, -100px, 0)"},children:o.jsx("div",{className:`transition-all duration-150 ease-out ${r?"w-[2px] h-4 bg-[#CDB37F] rounded-full shadow-[0_0_8px_rgba(205,179,127,0.85)] scale-100":a?"w-1.5 h-1.5 bg-[#FFFFFF] rounded-full scale-75 shadow-[0_0_6px_rgba(234,217,190,0.8)]":t?"w-2 h-2 bg-[#FAF8F5] rounded-full scale-115 shadow-[0_0_8px_rgba(205,179,127,0.7)]":"w-2 h-2 bg-[#EAD9BE] rounded-full shadow-[0_0_5px_rgba(205,179,127,0.45)]"}`})}),o.jsx("div",{ref:p,id:"custom-cursor-ring",className:"fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none will-change-transform",style:{transform:"translate3d(-100px, -100px, 0)"},children:o.jsx("div",{className:`transition-all duration-200 ease-out pointer-events-none ${r?"w-3 h-6 border border-[#CDB37F]/80 bg-[#CDB37F]/15 rounded-sm shadow-[0_0_12px_rgba(205,179,127,0.5)] scale-100":a?"w-6 h-6 rounded-full border-2 border-[#CDB37F] bg-[#CDB37F]/20 scale-75 shadow-[0_0_10px_rgba(205,179,127,0.5)]":t?"w-11 h-11 rounded-full border border-[#EADBBE] bg-[#1F4D36]/30 backdrop-blur-[1px] scale-110 shadow-[0_0_18px_rgba(205,179,127,0.4)]":"w-8 h-8 rounded-full border border-[#CDB37F]/50 bg-[#CDB37F]/5 shadow-[0_0_8px_rgba(205,179,127,0.2)]"}`})})]})}function $v(){const[n,e]=q.useState(0),t=q.useRef(0),i=q.useRef(0),r=q.useRef(null);return q.useEffect(()=>{const s=()=>{const{scrollHeight:l,clientHeight:c}=document.documentElement,d=l-c;if(d<=0){t.current=0;return}const p=(window.scrollY||window.pageYOffset||document.documentElement.scrollTop||0)/d*100;t.current=Math.min(100,Math.max(0,p))},a=()=>{const l=t.current-i.current;Math.abs(l)>.05?(i.current+=l*.22,e(Number(i.current.toFixed(2)))):i.current!==t.current&&(i.current=t.current,e(Number(t.current.toFixed(2)))),r.current=requestAnimationFrame(a)};return window.addEventListener("scroll",s,{passive:!0}),window.addEventListener("resize",s,{passive:!0}),s(),r.current=requestAnimationFrame(a),()=>{window.removeEventListener("scroll",s),window.removeEventListener("resize",s),r.current&&cancelAnimationFrame(r.current)}},[]),o.jsx("div",{id:"reading-progress-container",className:"fixed top-0 left-0 right-0 z-[100] pointer-events-none h-[3px] bg-transparent",children:o.jsx("div",{id:"reading-progress-bar",className:"h-full relative bg-gradient-to-r from-[#143827] via-[#B88746] via-[#CDB37F] via-[#F5DE98] to-[#EBD5A9] shadow-[0_0_12px_rgba(205,179,127,0.75),0_0_24px_rgba(245,222,152,0.35)] will-change-[width]",style:{width:`${n}%`},children:n>0&&n<100&&o.jsx("div",{className:"absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 rounded-full bg-[#FFFDF7] shadow-[0_0_10px_#FAF8F5,0_0_16px_rgba(205,179,127,0.9)] opacity-90 pointer-events-none"})})})}function Yv(){return q.useEffect(()=>{const n=lu(),e=cu();return()=>{e(),n()}},[]),o.jsx(ku,{children:o.jsxs("div",{className:"min-h-screen w-full bg-[#07130E] text-[#FAF8F5] select-none flex flex-col overflow-x-clip",children:[o.jsx($v,{}),o.jsx(du,{}),o.jsxs("main",{className:"flex-grow w-full",children:[o.jsx(hu,{}),o.jsx(Gu,{}),o.jsx(Bu,{}),o.jsx(ff,{}),o.jsx(Mf,{}),o.jsx(Hv,{})]}),o.jsx(Vv,{}),o.jsx(Xv,{}),o.jsx(qv,{})]})})}const Kv=q.createContext({theme:"dark",toggleTheme:()=>{},setTheme:()=>{}});function Zv({children:n}){return q.useEffect(()=>{document.documentElement.classList.add("dark")},[]),o.jsx(Kv.Provider,{value:{theme:"dark",toggleTheme:()=>{},setTheme:()=>{}},children:n})}Cc.createRoot(document.getElementById("root")).render(o.jsx(q.StrictMode,{children:o.jsx(Zv,{children:o.jsx(Yv,{})})}));
