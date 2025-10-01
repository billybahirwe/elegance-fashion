(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(r){if(r.ep)return;r.ep=!0;const n=t(r);fetch(r.href,n)}})();class ss{constructor(){this.routes={},this.currentRoute=null,window.addEventListener("popstate",()=>this.handleRoute()),document.addEventListener("DOMContentLoaded",()=>this.handleRoute())}addRoute(e,t){this.routes[e]=t}navigate(e,t={}){window.history.pushState(t,"",e),this.handleRoute()}handleRoute(){const e=window.location.pathname,t=new URLSearchParams(window.location.search);for(const[s,r]of Object.entries(this.routes)){if(s===e){this.currentRoute=s,r(t);return}const n=new RegExp("^"+s.replace(/:[^\s/]+/g,"([\\w-]+)")+"$"),o=e.match(n);if(o){this.currentRoute=s;const a=s.match(/:[^\s/]+/g)||[],l={};a.forEach((c,d)=>{l[c.substring(1)]=o[d+1]}),r(t,l);return}}this.routes["/404"]&&this.routes["/404"]()}}const x=new ss;function rs(i){x.navigate(i)}const is="modulepreload",ns=function(i){return"/"+i},lt={},F=function(e,t,s){let r=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};var o=c;document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");r=c(t.map(d=>{if(d=ns(d),d in lt)return;lt[d]=!0;const u=d.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${h}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":is,u||(f.as="script"),f.crossOrigin="",f.href=d,l&&f.setAttribute("nonce",l),document.head.appendChild(f),u)return new Promise((p,g)=>{f.addEventListener("load",p),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function n(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return r.then(a=>{for(const l of a||[])l.status==="rejected"&&n(l.reason);return e().catch(n)})},os=i=>{let e;return i?e=i:typeof fetch>"u"?e=(...t)=>F(async()=>{const{default:s}=await Promise.resolve().then(()=>he);return{default:s}},void 0).then(({default:s})=>s(...t)):e=fetch,(...t)=>e(...t)};class st extends Error{constructor(e,t="FunctionsError",s){super(e),this.name=t,this.context=s}}class ct extends st{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class dt extends st{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class ut extends st{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var We;(function(i){i.Any="any",i.ApNortheast1="ap-northeast-1",i.ApNortheast2="ap-northeast-2",i.ApSouth1="ap-south-1",i.ApSoutheast1="ap-southeast-1",i.ApSoutheast2="ap-southeast-2",i.CaCentral1="ca-central-1",i.EuCentral1="eu-central-1",i.EuWest1="eu-west-1",i.EuWest2="eu-west-2",i.EuWest3="eu-west-3",i.SaEast1="sa-east-1",i.UsEast1="us-east-1",i.UsWest1="us-west-1",i.UsWest2="us-west-2"})(We||(We={}));var as=function(i,e,t,s){function r(n){return n instanceof t?n:new t(function(o){o(n)})}return new(t||(t=Promise))(function(n,o){function a(d){try{c(s.next(d))}catch(u){o(u)}}function l(d){try{c(s.throw(d))}catch(u){o(u)}}function c(d){d.done?n(d.value):r(d.value).then(a,l)}c((s=s.apply(i,e||[])).next())})};class ls{constructor(e,{headers:t={},customFetch:s,region:r=We.Any}={}){this.url=e,this.headers=t,this.region=r,this.fetch=os(s)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e,t={}){var s;return as(this,void 0,void 0,function*(){try{const{headers:r,method:n,body:o,signal:a}=t;let l={},{region:c}=t;c||(c=this.region);const d=new URL(`${this.url}/${e}`);c&&c!=="any"&&(l["x-region"]=c,d.searchParams.set("forceFunctionRegion",c));let u;o&&(r&&!Object.prototype.hasOwnProperty.call(r,"Content-Type")||!r)&&(typeof Blob<"u"&&o instanceof Blob||o instanceof ArrayBuffer?(l["Content-Type"]="application/octet-stream",u=o):typeof o=="string"?(l["Content-Type"]="text/plain",u=o):typeof FormData<"u"&&o instanceof FormData?u=o:(l["Content-Type"]="application/json",u=JSON.stringify(o)));const h=yield this.fetch(d.toString(),{method:n||"POST",headers:Object.assign(Object.assign(Object.assign({},l),this.headers),r),body:u,signal:a}).catch(m=>{throw m.name==="AbortError"?m:new ct(m)}),f=h.headers.get("x-relay-error");if(f&&f==="true")throw new dt(h);if(!h.ok)throw new ut(h);let p=((s=h.headers.get("Content-Type"))!==null&&s!==void 0?s:"text/plain").split(";")[0].trim(),g;return p==="application/json"?g=yield h.json():p==="application/octet-stream"?g=yield h.blob():p==="text/event-stream"?g=h:p==="multipart/form-data"?g=yield h.formData():g=yield h.text(),{data:g,error:null,response:h}}catch(r){return r instanceof Error&&r.name==="AbortError"?{data:null,error:new ct(r)}:{data:null,error:r,response:r instanceof ut||r instanceof dt?r.context:void 0}}})}}function cs(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}function ds(i){if(Object.prototype.hasOwnProperty.call(i,"__esModule"))return i;var e=i.default;if(typeof e=="function"){var t=function s(){var r=!1;try{r=this instanceof s}catch{}return r?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)};t.prototype=e.prototype}else t={};return Object.defineProperty(t,"__esModule",{value:!0}),Object.keys(i).forEach(function(s){var r=Object.getOwnPropertyDescriptor(i,s);Object.defineProperty(t,s,r.get?r:{enumerable:!0,get:function(){return i[s]}})}),t}var A={},Z={},ee={},te={},se={},re={},us=function(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("unable to locate global object")},ue=us();const hs=ue.fetch,Dt=ue.fetch.bind(ue),qt=ue.Headers,fs=ue.Request,ps=ue.Response,he=Object.freeze(Object.defineProperty({__proto__:null,Headers:qt,Request:fs,Response:ps,default:Dt,fetch:hs},Symbol.toStringTag,{value:"Module"})),gs=ds(he);var ke={},ht;function Nt(){if(ht)return ke;ht=1,Object.defineProperty(ke,"__esModule",{value:!0});class i extends Error{constructor(t){super(t.message),this.name="PostgrestError",this.details=t.details,this.hint=t.hint,this.code=t.code}}return ke.default=i,ke}var ft;function Bt(){if(ft)return re;ft=1;var i=re&&re.__importDefault||function(r){return r&&r.__esModule?r:{default:r}};Object.defineProperty(re,"__esModule",{value:!0});const e=i(gs),t=i(Nt());class s{constructor(n){var o,a;this.shouldThrowOnError=!1,this.method=n.method,this.url=n.url,this.headers=new Headers(n.headers),this.schema=n.schema,this.body=n.body,this.shouldThrowOnError=(o=n.shouldThrowOnError)!==null&&o!==void 0?o:!1,this.signal=n.signal,this.isMaybeSingle=(a=n.isMaybeSingle)!==null&&a!==void 0?a:!1,n.fetch?this.fetch=n.fetch:typeof fetch>"u"?this.fetch=e.default:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(n,o){return this.headers=new Headers(this.headers),this.headers.set(n,o),this}then(n,o){this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json");const a=this.fetch;let l=a(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then(async c=>{var d,u,h,f;let p=null,g=null,m=null,S=c.status,w=c.statusText;if(c.ok){if(this.method!=="HEAD"){const E=await c.text();E===""||(this.headers.get("Accept")==="text/csv"||this.headers.get("Accept")&&(!((d=this.headers.get("Accept"))===null||d===void 0)&&d.includes("application/vnd.pgrst.plan+text"))?g=E:g=JSON.parse(E))}const _=(u=this.headers.get("Prefer"))===null||u===void 0?void 0:u.match(/count=(exact|planned|estimated)/),P=(h=c.headers.get("content-range"))===null||h===void 0?void 0:h.split("/");_&&P&&P.length>1&&(m=parseInt(P[1])),this.isMaybeSingle&&this.method==="GET"&&Array.isArray(g)&&(g.length>1?(p={code:"PGRST116",details:`Results contain ${g.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},g=null,m=null,S=406,w="Not Acceptable"):g.length===1?g=g[0]:g=null)}else{const _=await c.text();try{p=JSON.parse(_),Array.isArray(p)&&c.status===404&&(g=[],p=null,S=200,w="OK")}catch{c.status===404&&_===""?(S=204,w="No Content"):p={message:_}}if(p&&this.isMaybeSingle&&(!((f=p?.details)===null||f===void 0)&&f.includes("0 rows"))&&(p=null,S=200,w="OK"),p&&this.shouldThrowOnError)throw new t.default(p)}return{error:p,data:g,count:m,status:S,statusText:w}});return this.shouldThrowOnError||(l=l.catch(c=>{var d,u,h;return{error:{message:`${(d=c?.name)!==null&&d!==void 0?d:"FetchError"}: ${c?.message}`,details:`${(u=c?.stack)!==null&&u!==void 0?u:""}`,hint:"",code:`${(h=c?.code)!==null&&h!==void 0?h:""}`},data:null,count:null,status:0,statusText:""}})),l.then(n,o)}returns(){return this}overrideTypes(){return this}}return re.default=s,re}var pt;function Mt(){if(pt)return se;pt=1;var i=se&&se.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(se,"__esModule",{value:!0});const e=i(Bt());class t extends e.default{select(r){let n=!1;const o=(r??"*").split("").map(a=>/\s/.test(a)&&!n?"":(a==='"'&&(n=!n),a)).join("");return this.url.searchParams.set("select",o),this.headers.append("Prefer","return=representation"),this}order(r,{ascending:n=!0,nullsFirst:o,foreignTable:a,referencedTable:l=a}={}){const c=l?`${l}.order`:"order",d=this.url.searchParams.get(c);return this.url.searchParams.set(c,`${d?`${d},`:""}${r}.${n?"asc":"desc"}${o===void 0?"":o?".nullsfirst":".nullslast"}`),this}limit(r,{foreignTable:n,referencedTable:o=n}={}){const a=typeof o>"u"?"limit":`${o}.limit`;return this.url.searchParams.set(a,`${r}`),this}range(r,n,{foreignTable:o,referencedTable:a=o}={}){const l=typeof a>"u"?"offset":`${a}.offset`,c=typeof a>"u"?"limit":`${a}.limit`;return this.url.searchParams.set(l,`${r}`),this.url.searchParams.set(c,`${n-r+1}`),this}abortSignal(r){return this.signal=r,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.method==="GET"?this.headers.set("Accept","application/json"):this.headers.set("Accept","application/vnd.pgrst.object+json"),this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:r=!1,verbose:n=!1,settings:o=!1,buffers:a=!1,wal:l=!1,format:c="text"}={}){var d;const u=[r?"analyze":null,n?"verbose":null,o?"settings":null,a?"buffers":null,l?"wal":null].filter(Boolean).join("|"),h=(d=this.headers.get("Accept"))!==null&&d!==void 0?d:"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${c}; for="${h}"; options=${u};`),c==="json"?this:this}rollback(){return this.headers.append("Prefer","tx=rollback"),this}returns(){return this}maxAffected(r){return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${r}`),this}}return se.default=t,se}var gt;function rt(){if(gt)return te;gt=1;var i=te&&te.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(te,"__esModule",{value:!0});const e=i(Mt());class t extends e.default{eq(r,n){return this.url.searchParams.append(r,`eq.${n}`),this}neq(r,n){return this.url.searchParams.append(r,`neq.${n}`),this}gt(r,n){return this.url.searchParams.append(r,`gt.${n}`),this}gte(r,n){return this.url.searchParams.append(r,`gte.${n}`),this}lt(r,n){return this.url.searchParams.append(r,`lt.${n}`),this}lte(r,n){return this.url.searchParams.append(r,`lte.${n}`),this}like(r,n){return this.url.searchParams.append(r,`like.${n}`),this}likeAllOf(r,n){return this.url.searchParams.append(r,`like(all).{${n.join(",")}}`),this}likeAnyOf(r,n){return this.url.searchParams.append(r,`like(any).{${n.join(",")}}`),this}ilike(r,n){return this.url.searchParams.append(r,`ilike.${n}`),this}ilikeAllOf(r,n){return this.url.searchParams.append(r,`ilike(all).{${n.join(",")}}`),this}ilikeAnyOf(r,n){return this.url.searchParams.append(r,`ilike(any).{${n.join(",")}}`),this}is(r,n){return this.url.searchParams.append(r,`is.${n}`),this}in(r,n){const o=Array.from(new Set(n)).map(a=>typeof a=="string"&&new RegExp("[,()]").test(a)?`"${a}"`:`${a}`).join(",");return this.url.searchParams.append(r,`in.(${o})`),this}contains(r,n){return typeof n=="string"?this.url.searchParams.append(r,`cs.${n}`):Array.isArray(n)?this.url.searchParams.append(r,`cs.{${n.join(",")}}`):this.url.searchParams.append(r,`cs.${JSON.stringify(n)}`),this}containedBy(r,n){return typeof n=="string"?this.url.searchParams.append(r,`cd.${n}`):Array.isArray(n)?this.url.searchParams.append(r,`cd.{${n.join(",")}}`):this.url.searchParams.append(r,`cd.${JSON.stringify(n)}`),this}rangeGt(r,n){return this.url.searchParams.append(r,`sr.${n}`),this}rangeGte(r,n){return this.url.searchParams.append(r,`nxl.${n}`),this}rangeLt(r,n){return this.url.searchParams.append(r,`sl.${n}`),this}rangeLte(r,n){return this.url.searchParams.append(r,`nxr.${n}`),this}rangeAdjacent(r,n){return this.url.searchParams.append(r,`adj.${n}`),this}overlaps(r,n){return typeof n=="string"?this.url.searchParams.append(r,`ov.${n}`):this.url.searchParams.append(r,`ov.{${n.join(",")}}`),this}textSearch(r,n,{config:o,type:a}={}){let l="";a==="plain"?l="pl":a==="phrase"?l="ph":a==="websearch"&&(l="w");const c=o===void 0?"":`(${o})`;return this.url.searchParams.append(r,`${l}fts${c}.${n}`),this}match(r){return Object.entries(r).forEach(([n,o])=>{this.url.searchParams.append(n,`eq.${o}`)}),this}not(r,n,o){return this.url.searchParams.append(r,`not.${n}.${o}`),this}or(r,{foreignTable:n,referencedTable:o=n}={}){const a=o?`${o}.or`:"or";return this.url.searchParams.append(a,`(${r})`),this}filter(r,n,o){return this.url.searchParams.append(r,`${n}.${o}`),this}}return te.default=t,te}var mt;function Ft(){if(mt)return ee;mt=1;var i=ee&&ee.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(ee,"__esModule",{value:!0});const e=i(rt());class t{constructor(r,{headers:n={},schema:o,fetch:a}){this.url=r,this.headers=new Headers(n),this.schema=o,this.fetch=a}select(r,{head:n=!1,count:o}={}){const a=n?"HEAD":"GET";let l=!1;const c=(r??"*").split("").map(d=>/\s/.test(d)&&!l?"":(d==='"'&&(l=!l),d)).join("");return this.url.searchParams.set("select",c),o&&this.headers.append("Prefer",`count=${o}`),new e.default({method:a,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch})}insert(r,{count:n,defaultToNull:o=!0}={}){var a;const l="POST";if(n&&this.headers.append("Prefer",`count=${n}`),o||this.headers.append("Prefer","missing=default"),Array.isArray(r)){const c=r.reduce((d,u)=>d.concat(Object.keys(u)),[]);if(c.length>0){const d=[...new Set(c)].map(u=>`"${u}"`);this.url.searchParams.set("columns",d.join(","))}}return new e.default({method:l,url:this.url,headers:this.headers,schema:this.schema,body:r,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch})}upsert(r,{onConflict:n,ignoreDuplicates:o=!1,count:a,defaultToNull:l=!0}={}){var c;const d="POST";if(this.headers.append("Prefer",`resolution=${o?"ignore":"merge"}-duplicates`),n!==void 0&&this.url.searchParams.set("on_conflict",n),a&&this.headers.append("Prefer",`count=${a}`),l||this.headers.append("Prefer","missing=default"),Array.isArray(r)){const u=r.reduce((h,f)=>h.concat(Object.keys(f)),[]);if(u.length>0){const h=[...new Set(u)].map(f=>`"${f}"`);this.url.searchParams.set("columns",h.join(","))}}return new e.default({method:d,url:this.url,headers:this.headers,schema:this.schema,body:r,fetch:(c=this.fetch)!==null&&c!==void 0?c:fetch})}update(r,{count:n}={}){var o;const a="PATCH";return n&&this.headers.append("Prefer",`count=${n}`),new e.default({method:a,url:this.url,headers:this.headers,schema:this.schema,body:r,fetch:(o=this.fetch)!==null&&o!==void 0?o:fetch})}delete({count:r}={}){var n;const o="DELETE";return r&&this.headers.append("Prefer",`count=${r}`),new e.default({method:o,url:this.url,headers:this.headers,schema:this.schema,fetch:(n=this.fetch)!==null&&n!==void 0?n:fetch})}}return ee.default=t,ee}var vt;function ms(){if(vt)return Z;vt=1;var i=Z&&Z.__importDefault||function(r){return r&&r.__esModule?r:{default:r}};Object.defineProperty(Z,"__esModule",{value:!0});const e=i(Ft()),t=i(rt());class s{constructor(n,{headers:o={},schema:a,fetch:l}={}){this.url=n,this.headers=new Headers(o),this.schemaName=a,this.fetch=l}from(n){const o=new URL(`${this.url}/${n}`);return new e.default(o,{headers:new Headers(this.headers),schema:this.schemaName,fetch:this.fetch})}schema(n){return new s(this.url,{headers:this.headers,schema:n,fetch:this.fetch})}rpc(n,o={},{head:a=!1,get:l=!1,count:c}={}){var d;let u;const h=new URL(`${this.url}/rpc/${n}`);let f;a||l?(u=a?"HEAD":"GET",Object.entries(o).filter(([g,m])=>m!==void 0).map(([g,m])=>[g,Array.isArray(m)?`{${m.join(",")}}`:`${m}`]).forEach(([g,m])=>{h.searchParams.append(g,m)})):(u="POST",f=o);const p=new Headers(this.headers);return c&&p.set("Prefer",`count=${c}`),new t.default({method:u,url:h,headers:p,schema:this.schemaName,body:f,fetch:(d=this.fetch)!==null&&d!==void 0?d:fetch})}}return Z.default=s,Z}var wt;function vs(){if(wt)return A;wt=1;var i=A&&A.__importDefault||function(a){return a&&a.__esModule?a:{default:a}};Object.defineProperty(A,"__esModule",{value:!0}),A.PostgrestError=A.PostgrestBuilder=A.PostgrestTransformBuilder=A.PostgrestFilterBuilder=A.PostgrestQueryBuilder=A.PostgrestClient=void 0;const e=i(ms());A.PostgrestClient=e.default;const t=i(Ft());A.PostgrestQueryBuilder=t.default;const s=i(rt());A.PostgrestFilterBuilder=s.default;const r=i(Mt());A.PostgrestTransformBuilder=r.default;const n=i(Bt());A.PostgrestBuilder=n.default;const o=i(Nt());return A.PostgrestError=o.default,A.default={PostgrestClient:e.default,PostgrestQueryBuilder:t.default,PostgrestFilterBuilder:s.default,PostgrestTransformBuilder:r.default,PostgrestBuilder:n.default,PostgrestError:o.default},A}var ws=vs();const ys=cs(ws),{PostgrestClient:bs,PostgrestQueryBuilder:Ji,PostgrestFilterBuilder:Vi,PostgrestTransformBuilder:Gi,PostgrestBuilder:Yi,PostgrestError:Qi}=ys;class _s{static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",constructor:WebSocket};if(typeof globalThis<"u"&&typeof globalThis.WebSocket<"u")return{type:"native",constructor:globalThis.WebSocket};if(typeof global<"u"&&typeof global.WebSocket<"u")return{type:"native",constructor:global.WebSocket};if(typeof globalThis<"u"&&typeof globalThis.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&globalThis.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};if(typeof process<"u"){const t=process.versions;if(t&&t.node){const s=t.node,r=parseInt(s.replace(/^v/,"").split(".")[0]);return r>=22?typeof globalThis.WebSocket<"u"?{type:"native",constructor:globalThis.WebSocket}:{type:"unsupported",error:`Node.js ${r} detected but native WebSocket not found.`,workaround:"Provide a WebSocket implementation via the transport option."}:{type:"unsupported",error:`Node.js ${r} detected without native WebSocket support.`,workaround:`For Node.js < 22, install "ws" package and provide it via the transport option:
import ws from "ws"
new RealtimeClient(url, { transport: ws })`}}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){const e=this.detectEnvironment();if(e.constructor)return e.constructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static createWebSocket(e,t){const s=this.getWebSocketConstructor();return new s(e,t)}static isWebSocketSupported(){try{const e=this.detectEnvironment();return e.type==="native"||e.type==="ws"}catch{return!1}}}const ks="2.15.5",Ss=`realtime-js/${ks}`,Es="1.0.0",He=1e4,Ts=1e3,$s=100;var me;(function(i){i[i.connecting=0]="connecting",i[i.open=1]="open",i[i.closing=2]="closing",i[i.closed=3]="closed"})(me||(me={}));var j;(function(i){i.closed="closed",i.errored="errored",i.joined="joined",i.joining="joining",i.leaving="leaving"})(j||(j={}));var U;(function(i){i.close="phx_close",i.error="phx_error",i.join="phx_join",i.reply="phx_reply",i.leave="phx_leave",i.access_token="access_token"})(U||(U={}));var Ke;(function(i){i.websocket="websocket"})(Ke||(Ke={}));var Q;(function(i){i.Connecting="connecting",i.Open="open",i.Closing="closing",i.Closed="closed"})(Q||(Q={}));class Ps{constructor(){this.HEADER_LENGTH=1}decode(e,t){return e.constructor===ArrayBuffer?t(this._binaryDecode(e)):t(typeof e=="string"?JSON.parse(e):{})}_binaryDecode(e){const t=new DataView(e),s=new TextDecoder;return this._decodeBroadcast(e,t,s)}_decodeBroadcast(e,t,s){const r=t.getUint8(1),n=t.getUint8(2);let o=this.HEADER_LENGTH+2;const a=s.decode(e.slice(o,o+r));o=o+r;const l=s.decode(e.slice(o,o+n));o=o+n;const c=JSON.parse(s.decode(e.slice(o,e.byteLength)));return{ref:null,topic:a,event:l,payload:c}}}class Wt{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0,this.callback=e,this.timerCalc=t}reset(){this.tries=0,clearTimeout(this.timer),this.timer=void 0}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}}var T;(function(i){i.abstime="abstime",i.bool="bool",i.date="date",i.daterange="daterange",i.float4="float4",i.float8="float8",i.int2="int2",i.int4="int4",i.int4range="int4range",i.int8="int8",i.int8range="int8range",i.json="json",i.jsonb="jsonb",i.money="money",i.numeric="numeric",i.oid="oid",i.reltime="reltime",i.text="text",i.time="time",i.timestamp="timestamp",i.timestamptz="timestamptz",i.timetz="timetz",i.tsrange="tsrange",i.tstzrange="tstzrange"})(T||(T={}));const yt=(i,e,t={})=>{var s;const r=(s=t.skipTypes)!==null&&s!==void 0?s:[];return Object.keys(e).reduce((n,o)=>(n[o]=Os(o,i,e,r),n),{})},Os=(i,e,t,s)=>{const r=e.find(a=>a.name===i),n=r?.type,o=t[i];return n&&!s.includes(n)?Ht(n,o):ze(o)},Ht=(i,e)=>{if(i.charAt(0)==="_"){const t=i.slice(1,i.length);return xs(e,t)}switch(i){case T.bool:return Is(e);case T.float4:case T.float8:case T.int2:case T.int4:case T.int8:case T.numeric:case T.oid:return js(e);case T.json:case T.jsonb:return As(e);case T.timestamp:return Rs(e);case T.abstime:case T.date:case T.daterange:case T.int4range:case T.int8range:case T.money:case T.reltime:case T.text:case T.time:case T.timestamptz:case T.timetz:case T.tsrange:case T.tstzrange:return ze(e);default:return ze(e)}},ze=i=>i,Is=i=>{switch(i){case"t":return!0;case"f":return!1;default:return i}},js=i=>{if(typeof i=="string"){const e=parseFloat(i);if(!Number.isNaN(e))return e}return i},As=i=>{if(typeof i=="string")try{return JSON.parse(i)}catch(e){return console.log(`JSON parse error: ${e}`),i}return i},xs=(i,e)=>{if(typeof i!="string")return i;const t=i.length-1,s=i[t];if(i[0]==="{"&&s==="}"){let n;const o=i.slice(1,t);try{n=JSON.parse("["+o+"]")}catch{n=o?o.split(","):[]}return n.map(a=>Ht(e,a))}return i},Rs=i=>typeof i=="string"?i.replace(" ","T"):i,Kt=i=>{let e=i;return e=e.replace(/^ws/i,"http"),e=e.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i,""),e.replace(/\/+$/,"")+"/api/broadcast"};class Ce{constructor(e,t,s={},r=He){this.channel=e,this.event=t,this.payload=s,this.timeout=r,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}resend(e){this.timeout=e,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}send(){this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(e){this.payload=Object.assign(Object.assign({},this.payload),e)}receive(e,t){var s;return this._hasReceived(e)&&t((s=this.receivedResp)===null||s===void 0?void 0:s.response),this.recHooks.push({status:e,callback:t}),this}startTimeout(){if(this.timeoutTimer)return;this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref);const e=t=>{this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=t,this._matchReceive(t)};this.channel._on(this.refEvent,{},e),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}trigger(e,t){this.refEvent&&this.channel._trigger(this.refEvent,{status:e,response:t})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEvent(){this.refEvent&&this.channel._off(this.refEvent,{})}_cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}_matchReceive({status:e,response:t}){this.recHooks.filter(s=>s.status===e).forEach(s=>s.callback(t))}_hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}}var bt;(function(i){i.SYNC="sync",i.JOIN="join",i.LEAVE="leave"})(bt||(bt={}));class ve{constructor(e,t){this.channel=e,this.state={},this.pendingDiffs=[],this.joinRef=null,this.enabled=!1,this.caller={onJoin:()=>{},onLeave:()=>{},onSync:()=>{}};const s=t?.events||{state:"presence_state",diff:"presence_diff"};this.channel._on(s.state,{},r=>{const{onJoin:n,onLeave:o,onSync:a}=this.caller;this.joinRef=this.channel._joinRef(),this.state=ve.syncState(this.state,r,n,o),this.pendingDiffs.forEach(l=>{this.state=ve.syncDiff(this.state,l,n,o)}),this.pendingDiffs=[],a()}),this.channel._on(s.diff,{},r=>{const{onJoin:n,onLeave:o,onSync:a}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(r):(this.state=ve.syncDiff(this.state,r,n,o),a())}),this.onJoin((r,n,o)=>{this.channel._trigger("presence",{event:"join",key:r,currentPresences:n,newPresences:o})}),this.onLeave((r,n,o)=>{this.channel._trigger("presence",{event:"leave",key:r,currentPresences:n,leftPresences:o})}),this.onSync(()=>{this.channel._trigger("presence",{event:"sync"})})}static syncState(e,t,s,r){const n=this.cloneDeep(e),o=this.transformState(t),a={},l={};return this.map(n,(c,d)=>{o[c]||(l[c]=d)}),this.map(o,(c,d)=>{const u=n[c];if(u){const h=d.map(m=>m.presence_ref),f=u.map(m=>m.presence_ref),p=d.filter(m=>f.indexOf(m.presence_ref)<0),g=u.filter(m=>h.indexOf(m.presence_ref)<0);p.length>0&&(a[c]=p),g.length>0&&(l[c]=g)}else a[c]=d}),this.syncDiff(n,{joins:a,leaves:l},s,r)}static syncDiff(e,t,s,r){const{joins:n,leaves:o}={joins:this.transformState(t.joins),leaves:this.transformState(t.leaves)};return s||(s=()=>{}),r||(r=()=>{}),this.map(n,(a,l)=>{var c;const d=(c=e[a])!==null&&c!==void 0?c:[];if(e[a]=this.cloneDeep(l),d.length>0){const u=e[a].map(f=>f.presence_ref),h=d.filter(f=>u.indexOf(f.presence_ref)<0);e[a].unshift(...h)}s(a,d,l)}),this.map(o,(a,l)=>{let c=e[a];if(!c)return;const d=l.map(u=>u.presence_ref);c=c.filter(u=>d.indexOf(u.presence_ref)<0),e[a]=c,r(a,c,l),c.length===0&&delete e[a]}),e}static map(e,t){return Object.getOwnPropertyNames(e).map(s=>t(s,e[s]))}static transformState(e){return e=this.cloneDeep(e),Object.getOwnPropertyNames(e).reduce((t,s)=>{const r=e[s];return"metas"in r?t[s]=r.metas.map(n=>(n.presence_ref=n.phx_ref,delete n.phx_ref,delete n.phx_ref_prev,n)):t[s]=r,t},{})}static cloneDeep(e){return JSON.parse(JSON.stringify(e))}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel._joinRef()}}var _t;(function(i){i.ALL="*",i.INSERT="INSERT",i.UPDATE="UPDATE",i.DELETE="DELETE"})(_t||(_t={}));var we;(function(i){i.BROADCAST="broadcast",i.PRESENCE="presence",i.POSTGRES_CHANGES="postgres_changes",i.SYSTEM="system"})(we||(we={}));var M;(function(i){i.SUBSCRIBED="SUBSCRIBED",i.TIMED_OUT="TIMED_OUT",i.CLOSED="CLOSED",i.CHANNEL_ERROR="CHANNEL_ERROR"})(M||(M={}));class it{constructor(e,t={config:{}},s){this.topic=e,this.params=t,this.socket=s,this.bindings={},this.state=j.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.timeout=this.socket.timeout,this.joinPush=new Ce(this,U.join,this.params,this.timeout),this.rejoinTimer=new Wt(()=>this._rejoinUntilConnected(),this.socket.reconnectAfterMs),this.joinPush.receive("ok",()=>{this.state=j.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(r=>r.send()),this.pushBuffer=[]}),this._onClose(()=>{this.rejoinTimer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRef()}`),this.state=j.closed,this.socket._remove(this)}),this._onError(r=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,r),this.state=j.errored,this.rejoinTimer.scheduleTimeout())}),this.joinPush.receive("timeout",()=>{this._isJoining()&&(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),this.state=j.errored,this.rejoinTimer.scheduleTimeout())}),this.joinPush.receive("error",r=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,r),this.state=j.errored,this.rejoinTimer.scheduleTimeout())}),this._on(U.reply,{},(r,n)=>{this._trigger(this._replyEventName(n),r)}),this.presence=new ve(this),this.broadcastEndpointURL=Kt(this.socket.endPoint),this.private=this.params.config.private||!1}subscribe(e,t=this.timeout){var s,r,n;if(this.socket.isConnected()||this.socket.connect(),this.state==j.closed){const{config:{broadcast:o,presence:a,private:l}}=this.params,c=(r=(s=this.bindings.postgres_changes)===null||s===void 0?void 0:s.map(f=>f.filter))!==null&&r!==void 0?r:[],d=!!this.bindings[we.PRESENCE]&&this.bindings[we.PRESENCE].length>0||((n=this.params.config.presence)===null||n===void 0?void 0:n.enabled)===!0,u={},h={broadcast:o,presence:Object.assign(Object.assign({},a),{enabled:d}),postgres_changes:c,private:l};this.socket.accessTokenValue&&(u.access_token=this.socket.accessTokenValue),this._onError(f=>e?.(M.CHANNEL_ERROR,f)),this._onClose(()=>e?.(M.CLOSED)),this.updateJoinPayload(Object.assign({config:h},u)),this.joinedOnce=!0,this._rejoin(t),this.joinPush.receive("ok",async({postgres_changes:f})=>{var p;if(this.socket.setAuth(),f===void 0){e?.(M.SUBSCRIBED);return}else{const g=this.bindings.postgres_changes,m=(p=g?.length)!==null&&p!==void 0?p:0,S=[];for(let w=0;w<m;w++){const v=g[w],{filter:{event:_,schema:P,table:E,filter:I}}=v,W=f&&f[w];if(W&&W.event===_&&W.schema===P&&W.table===E&&W.filter===I)S.push(Object.assign(Object.assign({},v),{id:W.id}));else{this.unsubscribe(),this.state=j.errored,e?.(M.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=S,e&&e(M.SUBSCRIBED);return}}).receive("error",f=>{this.state=j.errored,e?.(M.CHANNEL_ERROR,new Error(JSON.stringify(Object.values(f).join(", ")||"error")))}).receive("timeout",()=>{e?.(M.TIMED_OUT)})}return this}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t.timeout||this.timeout)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,s){return this.state===j.joined&&e===we.PRESENCE&&(this.socket.log("channel",`resubscribe to ${this.topic} due to change in presence callbacks on joined channel`),this.unsubscribe().then(()=>this.subscribe())),this._on(e,t,s)}async send(e,t={}){var s,r;if(!this._canPush()&&e.type==="broadcast"){const{event:n,payload:o}=e,l={method:"POST",headers:{Authorization:this.socket.accessTokenValue?`Bearer ${this.socket.accessTokenValue}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:this.subTopic,event:n,payload:o,private:this.private}]})};try{const c=await this._fetchWithTimeout(this.broadcastEndpointURL,l,(s=t.timeout)!==null&&s!==void 0?s:this.timeout);return await((r=c.body)===null||r===void 0?void 0:r.cancel()),c.ok?"ok":"error"}catch(c){return c.name==="AbortError"?"timed out":"error"}}else return new Promise(n=>{var o,a,l;const c=this._push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((l=(a=(o=this.params)===null||o===void 0?void 0:o.config)===null||a===void 0?void 0:a.broadcast)===null||l===void 0)&&l.ack)&&n("ok"),c.receive("ok",()=>n("ok")),c.receive("error",()=>n("error")),c.receive("timeout",()=>n("timed out"))})}updateJoinPayload(e){this.joinPush.updatePayload(e)}unsubscribe(e=this.timeout){this.state=j.leaving;const t=()=>{this.socket.log("channel",`leave ${this.topic}`),this._trigger(U.close,"leave",this._joinRef())};this.joinPush.destroy();let s=null;return new Promise(r=>{s=new Ce(this,U.leave,{},e),s.receive("ok",()=>{t(),r("ok")}).receive("timeout",()=>{t(),r("timed out")}).receive("error",()=>{r("error")}),s.send(),this._canPush()||s.trigger("ok",{})}).finally(()=>{s?.destroy()})}teardown(){this.pushBuffer.forEach(e=>e.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=j.closed,this.bindings={}}async _fetchWithTimeout(e,t,s){const r=new AbortController,n=setTimeout(()=>r.abort(),s),o=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:r.signal}));return clearTimeout(n),o}_push(e,t,s=this.timeout){if(!this.joinedOnce)throw`tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;let r=new Ce(this,e,t,s);return this._canPush()?r.send():this._addToPushBuffer(r),r}_addToPushBuffer(e){if(e.startTimeout(),this.pushBuffer.push(e),this.pushBuffer.length>$s){const t=this.pushBuffer.shift();t&&(t.destroy(),this.socket.log("channel",`discarded push due to buffer overflow: ${t.event}`,t.payload))}}_onMessage(e,t,s){return t}_isMember(e){return this.topic===e}_joinRef(){return this.joinPush.ref}_trigger(e,t,s){var r,n;const o=e.toLocaleLowerCase(),{close:a,error:l,leave:c,join:d}=U;if(s&&[a,l,c,d].indexOf(o)>=0&&s!==this._joinRef())return;let h=this._onMessage(o,t,s);if(t&&!h)throw"channel onMessage callbacks must return the payload, modified or unmodified";["insert","update","delete"].includes(o)?(r=this.bindings.postgres_changes)===null||r===void 0||r.filter(f=>{var p,g,m;return((p=f.filter)===null||p===void 0?void 0:p.event)==="*"||((m=(g=f.filter)===null||g===void 0?void 0:g.event)===null||m===void 0?void 0:m.toLocaleLowerCase())===o}).map(f=>f.callback(h,s)):(n=this.bindings[o])===null||n===void 0||n.filter(f=>{var p,g,m,S,w,v;if(["broadcast","presence","postgres_changes"].includes(o))if("id"in f){const _=f.id,P=(p=f.filter)===null||p===void 0?void 0:p.event;return _&&((g=t.ids)===null||g===void 0?void 0:g.includes(_))&&(P==="*"||P?.toLocaleLowerCase()===((m=t.data)===null||m===void 0?void 0:m.type.toLocaleLowerCase()))}else{const _=(w=(S=f?.filter)===null||S===void 0?void 0:S.event)===null||w===void 0?void 0:w.toLocaleLowerCase();return _==="*"||_===((v=t?.event)===null||v===void 0?void 0:v.toLocaleLowerCase())}else return f.type.toLocaleLowerCase()===o}).map(f=>{if(typeof h=="object"&&"ids"in h){const p=h.data,{schema:g,table:m,commit_timestamp:S,type:w,errors:v}=p;h=Object.assign(Object.assign({},{schema:g,table:m,commit_timestamp:S,eventType:w,new:{},old:{},errors:v}),this._getPayloadRecords(p))}f.callback(h,s)})}_isClosed(){return this.state===j.closed}_isJoined(){return this.state===j.joined}_isJoining(){return this.state===j.joining}_isLeaving(){return this.state===j.leaving}_replyEventName(e){return`chan_reply_${e}`}_on(e,t,s){const r=e.toLocaleLowerCase(),n={type:r,filter:t,callback:s};return this.bindings[r]?this.bindings[r].push(n):this.bindings[r]=[n],this}_off(e,t){const s=e.toLocaleLowerCase();return this.bindings[s]&&(this.bindings[s]=this.bindings[s].filter(r=>{var n;return!(((n=r.type)===null||n===void 0?void 0:n.toLocaleLowerCase())===s&&it.isEqual(r.filter,t))})),this}static isEqual(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const s in e)if(e[s]!==t[s])return!1;return!0}_rejoinUntilConnected(){this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}_onClose(e){this._on(U.close,{},e)}_onError(e){this._on(U.error,{},t=>e(t))}_canPush(){return this.socket.isConnected()&&this._isJoined()}_rejoin(e=this.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=j.joining,this.joinPush.resend(e))}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=yt(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=yt(e.columns,e.old_record)),t}}const Le=()=>{},Se={HEARTBEAT_INTERVAL:25e3,RECONNECT_DELAY:10,HEARTBEAT_TIMEOUT_FALLBACK:100},Cs=[1e3,2e3,5e3,1e4],Ls=1e4,Us=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class Ds{constructor(e,t){var s;if(this.accessTokenValue=null,this.apiKey=null,this.channels=new Array,this.endPoint="",this.httpEndpoint="",this.headers={},this.params={},this.timeout=He,this.transport=null,this.heartbeatIntervalMs=Se.HEARTBEAT_INTERVAL,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.heartbeatCallback=Le,this.ref=0,this.reconnectTimer=null,this.logger=Le,this.conn=null,this.sendBuffer=[],this.serializer=new Ps,this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.accessToken=null,this._connectionState="disconnected",this._wasManualDisconnect=!1,this._authPromise=null,this._resolveFetch=r=>{let n;return r?n=r:typeof fetch>"u"?n=(...o)=>F(async()=>{const{default:a}=await Promise.resolve().then(()=>he);return{default:a}},void 0).then(({default:a})=>a(...o)).catch(a=>{throw new Error(`Failed to load @supabase/node-fetch: ${a.message}. This is required for HTTP requests in Node.js environments without native fetch.`)}):n=fetch,(...o)=>n(...o)},!(!((s=t?.params)===null||s===void 0)&&s.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey,this.endPoint=`${e}/${Ke.websocket}`,this.httpEndpoint=Kt(e),this._initializeOptions(t),this._setupReconnectionTimer(),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.conn!==null&&this.isConnected())){if(this._setConnectionState("connecting"),this._setAuthSafely("connect"),this.transport)this.conn=new this.transport(this.endpointURL());else try{this.conn=_s.createWebSocket(this.endpointURL())}catch(e){this._setConnectionState("disconnected");const t=e.message;throw t.includes("Node.js")?new Error(`${t}

To use Realtime in Node.js, you need to provide a WebSocket implementation:

Option 1: Use Node.js 22+ which has native WebSocket support
Option 2: Install and provide the "ws" package:

  npm install ws

  import ws from "ws"
  const client = new RealtimeClient(url, {
    ...options,
    transport: ws
  })`):new Error(`WebSocket not available: ${t}`)}this._setupConnectionHandlers()}}endpointURL(){return this._appendParams(this.endPoint,Object.assign({},this.params,{vsn:Es}))}disconnect(e,t){if(!this.isDisconnecting())if(this._setConnectionState("disconnecting",!0),this.conn){const s=setTimeout(()=>{this._setConnectionState("disconnected")},100);this.conn.onclose=()=>{clearTimeout(s),this._setConnectionState("disconnected")},e?this.conn.close(e,t??""):this.conn.close(),this._teardownConnection()}else this._setConnectionState("disconnected")}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return this.channels.length===0&&this.disconnect(),t}async removeAllChannels(){const e=await Promise.all(this.channels.map(t=>t.unsubscribe()));return this.channels=[],this.disconnect(),e}log(e,t,s){this.logger(e,t,s)}connectionState(){switch(this.conn&&this.conn.readyState){case me.connecting:return Q.Connecting;case me.open:return Q.Open;case me.closing:return Q.Closing;default:return Q.Closed}}isConnected(){return this.connectionState()===Q.Open}isConnecting(){return this._connectionState==="connecting"}isDisconnecting(){return this._connectionState==="disconnecting"}channel(e,t={config:{}}){const s=`realtime:${e}`,r=this.getChannels().find(n=>n.topic===s);if(r)return r;{const n=new it(`realtime:${e}`,t,this);return this.channels.push(n),n}}push(e){const{topic:t,event:s,payload:r,ref:n}=e,o=()=>{this.encode(e,a=>{var l;(l=this.conn)===null||l===void 0||l.send(a)})};this.log("push",`${t} ${s} (${n})`,r),this.isConnected()?o():this.sendBuffer.push(o)}async setAuth(e=null){this._authPromise=this._performAuth(e);try{await this._authPromise}finally{this._authPromise=null}}async sendHeartbeat(){var e;if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(t){this.log("error","error in heartbeat callback",t)}return}if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(t){this.log("error","error in heartbeat callback",t)}this._wasManualDisconnect=!1,(e=this.conn)===null||e===void 0||e.close(Ts,"heartbeat timeout"),setTimeout(()=>{var t;this.isConnected()||(t=this.reconnectTimer)===null||t===void 0||t.scheduleTimeout()},Se.HEARTBEAT_TIMEOUT_FALLBACK);return}this.pendingHeartbeatRef=this._makeRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(t){this.log("error","error in heartbeat callback",t)}this._setAuthSafely("heartbeat")}onHeartbeat(e){this.heartbeatCallback=e}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}_makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}_leaveOpenTopic(e){let t=this.channels.find(s=>s.topic===e&&(s._isJoined()||s._isJoining()));t&&(this.log("transport",`leaving duplicate topic "${e}"`),t.unsubscribe())}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic)}_onConnMessage(e){this.decode(e.data,t=>{if(t.topic==="phoenix"&&t.event==="phx_reply")try{this.heartbeatCallback(t.payload.status==="ok"?"ok":"error")}catch(c){this.log("error","error in heartbeat callback",c)}t.ref&&t.ref===this.pendingHeartbeatRef&&(this.pendingHeartbeatRef=null);const{topic:s,event:r,payload:n,ref:o}=t,a=o?`(${o})`:"",l=n.status||"";this.log("receive",`${l} ${s} ${r} ${a}`.trim(),n),this.channels.filter(c=>c._isMember(s)).forEach(c=>c._trigger(r,n,o)),this._triggerStateCallbacks("message",t)})}_clearTimer(e){var t;e==="heartbeat"&&this.heartbeatTimer?(clearInterval(this.heartbeatTimer),this.heartbeatTimer=void 0):e==="reconnect"&&((t=this.reconnectTimer)===null||t===void 0||t.reset())}_clearAllTimers(){this._clearTimer("heartbeat"),this._clearTimer("reconnect")}_setupConnectionHandlers(){this.conn&&("binaryType"in this.conn&&(this.conn.binaryType="arraybuffer"),this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=e=>this._onConnError(e),this.conn.onmessage=e=>this._onConnMessage(e),this.conn.onclose=e=>this._onConnClose(e))}_teardownConnection(){this.conn&&(this.conn.onopen=null,this.conn.onerror=null,this.conn.onmessage=null,this.conn.onclose=null,this.conn=null),this._clearAllTimers(),this.channels.forEach(e=>e.teardown())}_onConnOpen(){this._setConnectionState("connected"),this.log("transport",`connected to ${this.endpointURL()}`),this.flushSendBuffer(),this._clearTimer("reconnect"),this.worker?this.workerRef||this._startWorkerHeartbeat():this._startHeartbeat(),this._triggerStateCallbacks("open")}_startHeartbeat(){this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval(()=>this.sendHeartbeat(),this.heartbeatIntervalMs)}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this.workerRef.terminate()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_onConnClose(e){var t;this._setConnectionState("disconnected"),this.log("transport","close",e),this._triggerChanError(),this._clearTimer("heartbeat"),this._wasManualDisconnect||(t=this.reconnectTimer)===null||t===void 0||t.scheduleTimeout(),this._triggerStateCallbacks("close",e)}_onConnError(e){this._setConnectionState("disconnected"),this.log("transport",`${e}`),this._triggerChanError(),this._triggerStateCallbacks("error",e)}_triggerChanError(){this.channels.forEach(e=>e._trigger(U.error))}_appendParams(e,t){if(Object.keys(t).length===0)return e;const s=e.match(/\?/)?"&":"?",r=new URLSearchParams(t);return`${e}${s}${r}`}_workerObjectUrl(e){let t;if(e)t=e;else{const s=new Blob([Us],{type:"application/javascript"});t=URL.createObjectURL(s)}return t}_setConnectionState(e,t=!1){this._connectionState=e,e==="connecting"?this._wasManualDisconnect=!1:e==="disconnecting"&&(this._wasManualDisconnect=t)}async _performAuth(e=null){let t;e?t=e:this.accessToken?t=await this.accessToken():t=this.accessTokenValue,this.accessTokenValue!=t&&(this.accessTokenValue=t,this.channels.forEach(s=>{const r={access_token:t,version:Ss};t&&s.updateJoinPayload(r),s.joinedOnce&&s._isJoined()&&s._push(U.access_token,{access_token:t})}))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this.setAuth().catch(t=>{this.log("error",`error setting auth in ${e}`,t)})}_triggerStateCallbacks(e,t){try{this.stateChangeCallbacks[e].forEach(s=>{try{s(t)}catch(r){this.log("error",`error in ${e} callback`,r)}})}catch(s){this.log("error",`error triggering ${e} callbacks`,s)}}_setupReconnectionTimer(){this.reconnectTimer=new Wt(async()=>{setTimeout(async()=>{await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()},Se.RECONNECT_DELAY)},this.reconnectAfterMs)}_initializeOptions(e){var t,s,r,n,o,a,l,c,d;if(this.transport=(t=e?.transport)!==null&&t!==void 0?t:null,this.timeout=(s=e?.timeout)!==null&&s!==void 0?s:He,this.heartbeatIntervalMs=(r=e?.heartbeatIntervalMs)!==null&&r!==void 0?r:Se.HEARTBEAT_INTERVAL,this.worker=(n=e?.worker)!==null&&n!==void 0?n:!1,this.accessToken=(o=e?.accessToken)!==null&&o!==void 0?o:null,this.heartbeatCallback=(a=e?.heartbeatCallback)!==null&&a!==void 0?a:Le,e?.params&&(this.params=e.params),e?.logger&&(this.logger=e.logger),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,this.params=Object.assign(Object.assign({},this.params),{log_level:this.logLevel})),this.reconnectAfterMs=(l=e?.reconnectAfterMs)!==null&&l!==void 0?l:(u=>Cs[u-1]||Ls),this.encode=(c=e?.encode)!==null&&c!==void 0?c:((u,h)=>h(JSON.stringify(u))),this.decode=(d=e?.decode)!==null&&d!==void 0?d:this.serializer.decode.bind(this.serializer),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl}}}class nt extends Error{constructor(e){super(e),this.__isStorageError=!0,this.name="StorageError"}}function O(i){return typeof i=="object"&&i!==null&&"__isStorageError"in i}class qs extends nt{constructor(e,t,s){super(e),this.name="StorageApiError",this.status=t,this.statusCode=s}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}}class Je extends nt{constructor(e,t){super(e),this.name="StorageUnknownError",this.originalError=t}}var Ns=function(i,e,t,s){function r(n){return n instanceof t?n:new t(function(o){o(n)})}return new(t||(t=Promise))(function(n,o){function a(d){try{c(s.next(d))}catch(u){o(u)}}function l(d){try{c(s.throw(d))}catch(u){o(u)}}function c(d){d.done?n(d.value):r(d.value).then(a,l)}c((s=s.apply(i,e||[])).next())})};const zt=i=>{let e;return i?e=i:typeof fetch>"u"?e=(...t)=>F(async()=>{const{default:s}=await Promise.resolve().then(()=>he);return{default:s}},void 0).then(({default:s})=>s(...t)):e=fetch,(...t)=>e(...t)},Bs=()=>Ns(void 0,void 0,void 0,function*(){return typeof Response>"u"?(yield F(()=>Promise.resolve().then(()=>he),void 0)).Response:Response}),Ve=i=>{if(Array.isArray(i))return i.map(t=>Ve(t));if(typeof i=="function"||i!==Object(i))return i;const e={};return Object.entries(i).forEach(([t,s])=>{const r=t.replace(/([-_][a-z])/gi,n=>n.toUpperCase().replace(/[-_]/g,""));e[r]=Ve(s)}),e},Ms=i=>{if(typeof i!="object"||i===null)return!1;const e=Object.getPrototypeOf(i);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in i)&&!(Symbol.iterator in i)};var X=function(i,e,t,s){function r(n){return n instanceof t?n:new t(function(o){o(n)})}return new(t||(t=Promise))(function(n,o){function a(d){try{c(s.next(d))}catch(u){o(u)}}function l(d){try{c(s.throw(d))}catch(u){o(u)}}function c(d){d.done?n(d.value):r(d.value).then(a,l)}c((s=s.apply(i,e||[])).next())})};const Ue=i=>i.msg||i.message||i.error_description||i.error||JSON.stringify(i),Fs=(i,e,t)=>X(void 0,void 0,void 0,function*(){const s=yield Bs();i instanceof s&&!t?.noResolveJson?i.json().then(r=>{const n=i.status||500,o=r?.statusCode||n+"";e(new qs(Ue(r),n,o))}).catch(r=>{e(new Je(Ue(r),r))}):e(new Je(Ue(i),i))}),Ws=(i,e,t,s)=>{const r={method:i,headers:e?.headers||{}};return i==="GET"||!s?r:(Ms(s)?(r.headers=Object.assign({"Content-Type":"application/json"},e?.headers),r.body=JSON.stringify(s)):r.body=s,e?.duplex&&(r.duplex=e.duplex),Object.assign(Object.assign({},r),t))};function _e(i,e,t,s,r,n){return X(this,void 0,void 0,function*(){return new Promise((o,a)=>{i(t,Ws(e,s,r,n)).then(l=>{if(!l.ok)throw l;return s?.noResolveJson?l:l.json()}).then(l=>o(l)).catch(l=>Fs(l,a,s))})})}function je(i,e,t,s){return X(this,void 0,void 0,function*(){return _e(i,"GET",e,t,s)})}function N(i,e,t,s,r){return X(this,void 0,void 0,function*(){return _e(i,"POST",e,s,r,t)})}function Ge(i,e,t,s,r){return X(this,void 0,void 0,function*(){return _e(i,"PUT",e,s,r,t)})}function Hs(i,e,t,s){return X(this,void 0,void 0,function*(){return _e(i,"HEAD",e,Object.assign(Object.assign({},t),{noResolveJson:!0}),s)})}function Jt(i,e,t,s,r){return X(this,void 0,void 0,function*(){return _e(i,"DELETE",e,s,r,t)})}var Ks=function(i,e,t,s){function r(n){return n instanceof t?n:new t(function(o){o(n)})}return new(t||(t=Promise))(function(n,o){function a(d){try{c(s.next(d))}catch(u){o(u)}}function l(d){try{c(s.throw(d))}catch(u){o(u)}}function c(d){d.done?n(d.value):r(d.value).then(a,l)}c((s=s.apply(i,e||[])).next())})};class zs{constructor(e,t){this.downloadFn=e,this.shouldThrowOnError=t}then(e,t){return this.execute().then(e,t)}execute(){return Ks(this,void 0,void 0,function*(){try{return{data:(yield this.downloadFn()).body,error:null}}catch(e){if(this.shouldThrowOnError)throw e;if(O(e))return{data:null,error:e};throw e}})}}var Js=function(i,e,t,s){function r(n){return n instanceof t?n:new t(function(o){o(n)})}return new(t||(t=Promise))(function(n,o){function a(d){try{c(s.next(d))}catch(u){o(u)}}function l(d){try{c(s.throw(d))}catch(u){o(u)}}function c(d){d.done?n(d.value):r(d.value).then(a,l)}c((s=s.apply(i,e||[])).next())})};class Vs{constructor(e,t){this.downloadFn=e,this.shouldThrowOnError=t}asStream(){return new zs(this.downloadFn,this.shouldThrowOnError)}then(e,t){return this.execute().then(e,t)}execute(){return Js(this,void 0,void 0,function*(){try{return{data:yield(yield this.downloadFn()).blob(),error:null}}catch(e){if(this.shouldThrowOnError)throw e;if(O(e))return{data:null,error:e};throw e}})}}var R=function(i,e,t,s){function r(n){return n instanceof t?n:new t(function(o){o(n)})}return new(t||(t=Promise))(function(n,o){function a(d){try{c(s.next(d))}catch(u){o(u)}}function l(d){try{c(s.throw(d))}catch(u){o(u)}}function c(d){d.done?n(d.value):r(d.value).then(a,l)}c((s=s.apply(i,e||[])).next())})};const Gs={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},kt={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};class Ys{constructor(e,t={},s,r){this.shouldThrowOnError=!1,this.url=e,this.headers=t,this.bucketId=s,this.fetch=zt(r)}throwOnError(){return this.shouldThrowOnError=!0,this}uploadOrUpdate(e,t,s,r){return R(this,void 0,void 0,function*(){try{let n;const o=Object.assign(Object.assign({},kt),r);let a=Object.assign(Object.assign({},this.headers),e==="POST"&&{"x-upsert":String(o.upsert)});const l=o.metadata;typeof Blob<"u"&&s instanceof Blob?(n=new FormData,n.append("cacheControl",o.cacheControl),l&&n.append("metadata",this.encodeMetadata(l)),n.append("",s)):typeof FormData<"u"&&s instanceof FormData?(n=s,n.append("cacheControl",o.cacheControl),l&&n.append("metadata",this.encodeMetadata(l))):(n=s,a["cache-control"]=`max-age=${o.cacheControl}`,a["content-type"]=o.contentType,l&&(a["x-metadata"]=this.toBase64(this.encodeMetadata(l)))),r?.headers&&(a=Object.assign(Object.assign({},a),r.headers));const c=this._removeEmptyFolders(t),d=this._getFinalPath(c),u=yield(e=="PUT"?Ge:N)(this.fetch,`${this.url}/object/${d}`,n,Object.assign({headers:a},o?.duplex?{duplex:o.duplex}:{}));return{data:{path:c,id:u.Id,fullPath:u.Key},error:null}}catch(n){if(this.shouldThrowOnError)throw n;if(O(n))return{data:null,error:n};throw n}})}upload(e,t,s){return R(this,void 0,void 0,function*(){return this.uploadOrUpdate("POST",e,t,s)})}uploadToSignedUrl(e,t,s,r){return R(this,void 0,void 0,function*(){const n=this._removeEmptyFolders(e),o=this._getFinalPath(n),a=new URL(this.url+`/object/upload/sign/${o}`);a.searchParams.set("token",t);try{let l;const c=Object.assign({upsert:kt.upsert},r),d=Object.assign(Object.assign({},this.headers),{"x-upsert":String(c.upsert)});typeof Blob<"u"&&s instanceof Blob?(l=new FormData,l.append("cacheControl",c.cacheControl),l.append("",s)):typeof FormData<"u"&&s instanceof FormData?(l=s,l.append("cacheControl",c.cacheControl)):(l=s,d["cache-control"]=`max-age=${c.cacheControl}`,d["content-type"]=c.contentType);const u=yield Ge(this.fetch,a.toString(),l,{headers:d});return{data:{path:n,fullPath:u.Key},error:null}}catch(l){if(this.shouldThrowOnError)throw l;if(O(l))return{data:null,error:l};throw l}})}createSignedUploadUrl(e,t){return R(this,void 0,void 0,function*(){try{let s=this._getFinalPath(e);const r=Object.assign({},this.headers);t?.upsert&&(r["x-upsert"]="true");const n=yield N(this.fetch,`${this.url}/object/upload/sign/${s}`,{},{headers:r}),o=new URL(this.url+n.url),a=o.searchParams.get("token");if(!a)throw new nt("No token returned by API");return{data:{signedUrl:o.toString(),path:e,token:a},error:null}}catch(s){if(this.shouldThrowOnError)throw s;if(O(s))return{data:null,error:s};throw s}})}update(e,t,s){return R(this,void 0,void 0,function*(){return this.uploadOrUpdate("PUT",e,t,s)})}move(e,t,s){return R(this,void 0,void 0,function*(){try{return{data:yield N(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:s?.destinationBucket},{headers:this.headers}),error:null}}catch(r){if(this.shouldThrowOnError)throw r;if(O(r))return{data:null,error:r};throw r}})}copy(e,t,s){return R(this,void 0,void 0,function*(){try{return{data:{path:(yield N(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:s?.destinationBucket},{headers:this.headers})).Key},error:null}}catch(r){if(this.shouldThrowOnError)throw r;if(O(r))return{data:null,error:r};throw r}})}createSignedUrl(e,t,s){return R(this,void 0,void 0,function*(){try{let r=this._getFinalPath(e),n=yield N(this.fetch,`${this.url}/object/sign/${r}`,Object.assign({expiresIn:t},s?.transform?{transform:s.transform}:{}),{headers:this.headers});const o=s?.download?`&download=${s.download===!0?"":s.download}`:"";return n={signedUrl:encodeURI(`${this.url}${n.signedURL}${o}`)},{data:n,error:null}}catch(r){if(this.shouldThrowOnError)throw r;if(O(r))return{data:null,error:r};throw r}})}createSignedUrls(e,t,s){return R(this,void 0,void 0,function*(){try{const r=yield N(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:t,paths:e},{headers:this.headers}),n=s?.download?`&download=${s.download===!0?"":s.download}`:"";return{data:r.map(o=>Object.assign(Object.assign({},o),{signedUrl:o.signedURL?encodeURI(`${this.url}${o.signedURL}${n}`):null})),error:null}}catch(r){if(this.shouldThrowOnError)throw r;if(O(r))return{data:null,error:r};throw r}})}download(e,t){const r=typeof t?.transform<"u"?"render/image/authenticated":"object",n=this.transformOptsToQueryString(t?.transform||{}),o=n?`?${n}`:"",a=this._getFinalPath(e),l=()=>je(this.fetch,`${this.url}/${r}/${a}${o}`,{headers:this.headers,noResolveJson:!0});return new Vs(l,this.shouldThrowOnError)}info(e){return R(this,void 0,void 0,function*(){const t=this._getFinalPath(e);try{const s=yield je(this.fetch,`${this.url}/object/info/${t}`,{headers:this.headers});return{data:Ve(s),error:null}}catch(s){if(this.shouldThrowOnError)throw s;if(O(s))return{data:null,error:s};throw s}})}exists(e){return R(this,void 0,void 0,function*(){const t=this._getFinalPath(e);try{return yield Hs(this.fetch,`${this.url}/object/${t}`,{headers:this.headers}),{data:!0,error:null}}catch(s){if(this.shouldThrowOnError)throw s;if(O(s)&&s instanceof Je){const r=s.originalError;if([400,404].includes(r?.status))return{data:!1,error:s}}throw s}})}getPublicUrl(e,t){const s=this._getFinalPath(e),r=[],n=t?.download?`download=${t.download===!0?"":t.download}`:"";n!==""&&r.push(n);const a=typeof t?.transform<"u"?"render/image":"object",l=this.transformOptsToQueryString(t?.transform||{});l!==""&&r.push(l);let c=r.join("&");return c!==""&&(c=`?${c}`),{data:{publicUrl:encodeURI(`${this.url}/${a}/public/${s}${c}`)}}}remove(e){return R(this,void 0,void 0,function*(){try{return{data:yield Jt(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}),error:null}}catch(t){if(this.shouldThrowOnError)throw t;if(O(t))return{data:null,error:t};throw t}})}list(e,t,s){return R(this,void 0,void 0,function*(){try{const r=Object.assign(Object.assign(Object.assign({},Gs),t),{prefix:e||""});return{data:yield N(this.fetch,`${this.url}/object/list/${this.bucketId}`,r,{headers:this.headers},s),error:null}}catch(r){if(this.shouldThrowOnError)throw r;if(O(r))return{data:null,error:r};throw r}})}listV2(e,t){return R(this,void 0,void 0,function*(){try{const s=Object.assign({},e);return{data:yield N(this.fetch,`${this.url}/object/list-v2/${this.bucketId}`,s,{headers:this.headers},t),error:null}}catch(s){if(this.shouldThrowOnError)throw s;if(O(s))return{data:null,error:s};throw s}})}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<"u"?Buffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e.replace(/^\/+/,"")}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}transformOptsToQueryString(e){const t=[];return e.width&&t.push(`width=${e.width}`),e.height&&t.push(`height=${e.height}`),e.resize&&t.push(`resize=${e.resize}`),e.format&&t.push(`format=${e.format}`),e.quality&&t.push(`quality=${e.quality}`),t.join("&")}}const Qs="2.12.2",Xs={"X-Client-Info":`storage-js/${Qs}`};var ie=function(i,e,t,s){function r(n){return n instanceof t?n:new t(function(o){o(n)})}return new(t||(t=Promise))(function(n,o){function a(d){try{c(s.next(d))}catch(u){o(u)}}function l(d){try{c(s.throw(d))}catch(u){o(u)}}function c(d){d.done?n(d.value):r(d.value).then(a,l)}c((s=s.apply(i,e||[])).next())})};class Zs{constructor(e,t={},s,r){this.shouldThrowOnError=!1;const n=new URL(e);r?.useNewHostname&&/supabase\.(co|in|red)$/.test(n.hostname)&&!n.hostname.includes("storage.supabase.")&&(n.hostname=n.hostname.replace("supabase.","storage.supabase.")),this.url=n.href,this.headers=Object.assign(Object.assign({},Xs),t),this.fetch=zt(s)}throwOnError(){return this.shouldThrowOnError=!0,this}listBuckets(){return ie(this,void 0,void 0,function*(){try{return{data:yield je(this.fetch,`${this.url}/bucket`,{headers:this.headers}),error:null}}catch(e){if(this.shouldThrowOnError)throw e;if(O(e))return{data:null,error:e};throw e}})}getBucket(e){return ie(this,void 0,void 0,function*(){try{return{data:yield je(this.fetch,`${this.url}/bucket/${e}`,{headers:this.headers}),error:null}}catch(t){if(this.shouldThrowOnError)throw t;if(O(t))return{data:null,error:t};throw t}})}createBucket(e,t={public:!1}){return ie(this,void 0,void 0,function*(){try{return{data:yield N(this.fetch,`${this.url}/bucket`,{id:e,name:e,type:t.type,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(s){if(this.shouldThrowOnError)throw s;if(O(s))return{data:null,error:s};throw s}})}updateBucket(e,t){return ie(this,void 0,void 0,function*(){try{return{data:yield Ge(this.fetch,`${this.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(s){if(this.shouldThrowOnError)throw s;if(O(s))return{data:null,error:s};throw s}})}emptyBucket(e){return ie(this,void 0,void 0,function*(){try{return{data:yield N(this.fetch,`${this.url}/bucket/${e}/empty`,{},{headers:this.headers}),error:null}}catch(t){if(this.shouldThrowOnError)throw t;if(O(t))return{data:null,error:t};throw t}})}deleteBucket(e){return ie(this,void 0,void 0,function*(){try{return{data:yield Jt(this.fetch,`${this.url}/bucket/${e}`,{},{headers:this.headers}),error:null}}catch(t){if(this.shouldThrowOnError)throw t;if(O(t))return{data:null,error:t};throw t}})}}class er extends Zs{constructor(e,t={},s,r){super(e,t,s,r)}from(e){return new Ys(this.url,this.headers,e,this.fetch)}}const tr="2.58.0";let ge="";typeof Deno<"u"?ge="deno":typeof document<"u"?ge="web":typeof navigator<"u"&&navigator.product==="ReactNative"?ge="react-native":ge="node";const sr={"X-Client-Info":`supabase-js-${ge}/${tr}`},rr={headers:sr},ir={schema:"public"},nr={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},or={};var ar=function(i,e,t,s){function r(n){return n instanceof t?n:new t(function(o){o(n)})}return new(t||(t=Promise))(function(n,o){function a(d){try{c(s.next(d))}catch(u){o(u)}}function l(d){try{c(s.throw(d))}catch(u){o(u)}}function c(d){d.done?n(d.value):r(d.value).then(a,l)}c((s=s.apply(i,e||[])).next())})};const lr=i=>{let e;return i?e=i:typeof fetch>"u"?e=Dt:e=fetch,(...t)=>e(...t)},cr=()=>typeof Headers>"u"?qt:Headers,dr=(i,e,t)=>{const s=lr(t),r=cr();return(n,o)=>ar(void 0,void 0,void 0,function*(){var a;const l=(a=yield e())!==null&&a!==void 0?a:i;let c=new r(o?.headers);return c.has("apikey")||c.set("apikey",i),c.has("Authorization")||c.set("Authorization",`Bearer ${l}`),s(n,Object.assign(Object.assign({},o),{headers:c}))})};var ur=function(i,e,t,s){function r(n){return n instanceof t?n:new t(function(o){o(n)})}return new(t||(t=Promise))(function(n,o){function a(d){try{c(s.next(d))}catch(u){o(u)}}function l(d){try{c(s.throw(d))}catch(u){o(u)}}function c(d){d.done?n(d.value):r(d.value).then(a,l)}c((s=s.apply(i,e||[])).next())})};function hr(i){return i.endsWith("/")?i:i+"/"}function fr(i,e){var t,s;const{db:r,auth:n,realtime:o,global:a}=i,{db:l,auth:c,realtime:d,global:u}=e,h={db:Object.assign(Object.assign({},l),r),auth:Object.assign(Object.assign({},c),n),realtime:Object.assign(Object.assign({},d),o),storage:{},global:Object.assign(Object.assign(Object.assign({},u),a),{headers:Object.assign(Object.assign({},(t=u?.headers)!==null&&t!==void 0?t:{}),(s=a?.headers)!==null&&s!==void 0?s:{})}),accessToken:()=>ur(this,void 0,void 0,function*(){return""})};return i.accessToken?h.accessToken=i.accessToken:delete h.accessToken,h}function pr(i){const e=i?.trim();if(!e)throw new Error("supabaseUrl is required.");if(!e.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");try{return new URL(hr(e))}catch{throw Error("Invalid supabaseUrl: Provided URL is malformed.")}}const Vt="2.72.0",ce=30*1e3,Ye=3,De=Ye*ce,gr="http://localhost:9999",mr="supabase.auth.token",vr={"X-Client-Info":`gotrue-js/${Vt}`},Qe="X-Supabase-Api-Version",Gt={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},wr=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,yr=600*1e3;class ot extends Error{constructor(e,t,s){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=s}}function y(i){return typeof i=="object"&&i!==null&&"__isAuthError"in i}class br extends ot{constructor(e,t,s){super(e,t,s),this.name="AuthApiError",this.status=t,this.code=s}}function _r(i){return y(i)&&i.name==="AuthApiError"}class Yt extends ot{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class J extends ot{constructor(e,t,s,r){super(e,s,r),this.name=t,this.status=s}}class K extends J{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function kr(i){return y(i)&&i.name==="AuthSessionMissingError"}class pe extends J{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class Ee extends J{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class Te extends J{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}function Sr(i){return y(i)&&i.name==="AuthImplicitGrantRedirectError"}class St extends J{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}class Xe extends J{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function qe(i){return y(i)&&i.name==="AuthRetryableFetchError"}class Et extends J{constructor(e,t,s){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=s}}class Ze extends J{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const Ae="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),Tt=` 	
\r=`.split(""),Er=(()=>{const i=new Array(128);for(let e=0;e<i.length;e+=1)i[e]=-1;for(let e=0;e<Tt.length;e+=1)i[Tt[e].charCodeAt(0)]=-2;for(let e=0;e<Ae.length;e+=1)i[Ae[e].charCodeAt(0)]=e;return i})();function $t(i,e,t){if(i!==null)for(e.queue=e.queue<<8|i,e.queuedBits+=8;e.queuedBits>=6;){const s=e.queue>>e.queuedBits-6&63;t(Ae[s]),e.queuedBits-=6}else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;e.queuedBits>=6;){const s=e.queue>>e.queuedBits-6&63;t(Ae[s]),e.queuedBits-=6}}function Qt(i,e,t){const s=Er[i];if(s>-1)for(e.queue=e.queue<<6|s,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(s===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(i)}"`)}}function Pt(i){const e=[],t=o=>{e.push(String.fromCodePoint(o))},s={utf8seq:0,codepoint:0},r={queue:0,queuedBits:0},n=o=>{Pr(o,s,t)};for(let o=0;o<i.length;o+=1)Qt(i.charCodeAt(o),r,n);return e.join("")}function Tr(i,e){if(i<=127){e(i);return}else if(i<=2047){e(192|i>>6),e(128|i&63);return}else if(i<=65535){e(224|i>>12),e(128|i>>6&63),e(128|i&63);return}else if(i<=1114111){e(240|i>>18),e(128|i>>12&63),e(128|i>>6&63),e(128|i&63);return}throw new Error(`Unrecognized Unicode codepoint: ${i.toString(16)}`)}function $r(i,e){for(let t=0;t<i.length;t+=1){let s=i.charCodeAt(t);if(s>55295&&s<=56319){const r=(s-55296)*1024&65535;s=(i.charCodeAt(t+1)-56320&65535|r)+65536,t+=1}Tr(s,e)}}function Pr(i,e,t){if(e.utf8seq===0){if(i<=127){t(i);return}for(let s=1;s<6;s+=1)if((i>>7-s&1)===0){e.utf8seq=s;break}if(e.utf8seq===2)e.codepoint=i&31;else if(e.utf8seq===3)e.codepoint=i&15;else if(e.utf8seq===4)e.codepoint=i&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(i<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|i&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function Or(i){const e=[],t={queue:0,queuedBits:0},s=r=>{e.push(r)};for(let r=0;r<i.length;r+=1)Qt(i.charCodeAt(r),t,s);return new Uint8Array(e)}function Ir(i){const e=[];return $r(i,t=>e.push(t)),new Uint8Array(e)}function jr(i){const e=[],t={queue:0,queuedBits:0},s=r=>{e.push(r)};return i.forEach(r=>$t(r,t,s)),$t(null,t,s),e.join("")}function Ar(i){return Math.round(Date.now()/1e3)+i}function xr(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(i){const e=Math.random()*16|0;return(i=="x"?e:e&3|8).toString(16)})}const L=()=>typeof window<"u"&&typeof document<"u",V={tested:!1,writable:!1},Xt=()=>{if(!L())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(V.tested)return V.writable;const i=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(i,i),globalThis.localStorage.removeItem(i),V.tested=!0,V.writable=!0}catch{V.tested=!0,V.writable=!1}return V.writable};function Rr(i){const e={},t=new URL(i);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((r,n)=>{e[n]=r})}catch{}return t.searchParams.forEach((s,r)=>{e[r]=s}),e}const Zt=i=>{let e;return i?e=i:typeof fetch>"u"?e=(...t)=>F(async()=>{const{default:s}=await Promise.resolve().then(()=>he);return{default:s}},void 0).then(({default:s})=>s(...t)):e=fetch,(...t)=>e(...t)},Cr=i=>typeof i=="object"&&i!==null&&"status"in i&&"ok"in i&&"json"in i&&typeof i.json=="function",de=async(i,e,t)=>{await i.setItem(e,JSON.stringify(t))},G=async(i,e)=>{const t=await i.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return t}},H=async(i,e)=>{await i.removeItem(e)};class xe{constructor(){this.promise=new xe.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}xe.promiseConstructor=Promise;function Ne(i){const e=i.split(".");if(e.length!==3)throw new Ze("Invalid JWT structure");for(let s=0;s<e.length;s++)if(!wr.test(e[s]))throw new Ze("JWT not in base64url format");return{header:JSON.parse(Pt(e[0])),payload:JSON.parse(Pt(e[1])),signature:Or(e[2]),raw:{header:e[0],payload:e[1]}}}async function Lr(i){return await new Promise(e=>{setTimeout(()=>e(null),i)})}function Ur(i,e){return new Promise((s,r)=>{(async()=>{for(let n=0;n<1/0;n++)try{const o=await i(n);if(!e(n,null,o)){s(o);return}}catch(o){if(!e(n,o)){r(o);return}}})()})}function Dr(i){return("0"+i.toString(16)).substr(-2)}function qr(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",s=t.length;let r="";for(let n=0;n<56;n++)r+=t.charAt(Math.floor(Math.random()*s));return r}return crypto.getRandomValues(e),Array.from(e,Dr).join("")}async function Nr(i){const t=new TextEncoder().encode(i),s=await crypto.subtle.digest("SHA-256",t),r=new Uint8Array(s);return Array.from(r).map(n=>String.fromCharCode(n)).join("")}async function Br(i){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),i;const t=await Nr(i);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function ne(i,e,t=!1){const s=qr();let r=s;t&&(r+="/PASSWORD_RECOVERY"),await de(i,`${e}-code-verifier`,r);const n=await Br(s);return[n,s===n?"plain":"s256"]}const Mr=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function Fr(i){const e=i.headers.get(Qe);if(!e||!e.match(Mr))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function Wr(i){if(!i)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(i<=e)throw new Error("JWT has expired")}function Hr(i){switch(i){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}const Kr=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;function oe(i){if(!Kr.test(i))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function Be(){const i={};return new Proxy(i,{get:(e,t)=>{if(t==="__isUserNotAvailableProxy")return!0;if(typeof t=="symbol"){const s=t.toString();if(s==="Symbol(Symbol.toPrimitive)"||s==="Symbol(Symbol.toStringTag)"||s==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function Ot(i){return JSON.parse(JSON.stringify(i))}var zr=function(i,e){var t={};for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&e.indexOf(s)<0&&(t[s]=i[s]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(i);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(i,s[r])&&(t[s[r]]=i[s[r]]);return t};const Y=i=>i.msg||i.message||i.error_description||i.error||JSON.stringify(i),Jr=[502,503,504];async function It(i){var e;if(!Cr(i))throw new Xe(Y(i),0);if(Jr.includes(i.status))throw new Xe(Y(i),i.status);let t;try{t=await i.json()}catch(n){throw new Yt(Y(n),n)}let s;const r=Fr(i);if(r&&r.getTime()>=Gt["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?s=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(s=t.error_code),s){if(s==="weak_password")throw new Et(Y(t),i.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(s==="session_not_found")throw new K}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((n,o)=>n&&typeof o=="string",!0))throw new Et(Y(t),i.status,t.weak_password.reasons);throw new br(Y(t),i.status||500,s)}const Vr=(i,e,t,s)=>{const r={method:i,headers:e?.headers||{}};return i==="GET"?r:(r.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),r.body=JSON.stringify(s),Object.assign(Object.assign({},r),t))};async function b(i,e,t,s){var r;const n=Object.assign({},s?.headers);n[Qe]||(n[Qe]=Gt["2024-01-01"].name),s?.jwt&&(n.Authorization=`Bearer ${s.jwt}`);const o=(r=s?.query)!==null&&r!==void 0?r:{};s?.redirectTo&&(o.redirect_to=s.redirectTo);const a=Object.keys(o).length?"?"+new URLSearchParams(o).toString():"",l=await Gr(i,e,t+a,{headers:n,noResolveJson:s?.noResolveJson},{},s?.body);return s?.xform?s?.xform(l):{data:Object.assign({},l),error:null}}async function Gr(i,e,t,s,r,n){const o=Vr(e,s,r,n);let a;try{a=await i(t,Object.assign({},o))}catch(l){throw console.error(l),new Xe(Y(l),0)}if(a.ok||await It(a),s?.noResolveJson)return a;try{return await a.json()}catch(l){await It(l)}}function q(i){var e;let t=null;Zr(i)&&(t=Object.assign({},i),i.expires_at||(t.expires_at=Ar(i.expires_in)));const s=(e=i.user)!==null&&e!==void 0?e:i;return{data:{session:t,user:s},error:null}}function jt(i){const e=q(i);return!e.error&&i.weak_password&&typeof i.weak_password=="object"&&Array.isArray(i.weak_password.reasons)&&i.weak_password.reasons.length&&i.weak_password.message&&typeof i.weak_password.message=="string"&&i.weak_password.reasons.reduce((t,s)=>t&&typeof s=="string",!0)&&(e.data.weak_password=i.weak_password),e}function z(i){var e;return{data:{user:(e=i.user)!==null&&e!==void 0?e:i},error:null}}function Yr(i){return{data:i,error:null}}function Qr(i){const{action_link:e,email_otp:t,hashed_token:s,redirect_to:r,verification_type:n}=i,o=zr(i,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),a={action_link:e,email_otp:t,hashed_token:s,redirect_to:r,verification_type:n},l=Object.assign({},o);return{data:{properties:a,user:l},error:null}}function Xr(i){return i}function Zr(i){return i.access_token&&i.refresh_token&&i.expires_in}const Me=["global","local","others"];var ei=function(i,e){var t={};for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&e.indexOf(s)<0&&(t[s]=i[s]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(i);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(i,s[r])&&(t[s[r]]=i[s[r]]);return t};class ti{constructor({url:e="",headers:t={},fetch:s}){this.url=e,this.headers=t,this.fetch=Zt(s),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async signOut(e,t=Me[0]){if(Me.indexOf(t)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${Me.join(", ")}`);try{return await b(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(s){if(y(s))return{data:null,error:s};throw s}}async inviteUserByEmail(e,t={}){try{return await b(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:z})}catch(s){if(y(s))return{data:{user:null},error:s};throw s}}async generateLink(e){try{const{options:t}=e,s=ei(e,["options"]),r=Object.assign(Object.assign({},s),t);return"newEmail"in s&&(r.new_email=s?.newEmail,delete r.newEmail),await b(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:r,headers:this.headers,xform:Qr,redirectTo:t?.redirectTo})}catch(t){if(y(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await b(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:z})}catch(t){if(y(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,s,r,n,o,a,l;try{const c={nextPage:null,lastPage:0,total:0},d=await b(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(s=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&s!==void 0?s:"",per_page:(n=(r=e?.perPage)===null||r===void 0?void 0:r.toString())!==null&&n!==void 0?n:""},xform:Xr});if(d.error)throw d.error;const u=await d.json(),h=(o=d.headers.get("x-total-count"))!==null&&o!==void 0?o:0,f=(l=(a=d.headers.get("link"))===null||a===void 0?void 0:a.split(","))!==null&&l!==void 0?l:[];return f.length>0&&(f.forEach(p=>{const g=parseInt(p.split(";")[0].split("=")[1].substring(0,1)),m=JSON.parse(p.split(";")[1].split("=")[1]);c[`${m}Page`]=g}),c.total=parseInt(h)),{data:Object.assign(Object.assign({},u),c),error:null}}catch(c){if(y(c))return{data:{users:[]},error:c};throw c}}async getUserById(e){oe(e);try{return await b(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:z})}catch(t){if(y(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){oe(e);try{return await b(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:z})}catch(s){if(y(s))return{data:{user:null},error:s};throw s}}async deleteUser(e,t=!1){oe(e);try{return await b(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},xform:z})}catch(s){if(y(s))return{data:{user:null},error:s};throw s}}async _listFactors(e){oe(e.userId);try{const{data:t,error:s}=await b(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:r=>({data:{factors:r},error:null})});return{data:t,error:s}}catch(t){if(y(t))return{data:null,error:t};throw t}}async _deleteFactor(e){oe(e.userId),oe(e.id);try{return{data:await b(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(y(t))return{data:null,error:t};throw t}}}function At(i={}){return{getItem:e=>i[e]||null,setItem:(e,t)=>{i[e]=t},removeItem:e=>{delete i[e]}}}function si(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}const ae={debug:!!(globalThis&&Xt()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")};class es extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}class ri extends es{}async function ii(i,e,t){ae.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",i,e);const s=new globalThis.AbortController;return e>0&&setTimeout(()=>{s.abort(),ae.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",i)},e),await Promise.resolve().then(()=>globalThis.navigator.locks.request(i,e===0?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:s.signal},async r=>{if(r){ae.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",i,r.name);try{return await t()}finally{ae.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",i,r.name)}}else{if(e===0)throw ae.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",i),new ri(`Acquiring an exclusive Navigator LockManager lock "${i}" immediately failed`);if(ae.debug)try{const n=await globalThis.navigator.locks.query();console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(n,null,"  "))}catch(n){console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",n)}return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await t()}}))}function ts(i){if(!/^0x[a-fA-F0-9]{40}$/.test(i))throw new Error(`@supabase/auth-js: Address "${i}" is invalid.`);return i.toLowerCase()}function ni(i){return parseInt(i,16)}function oi(i){const e=new TextEncoder().encode(i);return"0x"+Array.from(e,s=>s.toString(16).padStart(2,"0")).join("")}function ai(i){var e;const{chainId:t,domain:s,expirationTime:r,issuedAt:n=new Date,nonce:o,notBefore:a,requestId:l,resources:c,scheme:d,uri:u,version:h}=i;{if(!Number.isInteger(t))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!s)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');if(o&&o.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${o}`);if(!u)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');if(h!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${h}`);if(!((e=i.statement)===null||e===void 0)&&e.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${i.statement}`)}const f=ts(i.address),p=d?`${d}://${s}`:s,g=i.statement?`${i.statement}
`:"",m=`${p} wants you to sign in with your Ethereum account:
${f}

${g}`;let S=`URI: ${u}
Version: ${h}
Chain ID: ${t}${o?`
Nonce: ${o}`:""}
Issued At: ${n.toISOString()}`;if(r&&(S+=`
Expiration Time: ${r.toISOString()}`),a&&(S+=`
Not Before: ${a.toISOString()}`),l&&(S+=`
Request ID: ${l}`),c){let w=`
Resources:`;for(const v of c){if(!v||typeof v!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${v}`);w+=`
- ${v}`}S+=w}return`${m}
${S}`}si();const li={url:gr,storageKey:mr,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:vr,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1};async function xt(i,e,t){return await t()}const le={};class be{constructor(e){var t,s;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=be.nextInstanceID,be.nextInstanceID+=1,this.instanceID>0&&L()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");const r=Object.assign(Object.assign({},li),e);if(this.logDebugMessages=!!r.debug,typeof r.debug=="function"&&(this.logger=r.debug),this.persistSession=r.persistSession,this.storageKey=r.storageKey,this.autoRefreshToken=r.autoRefreshToken,this.admin=new ti({url:r.url,headers:r.headers,fetch:r.fetch}),this.url=r.url,this.headers=r.headers,this.fetch=Zt(r.fetch),this.lock=r.lock||xt,this.detectSessionInUrl=r.detectSessionInUrl,this.flowType=r.flowType,this.hasCustomAuthorizationHeader=r.hasCustomAuthorizationHeader,r.lock?this.lock=r.lock:L()&&(!((t=globalThis?.navigator)===null||t===void 0)&&t.locks)?this.lock=ii:this.lock=xt,this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this)},this.persistSession?(r.storage?this.storage=r.storage:Xt()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=At(this.memoryStorage)),r.userStorage&&(this.userStorage=r.userStorage)):(this.memoryStorage={},this.storage=At(this.memoryStorage)),L()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(n){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",n)}(s=this.broadcastChannel)===null||s===void 0||s.addEventListener("message",async n=>{this._debug("received broadcast notification from other tab or client",n),await this._notifyAllSubscribers(n.data.event,n.data.session,!1)})}this.initialize()}get jwks(){var e,t;return(t=(e=le[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&t!==void 0?t:{keys:[]}}set jwks(e){le[this.storageKey]=Object.assign(Object.assign({},le[this.storageKey]),{jwks:e})}get jwks_cached_at(){var e,t;return(t=(e=le[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&t!==void 0?t:Number.MIN_SAFE_INTEGER}set jwks_cached_at(e){le[this.storageKey]=Object.assign(Object.assign({},le[this.storageKey]),{cachedAt:e})}_debug(...e){return this.logDebugMessages&&this.logger(`GoTrueClient@${this.instanceID} (${Vt}) ${new Date().toISOString()}`,...e),this}async initialize(){return this.initializePromise?await this.initializePromise:(this.initializePromise=(async()=>await this._acquireLock(-1,async()=>await this._initialize()))(),await this.initializePromise)}async _initialize(){var e;try{const t=Rr(window.location.href);let s="none";if(this._isImplicitGrantCallback(t)?s="implicit":await this._isPKCECallback(t)&&(s="pkce"),L()&&this.detectSessionInUrl&&s!=="none"){const{data:r,error:n}=await this._getSessionFromURL(t,s);if(n){if(this._debug("#_initialize()","error detecting session from URL",n),Sr(n)){const l=(e=n.details)===null||e===void 0?void 0:e.code;if(l==="identity_already_exists"||l==="identity_not_found"||l==="single_identity_not_deletable")return{error:n}}return await this._removeSession(),{error:n}}const{session:o,redirectType:a}=r;return this._debug("#_initialize()","detected session in URL",o,"redirect type",a),await this._saveSession(o),setTimeout(async()=>{a==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",o):await this._notifyAllSubscribers("SIGNED_IN",o)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return y(t)?{error:t}:{error:new Yt("Unexpected error during initialization",t)}}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,s,r;try{const n=await b(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(s=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&s!==void 0?s:{},gotrue_meta_security:{captcha_token:(r=e?.options)===null||r===void 0?void 0:r.captchaToken}},xform:q}),{data:o,error:a}=n;if(a||!o)return{data:{user:null,session:null},error:a};const l=o.session,c=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(n){if(y(n))return{data:{user:null,session:null},error:n};throw n}}async signUp(e){var t,s,r;try{let n;if("email"in e){const{email:d,password:u,options:h}=e;let f=null,p=null;this.flowType==="pkce"&&([f,p]=await ne(this.storage,this.storageKey)),n=await b(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:h?.emailRedirectTo,body:{email:d,password:u,data:(t=h?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:h?.captchaToken},code_challenge:f,code_challenge_method:p},xform:q})}else if("phone"in e){const{phone:d,password:u,options:h}=e;n=await b(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:d,password:u,data:(s=h?.data)!==null&&s!==void 0?s:{},channel:(r=h?.channel)!==null&&r!==void 0?r:"sms",gotrue_meta_security:{captcha_token:h?.captchaToken}},xform:q})}else throw new Ee("You must provide either an email or phone number and a password");const{data:o,error:a}=n;if(a||!o)return{data:{user:null,session:null},error:a};const l=o.session,c=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(n){if(y(n))return{data:{user:null,session:null},error:n};throw n}}async signInWithPassword(e){try{let t;if("email"in e){const{email:n,password:o,options:a}=e;t=await b(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:n,password:o,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:jt})}else if("phone"in e){const{phone:n,password:o,options:a}=e;t=await b(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:n,password:o,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:jt})}else throw new Ee("You must provide either an email or phone number and a password");const{data:s,error:r}=t;return r?{data:{user:null,session:null},error:r}:!s||!s.session||!s.user?{data:{user:null,session:null},error:new pe}:(s.session&&(await this._saveSession(s.session),await this._notifyAllSubscribers("SIGNED_IN",s.session)),{data:Object.assign({user:s.user,session:s.session},s.weak_password?{weakPassword:s.weak_password}:null),error:r})}catch(t){if(y(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOAuth(e){var t,s,r,n;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(s=e.options)===null||s===void 0?void 0:s.scopes,queryParams:(r=e.options)===null||r===void 0?void 0:r.queryParams,skipBrowserRedirect:(n=e.options)===null||n===void 0?void 0:n.skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.initializePromise,this._acquireLock(-1,async()=>this._exchangeCodeForSession(e))}async signInWithWeb3(e){const{chain:t}=e;switch(t){case"ethereum":return await this.signInWithEthereum(e);case"solana":return await this.signInWithSolana(e);default:throw new Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){var t,s,r,n,o,a,l,c,d,u,h;let f,p;if("message"in e)f=e.message,p=e.signature;else{const{chain:g,wallet:m,statement:S,options:w}=e;let v;if(L())if(typeof m=="object")v=m;else{const B=window;if("ethereum"in B&&typeof B.ethereum=="object"&&"request"in B.ethereum&&typeof B.ethereum.request=="function")v=B.ethereum;else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")}else{if(typeof m!="object"||!w?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");v=m}const _=new URL((t=w?.url)!==null&&t!==void 0?t:window.location.href),P=await v.request({method:"eth_requestAccounts"}).then(B=>B).catch(()=>{throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")});if(!P||P.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");const E=ts(P[0]);let I=(s=w?.signInWithEthereum)===null||s===void 0?void 0:s.chainId;if(!I){const B=await v.request({method:"eth_chainId"});I=ni(B)}const W={domain:_.host,address:E,statement:S,uri:_.href,version:"1",chainId:I,nonce:(r=w?.signInWithEthereum)===null||r===void 0?void 0:r.nonce,issuedAt:(o=(n=w?.signInWithEthereum)===null||n===void 0?void 0:n.issuedAt)!==null&&o!==void 0?o:new Date,expirationTime:(a=w?.signInWithEthereum)===null||a===void 0?void 0:a.expirationTime,notBefore:(l=w?.signInWithEthereum)===null||l===void 0?void 0:l.notBefore,requestId:(c=w?.signInWithEthereum)===null||c===void 0?void 0:c.requestId,resources:(d=w?.signInWithEthereum)===null||d===void 0?void 0:d.resources};f=ai(W),p=await v.request({method:"personal_sign",params:[oi(f),E]})}try{const{data:g,error:m}=await b(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"ethereum",message:f,signature:p},!((u=e.options)===null||u===void 0)&&u.captchaToken?{gotrue_meta_security:{captcha_token:(h=e.options)===null||h===void 0?void 0:h.captchaToken}}:null),xform:q});if(m)throw m;return!g||!g.session||!g.user?{data:{user:null,session:null},error:new pe}:(g.session&&(await this._saveSession(g.session),await this._notifyAllSubscribers("SIGNED_IN",g.session)),{data:Object.assign({},g),error:m})}catch(g){if(y(g))return{data:{user:null,session:null},error:g};throw g}}async signInWithSolana(e){var t,s,r,n,o,a,l,c,d,u,h,f;let p,g;if("message"in e)p=e.message,g=e.signature;else{const{chain:m,wallet:S,statement:w,options:v}=e;let _;if(L())if(typeof S=="object")_=S;else{const E=window;if("solana"in E&&typeof E.solana=="object"&&("signIn"in E.solana&&typeof E.solana.signIn=="function"||"signMessage"in E.solana&&typeof E.solana.signMessage=="function"))_=E.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof S!="object"||!v?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");_=S}const P=new URL((t=v?.url)!==null&&t!==void 0?t:window.location.href);if("signIn"in _&&_.signIn){const E=await _.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},v?.signInWithSolana),{version:"1",domain:P.host,uri:P.href}),w?{statement:w}:null));let I;if(Array.isArray(E)&&E[0]&&typeof E[0]=="object")I=E[0];else if(E&&typeof E=="object"&&"signedMessage"in E&&"signature"in E)I=E;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in I&&"signature"in I&&(typeof I.signedMessage=="string"||I.signedMessage instanceof Uint8Array)&&I.signature instanceof Uint8Array)p=typeof I.signedMessage=="string"?I.signedMessage:new TextDecoder().decode(I.signedMessage),g=I.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in _)||typeof _.signMessage!="function"||!("publicKey"in _)||typeof _!="object"||!_.publicKey||!("toBase58"in _.publicKey)||typeof _.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");p=[`${P.host} wants you to sign in with your Solana account:`,_.publicKey.toBase58(),...w?["",w,""]:[""],"Version: 1",`URI: ${P.href}`,`Issued At: ${(r=(s=v?.signInWithSolana)===null||s===void 0?void 0:s.issuedAt)!==null&&r!==void 0?r:new Date().toISOString()}`,...!((n=v?.signInWithSolana)===null||n===void 0)&&n.notBefore?[`Not Before: ${v.signInWithSolana.notBefore}`]:[],...!((o=v?.signInWithSolana)===null||o===void 0)&&o.expirationTime?[`Expiration Time: ${v.signInWithSolana.expirationTime}`]:[],...!((a=v?.signInWithSolana)===null||a===void 0)&&a.chainId?[`Chain ID: ${v.signInWithSolana.chainId}`]:[],...!((l=v?.signInWithSolana)===null||l===void 0)&&l.nonce?[`Nonce: ${v.signInWithSolana.nonce}`]:[],...!((c=v?.signInWithSolana)===null||c===void 0)&&c.requestId?[`Request ID: ${v.signInWithSolana.requestId}`]:[],...!((u=(d=v?.signInWithSolana)===null||d===void 0?void 0:d.resources)===null||u===void 0)&&u.length?["Resources",...v.signInWithSolana.resources.map(I=>`- ${I}`)]:[]].join(`
`);const E=await _.signMessage(new TextEncoder().encode(p),"utf8");if(!E||!(E instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");g=E}}try{const{data:m,error:S}=await b(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:p,signature:jr(g)},!((h=e.options)===null||h===void 0)&&h.captchaToken?{gotrue_meta_security:{captcha_token:(f=e.options)===null||f===void 0?void 0:f.captchaToken}}:null),xform:q});if(S)throw S;return!m||!m.session||!m.user?{data:{user:null,session:null},error:new pe}:(m.session&&(await this._saveSession(m.session),await this._notifyAllSubscribers("SIGNED_IN",m.session)),{data:Object.assign({},m),error:S})}catch(m){if(y(m))return{data:{user:null,session:null},error:m};throw m}}async _exchangeCodeForSession(e){const t=await G(this.storage,`${this.storageKey}-code-verifier`),[s,r]=(t??"").split("/");try{const{data:n,error:o}=await b(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:s},xform:q});if(await H(this.storage,`${this.storageKey}-code-verifier`),o)throw o;return!n||!n.session||!n.user?{data:{user:null,session:null,redirectType:null},error:new pe}:(n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",n.session)),{data:Object.assign(Object.assign({},n),{redirectType:r??null}),error:o})}catch(n){if(y(n))return{data:{user:null,session:null,redirectType:null},error:n};throw n}}async signInWithIdToken(e){try{const{options:t,provider:s,token:r,access_token:n,nonce:o}=e,a=await b(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:s,id_token:r,access_token:n,nonce:o,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:q}),{data:l,error:c}=a;return c?{data:{user:null,session:null},error:c}:!l||!l.session||!l.user?{data:{user:null,session:null},error:new pe}:(l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers("SIGNED_IN",l.session)),{data:l,error:c})}catch(t){if(y(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOtp(e){var t,s,r,n,o;try{if("email"in e){const{email:a,options:l}=e;let c=null,d=null;this.flowType==="pkce"&&([c,d]=await ne(this.storage,this.storageKey));const{error:u}=await b(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:a,data:(t=l?.data)!==null&&t!==void 0?t:{},create_user:(s=l?.shouldCreateUser)!==null&&s!==void 0?s:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},code_challenge:c,code_challenge_method:d},redirectTo:l?.emailRedirectTo});return{data:{user:null,session:null},error:u}}if("phone"in e){const{phone:a,options:l}=e,{data:c,error:d}=await b(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:a,data:(r=l?.data)!==null&&r!==void 0?r:{},create_user:(n=l?.shouldCreateUser)!==null&&n!==void 0?n:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},channel:(o=l?.channel)!==null&&o!==void 0?o:"sms"}});return{data:{user:null,session:null,messageId:c?.message_id},error:d}}throw new Ee("You must provide either an email or phone number.")}catch(a){if(y(a))return{data:{user:null,session:null},error:a};throw a}}async verifyOtp(e){var t,s;try{let r,n;"options"in e&&(r=(t=e.options)===null||t===void 0?void 0:t.redirectTo,n=(s=e.options)===null||s===void 0?void 0:s.captchaToken);const{data:o,error:a}=await b(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:n}}),redirectTo:r,xform:q});if(a)throw a;if(!o)throw new Error("An error occurred on token verification.");const l=o.session,c=o.user;return l?.access_token&&(await this._saveSession(l),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(r){if(y(r))return{data:{user:null,session:null},error:r};throw r}}async signInWithSSO(e){var t,s,r;try{let n=null,o=null;return this.flowType==="pkce"&&([n,o]=await ne(this.storage,this.storageKey)),await b(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:(s=(t=e.options)===null||t===void 0?void 0:t.redirectTo)!==null&&s!==void 0?s:void 0}),!((r=e?.options)===null||r===void 0)&&r.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:n,code_challenge_method:o}),headers:this.headers,xform:Yr})}catch(n){if(y(n))return{data:null,error:n};throw n}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:s}=e;if(s)throw s;if(!t)throw new K;const{error:r}=await b(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return{data:{user:null,session:null},error:r}})}catch(e){if(y(e))return{data:{user:null,session:null},error:e};throw e}}async resend(e){try{const t=`${this.url}/resend`;if("email"in e){const{email:s,type:r,options:n}=e,{error:o}=await b(this.fetch,"POST",t,{headers:this.headers,body:{email:s,type:r,gotrue_meta_security:{captcha_token:n?.captchaToken}},redirectTo:n?.emailRedirectTo});return{data:{user:null,session:null},error:o}}else if("phone"in e){const{phone:s,type:r,options:n}=e,{data:o,error:a}=await b(this.fetch,"POST",t,{headers:this.headers,body:{phone:s,type:r,gotrue_meta_security:{captcha_token:n?.captchaToken}}});return{data:{user:null,session:null,messageId:o?.message_id},error:a}}throw new Ee("You must provide either an email or phone number and a type")}catch(t){if(y(t))return{data:{user:null,session:null},error:t};throw t}}async getSession(){return await this.initializePromise,await this._acquireLock(-1,async()=>this._useSession(async t=>t))}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const s=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),r=(async()=>(await s,await t()))();return this.pendingInLock.push((async()=>{try{await r}catch{}})()),r}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const s=t();for(this.pendingInLock.push((async()=>{try{await s}catch{}})()),await s;this.pendingInLock.length;){const r=[...this.pendingInLock];await Promise.all(r),this.pendingInLock.splice(0,r.length)}return await s}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await G(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const s=e.expires_at?e.expires_at*1e3-Date.now()<De:!1;if(this._debug("#__loadSession()",`session has${s?"":" not"} expired`,"expires_at",e.expires_at),!s){if(this.userStorage){const o=await G(this.userStorage,this.storageKey+"-user");o?.user?e.user=o.user:e.user=Be()}if(this.storage.isServer&&e.user){let o=this.suppressGetSessionWarning;e=new Proxy(e,{get:(l,c,d)=>(!o&&c==="user"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),o=!0,this.suppressGetSessionWarning=!0),Reflect.get(l,c,d))})}return{data:{session:e},error:null}}const{session:r,error:n}=await this._callRefreshToken(e.refresh_token);return n?{data:{session:null},error:n}:{data:{session:r},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser(e){return e?await this._getUser(e):(await this.initializePromise,await this._acquireLock(-1,async()=>await this._getUser()))}async _getUser(e){try{return e?await b(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:z}):await this._useSession(async t=>{var s,r,n;const{data:o,error:a}=t;if(a)throw a;return!(!((s=o.session)===null||s===void 0)&&s.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new K}:await b(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(n=(r=o.session)===null||r===void 0?void 0:r.access_token)!==null&&n!==void 0?n:void 0,xform:z})})}catch(t){if(y(t))return kr(t)&&(await this._removeSession(),await H(this.storage,`${this.storageKey}-code-verifier`)),{data:{user:null},error:t};throw t}}async updateUser(e,t={}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._updateUser(e,t))}async _updateUser(e,t={}){try{return await this._useSession(async s=>{const{data:r,error:n}=s;if(n)throw n;if(!r.session)throw new K;const o=r.session;let a=null,l=null;this.flowType==="pkce"&&e.email!=null&&([a,l]=await ne(this.storage,this.storageKey));const{data:c,error:d}=await b(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:t?.emailRedirectTo,body:Object.assign(Object.assign({},e),{code_challenge:a,code_challenge_method:l}),jwt:o.access_token,xform:z});if(d)throw d;return o.user=c.user,await this._saveSession(o),await this._notifyAllSubscribers("USER_UPDATED",o),{data:{user:o.user},error:null}})}catch(s){if(y(s))return{data:{user:null},error:s};throw s}}async setSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._setSession(e))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new K;const t=Date.now()/1e3;let s=t,r=!0,n=null;const{payload:o}=Ne(e.access_token);if(o.exp&&(s=o.exp,r=s<=t),r){const{session:a,error:l}=await this._callRefreshToken(e.refresh_token);if(l)return{data:{user:null,session:null},error:l};if(!a)return{data:{user:null,session:null},error:null};n=a}else{const{data:a,error:l}=await this._getUser(e.access_token);if(l)throw l;n={access_token:e.access_token,refresh_token:e.refresh_token,user:a.user,token_type:"bearer",expires_in:s-t,expires_at:s},await this._saveSession(n),await this._notifyAllSubscribers("SIGNED_IN",n)}return{data:{user:n.user,session:n},error:null}}catch(t){if(y(t))return{data:{session:null,user:null},error:t};throw t}}async refreshSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._refreshSession(e))}async _refreshSession(e){try{return await this._useSession(async t=>{var s;if(!e){const{data:o,error:a}=t;if(a)throw a;e=(s=o.session)!==null&&s!==void 0?s:void 0}if(!e?.refresh_token)throw new K;const{session:r,error:n}=await this._callRefreshToken(e.refresh_token);return n?{data:{user:null,session:null},error:n}:r?{data:{user:r.user,session:r},error:null}:{data:{user:null,session:null},error:null}})}catch(t){if(y(t))return{data:{user:null,session:null},error:t};throw t}}async _getSessionFromURL(e,t){try{if(!L())throw new Te("No browser detected.");if(e.error||e.error_description||e.error_code)throw new Te(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new St("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new Te("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new St("No code detected.");const{data:w,error:v}=await this._exchangeCodeForSession(e.code);if(v)throw v;const _=new URL(window.location.href);return _.searchParams.delete("code"),window.history.replaceState(window.history.state,"",_.toString()),{data:{session:w.session,redirectType:null},error:null}}const{provider_token:s,provider_refresh_token:r,access_token:n,refresh_token:o,expires_in:a,expires_at:l,token_type:c}=e;if(!n||!a||!o||!c)throw new Te("No session defined in URL");const d=Math.round(Date.now()/1e3),u=parseInt(a);let h=d+u;l&&(h=parseInt(l));const f=h-d;f*1e3<=ce&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${u}s`);const p=h-u;d-p>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",p,h,d):d-p<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",p,h,d);const{data:g,error:m}=await this._getUser(n);if(m)throw m;const S={provider_token:s,provider_refresh_token:r,access_token:n,expires_in:u,expires_at:h,refresh_token:o,token_type:c,user:g.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{data:{session:S,redirectType:e.type},error:null}}catch(s){if(y(s))return{data:{session:null,redirectType:null},error:s};throw s}}_isImplicitGrantCallback(e){return!!(e.access_token||e.error_description)}async _isPKCECallback(e){const t=await G(this.storage,`${this.storageKey}-code-verifier`);return!!(e.code&&t)}async signOut(e={scope:"global"}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._signOut(e))}async _signOut({scope:e}={scope:"global"}){return await this._useSession(async t=>{var s;const{data:r,error:n}=t;if(n)return{error:n};const o=(s=r.session)===null||s===void 0?void 0:s.access_token;if(o){const{error:a}=await this.admin.signOut(o,e);if(a&&!(_r(a)&&(a.status===404||a.status===401||a.status===403)))return{error:a}}return e!=="others"&&(await this._removeSession(),await H(this.storage,`${this.storageKey}-code-verifier`)),{error:null}})}onAuthStateChange(e){const t=xr(),s={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,s),(async()=>(await this.initializePromise,await this._acquireLock(-1,async()=>{this._emitInitialSession(t)})))(),{data:{subscription:s}}}async _emitInitialSession(e){return await this._useSession(async t=>{var s,r;try{const{data:{session:n},error:o}=t;if(o)throw o;await((s=this.stateChangeEmitters.get(e))===null||s===void 0?void 0:s.callback("INITIAL_SESSION",n)),this._debug("INITIAL_SESSION","callback id",e,"session",n)}catch(n){await((r=this.stateChangeEmitters.get(e))===null||r===void 0?void 0:r.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",n),console.error(n)}})}async resetPasswordForEmail(e,t={}){let s=null,r=null;this.flowType==="pkce"&&([s,r]=await ne(this.storage,this.storageKey,!0));try{return await b(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:s,code_challenge_method:r,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:t.redirectTo})}catch(n){if(y(n))return{data:null,error:n};throw n}}async getUserIdentities(){var e;try{const{data:t,error:s}=await this.getUser();if(s)throw s;return{data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null}}catch(t){if(y(t))return{data:null,error:t};throw t}}async linkIdentity(e){var t;try{const{data:s,error:r}=await this._useSession(async n=>{var o,a,l,c,d;const{data:u,error:h}=n;if(h)throw h;const f=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(o=e.options)===null||o===void 0?void 0:o.redirectTo,scopes:(a=e.options)===null||a===void 0?void 0:a.scopes,queryParams:(l=e.options)===null||l===void 0?void 0:l.queryParams,skipBrowserRedirect:!0});return await b(this.fetch,"GET",f,{headers:this.headers,jwt:(d=(c=u.session)===null||c===void 0?void 0:c.access_token)!==null&&d!==void 0?d:void 0})});if(r)throw r;return L()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(s?.url),{data:{provider:e.provider,url:s?.url},error:null}}catch(s){if(y(s))return{data:{provider:e.provider,url:null},error:s};throw s}}async unlinkIdentity(e){try{return await this._useSession(async t=>{var s,r;const{data:n,error:o}=t;if(o)throw o;return await b(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(r=(s=n.session)===null||s===void 0?void 0:s.access_token)!==null&&r!==void 0?r:void 0})})}catch(t){if(y(t))return{data:null,error:t};throw t}}async _refreshAccessToken(e){const t=`#_refreshAccessToken(${e.substring(0,5)}...)`;this._debug(t,"begin");try{const s=Date.now();return await Ur(async r=>(r>0&&await Lr(200*Math.pow(2,r-1)),this._debug(t,"refreshing attempt",r),await b(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:q})),(r,n)=>{const o=200*Math.pow(2,r);return n&&qe(n)&&Date.now()+o-s<ce})}catch(s){if(this._debug(t,"error",s),y(s))return{data:{session:null,user:null},error:s};throw s}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const s=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",s),L()&&!t.skipBrowserRedirect&&window.location.assign(s),{data:{provider:e,url:s},error:null}}async _recoverAndRefresh(){var e,t;const s="#_recoverAndRefresh()";this._debug(s,"begin");try{const r=await G(this.storage,this.storageKey);if(r&&this.userStorage){let o=await G(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!o&&(o={user:r.user},await de(this.userStorage,this.storageKey+"-user",o)),r.user=(e=o?.user)!==null&&e!==void 0?e:Be()}else if(r&&!r.user&&!r.user){const o=await G(this.storage,this.storageKey+"-user");o&&o?.user?(r.user=o.user,await H(this.storage,this.storageKey+"-user"),await de(this.storage,this.storageKey,r)):r.user=Be()}if(this._debug(s,"session from storage",r),!this._isValidSession(r)){this._debug(s,"session is not valid"),r!==null&&await this._removeSession();return}const n=((t=r.expires_at)!==null&&t!==void 0?t:1/0)*1e3-Date.now()<De;if(this._debug(s,`session has${n?"":" not"} expired with margin of ${De}s`),n){if(this.autoRefreshToken&&r.refresh_token){const{error:o}=await this._callRefreshToken(r.refresh_token);o&&(console.error(o),qe(o)||(this._debug(s,"refresh failed with a non-retryable error, removing the session",o),await this._removeSession()))}}else if(r.user&&r.user.__isUserNotAvailableProxy===!0)try{const{data:o,error:a}=await this._getUser(r.access_token);!a&&o?.user?(r.user=o.user,await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)):this._debug(s,"could not get user data, skipping SIGNED_IN notification")}catch(o){console.error("Error getting user data:",o),this._debug(s,"error getting user data, skipping SIGNED_IN notification",o)}else await this._notifyAllSubscribers("SIGNED_IN",r)}catch(r){this._debug(s,"error",r),console.error(r);return}finally{this._debug(s,"end")}}async _callRefreshToken(e){var t,s;if(!e)throw new K;if(this.refreshingDeferred)return this.refreshingDeferred.promise;const r=`#_callRefreshToken(${e.substring(0,5)}...)`;this._debug(r,"begin");try{this.refreshingDeferred=new xe;const{data:n,error:o}=await this._refreshAccessToken(e);if(o)throw o;if(!n.session)throw new K;await this._saveSession(n.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",n.session);const a={session:n.session,error:null};return this.refreshingDeferred.resolve(a),a}catch(n){if(this._debug(r,"error",n),y(n)){const o={session:null,error:n};return qe(n)||await this._removeSession(),(t=this.refreshingDeferred)===null||t===void 0||t.resolve(o),o}throw(s=this.refreshingDeferred)===null||s===void 0||s.reject(n),n}finally{this.refreshingDeferred=null,this._debug(r,"end")}}async _notifyAllSubscribers(e,t,s=!0){const r=`#_notifyAllSubscribers(${e})`;this._debug(r,"begin",t,`broadcast = ${s}`);try{this.broadcastChannel&&s&&this.broadcastChannel.postMessage({event:e,session:t});const n=[],o=Array.from(this.stateChangeEmitters.values()).map(async a=>{try{await a.callback(e,t)}catch(l){n.push(l)}});if(await Promise.all(o),n.length>0){for(let a=0;a<n.length;a+=1)console.error(n[a]);throw n[0]}}finally{this._debug(r,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;const t=Object.assign({},e),s=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!s&&t.user&&await de(this.userStorage,this.storageKey+"-user",{user:t.user});const r=Object.assign({},t);delete r.user;const n=Ot(r);await de(this.storage,this.storageKey,n)}else{const r=Ot(t);await de(this.storage,this.storageKey,r)}}async _removeSession(){this._debug("#_removeSession()"),await H(this.storage,this.storageKey),await H(this.storage,this.storageKey+"-code-verifier"),await H(this.storage,this.storageKey+"-user"),this.userStorage&&await H(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&L()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),ce);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e),setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:s}}=t;if(!s||!s.refresh_token||!s.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const r=Math.floor((s.expires_at*1e3-e)/ce);this._debug("#_autoRefreshTokenTick()",`access token expires in ${r} ticks, a tick lasts ${ce}ms, refresh threshold is ${Ye} ticks`),r<=Ye&&await this._callRefreshToken(s.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e.isAcquireTimeout||e instanceof es)this._debug("auto refresh token tick lock not available");else throw e}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!L()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(-1,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()}))):document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,s){const r=[`provider=${encodeURIComponent(t)}`];if(s?.redirectTo&&r.push(`redirect_to=${encodeURIComponent(s.redirectTo)}`),s?.scopes&&r.push(`scopes=${encodeURIComponent(s.scopes)}`),this.flowType==="pkce"){const[n,o]=await ne(this.storage,this.storageKey),a=new URLSearchParams({code_challenge:`${encodeURIComponent(n)}`,code_challenge_method:`${encodeURIComponent(o)}`});r.push(a.toString())}if(s?.queryParams){const n=new URLSearchParams(s.queryParams);r.push(n.toString())}return s?.skipBrowserRedirect&&r.push(`skip_http_redirect=${s.skipBrowserRedirect}`),`${e}?${r.join("&")}`}async _unenroll(e){try{return await this._useSession(async t=>{var s;const{data:r,error:n}=t;return n?{data:null,error:n}:await b(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(s=r?.session)===null||s===void 0?void 0:s.access_token})})}catch(t){if(y(t))return{data:null,error:t};throw t}}async _enroll(e){try{return await this._useSession(async t=>{var s,r;const{data:n,error:o}=t;if(o)return{data:null,error:o};const a=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:{issuer:e.issuer}),{data:l,error:c}=await b(this.fetch,"POST",`${this.url}/factors`,{body:a,headers:this.headers,jwt:(s=n?.session)===null||s===void 0?void 0:s.access_token});return c?{data:null,error:c}:(e.factorType==="totp"&&(!((r=l?.totp)===null||r===void 0)&&r.qr_code)&&(l.totp.qr_code=`data:image/svg+xml;utf-8,${l.totp.qr_code}`),{data:l,error:null})})}catch(t){if(y(t))return{data:null,error:t};throw t}}async _verify(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var s;const{data:r,error:n}=t;if(n)return{data:null,error:n};const{data:o,error:a}=await b(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:{code:e.code,challenge_id:e.challengeId},headers:this.headers,jwt:(s=r?.session)===null||s===void 0?void 0:s.access_token});return a?{data:null,error:a}:(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+o.expires_in},o)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",o),{data:o,error:a})})}catch(t){if(y(t))return{data:null,error:t};throw t}})}async _challenge(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var s;const{data:r,error:n}=t;return n?{data:null,error:n}:await b(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:{channel:e.channel},headers:this.headers,jwt:(s=r?.session)===null||s===void 0?void 0:s.access_token})})}catch(t){if(y(t))return{data:null,error:t};throw t}})}async _challengeAndVerify(e){const{data:t,error:s}=await this._challenge({factorId:e.factorId});return s?{data:null,error:s}:await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){const{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};const s=e?.factors||[],r=s.filter(o=>o.factor_type==="totp"&&o.status==="verified"),n=s.filter(o=>o.factor_type==="phone"&&o.status==="verified");return{data:{all:s,totp:r,phone:n},error:null}}async _getAuthenticatorAssuranceLevel(){return this._acquireLock(-1,async()=>await this._useSession(async e=>{var t,s;const{data:{session:r},error:n}=e;if(n)return{data:null,error:n};if(!r)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:o}=Ne(r.access_token);let a=null;o.aal&&(a=o.aal);let l=a;((s=(t=r.user.factors)===null||t===void 0?void 0:t.filter(u=>u.status==="verified"))!==null&&s!==void 0?s:[]).length>0&&(l="aal2");const d=o.amr||[];return{data:{currentLevel:a,nextLevel:l,currentAuthenticationMethods:d},error:null}}))}async fetchJwk(e,t={keys:[]}){let s=t.keys.find(a=>a.kid===e);if(s)return s;const r=Date.now();if(s=this.jwks.keys.find(a=>a.kid===e),s&&this.jwks_cached_at+yr>r)return s;const{data:n,error:o}=await b(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(o)throw o;return!n.keys||n.keys.length===0||(this.jwks=n,this.jwks_cached_at=r,s=n.keys.find(a=>a.kid===e),!s)?null:s}async getClaims(e,t={}){try{let s=e;if(!s){const{data:f,error:p}=await this.getSession();if(p||!f.session)return{data:null,error:p};s=f.session.access_token}const{header:r,payload:n,signature:o,raw:{header:a,payload:l}}=Ne(s);t?.allowExpired||Wr(n.exp);const c=!r.alg||r.alg.startsWith("HS")||!r.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(r.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!c){const{error:f}=await this.getUser(s);if(f)throw f;return{data:{claims:n,header:r,signature:o},error:null}}const d=Hr(r.alg),u=await crypto.subtle.importKey("jwk",c,d,!0,["verify"]);if(!await crypto.subtle.verify(d,u,o,Ir(`${a}.${l}`)))throw new Ze("Invalid JWT signature");return{data:{claims:n,header:r,signature:o},error:null}}catch(s){if(y(s))return{data:null,error:s};throw s}}}be.nextInstanceID=0;const ci=be;class di extends ci{constructor(e){super(e)}}var ui=function(i,e,t,s){function r(n){return n instanceof t?n:new t(function(o){o(n)})}return new(t||(t=Promise))(function(n,o){function a(d){try{c(s.next(d))}catch(u){o(u)}}function l(d){try{c(s.throw(d))}catch(u){o(u)}}function c(d){d.done?n(d.value):r(d.value).then(a,l)}c((s=s.apply(i,e||[])).next())})};class hi{constructor(e,t,s){var r,n,o;this.supabaseUrl=e,this.supabaseKey=t;const a=pr(e);if(!t)throw new Error("supabaseKey is required.");this.realtimeUrl=new URL("realtime/v1",a),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",a),this.storageUrl=new URL("storage/v1",a),this.functionsUrl=new URL("functions/v1",a);const l=`sb-${a.hostname.split(".")[0]}-auth-token`,c={db:ir,realtime:or,auth:Object.assign(Object.assign({},nr),{storageKey:l}),global:rr},d=fr(s??{},c);this.storageKey=(r=d.auth.storageKey)!==null&&r!==void 0?r:"",this.headers=(n=d.global.headers)!==null&&n!==void 0?n:{},d.accessToken?(this.accessToken=d.accessToken,this.auth=new Proxy({},{get:(u,h)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(h)} is not possible`)}})):this.auth=this._initSupabaseAuthClient((o=d.auth)!==null&&o!==void 0?o:{},this.headers,d.global.fetch),this.fetch=dr(t,this._getAccessToken.bind(this),d.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({headers:this.headers,accessToken:this._getAccessToken.bind(this)},d.realtime)),this.rest=new bs(new URL("rest/v1",a).href,{headers:this.headers,schema:d.db.schema,fetch:this.fetch}),this.storage=new er(this.storageUrl.href,this.headers,this.fetch,s?.storage),d.accessToken||this._listenForAuthEvents()}get functions(){return new ls(this.functionsUrl.href,{headers:this.headers,customFetch:this.fetch})}from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e,t={},s={}){return this.rest.rpc(e,t,s)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}_getAccessToken(){var e,t;return ui(this,void 0,void 0,function*(){if(this.accessToken)return yield this.accessToken();const{data:s}=yield this.auth.getSession();return(t=(e=s.session)===null||e===void 0?void 0:e.access_token)!==null&&t!==void 0?t:this.supabaseKey})}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:s,storage:r,userStorage:n,storageKey:o,flowType:a,lock:l,debug:c},d,u){const h={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new di({url:this.authUrl.href,headers:Object.assign(Object.assign({},h),d),storageKey:o,autoRefreshToken:e,persistSession:t,detectSessionInUrl:s,storage:r,userStorage:n,flowType:a,lock:l,debug:c,fetch:u,hasCustomAuthorizationHeader:Object.keys(this.headers).some(f=>f.toLowerCase()==="authorization")})}_initRealtimeClient(e){return new Ds(this.realtimeUrl.href,Object.assign(Object.assign({},e),{params:Object.assign({apikey:this.supabaseKey},e?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((t,s)=>{this._handleTokenChanged(t,"CLIENT",s?.access_token)})}_handleTokenChanged(e,t,s){(e==="TOKEN_REFRESHED"||e==="SIGNED_IN")&&this.changedAccessToken!==s?(this.changedAccessToken=s,this.realtime.setAuth(s)):e==="SIGNED_OUT"&&(this.realtime.setAuth(),t=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}}const fi=(i,e,t)=>new hi(i,e,t);function pi(){if(typeof window<"u"||typeof process>"u")return!1;const i=process.version;if(i==null)return!1;const e=i.match(/^v(\d+)\./);return e?parseInt(e[1],10)<=18:!1}pi()&&console.warn("⚠️  Node.js 18 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 20 or later. For more information, visit: https://github.com/orgs/supabase/discussions/37217");const gi="https://cfwaxkgxlzozdearpknb.supabase.co",mi="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNmd2F4a2d4bHpvemRlYXJwa25iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzMTYyMDEsImV4cCI6MjA3NDg5MjIwMX0.spsyPUW4f_54-6LBQP128D3Yupjsm_qDQBcoKrsaYtk",k=fi(gi,mi),vi=Object.freeze(Object.defineProperty({__proto__:null,supabase:k},Symbol.toStringTag,{value:"Module"}));function $(i){return new Intl.NumberFormat("en-UG",{style:"currency",currency:"UGX",minimumFractionDigits:0}).format(i)}function Re(i){return new Intl.DateTimeFormat("en-UG",{year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(i))}function et(i,e,t,s){const n=$e(t-i),o=$e(s-e),a=Math.sin(n/2)*Math.sin(n/2)+Math.cos($e(i))*Math.cos($e(t))*Math.sin(o/2)*Math.sin(o/2);return 6371*(2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a)))}function $e(i){return i*(Math.PI/180)}async function at(i,e,t){const{supabase:s}=await F(async()=>{const{supabase:d}=await Promise.resolve().then(()=>vi);return{supabase:d}},void 0),r=i.name.split(".").pop(),n=`${Date.now()}-${Math.random().toString(36).substring(7)}.${r}`,o=t?`${t}/${n}`:n,{data:a,error:l}=await s.storage.from(e).upload(o,i,{cacheControl:"3600",upsert:!1});if(l)throw l;const{data:{publicUrl:c}}=s.storage.from(e).getPublicUrl(o);return c}function fe(i,e=""){const t=i.replace(/\D/g,""),s=encodeURIComponent(e);return`https://wa.me/${t}?text=${s}`}function D(i,e="info"){const t=document.createElement("div");t.className=`alert alert-${e}`,t.style.cssText=`
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 10000;
    max-width: 400px;
    animation: slideIn 0.3s ease-out;
  `,t.textContent=i,document.body.appendChild(t),setTimeout(()=>{t.style.animation="slideOut 0.3s ease-out",setTimeout(()=>t.remove(),300)},5e3)}function tt(i,e){sessionStorage.setItem(i,JSON.stringify(e))}function ye(i){const e=sessionStorage.getItem(i);return e?JSON.parse(e):null}const Fe=Object.freeze(Object.defineProperty({__proto__:null,calculateDistance:et,formatCurrency:$,formatDate:Re,getSessionData:ye,getWhatsAppLink:fe,setSessionData:tt,showNotification:D,uploadFile:at},Symbol.toStringTag,{value:"Module"}));function wi(){return`
    <header class="site-header">
      <div class="container">
        <div class="header-content">
          <div class="logo" onclick="window.navigateTo('/')">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="18" stroke="currentColor" stroke-width="2"/>
              <path d="M20 8L26 16H14L20 8Z" fill="currentColor"/>
              <path d="M16 20H24V28H16V20Z" fill="currentColor"/>
            </svg>
            <span>Elegant Commerce</span>
          </div>

          <nav class="main-nav">
            <button class="nav-toggle" onclick="window.toggleMobileMenu()">
              <span></span>
              <span></span>
              <span></span>
            </button>

            <ul class="nav-menu" id="navMenu">
              <li><a href="/" onclick="window.navigateTo('/'); return false;">Home</a></li>
              <li><a href="/products" onclick="window.navigateTo('/products'); return false;">Shop</a></li>
              <li><a href="/request" onclick="window.navigateTo('/request'); return false;">Post Request</a></li>
              <li><a href="/track" onclick="window.navigateTo('/track'); return false;">Track Order</a></li>
              <li><a href="/contact" onclick="window.navigateTo('/contact'); return false;">Contact</a></li>
              <li class="notification-item">
                <button onclick="window.navigateTo('/notifications')" class="notification-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                  </svg>
                  <span class="notification-badge" id="notificationBadge"></span>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  `}function yi(){window.navigateTo=rs,window.toggleMobileMenu=()=>{document.getElementById("navMenu").classList.toggle("active")},bi()}async function bi(){const i=ye("customer");if(i)try{const{data:e,error:t}=await k.from("notifications").select("id",{count:"exact",head:!0}).eq("customer_id",i.id).eq("is_read",!1);if(!t&&e!==null){const s=document.getElementById("notificationBadge");s&&e>0&&(s.textContent=e,s.style.display="block")}}catch(e){console.error("Error checking notifications:",e)}}const Rt="+256758629143",_i="billybillybahirwe@gmail.com";function ki(){return`
    <footer class="site-footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <h4>About Us</h4>
            <p>Elegant fashion jewelry, necklaces, and perfume delivered across Kampala and Uganda.</p>
            <div class="social-links">
              <a href="${fe(Rt,"Hello! I have a question about your products.")}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

          <div class="footer-section">
            <h4>Quick Links</h4>
            <ul class="footer-links">
              <li><a href="/" onclick="window.navigateTo('/'); return false;">Home</a></li>
              <li><a href="/products" onclick="window.navigateTo('/products'); return false;">Shop</a></li>
              <li><a href="/request" onclick="window.navigateTo('/request'); return false;">Post Request</a></li>
              <li><a href="/track" onclick="window.navigateTo('/track'); return false;">Track Order</a></li>
            </ul>
          </div>

          <div class="footer-section">
            <h4>Contact</h4>
            <ul class="footer-contact">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                ${Rt}
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                ${_i}
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                Salama Road, Kiyumba, Kampala
              </li>
            </ul>
          </div>

          <div class="footer-section">
            <h4>Subscribe for Updates</h4>
            <p class="text-small">Get notified about new products and special offers.</p>
            <button onclick="window.navigateTo('/notifications')" class="btn btn-outline btn-sm btn-block">
              Subscribe to Notifications
            </button>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} Elegant Commerce. All rights reserved.</p>
          <p class="text-small text-muted">Quality fashion jewelry & perfume in Uganda</p>
        </div>
      </div>
    </footer>
  `}async function Si(){const{data:i}=await k.from("categories").select("*").eq("is_active",!0).order("display_order"),{data:e}=await k.from("products").select(`
      *,
      category:categories(name),
      media:product_media(url, media_type, display_order)
    `).eq("is_published",!0).eq("is_featured",!0).limit(8);return`
    <div class="home-page">
      <section class="hero">
        <div class="hero-content">
          <h1>Elegant Fashion & Jewelry</h1>
          <p class="hero-subtitle">Discover timeless pieces that define your style</p>
          <div class="hero-actions">
            <button onclick="window.navigateTo('/products')" class="btn btn-accent btn-lg">
              Shop Now
            </button>
            <button onclick="window.navigateTo('/request')" class="btn btn-outline btn-lg">
              Post Request
            </button>
          </div>
        </div>
      </section>

      <section class="categories-section">
        <div class="container">
          <h2 class="section-title">Shop by Category</h2>
          <div class="categories-grid">
            ${i?.map(t=>`
              <div class="category-card" onclick="window.navigateTo('/products?category=${t.id}')">
                ${t.image_url?`<img src="${t.image_url}" alt="${t.name}">`:""}
                <div class="category-overlay">
                  <h3>${t.name}</h3>
                  <p>${t.description}</p>
                </div>
              </div>
            `).join("")||"<p>No categories yet</p>"}
          </div>
        </div>
      </section>

      <section class="featured-section">
        <div class="container">
          <h2 class="section-title">Featured Products</h2>
          <div class="products-grid">
            ${e?.map(t=>Ei(t)).join("")||"<p>No featured products</p>"}
          </div>
          <div class="text-center mt-4">
            <button onclick="window.navigateTo('/products')" class="btn btn-primary">
              View All Products
            </button>
          </div>
        </div>
      </section>

      <section class="features-section">
        <div class="container">
          <div class="features-grid">
            <div class="feature-card">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 7h-9"></path>
                <path d="M14 17H5"></path>
                <circle cx="17" cy="17" r="3"></circle>
                <circle cx="7" cy="7" r="3"></circle>
              </svg>
              <h3>Fast Delivery</h3>
              <p>Quick delivery across Kampala and Uganda</p>
            </div>

            <div class="feature-card">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              <h3>Quality Guarantee</h3>
              <p>Authentic products with quality assurance</p>
            </div>

            <div class="feature-card">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              <h3>24/7 Support</h3>
              <p>WhatsApp support anytime you need help</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `}function Ei(i){const e=i.media?.find(s=>s.media_type==="image")?.url||"",t=$(i.price_ugx);return`
    <div class="product-card" onclick="window.navigateTo('/product/${i.id}')">
      <div class="product-image">
        ${e?`<img src="${e}" alt="${i.name}">`:'<div class="no-image">No Image</div>'}
        ${i.stock_quantity===0?'<span class="badge badge-error out-of-stock">Out of Stock</span>':""}
      </div>
      <div class="product-info">
        <p class="product-category">${i.category?.name||"Uncategorized"}</p>
        <h3 class="product-name">${i.name}</h3>
        <p class="product-price">${t}</p>
        <button class="btn btn-primary btn-sm btn-block" ${i.stock_quantity===0?"disabled":""}>
          ${i.stock_quantity===0?"Out of Stock":"Order Now"}
        </button>
      </div>
    </div>
  `}async function Ti(i){const e=i.get("category"),t=i.get("search")||"";let s=k.from("products").select(`
      *,
      category:categories(name),
      media:product_media(url, media_type, display_order)
    `).eq("is_published",!0).order("created_at",{ascending:!1});e&&(s=s.eq("category_id",e)),t&&(s=s.or(`name.ilike.%${t}%,tags.cs.{${t}}`));const{data:r}=await s,{data:n}=await k.from("categories").select("*").eq("is_active",!0).order("display_order");return`
    <div class="products-page">
      <div class="container">
        <div class="page-header">
          <h1>Shop All Products</h1>
          <p>Discover our complete collection of elegant jewelry and perfume</p>
        </div>

        <div class="products-filters">
          <div class="filter-group">
            <label>Search:</label>
            <input
              type="text"
              id="searchInput"
              placeholder="Search products..."
              value="${t}"
              onkeyup="window.handleSearchInput(event)"
            >
          </div>

          <div class="filter-group">
            <label>Category:</label>
            <select id="categoryFilter" onchange="window.handleCategoryFilter(event)">
              <option value="">All Categories</option>
              ${n?.map(o=>`
                <option value="${o.id}" ${e===o.id?"selected":""}>
                  ${o.name}
                </option>
              `).join("")||""}
            </select>
          </div>
        </div>

        <div class="products-grid">
          ${r?.length>0?r.map(o=>Pi(o)).join(""):'<div class="empty-state"><p>No products found</p></div>'}
        </div>
      </div>
    </div>
  `}function $i(){window.handleSearchInput=i=>{if(i.key==="Enter"){const e=i.target.value,t=new URL(window.location);e?t.searchParams.set("search",e):t.searchParams.delete("search"),window.navigateTo(t.pathname+t.search)}},window.handleCategoryFilter=i=>{const e=i.target.value,t=new URL(window.location);e?t.searchParams.set("category",e):t.searchParams.delete("category"),window.navigateTo(t.pathname+t.search)}}function Pi(i){const e=i.media?.find(s=>s.media_type==="image")?.url||"",t=$(i.price_ugx);return`
    <div class="product-card" onclick="window.navigateTo('/product/${i.id}')">
      <div class="product-image">
        ${e?`<img src="${e}" alt="${i.name}" loading="lazy">`:'<div class="no-image">No Image</div>'}
        ${i.stock_quantity===0?'<span class="badge badge-error out-of-stock">Out of Stock</span>':""}
        ${i.stock_quantity>0&&i.stock_quantity<5?'<span class="badge badge-warning low-stock">Low Stock</span>':""}
      </div>
      <div class="product-info">
        <p class="product-category">${i.category?.name||"Uncategorized"}</p>
        <h3 class="product-name">${i.name}</h3>
        <p class="product-price">${t}</p>
        <p class="product-description text-small text-muted">${i.short_description}</p>
        <button class="btn btn-primary btn-sm btn-block" ${i.stock_quantity===0?"disabled":""}>
          ${i.stock_quantity===0?"Out of Stock":"View Details"}
        </button>
      </div>
    </div>
  `}const Oi=[{name:"Kampala Central",district:"Kampala",lat:.3476,lng:32.5825},{name:"Nakawa",district:"Kampala",lat:.3301,lng:32.6158},{name:"Kololo",district:"Kampala",lat:.3315,lng:32.597},{name:"Makindye",district:"Kampala",lat:.2947,lng:32.5838},{name:"Rubaga",district:"Kampala",lat:.2995,lng:32.5533},{name:"Kawempe",district:"Kampala",lat:.3822,lng:32.555},{name:"Ntinda",district:"Kampala",lat:.3606,lng:32.6285},{name:"Bugolobi",district:"Kampala",lat:.3183,lng:32.6072},{name:"Kabalagala",district:"Kampala",lat:.2939,lng:32.5968},{name:"Najjera",district:"Wakiso",lat:.368,lng:32.645},{name:"Kira",district:"Wakiso",lat:.3833,lng:32.6333},{name:"Nansana",district:"Wakiso",lat:.3667,lng:32.5167},{name:"Entebbe",district:"Wakiso",lat:.0635,lng:32.4795},{name:"Mukono",district:"Mukono",lat:.3536,lng:32.7555},{name:"Jinja",district:"Jinja",lat:.4244,lng:33.204},{name:"Mbarara",district:"Mbarara",lat:-.6167,lng:30.65},{name:"Gulu",district:"Gulu",lat:2.7742,lng:32.303},{name:"Lira",district:"Lira",lat:2.2397,lng:32.8994},{name:"Mbale",district:"Mbale",lat:1.082,lng:34.1753},{name:"Masaka",district:"Masaka",lat:-.3376,lng:31.7336},{name:"Fort Portal",district:"Kabarole",lat:.6667,lng:30.2667},{name:"Hoima",district:"Hoima",lat:1.4333,lng:31.35},{name:"Kabale",district:"Kabale",lat:-1.2489,lng:29.9894},{name:"Kasese",district:"Kasese",lat:.1833,lng:30.0833},{name:"Soroti",district:"Soroti",lat:1.715,lng:33.6111}];function Ii(i){if(!i||i.length<2)return[];const e=i.toLowerCase();return Oi.filter(t=>t.name.toLowerCase().includes(e)||t.district.toLowerCase().includes(e)).slice(0,8).map(t=>({display:`${t.name}, ${t.district}`,name:t.name,district:t.district,lat:t.lat,lng:t.lng}))}const Ie="+256758629143";async function ji(i,e){const t=e.id,{data:s}=await k.from("products").select(`
      *,
      category:categories(name),
      media:product_media(url, media_type, display_order)
    `).eq("id",t).single();if(!s)return'<div class="container"><h1>Product not found</h1></div>';await k.from("products").update({views_count:s.views_count+1}).eq("id",t);const r=s.media?.filter(l=>l.media_type==="image").sort((l,c)=>l.display_order-c.display_order)||[],n=s.media?.filter(l=>l.media_type==="video").sort((l,c)=>l.display_order-c.display_order)||[],o=`Hi! I'm interested in ${s.name} (${s.sku}). Price: ${$(s.price_ugx)}`,a=fe(Ie,o);return`
    <div class="product-detail-page">
      <div class="container">
        <button onclick="window.history.back()" class="btn btn-outline btn-sm mb-3">
          ← Back
        </button>

        <div class="product-detail-grid">
          <div class="product-gallery">
            <div class="main-image" id="mainImage">
              ${r.length>0?`<img src="${r[0].url}" alt="${s.name}">`:'<div class="no-image">No Image</div>'}
            </div>
            ${r.length>1?`
              <div class="thumbnail-gallery">
                ${r.map((l,c)=>`
                  <img
                    src="${l.url}"
                    alt="${s.name}"
                    class="${c===0?"active":""}"
                    onclick="window.changeMainImage('${l.url}', this)"
                  >
                `).join("")}
              </div>
            `:""}
            ${n.length>0?`
              <div class="product-videos">
                ${n.map(l=>`
                  <video controls>
                    <source src="${l.url}" type="video/mp4">
                  </video>
                `).join("")}
              </div>
            `:""}
          </div>

          <div class="product-details">
            <div class="product-header">
              <p class="product-category">${s.category?.name||"Uncategorized"}</p>
              <h1 class="product-title">${s.name}</h1>
              <p class="product-sku">SKU: ${s.sku}</p>
            </div>

            <div class="product-price-section">
              <p class="product-price">${$(s.price_ugx)}</p>
              ${s.stock_quantity>0?`<p class="stock-status in-stock">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    ${s.stock_quantity} in stock
                  </p>`:'<p class="stock-status out-of-stock">Out of Stock</p>'}
            </div>

            <div class="product-description">
              <h3>Description</h3>
              <p>${s.long_description||s.short_description}</p>
            </div>

            ${s.colors&&s.colors.length>0?`
              <div class="product-colors">
                <h3>Available Colors</h3>
                <div class="color-options">
                  ${s.colors.map(l=>`
                    <span class="color-badge">${l}</span>
                  `).join("")}
                </div>
              </div>
            `:""}

            ${s.tags&&s.tags.length>0?`
              <div class="product-tags">
                ${s.tags.map(l=>`<span class="badge badge-secondary">${l}</span>`).join("")}
              </div>
            `:""}

            <div class="product-actions">
              <button
                onclick="window.openOrderForm()"
                class="btn btn-accent btn-lg btn-block"
                ${s.stock_quantity===0?"disabled":""}
              >
                ${s.stock_quantity===0?"Out of Stock":"I Want This / Command"}
              </button>

              <a href="${a}" target="_blank" class="btn btn-whatsapp btn-lg btn-block">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <div id="orderModal" class="modal">
        <div class="modal-content">
          <div class="modal-header">
            <h2>Place Your Order</h2>
            <button onclick="window.closeOrderForm()" class="modal-close">&times;</button>
          </div>
          <form id="orderForm" onsubmit="window.submitOrder(event)">
            <input type="hidden" name="product_id" value="${s.id}">
            <input type="hidden" name="product_name" value="${s.name}">
            <input type="hidden" name="product_sku" value="${s.sku}">
            <input type="hidden" name="unit_price" value="${s.price_ugx}">

            <div class="form-group">
              <label class="form-label">Your Name *</label>
              <input type="text" name="customer_name" required>
            </div>

            <div class="form-group">
              <label class="form-label">Phone Number *</label>
              <input type="tel" name="customer_phone" placeholder="+256..." required>
              <span class="form-hint">Used for delivery contact</span>
            </div>

            <div class="form-group">
              <label class="form-label">Email (Optional)</label>
              <input type="email" name="customer_email">
            </div>

            <div class="form-group">
              <label class="form-label">Your Photo (Optional)</label>
              <input type="file" id="customerPhoto" accept="image/*" onchange="window.handlePhotoPreview(event)">
              <span class="form-hint">Upload a selfie for delivery verification (recommended for security)</span>
              <div id="photoPreview" class="photo-preview hidden"></div>
            </div>

            <div class="form-group">
              <label class="form-label">Quantity *</label>
              <input type="number" name="quantity" min="1" max="${s.stock_quantity}" value="1" required onchange="window.updateOrderTotal()">
            </div>

            <div class="form-group">
              <label class="form-label">Delivery Option *</label>
              <select name="delivery_type" onchange="window.toggleDeliveryFields(event)" required>
                <option value="delivery">Delivery</option>
                <option value="pickup">Pickup at Salama Road, Kiyumba</option>
              </select>
            </div>

            <div id="deliveryFields">
              <div class="form-group">
                <label class="form-label">Delivery Location *</label>
                <input
                  type="text"
                  id="deliveryLocation"
                  name="delivery_address"
                  placeholder="Start typing... (e.g., Kampala, Nakawa)"
                  autocomplete="off"
                  onkeyup="window.searchDeliveryLocation(event)"
                >
                <div id="locationSuggestions" class="location-suggestions"></div>
                <input type="hidden" id="deliveryLat" name="delivery_lat">
                <input type="hidden" id="deliveryLng" name="delivery_lng">
              </div>

              <div id="deliveryFeeSection" class="form-group hidden">
                <label class="form-label">Delivery Fee</label>
                <p id="deliveryFeeDisplay" class="delivery-fee"></p>
                <input type="hidden" id="deliveryFee" name="delivery_fee" value="0">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Special Note (Optional)</label>
              <textarea name="customer_note" rows="3" placeholder="Any special instructions..."></textarea>
            </div>

            <div class="order-summary">
              <div class="summary-row">
                <span>Subtotal:</span>
                <span id="subtotal">${$(s.price_ugx)}</span>
              </div>
              <div class="summary-row">
                <span>Delivery:</span>
                <span id="deliveryDisplay">${$(0)}</span>
              </div>
              <div class="summary-row total">
                <span>Total:</span>
                <span id="total">${$(s.price_ugx)}</span>
              </div>
            </div>

            <button type="submit" class="btn btn-accent btn-lg btn-block" id="submitOrderBtn">
              Place Order
            </button>
          </form>
        </div>
      </div>
    </div>
  `}function Ai(){window.changeMainImage=(e,t)=>{const s=document.getElementById("mainImage");s.innerHTML=`<img src="${e}" alt="Product">`,document.querySelectorAll(".thumbnail-gallery img").forEach(r=>{r.classList.remove("active")}),t.classList.add("active")},window.openOrderForm=()=>{document.getElementById("orderModal").classList.add("active")},window.closeOrderForm=()=>{document.getElementById("orderModal").classList.remove("active")},window.handlePhotoPreview=e=>{const t=e.target.files[0];if(t){const s=new FileReader;s.onload=r=>{const n=document.getElementById("photoPreview");n.innerHTML=`<img src="${r.target.result}" alt="Preview">`,n.classList.remove("hidden")},s.readAsDataURL(t)}},window.toggleDeliveryFields=e=>{const t=document.getElementById("deliveryFields"),s=document.getElementById("deliveryLocation");e.target.value==="delivery"?(t.style.display="block",s.required=!0):(t.style.display="none",s.required=!1,document.getElementById("deliveryFee").value="0",window.updateOrderTotal())},window.searchDeliveryLocation=async e=>{const t=e.target.value,s=Ii(t),r=document.getElementById("locationSuggestions");s.length>0?(r.innerHTML=s.map(n=>`
        <div class="location-item" onclick='window.selectLocation(${JSON.stringify(n)})'>
          ${n.display}
        </div>
      `).join(""),r.classList.add("active")):r.classList.remove("active")},window.selectLocation=async e=>{document.getElementById("deliveryLocation").value=e.display,document.getElementById("deliveryLat").value=e.lat,document.getElementById("deliveryLng").value=e.lng,document.getElementById("locationSuggestions").classList.remove("active"),await window.calculateDeliveryFee()},window.calculateDeliveryFee=async()=>{const e=parseFloat(document.getElementById("deliveryLat").value),t=parseFloat(document.getElementById("deliveryLng").value);if(!e||!t)return;const{data:s}=await k.from("delivery_config").select("*").single();if(!s)return;const r=et(s.base_lat,s.base_lng,e,t),n=s.base_fee_ugx+s.rate_per_km_ugx*r;document.getElementById("deliveryFee").value=Math.round(n),document.getElementById("deliveryFeeDisplay").textContent=`${$(Math.round(n))} (${r.toFixed(1)} km)`,document.getElementById("deliveryFeeSection").classList.remove("hidden"),window.updateOrderTotal()},window.updateOrderTotal=()=>{const e=parseInt(document.querySelector('[name="unit_price"]').value),t=parseInt(document.querySelector('[name="quantity"]').value)||1,s=parseInt(document.getElementById("deliveryFee").value)||0,r=e*t,n=r+s;document.getElementById("subtotal").textContent=$(r),document.getElementById("deliveryDisplay").textContent=$(s),document.getElementById("total").textContent=$(n)},window.submitOrder=async e=>{e.preventDefault();const t=document.getElementById("submitOrderBtn");t.disabled=!0,t.textContent="Processing...";try{const s=new FormData(e.target),r=document.getElementById("customerPhoto").files[0];let n=null;r&&(n=await at(r,"customers","order-photos"));const o={product_id:s.get("product_id"),product_name:s.get("product_name"),product_sku:s.get("product_sku"),customer_name:s.get("customer_name"),customer_phone:s.get("customer_phone"),customer_email:s.get("customer_email")||null,customer_photo_url:n,quantity:parseInt(s.get("quantity")),unit_price_ugx:parseInt(s.get("unit_price")),subtotal_ugx:parseInt(s.get("unit_price"))*parseInt(s.get("quantity")),delivery_type:s.get("delivery_type"),delivery_address:s.get("delivery_address")||null,delivery_lat:s.get("delivery_lat")?parseFloat(s.get("delivery_lat")):null,delivery_lng:s.get("delivery_lng")?parseFloat(s.get("delivery_lng")):null,delivery_fee_ugx:parseInt(s.get("delivery_fee")||0),total_ugx:parseInt(s.get("unit_price"))*parseInt(s.get("quantity"))+parseInt(s.get("delivery_fee")||0),customer_note:s.get("customer_note")||null,order_number:await i()};if(o.delivery_lat&&o.delivery_lng){const{data:f}=await k.from("delivery_config").select("*").single();f&&(o.distance_km=et(f.base_lat,f.base_lng,o.delivery_lat,o.delivery_lng))}let a=null;const{data:l}=await k.from("customers").select("id").eq("phone",o.customer_phone).maybeSingle();if(l)a=l.id,await k.from("customers").update({name:o.customer_name,email:o.customer_email,photo_url:n||void 0,total_orders:k.raw("total_orders + 1")}).eq("id",a);else{const{data:f}=await k.from("customers").insert({name:o.customer_name,phone:o.customer_phone,email:o.customer_email,photo_url:n,total_orders:1}).select().single();a=f.id}o.customer_id=a;const{data:c,error:d}=await k.from("orders").insert(o).select().single();if(d)throw d;window.closeOrderForm();const u=`Order Confirmation

Order #: ${c.order_number}
Product: ${c.product_name}
Quantity: ${c.quantity}
Total: ${$(c.total_ugx)}

Payment Instructions:
Send ${$(c.total_ugx)} to ${Ie}
Reference: ${c.order_number}`,h=`
        <div class="order-success">
          <h2>Order Placed Successfully!</h2>
          <p>Order Number: <strong>${c.order_number}</strong></p>

          <div class="payment-instructions">
            <h3>Payment Instructions</h3>
            <p>Please send payment via Mobile Money:</p>
            <p class="payment-number">${Ie}</p>
            <p class="payment-amount">Amount: ${$(c.total_ugx)}</p>
            <p class="text-small">Use order number <strong>${c.order_number}</strong> as reference</p>
          </div>

          <a href="${fe(Ie,u)}" target="_blank" class="btn btn-whatsapp btn-lg btn-block">
            Send Order via WhatsApp
          </a>

          <button onclick="window.navigateTo('/track?order=${c.order_number}')" class="btn btn-primary btn-lg btn-block mt-2">
            Track My Order
          </button>
        </div>
      `;document.querySelector(".modal-content").innerHTML=h,document.getElementById("orderModal").classList.add("active")}catch(s){console.error("Order error:",s),D("Failed to place order. Please try again.","error"),t.disabled=!1,t.textContent="Place Order"}};async function i(){const e=new Date().toISOString().slice(0,10).replace(/-/g,""),t=Math.floor(Math.random()*1e4).toString().padStart(4,"0");return`ORD-${e}-${t}`}}async function xi(){return`
    <div class="request-page">
      <div class="container">
        <div class="page-header text-center">
          <h1>Post a Product Request</h1>
          <p>Can't find what you're looking for? Tell us what you need and we'll source it for you.</p>
        </div>

        <div class="request-form-container">
          <form id="requestForm" onsubmit="window.submitRequest(event)" class="card">
            <div class="form-group">
              <label class="form-label">Your Name *</label>
              <input type="text" name="customer_name" required>
            </div>

            <div class="form-group">
              <label class="form-label">Phone Number *</label>
              <input type="tel" name="customer_phone" placeholder="+256..." required>
              <span class="form-hint">We'll contact you when we find your item</span>
            </div>

            <div class="form-group">
              <label class="form-label">Email (Optional)</label>
              <input type="email" name="customer_email">
            </div>

            <div class="form-group">
              <label class="form-label">Product Title *</label>
              <input type="text" name="title" placeholder="e.g., Gold plated chain necklace" required>
            </div>

            <div class="form-group">
              <label class="form-label">Detailed Description *</label>
              <textarea
                name="description"
                rows="6"
                placeholder="Describe the product you're looking for in detail (style, size, color, material, etc.)"
                required
              ></textarea>
              <span class="form-hint">The more details you provide, the better we can match your request</span>
            </div>

            <div class="form-group">
              <label class="form-label">Your Budget (UGX)</label>
              <input type="number" name="preferred_price_ugx" placeholder="e.g., 50000" min="0">
              <span class="form-hint">Optional: Help us find options within your budget</span>
            </div>

            <div class="form-group">
              <label class="form-label">Preferred Delivery Region</label>
              <input type="text" name="preferred_region" placeholder="e.g., Kampala, Nakawa">
            </div>

            <div class="form-group">
              <label class="form-label">Reference Images (Optional)</label>
              <input
                type="file"
                id="requestImages"
                accept="image/*"
                multiple
                onchange="window.handleRequestImagePreview(event)"
              >
              <span class="form-hint">Upload photos of similar products if you have any (max 5 images)</span>
              <div id="imagePreviewContainer" class="image-preview-grid"></div>
            </div>

            <button type="submit" class="btn btn-accent btn-lg btn-block" id="submitRequestBtn">
              Submit Request
            </button>

            <p class="text-small text-muted text-center mt-3">
              We'll review your request and get back to you within 24-48 hours
            </p>
          </form>
        </div>
      </div>
    </div>
  `}function Ri(){window.handleRequestImagePreview=i=>{const e=Array.from(i.target.files).slice(0,5),t=document.getElementById("imagePreviewContainer");t.innerHTML="",e.forEach((s,r)=>{const n=new FileReader;n.onload=o=>{const a=document.createElement("div");a.className="image-preview-item",a.innerHTML=`
          <img src="${o.target.result}" alt="Preview ${r+1}">
          <button type="button" class="remove-image" onclick="window.removeRequestImage(${r})">&times;</button>
        `,t.appendChild(a)},n.readAsDataURL(s)})},window.removeRequestImage=i=>{const e=document.getElementById("requestImages"),t=new DataTransfer;Array.from(e.files).forEach((r,n)=>{n!==i&&t.items.add(r)}),e.files=t.files,window.handleRequestImagePreview({target:e})},window.submitRequest=async i=>{i.preventDefault();const e=document.getElementById("submitRequestBtn");e.disabled=!0,e.textContent="Submitting...";try{const t=new FormData(i.target),s=Array.from(document.getElementById("requestImages").files),r=[];if(s.length>0)for(const a of s){const l=await at(a,"requests","request-images");r.push(l)}const n={customer_name:t.get("customer_name"),customer_phone:t.get("customer_phone"),customer_email:t.get("customer_email")||null,title:t.get("title"),description:t.get("description"),preferred_price_ugx:t.get("preferred_price_ugx")?parseInt(t.get("preferred_price_ugx")):null,preferred_region:t.get("preferred_region")||null,image_urls:r},{error:o}=await k.from("product_requests").insert(n);if(o)throw o;D("Your request has been submitted successfully! We'll contact you soon.","success"),i.target.reset(),document.getElementById("imagePreviewContainer").innerHTML="",setTimeout(()=>{window.navigateTo("/")},2e3)}catch(t){console.error("Request submission error:",t),D("Failed to submit request. Please try again.","error"),e.disabled=!1,e.textContent="Submit Request"}}}const Ct="+256758629143";async function Ci(i){return`
    <div class="track-order-page">
      <div class="container">
        <div class="page-header text-center">
          <h1>Track Your Order</h1>
          <p>Enter your order number to check the status</p>
        </div>

        <div class="track-form-container">
          <form id="trackForm" onsubmit="window.trackOrder(event)" class="card">
            <div class="form-group">
              <label class="form-label">Order Number</label>
              <input
                type="text"
                id="orderNumberInput"
                name="order_number"
                placeholder="ORD-20231225-1234"
                value="${i.get("order")||""}"
                required
              >
            </div>

            <button type="submit" class="btn btn-primary btn-lg btn-block">
              Track Order
            </button>
          </form>
        </div>

        <div id="orderResult" class="order-result"></div>
      </div>
    </div>
  `}function Li(){new URLSearchParams(window.location.search).get("order")&&setTimeout(()=>{document.getElementById("trackForm").dispatchEvent(new Event("submit",{cancelable:!0}))},100),window.trackOrder=async r=>{r.preventDefault();const n=document.getElementById("orderNumberInput").value.trim(),o=document.getElementById("orderResult");o.innerHTML='<div class="loader"></div>';try{const{data:a,error:l}=await k.from("orders").select("*").eq("order_number",n).maybeSingle();if(l)throw l;if(!a){o.innerHTML=`
          <div class="card">
            <div class="alert alert-error">
              Order not found. Please check your order number and try again.
            </div>
          </div>
        `;return}const c=[{key:"received",label:"Order Received",icon:"📝"},{key:"confirmed",label:"Confirmed",icon:"✅"},{key:"out_for_delivery",label:"Out for Delivery",icon:"🚚"},{key:"delivered",label:"Delivered",icon:"📦"}],d=c.findIndex(f=>f.key===a.status),u=`Hi! I'm checking on my order ${a.order_number}`,h=fe(Ct,u);o.innerHTML=`
        <div class="card order-details">
          <div class="order-header">
            <h2>Order #${a.order_number}</h2>
            <span class="badge ${t(a.status)}">
              ${s(a.status)}
            </span>
          </div>

          <div class="order-timeline">
            ${c.map((f,p)=>`
              <div class="timeline-step ${p<=d?"completed":""}">
                <div class="timeline-icon">${f.icon}</div>
                <div class="timeline-content">
                  <h4>${f.label}</h4>
                </div>
              </div>
            `).join("")}
          </div>

          <div class="order-info-grid">
            <div class="info-section">
              <h3>Product Details</h3>
              <p><strong>Product:</strong> ${a.product_name}</p>
              <p><strong>SKU:</strong> ${a.product_sku}</p>
              <p><strong>Quantity:</strong> ${a.quantity}</p>
            </div>

            <div class="info-section">
              <h3>Delivery Information</h3>
              <p><strong>Type:</strong> ${a.delivery_type==="delivery"?"Delivery":"Pickup"}</p>
              ${a.delivery_address?`<p><strong>Address:</strong> ${a.delivery_address}</p>`:""}
              ${a.distance_km?`<p><strong>Distance:</strong> ${a.distance_km.toFixed(1)} km</p>`:""}
            </div>

            <div class="info-section">
              <h3>Payment Information</h3>
              <p><strong>Status:</strong>
                <span class="badge ${a.payment_status==="confirmed"?"badge-success":"badge-warning"}">
                  ${a.payment_status==="confirmed"?"Paid":"Pending"}
                </span>
              </p>
              <p><strong>Subtotal:</strong> ${$(a.subtotal_ugx)}</p>
              <p><strong>Delivery Fee:</strong> ${$(a.delivery_fee_ugx)}</p>
              <p><strong>Total:</strong> ${$(a.total_ugx)}</p>
            </div>

            <div class="info-section">
              <h3>Order Date</h3>
              <p>${Re(a.created_at)}</p>
            </div>
          </div>

          ${a.payment_status==="pending"?`
            <div class="alert alert-warning">
              <strong>Payment Pending</strong><br>
              Please send ${$(a.total_ugx)} to ${Ct}<br>
              Reference: ${a.order_number}
            </div>
          `:""}

          ${a.admin_notes?`
            <div class="alert alert-info">
              <strong>Note from us:</strong><br>
              ${a.admin_notes}
            </div>
          `:""}

          <div class="order-actions">
            <a href="${h}" target="_blank" class="btn btn-whatsapp btn-block">
              Contact Us on WhatsApp
            </a>
            <button onclick="window.showReportForm('${a.id}')" class="btn btn-outline btn-block">
              Report an Issue
            </button>
          </div>
        </div>
      `}catch(a){console.error("Track order error:",a),o.innerHTML=`
        <div class="card">
          <div class="alert alert-error">
            An error occurred while tracking your order. Please try again.
          </div>
        </div>
      `}},window.showReportForm=r=>{const n=document.createElement("div");n.className="modal active",n.innerHTML=`
      <div class="modal-content">
        <div class="modal-header">
          <h2>Report Delivery Issue</h2>
          <button onclick="this.closest('.modal').remove()" class="modal-close">&times;</button>
        </div>
        <form id="reportForm" onsubmit="window.submitReport(event, '${r}')">
          <div class="form-group">
            <label class="form-label">Issue Type *</label>
            <select name="issue_type" required>
              <option value="">Select issue type</option>
              <option value="delay">Delivery Delay</option>
              <option value="wrong_item">Wrong Item</option>
              <option value="damage">Damaged Item</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Your Phone *</label>
            <input type="tel" name="customer_phone" placeholder="+256..." required>
          </div>

          <div class="form-group">
            <label class="form-label">Description *</label>
            <textarea name="description" rows="4" required></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">Upload Photos (Optional)</label>
            <input type="file" id="reportProof" accept="image/*" multiple>
          </div>

          <button type="submit" class="btn btn-accent btn-lg btn-block">
            Submit Report
          </button>
        </form>
      </div>
    `,document.body.appendChild(n)},window.submitReport=async(r,n)=>{r.preventDefault();try{const o=new FormData(r.target),a=Array.from(document.getElementById("reportProof").files),l=[];if(a.length>0){const{uploadFile:h}=await F(async()=>{const{uploadFile:f}=await Promise.resolve().then(()=>Fe);return{uploadFile:f}},void 0);for(const f of a){const p=await h(f,"reports","delivery-issues");l.push(p)}}const c={order_id:n,customer_phone:o.get("customer_phone"),issue_type:o.get("issue_type"),description:o.get("description"),proof_urls:l},{error:d}=await k.from("delivery_reports").insert(c);if(d)throw d;const{showNotification:u}=await F(async()=>{const{showNotification:h}=await Promise.resolve().then(()=>Fe);return{showNotification:h}},void 0);u("Your report has been submitted. We will contact you soon.","success"),document.querySelector(".modal").remove()}catch(o){console.error("Report submission error:",o);const{showNotification:a}=await F(async()=>{const{showNotification:l}=await Promise.resolve().then(()=>Fe);return{showNotification:l}},void 0);a("Failed to submit report. Please try again.","error")}};function t(r){return{received:"badge-secondary",confirmed:"badge-info",out_for_delivery:"badge-warning",delivered:"badge-success",cancelled:"badge-error",closed:"badge-secondary"}[r]||"badge-secondary"}function s(r){return r.split("_").map(n=>n.charAt(0).toUpperCase()+n.slice(1)).join(" ")}}async function Ui(){return`
    <div class="notifications-page">
      <div class="container">
        <div class="page-header">
          <h1>Notifications</h1>
          <p>Stay updated on new products and order updates</p>
        </div>

        <div id="notificationContent">
          <div class="notification-setup card">
            <h2>Get Notified About New Products</h2>
            <p>Enter your phone number to receive notifications when we add new products.</p>

            <form id="subscribeForm" onsubmit="window.subscribeToNotifications(event)">
              <div class="form-group">
                <label class="form-label">Your Name</label>
                <input type="text" name="name" required>
              </div>

              <div class="form-group">
                <label class="form-label">Phone Number</label>
                <input type="tel" name="phone" placeholder="+256..." required>
              </div>

              <div class="form-group">
                <label class="form-label">Email (Optional)</label>
                <input type="email" name="email">
              </div>

              <button type="submit" class="btn btn-accent btn-lg btn-block">
                Subscribe to Notifications
              </button>
            </form>
          </div>

          <div id="notificationList" class="notification-list"></div>
        </div>
      </div>
    </div>
  `}function Di(){const i=ye("customer");i&&Pe(i.id),window.subscribeToNotifications=async e=>{e.preventDefault();try{const t=new FormData(e.target),{data:s}=await k.from("customers").select("*").eq("phone",t.get("phone")).maybeSingle();if(s)await k.from("customers").update({name:t.get("name"),email:t.get("email")||null,notification_enabled:!0}).eq("id",s.id),tt("customer",s),D("You are now subscribed to notifications!","success"),Pe(s.id);else{const{data:r,error:n}=await k.from("customers").insert({name:t.get("name"),phone:t.get("phone"),email:t.get("email")||null,notification_enabled:!0}).select().single();if(n)throw n;tt("customer",r),D("You are now subscribed to notifications!","success"),Pe(r.id)}}catch(t){console.error("Subscription error:",t),D("Failed to subscribe. Please try again.","error")}},window.markAsRead=async e=>{try{await k.from("notifications").update({is_read:!0}).eq("id",e);const t=ye("customer");t&&Pe(t.id)}catch(t){console.error("Mark as read error:",t)}},window.viewProduct=(e,t)=>{window.markAsRead(t),window.navigateTo(`/product/${e}`)},window.unsubscribe=async()=>{const e=ye("customer");if(e&&confirm("Are you sure you want to unsubscribe from notifications?"))try{await k.from("customers").update({notification_enabled:!1}).eq("id",e.id),D("You have been unsubscribed from notifications.","info"),setTimeout(()=>{window.navigateTo("/")},2e3)}catch(t){console.error("Unsubscribe error:",t),D("Failed to unsubscribe. Please try again.","error")}}}async function Pe(i){const e=document.getElementById("notificationList");try{const{data:t,error:s}=await k.from("notifications").select("*").eq("customer_id",i).order("created_at",{ascending:!1});if(s)throw s;t&&t.length>0?e.innerHTML=`
        <div class="card">
          <div class="notification-header">
            <h2>Your Notifications</h2>
            <button onclick="window.unsubscribe()" class="btn btn-outline btn-sm">
              Unsubscribe
            </button>
          </div>

          <div class="notifications-container">
            ${t.map(r=>`
              <div class="notification-item ${r.is_read?"read":"unread"}">
                <div class="notification-icon">
                  ${qi(r.type)}
                </div>
                <div class="notification-content">
                  <h3>${r.title}</h3>
                  <p>${r.message}</p>
                  <p class="notification-date text-small text-muted">${Re(r.created_at)}</p>
                </div>
                <div class="notification-actions">
                  ${r.product_id?`
                    <button
                      onclick="window.viewProduct('${r.product_id}', '${r.id}')"
                      class="btn btn-primary btn-sm"
                    >
                      View Product
                    </button>
                  `:""}
                  ${r.is_read?"":`
                    <button
                      onclick="window.markAsRead('${r.id}')"
                      class="btn btn-outline btn-sm"
                    >
                      Mark as Read
                    </button>
                  `}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `:e.innerHTML=`
        <div class="card text-center">
          <p>No notifications yet. We'll notify you when we add new products!</p>
          <button onclick="window.unsubscribe()" class="btn btn-outline btn-sm mt-2">
            Unsubscribe
          </button>
        </div>
      `}catch(t){console.error("Load notifications error:",t),e.innerHTML=`
      <div class="alert alert-error">
        Failed to load notifications. Please try again later.
      </div>
    `}}function qi(i){return{new_product:"🆕",price_drop:"💰",back_in_stock:"📦",order_update:"🚚"}[i]||"🔔"}const Oe="+256758629143",Lt="billybillybahirwe@gmail.com";async function Ni(){const i=fe(Oe,"Hello! I have a question.");return`
    <div class="contact-page">
      <div class="container">
        <div class="page-header text-center">
          <h1>Contact Us</h1>
          <p>We're here to help with any questions or concerns</p>
        </div>

        <div class="contact-grid">
          <div class="contact-info card">
            <h2>Get in Touch</h2>

            <div class="contact-methods">
              <div class="contact-method">
                <div class="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <div>
                  <h3>Phone</h3>
                  <p><a href="tel:${Oe}">${Oe}</a></p>
                  <p class="text-small text-muted">Available 24/7</p>
                </div>
              </div>

              <div class="contact-method">
                <div class="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div>
                  <h3>Email</h3>
                  <p><a href="mailto:${Lt}">${Lt}</a></p>
                  <p class="text-small text-muted">Response within 24 hours</p>
                </div>
              </div>

              <div class="contact-method">
                <div class="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div>
                  <h3>Location</h3>
                  <p>Salama Road, Kiyumba</p>
                  <p>Kampala, Uganda</p>
                </div>
              </div>
            </div>

            <a href="${i}" target="_blank" class="btn btn-whatsapp btn-lg btn-block mt-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          <div class="contact-faq card">
            <h2>Frequently Asked Questions</h2>

            <div class="faq-list">
              <div class="faq-item">
                <h3>How do I place an order?</h3>
                <p>Browse our products, click "I Want This" on any item, fill in your details, and we'll contact you for payment and delivery.</p>
              </div>

              <div class="faq-item">
                <h3>What payment methods do you accept?</h3>
                <p>We accept Mobile Money payments. Send payment to ${Oe} with your order number as reference.</p>
              </div>

              <div class="faq-item">
                <h3>How long does delivery take?</h3>
                <p>Delivery within Kampala typically takes 1-2 days. Other regions may take 2-5 days depending on location.</p>
              </div>

              <div class="faq-item">
                <h3>Can I request a specific product?</h3>
                <p>Yes! Use our <a href="/request" onclick="window.navigateTo('/request'); return false;">Post Request</a> feature to tell us what you're looking for, and we'll source it for you.</p>
              </div>

              <div class="faq-item">
                <h3>How can I track my order?</h3>
                <p>Visit our <a href="/track" onclick="window.navigateTo('/track'); return false;">Track Order</a> page and enter your order number to see the current status.</p>
              </div>

              <div class="faq-item">
                <h3>What if I have an issue with my delivery?</h3>
                <p>You can report delivery issues on the Track Order page or contact us directly via WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="business-hours card text-center">
          <h2>Business Hours</h2>
          <p class="text-large">Open 24/7</p>
          <p class="text-muted">We respond to messages and orders at all times</p>
        </div>
      </div>
    </div>
  `}function Bi(){}async function Mi(){return`
    <div class="admin-login-page">
      <div class="login-container">
        <div class="login-card card">
          <div class="login-header">
            <h1>Admin Login</h1>
            <p>Access the admin dashboard</p>
          </div>

          <form id="loginForm" onsubmit="window.adminLogin(event)">
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" name="email" required autocomplete="username">
            </div>

            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" name="password" required autocomplete="current-password">
            </div>

            <button type="submit" class="btn btn-accent btn-lg btn-block" id="loginBtn">
              Login
            </button>
          </form>

          <p class="text-small text-muted text-center mt-3">
            Contact support if you've forgotten your password
          </p>
        </div>
      </div>
    </div>
  `}function Fi(){window.adminLogin=async i=>{i.preventDefault();const e=document.getElementById("loginBtn");e.disabled=!0,e.textContent="Logging in...";try{const t=new FormData(i.target),{data:s,error:r}=await k.auth.signInWithPassword({email:t.get("email"),password:t.get("password")});if(r)throw r;D("Login successful!","success"),window.navigateTo("/admin/dashboard")}catch(t){console.error("Login error:",t),D(t.message||"Login failed. Please check your credentials.","error"),e.disabled=!1,e.textContent="Login"}}}async function Wi(){const{data:{user:i}}=await k.auth.getUser();if(!i)return window.navigateTo("/admin/login"),"";const{data:e}=await k.from("orders").select("*").order("created_at",{ascending:!1}).limit(10),{data:t}=await k.from("product_requests").select("*").order("created_at",{ascending:!1}).limit(5),{data:s}=await k.from("delivery_reports").select("*, orders(order_number, product_name)").eq("status","reported").order("created_at",{ascending:!1}),{count:r}=await k.from("orders").select("*",{count:"exact",head:!0}),{count:n}=await k.from("orders").select("*",{count:"exact",head:!0}).eq("status","received"),{count:o}=await k.from("products").select("*",{count:"exact",head:!0}).eq("is_published",!0),{count:a}=await k.from("product_requests").select("*",{count:"exact",head:!0}).eq("status","new");return`
    <div class="admin-dashboard">
      <div class="admin-header">
        <div class="container">
          <div class="admin-header-content">
            <h1>Admin Dashboard</h1>
            <div class="admin-actions">
              <button onclick="window.navigateTo('/')" class="btn btn-outline">
                View Site
              </button>
              <button onclick="window.adminLogout()" class="btn btn-primary">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="container">
        <div class="admin-nav">
          <button onclick="window.navigateTo('/admin/dashboard')" class="nav-item active">
            Dashboard
          </button>
          <button onclick="window.navigateTo('/admin/orders')" class="nav-item">
            Orders
          </button>
          <button onclick="window.navigateTo('/admin/products')" class="nav-item">
            Products
          </button>
          <button onclick="window.navigateTo('/admin/requests')" class="nav-item">
            Requests
          </button>
          <button onclick="window.navigateTo('/admin/reports')" class="nav-item">
            Reports
          </button>
        </div>

        <div class="stats-grid">
          <div class="stat-card card">
            <h3>Total Orders</h3>
            <p class="stat-value">${r||0}</p>
          </div>

          <div class="stat-card card">
            <h3>Pending Orders</h3>
            <p class="stat-value">${n||0}</p>
          </div>

          <div class="stat-card card">
            <h3>Published Products</h3>
            <p class="stat-value">${o||0}</p>
          </div>

          <div class="stat-card card">
            <h3>New Requests</h3>
            <p class="stat-value">${a||0}</p>
          </div>
        </div>

        ${s&&s.length>0?`
          <div class="card mt-4">
            <h2>⚠️ Delivery Reports (${s.length})</h2>
            <div class="reports-list">
              ${s.map(l=>`
                <div class="report-item alert alert-warning">
                  <p><strong>Order:</strong> ${l.orders?.order_number} - ${l.orders?.product_name}</p>
                  <p><strong>Issue:</strong> ${l.issue_type}</p>
                  <p><strong>Phone:</strong> ${l.customer_phone}</p>
                  <p>${l.description}</p>
                  <button onclick="window.navigateTo('/admin/reports?id=${l.id}')" class="btn btn-sm btn-primary">
                    View Details
                  </button>
                </div>
              `).join("")}
            </div>
          </div>
        `:""}

        <div class="dashboard-section">
          <h2>Recent Orders</h2>
          <div class="table-container">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${e?.map(l=>`
                  <tr>
                    <td>${l.order_number}</td>
                    <td>
                      ${l.customer_name}<br>
                      <span class="text-small text-muted">${l.customer_phone}</span>
                    </td>
                    <td>${l.product_name} (x${l.quantity})</td>
                    <td>${$(l.total_ugx)}</td>
                    <td>
                      <span class="badge ${Ki(l.status)}">
                        ${Ut(l.status)}
                      </span>
                    </td>
                    <td class="text-small">${Re(l.created_at)}</td>
                    <td>
                      <button onclick="window.viewOrder('${l.id}')" class="btn btn-sm btn-primary">
                        View
                      </button>
                    </td>
                  </tr>
                `).join("")||'<tr><td colspan="7">No orders yet</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <div class="dashboard-section">
          <h2>Recent Product Requests</h2>
          <div class="requests-grid">
            ${t?.map(l=>`
              <div class="request-card card">
                <h3>${l.title}</h3>
                <p class="text-small text-muted">${l.customer_name} - ${l.customer_phone}</p>
                <p>${l.description.substring(0,100)}...</p>
                ${l.preferred_price_ugx?`<p><strong>Budget:</strong> ${$(l.preferred_price_ugx)}</p>`:""}
                <span class="badge ${zi(l.status)}">${Ut(l.status)}</span>
                <button onclick="window.navigateTo('/admin/requests?id=${l.id}')" class="btn btn-sm btn-primary mt-2">
                  View Details
                </button>
              </div>
            `).join("")||"<p>No requests yet</p>"}
          </div>
        </div>
      </div>
    </div>
  `}function Hi(){window.adminLogout=async()=>{confirm("Are you sure you want to logout?")&&(await k.auth.signOut(),window.navigateTo("/admin/login"))},window.viewOrder=i=>{window.navigateTo(`/admin/orders?id=${i}`)}}function Ki(i){return{received:"badge-secondary",confirmed:"badge-success",out_for_delivery:"badge-warning",delivered:"badge-success",cancelled:"badge-error",closed:"badge-secondary"}[i]||"badge-secondary"}function zi(i){return{new:"badge-warning",reviewing:"badge-secondary",quoted:"badge-success",fulfilled:"badge-success",closed:"badge-secondary"}[i]||"badge-secondary"}function Ut(i){return i.split("_").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}async function C(i,e=null){const t=document.getElementById("app");window.location.pathname.startsWith("/admin")?t.innerHTML=i:(t.innerHTML=`
      ${wi()}
      <main class="main-content">
        ${i}
      </main>
      ${ki()}
    `,yi()),e&&e(),window.scrollTo(0,0)}x.addRoute("/",async i=>{const e=await Si();C(e)});x.addRoute("/products",async i=>{const e=await Ti(i);C(e,$i)});x.addRoute("/product/:id",async(i,e)=>{const t=await ji(i,e);C(t,Ai)});x.addRoute("/request",async i=>{const e=await xi();C(e,Ri)});x.addRoute("/track",async i=>{const e=await Ci(i);C(e,Li)});x.addRoute("/notifications",async i=>{const e=await Ui();C(e,Di)});x.addRoute("/contact",async i=>{const e=await Ni();C(e,Bi)});x.addRoute("/admin/login",async i=>{const e=await Mi();C(e,Fi)});x.addRoute("/admin/dashboard",async i=>{const e=await Wi();C(e,Hi)});x.addRoute("/admin/orders",async i=>{C('<div class="container"><h1>Orders Management</h1><p>Full orders management interface would be implemented here with filtering, status updates, and detailed order view.</p></div>')});x.addRoute("/admin/products",async i=>{C('<div class="container"><h1>Products Management</h1><p>Full product management interface would be implemented here with add/edit/delete functionality, image uploads, and inventory management.</p></div>')});x.addRoute("/admin/requests",async i=>{C('<div class="container"><h1>Product Requests</h1><p>Full request management interface would be implemented here.</p></div>')});x.addRoute("/admin/reports",async i=>{C('<div class="container"><h1>Delivery Reports</h1><p>Full reports management interface would be implemented here.</p></div>')});x.addRoute("/404",()=>{C(`
    <div class="container text-center" style="padding: 4rem 0;">
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <button onclick="window.navigateTo('/')" class="btn btn-primary mt-3">
        Go Home
      </button>
    </div>
  `)});window.navigateTo=i=>{x.navigate(i)};x.handleRoute();
