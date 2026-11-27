(()=>{var _="openchamber.sdk",E=1;var Ye=`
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
`;function Zt(e){let r=e.documentElement;if(r.hasAttribute("data-oc-scrollbar-activity"))return;r.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(S)=>{let p=S.target===e?r:S.target;if(!(p instanceof Element))return;if(!p.hasAttribute("data-oc-scrolling"))p.setAttribute("data-oc-scrolling","");let u=n.get(p);if(u!==void 0)clearTimeout(u);n.set(p,setTimeout(()=>{n.delete(p),p.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var sr=`(${Zt.toString()})(document);`;var Qe=128,Ze=65536;var xe=128;var ge=65536;var oo=/^[a-z][a-z0-9-]{0,39}$/;var qt=(e)=>Object(e)===e&&!Array.isArray(e),qe=(e,r)=>Object.keys(e).every((n)=>r.includes(n)),eo=(e)=>String(e)===e&&e.length>=1&&e.length<=60,to=(e)=>String(e)===e&&e.length>=1&&e.length<=80,ro=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let r=new Set;for(let n of e){if(!qt(n)||!oo.test(n.id)||!eo(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(r.has(n.id))return!1;if(r.add(n.id),n.kind==="button"){if(!qe(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!qe(n,["kind","id","label","value","options","disabled"]))return!1;if(!to(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let S=new Set;for(let p of n.options){if(!qt(p)||!qe(p,["value","label"])||!to(p.value)||!eo(p.label)||S.has(p.value))return!1;S.add(p.value)}if(!S.has(n.value))return!1}return!0};var no=["{id}","{segment}","{segments+}"];var zr=new Set(no);var so=["turn-finished","turn-failed","permission-asked","question-asked"];var Jr=new Set(so);var be=20000000,ke=256;var et=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,io=(e,r)=>{if(e.path!==r.path||e.readOnly!==r.readOnly)return!1;if(e.encoding==="text"||r.encoding==="text")return e.encoding==="text"&&r.encoding==="text"&&e.content===r.content;if(e.bytes.byteLength!==r.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==r.bytes[n])return!1;return!0};var ao=/^[A-Za-z0-9_-]{1,80}$/;var co=["left","right","top","bottom"];var lo=(e,r=0,n={remaining:16000})=>{if(--n.remaining<0||r>=32)return!1;if(e===null)return!0;let S=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let p of S)if(!lo(p,r+1,n))return!1;return!0},tt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((r)=>/^(0|[1-9]\d*)$/.test(r)&&Number(r)<e.length)&&e.every(tt);if(Object(e)===e){let r=Object.getPrototypeOf(e);return(r===null||r===Object.prototype)&&Object.values(e).every(tt)}return String(e)===e||Number.isFinite(e)},ot=(e)=>{try{if(String(e.id)!==e.id||!ao.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!co.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!lo(e.data)||!tt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var uo=["file","directory","other","missing"],nt=(e)=>Boolean(e&&"sessionId"in e),st=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var _o=/^[0-9a-f]{7,64}$/i,it=(e)=>_o.test(e),Ie=500,ye=32000,Eo=16000,So=128,To=200,fo=2000,Oo=16000,mo=80,ho=200,Ao=16000;var Ro=2000;var at=20000,Ue=1024,Ce=2000000;var ve=64000,Ne=8000,ct=4000;var dt=960000;var xo=999,go=1e4,Oe=500,bo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],ko=["stopped","starting","ready","failed"],ar=new Set(bo),Io=(e)=>ar.has(e),yo=(e)=>e&&Io(e)?e:"HOST_REJECTED",ie=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(ie);if(Object(e)===e)return Object.values(e).every(ie);return!1},Uo=(e)=>ie(e)&&JSON.stringify(e).length<=Ao,po=(e)=>e?.trim().slice(0,ho)??"",ae=(e)=>{let r=e.id.trim().slice(0,So),n=e.title.trim().slice(0,To),S=e.url.trim().slice(0,fo),p=e.text?.trim().slice(0,Oo),u=e.author?.trim().slice(0,mo),I=e.kind==="pull"?"pull":"issue",x={providerId:e.providerId.trim(),id:r,title:n||r,url:S,kind:I};if(p)x.text=p;if(u)x.author=u;if(I==="pull"){let M=po(e.branches?.head),G=po(e.branches?.base);if(M&&G)x.branches={head:M,base:G}}if(Uo(e.data))x.data=e.data;return x},lt=(e)=>{let r=ae(e);if(e.projectId)r.projectId=e.projectId;if(e.navigation)r.navigation=e.navigation;if(e.worktree)r.worktree=e.worktree;return r},pt=(e)=>{let r={text:e.text.trim().slice(0,Eo)};if(e.send)r.send=!0;return r},ut=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(xo,Math.max(0,Math.round(e)))},_t=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(go,Math.max(0,Math.ceil(e)))};var ce=(e)=>e.length>0&&e.length<=Ue&&!e.includes("\x00")&&!e.includes("\\");var Me=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Ro)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},cr=new Set(ko),Et=(e)=>Boolean(e&&"status"in e&&cr.has(String(e.status))&&!("body"in e)),Le=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),St=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Tt=(e)=>Boolean(e&&"written"in e&&e.written===!0),ft=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),dr=new Set(uo),Ot=(e)=>Boolean(e&&"kind"in e&&"size"in e&&dr.has(String(e.kind))&&Number.isFinite(e.size)),mt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),lr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late"]),pr=(e)=>Object(e)===e?e:null,rt=(e)=>String(e)===e&&e.length>0,ur=(e)=>{if(!rt(e.id))return null;if(e.ok===!0){let r={channel:_,v:E,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)r.payload=e.payload;return r}if(e.ok===!1&&rt(e.error))return{channel:_,v:E,type:"result",id:e.id,ok:!1,error:e.error,code:yo(rt(e.code)?e.code:void 0)};return null},ht=(e)=>{let r=pr(e);if(!r||r.channel!==_||r.v!==E)return null;if(r.type==="result")return ur(r);if(!lr.has(String(r.type))||Object(r.payload)!==r.payload)return null;return r};var Co=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),_r=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class a extends Error{code;constructor(e,r){super(r);this.name="HostRequestError",this.code=e}}var vo=()=>Promise.reject(new a("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),we=()=>Promise.reject(new a("BAD_PATH",`File path must be 1 to ${Ue} characters without NUL or backslash.`)),Pe=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new a("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},l=(e)=>(e.value+=1,`oc-${e.value}`),At=(e={})=>{let r=e.target??("window"in globalThis?window:null);if(!r)throw new a("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===r.parent),S=e.requestTimeoutMs??at,p=new Set,u=new Set,I=new Set,x=new Set,M=new Set,G=new Set,K=new Set,Y=new Set,Ee=new Set,Q=new Set,y=[],U=null,A=null,C=new Set,V=new Set,X=null,Se=null,je=!1,re=new Map,ne=new Map,se=new Map,B=!1,d={value:0},c=null,j=null,Te=!1,fe=!1,Xt=null,$t=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},D=(t)=>{r.parent.postMessage(t,"*")},Ft=()=>{if(B||r.parent===r||Q.size===0||c?.features?.lateGenerateResults!==!0)return;D({channel:_,v:E,type:"generate-late-listen"})},R=(t,o)=>{for(let s of t)try{s(o)}catch(i){console.error(i)}},Vt=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let o=ht(t.data);if(!o)return;if(o.type==="workspace"){let i=ne.get(o.payload.subscriptionId);if(i)R([i],o.payload.snapshot);return}if(o.type==="shells"){let i=se.get(o.payload.subscriptionId);if(i)R([i],o.payload.snapshot);return}if(o.type==="ready"){if(c=o.payload,j=$t(o.payload.session),R(p,o.payload),R(u,o.payload.directory),R(I,o.payload.session),j)R(x,j);R(M,o.payload.connection),R(G,o.payload.settings),R(K,o.payload.item),Ft();return}if(o.type==="generate-late"){if(Q.size===0)y.push(o.payload);else R(Q,o.payload);return}if(o.type==="directory"){if(c)c={...c,directory:o.payload.directory};R(u,o.payload.directory);return}if(o.type==="session"){if(c)c={...c,session:o.payload.session};if(!o.payload.session)j=null;else if(j?.sessionId!==o.payload.session.id)j=$t(o.payload.session);R(I,o.payload.session);return}if(o.type==="session-lifecycle"){j=o.payload,R(x,o.payload);return}if(o.type==="connection"){if(c)c={...c,connection:o.payload.connection};R(M,o.payload.connection);return}if(o.type==="settings"){if(c)c={...c,settings:o.payload.settings};R(G,o.payload.settings);return}if(o.type==="item"){if(c)c={...c,item:o.payload.item};R(K,o.payload.item);return}if(o.type==="status-control-event"){R(Y,o.payload);return}if(o.type==="popover-closed"){R(Ee,o.payload);return}if(o.type==="action"){let i=(T)=>{if(!B)D({channel:_,v:E,type:"action-result",id:o.id,payload:T})},f=A;if(!f){i({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>f(o.payload)).then(()=>i({ok:!0}),(T)=>{let k=(T instanceof Error?T.message:String(T)).trim();i({ok:!1,error:(k||"Action failed.").slice(0,Oe)})});return}if(o.type==="file-open"){let i=o.payload;if(Se&&io(Se,i))return;Se=i,R(C,o.payload);return}if(o.type==="file-saved"){R(V,o.payload.version);return}if(o.type==="file-snapshot"){let i=(k)=>{if(!B)D({channel:_,v:E,type:"file-snapshot-result",id:o.id,payload:k})},f=(k)=>i({error:(k.trim()||"Could not read the edited file.").slice(0,Oe)}),T=X;if(!T){f("This extension does not edit files.");return}Promise.resolve().then(()=>T(o.payload.purpose)).then((k)=>{if(et(k)>be){f(`The file is over ${be} ${"bytes"in k?"bytes":"characters"}.`);return}if(k.version.length>ke){f(`The snapshot version is over ${ke} characters.`);return}i({snapshot:"bytes"in k?{bytes:k.bytes,version:k.version}:{content:k.content,version:k.version}})},(k)=>f(k instanceof Error?k.message:String(k)));return}if(o.type==="resolve"){let i=(T)=>{D({channel:_,v:E,type:"resolve-result",id:o.id,payload:T})},f=U;if(!f){i({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>f(o.payload)).then((T)=>i({item:T?ae(T):null}),(T)=>{let k=(T instanceof Error?T.message:String(T)).trim();i({error:(k||"Command failed.").slice(0,Oe)})});return}let s=re.get(o.id);if(!s)return;if(clearTimeout(s.timer),re.delete(o.id),o.ok){s.resolve(o.payload);return}s.reject(new a(o.code,o.error))};r.addEventListener("message",Vt),D({channel:_,v:E,type:"hello"});let v=(t,o=S)=>{if(B||r.parent===r)return Promise.reject(new a("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((s,i)=>{let f=setTimeout(()=>{re.delete(t.id),i(new a("HOST_TIMEOUT","Host did not answer in time."))},o);re.set(t.id,{resolve:s,reject:i,timer:f}),D(t)})},g=(t)=>v(t).then(()=>{return}),b={channel:_,v:E},ze=(t)=>{if(!B&&r.parent!==r)D(t)},Bt=()=>ze({...b,type:"file-save"}),Kt=(t)=>{if(!Co(t)||!_r(t))return;t.preventDefault(),Bt()},jt=(t)=>{if(!Co(t)||t.key!=="Escape"||c?.surface!=="popover"||!c.popover)return;t.preventDefault(),Yt(c.popover.id,"escape").catch(()=>{return})},he=()=>{let t=c?.surface==="popover"?c.popover:void 0;if(!t)return;let o=Te||fe;if(Xt===o)return;Xt=o,Qt(t.id,o).catch(()=>{return})},Ae=()=>{if(c?.surface!=="popover"||Te)return;Te=!0,he()},zt=(t)=>{if(c?.surface!=="popover"||t.relatedTarget!==null||!Te)return;Te=!1,he()},Wt=()=>{if(c?.surface!=="popover"||fe)return;fe=!0,he()},Jt=()=>{if(c?.surface!=="popover"||!fe)return;fe=!1,he()},F=(t,o=1024)=>{if(!t.trim()||t.length>o)throw new a("HOST_REJECTED",`Identity must contain 1 to ${o} characters.`)},We=async(t)=>{if(t.kind!=="projects")F(t.projectId);let o=await v({...b,type:"workspace-read",id:l(d),payload:t});if(!o||!("kind"in o)||!("state"in o)||o.kind!==t.kind)throw new a("HOST_REJECTED","Host did not return workspace data.");return o},Je=async(t,o)=>{if(t.kind!=="projects")F(t.projectId);let s=l(d);ne.set(s,o);try{await g({...b,type:"workspace-subscribe",id:l(d),payload:{subscriptionId:s,query:t}})}catch(i){if(ne.delete(s),!B)D({...b,type:"workspace-unsubscribe",id:l(d),payload:{subscriptionId:s}});throw i}return()=>{if(!ne.delete(s)||B)return;D({...b,type:"workspace-unsubscribe",id:l(d),payload:{subscriptionId:s}})}},nr=async(t,o)=>{if(t.kind==="session")F(t.sessionId);if(t.kind==="project")F(t.projectId);let s=l(d);se.set(s,o);try{await g({...b,type:"shells-subscribe",id:l(d),payload:{subscriptionId:s,scope:t}})}catch(i){if(se.delete(s),!B)D({...b,type:"shells-unsubscribe",id:l(d),payload:{subscriptionId:s}});throw i}return()=>{if(!se.delete(s)||B)return;D({...b,type:"shells-unsubscribe",id:l(d),payload:{subscriptionId:s}})}},Re=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>Qe))throw new a("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!ie(t.value))throw new a("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>Ze)throw new a("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&c?.features?.deviceStorage!==!0)throw new a("UNSUPPORTED","This host does not support device storage.");let o=await v({...b,type:"storage",id:l(d),payload:t});if(!o||!("storage"in o)||o.op!==t.op)throw new a("HOST_REJECTED","Host did not return storage data.");return o},Yt=(t,o)=>c?.features?.popovers!==!0&&!(c?.surface==="popover"&&c.popover?.id===t)?Promise.reject(new a("UNSUPPORTED","This host does not support popovers.")):g({...b,type:"popover-close",id:l(d),payload:o?{id:t,reason:o}:{id:t}}),Qt=(t,o)=>c?.features?.popovers!==!0&&!(c?.surface==="popover"&&c.popover?.id===t)?Promise.reject(new a("UNSUPPORTED","This host does not support popovers.")):g({...b,type:"popover-anchor",id:l(d),payload:{id:t,active:o}});return r.addEventListener("keydown",jt,!0),r.addEventListener("pointerover",Ae),r.addEventListener("pointermove",Ae),r.addEventListener("pointerout",zt),r.addEventListener("focus",Wt),r.addEventListener("blur",Jt),{onAction:(t)=>(A=t,()=>{if(A===t)A=null}),listProjects:async()=>{let t=await We({kind:"projects"});if(t.kind!=="projects")throw new a("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let o=await We({kind:"worktrees",projectId:t});if(o.kind!=="worktrees")throw new a("HOST_REJECTED","Expected worktrees.");return o},listSessions:async(t)=>{let o=await We({kind:"sessions",projectId:t});if(o.kind!=="sessions")throw new a("HOST_REJECTED","Expected sessions.");return o},onProjects:(t)=>Je({kind:"projects"},(o)=>{if(o.kind==="projects")t(o)}),onWorktrees:(t,o)=>Je({kind:"worktrees",projectId:t},(s)=>{if(s.kind==="worktrees")o(s)}),onSessions:(t,o)=>Je({kind:"sessions",projectId:t},(s)=>{if(s.kind==="sessions")o(s)}),onRunningShells:(t,o)=>nr(t,o),readShellOutput:async(t,o)=>{F(t,xe);let s=o?.cursor;if(s!==void 0&&(!Number.isInteger(s)||s<0))throw new a("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let i=o?.tailBytes;if(i!==void 0&&(!Number.isInteger(i)||i<1||i>ge))throw new a("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${ge}.`);let T=await v({...b,type:"shell-output",id:l(d),payload:{shellId:t,cursor:s,tailBytes:i}});if(!T||typeof T.output!=="string"||!Number.isFinite(T.cursor))throw new a("HOST_REJECTED","Host did not return shell output.");return T},stopShell:async(t)=>{if(F(t,xe),(await v({...b,type:"shell-stop",id:l(d),payload:{shellId:t}}))?.stopped!==!0)throw new a("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{F(t),await g({...b,type:"open-session",id:l(d),payload:{sessionId:t}})},storage:{get:async(t,o)=>{let s=Pe(o),i={op:"get",key:t};if(s)i.scope=s;let f=await Re(i);return f.op==="get"&&f.found?f.value:void 0},set:async(t,o,s)=>{let i=Pe(s),f={op:"set",key:t,value:o};if(i)f.scope=i;await Re(f)},delete:async(t,o)=>{let s=Pe(o),i={op:"delete",key:t};if(s)i.scope=s;await Re(i)},keys:async(t)=>{let o=Pe(t),s={op:"keys"};if(o)s.scope=o;let i=await Re(s);if(i.op!=="keys")throw new a("HOST_REJECTED","Expected storage keys.");return i.keys}},onReady:(t)=>{if(p.add(t),c)t(c);return()=>{p.delete(t)}},onDirectory:(t)=>{if(u.add(t),c)t(c.directory);return()=>{u.delete(t)}},onSession:(t)=>{if(I.add(t),c)t(c.session);return()=>{I.delete(t)}},onSessionLifecycle:(t)=>{if(x.add(t),j)t(j);return()=>{x.delete(t)}},onConnection:(t)=>{if(M.add(t),c)t(c.connection);return()=>{M.delete(t)}},onSettings:(t)=>{if(G.add(t),c)t(c.settings);return()=>{G.delete(t)}},onItem:(t)=>{if(K.add(t),c)t(c.item);return()=>{K.delete(t)}},onStatusControl:(t)=>(Y.add(t),()=>{Y.delete(t)}),onPopoverClosed:(t)=>(Ee.add(t),()=>{Ee.delete(t)}),setStatusControls:(t)=>{if(c?.features?.statusControls!==!0)return Promise.reject(new a("UNSUPPORTED","This host does not support status controls."));if(!ro(t))return Promise.reject(new a("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return g({...b,type:"status-controls",id:l(d),payload:{controls:t}})},openPopover:(t)=>{if(c?.features?.popovers!==!0)return Promise.reject(new a("UNSUPPORTED","This host does not support popovers."));if(!ot(t))return Promise.reject(new a("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return g({...b,type:"popover-open",id:l(d),payload:t})},closePopover:Yt,setPopoverAnchorActive:Qt,onResolve:(t)=>(U=t,()=>{if(U===t)U=null}),toast:(t)=>{let o=t.message.trim();if(!o||o.length>Ie)return Promise.reject(new a("HOST_REJECTED",`Toast message must contain 1 to ${Ie} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>ye))return Promise.reject(new a("HOST_REJECTED",`Toast copy text must contain 1 to ${ye} characters.`));return g({channel:_,v:E,type:"toast",id:l(d),payload:{...t,message:o}})},openUrl:(t)=>g({channel:_,v:E,type:"open-url",id:l(d),payload:{url:t}}),openCommit:(t)=>it(t)?g({channel:_,v:E,type:"open-commit",id:l(d),payload:{sha:t}}):Promise.reject(new a("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),openSurface:(t)=>g({channel:_,v:E,type:"open-surface",id:l(d),payload:{surfaceId:t}}),writeClipboard:(t)=>g({channel:_,v:E,type:"clipboard-write",id:l(d),payload:{text:t}}),compose:(t)=>g({channel:_,v:E,type:"compose",id:l(d),payload:t}),attach:(t)=>g({channel:_,v:E,type:"attach",id:l(d),payload:ae(t)}),startSession:async(t)=>{if(t.projectId!==void 0)F(t.projectId);let o=t.worktree;if(o&&o!==!0)if(o.kind==="existing")F(o.directory);else{if(o.name!==void 0)F(o.name,200);if(o.baseBranch!==void 0)F(o.baseBranch,200)}let s=await v({channel:_,v:E,type:"start-session",id:l(d),payload:lt(t)},e.requestTimeoutMs??180000);if(!nt(s))throw new a("HOST_REJECTED","Host did not return a session.");return s},prompt:(t)=>v({channel:_,v:E,type:"prompt",id:l(d),payload:pt(t)}).then((o)=>{if(!st(o))throw new a("HOST_REJECTED","Host did not return a prompt result.");return o}),sessionLink:(t)=>g({channel:_,v:E,type:"session-link",id:l(d),payload:ae(t)}),close:()=>g({channel:_,v:E,type:"close",id:l(d)}),oauthStart:()=>g({channel:_,v:E,type:"oauth-start",id:l(d)}),oauthDisconnect:()=>g({channel:_,v:E,type:"oauth-disconnect",id:l(d)}),request:(t)=>(Me(t.path)?v({channel:_,v:E,type:"request",id:l(d),payload:t}):vo()).then((o)=>{if(!Le(o))throw new a("HOST_REJECTED","Host request result was empty.");return o}),serviceRequest:(t)=>(Me(t.path)?v({channel:_,v:E,type:"service-request",id:l(d),payload:t}):vo()).then((o)=>{if(!Le(o))throw new a("HOST_REJECTED","Host service request result was empty.");return o}),serviceStatus:()=>v({channel:_,v:E,type:"service-status",id:l(d)}).then((t)=>{if(!Et(t))throw new a("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(ce(t)?v({channel:_,v:E,type:"file-read",id:l(d),payload:{path:t}}):we()).then((o)=>{if(!St(o))throw new a("HOST_REJECTED","Host did not return file content.");return o}),writeFile:(t,o)=>{if(!ce(t))return we();if(o.length>Ce)return Promise.reject(new a("FILE_TOO_LARGE",`Content is over ${Ce} characters.`));return v({channel:_,v:E,type:"file-write",id:l(d),payload:{path:t,content:o}}).then((s)=>{if(!Tt(s))throw new a("HOST_REJECTED","Host did not confirm the write.");return s})},listDir:(t)=>(ce(t)?v({channel:_,v:E,type:"file-list",id:l(d),payload:{path:t}}):we()).then((o)=>{if(!ft(o))throw new a("HOST_REJECTED","Host did not return directory entries.");return o}),stat:(t)=>(ce(t)?v({channel:_,v:E,type:"file-stat",id:l(d),payload:{path:t}}):we()).then((o)=>{if(!Ot(o))throw new a("HOST_REJECTED","Host did not return file status.");return o}),generate:(t)=>{let o=t.prompt.trim(),s=t.system?.trim();if(o.length===0||o.length>ve)return Promise.reject(new a("HOST_REJECTED",`Prompt must be 1 to ${ve} characters.`));if(s!==void 0&&(s.length===0||s.length>Ne))return Promise.reject(new a("HOST_REJECTED",`System prompt must be 1 to ${Ne} characters.`));let i=t.maxOutputTokens===void 0?void 0:Math.min(ct,Math.max(1,Math.floor(t.maxOutputTokens)));if(i!==void 0&&!Number.isFinite(i))return Promise.reject(new a("HOST_REJECTED","maxOutputTokens must be a number."));let f={prompt:o};if(s!==void 0)f.system=s;if(i!==void 0)f.maxOutputTokens=i;return v({channel:_,v:E,type:"generate",id:l(d),payload:f},e.requestTimeoutMs??dt).then((T)=>{if(!mt(T))throw new a("HOST_REJECTED","Host did not return generated text.");return T})},onLateGenerateResult:(t)=>{Q.add(t);for(let o of y.splice(0))R([t],o);return Ft(),()=>{Q.delete(t)}},setBadge:(t)=>g({channel:_,v:E,type:"badge",id:l(d),payload:{count:ut(t)}}),setHeight:(t)=>g({channel:_,v:E,type:"resize",id:l(d),payload:{height:_t(t)}}),onFileOpen:(t)=>{if(C.add(t),!je)je=!0,r.addEventListener("keydown",Kt,!0);if(Se)t(Se);return()=>{C.delete(t)}},onFileSnapshot:(t)=>(X=t,()=>{if(X===t)X=null}),onFileSaved:(t)=>(V.add(t),()=>{V.delete(t)}),reportFileChange:(t)=>ze({...b,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Bt,reportFileUnsupported:()=>ze({...b,type:"file-unsupported"}),dispose:()=>{for(let t of ne.keys())D({...b,type:"workspace-unsubscribe",id:l(d),payload:{subscriptionId:t}});ne.clear();for(let t of se.keys())D({...b,type:"shells-unsubscribe",id:l(d),payload:{subscriptionId:t}});if(se.clear(),B=!0,U=null,A=null,X=null,C.clear(),V.clear(),je)r.removeEventListener("keydown",Kt,!0);r.removeEventListener("message",Vt),r.removeEventListener("keydown",jt,!0),r.removeEventListener("pointerover",Ae),r.removeEventListener("pointermove",Ae),r.removeEventListener("pointerout",zt),r.removeEventListener("focus",Wt),r.removeEventListener("blur",Jt);for(let t of re.values())clearTimeout(t.timer),t.reject(new a("HOST_UNAVAILABLE","Host client was disposed."));re.clear(),p.clear(),u.clear(),I.clear(),x.clear(),M.clear(),G.clear(),K.clear(),Y.clear(),Ee.clear(),Q.clear(),y.length=0}}};var No=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ln=new Set(No);var Mo=["none","agent","user"];var un=new Set(Mo);var Er=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Sr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Lo=(e,r)=>{r.style.colorScheme=e.mode;for(let[n,S]of Er)r.style.setProperty(n,e.tokens[S]);for(let[n,S,p]of Sr){let u=e.tokens[p]??"";r.style.setProperty(n,u),r.style.setProperty(S,u)}r.style.setProperty("font-family",e.tokens.font),r.style.setProperty("font-size","0.875rem"),r.style.setProperty("line-height","1.45"),r.style.setProperty("color",e.tokens.foreground)},Rt=(e,r)=>{if(Lo(e.theme,r),r.dataset)r.dataset.ocSurface=e.surface,r.dataset.ocTheme=e.theme.mode};var Tr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},O=(e,r)=>`var(--${e}, var(--oc-${Tr[e]}, ${r}))`,W=O("surface-background","transparent"),De=O("surface-elevated","transparent"),de=O("surface-elevated-foreground","inherit"),H=O("surface-foreground","inherit"),m=O("surface-muted-foreground","gray"),fr=O("surface-muted","transparent"),q=O("interactive-border","currentColor"),L=O("interactive-hover","transparent"),ee=O("interactive-active","transparent"),xt=O("interactive-selection","transparent"),gt=O("interactive-selection-foreground","inherit"),z=O("primary","currentColor"),bt=O("primary-text","inherit"),kt=O("error-text","inherit"),Or=O("font-sans","inherit"),It=O("font-mono","monospace"),Do=O("radius","9px"),yt=`calc(${Do} - 2px)`,wo=`calc(${Do} - 4px)`,h=(e,r,n="transparent")=>`color-mix(in srgb, ${e} ${r}%, ${n})`,Po=`background-image: linear-gradient(${L}, ${L});`,Ut=(e,r="0.5px")=>`box-shadow: inset 0 0 0 ${r} ${e}, var(--oc-sdk-field-lift);`,Ct="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Go="box-shadow: var(--oc-sdk-lit);",vt=`inset 0 0.5px 0 0 ${h(H,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,mr=`
:root {
  --oc-sdk-edge: ${h(H,16)};
  --oc-sdk-field-bg: ${De};
  --oc-sdk-raised-bg: ${W};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${h(H,14)};
  --oc-sdk-field-bg: ${h(W,50,De)};
  --oc-sdk-raised-bg: ${De};
  --oc-sdk-field-lift: ${vt};
  --oc-sdk-raised-lift: ${vt};
  --oc-sdk-lit: ${vt};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Ge=(e)=>{let r=O(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${r}; --oc-sdk-tone-text: ${O(`${e}-text`,"inherit")}; }`},hr=`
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
`,Ho=`${mr}
.oc-sdk { color: ${H}; font-family: ${Or}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Po} }
.oc-sdk-mono { font-family: ${It}; }
.oc-sdk-muted { color: ${m}; }
${Ge("success")}${Ge("warning")}${Ge("error")}${Ge("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${z}; --oc-sdk-tone-text: ${bt}; }

.oc-sdk-btn { border-radius: ${yt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${wo}; }
.oc-sdk-btn[data-variant="default"] { color: ${bt}; background: ${h(z,10,W)}; border-color: ${h(z,12)}; ${Go} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${h(z,16,W)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${h(z,22,W)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${fr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${L}, ${L}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ee}, ${ee}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${de}; ${Ct} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${L}, ${L}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ee}, ${ee}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${L}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ee}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${O("status-error","red")}; color: ${kt}; background: ${h("var(--oc-sdk-tone)",7,W)}; border-color: ${h("var(--oc-sdk-tone)",12)}; ${Go} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${h("var(--oc-sdk-tone)",9,W)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${h("var(--oc-sdk-tone)",11,W)}; box-shadow: none; }

.oc-sdk-field-note { color: ${m}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${kt}; }
.oc-sdk-input { border-radius: ${yt}; background: var(--oc-sdk-field-bg); color: ${de}; ${Ut("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${m}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${L}, ${L}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Ut(h(H,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Ut(O("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${It}; }

.oc-sdk-search-icon { color: ${m}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${z}; }
.oc-sdk-search-clear { border-radius: ${wo}; color: ${m}; }
.oc-sdk-search-clear:hover { background: ${L}; color: ${H}; }

.oc-sdk-trigger { border-radius: ${yt}; background: var(--oc-sdk-raised-bg); color: ${de}; ${Ct} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${L}, ${L}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ee}, ${ee}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${m}; }
.oc-sdk-trigger-chevron { color: ${m}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${de}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${De}; background-clip: padding-box; color: ${de}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${L}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${xt}; color: ${gt}; }
.oc-sdk-option-check { color: ${H}; }
.oc-sdk-option[data-destructive="true"] { color: ${kt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${h(O("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${m}; }
.oc-sdk-popup-empty { color: ${m}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${q}; border-radius: 4px; color: ${H}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${h(H,60,q)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${q}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${W}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${z}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(16px); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Po} }
.oc-sdk-check-desc { color: ${m}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${h(H,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${m}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${H}; }
.oc-sdk-tab[aria-selected="true"] { color: ${gt}; background: ${xt}; border-color: ${q}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${de}; background: var(--oc-sdk-raised-bg); ${Ct} }
.oc-sdk-tab-count { color: ${m}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${h(H,6)}; color: ${m}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${h("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${L}; }
.oc-sdk-row[aria-selected="true"] { background: ${xt}; color: ${gt}; }
.oc-sdk-row-lead { font-family: ${It}; color: ${m}; }
.oc-sdk-row-sub { color: ${m}; }
.oc-sdk-row-meta { color: ${m}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${m}; }

.oc-sdk-empty-body { color: ${m}; }

.oc-sdk-spinner { color: ${m}; }
.oc-sdk-spinner-ring { border-color: ${q}; border-top-color: ${z}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${h("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${m}; }

.oc-sdk-separator { color: ${m}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${h(q,40)}; }

.oc-sdk-progress-label { color: ${m}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${h(H,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${z}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${O("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${O("success-text","inherit")}; }

.oc-sdk-text a { color: ${bt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${h(q,60)}; }
`,N=`
${Ye}
${hr}
${Ho}`;var Xo="~/.config/opencode/snippet",$o=["~/.config/opencode/command","~/.config/opencode/commands"],br=["command","commands",".opencode/command",".opencode/commands"],kr=".openchamber/project.json",Ir=30,yr=100,Fo=40,Vo=16000,Mt=(e)=>e.length<=Fo?e:`${e.slice(0,Fo-1)}…`,Bo=["#3b82f6","#8b5cf6","#22c55e","#f59e0b","#ef4444","#06b6d4","#ec4899"],Wo=(e)=>{let r=2166136261,n=new TextEncoder().encode(e);for(let S of n)r^=S,r=Math.imul(r,16777619)>>>0;return Bo[r%Bo.length]},Lt=(e)=>[...e].sort((r,n)=>r.label.localeCompare(n.label,"en",{numeric:!0})),Ko=(e)=>{let r=e.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);if(!r)return null;let n=r[1].split(`
`).find((S)=>/^\s*description\s*:/.test(S));if(!n)return null;return n.replace(/^\s*description\s*:\s*/,"").replace(/^["']|["']$/g,"").trim()||null},Ur=(e)=>e.replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n?/,"").trim(),Cr=(e)=>{if(e.length<4||e.length>255)return!1;if(!e.endsWith(".md"))return!1;if(e.includes("/")||e.includes("\\")||e.includes("\x00"))return!1;return!0},jo=async(e,r)=>{try{let{entries:n}=await e.listDir(r);return n.filter((S)=>S.kind==="file"&&Cr(S.name)).map((S)=>S.name)}catch{return[]}},zo=async(e,r)=>{try{let{content:n}=await e.readFile(r);return n}catch{return null}},Jo=async(e,r)=>{let n=[],S=[],p=new Set,u=0,I=new Map;for(let y of await jo(e,Xo)){let U=await zo(e,`${Xo}/${y}`);if(U===null)continue;let A=Ur(U);if(!A)continue;if(A.length>Vo){u+=1;continue}let C=y.replace(/\.md$/,""),V=Mt(Ko(U)??C),X=`snip:${A}`;if(p.has(X))continue;p.add(X),n.push({label:V,text:A}),I.set(C,V)}let x=r?[...$o,...br]:[...$o];for(let y of x)for(let U of await jo(e,y)){let A=await zo(e,`${y}/${U}`);if(A===null)continue;let C=U.replace(/\.md$/,""),V=Mt(Ko(A)??C);I.set(C,V);let X=`cmd:/${C}`;if(p.has(X))continue;p.add(X),S.push({label:V,text:`/${C}`})}if(r)try{let{content:y}=await e.readFile(kr),U=JSON.parse(y);if(Array.isArray(U.draftStarters))for(let A of U.draftStarters.slice(0,Ir)){if(typeof A?.name!=="string"||!A.name)continue;if(`/${A.name}`.length>Vo){u+=1;continue}let C=`cmd:/${A.name}`;if(p.has(C))continue;p.add(C),S.unshift({label:Mt(I.get(A.name)??A.name),text:`/${A.name}`})}}catch{}let M=new Set(n),G=Lt([...n,...S]),K=G.slice(0,yr);u+=G.length-K.length;let Y={snippets:K.filter((y)=>M.has(y)),commands:K.filter((y)=>!M.has(y))},Q=Y.snippets.length+Y.commands.length===0?"No shortcuts: put snippets in ~/.config/opencode/snippet/*.md, commands in command/ or draftStarters":"From opencode snippets/commands and repo draftStarters; manage them where they live";return{...Y,hint:Q,skipped:u}},Yo=async(e,r,n,S,p=!0)=>{if(S===!1){n("Open or create a session first");return}if(!p){try{await e.prompt({text:r}),n("Filled into input, not sent")}catch(u){if(n(vr(u)?"Open or create a session first":Ve(u)?`Request failed: ${u.code}`:"Request failed"),!Ve(u))console.debug(u)}return}try{let u=await e.prompt({text:r,send:!0});if(u.sent==="sent"){n("Sent to session");return}n(`Not sent directly (${u.sent}), filled into input`),await e.prompt({text:r}).catch(()=>{return})}catch(u){if(!Ve(u)){n("Request failed"),console.debug(u);return}if(u.code==="NO_SESSION"){n("Open or create a session first");return}if(u.code==="SESSION_BUSY"){n("Session busy — filled into input for later"),await e.prompt({text:r}).catch(()=>{return});return}n(`${u.code}`)}},Ve=(e)=>e instanceof a,vr=(e)=>Ve(e)&&e.code==="NO_SESSION";var oe=At(),Zo="oc-shortcuts-autosend",Nr=30000;oe.onStatusControl((e)=>{if(e.id==="refresh")tr()});var Be=document.querySelector("#root");if(!Be)throw Error("Missing #root");Be.innerHTML=`<style>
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
.mut{font-size:12px;opacity:.7}
.t{white-space:normal;word-break:break-all;font-size:11px;opacity:.75;font-variant-numeric:tabular-nums}
.res{white-space:normal;word-break:break-all;font-size:11px;opacity:.75}
.res.bad{color:#f87171;opacity:1}
</style>
<div class="grid" id="g"></div>
<div class="bar"><span class="cap" title="On: a button click sends to the session at once; off: fills the input only">Auto-send<button class="pill on" id="autosend" role="switch" aria-checked="true" aria-label="Auto-send"><span class="knob"></span></button></span><span class="mut" id="modehint"></span></div>
<div class="grid"><button class="ref" id="b-refresh" title="Pull the latest snippets and commands from disk" hidden>↻ Reload</button></div>
<div class="t" id="t"></div>
<div class="res" id="out"></div>`;var pe=document.querySelector("#g"),wt=document.querySelector("#out"),Mr=document.querySelector("#t"),te=document.querySelector("#b-refresh"),Pt=document.querySelector("#autosend"),Lr=document.querySelector("#modehint"),wr=()=>{try{return localStorage.getItem(Zo)!=="0"}catch{return!0}},Pr=(e)=>{try{localStorage.setItem(Zo,e?"1":"0")}catch{}},Z=wr(),Qo="",Gt=0,_e=null,qo=!1,Dt=!1,Gr=()=>new Date().toTimeString().slice(0,8),ue=(e,r=!1)=>{wt.textContent=e,wt.title=e,wt.classList.toggle("bad",r),Ke()},Ke=()=>{let e=Math.ceil(Be.getBoundingClientRect().height);oe.setHeight(e).catch(()=>{return})},er=async()=>{try{await oe.setStatusControls([{kind:"button",id:"refresh",label:"↻"}]),Dt=!0,te.hidden=!0}catch{Dt=!1,te.hidden=!1}},Ht=async(e,r=!1)=>{let n=await Jo(oe,e),S=JSON.stringify([n.snippets,n.commands,n.skipped]);if(!r&&S===Qo)return;Qo=S,Gt=n.skipped;let{snippets:p,commands:u}=n;pe.innerHTML="";for(let I of Lt([...u,...p])){let x=document.createElement("button"),M=Wo(I.label);x.style.borderColor=M,x.style.background=`color-mix(in srgb, ${M} 16%, transparent)`,x.textContent=I.label,x.title=I.text.length>200?I.text.slice(0,200):I.text,x.onclick=()=>void Yo(oe,I.text,(G)=>ue(G),qo,Z),pe.appendChild(x)}if(pe.children.length===0)pe.innerHTML='<span class="mut">No shortcuts</span>';Mr.textContent=`Updated ${Gr()}`+(n.skipped?`, skipped ${n.skipped}`:""),Ke()};async function tr(){if(te.disabled)return;te.disabled=!0,ue("Reloading…");try{await Ht(_e,!0);let e=pe.children.length;ue(`Reloaded: ${e===1&&pe.querySelector(".mut")?0:e} shortcuts`+(Gt?`, skipped ${Gt}`:""))}catch(e){ue(`Reload failed: ${e.message?.slice(0,40)??"unknown error"}`,!0)}finally{te.disabled=!1,Ke()}}te.onclick=()=>void tr();var or=()=>{Pt.classList.toggle("on",Z),Pt.setAttribute("aria-checked",String(Z)),Lr.textContent=Z?"On: click sends":"Off: fill only"};Pt.onclick=()=>{Z=!Z,Pr(Z),or(),ue(Z?"Auto-send on":"Auto-send off, fill only")};or();new ResizeObserver(()=>Ke()).observe(Be);var rr=(e,r=!1)=>{Ht(e,r).catch((n)=>ue(`Load failed: ${n.message?.slice(0,60)??n}`,!0))};setInterval(()=>{if(!document.hidden)Ht(_e)},Nr);oe.onReady((e)=>{if(Rt(e,document.documentElement),_e=e.directory??null,qo=!!e.session,e.features?.statusControls===!0)er();else te.hidden=!1;rr(_e)});oe.onDirectory((e)=>{if(_e=e,Dt)er();rr(_e)});})();
