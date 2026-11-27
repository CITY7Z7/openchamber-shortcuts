(()=>{var E="openchamber.sdk",S=1;var Ze=`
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
`;function ro(e){let r=e.documentElement;if(r.hasAttribute("data-oc-scrollbar-activity"))return;r.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(d)=>{let l=d.target===e?r:d.target;if(!(l instanceof Element))return;if(!l.hasAttribute("data-oc-scrolling"))l.setAttribute("data-oc-scrolling","");let _=n.get(l);if(_!==void 0)clearTimeout(_);n.set(l,setTimeout(()=>{n.delete(l),l.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var ur=`(${ro.toString()})(document);`;var et=128,tt=65536;var ge=128;var ke=65536;var ao=/^[a-z][a-z0-9-]{0,39}$/;var no=(e)=>Object(e)===e&&!Array.isArray(e),ot=(e,r)=>Object.keys(e).every((n)=>r.includes(n)),so=(e)=>String(e)===e&&e.length>=1&&e.length<=60,io=(e)=>String(e)===e&&e.length>=1&&e.length<=80,co=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let r=new Set;for(let n of e){if(!no(n)||!ao.test(n.id)||!so(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(r.has(n.id))return!1;if(r.add(n.id),n.kind==="button"){if(!ot(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!ot(n,["kind","id","label","value","options","disabled"]))return!1;if(!io(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let d=new Set;for(let l of n.options){if(!no(l)||!ot(l,["value","label"])||!io(l.value)||!so(l.label)||d.has(l.value))return!1;d.add(l.value)}if(!d.has(n.value))return!1}return!0};var lo=["{id}","{segment}","{segments+}"];var on=new Set(lo);var po=["turn-finished","turn-failed","permission-asked","question-asked"];var nn=new Set(po);var ye=20000000,Ie=256;var rt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,uo=(e,r)=>{if(e.path!==r.path||e.readOnly!==r.readOnly)return!1;if(e.encoding==="text"||r.encoding==="text")return e.encoding==="text"&&r.encoding==="text"&&e.content===r.content;if(e.bytes.byteLength!==r.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==r.bytes[n])return!1;return!0};var _o=/^[A-Za-z0-9_-]{1,80}$/;var Eo=["left","right","top","bottom"];var So=(e,r=0,n={remaining:16000})=>{if(--n.remaining<0||r>=32)return!1;if(e===null)return!0;let d=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let l of d)if(!So(l,r+1,n))return!1;return!0},nt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((r)=>/^(0|[1-9]\d*)$/.test(r)&&Number(r)<e.length)&&e.every(nt);if(Object(e)===e){let r=Object.getPrototypeOf(e);return(r===null||r===Object.prototype)&&Object.values(e).every(nt)}return String(e)===e||Number.isFinite(e)},st=(e)=>{try{if(String(e.id)!==e.id||!_o.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Eo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!So(e.data)||!nt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var fo=["file","directory","other","missing"],at=(e)=>Boolean(e&&"sessionId"in e),ct=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var mo=/^[0-9a-f]{7,64}$/i,dt=(e)=>mo.test(e),Ue=500,Ce=32000,Oo=16000,ho=128,Ao=200,Ro=2000,xo=16000,bo=80,go=200,ko=16000;var yo=2000;var lt=20000,ve=1024,Ne=2000000;var Me=64000,Le=8000,pt=4000;var ut=960000;var Io=999,Uo=1e4,Oe=500,Co=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],vo=["stopped","starting","ready","failed"],Er=new Set(Co),No=(e)=>Er.has(e),Mo=(e)=>e&&No(e)?e:"HOST_REJECTED",ce=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(ce);if(Object(e)===e)return Object.values(e).every(ce);return!1},Lo=(e)=>ce(e)&&JSON.stringify(e).length<=ko,To=(e)=>e?.trim().slice(0,go)??"",de=(e)=>{let r=e.id.trim().slice(0,ho),n=e.title.trim().slice(0,Ao),d=e.url.trim().slice(0,Ro),l=e.text?.trim().slice(0,xo),_=e.author?.trim().slice(0,bo),h=e.kind==="pull"?"pull":"issue",O={providerId:e.providerId.trim(),id:r,title:n||r,url:d,kind:h};if(l)O.text=l;if(_)O.author=_;if(h==="pull"){let I=To(e.branches?.head),G=To(e.branches?.base);if(I&&G)O.branches={head:I,base:G}}if(Lo(e.data))O.data=e.data;return O},_t=(e)=>{let r=de(e);if(e.projectId)r.projectId=e.projectId;if(e.navigation)r.navigation=e.navigation;if(e.worktree)r.worktree=e.worktree;return r},Et=(e)=>{let r={text:e.text.trim().slice(0,Oo)};if(e.send)r.send=!0;return r},St=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Io,Math.max(0,Math.round(e)))},Tt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Uo,Math.max(0,Math.ceil(e)))};var le=(e)=>e.length>0&&e.length<=ve&&!e.includes("\x00")&&!e.includes("\\");var we=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>yo)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Sr=new Set(vo),ft=(e)=>Boolean(e&&"status"in e&&Sr.has(String(e.status))&&!("body"in e)),Pe=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),mt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Ot=(e)=>Boolean(e&&"written"in e&&e.written===!0),ht=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Tr=new Set(fo),At=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Tr.has(String(e.kind))&&Number.isFinite(e.size)),Rt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),fr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),mr=(e)=>Object(e)===e?e:null,it=(e)=>String(e)===e&&e.length>0,Or=(e)=>{if(!it(e.id))return null;if(e.ok===!0){let r={channel:E,v:S,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)r.payload=e.payload;return r}if(e.ok===!1&&it(e.error))return{channel:E,v:S,type:"result",id:e.id,ok:!1,error:e.error,code:Mo(it(e.code)?e.code:void 0)};return null},xt=(e)=>{let r=mr(e);if(!r||r.channel!==E||r.v!==S)return null;if(r.type==="result")return Or(r);if(!fr.has(String(r.type))||Object(r.payload)!==r.payload)return null;return r};var wo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),hr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class a extends Error{code;constructor(e,r){super(r);this.name="HostRequestError",this.code=e}}var Po=()=>Promise.reject(new a("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ge=()=>Promise.reject(new a("BAD_PATH",`File path must be 1 to ${ve} characters without NUL or backslash.`)),De=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new a("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},u=(e)=>(e.value+=1,`oc-${e.value}`),bt=(e={})=>{let r=e.target??("window"in globalThis?window:null);if(!r)throw new a("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===r.parent),d=e.requestTimeoutMs??lt,l=new Set,_=new Set,h=new Set,O=new Set,I=new Set,G=new Set,K=new Set,Y=new Set,Se=new Set,Q=new Set,U=[],C=null,x=null,v=new Set,V=new Set,X=null,Te=null,Je=!1,se=new Map,ie=new Map,ae=new Map,B=!1,p={value:0},c=null,j=null,fe=!1,me=!1,Kt=null,jt=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},D=(t)=>{r.parent.postMessage(t,"*")},zt=()=>{if(B||r.parent===r||Q.size===0||c?.features?.lateGenerateResults!==!0)return;D({channel:E,v:S,type:"generate-late-listen"})},b=(t,o)=>{for(let s of t)try{s(o)}catch(i){console.error(i)}},Wt=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let o=xt(t.data);if(!o)return;if(o.type==="workspace"){let i=ie.get(o.payload.subscriptionId);if(i)b([i],o.payload.snapshot);return}if(o.type==="shells"){let i=ae.get(o.payload.subscriptionId);if(i)b([i],o.payload.snapshot);return}if(o.type==="ready"){if(c=o.payload,j=jt(o.payload.session),b(l,o.payload),b(_,o.payload.directory),b(h,o.payload.session),j)b(O,j);b(I,o.payload.connection),b(G,o.payload.settings),b(K,o.payload.item),zt();return}if(o.type==="generate-late"){if(Q.size===0)U.push(o.payload);else b(Q,o.payload);return}if(o.type==="directory"){if(c)c={...c,directory:o.payload.directory};b(_,o.payload.directory);return}if(o.type==="session"){if(c)c={...c,session:o.payload.session};if(!o.payload.session)j=null;else if(j?.sessionId!==o.payload.session.id)j=jt(o.payload.session);b(h,o.payload.session);return}if(o.type==="session-lifecycle"){j=o.payload,b(O,o.payload);return}if(o.type==="connection"){if(c)c={...c,connection:o.payload.connection};b(I,o.payload.connection);return}if(o.type==="settings"){if(c)c={...c,settings:o.payload.settings};b(G,o.payload.settings);return}if(o.type==="item"){if(c)c={...c,item:o.payload.item};b(K,o.payload.item);return}if(o.type==="status-control-event"){b(Y,o.payload);return}if(o.type==="popover-closed"){b(Se,o.payload);return}if(o.type==="action"){let i=(T)=>{if(!B)D({channel:E,v:S,type:"action-result",id:o.id,payload:T})},f=x;if(!f){i({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>f(o.payload)).then(()=>i({ok:!0}),(T)=>{let y=(T instanceof Error?T.message:String(T)).trim();i({ok:!1,error:(y||"Action failed.").slice(0,Oe)})});return}if(o.type==="file-open"){let i=o.payload;if(Te&&uo(Te,i))return;Te=i,b(v,o.payload);return}if(o.type==="file-saved"){b(V,o.payload.version);return}if(o.type==="file-snapshot"){let i=(y)=>{if(!B)D({channel:E,v:S,type:"file-snapshot-result",id:o.id,payload:y})},f=(y)=>i({error:(y.trim()||"Could not read the edited file.").slice(0,Oe)}),T=X;if(!T){f("This extension does not edit files.");return}Promise.resolve().then(()=>T(o.payload.purpose)).then((y)=>{if(rt(y)>ye){f(`The file is over ${ye} ${"bytes"in y?"bytes":"characters"}.`);return}if(y.version.length>Ie){f(`The snapshot version is over ${Ie} characters.`);return}i({snapshot:"bytes"in y?{bytes:y.bytes,version:y.version}:{content:y.content,version:y.version}})},(y)=>f(y instanceof Error?y.message:String(y)));return}if(o.type==="resolve"){let i=(T)=>{D({channel:E,v:S,type:"resolve-result",id:o.id,payload:T})},f=C;if(!f){i({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>f(o.payload)).then((T)=>i({item:T?de(T):null}),(T)=>{let y=(T instanceof Error?T.message:String(T)).trim();i({error:(y||"Command failed.").slice(0,Oe)})});return}let s=se.get(o.id);if(!s)return;if(clearTimeout(s.timer),se.delete(o.id),o.ok){s.resolve(o.payload);return}s.reject(new a(o.code,o.error))};r.addEventListener("message",Wt),D({channel:E,v:S,type:"hello"});let N=(t,o=d)=>{if(B||r.parent===r)return Promise.reject(new a("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((s,i)=>{let f=setTimeout(()=>{se.delete(t.id),i(new a("HOST_TIMEOUT","Host did not answer in time."))},o);se.set(t.id,{resolve:s,reject:i,timer:f}),D(t)})},g=(t)=>N(t).then(()=>{return}),k={channel:E,v:S},Ye=(t)=>{if(!B&&r.parent!==r)D(t)},Jt=()=>Ye({...k,type:"file-save"}),Yt=(t)=>{if(!wo(t)||!hr(t))return;t.preventDefault(),Jt()},Qt=(t)=>{if(!wo(t)||t.key!=="Escape"||c?.surface!=="popover"||!c.popover)return;t.preventDefault(),to(c.popover.id,"escape").catch(()=>{return})},Re=()=>{let t=c?.surface==="popover"?c.popover:void 0;if(!t)return;let o=fe||me;if(Kt===o)return;Kt=o,oo(t.id,o).catch(()=>{return})},xe=()=>{if(c?.surface!=="popover"||fe)return;fe=!0,Re()},qt=(t)=>{if(c?.surface!=="popover"||t.relatedTarget!==null||!fe)return;fe=!1,Re()},Zt=()=>{if(c?.surface!=="popover"||me)return;me=!0,Re()},eo=()=>{if(c?.surface!=="popover"||!me)return;me=!1,Re()},F=(t,o=1024)=>{if(!t.trim()||t.length>o)throw new a("HOST_REJECTED",`Identity must contain 1 to ${o} characters.`)},Qe=async(t)=>{if(t.kind!=="projects")F(t.projectId);let o=await N({...k,type:"workspace-read",id:u(p),payload:t});if(!o||!("kind"in o)||!("state"in o)||o.kind!==t.kind)throw new a("HOST_REJECTED","Host did not return workspace data.");return o},qe=async(t,o)=>{if(t.kind!=="projects")F(t.projectId);let s=u(p);ie.set(s,o);try{await g({...k,type:"workspace-subscribe",id:u(p),payload:{subscriptionId:s,query:t}})}catch(i){if(ie.delete(s),!B)D({...k,type:"workspace-unsubscribe",id:u(p),payload:{subscriptionId:s}});throw i}return()=>{if(!ie.delete(s)||B)return;D({...k,type:"workspace-unsubscribe",id:u(p),payload:{subscriptionId:s}})}},pr=async(t,o)=>{if(t.kind==="session")F(t.sessionId);if(t.kind==="project")F(t.projectId);let s=u(p);ae.set(s,o);try{await g({...k,type:"shells-subscribe",id:u(p),payload:{subscriptionId:s,scope:t}})}catch(i){if(ae.delete(s),!B)D({...k,type:"shells-unsubscribe",id:u(p),payload:{subscriptionId:s}});throw i}return()=>{if(!ae.delete(s)||B)return;D({...k,type:"shells-unsubscribe",id:u(p),payload:{subscriptionId:s}})}},be=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>et))throw new a("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!ce(t.value))throw new a("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>tt)throw new a("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&c?.features?.deviceStorage!==!0)throw new a("UNSUPPORTED","This host does not support device storage.");let o=await N({...k,type:"storage",id:u(p),payload:t});if(!o||!("storage"in o)||o.op!==t.op)throw new a("HOST_REJECTED","Host did not return storage data.");return o},to=(t,o)=>c?.features?.popovers!==!0&&!(c?.surface==="popover"&&c.popover?.id===t)?Promise.reject(new a("UNSUPPORTED","This host does not support popovers.")):g({...k,type:"popover-close",id:u(p),payload:o?{id:t,reason:o}:{id:t}}),oo=(t,o)=>c?.features?.popovers!==!0&&!(c?.surface==="popover"&&c.popover?.id===t)?Promise.reject(new a("UNSUPPORTED","This host does not support popovers.")):g({...k,type:"popover-anchor",id:u(p),payload:{id:t,active:o}});return r.addEventListener("keydown",Qt,!0),r.addEventListener("pointerover",xe),r.addEventListener("pointermove",xe),r.addEventListener("pointerout",qt),r.addEventListener("focus",Zt),r.addEventListener("blur",eo),{onAction:(t)=>(x=t,()=>{if(x===t)x=null}),listProjects:async()=>{let t=await Qe({kind:"projects"});if(t.kind!=="projects")throw new a("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let o=await Qe({kind:"worktrees",projectId:t});if(o.kind!=="worktrees")throw new a("HOST_REJECTED","Expected worktrees.");return o},listSessions:async(t)=>{let o=await Qe({kind:"sessions",projectId:t});if(o.kind!=="sessions")throw new a("HOST_REJECTED","Expected sessions.");return o},onProjects:(t)=>qe({kind:"projects"},(o)=>{if(o.kind==="projects")t(o)}),onWorktrees:(t,o)=>qe({kind:"worktrees",projectId:t},(s)=>{if(s.kind==="worktrees")o(s)}),onSessions:(t,o)=>qe({kind:"sessions",projectId:t},(s)=>{if(s.kind==="sessions")o(s)}),onRunningShells:(t,o)=>pr(t,o),readShellOutput:async(t,o)=>{F(t,ge);let s=o?.cursor;if(s!==void 0&&(!Number.isInteger(s)||s<0))throw new a("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let i=o?.tailBytes;if(i!==void 0&&(!Number.isInteger(i)||i<1||i>ke))throw new a("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${ke}.`);let T=await N({...k,type:"shell-output",id:u(p),payload:{shellId:t,cursor:s,tailBytes:i}});if(!T||typeof T.output!=="string"||!Number.isFinite(T.cursor))throw new a("HOST_REJECTED","Host did not return shell output.");return T},stopShell:async(t)=>{if(F(t,ge),(await N({...k,type:"shell-stop",id:u(p),payload:{shellId:t}}))?.stopped!==!0)throw new a("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{F(t),await g({...k,type:"open-session",id:u(p),payload:{sessionId:t}})},storage:{get:async(t,o)=>{let s=De(o),i={op:"get",key:t};if(s)i.scope=s;let f=await be(i);return f.op==="get"&&f.found?f.value:void 0},set:async(t,o,s)=>{let i=De(s),f={op:"set",key:t,value:o};if(i)f.scope=i;await be(f)},delete:async(t,o)=>{let s=De(o),i={op:"delete",key:t};if(s)i.scope=s;await be(i)},keys:async(t)=>{let o=De(t),s={op:"keys"};if(o)s.scope=o;let i=await be(s);if(i.op!=="keys")throw new a("HOST_REJECTED","Expected storage keys.");return i.keys}},onReady:(t)=>{if(l.add(t),c)t(c);return()=>{l.delete(t)}},onDirectory:(t)=>{if(_.add(t),c)t(c.directory);return()=>{_.delete(t)}},onSession:(t)=>{if(h.add(t),c)t(c.session);return()=>{h.delete(t)}},onSessionLifecycle:(t)=>{if(O.add(t),j)t(j);return()=>{O.delete(t)}},onConnection:(t)=>{if(I.add(t),c)t(c.connection);return()=>{I.delete(t)}},onSettings:(t)=>{if(G.add(t),c)t(c.settings);return()=>{G.delete(t)}},onItem:(t)=>{if(K.add(t),c)t(c.item);return()=>{K.delete(t)}},onStatusControl:(t)=>(Y.add(t),()=>{Y.delete(t)}),onPopoverClosed:(t)=>(Se.add(t),()=>{Se.delete(t)}),setStatusControls:(t)=>{if(c?.features?.statusControls!==!0)return Promise.reject(new a("UNSUPPORTED","This host does not support status controls."));if(!co(t))return Promise.reject(new a("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return g({...k,type:"status-controls",id:u(p),payload:{controls:t}})},openPopover:(t)=>{if(c?.features?.popovers!==!0)return Promise.reject(new a("UNSUPPORTED","This host does not support popovers."));if(!st(t))return Promise.reject(new a("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return g({...k,type:"popover-open",id:u(p),payload:t})},closePopover:to,setPopoverAnchorActive:oo,onResolve:(t)=>(C=t,()=>{if(C===t)C=null}),toast:(t)=>{let o=t.message.trim();if(!o||o.length>Ue)return Promise.reject(new a("HOST_REJECTED",`Toast message must contain 1 to ${Ue} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Ce))return Promise.reject(new a("HOST_REJECTED",`Toast copy text must contain 1 to ${Ce} characters.`));return g({channel:E,v:S,type:"toast",id:u(p),payload:{...t,message:o}})},openUrl:(t)=>g({channel:E,v:S,type:"open-url",id:u(p),payload:{url:t}}),openCommit:(t)=>dt(t)?g({channel:E,v:S,type:"open-commit",id:u(p),payload:{sha:t}}):Promise.reject(new a("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>g({channel:E,v:S,type:"open-surface",id:u(p),payload:{surfaceId:t}}),writeClipboard:(t)=>g({channel:E,v:S,type:"clipboard-write",id:u(p),payload:{text:t}}),compose:(t)=>g({channel:E,v:S,type:"compose",id:u(p),payload:t}),attach:(t)=>g({channel:E,v:S,type:"attach",id:u(p),payload:de(t)}),startSession:async(t)=>{if(t.projectId!==void 0)F(t.projectId);let o=t.worktree;if(o&&o!==!0)if(o.kind==="existing")F(o.directory);else{if(o.name!==void 0)F(o.name,200);if(o.baseBranch!==void 0)F(o.baseBranch,200)}let s=await N({channel:E,v:S,type:"start-session",id:u(p),payload:_t(t)},e.requestTimeoutMs??180000);if(!at(s))throw new a("HOST_REJECTED","Host did not return a session.");return s},prompt:(t)=>N({channel:E,v:S,type:"prompt",id:u(p),payload:Et(t)}).then((o)=>{if(!ct(o))throw new a("HOST_REJECTED","Host did not return a prompt result.");return o}),sessionLink:(t)=>g({channel:E,v:S,type:"session-link",id:u(p),payload:de(t)}),close:()=>g({channel:E,v:S,type:"close",id:u(p)}),oauthStart:()=>g({channel:E,v:S,type:"oauth-start",id:u(p)}),oauthDisconnect:()=>g({channel:E,v:S,type:"oauth-disconnect",id:u(p)}),request:(t)=>(we(t.path)?N({channel:E,v:S,type:"request",id:u(p),payload:t}):Po()).then((o)=>{if(!Pe(o))throw new a("HOST_REJECTED","Host request result was empty.");return o}),serviceRequest:(t)=>(we(t.path)?N({channel:E,v:S,type:"service-request",id:u(p),payload:t}):Po()).then((o)=>{if(!Pe(o))throw new a("HOST_REJECTED","Host service request result was empty.");return o}),serviceStatus:()=>N({channel:E,v:S,type:"service-status",id:u(p)}).then((t)=>{if(!ft(t))throw new a("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(le(t)?N({channel:E,v:S,type:"file-read",id:u(p),payload:{path:t}}):Ge()).then((o)=>{if(!mt(o))throw new a("HOST_REJECTED","Host did not return file content.");return o}),writeFile:(t,o)=>{if(!le(t))return Ge();if(o.length>Ne)return Promise.reject(new a("FILE_TOO_LARGE",`Content is over ${Ne} characters.`));return N({channel:E,v:S,type:"file-write",id:u(p),payload:{path:t,content:o}}).then((s)=>{if(!Ot(s))throw new a("HOST_REJECTED","Host did not confirm the write.");return s})},listDir:(t)=>(le(t)?N({channel:E,v:S,type:"file-list",id:u(p),payload:{path:t}}):Ge()).then((o)=>{if(!ht(o))throw new a("HOST_REJECTED","Host did not return directory entries.");return o}),stat:(t)=>(le(t)?N({channel:E,v:S,type:"file-stat",id:u(p),payload:{path:t}}):Ge()).then((o)=>{if(!At(o))throw new a("HOST_REJECTED","Host did not return file status.");return o}),generate:(t)=>{let o=t.prompt.trim(),s=t.system?.trim();if(o.length===0||o.length>Me)return Promise.reject(new a("HOST_REJECTED",`Prompt must be 1 to ${Me} characters.`));if(s!==void 0&&(s.length===0||s.length>Le))return Promise.reject(new a("HOST_REJECTED",`System prompt must be 1 to ${Le} characters.`));let i=t.maxOutputTokens===void 0?void 0:Math.min(pt,Math.max(1,Math.floor(t.maxOutputTokens)));if(i!==void 0&&!Number.isFinite(i))return Promise.reject(new a("HOST_REJECTED","maxOutputTokens must be a number."));let f={prompt:o};if(s!==void 0)f.system=s;if(i!==void 0)f.maxOutputTokens=i;return N({channel:E,v:S,type:"generate",id:u(p),payload:f},e.requestTimeoutMs??ut).then((T)=>{if(!Rt(T))throw new a("HOST_REJECTED","Host did not return generated text.");return T})},onLateGenerateResult:(t)=>{Q.add(t);for(let o of U.splice(0))b([t],o);return zt(),()=>{Q.delete(t)}},setBadge:(t)=>g({channel:E,v:S,type:"badge",id:u(p),payload:{count:St(t)}}),setHeight:(t)=>g({channel:E,v:S,type:"resize",id:u(p),payload:{height:Tt(t)}}),onFileOpen:(t)=>{if(v.add(t),!Je)Je=!0,r.addEventListener("keydown",Yt,!0);if(Te)t(Te);return()=>{v.delete(t)}},onFileSnapshot:(t)=>(X=t,()=>{if(X===t)X=null}),onFileSaved:(t)=>(V.add(t),()=>{V.delete(t)}),reportFileChange:(t)=>Ye({...k,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Jt,reportFileUnsupported:()=>Ye({...k,type:"file-unsupported"}),dispose:()=>{for(let t of ie.keys())D({...k,type:"workspace-unsubscribe",id:u(p),payload:{subscriptionId:t}});ie.clear();for(let t of ae.keys())D({...k,type:"shells-unsubscribe",id:u(p),payload:{subscriptionId:t}});if(ae.clear(),B=!0,C=null,x=null,X=null,v.clear(),V.clear(),Je)r.removeEventListener("keydown",Yt,!0);r.removeEventListener("message",Wt),r.removeEventListener("keydown",Qt,!0),r.removeEventListener("pointerover",xe),r.removeEventListener("pointermove",xe),r.removeEventListener("pointerout",qt),r.removeEventListener("focus",Zt),r.removeEventListener("blur",eo);for(let t of se.values())clearTimeout(t.timer),t.reject(new a("HOST_UNAVAILABLE","Host client was disposed."));se.clear(),l.clear(),_.clear(),h.clear(),O.clear(),I.clear(),G.clear(),K.clear(),Y.clear(),Se.clear(),Q.clear(),U.length=0}}};var Go=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var On=new Set(Go);var Do=["none","agent","user"];var An=new Set(Do);var Ar=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Rr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Ho=(e,r)=>{r.style.colorScheme=e.mode;for(let[n,d]of Ar)r.style.setProperty(n,e.tokens[d]);for(let[n,d,l]of Rr){let _=e.tokens[l]??"";r.style.setProperty(n,_),r.style.setProperty(d,_)}r.style.setProperty("font-family",e.tokens.font),r.style.setProperty("font-size","0.875rem"),r.style.setProperty("line-height","1.45"),r.style.setProperty("color",e.tokens.foreground)},gt=(e,r)=>{if(Ho(e.theme,r),r.dataset)r.dataset.ocSurface=e.surface,r.dataset.ocTheme=e.theme.mode};var xr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},m=(e,r)=>`var(--${e}, var(--oc-${xr[e]}, ${r}))`,W=m("surface-background","transparent"),Xe=m("surface-elevated","transparent"),pe=m("surface-elevated-foreground","inherit"),H=m("surface-foreground","inherit"),A=m("surface-muted-foreground","gray"),br=m("surface-muted","transparent"),te=m("interactive-border","currentColor"),L=m("interactive-hover","transparent"),oe=m("interactive-active","transparent"),kt=m("interactive-selection","transparent"),yt=m("interactive-selection-foreground","inherit"),z=m("primary","currentColor"),It=m("primary-text","inherit"),Ut=m("error-text","inherit"),gr=m("font-sans","inherit"),Ct=m("font-mono","monospace"),Vo=m("radius","9px"),vt=`calc(${Vo} - 2px)`,Xo=`calc(${Vo} - 4px)`,R=(e,r,n="transparent")=>`color-mix(in srgb, ${e} ${r}%, ${n})`,$o=`background-image: linear-gradient(${L}, ${L});`,Nt=(e,r="0.5px")=>`box-shadow: inset 0 0 0 ${r} ${e}, var(--oc-sdk-field-lift);`,Mt="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Fo="box-shadow: var(--oc-sdk-lit);",Lt=`inset 0 0.5px 0 0 ${R(H,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,kr=`
:root {
  --oc-sdk-edge: ${R(H,16)};
  --oc-sdk-field-bg: ${Xe};
  --oc-sdk-raised-bg: ${W};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${R(H,14)};
  --oc-sdk-field-bg: ${R(W,50,Xe)};
  --oc-sdk-raised-bg: ${Xe};
  --oc-sdk-field-lift: ${Lt};
  --oc-sdk-raised-lift: ${Lt};
  --oc-sdk-lit: ${Lt};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,He=(e)=>{let r=m(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${r}; --oc-sdk-tone-text: ${m(`${e}-text`,"inherit")}; }`},yr=`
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
`,Bo=`${kr}
.oc-sdk { color: ${H}; font-family: ${gr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${$o} }
.oc-sdk-mono { font-family: ${Ct}; }
.oc-sdk-muted { color: ${A}; }
${He("success")}${He("warning")}${He("error")}${He("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${z}; --oc-sdk-tone-text: ${It}; }

.oc-sdk-btn { border-radius: ${vt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Xo}; }
.oc-sdk-btn[data-variant="default"] { color: ${It}; background: ${R(z,10,W)}; border-color: ${R(z,12)}; ${Fo} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${R(z,16,W)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${R(z,22,W)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${br}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${L}, ${L}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${pe}; ${Mt} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${L}, ${L}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${oe}, ${oe}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${L}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${oe}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${m("status-error","red")}; color: ${Ut}; background: ${R("var(--oc-sdk-tone)",7,W)}; border-color: ${R("var(--oc-sdk-tone)",12)}; ${Fo} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${R("var(--oc-sdk-tone)",9,W)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${R("var(--oc-sdk-tone)",11,W)}; box-shadow: none; }

.oc-sdk-field-note { color: ${A}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Ut}; }
.oc-sdk-input { border-radius: ${vt}; background: var(--oc-sdk-field-bg); color: ${pe}; ${Nt("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${A}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${L}, ${L}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Nt(R(H,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Nt(m("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Ct}; }

.oc-sdk-search-icon { color: ${A}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${z}; }
.oc-sdk-search-clear { border-radius: ${Xo}; color: ${A}; }
.oc-sdk-search-clear:hover { background: ${L}; color: ${H}; }

.oc-sdk-trigger { border-radius: ${vt}; background: var(--oc-sdk-raised-bg); color: ${pe}; ${Mt} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${L}, ${L}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${A}; }
.oc-sdk-trigger-chevron { color: ${A}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${pe}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Xe}; background-clip: padding-box; color: ${pe}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${L}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${kt}; color: ${yt}; }
.oc-sdk-option-check { color: ${H}; }
.oc-sdk-option[data-destructive="true"] { color: ${Ut}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${R(m("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${A}; }
.oc-sdk-popup-empty { color: ${A}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${te}; border-radius: 4px; color: ${H}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${R(H,60,te)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${te}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${W}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${z}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${$o} }
.oc-sdk-check-desc { color: ${A}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${R(H,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${A}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${H}; }
.oc-sdk-tab[aria-selected="true"] { color: ${yt}; background: ${kt}; border-color: ${te}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${pe}; background: var(--oc-sdk-raised-bg); ${Mt} }
.oc-sdk-tab-count { color: ${A}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${R(H,6)}; color: ${A}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${R("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${L}; }
.oc-sdk-row[aria-selected="true"] { background: ${kt}; color: ${yt}; }
.oc-sdk-row-lead { font-family: ${Ct}; color: ${A}; }
.oc-sdk-row-sub { color: ${A}; }
.oc-sdk-row-meta { color: ${A}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${A}; }

.oc-sdk-empty-body { color: ${A}; }

.oc-sdk-spinner { color: ${A}; }
.oc-sdk-spinner-ring { border-color: ${te}; border-top-color: ${z}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${R("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${A}; }

.oc-sdk-separator { color: ${A}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${R(te,40)}; }

.oc-sdk-progress-label { color: ${A}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${R(H,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${z}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${m("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${m("success-text","inherit")}; }

.oc-sdk-text a { color: ${It}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${R(te,60)}; }
`,M=`
${Ze}
${yr}
${Bo}`;var Gt="~/.config/opencode/snippet",Ko=["~/.config/opencode/command","~/.config/opencode/commands"],Nr=["command","commands",".opencode/command",".opencode/commands"],Mr=".openchamber/project.json",Lr=30,wr=100,jo=40,Ke=16000,Pt=(e)=>e.length<=jo?e:`${e.slice(0,jo-1)}…`,zo=["#3b82f6","#8b5cf6","#22c55e","#f59e0b","#ef4444","#06b6d4","#ec4899"],Qo=(e)=>{let r=2166136261,n=new TextEncoder().encode(e);for(let d of n)r^=d,r=Math.imul(r,16777619)>>>0;return zo[r%zo.length]},Dt=(e)=>[...e].sort((r,n)=>r.label.localeCompare(n.label,"en",{numeric:!0})),Wo=(e)=>{let r=e.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);if(!r)return null;let n=r[1].split(`
`).find((d)=>/^\s*description\s*:/.test(d));if(!n)return null;return n.replace(/^\s*description\s*:\s*/,"").replace(/^["']|["']$/g,"").trim()||null},Pr=(e)=>e.replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n?/,"").trim(),qo=(e)=>{if(e.length<4||e.length>255)return!1;if(!e.endsWith(".md"))return!1;if(e.includes("/")||e.includes("\\")||e.includes("\x00"))return!1;return!0},Jo=async(e,r)=>{try{let{entries:n}=await e.listDir(r);return n.filter((d)=>d.kind==="file"&&qo(d.name)).map((d)=>d.name)}catch{return[]}},Yo=async(e,r)=>{try{let{content:n}=await e.readFile(r);return n}catch{return null}},Gr=(e,r)=>`---
description: "${e.replace(/"/g,"").trim()}"
---
${r.trim()}
`,Zo=async(e,r,n,d)=>{let l=r.trim(),_=n.trim();if(!l)return d("Name the button first",!0),!1;if(!_)return d("Snippet text is empty",!0),!1;if(_.length>Ke)return d(`Snippet too long (max ${Ke} chars)`,!0),!1;let h=l.endsWith(".md")?l:`${l}.md`;if(!qo(h))return d("Bad name: avoid / and \\",!0),!1;let O=`${Gt}/${h}`;try{if((await e.stat(O)).kind!=="missing")return d("A snippet with this name already exists",!0),!1}catch{}try{await e.writeFile(O,Gr(l,_))}catch(I){if(!Ae(I))return d("Request failed"),console.debug(I),!1;return d(`Save failed: ${I.code}`,!0),!1}return!0},er=async(e,r)=>{let n=[],d=[],l=new Set,_=0,h=new Map;for(let U of await Jo(e,Gt)){let C=await Yo(e,`${Gt}/${U}`);if(C===null)continue;let x=Pr(C);if(!x)continue;if(x.length>Ke){_+=1;continue}let v=U.replace(/\.md$/,""),V=Pt(Wo(C)??v),X=`snip:${x}`;if(l.has(X))continue;l.add(X),n.push({label:V,text:x}),h.set(v,V)}let O=r?[...Ko,...Nr]:[...Ko];for(let U of O)for(let C of await Jo(e,U)){let x=await Yo(e,`${U}/${C}`);if(x===null)continue;let v=C.replace(/\.md$/,""),V=Pt(Wo(x)??v);h.set(v,V);let X=`cmd:/${v}`;if(l.has(X))continue;l.add(X),d.push({label:V,text:`/${v}`})}if(r)try{let{content:U}=await e.readFile(Mr),C=JSON.parse(U);if(Array.isArray(C.draftStarters))for(let x of C.draftStarters.slice(0,Lr)){if(typeof x?.name!=="string"||!x.name)continue;if(`/${x.name}`.length>Ke){_+=1;continue}let v=`cmd:/${x.name}`;if(l.has(v))continue;l.add(v),d.unshift({label:Pt(h.get(x.name)??x.name),text:`/${x.name}`})}}catch{}let I=new Set(n),G=Dt([...n,...d]),K=G.slice(0,wr);_+=G.length-K.length;let Y={snippets:K.filter((U)=>I.has(U)),commands:K.filter((U)=>!I.has(U))},Q=Y.snippets.length+Y.commands.length===0?"No shortcuts: put snippets in ~/.config/opencode/snippet/*.md, commands in command/ or draftStarters":"From opencode snippets/commands and repo draftStarters; manage them where they live";return{...Y,hint:Q,skipped:_}},tr=async(e,r,n,d,l=!0)=>{if(d===!1){n("Open or create a session first");return}if(!l){try{await e.prompt({text:r}),n("Filled into input, not sent")}catch(_){if(n(Dr(_)?"Open or create a session first":Ae(_)?`Request failed: ${_.code}`:"Request failed"),!Ae(_))console.debug(_)}return}try{let _=await e.prompt({text:r,send:!0});if(_.sent==="sent"){n("Sent to session");return}n(`Not sent directly (${_.sent}), filled into input`),await e.prompt({text:r}).catch(()=>{return})}catch(_){if(!Ae(_)){n("Request failed"),console.debug(_);return}if(_.code==="NO_SESSION"){n("Open or create a session first");return}if(_.code==="SESSION_BUSY"){n("Session busy — filled into input for later"),await e.prompt({text:r}).catch(()=>{return});return}n(`${_.code}`)}},Ae=(e)=>e instanceof a,Dr=(e)=>Ae(e)&&e.code==="NO_SESSION";var ee=bt(),nr="oc-shortcuts-autosend",Hr=30000;ee.onStatusControl((e)=>{if(e.id==="refresh")cr()});var ze=document.querySelector("#root");if(!ze)throw Error("Missing #root");ze.innerHTML=`<style>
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
<div class="grid"><button class="ref" id="b-refresh" title="Pull the latest snippets and commands from disk" hidden>↻ Reload</button><button class="ref" id="b-add" title="Create a snippet in the standard library">+ New</button></div>
<div class="fld" id="f" hidden><input id="f-name" maxlength="120" placeholder="Button name" aria-label="Button name" /><textarea id="f-body" rows="3" placeholder="Snippet text — sent to the session on click" aria-label="Snippet text"></textarea><div class="grid"><button class="ref" id="f-save">Save snippet</button><button class="ref" id="f-cancel">Cancel</button></div></div>
<div class="t" id="t"></div>
<div class="res" id="out"></div>`;var _e=document.querySelector("#g"),Ht=document.querySelector("#out"),Xr=document.querySelector("#t"),re=document.querySelector("#b-refresh"),sr=document.querySelector("#b-add"),$r=document.querySelector("#f"),je=document.querySelector("#f-name"),or=document.querySelector("#f-body"),Xt=document.querySelector("#f-save"),Fr=document.querySelector("#f-cancel"),$t=document.querySelector("#autosend"),Vr=document.querySelector("#modehint"),Br=()=>{try{return localStorage.getItem(nr)!=="0"}catch{return!0}},Kr=(e)=>{try{localStorage.setItem(nr,e?"1":"0")}catch{}},q=Br(),rr="",Ft=0,ne=null,ir=!1,Vt=!1,jr=()=>new Date().toTimeString().slice(0,8),Z=(e,r=!1)=>{Ht.textContent=e,Ht.title=e,Ht.classList.toggle("bad",r),Ee()},Ee=()=>{let e=Math.ceil(ze.getBoundingClientRect().height);ee.setHeight(e).catch(()=>{return})},ar=async()=>{try{await ee.setStatusControls([{kind:"button",id:"refresh",label:"↻ Reload"}]),Vt=!0,re.hidden=!0}catch{Vt=!1,re.hidden=!1}},We=async(e,r=!1)=>{let n=await er(ee,e),d=JSON.stringify([n.snippets,n.commands,n.skipped]);if(!r&&d===rr)return;rr=d,Ft=n.skipped;let{snippets:l,commands:_}=n;_e.innerHTML="";for(let h of Dt([..._,...l])){let O=document.createElement("button"),I=Qo(h.label);O.style.borderColor=I,O.style.background=`color-mix(in srgb, ${I} 16%, transparent)`,O.textContent=h.label,O.title=h.text.length>200?h.text.slice(0,200):h.text,O.onclick=()=>void tr(ee,h.text,(G)=>Z(G),ir,q),_e.appendChild(O)}if(_e.children.length===0)_e.innerHTML='<span class="mut">No shortcuts</span>';Xr.textContent=`Updated ${jr()}`+(n.skipped?`, skipped ${n.skipped}`:""),Ee()};async function cr(){if(re.disabled)return;re.disabled=!0,Z("Reloading…");try{await We(ne,!0);let e=_e.children.length;Z(`Reloaded: ${e===1&&_e.querySelector(".mut")?0:e} shortcuts`+(Ft?`, skipped ${Ft}`:""))}catch(e){Z(`Reload failed: ${e.message?.slice(0,40)??"unknown error"}`,!0)}finally{re.disabled=!1,Ee()}}re.onclick=()=>void cr();var Bt=(e)=>{if($r.hidden=!e,sr.hidden=e,e)je.focus();Ee()};sr.onclick=()=>Bt(!0);Fr.onclick=()=>Bt(!1);Xt.onclick=()=>void(async()=>{Xt.disabled=!0;try{if(!await Zo(ee,je.value,or.value,(n,d)=>Z(n,!!d)))return;let r=je.value.trim();je.value="",or.value="",Bt(!1),await We(ne,!0),Z(`Saved: ${r}`)}finally{Xt.disabled=!1,Ee()}})();var dr=()=>{$t.classList.toggle("on",q),$t.setAttribute("aria-checked",String(q)),Vr.textContent=q?"On: click sends":"Off: fill only"};$t.onclick=()=>{q=!q,Kr(q),dr(),Z(q?"Auto-send on":"Auto-send off, fill only")};dr();new ResizeObserver(()=>Ee()).observe(ze);var lr=(e,r=!1)=>{We(e,r).catch((n)=>Z(`Load failed: ${n.message?.slice(0,60)??n}`,!0))};setInterval(()=>{if(!document.hidden)We(ne)},Hr);ee.onReady((e)=>{if(gt(e,document.documentElement),ne=e.directory??null,ir=!!e.session,e.features?.statusControls===!0)ar();else re.hidden=!1;lr(ne)});ee.onDirectory((e)=>{if(ne=e,Vt)ar();lr(ne)});})();
