import{a as fi}from"./DUFLWIOM.js";import{a as gi,b as Rt}from"./FY4XYE3D.js";import{a as ee,b as Go,c as me,d as Gt,e as _r,f as lt}from"./2DFODSIV.js";import{a as nt,b as Bo,c as Uo,f as Ne,h as Ft,i as di,k as pi,l as Ro,m as mi,n as hi,o as xi,t as qe}from"./HWHWLYR3.js";import{a as pe,b as xe,c as pr,d as Oe,e as Kn,g as Jn,h as Bt,i as Qn,l as hr}from"./4HYP57XZ.js";import{a as Ye,b as Q}from"./JAVEKFWP.js";import{a as mr,c as Ke}from"./4LKKINSL.js";import{a as si}from"./GG2JKEJJ.js";import{a as ni,c as ii}from"./NYTJNVD3.js";import{c as xr,e as ai,i as li,n as at}from"./V5AUCAYP.js";import{a as Zn,b as gr,c as br,d as ei,e as ti,f as ri,g as oi,h as vr,i as yr,j as Ut,m as st,o as ci,p as ui,q as De,s as Se}from"./SSCCAM56.js";import{a as ye,h as Xe,j as _e,p as re,q as Mt,r as Pe,s as he,t as qn,u as Lt,x as ke,y as ge}from"./6YQL43ZV.js";import{E as R,G as W,H as Lo,K as ue,L as it,P as fe,Q as Fo,R as Ie,T as Z,U as ie,V as oe,W as Te,X as Me,a as g,b as O,c as Ao,d as ce,g as Ge,h as I,i as Co,j as J,m as D,n as K,p as Pt,q as rt,r as Po,s as ot,u as Mo,w as we,x as Ee,y as He}from"./AZHMHI4A.js";var Tr;function Sr(o){return Tr!==void 0||(Tr=(()=>{let e={stencil:!0,failIfMajorPerformanceCaveat:o??xr.defaultOptions.failIfMajorPerformanceCaveat};try{if(!W.get().getWebGLRenderingContext())return!1;let r=W.get().createCanvas().getContext("webgl",e),n=!!r?.getContextAttributes()?.stencil;if(r){let i=r.getExtension("WEBGL_lose_context");i&&i.loseContext()}return r=null,n}catch{return!1}})()),Tr}var wr;async function Ar(o={}){return wr!==void 0||(wr=await(async()=>{let e=W.get().getNavigator().gpu;if(!e)return!1;try{return await(await e.requestAdapter(o)).requestDevice(),!0}catch{return!1}})()),wr}var bi=["webgl","webgpu","canvas"];async function vi(o){let e=[];o.preference?Array.isArray(o.preference)?e=o.preference.slice():(e.push(o.preference),bi.forEach(i=>{i!==o.preference&&e.push(i)})):e=bi.slice();let t,r={};for(let i=0;i<e.length;i++){let a=e[i];if(a==="webgpu"&&await Ar()){let{WebGPURenderer:s}=await import("./UNBUZ7HB.js");t=s,r={...o,...o.webgpu};break}else if(a==="webgl"&&Sr(o.failIfMajorPerformanceCaveat??xr.defaultOptions.failIfMajorPerformanceCaveat)){let{WebGLRenderer:s}=await import("./ETTA57QU.js");t=s,r={...o,...o.webgl};break}else if(a==="canvas"){let{CanvasRenderer:s}=await import("./W3ZKJEN2.js");t=s,r={...o,...o.canvasOptions};break}}if(delete r.webgpu,delete r.webgl,delete r.canvasOptions,!t)throw new Error("No available renderer for the current environment");let n=new t;return await n.init(r),n}var Et=class{static init(e){Object.defineProperty(this,"resizeTo",{configurable:!0,set(t){globalThis.removeEventListener("resize",this.queueResize),this._resizeTo=t,t&&(globalThis.addEventListener("resize",this.queueResize),this.resize())},get(){return this._resizeTo}}),this.queueResize=()=>{this._resizeTo&&(this._cancelResize(),this._resizeId=requestAnimationFrame(()=>this.resize()))},this._cancelResize=()=>{this._resizeId&&(cancelAnimationFrame(this._resizeId),this._resizeId=null)},this.resize=()=>{if(!this._resizeTo)return;this._cancelResize();let t,r;if(this._resizeTo===globalThis.window)t=globalThis.innerWidth,r=globalThis.innerHeight;else{let{clientWidth:n,clientHeight:i}=this._resizeTo;t=n,r=i}this.renderer.resize(t,r),this.render()},this._resizeId=null,this._resizeTo=null,this.resizeTo=e.resizeTo||null}static destroy(){globalThis.removeEventListener("resize",this.queueResize),this._cancelResize(),this._cancelResize=null,this.queueResize=null,this.resizeTo=null,this.resize=null}};Et.extension=g.Application;var Ot=class{static init(e){e=Object.assign({autoStart:!0,sharedTicker:!1},e),Object.defineProperty(this,"ticker",{configurable:!0,set(t){this._ticker&&this._ticker.remove(this.render,this),this._ticker=t,t&&t.add(this.render,this,Mt.LOW)},get(){return this._ticker}}),this.stop=()=>{this._ticker.stop()},this.start=()=>{this._ticker.start()},this._ticker=null,this.ticker=e.sharedTicker?Pe.shared:new Pe,e.autoStart&&this.start()}static destroy(){if(this._ticker){let e=this._ticker;this.ticker=null,e.destroy()}}};Ot.extension=g.Application;O.add(Et);O.add(Ot);var yi=class Eo{constructor(...e){this.stage=new re,e[0]!==void 0&&D(J,"Application constructor options are deprecated, please use Application.init() instead.")}async init(e){e={...e},this.stage||(this.stage=new re),this.renderer=await vi(e),Eo._plugins.forEach(t=>{t.init.call(this,e)})}render(){this.renderer.render({container:this.stage})}get canvas(){return this.renderer.canvas}get view(){return D(J,"Application.view is deprecated, please use Application.canvas instead."),this.renderer.canvas}get screen(){return this.renderer.screen}get domContainerRoot(){return this.renderer.renderPipes.dom?.domElement}destroy(e=!1,t=!1){let r=Eo._plugins.slice(0);r.reverse(),r.forEach(n=>{n.destroy.call(this)}),this.stage.destroy(t),this.stage=null,this.renderer.destroy(e),this.renderer=null}};yi._plugins=[];var _i=yi;O.handleByList(g.Application,_i._plugins);O.add(li);var Cr={test(o){return typeof o=="string"&&o.startsWith("info face=")},parse(o){let e=o.match(/^[a-z]+\s+.+$/gm),t={info:[],common:[],page:[],char:[],chars:[],kerning:[],kernings:[],distanceField:[]};for(let c of e){let d=c.match(/^[a-z]+/gm)[0],m=c.match(/[a-zA-Z]+=([^\s"']+|"([^"]*)")/gm)??[],b={};for(let x of m){let p=x.split("="),v=p[0],h=p[1].replace(/"/gm,""),y=parseFloat(h),w=isNaN(y)?h:y;b[v]=w}t[d].push(b)}let r={chars:{},pages:[],lineHeight:0,fontSize:0,fontFamily:"",distanceField:null,baseLineOffset:0},[n]=t.info,[i]=t.common,[a]=t.distanceField??[];a&&(r.distanceField={range:parseInt(a.distanceRange,10),type:a.fieldType}),r.fontSize=parseInt(n.size,10),r.fontFamily=n.face,r.lineHeight=parseInt(i.lineHeight,10);let s=t.page;for(let c=0;c<s.length;c++)r.pages.push({id:parseInt(s[c].id,10)||0,file:s[c].file});let l={};r.baseLineOffset=i.base===void 0?0:r.lineHeight-parseInt(i.base,10);let u=t.char;for(let c=0;c<u.length;c++){let d=u[c],m=parseInt(d.id,10),b=d.letter??d.char??String.fromCharCode(m);b==="space"&&(b=" "),l[m]=b,r.chars[b]={id:m,page:parseInt(d.page,10)||0,x:parseInt(d.x,10),y:parseInt(d.y,10),width:parseInt(d.width,10),height:parseInt(d.height,10),xOffset:parseInt(d.xoffset,10),yOffset:parseInt(d.yoffset,10),xAdvance:parseInt(d.xadvance,10),kerning:{}}}let f=t.kerning||[];for(let c=0;c<f.length;c++){let d=parseInt(f[c].first,10),m=parseInt(f[c].second,10),b=parseInt(f[c].amount,10);r.chars[l[m]]&&(r.chars[l[m]].kerning[l[d]]=b)}return r}};var Oo={test(o){let e=o;return typeof e!="string"&&"getElementsByTagName"in e&&e.getElementsByTagName("page").length&&e.getElementsByTagName("info")[0].getAttribute("face")!==null},parse(o){let e={chars:{},pages:[],lineHeight:0,fontSize:0,fontFamily:"",distanceField:null,baseLineOffset:0},t=o.getElementsByTagName("info")[0],r=o.getElementsByTagName("common")[0],n=o.getElementsByTagName("distanceField")[0];n&&(e.distanceField={type:n.getAttribute("fieldType"),range:parseInt(n.getAttribute("distanceRange"),10)});let i=o.getElementsByTagName("page"),a=o.getElementsByTagName("char"),s=o.getElementsByTagName("kerning");e.fontSize=parseInt(t.getAttribute("size"),10),e.fontFamily=t.getAttribute("face"),e.lineHeight=parseInt(r.getAttribute("lineHeight"),10);for(let f=0;f<i.length;f++)e.pages.push({id:parseInt(i[f].getAttribute("id"),10)||0,file:i[f].getAttribute("file")});let l={},u=r.getAttribute("base");e.baseLineOffset=u===null?0:e.lineHeight-parseInt(u,10);for(let f=0;f<a.length;f++){let c=a[f],d=parseInt(c.getAttribute("id"),10),m=c.getAttribute("letter")??c.getAttribute("char")??String.fromCharCode(d);m==="space"&&(m=" "),l[d]=m,e.chars[m]={id:d,page:parseInt(c.getAttribute("page"),10)||0,x:parseInt(c.getAttribute("x"),10),y:parseInt(c.getAttribute("y"),10),width:parseInt(c.getAttribute("width"),10),height:parseInt(c.getAttribute("height"),10),xOffset:parseInt(c.getAttribute("xoffset"),10),yOffset:parseInt(c.getAttribute("yoffset"),10),xAdvance:parseInt(c.getAttribute("xadvance"),10),kerning:{}}}for(let f=0;f<s.length;f++){let c=parseInt(s[f].getAttribute("first"),10),d=parseInt(s[f].getAttribute("second"),10),m=parseInt(s[f].getAttribute("amount"),10);e.chars[l[d]]&&(e.chars[l[d]].kerning[l[c]]=m)}return e}};var Io={test(o){return typeof o=="string"&&o.match(/<font(\s|>)/)?Oo.test(W.get().parseXML(o)):!1},parse(o){return Oo.parse(W.get().parseXML(o))}};var Ia=[".xml",".fnt"],Ti={extension:{type:g.CacheParser,name:"cacheBitmapFont"},test:o=>!!o?.pages&&!!o?.chars&&typeof o?.fontFamily=="string"&&o.fontFamily!=="",getCacheableAssets(o,e){let t={};return o.forEach(r=>{t[r]=e,t[`${r}-bitmap`]=e}),t[`${e.fontFamily}-bitmap`]=e,t}},Si={extension:{type:g.LoadParser,priority:pe.Normal},name:"loadBitmapFont",id:"bitmap-font",test(o){return Ia.includes(xe.extname(o).toLowerCase())},async testParse(o){return Cr.test(o)||Io.test(o)},async parse(o,e,t){let r=Cr.test(o)?Cr.parse(o):Io.parse(o),{src:n}=e,{pages:i}=r,a=[],s=r.distanceField?{scaleMode:"linear",alphaMode:"premultiply-alpha-on-upload",autoGenerateMipmaps:!1,resolution:1}:{};for(let d=0;d<i.length;++d){let m=i[d].file,b=xe.join(xe.dirname(n),m);b=Kn(b,n),a.push({src:b,data:s})}let[l,{BitmapFont:u}]=await Promise.all([t.load(a),import("./A6PHTLYF.js")]),f=a.map(d=>l[d.src]);return new u({data:r,textures:f},n)},async load(o,e){return await(await W.get().fetch(o)).text()},async unload(o,e,t){await Promise.all(o.pages.map(r=>t.unload(r.texture.source._sourceOrigin))),o.destroy()}};var Pr=class{constructor(e,t=!1){this._loader=e,this._assetList=[],this._isLoading=!1,this._maxConcurrent=1,this.verbose=t}add(e){e.forEach(t=>{this._assetList.push(t)}),this.verbose&&console.log("[BackgroundLoader] assets: ",this._assetList),this._isActive&&!this._isLoading&&this._next()}async _next(){if(this._assetList.length&&this._isActive){this._isLoading=!0;let e=[],t=Math.min(this._assetList.length,this._maxConcurrent);for(let r=0;r<t;r++)e.push(this._assetList.pop());try{await this._loader.load(e)}catch(r){K("[BackgroundLoader] Failed to load asset in the background:",r)}finally{this._isLoading=!1}this._next()}}get active(){return this._isActive}set active(e){this._isActive!==e&&(this._isActive=e,e&&!this._isLoading&&this._next())}};var wi={extension:{type:g.CacheParser,name:"cacheTextureArray"},test:o=>Array.isArray(o)&&o.every(e=>e instanceof R),getCacheableAssets:(o,e)=>{let t={};return o.forEach(r=>{e.forEach((n,i)=>{t[r+(i===0?"":i+1)]=n})}),t}};async function Mr(o){if("Image"in globalThis)return new Promise(e=>{let t=new Image;t.onload=()=>{e(!0)},t.onerror=()=>{e(!1)},t.src=o});if("createImageBitmap"in globalThis&&"fetch"in globalThis){try{let e=await(await fetch(o)).blob();await createImageBitmap(e)}catch{return!1}return!0}return!1}var ko={extension:{type:g.DetectionParser,priority:1},test:async()=>Mr("data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A="),add:async o=>[...o,"avif"],remove:async o=>o.filter(e=>e!=="avif")};var Ai=["png","jpg","jpeg"],Ci={extension:{type:g.DetectionParser,priority:-1},test:()=>Promise.resolve(!0),add:async o=>[...o,...Ai],remove:async o=>o.filter(e=>!Ai.includes(e))};var ka="WorkerGlobalScope"in globalThis&&globalThis instanceof globalThis.WorkerGlobalScope;function ze(o){return ka?!1:document.createElement("video").canPlayType(o)!==""}var Pi={extension:{type:g.DetectionParser,priority:0},test:async()=>ze("video/mp4"),add:async o=>[...o,"mp4","m4v"],remove:async o=>o.filter(e=>e!=="mp4"&&e!=="m4v")};var Mi={extension:{type:g.DetectionParser,priority:0},test:async()=>ze("video/ogg"),add:async o=>[...o,"ogv"],remove:async o=>o.filter(e=>e!=="ogv")};var Li={extension:{type:g.DetectionParser,priority:0},test:async()=>ze("video/webm"),add:async o=>[...o,"webm"],remove:async o=>o.filter(e=>e!=="webm")};var Bi={extension:{type:g.DetectionParser,priority:0},test:async()=>Mr("data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA="),add:async o=>[...o,"webp"],remove:async o=>o.filter(e=>e!=="webp")};var Ui=class Lr{constructor(){this.loadOptions={...Lr.defaultOptions},this._parsers=[],this._parsersValidated=!1,this.parsers=new Proxy(this._parsers,{set:(e,t,r)=>(this._parsersValidated=!1,e[t]=r,!0)}),this.promiseCache={}}reset(){this._parsersValidated=!1,this.promiseCache={}}_getLoadPromiseAndParser(e,t){let r={promise:null,parser:null};return r.promise=(async()=>{let n=null,i=null;if((t.parser||t.loadParser)&&(i=this._parserHash[t.parser||t.loadParser],t.loadParser&&K(`[Assets] "loadParser" is deprecated, use "parser" instead for ${e}`),i||K(`[Assets] specified load parser "${t.parser||t.loadParser}" not found while loading ${e}`)),!i){for(let a=0;a<this.parsers.length;a++){let s=this.parsers[a];if(s.load&&s.test?.(e,t,this)){i=s;break}}if(!i)return K(`[Assets] ${e} could not be loaded as we don't know how to parse it, ensure the correct parser has been added`),null}n=await i.load(e,t,this),r.parser=i;for(let a=0;a<this.parsers.length;a++){let s=this.parsers[a];s.parse&&s.parse&&await s.testParse?.(n,t,this)&&(n=await s.parse(n,t,this)||n,r.parser=s)}return n})(),r}async load(e,t){this._parsersValidated||this._validateParsers();let r=typeof t=="function"?{...Lr.defaultOptions,...this.loadOptions,onProgress:t}:{...Lr.defaultOptions,...this.loadOptions,...t||{}},{onProgress:n,onError:i,strategy:a,retryCount:s,retryDelay:l}=r,u=0,f={},c=pr(e),d=Ye(e,x=>({alias:[x],src:x,data:{}})),m=d.reduce((x,p)=>x+(p.progressSize||1),0),b=d.map(async x=>{let p=xe.toAbsolute(x.src);f[x.src]||(await this._loadAssetWithRetry(p,x,{onProgress:n,onError:i,strategy:a,retryCount:s,retryDelay:l},f),u+=x.progressSize||1,n&&n(u/m))});return await Promise.all(b),c?f[d[0].src]:f}async unload(e){let r=Ye(e,n=>({alias:[n],src:n})).map(async n=>{let i=xe.toAbsolute(n.src),a=this.promiseCache[i];if(a){let s=await a.promise;delete this.promiseCache[i],await a.parser?.unload?.(s,n,this)}});await Promise.all(r)}_validateParsers(){this._parsersValidated=!0,this._parserHash=this._parsers.filter(e=>e.name||e.id).reduce((e,t)=>(!t.name&&!t.id?K("[Assets] parser should have an id"):(e[t.name]||e[t.id])&&K(`[Assets] parser id conflict "${t.id}"`),e[t.name]=t,t.id&&(e[t.id]=t),e),{})}async _loadAssetWithRetry(e,t,r,n){let i=0,{onError:a,strategy:s,retryCount:l,retryDelay:u}=r,f=c=>new Promise(d=>setTimeout(d,c));for(;;)try{this.promiseCache[e]||(this.promiseCache[e]=this._getLoadPromiseAndParser(e,t)),n[t.src]=await this.promiseCache[e].promise;return}catch(c){delete this.promiseCache[e],delete n[t.src],i++;let d=s!=="retry"||i>l;if(s==="retry"&&!d){a&&a(c,t),await f(u);continue}if(s==="skip"){a&&a(c,t);return}a&&a(c,t);let m=new Error(`[Loader.load] Failed to load ${e}.
${c}`);throw c instanceof Error&&c.stack&&(m.stack=c.stack),m}}};Ui.defaultOptions={onProgress:void 0,onError:void 0,strategy:"throw",retryCount:3,retryDelay:250};var Fi=Ui;function be(o,e){if(Array.isArray(e)){for(let t of e)if(o.startsWith(`data:${t}`))return!0;return!1}return o.startsWith(`data:${e}`)}function de(o,e){let t=o.split("?")[0],r=xe.extname(t).toLowerCase();return Array.isArray(e)?e.includes(r):r===e}var Da=".json",Na="application/json",Ri={extension:{type:g.LoadParser,priority:pe.Low},name:"loadJson",id:"json",test(o){return be(o,Na)||de(o,Da)},async load(o){return await(await W.get().fetch(o)).json()}};var za=".txt",Wa="text/plain",Gi={name:"loadTxt",id:"text",extension:{type:g.LoadParser,priority:pe.Low,name:"loadTxt"},test(o){return be(o,Wa)||de(o,za)},async load(o){return await(await W.get().fetch(o)).text()}};var Va=["normal","bold","100","200","300","400","500","600","700","800","900"],$a=[".ttf",".otf",".woff",".woff2"],ja=["font/ttf","font/otf","font/woff","font/woff2"],Xa=/^(--|-?[A-Z_])[0-9A-Z_-]*$/i;function Ha(o){let e=xe.extname(o),n=xe.basename(o,e).replace(/(-|_)/g," ").toLowerCase().split(" ").map(s=>s.charAt(0).toUpperCase()+s.slice(1)),i=n.length>0;for(let s of n)if(!s.match(Xa)){i=!1;break}let a=n.join(" ");return i||(a=`"${a.replace(/[\\"]/g,"\\$&")}"`),a}var Ya=/^[0-9A-Za-z%:/?#\[\]@!\$&'()\*\+,;=\-._~]*$/;function Ka(o){return Ya.test(o)?o:encodeURI(o)}var Ei={extension:{type:g.LoadParser,priority:pe.Low},name:"loadWebFont",id:"web-font",test(o){return be(o,ja)||de(o,$a)},async load(o,e){let t=W.get().getFontFaceSet();if(t){let r=[],n=e.data?.family??Ha(o),i=e.data?.weights?.filter(s=>Va.includes(s))??["normal"],a=e.data??{};for(let s=0;s<i.length;s++){let l=i[s],u=new FontFace(n,`url('${Ka(o)}')`,{...a,weight:l});await u.load(),t.add(u),r.push(u)}return Q.has(`${n}-and-url`)?Q.get(`${n}-and-url`).entries.push({url:o,faces:r}):Q.set(`${n}-and-url`,{entries:[{url:o,faces:r}]}),r.length===1?r[0]:r}return K("[loadWebFont] FontFace API is not supported. Skipping loading font"),null},unload(o){let e=Array.isArray(o)?o:[o],t=e[0].family,r=Q.get(`${t}-and-url`),n=r.entries.find(i=>i.faces.some(a=>e.indexOf(a)!==-1));n.faces=n.faces.filter(i=>e.indexOf(i)===-1),n.faces.length===0&&(r.entries=r.entries.filter(i=>i!==n)),e.forEach(i=>{W.get().getFontFaceSet().delete(i)}),r.entries.length===0&&Q.remove(`${t}-and-url`)}};function We(o,e=1){let t=Oe.RETINA_PREFIX?.exec(o);return t?parseFloat(t[1]):e}function Ve(o,e,t){o.label=t,o._sourceOrigin=t;let r=new R({source:o,label:t}),n=()=>{delete e.promiseCache[t],Q.has(t)&&Q.remove(t)};return r.source.once("destroy",()=>{e.promiseCache[t]&&(K("[Assets] A TextureSource managed by Assets was destroyed instead of unloaded! Use Assets.unload() instead of destroying the TextureSource."),n())}),r.once("destroy",()=>{o.destroyed||(K("[Assets] A Texture managed by Assets was destroyed instead of unloaded! Use Assets.unload() instead of destroying the Texture."),n())}),r}var qa=".svg",Ja="image/svg+xml",Oi={extension:{type:g.LoadParser,priority:pe.Low,name:"loadSVG"},name:"loadSVG",id:"svg",config:{crossOrigin:"anonymous",parseAsGraphicsContext:!1},test(o){return be(o,Ja)||de(o,qa)},async load(o,e,t){return e.data?.parseAsGraphicsContext??this.config.parseAsGraphicsContext?Za(o):Qa(o,e,t,this.config.crossOrigin)},unload(o){o.destroy(!0)}};async function Qa(o,e,t,r){let n=await W.get().fetch(o),i=W.get().createImage();i.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(await n.text())}`,i.crossOrigin=r,await i.decode();let a=e.data?.width??i.width,s=e.data?.height??i.height,l=e.data?.resolution||We(o),u=Math.ceil(a*l),f=Math.ceil(s*l),c=W.get().createCanvas(u,f),d=c.getContext("2d");d.imageSmoothingEnabled=!0,d.imageSmoothingQuality="high",d.drawImage(i,0,0,a*l,s*l);let{parseAsGraphicsContext:m,...b}=e.data??{},x=new mr({resource:c,alphaMode:"premultiply-alpha-on-upload",resolution:l,...b});return Ve(x,t,o)}async function Za(o){let t=await(await W.get().fetch(o)).text(),r=new qe;return r.svg(t),r}var el=`(function () {
    'use strict';

    const WHITE_PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";
    async function checkImageBitmap() {
      try {
        if (typeof createImageBitmap !== "function") return false;
        const response = await fetch(WHITE_PNG);
        const imageBlob = await response.blob();
        const imageBitmap = await createImageBitmap(imageBlob);
        return imageBitmap.width === 1 && imageBitmap.height === 1;
      } catch (_e) {
        return false;
      }
    }
    void checkImageBitmap().then((result) => {
      self.postMessage(result);
    });

})();
`,ct=null,ut=class{constructor(){ct||(ct=URL.createObjectURL(new Blob([el],{type:"application/javascript"}))),this.worker=new Worker(ct)}};ut.revokeObjectURL=function(){ct&&(URL.revokeObjectURL(ct),ct=null)};var tl=`(function () {
    'use strict';

    async function loadImageBitmap(url, alphaMode) {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(\`[WorkerManager.loadImageBitmap] Failed to fetch \${url}: \${response.status} \${response.statusText}\`);
      }
      const imageBlob = await response.blob();
      return alphaMode === "premultiplied-alpha" ? createImageBitmap(imageBlob, { premultiplyAlpha: "none" }) : createImageBitmap(imageBlob);
    }
    self.onmessage = async (event) => {
      try {
        const imageBitmap = await loadImageBitmap(event.data.data[0], event.data.data[1]);
        self.postMessage({
          data: imageBitmap,
          uuid: event.data.uuid,
          id: event.data.id
        }, [imageBitmap]);
      } catch (e) {
        self.postMessage({
          error: e,
          uuid: event.data.uuid,
          id: event.data.id
        });
      }
    };

})();
`,ft=null,It=class{constructor(){ft||(ft=URL.createObjectURL(new Blob([tl],{type:"application/javascript"}))),this.worker=new Worker(ft)}};It.revokeObjectURL=function(){ft&&(URL.revokeObjectURL(ft),ft=null)};var Ii=0,Do,No=class{constructor(){this._initialized=!1,this._createdWorkers=0,this._workerPool=[],this._queue=[],this._resolveHash={}}isImageBitmapSupported(){return this._isImageBitmapSupported!==void 0?this._isImageBitmapSupported:(this._isImageBitmapSupported=new Promise(e=>{let t,r=n=>{t?.terminate(),ut.revokeObjectURL(),e(n)};try{t=new ut().worker,t.addEventListener("message",n=>r(n.data)),t.addEventListener("error",()=>r(!1))}catch{r(!1)}}),this._isImageBitmapSupported)}loadImageBitmap(e,t){return this._run("loadImageBitmap",[e,t?.data?.alphaMode])}async _initWorkers(){this._initialized||(this._initialized=!0)}_getWorker(){Do===void 0&&(Do=navigator.hardwareConcurrency||4);let e=this._workerPool.pop();return!e&&this._createdWorkers<Do&&(this._createdWorkers++,e=new It().worker,e.addEventListener("message",t=>{this._complete(t.data),this._returnWorker(t.target),this._next()})),e}_returnWorker(e){this._workerPool.push(e)}_complete(e){this._resolveHash[e.uuid]&&(e.error!==void 0?this._resolveHash[e.uuid].reject(e.error):this._resolveHash[e.uuid].resolve(e.data),delete this._resolveHash[e.uuid])}async _run(e,t){await this._initWorkers();let r=new Promise((n,i)=>{this._queue.push({id:e,arguments:t,resolve:n,reject:i})});return this._next(),r}_next(){if(!this._queue.length)return;let e=this._getWorker();if(!e)return;let t=this._queue.pop(),r=t.id;this._resolveHash[Ii]={resolve:t.resolve,reject:t.reject},e.postMessage({data:t.arguments,uuid:Ii++,id:r})}reset(){this._workerPool.forEach(e=>e.terminate()),this._workerPool.length=0,Object.values(this._resolveHash).forEach(({reject:e})=>{e?.(new Error("WorkerManager has been reset before completion"))}),this._resolveHash={},this._queue.length=0,this._initialized=!1,this._createdWorkers=0}},zo=new No;var rl=[".jpeg",".jpg",".png",".webp",".avif"],ol=["image/jpeg","image/png","image/webp","image/avif"];async function nl(o,e){let t=await W.get().fetch(o);if(!t.ok)throw new Error(`[loadImageBitmap] Failed to fetch ${o}: ${t.status} ${t.statusText}`);let r=await t.blob();return e?.data?.alphaMode==="premultiplied-alpha"?createImageBitmap(r,{premultiplyAlpha:"none"}):createImageBitmap(r)}var Br={name:"loadTextures",id:"texture",extension:{type:g.LoadParser,priority:pe.High,name:"loadTextures"},config:{preferWorkers:!0,preferCreateImageBitmap:!0,crossOrigin:"anonymous"},test(o){return be(o,ol)||de(o,rl)},async load(o,e,t){let r=null;globalThis.createImageBitmap&&this.config.preferCreateImageBitmap?this.config.preferWorkers&&await zo.isImageBitmapSupported()?r=await zo.loadImageBitmap(o,e):r=await nl(o,e):r=await new Promise((i,a)=>{r=W.get().createImage(),r.crossOrigin=this.config.crossOrigin,r.src=o,r.complete?i(r):(r.onload=()=>{i(r)},r.onerror=a)});let n=new mr({resource:r,alphaMode:"premultiply-alpha-on-upload",resolution:e.data?.resolution||We(o),...e.data});return Ve(n,t,o)},unload(o){o.destroy(!0)}};var il=[".mp4",".m4v",".webm",".ogg",".ogv",".h264",".avi",".mov"],Wo,Vo;function sl(o,e,t){t===void 0&&!e.startsWith("data:")?o.crossOrigin=ll(e):t!==!1&&(o.crossOrigin=typeof t=="string"?t:"anonymous")}function al(o){return new Promise((e,t)=>{o.addEventListener("canplaythrough",r),o.addEventListener("error",n),o.load();function r(){i(),e()}function n(a){i(),t(a)}function i(){o.removeEventListener("canplaythrough",r),o.removeEventListener("error",n)}})}function ll(o,e=globalThis.location){if(o.startsWith("data:"))return"";e||(e=globalThis.location);let t=new URL(o,document.baseURI);return t.hostname!==e.hostname||t.port!==e.port||t.protocol!==e.protocol?"anonymous":""}function cl(){let o=[],e=[];for(let t of il){let r=Bt.MIME_TYPES[t.substring(1)]||`video/${t.substring(1)}`;ze(r)&&(o.push(t),e.includes(r)||e.push(r))}return{validVideoExtensions:o,validVideoMime:e}}var ki={name:"loadVideo",id:"video",extension:{type:g.LoadParser,name:"loadVideo"},test(o){if(!Wo||!Vo){let{validVideoExtensions:r,validVideoMime:n}=cl();Wo=r,Vo=n}let e=be(o,Vo),t=de(o,Wo);return e||t},async load(o,e,t){let r={...Bt.defaultOptions,resolution:e.data?.resolution||We(o),alphaMode:e.data?.alphaMode||await Jn(),...e.data},n=document.createElement("video"),i={preload:r.autoLoad!==!1?"auto":void 0,"webkit-playsinline":r.playsinline!==!1?"":void 0,playsinline:r.playsinline!==!1?"":void 0,muted:r.muted===!0?"":void 0,loop:r.loop===!0?"":void 0,autoplay:r.autoPlay!==!1?"":void 0};Object.keys(i).forEach(l=>{let u=i[l];u!==void 0&&n.setAttribute(l,u)}),r.muted===!0&&(n.muted=!0),sl(n,o,r.crossorigin);let a=document.createElement("source"),s;if(r.mime)s=r.mime;else if(o.startsWith("data:"))s=o.slice(5,o.indexOf(";"));else if(!o.startsWith("blob:")){let l=o.split("?")[0].slice(o.lastIndexOf(".")+1).toLowerCase();s=Bt.MIME_TYPES[l]||`video/${l}`}return a.src=o,s&&(a.type=s),new Promise((l,u)=>{r.preload&&!r.autoPlay&&n.load(),n.addEventListener("canplay",f),n.addEventListener("error",c),a.addEventListener("error",c),n.appendChild(a);async function f(){let m=new Bt({...r,resource:n});d(),e.data.preload&&await al(n),l(Ve(m,t,o))}function c(m){d(),u(m)}function d(){n.removeEventListener("canplay",f),n.removeEventListener("error",c),a.removeEventListener("error",c)}})},unload(o){o.destroy(!0)}};var Ur={extension:{type:g.ResolveParser,name:"resolveTexture"},test:Br.test,parse:o=>({resolution:parseFloat(Oe.RETINA_PREFIX.exec(o)?.[1]??"1"),format:o.split(".").pop(),src:o})};var Di={extension:{type:g.ResolveParser,priority:-2,name:"resolveJson"},test:o=>Oe.RETINA_PREFIX.test(o)&&o.endsWith(".json"),parse:Ur.parse};var Fr=class{constructor(){this._detections=[],this._initialized=!1,this.resolver=new Oe,this.loader=new Fi,this.cache=Q,this._backgroundLoader=new Pr(this.loader),this._backgroundLoader.active=!0,this.reset()}async init(e={}){if(this._initialized){K("[Assets]AssetManager already initialized, did you load before calling this Assets.init()?");return}if(this._initialized=!0,e.defaultSearchParams&&this.resolver.setDefaultSearchParams(e.defaultSearchParams),e.basePath&&(this.resolver.basePath=e.basePath),e.bundleIdentifier&&this.resolver.setBundleIdentifier(e.bundleIdentifier),e.manifest){let i=e.manifest;typeof i=="string"&&(i=await this.load(i)),this.resolver.addManifest(i)}let t=e.texturePreference?.resolution??1,r=typeof t=="number"?[t]:t,n=await this._detectFormats({preferredFormats:e.texturePreference?.format,skipDetections:e.skipDetections,detections:this._detections});this.resolver.prefer({params:{format:n,resolution:r}}),e.preferences&&this.setPreferences(e.preferences),e.loadOptions&&(this.loader.loadOptions={...this.loader.loadOptions,...e.loadOptions})}add(e){this.resolver.add(e)}async load(e,t){this._initialized||await this.init();let r=pr(e),n=Ye(e).map(s=>{if(typeof s!="string"){let l=this.resolver.getAlias(s);if(l.some(u=>!this.resolver.hasKey(u))){if(s.src===void 0)throw new Error("[Assets] An asset without a src must use registered aliases.");this.add(s)}return Array.isArray(l)?l[0]:l}return this.resolver.hasKey(s)||this.add({alias:s,src:s}),s}),i=this.resolver.resolve(n),a=await this._mapLoadToResolve(i,t);return r?a[n[0]]:a}addBundle(e,t){this.resolver.addBundle(e,t)}async loadBundle(e,t){this._initialized||await this.init();let r=!1;typeof e=="string"&&(r=!0,e=[e]);let n=this.resolver.resolveBundle(e),i={},a=Object.keys(n),s=0,l=[],u=()=>{t?.(l.reduce((c,d)=>c+d,0)/s)},f=a.map((c,d)=>{let m=n[c],b=Object.values(m),p=[...new Set(b.flat())].reduce((v,h)=>v+(h.progressSize||1),0);return l.push(0),s+=p,this._mapLoadToResolve(m,v=>{l[d]=v*p,u()}).then(v=>{i[c]=v})});return await Promise.all(f),r?i[e[0]]:i}async backgroundLoad(e){this._initialized||await this.init(),typeof e=="string"&&(e=[e]);let t=this.resolver.resolve(e);this._backgroundLoader.add(Object.values(t))}async backgroundLoadBundle(e){this._initialized||await this.init(),typeof e=="string"&&(e=[e]);let t=this.resolver.resolveBundle(e);Object.values(t).forEach(r=>{this._backgroundLoader.add(Object.values(r))})}reset(){this.resolver.reset(),this.loader.reset(),this.cache.reset(),this._initialized=!1}get(e){if(typeof e=="string")return Q.get(e);let t={};for(let r=0;r<e.length;r++)t[r]=Q.get(e[r]);return t}async _mapLoadToResolve(e,t){let r=[...new Set(Object.values(e))];this._backgroundLoader.active=!1;let n=await this.loader.load(r,t);this._backgroundLoader.active=!0;let i={};return r.forEach(a=>{let s=n[a.src],l=[a.src];a.alias&&l.push(...a.alias),l.forEach(u=>{i[u]=s}),Q.set(l,s)}),i}async unload(e){this._initialized||await this.init();let t=Ye(e).map(n=>typeof n!="string"?n.src:n),r=this.resolver.resolve(t);await this._unloadFromResolved(r)}async unloadBundle(e){this._initialized||await this.init(),e=Ye(e);let t=this.resolver.resolveBundle(e),r=Object.keys(t).map(n=>this._unloadFromResolved(t[n]));await Promise.all(r)}async _unloadFromResolved(e){let t=Object.values(e);t.forEach(r=>{Q.remove(r.src)}),await this.loader.unload(t)}async _detectFormats(e){let t=[];e.preferredFormats&&(t=Array.isArray(e.preferredFormats)?e.preferredFormats:[e.preferredFormats]);for(let r of e.detections)e.skipDetections||await r.test()?t=await r.add(t):e.skipDetections||(t=await r.remove(t));return t=t.filter((r,n)=>t.indexOf(r)===n),t}get detections(){return this._detections}setPreferences(e){this.loader.parsers.forEach(t=>{t.config&&Object.keys(t.config).filter(r=>r in e).forEach(r=>{t.config[r]=e[r]})})}},kt=new Fr;O.handleByList(g.LoadParser,kt.loader.parsers).handleByList(g.ResolveParser,kt.resolver.parsers).handleByList(g.CacheParser,kt.cache.parsers).handleByList(g.DetectionParser,kt.detections);O.add(wi,Ci,ko,Bi,Pi,Mi,Li,Ri,Gi,Ei,Oi,Br,ki,Si,Ti,Ur,Di);var Ni={loader:g.LoadParser,resolver:g.ResolveParser,cache:g.CacheParser,detection:g.DetectionParser};O.handle(g.Asset,o=>{let e=o.ref;Object.entries(Ni).filter(([t])=>!!e[t]).forEach(([t,r])=>O.add(Object.assign(e[t],{extension:e[t].extension??r})))},o=>{let e=o.ref;Object.keys(Ni).filter(t=>!!e[t]).forEach(t=>O.remove(e[t]))});var Dt={jsUrl:"https://cdn.jsdelivr.net/npm/pixi.js/transcoders/ktx/libktx.js",wasmUrl:"https://cdn.jsdelivr.net/npm/pixi.js/transcoders/ktx/libktx.wasm"};function ul(o){Object.assign(Dt,o)}var Nt=class extends He{constructor(e){super({...e,mipLevelCount:e.resource.length}),this.uploadMethodId="compressed"}};var Rr;function $o(){if(Rr)return Rr;let e=W.get().createCanvas(1,1).getContext("webgl");return e?(Rr=[...e.getExtension("EXT_texture_compression_bptc")?["bc6h-rgb-ufloat","bc6h-rgb-float","bc7-rgba-unorm","bc7-rgba-unorm-srgb"]:[],...e.getExtension("WEBGL_compressed_texture_s3tc")?["bc1-rgba-unorm","bc2-rgba-unorm","bc3-rgba-unorm"]:[],...e.getExtension("WEBGL_compressed_texture_s3tc_srgb")?["bc1-rgba-unorm-srgb","bc2-rgba-unorm-srgb","bc3-rgba-unorm-srgb"]:[],...e.getExtension("EXT_texture_compression_rgtc")?["bc4-r-unorm","bc4-r-snorm","bc5-rg-unorm","bc5-rg-snorm"]:[],...e.getExtension("WEBGL_compressed_texture_etc")?["etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","eac-r11unorm","eac-rg11unorm"]:[],...e.getExtension("WEBGL_compressed_texture_astc")?["astc-4x4-unorm","astc-4x4-unorm-srgb","astc-5x4-unorm","astc-5x4-unorm-srgb","astc-5x5-unorm","astc-5x5-unorm-srgb","astc-6x5-unorm","astc-6x5-unorm-srgb","astc-6x6-unorm","astc-6x6-unorm-srgb","astc-8x5-unorm","astc-8x5-unorm-srgb","astc-8x6-unorm","astc-8x6-unorm-srgb","astc-8x8-unorm","astc-8x8-unorm-srgb","astc-10x5-unorm","astc-10x5-unorm-srgb","astc-10x6-unorm","astc-10x6-unorm-srgb","astc-10x8-unorm","astc-10x8-unorm-srgb","astc-10x10-unorm","astc-10x10-unorm-srgb","astc-12x10-unorm","astc-12x10-unorm-srgb","astc-12x12-unorm","astc-12x12-unorm-srgb"]:[]],Rr):[]}var Gr;async function jo(){if(Gr)return Gr;let o=await W.get().getNavigator().gpu.requestAdapter();return Gr=[...o.features.has("texture-compression-bc")?["bc1-rgba-unorm","bc1-rgba-unorm-srgb","bc2-rgba-unorm","bc2-rgba-unorm-srgb","bc3-rgba-unorm","bc3-rgba-unorm-srgb","bc4-r-unorm","bc4-r-snorm","bc5-rg-unorm","bc5-rg-snorm","bc6h-rgb-ufloat","bc6h-rgb-float","bc7-rgba-unorm","bc7-rgba-unorm-srgb"]:[],...o.features.has("texture-compression-etc2")?["etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","eac-r11unorm","eac-r11snorm","eac-rg11unorm","eac-rg11snorm"]:[],...o.features.has("texture-compression-astc")?["astc-4x4-unorm","astc-4x4-unorm-srgb","astc-5x4-unorm","astc-5x4-unorm-srgb","astc-5x5-unorm","astc-5x5-unorm-srgb","astc-6x5-unorm","astc-6x5-unorm-srgb","astc-6x6-unorm","astc-6x6-unorm-srgb","astc-8x5-unorm","astc-8x5-unorm-srgb","astc-8x6-unorm","astc-8x6-unorm-srgb","astc-8x8-unorm","astc-8x8-unorm-srgb","astc-10x5-unorm","astc-10x5-unorm-srgb","astc-10x6-unorm","astc-10x6-unorm-srgb","astc-10x8-unorm","astc-10x8-unorm-srgb","astc-10x10-unorm","astc-10x10-unorm-srgb","astc-12x10-unorm","astc-12x10-unorm-srgb","astc-12x12-unorm","astc-12x12-unorm-srgb"]:[]],Gr}var Er;async function zi(){return Er!==void 0||(Er=await(async()=>{let o=await Ar(),e=Sr();if(o&&e){let t=await jo(),r=$o();return t.filter(n=>r.includes(n))}else{if(o)return await jo();if(e)return $o()}return[]})()),Er}var fl=["r8unorm","r8snorm","r8uint","r8sint","r16uint","r16sint","r16float","rg8unorm","rg8snorm","rg8uint","rg8sint","r32uint","r32sint","r32float","rg16uint","rg16sint","rg16float","rgba8unorm","rgba8unorm-srgb","rgba8snorm","rgba8uint","rgba8sint","bgra8unorm","bgra8unorm-srgb","rgb9e5ufloat","rgb10a2unorm","rg11b10ufloat","rg32uint","rg32sint","rg32float","rgba16uint","rgba16sint","rgba16float","rgba32uint","rgba32sint","rgba32float","stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8"],Or;async function Wi(){if(Or!==void 0)return Or;let o=await zi();return Or=[...fl,...o],Or}var dl=`(function () {
    'use strict';

    const converters = {
      rgb8unorm: {
        convertedFormat: "rgba8unorm",
        convertFunction: convertRGBtoRGBA
      },
      "rgb8unorm-srgb": {
        convertedFormat: "rgba8unorm-srgb",
        convertFunction: convertRGBtoRGBA
      }
    };
    function convertFormatIfRequired(textureOptions) {
      const format = textureOptions.format;
      if (converters[format]) {
        const convertFunction = converters[format].convertFunction;
        const levelBuffers = textureOptions.resource;
        for (let i = 0; i < levelBuffers.length; i++) {
          levelBuffers[i] = convertFunction(levelBuffers[i]);
        }
        textureOptions.format = converters[format].convertedFormat;
      }
    }
    function convertRGBtoRGBA(levelBuffer) {
      const pixelCount = levelBuffer.byteLength / 3;
      const levelBufferWithAlpha = new Uint32Array(pixelCount);
      for (let i = 0; i < pixelCount; ++i) {
        levelBufferWithAlpha[i] = levelBuffer[i * 3] + (levelBuffer[i * 3 + 1] << 8) + (levelBuffer[i * 3 + 2] << 16) + 4278190080;
      }
      return new Uint8Array(levelBufferWithAlpha.buffer);
    }

    function createLevelBuffersFromKTX(ktxTexture) {
      const levelBuffers = [];
      for (let i = 0; i < ktxTexture.numLevels; i++) {
        const imageData = ktxTexture.getImageData(i, 0, 0);
        const levelBuffer = new Uint8Array(imageData.byteLength);
        levelBuffer.set(imageData);
        levelBuffers.push(levelBuffer);
      }
      return levelBuffers;
    }

    const glFormatToGPUFormatMap = {
      6408: "rgba8unorm",
      32856: "bgra8unorm",
      //
      32857: "rgb10a2unorm",
      33189: "depth16unorm",
      33190: "depth24plus",
      33321: "r8unorm",
      33323: "rg8unorm",
      33325: "r16float",
      33326: "r32float",
      33327: "rg16float",
      33328: "rg32float",
      33329: "r8sint",
      33330: "r8uint",
      33331: "r16sint",
      33332: "r16uint",
      33333: "r32sint",
      33334: "r32uint",
      33335: "rg8sint",
      33336: "rg8uint",
      33337: "rg16sint",
      33338: "rg16uint",
      33339: "rg32sint",
      33340: "rg32uint",
      33778: "bc2-rgba-unorm",
      33779: "bc3-rgba-unorm",
      34836: "rgba32float",
      34842: "rgba16float",
      35056: "depth24plus-stencil8",
      35898: "rg11b10ufloat",
      35901: "rgb9e5ufloat",
      35907: "rgba8unorm-srgb",
      // bgra8unorm-srgb
      36012: "depth32float",
      36013: "depth32float-stencil8",
      36168: "stencil8",
      36208: "rgba32uint",
      36214: "rgba16uint",
      36220: "rgba8uint",
      36226: "rgba32sint",
      36232: "rgba16sint",
      36238: "rgba8sint",
      36492: "bc7-rgba-unorm",
      36756: "r8snorm",
      36757: "rg8snorm",
      36759: "rgba8snorm",
      37496: "etc2-rgba8unorm",
      37808: "astc-4x4-unorm"
    };
    function glFormatToGPUFormat(glInternalFormat) {
      const format = glFormatToGPUFormatMap[glInternalFormat];
      if (format) {
        return format;
      }
      throw new Error(\`Unsupported glInternalFormat: \${glInternalFormat}\`);
    }

    const vkFormatToGPUFormatMap = {
      23: "rgb8unorm",
      // VK_FORMAT_R8G8B8_UNORM
      37: "rgba8unorm",
      // VK_FORMAT_R8G8B8A8_UNORM
      43: "rgba8unorm-srgb"
      // VK_FORMAT_R8G8B8A8_SRGB
      // TODO add more!
    };
    function vkFormatToGPUFormat(vkFormat) {
      const format = vkFormatToGPUFormatMap[vkFormat];
      if (format) {
        return format;
      }
      throw new Error(\`Unsupported VkFormat: \${vkFormat}\`);
    }

    function getTextureFormatFromKTXTexture(ktxTexture) {
      if (ktxTexture.classId === 2) {
        return vkFormatToGPUFormat(ktxTexture.vkFormat);
      }
      return glFormatToGPUFormat(ktxTexture.glInternalformat);
    }

    function createTextureOptionsFromKTX(ktx, data, transcode) {
      const ktxTexture = new ktx.ktxTexture(data);
      try {
        let format;
        if (ktxTexture.needsTranscoding) {
          format = transcode.transcodedFormat;
          const transcodeFormat = ktx.TranscodeTarget[transcode.transcoderFormat];
          const result = ktxTexture.transcodeBasis(transcodeFormat, 0);
          if (result !== ktx.ErrorCode.SUCCESS) {
            throw new Error("Unable to transcode basis texture.");
          }
        } else {
          format = getTextureFormatFromKTXTexture(ktxTexture);
        }
        const textureOptions = {
          width: ktxTexture.baseWidth,
          height: ktxTexture.baseHeight,
          format,
          mipLevelCount: ktxTexture.numLevels,
          resource: createLevelBuffersFromKTX(ktxTexture),
          alphaMode: "no-premultiply-alpha"
        };
        convertFormatIfRequired(textureOptions);
        return textureOptions;
      } finally {
        ktxTexture.delete();
      }
    }

    const gpuFormatToBasisTranscoderFormatMap = {
      "bc3-rgba-unorm": "BC3_RGBA",
      "bc7-rgba-unorm": "BC7_M5_RGBA",
      "etc2-rgba8unorm": "ETC2_RGBA",
      "astc-4x4-unorm": "ASTC_4x4_RGBA",
      // Uncompressed
      rgba8unorm: "RGBA32",
      rg11b10ufloat: "R11F_G11F_B10F"
    };
    function gpuFormatToKTXBasisTranscoderFormat(transcoderFormat) {
      const format = gpuFormatToBasisTranscoderFormatMap[transcoderFormat];
      if (format) {
        return format;
      }
      throw new Error(\`Unsupported transcoderFormat: \${transcoderFormat}\`);
    }

    const settings = {
      jsUrl: "",
      wasmUrl: ""
    };
    let basisTranscoderFormat;
    let basisTranscodedTextureFormat;
    let ktxPromise;
    async function getKTX() {
      if (!ktxPromise) {
        const absoluteJsUrl = new URL(settings.jsUrl, location.origin).href;
        const absoluteWasmUrl = new URL(settings.wasmUrl, location.origin).href;
        importScripts(absoluteJsUrl);
        ktxPromise = new Promise((resolve) => {
          LIBKTX({
            locateFile: (_file) => absoluteWasmUrl
          }).then((libktx) => {
            resolve(libktx);
          });
        });
      }
      return ktxPromise;
    }
    async function fetchKTXData(url) {
      const ktx2Response = await fetch(url);
      if (ktx2Response.ok) {
        return new Uint8Array(await ktx2Response.arrayBuffer());
      }
      throw new Error(\`Failed to load KTX(2) texture: \${url}\`);
    }
    const preferredTranscodedFormat = [
      "bc7-rgba-unorm",
      "astc-4x4-unorm",
      "etc2-rgba8unorm",
      "bc3-rgba-unorm",
      "rgba8unorm"
    ];
    async function load(url) {
      const ktx = await getKTX();
      const data = await fetchKTXData(url);
      return createTextureOptionsFromKTX(ktx, data, {
        transcoderFormat: basisTranscoderFormat,
        transcodedFormat: basisTranscodedTextureFormat
      });
    }
    async function init(jsUrl, wasmUrl, supportedTextures) {
      if (jsUrl) settings.jsUrl = jsUrl;
      if (wasmUrl) settings.wasmUrl = wasmUrl;
      basisTranscodedTextureFormat = preferredTranscodedFormat.filter((format) => supportedTextures.includes(format))[0];
      basisTranscoderFormat = gpuFormatToKTXBasisTranscoderFormat(basisTranscodedTextureFormat);
      await getKTX();
    }
    const messageHandlers = {
      init: async (data) => {
        const { jsUrl, wasmUrl, supportedTextures } = data;
        await init(jsUrl, wasmUrl, supportedTextures);
      },
      load: async (data) => {
        try {
          const textureOptions = await load(data.url);
          return {
            type: "load",
            url: data.url,
            success: true,
            textureOptions,
            transferables: textureOptions.resource?.map((arr) => arr.buffer)
          };
        } catch (e) {
          throw e;
        }
      }
    };
    self.onmessage = (async (messageEvent) => {
      const message = messageEvent.data;
      try {
        const response = await messageHandlers[message.type]?.(message);
        if (response) {
          self.postMessage(response, response.transferables);
        }
      } catch (err) {
        self.postMessage({
          type: "error",
          err,
          url: message.url
        });
      }
    });

})();
`,dt=null,zt=class{constructor(){dt||(dt=URL.createObjectURL(new Blob([dl],{type:"application/javascript"}))),this.worker=new Worker(dt)}};zt.revokeObjectURL=function(){dt&&(URL.revokeObjectURL(dt),dt=null)};var Wt,Vi={},$i={};function pl(o){return Wt||(Wt=new zt().worker,Wt.onmessage=e=>{let{err:t,success:r,url:n,textureOptions:i}=e.data;if(t){$i[n](t);return}r||console.warn("Failed to load KTX texture",n),Vi[n](i)},Wt.postMessage({type:"init",jsUrl:Dt.jsUrl,wasmUrl:Dt.wasmUrl,supportedTextures:o})),Wt}function ji(o,e){let t=pl(e);return new Promise((r,n)=>{Vi[o]=r,$i[o]=n,t.postMessage({type:"load",url:o})})}var ml={extension:{type:g.LoadParser,priority:pe.High,name:"loadKTX2"},name:"loadKTX2",id:"ktx2",test(o){return de(o,".ktx2")},async load(o,e,t){let r=await Wi(),n=await ji(o,r),i=new Nt({...n,resolution:e.data?.resolution||We(o)});return Ve(i,t,o)},async unload(o){Array.isArray(o)?o.forEach(e=>e.destroy(!0)):o.destroy(!0)}};var Xi=`
in vec2 vTextureCoord;

out vec4 finalColor;

uniform float uAlpha;
uniform sampler2D uTexture;

void main()
{
    finalColor =  texture(uTexture, vTextureCoord) * uAlpha;
}
`;var Xo=`struct GlobalFilterUniforms {
  uInputSize:vec4<f32>,
  uInputPixel:vec4<f32>,
  uInputClamp:vec4<f32>,
  uOutputFrame:vec4<f32>,
  uGlobalFrame:vec4<f32>,
  uOutputTexture:vec4<f32>,
};

struct AlphaUniforms {
  uAlpha:f32,
};

@group(0) @binding(0) var<uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler : sampler;

@group(1) @binding(0) var<uniform> alphaUniforms : AlphaUniforms;

struct VSOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv : vec2<f32>
  };

fn filterVertexPosition(aPosition:vec2<f32>) -> vec4<f32>
{
    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;

    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

fn filterTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
    return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);
}

fn globalTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
  return  (aPosition.xy / gfu.uGlobalFrame.zw) + (gfu.uGlobalFrame.xy / gfu.uGlobalFrame.zw);  
}

fn getSize() -> vec2<f32>
{
  return gfu.uGlobalFrame.zw;
}
  
@vertex
fn mainVertex(
  @location(0) aPosition : vec2<f32>, 
) -> VSOutput {
  return VSOutput(
   filterVertexPosition(aPosition),
   filterTextureCoord(aPosition)
  );
}

@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
  @builtin(position) position: vec4<f32>
) -> @location(0) vec4<f32> {
 
    var sample = textureSample(uTexture, uSampler, uv);
    
    return sample * alphaUniforms.uAlpha;
}`;var Hi=class Yi extends ge{constructor(e){e={...Yi.defaultOptions,...e};let t=fe.from({vertex:{source:Xo,entryPoint:"mainVertex"},fragment:{source:Xo,entryPoint:"mainFragment"}}),r=ue.from({vertex:hr,fragment:Xi,name:"alpha-filter"}),{alpha:n,...i}=e,a=new Z({uAlpha:{value:n,type:"f32"}});super({...i,gpuProgram:t,glProgram:r,resources:{alphaUniforms:a}})}get alpha(){return this.resources.alphaUniforms.uniforms.uAlpha}set alpha(e){this.resources.alphaUniforms.uniforms.uAlpha=e}};Hi.defaultOptions={alpha:1};var hl=Hi;var Ir={5:[.153388,.221461,.250301],7:[.071303,.131514,.189879,.214607],9:[.028532,.067234,.124009,.179044,.20236],11:[.0093,.028002,.065984,.121703,.175713,.198596],13:[.002406,.009255,.027867,.065666,.121117,.174868,.197641],15:[489e-6,.002403,.009246,.02784,.065602,.120999,.174697,.197448]};var xl=["in vec2 vBlurTexCoords[%size%];","uniform sampler2D uTexture;","uniform vec4 uInputClamp;","out vec4 finalColor;","void main(void)","{","    %blur%","}"].join(`
`);function Ki(o){let e=Ir[o],t=e.length,r="",n="finalColor = ",i="    + ",a="texture(uTexture, clamp(vBlurTexCoords[%index%], uInputClamp.xy, uInputClamp.zw)) * %value%";for(let s=0;s<o;s++){let l=s===0?n:i,u=s<t?s:o-s-1,f=a.replace("%index%",s.toString()).replace("%value%",e[u].toString());r+=`${l}${f}
`}return xl.replace("%blur%",`${r};`).replace("%size%",o.toString())}var gl=`
    in vec2 aPosition;

    uniform float uStrength;

    out vec2 vBlurTexCoords[%size%];

    uniform vec4 uInputSize;
    uniform vec4 uOutputFrame;
    uniform vec4 uOutputTexture;

    vec4 filterVertexPosition( void )
{
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;

    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

    vec2 filterTextureCoord( void )
    {
        return aPosition * (uOutputFrame.zw * uInputSize.zw);
    }

    void main(void)
    {
        gl_Position = filterVertexPosition();

        float pixelStrength = uInputSize.%dimension% * uStrength;

        vec2 textureCoord = filterTextureCoord();
        %blur%
    }`;function qi(o,e){let t=Math.ceil(o/2),r=gl,n="",i;e?i="vBlurTexCoords[%index%] =  textureCoord + vec2(%sampleIndex% * pixelStrength, 0.0);":i="vBlurTexCoords[%index%] =  textureCoord + vec2(0.0, %sampleIndex% * pixelStrength);";for(let a=0;a<o;a++){let s=i.replace("%index%",a.toString());s=s.replace("%sampleIndex%",`${a-(t-1)}.0`),n+=s,n+=`
`}return r=r.replace("%blur%",n),r=r.replace("%size%",o.toString()),r=r.replace("%dimension%",e?"z":"w"),r}function Ji(o,e){let t=qi(e,o),r=Ki(e);return ue.from({vertex:t,fragment:r,name:`blur-${o?"horizontal":"vertical"}-pass-filter`})}var Qi=`

struct GlobalFilterUniforms {
  uInputSize:vec4<f32>,
  uInputPixel:vec4<f32>,
  uInputClamp:vec4<f32>,
  uOutputFrame:vec4<f32>,
  uGlobalFrame:vec4<f32>,
  uOutputTexture:vec4<f32>,
};

struct BlurUniforms {
  uStrength:f32,
};

@group(0) @binding(0) var<uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler : sampler;

@group(1) @binding(0) var<uniform> blurUniforms : BlurUniforms;


struct VSOutput {
    @builtin(position) position: vec4<f32>,
    %blur-struct%
  };

fn filterVertexPosition(aPosition:vec2<f32>) -> vec4<f32>
{
    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;

    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

fn filterTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
    return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);
}

fn globalTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
  return  (aPosition.xy / gfu.uGlobalFrame.zw) + (gfu.uGlobalFrame.xy / gfu.uGlobalFrame.zw);
}

fn getSize() -> vec2<f32>
{
  return gfu.uGlobalFrame.zw;
}


@vertex
fn mainVertex(
  @location(0) aPosition : vec2<f32>,
) -> VSOutput {

  let filteredCord = filterTextureCoord(aPosition);

  let pixelStrength = gfu.uInputSize.%dimension% * blurUniforms.uStrength;

  return VSOutput(
   filterVertexPosition(aPosition),
    %blur-vertex-out%
  );
}

@fragment
fn mainFragment(
  @builtin(position) position: vec4<f32>,
  %blur-fragment-in%
) -> @location(0) vec4<f32> {

    var   finalColor = vec4(0.0);

    %blur-sampling%

    return finalColor;
}
`;function Zi(o,e){let t=Ir[e],r=t.length,n=[],i=[],a=[];for(let c=0;c<e;c++){n[c]=`@location(${c}) offset${c}: vec2<f32>,`,o?i[c]=`filteredCord + vec2(${c-r+1} * pixelStrength, 0.0),`:i[c]=`filteredCord + vec2(0.0, ${c-r+1} * pixelStrength),`;let d=c<r?c:e-c-1,m=t[d].toString();a[c]=`finalColor += textureSample(uTexture, uSampler,
            clamp(offset${c}, gfu.uInputClamp.xy, gfu.uInputClamp.zw)) * ${m};`}let s=n.join(`
`),l=i.join(`
`),u=a.join(`
`),f=Qi.replace("%blur-struct%",s).replace("%blur-vertex-out%",l).replace("%blur-fragment-in%",s).replace("%blur-sampling%",u).replace("%dimension%",o?"z":"w");return fe.from({vertex:{source:f,entryPoint:"mainVertex"},fragment:{source:f,entryPoint:"mainFragment"}})}var es=class ts extends ge{constructor(e){e={...ts.defaultOptions,...e};let t=Ji(e.horizontal,e.kernelSize),r=Zi(e.horizontal,e.kernelSize);super({glProgram:t,gpuProgram:r,resources:{blurUniforms:{uStrength:{value:0,type:"f32"}}},...e}),this.horizontal=e.horizontal,this.legacy=e.legacy??!1,this._quality=0,this.quality=e.quality,this.blur=e.strength,this._blurUniforms=this.resources.blurUniforms,this._uniforms=this._blurUniforms.uniforms}apply(e,t,r,n){this.legacy?this._applyLegacy(e,t,r,n):this._applyOptimized(e,t,r,n)}_applyLegacy(e,t,r,n){if(this._uniforms.uStrength=this.strength/this.passes,this.passes===1)e.applyFilter(this,t,r,n);else{let i=_e.getSameSizeTexture(t),a=t,s=i;this._state.blend=!1;let l=e.renderer.type===Ie.WEBGPU;for(let u=0;u<this.passes-1;u++){e.applyFilter(this,a,s,u===0?!0:l);let f=s;s=a,a=f}this._state.blend=!0,e.applyFilter(this,a,r,n),_e.returnTexture(i)}}_applyOptimized(e,t,r,n){if(this._uniforms.uStrength=this._calculateInitialStrength(),this.passes===1)e.applyFilter(this,t,r,n);else{let i=_e.getSameSizeTexture(t),a=t,s=i;this._state.blend=!1;let l=e.renderer,u=l.type===Ie.WEBGPU,f=u?l.renderPipes.uniformBatch:null;for(let c=0;c<this.passes-1;c++){f&&this.groups[1].setResourceUnwatched(f.getUboResource(this._blurUniforms),0),e.applyFilter(this,a,s,u);let d=s;s=a,a=d,this._uniforms.uStrength*=.5}f&&this.groups[1].setResourceUnwatched(f.getUboResource(this._blurUniforms),0),this._state.blend=!0,e.applyFilter(this,a,r,n),_e.returnTexture(i)}}_calculateInitialStrength(){let e=1,t=.5;for(let r=1;r<this.passes;r++)e+=t*t,t*=.5;return this.strength/Math.sqrt(e)}get blur(){return this.strength}set blur(e){this.padding=1+Math.abs(e)*2,this.strength=e}get quality(){return this._quality}set quality(e){this._quality=e,this.passes=e}};es.defaultOptions={strength:8,quality:4,kernelSize:5,legacy:!1};var kr=es;var Dr=class extends ge{constructor(...e){let t=e[0]??{};typeof t=="number"&&(D(J,"BlurFilter constructor params are now options object. See params: { strength, quality, resolution, kernelSize }"),t={strength:t},e[1]!==void 0&&(t.quality=e[1]),e[2]!==void 0&&(t.resolution=e[2]||"inherit"),e[3]!==void 0&&(t.kernelSize=e[3])),t={...kr.defaultOptions,...t};let{strength:r,strengthX:n,strengthY:i,quality:a,...s}=t;super({...s,compatibleRenderers:Ie.BOTH,resources:{}}),this._repeatEdgePixels=!1,this.blurXFilter=new kr({horizontal:!0,...t}),this.blurYFilter=new kr({horizontal:!1,...t}),this.quality=a,this.strengthX=n??r,this.strengthY=i??r,this.repeatEdgePixels=!1}apply(e,t,r,n){let i=Math.abs(this.blurXFilter.strength),a=Math.abs(this.blurYFilter.strength);if(i&&a){let s=_e.getSameSizeTexture(t);this.blurXFilter.blendMode="normal",this.blurXFilter.apply(e,t,s,!0),this.blurYFilter.blendMode=this.blendMode,this.blurYFilter.apply(e,s,r,n),_e.returnTexture(s)}else a?(this.blurYFilter.blendMode=this.blendMode,this.blurYFilter.apply(e,t,r,n)):(this.blurXFilter.blendMode=this.blendMode,this.blurXFilter.apply(e,t,r,n))}destroy(e=!1){this.blurXFilter.destroy(e),this.blurYFilter.destroy(e),this.blurXFilter=null,this.blurYFilter=null,super.destroy(e)}updatePadding(){this._repeatEdgePixels?this.padding=0:this.padding=Math.max(Math.abs(this.blurXFilter.blur),Math.abs(this.blurYFilter.blur))*2}get strength(){if(this.strengthX!==this.strengthY)throw new Error("BlurFilter's strengthX and strengthY are different");return this.strengthX}set strength(e){this.blurXFilter.blur=this.blurYFilter.blur=e,this.updatePadding()}get quality(){return this.blurXFilter.quality}set quality(e){this.blurXFilter.quality=this.blurYFilter.quality=e}get strengthX(){return this.blurXFilter.blur}set strengthX(e){this.blurXFilter.blur=e,this.updatePadding()}get strengthY(){return this.blurYFilter.blur}set strengthY(e){this.blurYFilter.blur=e,this.updatePadding()}get blur(){return D("8.3.0","BlurFilter.blur is deprecated, please use BlurFilter.strength instead."),this.strength}set blur(e){D("8.3.0","BlurFilter.blur is deprecated, please use BlurFilter.strength instead."),this.strength=e}get blurX(){return D("8.3.0","BlurFilter.blurX is deprecated, please use BlurFilter.strengthX instead."),this.strengthX}set blurX(e){D("8.3.0","BlurFilter.blurX is deprecated, please use BlurFilter.strengthX instead."),this.strengthX=e}get blurY(){return D("8.3.0","BlurFilter.blurY is deprecated, please use BlurFilter.strengthY instead."),this.strengthY}set blurY(e){D("8.3.0","BlurFilter.blurY is deprecated, please use BlurFilter.strengthY instead."),this.strengthY=e}get repeatEdgePixels(){return this._repeatEdgePixels}set repeatEdgePixels(e){this._repeatEdgePixels=e,this.updatePadding()}};Dr.defaultOptions={strength:8,quality:4,kernelSize:5,legacy:!1};var rs=`
in vec2 vTextureCoord;
in vec4 vColor;

out vec4 finalColor;

uniform float uColorMatrix[20];
uniform float uAlpha;

uniform sampler2D uTexture;

float rand(vec2 co)
{
    return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
}

void main()
{
    vec4 color = texture(uTexture, vTextureCoord);
    float randomValue = rand(gl_FragCoord.xy * 0.2);
    float diff = (randomValue - 0.5) *  0.5;

    if (uAlpha == 0.0) {
        finalColor = color;
        return;
    }

    if (color.a > 0.0) {
        color.rgb /= color.a;
    }

    vec4 result;

    result.r = (uColorMatrix[0] * color.r);
        result.r += (uColorMatrix[1] * color.g);
        result.r += (uColorMatrix[2] * color.b);
        result.r += (uColorMatrix[3] * color.a);
        result.r += uColorMatrix[4];

    result.g = (uColorMatrix[5] * color.r);
        result.g += (uColorMatrix[6] * color.g);
        result.g += (uColorMatrix[7] * color.b);
        result.g += (uColorMatrix[8] * color.a);
        result.g += uColorMatrix[9];

    result.b = (uColorMatrix[10] * color.r);
       result.b += (uColorMatrix[11] * color.g);
       result.b += (uColorMatrix[12] * color.b);
       result.b += (uColorMatrix[13] * color.a);
       result.b += uColorMatrix[14];

    result.a = (uColorMatrix[15] * color.r);
       result.a += (uColorMatrix[16] * color.g);
       result.a += (uColorMatrix[17] * color.b);
       result.a += (uColorMatrix[18] * color.a);
       result.a += uColorMatrix[19];

    vec3 rgb = mix(color.rgb, result.rgb, uAlpha);

    // Premultiply alpha again.
    rgb *= result.a;

    finalColor = vec4(rgb, result.a);
}
`;var Ho=`struct GlobalFilterUniforms {
  uInputSize:vec4<f32>,
  uInputPixel:vec4<f32>,
  uInputClamp:vec4<f32>,
  uOutputFrame:vec4<f32>,
  uGlobalFrame:vec4<f32>,
  uOutputTexture:vec4<f32>,
};

struct ColorMatrixUniforms {
  uColorMatrix:array<vec4<f32>, 5>,
  uAlpha:f32,
};


@group(0) @binding(0) var<uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler : sampler;
@group(1) @binding(0) var<uniform> colorMatrixUniforms : ColorMatrixUniforms;


struct VSOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv : vec2<f32>,
  };
  
fn filterVertexPosition(aPosition:vec2<f32>) -> vec4<f32>
{
    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;

    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

fn filterTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
  return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);
}

@vertex
fn mainVertex(
  @location(0) aPosition : vec2<f32>, 
) -> VSOutput {
  return VSOutput(
   filterVertexPosition(aPosition),
   filterTextureCoord(aPosition),
  );
}


@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
) -> @location(0) vec4<f32> {


  var c = textureSample(uTexture, uSampler, uv);
  
  if (colorMatrixUniforms.uAlpha == 0.0) {
    return c;
  }

 
    // Un-premultiply alpha before applying the color matrix. See issue #3539.
    if (c.a > 0.0) {
      c.r /= c.a;
      c.g /= c.a;
      c.b /= c.a;
    }

    var cm = colorMatrixUniforms.uColorMatrix;


    var result = vec4<f32>(0.);

    result.r = (cm[0][0] * c.r);
    result.r += (cm[0][1] * c.g);
    result.r += (cm[0][2] * c.b);
    result.r += (cm[0][3] * c.a);
    result.r += cm[1][0];

    result.g = (cm[1][1] * c.r);
    result.g += (cm[1][2] * c.g);
    result.g += (cm[1][3] * c.b);
    result.g += (cm[2][0] * c.a);
    result.g += cm[2][1];

    result.b = (cm[2][2] * c.r);
    result.b += (cm[2][3] * c.g);
    result.b += (cm[3][0] * c.b);
    result.b += (cm[3][1] * c.a);
    result.b += cm[3][2];

    result.a = (cm[3][3] * c.r);
    result.a += (cm[4][0] * c.g);
    result.a += (cm[4][1] * c.b);
    result.a += (cm[4][2] * c.a);
    result.a += cm[4][3];

    var rgb = mix(c.rgb, result.rgb, colorMatrixUniforms.uAlpha);

    rgb.r *= result.a;
    rgb.g *= result.a;
    rgb.b *= result.a;

    return vec4(rgb, result.a);
}`;var Yo=class extends ge{constructor(e={}){let t=new Z({uColorMatrix:{value:[1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0],type:"f32",size:20},uAlpha:{value:1,type:"f32"}}),r=fe.from({vertex:{source:Ho,entryPoint:"mainVertex"},fragment:{source:Ho,entryPoint:"mainFragment"}}),n=ue.from({vertex:hr,fragment:rs,name:"color-matrix-filter"});super({...e,gpuProgram:r,glProgram:n,resources:{colorMatrixUniforms:t}}),this.alpha=1}_loadMatrix(e,t=!1){if(t){let r=[...e];this._multiply(r,this.matrix,e),this.resources.colorMatrixUniforms.uniforms.uColorMatrix=r}else this.resources.colorMatrixUniforms.uniforms.uColorMatrix=e;this.resources.colorMatrixUniforms.update()}_multiply(e,t,r){return e[0]=t[0]*r[0]+t[1]*r[5]+t[2]*r[10]+t[3]*r[15],e[1]=t[0]*r[1]+t[1]*r[6]+t[2]*r[11]+t[3]*r[16],e[2]=t[0]*r[2]+t[1]*r[7]+t[2]*r[12]+t[3]*r[17],e[3]=t[0]*r[3]+t[1]*r[8]+t[2]*r[13]+t[3]*r[18],e[4]=t[0]*r[4]+t[1]*r[9]+t[2]*r[14]+t[3]*r[19]+t[4],e[5]=t[5]*r[0]+t[6]*r[5]+t[7]*r[10]+t[8]*r[15],e[6]=t[5]*r[1]+t[6]*r[6]+t[7]*r[11]+t[8]*r[16],e[7]=t[5]*r[2]+t[6]*r[7]+t[7]*r[12]+t[8]*r[17],e[8]=t[5]*r[3]+t[6]*r[8]+t[7]*r[13]+t[8]*r[18],e[9]=t[5]*r[4]+t[6]*r[9]+t[7]*r[14]+t[8]*r[19]+t[9],e[10]=t[10]*r[0]+t[11]*r[5]+t[12]*r[10]+t[13]*r[15],e[11]=t[10]*r[1]+t[11]*r[6]+t[12]*r[11]+t[13]*r[16],e[12]=t[10]*r[2]+t[11]*r[7]+t[12]*r[12]+t[13]*r[17],e[13]=t[10]*r[3]+t[11]*r[8]+t[12]*r[13]+t[13]*r[18],e[14]=t[10]*r[4]+t[11]*r[9]+t[12]*r[14]+t[13]*r[19]+t[14],e[15]=t[15]*r[0]+t[16]*r[5]+t[17]*r[10]+t[18]*r[15],e[16]=t[15]*r[1]+t[16]*r[6]+t[17]*r[11]+t[18]*r[16],e[17]=t[15]*r[2]+t[16]*r[7]+t[17]*r[12]+t[18]*r[17],e[18]=t[15]*r[3]+t[16]*r[8]+t[17]*r[13]+t[18]*r[18],e[19]=t[15]*r[4]+t[16]*r[9]+t[17]*r[14]+t[18]*r[19]+t[19],e}brightness(e,t){let r=[e,0,0,0,0,0,e,0,0,0,0,0,e,0,0,0,0,0,1,0];this._loadMatrix(r,t)}tint(e,t){let[r,n,i]=ce.shared.setValue(e).toArray(),a=[r,0,0,0,0,0,n,0,0,0,0,0,i,0,0,0,0,0,1,0];this._loadMatrix(a,t)}greyscale(e,t){let r=[e,e,e,0,0,e,e,e,0,0,e,e,e,0,0,0,0,0,1,0];this._loadMatrix(r,t)}grayscale(e,t){this.greyscale(e,t)}blackAndWhite(e){let t=[.3,.6,.1,0,0,.3,.6,.1,0,0,.3,.6,.1,0,0,0,0,0,1,0];this._loadMatrix(t,e)}hue(e,t){e=(e||0)/180*Math.PI;let r=Math.cos(e),n=Math.sin(e),i=Math.sqrt,a=1/3,s=i(a),l=r+(1-r)*a,u=a*(1-r)-s*n,f=a*(1-r)+s*n,c=a*(1-r)+s*n,d=r+a*(1-r),m=a*(1-r)-s*n,b=a*(1-r)-s*n,x=a*(1-r)+s*n,p=r+a*(1-r),v=[l,u,f,0,0,c,d,m,0,0,b,x,p,0,0,0,0,0,1,0];this._loadMatrix(v,t)}contrast(e,t){let r=(e||0)+1,n=-.5*(r-1),i=[r,0,0,0,n,0,r,0,0,n,0,0,r,0,n,0,0,0,1,0];this._loadMatrix(i,t)}saturate(e=0,t){let r=e*2/3+1,n=(r-1)*-.5,i=[r,n,n,0,0,n,r,n,0,0,n,n,r,0,0,0,0,0,1,0];this._loadMatrix(i,t)}desaturate(){this.saturate(-1)}negative(e){let t=[-1,0,0,1,0,0,-1,0,1,0,0,0,-1,1,0,0,0,0,1,0];this._loadMatrix(t,e)}sepia(e){let t=[.393,.7689999,.18899999,0,0,.349,.6859999,.16799999,0,0,.272,.5339999,.13099999,0,0,0,0,0,1,0];this._loadMatrix(t,e)}technicolor(e){let t=[1.9125277891456083,-.8545344976951645,-.09155508482755585,0,.046249425232852304,-.3087833385928097,1.7658908555458428,-.10601743074722245,0,-.2758903984886823,-.231103377548616,-.7501899197440212,1.847597816108189,0,.12137623870388682,0,0,0,1,0];this._loadMatrix(t,e)}polaroid(e){let t=[1.438,-.062,-.062,0,0,-.122,1.378,-.122,0,0,-.016,-.016,1.483,0,0,0,0,0,1,0];this._loadMatrix(t,e)}toBGR(e){let t=[0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,1,0];this._loadMatrix(t,e)}kodachrome(e){let t=[1.1285582396593525,-.3967382283601348,-.03992559172921793,0,.24991995145868634,-.16404339962244616,1.0835251566291304,-.05498805115633132,0,.09698983488904393,-.16786010706155763,-.5603416277695248,1.6014850761964943,0,.13972481597886063,0,0,0,1,0];this._loadMatrix(t,e)}browni(e){let t=[.5997023498159715,.34553243048391263,-.2708298674538042,0,.1860075629647401,-.037703249837783157,.8609577587992641,.15059552388459913,0,-.14497417640467167,.24113635128153335,-.07441037908422492,.44972182064877153,0,-.029655197167024642,0,0,0,1,0];this._loadMatrix(t,e)}vintage(e){let t=[.6279345635605994,.3202183420819367,-.03965408211312453,0,.037848179746251466,.02578397704808868,.6441188644374771,.03259127616149294,0,.029265996770472907,.0466055556782719,-.0851232987247891,.5241648018700465,0,.020232119953863904,0,0,0,1,0];this._loadMatrix(t,e)}colorTone(e,t,r,n,i){e||(e=.2),t||(t=.15),r||(r=16770432),n||(n=3375104);let a=ce.shared,[s,l,u]=a.setValue(r).toArray(),[f,c,d]=a.setValue(n).toArray(),m=[.3,.59,.11,0,0,s,l,u,e,0,f,c,d,t,0,s-f,l-c,u-d,0,0];this._loadMatrix(m,i)}night(e,t){e||(e=.1);let r=[e*-2,-e,0,0,0,-e,0,e,0,0,0,e,e*2,0,0,0,0,0,1,0];this._loadMatrix(r,t)}predator(e,t){let r=[11.224130630493164*e,-4.794486999511719*e,-2.8746118545532227*e,0*e,.40342438220977783*e,-3.6330697536468506*e,9.193157196044922*e,-2.951810836791992*e,0*e,-1.316135048866272*e,-3.2184197902679443*e,-4.2375030517578125*e,7.476448059082031*e,0*e,.8044459223747253*e,0,0,0,1,0];this._loadMatrix(r,t)}lsd(e){let t=[2,-.4,.5,0,0,-.5,2,-.4,0,0,-.4,-.5,3,0,0,0,0,0,1,0];this._loadMatrix(t,e)}reset(){let e=[1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0];this._loadMatrix(e,!1)}get matrix(){return this.resources.colorMatrixUniforms.uniforms.uColorMatrix}set matrix(e){this.resources.colorMatrixUniforms.uniforms.uColorMatrix=e}get alpha(){return this.resources.colorMatrixUniforms.uniforms.uAlpha}set alpha(e){this.resources.colorMatrixUniforms.uniforms.uAlpha=e}};var os=`
in vec2 vTextureCoord;
in vec2 vFilterUv;

out vec4 finalColor;

uniform sampler2D uTexture;
uniform sampler2D uMapTexture;

uniform vec4 uInputClamp;
uniform highp vec4 uInputSize;
uniform mat2 uRotation;
uniform vec2 uScale;

void main()
{
    vec4 map = texture(uMapTexture, vFilterUv);
    
    vec2 offset = uInputSize.zw * (uRotation * (map.xy - 0.5)) * uScale; 

    finalColor = texture(uTexture, clamp(vTextureCoord + offset, uInputClamp.xy, uInputClamp.zw));
}
`;var ns=`in vec2 aPosition;
out vec2 vTextureCoord;
out vec2 vFilterUv;


uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;

uniform mat3 uFilterMatrix;

vec4 filterVertexPosition( void )
{
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
    
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

vec2 filterTextureCoord( void )
{
    return aPosition * (uOutputFrame.zw * uInputSize.zw);
}

vec2 getFilterCoord( void )
{
  return ( uFilterMatrix * vec3( filterTextureCoord(), 1.0)  ).xy;
}


void main(void)
{
    gl_Position = filterVertexPosition();
    vTextureCoord = filterTextureCoord();
    vFilterUv = getFilterCoord();
}
`;var Ko=`
struct GlobalFilterUniforms {
  uInputSize:vec4<f32>,
  uInputPixel:vec4<f32>,
  uInputClamp:vec4<f32>,
  uOutputFrame:vec4<f32>,
  uGlobalFrame:vec4<f32>,
  uOutputTexture:vec4<f32>,
};

struct DisplacementUniforms {
  uFilterMatrix:mat3x3<f32>,
  uScale:vec2<f32>,
  uRotation:mat2x2<f32>
};



@group(0) @binding(0) var<uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler : sampler;

@group(1) @binding(0) var<uniform> filterUniforms : DisplacementUniforms;
@group(1) @binding(1) var uMapTexture: texture_2d<f32>;
@group(1) @binding(2) var uMapSampler : sampler;

struct VSOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv : vec2<f32>,
    @location(1) filterUv : vec2<f32>,
  };

fn filterVertexPosition(aPosition:vec2<f32>) -> vec4<f32>
{
    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;

    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

fn filterTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
    return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);
}

fn globalTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
  return  (aPosition.xy / gfu.uGlobalFrame.zw) + (gfu.uGlobalFrame.xy / gfu.uGlobalFrame.zw);  
}

fn getFilterCoord(aPosition:vec2<f32> ) -> vec2<f32>
{
  return ( filterUniforms.uFilterMatrix * vec3( filterTextureCoord(aPosition), 1.0)  ).xy;
}

fn getSize() -> vec2<f32>
{

  
  return gfu.uGlobalFrame.zw;
}
  
@vertex
fn mainVertex(
  @location(0) aPosition : vec2<f32>, 
) -> VSOutput {
  return VSOutput(
   filterVertexPosition(aPosition),
   filterTextureCoord(aPosition),
   getFilterCoord(aPosition)
  );
}

@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
  @location(1) filterUv: vec2<f32>,
  @builtin(position) position: vec4<f32>
) -> @location(0) vec4<f32> {

    var map = textureSample(uMapTexture, uMapSampler, filterUv);

    var offset =  gfu.uInputSize.zw * (filterUniforms.uRotation * (map.xy - 0.5)) * filterUniforms.uScale; 
   
    return textureSample(uTexture, uSampler, clamp(uv + offset, gfu.uInputClamp.xy, gfu.uInputClamp.zw));
}`;var qo=class extends ge{constructor(...e){let t=e[0];t instanceof Lt&&(e[1]&&D(J,"DisplacementFilter now uses options object instead of params. {sprite, scale}"),t={sprite:t,scale:e[1]});let{sprite:r,scale:n,...i}=t,a=n??20;typeof a=="number"&&(a=new Ge(a,a));let s=new Z({uFilterMatrix:{value:new I,type:"mat3x3<f32>"},uScale:{value:a,type:"vec2<f32>"},uRotation:{value:new Float32Array([0,0,0,0]),type:"mat2x2<f32>"}}),l=ue.from({vertex:ns,fragment:os,name:"displacement-filter"}),u=fe.from({vertex:{source:Ko,entryPoint:"mainVertex"},fragment:{source:Ko,entryPoint:"mainFragment"}}),f=r.texture.source;super({...i,gpuProgram:u,glProgram:l,resources:{filterUniforms:s,uMapTexture:f,uMapSampler:f.style}}),this._sprite=t.sprite,this._sprite.renderable=!1}apply(e,t,r,n){let i=this.resources.filterUniforms.uniforms;e.calculateSpriteMatrix(i.uFilterMatrix,this._sprite);let a=this._sprite.worldTransform,s=Math.sqrt(a.a*a.a+a.b*a.b),l=Math.sqrt(a.c*a.c+a.d*a.d);s!==0&&l!==0&&(i.uRotation[0]=a.a/s,i.uRotation[1]=a.b/s,i.uRotation[2]=a.c/l,i.uRotation[3]=a.d/l),this.resources.uMapTexture=this._sprite.texture.source,e.applyFilter(this,t,r,n)}get scale(){return this.resources.filterUniforms.uniforms.uScale}};function Jo(o,e,t,r,n,i,a,s){let l=a-t,u=s-r,f=n-t,c=i-r,d=o-t,m=e-r,b=l*l+u*u,x=l*f+u*c,p=l*d+u*m,v=f*f+c*c,h=f*d+c*m,y=1/(b*v-x*x),w=(v*p-x*h)*y,_=(b*h-x*p)*y;return w>=0&&_>=0&&w+_<1}var is=class ss extends Me{constructor(...e){let t=e[0]??{};t instanceof Float32Array&&(D(J,"use new MeshGeometry({ positions, uvs, indices }) instead"),t={positions:t,uvs:e[1],indices:e[2]}),t={...ss.defaultOptions,...t};let r=t.positions||new Float32Array([0,0,1,0,1,1,0,1]),n=t.uvs;n||(t.positions?n=new Float32Array(r.length):n=new Float32Array([0,0,1,0,1,1,0,1]));let i=t.indices||new Uint32Array([0,1,2,0,2,3]),a=t.shrinkBuffersToFit,s=new Te({data:r,label:"attribute-mesh-positions",shrinkToFit:a,usage:oe.VERTEX|oe.COPY_DST}),l=new Te({data:n,label:"attribute-mesh-uvs",shrinkToFit:a,usage:oe.VERTEX|oe.COPY_DST}),u=new Te({data:i,label:"index-mesh-buffer",shrinkToFit:a,usage:oe.INDEX|oe.COPY_DST});super({attributes:{aPosition:{buffer:s,format:"float32x2",stride:8,offset:0},aUV:{buffer:l,format:"float32x2",stride:8,offset:0}},indexBuffer:u,topology:t.topology}),this.batchMode="auto"}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV.buffer.data}set uvs(e){this.attributes.aUV.buffer.data=e}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e}};is.defaultOptions={topology:"triangle-list",shrinkBuffersToFit:!1};var Ae=is;var $e=class{constructor(){this.batcherName="default",this.packAsQuad=!1,this.indexOffset=0,this.attributeOffset=0,this.roundPixels=0,this._batcher=null,this._batch=null,this._textureMatrixUpdateId=-1,this._uvUpdateId=-1}get blendMode(){return this.renderable.groupBlendMode}get topology(){return this._topology||this.geometry.topology}set topology(e){this._topology=e}reset(){this.renderable=null,this.texture=null,this._batcher=null,this._batch=null,this.geometry=null,this._uvUpdateId=-1,this._textureMatrixUpdateId=-1}setTexture(e){this.texture!==e&&(this.texture=e,this._textureMatrixUpdateId=-1)}get uvs(){let t=this.geometry.getBuffer("aUV"),r=t.data,n=r,i=this.texture.textureMatrix;return i.isSimple||(n=this._transformedUvs,(this._textureMatrixUpdateId!==i._updateID||this._uvUpdateId!==t._updateID)&&((!n||n.length<r.length)&&(n=this._transformedUvs=new Float32Array(r.length)),this._textureMatrixUpdateId=i._updateID,this._uvUpdateId=t._updateID,i.multiplyUvs(r,n))),n}get positions(){return this.geometry.positions}get indices(){return this.geometry.indices}get color(){return this.renderable.groupColorAlpha}get groupTransform(){return this.renderable.groupTransform}get attributeSize(){return this.geometry.positions.length/2}get indexSize(){return this.geometry.indices.length}};var Nr=class{destroy(){}},Vt=class{constructor(e,t){this.localUniforms=new Z({uTransformMatrix:{value:new I,type:"mat3x3<f32>"},uColor:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uRound:{value:0,type:"f32"}}),this.localUniformsBindGroup=new Fo({0:this.localUniforms}),this.renderer=e,this._adaptor=t,this._adaptor.init()}validateRenderable(e){let t=this._getMeshData(e),r=t.batched,n=e.batched;if(t.batched=n,r!==n)return!0;if(n){let i=e._geometry;if(i.indices.length!==t.indexSize||i.positions.length!==t.vertexSize)return t.indexSize=i.indices.length,t.vertexSize=i.positions.length,!0;let a=this._getBatchableMesh(e);return a.texture.uid!==e._texture.uid&&(a._textureMatrixUpdateId=-1),!a._batcher.checkAndUpdateTexture(a,e._texture)}return!1}addRenderable(e,t){let r=this.renderer.renderPipes.batch,n=this._getMeshData(e);if(e.didViewUpdate&&(n.indexSize=e._geometry.indices?.length,n.vertexSize=e._geometry.positions?.length),n.batched){let i=this._getBatchableMesh(e);i.setTexture(e._texture),i.geometry=e._geometry,r.addToBatch(i,t)}else r.break(t),t.add(e)}updateRenderable(e){if(e.batched){let t=this._getBatchableMesh(e);t.setTexture(e._texture),t.geometry=e._geometry,t._batcher.updateElement(t)}}execute(e){if(!e.isRenderable)return;e.state.blend&&(e.state.blendMode=st(e.groupBlendMode,e.texture._source));let t=this.localUniforms;t.uniforms.uTransformMatrix=e.groupTransform,t.uniforms.uRound=this.renderer._roundPixels|e._roundPixels,t.update(),at(e.groupColorAlpha,t.uniforms.uColor,0),this._adaptor.execute(this,e)}_getMeshData(e){var t,r;return(t=e._gpuData)[r=this.renderer.uid]||(t[r]=new Nr),e._gpuData[this.renderer.uid].meshData||this._initMeshData(e)}_initMeshData(e){return e._gpuData[this.renderer.uid].meshData={batched:e.batched,indexSize:0,vertexSize:0},e._gpuData[this.renderer.uid].meshData}_getBatchableMesh(e){var t,r;return(t=e._gpuData)[r=this.renderer.uid]||(t[r]=new Nr),e._gpuData[this.renderer.uid].batchableMesh||this._initBatchableMesh(e)}_initBatchableMesh(e){let t=new $e;return t.renderable=e,t.setTexture(e._texture),t.transform=e.groupTransform,t.roundPixels=this.renderer._roundPixels|e._roundPixels,e._gpuData[this.renderer.uid].batchableMesh=t,t}destroy(){this.localUniforms=null,this.localUniformsBindGroup=null,this._adaptor.destroy(),this._adaptor=null,this.renderer=null}};Vt.extension={type:[g.WebGLPipes,g.WebGPUPipes],name:"mesh"};O.add(Vt);var Le=class extends he{constructor(...e){let t=e[0];t instanceof Me&&(D(J,"Mesh: use new Mesh({ geometry, shader }) instead"),t={geometry:t,shader:e[1]},e[3]&&(D(J,"Mesh: drawMode argument has been removed, use geometry.topology instead"),t.geometry.topology=e[3]));let{geometry:r,shader:n,texture:i,roundPixels:a,state:s,...l}=t;super({label:"Mesh",...l}),this.renderPipeId="mesh",this._shader=null,this.allowChildren=!1,this.shader=n??null,this.texture=i??n?.texture??R.WHITE,this.state=s??ke.for2d(),this._geometry=r,this._geometry.on("update",this.onViewUpdate,this),this.roundPixels=a??!1}get material(){return D(J,"mesh.material property has been removed, use mesh.shader instead"),this._shader}set shader(e){this._shader!==e&&(this._shader=e,this.onViewUpdate())}get shader(){return this._shader}set geometry(e){this._geometry!==e&&(this._geometry?.off("update",this.onViewUpdate,this),e.on("update",this.onViewUpdate,this),this._geometry=e,this.onViewUpdate())}get geometry(){return this._geometry}set texture(e){e||(e=R.EMPTY);let t=this._texture;t!==e&&(t&&t.dynamic&&t.off("update",this.onViewUpdate,this),e.dynamic&&e.on("update",this.onViewUpdate,this),this.shader&&(this.shader.texture=e),this._texture=e,this.onViewUpdate())}get texture(){return this._texture}get batched(){return this._shader||(this.state.data&12)!==0?!1:this._geometry instanceof Ae?this._geometry.batchMode==="auto"?this._geometry.positions.length/2<=100:this._geometry.batchMode==="batch":!1}get bounds(){return this._geometry.bounds}updateBounds(){this._bounds=this._geometry.bounds}containsPoint(e){let{x:t,y:r}=e;if(!this.bounds.containsPoint(t,r))return!1;let n=this.geometry.getBuffer("aPosition").data,i=this.geometry.topology==="triangle-strip"?3:1;if(this.geometry.getIndex()){let a=this.geometry.getIndex().data,s=a.length;for(let l=0;l+2<s;l+=i){let u=a[l]*2,f=a[l+1]*2,c=a[l+2]*2;if(Jo(t,r,n[u],n[u+1],n[f],n[f+1],n[c],n[c+1]))return!0}}else{let a=n.length/2;for(let s=0;s+2<a;s+=i){let l=s*2,u=(s+1)*2,f=(s+2)*2;if(Jo(t,r,n[l],n[l+1],n[u],n[u+1],n[f],n[f+1]))return!0}}return!1}destroy(e){if(super.destroy(e),typeof e=="boolean"?e:e?.texture){let r=typeof e=="boolean"?e:e?.textureSource;this._texture.destroy(r)}this._geometry?.off("update",this.onViewUpdate,this),this._texture=null,this._geometry=null,this._shader=null}};var Qo=class o extends Lt{constructor(...e){let t=e[0];Array.isArray(e[0])&&(t={textures:e[0],autoUpdate:e[1]});let{animationSpeed:r=1,autoPlay:n=!1,autoUpdate:i=!0,loop:a=!0,onComplete:s=null,onFrameChange:l=null,onLoop:u=null,textures:f,updateAnchor:c=!1,...d}=t,[m]=f;super({...d,texture:m instanceof R?m:m.texture}),this._textures=null,this._durations=null,this._autoUpdate=i,this._isConnectedToTicker=!1,this.animationSpeed=r,this.loop=a,this.updateAnchor=c,this.onComplete=s,this.onFrameChange=l,this.onLoop=u,this._currentTime=0,this._playing=!1,this._previousFrame=null,this.textures=f,n&&this.play()}stop(){this._playing&&(this._playing=!1,this._autoUpdate&&this._isConnectedToTicker&&(Pe.shared.remove(this.update,this),this._isConnectedToTicker=!1))}play(){this._playing||(this._playing=!0,this._autoUpdate&&!this._isConnectedToTicker&&(Pe.shared.add(this.update,this,Mt.HIGH),this._isConnectedToTicker=!0))}gotoAndStop(e){this.stop(),this.currentFrame=e}gotoAndPlay(e){this.currentFrame=e,this.play()}update(e){if(!this._playing)return;let t=e.deltaTime,r=this.animationSpeed*t,n=this.currentFrame;if(this._durations!==null){let i=this._currentTime%1*this._durations[this.currentFrame];for(i+=r/60*1e3;i<0;)this._currentTime--,i+=this._durations[this.currentFrame];let a=Math.sign(this.animationSpeed*t);for(this._currentTime=Math.floor(this._currentTime);i>=this._durations[this.currentFrame];)i-=this._durations[this.currentFrame]*a,this._currentTime+=a;this._currentTime+=i/this._durations[this.currentFrame]}else this._currentTime+=r;this._currentTime<0&&!this.loop?(this.gotoAndStop(0),this.onComplete&&this.onComplete()):this._currentTime>=this._textures.length&&!this.loop?(this.gotoAndStop(this._textures.length-1),this.onComplete&&this.onComplete()):n!==this.currentFrame&&(this.loop&&this.onLoop&&(this.animationSpeed>0&&this.currentFrame<n||this.animationSpeed<0&&this.currentFrame>n)&&this.onLoop(),this._updateTexture())}_updateTexture(){let e=this.currentFrame;this._previousFrame!==e&&(this._previousFrame=e,this.texture=this._textures[e],this.updateAnchor&&this.texture.defaultAnchor&&this.anchor.copyFrom(this.texture.defaultAnchor),this.onFrameChange&&this.onFrameChange(this.currentFrame))}destroy(e=!1){if(typeof e=="boolean"?e:e?.texture){let r=typeof e=="boolean"?e:e?.textureSource;this._textures.forEach(n=>{this.texture!==n&&n.destroy(r)})}this._textures=[],this._durations=null,this.stop(),super.destroy(e),this.onComplete=null,this.onFrameChange=null,this.onLoop=null}static fromFrames(e){let t=[];for(let r=0;r<e.length;++r)t.push(R.from(e[r]));return new o(t)}static fromImages(e){let t=[];for(let r=0;r<e.length;++r)t.push(R.from(e[r]));return new o(t)}get totalFrames(){return this._textures.length}get textures(){return this._textures}set textures(e){if(e[0]instanceof R)this._textures=e,this._durations=null;else{this._textures=[],this._durations=[];for(let t=0;t<e.length;t++)this._textures.push(e[t].texture),this._durations.push(e[t].time)}this._previousFrame=null,this.gotoAndStop(0),this._updateTexture()}get currentFrame(){let e=Math.floor(this._currentTime)%this._textures.length;return e<0&&(e+=this._textures.length),e}set currentFrame(e){if(e<0||e>this.totalFrames-1)throw new Error(`[AnimatedSprite]: Invalid frame index value ${e}, expected to be between 0 and totalFrames ${this.totalFrames}.`);let t=this.currentFrame;this._currentTime=e,t!==this.currentFrame&&this._updateTexture()}get playing(){return this._playing}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,!this._autoUpdate&&this._isConnectedToTicker?(Pe.shared.remove(this.update,this),this._isConnectedToTicker=!1):this._autoUpdate&&!this._isConnectedToTicker&&this._playing&&(Pe.shared.add(this.update,this),this._isConnectedToTicker=!0))}};var zr=class{constructor({matrix:e,observer:t}={}){this.dirty=!0,this._matrix=e??new I,this.observer=t,this.position=new ye(this,0,0),this.scale=new ye(this,1,1),this.pivot=new ye(this,0,0),this.skew=new ye(this,0,0),this._rotation=0,this._cx=1,this._sx=0,this._cy=0,this._sy=1}get matrix(){let e=this._matrix;return this.dirty&&(e.a=this._cx*this.scale.x,e.b=this._sx*this.scale.x,e.c=this._cy*this.scale.y,e.d=this._sy*this.scale.y,e.tx=this.position.x-(this.pivot.x*e.a+this.pivot.y*e.c),e.ty=this.position.y-(this.pivot.x*e.b+this.pivot.y*e.d),this.dirty=!1),e}_onUpdate(e){this.dirty=!0,e===this.skew&&this.updateSkew(),this.observer?._onUpdate(this)}updateSkew(){this._cx=Math.cos(this._rotation+this.skew.y),this._sx=Math.sin(this._rotation+this.skew.y),this._cy=-Math.sin(this._rotation-this.skew.x),this._sy=Math.cos(this._rotation-this.skew.x),this.dirty=!0}toString(){return`[pixi.js/math:Transform position=(${this.position.x}, ${this.position.y}) rotation=${this.rotation} scale=(${this.scale.x}, ${this.scale.y}) skew=(${this.skew.x}, ${this.skew.y}) ]`}setFromMatrix(e){e.decompose(this),this.dirty=!0}get rotation(){return this._rotation}set rotation(e){this._rotation!==e&&(this._rotation=e,this._onUpdate(this.skew))}};var Wr=new I,Be=new I,Ce=[new Ge,new Ge,new Ge,new Ge],$t=class{constructor(e){this._renderer=e}validateRenderable(e){return!1}addRenderable(e,t){this._renderer.renderPipes.batch.break(t),t.add(e)}updateRenderable(e){}execute(e){let t=this._renderer,r=t.canvasContext,n=r.activeContext;n.save(),r.setBlendMode(e.groupBlendMode);let i=t.globalUniforms.globalUniformData?.worldColor??4294967295,a=e.groupColorAlpha,s=(i>>>24&255)/255,l=(a>>>24&255)/255,u=t.filter?.alphaMultiplier??1,f=s*l*u;if(f<=0){n.restore();return}n.globalAlpha=f;let c=i&16777215,d=a&16777215,m=Xe(ot(d,c)),b=e.texture,x=Ke.getTintedPattern(b,m),p=e.width,v=e.height,h=e.groupTransform,y=b.source._resolution??b.source.resolution??1;Be.copyFrom(e._tileTransform.matrix),e.applyAnchorToTexture||Be.translate(-e.anchor.x*p,-e.anchor.y*v);let w=Be.tx,_=Be.ty;Be.scale(1/y,1/y),Be.tx=w,Be.ty=_,Wr.identity(),Wr.prepend(Be),Wr.prepend(h);let S=t._roundPixels|e._roundPixels;r.setContextTransform(Wr,S===1),n.fillStyle=x;let A=e.anchor.x*-p,P=e.anchor.y*-v;Ce[0].set(A,P),Ce[1].set(A+p,P),Ce[2].set(A+p,P+v),Ce[3].set(A,P+v);for(let C=0;C<4;C++)Be.applyInverse(Ce[C],Ce[C]);n.beginPath(),n.moveTo(Ce[0].x,Ce[0].y);for(let C=1;C<4;C++)n.lineTo(Ce[C].x,Ce[C].y);n.closePath(),n.fill(),n.restore()}destroy(){this._renderer=null}};$t.extension={type:[g.CanvasPipes],name:"tilingSprite"};var as={name:"tiling-bit",vertex:{header:`
            struct TilingUniforms {
                uMapCoord:mat3x3<f32>,
                uClampFrame:vec4<f32>,
                uClampOffset:vec2<f32>,
                uTextureTransform:mat3x3<f32>,
                uSizeAnchor:vec4<f32>
            };

            @group(2) @binding(0) var<uniform> tilingUniforms: TilingUniforms;
            @group(2) @binding(1) var uTexture: texture_2d<f32>;
            @group(2) @binding(2) var uSampler: sampler;
        `,main:`
            uv = (tilingUniforms.uTextureTransform * vec3(uv, 1.0)).xy;

            position = (position - tilingUniforms.uSizeAnchor.zw) * tilingUniforms.uSizeAnchor.xy;
        `},fragment:{header:`
            struct TilingUniforms {
                uMapCoord:mat3x3<f32>,
                uClampFrame:vec4<f32>,
                uClampOffset:vec2<f32>,
                uTextureTransform:mat3x3<f32>,
                uSizeAnchor:vec4<f32>
            };

            @group(2) @binding(0) var<uniform> tilingUniforms: TilingUniforms;
            @group(2) @binding(1) var uTexture: texture_2d<f32>;
            @group(2) @binding(2) var uSampler: sampler;
        `,main:`

            var coord = vUV + ceil(tilingUniforms.uClampOffset - vUV);
            coord = (tilingUniforms.uMapCoord * vec3(coord, 1.0)).xy;
            var unclamped = coord;
            coord = clamp(coord, tilingUniforms.uClampFrame.xy, tilingUniforms.uClampFrame.zw);

            var bias = 0.;

            if(unclamped.x == coord.x && unclamped.y == coord.y)
            {
                bias = -32.;
            }

            outColor = textureSampleBias(uTexture, uSampler, coord, bias);
        `}},ls={name:"tiling-bit",vertex:{header:`
            uniform mat3 uTextureTransform;
            uniform vec4 uSizeAnchor;

        `,main:`
            uv = (uTextureTransform * vec3(aUV, 1.0)).xy;

            position = (position - uSizeAnchor.zw) * uSizeAnchor.xy;
        `},fragment:{header:`
            uniform sampler2D uTexture;
            uniform mat3 uMapCoord;
            uniform vec4 uClampFrame;
            uniform vec2 uClampOffset;
        `,main:`

        vec2 coord = vUV + ceil(uClampOffset - vUV);
        coord = (uMapCoord * vec3(coord, 1.0)).xy;
        vec2 unclamped = coord;
        coord = clamp(coord, uClampFrame.xy, uClampFrame.zw);

        outColor = texture(uTexture, coord, unclamped == coord ? 0.0 : -32.0);// lod-bias very negative to force lod 0

        `}};var Zo,en,Vr=class extends ie{constructor(){Zo??(Zo=gr({name:"tiling-sprite-shader",bits:[ni,as,vr]})),en??(en=br({name:"tiling-sprite-shader",bits:[ii,ls,yr]}));let e=new Z({uMapCoord:{value:new I,type:"mat3x3<f32>"},uClampFrame:{value:new Float32Array([0,0,1,1]),type:"vec4<f32>"},uClampOffset:{value:new Float32Array([0,0]),type:"vec2<f32>"},uTextureTransform:{value:new I,type:"mat3x3<f32>"},uSizeAnchor:{value:new Float32Array([100,100,.5,.5]),type:"vec4<f32>"}});super({glProgram:en,gpuProgram:Zo,resources:{localUniforms:new Z({uTransformMatrix:{value:new I,type:"mat3x3<f32>"},uColor:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uRound:{value:0,type:"f32"}}),tilingUniforms:e,uTexture:R.EMPTY.source,uSampler:R.EMPTY.source.style}})}updateUniforms(e,t,r,n,i,a){let s=this.resources.tilingUniforms,l=a.width,u=a.height,f=a.textureMatrix,c=s.uniforms.uTextureTransform;c.set(r.a*l/e,r.b*l/t,r.c*u/e,r.d*u/t,r.tx/e,r.ty/t),c.invert(),s.uniforms.uMapCoord=f.mapCoord,s.uniforms.uClampFrame=f.uClampFrame,s.uniforms.uClampOffset=f.uClampOffset,s.uniforms.uTextureTransform=c,s.uniforms.uSizeAnchor[0]=e,s.uniforms.uSizeAnchor[1]=t,s.uniforms.uSizeAnchor[2]=n,s.uniforms.uSizeAnchor[3]=i,a&&(this.resources.uTexture=a.source,this.resources.uSampler=a.source.style)}};var $r=class extends Ae{constructor(){super({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])})}};function cs(o,e){let t=o.anchor.x,r=o.anchor.y;e[0]=-t*o.width,e[1]=-r*o.height,e[2]=(1-t)*o.width,e[3]=-r*o.height,e[4]=(1-t)*o.width,e[5]=(1-r)*o.height,e[6]=-t*o.width,e[7]=(1-r)*o.height}function us(o,e,t,r){let n=0,i=o.length/(e||2),a=r.a,s=r.b,l=r.c,u=r.d,f=r.tx,c=r.ty;for(t*=e;n<i;){let d=o[t],m=o[t+1];o[t]=a*d+l*m+f,o[t+1]=s*d+u*m+c,t+=e,n++}}function fs(o,e){let t=o.texture,r=t.frame.width,n=t.frame.height,i=0,a=0;o.applyAnchorToTexture&&(i=o.anchor.x,a=o.anchor.y),e[0]=e[6]=-i,e[2]=e[4]=1-i,e[1]=e[3]=-a,e[5]=e[7]=1-a;let s=o._tileTransform.matrix,l=I.shared;l.set(s.a*r/o.width,s.b*r/o.height,s.c*n/o.width,s.d*n/o.height,s.tx/o.width,s.ty/o.height),l.invert(),us(e,2,0,l)}var jr=new $r,tn=class{constructor(){this.canBatch=!0,this.geometry=new Ae({indices:jr.indices.slice(),positions:jr.positions.slice(),uvs:jr.uvs.slice()})}destroy(){this.geometry.destroy(),this.shader?.destroy()}},jt=class{constructor(e){this._state=ke.default2d,this._renderer=e,this._managedTilingSprites=new Se({renderer:e,type:"renderable",name:"tilingSprite"})}validateRenderable(e){let t=this._getTilingSpriteData(e),r=t.canBatch;this._updateCanBatch(e);let n=t.canBatch;if(n&&n===r){let{batchableMesh:i}=t;return!i._batcher.checkAndUpdateTexture(i,e.texture)}return r!==n}addRenderable(e,t){let r=this._renderer.renderPipes.batch;this._updateCanBatch(e);let n=this._getTilingSpriteData(e),{geometry:i,canBatch:a}=n;if(a){n.batchableMesh||(n.batchableMesh=new $e);let s=n.batchableMesh;e.didViewUpdate&&(this._updateBatchableMesh(e),s.geometry=i,s.renderable=e,s.transform=e.groupTransform,s.setTexture(e._texture)),s.roundPixels=this._renderer._roundPixels|e._roundPixels,r.addToBatch(s,t)}else r.break(t),n.shader||(n.shader=new Vr),this.updateRenderable(e),t.add(e)}execute(e){let t=this._renderer,{shader:r}=this._getTilingSpriteData(e);r.groups[0]=t.globalUniforms.bindGroup;let n=r.resources.localUniforms.uniforms;n.uTransformMatrix=e.groupTransform,n.uRound=t._roundPixels|e._roundPixels,at(e.groupColorAlpha,n.uColor,0),this._state.blendMode=st(e.groupBlendMode,e.texture._source),t.encoder.draw({geometry:jr,shader:r,state:this._state})}updateRenderable(e){let t=this._getTilingSpriteData(e),{canBatch:r}=t;if(r){let{batchableMesh:n}=t;e.didViewUpdate&&this._updateBatchableMesh(e),n._batcher.updateElement(n)}else if(e.didViewUpdate){let{shader:n}=t;n.updateUniforms(e.width,e.height,e._tileTransform.matrix,e.anchor.x,e.anchor.y,e.texture)}}_getTilingSpriteData(e){return e._gpuData[this._renderer.uid]||this._initTilingSpriteData(e)}_initTilingSpriteData(e){let t=new tn;return t.renderable=e,e._gpuData[this._renderer.uid]=t,this._managedTilingSprites.add(e),t}_updateBatchableMesh(e){let t=this._getTilingSpriteData(e),{geometry:r}=t,n=e.texture.source.style;n.addressMode!=="repeat"&&(n.addressMode="repeat",n.update()),fs(e,r.uvs),cs(e,r.positions)}destroy(){this._managedTilingSprites.destroy(),this._renderer=null}_updateCanBatch(e){let t=this._getTilingSpriteData(e),r=e.texture,n=!0;return this._renderer.type===Ie.WEBGL&&(n=this._renderer.context.supports.nonPowOf2wrapping),t.canBatch=r.textureMatrix.isSimple&&(n||r.source.isPowerOfTwo),t.canBatch}};jt.extension={type:[g.WebGLPipes,g.WebGPUPipes],name:"tilingSprite"};O.add($t);O.add(jt);var ds=class Xr extends he{constructor(...e){let t=e[0]||{};t instanceof R&&(t={texture:t}),e.length>1&&(D(J,"use new TilingSprite({ texture, width:100, height:100 }) instead"),t.width=e[1],t.height=e[2]),t={...Xr.defaultOptions,...t};let{texture:r,anchor:n,tilePosition:i,tileScale:a,tileRotation:s,width:l,height:u,applyAnchorToTexture:f,roundPixels:c,...d}=t??{};super({label:"TilingSprite",...d}),this.renderPipeId="tilingSprite",this.batched=!0,this.allowChildren=!1,this._anchor=new ye({_onUpdate:()=>{this.onViewUpdate()}}),this.applyAnchorToTexture=f,this.texture=r,this._width=l??r.width,this._height=u??r.height,this._tileTransform=new zr({observer:{_onUpdate:()=>this.onViewUpdate()}}),n&&(this.anchor=n),this.tilePosition=i,this.tileScale=a,this.tileRotation=s,this.roundPixels=c??!1}static from(e,t={}){return typeof e=="string"?new Xr({texture:Q.get(e),...t}):new Xr({texture:e,...t})}get uvRespectAnchor(){return D(J,"uvRespectAnchor is deprecated, please use applyAnchorToTexture instead"),this.applyAnchorToTexture}set uvRespectAnchor(e){D(J,"uvRespectAnchor is deprecated, please use applyAnchorToTexture instead"),this.applyAnchorToTexture=e}get clampMargin(){return this._texture.textureMatrix.clampMargin}set clampMargin(e){this._texture.textureMatrix.clampMargin=e}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get tilePosition(){return this._tileTransform.position}set tilePosition(e){this._tileTransform.position.copyFrom(e)}get tileScale(){return this._tileTransform.scale}set tileScale(e){typeof e=="number"?this._tileTransform.scale.set(e):this._tileTransform.scale.copyFrom(e)}set tileRotation(e){this._tileTransform.rotation=e}get tileRotation(){return this._tileTransform.rotation}get tileTransform(){return this._tileTransform}set texture(e){e||(e=R.EMPTY);let t=this._texture;t!==e&&(t&&t.dynamic&&t.off("update",this.onViewUpdate,this),e.dynamic&&e.on("update",this.onViewUpdate,this),this._texture=e,this.onViewUpdate())}get texture(){return this._texture}set width(e){this._width=e,this.onViewUpdate()}get width(){return this._width}set height(e){this._height=e,this.onViewUpdate()}get height(){return this._height}setSize(e,t){typeof e=="object"&&(t=e.height??e.width,e=e.width),this._width=e,this._height=t??e,this.onViewUpdate()}getSize(e){return e||(e={}),e.width=this._width,e.height=this._height,e}updateBounds(){let e=this._bounds,t=this._anchor,r=this._width,n=this._height;e.minX=-t._x*r,e.maxX=e.minX+r,e.minY=-t._y*n,e.maxY=e.minY+n}containsPoint(e){let t=this._width,r=this._height,n=-t*this._anchor._x,i=0;return e.x>=n&&e.x<=n+t&&(i=-r*this._anchor._y,e.y>=i&&e.y<=i+r)}destroy(e=!1){if(super.destroy(e),this._anchor=null,this._tileTransform=null,this._bounds=null,typeof e=="boolean"?e:e?.texture){let r=typeof e=="boolean"?e:e?.textureSource;this._texture.destroy(r)}this._texture=null}};ds.defaultOptions={texture:R.EMPTY,anchor:{x:0,y:0},tilePosition:{x:0,y:0},tileScale:{x:1,y:1},tileRotation:0,applyAnchorToTexture:!1};var bl=ds;var pt=class extends he{constructor(e,t){let{text:r,resolution:n,style:i,anchor:a,width:s,height:l,roundPixels:u,...f}=e;super({...f}),this.batched=!0,this._resolution=null,this._autoResolution=!0,this._didTextUpdate=!0,this._styleClass=t,this.text=r??"",this.style=i,this.resolution=n??null,this.allowChildren=!1,this._anchor=new ye({_onUpdate:()=>{this.onViewUpdate()}}),a&&(this.anchor=a),this.roundPixels=u??!1,s!==void 0&&(this.width=s),l!==void 0&&(this.height=l)}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}set text(e){e=e.toString(),this._text!==e&&(this._text=e,this.onViewUpdate())}get text(){return this._text}set resolution(e){this._autoResolution=e===null,this._resolution=e,this.onViewUpdate()}get resolution(){return this._resolution}get style(){return this._style}set style(e){e||(e={}),this._style?.off("update",this.onViewUpdate,this),e instanceof this._styleClass?this._style=e:this._style=new this._styleClass(e),this._style.on("update",this.onViewUpdate,this),this.onViewUpdate()}get width(){return Math.abs(this.scale.x)*this.bounds.width}set width(e){this._setWidth(e,this.bounds.width)}get height(){return Math.abs(this.scale.y)*this.bounds.height}set height(e){this._setHeight(e,this.bounds.height)}getSize(e){return e||(e={}),e.width=Math.abs(this.scale.x)*this.bounds.width,e.height=Math.abs(this.scale.y)*this.bounds.height,e}setSize(e,t){typeof e=="object"?(t=e.height??e.width,e=e.width):t??(t=e),e!==void 0&&this._setWidth(e,this.bounds.width),t!==void 0&&this._setHeight(t,this.bounds.height)}containsPoint(e){let t=this.bounds.width,r=this.bounds.height,n=-t*this.anchor.x,i=0;return e.x>=n&&e.x<=n+t&&(i=-r*this.anchor.y,e.y>=i&&e.y<=i+r)}onViewUpdate(){this.didViewUpdate||(this._didTextUpdate=!0),super.onViewUpdate()}destroy(e=!1){this._style?.off("update",this.onViewUpdate,this),super.destroy(e),this.owner=null,this._bounds=null,this._anchor=null,(typeof e=="boolean"?e:e?.style)&&this._style.destroy(e),this._style=null,this._text=null}get styleKey(){return`${this._text}:${this._style.styleKey}:${this._resolution}`}};function Hr(o,e){let t=o[0]??{};return(typeof t=="string"||o[1])&&(D(J,`use new ${e}({ text: "hi!", style }) instead`),t={text:t,style:o[1]}),t}var Je=null,Ue=null;function vl(o,e){Je||(Je=W.get().createCanvas(256,128),Ue=Je.getContext("2d",{willReadFrequently:!0}),Ue.globalCompositeOperation="copy",Ue.globalAlpha=1),(Je.width<o||Je.height<e)&&(Je.width=Mo(o),Je.height=Mo(e))}function ps(o,e,t){for(let r=0,n=4*t*e;r<e;++r,n+=4)if(o[n+3]!==0)return!1;return!0}function ms(o,e,t,r,n){let i=4*e;for(let a=r,s=r*i+4*t;a<=n;++a,s+=i)if(o[s+3]!==0)return!1;return!0}function hs(...o){let e=o[0];e.canvas||(e={canvas:o[0],resolution:o[1]});let{canvas:t}=e,r=Math.min(e.resolution??1,1),n=e.width??t.width,i=e.height??t.height,a=e.output;if(vl(n,i),!Ue)throw new TypeError("Failed to get canvas 2D context");Ue.drawImage(t,0,0,n,i,0,0,n*r,i*r);let l=Ue.getImageData(0,0,n,i).data,u=0,f=0,c=n-1,d=i-1;for(;f<i&&ps(l,n,f);)++f;if(f===i)return rt.EMPTY;for(;ps(l,n,d);)--d;for(;ms(l,n,u,f,d);)++u;for(;ms(l,n,c,f,d);)--c;return++c,++d,Ue.globalCompositeOperation="source-over",Ue.strokeRect(u,f,c-u,d-f),Ue.globalCompositeOperation="copy",a??(a=new rt),a.set(u/r,f/r,(c-u)/r,(d-f)/r),a}var xs=new rt;function mt(o){let e=0;for(let t=0;t<o.length;t++)o.charCodeAt(t)===32&&e++;return e}var rn=class{getCanvasAndContext(e){let{text:t,style:r,resolution:n=1}=e,i=r._getFinalPadding(),a=ee.measureText(t||" ",r),s=Math.ceil(Math.ceil(Math.max(1,a.width)+i*2)*n),l=Math.ceil(Math.ceil(Math.max(1,a.height)+i*2)*n),u=Lo.getOptimalCanvasAndContext(s,l);this._renderTextToCanvas(r,i,n,u,a);let f=r.trim?hs({canvas:u.canvas,width:s,height:l,resolution:1,output:xs}):xs.set(0,0,s,l);return{canvasAndContext:u,frame:f}}returnCanvasAndContext(e){Lo.returnCanvasAndContext(e)}_renderTextToCanvas(e,t,r,n,i){if(i.runsByLine&&i.runsByLine.length>0){this._renderTaggedTextToCanvas(i,e,t,r,n);return}let{canvas:a,context:s}=n,l=Go(e),u=i.lines,f=i.lineHeight,c=i.lineWidths,d=i.maxLineWidth,m=i.fontProperties,b=a.height;if(s.resetTransform(),s.scale(r,r),s.textBaseline=e.textBaseline,e._stroke?.width){let _=e._stroke;s.lineWidth=_.width,s.miterLimit=_.miterLimit,s.lineJoin=_.join,s.lineCap=_.cap}s.font=l;let x,p,v=e.dropShadow?2:1,y=(e._stroke?.width??0)/2,w=(f-m.fontSize)/2;f-m.fontSize<0&&(w=0);for(let _=0;_<v;++_){let S=e.dropShadow&&_===0,A=S?Math.ceil(Math.max(1,b,b/r)+t*2):0,P=A*r;if(S)this._setupDropShadow(s,e,r,P);else{let C=e._gradientBounds,X=e._gradientOffset;if(C){let H={width:C.width,height:C.height,lineHeight:C.height,lines:i.lines};this._setFillAndStrokeStyles(s,e,H,t,y,X?.x??0,X?.y??0)}else X?this._setFillAndStrokeStyles(s,e,i,t,y,X.x,X.y):this._setFillAndStrokeStyles(s,e,i,t,y);s.shadowColor="rgba(0,0,0,0)"}for(let C=0;C<u.length;C++){x=y,p=y+C*f+m.ascent+w,x+=this._getAlignmentOffset(c[C],d,e.align);let X=0;if(e.align==="justify"&&e.wordWrap&&C<u.length-1){let H=mt(u[C]);H>0&&(X=(d-c[C])/H)}e._stroke?.width&&this._drawLetterSpacing(u[C],e,n,x+t,p+t-A,!0,X),e._fill!==void 0&&this._drawLetterSpacing(u[C],e,n,x+t,p+t-A,!1,X)}}}_renderTaggedTextToCanvas(e,t,r,n,i){let{canvas:a,context:s}=i,{runsByLine:l,lineWidths:u,maxLineWidth:f,lineAscents:c,lineHeights:d,hasDropShadow:m}=e,b=a.height;s.resetTransform(),s.scale(n,n),s.textBaseline=t.textBaseline;let x=m?2:1,p=t._stroke?.width??0;for(let y of l)for(let w of y){let _=w.style._stroke?.width??0;_>p&&(p=_)}let v=p/2,h=[];for(let y=0;y<l.length;y++){let w=l[y],_=[];for(let S of w){let A=Go(S.style);s.font=A,_.push({width:ee._measureText(S.text,S.style.letterSpacing,s),font:A})}h.push(_)}for(let y=0;y<x;++y){let w=m&&y===0,_=w?Math.ceil(Math.max(1,b,b/n)+r*2):0,S=_*n;w||(s.shadowColor="rgba(0,0,0,0)");let A=v;for(let P=0;P<l.length;P++){let C=l[P],X=u[P],H=c[P],te=d[P],G=h[P],M=v;M+=this._getAlignmentOffset(X,f,t.align);let F=0;if(t.align==="justify"&&t.wordWrap&&P<l.length-1){let k=0;for(let U of C)k+=mt(U.text);k>0&&(F=(f-X)/k)}let N=A+H,V=M+r;for(let k=0;k<C.length;k++){let U=C[k],{width:$,font:q}=G[k];if(s.font=q,s.textBaseline=U.style.textBaseline,U.style._stroke?.width){let E=U.style._stroke;if(s.lineWidth=E.width,s.miterLimit=E.miterLimit,s.lineJoin=E.join,s.lineCap=E.cap,w)if(U.style.dropShadow)this._setupDropShadow(s,U.style,n,S);else{let j=mt(U.text);V+=$+j*F;continue}else{let j=ee.measureFont(q),se=U.style.lineHeight||j.fontSize,le={width:$,height:se,lineHeight:se,lines:[U.text]};s.strokeStyle=Gt(E,s,le,r*2,V-r,A)}this._drawLetterSpacing(U.text,U.style,i,V,N+r-_,!0,F)}let z=mt(U.text);V+=$+z*F}V=M+r;for(let k=0;k<C.length;k++){let U=C[k],{width:$,font:q}=G[k];if(s.font=q,s.textBaseline=U.style.textBaseline,U.style._fill!==void 0){if(w)if(U.style.dropShadow)this._setupDropShadow(s,U.style,n,S);else{let E=mt(U.text);V+=$+E*F;continue}else{let E=ee.measureFont(q),j=U.style.lineHeight||E.fontSize,se={width:$,height:j,lineHeight:j,lines:[U.text]};s.fillStyle=Gt(U.style._fill,s,se,r*2,V-r,A)}this._drawLetterSpacing(U.text,U.style,i,V,N+r-_,!1,F)}let z=mt(U.text);V+=$+z*F}A+=te}}}_setFillAndStrokeStyles(e,t,r,n,i,a=0,s=0){if(e.fillStyle=t._fill?Gt(t._fill,e,r,n*2,a,s):null,t._stroke?.width){let l=i+n*2;e.strokeStyle=Gt(t._stroke,e,r,l,a,s)}}_setupDropShadow(e,t,r,n){e.fillStyle="black",e.strokeStyle="black";let i=t.dropShadow,a=i.color,s=i.alpha;e.shadowColor=ce.shared.setValue(a).setAlpha(s).toRgbaString();let l=i.blur*r,u=i.distance*r;e.shadowBlur=l,e.shadowOffsetX=Math.cos(i.angle)*u,e.shadowOffsetY=Math.sin(i.angle)*u+n}_getAlignmentOffset(e,t,r){return r==="right"?t-e:r==="center"?(t-e)/2:0}_drawLetterSpacing(e,t,r,n,i,a=!1,s=0){let{context:l}=r,u=t.letterSpacing,f=!1;if(ee.experimentalLetterSpacingSupported&&(ee.experimentalLetterSpacing?(l.letterSpacing=`${u}px`,l.textLetterSpacing=`${u}px`,f=!0):(l.letterSpacing="0px",l.textLetterSpacing="0px")),(u===0||f)&&s===0){a?l.strokeText(e,n,i):l.fillText(e,n,i);return}if(s!==0&&(u===0||f)){let x=e.split(" "),p=n,v=l.measureText(" ").width;for(let h=0;h<x.length;h++)a?l.strokeText(x[h],p,i):l.fillText(x[h],p,i),p+=l.measureText(x[h]).width+v+s;return}let c=n,d=ee.graphemeSegmenter(e),m=l.measureText(e).width,b=0;for(let x=0;x<d.length;++x){let p=d[x];a?l.strokeText(p,c,i):l.fillText(p,c,i);let v="";for(let h=x+1;h<d.length;++h)v+=d[h];b=l.measureText(v).width,c+=m-b+u,p===" "&&(c+=s),m=b}}},ve=new rn;var gs=!1;function bs(o){if(gs)return;let e=new Ee({scaleMode:o.scaleMode});o._resourceId!==e._resourceId&&(gs=!0,K("Text textureStyle: only scaleMode is applied to a text texture, the other fields are ignored"))}function vs(o,e){let{texture:t,bounds:r}=o,n=e._style._getFinalPadding();qn(r,e._anchor,t);let i=e._anchor._x*n*2,a=e._anchor._y*n*2;r.minX-=n-i,r.minY-=n-a,r.maxX-=n-i,r.maxY-=n-a}var Yr=class extends ai{};var Xt=class{constructor(e){this._renderer=e,e.runners.resolutionChange.add(this),e.runners.contextChange.add(this),this._managedTexts=new Se({renderer:e,type:"renderable",onUnload:this.onTextUnload.bind(this),name:"canvasText"})}resolutionChange(){for(let e in this._managedTexts.items){let t=this._managedTexts.items[e];t?._autoResolution&&t.onViewUpdate()}}contextChange(){for(let e in this._managedTexts.items)this._managedTexts.items[e]?.unload()}validateRenderable(e){let t=this._getGpuText(e),r=e.styleKey;return t.currentKey!==r?!0:e._didTextUpdate}addRenderable(e,t){let r=this._getGpuText(e);if(e._didTextUpdate||r.currentKey!==e.styleKey){let n=e._autoResolution?this._renderer.resolution:e.resolution;(r.currentKey!==e.styleKey||e._resolution!==n)&&this._updateGpuText(e),e._didTextUpdate=!1,vs(r,e)}this._renderer.renderPipes.batch.addToBatch(r,t)}updateRenderable(e){let t=this._getGpuText(e);t._batcher.updateElement(t)}_updateGpuText(e){let t=this._getGpuText(e);t.texture&&this._renderer.canvasText.decreaseReferenceCount(t.currentKey),e._resolution=e._autoResolution?this._renderer.resolution:e.resolution,t.texture=this._renderer.canvasText.getManagedTexture(e),t.currentKey=e.styleKey}_getGpuText(e){return e._gpuData[this._renderer.uid]||this.initGpuText(e)}initGpuText(e){let t=new Yr;return t.currentKey="--",t.renderable=e,t.transform=e.groupTransform,t.bounds={minX:0,maxX:1,minY:0,maxY:0},t.roundPixels=this._renderer._roundPixels|e._roundPixels,e._gpuData[this._renderer.uid]=t,this._managedTexts.add(e),t}onTextUnload(e){let t=e._gpuData[this._renderer.uid];if(!t)return;let{canvasText:r}=this._renderer;r.getReferenceCount(t.currentKey)>0?r.decreaseReferenceCount(t.currentKey):t.texture&&r.returnTexture(t.texture)}destroy(){this._managedTexts.destroy(),this._renderer=null}};Xt.extension={type:[g.WebGLPipes,g.WebGPUPipes,g.CanvasPipes],name:"text"};var ht=class{constructor(e,t){this._activeTextures={},this._renderer=e,this._retainCanvasContext=t}getTexture(e,t,r,n){typeof e=="string"&&(D("8.0.0","CanvasTextSystem.getTexture: Use object TextOptions instead of separate arguments"),e={text:e,style:r,resolution:t}),e.style instanceof me||(e.style=new me(e.style)),typeof e.text!="string"&&(e.text=e.text.toString());let{text:i,style:a,textureStyle:s,autoGenerateMipmaps:l}=e,u=e.resolution??this._renderer.resolution,{frame:f,canvasAndContext:c}=ve.getCanvasAndContext({text:i,style:a,resolution:u}),d=Qn(c.canvas,f.width,f.height,u,l,s?.scaleMode);if(a.trim&&(f.pad(a.padding),d.frame.copyFrom(f),d.frame.scale(1/u),d.updateUvs()),a.filters){let m=this._applyFilters(d,a.filters);return this.returnTexture(d),ve.returnCanvasAndContext(c),m}return this._renderer.texture.initSource(d._source),this._retainCanvasContext||ve.returnCanvasAndContext(c),d}returnTexture(e){let t=e.source,r=t.resource;if(this._retainCanvasContext&&r?.getContext){let n=r.getContext("2d");n&&ve.returnCanvasAndContext({canvas:r,context:n})}t.resource=null,t.uploadMethodId="unknown",t.alphaMode="no-premultiply-alpha",_e.returnTexture(e)}renderTextToCanvas(){D("8.10.0","CanvasTextSystem.renderTextToCanvas: no longer supported, use CanvasTextSystem.getTexture instead")}getManagedTexture(e){e._resolution=e._autoResolution?this._renderer.resolution:e.resolution;let t=e.styleKey;if(this._activeTextures[t])return this._increaseReferenceCount(t),this._activeTextures[t].texture;let r=this.getTexture({text:e.text,style:e.style,resolution:e._resolution,textureStyle:e.textureStyle,autoGenerateMipmaps:e.autoGenerateMipmaps});return this._activeTextures[t]={texture:r,usageCount:1},r}decreaseReferenceCount(e){let t=this._activeTextures[e];t&&(t.usageCount--,t.usageCount===0&&(this.returnTexture(t.texture),this._activeTextures[e]=null))}getReferenceCount(e){return this._activeTextures[e]?.usageCount??0}_increaseReferenceCount(e){this._activeTextures[e].usageCount++}_applyFilters(e,t){let r=this._renderer.renderTarget.renderTarget,n=this._renderer.filter.generateFilteredTexture({texture:e,filters:t});return this._renderer.renderTarget.bind({target:r,clear:!1}),n}destroy(){this._renderer=null;for(let e in this._activeTextures)this._activeTextures[e]&&this.returnTexture(this._activeTextures[e].texture);this._activeTextures=null}};var Ht=class extends ht{constructor(e){super(e,!0)}};Ht.extension={type:[g.CanvasSystem],name:"canvasText"};var Yt=class extends ht{constructor(e){super(e,!1)}};Yt.extension={type:[g.WebGLSystem,g.WebGPUSystem],name:"canvasText"};O.add(Ht);O.add(Yt);O.add(Xt);var xt=class extends pt{constructor(...e){let t=Hr(e,"Text");super(t,me),this.renderPipeId="text",t.textureStyle&&(this.textureStyle=t.textureStyle instanceof Ee?t.textureStyle:new Ee(t.textureStyle),bs(this.textureStyle)),this.autoGenerateMipmaps=t.autoGenerateMipmaps??He.defaultOptions.autoGenerateMipmaps}updateBounds(){let e=this._bounds,t=this._anchor,r=0,n=0;if(this._style.trim){let{frame:i,canvasAndContext:a}=ve.getCanvasAndContext({text:this.text,style:this._style,resolution:1});ve.returnCanvasAndContext(a),r=i.width,n=i.height}else{let i=ee.measureText(this._text,this._style);r=i.width,n=i.height}e.minX=-t._x*r,e.maxX=e.minX+r,e.minY=-t._y*n,e.maxY=e.minY+n}};var on=class extends Rt{destroy(){this.context.customShader&&this.context.customShader.destroy(),super.destroy()}},gt=class{constructor(e){this._renderer=e,this._managedBitmapTexts=new Se({renderer:e,type:"renderable",priority:-2,name:"bitmapText"})}validateRenderable(e){let t=this._getGpuBitmapText(e);return this._renderer.renderPipes.graphics.validateRenderable(t)}addRenderable(e,t){let r=this._getGpuBitmapText(e);ys(e,r),e._didTextUpdate&&(e._didTextUpdate=!1,this._updateContext(e,r)),this._renderer.renderPipes.graphics.addRenderable(r,t),r.context.customShader&&this._updateDistanceField(e)}updateRenderable(e){let t=this._getGpuBitmapText(e);ys(e,t),this._renderer.renderPipes.graphics.updateRenderable(t),t.context.customShader&&this._updateDistanceField(e)}_updateContext(e,t){let{context:r}=t,n=lt.getFont(e.text,e._style);if(r.clear(),n.distanceField.type!=="none"&&!r.customShader){let v=this.getSdfShader();v&&(r.customShader=v)}let i=ee.graphemeSegmenter(e.text),a=e._style,s=n.baseLineOffset,l=_r(i,a,n,!0),u=a.padding,f=l.scale,c=l.width,d=l.height+l.offsetY;a._stroke&&(c+=a._stroke.width/f,d+=a._stroke.width/f),r.translate(-e._anchor._x*c-u,-e._anchor._y*d-u).scale(f,f);let m=n.applyFillAsTint?a._fill.color:16777215,b=n.fontMetrics.fontSize,x=n.lineHeight;a.lineHeight&&(b=a.fontSize/f,x=a.lineHeight/f);let p=(x-b)/2;p-n.baseLineOffset<0&&(p=0);for(let v=0;v<l.lines.length;v++){let h=l.lines[v];for(let y=0;y<h.charPositions.length;y++){let w=h.chars[y],_=n.chars[w];if(_?.texture){let S=_.texture;r.texture(S,m,Math.round(h.charPositions[y]+_.xOffset),Math.round(s+_.yOffset+p),S.orig.width,S.orig.height)}}s+=x}}_getGpuBitmapText(e){return e._gpuData[this._renderer.uid]||this.initGpuText(e)}initGpuText(e){let t=new on;return e._gpuData[this._renderer.uid]=t,this._updateContext(e,t),this._managedBitmapTexts.add(e),t}_updateDistanceField(e){let t=this._getGpuBitmapText(e).context,r=e._style.fontFamily,n=Q.get(`${r}-bitmap`),{a:i,b:a,c:s,d:l}=e.groupTransform,u=Math.sqrt(i*i+a*a),f=Math.sqrt(s*s+l*l),c=(Math.abs(u)+Math.abs(f))/2,d=n.baseRenderedFontSize/e._style.fontSize,m=c*n.distanceField.range*(1/d);t.customShader.resources.localUniforms.uniforms.uDistance=m}destroy(){this._managedBitmapTexts.destroy(),this._renderer=null,this._managedBitmapTexts=null}};function ys(o,e){e.groupTransform=o.groupTransform,e.groupColorAlpha=o.groupColorAlpha,e.groupColor=o.groupColor,e.groupBlendMode=o.groupBlendMode,e.globalDisplayStatus=o.globalDisplayStatus,e.groupTransform=o.groupTransform,e.localDisplayStatus=o.localDisplayStatus,e.groupAlpha=o.groupAlpha,e._roundPixels=o._roundPixels}var Kt=class extends gt{getSdfShader(){return null}};Kt.extension={type:[g.CanvasPipes],name:"bitmapText"};var _s={name:"local-uniform-msdf-bit",vertex:{header:`
            struct LocalUniforms {
                uColor:vec4<f32>,
                uTransformMatrix:mat3x3<f32>,
                uDistance: f32,
                uRound:f32,
            }

            @group(2) @binding(0) var<uniform> localUniforms : LocalUniforms;
        `,main:`
            vColor *= localUniforms.uColor;
            modelMatrix *= localUniforms.uTransformMatrix;
        `,end:`
            if(localUniforms.uRound == 1)
            {
                vPosition = vec4(roundPixels(vPosition.xy, globalUniforms.uResolution), vPosition.zw);
            }
        `},fragment:{header:`
            struct LocalUniforms {
                uColor:vec4<f32>,
                uTransformMatrix:mat3x3<f32>,
                uDistance: f32
            }

            @group(2) @binding(0) var<uniform> localUniforms : LocalUniforms;
         `,main:`
            outColor = vec4<f32>(calculateMSDFAlpha(outColor, vColor, localUniforms.uDistance));
        `}},Ts={name:"local-uniform-msdf-bit",vertex:{header:`
            uniform mat3 uTransformMatrix;
            uniform vec4 uColor;
            uniform float uRound;
        `,main:`
            vColor *= uColor;
            modelMatrix *= uTransformMatrix;
        `,end:`
            if(uRound == 1.)
            {
                gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
            }
        `},fragment:{header:`
            uniform float uDistance;
         `,main:`
            outColor = vec4(calculateMSDFAlpha(outColor, vColor, uDistance));
        `}};var Ss={name:"msdf-bit",fragment:{header:`
            fn calculateMSDFAlpha(msdfColor:vec4<f32>, shapeColor:vec4<f32>, distance:f32) -> f32 {

                // MSDF
                var median = msdfColor.r + msdfColor.g + msdfColor.b -
                    min(msdfColor.r, min(msdfColor.g, msdfColor.b)) -
                    max(msdfColor.r, max(msdfColor.g, msdfColor.b));

                // SDF
                median = min(median, msdfColor.a);

                var screenPxDistance = distance * (median - 0.5);
                var alpha = clamp(screenPxDistance + 0.5, 0.0, 1.0);
                if (median < 0.01) {
                    alpha = 0.0;
                } else if (median > 0.99) {
                    alpha = 1.0;
                }

                // Gamma correction for coverage-like alpha
                var luma: f32 = dot(shapeColor.rgb, vec3<f32>(0.299, 0.587, 0.114));
                var gamma: f32 = mix(1.0, 1.0 / 2.2, luma);
                var coverage: f32 = pow(shapeColor.a * alpha, gamma);

                return coverage;

            }
        `}},ws={name:"msdf-bit",fragment:{header:`
            float calculateMSDFAlpha(vec4 msdfColor, vec4 shapeColor, float distance) {

                // MSDF
                float median = msdfColor.r + msdfColor.g + msdfColor.b -
                                min(msdfColor.r, min(msdfColor.g, msdfColor.b)) -
                                max(msdfColor.r, max(msdfColor.g, msdfColor.b));

                // SDF
                median = min(median, msdfColor.a);

                float screenPxDistance = distance * (median - 0.5);
                float alpha = clamp(screenPxDistance + 0.5, 0.0, 1.0);

                if (median < 0.01) {
                    alpha = 0.0;
                } else if (median > 0.99) {
                    alpha = 1.0;
                }

                // Gamma correction for coverage-like alpha
                float luma = dot(shapeColor.rgb, vec3(0.299, 0.587, 0.114));
                float gamma = mix(1.0, 1.0 / 2.2, luma);
                float coverage = pow(shapeColor.a * alpha, gamma);

                return coverage;
            }
        `}};var nn,sn,Kr=class extends ie{constructor(e){let t=new Z({uColor:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uTransformMatrix:{value:new I,type:"mat3x3<f32>"},uDistance:{value:4,type:"f32"},uRound:{value:0,type:"f32"}});nn??(nn=gr({name:"sdf-shader",bits:[ei,ri(e),_s,Ss,vr]})),sn??(sn=br({name:"sdf-shader",bits:[ti,oi(e),Ts,ws,yr]})),super({glProgram:sn,gpuProgram:nn,resources:{localUniforms:t,batchSamplers:De(e)}})}};var qt=class extends gt{getSdfShader(){return new Kr(this._renderer.limits.maxBatchableTextures)}};qt.extension={type:[g.WebGLPipes,g.WebGPUPipes],name:"bitmapText"};O.add(Kt);O.add(qt);var Jt=class extends pt{constructor(...e){var t;let r=Hr(e,"BitmapText");r.style??(r.style=r.style||{}),(t=r.style).fill??(t.fill=16777215),super(r,me),this.renderPipeId="bitmapText"}_onTouch(e){this._gcLastUsed=e;for(let t in this._gpuData)this._gpuData[t]?._onTouch(e)}updateBounds(){let e=this._bounds,t=this._anchor,r=lt.measureText(this.text,this._style),n=r.scale,i=r.offsetY*n,a=r.width*n,s=r.height*n,l=this._style._stroke;l&&(a+=l.width,s+=l.width),e.minX=-t._x*a,e.maxX=e.minX+a,e.minY=-t._y*(s+i),e.maxY=e.minY+s}set resolution(e){e!==null&&K("[BitmapText] dynamically updating the resolution is not supported. Resolution should be managed by the BitmapFont.")}get resolution(){return this._resolution}};var qr=(o=>(o.CLAMP="clamp-to-edge",o.REPEAT="repeat",o.MIRRORED_REPEAT="mirror-repeat",o))(qr||{}),yl=new Proxy(qr,{get(o,e){return D(J,`DRAW_MODES.${e} is deprecated, use '${qr[e]}' instead`),o[e]}}),Jr=(o=>(o.NEAREST="nearest",o.LINEAR="linear",o))(Jr||{}),_l=new Proxy(Jr,{get(o,e){return D(J,`DRAW_MODES.${e} is deprecated, use '${Jr[e]}' instead`),o[e]}});function Tl(o){let e="";for(let t=0;t<o;t++)t>0&&(e+=`
else `),t<o-1&&(e+=`if(textureId < ${t}.5)`),e+=`
{ texColor = texture2D(uTextures[${t}], vTextureCoord); }`;return e}function Sl(o=!0,e=!1){return`
precision highp float;

const float FILL = 1.0;
const float BEVEL = 4.0;
const float MITER = 8.0;
const float ROUND = 12.0;
const float JOINT_CAP_BUTT = 16.0;
const float JOINT_CAP_SQUARE = 18.0;
const float JOINT_CAP_ROUND = 20.0;
const float FILL_EXPAND = 24.0;

const float CAP_BUTT = 1.0;
const float CAP_SQUARE = 2.0;
const float CAP_ROUND = 3.0;
const float CAP_BUTT2 = 4.0;

const float MITER_LIMIT = 10.0;

attribute vec2 aPrev;
attribute vec2 aPoint1;
attribute vec2 aPoint2;
attribute vec2 aNext;
attribute float aTravel;
attribute float aVertexJoint;
attribute float aLineWidth;
attribute float aStylePacked;
attribute vec4 aColor;
attribute vec2 aTextureIdAndRound;
${e?`attribute vec3 aUvU;
attribute vec3 aUvV;`:""}

uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform vec2 uResolution;
uniform vec4 uWorldColorAlpha;
${o?`uniform mat3 uTransformMatrix;
uniform vec4 uColor;`:""}

varying vec4 vLine1;
varying vec4 vLine2;
varying vec4 vArc;
varying float vType;
varying vec4 vColor;
varying vec2 vTextureCoord;
varying vec2 vTravel;
varying float vTextureId;

vec2 doBisect(vec2 norm, float len, vec2 norm2, float len2,
    float dy, float inner) {
    vec2 bisect = (norm + norm2) / 2.0;
    bisect /= dot(norm, bisect);
    vec2 shift = dy * bisect;
    if (inner > 0.5) {
        if (len < len2) {
            if (abs(dy * (bisect.x * norm.y - bisect.y * norm.x)) > len) {
                return dy * norm;
            }
        } else {
            if (abs(dy * (bisect.x * norm2.y - bisect.y * norm2.x)) > len2) {
                return dy * norm;
            }
        }
    }
    return dy * bisect;
}

float getScale(mat3 m, float scaleMode) {
    if (scaleMode > 0.5) {
        vec2 d = (m * vec3(1.0, 1.0, 0.0)).xy;
        return sqrt(dot(d, d) * 0.5);
    }
    return 1.0;
}

void main(void){
    ${o?"mat3 worldMatrix = uWorldTransformMatrix * uTransformMatrix;":"mat3 worldMatrix = uWorldTransformMatrix;"}

    vec2 pointA = (worldMatrix * vec3(aPoint1, 1.0)).xy;
    vec2 pointB = (worldMatrix * vec3(aPoint2, 1.0)).xy;

    vec2 xBasis = pointB - pointA;
    float len = length(xBasis);
    vec2 forward = xBasis / len;
    vec2 norm = vec2(forward.y, -forward.x);

    float type = floor(aVertexJoint / 16.0);
    float vertexNum = aVertexJoint - type * 16.0;
    float dx = 0.0, dy = 1.0;

    float capType = floor(type / 32.0);
    type -= capType * 32.0;

    float scaleMode = floor(aStylePacked);
    float alignment = aStylePacked - scaleMode;

    float renderGroupScale = getScale(worldMatrix, scaleMode);
    float lineWidth = aLineWidth * renderGroupScale;
    float avgScale = renderGroupScale;

    lineWidth *= 0.5;
    float lineAlignment = 2.0 * alignment - 1.0;
    // number of render target pixels per world unit, AA is computed in render target pixels
    float resolution = abs(uProjectionMatrix[0][0]) * uResolution.x * 0.5;
    float expand = 1.0 / resolution;

    vTextureId = aTextureIdAndRound.y;
    vTextureCoord = vec2(0.0);

    vec2 pos;

    if (capType == CAP_ROUND) {
        vertexNum += 4.0;
        type = JOINT_CAP_ROUND;
        capType = 0.0;
        lineAlignment = -lineAlignment;
    }

    vLine1 = vec4(0.0, 10.0, 1.0, 0.0);
    vLine2 = vec4(0.0, 10.0, 1.0, 0.0);
    vArc = vec4(0.0);
    if (type == FILL) {
        pos = pointA;
        vType = 0.0;
        vLine2 = vec4(-2.0, -2.0, -2.0, 0.0);
    } else if (type >= FILL_EXPAND && type < FILL_EXPAND + 7.5) {
        float flags = type - FILL_EXPAND;
        float flag3 = floor(flags / 4.0);
        float flag2 = floor((flags - flag3 * 4.0) / 2.0);
        float flag1 = flags - flag3 * 4.0 - flag2 * 2.0;

        vec2 prev = (worldMatrix * vec3(aPrev, 1.0)).xy;

        if (vertexNum < 0.5) {
            pos = prev;
        } else if (vertexNum < 1.5) {
            pos = pointA;
        } else {
            pos = pointB;
        }
        float len2 = length(aNext);
        vec2 bisect = (worldMatrix * vec3(aNext, 0.0)).xy;
        if (len2 > 0.01) {
            bisect = normalize(bisect) * len2;
        }

        vec2 n1 = normalize(vec2(pointA.y - prev.y, -(pointA.x - prev.x)));
        vec2 n2 = normalize(vec2(pointB.y - pointA.y, -(pointB.x - pointA.x)));
        vec2 n3 = normalize(vec2(prev.y - pointB.y, -(prev.x - pointB.x)));

        if (n1.x * n2.y - n1.y * n2.x < 0.0) {
            n1 = -n1;
            n2 = -n2;
            n3 = -n3;
        }
        pos += bisect * expand;

        vLine1 = vec4(16.0, 16.0, 16.0, -1.0);
        if (flag1 > 0.5) {
            vLine1.x = -dot(pos - prev, n1);
        }
        if (flag2 > 0.5) {
            vLine1.y = -dot(pos - pointA, n2);
        }
        if (flag3 > 0.5) {
            vLine1.z = -dot(pos - pointB, n3);
        }
        vLine1.xyz *= resolution;
        vType = 2.0;
    } else if (type >= BEVEL) {
        float dy = lineWidth + expand;
        float shift = lineWidth * lineAlignment;
        float inner = 0.0;
        if (vertexNum >= 1.5) {
            dy = -dy;
            inner = 1.0;
        }

        vec2 base, next, xBasis2, bisect;
        float flag = 0.0;
        float side2 = 1.0;
        if (vertexNum < 0.5 || vertexNum > 2.5 && vertexNum < 3.5) {
            next = (worldMatrix * vec3(aPrev, 1.0)).xy;
            base = pointA;
            flag = type - floor(type / 2.0) * 2.0;
            side2 = -1.0;
        } else {
            next = (worldMatrix * vec3(aNext, 1.0)).xy;
            base = pointB;
            if (type >= MITER && type < MITER + 3.5) {
                flag = step(MITER + 1.5, type);
            }
        }
        xBasis2 = next - base;
        float len2 = length(xBasis2);
        vec2 norm2 = vec2(xBasis2.y, -xBasis2.x) / len2;
        float D = norm.x * norm2.y - norm.y * norm2.x;
        if (D < 0.0) {
            inner = 1.0 - inner;
        }

        norm2 *= side2;

        float collinear = step(0.0, dot(norm, norm2));

        vType = 0.0;
        float dy2 = -1000.0;

        if (abs(D) < 0.01 && collinear < 0.5) {
            if (type >= ROUND && type < ROUND + 1.5) {
                type = JOINT_CAP_ROUND;
            }
        }

        vLine1 = vec4(0.0, lineWidth, max(abs(norm.x), abs(norm.y)), min(abs(norm.x), abs(norm.y)));
        vLine2 = vec4(0.0, lineWidth, max(abs(norm2.x), abs(norm2.y)), min(abs(norm2.x), abs(norm2.y)));

        if (vertexNum < 3.5) {
            if (abs(D) < 0.01 && collinear < 0.5) {
                pos = (shift + dy) * norm;
            } else {
                if (flag < 0.5 && inner < 0.5) {
                    pos = (shift + dy) * norm;
                } else {
                    pos = doBisect(norm, len, norm2, len2, shift + dy, inner);
                }
            }
            vLine2.y = -1000.0;
            if (capType >= CAP_BUTT && capType < CAP_ROUND) {
                float extra = step(CAP_SQUARE, capType) * lineWidth;
                vec2 back = -forward;
                if (vertexNum < 0.5 || vertexNum > 2.5) {
                    pos += back * (expand + extra);
                    dy2 = expand;
                } else {
                    dy2 = dot(pos + base - pointA, back) - extra;
                }
            }
            if (type >= JOINT_CAP_BUTT && type < JOINT_CAP_SQUARE + 0.5) {
                float extra = step(JOINT_CAP_SQUARE, type) * lineWidth;
                if (vertexNum < 0.5 || vertexNum > 2.5) {
                    vLine2.y = dot(pos + base - pointB, forward) - extra;
                } else {
                    pos += forward * (expand + extra);
                    vLine2.y = expand;
                    if (capType >= CAP_BUTT) {
                        dy2 -= expand + extra;
                    }
                }
            }
        } else if (type >= JOINT_CAP_ROUND && type < JOINT_CAP_ROUND + 1.5) {
            base += shift * norm;
            if (inner > 0.5) {
                dy = -dy;
                inner = 0.0;
            }
            vec2 d2 = abs(dy) * forward;
            if (vertexNum < 4.5) {
                dy = -dy;
                pos = dy * norm;
            } else if (vertexNum < 5.5) {
                pos = dy * norm;
            } else if (vertexNum < 6.5) {
                pos = dy * norm + d2;
                vArc.x = abs(dy);
            } else {
                dy = -dy;
                pos = dy * norm + d2;
                vArc.x = abs(dy);
            }
            vLine2 = vec4(0.0, lineWidth * 2.0 + 10.0, 1.0, 0.0);
            vArc.y = dy;
            vArc.z = 0.0;
            vArc.w = lineWidth;
            vType = 3.0;
        } else if (abs(D) < 0.01 && collinear < 0.5) {
            pos = dy * norm;
        } else {
            if (inner > 0.5) {
                dy = -dy;
                inner = 0.0;
            }
            float side = sign(dy);
            vec2 norm3 = normalize(norm + norm2);

            if (type >= MITER && type < MITER + 3.5) {
                vec2 farVertex = doBisect(norm, len, norm2, len2, shift + dy, 0.0);
                if (length(farVertex) > abs(shift + dy) * MITER_LIMIT) {
                    type = BEVEL;
                }
            }

            if (vertexNum < 4.5) {
                pos = doBisect(norm, len, norm2, len2, shift - dy, 1.0);
            } else if (vertexNum < 5.5) {
                pos = (shift + dy) * norm;
            } else if (vertexNum > 7.5) {
                pos = (shift + dy) * norm2;
            } else {
                if (type >= ROUND && type < ROUND + 1.5) {
                    pos = doBisect(norm, len, norm2, len2, shift + dy, 0.0);
                    float d2 = abs(shift + dy);
                    if (length(pos) > abs(shift + dy) * 1.5) {
                        if (vertexNum < 6.5) {
                            pos.x = (shift + dy) * norm.x - d2 * norm.y;
                            pos.y = (shift + dy) * norm.y + d2 * norm.x;
                        } else {
                            pos.x = (shift + dy) * norm2.x + d2 * norm2.y;
                            pos.y = (shift + dy) * norm2.y - d2 * norm2.x;
                        }
                    }
                } else if (type >= MITER && type < MITER + 3.5) {
                    pos = doBisect(norm, len, norm2, len2, shift + dy, 0.0);
                } else if (type >= BEVEL && type < BEVEL + 1.5) {
                    float d2 = side / resolution;
                    if (vertexNum < 6.5) {
                        pos = (shift + dy) * norm + d2 * norm3;
                    } else {
                        pos = (shift + dy) * norm2 + d2 * norm3;
                    }
                }
            }

            if (type >= ROUND && type < ROUND + 1.5) {
                vArc.x = side * dot(pos, norm3);
                vArc.y = pos.x * norm3.y - pos.y * norm3.x;
                vArc.z = dot(norm, norm3) * (lineWidth + side * shift);
                vArc.w = lineWidth + side * shift;
                vType = 3.0;
            } else if (type >= MITER && type < MITER + 3.5) {
                vType = 1.0;
            } else if (type >= BEVEL && type < BEVEL + 1.5) {
                vType = 4.0;
                vArc.z = dot(norm, norm3) * (lineWidth + side * shift) - side * dot(pos, norm3);
            }

            dy = side * (dot(pos, norm) - shift);
            dy2 = side * (dot(pos, norm2) - shift);
        }

        pos += base;
        vLine1.xy = vec2(dy, vLine1.y) * resolution;
        vLine2.xy = vec2(dy2, vLine2.y) * resolution;
        vArc = vArc * resolution;
        vTravel = vec2(aTravel * avgScale + dot(pos - pointA, vec2(-norm.y, norm.x)), avgScale);
    }

${e?wl():""}
    gl_Position = vec4((uProjectionMatrix * vec3(pos, 1.0)).xy, 0.0, 1.0);

    // the uniform color is premultiplied, only the vertex color has to be
    vColor = vec4(aColor.rgb * aColor.a, aColor.a) * ${o?"uColor * uWorldColorAlpha":"uWorldColorAlpha"};
}
`}function wl(){return`
    vec2 rel = pos - worldMatrix[2].xy;
    float det = worldMatrix[0][0] * worldMatrix[1][1] - worldMatrix[1][0] * worldMatrix[0][1];
    vec3 local = vec3(
        (worldMatrix[1][1] * rel.x - worldMatrix[1][0] * rel.y) / det,
        (worldMatrix[0][0] * rel.y - worldMatrix[0][1] * rel.x) / det,
        1.0);
    vTextureCoord = vec2(dot(aUvU, local), dot(aUvV, local));
`}function Al(o,e=""){return`
#ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
#else
  precision mediump float;
#endif

varying vec4 vColor;
varying vec4 vLine1;
varying vec4 vLine2;
varying vec4 vArc;
varying float vType;
varying float vTextureId;
varying vec2 vTextureCoord;
varying vec2 vTravel;
// must be named uTextures to match getBatchSamplersUniformGroup()
uniform sampler2D uTextures[${o}];
${e}`}function Cl(){return`
float pixelLine(float x, float A, float B) {
    return clamp(x + 0.5, 0.0, 1.0);
}
`}function Pl(){return`    if (vType < 0.5) {
        float left = pixelLine(-vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        float right = pixelLine(vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        float near = vLine2.x - 0.5;
        float far = min(vLine2.x + 0.5, 0.0);
        float top = vLine2.y - 0.5;
        float bottom = min(vLine2.y + 0.5, 0.0);
        alpha = (right - left) * max(bottom - top, 0.0) * max(far - near, 0.0);
    } else if (vType < 1.5) {
        float a1 = pixelLine(-vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        float a2 = pixelLine(vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        float b1 = pixelLine(-vLine2.y - vLine2.x, vLine2.z, vLine2.w);
        float b2 = pixelLine(vLine2.y - vLine2.x, vLine2.z, vLine2.w);
        alpha = a2 * b2 - a1 * b1;
    } else if (vType < 2.5) {
        alpha *= max(min(vLine1.x + 0.5, 1.0), 0.0);
        alpha *= max(min(vLine1.y + 0.5, 1.0), 0.0);
        alpha *= max(min(vLine1.z + 0.5, 1.0), 0.0);
    } else if (vType < 3.5) {
        float a1 = pixelLine(-vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        float a2 = pixelLine(vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        float b1 = pixelLine(-vLine2.y - vLine2.x, vLine2.z, vLine2.w);
        float b2 = pixelLine(vLine2.y - vLine2.x, vLine2.z, vLine2.w);
        float alpha_miter = a2 * b2 - a1 * b1;
        float alpha_plane = clamp(vArc.z - vArc.x + 0.5, 0.0, 1.0);
        float d = length(vArc.xy);
        float circle_hor = max(min(vArc.w, d + 0.5) - max(-vArc.w, d - 0.5), 0.0);
        float circle_vert = min(vArc.w * 2.0, 1.0);
        float alpha_circle = circle_hor * circle_vert;
        alpha = min(alpha_miter, max(alpha_circle, alpha_plane));
    } else {
        float a1 = pixelLine(-vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        float a2 = pixelLine(vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        float b1 = pixelLine(-vLine2.y - vLine2.x, vLine2.z, vLine2.w);
        float b2 = pixelLine(vLine2.y - vLine2.x, vLine2.z, vLine2.w);
        alpha = a2 * b2 - a1 * b1;
        alpha *= clamp(vArc.z + 0.5, 0.0, 1.0);
    }
`}function Ml(o){return`
    vec4 texColor;
    float textureId = floor(vTextureId + 0.5);
    ${Tl(o)}

    gl_FragColor = vColor * texColor * alpha;
}
`}function Ll(o){let e="",t="";for(let r=0;r<o;r++){e+=`@group(1) @binding(${r*2}) var uTexture${r}: texture_2d<f32>;
`,e+=`@group(1) @binding(${r*2+1}) var uSampler${r}: sampler;
`;let n=r<o-1?`if textureIndex == ${r}u`:"",i=r>0?"else ":"";t+=`    ${i}${n} {
`,t+=`        texColor = textureSampleGrad(uTexture${r}, uSampler${r}, vTextureCoord, uvDx, uvDy);
`,t+=`    }
`}return{bindings:e,branches:t}}function Bl(o=!1){return`struct GlobalUniforms {
    uProjectionMatrix: mat3x3<f32>,
    uWorldTransformMatrix: mat3x3<f32>,
    uWorldColorAlpha: vec4<f32>,
    uResolution: vec2<f32>,
}

@group(0) @binding(0) var<uniform> globalUniforms: GlobalUniforms;

struct VSInput {
    @location(0) aPrev: vec2<f32>,
    @location(1) aPoint1: vec2<f32>,
    @location(2) aPoint2: vec2<f32>,
    @location(3) aNext: vec2<f32>,
    @location(4) aTravel: f32,
    @location(5) aVertexJoint: f32,
    @location(6) aLineWidth: f32,
    @location(7) aStylePacked: f32,
    @location(8) aColor: vec4<f32>,
    @location(9) aTextureIdAndRound: vec2<u32>,
${o?`    @location(10) aUvU: vec3<f32>,
    @location(11) aUvV: vec3<f32>,
`:""}}

struct VSOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) vLine1: vec4<f32>,
    @location(1) vLine2: vec4<f32>,
    @location(2) vArc: vec4<f32>,
    @location(3) vType: f32,
    @location(4) vColor: vec4<f32>,
    @location(5) vTextureCoord: vec2<f32>,
    @location(6) vTravel: vec2<f32>,
    @location(7) @interpolate(flat) vTextureId: u32,
}

const FILL: f32 = 1.0;
const BEVEL: f32 = 4.0;
const MITER: f32 = 8.0;
const ROUND: f32 = 12.0;
const JOINT_CAP_BUTT: f32 = 16.0;
const JOINT_CAP_SQUARE: f32 = 18.0;
const JOINT_CAP_ROUND: f32 = 20.0;
const FILL_EXPAND: f32 = 24.0;
const CAP_BUTT: f32 = 1.0;
const CAP_SQUARE: f32 = 2.0;
const CAP_ROUND: f32 = 3.0;
const MITER_LIMIT: f32 = 10.0;
`}function Ul(){return`struct LocalUniforms {
    uTransformMatrix: mat3x3<f32>,
    uColor: vec4<f32>,
    uRound: f32,
}

@group(2) @binding(0) var<uniform> localUniforms: LocalUniforms;
`}function Fl(){return`fn doBisect(norm: vec2<f32>, len: f32, norm2: vec2<f32>, len2: f32, dy: f32, inner: f32) -> vec2<f32> {
    var bisect = (norm + norm2) / 2.0;
    bisect = bisect / dot(norm, bisect);
    if (inner > 0.5) {
        if (len < len2) {
            if (abs(dy * (bisect.x * norm.y - bisect.y * norm.x)) > len) {
                return dy * norm;
            }
        } else {
            if (abs(dy * (bisect.x * norm2.y - bisect.y * norm2.x)) > len2) {
                return dy * norm;
            }
        }
    }
    return dy * bisect;
}

fn getScale(m: mat3x3<f32>, scaleMode: f32) -> f32 {
    if (scaleMode > 0.5) {
        let d = (m * vec3<f32>(1.0, 1.0, 0.0)).xy;
        return sqrt(dot(d, d) * 0.5);
    }
    return 1.0;
}
`}function Rl(o,e,t=!1){return`@vertex
fn mainVertex(input: VSInput) -> VSOutput {
    var output: VSOutput;
    let worldMatrix = ${o};

    let pointA = (worldMatrix * vec3<f32>(input.aPoint1, 1.0)).xy;
    let pointB = (worldMatrix * vec3<f32>(input.aPoint2, 1.0)).xy;

    let xBasis = pointB - pointA;
    let segLen = length(xBasis);
    let forward = xBasis / segLen;
    let norm = vec2<f32>(forward.y, -forward.x);

    var jointType = floor(input.aVertexJoint / 16.0);
    var vertexNum = input.aVertexJoint - jointType * 16.0;

    var capType = floor(jointType / 32.0);
    jointType = jointType - capType * 32.0;

    let scaleMode = floor(input.aStylePacked);
    let alignmentVal = input.aStylePacked - scaleMode;

    let renderGroupScale = getScale(worldMatrix, scaleMode);
    var lineWidth = input.aLineWidth * renderGroupScale * 0.5;
    let avgScale = renderGroupScale;
    var lineAlignment = 2.0 * alignmentVal - 1.0;
    // number of render target pixels per world unit, AA is computed in render target pixels
    let resolution = abs(globalUniforms.uProjectionMatrix[0][0]) * globalUniforms.uResolution.x * 0.5;
    let expand = 1.0 / resolution;

    output.vTextureId = input.aTextureIdAndRound.y;
    output.vTextureCoord = vec2<f32>(0.0);
    output.vLine1 = vec4<f32>(0.0, 10.0, 1.0, 0.0);
    output.vLine2 = vec4<f32>(0.0, 10.0, 1.0, 0.0);
    output.vArc = vec4<f32>(0.0);
    output.vType = 0.0;
    output.vTravel = vec2<f32>(0.0);

    var pos = vec2<f32>(0.0);

    if (capType == CAP_ROUND) {
        vertexNum += 4.0;
        jointType = JOINT_CAP_ROUND;
        capType = 0.0;
        lineAlignment = -lineAlignment;
    }

    if (jointType == FILL) {
        pos = pointA;
        output.vType = 0.0;
        output.vLine2 = vec4<f32>(-2.0, -2.0, -2.0, 0.0);
    } else if (jointType >= FILL_EXPAND && jointType < FILL_EXPAND + 7.5) {
        let flags = jointType - FILL_EXPAND;
        let flag3 = floor(flags / 4.0);
        let flag2 = floor((flags - flag3 * 4.0) / 2.0);
        let flag1 = flags - flag3 * 4.0 - flag2 * 2.0;

        let prev = (worldMatrix * vec3<f32>(input.aPrev, 1.0)).xy;

        if (vertexNum < 0.5) {
            pos = prev;
        } else if (vertexNum < 1.5) {
            pos = pointA;
        } else {
            pos = pointB;
        }
        let len2 = length(input.aNext);
        var bisect = (worldMatrix * vec3<f32>(input.aNext, 0.0)).xy;
        if (len2 > 0.01) {
            bisect = normalize(bisect) * len2;
        }

        var n1 = normalize(vec2<f32>(pointA.y - prev.y, -(pointA.x - prev.x)));
        var n2 = normalize(vec2<f32>(pointB.y - pointA.y, -(pointB.x - pointA.x)));
        var n3 = normalize(vec2<f32>(prev.y - pointB.y, -(prev.x - pointB.x)));

        if (n1.x * n2.y - n1.y * n2.x < 0.0) {
            n1 = -n1; n2 = -n2; n3 = -n3;
        }
        pos += bisect * expand;

        output.vLine1 = vec4<f32>(16.0, 16.0, 16.0, -1.0);
        if (flag1 > 0.5) { output.vLine1.x = -dot(pos - prev, n1); }
        if (flag2 > 0.5) { output.vLine1.y = -dot(pos - pointA, n2); }
        if (flag3 > 0.5) { output.vLine1.z = -dot(pos - pointB, n3); }
        output.vLine1 = vec4<f32>(output.vLine1.xyz * resolution, output.vLine1.w);
        output.vType = 2.0;
    } else if (jointType >= BEVEL) {
        var dy = lineWidth + expand;
        let shift = lineWidth * lineAlignment;
        var inner: f32 = 0.0;
        if (vertexNum >= 1.5) { dy = -dy; inner = 1.0; }

        var base: vec2<f32>;
        var nextPt: vec2<f32>;
        var flag: f32 = 0.0;
        var side2: f32 = 1.0;
        if (vertexNum < 0.5 || (vertexNum > 2.5 && vertexNum < 3.5)) {
            nextPt = (worldMatrix * vec3<f32>(input.aPrev, 1.0)).xy;
            base = pointA;
            flag = jointType - floor(jointType / 2.0) * 2.0;
            side2 = -1.0;
        } else {
            nextPt = (worldMatrix * vec3<f32>(input.aNext, 1.0)).xy;
            base = pointB;
            if (jointType >= MITER && jointType < MITER + 3.5) {
                flag = step(MITER + 1.5, jointType);
            }
        }
        let xBasis2 = nextPt - base;
        let len2 = length(xBasis2);
        var norm2 = vec2<f32>(xBasis2.y, -xBasis2.x) / len2;
        let D = norm.x * norm2.y - norm.y * norm2.x;
        if (D < 0.0) { inner = 1.0 - inner; }
        norm2 *= side2;
        let collinear = step(0.0, dot(norm, norm2));

        output.vType = 0.0;
        var dy2: f32 = -1000.0;

        if (abs(D) < 0.01 && collinear < 0.5) {
            if (jointType >= ROUND && jointType < ROUND + 1.5) {
                jointType = JOINT_CAP_ROUND;
            }
        }

        output.vLine1 = vec4<f32>(0.0, lineWidth, max(abs(norm.x), abs(norm.y)), min(abs(norm.x), abs(norm.y)));
        output.vLine2 = vec4<f32>(0.0, lineWidth, max(abs(norm2.x), abs(norm2.y)), min(abs(norm2.x), abs(norm2.y)));

        if (vertexNum < 3.5) {
            if (abs(D) < 0.01 && collinear < 0.5) {
                pos = (shift + dy) * norm;
            } else {
                if (flag < 0.5 && inner < 0.5) {
                    pos = (shift + dy) * norm;
                } else {
                    pos = doBisect(norm, segLen, norm2, len2, shift + dy, inner);
                }
            }
            output.vLine2 = vec4<f32>(output.vLine2.x, -1000.0, output.vLine2.z, output.vLine2.w);
            if (capType >= CAP_BUTT && capType < CAP_ROUND) {
                let extra = step(CAP_SQUARE, capType) * lineWidth;
                let back = -forward;
                if (vertexNum < 0.5 || vertexNum > 2.5) {
                    pos += back * (expand + extra);
                    dy2 = expand;
                } else {
                    dy2 = dot(pos + base - pointA, back) - extra;
                }
            }
            if (jointType >= JOINT_CAP_BUTT && jointType < JOINT_CAP_SQUARE + 0.5) {
                let extra = step(JOINT_CAP_SQUARE, jointType) * lineWidth;
                if (vertexNum < 0.5 || vertexNum > 2.5) {
                    output.vLine2 = vec4<f32>(output.vLine2.x, dot(pos + base - pointB, forward) - extra, output.vLine2.z, output.vLine2.w);
                } else {
                    pos += forward * (expand + extra);
                    output.vLine2 = vec4<f32>(output.vLine2.x, expand, output.vLine2.z, output.vLine2.w);
                    if (capType >= CAP_BUTT) {
                        dy2 -= expand + extra;
                    }
                }
            }
        } else if (jointType >= JOINT_CAP_ROUND && jointType < JOINT_CAP_ROUND + 1.5) {
            var baseShifted = base + shift * norm;
            if (inner > 0.5) { dy = -dy; inner = 0.0; }
            let d2 = abs(dy) * forward;
            if (vertexNum < 4.5) { dy = -dy; pos = dy * norm; }
            else if (vertexNum < 5.5) { pos = dy * norm; }
            else if (vertexNum < 6.5) { pos = dy * norm + d2; output.vArc = vec4<f32>(abs(dy), output.vArc.y, output.vArc.z, output.vArc.w); }
            else { dy = -dy; pos = dy * norm + d2; output.vArc = vec4<f32>(abs(dy), output.vArc.y, output.vArc.z, output.vArc.w); }
            output.vLine2 = vec4<f32>(0.0, lineWidth * 2.0 + 10.0, 1.0, 0.0);
            output.vArc = vec4<f32>(output.vArc.x, dy, 0.0, lineWidth);
            output.vType = 3.0;
            base = baseShifted;
        } else if (abs(D) < 0.01 && collinear < 0.5) {
            pos = dy * norm;
        } else {
            if (inner > 0.5) { dy = -dy; inner = 0.0; }
            let side = sign(dy);
            let norm3 = normalize(norm + norm2);

            if (jointType >= MITER && jointType < MITER + 3.5) {
                let farVertex = doBisect(norm, segLen, norm2, len2, shift + dy, 0.0);
                if (length(farVertex) > abs(shift + dy) * MITER_LIMIT) {
                    jointType = BEVEL;
                }
            }

            if (vertexNum < 4.5) {
                pos = doBisect(norm, segLen, norm2, len2, shift - dy, 1.0);
            } else if (vertexNum < 5.5) {
                pos = (shift + dy) * norm;
            } else if (vertexNum > 7.5) {
                pos = (shift + dy) * norm2;
            } else {
                if (jointType >= ROUND && jointType < ROUND + 1.5) {
                    pos = doBisect(norm, segLen, norm2, len2, shift + dy, 0.0);
                    let dd = abs(shift + dy);
                    if (length(pos) > abs(shift + dy) * 1.5) {
                        if (vertexNum < 6.5) {
                            pos = vec2<f32>((shift + dy) * norm.x - dd * norm.y, (shift + dy) * norm.y + dd * norm.x);
                        } else {
                            pos = vec2<f32>((shift + dy) * norm2.x + dd * norm2.y, (shift + dy) * norm2.y - dd * norm2.x);
                        }
                    }
                } else if (jointType >= MITER && jointType < MITER + 3.5) {
                    pos = doBisect(norm, segLen, norm2, len2, shift + dy, 0.0);
                } else if (jointType >= BEVEL && jointType < BEVEL + 1.5) {
                    let dd = side / resolution;
                    if (vertexNum < 6.5) {
                        pos = (shift + dy) * norm + dd * norm3;
                    } else {
                        pos = (shift + dy) * norm2 + dd * norm3;
                    }
                }
            }

            if (jointType >= ROUND && jointType < ROUND + 1.5) {
                output.vArc = vec4<f32>(side * dot(pos, norm3), pos.x * norm3.y - pos.y * norm3.x, dot(norm, norm3) * (lineWidth + side * shift), lineWidth + side * shift);
                output.vType = 3.0;
            } else if (jointType >= MITER && jointType < MITER + 3.5) {
                output.vType = 1.0;
            } else if (jointType >= BEVEL && jointType < BEVEL + 1.5) {
                output.vType = 4.0;
                output.vArc = vec4<f32>(output.vArc.x, output.vArc.y, dot(norm, norm3) * (lineWidth + side * shift) - side * dot(pos, norm3), output.vArc.w);
            }

            dy = side * (dot(pos, norm) - shift);
            dy2 = side * (dot(pos, norm2) - shift);
        }

        pos += base;
        output.vLine1 = vec4<f32>(dy * resolution, output.vLine1.y * resolution, output.vLine1.z, output.vLine1.w);
        output.vLine2 = vec4<f32>(dy2 * resolution, output.vLine2.y * resolution, output.vLine2.z, output.vLine2.w);
        output.vArc = output.vArc * resolution;
        output.vTravel = vec2<f32>(input.aTravel * avgScale + dot(pos - pointA, vec2<f32>(-norm.y, norm.x)), avgScale);
    }

${t?Gl():""}
    output.position = vec4<f32>((globalUniforms.uProjectionMatrix * vec3<f32>(pos, 1.0)).xy, 0.0, 1.0);
    // the uniform color is premultiplied, only the vertex color has to be
    output.vColor = vec4<f32>(input.aColor.rgb * input.aColor.a, input.aColor.a) * ${e};

    return output;
}
`}function Gl(){return`
    let rel = pos - worldMatrix[2].xy;
    let det = worldMatrix[0][0] * worldMatrix[1][1] - worldMatrix[1][0] * worldMatrix[0][1];
    let local = vec3<f32>(
        (worldMatrix[1][1] * rel.x - worldMatrix[1][0] * rel.y) / det,
        (worldMatrix[0][0] * rel.y - worldMatrix[0][1] * rel.x) / det,
        1.0);
    output.vTextureCoord = vec2<f32>(dot(input.aUvU, local), dot(input.aUvV, local));
`}function El(){return`fn pixelLine(x: f32, A: f32, B: f32) -> f32 {
    return clamp(x + 0.5, 0.0, 1.0);
}
`}function Ol(){return`@fragment
fn mainFragment(input: VSOutput) -> @location(0) vec4<f32> {
    var alpha: f32 = 1.0;
    let vLine1 = input.vLine1;
    let vLine2 = input.vLine2;
    let vArc = input.vArc;
`}function Il(){return`
    if (input.vType < 0.5) {
        let left = pixelLine(-vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        let right = pixelLine(vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        let near = vLine2.x - 0.5;
        let far = min(vLine2.x + 0.5, 0.0);
        let top = vLine2.y - 0.5;
        let bottom = min(vLine2.y + 0.5, 0.0);
        alpha = (right - left) * max(bottom - top, 0.0) * max(far - near, 0.0);
    } else if (input.vType < 1.5) {
        let a1 = pixelLine(-vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        let a2 = pixelLine(vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        let b1 = pixelLine(-vLine2.y - vLine2.x, vLine2.z, vLine2.w);
        let b2 = pixelLine(vLine2.y - vLine2.x, vLine2.z, vLine2.w);
        alpha = a2 * b2 - a1 * b1;
    } else if (input.vType < 2.5) {
        alpha *= max(min(vLine1.x + 0.5, 1.0), 0.0);
        alpha *= max(min(vLine1.y + 0.5, 1.0), 0.0);
        alpha *= max(min(vLine1.z + 0.5, 1.0), 0.0);
    } else if (input.vType < 3.5) {
        let a1 = pixelLine(-vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        let a2 = pixelLine(vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        let b1 = pixelLine(-vLine2.y - vLine2.x, vLine2.z, vLine2.w);
        let b2 = pixelLine(vLine2.y - vLine2.x, vLine2.z, vLine2.w);
        let alpha_miter = a2 * b2 - a1 * b1;
        let alpha_plane = clamp(vArc.z - vArc.x + 0.5, 0.0, 1.0);
        let d = length(vArc.xy);
        let circle_hor = max(min(vArc.w, d + 0.5) - max(-vArc.w, d - 0.5), 0.0);
        let circle_vert = min(vArc.w * 2.0, 1.0);
        let alpha_circle = circle_hor * circle_vert;
        alpha = min(alpha_miter, max(alpha_circle, alpha_plane));
    } else {
        let a1 = pixelLine(-vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        let a2 = pixelLine(vLine1.y - vLine1.x, vLine1.z, vLine1.w);
        let b1 = pixelLine(-vLine2.y - vLine2.x, vLine2.z, vLine2.w);
        let b2 = pixelLine(vLine2.y - vLine2.x, vLine2.z, vLine2.w);
        alpha = a2 * b2 - a1 * b1;
        alpha *= clamp(vArc.z + 0.5, 0.0, 1.0);
    }
`}function kl(o){return`    var texColor: vec4<f32> = vec4<f32>(1.0);
    let textureIndex = input.vTextureId;
    let vTextureCoord = input.vTextureCoord;
    let uvDx = dpdx(vTextureCoord);
    let uvDy = dpdy(vTextureCoord);
${o}

    return input.vColor * texColor * alpha;
}
`}function As(o){let{maxTextures:e,localUniforms:t=!1,textured:r=!1,fragmentHeader:n="",fragmentAlpha:i=""}=o,a=`${Al(e,n)}${Cl()}
void main(void){
    float alpha = 1.0;
${Pl()}${i}${Ml(e)}`;return{vertex:Sl(t,r),fragment:a}}function Cs(o){let{maxTextures:e,localUniforms:t=!1,textured:r=!1,fragmentHeader:n="",fragmentAlpha:i=""}=o,{bindings:a,branches:s}=Ll(e),l=t?"globalUniforms.uWorldTransformMatrix * localUniforms.uTransformMatrix":"globalUniforms.uWorldTransformMatrix",u=t?"localUniforms.uColor * globalUniforms.uWorldColorAlpha":"globalUniforms.uWorldColorAlpha";return`
${Bl(r)}${t?Ul():""}${n}${a}
${Fl()}${Rl(l,u,r)}${El()}${Ol()}${Il()}${i}${kl(s)}`}function bt(o){return ue.from({...As(o),name:o.name})}function vt(o){let e=Cs(o);return fe.from({vertex:{source:e,entryPoint:"mainVertex"},fragment:{source:e,entryPoint:"mainFragment"},name:o.name})}var Qr=class extends ie{constructor(e,t=!1){let r={maxTextures:e,textured:t,name:t?"smooth-batch-textured":"smooth-batch"};super({glProgram:bt(r),gpuProgram:vt(r),resources:{batchSamplers:De(e)}}),this.maxTextures=e}};var Dl=`
    float dd = uDash * vTravel.y;
    if (dd > 0.0) {
        float gg = uGap * vTravel.y;
        if (gg > 0.0) {
            float t = mod(vTravel.x, dd + gg);
            alpha *= mix(
                min(0.5 * dd + 0.5 - abs(t - 0.5 * dd), 1.0),
                max(abs(t - 0.5 * gg - dd) - 0.5 * gg + 0.5, 0.0),
                step(dd, t)
            );
        }
    } else {
        alpha = 0.0;
    }
`,Nl=`
struct DashUniforms {
    uDash: f32,
    uGap: f32,
}

@group(3) @binding(0) var<uniform> dashUniforms: DashUniforms;
`,zl=`
    let dd = dashUniforms.uDash * input.vTravel.y;
    if (dd > 0.0) {
        let gg = dashUniforms.uGap * input.vTravel.y;
        if (gg > 0.0) {
            let t = input.vTravel.x % (dd + gg);
            alpha *= mix(
                min(0.5 * dd + 0.5 - abs(t - 0.5 * dd), 1.0),
                max(abs(t - 0.5 * gg - dd) - 0.5 * gg + 0.5, 0.0),
                step(dd, t)
            );
        }
    } else {
        alpha = 0.0;
    }
`,an=class extends ie{constructor(e){let{dash:t=8,gap:r=5,maxTextures:n=1}=e??{},i=new Z({uTransformMatrix:{value:new I,type:"mat3x3<f32>"},uColor:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uRound:{value:0,type:"f32"}}),a=new Z({uDash:{value:t,type:"f32"},uGap:{value:r,type:"f32"}});super({glProgram:bt({name:"smooth-dash",maxTextures:n,localUniforms:!0,fragmentHeader:`uniform float uDash;
uniform float uGap;
`,fragmentAlpha:Dl}),gpuProgram:vt({name:"smooth-dash",maxTextures:n,localUniforms:!0,fragmentHeader:Nl,fragmentAlpha:zl}),resources:{localUniforms:i,dashUniforms:a,batchSamplers:De(n)}}),this._dashUniforms=a}get dash(){return this._dashUniforms.uniforms.uDash}set dash(e){this._dashUniforms.uniforms.uDash=e}get gap(){return this._dashUniforms.uniforms.uGap}set gap(e){this._dashUniforms.uniforms.uGap=e}};var Qt=class{constructor(e){this.renderer=e}validateRenderable(e){return this.renderer.renderPipes.graphics.validateRenderable(e)}addRenderable(e,t){this.renderer.renderPipes.graphics.addRenderable(e,t)}updateRenderable(e){this.renderer.renderPipes.graphics.updateRenderable(e)}execute(e){this.renderer.renderPipes.graphics.execute(e)}destroy(){this.renderer=null}};Qt.extension={type:[g.CanvasPipes],name:"smoothGraphics"};var Zt=class extends fi{contextChange(e){let t=new Z({uColor:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uTransformMatrix:{value:new I,type:"mat3x3<f32>"},uRound:{value:0,type:"f32"}}),r=e.limits.maxBatchableTextures,n=De(r);this.shader=new ie({glProgram:bt({name:"smooth-local",maxTextures:r,localUniforms:!0}),resources:{localUniforms:t,batchSamplers:n}}),this._texturedShader=new ie({glProgram:bt({name:"smooth-local-textured",maxTextures:r,localUniforms:!0,textured:!0}),resources:{localUniforms:t,batchSamplers:n}})}_getRenderData(e,t){return e.smoothGraphicsContext.getContextRenderData(t)}_getShader(e){return e.textured?this._texturedShader:this.shader}destroy(){this._texturedShader.destroy(),this._texturedShader=null,this.shader.destroy(),this.shader=null}};Zt.extension={type:[g.WebGLPipesAdaptor],name:"smoothGraphics"};var er=class extends si{contextChange(e){let t=new Z({uTransformMatrix:{value:new I,type:"mat3x3<f32>"},uColor:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uRound:{value:0,type:"f32"}}),r=this._maxTextures=e.limits.maxBatchableTextures;this.shader=new ie({gpuProgram:vt({name:"smooth-local",maxTextures:r,localUniforms:!0}),resources:{localUniforms:t}}),this._texturedShader=new ie({gpuProgram:vt({name:"smooth-local-textured",maxTextures:r,localUniforms:!0,textured:!0}),resources:{localUniforms:t}})}_getRenderData(e,t){return e.smoothGraphicsContext.getContextRenderData(t)}_getShader(e){return e.textured?this._texturedShader:this.shader}destroy(){this._texturedShader.destroy(),this._texturedShader=null,super.destroy()}};er.extension={type:[g.WebGPUPipesAdaptor],name:"smoothGraphics"};var T=(o=>(o[o.NONE=0]="NONE",o[o.FILL=1]="FILL",o[o.JOINT_BEVEL=4]="JOINT_BEVEL",o[o.JOINT_MITER=8]="JOINT_MITER",o[o.JOINT_ROUND=12]="JOINT_ROUND",o[o.JOINT_CAP_BUTT=16]="JOINT_CAP_BUTT",o[o.JOINT_CAP_SQUARE=18]="JOINT_CAP_SQUARE",o[o.JOINT_CAP_ROUND=20]="JOINT_CAP_ROUND",o[o.FILL_EXPAND=24]="FILL_EXPAND",o[o.CAP_BUTT=32]="CAP_BUTT",o[o.CAP_SQUARE=64]="CAP_SQUARE",o[o.CAP_ROUND=96]="CAP_ROUND",o[o.CAP_BUTT2=128]="CAP_BUTT2",o))(T||{}),Qe={TRIANGLE:0,FRINGE_1:256,FRINGE_2:512};var Wl=new Float32Array(1),Vl=new Uint32Array(1),Zr=class extends Me{constructor(e=!1){let t=e?20:14,r=new Te({data:Wl,label:"attribute-smooth-batch-buffer",usage:oe.VERTEX|oe.COPY_DST,shrinkToFit:!1}),n=new Te({data:Vl,label:"index-smooth-batch-buffer",usage:oe.INDEX|oe.COPY_DST,shrinkToFit:!1}),i=t*4;super({attributes:{aPrev:{buffer:r,format:"float32x2",stride:i,offset:0},aPoint1:{buffer:r,format:"float32x2",stride:i,offset:8},aPoint2:{buffer:r,format:"float32x2",stride:i,offset:16},aNext:{buffer:r,format:"float32x2",stride:i,offset:24},aTravel:{buffer:r,format:"float32",stride:i,offset:32},aVertexJoint:{buffer:r,format:"float32",stride:i,offset:36},aLineWidth:{buffer:r,format:"float32",stride:i,offset:40},aStylePacked:{buffer:r,format:"float32",stride:i,offset:44},aColor:{buffer:r,format:"unorm8x4",stride:i,offset:48},aTextureIdAndRound:{buffer:r,format:"uint16x2",stride:i,offset:52},...e?{aUvU:{buffer:r,format:"float32x3",stride:i,offset:56},aUvV:{buffer:r,format:"float32x3",stride:i,offset:68}}:{}},indexBuffer:n})}};var Ps={plain:null,textured:null},$l=10,Ms=class Ls extends ui{constructor(e){super(e),this.geometry=new Zr(this.textured),this.name=Ls.extension.name,this.vertexSize=this.textured?20:14,this.shader=this._getSharedShader(e?.maxTextures??ci())}get textured(){return!1}packAttributes(e,t,r,n,i){let a=e,s=a.transform,l=s.a,u=s.b,f=s.c,c=s.d,d=s.tx,m=s.ty,b=a.geometryData.vertices,x=a.attributeOffset,p=a.attributeSize,v=a.pixelLine?1:Math.sqrt(Math.abs(l*c-u*f)),h=a.lineWidth*v,y=(a.pixelLine?0:1)+Math.max(0,Math.min(a.alignment,.999)),w=a.color,_=i<<16|a.roundPixels&65535,S=this.textured,A=0,P=0,C=0,X=0,H=0,te=0;if(S&&a.uvMatrix){let G=a.uvMatrix,M=l*c-u*f,F=c/M,N=-u/M,V=-f/M,k=l/M,U=(f*m-c*d)/M,$=(u*d-l*m)/M;A=G.a*F+G.c*N,P=G.b*F+G.d*N,C=G.a*V+G.c*k,X=G.b*V+G.d*k,H=G.a*U+G.c*$+G.tx,te=G.b*U+G.d*$+G.ty}for(let G=0;G<p;G++){let M=(x+G)*$l,F=b[M],N=b[M+1];t[n]=l*F+f*N+d,t[n+1]=u*F+c*N+m;let V=b[M+2],k=b[M+3];t[n+2]=l*V+f*k+d,t[n+3]=u*V+c*k+m;let U=b[M+4],$=b[M+5];t[n+4]=l*U+f*$+d,t[n+5]=u*U+c*$+m;let q=b[M+6],z=b[M+7];if((Math.floor(b[M+9]/16)&31)>=T.FILL_EXPAND){let j=l*q+f*z,se=u*q+c*z,le=Math.sqrt(j*j+se*se),ae=le>0?Math.sqrt(q*q+z*z)/le:0;t[n+6]=j*ae,t[n+7]=se*ae}else t[n+6]=l*q+f*z+d,t[n+7]=u*q+c*z+m;t[n+8]=b[M+8]*v,t[n+9]=b[M+9],t[n+10]=h,t[n+11]=y,r[n+12]=w,r[n+13]=_,S?(t[n+14]=A,t[n+15]=C,t[n+16]=H,t[n+17]=P,t[n+18]=X,t[n+19]=te,n+=20):n+=14}}packQuadAttributes(e,t,r,n,i){}_updateMaxTextures(e){this.shader.maxTextures!==e&&(this.shader=this._getSharedShader(e))}_getSharedShader(e){let t=this.textured?"textured":"plain",r=Ps[t];return(!r||r.maxTextures!==e)&&(r=Ps[t]=new Qr(e,this.textured)),r}destroy(){this.shader=null,super.destroy()}};Ms.extension={type:[g.Batcher],name:"smooth"};var tr=Ms,Bs=class Us extends tr{constructor(){super(...arguments),this.name=Us.extension.name}get textured(){return!0}};Bs.extension={type:[g.Batcher],name:"smoothTextured"};var eo=Bs;var yt=class extends di{constructor(){super(...arguments),this.batcherName="smooth",this.lineWidth=0,this.alignment=.5,this.pixelLine=!1,this.uvMatrix=null}get uvs(){return this.geometryData.vertices}get positions(){return this.geometryData.vertices}get indices(){return this.geometryData.indices}copyTo(e){e.indexOffset=this.indexOffset,e.indexSize=this.indexSize,e.attributeOffset=this.attributeOffset,e.attributeSize=this.attributeSize,e.baseColor=this.baseColor,e.alpha=this.alpha,e.texture=this.texture,e.geometryData=this.geometryData,e.topology=this.topology,e.lineWidth=this.lineWidth,e.alignment=this.alignment,e.pixelLine=this.pixelLine,e.uvMatrix=this.uvMatrix,e.batcherName=this.batcherName}destroy(){super.destroy(),this.geometryData=null,this.uvMatrix=null}};var to=class{constructor(){this.verts=[],this.joints=[],this.vertexSize=0,this.indexSize=0}clear(){this.verts.length=0,this.joints.length=0,this.vertexSize=0,this.indexSize=0}destroy(){this.verts.length=0,this.joints.length=0}};var Y=[];for(let o=0;o<256;o++)Y.push(0);Y[T.FILL]=1;for(let o=0;o<8;o++)Y[T.FILL_EXPAND+o]=3;Y[T.JOINT_BEVEL]=9;Y[T.JOINT_BEVEL+1]=9;Y[T.JOINT_BEVEL+2]=9;Y[T.JOINT_BEVEL+3]=9;Y[T.JOINT_ROUND]=9;Y[T.JOINT_ROUND+1]=9;Y[T.JOINT_ROUND+2]=9;Y[T.JOINT_ROUND+3]=9;Y[T.JOINT_MITER]=9;Y[T.JOINT_MITER+1]=9;Y[T.JOINT_MITER+2]=4;Y[T.JOINT_MITER+3]=4;Y[T.JOINT_CAP_BUTT]=4;Y[T.JOINT_CAP_BUTT+1]=4;Y[T.JOINT_CAP_SQUARE]=4;Y[T.JOINT_CAP_SQUARE+1]=4;Y[T.JOINT_CAP_ROUND]=9;Y[T.JOINT_CAP_ROUND+1]=9;Y[T.CAP_ROUND]=4;var no=[];no[Qe.TRIANGLE>>8]=[0,1,2];no[Qe.FRINGE_1>>8]=[1,2,2];no[Qe.FRINGE_2>>8]=[1,2,1];var ro=10,oo=class{updateBufferSize(e,t,r,n){let{joints:i}=n,a=!1,s=0,l=0;for(let u=e;u<e+t;u++){let f=i[u]&-32,c=i[u]&31;if(c===T.FILL){a=!0,s++;continue}if(c>=T.FILL_EXPAND){s+=3,l+=3;continue}let d=Y[c]+Y[f];d>=4&&(s+=d,l+=6+3*Math.max(d-6,0))}a&&(l+=r),n.vertexSize+=s,n.indexSize+=l}packInterleavedGeometry(e,t,r,n,i,a,s,l){let{joints:u,verts:f}=n,c=s,d=l,m=s/ro,b=!1,x=0;for(let p=e;p<e+t;p++){let v=u[p],h=u[p]&-32,y=u[p]&31;if(y===T.FILL){b=!0;let M=f[p*2],F=f[p*2+1];i[c]=M,i[c+1]=F,i[c+2]=M,i[c+3]=F,i[c+4]=M,i[c+5]=F,i[c+6]=M,i[c+7]=F,i[c+8]=x,i[c+9]=16*y,c+=ro;continue}if(y>=T.FILL_EXPAND){let M=f[p*2],F=f[p*2+1],N=f[p*2+2],V=f[p*2+3],k=f[p*2+4],U=f[p*2+5],$=p+3,q=no[v>>8];for(let z=0;z<3;z++)i[c]=M,i[c+1]=F,i[c+2]=N,i[c+3]=V,i[c+4]=k,i[c+5]=U,i[c+6]=f[($+z)*2],i[c+7]=f[($+z)*2+1],i[c+8]=x,i[c+9]=16*y+q[z],c+=ro;a[d]=m,a[d+1]=m+1,a[d+2]=m+2,d+=3,m+=3;continue}let w=Y[y]+Y[h];if(w===0)continue;let _=f[p*2],S=f[p*2+1],A=f[p*2+2],P=f[p*2+3],C=f[p*2-2],X=f[p*2-1],H=Math.sqrt((A-_)*(A-_)+(P-S)*(P-S));Y[y]===0&&(x-=H);let te,G;(y&-3)!==T.JOINT_CAP_BUTT?(te=f[p*2+4],G=f[p*2+5]):(te=_,G=S);for(let M=0;M<w;M++)i[c]=C,i[c+1]=X,i[c+2]=_,i[c+3]=S,i[c+4]=A,i[c+5]=P,i[c+6]=te,i[c+7]=G,i[c+8]=x,i[c+9]=16*v+M,c+=ro;x+=H,a[d]=m,a[d+1]=m+1,a[d+2]=m+2,a[d+3]=m,a[d+4]=m+2,a[d+5]=m+3,d+=6;for(let M=5;M+1<w;M++)a[d]=m+4,a[d+1]=m+M,a[d+2]=m+M+1,d+=3;m+=w}if(b){for(let p=0;p<r.length;p++)a[d+p]=r[p]+m;d+=r.length}return[c,d]}};function Fs(o,e,t,r,n,i){if(!(t>=0&&r>=0&&n>=0&&i>=0))return[];let a=Math.ceil(2.3*Math.sqrt(t+r)),s=a*8+(n?4:0)+(i?4:0),l=new Array(s);if(s===0)return l;if(a===0)return l.length=8,l[0]=l[6]=o+n,l[1]=l[3]=e+i,l[2]=l[4]=o-n,l[5]=l[7]=e-i,l;let u=0,f=a*4+(n?2:0)+2,c=f,d=s;{let m=n+t,b=i,x=o+m,p=o-m,v=e+b;if(l[u++]=x,l[u++]=v,l[--f]=v,l[--f]=p,i){let h=e-b;l[c++]=p,l[c++]=h,l[--d]=h,l[--d]=x}}for(let m=1;m<a;m++){let b=Math.PI/2*(m/a),x=n+Math.cos(b)*t,p=i+Math.sin(b)*r,v=o+x,h=o-x,y=e+p,w=e-p;l[u++]=v,l[u++]=y,l[--f]=y,l[--f]=h,l[c++]=h,l[c++]=w,l[--d]=w,l[--d]=v}{let m=n,b=i+r,x=o+m,p=o-m,v=e+b,h=e-b;l[u++]=x,l[u++]=v,l[--d]=h,l[--d]=x,n&&(l[u++]=p,l[u++]=v,l[--d]=h,l[--d]=p)}return l}function jl(o){for(let e=0,t=o.length-2;e<t;e+=2,t-=2){let r=o[e],n=o[e+1];o[e]=o[t],o[e+1]=o[t+1],o[t]=r,o[t+1]=n}}function io(o,e,t,r,n){let{verts:i,joints:a}=n;if(t.length===0)return[];if(nt(t)>0&&jl(t),!r){let x=[],p=1,v=0;i.push(o,e),a.push(T.FILL),i.push(t[0],t[1]),a.push(T.FILL);for(let h=2;h<t.length;h+=2)i.push(t[h],t[h+1]),a.push(T.FILL),x.push(p++,v,p);return x.push(v+1,v,p),x}let s=t.length,l=t[s-2],u=t[s-1],f=u-t[s-3],c=t[s-4]-l,d=Math.sqrt(f*f+c*c);f/=d,c/=d;let m,b;for(let x=0;x<s;x+=2){let p=t[x],v=t[x+1],h=v-u,y=l-p,w=Math.sqrt(h*h+y*y);h/=w,y/=w;let _=f+h,S=c+y,A=h*_+y*S;_/=A,S/=A,x>0?i.push(_,S):(m=_,b=S),i.push(o,e),i.push(l,u),i.push(p,v),i.push(0,0),i.push(_,S),a.push(T.FILL_EXPAND+2),a.push(T.NONE),a.push(T.NONE),a.push(T.NONE),a.push(T.NONE),a.push(T.NONE),l=p,u=v,f=h,c=y}return i.push(m,b),[]}function Rs(o,e){let{verts:t,joints:r}=e,n=o.length===8?T.JOINT_MITER:T.JOINT_MITER+3,i=o.length;if(i!==0){t.push(o[i-2],o[i-1]),r.push(T.NONE);for(let a=0;a<i;a+=2)t.push(o[a],o[a+1]),r.push(n);t.push(o[0],o[1]),r.push(T.NONE),t.push(o[2],o[3]),r.push(T.NONE)}}var Xl=[],Hl=[],Yl=[],Kl=[],ln=3;function Gs(o){let e=0;for(let t=0;t<o.length;t+=2){let r=o[t],n=o[t+1];e>0&&Math.abs(r-o[e-2])<1e-4&&Math.abs(n-o[e-1])<1e-4||(o[e++]=r,o[e++]=n)}for(;e>2&&Math.abs(o[0]-o[e-2])<1e-4&&Math.abs(o[1]-o[e-1])<1e-4;)e-=2;return o.length=e,o}function ql(o){let e=o.length/2,t=0;for(let r=0;r<e;r++){let n=(r+1)%e*2,i=(r+2)%e*2,a=(o[n]-o[r*2])*(o[i+1]-o[n+1])-(o[n+1]-o[r*2+1])*(o[i]-o[n]);if(!(Math.abs(a)<1e-4)){if(t===0)t=Math.sign(a);else if(t!==Math.sign(a))return!1}}return!0}function Es(o,e=!1){let t=o.length;if(t<6)return;let r=nt(o);if(!e&&r===1||e&&r===-1){let i=t/2;for(let a=i+i%2;a<t;a+=2){let s=t-a-2,l=t-a-1;[o[s],o[a]]=[o[a],o[s]],[o[l],o[a+1]]=[o[a+1],o[l]]}}}function so(o,e,t,r){let{verts:n,joints:i}=r,a=1e-4;if(Gs(o),e=e.map(p=>Gs(p)).filter(p=>p.length>=6),o.length<6)return[];if(t&&e.length===0&&ql(o)){let p=0,v=0;for(let h=0;h<o.length;h+=2)p+=o[h],v+=o[h+1];return io(p*2/o.length,v*2/o.length,o,!0,r)}let s=o,l=[];Es(o,!1);for(let p=0;p<e.length;p++){let v=e[p];Es(v,!0),l.push(s.length/2),s=s.concat(v)}let u=Zn(s,l,2);if(!u||u.length===0)return[];if(!t){for(let p=0;p<s.length;p+=2)n.push(s[p],s[p+1]),i.push(T.FILL);return u}let f=s.length>>1,c=Xl;c.length=f*2;let d=0;for(let p=0;p<=l.length;p++){let v=o.length/2;p>0&&(v=p<l.length?l[p]:f),c[d*2]=v-1,c[(v-1)*2+1]=d;for(let h=d;h+1<v;h++)c[h*2+1]=h+1,c[h*2+2]=h;d=v}let m=Hl;m.length=f,m.fill(-1);for(let p=0;p<u.length;p+=3)for(let v=0;v<3;v++){let h=u[p+v],y=u[p+(v+1)%3],w=u[p+(v+2)%3];c[h*2+1]===y?m[h]=w:c[y*2+1]===h&&(m[y]=w)}let b=Yl;b.length=f*2;for(let p=0;p<f;p++){let v=c[p*2+1],h=s[v*2]-s[p*2],y=s[v*2+1]-s[p*2+1],w=Math.sqrt(h*h+y*y),_=0,S=0;if(m[p]>=0&&w>a){_=y/w,S=-h/w;let A=m[p];_*(s[A*2]-s[p*2])+S*(s[A*2+1]-s[p*2+1])>0&&(_=-_,S=-S)}b[p*2]=_,b[p*2+1]=S}let x=Kl;x.length=f*2;for(let p=0;p<f;p++){let v=c[p*2],h=b[v*2],y=b[v*2+1],w=b[p*2],_=b[p*2+1];h===0&&y===0?(h=w,y=_):w===0&&_===0&&(w=h,_=y);let S=h+w,A=y+_,P=S*h+A*y;P<a?(S=h,A=y):(S/=P,A/=P);let C=Math.sqrt(S*S+A*A);C>ln&&(S*=ln/C,A*=ln/C),x[p*2]=S,x[p*2+1]=A}for(let p=0;p<u.length;p+=3){i.push(T.FILL_EXPAND,T.NONE,T.NONE,T.NONE,T.NONE,T.NONE);for(let v=0;v<3;v++){let h=u[p+v];n.push(s[h*2],s[h*2+1])}for(let v=0;v<3;v++){let h=u[p+v];n.push(-x[h*2],-x[h*2+1])}}for(let p=0;p<f;p++){let v=m[p];if(v<0||b[p*2]===0&&b[p*2+1]===0)continue;let h=c[p*2+1],y=s[p*2],w=s[p*2+1],_=s[h*2],S=s[h*2+1],A=s[v*2],P=s[v*2+1];i.push(T.FILL_EXPAND+2+Qe.FRINGE_1,T.NONE,T.NONE,T.NONE,T.NONE,T.NONE),n.push(A,P,y,w,_,S,-x[p*2],-x[p*2+1],-x[h*2],-x[h*2+1],x[h*2],x[h*2+1]),i.push(T.FILL_EXPAND+2+Qe.FRINGE_2,T.NONE,T.NONE,T.NONE,T.NONE,T.NONE),n.push(A,P,y,w,_,S,-x[p*2],-x[p*2+1],x[h*2],x[h*2+1],x[p*2],x[p*2+1])}return[]}function Jl(o){switch(o){case"square":return T.CAP_SQUARE;case"round":return T.CAP_ROUND;default:return T.CAP_BUTT}}function Ql(o){switch(o){case"bevel":return T.JOINT_BEVEL;case"round":return T.JOINT_ROUND;default:return T.JOINT_MITER}}function Os(o,e,t,r,n){let i=o.length;if(i<=2)return;let{verts:a,joints:s}=n,l=Ql(t),u=Jl(r),f=0,c,d;e?(c=o[i-2],d=o[i-1],s.push(T.NONE)):(c=o[2],d=o[3],u===T.CAP_ROUND?(a.push(o[0],o[1]),s.push(T.NONE),s.push(T.CAP_ROUND),f=0):(f=u,s.push(T.NONE))),a.push(c,d);for(let m=0;m<i;m+=2){let b=o[m],x=o[m+1],p=l;m+2>=i?e||(p=T.NONE):m+4>=i&&(e||(u===T.CAP_ROUND?p=T.JOINT_CAP_ROUND:u===T.CAP_BUTT?p=T.JOINT_CAP_BUTT:u===T.CAP_SQUARE&&(p=T.JOINT_CAP_SQUARE))),p+=f,f=0,a.push(b,x),s.push(p)}e?(a.push(o[0],o[1]),s.push(T.NONE),a.push(o[2],o[3]),s.push(T.NONE)):(a.push(o[i-4],o[i-3]),s.push(T.NONE))}var Is=new oo,Zl=new I,Ds=new to;function ec(o){return o==="circle"||o==="ellipse"||o==="roundedRectangle"}function tc(o){if(o instanceof Bo)return[o.x,o.y,o.radius,o.radius,0,0];if(o instanceof Uo)return[o.x,o.y,o.halfWidth,o.halfHeight,0,0];let e=o,t=e.width/2,r=e.height/2,n=Math.max(0,Math.min(e.radius,Math.min(t,r)));return[e.x+t,e.y+r,n,n,t-n,r-n]}function Ns(o,e){e.length=0;for(let t=0;t<o.instructions.length;t++){let r=o.instructions[t];if(r.action==="texture"){rc(r.data,e);continue}if(r.action!=="fill"&&r.action!=="stroke")continue;let n=r.action==="stroke",i=r.data.path.shapePath,a=r.data.style,s=r.data.hole;n&&s&&ks(s.shapePath.shapePrimitives,a,!0,null,e),ks(i.shapePrimitives,a,n,s?.shapePath.shapePrimitives,e)}}function ks(o,e,t,r,n){let i=Ds;o.forEach(({shape:a,transform:s},l)=>{let u=!t&&r&&l===o.length-1?oc(r):null,f=ec(a.type);i.clear();let c,d=[];if(f){let[b,x,p,v,h,y]=tc(a);if(c=Fs(b,x,p,v,h,y),s&&Ft(c,s),t)Rs(c,i);else{let w=s?s.a*b+s.c*x+s.tx:b,_=s?s.b*b+s.d*x+s.ty:x;d=u?so(c,u,!0,i):io(w,_,c,!0,i)}}else{c=[];let b=Ro[a.type];if(!b||!b.build(a,c))return;if(s&&Ft(c,s),!t)d=so(c,u??[],!0,i);else{let x=e,p=a.closePath??!0,v=1e-4,h=[c[0],c[1]];for(let _=2;_<c.length;_+=2){let S=c[_-2],A=c[_-1],P=c[_],C=c[_+1];(Math.abs(S-P)>=v||Math.abs(A-C)>=v)&&h.push(P,C)}if(h.length<=2)return;let y=[h[0],h[1]],w=v*v;for(let _=2;_+2<h.length;_+=2){let S=h[_-2]-h[_],A=h[_-1]-h[_+1],P=h[_+2]-h[_],C=h[_+3]-h[_+1];Math.abs(P*A-C*S)<w&&S*P+A*C<-w||y.push(h[_],h[_+1])}if(y.push(h[h.length-2],h[h.length-1]),y.length<=2)return;if(p){let _=y[0],S=y[1],A=y[y.length-2],P=y[y.length-1];Math.abs(_-A)<v&&Math.abs(S-P)<v&&(y.pop(),y.pop())}Os(y,p,x.join,x.cap,i)}}let m=zs(i,d);if(m){if(t){let b=e;m.lineWidth=b.width;let x=b.alignment;x!==.5&&(x=(x-.5)*nt(c)+.5),m.alignment=x,m.pixelLine=!!b.pixelLine}else m.lineWidth=0,m.alignment=.5,m.pixelLine=!0;m.baseColor=e.color,m.alpha=e.alpha,Ws(m,e.texture??R.WHITE,()=>pi(new I,e,a,s)),n.push(m)}})}function rc(o,e){let{image:t,dx:r,dy:n,dw:i,dh:a,transform:s}=o,l=Ds,u=[r,n,r+i,n,r+i,n+a,r,n+a];s&&Ft(u,s),l.clear();let f=so(u,[],!0,l),c=zs(l,f);c&&(c.lineWidth=0,c.alignment=.5,c.pixelLine=!0,c.baseColor=o.style,c.alpha=o.alpha,Ws(c,t,()=>{let{x0:d,y0:m,x1:b,y1:x,x3:p,y3:v}=t.uvs,h=new I((b-d)/i,(x-m)/i,(p-d)/a,(v-m)/a);return h.tx=d-r*h.a-n*h.c,h.ty=m-r*h.b-n*h.d,s&&h.append(Zl.copyFrom(s).invert()),h}),e.push(c))}function zs(o,e){let r=o.joints.length;if(Is.updateBufferSize(0,r,e.length,o),o.vertexSize===0)return null;let n=new Float32Array(o.vertexSize*10),i=o.indexSize>65535?new Uint32Array(o.indexSize):new Uint16Array(o.indexSize),[,a]=Is.packInterleavedGeometry(0,r,e,o,n,i,0,0),s=Pt.get(yt);return s.geometryData={vertices:n,indices:i},s.indexOffset=0,s.indexSize=a,s.attributeOffset=0,s.attributeSize=o.vertexSize,s}function Ws(o,e,t){o.texture=e,e===R.WHITE?(o.batcherName="smooth",o.uvMatrix=null):(o.batcherName="smoothTextured",o.uvMatrix=t())}function oc(o){let e=[];for(let t=0;t<o.length;t++){let{shape:r,transform:n}=o[t],i=[];Ro[r.type].build(r,i)&&(n&&Ft(i,n),e.push(i))}return e}var cn=class extends mi{constructor(){super(...arguments),this.textured=!1}init(e){let t=!!e.textured;this.batcher&&this.textured!==t&&(this.batcher.destroy(),this.batcher=null),this.textured=t,super.init(e)}_createBatcher(e){return this.textured?new eo({maxTextures:e}):new tr({maxTextures:e})}},un=class extends hi{},rr=class extends xi{constructor(e){super(e,"smoothGraphicsContext")}_createGpuContext(){return new un}_buildContextData(e,t){Ns(e,t.batches)}_getGeometrySize(e){let t=0,r=0;for(let n=0;n<e.batches.length;n++)t+=e.batches[n].attributeSize,r+=e.batches[n].indexSize;return{attributes:t,indices:r}}_getRenderData(e,t){let r=t.batches.some(n=>n.batcherName==="smoothTextured");return Pt.get(cn,{maxTextures:e,textured:r})}};rr.extension={type:[g.WebGLSystem,g.WebGPUSystem],name:"smoothGraphicsContext"};var or=class extends gi{constructor(e,t){super(e,t,"smoothGraphics"),this._batchableClass=yt}get _contextSystem(){return this.renderer.smoothGraphicsContext}};or.extension={type:[g.WebGLPipes,g.WebGPUPipes],name:"smoothGraphics"};O.add(or,Qt,rr,Zt,er,tr,eo);var fn=class o extends Rt{constructor(e){e instanceof qe&&(e={context:e}),super({label:"SmoothGraphics",...e}),this.renderPipeId="smoothGraphics"}clone(e=!1){return e?new o(this.context.clone()):(this._ownedContext=null,new o(this.context))}};var ao=class{constructor(){this._gradients=[],this._nextId=0}addStyle(e){if(!(e.fill instanceof Ne))return null;let t=`pixi-grad-${this._nextId++}`;return this._gradients.push({id:t,gradient:e.fill,textureSpace:e.textureSpace??"local"}),`url(#${t})`}build(){if(this._gradients.length===0)return"";let e=["<defs>"];for(let{id:t,gradient:r,textureSpace:n}of this._gradients){let i=n==="global"?"userSpaceOnUse":"objectBoundingBox",a=nc(r.colorStops);if(r.type==="radial"){let s=r.outerCenter?.x??.5,l=r.outerCenter?.y??.5,u=r.outerRadius??.5,f=r.center?.x??s,c=r.center?.y??l;e.push(`<radialGradient id="${t}" gradientUnits="${i}" cx="${s}" cy="${l}" r="${u}" fx="${f}" fy="${c}">`,a,"</radialGradient>")}else{let s=r.start?.x??0,l=r.start?.y??0,u=r.end?.x??1,f=r.end?.y??0;e.push(`<linearGradient id="${t}" gradientUnits="${i}" x1="${s}" y1="${l}" x2="${u}" y2="${f}">`,a,"</linearGradient>")}}return e.push("</defs>"),e.join("")}};function nc(o){return o.map(e=>{let t=ce.shared.setValue(e.color).toHex();return`<stop offset="${e.offset}" stop-color="${t}"/>`}).join("")}var Ze=Math.PI*2,ic=new Set(["regularPoly","roundPoly","roundShape","filletRect","chamferRect","arcTo"]);function je(o,e=2,t=!1){if(o.instructions.some(i=>ic.has(i.action)))return cc(o,e,t);let r=[],n=!1;for(let i=0;i<o.instructions.length;i++){let a=o.instructions[i],s=a.data;switch(a.action){case"moveTo":r.push(`M${ne(s[0],s[1],null,e)}`),n=!0;break;case"lineTo":r.push(`L${ne(s[0],s[1],null,e)}`),n=!0;break;case"quadraticCurveTo":r.push(`Q${ne(s[0],s[1],null,e)} ${ne(s[2],s[3],null,e)}`),n=!0;break;case"bezierCurveTo":r.push(`C${ne(s[0],s[1],null,e)} ${ne(s[2],s[3],null,e)} ${ne(s[4],s[5],null,e)}`),n=!0;break;case"arcToSvg":r.push(`A${L(s[0],e)} ${L(s[1],e)} ${L(s[2],e)} ${s[3]} ${s[4]} ${ne(s[5],s[6],null,e)}`),n=!0;break;case"closePath":r.push("Z"),n=!1;break;case"arc":r.push(ac(s[0],s[1],s[2],s[3],s[4],!!s[5],n,e,t)),n=!sc(s[3],s[4],!!s[5]);break;case"rect":r.push(dn(s[0],s[1],s[2],s[3],s[4],e)),n=!1;break;case"circle":r.push(nr(s[0],s[1],s[2],s[2],s[3],e,t)),n=!1;break;case"ellipse":r.push(nr(s[0],s[1],s[2],s[3],s[4],e,t)),n=!1;break;case"roundRect":r.push(Vs(s[0],s[1],s[2],s[3],s[4]??0,s[5],e,t)),n=!1;break;case"poly":r.push($s(s[0],s[1]??!0,s[2],e)),n=!(s[1]??!0);break;case"addPath":r.push(lc(s[0],s[1],e,t)),n=!0;break}}return r.join("")}function sc(o,e,t){let r=e-o;return t?r>0&&(r-=Ze):r<0&&(r+=Ze),Math.abs(r)>=Ze-1e-6}function L(o,e){return parseFloat(o.toFixed(e)).toString()}function ne(o,e,t,r){if(t&&!t.isIdentity()){let n=t.a*o+t.c*e+t.tx,i=t.b*o+t.d*e+t.ty;return`${L(n,r)} ${L(i,r)}`}return`${L(o,r)} ${L(e,r)}`}function ac(o,e,t,r,n,i,a,s,l=!1){let u=n-r;if(i?u>0&&(u-=Ze):u<0&&(u+=Ze),Math.abs(u)>=Ze-1e-6)return nr(o,e,t,t,null,s,l);if(l){let h=[];for(let y=0;y<=32;y++){let w=r+y/32*u,_=o+t*Math.cos(w),S=e+t*Math.sin(w),A=y===0?a?"L":"M":"L";h.push(`${A}${L(_,s)} ${L(S,s)}`)}return h.join("")}let f=o+t*Math.cos(r),c=e+t*Math.sin(r),d=o+t*Math.cos(n),m=e+t*Math.sin(n),b=Math.abs(u)>Math.PI?1:0,x=i?0:1;return`${a?"L":"M"}${L(f,s)} ${L(c,s)}A${L(t,s)} ${L(t,s)} 0 ${b} ${x} ${L(d,s)} ${L(m,s)}`}function nr(o,e,t,r,n,i,a=!1){let s=n&&!n.isIdentity()?n:null;if(!s&&!a)return`M${L(o-t,i)} ${L(e,i)}A${L(t,i)} ${L(r,i)} 0 1 1 ${L(o+t,i)} ${L(e,i)}A${L(t,i)} ${L(r,i)} 0 1 1 ${L(o-t,i)} ${L(e,i)}Z`;let l=64,u=[];for(let f=0;f<l;f++){let c=f/l*Ze,d=o+t*Math.cos(c),m=e+r*Math.sin(c);u.push(`${f===0?"M":"L"}${ne(d,m,s,i)}`)}return u.push("Z"),u.join("")}function dn(o,e,t,r,n,i){return`M${ne(o,e,n,i)}L${ne(o+t,e,n,i)}L${ne(o+t,e+r,n,i)}L${ne(o,e+r,n,i)}Z`}function Vs(o,e,t,r,n,i,a,s=!1){let l=i&&!i.isIdentity()?i:null;if(n<=0)return dn(o,e,t,r,l,a);if(n=Math.min(n,Math.min(t,r)/2),l||s){let u=[],c=[[o+t-n,e+n,-Math.PI/2],[o+t-n,e+r-n,0],[o+n,e+r-n,Math.PI/2],[o+n,e+n,Math.PI]],d=!0;for(let m=0;m<c.length;m++){let[b,x,p]=c[m];for(let v=0;v<=8;v++){let h=p+v/8*(Math.PI/2),y=b+n*Math.cos(h),w=x+n*Math.sin(h);u.push(`${d?"M":"L"}${ne(y,w,l,a)}`),d=!1}}return u.push("Z"),u.join("")}return`M${L(o+n,a)} ${L(e,a)}L${L(o+t-n,a)} ${L(e,a)}A${L(n,a)} ${L(n,a)} 0 0 1 ${L(o+t,a)} ${L(e+n,a)}L${L(o+t,a)} ${L(e+r-n,a)}A${L(n,a)} ${L(n,a)} 0 0 1 ${L(o+t-n,a)} ${L(e+r,a)}L${L(o+n,a)} ${L(e+r,a)}A${L(n,a)} ${L(n,a)} 0 0 1 ${L(o,a)} ${L(e+r-n,a)}L${L(o,a)} ${L(e+n,a)}A${L(n,a)} ${L(n,a)} 0 0 1 ${L(o+n,a)} ${L(e,a)}Z`}function $s(o,e,t,r){if(o.length===0)return"";let n=[];if(typeof o[0]=="number"){let a=o;n.push(`M${ne(a[0],a[1],t,r)}`);for(let s=2;s<a.length;s+=2)n.push(`L${ne(a[s],a[s+1],t,r)}`)}else{let a=o;n.push(`M${ne(a[0].x,a[0].y,t,r)}`);for(let s=1;s<a.length;s++)n.push(`L${ne(a[s].x,a[s].y,t,r)}`)}return e&&n.push("Z"),n.join("")}function lc(o,e,t,r){return!e||e.isIdentity()?je(o,t,r):je(o.clone(!0).transform(e),t,r)}function cc(o,e,t){let r=o.shapePath.shapePrimitives,n=[];for(let i of r){let a=i.shape,s=i.transform;switch(a.type){case"polygon":{let l=a;n.push($s(l.points,l.closePath,s,e));break}case"circle":{let l=a;n.push(nr(l.x,l.y,l.radius,l.radius,s,e,t));break}case"ellipse":{let l=a;n.push(nr(l.x,l.y,l.halfWidth,l.halfHeight,s,e,t));break}case"rectangle":{let l=a;n.push(dn(l.x,l.y,l.width,l.height,s,e));break}case"roundedRectangle":{let l=a;n.push(Vs(l.x,l.y,l.width,l.height,l.radius,s,e,t));break}}}return n.join("")}function js(o,e){let t=e.addStyle(o),r=[];return t?r.push(`fill="${t}"`):r.push(`fill="${ce.shared.setValue(o.color).toHex()}"`),o.alpha<1&&r.push(`fill-opacity="${o.alpha}"`),r.join(" ")}function Xs(o,e){let t=e.addStyle(o),r=[];return r.push('fill="none"'),t?r.push(`stroke="${t}"`):r.push(`stroke="${ce.shared.setValue(o.color).toHex()}"`),r.push(`stroke-width="${o.width}"`),o.cap!=="butt"&&r.push(`stroke-linecap="${o.cap}"`),o.join!=="miter"?r.push(`stroke-linejoin="${o.join}"`):o.miterLimit!==10&&r.push(`stroke-miterlimit="${o.miterLimit}"`),o.alpha<1&&r.push(`stroke-opacity="${o.alpha}"`),r.join(" ")}function uc(o,e=2){let t=o instanceof qe?o:o.context,r=new ao,n=[],i=t.instructions,a=0;for(;a<i.length;){let b=i[a];switch(b.action){case"fill":{let x=b,p=!!x.data.hole,v=p?je(x.data.path,e)+je(x.data.hole,e,!0):je(x.data.path,e),h=js(x.data.style,r),y=p?' fill-rule="evenodd"':"";n.push(`<path d="${v}" ${h}${y}/>`);break}case"stroke":{let x=b,p=je(x.data.path,e);x.data.hole&&(p+=je(x.data.hole,e,!0));let v=Xs(x.data.style,r);n.push(`<path d="${p}" ${v}/>`);break}case"texture":break}a++}let s=t.bounds,l=parseFloat(s.minX.toFixed(e)),u=parseFloat(s.minY.toFixed(e)),f=parseFloat((s.maxX-s.minX).toFixed(e)),c=parseFloat((s.maxY-s.minY).toFixed(e)),d=r.build(),m=n.join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${f}" height="${c}" viewBox="${l} ${u} ${f} ${c}">${d}${m}</svg>`}var Hs=class Ys extends re{constructor(e={}){e={...Ys.defaultOptions,...e},super(),this.renderLayerChildren=[],this.sortableChildren=e.sortableChildren,this.sortFunction=e.sortFunction}attach(...e){for(let t=0;t<e.length;t++){let r=e[t];if(r.parentRenderLayer){if(r.parentRenderLayer===this)continue;r.parentRenderLayer.detach(r)}this.renderLayerChildren.push(r),r.parentRenderLayer=this;let n=this.renderGroup||this.parentRenderGroup;n&&(n.structureDidChange=!0)}return e[0]}detach(...e){for(let t=0;t<e.length;t++){let r=e[t],n=this.renderLayerChildren.indexOf(r);n!==-1&&this.renderLayerChildren.splice(n,1),r.parentRenderLayer=null;let i=this.renderGroup||this.parentRenderGroup;i&&(i.structureDidChange=!0)}return e[0]}detachAll(){let e=this.renderLayerChildren;for(let t=0;t<e.length;t++)e[t].parentRenderLayer=null;this.renderLayerChildren.length=0}collectRenderables(e,t,r){let n=this.renderLayerChildren,i=n.length;this.sortableChildren&&this.sortRenderLayerChildren();for(let a=0;a<i;a++)n[a].parent||K("Container must be added to both layer and scene graph. Layers only handle render order - the scene graph is required for transforms (addChild)",n[a]),n[a].collectRenderables(e,t,this)}sortRenderLayerChildren(){this.renderLayerChildren.sort(this.sortFunction)}_getGlobalBoundsRecursive(e,t,r){if(!e)return;let n=this.renderLayerChildren;for(let i=0;i<n.length;i++)n[i]._getGlobalBoundsRecursive(!0,t,this)}getFastGlobalBounds(e,t){return super.getFastGlobalBounds(e,t)}addChild(...e){throw new Error("RenderLayer.addChild() is not available. Please use RenderLayer.attach()")}removeChild(...e){throw new Error("RenderLayer.removeChild() is not available. Please use RenderLayer.detach()")}removeChildren(e,t){throw new Error("RenderLayer.removeChildren() is not available. Please use RenderLayer.detach()")}removeChildAt(e){throw new Error("RenderLayer.removeChildAt() is not available")}getChildAt(e){throw new Error("RenderLayer.getChildAt() is not available")}setChildIndex(e,t){throw new Error("RenderLayer.setChildIndex() is not available")}getChildIndex(e){throw new Error("RenderLayer.getChildIndex() is not available")}addChildAt(e,t){throw new Error("RenderLayer.addChildAt() is not available")}swapChildren(e,t){throw new Error("RenderLayer.swapChildren() is not available")}reparentChild(...e){throw new Error("RenderLayer.reparentChild() is not available with the render layer")}reparentChildAt(e,t){throw new Error("RenderLayer.reparentChildAt() is not available with the render layer")}};Hs.defaultOptions={sortableChildren:!1,sortFunction:(o,e)=>o.zIndex-e.zIndex};var fc=Hs;var Ks=class qs extends Ae{constructor(...e){super({});let t=e[0]??{};typeof t=="number"&&(D(J,"PlaneGeometry constructor changed please use { width, height, verticesX, verticesY } instead"),t={width:t,height:e[1],verticesX:e[2],verticesY:e[3]}),this.build(t)}build(e){e={...qs.defaultOptions,...e},this.verticesX=this.verticesX??e.verticesX,this.verticesY=this.verticesY??e.verticesY,this.width=this.width??e.width,this.height=this.height??e.height;let t=this.verticesX*this.verticesY,r=[],n=[],i=[],a=this.verticesX-1,s=this.verticesY-1,l=this.width/a,u=this.height/s;for(let c=0;c<t;c++){let d=c%this.verticesX,m=c/this.verticesX|0;r.push(d*l,m*u),n.push(d/a,m/s)}let f=a*s;for(let c=0;c<f;c++){let d=c%a,m=c/a|0,b=m*this.verticesX+d,x=m*this.verticesX+d+1,p=(m+1)*this.verticesX+d,v=(m+1)*this.verticesX+d+1;i.push(b,x,p,x,v,p)}this.buffers[0].data=new Float32Array(r),this.buffers[1].data=new Float32Array(n),this.indexBuffer.data=new Uint32Array(i),this.buffers[0].update(),this.buffers[1].update(),this.indexBuffer.update()}};Ks.defaultOptions={width:100,height:100,verticesX:10,verticesY:10};var Tt=Ks;function Js(o,e,t,r){let n=t.buffers[0],i=n.data,{verticesX:a,verticesY:s}=t,l=o/(a-1),u=e/(s-1),f=0,c=r[0],d=r[1],m=r[2],b=r[3],x=r[4],p=r[5],v=r[6],h=r[7],y=r[8];for(let w=0;w<i.length;w+=2){let _=f%a*l,S=(f/a|0)*u,A=c*_+d*S+m,P=b*_+x*S+p,C=v*_+h*S+y;i[w]=A/C,i[w+1]=P/C,f++}n.update()}function Zs(o,e){let t=e[0],r=e[1],n=e[2],i=e[3],a=e[4],s=e[5],l=e[6],u=e[7],f=e[8];return o[0]=a*f-s*u,o[1]=n*u-r*f,o[2]=r*s-n*a,o[3]=s*l-i*f,o[4]=t*f-n*l,o[5]=n*i-t*s,o[6]=i*u-a*l,o[7]=r*l-t*u,o[8]=t*a-r*i,o}function ea(o,e,t){let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4],l=e[5],u=e[6],f=e[7],c=e[8],d=t[0],m=t[1],b=t[2],x=t[3],p=t[4],v=t[5],h=t[6],y=t[7],w=t[8];return o[0]=d*r+m*a+b*u,o[1]=d*n+m*s+b*f,o[2]=d*i+m*l+b*c,o[3]=x*r+p*a+v*u,o[4]=x*n+p*s+v*f,o[5]=x*i+p*l+v*c,o[6]=h*r+y*a+w*u,o[7]=h*n+y*s+w*f,o[8]=h*i+y*l+w*c,o}function dc(o,e,t){let r=t[0],n=t[1],i=t[2];return o[0]=e[0]*r+e[1]*n+e[2]*i,o[1]=e[3]*r+e[4]*n+e[5]*i,o[2]=e[6]*r+e[7]*n+e[8]*i,o}var pc=[0,0,0,0,0,0,0,0,0],mc=[0,0,0],lo=[0,0,0];function Qs(o,e,t,r,n,i,a,s,l){let u=pc;u[0]=e,u[1]=r,u[2]=i,u[3]=t,u[4]=n,u[5]=a,u[6]=1,u[7]=1,u[8]=1;let f=Zs(o,u);lo[0]=s,lo[1]=l,lo[2]=1;let c=dc(mc,f,lo),d=o;return o[0]=c[0],o[1]=0,o[2]=0,o[3]=0,o[4]=c[1],o[5]=0,o[6]=0,o[7]=0,o[8]=c[2],ea(o,d,u)}var hc=[0,0,0,0,0,0,0,0,0],xc=[0,0,0,0,0,0,0,0,0];function ta(o,e,t,r,n,i,a,s,l,u,f,c,d,m,b,x,p){let v=Qs(hc,e,t,i,a,u,f,m,b),h=Qs(xc,r,n,s,l,c,d,x,p);return ea(o,Zs(v,v),h)}var co=class extends Tt{constructor(e){super(e),this._projectionMatrix=[0,0,0,0,0,0,0,0,0];let{width:t,height:r}=e;this.corners=[0,0,t,0,t,r,0,r]}setCorners(e,t,r,n,i,a,s,l){let u=this.corners;u[0]=e,u[1]=t,u[2]=r,u[3]=n,u[4]=i,u[5]=a,u[6]=s,u[7]=l,this.updateProjection()}updateProjection(){let{width:e,height:t}=this,r=this.corners,n=ta(this._projectionMatrix,0,0,r[0],r[1],e,0,r[2],r[3],e,t,r[4],r[5],0,t,r[6],r[7]);Js(e,t,this,n)}};var ra=class oa extends Le{constructor(e){e={...oa.defaultOptions,...e};let{texture:t,verticesX:r,verticesY:n,...i}=e,a=new co(we({width:t.width,height:t.height,verticesX:r,verticesY:n}));super(we({...i,geometry:a})),this._texture=t,this.geometry.setCorners(e.x0,e.y0,e.x1,e.y1,e.x2,e.y2,e.x3,e.y3)}textureUpdated(){let e=this.geometry;if(!e)return;let{width:t,height:r}=this.texture;(e.width!==t||e.height!==r)&&(e.width=t,e.height=r,e.updateProjection())}set texture(e){this._texture!==e&&(super.texture=e,this.textureUpdated())}get texture(){return this._texture}setCorners(e,t,r,n,i,a,s,l){this.geometry.setCorners(e,t,r,n,i,a,s,l)}};ra.defaultOptions={texture:R.WHITE,verticesX:10,verticesY:10,x0:0,y0:0,x1:100,y1:0,x2:100,y2:100,x3:0,y3:100};var gc=ra;var pn=class extends Le{constructor(e){let{texture:t,verticesX:r,verticesY:n,...i}=e,a=new Tt(we({width:t.width,height:t.height,verticesX:r,verticesY:n}));super(we({...i,geometry:a,texture:t})),this.texture=t,this.autoResize=!0}textureUpdated(){let e=this.geometry,{width:t,height:r}=this.texture;this.autoResize&&(e.width!==t||e.height!==r)&&(e.width=t,e.height=r,e.build({}))}set texture(e){this._texture?.off("update",this.textureUpdated,this),super.texture=e,e.on("update",this.textureUpdated,this),this.textureUpdated()}get texture(){return this._texture}destroy(e){this.texture.off("update",this.textureUpdated,this),super.destroy(e)}};var na=class ia extends Ae{constructor(e){let{width:t,points:r,textureScale:n}={...ia.defaultOptions,...e};super({positions:new Float32Array(r.length*4),uvs:new Float32Array(r.length*4),indices:new Uint32Array((r.length-1)*6)}),this.points=r,this._width=t,this.textureScale=n,this._build()}get width(){return this._width}_build(){let e=this.points;if(!e)return;let t=this.getBuffer("aPosition"),r=this.getBuffer("aUV"),n=this.getIndex();if(e.length<1)return;t.data.length/4!==e.length&&(t.data=new Float32Array(e.length*4),r.data=new Float32Array(e.length*4),n.data=new Uint16Array((e.length-1)*6));let i=r.data,a=n.data;i[0]=0,i[1]=0,i[2]=0,i[3]=1;let s=0,l=e[0],u=this._width*this.textureScale,f=e.length;for(let d=0;d<f;d++){let m=d*4;if(this.textureScale>0){let b=l.x-e[d].x,x=l.y-e[d].y,p=Math.sqrt(b*b+x*x);l=e[d],s+=p/u}else s=d/(f-1);i[m]=s,i[m+1]=0,i[m+2]=s,i[m+3]=1}let c=0;for(let d=0;d<f-1;d++){let m=d*2;a[c++]=m,a[c++]=m+1,a[c++]=m+2,a[c++]=m+2,a[c++]=m+1,a[c++]=m+3}r.update(),n.update(),this.updateVertices()}updateVertices(){let e=this.points;if(e.length<1)return;let t=e[0],r,n=0,i=0,a=this.buffers[0].data,s=e.length,l=this.textureScale>0?this.textureScale*this._width/2:this._width/2;for(let u=0;u<s;u++){let f=e[u],c=u*4;u<e.length-1?r=e[u+1]:r=f,i=-(r.x-t.x),n=r.y-t.y;let d=(1-u/(s-1))*10;d>1&&(d=1);let m=Math.sqrt(n*n+i*i);m<1e-6?(n=0,i=0):(n/=m,i/=m,n*=l,i*=l),a[c]=f.x+n,a[c+1]=f.y+i,a[c+2]=f.x-n,a[c+3]=f.y-i,t=f}this.buffers[0].update()}update(){this.textureScale>0?this._build():this.updateVertices()}};na.defaultOptions={width:200,points:[],textureScale:0};var sa=na;var aa=class la extends Le{constructor(e){let{width:t,texture:r,points:n,textureScale:i,...a}={...la.defaultOptions,...e},s=new sa(we({width:t??r.height,points:n,textureScale:i}));i>0&&(r.source.style.addressMode="repeat"),super(we({...a,texture:r,geometry:s})),this.autoUpdate=!0,this.onRender=this._render}_render(){let e=this.geometry;(this.autoUpdate||e._width!==this.texture.height)&&(e._width=this.texture.height,e.update())}};aa.defaultOptions={textureScale:0};var bc=aa;var ca=class ua{constructor(e){let t=ua.defaultOptions,r=e instanceof R,n=r?t:e??t;this.texture=r?e:n.texture??t.texture,this.anchorX=n.anchorX??t.anchorX,this.anchorY=n.anchorY??t.anchorY,this.x=n.x??t.x,this.y=n.y??t.y,this.scaleX=n.scaleX??t.scaleX,this.scaleY=n.scaleY??t.scaleY,this.rotation=n.rotation??t.rotation,this.tint=n.tint??t.tint,this.alpha=n.alpha??t.alpha}get alpha(){return this._alpha}set alpha(e){this._alpha=Math.min(Math.max(e,0),1),this._updateColor()}get tint(){return Xe(this._tint)}set tint(e){this._tint=typeof e=="number"?Xe(e):ce.shared.setValue(e??16777215).toBgrNumber(),this._updateColor()}_updateColor(){this.color=this._tint+((this._alpha*255|0)<<24)}};ca.defaultOptions={anchorX:0,anchorY:0,x:0,y:0,scaleX:1,scaleY:1,rotation:0,tint:16777215,alpha:1};var vc=ca;var mn={vertex:{attributeName:"aVertex",format:"float32x2",code:`
            const texture = p.texture;
            const sx = p.scaleX;
            const sy = p.scaleY;
            const ax = p.anchorX;
            const ay = p.anchorY;
            const trim = texture.trim;
            const orig = texture.orig;

            if (trim)
            {
                w1 = trim.x - (ax * orig.width);
                w0 = w1 + trim.width;

                h1 = trim.y - (ay * orig.height);
                h0 = h1 + trim.height;
            }
            else
            {
                w1 = -ax * (orig.width);
                w0 = w1 + orig.width;

                h1 = -ay * (orig.height);
                h0 = h1 + orig.height;
            }

            f32v[offset] = w1 * sx;
            f32v[offset + 1] = h1 * sy;

            f32v[offset + stride] = w0 * sx;
            f32v[offset + stride + 1] = h1 * sy;

            f32v[offset + (stride * 2)] = w0 * sx;
            f32v[offset + (stride * 2) + 1] = h0 * sy;

            f32v[offset + (stride * 3)] = w1 * sx;
            f32v[offset + (stride * 3) + 1] = h0 * sy;
        `,dynamic:!1},position:{attributeName:"aPosition",format:"float32x2",code:`
            var x = p.x;
            var y = p.y;

            f32v[offset] = x;
            f32v[offset + 1] = y;

            f32v[offset + stride] = x;
            f32v[offset + stride + 1] = y;

            f32v[offset + (stride * 2)] = x;
            f32v[offset + (stride * 2) + 1] = y;

            f32v[offset + (stride * 3)] = x;
            f32v[offset + (stride * 3) + 1] = y;
        `,dynamic:!0},rotation:{attributeName:"aRotation",format:"float32",code:`
            var rotation = p.rotation;

            f32v[offset] = rotation;
            f32v[offset + stride] = rotation;
            f32v[offset + (stride * 2)] = rotation;
            f32v[offset + (stride * 3)] = rotation;
        `,dynamic:!1},uvs:{attributeName:"aUV",format:"float32x2",code:`
            var uvs = p.texture.uvs;

            f32v[offset] = uvs.x0;
            f32v[offset + 1] = uvs.y0;

            f32v[offset + stride] = uvs.x1;
            f32v[offset + stride + 1] = uvs.y1;

            f32v[offset + (stride * 2)] = uvs.x2;
            f32v[offset + (stride * 2) + 1] = uvs.y2;

            f32v[offset + (stride * 3)] = uvs.x3;
            f32v[offset + (stride * 3) + 1] = uvs.y3;
        `,dynamic:!1},color:{attributeName:"aColor",format:"unorm8x4",code:`
            const c = p.color;

            u32v[offset] = c;
            u32v[offset + stride] = c;
            u32v[offset + (stride * 2)] = c;
            u32v[offset + (stride * 3)] = c;
        `,dynamic:!1}};function uo(o,e=null){let t=o*6;if(t>65535?e||(e=new Uint32Array(t)):e||(e=new Uint16Array(t)),e.length!==t)throw new Error(`Out buffer length is incorrect, got ${e.length} and expected ${t}`);for(let r=0,n=0;r<t;r+=6,n+=4)e[r+0]=n+0,e[r+1]=n+1,e[r+2]=n+2,e[r+3]=n+0,e[r+4]=n+2,e[r+5]=n+3;return e}function da(o){return{dynamicUpdate:fa(o,!0),staticUpdate:fa(o,!1)}}function fa(o,e){let t=[];t.push(`

        var index = 0;

        for (let i = 0; i < ps.length; ++i)
        {
            const p = ps[i];

            `);let r=0;for(let i in o){let a=o[i];if(e!==a.dynamic)continue;t.push(`offset = index + ${r}`),t.push(a.code);let s=it(a.format);r+=s.stride/4}t.push(`
            index += stride * 4;
        }
    `),t.unshift(`
        var stride = ${r};
        var offset = 0, w0 = 0, w1 = 0, h0 = 0, h1 = 0;
    `);let n=t.join(`
`);return new Function("ps","f32v","u32v",n)}var fo=class{constructor(e){this._size=0,this._generateParticleUpdateCache={};let t=this._size=e.size??1e3,r=e.properties,n=0,i=0;for(let f in r){let c=r[f],d=it(c.format);c.dynamic?i+=d.stride:n+=d.stride}this._dynamicStride=i/4,this._staticStride=n/4,this.staticAttributeBuffer=new Ut(t*4*n),this.dynamicAttributeBuffer=new Ut(t*4*i),this.indexBuffer=uo(t);let a=new Me,s=0,l=0;this._staticBuffer=new Te({data:new Float32Array(1),label:"static-particle-buffer",shrinkToFit:!1,usage:oe.VERTEX|oe.COPY_DST}),this._dynamicBuffer=new Te({data:new Float32Array(1),label:"dynamic-particle-buffer",shrinkToFit:!1,usage:oe.VERTEX|oe.COPY_DST});for(let f in r){let c=r[f],d=it(c.format);c.dynamic?(a.addAttribute(c.attributeName,{buffer:this._dynamicBuffer,stride:this._dynamicStride*4,offset:s*4,format:c.format}),s+=d.size):(a.addAttribute(c.attributeName,{buffer:this._staticBuffer,stride:this._staticStride*4,offset:l*4,format:c.format}),l+=d.size)}a.addIndex(this.indexBuffer);let u=this.getParticleUpdate(r);this._dynamicUpload=u.dynamicUpdate,this._staticUpload=u.staticUpdate,this.geometry=a}getParticleUpdate(e){let t=yc(e);return this._generateParticleUpdateCache[t]?this._generateParticleUpdateCache[t]:(this._generateParticleUpdateCache[t]=this.generateParticleUpdate(e),this._generateParticleUpdateCache[t])}generateParticleUpdate(e){return da(e)}update(e,t){e.length>this._size&&(t=!0,this._size=Math.max(e.length,this._size*1.5|0),this.staticAttributeBuffer=new Ut(this._size*this._staticStride*4*4),this.dynamicAttributeBuffer=new Ut(this._size*this._dynamicStride*4*4),this.indexBuffer=uo(this._size),this.geometry.indexBuffer.setDataWithSize(this.indexBuffer,this.indexBuffer.byteLength,!0));let r=this.dynamicAttributeBuffer;if(this._dynamicUpload(e,r.float32View,r.uint32View),this._dynamicBuffer.setDataWithSize(this.dynamicAttributeBuffer.float32View,e.length*this._dynamicStride*4,!0),t){let n=this.staticAttributeBuffer;this._staticUpload(e,n.float32View,n.uint32View),this._staticBuffer.setDataWithSize(n.float32View,e.length*this._staticStride*4,!0)}}destroy(){this._staticBuffer.destroy(),this._dynamicBuffer.destroy(),this.geometry.destroy()}};function yc(o){let e=[];for(let t in o){let r=o[t];e.push(t,r.code,r.dynamic?"d":"s")}return e.join("_")}var pa=`varying vec2 vUV;
varying vec4 vColor;

uniform sampler2D uTexture;

void main(void){
    vec4 color = texture2D(uTexture, vUV) * vColor;
    gl_FragColor = color;
}`;var ma=`attribute vec2 aVertex;
attribute vec2 aUV;
attribute vec4 aColor;

attribute vec2 aPosition;
attribute float aRotation;

uniform mat3 uTranslationMatrix;
uniform float uRound;
uniform vec2 uResolution;
uniform vec4 uColor;

varying vec2 vUV;
varying vec4 vColor;

vec2 roundPixels(vec2 position, vec2 targetSize)
{       
    return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
}

void main(void){
    float cosRotation = cos(aRotation);
    float sinRotation = sin(aRotation);
    float x = aVertex.x * cosRotation - aVertex.y * sinRotation;
    float y = aVertex.x * sinRotation + aVertex.y * cosRotation;

    vec2 v = vec2(x, y);
    v = v + aPosition;

    gl_Position = vec4((uTranslationMatrix * vec3(v, 1.0)).xy, 0.0, 1.0);

    if(uRound == 1.0)
    {
        gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
    }

    vUV = aUV;
    vColor = vec4(aColor.rgb * aColor.a, aColor.a) * uColor;
}
`;var hn=`
struct ParticleUniforms {
  uTranslationMatrix:mat3x3<f32>,
  uColor:vec4<f32>,
  uRound:f32,
  uResolution:vec2<f32>,
};

fn roundPixels(position: vec2<f32>, targetSize: vec2<f32>) -> vec2<f32>
{
  return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
}

@group(0) @binding(0) var<uniform> uniforms: ParticleUniforms;

@group(1) @binding(0) var uTexture: texture_2d<f32>;
@group(1) @binding(1) var uSampler : sampler;

struct VSOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv : vec2<f32>,
    @location(1) color : vec4<f32>,
  };
@vertex
fn mainVertex(
  @location(0) aVertex: vec2<f32>,
  @location(1) aPosition: vec2<f32>,
  @location(2) aUV: vec2<f32>,
  @location(3) aColor: vec4<f32>,
  @location(4) aRotation: f32,
) -> VSOutput {
  
   let v = vec2(
       aVertex.x * cos(aRotation) - aVertex.y * sin(aRotation),
       aVertex.x * sin(aRotation) + aVertex.y * cos(aRotation)
   ) + aPosition;

   var position = vec4((uniforms.uTranslationMatrix * vec3(v, 1.0)).xy, 0.0, 1.0);

   if(uniforms.uRound == 1.0) {
       position = vec4(roundPixels(position.xy, uniforms.uResolution), position.zw);
   }

    let vColor = vec4(aColor.rgb * aColor.a, aColor.a) * uniforms.uColor;

  return VSOutput(
   position,
   aUV,
   vColor,
  );
}

@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
  @location(1) color: vec4<f32>,
  @builtin(position) position: vec4<f32>,
) -> @location(0) vec4<f32> {

    var sample = textureSample(uTexture, uSampler, uv) * color;
   
    return sample;
}`;var po=class extends ie{constructor(){let e=ue.from({vertex:ma,fragment:pa}),t=fe.from({fragment:{source:hn,entryPoint:"mainFragment"},vertex:{source:hn,entryPoint:"mainVertex"}});super({glProgram:e,gpuProgram:t,resources:{uTexture:R.WHITE.source,uSampler:new Ee({}),uniforms:{uTranslationMatrix:{value:new I,type:"mat3x3<f32>"},uColor:{value:new ce(16777215),type:"vec4<f32>"},uRound:{value:1,type:"f32"},uResolution:{value:[0,0],type:"vec2<f32>"}}}})}};var Fe=class{constructor(e,t){this.state=ke.for2d(),this.localUniforms=new Z({uTranslationMatrix:{value:new I,type:"mat3x3<f32>"},uColor:{value:new Float32Array(4),type:"vec4<f32>"},uRound:{value:1,type:"f32"},uResolution:{value:[0,0],type:"vec2<f32>"}}),this.renderer=e,this.adaptor=t,this.defaultShader=new po,this.state=ke.for2d(),this._managedContainers=new Se({renderer:e,type:"renderable",name:"particleContainer"})}validateRenderable(e){return!1}addRenderable(e,t){this.renderer.renderPipes.batch.break(t),t.add(e)}getBuffers(e){return e._gpuData[this.renderer.uid]||this._initBuffer(e)}_initBuffer(e){return e._gpuData[this.renderer.uid]=new fo({size:e.particleChildren.length,properties:e._properties}),this._managedContainers.add(e),e._gpuData[this.renderer.uid]}updateRenderable(e){}execute(e){let t=e.particleChildren;if(t.length===0)return;let r=this.renderer,n=this.getBuffers(e);e.texture||(e.texture=t[0].texture);let i=this.state;n.update(t,e._childrenDirty),e._childrenDirty=!1,i.blendMode=st(e.groupBlendMode,e.texture._source);let a=this.localUniforms.uniforms,s=a.uTranslationMatrix;e.worldTransform.copyTo(s);let l=r.globalUniforms.globalUniformData;s.tx-=l.offset.x,s.ty-=l.offset.y,s.prepend(l.projectionMatrix),a.uResolution=l.resolution,a.uRound=r._roundPixels|e._roundPixels;let u=e.groupColorAlpha,f=l.worldColor,c=(u>>>24)*(f>>>24)/255|0,d=ot(u&16777215,f&16777215);at((c<<24|d)>>>0,a.uColor,0),this.adaptor.execute(this,e)}destroy(){this._managedContainers.destroy(),this.renderer=null,this.defaultShader&&(this.defaultShader.destroy(),this.defaultShader=null)}};Fe.extension={type:[g.CanvasPipes],name:"particle"};var mo=class{execute(e,t){let r=e.renderer,n=r.canvasContext.activeContext,i=t.particleChildren,a=t.texture;n.save(),r.canvasContext.setContextTransform(t.worldTransform,t.roundPixels),r.canvasContext.setBlendMode(t.groupBlendMode);let s=t.groupColorAlpha,l=r.filter?.alphaMultiplier??1,u=(s>>>24&255)/255*l;for(let f=0;f<i.length;f++){let c=i[f],d=c.texture||a;if(!d?.source?.resource)continue;let m=c.color,b=(m>>>24&255)/255*u;if(b<=0)continue;let x=m&16777215,p=((x&255)<<16)+(x&65280)+(x>>16&255),v=d.source.resource;p!==16777215&&(v=Ke.getTintedCanvas({texture:d},p));let h=d.frame,y=d.source.resolution,w=h.x*y,_=h.y*y,S=h.width*y,A=h.height*y;n.globalAlpha=b;let P=-c.anchorX*h.width,C=-c.anchorY*h.height;c.rotation!==0||c.scaleX!==1||c.scaleY!==1?(n.save(),n.translate(c.x,c.y),n.rotate(c.rotation),n.scale(c.scaleX,c.scaleY),n.drawImage(v,w,_,S,A,P,C,h.width,h.height),n.restore()):n.drawImage(v,w,_,S,A,c.x+P,c.y+C,h.width,h.height)}n.restore()}};var ir=class extends Fe{constructor(e){super(e,new mo)}};ir.extension={type:[g.CanvasPipes],name:"particle"};var ho=class{execute(e,t){let r=e.state,n=e.renderer,i=t.shader||e.defaultShader;i.resources.uTexture=t.texture._source,i.resources.uniforms=e.localUniforms;let a=n.gl,s=e.getBuffers(t);n.shader.bind(i),n.state.set(r),n.geometry.bind(s.geometry,i.glProgram);let u=s.geometry.indexBuffer.data.BYTES_PER_ELEMENT===2?a.UNSIGNED_SHORT:a.UNSIGNED_INT;a.drawElements(a.TRIANGLES,t.particleChildren.length*6,u,0)}};var sr=class extends Fe{constructor(e){super(e,new ho)}};sr.extension={type:[g.WebGLPipes],name:"particle"};var xo=class{execute(e,t){let r=e.renderer,n=t.shader||e.defaultShader;n.groups[0]=r.renderPipes.uniformBatch.getUniformBindGroup(e.localUniforms,!0),n.groups[1]=r.texture.getTextureBindGroup(t.texture);let i=e.state,a=e.getBuffers(t);r.encoder.draw({geometry:a.geometry,shader:t.shader||e.defaultShader,state:i,size:t.particleChildren.length*6})}};var ar=class extends Fe{constructor(e){super(e,new xo)}};ar.extension={type:[g.WebGPUPipes],name:"particle"};O.add(sr);O.add(ar);O.add(ir);var _c=new Po(0,0,0,0),Tc=48,ha=class xn extends he{constructor(e={}){e={...xn.defaultOptions,...e,dynamicProperties:{...xn.defaultOptions.dynamicProperties,...e?.dynamicProperties}};let{dynamicProperties:t,shader:r,roundPixels:n,texture:i,particles:a,...s}=e;super({label:"ParticleContainer",...s}),this.renderPipeId="particle",this.batched=!1,this._childrenDirty=!1,this.texture=i||null,this.shader=r,this._properties={};for(let l in mn){let u=mn[l],f=t[l];this._properties[l]={...u,dynamic:f}}this.allowChildren=!0,this.roundPixels=n??!1,this.particleChildren=a??[]}addParticle(...e){for(let t=0;t<e.length;t++)this.particleChildren.push(e[t]);return this.onViewUpdate(),e[0]}removeParticle(...e){if(e.length>Tc)return this._removeParticlesInOnePass(e)&&this.onViewUpdate(),e[0];let t=!1;for(let r=0;r<e.length;r++){let n=this.particleChildren.indexOf(e[r]);n>-1&&(this.particleChildren.splice(n,1),t=!0)}return t&&this.onViewUpdate(),e[0]}_removeParticlesInOnePass(e){let t=new Map;for(let a=0;a<e.length;a++){let s=e[a];t.set(s,(t.get(s)??0)+1)}let r=this.particleChildren,n=r.length,i=0;for(let a=0;a<n;a++){let s=r[a],l=t.get(s);l?t.set(s,l-1):r[i++]=s}return r.length=i,i!==n}update(){this._childrenDirty=!0}onViewUpdate(){this._childrenDirty=!0,super.onViewUpdate()}get bounds(){return _c}updateBounds(){}destroy(e=!1){if(super.destroy(e),typeof e=="boolean"?e:e?.texture){let r=typeof e=="boolean"?e:e?.textureSource,n=this.texture??this.particleChildren[0]?.texture;n&&n.destroy(r)}this.texture=null,this.shader?.destroy()}removeParticles(e,t){e??(e=0),t??(t=this.particleChildren.length);let r=this.particleChildren.splice(e,t-e);return this.onViewUpdate(),r}removeParticleAt(e){let t=this.particleChildren.splice(e,1);return this.onViewUpdate(),t[0]}addParticleAt(e,t){return this.particleChildren.splice(t,0,e),this.onViewUpdate(),e}addChild(...e){throw new Error("ParticleContainer.addChild() is not available. Please use ParticleContainer.addParticle()")}removeChild(...e){throw new Error("ParticleContainer.removeChild() is not available. Please use ParticleContainer.removeParticle()")}removeChildren(e,t){throw new Error("ParticleContainer.removeChildren() is not available. Please use ParticleContainer.removeParticles()")}removeChildAt(e){throw new Error("ParticleContainer.removeChildAt() is not available. Please use ParticleContainer.removeParticleAt()")}getChildAt(e){throw new Error("ParticleContainer.getChildAt() is not available. Please use ParticleContainer.getParticleAt()")}setChildIndex(e,t){throw new Error("ParticleContainer.setChildIndex() is not available. Please use ParticleContainer.setParticleIndex()")}getChildIndex(e){throw new Error("ParticleContainer.getChildIndex() is not available. Please use ParticleContainer.getParticleIndex()")}addChildAt(e,t){throw new Error("ParticleContainer.addChildAt() is not available. Please use ParticleContainer.addParticleAt()")}swapChildren(e,t){throw new Error("ParticleContainer.swapChildren() is not available. Please use ParticleContainer.swapParticles()")}reparentChild(...e){throw new Error("ParticleContainer.reparentChild() is not available with the particle container")}reparentChildAt(e,t){throw new Error("ParticleContainer.reparentChildAt() is not available with the particle container")}};ha.defaultOptions={dynamicProperties:{vertex:!1,position:!0,rotation:!1,uvs:!1,color:!1},roundPixels:!1};var Sc=ha;var xa=class go extends Tt{constructor(e={}){e={...go.defaultOptions,...e},super({width:e.width,height:e.height,verticesX:4,verticesY:4}),this._trimX=0,this._trimY=0,this._trimWidth=e.originalWidth??go.defaultOptions.originalWidth,this._trimHeight=e.originalHeight??go.defaultOptions.originalHeight,this.update(e)}update(e){this.width=e.width??this.width,this.height=e.height??this.height,this._originalWidth=e.originalWidth??this._originalWidth,this._originalHeight=e.originalHeight??this._originalHeight,this._leftWidth=e.leftWidth??this._leftWidth,this._rightWidth=e.rightWidth??this._rightWidth,this._topHeight=e.topHeight??this._topHeight,this._bottomHeight=e.bottomHeight??this._bottomHeight,this._anchorX=e.anchor?.x,this._anchorY=e.anchor?.y,e.trim!==void 0?(this._trimX=e.trim?.x??0,this._trimY=e.trim?.y??0,this._trimWidth=e.trim?.width??this._originalWidth,this._trimHeight=e.trim?.height??this._originalHeight):(this._trimWidth=this._originalWidth,this._trimHeight=this._originalHeight),this.updateUvs(),this.updatePositions()}updatePositions(){let e=this.positions,{width:t,height:r,_leftWidth:n,_rightWidth:i,_topHeight:a,_bottomHeight:s,_anchorX:l,_anchorY:u}=this,f=n+i,c=t>f?1:t/f,d=a+s,m=r>d?1:r/d,b=Math.min(c,m),x=l*t,p=u*r;e[0]=e[8]=e[16]=e[24]=-x,e[2]=e[10]=e[18]=e[26]=n*b-x,e[4]=e[12]=e[20]=e[28]=t-i*b-x,e[6]=e[14]=e[22]=e[30]=t-x,e[1]=e[3]=e[5]=e[7]=-p,e[9]=e[11]=e[13]=e[15]=a*b-p,e[17]=e[19]=e[21]=e[23]=r-s*b-p,e[25]=e[27]=e[29]=e[31]=r-p,this.getBuffer("aPosition").update()}updateUvs(){let e=this.uvs,t=this._originalWidth,r=this._originalHeight,n=this._trimX/t,i=this._trimY/r,a=(this._trimX+this._trimWidth)/t,s=(this._trimY+this._trimHeight)/r;e[0]=e[8]=e[16]=e[24]=n,e[1]=e[3]=e[5]=e[7]=i,e[6]=e[14]=e[22]=e[30]=a,e[25]=e[27]=e[29]=e[31]=s;let l=1/t,u=1/r;e[2]=e[10]=e[18]=e[26]=n+l*this._leftWidth,e[9]=e[11]=e[13]=e[15]=i+u*this._topHeight,e[4]=e[12]=e[20]=e[28]=a-l*this._rightWidth,e[17]=e[19]=e[21]=e[23]=s-u*this._bottomHeight,this.getBuffer("aUV").update()}};xa.defaultOptions={width:100,height:100,leftWidth:10,topHeight:10,rightWidth:10,bottomHeight:10,originalWidth:100,originalHeight:100};var Re=xa;var gn=[[0,0],[0,0],[0,0]],bn=[[0,0],[0,0],[0,0]],vn=[[0,0],[0,0],[0,0]],yn=[[0,0],[0,0],[0,0]];function bo(o,e,t,r,n,i,a){o[0][0]=e,o[0][1]=t,o[1][0]=r,o[1][1]=n,o[2][0]=i,o[2][1]=a}var lr=class{constructor(e){this._renderer=e}validateRenderable(e){return!1}addRenderable(e,t){this._renderer.renderPipes.batch.break(t),t.add(e)}updateRenderable(e){}execute(e){let t=this._renderer,r=t.canvasContext,n=r.activeContext;n.save();let i=e.groupTransform,a=t._roundPixels|e._roundPixels;r.setContextTransform(i,a===1),r.setBlendMode(e.groupBlendMode);let s=t.globalUniforms.globalUniformData?.worldColor??4294967295,l=e.groupColorAlpha,u=(s>>>24&255)/255,f=(l>>>24&255)/255,c=t.filter?.alphaMultiplier??1,d=u*f*c;if(d<=0){n.restore();return}n.globalAlpha=d;let m=s&16777215,b=l&16777215,x=Xe(ot(b,m)),p=e.texture,v=Ke.getCanvasSource(p);if(!v){n.restore();return}let h=r.smoothProperty,y=p.source.style.scaleMode!=="nearest";n[h]!==y&&(n[h]=y);let w=x!==16777215||p.rotate!==0,_=w?Ke.getTintedCanvas({texture:p},x):v,{leftWidth:S,topHeight:A,rightWidth:P,bottomHeight:C,width:X,height:H}=e,te=S+P,G=A+C,M=Math.min(te>X?X/te:1,G>H?H/G:1,1),F=S*M,N=P*M,V=A*M,k=C*M,U=Math.max(0,X-F-N),$=Math.max(0,H-V-k),q=e.anchor,z=p.source._resolution??p.source.resolution??1,E=p.frame.x*z,j=p.frame.y*z,se=-q.x*X,le=-q.y*H,ae=S*z,ur=A*z,_o=P*z,To=C*z,fr=p.frame.width*z,dr=p.frame.height*z;w&&(E=0,j=0,fr=_.width,dr=_.height);let So=fr-ae-_o,wo=dr-ur-To,Ba=So>0?E+ae:Math.max(E,Math.min(E+ae,E+fr-1)),Ua=So>0?So:1,Fa=wo>0?j+ur:Math.max(j,Math.min(j+ur,j+dr-1)),Ra=wo>0?wo:1;bo(gn,E,ae,Ba,Ua,E+fr-_o,_o),bo(bn,j,ur,Fa,Ra,j+dr-To,To),bo(vn,se,F,se+F,U,se+X-N,N),bo(yn,le,V,le+V,$,le+H-k,k);for(let et=0;et<3;et++){let Hn=vn[et][1];if(Hn<=0)continue;let Ga=gn[et][0],Ea=gn[et][1],Oa=vn[et][0];for(let tt=0;tt<3;tt++){let Yn=yn[tt][1];Yn<=0||n.drawImage(_,Ga,bn[tt][0],Ea,bn[tt][1],Oa,yn[tt][0],Hn,Yn)}}n.restore()}destroy(){this._renderer=null}};lr.extension={type:[g.CanvasPipes],name:"nineSliceSprite"};var _n=class extends $e{constructor(){super(),this.geometry=new Re}destroy(){this.geometry.destroy()}},cr=class{constructor(e){this._renderer=e,this._managedSprites=new Se({renderer:e,type:"renderable",name:"nineSliceSprite"})}addRenderable(e,t){let r=this._getGpuSprite(e);e.didViewUpdate&&this._updateBatchableSprite(e,r),this._renderer.renderPipes.batch.addToBatch(r,t)}updateRenderable(e){let t=this._getGpuSprite(e);e.didViewUpdate&&this._updateBatchableSprite(e,t),t._batcher.updateElement(t)}validateRenderable(e){let t=this._getGpuSprite(e);return!t._batcher.checkAndUpdateTexture(t,e._texture)}_updateBatchableSprite(e,t){t.geometry.update(e),t.setTexture(e._texture)}_getGpuSprite(e){return e._gpuData[this._renderer.uid]||this._initGPUSprite(e)}_initGPUSprite(e){let t=e._gpuData[this._renderer.uid]=new _n,r=t;return r.renderable=e,r.transform=e.groupTransform,r.texture=e._texture,r.roundPixels=this._renderer._roundPixels|e._roundPixels,this._managedSprites.add(e),e.didViewUpdate||this._updateBatchableSprite(e,r),t}destroy(){this._managedSprites.destroy(),this._renderer=null}};cr.extension={type:[g.WebGLPipes,g.WebGPUPipes],name:"nineSliceSprite"};O.add(lr);O.add(cr);var ga=class ba extends he{constructor(e){e instanceof R&&(e={texture:e});let{width:t,height:r,anchor:n,leftWidth:i,rightWidth:a,topHeight:s,bottomHeight:l,texture:u,roundPixels:f,...c}=e;super({label:"NineSliceSprite",...c}),this.renderPipeId="nineSliceSprite",this.batched=!0,this._leftWidth=i??u?.defaultBorders?.left??Re.defaultOptions.leftWidth,this._topHeight=s??u?.defaultBorders?.top??Re.defaultOptions.topHeight,this._rightWidth=a??u?.defaultBorders?.right??Re.defaultOptions.rightWidth,this._bottomHeight=l??u?.defaultBorders?.bottom??Re.defaultOptions.bottomHeight,this._width=t??u.width??Re.defaultOptions.width,this._height=r??u.height??Re.defaultOptions.height,this.allowChildren=!1,this.texture=u??ba.defaultOptions.texture,this.roundPixels=f??!1,this._anchor=new ye({_onUpdate:()=>{this.onViewUpdate()}}),n?this.anchor=n:this.texture.defaultAnchor&&(this.anchor=this.texture.defaultAnchor)}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this._width=e,this.onViewUpdate()}get height(){return this._height}set height(e){this._height=e,this.onViewUpdate()}setSize(e,t){typeof e=="object"&&(t=e.height??e.width,e=e.width),this._width=e,this._height=t??e,this.onViewUpdate()}getSize(e){return e||(e={}),e.width=this._width,e.height=this._height,e}get leftWidth(){return this._leftWidth}set leftWidth(e){this._leftWidth=e,this.onViewUpdate()}get topHeight(){return this._topHeight}set topHeight(e){this._topHeight=e,this.onViewUpdate()}get rightWidth(){return this._rightWidth}set rightWidth(e){this._rightWidth=e,this.onViewUpdate()}get bottomHeight(){return this._bottomHeight}set bottomHeight(e){this._bottomHeight=e,this.onViewUpdate()}get texture(){return this._texture}set texture(e){e||(e=R.EMPTY);let t=this._texture;t!==e&&(t&&t.dynamic&&t.off("update",this.onViewUpdate,this),e.dynamic&&e.on("update",this.onViewUpdate,this),this._texture=e,this.onViewUpdate())}get originalWidth(){return this._texture.width}get originalHeight(){return this._texture.height}get trim(){return this._texture.trim??null}destroy(e){if(super.destroy(e),typeof e=="boolean"?e:e?.texture){let r=typeof e=="boolean"?e:e?.textureSource;this._texture.destroy(r)}this._texture=null}updateBounds(){let e=this._bounds,t=this._anchor,r=this._width,n=this._height;e.minX=-t._x*r,e.maxX=e.minX+r,e.minY=-t._y*n,e.maxY=e.minY+n}};ga.defaultOptions={texture:R.EMPTY};var wc=ga;function va(o){let{text:e,style:t,chars:r}=o,n=t,i=lt.getFont(e,n),a=ee.graphemeSegmenter(e),s=_r(a,n,i,!0),l=s.scale,u=[],f=[],c=[],d=t.lineHeight?t.lineHeight:i.lineHeight*l,m=0;for(let b of s.lines){if(b.chars.length===0)continue;let x=new re({label:"line"});x.y=m,c.push(x);let p=new re({label:"word"}),v=0;for(let h=0;h<b.chars.length;h++){let y=b.chars[h];if(!y||!i.chars[y])continue;let _=y===" ",S=h===b.chars.length-1,A;r.length>0?(A=r.shift(),A.text=y,A.style=n,A.label=`char-${y}`,A.x=b.charPositions[h]*l-b.charPositions[v]*l):A=new Jt({text:y,style:n,label:`char-${y}`,x:b.charPositions[h]*l-b.charPositions[v]*l}),_||(u.push(A),p.addChild(A)),(_||S)&&p.children.length>0&&(p.x=b.charPositions[v]*l,f.push(p),x.addChild(p),p=new re({label:"word"}),v=h+1)}m+=d}return{chars:u,lines:c,words:f}}var St=class extends re{constructor(e){let{text:t,style:r,autoSplit:n,lineAnchor:i,wordAnchor:a,charAnchor:s,...l}=e;super(l),this._dirty=!1,this._canReuseChars=!1,this.chars=[],this.words=[],this.lines=[],this._originalText=t,this._autoSplit=n,this._lineAnchor=i,this._wordAnchor=a,this._charAnchor=s,this.style=r}split(){let e=this.splitFn();this.chars=e.chars,this.words=e.words,this.lines=e.lines,this.lines.length>0&&this.addChild(...this.lines),this.charAnchor=this._charAnchor,this.wordAnchor=this._wordAnchor,this.lineAnchor=this._lineAnchor,this._dirty=!1,this._canReuseChars=!0}get text(){return this._originalText}set text(e){this._originalText=e,this.lines.forEach(t=>t.destroy({children:!0})),this.lines.length=0,this.words.length=0,this.chars.length=0,this._canReuseChars=!1,this.onTextUpdate()}_setOrigin(e,t,r){let n;typeof e=="number"?n={x:e,y:e}:n={x:e.x,y:e.y},t.forEach(i=>{let a=i.getLocalBounds(),s=a.minX+a.width*n.x,l=a.minY+a.height*n.y;i.origin.set(s,l)}),this[r]=e}get lineAnchor(){return this._lineAnchor}set lineAnchor(e){this._setOrigin(e,this.lines,"_lineAnchor")}get wordAnchor(){return this._wordAnchor}set wordAnchor(e){this._setOrigin(e,this.words,"_wordAnchor")}get charAnchor(){return this._charAnchor}set charAnchor(e){this._setOrigin(e,this.chars,"_charAnchor")}get style(){return this._style}set style(e){e||(e={}),this._style=new me(e),this.styleChanged()}styleChanged(){this.words.forEach(e=>e.destroy()),this.words.length=0,this.lines.forEach(e=>e.destroy()),this.lines.length=0,this._canReuseChars=!0,this.onTextUpdate()}onTextUpdate(){this._dirty=!0,this._autoSplit&&this.split()}destroy(e){super.destroy(e),this.chars=[],this.words=[],this.lines=[],(typeof e=="boolean"?e:e?.style)&&this._style.destroy(e),this._style=null,this._originalText=""}};var ya=class vo extends St{constructor(e){var t;let r={...vo.defaultOptions,...e};r.style??(r.style={}),(t=r.style).fill??(t.fill=16777215),super(r)}static from(e,t){let r={...vo.defaultOptions,...t,text:e.text,style:new me(e.style)};e.style.tagStyles&&(K("[SplitBitmapText] Tag styles are not supported for SplitBitmapText. They will be ignored."),e.style._tagStyles=void 0);let n=new vo({...r}),i=e.anchor;return(i.x!==0||i.y!==0)&&n.pivot.set(n.width*i.x,n.height*i.y),n}splitFn(){return va({text:this._originalText,style:this._style,chars:this._canReuseChars?this.chars:[]})}};ya.defaultOptions={autoSplit:!0,lineAnchor:0,wordAnchor:0,charAnchor:0};var Ac=ya;function _a(o,e,t){switch(o){case"center":return(t-e)/2;case"right":return t-e;default:return 0}}function Tn(o){return o==="\r"||o===`
`||o===`\r
`}var Cc=/^\s*$/;function Pc(o,e){let t=[],r=e.lines[0],n="",i=[],a=0;return o.forEach(s=>{let l=Cc.test(s),u=Tn(s),f=n.length===0&&l;l&&!u&&f&&(!r||!r.startsWith(s))||(u||(n+=s),i.push(s),n.length>=r.length&&(t.push({line:n,chars:i}),i=[],n="",a++,r=e.lines[a]))}),t}function Ta(o){let{text:e,style:t,chars:r}=o,n=t,i=ee.measureText(e,n);if(i.runsByLine&&i.runsByLine.length>0)return Mc(i,n,r,e);let a=ee.graphemeSegmenter(e),s=Pc(a,i),l=n.align,u=i.lineWidths.reduce((H,te)=>Math.max(H,te),0),f=n._fill?.fill,c=n._stroke?.fill,d=f instanceof Ne,m=c instanceof Ne,b=d||m,x=d&&f.textureSpace==="local"||m&&c.textureSpace==="local",p=i.width,v=i.height,h=n.clone();h.align="left";let y=0,w=0;if(h.trim){let{frame:H,canvasAndContext:te}=ve.getCanvasAndContext({text:e,style:n,resolution:1});ve.returnCanvasAndContext(te),y=-H.x,w=-H.y,h.trim=!1}let _=[],S=[],A=[],P=0,C=0,X=x?{width:p,height:v}:null;return s.forEach((H,te)=>{let G=new re({label:`line-${te}`});G.y=P+w,S.push(G);let M=i.lineWidths[te],F=_a(l,M,u),N=new re({label:"word"});N.x=F+y;let V=ee._context;V.font=h._fontString,ee.experimentalLetterSpacingSupported&&(V.letterSpacing="0px",V.textLetterSpacing="0px");let k=H.line,U=V.measureText(k).width;if(H.chars.forEach($=>{if(Tn($))return;k=k.slice($.length);let q=k.length>0?V.measureText(k).width:0,z=U-q;if(U=q,z!==0)if($===" ")N.children.length>0&&(A.push(N),G.addChild(N)),F+=z+n.letterSpacing,N=new re({label:"word"}),N.x=F+y;else{let E=h;b&&(E=h.clone(),E._gradientOffset={x:-F,y:-P},X&&(E._gradientBounds=X));let j;C<r.length?(j=r[C++],j.text=$,j.style=E,j.setFromMatrix(I.IDENTITY),j.x=F-N.x+y):j=new xt({text:$,style:E,x:F-N.x+y}),_.push(j),N.addChild(j),F+=z+n.letterSpacing}}),N.children.length>0&&(A.push(N),G.addChild(N)),l==="justify"&&n.wordWrap&&te<s.length-1){let $=G.children,q=$.length-1;if(q>0){let z=(u-M)/q;for(let E=1;E<$.length;E++)$[E].x+=E*z}}P+=i.lineHeight}),{chars:_,lines:S,words:A}}function Mc(o,e,t,r){let{runsByLine:n}=o,i=e.align,a=o.lineWidths.reduce((b,x)=>Math.max(b,x),0),s=0,l=0;if(e.trim){let{frame:b,canvasAndContext:x}=ve.getCanvasAndContext({text:r,style:e,resolution:1});ve.returnCanvasAndContext(x),s=-b.x,l=-b.y}let u=[],f=[],c=[],d=0,m=0;return n.forEach((b,x)=>{let p=new re({label:`line-${x}`});p.y=d+l,f.push(p);let v=o.lineWidths[x],h=_a(i,v,a),y=new re({label:"word"});y.x=h+s;for(let _ of b){let S=_.style,A=S._fill?.fill,P=S._stroke?.fill,C=A instanceof Ne,X=P instanceof Ne,H=C||X,te=C&&A.textureSpace==="local"||X&&P.textureSpace==="local",G=ee.graphemeSegmenter(_.text),M=S.clone();M.align="left",M.wordWrap=!1,M.trim&&(M.trim=!1),M.tagStyles=void 0,M._lineHeight=0;let F=ee._context;F.font=M._fontString,ee.experimentalLetterSpacingSupported&&(F.letterSpacing="0px",F.textLetterSpacing="0px");let N=_.text,V=F.measureText(N).width,k=h,U=V,$=ee.measureFont(M._fontString),q=S.lineHeight||$.fontSize,z=te?{width:U,height:q}:null;for(let E of G){N=N.slice(E.length);let j=N.length>0?F.measureText(N).width:0,se=V-j;if(V=j,!Tn(E)&&se!==0)if(E===" ")y.children.length>0&&(c.push(y),p.addChild(y)),h+=se+S.letterSpacing,y=new re({label:"word"}),y.x=h+s;else{let le=M;H&&(le=M.clone(),te?(le._gradientOffset={x:-(h-k),y:0},le._gradientBounds=z):le._gradientOffset={x:-(h-k),y:0});let ae;m<t.length?(ae=t[m++],ae.text=E,ae.style=le,ae.setFromMatrix(I.IDENTITY),ae.x=h-y.x+s):ae=new xt({text:E,style:le,x:h-y.x+s}),u.push(ae),y.addChild(ae),h+=se+S.letterSpacing}}}if(y.children.length>0&&(c.push(y),p.addChild(y)),i==="justify"&&e.wordWrap&&x<n.length-1){let _=p.children,S=_.length-1;if(S>0){let A=(a-v)/S;for(let P=1;P<_.length;P++)_[P].x+=P*A}}let w=o.lineHeights?.[x]??o.lineHeight;d+=w}),{chars:u,lines:f,words:c}}var Sa=class yo extends St{constructor(e){let t={...yo.defaultOptions,...e};super(t)}static from(e,t){let r={...yo.defaultOptions,...t,text:e.text,style:new me(e.style)},n=new yo({...r}),i=e.anchor;return(i.x!==0||i.y!==0)&&n.pivot.set(n.width*i.x,n.height*i.y),n}splitFn(){return Ta({text:this._originalText,style:this._style,chars:this._canReuseChars?this.chars:[]})}};Sa.defaultOptions={autoSplit:!0,lineAnchor:0,wordAnchor:0,charAnchor:0};var Lc=Sa;var wa={extension:{type:g.Environment,name:"browser",priority:-1},test:()=>!0,load:async()=>{await import("./D3YF2UQI.js")}};var Aa={extension:{type:g.Environment,name:"webworker",priority:0},test:()=>typeof self<"u"&&self.WorkerGlobalScope!==void 0,load:async()=>{await import("./BMJVGJRS.js")}};var Ca=`
in vec2 vTextureCoord;
in vec4 vColor;

out vec4 finalColor;

uniform float uBlend;

uniform sampler2D uTexture;
uniform sampler2D uBackTexture;

{FUNCTIONS}

void main()
{ 
    vec4 back = texture(uBackTexture, vTextureCoord);
    vec4 front = texture(uTexture, vTextureCoord);
    float blendedAlpha = front.a + back.a * (1.0 - front.a);
    
    {MAIN}
}
`;var Pa=`in vec2 aPosition;
out vec2 vTextureCoord;
out vec2 backgroundUv;

uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;

vec4 filterVertexPosition( void )
{
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
    
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

vec2 filterTextureCoord( void )
{
    return aPosition * (uOutputFrame.zw * uInputSize.zw);
}

void main(void)
{
    gl_Position = filterVertexPosition();
    vTextureCoord = filterTextureCoord();
}
`;var Ma=`
struct GlobalFilterUniforms {
  uInputSize:vec4<f32>,
  uInputPixel:vec4<f32>,
  uInputClamp:vec4<f32>,
  uOutputFrame:vec4<f32>,
  uGlobalFrame:vec4<f32>,
  uOutputTexture:vec4<f32>,
};

struct BlendUniforms {
  uBlend:f32,
};

@group(0) @binding(0) var<uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler : sampler;
@group(0) @binding(3) var uBackTexture: texture_2d<f32>;

@group(1) @binding(0) var<uniform> blendUniforms : BlendUniforms;


struct VSOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv : vec2<f32>
  };

fn filterVertexPosition(aPosition:vec2<f32>) -> vec4<f32>
{
    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;

    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

fn filterTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
    return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);
}

fn globalTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
  return  (aPosition.xy / gfu.uGlobalFrame.zw) + (gfu.uGlobalFrame.xy / gfu.uGlobalFrame.zw);  
}
  
@vertex
fn mainVertex(
  @location(0) aPosition : vec2<f32>, 
) -> VSOutput {
  return VSOutput(
   filterVertexPosition(aPosition),
   filterTextureCoord(aPosition)
  );
}

{FUNCTIONS}

@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>
) -> @location(0) vec4<f32> {


   var back =  textureSample(uBackTexture, uSampler, uv);
   var front = textureSample(uTexture, uSampler, uv);
   var blendedAlpha = front.a + back.a * (1.0 - front.a);
   
   var out = vec4<f32>(0.0,0.0,0.0,0.0);

   {MAIN}

   return out;
}`;var B=class extends ge{constructor(e){let t=e.gpu,r=La({source:Ma,...t}),n=fe.from({vertex:{source:r,entryPoint:"mainVertex"},fragment:{source:r,entryPoint:"mainFragment"}}),i=e.gl,a=La({source:Ca,...i}),s=ue.from({vertex:Pa,fragment:a}),l=new Z({uBlend:{value:1,type:"f32"}});super({gpuProgram:n,glProgram:s,blendRequired:!0,resources:{blendUniforms:l,uBackTexture:R.EMPTY}})}};function La(o){let{source:e,functions:t,main:r}=o;return e.replace("{FUNCTIONS}",t).replace("{MAIN}",r)}var wt=`
	float getLuminosity(vec3 c) {
		return 0.3 * c.r + 0.59 * c.g + 0.11 * c.b;
	}

	vec3 setLuminosity(vec3 c, float lum) {
		float modLum = lum - getLuminosity(c);
		vec3 color = c.rgb + vec3(modLum);

		// clip back into legal range
		modLum = getLuminosity(color);
		vec3 modLumVec = vec3(modLum);

		float cMin = min(color.r, min(color.g, color.b));
		float cMax = max(color.r, max(color.g, color.b));

		if(cMin < 0.0) {
			color = mix(modLumVec, color, modLum / (modLum - cMin));
		}

		if(cMax > 1.0) {
			color = mix(modLumVec, color, (1.0 - modLum) / (cMax - modLum));
		}

		return color;
	}

	float getSaturation(vec3 c) {
		return max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
	}

	vec3 setSaturationMinMidMax(vec3 cSorted, float s) {
		vec3 colorSorted = cSorted;

		if(colorSorted.z > colorSorted.x) {
			colorSorted.y = (((colorSorted.y - colorSorted.x) * s) / (colorSorted.z - colorSorted.x));
			colorSorted.z = s;
		}
		else {
			colorSorted.y = 0.0;
			colorSorted.z = 0.0;
		}

		colorSorted.x = 0.0;

		return colorSorted;
	}

	vec3 setSaturation(vec3 c, float s) {
		vec3 color = c;

		if(color.r <= color.g && color.r <= color.b) {
			if(color.g <= color.b) {
				color = setSaturationMinMidMax(color.rgb, s).rgb;
			}
			else {
				color = setSaturationMinMidMax(color.rbg, s).rbg;
			}
		}
		else if(color.g <= color.r && color.g <= color.b) {
			if(color.r <= color.b) {
				color = setSaturationMinMidMax(color.grb, s).grb;
			}
			else {
				color = setSaturationMinMidMax(color.gbr, s).gbr;
			}
		}
		else {
			// Using bgr for both fixes part of hue
			if(color.r <= color.g) {
				color = setSaturationMinMidMax(color.brg, s).brg;
			}
			else {
				color = setSaturationMinMidMax(color.bgr, s).bgr;
			}
		}

		return color;
	}
    `;var At=`
	fn getLuminosity(c: vec3<f32>) -> f32
	{
		return 0.3*c.r + 0.59*c.g + 0.11*c.b;
	}

	fn setLuminosity(c: vec3<f32>, lum: f32) -> vec3<f32>
	{
		var modLum: f32 = lum - getLuminosity(c);
		var color: vec3<f32> = c.rgb + modLum;

		// clip back into legal range
		modLum = getLuminosity(color);
		let modLumVec = vec3<f32>(modLum);

		let cMin: f32 = min(color.r, min(color.g, color.b));
		let cMax: f32 = max(color.r, max(color.g, color.b));

		if(cMin < 0.0)
		{
			color = mix(modLumVec, color, modLum / (modLum - cMin));
		}

		if(cMax > 1.0)
		{
			color = mix(modLumVec, color, (1 - modLum) / (cMax - modLum));
		}

		return color;
	}

	fn getSaturation(c: vec3<f32>) -> f32
	{
		return max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
	}

	fn setSaturationMinMidMax(cSorted: vec3<f32>, s: f32) -> vec3<f32>
	{
		var colorSorted = cSorted;

		if(colorSorted.z > colorSorted.x)
		{
			colorSorted.y = (((colorSorted.y - colorSorted.x) * s) / (colorSorted.z - colorSorted.x));
			colorSorted.z = s;
		}
		else
		{
			colorSorted.y = 0;
			colorSorted.z = 0;
		}

		colorSorted.x = 0;

		return colorSorted;
	}

	fn setSaturation(c: vec3<f32>, s: f32) -> vec3<f32>
	{
		var color = c;

		if (color.r <= color.g && color.r <= color.b)
		{
			if (color.g <= color.b)
			{
				color = vec3<f32>(setSaturationMinMidMax(color.rgb, s)).rgb;
			}
			else
			{
				color = vec3<f32>(setSaturationMinMidMax(color.rbg, s)).rbg;
			}
		}
		else if (color.g <= color.r && color.g <= color.b)
		{
			if (color.r <= color.b)
			{
				color = vec3<f32>(setSaturationMinMidMax(color.grb, s)).grb;
			}
			else
			{
				color = vec3<f32>(setSaturationMinMidMax(color.gbr, s)).gbr;
			}
		}
		else
		{
			// Using bgr for both fixes part of hue
			if (color.r <= color.g)
			{
				color = vec3<f32>(setSaturationMinMidMax(color.brg, s)).brg;
			}
			else
			{
				color  = vec3<f32>(setSaturationMinMidMax(color.bgr, s)).bgr;
			}
		}

		return color;
	}
	`;var Sn=class extends B{constructor(){super({gl:{functions:`
                ${wt}

                vec3 blendColor(vec3 base, vec3 blend,  float opacity)
                {
                    return (setLuminosity(blend, getLuminosity(base)) * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendColor(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                ${At}

                fn blendColorOpacity(base:vec3<f32>,  blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    return (setLuminosity(blend, getLuminosity(base)) * opacity + base * (1.0 - opacity));
                }
                `,main:`
                out = vec4<f32>(blendColorOpacity(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
                `}})}};Sn.extension={name:"color",type:g.BlendMode};var wn=class extends B{constructor(){super({gl:{functions:`
                float colorBurn(float base, float blend)
                {
                    return max((1.0 - ((1.0 - base) / blend)), 0.0);
                }

                vec3 blendColorBurn(vec3 base, vec3 blend, float opacity)
                {
                    vec3 blended = vec3(
                        colorBurn(base.r, blend.r),
                        colorBurn(base.g, blend.g),
                        colorBurn(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
            `,main:`
                finalColor = vec4(blendColorBurn(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
            `},gpu:{functions:`
                fn colorBurn(base:f32, blend:f32) -> f32
                {
                    return max((1.0-((1.0-base)/blend)),0.0);
                }

                fn blendColorBurn(base: vec3<f32>, blend: vec3<f32>, opacity: f32) -> vec3<f32>
                {
                    let blended = vec3<f32>(
                        colorBurn(base.r, blend.r),
                        colorBurn(base.g, blend.g),
                        colorBurn(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
            `,main:`
                out = vec4<f32>(blendColorBurn(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
            `}})}};wn.extension={name:"color-burn",type:g.BlendMode};var An=class extends B{constructor(){super({gl:{functions:`
                float colorDodge(float base, float blend)
                {
                    return base / (1.0 - blend);
                }

                vec3 blendColorDodge(vec3 base, vec3 blend, float opacity)
                {
                    vec3 blended = vec3(
                        colorDodge(base.r, blend.r),
                        colorDodge(base.g, blend.g),
                        colorDodge(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendColorDodge(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn colorDodge(base: f32, blend: f32) -> f32
                {
                    return base / (1.0 - blend);
                }

                fn blendColorDodge(base: vec3<f32>, blend: vec3<f32>, opacity: f32) -> vec3<f32>
                {
                    let blended = vec3<f32>(
                        colorDodge(base.r, blend.r),
                        colorDodge(base.g, blend.g),
                        colorDodge(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                    out = vec4<f32>(blendColorDodge(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
                `}})}};An.extension={name:"color-dodge",type:g.BlendMode};var Cn=class extends B{constructor(){super({gl:{functions:`
                vec3 blendDarken(vec3 base, vec3 blend, float opacity)
                {
                    return (min(base, blend) * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendDarken(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn blendDarken(base:vec3<f32>,  blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    return (min(blend,base) * opacity + base * (1.0 - opacity));
                }
                `,main:`
                out = vec4<f32>(blendDarken(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
                `}})}};Cn.extension={name:"darken",type:g.BlendMode};var Pn=class extends B{constructor(){super({gl:{functions:`
                vec3 blendDifference(vec3 base, vec3 blend,  float opacity)
                {
                    return (abs(blend - base) * opacity + base * (1.0 - opacity));
                }
            `,main:`
                finalColor = vec4(blendDifference(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
            `},gpu:{functions:`
                fn blendDifference(base:vec3<f32>,  blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    return (abs(blend - base) * opacity + base * (1.0 - opacity));
                }
            `,main:`
                out = vec4<f32>(blendDifference(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
            `}})}};Pn.extension={name:"difference",type:g.BlendMode};var Mn=class extends B{constructor(){super({gl:{functions:`
                float divide(float base, float blend)
                {
                    return (blend > 0.0) ? clamp(base / blend, 0.0, 1.0) : 1.0;
                }

                vec3 blendDivide(vec3 base, vec3 blend, float opacity)
                {
                    vec3 blended = vec3(
                        divide(base.r, blend.r),
                        divide(base.g, blend.g),
                        divide(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendDivide(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn divide(base: f32, blend: f32) -> f32
                {
                    return select(1.0, clamp(base / blend, 0.0, 1.0), blend > 0.0);
                }

                fn blendDivide(base: vec3<f32>, blend: vec3<f32>, opacity: f32) -> vec3<f32>
                {
                    let blended = vec3<f32>(
                        divide(base.r, blend.r),
                        divide(base.g, blend.g),
                        divide(base.b, blend.b)
                    );
                    return (blended * opacity + base * (1.0 - opacity));
                }
            `,main:`
                out = vec4<f32>(blendDivide(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
            `}})}};Mn.extension={name:"divide",type:g.BlendMode};var Ln=class extends B{constructor(){super({gl:{functions:`
                vec3 exclusion(vec3 base, vec3 blend)
                {
                    return base + blend - 2.0 * base * blend;
                }

                vec3 blendExclusion(vec3 base, vec3 blend, float opacity)
                {
                    return (exclusion(base, blend) * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendExclusion(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn exclusion(base: vec3<f32>, blend: vec3<f32>) -> vec3<f32>
                {
                    return base+blend-2.0*base*blend;
                }

                fn blendExclusion(base: vec3<f32>, blend: vec3<f32>, opacity: f32) -> vec3<f32>
                {
                    return (exclusion(base, blend) * opacity + base * (1.0 - opacity));
                }
            `,main:`
                out = vec4<f32>(blendExclusion(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
            `}})}};Ln.extension={name:"exclusion",type:g.BlendMode};var Bn=class extends B{constructor(){super({gl:{functions:`
                float hardLight(float base, float blend)
                {
                    return (blend < 0.5) ? 2.0 * base * blend : 1.0 - 2.0 * (1.0 - base) * (1.0 - blend);
                }

                vec3 blendHardLight(vec3 base, vec3 blend, float opacity)
                {
                    vec3 blended = vec3(
                        hardLight(base.r, blend.r),
                        hardLight(base.g, blend.g),
                        hardLight(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
            `,main:`
                finalColor = vec4(blendHardLight(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
            `},gpu:{functions:`
                fn hardLight(base: f32, blend: f32) -> f32
                {
                    return select(1.0 - 2.0 * (1.0 - base) * (1.0 - blend), 2.0 * base * blend, blend < 0.5);
                }

                fn blendHardLight(base: vec3<f32>, blend: vec3<f32>, opacity: f32) -> vec3<f32>
                {
                    let blended = vec3<f32>(
                        hardLight(base.r, blend.r),
                        hardLight(base.g, blend.g),
                        hardLight(base.b, blend.b)
                    );
                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                out = vec4<f32>(blendHardLight(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
                `}})}};Bn.extension={name:"hard-light",type:g.BlendMode};var Un=class extends B{constructor(){super({gl:{functions:`
                float hardMix(float base, float blend)
                {
                    return (base + blend >= 1.0) ? 1.0 : 0.0;
                }

                vec3 blendHardMix(vec3 base, vec3 blend,  float opacity)
                {
                    vec3 blended = vec3(
                        hardMix(base.r, blend.r),
                        hardMix(base.g, blend.g),
                        hardMix(base.b, blend.b)
                    );
                    return (blended * opacity + base * (1.0 - opacity));
                }
            `,main:`
                finalColor = vec4(blendHardMix(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
            `},gpu:{functions:`
                fn hardMix(base: f32, blend: f32) -> f32
                {
                    return select(0.0, 1.0, base + blend >= 1.0);
                }

                fn blendHardMix(base:vec3<f32>,  blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    let blended: vec3<f32> = vec3<f32>(
                        hardMix(base.r, blend.r),
                        hardMix(base.g, blend.g),
                        hardMix(base.b, blend.b)
                    );
                    return (blended * opacity + base * (1.0 - opacity));
                }
            `,main:`
                out = vec4<f32>(blendHardMix(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
            `}})}};Un.extension={name:"hard-mix",type:g.BlendMode};var Fn=class extends B{constructor(){super({gl:{functions:`
                vec3 blendLighten(vec3 base, vec3 blend, float opacity)
                {
                    return (max(base, blend) * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendLighten(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn blendLighten(base:vec3<f32>,  blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    return (max(base, blend) * opacity + base * (1.0 - opacity));
                }
            `,main:`
                out = vec4<f32>(blendLighten(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
            `}})}};Fn.extension={name:"lighten",type:g.BlendMode};var Rn=class extends B{constructor(){super({gl:{functions:`
                float linearBurn(float base, float blend)
                {
                    return max(0.0, base + blend - 1.0);
                }

                vec3 blendLinearBurn(vec3 base, vec3 blend, float opacity)
                {
                    vec3 blended = vec3(
                        linearBurn(base.r, blend.r),
                        linearBurn(base.g, blend.g),
                        linearBurn(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendLinearBurn(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn linearBurn(base: f32, blend: f32) -> f32
                {
                    return max(0.0, base + blend - 1.0);
                }

                fn blendLinearBurn(base:vec3<f32>,  blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    let blended = vec3<f32>(
                        linearBurn(base.r, blend.r),
                        linearBurn(base.g, blend.g),
                        linearBurn(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                out = vec4<f32>(blendLinearBurn(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
                `}})}};Rn.extension={name:"linear-burn",type:g.BlendMode};var Gn=class extends B{constructor(){super({gl:{functions:`
                float linearDodge(float base, float blend) {
                    return min(1.0, base + blend);
                }

                vec3 blendLinearDodge(vec3 base, vec3 blend, float opacity) {
                    vec3 blended = vec3(
                        linearDodge(base.r, blend.r),
                        linearDodge(base.g, blend.g),
                        linearDodge(base.b, blend.b)
                    );
                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendLinearDodge(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn linearDodge(base: f32, blend: f32) -> f32
                {
                    return min(1, base + blend);
                }

                fn blendLinearDodge(base:vec3<f32>, blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    let blended = vec3<f32>(
                        linearDodge(base.r, blend.r),
                        linearDodge(base.g, blend.g),
                        linearDodge(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
            `,main:`
                out = vec4<f32>(blendLinearDodge(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
            `}})}};Gn.extension={name:"linear-dodge",type:g.BlendMode};var En=class extends B{constructor(){super({gl:{functions:`
                float linearBurn(float base, float blend) {
                    return max(0.0, base + blend - 1.0);
                }

                float linearDodge(float base, float blend) {
                    return min(1.0, base + blend);
                }

                float linearLight(float base, float blend) {
                    return (blend <= 0.5) ? linearBurn(base,2.0*blend) : linearBurn(base,2.0*(blend-0.5));
                }

                vec3 blendLinearLight(vec3 base, vec3 blend, float opacity) {
                    vec3 blended = vec3(
                        linearLight(base.r, blend.r),
                        linearLight(base.g, blend.g),
                        linearLight(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
            `,main:`
                finalColor = vec4(blendLinearLight(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn linearBurn(base: f32, blend: f32) -> f32
                {
                    return max(0.0, base + blend - 1.0);
                }

                fn linearDodge(base: f32, blend: f32) -> f32
                {
                    return min(1.0, base + blend);
                }

                fn linearLight(base: f32, blend: f32) -> f32
                {
                    return select(linearBurn(base,2.0*(blend-0.5)), linearBurn(base,2.0*blend), blend <= 0.5);
                }

                fn blendLinearLightOpacity(base:vec3<f32>,  blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    let blended = vec3<f32>(
                        linearLight(base.r, blend.r),
                        linearLight(base.g, blend.g),
                        linearLight(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
            `,main:`
                out = vec4<f32>(blendLinearLightOpacity(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
            `}})}};En.extension={name:"linear-light",type:g.BlendMode};var On=class extends B{constructor(){super({gl:{functions:`
                ${wt}

                vec3 blendLuminosity(vec3 base, vec3 blend,  float opacity)
                {
                    vec3 blendLuminosity = setLuminosity(base, getLuminosity(blend));
                    return (blendLuminosity * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendLuminosity(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                ${At}

                fn blendLuminosity(base:vec3<f32>,  blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    let blendLuminosity: vec3<f32> = setLuminosity(base, getLuminosity(blend));
                    return (blendLuminosity * opacity + base * (1.0 - opacity));
                }
            `,main:`
                out = vec4<f32>(blendLuminosity(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
            `}})}};On.extension={name:"luminosity",type:g.BlendMode};var In=class extends B{constructor(){super({gl:{functions:`
                vec3 negation(vec3 base, vec3 blend)
                {
                    return 1.0-abs(1.0-base-blend);
                }

                vec3 blendNegation(vec3 base, vec3 blend, float opacity)
                {
                    return (negation(base, blend) * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendNegation(back.rgb, front.rgb, front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn blendNegation(base: vec3<f32>, blend: vec3<f32>) -> vec3<f32>
                {
                    return 1.0-abs(1.0-base-blend);
                }

                fn blendNegationOpacity(base: vec3<f32>, blend: vec3<f32>, opacity: f32) -> vec3<f32>
                {
                    return (blendNegation(base, blend) * opacity + base * (1.0 - opacity));
                }
            `,main:`
                out = vec4<f32>(blendNegationOpacity(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
            `}})}};In.extension={name:"negation",type:g.BlendMode};var kn=class extends B{constructor(){super({gl:{functions:`
                float overlay(float base, float blend)
                {
                    return (base < 0.5) ? (2.0*base*blend) : (1.0-2.0*(1.0-base)*(1.0-blend));
                }

                vec3 blendOverlay(vec3 base, vec3 blend, float opacity)
                {
                    vec3 blended = vec3(
                        overlay(base.r, blend.r),
                        overlay(base.g, blend.g),
                        overlay(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendOverlay(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn overlay(base: f32, blend: f32) -> f32
                {
                    return select((1.0-2.0*(1.0-base)*(1.0-blend)), (2.0*base*blend), base < 0.5);
                }

                fn blendOverlay(base: vec3<f32>, blend: vec3<f32>, opacity: f32) -> vec3<f32>
                {
                    let blended = vec3<f32>(
                        overlay(base.r, blend.r),
                        overlay(base.g, blend.g),
                        overlay(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                out = vec4<f32>(blendOverlay(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
                `}})}};kn.extension={name:"overlay",type:g.BlendMode};var Dn=class extends B{constructor(){super({gl:{functions:`
                float pinLight(float base, float blend)
                {
                    return (blend <= 0.5) ? min(base, 2.0 * blend) : max(base, 2.0 * (blend - 0.5));
                }

                vec3 blendPinLight(vec3 base, vec3 blend, float opacity)
                {
                    vec3 blended = vec3(
                        pinLight(base.r, blend.r),
                        pinLight(base.g, blend.g),
                        pinLight(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
            `,main:`
                finalColor = vec4(blendPinLight(back.rgb, front.rgb, front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn pinLight(base: f32, blend: f32) -> f32
                {
                    return select(max(base,2.0*(blend-0.5)), min(base,2.0*blend), blend <= 0.5);
                }

                fn blendPinLight(base:vec3<f32>,  blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    let blended = vec3<f32>(
                        pinLight(base.r, blend.r),
                        pinLight(base.g, blend.g),
                        pinLight(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                out = vec4<f32>(blendPinLight(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
                `}})}};Dn.extension={name:"pin-light",type:g.BlendMode};var Nn=class extends B{constructor(){super({gl:{functions:`
                ${wt}

                vec3 blendSaturation(vec3 base, vec3 blend,  float opacity)
                {
                    vec3 blendSaturation = setLuminosity(setSaturation(base, getSaturation(blend)), getLuminosity(base));
                    return (blendSaturation * opacity + base * (1.0 - opacity));
                }
            `,main:`
                finalColor = vec4(blendSaturation(back.rgb, front.rgb, front.a), blendedAlpha) * uBlend;
            `},gpu:{functions:`
                ${At}

                fn blendSaturation(base:vec3<f32>,  blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    let blendSaturation = setLuminosity(setSaturation(base, getSaturation(blend)), getLuminosity(base));
                    return (blendSaturation * opacity + base * (1.0 - opacity));
                }
            `,main:`
                out = vec4<f32>(blendSaturation(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
            `}})}};Nn.extension={name:"saturation",type:g.BlendMode};var zn=class extends B{constructor(){super({gl:{functions:`
                float softLight(float base, float blend)
                {
                    return (blend < 0.5) ? (2.0 * base * blend + base * base * (1.0 - 2.0 * blend)) : (sqrt(base) * (2.0 * blend - 1.0) + 2.0 * base * (1.0 - blend));
                }

                vec3 blendSoftLight(vec3 base, vec3 blend, float opacity)
                {
                    vec3 blended = vec3(
                        softLight(base.r, blend.r),
                        softLight(base.g, blend.g),
                        softLight(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendSoftLight(back.rgb, front.rgb, front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn softLight(base: f32, blend: f32) -> f32
                {
                    return select(2.0 * base * blend + base * base * (1.0 - 2.0 * blend), sqrt(base) * (2.0 * blend - 1.0) + 2.0 * base * (1.0 - blend), blend < 0.5);
                }

                fn blendSoftLight(base:vec3<f32>,  blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    let blended: vec3<f32> = vec3<f32>(
                        softLight(base.r, blend.r),
                        softLight(base.g, blend.g),
                        softLight(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                out = vec4<f32>(blendSoftLight(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
                `}})}};zn.extension={name:"soft-light",type:g.BlendMode};var Wn=class extends B{constructor(){super({gl:{functions:`
                float subtract(float base, float blend)
                {
                    return max(0.0, base - blend);
                }

                vec3 blendSubtract(vec3 base, vec3 blend, float opacity)
                {
                    vec3 blended = vec3(
                        subtract(base.r, blend.r),
                        subtract(base.g, blend.g),
                        subtract(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                finalColor = vec4(blendSubtract(back.rgb, front.rgb, front.a), blendedAlpha) * uBlend;
                `},gpu:{functions:`
                fn subtract(base: f32, blend: f32) -> f32
                {
                    return max(0, base - blend);
                }

                fn blendSubtract(base:vec3<f32>,  blend:vec3<f32>,  opacity:f32) -> vec3<f32>
                {
                    let blended = vec3<f32>(
                        subtract(base.r, blend.r),
                        subtract(base.g, blend.g),
                        subtract(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                out = vec4<f32>(blendSubtract(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
                `}})}};Wn.extension={name:"subtract",type:g.BlendMode};var Vn=class extends B{constructor(){super({gl:{functions:`
                float colorBurn(float base, float blend)
                {
                    return max((1.0-((1.0-base)/blend)),0.0);
                }

                float colorDodge(float base, float blend)
                {
                    return min(1.0, base / (1.0-blend));
                }

                float vividLight(float base, float blend)
                {
                    return (blend < 0.5) ? colorBurn(base,(2.0*blend)) : colorDodge(base,(2.0*(blend-0.5)));
                }

                vec3 blendVividLight(vec3 base, vec3 blend, float opacity)
                {
                    vec3 blended = vec3(
                        vividLight(base.r, blend.r),
                        vividLight(base.g, blend.g),
                        vividLight(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
            `,main:`
                finalColor = vec4(blendVividLight(back.rgb, front.rgb,front.a), blendedAlpha) * uBlend;
            `},gpu:{functions:`
                fn colorBurn(base:f32, blend:f32) -> f32
                {
                    return max((1.0-((1.0-base)/blend)),0.0);
                }

                fn colorDodge(base: f32, blend: f32) -> f32
                {
                    return min(1.0, base / (1.0-blend));
                }

                fn vividLight(base: f32, blend: f32) -> f32
                {
                    return select(colorDodge(base,(2.0*(blend-0.5))), colorBurn(base,(2.0*blend)), blend<0.5);
                }

                fn blendVividLight(base: vec3<f32>, blend: vec3<f32>, opacity: f32) -> vec3<f32>
                {
                    let blended: vec3<f32> = vec3<f32>(
                        vividLight(base.r, blend.r),
                        vividLight(base.g, blend.g),
                        vividLight(base.b, blend.b)
                    );

                    return (blended * opacity + base * (1.0 - opacity));
                }
                `,main:`
                out = vec4<f32>(blendVividLight(back.rgb, front.rgb, front.a), blendedAlpha) * blendUniforms.uBlend;
                `}})}};Vn.extension={name:"vivid-light",type:g.BlendMode};var Ct=class o extends He{constructor(e){let{faces:t,...r}=e,n=t?.right;t&&o._validateFaces(t);let i=[...t?["width","height","resolution","format","alphaMode"]:[],"dimensions","viewDimension","arrayLayerCount"].filter(a=>r[a]!==void 0);if(i.length&&K(`[CubeTextureSource] Ignoring option(s) [${i.join(", ")}]; a cube has 6 layers, and its size and format come from the faces when given.`),super({...r,...t&&{resource:t,width:n.width,height:n.height,resolution:n.resolution,format:n.format,alphaMode:n.alphaMode},viewDimension:"cube",arrayLayerCount:6}),this.uploadMethodId=t?"cube":"unknown",this.faces=t,!!t)for(let a of Object.keys(t)){let s=t[a];s.on("update",this._onFaceUpdate,this),s.on("resize",this._onFaceResize,this),s.on("unload",this._onFaceUpdate,this)}}destroy(){let e=this.faces;if(e)for(let t of Object.keys(e)){let r=e[t];r.off("update",this._onFaceUpdate,this),r.off("resize",this._onFaceResize,this),r.off("unload",this._onFaceUpdate,this)}super.destroy()}_onFaceUpdate(){this.emit("update",this)}_onFaceResize(e){o._validateFaces(this.faces),this.resize(e.width,e.height,e.resolution)}static _validateFaces(e){if(!e.right||!e.left||!e.top||!e.bottom||!e.front||!e.back)throw new Error("[CubeTextureSource] Requires { left, right, top, bottom, front, back } faces.");let t=e.right,r=t.pixelWidth,n=t.pixelHeight,i=t.format,a=t.alphaMode,s=t.resolution;for(let l of Object.keys(e)){let u=e[l];if(u.pixelWidth!==r||u.pixelHeight!==n)throw new Error(`[CubeTextureSource] Face '${String(l)}' has a different size. All faces must match.`);if(u.format!==i)throw new Error(`[CubeTextureSource] Face '${String(l)}' has a different format. All faces must match.`);if(u.alphaMode!==a)throw new Error(`[CubeTextureSource] Face '${String(l)}' has a different alphaMode. All faces must match.`);if(u.resolution!==s)throw new Error(`[CubeTextureSource] Face '${String(l)}' has a different resolution. All faces must match.`)}}};var $n=["left","right","top","bottom","front","back"];function Bc(o,e){let t=e?{...e}:{};delete t.label;let r=Object.keys(t).sort(),n=r.length?`|${r.map(a=>`${a}=${String(t[a])}`).join("&")}`:"";return`cube:${$n.map(a=>o[a]).join(",")}${n}`}var jn=class o extends Ao{constructor(e){super(),this.uid=Co("cubeTexture"),this.destroyed=!1;let{label:t,source:r}=e;this.label=t,this.source=r,this.source.label=this.label??this.source.label}static from(e,t=!1){if(e instanceof Ct)return new o({source:e});let{faces:r,...n}=e,i=null,a=$n.every(f=>typeof r[f]=="string");if(!t&&a&&(i=Bc(r,n),Q.has(i)))return Q.get(i);let s=f=>f.isTexture?f:R.from(f),l={};for(let f of $n)l[f]=s(r[f]).source;let u=new o({source:new Ct({...n,faces:l}),label:n.label});return i&&(Q.set(i,u),u.once("destroy",()=>{Q.has(i)&&Q.remove(i)})),u}destroy(e=!1){this.destroyed||(this.destroyed=!0,e&&this.source.destroy(),this.emit("destroy",this),this.removeAllListeners())}};var Xn=class extends he{constructor(e){typeof e=="function"&&(e={render:e});let{render:t,...r}=e;super({label:"RenderContainer",...r}),this.renderPipeId="customRender",this.batched=!1,t&&(this.render=t),this.containsPoint=e.containsPoint??(()=>!1),this.addBounds=e.addBounds??(()=>!1)}updateBounds(){this._bounds.clear(),this.addBounds(this._bounds)}render(e){}};O.add(wa,Aa);export{Sn as a,wn as b,An as c,Cn as d,Pn as e,Mn as f,Ln as g,Bn as h,Un as i,Fn as j,Rn as k,Gn as l,En as m,On as n,In as o,kn as p,Dn as q,Nn as r,zn as s,Wn as t,Vn as u,_i as v,ko as w,be as x,de as y,kt as z,Nt as A,ul as B,ml as C,hl as D,Dr as E,Yo as F,qo as G,Le as H,Qo as I,bl as J,xt as K,Jt as L,yl as M,_l as N,Ct as O,jn as P,Xn as Q,an as R,fn as S,uc as T,fc as U,gc as V,pn as W,bc as X,uo as Y,vc as Z,Sc as _,wc as $,Ac as aa,Lc as ba};
