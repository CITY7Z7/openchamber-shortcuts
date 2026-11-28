(()=>{var _="openchamber.sdk",S=1;var ct=`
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
`;function To(e){let r=e.documentElement;if(r.hasAttribute("data-oc-scrollbar-activity"))return;r.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let a=s.target===e?r:s.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let p=n.get(a);if(p!==void 0)clearTimeout(p);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Ar=`(${To.toString()})(document);`;var dt=128,lt=65536;var Ce=128;var ve=65536;var Oo=/^[a-z][a-z0-9-]{0,39}$/;var fo=(e)=>Object(e)===e&&!Array.isArray(e),pt=(e,r)=>Object.keys(e).every((n)=>r.includes(n)),mo=(e)=>String(e)===e&&e.length>=1&&e.length<=60,ho=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Ao=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let r=new Set;for(let n of e){if(!fo(n)||!Oo.test(n.id)||!mo(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(r.has(n.id))return!1;if(r.add(n.id),n.kind==="button"){if(!pt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!pt(n,["kind","id","label","value","options","disabled"]))return!1;if(!ho(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let a of n.options){if(!fo(a)||!pt(a,["value","label"])||!ho(a.value)||!mo(a.label)||s.has(a.value))return!1;s.add(a.value)}if(!s.has(n.value))return!1}return!0};var Ro=["{id}","{segment}","{segments+}"];var Sn=new Set(Ro);var xo=["turn-finished","turn-failed","permission-asked","question-asked"];var fn=new Set(xo);var Ne=20000000,Me=256;var ut=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,go=(e,r)=>{if(e.path!==r.path||e.readOnly!==r.readOnly)return!1;if(e.encoding==="text"||r.encoding==="text")return e.encoding==="text"&&r.encoding==="text"&&e.content===r.content;if(e.bytes.byteLength!==r.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==r.bytes[n])return!1;return!0};var bo=/^[A-Za-z0-9_-]{1,80}$/;var ko=["left","right","top","bottom"];var yo=(e,r=0,n={remaining:16000})=>{if(--n.remaining<0||r>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of s)if(!yo(a,r+1,n))return!1;return!0},Et=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((r)=>/^(0|[1-9]\d*)$/.test(r)&&Number(r)<e.length)&&e.every(Et);if(Object(e)===e){let r=Object.getPrototypeOf(e);return(r===null||r===Object.prototype)&&Object.values(e).every(Et)}return String(e)===e||Number.isFinite(e)},_t=(e)=>{try{if(String(e.id)!==e.id||!bo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!ko.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!yo(e.data)||!Et(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Uo=["file","directory","other","missing"],Tt=(e)=>Boolean(e&&"sessionId"in e),ft=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Co=/^[0-9a-f]{7,64}$/i,mt=(e)=>Co.test(e),Le=500,we=32000,vo=16000,No=128,Mo=200,Lo=2000,wo=16000,Po=80,Go=200,Do=16000;var Ho=2000;var ht=20000,Pe=1024,Ge=2000000;var De=64000,He=8000,Ot=4000;var At=960000;var $o=999,Xo=1e4,Ae=500,Fo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Vo=["stopped","starting","ready","failed"],xr=new Set(Fo),Bo=(e)=>xr.has(e),Ko=(e)=>e&&Bo(e)?e:"HOST_REJECTED",de=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(de);if(Object(e)===e)return Object.values(e).every(de);return!1},jo=(e)=>de(e)&&JSON.stringify(e).length<=Do,Io=(e)=>e?.trim().slice(0,Go)??"",le=(e)=>{let r=e.id.trim().slice(0,No),n=e.title.trim().slice(0,Mo),s=e.url.trim().slice(0,Lo),a=e.text?.trim().slice(0,wo),p=e.author?.trim().slice(0,Po),T=e.kind==="pull"?"pull":"issue",x={providerId:e.providerId.trim(),id:r,title:n||r,url:s,kind:T};if(a)x.text=a;if(p)x.author=p;if(T==="pull"){let g=Io(e.branches?.head),v=Io(e.branches?.base);if(g&&v)x.branches={head:g,base:v}}if(jo(e.data))x.data=e.data;return x},Rt=(e)=>{let r=le(e);if(e.projectId)r.projectId=e.projectId;if(e.navigation)r.navigation=e.navigation;if(e.worktree)r.worktree=e.worktree;return r},xt=(e)=>{let r={text:e.text.trim().slice(0,vo)};if(e.send)r.send=!0;return r},gt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min($o,Math.max(0,Math.round(e)))},bt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Xo,Math.max(0,Math.ceil(e)))};var pe=(e)=>e.length>0&&e.length<=Pe&&!e.includes("\x00")&&!e.includes("\\");var $e=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Ho)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},gr=new Set(Vo),kt=(e)=>Boolean(e&&"status"in e&&gr.has(String(e.status))&&!("body"in e)),Xe=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),yt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),It=(e)=>Boolean(e&&"written"in e&&e.written===!0),Ut=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),br=new Set(Uo),Ct=(e)=>Boolean(e&&"kind"in e&&"size"in e&&br.has(String(e.kind))&&Number.isFinite(e.size)),vt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),kr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),yr=(e)=>Object(e)===e?e:null,St=(e)=>String(e)===e&&e.length>0,Ir=(e)=>{if(!St(e.id))return null;if(e.ok===!0){let r={channel:_,v:S,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)r.payload=e.payload;return r}if(e.ok===!1&&St(e.error))return{channel:_,v:S,type:"result",id:e.id,ok:!1,error:e.error,code:Ko(St(e.code)?e.code:void 0)};return null},Nt=(e)=>{let r=yr(e);if(!r||r.channel!==_||r.v!==S)return null;if(r.type==="result")return Ir(r);if(!kr.has(String(r.type))||Object(r.payload)!==r.payload)return null;return r};var zo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ur=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class d extends Error{code;constructor(e,r){super(r);this.name="HostRequestError",this.code=e}}var Wo=()=>Promise.reject(new d("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Fe=()=>Promise.reject(new d("BAD_PATH",`File path must be 1 to ${Pe} characters without NUL or backslash.`)),Ve=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new d("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},E=(e)=>(e.value+=1,`oc-${e.value}`),Mt=(e={})=>{let r=e.target??("window"in globalThis?window:null);if(!r)throw new d("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===r.parent),s=e.requestTimeoutMs??ht,a=new Set,p=new Set,T=new Set,x=new Set,g=new Set,v=new Set,U=new Set,C=new Set,re=new Set,te=new Set,N=[],M=null,O=null,L=new Set,W=new Set,j=null,me=null,nt=!1,ie=new Map,ae=new Map,ce=new Map,J=!1,u={value:0},l=null,Y=null,he=!1,Oe=!1,ro=null,no=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},F=(t)=>{r.parent.postMessage(t,"*")},so=()=>{if(J||r.parent===r||te.size===0||l?.features?.lateGenerateResults!==!0)return;F({channel:_,v:S,type:"generate-late-listen"})},b=(t,o)=>{for(let i of t)try{i(o)}catch(c){console.error(c)}},io=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let o=Nt(t.data);if(!o)return;if(o.type==="workspace"){let c=ae.get(o.payload.subscriptionId);if(c)b([c],o.payload.snapshot);return}if(o.type==="shells"){let c=ce.get(o.payload.subscriptionId);if(c)b([c],o.payload.snapshot);return}if(o.type==="ready"){if(l=o.payload,Y=no(o.payload.session),b(a,o.payload),b(p,o.payload.directory),b(T,o.payload.session),Y)b(x,Y);b(g,o.payload.connection),b(v,o.payload.settings),b(U,o.payload.item),so();return}if(o.type==="generate-late"){if(te.size===0)N.push(o.payload);else b(te,o.payload);return}if(o.type==="directory"){if(l)l={...l,directory:o.payload.directory};b(p,o.payload.directory);return}if(o.type==="session"){if(l)l={...l,session:o.payload.session};if(!o.payload.session)Y=null;else if(Y?.sessionId!==o.payload.session.id)Y=no(o.payload.session);b(T,o.payload.session);return}if(o.type==="session-lifecycle"){Y=o.payload,b(x,o.payload);return}if(o.type==="connection"){if(l)l={...l,connection:o.payload.connection};b(g,o.payload.connection);return}if(o.type==="settings"){if(l)l={...l,settings:o.payload.settings};b(v,o.payload.settings);return}if(o.type==="item"){if(l)l={...l,item:o.payload.item};b(U,o.payload.item);return}if(o.type==="status-control-event"){b(C,o.payload);return}if(o.type==="popover-closed"){b(re,o.payload);return}if(o.type==="action"){let c=(f)=>{if(!J)F({channel:_,v:S,type:"action-result",id:o.id,payload:f})},m=O;if(!m){c({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>m(o.payload)).then(()=>c({ok:!0}),(f)=>{let I=(f instanceof Error?f.message:String(f)).trim();c({ok:!1,error:(I||"Action failed.").slice(0,Ae)})});return}if(o.type==="file-open"){let c=o.payload;if(me&&go(me,c))return;me=c,b(L,o.payload);return}if(o.type==="file-saved"){b(W,o.payload.version);return}if(o.type==="file-snapshot"){let c=(I)=>{if(!J)F({channel:_,v:S,type:"file-snapshot-result",id:o.id,payload:I})},m=(I)=>c({error:(I.trim()||"Could not read the edited file.").slice(0,Ae)}),f=j;if(!f){m("This extension does not edit files.");return}Promise.resolve().then(()=>f(o.payload.purpose)).then((I)=>{if(ut(I)>Ne){m(`The file is over ${Ne} ${"bytes"in I?"bytes":"characters"}.`);return}if(I.version.length>Me){m(`The snapshot version is over ${Me} characters.`);return}c({snapshot:"bytes"in I?{bytes:I.bytes,version:I.version}:{content:I.content,version:I.version}})},(I)=>m(I instanceof Error?I.message:String(I)));return}if(o.type==="resolve"){let c=(f)=>{F({channel:_,v:S,type:"resolve-result",id:o.id,payload:f})},m=M;if(!m){c({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>m(o.payload)).then((f)=>c({item:f?le(f):null}),(f)=>{let I=(f instanceof Error?f.message:String(f)).trim();c({error:(I||"Command failed.").slice(0,Ae)})});return}let i=ie.get(o.id);if(!i)return;if(clearTimeout(i.timer),ie.delete(o.id),o.ok){i.resolve(o.payload);return}i.reject(new d(o.code,o.error))};r.addEventListener("message",io),F({channel:_,v:S,type:"hello"});let w=(t,o=s)=>{if(J||r.parent===r)return Promise.reject(new d("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((i,c)=>{let m=setTimeout(()=>{ie.delete(t.id),c(new d("HOST_TIMEOUT","Host did not answer in time."))},o);ie.set(t.id,{resolve:i,reject:c,timer:m}),F(t)})},k=(t)=>w(t).then(()=>{return}),y={channel:_,v:S},st=(t)=>{if(!J&&r.parent!==r)F(t)},ao=()=>st({...y,type:"file-save"}),co=(t)=>{if(!zo(t)||!Ur(t))return;t.preventDefault(),ao()},lo=(t)=>{if(!zo(t)||t.key!=="Escape"||l?.surface!=="popover"||!l.popover)return;t.preventDefault(),_o(l.popover.id,"escape").catch(()=>{return})},ye=()=>{let t=l?.surface==="popover"?l.popover:void 0;if(!t)return;let o=he||Oe;if(ro===o)return;ro=o,So(t.id,o).catch(()=>{return})},Ie=()=>{if(l?.surface!=="popover"||he)return;he=!0,ye()},po=(t)=>{if(l?.surface!=="popover"||t.relatedTarget!==null||!he)return;he=!1,ye()},uo=()=>{if(l?.surface!=="popover"||Oe)return;Oe=!0,ye()},Eo=()=>{if(l?.surface!=="popover"||!Oe)return;Oe=!1,ye()},z=(t,o=1024)=>{if(!t.trim()||t.length>o)throw new d("HOST_REJECTED",`Identity must contain 1 to ${o} characters.`)},it=async(t)=>{if(t.kind!=="projects")z(t.projectId);let o=await w({...y,type:"workspace-read",id:E(u),payload:t});if(!o||!("kind"in o)||!("state"in o)||o.kind!==t.kind)throw new d("HOST_REJECTED","Host did not return workspace data.");return o},at=async(t,o)=>{if(t.kind!=="projects")z(t.projectId);let i=E(u);ae.set(i,o);try{await k({...y,type:"workspace-subscribe",id:E(u),payload:{subscriptionId:i,query:t}})}catch(c){if(ae.delete(i),!J)F({...y,type:"workspace-unsubscribe",id:E(u),payload:{subscriptionId:i}});throw c}return()=>{if(!ae.delete(i)||J)return;F({...y,type:"workspace-unsubscribe",id:E(u),payload:{subscriptionId:i}})}},Or=async(t,o)=>{if(t.kind==="session")z(t.sessionId);if(t.kind==="project")z(t.projectId);let i=E(u);ce.set(i,o);try{await k({...y,type:"shells-subscribe",id:E(u),payload:{subscriptionId:i,scope:t}})}catch(c){if(ce.delete(i),!J)F({...y,type:"shells-unsubscribe",id:E(u),payload:{subscriptionId:i}});throw c}return()=>{if(!ce.delete(i)||J)return;F({...y,type:"shells-unsubscribe",id:E(u),payload:{subscriptionId:i}})}},Ue=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>dt))throw new d("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!de(t.value))throw new d("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>lt)throw new d("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&l?.features?.deviceStorage!==!0)throw new d("UNSUPPORTED","This host does not support device storage.");let o=await w({...y,type:"storage",id:E(u),payload:t});if(!o||!("storage"in o)||o.op!==t.op)throw new d("HOST_REJECTED","Host did not return storage data.");return o},_o=(t,o)=>l?.features?.popovers!==!0&&!(l?.surface==="popover"&&l.popover?.id===t)?Promise.reject(new d("UNSUPPORTED","This host does not support popovers.")):k({...y,type:"popover-close",id:E(u),payload:o?{id:t,reason:o}:{id:t}}),So=(t,o)=>l?.features?.popovers!==!0&&!(l?.surface==="popover"&&l.popover?.id===t)?Promise.reject(new d("UNSUPPORTED","This host does not support popovers.")):k({...y,type:"popover-anchor",id:E(u),payload:{id:t,active:o}});return r.addEventListener("keydown",lo,!0),r.addEventListener("pointerover",Ie),r.addEventListener("pointermove",Ie),r.addEventListener("pointerout",po),r.addEventListener("focus",uo),r.addEventListener("blur",Eo),{onAction:(t)=>(O=t,()=>{if(O===t)O=null}),listProjects:async()=>{let t=await it({kind:"projects"});if(t.kind!=="projects")throw new d("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let o=await it({kind:"worktrees",projectId:t});if(o.kind!=="worktrees")throw new d("HOST_REJECTED","Expected worktrees.");return o},listSessions:async(t)=>{let o=await it({kind:"sessions",projectId:t});if(o.kind!=="sessions")throw new d("HOST_REJECTED","Expected sessions.");return o},onProjects:(t)=>at({kind:"projects"},(o)=>{if(o.kind==="projects")t(o)}),onWorktrees:(t,o)=>at({kind:"worktrees",projectId:t},(i)=>{if(i.kind==="worktrees")o(i)}),onSessions:(t,o)=>at({kind:"sessions",projectId:t},(i)=>{if(i.kind==="sessions")o(i)}),onRunningShells:(t,o)=>Or(t,o),readShellOutput:async(t,o)=>{z(t,Ce);let i=o?.cursor;if(i!==void 0&&(!Number.isInteger(i)||i<0))throw new d("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let c=o?.tailBytes;if(c!==void 0&&(!Number.isInteger(c)||c<1||c>ve))throw new d("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${ve}.`);let f=await w({...y,type:"shell-output",id:E(u),payload:{shellId:t,cursor:i,tailBytes:c}});if(!f||typeof f.output!=="string"||!Number.isFinite(f.cursor))throw new d("HOST_REJECTED","Host did not return shell output.");return f},stopShell:async(t)=>{if(z(t,Ce),(await w({...y,type:"shell-stop",id:E(u),payload:{shellId:t}}))?.stopped!==!0)throw new d("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{z(t),await k({...y,type:"open-session",id:E(u),payload:{sessionId:t}})},storage:{get:async(t,o)=>{let i=Ve(o),c={op:"get",key:t};if(i)c.scope=i;let m=await Ue(c);return m.op==="get"&&m.found?m.value:void 0},set:async(t,o,i)=>{let c=Ve(i),m={op:"set",key:t,value:o};if(c)m.scope=c;await Ue(m)},delete:async(t,o)=>{let i=Ve(o),c={op:"delete",key:t};if(i)c.scope=i;await Ue(c)},keys:async(t)=>{let o=Ve(t),i={op:"keys"};if(o)i.scope=o;let c=await Ue(i);if(c.op!=="keys")throw new d("HOST_REJECTED","Expected storage keys.");return c.keys}},onReady:(t)=>{if(a.add(t),l)t(l);return()=>{a.delete(t)}},onDirectory:(t)=>{if(p.add(t),l)t(l.directory);return()=>{p.delete(t)}},onSession:(t)=>{if(T.add(t),l)t(l.session);return()=>{T.delete(t)}},onSessionLifecycle:(t)=>{if(x.add(t),Y)t(Y);return()=>{x.delete(t)}},onConnection:(t)=>{if(g.add(t),l)t(l.connection);return()=>{g.delete(t)}},onSettings:(t)=>{if(v.add(t),l)t(l.settings);return()=>{v.delete(t)}},onItem:(t)=>{if(U.add(t),l)t(l.item);return()=>{U.delete(t)}},onStatusControl:(t)=>(C.add(t),()=>{C.delete(t)}),onPopoverClosed:(t)=>(re.add(t),()=>{re.delete(t)}),setStatusControls:(t)=>{if(l?.features?.statusControls!==!0)return Promise.reject(new d("UNSUPPORTED","This host does not support status controls."));if(!Ao(t))return Promise.reject(new d("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return k({...y,type:"status-controls",id:E(u),payload:{controls:t}})},openPopover:(t)=>{if(l?.features?.popovers!==!0)return Promise.reject(new d("UNSUPPORTED","This host does not support popovers."));if(!_t(t))return Promise.reject(new d("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return k({...y,type:"popover-open",id:E(u),payload:t})},closePopover:_o,setPopoverAnchorActive:So,onResolve:(t)=>(M=t,()=>{if(M===t)M=null}),toast:(t)=>{let o=t.message.trim();if(!o||o.length>Le)return Promise.reject(new d("HOST_REJECTED",`Toast message must contain 1 to ${Le} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>we))return Promise.reject(new d("HOST_REJECTED",`Toast copy text must contain 1 to ${we} characters.`));return k({channel:_,v:S,type:"toast",id:E(u),payload:{...t,message:o}})},openUrl:(t)=>k({channel:_,v:S,type:"open-url",id:E(u),payload:{url:t}}),openCommit:(t)=>mt(t)?k({channel:_,v:S,type:"open-commit",id:E(u),payload:{sha:t}}):Promise.reject(new d("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>k({channel:_,v:S,type:"open-surface",id:E(u),payload:{surfaceId:t}}),writeClipboard:(t)=>k({channel:_,v:S,type:"clipboard-write",id:E(u),payload:{text:t}}),compose:(t)=>k({channel:_,v:S,type:"compose",id:E(u),payload:t}),attach:(t)=>k({channel:_,v:S,type:"attach",id:E(u),payload:le(t)}),startSession:async(t)=>{if(t.projectId!==void 0)z(t.projectId);let o=t.worktree;if(o&&o!==!0)if(o.kind==="existing")z(o.directory);else{if(o.name!==void 0)z(o.name,200);if(o.baseBranch!==void 0)z(o.baseBranch,200)}let i=await w({channel:_,v:S,type:"start-session",id:E(u),payload:Rt(t)},e.requestTimeoutMs??180000);if(!Tt(i))throw new d("HOST_REJECTED","Host did not return a session.");return i},prompt:(t)=>w({channel:_,v:S,type:"prompt",id:E(u),payload:xt(t)}).then((o)=>{if(!ft(o))throw new d("HOST_REJECTED","Host did not return a prompt result.");return o}),sessionLink:(t)=>k({channel:_,v:S,type:"session-link",id:E(u),payload:le(t)}),close:()=>k({channel:_,v:S,type:"close",id:E(u)}),oauthStart:()=>k({channel:_,v:S,type:"oauth-start",id:E(u)}),oauthDisconnect:()=>k({channel:_,v:S,type:"oauth-disconnect",id:E(u)}),request:(t)=>($e(t.path)?w({channel:_,v:S,type:"request",id:E(u),payload:t}):Wo()).then((o)=>{if(!Xe(o))throw new d("HOST_REJECTED","Host request result was empty.");return o}),serviceRequest:(t)=>($e(t.path)?w({channel:_,v:S,type:"service-request",id:E(u),payload:t}):Wo()).then((o)=>{if(!Xe(o))throw new d("HOST_REJECTED","Host service request result was empty.");return o}),serviceStatus:()=>w({channel:_,v:S,type:"service-status",id:E(u)}).then((t)=>{if(!kt(t))throw new d("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(pe(t)?w({channel:_,v:S,type:"file-read",id:E(u),payload:{path:t}}):Fe()).then((o)=>{if(!yt(o))throw new d("HOST_REJECTED","Host did not return file content.");return o}),writeFile:(t,o)=>{if(!pe(t))return Fe();if(o.length>Ge)return Promise.reject(new d("FILE_TOO_LARGE",`Content is over ${Ge} characters.`));return w({channel:_,v:S,type:"file-write",id:E(u),payload:{path:t,content:o}}).then((i)=>{if(!It(i))throw new d("HOST_REJECTED","Host did not confirm the write.");return i})},listDir:(t)=>(pe(t)?w({channel:_,v:S,type:"file-list",id:E(u),payload:{path:t}}):Fe()).then((o)=>{if(!Ut(o))throw new d("HOST_REJECTED","Host did not return directory entries.");return o}),stat:(t)=>(pe(t)?w({channel:_,v:S,type:"file-stat",id:E(u),payload:{path:t}}):Fe()).then((o)=>{if(!Ct(o))throw new d("HOST_REJECTED","Host did not return file status.");return o}),generate:(t)=>{let o=t.prompt.trim(),i=t.system?.trim();if(o.length===0||o.length>De)return Promise.reject(new d("HOST_REJECTED",`Prompt must be 1 to ${De} characters.`));if(i!==void 0&&(i.length===0||i.length>He))return Promise.reject(new d("HOST_REJECTED",`System prompt must be 1 to ${He} characters.`));let c=t.maxOutputTokens===void 0?void 0:Math.min(Ot,Math.max(1,Math.floor(t.maxOutputTokens)));if(c!==void 0&&!Number.isFinite(c))return Promise.reject(new d("HOST_REJECTED","maxOutputTokens must be a number."));let m={prompt:o};if(i!==void 0)m.system=i;if(c!==void 0)m.maxOutputTokens=c;return w({channel:_,v:S,type:"generate",id:E(u),payload:m},e.requestTimeoutMs??At).then((f)=>{if(!vt(f))throw new d("HOST_REJECTED","Host did not return generated text.");return f})},onLateGenerateResult:(t)=>{te.add(t);for(let o of N.splice(0))b([t],o);return so(),()=>{te.delete(t)}},setBadge:(t)=>k({channel:_,v:S,type:"badge",id:E(u),payload:{count:gt(t)}}),setHeight:(t)=>k({channel:_,v:S,type:"resize",id:E(u),payload:{height:bt(t)}}),onFileOpen:(t)=>{if(L.add(t),!nt)nt=!0,r.addEventListener("keydown",co,!0);if(me)t(me);return()=>{L.delete(t)}},onFileSnapshot:(t)=>(j=t,()=>{if(j===t)j=null}),onFileSaved:(t)=>(W.add(t),()=>{W.delete(t)}),reportFileChange:(t)=>st({...y,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:ao,reportFileUnsupported:()=>st({...y,type:"file-unsupported"}),dispose:()=>{for(let t of ae.keys())F({...y,type:"workspace-unsubscribe",id:E(u),payload:{subscriptionId:t}});ae.clear();for(let t of ce.keys())F({...y,type:"shells-unsubscribe",id:E(u),payload:{subscriptionId:t}});if(ce.clear(),J=!0,M=null,O=null,j=null,L.clear(),W.clear(),nt)r.removeEventListener("keydown",co,!0);r.removeEventListener("message",io),r.removeEventListener("keydown",lo,!0),r.removeEventListener("pointerover",Ie),r.removeEventListener("pointermove",Ie),r.removeEventListener("pointerout",po),r.removeEventListener("focus",uo),r.removeEventListener("blur",Eo);for(let t of ie.values())clearTimeout(t.timer),t.reject(new d("HOST_UNAVAILABLE","Host client was disposed."));ie.clear(),a.clear(),p.clear(),T.clear(),x.clear(),g.clear(),v.clear(),U.clear(),C.clear(),re.clear(),te.clear(),N.length=0}}};var Jo=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var vn=new Set(Jo);var Yo=["none","agent","user"];var Mn=new Set(Yo);var Cr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],vr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],qo=(e,r)=>{r.style.colorScheme=e.mode;for(let[n,s]of Cr)r.style.setProperty(n,e.tokens[s]);for(let[n,s,a]of vr){let p=e.tokens[a]??"";r.style.setProperty(n,p),r.style.setProperty(s,p)}r.style.setProperty("font-family",e.tokens.font),r.style.setProperty("font-size","0.875rem"),r.style.setProperty("line-height","1.45"),r.style.setProperty("color",e.tokens.foreground)},Lt=(e,r)=>{if(qo(e.theme,r),r.dataset)r.dataset.ocSurface=e.surface,r.dataset.ocTheme=e.theme.mode};var Nr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},h=(e,r)=>`var(--${e}, var(--oc-${Nr[e]}, ${r}))`,Q=h("surface-background","transparent"),Ke=h("surface-elevated","transparent"),ue=h("surface-elevated-foreground","inherit"),V=h("surface-foreground","inherit"),A=h("surface-muted-foreground","gray"),Mr=h("surface-muted","transparent"),ne=h("interactive-border","currentColor"),D=h("interactive-hover","transparent"),se=h("interactive-active","transparent"),wt=h("interactive-selection","transparent"),Pt=h("interactive-selection-foreground","inherit"),q=h("primary","currentColor"),Gt=h("primary-text","inherit"),Dt=h("error-text","inherit"),Lr=h("font-sans","inherit"),Ht=h("font-mono","monospace"),tr=h("radius","9px"),$t=`calc(${tr} - 2px)`,Qo=`calc(${tr} - 4px)`,R=(e,r,n="transparent")=>`color-mix(in srgb, ${e} ${r}%, ${n})`,Zo=`background-image: linear-gradient(${D}, ${D});`,Xt=(e,r="0.5px")=>`box-shadow: inset 0 0 0 ${r} ${e}, var(--oc-sdk-field-lift);`,Ft="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",er="box-shadow: var(--oc-sdk-lit);",Vt=`inset 0 0.5px 0 0 ${R(V,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,wr=`
:root {
  --oc-sdk-edge: ${R(V,16)};
  --oc-sdk-field-bg: ${Ke};
  --oc-sdk-raised-bg: ${Q};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${R(V,14)};
  --oc-sdk-field-bg: ${R(Q,50,Ke)};
  --oc-sdk-raised-bg: ${Ke};
  --oc-sdk-field-lift: ${Vt};
  --oc-sdk-raised-lift: ${Vt};
  --oc-sdk-lit: ${Vt};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Be=(e)=>{let r=h(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${r}; --oc-sdk-tone-text: ${h(`${e}-text`,"inherit")}; }`},Pr=`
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
`,or=`${wr}
.oc-sdk { color: ${V}; font-family: ${Lr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Zo} }
.oc-sdk-mono { font-family: ${Ht}; }
.oc-sdk-muted { color: ${A}; }
${Be("success")}${Be("warning")}${Be("error")}${Be("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${q}; --oc-sdk-tone-text: ${Gt}; }

.oc-sdk-btn { border-radius: ${$t}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Qo}; }
.oc-sdk-btn[data-variant="default"] { color: ${Gt}; background: ${R(q,10,Q)}; border-color: ${R(q,12)}; ${er} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${R(q,16,Q)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${R(q,22,Q)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Mr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${se}, ${se}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${ue}; ${Ft} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${se}, ${se}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${D}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${se}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${h("status-error","red")}; color: ${Dt}; background: ${R("var(--oc-sdk-tone)",7,Q)}; border-color: ${R("var(--oc-sdk-tone)",12)}; ${er} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${R("var(--oc-sdk-tone)",9,Q)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${R("var(--oc-sdk-tone)",11,Q)}; box-shadow: none; }

.oc-sdk-field-note { color: ${A}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Dt}; }
.oc-sdk-input { border-radius: ${$t}; background: var(--oc-sdk-field-bg); color: ${ue}; ${Xt("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${A}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Xt(R(V,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Xt(h("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Ht}; }

.oc-sdk-search-icon { color: ${A}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${q}; }
.oc-sdk-search-clear { border-radius: ${Qo}; color: ${A}; }
.oc-sdk-search-clear:hover { background: ${D}; color: ${V}; }

.oc-sdk-trigger { border-radius: ${$t}; background: var(--oc-sdk-raised-bg); color: ${ue}; ${Ft} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${se}, ${se}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${A}; }
.oc-sdk-trigger-chevron { color: ${A}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${ue}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Ke}; background-clip: padding-box; color: ${ue}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${D}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${wt}; color: ${Pt}; }
.oc-sdk-option-check { color: ${V}; }
.oc-sdk-option[data-destructive="true"] { color: ${Dt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${R(h("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${A}; }
.oc-sdk-popup-empty { color: ${A}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${ne}; border-radius: 4px; color: ${V}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${R(V,60,ne)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${ne}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Q}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${q}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Zo} }
.oc-sdk-check-desc { color: ${A}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${R(V,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${A}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${V}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Pt}; background: ${wt}; border-color: ${ne}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${ue}; background: var(--oc-sdk-raised-bg); ${Ft} }
.oc-sdk-tab-count { color: ${A}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${R(V,6)}; color: ${A}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${R("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${D}; }
.oc-sdk-row[aria-selected="true"] { background: ${wt}; color: ${Pt}; }
.oc-sdk-row-lead { font-family: ${Ht}; color: ${A}; }
.oc-sdk-row-sub { color: ${A}; }
.oc-sdk-row-meta { color: ${A}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${A}; }

.oc-sdk-empty-body { color: ${A}; }

.oc-sdk-spinner { color: ${A}; }
.oc-sdk-spinner-ring { border-color: ${ne}; border-top-color: ${q}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${R("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${A}; }

.oc-sdk-separator { color: ${A}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${R(ne,40)}; }

.oc-sdk-progress-label { color: ${A}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${R(V,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${q}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${h("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${h("success-text","inherit")}; }

.oc-sdk-text a { color: ${Gt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${R(ne,60)}; }
`,P=`
${ct}
${Pr}
${or}`;var Ye="~/.config/opencode/snippet",rr=["~/.config/opencode/command","~/.config/opencode/commands"],Xr=["command","commands",".opencode/command",".opencode/commands"],Fr=".openchamber/project.json",Vr=30,Br=100,nr=40,qe=16000,Kt=(e)=>e.length<=nr?e:`${e.slice(0,nr-1)}…`;var ir=(e)=>`hsl(${(e*137.508%360).toFixed(1)} 70% 45%)`,Jt=(e)=>[...e].sort((r,n)=>r.label.localeCompare(n.label,"en",{numeric:!0})),jt=(e)=>{let r=e.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);if(!r)return null;let n=r[1].split(`
`).find((s)=>/^\s*description\s*:/.test(s));if(!n)return null;return n.replace(/^\s*description\s*:\s*/,"").replace(/^["']|["']$/g,"").trim()||null},ar=(e)=>e.replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n?/,"").trim(),zt=(e)=>{let r=e.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);if(!r)return[];let n=r[1].split(`
`).find((T)=>/^\s*stacks?\s*:/.test(T));if(!n)return[];let s=n.replace(/^\s*stacks?\s*:\s*/,"").replace(/^["']|["']$/g,"").trim();if(!s)return[];let a=s.replace(/^\[|\]$/g,""),p=new Set;for(let T of a.split(",")){let x=T.replace(/^["']|["']$/g,"").trim().toLowerCase();if(x)p.add(x)}return[...p]},Yt=(e,r)=>{let n=r.trim().toLowerCase();if(!n)return e;return e.filter((s)=>!s.stacks||s.stacks.length===0||s.stacks.includes(n))},cr=(e)=>[...new Set(e.flatMap((r)=>r.stacks??[]))].sort((r,n)=>r.localeCompare(n,"en")),dr=(e)=>{if(e.length<4||e.length>255)return!1;if(!e.endsWith(".md"))return!1;if(e.includes("/")||e.includes("\\")||e.includes("\x00"))return!1;return!0},sr=async(e,r)=>{try{let{entries:n}=await e.listDir(r);return n.filter((s)=>s.kind==="file"&&dr(s.name)).map((s)=>s.name)}catch{return[]}},Wt=async(e,r)=>{try{let{content:n}=await e.readFile(r);return n}catch{return null}},Kr=(e,r,n=[])=>{let s=[...new Set(n.map((p)=>p.trim().toLowerCase()).filter(Boolean))],a=s.length?`stack: ${s.join(", ")}
`:"";return`---
description: "${e.replace(/"/g,"").trim()}"
${a}---
${r.trim()}
`},lr=async(e,r,n,s,a,p="")=>{let T=r.trim(),x=n.trim();if(!T)return s("Name the button first",!0),!1;if(!x)return s("Snippet text is empty",!0),!1;if(x.length>qe)return s(`Snippet too long (max ${qe} chars)`,!0),!1;let g=T.endsWith(".md")?T:`${T}.md`;if(!dr(g))return s("Bad name: avoid / and \\",!0),!1;let v=a??`${Ye}/${g}`;if(!a)try{if((await e.stat(v)).kind!=="missing")return s("A snippet with this name already exists",!0),!1}catch{}let U=[...new Set(p.split(",").map((C)=>C.trim().toLowerCase()).filter(Boolean))];try{await e.writeFile(v,Kr(T,x,U))}catch(C){if(!xe(C))return s("Request failed"),console.debug(C),!1;return s(`Save failed: ${C.code}`,!0),!1}return!0},pr=async(e,r)=>{let n=await Wt(e,r);if(n===null)return null;let s=ar(n);if(!s)return null;let a=r.split("/").pop()?.replace(/\.md$/,"")??r;return{label:jt(n)??a,body:s,stacks:zt(n)}},ur=async(e,r)=>{let n=[],s=[],a=new Set,p=0,T=new Map;for(let N of await sr(e,Ye)){let M=await Wt(e,`${Ye}/${N}`);if(M===null)continue;let O=ar(M);if(!O)continue;if(O.length>qe){p+=1;continue}let L=N.replace(/\.md$/,""),W=Kt(jt(M)??L),j=`snip:${O}`;if(a.has(j))continue;a.add(j),n.push({label:W,text:O,file:`${Ye}/${N}`,stacks:zt(M)}),T.set(L,W)}let x=r?[...rr,...Xr]:[...rr];for(let N of x)for(let M of await sr(e,N)){let O=await Wt(e,`${N}/${M}`);if(O===null)continue;let L=M.replace(/\.md$/,""),W=Kt(jt(O)??L);T.set(L,W);let j=`cmd:/${L}`;if(a.has(j))continue;a.add(j),s.push({label:W,text:`/${L}`,stacks:zt(O)})}if(r)try{let{content:N}=await e.readFile(Fr),M=JSON.parse(N);if(Array.isArray(M.draftStarters))for(let O of M.draftStarters.slice(0,Vr)){if(typeof O?.name!=="string"||!O.name)continue;if(`/${O.name}`.length>qe){p+=1;continue}let L=`cmd:/${O.name}`;if(a.has(L))continue;a.add(L),s.unshift({label:Kt(T.get(O.name)??O.name),text:`/${O.name}`,stacks:[]})}}catch{}let g=new Set(n),v=Jt([...n,...s]),U=v.slice(0,Br);p+=v.length-U.length;let C={snippets:U.filter((N)=>g.has(N)),commands:U.filter((N)=>!g.has(N))},te=C.snippets.length+C.commands.length===0?"No shortcuts: put snippets in ~/.config/opencode/snippet/*.md, commands in command/ or draftStarters":"From opencode snippets/commands and repo draftStarters; manage them where they live";return{...C,hint:te,skipped:p}},Er=async(e,r,n,s,a=!0)=>{if(!a){try{await e.prompt({text:r}),n("Filled into input, not sent")}catch(p){if(n(jr(p)?"Open or create a session first":xe(p)?`Request failed: ${p.code}`:"Request failed"),!xe(p))console.debug(p)}return}try{let p=await e.prompt({text:r,send:!0});if(p.sent==="sent"){n("Sent to session");return}n(`Not sent directly (${p.sent}), filled into input`),await e.prompt({text:r}).catch(()=>{return})}catch(p){if(!xe(p)){n("Request failed"),console.debug(p);return}if(p.code==="NO_SESSION"){n("Open or create a session first");return}if(p.code==="SESSION_BUSY"){n("Session busy — filled into input for later"),await e.prompt({text:r}).catch(()=>{return});return}n(`${p.code}`)}},xe=(e)=>e instanceof d,jr=(e)=>xe(e)&&e.code==="NO_SESSION";var ee=Mt(),Sr="oc-shortcuts-autosend",zr=30000,tt=document.querySelector("#root");if(!tt)throw Error("Missing #root");tt.innerHTML=`<style>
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
.res.ok{color:#22c55e;opacity:1;font-weight:600}
</style>
<div class="grid" id="g"></div>
<div class="grid" id="chips" hidden></div>
<div class="bar"><span class="cap" title="On: a button click sends to the session at once; off: fills the input only">Auto-send<button class="pill on" id="autosend" role="switch" aria-checked="true" aria-label="Auto-send"><span class="knob"></span></button></span><span class="mut" id="modehint"></span></div>
<div class="grid"><button class="ref" id="b-refresh" hidden>↻ Reload</button><button class="ref" id="b-add" title="Create a snippet in the standard library">+ New</button><button class="ref" id="b-edit" aria-pressed="false" title="Edit or remove a snippet">Edit</button></div>
<div class="fld" id="f" hidden><input id="f-name" maxlength="120" placeholder="Button name" aria-label="Button name" /><input id="f-stack" maxlength="120" placeholder="Stack (optional): kotlin, android" aria-label="Stack tags" /><textarea id="f-body" rows="3" placeholder="Snippet text — sent to the session on click" aria-label="Snippet text"></textarea><div class="grid"><button class="ref" id="f-save">Save snippet</button><button class="ref" id="f-cancel">Cancel</button></div></div>
<div class="t" id="t"></div>
<div class="res" id="out"></div>`;var Se=document.querySelector("#g"),Qe=document.querySelector("#chips"),Ze=document.querySelector("#out"),Wr=document.querySelector("#t"),ge=document.querySelector("#b-refresh"),Tr=document.querySelector("#b-add"),Jr=document.querySelector("#f"),be=document.querySelector("#f-name"),et=document.querySelector("#f-stack"),Qt=document.querySelector("#f-body"),qt=document.querySelector("#f-save"),Yr=document.querySelector("#f-cancel"),Zt=document.querySelector("#b-edit"),eo=document.querySelector("#autosend"),qr=document.querySelector("#modehint"),Qr=()=>{try{return localStorage.getItem(Sr)!=="0"}catch{return!0}},Zr=(e)=>{try{localStorage.setItem(Sr,e?"1":"0")}catch{}},oe=Qr(),to=(e)=>`oc-shortcuts-stack:${e??"global"}`,fr=(e)=>{try{return localStorage.getItem(to(e))??""}catch{return""}},en=(e,r)=>{try{if(r)localStorage.setItem(to(e),r);else localStorage.removeItem(to(e))}catch{}},G="",_r="",oo=0,_e=!1,ot=null,K=null,rt=!1,tn=()=>new Date().toTimeString().slice(0,8),B=(e,r="")=>{let n=r===!0?"bad":r===!1?"":r;Ze.textContent=e,Ze.title=e,Ze.classList.toggle("bad",n==="bad"),Ze.classList.toggle("ok",n==="ok"),Te()},Te=()=>{let e=Math.ceil(tt.getBoundingClientRect().height);ee.setHeight(e).catch(()=>{return})},on=(e)=>{if(Qe.innerHTML="",e.length===0){Qe.hidden=!0;return}Qe.hidden=!1;let r=(n,s)=>{let a=document.createElement("button");return a.className="ref",a.textContent=s,a.title=n?`Show only “${n}” buttons`:"Show all buttons",a.setAttribute("aria-pressed",String(G===n)),a.onclick=()=>{G=n,en(K,G),B(G?`Filter: ${G}`:"Filter: all",G?"ok":""),fe(K,!0)},a};Qe.append(r("","All"),...e.map((n)=>r(n,n)))},fe=async(e,r=!1)=>{let n=await ur(ee,e),s=JSON.stringify([n.snippets,n.commands,n.skipped,G]);if(!r&&s===_r)return;_r=s,oo=n.skipped;let a=cr([...n.snippets,...n.commands]);if(G&&!a.includes(G))G="";on(a);let p=Yt(n.snippets,G),T=Yt(n.commands,G);if(Se.innerHTML="",Jt([...T,...p]).forEach((g,v)=>{let U=document.createElement("button"),C=ir(v);U.style.borderColor=C,U.style.background=`color-mix(in srgb, ${C} 16%, transparent)`,U.textContent=g.label,U.title=g.text.length>200?g.text.slice(0,200):g.text,U.onclick=()=>void(_e?nn(g):Er(ee,g.text,(re)=>B(re),rt,oe)),Se.appendChild(U)}),Se.children.length===0)Se.innerHTML='<span class="mut">No shortcuts</span>';Wr.textContent=`Updated ${tn()} · ${p.length} snippets + ${T.length} commands`+(n.skipped?`, skipped ${n.skipped}`:""),Te()};async function rn(){if(ge.disabled)return;ge.disabled=!0,B("Reloading…");try{await fe(K,!0);let e=Se.children.length,r=e===1&&Se.querySelector(".mut")?0:e;B(`Reloaded: ${r} shortcuts`+(oo?`, skipped ${oo}`:""))}catch(e){B(`Reload failed: ${e.message?.slice(0,40)??"unknown error"}`,"bad")}finally{ge.disabled=!1,Te()}}ge.onclick=()=>void rn();var ke=(e)=>{if(Jr.hidden=!e,Tr.hidden=e,Zt.hidden=e,!e)ot=null;else be.focus();Te()};async function nn(e){if(!e.file){B("Only snippets can be edited here");return}B("Loading…");let r=await pr(ee,e.file).catch(()=>null);if(!r){B("Load failed",!0);return}ot=e.file,be.value=r.label,et.value=r.stacks.join(", "),Qt.value=r.body,ke(!0)}Zt.onclick=()=>{_e=!_e,Zt.setAttribute("aria-pressed",String(_e)),ot=null,ke(!1),B(_e?"Edit mode: click a snippet to edit it":"Edit mode off",_e?"ok":""),fe(K,!0)};Tr.onclick=()=>{et.value=G,ke(!0)};Yr.onclick=()=>ke(!1);qt.onclick=()=>void(async()=>{qt.disabled=!0;try{if(!await lr(ee,be.value,Qt.value,(n,s)=>B(n,!!s),ot??void 0,et.value))return;let r=be.value.trim();be.value="",et.value="",Qt.value="",ke(!1),await fe(K,!0),B(`Saved: ${r}`)}finally{qt.disabled=!1,Te()}})();var mr=()=>{eo.classList.toggle("on",oe),eo.setAttribute("aria-checked",String(oe)),qr.textContent=oe?"On: click sends":"Off: fill only"};eo.onclick=()=>{oe=!oe,Zr(oe),mr(),B(oe?"Auto-send on":"Auto-send off, fill only")};mr();new ResizeObserver(()=>Te()).observe(tt);var hr=(e,r=!1)=>{fe(e,r).catch((n)=>B(`Load failed: ${n.message?.slice(0,60)??n}`,!0))};setInterval(()=>{if(!document.hidden)fe(K)},zr);ee.onReady((e)=>{Lt(e,document.documentElement),K=e.directory??null,rt=!!e.session,G=fr(K),ge.hidden=!1,hr(K)});ee.onDirectory((e)=>{K=e,G=fr(K),hr(K)});ee.onSession((e)=>{rt=!!e});ee.onSessionLifecycle((e)=>{if(e.phase==="started")rt=!0});})();
