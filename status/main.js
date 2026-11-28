(()=>{var _="openchamber.sdk",S=1;var at=`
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
`;function So(e){let r=e.documentElement;if(r.hasAttribute("data-oc-scrollbar-activity"))return;r.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let a=s.target===e?r:s.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let T=n.get(a);if(T!==void 0)clearTimeout(T);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Ar=`(${So.toString()})(document);`;var ct=128,dt=65536;var Ue=128;var Ce=65536;var ho=/^[a-z][a-z0-9-]{0,39}$/;var To=(e)=>Object(e)===e&&!Array.isArray(e),lt=(e,r)=>Object.keys(e).every((n)=>r.includes(n)),fo=(e)=>String(e)===e&&e.length>=1&&e.length<=60,mo=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Oo=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let r=new Set;for(let n of e){if(!To(n)||!ho.test(n.id)||!fo(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(r.has(n.id))return!1;if(r.add(n.id),n.kind==="button"){if(!lt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!lt(n,["kind","id","label","value","options","disabled"]))return!1;if(!mo(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let a of n.options){if(!To(a)||!lt(a,["value","label"])||!mo(a.value)||!fo(a.label)||s.has(a.value))return!1;s.add(a.value)}if(!s.has(n.value))return!1}return!0};var Ao=["{id}","{segment}","{segments+}"];var _n=new Set(Ao);var Ro=["turn-finished","turn-failed","permission-asked","question-asked"];var Tn=new Set(Ro);var ve=20000000,Ne=256;var pt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,xo=(e,r)=>{if(e.path!==r.path||e.readOnly!==r.readOnly)return!1;if(e.encoding==="text"||r.encoding==="text")return e.encoding==="text"&&r.encoding==="text"&&e.content===r.content;if(e.bytes.byteLength!==r.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==r.bytes[n])return!1;return!0};var go=/^[A-Za-z0-9_-]{1,80}$/;var bo=["left","right","top","bottom"];var ko=(e,r=0,n={remaining:16000})=>{if(--n.remaining<0||r>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of s)if(!ko(a,r+1,n))return!1;return!0},ut=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((r)=>/^(0|[1-9]\d*)$/.test(r)&&Number(r)<e.length)&&e.every(ut);if(Object(e)===e){let r=Object.getPrototypeOf(e);return(r===null||r===Object.prototype)&&Object.values(e).every(ut)}return String(e)===e||Number.isFinite(e)},Et=(e)=>{try{if(String(e.id)!==e.id||!go.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!bo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ko(e.data)||!ut(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Io=["file","directory","other","missing"],St=(e)=>Boolean(e&&"sessionId"in e),Tt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Uo=/^[0-9a-f]{7,64}$/i,ft=(e)=>Uo.test(e),Me=500,Le=32000,Co=16000,vo=128,No=200,Mo=2000,Lo=16000,wo=80,Po=200,Go=16000;var Do=2000;var mt=20000,we=1024,Pe=2000000;var Ge=64000,De=8000,ht=4000;var Ot=960000;var Ho=999,$o=1e4,Ae=500,Xo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Fo=["stopped","starting","ready","failed"],xr=new Set(Xo),Vo=(e)=>xr.has(e),Bo=(e)=>e&&Vo(e)?e:"HOST_REJECTED",de=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(de);if(Object(e)===e)return Object.values(e).every(de);return!1},Ko=(e)=>de(e)&&JSON.stringify(e).length<=Go,yo=(e)=>e?.trim().slice(0,Po)??"",le=(e)=>{let r=e.id.trim().slice(0,vo),n=e.title.trim().slice(0,No),s=e.url.trim().slice(0,Mo),a=e.text?.trim().slice(0,Lo),T=e.author?.trim().slice(0,wo),E=e.kind==="pull"?"pull":"issue",x={providerId:e.providerId.trim(),id:r,title:n||r,url:s,kind:E};if(a)x.text=a;if(T)x.author=T;if(E==="pull"){let g=yo(e.branches?.head),v=yo(e.branches?.base);if(g&&v)x.branches={head:g,base:v}}if(Ko(e.data))x.data=e.data;return x},At=(e)=>{let r=le(e);if(e.projectId)r.projectId=e.projectId;if(e.navigation)r.navigation=e.navigation;if(e.worktree)r.worktree=e.worktree;return r},Rt=(e)=>{let r={text:e.text.trim().slice(0,Co)};if(e.send)r.send=!0;return r},xt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Ho,Math.max(0,Math.round(e)))},gt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min($o,Math.max(0,Math.ceil(e)))};var pe=(e)=>e.length>0&&e.length<=we&&!e.includes("\x00")&&!e.includes("\\");var He=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Do)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},gr=new Set(Fo),bt=(e)=>Boolean(e&&"status"in e&&gr.has(String(e.status))&&!("body"in e)),$e=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),kt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),yt=(e)=>Boolean(e&&"written"in e&&e.written===!0),It=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),br=new Set(Io),Ut=(e)=>Boolean(e&&"kind"in e&&"size"in e&&br.has(String(e.kind))&&Number.isFinite(e.size)),Ct=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),kr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),yr=(e)=>Object(e)===e?e:null,_t=(e)=>String(e)===e&&e.length>0,Ir=(e)=>{if(!_t(e.id))return null;if(e.ok===!0){let r={channel:_,v:S,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)r.payload=e.payload;return r}if(e.ok===!1&&_t(e.error))return{channel:_,v:S,type:"result",id:e.id,ok:!1,error:e.error,code:Bo(_t(e.code)?e.code:void 0)};return null},vt=(e)=>{let r=yr(e);if(!r||r.channel!==_||r.v!==S)return null;if(r.type==="result")return Ir(r);if(!kr.has(String(r.type))||Object(r.payload)!==r.payload)return null;return r};var jo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ur=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class d extends Error{code;constructor(e,r){super(r);this.name="HostRequestError",this.code=e}}var zo=()=>Promise.reject(new d("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Xe=()=>Promise.reject(new d("BAD_PATH",`File path must be 1 to ${we} characters without NUL or backslash.`)),Fe=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new d("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},u=(e)=>(e.value+=1,`oc-${e.value}`),Nt=(e={})=>{let r=e.target??("window"in globalThis?window:null);if(!r)throw new d("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===r.parent),s=e.requestTimeoutMs??mt,a=new Set,T=new Set,E=new Set,x=new Set,g=new Set,v=new Set,U=new Set,C=new Set,re=new Set,te=new Set,N=[],M=null,O=null,L=new Set,W=new Set,j=null,me=null,rt=!1,ie=new Map,ae=new Map,ce=new Map,J=!1,p={value:0},l=null,Y=null,he=!1,Oe=!1,oo=null,ro=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},F=(t)=>{r.parent.postMessage(t,"*")},no=()=>{if(J||r.parent===r||te.size===0||l?.features?.lateGenerateResults!==!0)return;F({channel:_,v:S,type:"generate-late-listen"})},b=(t,o)=>{for(let i of t)try{i(o)}catch(c){console.error(c)}},so=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let o=vt(t.data);if(!o)return;if(o.type==="workspace"){let c=ae.get(o.payload.subscriptionId);if(c)b([c],o.payload.snapshot);return}if(o.type==="shells"){let c=ce.get(o.payload.subscriptionId);if(c)b([c],o.payload.snapshot);return}if(o.type==="ready"){if(l=o.payload,Y=ro(o.payload.session),b(a,o.payload),b(T,o.payload.directory),b(E,o.payload.session),Y)b(x,Y);b(g,o.payload.connection),b(v,o.payload.settings),b(U,o.payload.item),no();return}if(o.type==="generate-late"){if(te.size===0)N.push(o.payload);else b(te,o.payload);return}if(o.type==="directory"){if(l)l={...l,directory:o.payload.directory};b(T,o.payload.directory);return}if(o.type==="session"){if(l)l={...l,session:o.payload.session};if(!o.payload.session)Y=null;else if(Y?.sessionId!==o.payload.session.id)Y=ro(o.payload.session);b(E,o.payload.session);return}if(o.type==="session-lifecycle"){Y=o.payload,b(x,o.payload);return}if(o.type==="connection"){if(l)l={...l,connection:o.payload.connection};b(g,o.payload.connection);return}if(o.type==="settings"){if(l)l={...l,settings:o.payload.settings};b(v,o.payload.settings);return}if(o.type==="item"){if(l)l={...l,item:o.payload.item};b(U,o.payload.item);return}if(o.type==="status-control-event"){b(C,o.payload);return}if(o.type==="popover-closed"){b(re,o.payload);return}if(o.type==="action"){let c=(f)=>{if(!J)F({channel:_,v:S,type:"action-result",id:o.id,payload:f})},m=O;if(!m){c({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>m(o.payload)).then(()=>c({ok:!0}),(f)=>{let I=(f instanceof Error?f.message:String(f)).trim();c({ok:!1,error:(I||"Action failed.").slice(0,Ae)})});return}if(o.type==="file-open"){let c=o.payload;if(me&&xo(me,c))return;me=c,b(L,o.payload);return}if(o.type==="file-saved"){b(W,o.payload.version);return}if(o.type==="file-snapshot"){let c=(I)=>{if(!J)F({channel:_,v:S,type:"file-snapshot-result",id:o.id,payload:I})},m=(I)=>c({error:(I.trim()||"Could not read the edited file.").slice(0,Ae)}),f=j;if(!f){m("This extension does not edit files.");return}Promise.resolve().then(()=>f(o.payload.purpose)).then((I)=>{if(pt(I)>ve){m(`The file is over ${ve} ${"bytes"in I?"bytes":"characters"}.`);return}if(I.version.length>Ne){m(`The snapshot version is over ${Ne} characters.`);return}c({snapshot:"bytes"in I?{bytes:I.bytes,version:I.version}:{content:I.content,version:I.version}})},(I)=>m(I instanceof Error?I.message:String(I)));return}if(o.type==="resolve"){let c=(f)=>{F({channel:_,v:S,type:"resolve-result",id:o.id,payload:f})},m=M;if(!m){c({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>m(o.payload)).then((f)=>c({item:f?le(f):null}),(f)=>{let I=(f instanceof Error?f.message:String(f)).trim();c({error:(I||"Command failed.").slice(0,Ae)})});return}let i=ie.get(o.id);if(!i)return;if(clearTimeout(i.timer),ie.delete(o.id),o.ok){i.resolve(o.payload);return}i.reject(new d(o.code,o.error))};r.addEventListener("message",so),F({channel:_,v:S,type:"hello"});let w=(t,o=s)=>{if(J||r.parent===r)return Promise.reject(new d("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((i,c)=>{let m=setTimeout(()=>{ie.delete(t.id),c(new d("HOST_TIMEOUT","Host did not answer in time."))},o);ie.set(t.id,{resolve:i,reject:c,timer:m}),F(t)})},k=(t)=>w(t).then(()=>{return}),y={channel:_,v:S},nt=(t)=>{if(!J&&r.parent!==r)F(t)},io=()=>nt({...y,type:"file-save"}),ao=(t)=>{if(!jo(t)||!Ur(t))return;t.preventDefault(),io()},co=(t)=>{if(!jo(t)||t.key!=="Escape"||l?.surface!=="popover"||!l.popover)return;t.preventDefault(),Eo(l.popover.id,"escape").catch(()=>{return})},ke=()=>{let t=l?.surface==="popover"?l.popover:void 0;if(!t)return;let o=he||Oe;if(oo===o)return;oo=o,_o(t.id,o).catch(()=>{return})},ye=()=>{if(l?.surface!=="popover"||he)return;he=!0,ke()},lo=(t)=>{if(l?.surface!=="popover"||t.relatedTarget!==null||!he)return;he=!1,ke()},po=()=>{if(l?.surface!=="popover"||Oe)return;Oe=!0,ke()},uo=()=>{if(l?.surface!=="popover"||!Oe)return;Oe=!1,ke()},z=(t,o=1024)=>{if(!t.trim()||t.length>o)throw new d("HOST_REJECTED",`Identity must contain 1 to ${o} characters.`)},st=async(t)=>{if(t.kind!=="projects")z(t.projectId);let o=await w({...y,type:"workspace-read",id:u(p),payload:t});if(!o||!("kind"in o)||!("state"in o)||o.kind!==t.kind)throw new d("HOST_REJECTED","Host did not return workspace data.");return o},it=async(t,o)=>{if(t.kind!=="projects")z(t.projectId);let i=u(p);ae.set(i,o);try{await k({...y,type:"workspace-subscribe",id:u(p),payload:{subscriptionId:i,query:t}})}catch(c){if(ae.delete(i),!J)F({...y,type:"workspace-unsubscribe",id:u(p),payload:{subscriptionId:i}});throw c}return()=>{if(!ae.delete(i)||J)return;F({...y,type:"workspace-unsubscribe",id:u(p),payload:{subscriptionId:i}})}},Or=async(t,o)=>{if(t.kind==="session")z(t.sessionId);if(t.kind==="project")z(t.projectId);let i=u(p);ce.set(i,o);try{await k({...y,type:"shells-subscribe",id:u(p),payload:{subscriptionId:i,scope:t}})}catch(c){if(ce.delete(i),!J)F({...y,type:"shells-unsubscribe",id:u(p),payload:{subscriptionId:i}});throw c}return()=>{if(!ce.delete(i)||J)return;F({...y,type:"shells-unsubscribe",id:u(p),payload:{subscriptionId:i}})}},Ie=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>ct))throw new d("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!de(t.value))throw new d("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>dt)throw new d("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&l?.features?.deviceStorage!==!0)throw new d("UNSUPPORTED","This host does not support device storage.");let o=await w({...y,type:"storage",id:u(p),payload:t});if(!o||!("storage"in o)||o.op!==t.op)throw new d("HOST_REJECTED","Host did not return storage data.");return o},Eo=(t,o)=>l?.features?.popovers!==!0&&!(l?.surface==="popover"&&l.popover?.id===t)?Promise.reject(new d("UNSUPPORTED","This host does not support popovers.")):k({...y,type:"popover-close",id:u(p),payload:o?{id:t,reason:o}:{id:t}}),_o=(t,o)=>l?.features?.popovers!==!0&&!(l?.surface==="popover"&&l.popover?.id===t)?Promise.reject(new d("UNSUPPORTED","This host does not support popovers.")):k({...y,type:"popover-anchor",id:u(p),payload:{id:t,active:o}});return r.addEventListener("keydown",co,!0),r.addEventListener("pointerover",ye),r.addEventListener("pointermove",ye),r.addEventListener("pointerout",lo),r.addEventListener("focus",po),r.addEventListener("blur",uo),{onAction:(t)=>(O=t,()=>{if(O===t)O=null}),listProjects:async()=>{let t=await st({kind:"projects"});if(t.kind!=="projects")throw new d("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let o=await st({kind:"worktrees",projectId:t});if(o.kind!=="worktrees")throw new d("HOST_REJECTED","Expected worktrees.");return o},listSessions:async(t)=>{let o=await st({kind:"sessions",projectId:t});if(o.kind!=="sessions")throw new d("HOST_REJECTED","Expected sessions.");return o},onProjects:(t)=>it({kind:"projects"},(o)=>{if(o.kind==="projects")t(o)}),onWorktrees:(t,o)=>it({kind:"worktrees",projectId:t},(i)=>{if(i.kind==="worktrees")o(i)}),onSessions:(t,o)=>it({kind:"sessions",projectId:t},(i)=>{if(i.kind==="sessions")o(i)}),onRunningShells:(t,o)=>Or(t,o),readShellOutput:async(t,o)=>{z(t,Ue);let i=o?.cursor;if(i!==void 0&&(!Number.isInteger(i)||i<0))throw new d("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let c=o?.tailBytes;if(c!==void 0&&(!Number.isInteger(c)||c<1||c>Ce))throw new d("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Ce}.`);let f=await w({...y,type:"shell-output",id:u(p),payload:{shellId:t,cursor:i,tailBytes:c}});if(!f||typeof f.output!=="string"||!Number.isFinite(f.cursor))throw new d("HOST_REJECTED","Host did not return shell output.");return f},stopShell:async(t)=>{if(z(t,Ue),(await w({...y,type:"shell-stop",id:u(p),payload:{shellId:t}}))?.stopped!==!0)throw new d("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{z(t),await k({...y,type:"open-session",id:u(p),payload:{sessionId:t}})},storage:{get:async(t,o)=>{let i=Fe(o),c={op:"get",key:t};if(i)c.scope=i;let m=await Ie(c);return m.op==="get"&&m.found?m.value:void 0},set:async(t,o,i)=>{let c=Fe(i),m={op:"set",key:t,value:o};if(c)m.scope=c;await Ie(m)},delete:async(t,o)=>{let i=Fe(o),c={op:"delete",key:t};if(i)c.scope=i;await Ie(c)},keys:async(t)=>{let o=Fe(t),i={op:"keys"};if(o)i.scope=o;let c=await Ie(i);if(c.op!=="keys")throw new d("HOST_REJECTED","Expected storage keys.");return c.keys}},onReady:(t)=>{if(a.add(t),l)t(l);return()=>{a.delete(t)}},onDirectory:(t)=>{if(T.add(t),l)t(l.directory);return()=>{T.delete(t)}},onSession:(t)=>{if(E.add(t),l)t(l.session);return()=>{E.delete(t)}},onSessionLifecycle:(t)=>{if(x.add(t),Y)t(Y);return()=>{x.delete(t)}},onConnection:(t)=>{if(g.add(t),l)t(l.connection);return()=>{g.delete(t)}},onSettings:(t)=>{if(v.add(t),l)t(l.settings);return()=>{v.delete(t)}},onItem:(t)=>{if(U.add(t),l)t(l.item);return()=>{U.delete(t)}},onStatusControl:(t)=>(C.add(t),()=>{C.delete(t)}),onPopoverClosed:(t)=>(re.add(t),()=>{re.delete(t)}),setStatusControls:(t)=>{if(l?.features?.statusControls!==!0)return Promise.reject(new d("UNSUPPORTED","This host does not support status controls."));if(!Oo(t))return Promise.reject(new d("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return k({...y,type:"status-controls",id:u(p),payload:{controls:t}})},openPopover:(t)=>{if(l?.features?.popovers!==!0)return Promise.reject(new d("UNSUPPORTED","This host does not support popovers."));if(!Et(t))return Promise.reject(new d("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return k({...y,type:"popover-open",id:u(p),payload:t})},closePopover:Eo,setPopoverAnchorActive:_o,onResolve:(t)=>(M=t,()=>{if(M===t)M=null}),toast:(t)=>{let o=t.message.trim();if(!o||o.length>Me)return Promise.reject(new d("HOST_REJECTED",`Toast message must contain 1 to ${Me} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Le))return Promise.reject(new d("HOST_REJECTED",`Toast copy text must contain 1 to ${Le} characters.`));return k({channel:_,v:S,type:"toast",id:u(p),payload:{...t,message:o}})},openUrl:(t)=>k({channel:_,v:S,type:"open-url",id:u(p),payload:{url:t}}),openCommit:(t)=>ft(t)?k({channel:_,v:S,type:"open-commit",id:u(p),payload:{sha:t}}):Promise.reject(new d("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>k({channel:_,v:S,type:"open-surface",id:u(p),payload:{surfaceId:t}}),writeClipboard:(t)=>k({channel:_,v:S,type:"clipboard-write",id:u(p),payload:{text:t}}),compose:(t)=>k({channel:_,v:S,type:"compose",id:u(p),payload:t}),attach:(t)=>k({channel:_,v:S,type:"attach",id:u(p),payload:le(t)}),startSession:async(t)=>{if(t.projectId!==void 0)z(t.projectId);let o=t.worktree;if(o&&o!==!0)if(o.kind==="existing")z(o.directory);else{if(o.name!==void 0)z(o.name,200);if(o.baseBranch!==void 0)z(o.baseBranch,200)}let i=await w({channel:_,v:S,type:"start-session",id:u(p),payload:At(t)},e.requestTimeoutMs??180000);if(!St(i))throw new d("HOST_REJECTED","Host did not return a session.");return i},prompt:(t)=>w({channel:_,v:S,type:"prompt",id:u(p),payload:Rt(t)}).then((o)=>{if(!Tt(o))throw new d("HOST_REJECTED","Host did not return a prompt result.");return o}),sessionLink:(t)=>k({channel:_,v:S,type:"session-link",id:u(p),payload:le(t)}),close:()=>k({channel:_,v:S,type:"close",id:u(p)}),oauthStart:()=>k({channel:_,v:S,type:"oauth-start",id:u(p)}),oauthDisconnect:()=>k({channel:_,v:S,type:"oauth-disconnect",id:u(p)}),request:(t)=>(He(t.path)?w({channel:_,v:S,type:"request",id:u(p),payload:t}):zo()).then((o)=>{if(!$e(o))throw new d("HOST_REJECTED","Host request result was empty.");return o}),serviceRequest:(t)=>(He(t.path)?w({channel:_,v:S,type:"service-request",id:u(p),payload:t}):zo()).then((o)=>{if(!$e(o))throw new d("HOST_REJECTED","Host service request result was empty.");return o}),serviceStatus:()=>w({channel:_,v:S,type:"service-status",id:u(p)}).then((t)=>{if(!bt(t))throw new d("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(pe(t)?w({channel:_,v:S,type:"file-read",id:u(p),payload:{path:t}}):Xe()).then((o)=>{if(!kt(o))throw new d("HOST_REJECTED","Host did not return file content.");return o}),writeFile:(t,o)=>{if(!pe(t))return Xe();if(o.length>Pe)return Promise.reject(new d("FILE_TOO_LARGE",`Content is over ${Pe} characters.`));return w({channel:_,v:S,type:"file-write",id:u(p),payload:{path:t,content:o}}).then((i)=>{if(!yt(i))throw new d("HOST_REJECTED","Host did not confirm the write.");return i})},listDir:(t)=>(pe(t)?w({channel:_,v:S,type:"file-list",id:u(p),payload:{path:t}}):Xe()).then((o)=>{if(!It(o))throw new d("HOST_REJECTED","Host did not return directory entries.");return o}),stat:(t)=>(pe(t)?w({channel:_,v:S,type:"file-stat",id:u(p),payload:{path:t}}):Xe()).then((o)=>{if(!Ut(o))throw new d("HOST_REJECTED","Host did not return file status.");return o}),generate:(t)=>{let o=t.prompt.trim(),i=t.system?.trim();if(o.length===0||o.length>Ge)return Promise.reject(new d("HOST_REJECTED",`Prompt must be 1 to ${Ge} characters.`));if(i!==void 0&&(i.length===0||i.length>De))return Promise.reject(new d("HOST_REJECTED",`System prompt must be 1 to ${De} characters.`));let c=t.maxOutputTokens===void 0?void 0:Math.min(ht,Math.max(1,Math.floor(t.maxOutputTokens)));if(c!==void 0&&!Number.isFinite(c))return Promise.reject(new d("HOST_REJECTED","maxOutputTokens must be a number."));let m={prompt:o};if(i!==void 0)m.system=i;if(c!==void 0)m.maxOutputTokens=c;return w({channel:_,v:S,type:"generate",id:u(p),payload:m},e.requestTimeoutMs??Ot).then((f)=>{if(!Ct(f))throw new d("HOST_REJECTED","Host did not return generated text.");return f})},onLateGenerateResult:(t)=>{te.add(t);for(let o of N.splice(0))b([t],o);return no(),()=>{te.delete(t)}},setBadge:(t)=>k({channel:_,v:S,type:"badge",id:u(p),payload:{count:xt(t)}}),setHeight:(t)=>k({channel:_,v:S,type:"resize",id:u(p),payload:{height:gt(t)}}),onFileOpen:(t)=>{if(L.add(t),!rt)rt=!0,r.addEventListener("keydown",ao,!0);if(me)t(me);return()=>{L.delete(t)}},onFileSnapshot:(t)=>(j=t,()=>{if(j===t)j=null}),onFileSaved:(t)=>(W.add(t),()=>{W.delete(t)}),reportFileChange:(t)=>nt({...y,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:io,reportFileUnsupported:()=>nt({...y,type:"file-unsupported"}),dispose:()=>{for(let t of ae.keys())F({...y,type:"workspace-unsubscribe",id:u(p),payload:{subscriptionId:t}});ae.clear();for(let t of ce.keys())F({...y,type:"shells-unsubscribe",id:u(p),payload:{subscriptionId:t}});if(ce.clear(),J=!0,M=null,O=null,j=null,L.clear(),W.clear(),rt)r.removeEventListener("keydown",ao,!0);r.removeEventListener("message",so),r.removeEventListener("keydown",co,!0),r.removeEventListener("pointerover",ye),r.removeEventListener("pointermove",ye),r.removeEventListener("pointerout",lo),r.removeEventListener("focus",po),r.removeEventListener("blur",uo);for(let t of ie.values())clearTimeout(t.timer),t.reject(new d("HOST_UNAVAILABLE","Host client was disposed."));ie.clear(),a.clear(),T.clear(),E.clear(),x.clear(),g.clear(),v.clear(),U.clear(),C.clear(),re.clear(),te.clear(),N.length=0}}};var Wo=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Cn=new Set(Wo);var Jo=["none","agent","user"];var Nn=new Set(Jo);var Cr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],vr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Yo=(e,r)=>{r.style.colorScheme=e.mode;for(let[n,s]of Cr)r.style.setProperty(n,e.tokens[s]);for(let[n,s,a]of vr){let T=e.tokens[a]??"";r.style.setProperty(n,T),r.style.setProperty(s,T)}r.style.setProperty("font-family",e.tokens.font),r.style.setProperty("font-size","0.875rem"),r.style.setProperty("line-height","1.45"),r.style.setProperty("color",e.tokens.foreground)},Mt=(e,r)=>{if(Yo(e.theme,r),r.dataset)r.dataset.ocSurface=e.surface,r.dataset.ocTheme=e.theme.mode};var Nr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},h=(e,r)=>`var(--${e}, var(--oc-${Nr[e]}, ${r}))`,q=h("surface-background","transparent"),Be=h("surface-elevated","transparent"),ue=h("surface-elevated-foreground","inherit"),V=h("surface-foreground","inherit"),A=h("surface-muted-foreground","gray"),Mr=h("surface-muted","transparent"),ne=h("interactive-border","currentColor"),D=h("interactive-hover","transparent"),se=h("interactive-active","transparent"),Lt=h("interactive-selection","transparent"),wt=h("interactive-selection-foreground","inherit"),Q=h("primary","currentColor"),Pt=h("primary-text","inherit"),Gt=h("error-text","inherit"),Lr=h("font-sans","inherit"),Dt=h("font-mono","monospace"),er=h("radius","9px"),Ht=`calc(${er} - 2px)`,Qo=`calc(${er} - 4px)`,R=(e,r,n="transparent")=>`color-mix(in srgb, ${e} ${r}%, ${n})`,qo=`background-image: linear-gradient(${D}, ${D});`,$t=(e,r="0.5px")=>`box-shadow: inset 0 0 0 ${r} ${e}, var(--oc-sdk-field-lift);`,Xt="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Zo="box-shadow: var(--oc-sdk-lit);",Ft=`inset 0 0.5px 0 0 ${R(V,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,wr=`
:root {
  --oc-sdk-edge: ${R(V,16)};
  --oc-sdk-field-bg: ${Be};
  --oc-sdk-raised-bg: ${q};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${R(V,14)};
  --oc-sdk-field-bg: ${R(q,50,Be)};
  --oc-sdk-raised-bg: ${Be};
  --oc-sdk-field-lift: ${Ft};
  --oc-sdk-raised-lift: ${Ft};
  --oc-sdk-lit: ${Ft};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Ve=(e)=>{let r=h(`status-${e}`,"currentColor");return`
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
`,tr=`${wr}
.oc-sdk { color: ${V}; font-family: ${Lr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${qo} }
.oc-sdk-mono { font-family: ${Dt}; }
.oc-sdk-muted { color: ${A}; }
${Ve("success")}${Ve("warning")}${Ve("error")}${Ve("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Q}; --oc-sdk-tone-text: ${Pt}; }

.oc-sdk-btn { border-radius: ${Ht}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Qo}; }
.oc-sdk-btn[data-variant="default"] { color: ${Pt}; background: ${R(Q,10,q)}; border-color: ${R(Q,12)}; ${Zo} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${R(Q,16,q)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${R(Q,22,q)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Mr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${se}, ${se}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${ue}; ${Xt} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${se}, ${se}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${D}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${se}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${h("status-error","red")}; color: ${Gt}; background: ${R("var(--oc-sdk-tone)",7,q)}; border-color: ${R("var(--oc-sdk-tone)",12)}; ${Zo} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${R("var(--oc-sdk-tone)",9,q)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${R("var(--oc-sdk-tone)",11,q)}; box-shadow: none; }

.oc-sdk-field-note { color: ${A}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Gt}; }
.oc-sdk-input { border-radius: ${Ht}; background: var(--oc-sdk-field-bg); color: ${ue}; ${$t("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${A}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${$t(R(V,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${$t(h("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Dt}; }

.oc-sdk-search-icon { color: ${A}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Q}; }
.oc-sdk-search-clear { border-radius: ${Qo}; color: ${A}; }
.oc-sdk-search-clear:hover { background: ${D}; color: ${V}; }

.oc-sdk-trigger { border-radius: ${Ht}; background: var(--oc-sdk-raised-bg); color: ${ue}; ${Xt} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${D}, ${D}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${se}, ${se}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${A}; }
.oc-sdk-trigger-chevron { color: ${A}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${ue}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Be}; background-clip: padding-box; color: ${ue}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${D}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Lt}; color: ${wt}; }
.oc-sdk-option-check { color: ${V}; }
.oc-sdk-option[data-destructive="true"] { color: ${Gt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${R(h("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${A}; }
.oc-sdk-popup-empty { color: ${A}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${ne}; border-radius: 4px; color: ${V}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${R(V,60,ne)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${ne}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${q}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Q}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${qo} }
.oc-sdk-check-desc { color: ${A}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${R(V,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${A}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${V}; }
.oc-sdk-tab[aria-selected="true"] { color: ${wt}; background: ${Lt}; border-color: ${ne}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${ue}; background: var(--oc-sdk-raised-bg); ${Xt} }
.oc-sdk-tab-count { color: ${A}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${R(V,6)}; color: ${A}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${R("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${D}; }
.oc-sdk-row[aria-selected="true"] { background: ${Lt}; color: ${wt}; }
.oc-sdk-row-lead { font-family: ${Dt}; color: ${A}; }
.oc-sdk-row-sub { color: ${A}; }
.oc-sdk-row-meta { color: ${A}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${A}; }

.oc-sdk-empty-body { color: ${A}; }

.oc-sdk-spinner { color: ${A}; }
.oc-sdk-spinner-ring { border-color: ${ne}; border-top-color: ${Q}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${R("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${A}; }

.oc-sdk-separator { color: ${A}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${R(ne,40)}; }

.oc-sdk-progress-label { color: ${A}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${R(V,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Q}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${h("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${h("success-text","inherit")}; }

.oc-sdk-text a { color: ${Pt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${R(ne,60)}; }
`,P=`
${at}
${Pr}
${tr}`;var Je="~/.config/opencode/snippet",or=["~/.config/opencode/command","~/.config/opencode/commands"],Xr=["command","commands",".opencode/command",".opencode/commands"],Fr=".openchamber/project.json",Vr=30,Br=100,rr=40,Ye=16000,Bt=(e)=>e.length<=rr?e:`${e.slice(0,rr-1)}…`;var sr=(e)=>`hsl(${(e*137.508%360).toFixed(1)} 70% 45%)`,Wt=(e)=>[...e].sort((r,n)=>r.label.localeCompare(n.label,"en",{numeric:!0})),Kt=(e)=>{let r=e.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);if(!r)return null;let n=r[1].split(`
`).find((s)=>/^\s*description\s*:/.test(s));if(!n)return null;return n.replace(/^\s*description\s*:\s*/,"").replace(/^["']|["']$/g,"").trim()||null},ir=(e)=>e.replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n?/,"").trim(),jt=(e)=>{let r=e.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);if(!r)return[];let n=r[1].split(`
`).find((E)=>/^\s*stacks?\s*:/.test(E));if(!n)return[];let s=n.replace(/^\s*stacks?\s*:\s*/,"").replace(/^["']|["']$/g,"").trim();if(!s)return[];let a=s.replace(/^\[|\]$/g,""),T=new Set;for(let E of a.split(",")){let x=E.replace(/^["']|["']$/g,"").trim().toLowerCase();if(x)T.add(x)}return[...T]},Jt=(e,r)=>{let n=r.trim().toLowerCase();if(!n)return e;return e.filter((s)=>!s.stacks||s.stacks.length===0||s.stacks.includes(n))},ar=(e)=>[...new Set(e.flatMap((r)=>r.stacks??[]))].sort((r,n)=>r.localeCompare(n,"en")),cr=(e)=>{if(e.length<4||e.length>255)return!1;if(!e.endsWith(".md"))return!1;if(e.includes("/")||e.includes("\\")||e.includes("\x00"))return!1;return!0},nr=async(e,r)=>{try{let{entries:n}=await e.listDir(r);return n.filter((s)=>s.kind==="file"&&cr(s.name)).map((s)=>s.name)}catch{return[]}},zt=async(e,r)=>{try{let{content:n}=await e.readFile(r);return n}catch{return null}},Kr=(e,r,n=[])=>{let s=[...new Set(n.map((T)=>T.trim().toLowerCase()).filter(Boolean))],a=s.length?`stack: ${s.join(", ")}
`:"";return`---
description: "${e.replace(/"/g,"").trim()}"
${a}---
${r.trim()}
`},dr=async(e,r,n,s,a,T="")=>{let E=r.trim(),x=n.trim();if(!E)return s("Name the button first",!0),!1;if(!x)return s("Snippet text is empty",!0),!1;if(x.length>Ye)return s(`Snippet too long (max ${Ye} chars)`,!0),!1;let g=E.endsWith(".md")?E:`${E}.md`;if(!cr(g))return s("Bad name: avoid / and \\",!0),!1;let v=a??`${Je}/${g}`;if(!a)try{if((await e.stat(v)).kind!=="missing")return s("A snippet with this name already exists",!0),!1}catch{}let U=[...new Set(T.split(",").map((C)=>C.trim().toLowerCase()).filter(Boolean))];try{await e.writeFile(v,Kr(E,x,U))}catch(C){if(!Er(C))return s("Request failed"),console.debug(C),!1;return s(`Save failed: ${C.code}`,!0),!1}return!0},lr=async(e,r)=>{let n=await zt(e,r);if(n===null)return null;let s=ir(n);if(!s)return null;let a=r.split("/").pop()?.replace(/\.md$/,"")??r;return{label:Kt(n)??a,body:s,stacks:jt(n)}},pr=async(e,r)=>{let n=[],s=[],a=new Set,T=0,E=new Map;for(let N of await nr(e,Je)){let M=await zt(e,`${Je}/${N}`);if(M===null)continue;let O=ir(M);if(!O)continue;if(O.length>Ye){T+=1;continue}let L=N.replace(/\.md$/,""),W=Bt(Kt(M)??L),j=`snip:${O}`;if(a.has(j))continue;a.add(j),n.push({label:W,text:O,file:`${Je}/${N}`,stacks:jt(M)}),E.set(L,W)}let x=r?[...or,...Xr]:[...or];for(let N of x)for(let M of await nr(e,N)){let O=await zt(e,`${N}/${M}`);if(O===null)continue;let L=M.replace(/\.md$/,""),W=Bt(Kt(O)??L);E.set(L,W);let j=`cmd:/${L}`;if(a.has(j))continue;a.add(j),s.push({label:W,text:`/${L}`,stacks:jt(O)})}if(r)try{let{content:N}=await e.readFile(Fr),M=JSON.parse(N);if(Array.isArray(M.draftStarters))for(let O of M.draftStarters.slice(0,Vr)){if(typeof O?.name!=="string"||!O.name)continue;if(`/${O.name}`.length>Ye){T+=1;continue}let L=`cmd:/${O.name}`;if(a.has(L))continue;a.add(L),s.unshift({label:Bt(E.get(O.name)??O.name),text:`/${O.name}`,stacks:[]})}}catch{}let g=new Set(n),v=Wt([...n,...s]),U=v.slice(0,Br);T+=v.length-U.length;let C={snippets:U.filter((N)=>g.has(N)),commands:U.filter((N)=>!g.has(N))},te=C.snippets.length+C.commands.length===0?"No shortcuts: put snippets in ~/.config/opencode/snippet/*.md, commands in command/ or draftStarters":"From opencode snippets/commands and repo draftStarters; manage them where they live";return{...C,hint:te,skipped:T}},ur=async(e,r,n,s,a=!0)=>{let T=async()=>{try{return await e.compose({text:r,mode:"replace"}),!0}catch{try{return await e.prompt({text:r}),!0}catch{return!1}}};if(!a){n(await T()?"Filled into input, not sent":"Open or create a session first");return}try{let E=await e.prompt({text:r,send:!0});if(E.sent==="sent"){n("Sent to session");return}n(await T()?`Not sent directly (${E.sent}), filled into input`:"Open or create a session first")}catch(E){if(!Er(E)){n("Request failed"),console.debug(E);return}if(E.code==="NO_SESSION"||E.code==="SESSION_BUSY"){if(await T())n(E.code==="NO_SESSION"?"Filled into input, not sent (no session yet)":"Session busy — filled into input for later");else n("Open or create a session first");return}n(`${E.code}`)}},Er=(e)=>e instanceof d;var ee=Nt(),Sr="oc-shortcuts-autosend",jr=30000,et=document.querySelector("#root");if(!et)throw Error("Missing #root");et.innerHTML=`<style>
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
<div class="res" id="out"></div>`;var Se=document.querySelector("#g"),Qe=document.querySelector("#chips"),qe=document.querySelector("#out"),zr=document.querySelector("#t"),xe=document.querySelector("#b-refresh"),Tr=document.querySelector("#b-add"),Wr=document.querySelector("#f"),ge=document.querySelector("#f-name"),Ze=document.querySelector("#f-stack"),Qt=document.querySelector("#f-body"),Yt=document.querySelector("#f-save"),Jr=document.querySelector("#f-cancel"),qt=document.querySelector("#b-edit"),Zt=document.querySelector("#autosend"),Yr=document.querySelector("#modehint"),Qr=()=>{try{return localStorage.getItem(Sr)!=="0"}catch{return!0}},qr=(e)=>{try{localStorage.setItem(Sr,e?"1":"0")}catch{}},oe=Qr(),eo=(e)=>`oc-shortcuts-stack:${e??"global"}`,fr=(e)=>{try{return localStorage.getItem(eo(e))??""}catch{return""}},Zr=(e,r)=>{try{if(r)localStorage.setItem(eo(e),r);else localStorage.removeItem(eo(e))}catch{}},G="",_r="",to=0,_e=!1,tt=null,K=null,ot=!1,en=()=>new Date().toTimeString().slice(0,8),B=(e,r="")=>{let n=r===!0?"bad":r===!1?"":r;qe.textContent=e,qe.title=e,qe.classList.toggle("bad",n==="bad"),qe.classList.toggle("ok",n==="ok"),Te()},Te=()=>{let e=Math.ceil(et.getBoundingClientRect().height);ee.setHeight(e).catch(()=>{return})},tn=(e)=>{if(Qe.innerHTML="",e.length===0){Qe.hidden=!0;return}Qe.hidden=!1;let r=(n,s)=>{let a=document.createElement("button");return a.className="ref",a.textContent=s,a.title=n?`Show only “${n}” buttons`:"Show all buttons",a.setAttribute("aria-pressed",String(G===n)),a.onclick=()=>{G=n,Zr(K,G),B(G?`Filter: ${G}`:"Filter: all",G?"ok":""),fe(K,!0)},a};Qe.append(r("","All"),...e.map((n)=>r(n,n)))},fe=async(e,r=!1)=>{let n=await pr(ee,e),s=JSON.stringify([n.snippets,n.commands,n.skipped,G]);if(!r&&s===_r)return;_r=s,to=n.skipped;let a=ar([...n.snippets,...n.commands]);if(G&&!a.includes(G))G="";tn(a);let T=Jt(n.snippets,G),E=Jt(n.commands,G);if(Se.innerHTML="",Wt([...E,...T]).forEach((g,v)=>{let U=document.createElement("button"),C=sr(v);U.style.borderColor=C,U.style.background=`color-mix(in srgb, ${C} 16%, transparent)`,U.textContent=g.label,U.title=g.text.length>200?g.text.slice(0,200):g.text,U.onclick=()=>void(_e?rn(g):ur(ee,g.text,(re)=>B(re),ot,oe)),Se.appendChild(U)}),Se.children.length===0)Se.innerHTML='<span class="mut">No shortcuts</span>';zr.textContent=`Updated ${en()} · ${T.length} snippets + ${E.length} commands`+(n.skipped?`, skipped ${n.skipped}`:""),Te()};async function on(){if(xe.disabled)return;xe.disabled=!0,B("Reloading…");try{await fe(K,!0);let e=Se.children.length,r=e===1&&Se.querySelector(".mut")?0:e;B(`Reloaded: ${r} shortcuts`+(to?`, skipped ${to}`:""))}catch(e){B(`Reload failed: ${e.message?.slice(0,40)??"unknown error"}`,"bad")}finally{xe.disabled=!1,Te()}}xe.onclick=()=>void on();var be=(e)=>{if(Wr.hidden=!e,Tr.hidden=e,qt.hidden=e,!e)tt=null;else ge.focus();Te()};async function rn(e){if(!e.file){B("Only snippets can be edited here");return}B("Loading…");let r=await lr(ee,e.file).catch(()=>null);if(!r){B("Load failed",!0);return}tt=e.file,ge.value=r.label,Ze.value=r.stacks.join(", "),Qt.value=r.body,be(!0)}qt.onclick=()=>{_e=!_e,qt.setAttribute("aria-pressed",String(_e)),tt=null,be(!1),B(_e?"Edit mode: click a snippet to edit it":"Edit mode off",_e?"ok":""),fe(K,!0)};Tr.onclick=()=>{Ze.value=G,be(!0)};Jr.onclick=()=>be(!1);Yt.onclick=()=>void(async()=>{Yt.disabled=!0;try{if(!await dr(ee,ge.value,Qt.value,(n,s)=>B(n,!!s),tt??void 0,Ze.value))return;let r=ge.value.trim();ge.value="",Ze.value="",Qt.value="",be(!1),await fe(K,!0),B(`Saved: ${r}`)}finally{Yt.disabled=!1,Te()}})();var mr=()=>{Zt.classList.toggle("on",oe),Zt.setAttribute("aria-checked",String(oe)),Yr.textContent=oe?"On: click sends":"Off: fill only"};Zt.onclick=()=>{oe=!oe,qr(oe),mr(),B(oe?"Auto-send on":"Auto-send off, fill only")};mr();new ResizeObserver(()=>Te()).observe(et);var hr=(e,r=!1)=>{fe(e,r).catch((n)=>B(`Load failed: ${n.message?.slice(0,60)??n}`,!0))};setInterval(()=>{if(!document.hidden)fe(K)},jr);ee.onReady((e)=>{Mt(e,document.documentElement),K=e.directory??null,ot=!!e.session,G=fr(K),xe.hidden=!1,hr(K)});ee.onDirectory((e)=>{K=e,G=fr(K),hr(K)});ee.onSession((e)=>{ot=!!e});ee.onSessionLifecycle((e)=>{if(e.phase==="started")ot=!0});})();
