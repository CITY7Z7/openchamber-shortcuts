(()=>{var _="openchamber.sdk",S=1;var st=`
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
`;function uo(e){let r=e.documentElement;if(r.hasAttribute("data-oc-scrollbar-activity"))return;r.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(c)=>{let l=c.target===e?r:c.target;if(!(l instanceof Element))return;if(!l.hasAttribute("data-oc-scrolling"))l.setAttribute("data-oc-scrolling","");let p=n.get(l);if(p!==void 0)clearTimeout(p);n.set(l,setTimeout(()=>{n.delete(l),l.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Or=`(${uo.toString()})(document);`;var it=128,at=65536;var ve=128;var Ne=65536;var To=/^[a-z][a-z0-9-]{0,39}$/;var Eo=(e)=>Object(e)===e&&!Array.isArray(e),ct=(e,r)=>Object.keys(e).every((n)=>r.includes(n)),_o=(e)=>String(e)===e&&e.length>=1&&e.length<=60,So=(e)=>String(e)===e&&e.length>=1&&e.length<=80,fo=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let r=new Set;for(let n of e){if(!Eo(n)||!To.test(n.id)||!_o(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(r.has(n.id))return!1;if(r.add(n.id),n.kind==="button"){if(!ct(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!ct(n,["kind","id","label","value","options","disabled"]))return!1;if(!So(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let c=new Set;for(let l of n.options){if(!Eo(l)||!ct(l,["value","label"])||!So(l.value)||!_o(l.label)||c.has(l.value))return!1;c.add(l.value)}if(!c.has(n.value))return!1}return!0};var mo=["{id}","{segment}","{segments+}"];var dn=new Set(mo);var Oo=["turn-finished","turn-failed","permission-asked","question-asked"];var pn=new Set(Oo);var Me=20000000,Le=256;var dt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,ho=(e,r)=>{if(e.path!==r.path||e.readOnly!==r.readOnly)return!1;if(e.encoding==="text"||r.encoding==="text")return e.encoding==="text"&&r.encoding==="text"&&e.content===r.content;if(e.bytes.byteLength!==r.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==r.bytes[n])return!1;return!0};var Ao=/^[A-Za-z0-9_-]{1,80}$/;var Ro=["left","right","top","bottom"];var xo=(e,r=0,n={remaining:16000})=>{if(--n.remaining<0||r>=32)return!1;if(e===null)return!0;let c=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let l of c)if(!xo(l,r+1,n))return!1;return!0},lt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((r)=>/^(0|[1-9]\d*)$/.test(r)&&Number(r)<e.length)&&e.every(lt);if(Object(e)===e){let r=Object.getPrototypeOf(e);return(r===null||r===Object.prototype)&&Object.values(e).every(lt)}return String(e)===e||Number.isFinite(e)},pt=(e)=>{try{if(String(e.id)!==e.id||!Ao.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Ro.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!xo(e.data)||!lt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var go=["file","directory","other","missing"],Et=(e)=>Boolean(e&&"sessionId"in e),_t=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var ko=/^[0-9a-f]{7,64}$/i,St=(e)=>ko.test(e),we=500,Pe=32000,yo=16000,Io=128,Uo=200,Co=2000,vo=16000,No=80,Mo=200,Lo=16000;var wo=2000;var Tt=20000,Ge=1024,De=2000000;var He=64000,Xe=8000,ft=4000;var mt=960000;var Po=999,Go=1e4,xe=500,Do=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Ho=["stopped","starting","ready","failed"],Ar=new Set(Do),Xo=(e)=>Ar.has(e),$o=(e)=>e&&Xo(e)?e:"HOST_REJECTED",pe=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(pe);if(Object(e)===e)return Object.values(e).every(pe);return!1},Fo=(e)=>pe(e)&&JSON.stringify(e).length<=Lo,bo=(e)=>e?.trim().slice(0,Mo)??"",ue=(e)=>{let r=e.id.trim().slice(0,Io),n=e.title.trim().slice(0,Uo),c=e.url.trim().slice(0,Co),l=e.text?.trim().slice(0,vo),p=e.author?.trim().slice(0,No),f=e.kind==="pull"?"pull":"issue",h={providerId:e.providerId.trim(),id:r,title:n||r,url:c,kind:f};if(l)h.text=l;if(p)h.author=p;if(f==="pull"){let U=bo(e.branches?.head),I=bo(e.branches?.base);if(U&&I)h.branches={head:U,base:I}}if(Fo(e.data))h.data=e.data;return h},Ot=(e)=>{let r=ue(e);if(e.projectId)r.projectId=e.projectId;if(e.navigation)r.navigation=e.navigation;if(e.worktree)r.worktree=e.worktree;return r},ht=(e)=>{let r={text:e.text.trim().slice(0,yo)};if(e.send)r.send=!0;return r},At=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Po,Math.max(0,Math.round(e)))},Rt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Go,Math.max(0,Math.ceil(e)))};var Ee=(e)=>e.length>0&&e.length<=Ge&&!e.includes("\x00")&&!e.includes("\\");var $e=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>wo)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Rr=new Set(Ho),xt=(e)=>Boolean(e&&"status"in e&&Rr.has(String(e.status))&&!("body"in e)),Fe=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),bt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),gt=(e)=>Boolean(e&&"written"in e&&e.written===!0),kt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),xr=new Set(go),yt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&xr.has(String(e.kind))&&Number.isFinite(e.size)),It=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),br=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),gr=(e)=>Object(e)===e?e:null,ut=(e)=>String(e)===e&&e.length>0,kr=(e)=>{if(!ut(e.id))return null;if(e.ok===!0){let r={channel:_,v:S,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)r.payload=e.payload;return r}if(e.ok===!1&&ut(e.error))return{channel:_,v:S,type:"result",id:e.id,ok:!1,error:e.error,code:$o(ut(e.code)?e.code:void 0)};return null},Ut=(e)=>{let r=gr(e);if(!r||r.channel!==_||r.v!==S)return null;if(r.type==="result")return kr(r);if(!br.has(String(r.type))||Object(r.payload)!==r.payload)return null;return r};var Vo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),yr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class a extends Error{code;constructor(e,r){super(r);this.name="HostRequestError",this.code=e}}var Bo=()=>Promise.reject(new a("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ve=()=>Promise.reject(new a("BAD_PATH",`File path must be 1 to ${Ge} characters without NUL or backslash.`)),Be=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new a("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},E=(e)=>(e.value+=1,`oc-${e.value}`),Ct=(e={})=>{let r=e.target??("window"in globalThis?window:null);if(!r)throw new a("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===r.parent),c=e.requestTimeoutMs??Tt,l=new Set,p=new Set,f=new Set,h=new Set,U=new Set,I=new Set,z=new Set,Z=new Set,Oe=new Set,ee=new Set,C=[],v=null,x=null,N=new Set,B=new Set,F=null,he=null,tt=!1,ce=new Map,de=new Map,le=new Map,K=!1,u={value:0},d=null,W=null,Ae=!1,Re=!1,Zt=null,eo=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},H=(t)=>{r.parent.postMessage(t,"*")},to=()=>{if(K||r.parent===r||ee.size===0||d?.features?.lateGenerateResults!==!0)return;H({channel:_,v:S,type:"generate-late-listen"})},b=(t,o)=>{for(let s of t)try{s(o)}catch(i){console.error(i)}},oo=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let o=Ut(t.data);if(!o)return;if(o.type==="workspace"){let i=de.get(o.payload.subscriptionId);if(i)b([i],o.payload.snapshot);return}if(o.type==="shells"){let i=le.get(o.payload.subscriptionId);if(i)b([i],o.payload.snapshot);return}if(o.type==="ready"){if(d=o.payload,W=eo(o.payload.session),b(l,o.payload),b(p,o.payload.directory),b(f,o.payload.session),W)b(h,W);b(U,o.payload.connection),b(I,o.payload.settings),b(z,o.payload.item),to();return}if(o.type==="generate-late"){if(ee.size===0)C.push(o.payload);else b(ee,o.payload);return}if(o.type==="directory"){if(d)d={...d,directory:o.payload.directory};b(p,o.payload.directory);return}if(o.type==="session"){if(d)d={...d,session:o.payload.session};if(!o.payload.session)W=null;else if(W?.sessionId!==o.payload.session.id)W=eo(o.payload.session);b(f,o.payload.session);return}if(o.type==="session-lifecycle"){W=o.payload,b(h,o.payload);return}if(o.type==="connection"){if(d)d={...d,connection:o.payload.connection};b(U,o.payload.connection);return}if(o.type==="settings"){if(d)d={...d,settings:o.payload.settings};b(I,o.payload.settings);return}if(o.type==="item"){if(d)d={...d,item:o.payload.item};b(z,o.payload.item);return}if(o.type==="status-control-event"){b(Z,o.payload);return}if(o.type==="popover-closed"){b(Oe,o.payload);return}if(o.type==="action"){let i=(T)=>{if(!K)H({channel:_,v:S,type:"action-result",id:o.id,payload:T})},m=x;if(!m){i({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>m(o.payload)).then(()=>i({ok:!0}),(T)=>{let y=(T instanceof Error?T.message:String(T)).trim();i({ok:!1,error:(y||"Action failed.").slice(0,xe)})});return}if(o.type==="file-open"){let i=o.payload;if(he&&ho(he,i))return;he=i,b(N,o.payload);return}if(o.type==="file-saved"){b(B,o.payload.version);return}if(o.type==="file-snapshot"){let i=(y)=>{if(!K)H({channel:_,v:S,type:"file-snapshot-result",id:o.id,payload:y})},m=(y)=>i({error:(y.trim()||"Could not read the edited file.").slice(0,xe)}),T=F;if(!T){m("This extension does not edit files.");return}Promise.resolve().then(()=>T(o.payload.purpose)).then((y)=>{if(dt(y)>Me){m(`The file is over ${Me} ${"bytes"in y?"bytes":"characters"}.`);return}if(y.version.length>Le){m(`The snapshot version is over ${Le} characters.`);return}i({snapshot:"bytes"in y?{bytes:y.bytes,version:y.version}:{content:y.content,version:y.version}})},(y)=>m(y instanceof Error?y.message:String(y)));return}if(o.type==="resolve"){let i=(T)=>{H({channel:_,v:S,type:"resolve-result",id:o.id,payload:T})},m=v;if(!m){i({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>m(o.payload)).then((T)=>i({item:T?ue(T):null}),(T)=>{let y=(T instanceof Error?T.message:String(T)).trim();i({error:(y||"Command failed.").slice(0,xe)})});return}let s=ce.get(o.id);if(!s)return;if(clearTimeout(s.timer),ce.delete(o.id),o.ok){s.resolve(o.payload);return}s.reject(new a(o.code,o.error))};r.addEventListener("message",oo),H({channel:_,v:S,type:"hello"});let M=(t,o=c)=>{if(K||r.parent===r)return Promise.reject(new a("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((s,i)=>{let m=setTimeout(()=>{ce.delete(t.id),i(new a("HOST_TIMEOUT","Host did not answer in time."))},o);ce.set(t.id,{resolve:s,reject:i,timer:m}),H(t)})},g=(t)=>M(t).then(()=>{return}),k={channel:_,v:S},ot=(t)=>{if(!K&&r.parent!==r)H(t)},ro=()=>ot({...k,type:"file-save"}),no=(t)=>{if(!Vo(t)||!yr(t))return;t.preventDefault(),ro()},so=(t)=>{if(!Vo(t)||t.key!=="Escape"||d?.surface!=="popover"||!d.popover)return;t.preventDefault(),lo(d.popover.id,"escape").catch(()=>{return})},Ie=()=>{let t=d?.surface==="popover"?d.popover:void 0;if(!t)return;let o=Ae||Re;if(Zt===o)return;Zt=o,po(t.id,o).catch(()=>{return})},Ue=()=>{if(d?.surface!=="popover"||Ae)return;Ae=!0,Ie()},io=(t)=>{if(d?.surface!=="popover"||t.relatedTarget!==null||!Ae)return;Ae=!1,Ie()},ao=()=>{if(d?.surface!=="popover"||Re)return;Re=!0,Ie()},co=()=>{if(d?.surface!=="popover"||!Re)return;Re=!1,Ie()},V=(t,o=1024)=>{if(!t.trim()||t.length>o)throw new a("HOST_REJECTED",`Identity must contain 1 to ${o} characters.`)},rt=async(t)=>{if(t.kind!=="projects")V(t.projectId);let o=await M({...k,type:"workspace-read",id:E(u),payload:t});if(!o||!("kind"in o)||!("state"in o)||o.kind!==t.kind)throw new a("HOST_REJECTED","Host did not return workspace data.");return o},nt=async(t,o)=>{if(t.kind!=="projects")V(t.projectId);let s=E(u);de.set(s,o);try{await g({...k,type:"workspace-subscribe",id:E(u),payload:{subscriptionId:s,query:t}})}catch(i){if(de.delete(s),!K)H({...k,type:"workspace-unsubscribe",id:E(u),payload:{subscriptionId:s}});throw i}return()=>{if(!de.delete(s)||K)return;H({...k,type:"workspace-unsubscribe",id:E(u),payload:{subscriptionId:s}})}},mr=async(t,o)=>{if(t.kind==="session")V(t.sessionId);if(t.kind==="project")V(t.projectId);let s=E(u);le.set(s,o);try{await g({...k,type:"shells-subscribe",id:E(u),payload:{subscriptionId:s,scope:t}})}catch(i){if(le.delete(s),!K)H({...k,type:"shells-unsubscribe",id:E(u),payload:{subscriptionId:s}});throw i}return()=>{if(!le.delete(s)||K)return;H({...k,type:"shells-unsubscribe",id:E(u),payload:{subscriptionId:s}})}},Ce=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>it))throw new a("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!pe(t.value))throw new a("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>at)throw new a("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&d?.features?.deviceStorage!==!0)throw new a("UNSUPPORTED","This host does not support device storage.");let o=await M({...k,type:"storage",id:E(u),payload:t});if(!o||!("storage"in o)||o.op!==t.op)throw new a("HOST_REJECTED","Host did not return storage data.");return o},lo=(t,o)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===t)?Promise.reject(new a("UNSUPPORTED","This host does not support popovers.")):g({...k,type:"popover-close",id:E(u),payload:o?{id:t,reason:o}:{id:t}}),po=(t,o)=>d?.features?.popovers!==!0&&!(d?.surface==="popover"&&d.popover?.id===t)?Promise.reject(new a("UNSUPPORTED","This host does not support popovers.")):g({...k,type:"popover-anchor",id:E(u),payload:{id:t,active:o}});return r.addEventListener("keydown",so,!0),r.addEventListener("pointerover",Ue),r.addEventListener("pointermove",Ue),r.addEventListener("pointerout",io),r.addEventListener("focus",ao),r.addEventListener("blur",co),{onAction:(t)=>(x=t,()=>{if(x===t)x=null}),listProjects:async()=>{let t=await rt({kind:"projects"});if(t.kind!=="projects")throw new a("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let o=await rt({kind:"worktrees",projectId:t});if(o.kind!=="worktrees")throw new a("HOST_REJECTED","Expected worktrees.");return o},listSessions:async(t)=>{let o=await rt({kind:"sessions",projectId:t});if(o.kind!=="sessions")throw new a("HOST_REJECTED","Expected sessions.");return o},onProjects:(t)=>nt({kind:"projects"},(o)=>{if(o.kind==="projects")t(o)}),onWorktrees:(t,o)=>nt({kind:"worktrees",projectId:t},(s)=>{if(s.kind==="worktrees")o(s)}),onSessions:(t,o)=>nt({kind:"sessions",projectId:t},(s)=>{if(s.kind==="sessions")o(s)}),onRunningShells:(t,o)=>mr(t,o),readShellOutput:async(t,o)=>{V(t,ve);let s=o?.cursor;if(s!==void 0&&(!Number.isInteger(s)||s<0))throw new a("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let i=o?.tailBytes;if(i!==void 0&&(!Number.isInteger(i)||i<1||i>Ne))throw new a("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Ne}.`);let T=await M({...k,type:"shell-output",id:E(u),payload:{shellId:t,cursor:s,tailBytes:i}});if(!T||typeof T.output!=="string"||!Number.isFinite(T.cursor))throw new a("HOST_REJECTED","Host did not return shell output.");return T},stopShell:async(t)=>{if(V(t,ve),(await M({...k,type:"shell-stop",id:E(u),payload:{shellId:t}}))?.stopped!==!0)throw new a("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{V(t),await g({...k,type:"open-session",id:E(u),payload:{sessionId:t}})},storage:{get:async(t,o)=>{let s=Be(o),i={op:"get",key:t};if(s)i.scope=s;let m=await Ce(i);return m.op==="get"&&m.found?m.value:void 0},set:async(t,o,s)=>{let i=Be(s),m={op:"set",key:t,value:o};if(i)m.scope=i;await Ce(m)},delete:async(t,o)=>{let s=Be(o),i={op:"delete",key:t};if(s)i.scope=s;await Ce(i)},keys:async(t)=>{let o=Be(t),s={op:"keys"};if(o)s.scope=o;let i=await Ce(s);if(i.op!=="keys")throw new a("HOST_REJECTED","Expected storage keys.");return i.keys}},onReady:(t)=>{if(l.add(t),d)t(d);return()=>{l.delete(t)}},onDirectory:(t)=>{if(p.add(t),d)t(d.directory);return()=>{p.delete(t)}},onSession:(t)=>{if(f.add(t),d)t(d.session);return()=>{f.delete(t)}},onSessionLifecycle:(t)=>{if(h.add(t),W)t(W);return()=>{h.delete(t)}},onConnection:(t)=>{if(U.add(t),d)t(d.connection);return()=>{U.delete(t)}},onSettings:(t)=>{if(I.add(t),d)t(d.settings);return()=>{I.delete(t)}},onItem:(t)=>{if(z.add(t),d)t(d.item);return()=>{z.delete(t)}},onStatusControl:(t)=>(Z.add(t),()=>{Z.delete(t)}),onPopoverClosed:(t)=>(Oe.add(t),()=>{Oe.delete(t)}),setStatusControls:(t)=>{if(d?.features?.statusControls!==!0)return Promise.reject(new a("UNSUPPORTED","This host does not support status controls."));if(!fo(t))return Promise.reject(new a("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return g({...k,type:"status-controls",id:E(u),payload:{controls:t}})},openPopover:(t)=>{if(d?.features?.popovers!==!0)return Promise.reject(new a("UNSUPPORTED","This host does not support popovers."));if(!pt(t))return Promise.reject(new a("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return g({...k,type:"popover-open",id:E(u),payload:t})},closePopover:lo,setPopoverAnchorActive:po,onResolve:(t)=>(v=t,()=>{if(v===t)v=null}),toast:(t)=>{let o=t.message.trim();if(!o||o.length>we)return Promise.reject(new a("HOST_REJECTED",`Toast message must contain 1 to ${we} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Pe))return Promise.reject(new a("HOST_REJECTED",`Toast copy text must contain 1 to ${Pe} characters.`));return g({channel:_,v:S,type:"toast",id:E(u),payload:{...t,message:o}})},openUrl:(t)=>g({channel:_,v:S,type:"open-url",id:E(u),payload:{url:t}}),openCommit:(t)=>St(t)?g({channel:_,v:S,type:"open-commit",id:E(u),payload:{sha:t}}):Promise.reject(new a("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>g({channel:_,v:S,type:"open-surface",id:E(u),payload:{surfaceId:t}}),writeClipboard:(t)=>g({channel:_,v:S,type:"clipboard-write",id:E(u),payload:{text:t}}),compose:(t)=>g({channel:_,v:S,type:"compose",id:E(u),payload:t}),attach:(t)=>g({channel:_,v:S,type:"attach",id:E(u),payload:ue(t)}),startSession:async(t)=>{if(t.projectId!==void 0)V(t.projectId);let o=t.worktree;if(o&&o!==!0)if(o.kind==="existing")V(o.directory);else{if(o.name!==void 0)V(o.name,200);if(o.baseBranch!==void 0)V(o.baseBranch,200)}let s=await M({channel:_,v:S,type:"start-session",id:E(u),payload:Ot(t)},e.requestTimeoutMs??180000);if(!Et(s))throw new a("HOST_REJECTED","Host did not return a session.");return s},prompt:(t)=>M({channel:_,v:S,type:"prompt",id:E(u),payload:ht(t)}).then((o)=>{if(!_t(o))throw new a("HOST_REJECTED","Host did not return a prompt result.");return o}),sessionLink:(t)=>g({channel:_,v:S,type:"session-link",id:E(u),payload:ue(t)}),close:()=>g({channel:_,v:S,type:"close",id:E(u)}),oauthStart:()=>g({channel:_,v:S,type:"oauth-start",id:E(u)}),oauthDisconnect:()=>g({channel:_,v:S,type:"oauth-disconnect",id:E(u)}),request:(t)=>($e(t.path)?M({channel:_,v:S,type:"request",id:E(u),payload:t}):Bo()).then((o)=>{if(!Fe(o))throw new a("HOST_REJECTED","Host request result was empty.");return o}),serviceRequest:(t)=>($e(t.path)?M({channel:_,v:S,type:"service-request",id:E(u),payload:t}):Bo()).then((o)=>{if(!Fe(o))throw new a("HOST_REJECTED","Host service request result was empty.");return o}),serviceStatus:()=>M({channel:_,v:S,type:"service-status",id:E(u)}).then((t)=>{if(!xt(t))throw new a("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(Ee(t)?M({channel:_,v:S,type:"file-read",id:E(u),payload:{path:t}}):Ve()).then((o)=>{if(!bt(o))throw new a("HOST_REJECTED","Host did not return file content.");return o}),writeFile:(t,o)=>{if(!Ee(t))return Ve();if(o.length>De)return Promise.reject(new a("FILE_TOO_LARGE",`Content is over ${De} characters.`));return M({channel:_,v:S,type:"file-write",id:E(u),payload:{path:t,content:o}}).then((s)=>{if(!gt(s))throw new a("HOST_REJECTED","Host did not confirm the write.");return s})},listDir:(t)=>(Ee(t)?M({channel:_,v:S,type:"file-list",id:E(u),payload:{path:t}}):Ve()).then((o)=>{if(!kt(o))throw new a("HOST_REJECTED","Host did not return directory entries.");return o}),stat:(t)=>(Ee(t)?M({channel:_,v:S,type:"file-stat",id:E(u),payload:{path:t}}):Ve()).then((o)=>{if(!yt(o))throw new a("HOST_REJECTED","Host did not return file status.");return o}),generate:(t)=>{let o=t.prompt.trim(),s=t.system?.trim();if(o.length===0||o.length>He)return Promise.reject(new a("HOST_REJECTED",`Prompt must be 1 to ${He} characters.`));if(s!==void 0&&(s.length===0||s.length>Xe))return Promise.reject(new a("HOST_REJECTED",`System prompt must be 1 to ${Xe} characters.`));let i=t.maxOutputTokens===void 0?void 0:Math.min(ft,Math.max(1,Math.floor(t.maxOutputTokens)));if(i!==void 0&&!Number.isFinite(i))return Promise.reject(new a("HOST_REJECTED","maxOutputTokens must be a number."));let m={prompt:o};if(s!==void 0)m.system=s;if(i!==void 0)m.maxOutputTokens=i;return M({channel:_,v:S,type:"generate",id:E(u),payload:m},e.requestTimeoutMs??mt).then((T)=>{if(!It(T))throw new a("HOST_REJECTED","Host did not return generated text.");return T})},onLateGenerateResult:(t)=>{ee.add(t);for(let o of C.splice(0))b([t],o);return to(),()=>{ee.delete(t)}},setBadge:(t)=>g({channel:_,v:S,type:"badge",id:E(u),payload:{count:At(t)}}),setHeight:(t)=>g({channel:_,v:S,type:"resize",id:E(u),payload:{height:Rt(t)}}),onFileOpen:(t)=>{if(N.add(t),!tt)tt=!0,r.addEventListener("keydown",no,!0);if(he)t(he);return()=>{N.delete(t)}},onFileSnapshot:(t)=>(F=t,()=>{if(F===t)F=null}),onFileSaved:(t)=>(B.add(t),()=>{B.delete(t)}),reportFileChange:(t)=>ot({...k,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:ro,reportFileUnsupported:()=>ot({...k,type:"file-unsupported"}),dispose:()=>{for(let t of de.keys())H({...k,type:"workspace-unsubscribe",id:E(u),payload:{subscriptionId:t}});de.clear();for(let t of le.keys())H({...k,type:"shells-unsubscribe",id:E(u),payload:{subscriptionId:t}});if(le.clear(),K=!0,v=null,x=null,F=null,N.clear(),B.clear(),tt)r.removeEventListener("keydown",no,!0);r.removeEventListener("message",oo),r.removeEventListener("keydown",so,!0),r.removeEventListener("pointerover",Ue),r.removeEventListener("pointermove",Ue),r.removeEventListener("pointerout",io),r.removeEventListener("focus",ao),r.removeEventListener("blur",co);for(let t of ce.values())clearTimeout(t.timer),t.reject(new a("HOST_UNAVAILABLE","Host client was disposed."));ce.clear(),l.clear(),p.clear(),f.clear(),h.clear(),U.clear(),I.clear(),z.clear(),Z.clear(),Oe.clear(),ee.clear(),C.length=0}}};var Ko=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var gn=new Set(Ko);var jo=["none","agent","user"];var yn=new Set(jo);var Ir=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Ur=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],zo=(e,r)=>{r.style.colorScheme=e.mode;for(let[n,c]of Ir)r.style.setProperty(n,e.tokens[c]);for(let[n,c,l]of Ur){let p=e.tokens[l]??"";r.style.setProperty(n,p),r.style.setProperty(c,p)}r.style.setProperty("font-family",e.tokens.font),r.style.setProperty("font-size","0.875rem"),r.style.setProperty("line-height","1.45"),r.style.setProperty("color",e.tokens.foreground)},vt=(e,r)=>{if(zo(e.theme,r),r.dataset)r.dataset.ocSurface=e.surface,r.dataset.ocTheme=e.theme.mode};var Cr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},O=(e,r)=>`var(--${e}, var(--oc-${Cr[e]}, ${r}))`,Y=O("surface-background","transparent"),je=O("surface-elevated","transparent"),_e=O("surface-elevated-foreground","inherit"),X=O("surface-foreground","inherit"),A=O("surface-muted-foreground","gray"),vr=O("surface-muted","transparent"),re=O("interactive-border","currentColor"),w=O("interactive-hover","transparent"),ne=O("interactive-active","transparent"),Nt=O("interactive-selection","transparent"),Mt=O("interactive-selection-foreground","inherit"),J=O("primary","currentColor"),Lt=O("primary-text","inherit"),wt=O("error-text","inherit"),Nr=O("font-sans","inherit"),Pt=O("font-mono","monospace"),qo=O("radius","9px"),Gt=`calc(${qo} - 2px)`,Wo=`calc(${qo} - 4px)`,R=(e,r,n="transparent")=>`color-mix(in srgb, ${e} ${r}%, ${n})`,Jo=`background-image: linear-gradient(${w}, ${w});`,Dt=(e,r="0.5px")=>`box-shadow: inset 0 0 0 ${r} ${e}, var(--oc-sdk-field-lift);`,Ht="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Yo="box-shadow: var(--oc-sdk-lit);",Xt=`inset 0 0.5px 0 0 ${R(X,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Mr=`
:root {
  --oc-sdk-edge: ${R(X,16)};
  --oc-sdk-field-bg: ${je};
  --oc-sdk-raised-bg: ${Y};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${R(X,14)};
  --oc-sdk-field-bg: ${R(Y,50,je)};
  --oc-sdk-raised-bg: ${je};
  --oc-sdk-field-lift: ${Xt};
  --oc-sdk-raised-lift: ${Xt};
  --oc-sdk-lit: ${Xt};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Ke=(e)=>{let r=O(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${r}; --oc-sdk-tone-text: ${O(`${e}-text`,"inherit")}; }`},Lr=`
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
`,Qo=`${Mr}
.oc-sdk { color: ${X}; font-family: ${Nr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Jo} }
.oc-sdk-mono { font-family: ${Pt}; }
.oc-sdk-muted { color: ${A}; }
${Ke("success")}${Ke("warning")}${Ke("error")}${Ke("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${J}; --oc-sdk-tone-text: ${Lt}; }

.oc-sdk-btn { border-radius: ${Gt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Wo}; }
.oc-sdk-btn[data-variant="default"] { color: ${Lt}; background: ${R(J,10,Y)}; border-color: ${R(J,12)}; ${Yo} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${R(J,16,Y)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${R(J,22,Y)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${vr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${w}, ${w}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ne}, ${ne}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${_e}; ${Ht} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${w}, ${w}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ne}, ${ne}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${w}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ne}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${O("status-error","red")}; color: ${wt}; background: ${R("var(--oc-sdk-tone)",7,Y)}; border-color: ${R("var(--oc-sdk-tone)",12)}; ${Yo} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${R("var(--oc-sdk-tone)",9,Y)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${R("var(--oc-sdk-tone)",11,Y)}; box-shadow: none; }

.oc-sdk-field-note { color: ${A}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${wt}; }
.oc-sdk-input { border-radius: ${Gt}; background: var(--oc-sdk-field-bg); color: ${_e}; ${Dt("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${A}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${w}, ${w}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Dt(R(X,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Dt(O("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Pt}; }

.oc-sdk-search-icon { color: ${A}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${J}; }
.oc-sdk-search-clear { border-radius: ${Wo}; color: ${A}; }
.oc-sdk-search-clear:hover { background: ${w}; color: ${X}; }

.oc-sdk-trigger { border-radius: ${Gt}; background: var(--oc-sdk-raised-bg); color: ${_e}; ${Ht} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${w}, ${w}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ne}, ${ne}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${A}; }
.oc-sdk-trigger-chevron { color: ${A}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${_e}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${je}; background-clip: padding-box; color: ${_e}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${w}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Nt}; color: ${Mt}; }
.oc-sdk-option-check { color: ${X}; }
.oc-sdk-option[data-destructive="true"] { color: ${wt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${R(O("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${A}; }
.oc-sdk-popup-empty { color: ${A}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${re}; border-radius: 4px; color: ${X}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${R(X,60,re)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${re}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Y}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${J}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Jo} }
.oc-sdk-check-desc { color: ${A}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${R(X,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${A}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${X}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Mt}; background: ${Nt}; border-color: ${re}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${_e}; background: var(--oc-sdk-raised-bg); ${Ht} }
.oc-sdk-tab-count { color: ${A}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${R(X,6)}; color: ${A}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${R("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${w}; }
.oc-sdk-row[aria-selected="true"] { background: ${Nt}; color: ${Mt}; }
.oc-sdk-row-lead { font-family: ${Pt}; color: ${A}; }
.oc-sdk-row-sub { color: ${A}; }
.oc-sdk-row-meta { color: ${A}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${A}; }

.oc-sdk-empty-body { color: ${A}; }

.oc-sdk-spinner { color: ${A}; }
.oc-sdk-spinner-ring { border-color: ${re}; border-top-color: ${J}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${R("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${A}; }

.oc-sdk-separator { color: ${A}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${R(re,40)}; }

.oc-sdk-progress-label { color: ${A}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${R(X,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${J}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${O("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${O("success-text","inherit")}; }

.oc-sdk-text a { color: ${Lt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${R(re,60)}; }
`,L=`
${st}
${Lr}
${Qo}`;var qe="~/.config/opencode/snippet",Zo=["~/.config/opencode/command","~/.config/opencode/commands"],Hr=["command","commands",".opencode/command",".opencode/commands"],Xr=".openchamber/project.json",$r=30,Fr=100,er=40,Qe=16000,Ft=(e)=>e.length<=er?e:`${e.slice(0,er-1)}…`,tr=["#3b82f6","#8b5cf6","#22c55e","#f59e0b","#ef4444","#06b6d4","#ec4899"],rr=(e)=>{let r=2166136261,n=new TextEncoder().encode(e);for(let c of n)r^=c,r=Math.imul(r,16777619)>>>0;return tr[r%tr.length]},Kt=(e)=>[...e].sort((r,n)=>r.label.localeCompare(n.label,"en",{numeric:!0})),Vt=(e)=>{let r=e.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);if(!r)return null;let n=r[1].split(`
`).find((c)=>/^\s*description\s*:/.test(c));if(!n)return null;return n.replace(/^\s*description\s*:\s*/,"").replace(/^["']|["']$/g,"").trim()||null},nr=(e)=>e.replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n?/,"").trim(),sr=(e)=>{if(e.length<4||e.length>255)return!1;if(!e.endsWith(".md"))return!1;if(e.includes("/")||e.includes("\\")||e.includes("\x00"))return!1;return!0},or=async(e,r)=>{try{let{entries:n}=await e.listDir(r);return n.filter((c)=>c.kind==="file"&&sr(c.name)).map((c)=>c.name)}catch{return[]}},Bt=async(e,r)=>{try{let{content:n}=await e.readFile(r);return n}catch{return null}},jt=(e,r)=>`---
description: "${e.replace(/"/g,"").trim()}"
---
${r.trim()}
`,ir=async(e,r,n,c,l)=>{let p=r.trim(),f=n.trim();if(!p)return c("Name the button first",!0),!1;if(!f)return c("Snippet text is empty",!0),!1;if(f.length>Qe)return c(`Snippet too long (max ${Qe} chars)`,!0),!1;let h=p.endsWith(".md")?p:`${p}.md`;if(!sr(h))return c("Bad name: avoid / and \\",!0),!1;let U=l??`${qe}/${h}`;if(!l)try{if((await e.stat(U)).kind!=="missing")return c("A snippet with this name already exists",!0),!1}catch{}try{await e.writeFile(U,jt(p,f))}catch(I){if(!ge(I))return c("Request failed"),console.debug(I),!1;return c(`Save failed: ${I.code}`,!0),!1}return!0},ar=async(e,r)=>{let n=await Bt(e,r);if(n===null)return null;let c=nr(n);if(!c)return null;let l=r.split("/").pop()?.replace(/\.md$/,"")??r;return{label:Vt(n)??l,body:c}},cr=async(e,r)=>{let n=[],c=[],l=new Set,p=0,f=new Map;for(let C of await or(e,qe)){let v=await Bt(e,`${qe}/${C}`);if(v===null)continue;let x=nr(v);if(!x)continue;if(x.length>Qe){p+=1;continue}let N=C.replace(/\.md$/,""),B=Ft(Vt(v)??N),F=`snip:${x}`;if(l.has(F))continue;l.add(F),n.push({label:B,text:x,file:`${qe}/${C}`}),f.set(N,B)}let h=r?[...Zo,...Hr]:[...Zo];for(let C of h)for(let v of await or(e,C)){let x=await Bt(e,`${C}/${v}`);if(x===null)continue;let N=v.replace(/\.md$/,""),B=Ft(Vt(x)??N);f.set(N,B);let F=`cmd:/${N}`;if(l.has(F))continue;l.add(F),c.push({label:B,text:`/${N}`})}if(r)try{let{content:C}=await e.readFile(Xr),v=JSON.parse(C);if(Array.isArray(v.draftStarters))for(let x of v.draftStarters.slice(0,$r)){if(typeof x?.name!=="string"||!x.name)continue;if(`/${x.name}`.length>Qe){p+=1;continue}let N=`cmd:/${x.name}`;if(l.has(N))continue;l.add(N),c.unshift({label:Ft(f.get(x.name)??x.name),text:`/${x.name}`})}}catch{}let U=new Set(n),I=Kt([...n,...c]),z=I.slice(0,Fr);p+=I.length-z.length;let Z={snippets:z.filter((C)=>U.has(C)),commands:z.filter((C)=>!U.has(C))},ee=Z.snippets.length+Z.commands.length===0?"No shortcuts: put snippets in ~/.config/opencode/snippet/*.md, commands in command/ or draftStarters":"From opencode snippets/commands and repo draftStarters; manage them where they live";return{...Z,hint:ee,skipped:p}},dr=async(e,r,n,c,l=!0)=>{if(c===!1){n("Open or create a session first");return}if(!l){try{await e.prompt({text:r}),n("Filled into input, not sent")}catch(p){if(n(Vr(p)?"Open or create a session first":ge(p)?`Request failed: ${p.code}`:"Request failed"),!ge(p))console.debug(p)}return}try{let p=await e.prompt({text:r,send:!0});if(p.sent==="sent"){n("Sent to session");return}n(`Not sent directly (${p.sent}), filled into input`),await e.prompt({text:r}).catch(()=>{return})}catch(p){if(!ge(p)){n("Request failed"),console.debug(p);return}if(p.code==="NO_SESSION"){n("Open or create a session first");return}if(p.code==="SESSION_BUSY"){n("Session busy — filled into input for later"),await e.prompt({text:r}).catch(()=>{return});return}n(`${p.code}`)}},ge=(e)=>e instanceof a,Vr=(e)=>ge(e)&&e.code==="NO_SESSION";var j=Ct(),pr="oc-shortcuts-autosend",Br=30000;j.onStatusControl((e)=>{if(e.id==="refresh")Sr()});var et=document.querySelector("#root");if(!et)throw Error("Missing #root");et.innerHTML=`<style>
body{margin:0;font:13px/1.5 system-ui,sans-serif}
#root{padding:2px 4px;display:flex;flex-direction:column;gap:6px}
.grid{display:flex;flex-wrap:wrap;gap:6px}
button{padding:4px 10px;font-size:13px;border:1px solid var(--oc-border,#8888);border-radius:8px;color:var(--oc-fg,inherit);font-weight:700;cursor:pointer}
button:disabled{opacity:.5}
button[hidden]{display:none}
.bar{display:flex;align-items:center;gap:8px}
.cap{display:inline-flex;align-items:center;gap:8px;font-size:12px;opacity:.9;user-select:none}
.pill{position:relative;width:38px;height:20px;padding:0;border-radius:999px;border:1px solid var(--oc-border,#8888);background:color-mix(in srgb,currentColor 12%,transparent);cursor:pointer}
.pill .knob{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:currentColor;opacity:.55;transition:left .15s,opacity .15s}
.pill.on{border-color:var(--primary,#3574f0)}
.pill.on .knob{left:20px;background:var(--primary,#3574f0);opacity:1}
.ref{padding:2px 8px;font-size:12px;font-weight:400;background:var(--oc-elevated,inherit)}
.ref[aria-pressed="true"]{border-color:var(--primary,#3574f0);font-weight:700}
.fld{display:flex;flex-direction:column;gap:6px}
.fld[hidden]{display:none}
.fld input,.fld textarea{font:inherit;font-size:12px;padding:4px 8px;border:1px solid var(--oc-border,#8888);border-radius:8px;background:var(--oc-elevated,inherit);color:inherit;resize:vertical}
.mut{font-size:12px;opacity:.7}
.t{white-space:normal;word-break:break-all;font-size:11px;opacity:.75;font-variant-numeric:tabular-nums}
.res{white-space:normal;word-break:break-all;font-size:11px;opacity:.75}
.res.bad{color:#f87171;opacity:1}
</style>
<div class="grid" id="g"></div>
<div class="bar"><span class="cap" title="On: a button click sends to the session at once; off: fills the input only">Auto-send<button class="pill on" id="autosend" role="switch" aria-checked="true" aria-label="Auto-send"><span class="knob"></span></button></span><span class="mut" id="modehint"></span></div>
<div class="grid"><button class="ref" id="b-refresh" title="Pull the latest snippets and commands from disk" hidden>↻ Reload</button><button class="ref" id="b-add" title="Create a snippet in the standard library">+ New</button><button class="ref" id="b-edit" aria-pressed="false" title="Edit or remove a snippet">Edit</button></div>
<div class="fld" id="f" hidden><input id="f-name" maxlength="120" placeholder="Button name" aria-label="Button name" /><textarea id="f-body" rows="3" placeholder="Snippet text — sent to the session on click" aria-label="Snippet text"></textarea><div class="grid"><button class="ref" id="f-save">Save snippet</button><button class="ref" id="f-del" hidden>Delete</button><button class="ref" id="f-cancel">Cancel</button></div></div>
<div class="t" id="t"></div>
<div class="res" id="out"></div>`;var Te=document.querySelector("#g"),zt=document.querySelector("#out"),Kr=document.querySelector("#t"),se=document.querySelector("#b-refresh"),ur=document.querySelector("#b-add"),jr=document.querySelector("#f"),oe=document.querySelector("#f-name"),Ze=document.querySelector("#f-body"),Wt=document.querySelector("#f-save"),ye=document.querySelector("#f-del"),zr=document.querySelector("#f-cancel"),Jt=document.querySelector("#b-edit"),Yt=document.querySelector("#autosend"),Wr=document.querySelector("#modehint"),Jr=()=>{try{return localStorage.getItem(pr)!=="0"}catch{return!0}},Yr=(e)=>{try{localStorage.setItem(pr,e?"1":"0")}catch{}},te=Jr(),lr="",qt=0,ke=!1,ie=null,Q=null,Er=!1,Qt=!1,qr=()=>new Date().toTimeString().slice(0,8),D=(e,r=!1)=>{zt.textContent=e,zt.title=e,zt.classList.toggle("bad",r),ae()},ae=()=>{let e=Math.ceil(et.getBoundingClientRect().height);j.setHeight(e).catch(()=>{return})},_r=async()=>{try{await j.setStatusControls([{kind:"button",id:"refresh",label:"↻ Reload"}]),Qt=!0,se.hidden=!0}catch{Qt=!1,se.hidden=!1}},fe=async(e,r=!1)=>{let n=await cr(j,e),c=JSON.stringify([n.snippets,n.commands,n.skipped]);if(!r&&c===lr)return;lr=c,qt=n.skipped;let{snippets:l,commands:p}=n;Te.innerHTML="";for(let f of Kt([...p,...l])){let h=document.createElement("button"),U=rr(f.label);h.style.borderColor=U,h.style.background=`color-mix(in srgb, ${U} 16%, transparent)`,h.textContent=f.label,h.title=f.text.length>200?f.text.slice(0,200):f.text,h.onclick=()=>void(ke?Qr(f):dr(j,f.text,(I)=>D(I),Er,te)),Te.appendChild(h)}if(Te.children.length===0)Te.innerHTML='<span class="mut">No shortcuts</span>';Kr.textContent=`Updated ${qr()}`+(n.skipped?`, skipped ${n.skipped}`:""),ae()};async function Sr(){if(se.disabled)return;se.disabled=!0,D("Reloading…");try{await fe(Q,!0);let e=Te.children.length;D(`Reloaded: ${e===1&&Te.querySelector(".mut")?0:e} shortcuts`+(qt?`, skipped ${qt}`:""))}catch(e){D(`Reload failed: ${e.message?.slice(0,40)??"unknown error"}`,!0)}finally{se.disabled=!1,ae()}}se.onclick=()=>void Sr();var me=(e)=>{if(jr.hidden=!e,ur.hidden=e,Jt.hidden=e,!e)ie=null,ye.hidden=!0;else ye.hidden=ie===null,oe.focus();ae()};async function Qr(e){if(!e.file){D("Only snippets can be edited here");return}D("Loading…");let r=await ar(j,e.file).catch(()=>null);if(!r){D("Load failed",!0);return}ie=e.file,oe.value=r.label,Ze.value=r.body,me(!0)}Jt.onclick=()=>{ke=!ke,Jt.setAttribute("aria-pressed",String(ke)),ie=null,me(!1),D(ke?"Edit mode: click a snippet to edit it":"Edit mode off"),fe(Q,!0)};ur.onclick=()=>me(!0);zr.onclick=()=>me(!1);Wt.onclick=()=>void(async()=>{Wt.disabled=!0;try{if(!await ir(j,oe.value,Ze.value,(n,c)=>D(n,!!c),ie??void 0))return;let r=oe.value.trim();oe.value="",Ze.value="",me(!1),await fe(Q,!0),D(`Saved: ${r}`)}finally{Wt.disabled=!1,ae()}})();ye.onclick=()=>void(async()=>{if(!ie)return;ye.disabled=!0;try{await j.writeFile(ie,jt(oe.value,""));let e=oe.value.trim();oe.value="",Ze.value="",me(!1),await fe(Q,!0),D(`Removed: ${e} (empty file left in the library)`)}catch(e){D("Request failed",!0),console.debug(e)}finally{ye.disabled=!1,ae()}})();var Tr=()=>{Yt.classList.toggle("on",te),Yt.setAttribute("aria-checked",String(te)),Wr.textContent=te?"On: click sends":"Off: fill only"};Yt.onclick=()=>{te=!te,Yr(te),Tr(),D(te?"Auto-send on":"Auto-send off, fill only")};Tr();new ResizeObserver(()=>ae()).observe(et);var fr=(e,r=!1)=>{fe(e,r).catch((n)=>D(`Load failed: ${n.message?.slice(0,60)??n}`,!0))};setInterval(()=>{if(!document.hidden)fe(Q)},Br);j.onReady((e)=>{if(vt(e,document.documentElement),Q=e.directory??null,Er=!!e.session,e.features?.statusControls===!0)_r();else se.hidden=!1;fr(Q)});j.onDirectory((e)=>{if(Q=e,Qt)_r();fr(Q)});})();
