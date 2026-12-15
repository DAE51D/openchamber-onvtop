(()=>{function or(e,t,n,s,i){let l=e.length,p=t.length===l?t:e.map((x,b)=>n-(l-1-b)*1000),f=i.width-2*i.pad,_=[],S=null;for(let x=0;x<l;x++){let b=e[x];if(b===null)continue;let Ue=(n-p[x]+s)/1000,ae=i.width-i.pad-Ue/i.windowSec*f,ce=Math.min(Math.max(b,0),i.max);_.push({x:ae,y:i.height-i.pad-ce/i.max*(i.height-2*i.pad)}),S=b}let T=_.findIndex((x)=>x.x>=0),L=T<0?Math.max(0,_.length-1):Math.max(0,T-1);if(_.splice(0,L),_.length&&S!==null){let x=i.width-i.pad,b=_[_.length-1];if(b.x<x)_.push({x,y:b.y})}return _}var Gt=(e)=>e.map((t)=>`${t.x.toFixed(1)},${t.y.toFixed(1)}`).join(" "),rr=(e,t)=>`${e[0].x.toFixed(1)},${t} ${Gt(e)} ${e[e.length-1].x.toFixed(1)},${t}`;var h="openchamber.sdk",g=1;var Dt=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [data-oc-scrolling] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [data-oc-scrolling] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [data-oc-scrolling]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [data-oc-scrolling] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function nr(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let i=s.target===e?t:s.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let l=n.get(i);if(l!==void 0)clearTimeout(l);n.set(i,setTimeout(()=>{n.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var hn=`(${nr.toString()})(document);`;var $t=128,Ht=65536;var qe=128;var Qe=65536;var cr=/^[a-z][a-z0-9-]{0,39}$/;var sr=(e)=>Object(e)===e&&!Array.isArray(e),Ft=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),ir=(e)=>String(e)===e&&e.length>=1&&e.length<=60,ar=(e)=>String(e)===e&&e.length>=1&&e.length<=80,lr=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!sr(n)||!cr.test(n.id)||!ir(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!Ft(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!Ft(n,["kind","id","label","value","options","disabled"]))return!1;if(!ar(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let i of n.options){if(!sr(i)||!Ft(i,["value","label"])||!ar(i.value)||!ir(i.label)||s.has(i.value))return!1;s.add(i.value)}if(!s.has(n.value))return!1}return!0};var dr=["{id}","{segment}","{segments+}"];var _s=new Set(dr);var ur=["turn-finished","turn-failed","permission-asked","question-asked"];var Ss=new Set(ur);var et=20000000,tt=256;var Vt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,pr=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var Er=/^[A-Za-z0-9_-]{1,80}$/;var mr=["left","right","top","bottom"];var _r=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of s)if(!_r(i,t+1,n))return!1;return!0},Xt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Xt);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Xt)}return String(e)===e||Number.isFinite(e)},Bt=(e)=>{try{if(String(e.id)!==e.id||!Er.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!mr.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!_r(e.data)||!Xt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Sr=["file","directory","other","missing"],zt=(e)=>Boolean(e&&"sessionId"in e),jt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Tr=/^[0-9a-f]{7,64}$/i,Wt=(e)=>Tr.test(e),ot=500,rt=32000,hr=16000,gr=128,xr=200,br=2000,Ar=16000,Or=80,Rr=200,yr=16000;var kr=2000;var Yt=20000,nt=1024,st=2000000;var it=64000,at=8000,Jt=4000;var Zt=960000;var vr=999,Cr=1e4,Pe=500,Ir=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Ur=["stopped","starting","ready","failed"],xn=new Set(Ir),Nr=(e)=>xn.has(e),wr=(e)=>e&&Nr(e)?e:"HOST_REJECTED",be=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(be);if(Object(e)===e)return Object.values(e).every(be);return!1},Mr=(e)=>be(e)&&JSON.stringify(e).length<=yr,fr=(e)=>e?.trim().slice(0,Rr)??"",Ae=(e)=>{let t=e.id.trim().slice(0,gr),n=e.title.trim().slice(0,xr),s=e.url.trim().slice(0,br),i=e.text?.trim().slice(0,Ar),l=e.author?.trim().slice(0,Or),p=e.kind==="pull"?"pull":"issue",f={providerId:e.providerId.trim(),id:t,title:n||t,url:s,kind:p};if(i)f.text=i;if(l)f.author=l;if(p==="pull"){let _=fr(e.branches?.head),S=fr(e.branches?.base);if(_&&S)f.branches={head:_,base:S}}if(Mr(e.data))f.data=e.data;return f},qt=(e)=>{let t=Ae(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Qt=(e)=>{let t={text:e.text.trim().slice(0,hr)};if(e.send)t.send=!0;return t},eo=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(vr,Math.max(0,Math.round(e)))},to=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Cr,Math.max(0,Math.ceil(e)))};var Oe=(e)=>e.length>0&&e.length<=nt&&!e.includes("\x00")&&!e.includes("\\");var ct=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>kr)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},bn=new Set(Ur),oo=(e)=>Boolean(e&&"status"in e&&bn.has(String(e.status))&&!("body"in e)),lt=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),ro=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),no=(e)=>Boolean(e&&"written"in e&&e.written===!0),so=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),An=new Set(Sr),io=(e)=>Boolean(e&&"kind"in e&&"size"in e&&An.has(String(e.kind))&&Number.isFinite(e.size)),ao=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),On=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),Rn=(e)=>Object(e)===e?e:null,Kt=(e)=>String(e)===e&&e.length>0,yn=(e)=>{if(!Kt(e.id))return null;if(e.ok===!0){let t={channel:h,v:g,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Kt(e.error))return{channel:h,v:g,type:"result",id:e.id,ok:!1,error:e.error,code:wr(Kt(e.code)?e.code:void 0)};return null},co=(e)=>{let t=Rn(e);if(!t||t.channel!==h||t.v!==g)return null;if(t.type==="result")return yn(t);if(!On.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Lr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),kn=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class d extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var Pr=()=>Promise.reject(new d("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),dt=()=>Promise.reject(new d("BAD_PATH",`File path must be 1 to ${nt} characters without NUL or backslash.`)),ut=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new d("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},m=(e)=>(e.value+=1,`oc-${e.value}`),lo=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new d("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??Yt,i=new Set,l=new Set,p=new Set,f=new Set,_=new Set,S=new Set,T=new Set,L=new Set,x=new Set,b=new Set,Ue=[],ae=null,ce=null,je=new Set,We=new Set,Ne=null,we=null,wt=!1,he=new Map,ge=new Map,xe=new Map,Y=!1,E={value:0},u=null,Z=null,Me=!1,Le=!1,Bo=null,Ko=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},X=(o)=>{t.parent.postMessage(o,"*")},zo=()=>{if(Y||t.parent===t||b.size===0||u?.features?.lateGenerateResults!==!0)return;X({channel:h,v:g,type:"generate-late-listen"})},v=(o,r)=>{for(let a of o)try{a(r)}catch(c){console.error(c)}},jo=(o)=>{if(!(o instanceof MessageEvent))return;if(!n(o.source))return;let r=co(o.data);if(!r)return;if(r.type==="workspace"){let c=ge.get(r.payload.subscriptionId);if(c)v([c],r.payload.snapshot);return}if(r.type==="shells"){let c=xe.get(r.payload.subscriptionId);if(c)v([c],r.payload.snapshot);return}if(r.type==="ready"){if(u=r.payload,Z=Ko(r.payload.session),v(i,r.payload),v(l,r.payload.directory),v(p,r.payload.session),Z)v(f,Z);v(_,r.payload.connection),v(S,r.payload.settings),v(T,r.payload.item),zo();return}if(r.type==="generate-late"){if(b.size===0)Ue.push(r.payload);else v(b,r.payload);return}if(r.type==="directory"){if(u)u={...u,directory:r.payload.directory};v(l,r.payload.directory);return}if(r.type==="session"){if(u)u={...u,session:r.payload.session};if(!r.payload.session)Z=null;else if(Z?.sessionId!==r.payload.session.id)Z=Ko(r.payload.session);v(p,r.payload.session);return}if(r.type==="session-lifecycle"){Z=r.payload,v(f,r.payload);return}if(r.type==="connection"){if(u)u={...u,connection:r.payload.connection};v(_,r.payload.connection);return}if(r.type==="settings"){if(u)u={...u,settings:r.payload.settings};v(S,r.payload.settings);return}if(r.type==="item"){if(u)u={...u,item:r.payload.item};v(T,r.payload.item);return}if(r.type==="status-control-event"){v(L,r.payload);return}if(r.type==="popover-closed"){v(x,r.payload);return}if(r.type==="action"){let c=(A)=>{if(!Y)X({channel:h,v:g,type:"action-result",id:r.id,payload:A})},O=ce;if(!O){c({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>O(r.payload)).then(()=>c({ok:!0}),(A)=>{let N=(A instanceof Error?A.message:String(A)).trim();c({ok:!1,error:(N||"Action failed.").slice(0,Pe)})});return}if(r.type==="file-open"){let c=r.payload;if(we&&pr(we,c))return;we=c,v(je,r.payload);return}if(r.type==="file-saved"){v(We,r.payload.version);return}if(r.type==="file-snapshot"){let c=(N)=>{if(!Y)X({channel:h,v:g,type:"file-snapshot-result",id:r.id,payload:N})},O=(N)=>c({error:(N.trim()||"Could not read the edited file.").slice(0,Pe)}),A=Ne;if(!A){O("This extension does not edit files.");return}Promise.resolve().then(()=>A(r.payload.purpose)).then((N)=>{if(Vt(N)>et){O(`The file is over ${et} ${"bytes"in N?"bytes":"characters"}.`);return}if(N.version.length>tt){O(`The snapshot version is over ${tt} characters.`);return}c({snapshot:"bytes"in N?{bytes:N.bytes,version:N.version}:{content:N.content,version:N.version}})},(N)=>O(N instanceof Error?N.message:String(N)));return}if(r.type==="resolve"){let c=(A)=>{X({channel:h,v:g,type:"resolve-result",id:r.id,payload:A})},O=ae;if(!O){c({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>O(r.payload)).then((A)=>c({item:A?Ae(A):null}),(A)=>{let N=(A instanceof Error?A.message:String(A)).trim();c({error:(N||"Command failed.").slice(0,Pe)})});return}let a=he.get(r.id);if(!a)return;if(clearTimeout(a.timer),he.delete(r.id),r.ok){a.resolve(r.payload);return}a.reject(new d(r.code,r.error))};t.addEventListener("message",jo),X({channel:h,v:g,type:"hello"});let P=(o,r=s)=>{if(Y||t.parent===t)return Promise.reject(new d("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((a,c)=>{let O=setTimeout(()=>{he.delete(o.id),c(new d("HOST_TIMEOUT","Host did not answer in time."))},r);he.set(o.id,{resolve:a,reject:c,timer:O}),X(o)})},I=(o)=>P(o).then(()=>{return}),U={channel:h,v:g},Mt=(o)=>{if(!Y&&t.parent!==t)X(o)},Wo=()=>Mt({...U,type:"file-save"}),Yo=(o)=>{if(!Lr(o)||!kn(o))return;o.preventDefault(),Wo()},Jo=(o)=>{if(!Lr(o)||o.key!=="Escape"||u?.surface!=="popover"||!u.popover)return;o.preventDefault(),er(u.popover.id,"escape").catch(()=>{return})},Ye=()=>{let o=u?.surface==="popover"?u.popover:void 0;if(!o)return;let r=Me||Le;if(Bo===r)return;Bo=r,tr(o.id,r).catch(()=>{return})},Je=()=>{if(u?.surface!=="popover"||Me)return;Me=!0,Ye()},Zo=(o)=>{if(u?.surface!=="popover"||o.relatedTarget!==null||!Me)return;Me=!1,Ye()},qo=()=>{if(u?.surface!=="popover"||Le)return;Le=!0,Ye()},Qo=()=>{if(u?.surface!=="popover"||!Le)return;Le=!1,Ye()},j=(o,r=1024)=>{if(!o.trim()||o.length>r)throw new d("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},Lt=async(o)=>{if(o.kind!=="projects")j(o.projectId);let r=await P({...U,type:"workspace-read",id:m(E),payload:o});if(!r||!("kind"in r)||!("state"in r)||r.kind!==o.kind)throw new d("HOST_REJECTED","Host did not return workspace data.");return r},Pt=async(o,r)=>{if(o.kind!=="projects")j(o.projectId);let a=m(E);ge.set(a,r);try{await I({...U,type:"workspace-subscribe",id:m(E),payload:{subscriptionId:a,query:o}})}catch(c){if(ge.delete(a),!Y)X({...U,type:"workspace-unsubscribe",id:m(E),payload:{subscriptionId:a}});throw c}return()=>{if(!ge.delete(a)||Y)return;X({...U,type:"workspace-unsubscribe",id:m(E),payload:{subscriptionId:a}})}},Tn=async(o,r)=>{if(o.kind==="session")j(o.sessionId);if(o.kind==="project")j(o.projectId);let a=m(E);xe.set(a,r);try{await I({...U,type:"shells-subscribe",id:m(E),payload:{subscriptionId:a,scope:o}})}catch(c){if(xe.delete(a),!Y)X({...U,type:"shells-unsubscribe",id:m(E),payload:{subscriptionId:a}});throw c}return()=>{if(!xe.delete(a)||Y)return;X({...U,type:"shells-unsubscribe",id:m(E),payload:{subscriptionId:a}})}},Ze=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>$t))throw new d("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!be(o.value))throw new d("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>Ht)throw new d("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&u?.features?.deviceStorage!==!0)throw new d("UNSUPPORTED","This host does not support device storage.");let r=await P({...U,type:"storage",id:m(E),payload:o});if(!r||!("storage"in r)||r.op!==o.op)throw new d("HOST_REJECTED","Host did not return storage data.");return r},er=(o,r)=>u?.features?.popovers!==!0&&!(u?.surface==="popover"&&u.popover?.id===o)?Promise.reject(new d("UNSUPPORTED","This host does not support popovers.")):I({...U,type:"popover-close",id:m(E),payload:r?{id:o,reason:r}:{id:o}}),tr=(o,r)=>u?.features?.popovers!==!0&&!(u?.surface==="popover"&&u.popover?.id===o)?Promise.reject(new d("UNSUPPORTED","This host does not support popovers.")):I({...U,type:"popover-anchor",id:m(E),payload:{id:o,active:r}});return t.addEventListener("keydown",Jo,!0),t.addEventListener("pointerover",Je),t.addEventListener("pointermove",Je),t.addEventListener("pointerout",Zo),t.addEventListener("focus",qo),t.addEventListener("blur",Qo),{onAction:(o)=>(ce=o,()=>{if(ce===o)ce=null}),listProjects:async()=>{let o=await Lt({kind:"projects"});if(o.kind!=="projects")throw new d("HOST_REJECTED","Expected projects.");return o},listWorktrees:async(o)=>{let r=await Lt({kind:"worktrees",projectId:o});if(r.kind!=="worktrees")throw new d("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(o)=>{let r=await Lt({kind:"sessions",projectId:o});if(r.kind!=="sessions")throw new d("HOST_REJECTED","Expected sessions.");return r},onProjects:(o)=>Pt({kind:"projects"},(r)=>{if(r.kind==="projects")o(r)}),onWorktrees:(o,r)=>Pt({kind:"worktrees",projectId:o},(a)=>{if(a.kind==="worktrees")r(a)}),onSessions:(o,r)=>Pt({kind:"sessions",projectId:o},(a)=>{if(a.kind==="sessions")r(a)}),onRunningShells:(o,r)=>Tn(o,r),readShellOutput:async(o,r)=>{j(o,qe);let a=r?.cursor;if(a!==void 0&&(!Number.isInteger(a)||a<0))throw new d("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let c=r?.tailBytes;if(c!==void 0&&(!Number.isInteger(c)||c<1||c>Qe))throw new d("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Qe}.`);let A=await P({...U,type:"shell-output",id:m(E),payload:{shellId:o,cursor:a,tailBytes:c}});if(!A||typeof A.output!=="string"||!Number.isFinite(A.cursor))throw new d("HOST_REJECTED","Host did not return shell output.");return A},stopShell:async(o)=>{if(j(o,qe),(await P({...U,type:"shell-stop",id:m(E),payload:{shellId:o}}))?.stopped!==!0)throw new d("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o)=>{j(o),await I({...U,type:"open-session",id:m(E),payload:{sessionId:o}})},storage:{get:async(o,r)=>{let a=ut(r),c={op:"get",key:o};if(a)c.scope=a;let O=await Ze(c);return O.op==="get"&&O.found?O.value:void 0},set:async(o,r,a)=>{let c=ut(a),O={op:"set",key:o,value:r};if(c)O.scope=c;await Ze(O)},delete:async(o,r)=>{let a=ut(r),c={op:"delete",key:o};if(a)c.scope=a;await Ze(c)},keys:async(o)=>{let r=ut(o),a={op:"keys"};if(r)a.scope=r;let c=await Ze(a);if(c.op!=="keys")throw new d("HOST_REJECTED","Expected storage keys.");return c.keys}},onReady:(o)=>{if(i.add(o),u)o(u);return()=>{i.delete(o)}},onDirectory:(o)=>{if(l.add(o),u)o(u.directory);return()=>{l.delete(o)}},onSession:(o)=>{if(p.add(o),u)o(u.session);return()=>{p.delete(o)}},onSessionLifecycle:(o)=>{if(f.add(o),Z)o(Z);return()=>{f.delete(o)}},onConnection:(o)=>{if(_.add(o),u)o(u.connection);return()=>{_.delete(o)}},onSettings:(o)=>{if(S.add(o),u)o(u.settings);return()=>{S.delete(o)}},onItem:(o)=>{if(T.add(o),u)o(u.item);return()=>{T.delete(o)}},onStatusControl:(o)=>(L.add(o),()=>{L.delete(o)}),onPopoverClosed:(o)=>(x.add(o),()=>{x.delete(o)}),setStatusControls:(o)=>{if(u?.features?.statusControls!==!0)return Promise.reject(new d("UNSUPPORTED","This host does not support status controls."));if(!lr(o))return Promise.reject(new d("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return I({...U,type:"status-controls",id:m(E),payload:{controls:o}})},openPopover:(o)=>{if(u?.features?.popovers!==!0)return Promise.reject(new d("UNSUPPORTED","This host does not support popovers."));if(!Bt(o))return Promise.reject(new d("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return I({...U,type:"popover-open",id:m(E),payload:o})},closePopover:er,setPopoverAnchorActive:tr,onResolve:(o)=>(ae=o,()=>{if(ae===o)ae=null}),toast:(o)=>{let r=o.message.trim();if(!r||r.length>ot)return Promise.reject(new d("HOST_REJECTED",`Toast message must contain 1 to ${ot} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>rt))return Promise.reject(new d("HOST_REJECTED",`Toast copy text must contain 1 to ${rt} characters.`));return I({channel:h,v:g,type:"toast",id:m(E),payload:{...o,message:r}})},openUrl:(o)=>I({channel:h,v:g,type:"open-url",id:m(E),payload:{url:o}}),openCommit:(o)=>Wt(o)?I({channel:h,v:g,type:"open-commit",id:m(E),payload:{sha:o}}):Promise.reject(new d("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(o)=>I({channel:h,v:g,type:"open-surface",id:m(E),payload:{surfaceId:o}}),writeClipboard:(o)=>I({channel:h,v:g,type:"clipboard-write",id:m(E),payload:{text:o}}),compose:(o)=>I({channel:h,v:g,type:"compose",id:m(E),payload:o}),attach:(o)=>I({channel:h,v:g,type:"attach",id:m(E),payload:Ae(o)}),startSession:async(o)=>{if(o.projectId!==void 0)j(o.projectId);let r=o.worktree;if(r&&r!==!0)if(r.kind==="existing")j(r.directory);else{if(r.name!==void 0)j(r.name,200);if(r.baseBranch!==void 0)j(r.baseBranch,200)}let a=await P({channel:h,v:g,type:"start-session",id:m(E),payload:qt(o)},e.requestTimeoutMs??180000);if(!zt(a))throw new d("HOST_REJECTED","Host did not return a session.");return a},prompt:(o)=>P({channel:h,v:g,type:"prompt",id:m(E),payload:Qt(o)}).then((r)=>{if(!jt(r))throw new d("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(o)=>I({channel:h,v:g,type:"session-link",id:m(E),payload:Ae(o)}),close:()=>I({channel:h,v:g,type:"close",id:m(E)}),oauthStart:()=>I({channel:h,v:g,type:"oauth-start",id:m(E)}),oauthDisconnect:()=>I({channel:h,v:g,type:"oauth-disconnect",id:m(E)}),request:(o)=>(ct(o.path)?P({channel:h,v:g,type:"request",id:m(E),payload:o}):Pr()).then((r)=>{if(!lt(r))throw new d("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(o)=>(ct(o.path)?P({channel:h,v:g,type:"service-request",id:m(E),payload:o}):Pr()).then((r)=>{if(!lt(r))throw new d("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>P({channel:h,v:g,type:"service-status",id:m(E)}).then((o)=>{if(!oo(o))throw new d("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(Oe(o)?P({channel:h,v:g,type:"file-read",id:m(E),payload:{path:o}}):dt()).then((r)=>{if(!ro(r))throw new d("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(o,r)=>{if(!Oe(o))return dt();if(r.length>st)return Promise.reject(new d("FILE_TOO_LARGE",`Content is over ${st} characters.`));return P({channel:h,v:g,type:"file-write",id:m(E),payload:{path:o,content:r}}).then((a)=>{if(!no(a))throw new d("HOST_REJECTED","Host did not confirm the write.");return a})},listDir:(o)=>(Oe(o)?P({channel:h,v:g,type:"file-list",id:m(E),payload:{path:o}}):dt()).then((r)=>{if(!so(r))throw new d("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(o)=>(Oe(o)?P({channel:h,v:g,type:"file-stat",id:m(E),payload:{path:o}}):dt()).then((r)=>{if(!io(r))throw new d("HOST_REJECTED","Host did not return file status.");return r}),generate:(o)=>{let r=o.prompt.trim(),a=o.system?.trim();if(r.length===0||r.length>it)return Promise.reject(new d("HOST_REJECTED",`Prompt must be 1 to ${it} characters.`));if(a!==void 0&&(a.length===0||a.length>at))return Promise.reject(new d("HOST_REJECTED",`System prompt must be 1 to ${at} characters.`));let c=o.maxOutputTokens===void 0?void 0:Math.min(Jt,Math.max(1,Math.floor(o.maxOutputTokens)));if(c!==void 0&&!Number.isFinite(c))return Promise.reject(new d("HOST_REJECTED","maxOutputTokens must be a number."));let O={prompt:r};if(a!==void 0)O.system=a;if(c!==void 0)O.maxOutputTokens=c;return P({channel:h,v:g,type:"generate",id:m(E),payload:O},e.requestTimeoutMs??Zt).then((A)=>{if(!ao(A))throw new d("HOST_REJECTED","Host did not return generated text.");return A})},onLateGenerateResult:(o)=>{b.add(o);for(let r of Ue.splice(0))v([o],r);return zo(),()=>{b.delete(o)}},setBadge:(o)=>I({channel:h,v:g,type:"badge",id:m(E),payload:{count:eo(o)}}),setHeight:(o)=>I({channel:h,v:g,type:"resize",id:m(E),payload:{height:to(o)}}),onFileOpen:(o)=>{if(je.add(o),!wt)wt=!0,t.addEventListener("keydown",Yo,!0);if(we)o(we);return()=>{je.delete(o)}},onFileSnapshot:(o)=>(Ne=o,()=>{if(Ne===o)Ne=null}),onFileSaved:(o)=>(We.add(o),()=>{We.delete(o)}),reportFileChange:(o)=>Mt({...U,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:Wo,reportFileUnsupported:()=>Mt({...U,type:"file-unsupported"}),dispose:()=>{for(let o of ge.keys())X({...U,type:"workspace-unsubscribe",id:m(E),payload:{subscriptionId:o}});ge.clear();for(let o of xe.keys())X({...U,type:"shells-unsubscribe",id:m(E),payload:{subscriptionId:o}});if(xe.clear(),Y=!0,ae=null,ce=null,Ne=null,je.clear(),We.clear(),wt)t.removeEventListener("keydown",Yo,!0);t.removeEventListener("message",jo),t.removeEventListener("keydown",Jo,!0),t.removeEventListener("pointerover",Je),t.removeEventListener("pointermove",Je),t.removeEventListener("pointerout",Zo),t.removeEventListener("focus",qo),t.removeEventListener("blur",Qo);for(let o of he.values())clearTimeout(o.timer),o.reject(new d("HOST_UNAVAILABLE","Host client was disposed."));he.clear(),i.clear(),l.clear(),p.clear(),f.clear(),_.clear(),S.clear(),T.clear(),L.clear(),x.clear(),b.clear(),Ue.length=0}}};var Gr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Us=new Set(Gr);var Dr=["none","agent","user"];var ws=new Set(Dr);var vn=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Cn=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],$r=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,s]of vn)t.style.setProperty(n,e.tokens[s]);for(let[n,s,i]of Cn){let l=e.tokens[i]??"";t.style.setProperty(n,l),t.style.setProperty(s,l)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size","0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},uo=(e,t)=>{if($r(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var In={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},R=(e,t)=>`var(--${e}, var(--oc-${In[e]}, ${t}))`,Q=R("surface-background","transparent"),Et=R("surface-elevated","transparent"),Re=R("surface-elevated-foreground","inherit"),B=R("surface-foreground","inherit"),y=R("surface-muted-foreground","gray"),Un=R("surface-muted","transparent"),le=R("interactive-border","currentColor"),D=R("interactive-hover","transparent"),de=R("interactive-active","transparent"),po=R("interactive-selection","transparent"),Eo=R("interactive-selection-foreground","inherit"),q=R("primary","currentColor"),mo=R("primary-text","inherit"),_o=R("error-text","inherit"),Nn=R("font-sans","inherit"),fo=R("font-mono","monospace"),Xr=R("radius","9px"),So=`calc(${Xr} - 2px)`,Hr=`calc(${Xr} - 4px)`,k=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,Fr=`background-image: linear-gradient(${D}, ${D});`,To=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,ho="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Vr="box-shadow: var(--oc-sdk-lit);",go=`inset 0 0.5px 0 0 ${k(B,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,wn=`
:root {
  --oc-sdk-edge: ${k(B,16)};
  --oc-sdk-field-bg: ${Et};
  --oc-sdk-raised-bg: ${Q};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${k(B,14)};
  --oc-sdk-field-bg: ${k(Q,50,Et)};
  --oc-sdk-raised-bg: ${Et};
  --oc-sdk-field-lift: ${go};
  --oc-sdk-raised-lift: ${go};
  --oc-sdk-lit: ${go};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,pt=(e)=>{let t=R(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${R(`${e}-text`,"inherit")}; }`},Mn=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 32px; padding: 0 12px; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: 6px; height: 28px; padding: 0 10px; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: 4px; height: 24px; padding: 0 8px; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: 14px; height: 14px; }

.oc-sdk-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: 32px; padding: 0 10px; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: 8px 10px; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: 34px; padding-right: 34px; }
.oc-sdk-search-icon { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: 24px; height: 24px; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: 28px; padding: 0 10px; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: 2px; min-width: 160px; max-width: calc(100vw - 16px); max-height: min(320px, calc(100vh - 16px)); overflow: auto; padding: 4px; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: 2px 2px 4px; }
.oc-sdk-popup-search .oc-sdk-input { height: 28px; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 8px; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: 14px; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: 8px; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: 8px; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px; margin-top: 3px; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: 36px; height: 20px; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: 2px; padding: 2px; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: 1px 6px; font-size: 11px; font-weight: 500; line-height: 16px; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 8px; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: 64px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: 16px 8px; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 40px 16px; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: 12px; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: 8px; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: 16px; height: 16px; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: 12px; height: 12px; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: 12px; padding: 8px 12px; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: 8px; width: 100%; margin: 8px 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: 4px 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: 6px; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: 2px; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: 8px 0; }
`,Br=`${wn}
.oc-sdk { color: ${B}; font-family: ${Nn}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Fr} }
.oc-sdk-mono { font-family: ${fo}; }
.oc-sdk-muted { color: ${y}; }
${pt("success")}${pt("warning")}${pt("error")}${pt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${q}; --oc-sdk-tone-text: ${mo}; }

.oc-sdk-btn { border-radius: ${So}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Hr}; }
.oc-sdk-btn[data-variant="default"] { color: ${mo}; background: ${k(q,10,Q)}; border-color: ${k(q,12)}; ${Vr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${k(q,16,Q)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${k(q,22,Q)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Un}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Re}; ${ho} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${de}, ${de}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${D}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${de}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${R("status-error","red")}; color: ${_o}; background: ${k("var(--oc-sdk-tone)",7,Q)}; border-color: ${k("var(--oc-sdk-tone)",12)}; ${Vr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${k("var(--oc-sdk-tone)",9,Q)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${k("var(--oc-sdk-tone)",11,Q)}; box-shadow: none; }

.oc-sdk-field-note { color: ${y}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${_o}; }
.oc-sdk-input { border-radius: ${So}; background: var(--oc-sdk-field-bg); color: ${Re}; ${To("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${y}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${To(k(B,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${To(R("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${fo}; }

.oc-sdk-search-icon { color: ${y}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${q}; }
.oc-sdk-search-clear { border-radius: ${Hr}; color: ${y}; }
.oc-sdk-search-clear:hover { background: ${D}; color: ${B}; }

.oc-sdk-trigger { border-radius: ${So}; background: var(--oc-sdk-raised-bg); color: ${Re}; ${ho} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${y}; }
.oc-sdk-trigger-chevron { color: ${y}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Re}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Et}; background-clip: padding-box; color: ${Re}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${D}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${po}; color: ${Eo}; }
.oc-sdk-option-check { color: ${B}; }
.oc-sdk-option[data-destructive="true"] { color: ${_o}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${k(R("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${y}; }
.oc-sdk-popup-empty { color: ${y}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${le}; border-radius: 4px; color: ${B}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${k(B,60,le)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${le}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Q}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${q}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Fr} }
.oc-sdk-check-desc { color: ${y}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${k(B,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${y}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${B}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Eo}; background: ${po}; border-color: ${le}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Re}; background: var(--oc-sdk-raised-bg); ${ho} }
.oc-sdk-tab-count { color: ${y}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${k(B,6)}; color: ${y}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${k("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${D}; }
.oc-sdk-row[aria-selected="true"] { background: ${po}; color: ${Eo}; }
.oc-sdk-row-lead { font-family: ${fo}; color: ${y}; }
.oc-sdk-row-sub { color: ${y}; }
.oc-sdk-row-meta { color: ${y}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${y}; }

.oc-sdk-empty-body { color: ${y}; }

.oc-sdk-spinner { color: ${y}; }
.oc-sdk-spinner-ring { border-color: ${le}; border-top-color: ${q}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${k("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${y}; }

.oc-sdk-separator { color: ${y}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${k(le,40)}; }

.oc-sdk-progress-label { color: ${y}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${k(B,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${q}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${R("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${R("success-text","inherit")}; }

.oc-sdk-text a { color: ${mo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${k(le,60)}; }
`,G=`
${Dt}
${Mn}
${Br}`;var C={util:"#4d9fff",mem:"#e8c33a",temp:"#b07fe8",power:"#3ddc84",cpu:"#ff8c42",npu:"#ec60a0",systemRam:"#89929c"};function Kr(e){return(e.tasks??[]).filter((t)=>t.task.category==="llm")}function zr(e,t){return!!e.can_kill_all||!!e.current_user&&t.process.user===e.current_user}function jr(e,t){let n=t.process.unit;if(!n)return!1;return n.startsWith("user:")||!!e.can_kill_all}function Wr(e){let t=[];for(let n of Kr(e))t.push({key:`process:${n.pid}`,title:n.task.title,card:n,model:null});for(let n of e.ollama_models??[]){if(!n.name)continue;t.push({key:`ollama-model:${n.name}`,title:n.name,card:null,model:n})}return t}function Yr(e){return Object.entries(e.task.flags??{}).map(([t,n])=>({key:t,value:n})).sort((t,n)=>t.key.localeCompare(n.key))}var $n="#9aa0a6",Jr=(e)=>e?.style?.color??$n;var Zr=21;var bo=["util","mem","temp","power","cpu","npu"],Ao="seriesVisibilityV1",Hn={util:!0,mem:!0,temp:!0,power:!0,cpu:!0,npu:!0},Oo=(e)=>{let t={...Hn};if(!e||typeof e!=="object"||Array.isArray(e))return t;for(let n of bo){let s=e[n];if(typeof s==="boolean")t[n]=s}return t};var Ro="sourceConfigV1",Tt="local",Fn=[{id:"evo-x2",label:"evo-x2.home.lan",host:"evo-x2.home.lan"},{id:"proxmox",label:"proxmox.home.lan",host:"proxmox.home.lan"}],Vn=/^(?=.{1,253}$)(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)(?:\.(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?))*\.?$/,Xn=/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/;function ht(e){let t=e.trim().replace(/\.$/,"").toLowerCase();if(!Vn.test(t))throw Error("Enter a hostname or IPv4 address only (no http://, port, or path).");return t}function Bn(e){if(!e||typeof e!=="object"||Array.isArray(e))return null;let t=e;if(typeof t.id!=="string"||!Xn.test(t.id))return null;if(typeof t.label!=="string"||t.label.trim().length<1||t.label.length>80)return null;if(typeof t.host!=="string")return null;try{return{id:t.id,label:t.label.trim(),host:ht(t.host)}}catch{return null}}function yo(e){if(!e||typeof e!=="object"||Array.isArray(e))return{selectedSourceId:"local",remoteSources:Fn.map((p)=>({...p}))};let t=e,n=[],s=new Set,i=new Set;if(Array.isArray(t.remoteSources))for(let p of t.remoteSources.slice(0,50)){let f=Bn(p);if(!f||s.has(f.id)||i.has(f.host))continue;n.push(f),s.add(f.id),i.add(f.host)}return{selectedSourceId:typeof t.selectedSourceId==="string"&&(t.selectedSourceId==="local"||s.has(t.selectedSourceId))?t.selectedSourceId:"local",remoteSources:n}}function qr(e){if(e.selectedSourceId==="local")return{mode:"local"};let t=e.remoteSources.find(({id:n})=>n===e.selectedSourceId);if(!t)return{mode:"local"};return{mode:"remote",label:t.label,host:ht(t.host)}}var te=lo(),Xe=document.querySelector("#root");if(!Xe)throw Error("Missing #root");var Kn=`
html, body {
  margin: 0;
  padding: 0;
  background: var(--oc-bg);
  color: var(--oc-fg);
  font: 12px/1.4 var(--oc-font);
  min-height: 100%;
}
#root {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  min-height: 100%;
}
.section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.source-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}
.source-controls label { color: var(--oc-muted); white-space: nowrap; }
.source-controls button, .source-dialog input, .source-dialog button {
  color: var(--oc-fg);
  font: inherit;
}
.source-dialog input {
  min-width: 0;
  padding: 6px 8px;
  color: var(--oc-fg);
  background: color-mix(in srgb, var(--oc-fg) 5%, transparent);
  border: 1px solid var(--oc-border);
  border-radius: 6px;
}
.source-controls button, .source-dialog button {
  padding: 6px 9px;
  color: var(--oc-fg);
  background: color-mix(in srgb, var(--oc-fg) 5%, transparent);
  border: 1px solid var(--oc-border);
  border-radius: 6px;
  cursor: pointer;
}
.source-controls button:hover, .source-dialog button:hover { background: color-mix(in srgb, var(--oc-fg) 10%, transparent); }
.source-controls button:focus-visible,
.source-dialog input:focus-visible, .source-dialog button:focus-visible { outline: 2px solid var(--oc-primary); outline-offset: 2px; }
.source-picker { position: relative; flex: 1; min-width: 0; }
.source-picker-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-width: 0;
  text-align: left;
}
.source-picker-trigger[aria-expanded="true"] { border-color: var(--oc-primary); }
.source-picker-value { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.source-picker-chevron { flex: none; color: var(--oc-muted); transition: transform .15s ease; }
.source-picker-trigger[aria-expanded="true"] .source-picker-chevron { transform: rotate(180deg); }
.source-picker-menu {
  position: absolute;
  z-index: 20;
  top: calc(100% + 5px);
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: 240px;
  overflow: auto;
  padding: 4px;
  background: var(--oc-bg);
  border: 1px solid var(--oc-border);
  border-radius: 8px;
  box-shadow: 0 10px 28px rgba(0,0,0,.4);
}
.source-picker-menu[hidden] { display: none; }
.source-picker-option {
  display: block;
  width: 100%;
  padding: 7px 9px !important;
  border: 0 !important;
  border-radius: 5px !important;
  background: transparent !important;
  color: var(--oc-fg) !important;
  text-align: left;
}
.source-picker-option:hover, .source-picker-option:focus-visible { background: color-mix(in srgb, var(--oc-fg) 9%, transparent) !important; }
.source-picker-option[aria-selected="true"] { background: color-mix(in srgb, var(--oc-primary) 20%, transparent) !important; }
.source-picker-option small { display: block; margin-top: 1px; color: var(--oc-muted); font-size: 10px; }
.source-picker-option:disabled { opacity: .46; cursor: not-allowed; }
.source-picker-option:disabled:hover { background: transparent !important; }
.source-dialog {
  width: min(440px, calc(100vw - 32px));
  max-width: calc(100vw - 32px);
  padding: 16px;
  color: var(--oc-fg);
  background: var(--oc-bg);
  border: 1px solid var(--oc-border);
  border-radius: 10px;
  box-shadow: 0 16px 48px rgba(0,0,0,.35);
}
.source-dialog *, .source-controls * { box-sizing: border-box; }
.source-dialog::backdrop { background: rgba(0,0,0,.55); }
.source-dialog h2 { margin: 0 0 4px; }
.source-dialog .dialog-help, .source-dialog .dialog-error { color: var(--oc-muted); font-size: 11px; }
.source-dialog .dialog-error { min-height: 1.4em; color: #ef4444; }
.server-list { display: flex; flex-direction: column; gap: 6px; margin: 12px 0; }
.server-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 7px; background: color-mix(in srgb, var(--oc-fg) 4%, transparent); border-radius: 6px; }
.server-row-info { display: flex; flex-direction: column; min-width: 0; gap: 1px; }
.server-row-info strong, .server-row-info small { overflow-wrap: anywhere; }
.server-row-info small { color: var(--oc-muted); font-size: 10px; }
.server-actions { display: flex; flex: none; gap: 4px; }
.server-actions .icon-button { display: grid; place-items: center; width: 32px; height: 32px; padding: 0; }
.icon-button svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.server-actions .delete-button { color: var(--oc-muted); }
.server-actions .delete-button:hover { color: #ef4444; }
.add-server { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 7px; margin-top: 10px; }
.add-server input { width: 100%; min-width: 0; }
.add-server input[name="name"] { grid-column: 1 / -1; }
.add-server input[name="host"] { grid-column: 1; }
.add-server button[type="button"]:not(.cancel-edit) { grid-column: 2; }
.add-server .cancel-edit { grid-column: 1 / -1; justify-self: end; }
.add-server .cancel-edit[hidden] { display: none; }
.dialog-actions { display: flex; justify-content: flex-end; margin-top: 12px; }
h2 {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--oc-fg);
}
.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px;
  background: color-mix(in srgb, var(--oc-fg) 4%, transparent);
  border: 1px solid color-mix(in srgb, var(--series-color) 70%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--series-color) 8%, transparent);
  border-radius: 8px;
}
.stat[aria-pressed] {
  appearance: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.stat[aria-pressed="false"] { opacity: .48; border-style: dashed; }
.stat[aria-pressed="true"]:hover { background: color-mix(in srgb, var(--series-color) 9%, transparent); }
.stat:focus-visible, .legend-item:focus-visible { outline: 2px solid var(--series-color, var(--oc-primary)); outline-offset: 2px; }
.stat-label {
  font-size: 11px;
  color: var(--oc-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.stat-value {
  font-size: 20px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.stat-unit {
  font-size: 11px;
  color: var(--oc-muted);
  font-weight: 400;
}
.mem-detail {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px 12px;
  font-size: 11px;
  color: var(--oc-muted);
  padding: 0 4px;
}
.chart-container {
  background: color-mix(in srgb, var(--oc-fg) 4%, transparent);
  border-radius: 8px;
  padding: 10px;
  position: relative;
}
.chart {
  width: 100%;
  height: 100px;
  display: block;
}
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 11px;
  color: var(--oc-muted);
  padding-top: 6px;
}
.legend-item {
  display: flex;
  align-items: center;
  gap: 4px;
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  padding: 2px 0;
  cursor: pointer;
}
.legend-item[aria-pressed="false"] { opacity: .38; text-decoration: line-through; }
.legend-item[aria-pressed="true"]:hover { color: var(--oc-fg); }
.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
}
.status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--oc-muted);
}
.status span { min-width: 0; overflow-wrap: anywhere; }
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #6b7280;
}
.status-dot.ok {
  background: #22c55e;
}
.status-dot.error {
  background: #ef4444;
}
.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  color: var(--oc-muted);
}
.error-banner {
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 8px;
  padding: 10px;
  color: #ef4444;
  font-size: 12px;
}
.llm-section[hidden] { display: none; }
.llm-list { display: flex; flex-direction: column; gap: 8px; }
.llm-card {
  --engine-color: var(--oc-primary);
  min-width: 0;
  padding: 9px;
  background: color-mix(in srgb, var(--oc-fg) 4%, transparent);
  border: 1px solid color-mix(in srgb, var(--engine-color) 65%, transparent);
  border-radius: 6px;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--engine-color) 7%, transparent);
}
.llm-title { color: var(--engine-color); font-weight: 650; overflow-wrap: anywhere; }
.llm-stats, .llm-meta { color: var(--oc-muted); font-size: 11px; overflow-wrap: anywhere; }
.llm-flags { display: flex; flex-wrap: wrap; gap: 3px 8px; margin-top: 5px; }
.llm-flag { max-width: 100%; overflow-wrap: anywhere; font: 10px/1.35 var(--oc-mono, monospace); }
.llm-flag-key { color: var(--oc-muted); }
.llm-flag-value { color: var(--oc-fg); }
.llm-empty { color: var(--oc-muted); font-size: 11px; }
.llm-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.llm-actions { display: flex; flex: none; gap: 5px; }
.llm-actions[hidden] { display: none; }
.llm-action {
  padding: 1px 7px;
  font: inherit;
  font-size: 11px;
  color: var(--oc-muted);
  background: transparent;
  border: 1px solid color-mix(in srgb, var(--oc-fg) 25%, transparent);
  border-radius: 4px;
  cursor: pointer;
}
.llm-action[data-action="kill"] { --action-color: #ef4444; }
.llm-action[data-action="restart"] { --action-color: #f97316; }
.llm-action[data-action] {
  color: var(--action-color);
  border-color: var(--action-color);
}
.llm-action[data-action]:hover:not(:disabled) {
  background: color-mix(in srgb, var(--action-color) 18%, transparent);
}
.llm-action:disabled { opacity: 0.5; cursor: default; }
.llm-action[hidden] { display: none; }
.llm-action.armed { color: #fff; background: var(--action-color); }
.llm-notice { margin-top: 4px; font-size: 11px; color: #ef4444; overflow-wrap: anywhere; }
.llm-notice[hidden] { display: none; }
.llm-notice.ok { color: var(--oc-muted); }
.llm-banner {
  margin-bottom: 8px;
  padding: 8px 10px;
  font-size: 11px;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 6px;
  overflow-wrap: anywhere;
}
.llm-banner[hidden] { display: none; }
`,cn=document.createElement("style");cn.textContent=Kn;document.head.append(cn);var Qr=(e)=>{if(e===0)return"0 B";let t=["B","KB","MB","GB","TB"],n=Math.floor(Math.log(e)/Math.log(1024));return`${(e/Math.pow(1024,n)).toFixed(1)} ${t[n]}`},De=(e)=>{if(e===null)return"–";return`${e.toFixed(0)}%`},zn=(e)=>{if(e===null)return"–";return`${e.toFixed(0)}°`},jn=(e)=>{if(e===null)return"–";return`${e.toFixed(0)} W`},ue={util:"GPU Util",mem:"GTT",temp:"Temp",power:"Power",cpu:"CPU",npu:"NPU"},Wn={util:100,mem:100,temp:100,power:100,cpu:100,npu:100};function $e(e,t){let n=document.getElementById("chart-svg");if(!n)return;while(n.firstChild)n.removeChild(n.firstChild);let s=300,i=100,l=2,p=document.createElementNS("http://www.w3.org/2000/svg","g");for(let S of[0.25,0.5,0.75]){let T=document.createElementNS("http://www.w3.org/2000/svg","line");T.setAttribute("x1","0"),T.setAttribute("x2",String(s)),T.setAttribute("y1",String(i*S)),T.setAttribute("y2",String(i*S)),T.setAttribute("stroke","var(--oc-border)"),T.setAttribute("stroke-width","0.5"),T.setAttribute("opacity","0.3"),p.appendChild(T)}n.appendChild(p);let f=performance.now()-ln,_=Ee?.timestamp??Date.now();for(let S of bo){if(!t[S])continue;let T=C[S],L=or(e[S],e.times??[],_,f,{width:s,height:i,pad:l,max:Wn[S],windowSec:Zr-1});if(L.length<2)continue;let x=document.createElementNS("http://www.w3.org/2000/svg","polygon");x.setAttribute("points",rr(L,i)),x.setAttribute("fill",T),x.setAttribute("opacity","0.08"),n.appendChild(x);let b=document.createElementNS("http://www.w3.org/2000/svg","polyline");b.setAttribute("points",Gt(L)),b.setAttribute("fill","none"),b.setAttribute("stroke",T),b.setAttribute("stroke-width","1.5"),b.setAttribute("stroke-linejoin","round"),b.setAttribute("stroke-linecap","round"),b.setAttribute("opacity","0.95"),n.appendChild(b)}}var Ee=null,ln=performance.now(),bt=!1,ko=0,W=Oo(void 0),se=document.createElement("div");se.className="status-dot";var K=document.createElement("span");K.textContent="Connecting…";var Uo=document.createElement("div");Uo.className="status";Uo.append(se,K);var me=document.createElement("button");me.type="button";me.dataset.series="util";me.className="stat";me.innerHTML=`
  <span class="stat-label">GPU Util</span>
  <span class="stat-value">–</span>
`;var Be=document.createElement("div");Be.className="stat";Be.innerHTML=`
  <span class="stat-label">System RAM</span>
  <span class="stat-value">–</span>
`;var _e=document.createElement("button");_e.type="button";_e.dataset.series="temp";_e.className="stat";_e.innerHTML=`
  <span class="stat-label">Temperature</span>
  <span class="stat-value">–</span>
`;var fe=document.createElement("button");fe.type="button";fe.dataset.series="power";fe.className="stat";fe.innerHTML=`
  <span class="stat-label">Power</span>
  <span class="stat-value">–</span>
`;var Se=document.createElement("button");Se.type="button";Se.dataset.series="cpu";Se.className="stat";Se.innerHTML=`
  <span class="stat-label">CPU</span>
  <span class="stat-value">–</span>
`;var J=document.createElement("button");J.type="button";J.dataset.series="npu";J.className="stat";J.style.display="none";J.innerHTML=`
  <span class="stat-label">NPU</span>
  <span class="stat-value">–</span>
`;var At=!1,Te=document.createElement("button");Te.type="button";Te.dataset.series="mem";Te.className="stat";Te.innerHTML=`
  <span class="stat-label">GTT Memory</span>
  <span class="stat-value">–</span>
`;var No=document.createElement("div");No.className="stats-row";No.append(me,Te,_e,fe,Se,Be,J);var Yn=[[me,C.util],[Be,C.systemRam],[_e,C.temp],[fe,C.power],[Se,C.cpu],[Te,C.mem],[J,C.npu]];for(let[e,t]of Yn)e.style.setProperty("--series-color",t);var wo=document.createElement("div");wo.className="mem-detail";var dn=document.createElement("span"),un=document.createElement("span");wo.append(dn,un);var Mo=document.createElement("div");Mo.className="section";Mo.innerHTML=`
  <h2>Activity</h2>
  <div class="chart-container">
    <svg id="chart-svg" class="chart" viewBox="0 0 300 100" preserveAspectRatio="none"></svg>
    <div class="legend">
      <button class="legend-item" type="button" data-series="util" style="--series-color:${C.util}" aria-pressed="true"><span class="legend-dot" style="background:${C.util}"></span>${ue.util}</button>
      <button class="legend-item" type="button" data-series="mem" style="--series-color:${C.mem}" aria-pressed="true"><span class="legend-dot" style="background:${C.mem}"></span>${ue.mem}</button>
      <button class="legend-item" type="button" data-series="temp" style="--series-color:${C.temp}" aria-pressed="true"><span class="legend-dot" style="background:${C.temp}"></span>${ue.temp}</button>
      <button class="legend-item" type="button" data-series="power" style="--series-color:${C.power}" aria-pressed="true"><span class="legend-dot" style="background:${C.power}"></span>${ue.power}</button>
      <button class="legend-item" type="button" data-series="cpu" style="--series-color:${C.cpu}" aria-pressed="true"><span class="legend-dot" style="background:${C.cpu}"></span>${ue.cpu}</button>
      <button class="legend-item" type="button" data-series="npu" style="display:none;--series-color:${C.npu}" aria-pressed="true"><span class="legend-dot" style="background:${C.npu}"></span>${ue.npu}</button>
    </div>
  </div>
`;var kt=document.createElement("section");kt.className="section llm-section";var pn=document.createElement("h2");pn.textContent="LLM processes";var Ce=document.createElement("div");Ce.className="llm-banner";Ce.hidden=!0;Ce.setAttribute("role","alert");var Ot=document.createElement("div");Ot.className="llm-list";kt.append(pn,Ce,Ot);var w=yo(void 0),vo=Promise.resolve(),ke="",Rt=!1,Io="Checking local D-Bus…",Lo=document.createElement("div");Lo.className="source-controls";var Po=document.createElement("label");Po.htmlFor="source-picker-trigger";Po.textContent="Source";var vt=document.createElement("div");vt.className="source-picker";var M=document.createElement("button");M.id="source-picker-trigger";M.type="button";M.className="source-picker-trigger";M.setAttribute("role","combobox");M.setAttribute("aria-label","Telemetry source");M.setAttribute("aria-haspopup","listbox");M.setAttribute("aria-expanded","false");M.disabled=!0;var Go=document.createElement("span");Go.className="source-picker-value";var Ct=document.createElement("span");Ct.className="source-picker-chevron";Ct.setAttribute("aria-hidden","true");Ct.textContent="⌄";M.append(Go,Ct);var V=document.createElement("div");V.className="source-picker-menu";V.id="source-picker-options";V.setAttribute("role","listbox");V.setAttribute("aria-label","Telemetry sources");V.hidden=!0;M.setAttribute("aria-controls",V.id);vt.append(M,V);var Ke=document.createElement("button");Ke.type="button";Ke.textContent="Manage";Ke.setAttribute("aria-label","Manage remote servers");Lo.append(Po,vt,Ke);var oe=document.createElement("dialog");oe.className="source-dialog";oe.setAttribute("aria-labelledby","source-dialog-title");var Do=document.createElement("h2");Do.id="source-dialog-title";Do.textContent="Remote servers";var $o=document.createElement("div");$o.className="dialog-help";$o.textContent="Enter a hostname or IPv4 address. onvtop uses HTTP on port 8039 and requests the full sample.";var He=document.createElement("div");He.className="server-list";var re=document.createElement("div");re.className="dialog-error";re.setAttribute("role","alert");var Ho=document.createElement("div");Ho.className="add-server";var ne=document.createElement("input");ne.name="name";ne.placeholder="Name (optional)";ne.setAttribute("aria-label","Server display name");ne.maxLength=80;var z=document.createElement("input");z.name="host";z.placeholder="hostname";z.setAttribute("aria-label","Server hostname");z.setAttribute("autocomplete","off");var Ie=document.createElement("button");Ie.type="button";Ie.textContent="Add";var ie=document.createElement("button");ie.type="button";ie.className="cancel-edit";ie.textContent="Cancel edit";ie.hidden=!0;Ho.append(ne,z,Ie,ie);var Fo=document.createElement("div");Fo.className="dialog-actions";var It=document.createElement("button");It.type="button";It.textContent="Done";Fo.append(It);oe.append(Do,$o,He,re,Ho,Fo);var pe=null;function Vo(){pe=null,ne.value="",z.value="",Ie.textContent="Add",ie.hidden=!0}function en(e,t,n=""){let s=document.createElement("button");s.type="button",s.className=`icon-button ${n}`.trim(),s.title=e,s.setAttribute("aria-label",e);let i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true");for(let l of t){let p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",l),i.append(p)}return s.append(i),s}function yt(){let e=[{id:Tt,label:"Local D-Bus",detail:Rt?"This machine":Io||"Unavailable on this machine"},...w.remoteSources.map((n)=>({id:n.id,label:n.label,detail:`${n.host}:8039`}))],t=e.find(({id:n})=>n===w.selectedSourceId)??e[0];Go.textContent=t.label,M.setAttribute("aria-label",`Telemetry source: ${t.label}`),V.replaceChildren();for(let n of e){let s=document.createElement("button");if(s.type="button",s.className="source-picker-option",s.setAttribute("role","option"),s.setAttribute("aria-selected",String(n.id===t.id)),s.disabled=n.id===Tt&&!Rt,s.disabled)s.title=n.detail;s.dataset.sourceId=n.id;let i=document.createElement("span");i.textContent=n.label;let l=document.createElement("small");l.textContent=n.detail,s.append(i,l),s.addEventListener("click",()=>{if(ze(!1),w.selectedSourceId!==n.id)Ve({...w,selectedSourceId:n.id})}),V.append(s)}}function ze(e,t=!1){if(V.hidden=!e,M.setAttribute("aria-expanded",String(e)),e&&t)V.querySelector('[role="option"]')?.focus()}M.addEventListener("click",()=>{ze(V.hidden)});M.addEventListener("keydown",(e)=>{if(e.key==="ArrowDown")e.preventDefault(),ze(!0,!0)});V.addEventListener("keydown",(e)=>{let t=Array.from(V.querySelectorAll('[role="option"]')),n=t.indexOf(document.activeElement);if(e.key==="Escape")e.preventDefault(),ze(!1),M.focus();else if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();let s=e.key==="ArrowDown"?1:-1;t[(n+s+t.length)%t.length]?.focus()}else if(e.key==="Home")e.preventDefault(),t[0]?.focus();else if(e.key==="End")e.preventDefault(),t.at(-1)?.focus()});document.addEventListener("click",(e)=>{if(!vt.contains(e.target))ze(!1)});function Ut(){if(He.replaceChildren(),w.remoteSources.length===0){let e=document.createElement("div");e.className="dialog-help",e.textContent="No remote servers added.",He.append(e);return}for(let e of w.remoteSources){let t=document.createElement("div");t.className="server-row";let n=document.createElement("div");n.className="server-row-info";let s=document.createElement("strong");s.textContent=e.label;let i=document.createElement("small");i.textContent=`${e.host}:8039`,n.append(s,i);let l=document.createElement("div");l.className="server-actions";let p=en(`Edit ${e.label}`,["M12 20h9","M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"]);p.addEventListener("click",()=>{pe=e.id,ne.value=e.label,z.value=e.host,Ie.textContent="Save",ie.hidden=!1,re.textContent="",z.focus()});let f=en(`Delete ${e.label}`,["M3 6h18","M8 6V4h8v2","M19 6l-1 14H6L5 6","M10 11v6","M14 11v6"],"delete-button");f.addEventListener("click",()=>{let _=w.remoteSources.filter(({id:T})=>T!==e.id),S=w.selectedSourceId===e.id?Tt:w.selectedSourceId;if(pe===e.id)Vo();Ve({...w,selectedSourceId:S,remoteSources:_}),re.textContent="",Ut()}),l.append(p,f),t.append(n,l),He.append(t)}}function Ve(e){return w=e,ke="",yt(),Ut(),se.className="status-dot",K.textContent="Connecting…",K.title="",vo=vo.then(async()=>{await te.storage.set(Ro,w);let t=await te.serviceRequest({method:"POST",path:"/source",body:JSON.stringify(qr(w))});if(t.status!==200){let n="";try{let s=JSON.parse(t.body);if(typeof s.error==="string")n=`: ${s.error}`}catch{}if(t.status===404)throw Error("Onvtop service is outdated. Restart OpenChamber.");throw Error(`Source request failed (HTTP ${t.status}${n}).`)}}).catch((t)=>{console.warn("Could not save onvtop source configuration",t);let n=t instanceof Error?t.message:"Could not change source";ke=n,K.textContent=n,K.title=n,se.className="status-dot error"}),vo}Ke.addEventListener("click",()=>{re.textContent="",Ut(),oe.showModal(),z.focus()});It.addEventListener("click",()=>oe.close());oe.addEventListener("click",(e)=>{if(e.target===oe)oe.close()});function En(){re.textContent="";try{if(!pe&&w.remoteSources.length>=50)throw Error("You can add up to 50 remote servers.");let e=ht(z.value);if(w.remoteSources.some((n)=>n.host===e&&n.id!==pe))throw Error("That host is already in the list.");let t=ne.value.trim()||e;if(t.length>80)throw Error("The server name must be 80 characters or fewer.");if(pe){let n=w.remoteSources.map((s)=>s.id===pe?{...s,label:t,host:e}:s);Ve({...w,remoteSources:n})}else{let n=`remote-${Date.now()}-${Math.floor(Math.random()*1e4)}`,s={id:n,label:t,host:e};Ve({selectedSourceId:n,remoteSources:[...w.remoteSources,s]})}Vo(),Ut(),z.focus()}catch(e){re.textContent=e instanceof Error?e.message:"Invalid server address."}}Ie.addEventListener("click",En);for(let e of[ne,z])e.addEventListener("keydown",(t)=>{if(t.key==="Enter")t.preventDefault(),En()});ie.addEventListener("click",()=>{Vo(),re.textContent=""});Xe.append(Uo,No,wo,Mo,Lo,kt,oe);var gt=new Map,tn=(e)=>e===null||e===void 0?"N/A":`${e.toFixed(0)}%`,on=(e)=>e===null||e===void 0?"N/A":`${(e/1024).toFixed(0)} MiB`;function rn(e,t,n,s){let i=document.createElement("button");i.type="button",i.className="llm-action",i.dataset.action=e,i.textContent=t;let l=0,p=()=>{window.clearTimeout(l),i.classList.remove("armed"),i.textContent=t};return i.addEventListener("click",()=>{if(i.classList.contains("armed")){p(),s();return}i.classList.add("armed"),i.textContent=n,l=window.setTimeout(p,3000)}),i.addEventListener("blur",p),i}function Jn(){let e=document.createElement("article");e.className="llm-card";let t=document.createElement("div");t.className="llm-head";let n=document.createElement("div");n.className="llm-title";let s=document.createElement("div");s.className="llm-actions";let i=document.createElement("div");i.className="llm-stats";let l=document.createElement("div");l.className="llm-meta";let p=document.createElement("div");p.className="llm-flags";let f=document.createElement("div");f.className="llm-notice",f.hidden=!0;let _=rn("restart","Restart","Restart? Click",()=>void sn(T,"restart")),S=rn("kill","Kill","Kill? Click",()=>void sn(T,"kill")),T={element:e,title:n,stats:i,meta:l,flags:p,flagsSignature:"",actions:s,notice:f,killButton:S,restartButton:_,pid:0};return s.append(_,S),s.hidden=!0,t.append(n,s),e.append(t,i,l,p,f),T}var nn=new WeakMap;function xt(e,t,n){e.notice.textContent=t,e.notice.classList.toggle("ok",n),e.notice.hidden=!1,window.clearTimeout(nn.get(e.notice)),nn.set(e.notice,window.setTimeout(()=>{e.notice.hidden=!0},n?4000:8000))}async function sn(e,t){let n=e.pid;if(!(n>1))return;e.killButton.disabled=!0,e.restartButton.disabled=!0,xt(e,t==="kill"?"Killing…":"Restarting…",!0);try{let s=await te.serviceRequest({method:"POST",path:"/process",body:JSON.stringify({action:t,pid:n})});if(s.status===404)throw Error("Onvtop service is outdated. Restart OpenChamber.");let i=JSON.parse(s.body);if(i.ok)xt(e,i.message||(t==="kill"?"Killed":"Restart queued"),!0);else xt(e,`${t} failed: ${i.message||`HTTP ${s.status}`}`,!1)}catch(s){xt(e,`${t} failed: ${s instanceof Error?s.message:"request failed"}`,!1)}finally{e.killButton.disabled=!1,e.restartButton.disabled=!1,Nt()}}var mn=(e)=>(e.card?.gpu?.types??[]).includes("npu");function Zn(e){let t=e.model;if(!t){let{process:n,task:s}=e.card;return[n.user&&`user: ${n.user}`,At&&`device: ${mn(e)?"NPU":"GPU"}`,s.flags["n-gpu-layers"]&&`ngl: ${s.flags["n-gpu-layers"]}`,s.flags["ctx-size"]&&`ctx: ${s.flags["ctx-size"]}`,s.flags.parallel&&`parallel: ${s.flags.parallel}`,n.threads&&`threads: ${n.threads}`,s.port&&`port: ${s.port}`,`pid: ${e.card.pid}`].filter(Boolean).join("   ·   ")}return[t.parameter_size&&`parameters: ${t.parameter_size}`,t.quantization&&`quant: ${t.quantization}`].filter(Boolean).join("   ·   ")}function qn(e,t,n){e.element.style.setProperty("--engine-color",Jr(t.card));let s=t.card;e.pid=s?.pid??0;let i=!!s&&n.controlAvailable&&zr(n.sample,s),l=!!s&&n.controlAvailable&&jr(n.sample,s);if(e.killButton.hidden=!i,e.restartButton.hidden=!l,e.actions.hidden=!i&&!l,e.title.textContent=t.title,s){let _=s.process,S=At&&mn(t)?"NPU":"GPU";e.stats.textContent=`${S} (proc): ${tn(s.gpu?.pct)}   ${S} MEM (proc): ${on(s.gpu?.vram_kb)}   CPU: ${tn(_.cpu_pct)}   RSS: ${on(_.rss_kb)}`}else{let _=t.model,S=_.size?Qr(_.size):"N/A",T=_.size_vram?Qr(_.size_vram):"N/A";e.stats.textContent=`Model size: ${S}   GPU memory: ${T}`}e.meta.textContent=Zn(t);let p=s?Yr(s):[],f=JSON.stringify(p);if(f!==e.flagsSignature){e.flags.replaceChildren();for(let _ of p){let S=document.createElement("span");S.className="llm-flag";let T=document.createElement("span");T.className="llm-flag-key",T.textContent=`${_.key}: `;let L=document.createElement("span");L.className="llm-flag-value",L.textContent=_.value===null||_.value===void 0?"on":_.value,S.append(T,L),e.flags.append(S)}e.flagsSignature=f}}function Qn(e){let t=e.sample.schemaError;if(Ce.hidden=!t,t)Ce.textContent=t;let n=Wr(e.sample);kt.hidden=n.length===0&&!t;let s=new Set(n.map(({key:i})=>i));for(let[i,l]of gt){if(s.has(i))continue;l.element.remove(),gt.delete(i)}n.forEach((i,l)=>{let p=gt.get(i.key);if(!p)p=Jn(),gt.set(i.key,p);qn(p,i,e);let f=Ot.children.item(l);if(f!==p.element)Ot.insertBefore(p.element,f)})}function Xo(){for(let e of Array.from(Xe.querySelectorAll("[data-series]"))){let t=e.dataset.series,n=W[t];e.setAttribute("aria-pressed",String(n)),e.classList.toggle("series-off",!n),e.title=`${n?"Hide":"Show"} ${ue[t]} graph line`}}function es(e){if(W={...W,[e]:!W[e]},Xo(),Ee)$e(Ee.history,W);te.storage.set(Ao,W).catch((t)=>{console.warn("Could not save onvtop graph visibility",t)})}for(let e of Array.from(Xe.querySelectorAll("[data-series]")))e.addEventListener("click",()=>es(e.dataset.series));Xo();function ts(e){let{gpu:t,sys:n,npu:s}=e.sample;At=!!s?.present;for(let x of[J,...Array.from(Xe.querySelectorAll('.legend-item[data-series="npu"]'))])x.style.display=At?"":"none";if(Qn(e),typeof e.localSourceAvailable==="boolean"){let x=e.localSourceAvailable,b=e.localSourceReason||"Unavailable on this machine";if(x!==Rt||!x&&b!==Io)Rt=x,Io=x?"":b,yt()}if(ke){se.className="status-dot error",K.textContent=ke,K.title=ke,$e(e.history,W),bt=!0;return}if(!e.sourceAvailable){se.className="status-dot error",K.textContent=`${e.sourceLabel||"nvstats-service"} unavailable`,K.title=e.sourceError||"No sample received from this source",$e(e.history,W),bt=!0;return}me.querySelector(".stat-value").textContent=De(t.util),_e.querySelector(".stat-value").textContent=zn(t.temp),fe.querySelector(".stat-value").textContent=jn(t.power_w),Se.querySelector(".stat-value").textContent=De(n.cpu),J.querySelector(".stat-value").textContent=s?.readable?De(s.util):"N/A",J.title=s?.readable?"":s?.reason??"NPU not readable";let i=t.mem_used??0,l=t.mem_total??0,p=t.mem_used!==null&&l>0?i/l*100:null;Te.querySelector(".stat-value").textContent=De(p);let f=t.mem_used===null?"—":(i/1024).toFixed(3),_=t.mem_total===null?"—":(l/1024).toFixed(1);dn.textContent=`GTT ${f} / ${_} GiB`;let{ram_used:S,ram_total:T}=n,L=T>0?S/T*100:null;Be.querySelector(".stat-value").textContent=De(L),un.textContent=`System RAM ${(S/1073741824).toFixed(1)} / ${(T/1073741824).toFixed(1)} GiB`,$e(e.history,W),se.className="status-dot ok",K.textContent=`Live · ${e.sourceLabel||"nvstats-service"}`,K.title="",bt=!1}function os(){se.className="status-dot error",K.textContent="No data from nvstats-service",bt=!0}async function Nt(){try{let e=await te.serviceRequest({method:"GET",path:"/stats"}),t=JSON.parse(e.body);if(e.status===200)Ee=t,ln=performance.now(),ts(Ee),ko=0;else throw Error("bad response")}catch{if(ko++,ko>3)os()}}var ve=0,an=0;function _n(e){if(ve=requestAnimationFrame(_n),e-an<33)return;if(an=e,Ee?.sourceAvailable&&!ke)$e(Ee.history,W)}function rs(){if(!ve)ve=requestAnimationFrame(_n)}function ns(){if(ve)cancelAnimationFrame(ve);ve=0}var Fe=null,Co=!1;function fn(){if(Fe)return;Fe=setInterval(()=>{if(!Co)Co=!0,Nt().finally(()=>{Co=!1})},1000),rs()}function Sn(){if(ns(),Fe)clearInterval(Fe),Fe=null}document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")fn(),Nt();else Sn()});window.addEventListener("pagehide",()=>{Sn(),te.dispose()});te.onReady(async(e)=>{uo(e,document.documentElement);try{W=Oo(await te.storage.get(Ao)),Xo()}catch(t){console.warn("Could not load onvtop graph visibility",t)}try{w=yo(await te.storage.get(Ro)),yt(),M.disabled=!1,await Ve(w)}catch(t){console.warn("Could not load onvtop source configuration",t),yt(),M.disabled=!1}fn(),Nt()});})();
