(()=>{var R1=Object.create;var Am=Object.defineProperty;var D1=Object.getOwnPropertyDescriptor;var L1=Object.getOwnPropertyNames;var z1=Object.getPrototypeOf,O1=Object.prototype.hasOwnProperty;var fi=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var N1=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of L1(e))!O1.call(t,a)&&a!==n&&Am(t,a,{get:()=>e[a],enumerable:!(i=D1(e,a))||i.enumerable});return t};var on=(t,e,n)=>(n=t!=null?R1(z1(t)):{},N1(e||!t||!t.__esModule?Am(n,"default",{value:t,enumerable:!0}):n,t));var Bm=fi(De=>{"use strict";var $u=Symbol.for("react.transitional.element"),I1=Symbol.for("react.portal"),P1=Symbol.for("react.fragment"),U1=Symbol.for("react.strict_mode"),B1=Symbol.for("react.profiler"),H1=Symbol.for("react.consumer"),F1=Symbol.for("react.context"),G1=Symbol.for("react.forward_ref"),V1=Symbol.for("react.suspense"),k1=Symbol.for("react.memo"),zm=Symbol.for("react.lazy"),W1=Symbol.for("react.activity"),Cm=Symbol.iterator;function q1(t){return t===null||typeof t!="object"?null:(t=Cm&&t[Cm]||t["@@iterator"],typeof t=="function"?t:null)}var Om={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Nm=Object.assign,Im={};function Ds(t,e,n){this.props=t,this.context=e,this.refs=Im,this.updater=n||Om}Ds.prototype.isReactComponent={};Ds.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ds.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Pm(){}Pm.prototype=Ds.prototype;function ef(t,e,n){this.props=t,this.context=e,this.refs=Im,this.updater=n||Om}var tf=ef.prototype=new Pm;tf.constructor=ef;Nm(tf,Ds.prototype);tf.isPureReactComponent=!0;var Rm=Array.isArray;function Ku(){}var lt={H:null,A:null,T:null,S:null},Um=Object.prototype.hasOwnProperty;function nf(t,e,n){var i=n.ref;return{$$typeof:$u,type:t,key:e,ref:i!==void 0?i:null,props:n}}function X1(t,e){return nf(t.type,e,t.props)}function af(t){return typeof t=="object"&&t!==null&&t.$$typeof===$u}function Y1(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Dm=/\/+/g;function ju(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Y1(""+t.key):e.toString(36)}function Z1(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Ku,Ku):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Rs(t,e,n,i,a){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case $u:case I1:r=!0;break;case zm:return r=t._init,Rs(r(t._payload),e,n,i,a)}}if(r)return a=a(t),r=i===""?"."+ju(t,0):i,Rm(a)?(n="",r!=null&&(n=r.replace(Dm,"$&/")+"/"),Rs(a,e,n,"",function(c){return c})):a!=null&&(af(a)&&(a=X1(a,n+(a.key==null||t&&t.key===a.key?"":(""+a.key).replace(Dm,"$&/")+"/")+r)),e.push(a)),1;r=0;var o=i===""?".":i+":";if(Rm(t))for(var l=0;l<t.length;l++)i=t[l],s=o+ju(i,l),r+=Rs(i,e,n,s,a);else if(l=q1(t),typeof l=="function")for(t=l.call(t),l=0;!(i=t.next()).done;)i=i.value,s=o+ju(i,l++),r+=Rs(i,e,n,s,a);else if(s==="object"){if(typeof t.then=="function")return Rs(Z1(t),e,n,i,a);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function Ml(t,e,n){if(t==null)return t;var i=[],a=0;return Rs(t,i,"","",function(s){return e.call(n,s,a++)}),i}function J1(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Lm=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Q1={map:Ml,forEach:function(t,e,n){Ml(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Ml(t,function(){e++}),e},toArray:function(t){return Ml(t,function(e){return e})||[]},only:function(t){if(!af(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};De.Activity=W1;De.Children=Q1;De.Component=Ds;De.Fragment=P1;De.Profiler=B1;De.PureComponent=ef;De.StrictMode=U1;De.Suspense=V1;De.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=lt;De.__COMPILER_RUNTIME={__proto__:null,c:function(t){return lt.H.useMemoCache(t)}};De.cache=function(t){return function(){return t.apply(null,arguments)}};De.cacheSignal=function(){return null};De.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var i=Nm({},t.props),a=t.key;if(e!=null)for(s in e.key!==void 0&&(a=""+e.key),e)!Um.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(i[s]=e[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];i.children=r}return nf(t.type,a,i)};De.createContext=function(t){return t={$$typeof:F1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:H1,_context:t},t};De.createElement=function(t,e,n){var i,a={},s=null;if(e!=null)for(i in e.key!==void 0&&(s=""+e.key),e)Um.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=e[i]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];a.children=o}if(t&&t.defaultProps)for(i in r=t.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return nf(t,s,a)};De.createRef=function(){return{current:null}};De.forwardRef=function(t){return{$$typeof:G1,render:t}};De.isValidElement=af;De.lazy=function(t){return{$$typeof:zm,_payload:{_status:-1,_result:t},_init:J1}};De.memo=function(t,e){return{$$typeof:k1,type:t,compare:e===void 0?null:e}};De.startTransition=function(t){var e=lt.T,n={};lt.T=n;try{var i=t(),a=lt.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Ku,Lm)}catch(s){Lm(s)}finally{e!==null&&n.types!==null&&(e.types=n.types),lt.T=e}};De.unstable_useCacheRefresh=function(){return lt.H.useCacheRefresh()};De.use=function(t){return lt.H.use(t)};De.useActionState=function(t,e,n){return lt.H.useActionState(t,e,n)};De.useCallback=function(t,e){return lt.H.useCallback(t,e)};De.useContext=function(t){return lt.H.useContext(t)};De.useDebugValue=function(){};De.useDeferredValue=function(t,e){return lt.H.useDeferredValue(t,e)};De.useEffect=function(t,e){return lt.H.useEffect(t,e)};De.useEffectEvent=function(t){return lt.H.useEffectEvent(t)};De.useId=function(){return lt.H.useId()};De.useImperativeHandle=function(t,e,n){return lt.H.useImperativeHandle(t,e,n)};De.useInsertionEffect=function(t,e){return lt.H.useInsertionEffect(t,e)};De.useLayoutEffect=function(t,e){return lt.H.useLayoutEffect(t,e)};De.useMemo=function(t,e){return lt.H.useMemo(t,e)};De.useOptimistic=function(t,e){return lt.H.useOptimistic(t,e)};De.useReducer=function(t,e,n){return lt.H.useReducer(t,e,n)};De.useRef=function(t){return lt.H.useRef(t)};De.useState=function(t){return lt.H.useState(t)};De.useSyncExternalStore=function(t,e,n){return lt.H.useSyncExternalStore(t,e,n)};De.useTransition=function(){return lt.H.useTransition()};De.version="19.2.3"});var ia=fi((oC,Hm)=>{"use strict";Hm.exports=Bm()});var Jm=fi(pt=>{"use strict";function lf(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,a=t[i];if(0<Sl(a,e))t[i]=e,t[n]=a,n=i;else break e}}function hi(t){return t.length===0?null:t[0]}function El(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,a=t.length,s=a>>>1;i<s;){var r=2*(i+1)-1,o=t[r],l=r+1,c=t[l];if(0>Sl(o,n))l<a&&0>Sl(c,o)?(t[i]=c,t[l]=n,i=l):(t[i]=o,t[r]=n,i=r);else if(l<a&&0>Sl(c,n))t[i]=c,t[l]=n,i=l;else break e}}return e}function Sl(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}pt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Fm=performance,pt.unstable_now=function(){return Fm.now()}):(sf=Date,Gm=sf.now(),pt.unstable_now=function(){return sf.now()-Gm});var Fm,sf,Gm,Ei=[],aa=[],j1=1,Un=null,Qt=3,cf=!1,$r=!1,eo=!1,uf=!1,Wm=typeof setTimeout=="function"?setTimeout:null,qm=typeof clearTimeout=="function"?clearTimeout:null,Vm=typeof setImmediate<"u"?setImmediate:null;function wl(t){for(var e=hi(aa);e!==null;){if(e.callback===null)El(aa);else if(e.startTime<=t)El(aa),e.sortIndex=e.expirationTime,lf(Ei,e);else break;e=hi(aa)}}function ff(t){if(eo=!1,wl(t),!$r)if(hi(Ei)!==null)$r=!0,zs||(zs=!0,Ls());else{var e=hi(aa);e!==null&&hf(ff,e.startTime-t)}}var zs=!1,to=-1,Xm=5,Ym=-1;function Zm(){return uf?!0:!(pt.unstable_now()-Ym<Xm)}function rf(){if(uf=!1,zs){var t=pt.unstable_now();Ym=t;var e=!0;try{e:{$r=!1,eo&&(eo=!1,qm(to),to=-1),cf=!0;var n=Qt;try{t:{for(wl(t),Un=hi(Ei);Un!==null&&!(Un.expirationTime>t&&Zm());){var i=Un.callback;if(typeof i=="function"){Un.callback=null,Qt=Un.priorityLevel;var a=i(Un.expirationTime<=t);if(t=pt.unstable_now(),typeof a=="function"){Un.callback=a,wl(t),e=!0;break t}Un===hi(Ei)&&El(Ei),wl(t)}else El(Ei);Un=hi(Ei)}if(Un!==null)e=!0;else{var s=hi(aa);s!==null&&hf(ff,s.startTime-t),e=!1}}break e}finally{Un=null,Qt=n,cf=!1}e=void 0}}finally{e?Ls():zs=!1}}}var Ls;typeof Vm=="function"?Ls=function(){Vm(rf)}:typeof MessageChannel<"u"?(of=new MessageChannel,km=of.port2,of.port1.onmessage=rf,Ls=function(){km.postMessage(null)}):Ls=function(){Wm(rf,0)};var of,km;function hf(t,e){to=Wm(function(){t(pt.unstable_now())},e)}pt.unstable_IdlePriority=5;pt.unstable_ImmediatePriority=1;pt.unstable_LowPriority=4;pt.unstable_NormalPriority=3;pt.unstable_Profiling=null;pt.unstable_UserBlockingPriority=2;pt.unstable_cancelCallback=function(t){t.callback=null};pt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Xm=0<t?Math.floor(1e3/t):5};pt.unstable_getCurrentPriorityLevel=function(){return Qt};pt.unstable_next=function(t){switch(Qt){case 1:case 2:case 3:var e=3;break;default:e=Qt}var n=Qt;Qt=e;try{return t()}finally{Qt=n}};pt.unstable_requestPaint=function(){uf=!0};pt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Qt;Qt=t;try{return e()}finally{Qt=n}};pt.unstable_scheduleCallback=function(t,e,n){var i=pt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=n+a,t={id:j1++,callback:e,priorityLevel:t,startTime:n,expirationTime:a,sortIndex:-1},n>i?(t.sortIndex=n,lf(aa,t),hi(Ei)===null&&t===hi(aa)&&(eo?(qm(to),to=-1):eo=!0,hf(ff,n-i))):(t.sortIndex=a,lf(Ei,t),$r||cf||($r=!0,zs||(zs=!0,Ls()))),t};pt.unstable_shouldYield=Zm;pt.unstable_wrapCallback=function(t){var e=Qt;return function(){var n=Qt;Qt=e;try{return t.apply(this,arguments)}finally{Qt=n}}}});var jm=fi((cC,Qm)=>{"use strict";Qm.exports=Jm()});var $m=fi(nn=>{"use strict";var K1=ia();function Km(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function sa(){}var tn={d:{f:sa,r:function(){throw Error(Km(522))},D:sa,C:sa,L:sa,m:sa,X:sa,S:sa,M:sa},p:0,findDOMNode:null},$1=Symbol.for("react.portal");function eb(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:$1,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}var no=K1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Tl(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=tn;nn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Km(299));return eb(t,e,null,n)};nn.flushSync=function(t){var e=no.T,n=tn.p;try{if(no.T=null,tn.p=2,t)return t()}finally{no.T=e,tn.p=n,tn.d.f()}};nn.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,tn.d.C(t,e))};nn.prefetchDNS=function(t){typeof t=="string"&&tn.d.D(t)};nn.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var n=e.as,i=Tl(n,e.crossOrigin),a=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?tn.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:s}):n==="script"&&tn.d.X(t,{crossOrigin:i,integrity:a,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};nn.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=Tl(e.as,e.crossOrigin);tn.d.M(t,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&tn.d.M(t)};nn.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,i=Tl(n,e.crossOrigin);tn.d.L(t,n,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};nn.preloadModule=function(t,e){if(typeof t=="string")if(e){var n=Tl(e.as,e.crossOrigin);tn.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else tn.d.m(t)};nn.requestFormReset=function(t){tn.d.r(t)};nn.unstable_batchedUpdates=function(t,e){return t(e)};nn.useFormState=function(t,e,n){return no.H.useFormState(t,e,n)};nn.useFormStatus=function(){return no.H.useHostTransitionStatus()};nn.version="19.2.3"});var ng=fi((fC,tg)=>{"use strict";function eg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(eg)}catch(t){console.error(t)}}eg(),tg.exports=$m()});var px=fi(jc=>{"use strict";var Lt=jm(),C0=ia(),tb=ng();function Z(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function R0(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ko(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function D0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function L0(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function ig(t){if(ko(t)!==t)throw Error(Z(188))}function nb(t){var e=t.alternate;if(!e){if(e=ko(t),e===null)throw Error(Z(188));return e!==t?null:t}for(var n=t,i=e;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return ig(a),t;if(s===i)return ig(a),e;s=s.sibling}throw Error(Z(188))}if(n.return!==i.return)n=a,i=s;else{for(var r=!1,o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r)throw Error(Z(189))}}if(n.alternate!==i)throw Error(Z(190))}if(n.tag!==3)throw Error(Z(188));return n.stateNode.current===n?t:e}function z0(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=z0(t),e!==null)return e;t=t.sibling}return null}var ft=Object.assign,ib=Symbol.for("react.element"),Al=Symbol.for("react.transitional.element"),uo=Symbol.for("react.portal"),Bs=Symbol.for("react.fragment"),O0=Symbol.for("react.strict_mode"),Xf=Symbol.for("react.profiler"),N0=Symbol.for("react.consumer"),Oi=Symbol.for("react.context"),Gh=Symbol.for("react.forward_ref"),Yf=Symbol.for("react.suspense"),Zf=Symbol.for("react.suspense_list"),Vh=Symbol.for("react.memo"),ra=Symbol.for("react.lazy"),Jf=Symbol.for("react.activity"),ab=Symbol.for("react.memo_cache_sentinel"),ag=Symbol.iterator;function io(t){return t===null||typeof t!="object"?null:(t=ag&&t[ag]||t["@@iterator"],typeof t=="function"?t:null)}var sb=Symbol.for("react.client.reference");function Qf(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===sb?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Bs:return"Fragment";case Xf:return"Profiler";case O0:return"StrictMode";case Yf:return"Suspense";case Zf:return"SuspenseList";case Jf:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case uo:return"Portal";case Oi:return t.displayName||"Context";case N0:return(t._context.displayName||"Context")+".Consumer";case Gh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Vh:return e=t.displayName||null,e!==null?e:Qf(t.type)||"Memo";case ra:e=t._payload,t=t._init;try{return Qf(t(e))}catch{}}return null}var fo=Array.isArray,Ce=C0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Qe=tb.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ka={pending:!1,data:null,method:null,action:null},jf=[],Hs=-1;function vi(t){return{current:t}}function Ft(t){0>Hs||(t.current=jf[Hs],jf[Hs]=null,Hs--)}function ot(t,e){Hs++,jf[Hs]=t.current,t.current=e}var gi=vi(null),Ro=vi(null),va=vi(null),rc=vi(null);function oc(t,e){switch(ot(va,e),ot(Ro,t),ot(gi,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?f0(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=f0(e),t=ex(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ft(gi),ot(gi,t)}function ir(){Ft(gi),Ft(Ro),Ft(va)}function Kf(t){t.memoizedState!==null&&ot(rc,t);var e=gi.current,n=ex(e,t.type);e!==n&&(ot(Ro,t),ot(gi,n))}function lc(t){Ro.current===t&&(Ft(gi),Ft(Ro)),rc.current===t&&(Ft(rc),Fo._currentValue=Ka)}var df,sg;function Za(t){if(df===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);df=e&&e[1]||"",sg=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+df+t+sg}var pf=!1;function mf(t,e){if(!t||pf)return"";pf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(d){var u=d}Reflect.construct(t,[],h)}else{try{h.call()}catch(d){u=d}t.call(h.prototype)}}else{try{throw Error()}catch(d){u=d}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(d){if(d&&u&&typeof d.stack=="string")return[d.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(a=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(i===l.length||a===c.length)for(i=l.length-1,a=c.length-1;1<=i&&0<=a&&l[i]!==c[a];)a--;for(;1<=i&&0<=a;i--,a--)if(l[i]!==c[a]){if(i!==1||a!==1)do if(i--,a--,0>a||l[i]!==c[a]){var f=`
`+l[i].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=i&&0<=a);break}}}finally{pf=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?Za(n):""}function rb(t,e){switch(t.tag){case 26:case 27:case 5:return Za(t.type);case 16:return Za("Lazy");case 13:return t.child!==e&&e!==null?Za("Suspense Fallback"):Za("Suspense");case 19:return Za("SuspenseList");case 0:case 15:return mf(t.type,!1);case 11:return mf(t.type.render,!1);case 1:return mf(t.type,!0);case 31:return Za("Activity");default:return""}}function rg(t){try{var e="",n=null;do e+=rb(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var $f=Object.prototype.hasOwnProperty,kh=Lt.unstable_scheduleCallback,gf=Lt.unstable_cancelCallback,ob=Lt.unstable_shouldYield,lb=Lt.unstable_requestPaint,bn=Lt.unstable_now,cb=Lt.unstable_getCurrentPriorityLevel,I0=Lt.unstable_ImmediatePriority,P0=Lt.unstable_UserBlockingPriority,cc=Lt.unstable_NormalPriority,ub=Lt.unstable_LowPriority,U0=Lt.unstable_IdlePriority,fb=Lt.log,hb=Lt.unstable_setDisableYieldValue,Wo=null,Mn=null;function ha(t){if(typeof fb=="function"&&hb(t),Mn&&typeof Mn.setStrictMode=="function")try{Mn.setStrictMode(Wo,t)}catch{}}var Sn=Math.clz32?Math.clz32:mb,db=Math.log,pb=Math.LN2;function mb(t){return t>>>=0,t===0?32:31-(db(t)/pb|0)|0}var Cl=256,Rl=262144,Dl=4194304;function Ja(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ic(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var a=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=i&134217727;return o!==0?(i=o&~s,i!==0?a=Ja(i):(r&=o,r!==0?a=Ja(r):n||(n=o&~t,n!==0&&(a=Ja(n))))):(o=i&~s,o!==0?a=Ja(o):r!==0?a=Ja(r):n||(n=i&~t,n!==0&&(a=Ja(n)))),a===0?0:e!==0&&e!==a&&(e&s)===0&&(s=a&-a,n=e&-e,s>=n||s===32&&(n&4194048)!==0)?e:a}function qo(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function gb(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function B0(){var t=Dl;return Dl<<=1,(Dl&62914560)===0&&(Dl=4194304),t}function vf(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Xo(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function vb(t,e,n,i,a,s){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,c=t.hiddenUpdates;for(n=r&~n;0<n;){var f=31-Sn(n),h=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var d=u[f];d!==null&&(d.lane&=-536870913)}n&=~h}i!==0&&H0(t,i,0),s!==0&&a===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function H0(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-Sn(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function F0(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Sn(n),a=1<<i;a&e|t[i]&e&&(t[i]|=e),n&=~a}}function G0(t,e){var n=e&-e;return n=(n&42)!==0?1:Wh(n),(n&(t.suspendedLanes|e))!==0?0:n}function Wh(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function qh(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function V0(){var t=Qe.p;return t!==0?t:(t=window.event,t===void 0?32:fx(t.type))}function og(t,e){var n=Qe.p;try{return Qe.p=t,e()}finally{Qe.p=n}}var Da=Math.random().toString(36).slice(2),Wt="__reactFiber$"+Da,dn="__reactProps$"+Da,pr="__reactContainer$"+Da,eh="__reactEvents$"+Da,yb="__reactListeners$"+Da,xb="__reactHandles$"+Da,lg="__reactResources$"+Da,Yo="__reactMarker$"+Da;function Xh(t){delete t[Wt],delete t[dn],delete t[eh],delete t[yb],delete t[xb]}function Fs(t){var e=t[Wt];if(e)return e;for(var n=t.parentNode;n;){if(e=n[pr]||n[Wt]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=g0(t);t!==null;){if(n=t[Wt])return n;t=g0(t)}return e}t=n,n=t.parentNode}return null}function mr(t){if(t=t[Wt]||t[pr]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function ho(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(Z(33))}function Qs(t){var e=t[lg];return e||(e=t[lg]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ht(t){t[Yo]=!0}var k0=new Set,W0={};function ls(t,e){ar(t,e),ar(t+"Capture",e)}function ar(t,e){for(W0[t]=e,t=0;t<e.length;t++)k0.add(e[t])}var _b=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),cg={},ug={};function bb(t){return $f.call(ug,t)?!0:$f.call(cg,t)?!1:_b.test(t)?ug[t]=!0:(cg[t]=!0,!1)}function ql(t,e,n){if(bb(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function Ll(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Ti(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Hn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function q0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Mb(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,s=i.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return a.call(this)},set:function(r){n=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function th(t){if(!t._valueTracker){var e=q0(t)?"checked":"value";t._valueTracker=Mb(t,e,""+t[e])}}function X0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=q0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function uc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Sb=/[\n"\\]/g;function Vn(t){return t.replace(Sb,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function nh(t,e,n,i,a,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Hn(e)):t.value!==""+Hn(e)&&(t.value=""+Hn(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?ih(t,r,Hn(e)):n!=null?ih(t,r,Hn(n)):i!=null&&t.removeAttribute("value"),a==null&&s!=null&&(t.defaultChecked=!!s),a!=null&&(t.checked=a&&typeof a!="function"&&typeof a!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+Hn(o):t.removeAttribute("name")}function Y0(t,e,n,i,a,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){th(t);return}n=n!=null?""+Hn(n):"",e=e!=null?""+Hn(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),th(t)}function ih(t,e,n){e==="number"&&uc(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function js(t,e,n,i){if(t=t.options,e){e={};for(var a=0;a<n.length;a++)e["$"+n[a]]=!0;for(n=0;n<t.length;n++)a=e.hasOwnProperty("$"+t[n].value),t[n].selected!==a&&(t[n].selected=a),a&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Hn(n),e=null,a=0;a<t.length;a++){if(t[a].value===n){t[a].selected=!0,i&&(t[a].defaultSelected=!0);return}e!==null||t[a].disabled||(e=t[a])}e!==null&&(e.selected=!0)}}function Z0(t,e,n){if(e!=null&&(e=""+Hn(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Hn(n):""}function J0(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(Z(92));if(fo(i)){if(1<i.length)throw Error(Z(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Hn(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),th(t)}function sr(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var wb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function fg(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!="number"||n===0||wb.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function Q0(t,e,n){if(e!=null&&typeof e!="object")throw Error(Z(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var a in e)i=e[a],e.hasOwnProperty(a)&&n[a]!==i&&fg(t,a,i)}else for(var s in e)e.hasOwnProperty(s)&&fg(t,s,e[s])}function Yh(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Eb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Tb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Xl(t){return Tb.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ni(){}var ah=null;function Zh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Gs=null,Ks=null;function hg(t){var e=mr(t);if(e&&(t=e.stateNode)){var n=t[dn]||null;e:switch(t=e.stateNode,e.type){case"input":if(nh(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Vn(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var a=i[dn]||null;if(!a)throw Error(Z(90));nh(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&X0(i)}break e;case"textarea":Z0(t,n.value,n.defaultValue);break e;case"select":e=n.value,e!=null&&js(t,!!n.multiple,e,!1)}}}var yf=!1;function j0(t,e,n){if(yf)return t(e,n);yf=!0;try{var i=t(e);return i}finally{if(yf=!1,(Gs!==null||Ks!==null)&&(Yc(),Gs&&(e=Gs,t=Ks,Ks=Gs=null,hg(e),t)))for(e=0;e<t.length;e++)hg(t[e])}}function Do(t,e){var n=t.stateNode;if(n===null)return null;var i=n[dn]||null;if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Z(231,e,typeof n));return n}var Hi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sh=!1;if(Hi)try{Os={},Object.defineProperty(Os,"passive",{get:function(){sh=!0}}),window.addEventListener("test",Os,Os),window.removeEventListener("test",Os,Os)}catch{sh=!1}var Os,da=null,Jh=null,Yl=null;function K0(){if(Yl)return Yl;var t,e=Jh,n=e.length,i,a="value"in da?da.value:da.textContent,s=a.length;for(t=0;t<n&&e[t]===a[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===a[s-i];i++);return Yl=a.slice(t,1<i?1-i:void 0)}function Zl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function zl(){return!0}function dg(){return!1}function pn(t){function e(n,i,a,s,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?zl:dg,this.isPropagationStopped=dg,this}return ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=zl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=zl)},persist:function(){},isPersistent:zl}),e}var cs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pc=pn(cs),Zo=ft({},cs,{view:0,detail:0}),Ab=pn(Zo),xf,_f,ao,Uc=ft({},Zo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ao&&(ao&&t.type==="mousemove"?(xf=t.screenX-ao.screenX,_f=t.screenY-ao.screenY):_f=xf=0,ao=t),xf)},movementY:function(t){return"movementY"in t?t.movementY:_f}}),pg=pn(Uc),Cb=ft({},Uc,{dataTransfer:0}),Rb=pn(Cb),Db=ft({},Zo,{relatedTarget:0}),bf=pn(Db),Lb=ft({},cs,{animationName:0,elapsedTime:0,pseudoElement:0}),zb=pn(Lb),Ob=ft({},cs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Nb=pn(Ob),Ib=ft({},cs,{data:0}),mg=pn(Ib),Pb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ub={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Bb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Hb(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Bb[t])?!!e[t]:!1}function Qh(){return Hb}var Fb=ft({},Zo,{key:function(t){if(t.key){var e=Pb[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Zl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ub[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qh,charCode:function(t){return t.type==="keypress"?Zl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Zl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Gb=pn(Fb),Vb=ft({},Uc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gg=pn(Vb),kb=ft({},Zo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qh}),Wb=pn(kb),qb=ft({},cs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xb=pn(qb),Yb=ft({},Uc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Zb=pn(Yb),Jb=ft({},cs,{newState:0,oldState:0}),Qb=pn(Jb),jb=[9,13,27,32],jh=Hi&&"CompositionEvent"in window,go=null;Hi&&"documentMode"in document&&(go=document.documentMode);var Kb=Hi&&"TextEvent"in window&&!go,$0=Hi&&(!jh||go&&8<go&&11>=go),vg=" ",yg=!1;function ev(t,e){switch(t){case"keyup":return jb.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function tv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Vs=!1;function $b(t,e){switch(t){case"compositionend":return tv(e);case"keypress":return e.which!==32?null:(yg=!0,vg);case"textInput":return t=e.data,t===vg&&yg?null:t;default:return null}}function eM(t,e){if(Vs)return t==="compositionend"||!jh&&ev(t,e)?(t=K0(),Yl=Jh=da=null,Vs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return $0&&e.locale!=="ko"?null:e.data;default:return null}}var tM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!tM[t.type]:e==="textarea"}function nv(t,e,n,i){Gs?Ks?Ks.push(i):Ks=[i]:Gs=i,e=Cc(e,"onChange"),0<e.length&&(n=new Pc("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var vo=null,Lo=null;function nM(t){jy(t,0)}function Bc(t){var e=ho(t);if(X0(e))return t}function _g(t,e){if(t==="change")return e}var iv=!1;Hi&&(Hi?(Nl="oninput"in document,Nl||(Mf=document.createElement("div"),Mf.setAttribute("oninput","return;"),Nl=typeof Mf.oninput=="function"),Ol=Nl):Ol=!1,iv=Ol&&(!document.documentMode||9<document.documentMode));var Ol,Nl,Mf;function bg(){vo&&(vo.detachEvent("onpropertychange",av),Lo=vo=null)}function av(t){if(t.propertyName==="value"&&Bc(Lo)){var e=[];nv(e,Lo,t,Zh(t)),j0(nM,e)}}function iM(t,e,n){t==="focusin"?(bg(),vo=e,Lo=n,vo.attachEvent("onpropertychange",av)):t==="focusout"&&bg()}function aM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Bc(Lo)}function sM(t,e){if(t==="click")return Bc(e)}function rM(t,e){if(t==="input"||t==="change")return Bc(e)}function oM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var En=typeof Object.is=="function"?Object.is:oM;function zo(t,e){if(En(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!$f.call(e,a)||!En(t[a],e[a]))return!1}return!0}function Mg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Sg(t,e){var n=Mg(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Mg(n)}}function sv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?sv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function rv(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=uc(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=uc(t.document)}return e}function Kh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var lM=Hi&&"documentMode"in document&&11>=document.documentMode,ks=null,rh=null,yo=null,oh=!1;function wg(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;oh||ks==null||ks!==uc(i)||(i=ks,"selectionStart"in i&&Kh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),yo&&zo(yo,i)||(yo=i,i=Cc(rh,"onSelect"),0<i.length&&(e=new Pc("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ks)))}function Ya(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ws={animationend:Ya("Animation","AnimationEnd"),animationiteration:Ya("Animation","AnimationIteration"),animationstart:Ya("Animation","AnimationStart"),transitionrun:Ya("Transition","TransitionRun"),transitionstart:Ya("Transition","TransitionStart"),transitioncancel:Ya("Transition","TransitionCancel"),transitionend:Ya("Transition","TransitionEnd")},Sf={},ov={};Hi&&(ov=document.createElement("div").style,"AnimationEvent"in window||(delete Ws.animationend.animation,delete Ws.animationiteration.animation,delete Ws.animationstart.animation),"TransitionEvent"in window||delete Ws.transitionend.transition);function us(t){if(Sf[t])return Sf[t];if(!Ws[t])return t;var e=Ws[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in ov)return Sf[t]=e[n];return t}var lv=us("animationend"),cv=us("animationiteration"),uv=us("animationstart"),cM=us("transitionrun"),uM=us("transitionstart"),fM=us("transitioncancel"),fv=us("transitionend"),hv=new Map,lh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");lh.push("scrollEnd");function ei(t,e){hv.set(t,e),ls(e,[t])}var fc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Bn=[],qs=0,$h=0;function Hc(){for(var t=qs,e=$h=qs=0;e<t;){var n=Bn[e];Bn[e++]=null;var i=Bn[e];Bn[e++]=null;var a=Bn[e];Bn[e++]=null;var s=Bn[e];if(Bn[e++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&dv(n,a,s)}}function Fc(t,e,n,i){Bn[qs++]=t,Bn[qs++]=e,Bn[qs++]=n,Bn[qs++]=i,$h|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function ed(t,e,n,i){return Fc(t,e,n,i),hc(t)}function fs(t,e){return Fc(t,null,null,e),hc(t)}function dv(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var a=!1,s=t.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(a=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,a&&e!==null&&(a=31-Sn(n),t=s.hiddenUpdates,i=t[a],i===null?t[a]=[e]:i.push(e),e.lane=n|536870912),s):null}function hc(t){if(50<Ao)throw Ao=0,Rh=null,Error(Z(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Xs={};function hM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xn(t,e,n,i){return new hM(t,e,n,i)}function td(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Pi(t,e){var n=t.alternate;return n===null?(n=xn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function pv(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Jl(t,e,n,i,a,s){var r=0;if(i=t,typeof t=="function")td(t)&&(r=1);else if(typeof t=="string")r=mS(t,n,gi.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Jf:return t=xn(31,n,e,a),t.elementType=Jf,t.lanes=s,t;case Bs:return $a(n.children,a,s,e);case O0:r=8,a|=24;break;case Xf:return t=xn(12,n,e,a|2),t.elementType=Xf,t.lanes=s,t;case Yf:return t=xn(13,n,e,a),t.elementType=Yf,t.lanes=s,t;case Zf:return t=xn(19,n,e,a),t.elementType=Zf,t.lanes=s,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Oi:r=10;break e;case N0:r=9;break e;case Gh:r=11;break e;case Vh:r=14;break e;case ra:r=16,i=null;break e}r=29,n=Error(Z(130,t===null?"null":typeof t,"")),i=null}return e=xn(r,n,e,a),e.elementType=t,e.type=i,e.lanes=s,e}function $a(t,e,n,i){return t=xn(7,t,i,e),t.lanes=n,t}function wf(t,e,n){return t=xn(6,t,null,e),t.lanes=n,t}function mv(t){var e=xn(18,null,null,0);return e.stateNode=t,e}function Ef(t,e,n){return e=xn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Eg=new WeakMap;function kn(t,e){if(typeof t=="object"&&t!==null){var n=Eg.get(t);return n!==void 0?n:(e={value:t,source:e,stack:rg(e)},Eg.set(t,e),e)}return{value:t,source:e,stack:rg(e)}}var Ys=[],Zs=0,dc=null,Oo=0,Fn=[],Gn=0,Ta=null,di=1,pi="";function Li(t,e){Ys[Zs++]=Oo,Ys[Zs++]=dc,dc=t,Oo=e}function gv(t,e,n){Fn[Gn++]=di,Fn[Gn++]=pi,Fn[Gn++]=Ta,Ta=t;var i=di;t=pi;var a=32-Sn(i)-1;i&=~(1<<a),n+=1;var s=32-Sn(e)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,di=1<<32-Sn(e)+a|n<<a|i,pi=s+t}else di=1<<s|n<<a|i,pi=t}function nd(t){t.return!==null&&(Li(t,1),gv(t,1,0))}function id(t){for(;t===dc;)dc=Ys[--Zs],Ys[Zs]=null,Oo=Ys[--Zs],Ys[Zs]=null;for(;t===Ta;)Ta=Fn[--Gn],Fn[Gn]=null,pi=Fn[--Gn],Fn[Gn]=null,di=Fn[--Gn],Fn[Gn]=null}function vv(t,e){Fn[Gn++]=di,Fn[Gn++]=pi,Fn[Gn++]=Ta,di=e.id,pi=e.overflow,Ta=t}var qt=null,ut=null,Ge=!1,ya=null,Wn=!1,ch=Error(Z(519));function Aa(t){var e=Error(Z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw No(kn(e,t)),ch}function Tg(t){var e=t.stateNode,n=t.type,i=t.memoizedProps;switch(e[Wt]=t,e[dn]=i,n){case"dialog":Be("cancel",e),Be("close",e);break;case"iframe":case"object":case"embed":Be("load",e);break;case"video":case"audio":for(n=0;n<Bo.length;n++)Be(Bo[n],e);break;case"source":Be("error",e);break;case"img":case"image":case"link":Be("error",e),Be("load",e);break;case"details":Be("toggle",e);break;case"input":Be("invalid",e),Y0(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Be("invalid",e);break;case"textarea":Be("invalid",e),J0(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||$y(e.textContent,n)?(i.popover!=null&&(Be("beforetoggle",e),Be("toggle",e)),i.onScroll!=null&&Be("scroll",e),i.onScrollEnd!=null&&Be("scrollend",e),i.onClick!=null&&(e.onclick=Ni),e=!0):e=!1,e||Aa(t,!0)}function Ag(t){for(qt=t.return;qt;)switch(qt.tag){case 5:case 31:case 13:Wn=!1;return;case 27:case 3:Wn=!0;return;default:qt=qt.return}}function Ns(t){if(t!==qt)return!1;if(!Ge)return Ag(t),Ge=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||Nh(t.type,t.memoizedProps)),n=!n),n&&ut&&Aa(t),Ag(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Z(317));ut=m0(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Z(317));ut=m0(t)}else e===27?(e=ut,La(t.type)?(t=Bh,Bh=null,ut=t):ut=e):ut=qt?Xn(t.stateNode.nextSibling):null;return!0}function is(){ut=qt=null,Ge=!1}function Tf(){var t=ya;return t!==null&&(fn===null?fn=t:fn.push.apply(fn,t),ya=null),t}function No(t){ya===null?ya=[t]:ya.push(t)}var uh=vi(null),hs=null,Ii=null;function la(t,e,n){ot(uh,e._currentValue),e._currentValue=n}function Ui(t){t._currentValue=uh.current,Ft(uh)}function fh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function hh(t,e,n,i){var a=t.child;for(a!==null&&(a.return=t);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=a;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),fh(s.return,n,t),i||(r=null);break e}s=o.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(Z(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),fh(r,n,t),r=null}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===t){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function gr(t,e,n,i){t=null;for(var a=e,s=!1;a!==null;){if(!s){if((a.flags&524288)!==0)s=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(Z(387));if(r=r.memoizedProps,r!==null){var o=a.type;En(a.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(a===rc.current){if(r=a.alternate,r===null)throw Error(Z(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(t!==null?t.push(Fo):t=[Fo])}a=a.return}t!==null&&hh(e,t,n,i),e.flags|=262144}function pc(t){for(t=t.firstContext;t!==null;){if(!En(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function as(t){hs=t,Ii=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Xt(t){return yv(hs,t)}function Il(t,e){return hs===null&&as(t),yv(t,e)}function yv(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Ii===null){if(t===null)throw Error(Z(308));Ii=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Ii=Ii.next=e;return n}var dM=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},pM=Lt.unstable_scheduleCallback,mM=Lt.unstable_NormalPriority,At={$$typeof:Oi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ad(){return{controller:new dM,data:new Map,refCount:0}}function Jo(t){t.refCount--,t.refCount===0&&pM(mM,function(){t.controller.abort()})}var xo=null,dh=0,rr=0,$s=null;function gM(t,e){if(xo===null){var n=xo=[];dh=0,rr=Rd(),$s={status:"pending",value:void 0,then:function(i){n.push(i)}}}return dh++,e.then(Cg,Cg),e}function Cg(){if(--dh===0&&xo!==null){$s!==null&&($s.status="fulfilled");var t=xo;xo=null,rr=0,$s=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function vM(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var a=0;a<n.length;a++)(0,n[a])(e)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var Rg=Ce.S;Ce.S=function(t,e){zy=bn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&gM(t,e),Rg!==null&&Rg(t,e)};var es=vi(null);function sd(){var t=es.current;return t!==null?t:at.pooledCache}function Ql(t,e){e===null?ot(es,es.current):ot(es,e.pool)}function xv(){var t=sd();return t===null?null:{parent:At._currentValue,pool:t}}var vr=Error(Z(460)),rd=Error(Z(474)),Gc=Error(Z(542)),mc={then:function(){}};function Dg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function _v(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Ni,Ni),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,zg(t),t;default:if(typeof e.status=="string")e.then(Ni,Ni);else{if(t=at,t!==null&&100<t.shellSuspendCounter)throw Error(Z(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var a=e;a.status="fulfilled",a.value=i}},function(i){if(e.status==="pending"){var a=e;a.status="rejected",a.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,zg(t),t}throw ts=e,vr}}function Qa(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ts=n,vr):n}}var ts=null;function Lg(){if(ts===null)throw Error(Z(459));var t=ts;return ts=null,t}function zg(t){if(t===vr||t===Gc)throw Error(Z(483))}var er=null,Io=0;function Pl(t){var e=Io;return Io+=1,er===null&&(er=[]),_v(er,t,e)}function so(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Ul(t,e){throw e.$$typeof===ib?Error(Z(525)):(t=Object.prototype.toString.call(e),Error(Z(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function bv(t){function e(g,v){if(t){var y=g.deletions;y===null?(g.deletions=[v],g.flags|=16):y.push(v)}}function n(g,v){if(!t)return null;for(;v!==null;)e(g,v),v=v.sibling;return null}function i(g){for(var v=new Map;g!==null;)g.key!==null?v.set(g.key,g):v.set(g.index,g),g=g.sibling;return v}function a(g,v){return g=Pi(g,v),g.index=0,g.sibling=null,g}function s(g,v,y){return g.index=y,t?(y=g.alternate,y!==null?(y=y.index,y<v?(g.flags|=67108866,v):y):(g.flags|=67108866,v)):(g.flags|=1048576,v)}function r(g){return t&&g.alternate===null&&(g.flags|=67108866),g}function o(g,v,y,_){return v===null||v.tag!==6?(v=wf(y,g.mode,_),v.return=g,v):(v=a(v,y),v.return=g,v)}function l(g,v,y,_){var S=y.type;return S===Bs?f(g,v,y.props.children,_,y.key):v!==null&&(v.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===ra&&Qa(S)===v.type)?(v=a(v,y.props),so(v,y),v.return=g,v):(v=Jl(y.type,y.key,y.props,null,g.mode,_),so(v,y),v.return=g,v)}function c(g,v,y,_){return v===null||v.tag!==4||v.stateNode.containerInfo!==y.containerInfo||v.stateNode.implementation!==y.implementation?(v=Ef(y,g.mode,_),v.return=g,v):(v=a(v,y.children||[]),v.return=g,v)}function f(g,v,y,_,S){return v===null||v.tag!==7?(v=$a(y,g.mode,_,S),v.return=g,v):(v=a(v,y),v.return=g,v)}function h(g,v,y){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=wf(""+v,g.mode,y),v.return=g,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Al:return y=Jl(v.type,v.key,v.props,null,g.mode,y),so(y,v),y.return=g,y;case uo:return v=Ef(v,g.mode,y),v.return=g,v;case ra:return v=Qa(v),h(g,v,y)}if(fo(v)||io(v))return v=$a(v,g.mode,y,null),v.return=g,v;if(typeof v.then=="function")return h(g,Pl(v),y);if(v.$$typeof===Oi)return h(g,Il(g,v),y);Ul(g,v)}return null}function u(g,v,y,_){var S=v!==null?v.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return S!==null?null:o(g,v,""+y,_);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Al:return y.key===S?l(g,v,y,_):null;case uo:return y.key===S?c(g,v,y,_):null;case ra:return y=Qa(y),u(g,v,y,_)}if(fo(y)||io(y))return S!==null?null:f(g,v,y,_,null);if(typeof y.then=="function")return u(g,v,Pl(y),_);if(y.$$typeof===Oi)return u(g,v,Il(g,y),_);Ul(g,y)}return null}function d(g,v,y,_,S){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return g=g.get(y)||null,o(v,g,""+_,S);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Al:return g=g.get(_.key===null?y:_.key)||null,l(v,g,_,S);case uo:return g=g.get(_.key===null?y:_.key)||null,c(v,g,_,S);case ra:return _=Qa(_),d(g,v,y,_,S)}if(fo(_)||io(_))return g=g.get(y)||null,f(v,g,_,S,null);if(typeof _.then=="function")return d(g,v,y,Pl(_),S);if(_.$$typeof===Oi)return d(g,v,y,Il(v,_),S);Ul(v,_)}return null}function x(g,v,y,_){for(var S=null,C=null,T=v,b=v=0,w=null;T!==null&&b<y.length;b++){T.index>b?(w=T,T=null):w=T.sibling;var R=u(g,T,y[b],_);if(R===null){T===null&&(T=w);break}t&&T&&R.alternate===null&&e(g,T),v=s(R,v,b),C===null?S=R:C.sibling=R,C=R,T=w}if(b===y.length)return n(g,T),Ge&&Li(g,b),S;if(T===null){for(;b<y.length;b++)T=h(g,y[b],_),T!==null&&(v=s(T,v,b),C===null?S=T:C.sibling=T,C=T);return Ge&&Li(g,b),S}for(T=i(T);b<y.length;b++)w=d(T,g,b,y[b],_),w!==null&&(t&&w.alternate!==null&&T.delete(w.key===null?b:w.key),v=s(w,v,b),C===null?S=w:C.sibling=w,C=w);return t&&T.forEach(function(U){return e(g,U)}),Ge&&Li(g,b),S}function p(g,v,y,_){if(y==null)throw Error(Z(151));for(var S=null,C=null,T=v,b=v=0,w=null,R=y.next();T!==null&&!R.done;b++,R=y.next()){T.index>b?(w=T,T=null):w=T.sibling;var U=u(g,T,R.value,_);if(U===null){T===null&&(T=w);break}t&&T&&U.alternate===null&&e(g,T),v=s(U,v,b),C===null?S=U:C.sibling=U,C=U,T=w}if(R.done)return n(g,T),Ge&&Li(g,b),S;if(T===null){for(;!R.done;b++,R=y.next())R=h(g,R.value,_),R!==null&&(v=s(R,v,b),C===null?S=R:C.sibling=R,C=R);return Ge&&Li(g,b),S}for(T=i(T);!R.done;b++,R=y.next())R=d(T,g,b,R.value,_),R!==null&&(t&&R.alternate!==null&&T.delete(R.key===null?b:R.key),v=s(R,v,b),C===null?S=R:C.sibling=R,C=R);return t&&T.forEach(function(B){return e(g,B)}),Ge&&Li(g,b),S}function m(g,v,y,_){if(typeof y=="object"&&y!==null&&y.type===Bs&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Al:e:{for(var S=y.key;v!==null;){if(v.key===S){if(S=y.type,S===Bs){if(v.tag===7){n(g,v.sibling),_=a(v,y.props.children),_.return=g,g=_;break e}}else if(v.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===ra&&Qa(S)===v.type){n(g,v.sibling),_=a(v,y.props),so(_,y),_.return=g,g=_;break e}n(g,v);break}else e(g,v);v=v.sibling}y.type===Bs?(_=$a(y.props.children,g.mode,_,y.key),_.return=g,g=_):(_=Jl(y.type,y.key,y.props,null,g.mode,_),so(_,y),_.return=g,g=_)}return r(g);case uo:e:{for(S=y.key;v!==null;){if(v.key===S)if(v.tag===4&&v.stateNode.containerInfo===y.containerInfo&&v.stateNode.implementation===y.implementation){n(g,v.sibling),_=a(v,y.children||[]),_.return=g,g=_;break e}else{n(g,v);break}else e(g,v);v=v.sibling}_=Ef(y,g.mode,_),_.return=g,g=_}return r(g);case ra:return y=Qa(y),m(g,v,y,_)}if(fo(y))return x(g,v,y,_);if(io(y)){if(S=io(y),typeof S!="function")throw Error(Z(150));return y=S.call(y),p(g,v,y,_)}if(typeof y.then=="function")return m(g,v,Pl(y),_);if(y.$$typeof===Oi)return m(g,v,Il(g,y),_);Ul(g,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,v!==null&&v.tag===6?(n(g,v.sibling),_=a(v,y),_.return=g,g=_):(n(g,v),_=wf(y,g.mode,_),_.return=g,g=_),r(g)):n(g,v)}return function(g,v,y,_){try{Io=0;var S=m(g,v,y,_);return er=null,S}catch(T){if(T===vr||T===Gc)throw T;var C=xn(29,T,null,g.mode);return C.lanes=_,C.return=g,C}}}var ss=bv(!0),Mv=bv(!1),oa=!1;function od(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ph(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function xa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function _a(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(Je&2)!==0){var a=i.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),i.pending=e,e=hc(t),dv(t,null,n),e}return Fc(t,i,e,n),hc(t)}function _o(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,F0(t,n)}}function Af(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?a=s=e:s=s.next=e}else a=s=e;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var mh=!1;function bo(){if(mh){var t=$s;if(t!==null)throw t}}function Mo(t,e,n,i){mh=!1;var a=t.updateQueue;oa=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?s=c:r.next=c,r=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(s!==null){var h=a.baseState;r=0,f=c=l=null,o=s;do{var u=o.lane&-536870913,d=u!==o.lane;if(d?(Fe&u)===u:(i&u)===u){u!==0&&u===rr&&(mh=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=t,p=o;u=e;var m=n;switch(p.tag){case 1:if(x=p.payload,typeof x=="function"){h=x.call(m,h,u);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=p.payload,u=typeof x=="function"?x.call(m,h,u):x,u==null)break e;h=ft({},h,u);break e;case 2:oa=!0}}u=o.callback,u!==null&&(t.flags|=64,d&&(t.flags|=8192),d=a.callbacks,d===null?a.callbacks=[u]:d.push(u))}else d={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=d,l=h):f=f.next=d,r|=u;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;d=o,o=d.next,d.next=null,a.lastBaseUpdate=d,a.shared.pending=null}}while(!0);f===null&&(l=h),a.baseState=l,a.firstBaseUpdate=c,a.lastBaseUpdate=f,s===null&&(a.shared.lanes=0),Ra|=r,t.lanes=r,t.memoizedState=h}}function Sv(t,e){if(typeof t!="function")throw Error(Z(191,t));t.call(e)}function wv(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)Sv(n[t],e)}var or=vi(null),gc=vi(0);function Og(t,e){t=ki,ot(gc,t),ot(or,e),ki=t|e.baseLanes}function gh(){ot(gc,ki),ot(or,or.current)}function ld(){ki=gc.current,Ft(or),Ft(gc)}var Tn=vi(null),qn=null;function ca(t){var e=t.alternate;ot(_t,_t.current&1),ot(Tn,t),qn===null&&(e===null||or.current!==null||e.memoizedState!==null)&&(qn=t)}function vh(t){ot(_t,_t.current),ot(Tn,t),qn===null&&(qn=t)}function Ev(t){t.tag===22?(ot(_t,_t.current),ot(Tn,t),qn===null&&(qn=t)):ua(t)}function ua(){ot(_t,_t.current),ot(Tn,Tn.current)}function yn(t){Ft(Tn),qn===t&&(qn=null),Ft(_t)}var _t=vi(0);function vc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Ph(n)||Uh(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Fi=0,ze=null,it=null,Et=null,yc=!1,tr=!1,rs=!1,xc=0,Po=0,nr=null,yM=0;function yt(){throw Error(Z(321))}function cd(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!En(t[n],e[n]))return!1;return!0}function ud(t,e,n,i,a,s){return Fi=s,ze=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ce.H=t===null||t.memoizedState===null?ny:bd,rs=!1,s=n(i,a),rs=!1,tr&&(s=Av(e,n,i,a)),Tv(t),s}function Tv(t){Ce.H=Uo;var e=it!==null&&it.next!==null;if(Fi=0,Et=it=ze=null,yc=!1,Po=0,nr=null,e)throw Error(Z(300));t===null||Ct||(t=t.dependencies,t!==null&&pc(t)&&(Ct=!0))}function Av(t,e,n,i){ze=t;var a=0;do{if(tr&&(nr=null),Po=0,tr=!1,25<=a)throw Error(Z(301));if(a+=1,Et=it=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Ce.H=iy,s=e(n,i)}while(tr);return s}function xM(){var t=Ce.H,e=t.useState()[0];return e=typeof e.then=="function"?Qo(e):e,t=t.useState()[0],(it!==null?it.memoizedState:null)!==t&&(ze.flags|=1024),e}function fd(){var t=xc!==0;return xc=0,t}function hd(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function dd(t){if(yc){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}yc=!1}Fi=0,Et=it=ze=null,tr=!1,Po=xc=0,nr=null}function an(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Et===null?ze.memoizedState=Et=t:Et=Et.next=t,Et}function bt(){if(it===null){var t=ze.alternate;t=t!==null?t.memoizedState:null}else t=it.next;var e=Et===null?ze.memoizedState:Et.next;if(e!==null)Et=e,it=t;else{if(t===null)throw ze.alternate===null?Error(Z(467)):Error(Z(310));it=t,t={memoizedState:it.memoizedState,baseState:it.baseState,baseQueue:it.baseQueue,queue:it.queue,next:null},Et===null?ze.memoizedState=Et=t:Et=Et.next=t}return Et}function Vc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qo(t){var e=Po;return Po+=1,nr===null&&(nr=[]),t=_v(nr,t,e),e=ze,(Et===null?e.memoizedState:Et.next)===null&&(e=e.alternate,Ce.H=e===null||e.memoizedState===null?ny:bd),t}function kc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Qo(t);if(t.$$typeof===Oi)return Xt(t)}throw Error(Z(438,String(t)))}function pd(t){var e=null,n=ze.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=ze.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(a){return a.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Vc(),ze.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=ab;return e.index++,n}function Gi(t,e){return typeof e=="function"?e(t):e}function jl(t){var e=bt();return md(e,it,t)}function md(t,e,n){var i=t.queue;if(i===null)throw Error(Z(311));i.lastRenderedReducer=n;var a=t.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}e.baseQueue=a=s,i.pending=null}if(s=t.baseState,a===null)t.memoizedState=s;else{e=a.next;var o=r=null,l=null,c=e,f=!1;do{var h=c.lane&-536870913;if(h!==c.lane?(Fe&h)===h:(Fi&h)===h){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),h===rr&&(f=!0);else if((Fi&u)===u){c=c.next,u===rr&&(f=!0);continue}else h={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,r=s):l=l.next=h,ze.lanes|=u,Ra|=u;h=c.action,rs&&n(s,h),s=c.hasEagerState?c.eagerState:n(s,h)}else u={lane:h,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=s):l=l.next=u,ze.lanes|=h,Ra|=h;c=c.next}while(c!==null&&c!==e);if(l===null?r=s:l.next=o,!En(s,t.memoizedState)&&(Ct=!0,f&&(n=$s,n!==null)))throw n;t.memoizedState=s,t.baseState=r,t.baseQueue=l,i.lastRenderedState=s}return a===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function Cf(t){var e=bt(),n=e.queue;if(n===null)throw Error(Z(311));n.lastRenderedReducer=t;var i=n.dispatch,a=n.pending,s=e.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do s=t(s,r.action),r=r.next;while(r!==a);En(s,e.memoizedState)||(Ct=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Cv(t,e,n){var i=ze,a=bt(),s=Ge;if(s){if(n===void 0)throw Error(Z(407));n=n()}else n=e();var r=!En((it||a).memoizedState,n);if(r&&(a.memoizedState=n,Ct=!0),a=a.queue,gd(Lv.bind(null,i,a,t),[t]),a.getSnapshot!==e||r||Et!==null&&Et.memoizedState.tag&1){if(i.flags|=2048,lr(9,{destroy:void 0},Dv.bind(null,i,a,n,e),null),at===null)throw Error(Z(349));s||(Fi&127)!==0||Rv(i,e,n)}return n}function Rv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=ze.updateQueue,e===null?(e=Vc(),ze.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Dv(t,e,n,i){e.value=n,e.getSnapshot=i,zv(e)&&Ov(t)}function Lv(t,e,n){return n(function(){zv(e)&&Ov(t)})}function zv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!En(t,n)}catch{return!0}}function Ov(t){var e=fs(t,2);e!==null&&hn(e,t,2)}function yh(t){var e=an();if(typeof t=="function"){var n=t;if(t=n(),rs){ha(!0);try{n()}finally{ha(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gi,lastRenderedState:t},e}function Nv(t,e,n,i){return t.baseState=n,md(t,it,typeof i=="function"?i:Gi)}function _M(t,e,n,i,a){if(qc(t))throw Error(Z(485));if(t=e.action,t!==null){var s={payload:a,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Ce.T!==null?n(!0):s.isTransition=!1,i(s),n=e.pending,n===null?(s.next=e.pending=s,Iv(e,s)):(s.next=n.next,e.pending=n.next=s)}}function Iv(t,e){var n=e.action,i=e.payload,a=t.state;if(e.isTransition){var s=Ce.T,r={};Ce.T=r;try{var o=n(a,i),l=Ce.S;l!==null&&l(r,o),Ng(t,e,o)}catch(c){xh(t,e,c)}finally{s!==null&&r.types!==null&&(s.types=r.types),Ce.T=s}}else try{s=n(a,i),Ng(t,e,s)}catch(c){xh(t,e,c)}}function Ng(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Ig(t,e,i)},function(i){return xh(t,e,i)}):Ig(t,e,n)}function Ig(t,e,n){e.status="fulfilled",e.value=n,Pv(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Iv(t,n)))}function xh(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,Pv(e),e=e.next;while(e!==i)}t.action=null}function Pv(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Uv(t,e){return e}function Pg(t,e){if(Ge){var n=at.formState;if(n!==null){e:{var i=ze;if(Ge){if(ut){t:{for(var a=ut,s=Wn;a.nodeType!==8;){if(!s){a=null;break t}if(a=Xn(a.nextSibling),a===null){a=null;break t}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){ut=Xn(a.nextSibling),i=a.data==="F!";break e}}Aa(i)}i=!1}i&&(e=n[0])}}return n=an(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Uv,lastRenderedState:e},n.queue=i,n=$v.bind(null,ze,i),i.dispatch=n,i=yh(!1),s=_d.bind(null,ze,!1,i.queue),i=an(),a={state:e,dispatch:null,action:t,pending:null},i.queue=a,n=_M.bind(null,ze,a,s,n),a.dispatch=n,i.memoizedState=t,[e,n,!1]}function Ug(t){var e=bt();return Bv(e,it,t)}function Bv(t,e,n){if(e=md(t,e,Uv)[0],t=jl(Gi)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var i=Qo(e)}catch(r){throw r===vr?Gc:r}else i=e;e=bt();var a=e.queue,s=a.dispatch;return n!==e.memoizedState&&(ze.flags|=2048,lr(9,{destroy:void 0},bM.bind(null,a,n),null)),[i,s,t]}function bM(t,e){t.action=e}function Bg(t){var e=bt(),n=it;if(n!==null)return Bv(e,n,t);bt(),e=e.memoizedState,n=bt();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function lr(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=ze.updateQueue,e===null&&(e=Vc(),ze.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function Hv(){return bt().memoizedState}function Kl(t,e,n,i){var a=an();ze.flags|=t,a.memoizedState=lr(1|e,{destroy:void 0},n,i===void 0?null:i)}function Wc(t,e,n,i){var a=bt();i=i===void 0?null:i;var s=a.memoizedState.inst;it!==null&&i!==null&&cd(i,it.memoizedState.deps)?a.memoizedState=lr(e,s,n,i):(ze.flags|=t,a.memoizedState=lr(1|e,s,n,i))}function Hg(t,e){Kl(8390656,8,t,e)}function gd(t,e){Wc(2048,8,t,e)}function MM(t){ze.flags|=4;var e=ze.updateQueue;if(e===null)e=Vc(),ze.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function Fv(t){var e=bt().memoizedState;return MM({ref:e,nextImpl:t}),function(){if((Je&2)!==0)throw Error(Z(440));return e.impl.apply(void 0,arguments)}}function Gv(t,e){return Wc(4,2,t,e)}function Vv(t,e){return Wc(4,4,t,e)}function kv(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Wv(t,e,n){n=n!=null?n.concat([t]):null,Wc(4,4,kv.bind(null,e,t),n)}function vd(){}function qv(t,e){var n=bt();e=e===void 0?null:e;var i=n.memoizedState;return e!==null&&cd(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Xv(t,e){var n=bt();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&cd(e,i[1]))return i[0];if(i=t(),rs){ha(!0);try{t()}finally{ha(!1)}}return n.memoizedState=[i,e],i}function yd(t,e,n){return n===void 0||(Fi&1073741824)!==0&&(Fe&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=Ny(),ze.lanes|=t,Ra|=t,n)}function Yv(t,e,n,i){return En(n,e)?n:or.current!==null?(t=yd(t,n,i),En(t,e)||(Ct=!0),t):(Fi&42)===0||(Fi&1073741824)!==0&&(Fe&261930)===0?(Ct=!0,t.memoizedState=n):(t=Ny(),ze.lanes|=t,Ra|=t,e)}function Zv(t,e,n,i,a){var s=Qe.p;Qe.p=s!==0&&8>s?s:8;var r=Ce.T,o={};Ce.T=o,_d(t,!1,e,n);try{var l=a(),c=Ce.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=vM(l,i);So(t,e,f,wn(t))}else So(t,e,i,wn(t))}catch(h){So(t,e,{then:function(){},status:"rejected",reason:h},wn())}finally{Qe.p=s,r!==null&&o.types!==null&&(r.types=o.types),Ce.T=r}}function SM(){}function _h(t,e,n,i){if(t.tag!==5)throw Error(Z(476));var a=Jv(t).queue;Zv(t,a,e,Ka,n===null?SM:function(){return Qv(t),n(i)})}function Jv(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Ka,baseState:Ka,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gi,lastRenderedState:Ka},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gi,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Qv(t){var e=Jv(t);e.next===null&&(e=t.alternate.memoizedState),So(t,e.next.queue,{},wn())}function xd(){return Xt(Fo)}function jv(){return bt().memoizedState}function Kv(){return bt().memoizedState}function wM(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=wn();t=xa(n);var i=_a(e,t,n);i!==null&&(hn(i,e,n),_o(i,e,n)),e={cache:ad()},t.payload=e;return}e=e.return}}function EM(t,e,n){var i=wn();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},qc(t)?ey(e,n):(n=ed(t,e,n,i),n!==null&&(hn(n,t,i),ty(n,e,i)))}function $v(t,e,n){var i=wn();So(t,e,n,i)}function So(t,e,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(qc(t))ey(e,a);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,n);if(a.hasEagerState=!0,a.eagerState=o,En(o,r))return Fc(t,e,a,0),at===null&&Hc(),!1}catch{}if(n=ed(t,e,a,i),n!==null)return hn(n,t,i),ty(n,e,i),!0}return!1}function _d(t,e,n,i){if(i={lane:2,revertLane:Rd(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},qc(t)){if(e)throw Error(Z(479))}else e=ed(t,n,i,2),e!==null&&hn(e,t,2)}function qc(t){var e=t.alternate;return t===ze||e!==null&&e===ze}function ey(t,e){tr=yc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function ty(t,e,n){if((n&4194048)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,F0(t,n)}}var Uo={readContext:Xt,use:kc,useCallback:yt,useContext:yt,useEffect:yt,useImperativeHandle:yt,useLayoutEffect:yt,useInsertionEffect:yt,useMemo:yt,useReducer:yt,useRef:yt,useState:yt,useDebugValue:yt,useDeferredValue:yt,useTransition:yt,useSyncExternalStore:yt,useId:yt,useHostTransitionStatus:yt,useFormState:yt,useActionState:yt,useOptimistic:yt,useMemoCache:yt,useCacheRefresh:yt};Uo.useEffectEvent=yt;var ny={readContext:Xt,use:kc,useCallback:function(t,e){return an().memoizedState=[t,e===void 0?null:e],t},useContext:Xt,useEffect:Hg,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,Kl(4194308,4,kv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Kl(4194308,4,t,e)},useInsertionEffect:function(t,e){Kl(4,2,t,e)},useMemo:function(t,e){var n=an();e=e===void 0?null:e;var i=t();if(rs){ha(!0);try{t()}finally{ha(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=an();if(n!==void 0){var a=n(e);if(rs){ha(!0);try{n(e)}finally{ha(!1)}}}else a=e;return i.memoizedState=i.baseState=a,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:a},i.queue=t,t=t.dispatch=EM.bind(null,ze,t),[i.memoizedState,t]},useRef:function(t){var e=an();return t={current:t},e.memoizedState=t},useState:function(t){t=yh(t);var e=t.queue,n=$v.bind(null,ze,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:vd,useDeferredValue:function(t,e){var n=an();return yd(n,t,e)},useTransition:function(){var t=yh(!1);return t=Zv.bind(null,ze,t.queue,!0,!1),an().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=ze,a=an();if(Ge){if(n===void 0)throw Error(Z(407));n=n()}else{if(n=e(),at===null)throw Error(Z(349));(Fe&127)!==0||Rv(i,e,n)}a.memoizedState=n;var s={value:n,getSnapshot:e};return a.queue=s,Hg(Lv.bind(null,i,s,t),[t]),i.flags|=2048,lr(9,{destroy:void 0},Dv.bind(null,i,s,n,e),null),n},useId:function(){var t=an(),e=at.identifierPrefix;if(Ge){var n=pi,i=di;n=(i&~(1<<32-Sn(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=xc++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=yM++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:xd,useFormState:Pg,useActionState:Pg,useOptimistic:function(t){var e=an();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=_d.bind(null,ze,!0,n),n.dispatch=e,[t,e]},useMemoCache:pd,useCacheRefresh:function(){return an().memoizedState=wM.bind(null,ze)},useEffectEvent:function(t){var e=an(),n={impl:t};return e.memoizedState=n,function(){if((Je&2)!==0)throw Error(Z(440));return n.impl.apply(void 0,arguments)}}},bd={readContext:Xt,use:kc,useCallback:qv,useContext:Xt,useEffect:gd,useImperativeHandle:Wv,useInsertionEffect:Gv,useLayoutEffect:Vv,useMemo:Xv,useReducer:jl,useRef:Hv,useState:function(){return jl(Gi)},useDebugValue:vd,useDeferredValue:function(t,e){var n=bt();return Yv(n,it.memoizedState,t,e)},useTransition:function(){var t=jl(Gi)[0],e=bt().memoizedState;return[typeof t=="boolean"?t:Qo(t),e]},useSyncExternalStore:Cv,useId:jv,useHostTransitionStatus:xd,useFormState:Ug,useActionState:Ug,useOptimistic:function(t,e){var n=bt();return Nv(n,it,t,e)},useMemoCache:pd,useCacheRefresh:Kv};bd.useEffectEvent=Fv;var iy={readContext:Xt,use:kc,useCallback:qv,useContext:Xt,useEffect:gd,useImperativeHandle:Wv,useInsertionEffect:Gv,useLayoutEffect:Vv,useMemo:Xv,useReducer:Cf,useRef:Hv,useState:function(){return Cf(Gi)},useDebugValue:vd,useDeferredValue:function(t,e){var n=bt();return it===null?yd(n,t,e):Yv(n,it.memoizedState,t,e)},useTransition:function(){var t=Cf(Gi)[0],e=bt().memoizedState;return[typeof t=="boolean"?t:Qo(t),e]},useSyncExternalStore:Cv,useId:jv,useHostTransitionStatus:xd,useFormState:Bg,useActionState:Bg,useOptimistic:function(t,e){var n=bt();return it!==null?Nv(n,it,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:pd,useCacheRefresh:Kv};iy.useEffectEvent=Fv;function Rf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:ft({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var bh={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=wn(),a=xa(i);a.payload=e,n!=null&&(a.callback=n),e=_a(t,a,i),e!==null&&(hn(e,t,i),_o(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=wn(),a=xa(i);a.tag=1,a.payload=e,n!=null&&(a.callback=n),e=_a(t,a,i),e!==null&&(hn(e,t,i),_o(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=wn(),i=xa(n);i.tag=2,e!=null&&(i.callback=e),e=_a(t,i,n),e!==null&&(hn(e,t,n),_o(e,t,n))}};function Fg(t,e,n,i,a,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,r):e.prototype&&e.prototype.isPureReactComponent?!zo(n,i)||!zo(a,s):!0}function Gg(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&bh.enqueueReplaceState(e,e.state,null)}function os(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=ft({},n));for(var a in t)n[a]===void 0&&(n[a]=t[a])}return n}function ay(t){fc(t)}function sy(t){console.error(t)}function ry(t){fc(t)}function _c(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function Vg(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Mh(t,e,n){return n=xa(n),n.tag=3,n.payload={element:null},n.callback=function(){_c(t,e)},n}function oy(t){return t=xa(t),t.tag=3,t}function ly(t,e,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;t.payload=function(){return a(s)},t.callback=function(){Vg(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){Vg(e,n,i),typeof a!="function"&&(ba===null?ba=new Set([this]):ba.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function TM(t,e,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=n.alternate,e!==null&&gr(e,n,a,!0),n=Tn.current,n!==null){switch(n.tag){case 31:case 13:return qn===null?Ec():n.alternate===null&&xt===0&&(xt=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===mc?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),Ff(t,i,a)),!1;case 22:return n.flags|=65536,i===mc?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),Ff(t,i,a)),!1}throw Error(Z(435,n.tag))}return Ff(t,i,a),Ec(),!1}if(Ge)return e=Tn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=a,i!==ch&&(t=Error(Z(422),{cause:i}),No(kn(t,n)))):(i!==ch&&(e=Error(Z(423),{cause:i}),No(kn(e,n))),t=t.current.alternate,t.flags|=65536,a&=-a,t.lanes|=a,i=kn(i,n),a=Mh(t.stateNode,i,a),Af(t,a),xt!==4&&(xt=2)),!1;var s=Error(Z(520),{cause:i});if(s=kn(s,n),To===null?To=[s]:To.push(s),xt!==4&&(xt=2),e===null)return!0;i=kn(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=a&-a,n.lanes|=t,t=Mh(n.stateNode,i,t),Af(n,t),!1;case 1:if(e=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(ba===null||!ba.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=oy(a),ly(a,t,n,i),Af(n,a),!1}n=n.return}while(n!==null);return!1}var Md=Error(Z(461)),Ct=!1;function kt(t,e,n,i){e.child=t===null?Mv(e,null,n,i):ss(e,t.child,n,i)}function kg(t,e,n,i,a){n=n.render;var s=e.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return as(e),i=ud(t,e,n,r,s,a),o=fd(),t!==null&&!Ct?(hd(t,e,a),Vi(t,e,a)):(Ge&&o&&nd(e),e.flags|=1,kt(t,e,i,a),e.child)}function Wg(t,e,n,i,a){if(t===null){var s=n.type;return typeof s=="function"&&!td(s)&&s.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=s,cy(t,e,s,i,a)):(t=Jl(n.type,null,i,e,e.mode,a),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!Sd(t,a)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:zo,n(r,i)&&t.ref===e.ref)return Vi(t,e,a)}return e.flags|=1,t=Pi(s,i),t.ref=e.ref,t.return=e,e.child=t}function cy(t,e,n,i,a){if(t!==null){var s=t.memoizedProps;if(zo(s,i)&&t.ref===e.ref)if(Ct=!1,e.pendingProps=i=s,Sd(t,a))(t.flags&131072)!==0&&(Ct=!0);else return e.lanes=t.lanes,Vi(t,e,a)}return Sh(t,e,n,i,a)}function uy(t,e,n,i){var a=i.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|n:n,t!==null){for(i=e.child=t.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~s}else i=0,e.child=null;return qg(t,e,s,n,i)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ql(e,s!==null?s.cachePool:null),s!==null?Og(e,s):gh(),Ev(e);else return i=e.lanes=536870912,qg(t,e,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(Ql(e,s.cachePool),Og(e,s),ua(e),e.memoizedState=null):(t!==null&&Ql(e,null),gh(),ua(e));return kt(t,e,a,n),e.child}function po(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function qg(t,e,n,i,a){var s=sd();return s=s===null?null:{parent:At._currentValue,pool:s},e.memoizedState={baseLanes:n,cachePool:s},t!==null&&Ql(e,null),gh(),Ev(e),t!==null&&gr(t,e,i,!0),e.childLanes=a,null}function $l(t,e){return e=bc({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Xg(t,e,n){return ss(e,t.child,null,n),t=$l(e,e.pendingProps),t.flags|=2,yn(e),e.memoizedState=null,t}function AM(t,e,n){var i=e.pendingProps,a=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Ge){if(i.mode==="hidden")return t=$l(e,i),e.lanes=536870912,po(null,t);if(vh(e),(t=ut)?(t=nx(t,Wn),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ta!==null?{id:di,overflow:pi}:null,retryLane:536870912,hydrationErrors:null},n=mv(t),n.return=e,e.child=n,qt=e,ut=null)):t=null,t===null)throw Aa(e);return e.lanes=536870912,null}return $l(e,i)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(vh(e),a)if(e.flags&256)e.flags&=-257,e=Xg(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(Z(558));else if(Ct||gr(t,e,n,!1),a=(n&t.childLanes)!==0,Ct||a){if(i=at,i!==null&&(r=G0(i,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,fs(t,r),hn(i,t,r),Md;Ec(),e=Xg(t,e,n)}else t=s.treeContext,ut=Xn(r.nextSibling),qt=e,Ge=!0,ya=null,Wn=!1,t!==null&&vv(e,t),e=$l(e,i),e.flags|=4096;return e}return t=Pi(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ec(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(Z(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function Sh(t,e,n,i,a){return as(e),n=ud(t,e,n,i,void 0,a),i=fd(),t!==null&&!Ct?(hd(t,e,a),Vi(t,e,a)):(Ge&&i&&nd(e),e.flags|=1,kt(t,e,n,a),e.child)}function Yg(t,e,n,i,a,s){return as(e),e.updateQueue=null,n=Av(e,i,n,a),Tv(t),i=fd(),t!==null&&!Ct?(hd(t,e,s),Vi(t,e,s)):(Ge&&i&&nd(e),e.flags|=1,kt(t,e,n,s),e.child)}function Zg(t,e,n,i,a){if(as(e),e.stateNode===null){var s=Xs,r=n.contextType;typeof r=="object"&&r!==null&&(s=Xt(r)),s=new n(i,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=bh,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=i,s.state=e.memoizedState,s.refs={},od(e),r=n.contextType,s.context=typeof r=="object"&&r!==null?Xt(r):Xs,s.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Rf(e,n,r,i),s.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&bh.enqueueReplaceState(s,s.state,null),Mo(e,i,s,a),bo(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=os(n,o);s.props=l;var c=s.context,f=n.contextType;r=Xs,typeof f=="object"&&f!==null&&(r=Xt(f));var h=n.getDerivedStateFromProps;f=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||c!==r)&&Gg(e,s,i,r),oa=!1;var u=e.memoizedState;s.state=u,Mo(e,i,s,a),bo(),c=e.memoizedState,o||u!==c||oa?(typeof h=="function"&&(Rf(e,n,h,i),c=e.memoizedState),(l=oa||Fg(e,n,l,i,u,c,r))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),s.props=i,s.state=c,s.context=r,i=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,ph(t,e),r=e.memoizedProps,f=os(n,r),s.props=f,h=e.pendingProps,u=s.context,c=n.contextType,l=Xs,typeof c=="object"&&c!==null&&(l=Xt(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==h||u!==l)&&Gg(e,s,i,l),oa=!1,u=e.memoizedState,s.state=u,Mo(e,i,s,a),bo();var d=e.memoizedState;r!==h||u!==d||oa||t!==null&&t.dependencies!==null&&pc(t.dependencies)?(typeof o=="function"&&(Rf(e,n,o,i),d=e.memoizedState),(f=oa||Fg(e,n,f,i,u,d,l)||t!==null&&t.dependencies!==null&&pc(t.dependencies))?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,d,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,d,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=d),s.props=i,s.state=d,s.context=l,i=f):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return s=i,ec(t,e),i=(e.flags&128)!==0,s||i?(s=e.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&i?(e.child=ss(e,t.child,null,a),e.child=ss(e,null,n,a)):kt(t,e,n,a),e.memoizedState=s.state,t=e.child):t=Vi(t,e,a),t}function Jg(t,e,n,i){return is(),e.flags|=256,kt(t,e,n,i),e.child}var Df={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Lf(t){return{baseLanes:t,cachePool:xv()}}function zf(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=_n),t}function fy(t,e,n){var i=e.pendingProps,a=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(_t.current&2)!==0),r&&(a=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(Ge){if(a?ca(e):ua(e),(t=ut)?(t=nx(t,Wn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ta!==null?{id:di,overflow:pi}:null,retryLane:536870912,hydrationErrors:null},n=mv(t),n.return=e,e.child=n,qt=e,ut=null)):t=null,t===null)throw Aa(e);return Uh(t)?e.lanes=32:e.lanes=536870912,null}var o=i.children;return i=i.fallback,a?(ua(e),a=e.mode,o=bc({mode:"hidden",children:o},a),i=$a(i,a,n,null),o.return=e,i.return=e,o.sibling=i,e.child=o,i=e.child,i.memoizedState=Lf(n),i.childLanes=zf(t,r,n),e.memoizedState=Df,po(null,i)):(ca(e),wh(e,o))}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(s)e.flags&256?(ca(e),e.flags&=-257,e=Of(t,e,n)):e.memoizedState!==null?(ua(e),e.child=t.child,e.flags|=128,e=null):(ua(e),o=i.fallback,a=e.mode,i=bc({mode:"visible",children:i.children},a),o=$a(o,a,n,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,ss(e,t.child,null,n),i=e.child,i.memoizedState=Lf(n),i.childLanes=zf(t,r,n),e.memoizedState=Df,e=po(null,i));else if(ca(e),Uh(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(Z(419)),i.stack="",i.digest=r,No({value:i,source:null,stack:null}),e=Of(t,e,n)}else if(Ct||gr(t,e,n,!1),r=(n&t.childLanes)!==0,Ct||r){if(r=at,r!==null&&(i=G0(r,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,fs(t,i),hn(r,t,i),Md;Ph(o)||Ec(),e=Of(t,e,n)}else Ph(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,ut=Xn(o.nextSibling),qt=e,Ge=!0,ya=null,Wn=!1,t!==null&&vv(e,t),e=wh(e,i.children),e.flags|=4096);return e}return a?(ua(e),o=i.fallback,a=e.mode,l=t.child,c=l.sibling,i=Pi(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?o=Pi(c,o):(o=$a(o,a,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,po(null,i),i=e.child,o=t.child.memoizedState,o===null?o=Lf(n):(a=o.cachePool,a!==null?(l=At._currentValue,a=a.parent!==l?{parent:l,pool:l}:a):a=xv(),o={baseLanes:o.baseLanes|n,cachePool:a}),i.memoizedState=o,i.childLanes=zf(t,r,n),e.memoizedState=Df,po(t.child,i)):(ca(e),n=t.child,t=n.sibling,n=Pi(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n)}function wh(t,e){return e=bc({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function bc(t,e){return t=xn(22,t,null,e),t.lanes=0,t}function Of(t,e,n){return ss(e,t.child,null,n),t=wh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Qg(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),fh(t.return,e,n)}function Nf(t,e,n,i,a,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=a,r.treeForkCount=s)}function hy(t,e,n){var i=e.pendingProps,a=i.revealOrder,s=i.tail;i=i.children;var r=_t.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,ot(_t,r),kt(t,e,i,n),i=Ge?Oo:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Qg(t,n,e);else if(t.tag===19)Qg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(a){case"forwards":for(n=e.child,a=null;n!==null;)t=n.alternate,t!==null&&vc(t)===null&&(a=n),n=n.sibling;n=a,n===null?(a=e.child,e.child=null):(a=n.sibling,n.sibling=null),Nf(e,!1,a,n,s,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,a=e.child,e.child=null;a!==null;){if(t=a.alternate,t!==null&&vc(t)===null){e.child=a;break}t=a.sibling,a.sibling=n,n=a,a=t}Nf(e,!0,n,null,s,i);break;case"together":Nf(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function Vi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Ra|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(gr(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(Z(153));if(e.child!==null){for(t=e.child,n=Pi(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Pi(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Sd(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&pc(t)))}function CM(t,e,n){switch(e.tag){case 3:oc(e,e.stateNode.containerInfo),la(e,At,t.memoizedState.cache),is();break;case 27:case 5:Kf(e);break;case 4:oc(e,e.stateNode.containerInfo);break;case 10:la(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,vh(e),null;break;case 13:var i=e.memoizedState;if(i!==null)return i.dehydrated!==null?(ca(e),e.flags|=128,null):(n&e.child.childLanes)!==0?fy(t,e,n):(ca(e),t=Vi(t,e,n),t!==null?t.sibling:null);ca(e);break;case 19:var a=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(gr(t,e,n,!1),i=(n&e.childLanes)!==0),a){if(i)return hy(t,e,n);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),ot(_t,_t.current),i)break;return null;case 22:return e.lanes=0,uy(t,e,n,e.pendingProps);case 24:la(e,At,t.memoizedState.cache)}return Vi(t,e,n)}function dy(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)Ct=!0;else{if(!Sd(t,n)&&(e.flags&128)===0)return Ct=!1,CM(t,e,n);Ct=(t.flags&131072)!==0}else Ct=!1,Ge&&(e.flags&1048576)!==0&&gv(e,Oo,e.index);switch(e.lanes=0,e.tag){case 16:e:{var i=e.pendingProps;if(t=Qa(e.elementType),e.type=t,typeof t=="function")td(t)?(i=os(t,i),e.tag=1,e=Zg(null,e,t,i,n)):(e.tag=0,e=Sh(null,e,t,i,n));else{if(t!=null){var a=t.$$typeof;if(a===Gh){e.tag=11,e=kg(null,e,t,i,n);break e}else if(a===Vh){e.tag=14,e=Wg(null,e,t,i,n);break e}}throw e=Qf(t)||t,Error(Z(306,e,""))}}return e;case 0:return Sh(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,a=os(i,e.pendingProps),Zg(t,e,i,a,n);case 3:e:{if(oc(e,e.stateNode.containerInfo),t===null)throw Error(Z(387));i=e.pendingProps;var s=e.memoizedState;a=s.element,ph(t,e),Mo(e,i,null,n);var r=e.memoizedState;if(i=r.cache,la(e,At,i),i!==s.cache&&hh(e,[At],n,!0),bo(),i=r.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=Jg(t,e,i,n);break e}else if(i!==a){a=kn(Error(Z(424)),e),No(a),e=Jg(t,e,i,n);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,ut=Xn(t.firstChild),qt=e,Ge=!0,ya=null,Wn=!0,n=Mv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(is(),i===a){e=Vi(t,e,n);break e}kt(t,e,i,n)}e=e.child}return e;case 26:return ec(t,e),t===null?(n=y0(e.type,null,e.pendingProps,null))?e.memoizedState=n:Ge||(n=e.type,t=e.pendingProps,i=Rc(va.current).createElement(n),i[Wt]=e,i[dn]=t,Yt(i,n,t),Ht(i),e.stateNode=i):e.memoizedState=y0(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Kf(e),t===null&&Ge&&(i=e.stateNode=ix(e.type,e.pendingProps,va.current),qt=e,Wn=!0,a=ut,La(e.type)?(Bh=a,ut=Xn(i.firstChild)):ut=a),kt(t,e,e.pendingProps.children,n),ec(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Ge&&((a=i=ut)&&(i=nS(i,e.type,e.pendingProps,Wn),i!==null?(e.stateNode=i,qt=e,ut=Xn(i.firstChild),Wn=!1,a=!0):a=!1),a||Aa(e)),Kf(e),a=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,i=s.children,Nh(a,s)?i=null:r!==null&&Nh(a,r)&&(e.flags|=32),e.memoizedState!==null&&(a=ud(t,e,xM,null,null,n),Fo._currentValue=a),ec(t,e),kt(t,e,i,n),e.child;case 6:return t===null&&Ge&&((t=n=ut)&&(n=iS(n,e.pendingProps,Wn),n!==null?(e.stateNode=n,qt=e,ut=null,t=!0):t=!1),t||Aa(e)),null;case 13:return fy(t,e,n);case 4:return oc(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ss(e,null,i,n):kt(t,e,i,n),e.child;case 11:return kg(t,e,e.type,e.pendingProps,n);case 7:return kt(t,e,e.pendingProps,n),e.child;case 8:return kt(t,e,e.pendingProps.children,n),e.child;case 12:return kt(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,la(e,e.type,i.value),kt(t,e,i.children,n),e.child;case 9:return a=e.type._context,i=e.pendingProps.children,as(e),a=Xt(a),i=i(a),e.flags|=1,kt(t,e,i,n),e.child;case 14:return Wg(t,e,e.type,e.pendingProps,n);case 15:return cy(t,e,e.type,e.pendingProps,n);case 19:return hy(t,e,n);case 31:return AM(t,e,n);case 22:return uy(t,e,n,e.pendingProps);case 24:return as(e),i=Xt(At),t===null?(a=sd(),a===null&&(a=at,s=ad(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),e.memoizedState={parent:i,cache:a},od(e),la(e,At,a)):((t.lanes&n)!==0&&(ph(t,e),Mo(e,null,null,n),bo()),a=t.memoizedState,s=e.memoizedState,a.parent!==i?(a={parent:i,cache:i},e.memoizedState=a,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=a),la(e,At,i)):(i=s.cache,la(e,At,i),i!==a.cache&&hh(e,[At],n,!0))),kt(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(Z(156,e.tag))}function Ai(t){t.flags|=4}function If(t,e,n,i,a){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(a&335544128)===a)if(t.stateNode.complete)t.flags|=8192;else if(Uy())t.flags|=8192;else throw ts=mc,rd}else t.flags&=-16777217}function jg(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!rx(e))if(Uy())t.flags|=8192;else throw ts=mc,rd}function Bl(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?B0():536870912,t.lanes|=e,cr|=e)}function ro(t,e){if(!Ge)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function ct(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&65011712,i|=a.flags&65011712,a.return=t,a=a.sibling;else for(a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=t,a=a.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function RM(t,e,n){var i=e.pendingProps;switch(id(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ct(e),null;case 1:return ct(e),null;case 3:return n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Ui(At),ir(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Ns(e)?Ai(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Tf())),ct(e),null;case 26:var a=e.type,s=e.memoizedState;return t===null?(Ai(e),s!==null?(ct(e),jg(e,s)):(ct(e),If(e,a,null,i,n))):s?s!==t.memoizedState?(Ai(e),ct(e),jg(e,s)):(ct(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Ai(e),ct(e),If(e,a,t,i,n)),null;case 27:if(lc(e),n=va.current,a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ai(e);else{if(!i){if(e.stateNode===null)throw Error(Z(166));return ct(e),null}t=gi.current,Ns(e)?Tg(e,t):(t=ix(a,i,n),e.stateNode=t,Ai(e))}return ct(e),null;case 5:if(lc(e),a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ai(e);else{if(!i){if(e.stateNode===null)throw Error(Z(166));return ct(e),null}if(s=gi.current,Ns(e))Tg(e,s);else{var r=Rc(va.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}s[Wt]=e,s[dn]=i;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(Yt(s,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Ai(e)}}return ct(e),If(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Ai(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Z(166));if(t=va.current,Ns(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,a=qt,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}t[Wt]=e,t=!!(t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||$y(t.nodeValue,n)),t||Aa(e,!0)}else t=Rc(t).createTextNode(i),t[Wt]=e,e.stateNode=t}return ct(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=Ns(e),n!==null){if(t===null){if(!i)throw Error(Z(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Z(557));t[Wt]=e}else is(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ct(e),t=!1}else n=Tf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(yn(e),e):(yn(e),null);if((e.flags&128)!==0)throw Error(Z(558))}return ct(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(a=Ns(e),i!==null&&i.dehydrated!==null){if(t===null){if(!a)throw Error(Z(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(Z(317));a[Wt]=e}else is(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ct(e),a=!1}else a=Tf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),a=!0;if(!a)return e.flags&256?(yn(e),e):(yn(e),null)}return yn(e),(e.flags&128)!==0?(e.lanes=n,e):(n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),Bl(e,e.updateQueue),ct(e),null);case 4:return ir(),t===null&&Dd(e.stateNode.containerInfo),ct(e),null;case 10:return Ui(e.type),ct(e),null;case 19:if(Ft(_t),i=e.memoizedState,i===null)return ct(e),null;if(a=(e.flags&128)!==0,s=i.rendering,s===null)if(a)ro(i,!1);else{if(xt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=vc(t),s!==null){for(e.flags|=128,ro(i,!1),t=s.updateQueue,e.updateQueue=t,Bl(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)pv(n,t),n=n.sibling;return ot(_t,_t.current&1|2),Ge&&Li(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&bn()>Sc&&(e.flags|=128,a=!0,ro(i,!1),e.lanes=4194304)}else{if(!a)if(t=vc(s),t!==null){if(e.flags|=128,a=!0,t=t.updateQueue,e.updateQueue=t,Bl(e,t),ro(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!Ge)return ct(e),null}else 2*bn()-i.renderingStartTime>Sc&&n!==536870912&&(e.flags|=128,a=!0,ro(i,!1),e.lanes=4194304);i.isBackwards?(s.sibling=e.child,e.child=s):(t=i.last,t!==null?t.sibling=s:e.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=bn(),t.sibling=null,n=_t.current,ot(_t,a?n&1|2:n&1),Ge&&Li(e,i.treeForkCount),t):(ct(e),null);case 22:case 23:return yn(e),ld(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?(n&536870912)!==0&&(e.flags&128)===0&&(ct(e),e.subtreeFlags&6&&(e.flags|=8192)):ct(e),n=e.updateQueue,n!==null&&Bl(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&Ft(es),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Ui(At),ct(e),null;case 25:return null;case 30:return null}throw Error(Z(156,e.tag))}function DM(t,e){switch(id(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ui(At),ir(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return lc(e),null;case 31:if(e.memoizedState!==null){if(yn(e),e.alternate===null)throw Error(Z(340));is()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(yn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Z(340));is()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ft(_t),null;case 4:return ir(),null;case 10:return Ui(e.type),null;case 22:case 23:return yn(e),ld(),t!==null&&Ft(es),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ui(At),null;case 25:return null;default:return null}}function py(t,e){switch(id(e),e.tag){case 3:Ui(At),ir();break;case 26:case 27:case 5:lc(e);break;case 4:ir();break;case 31:e.memoizedState!==null&&yn(e);break;case 13:yn(e);break;case 19:Ft(_t);break;case 10:Ui(e.type);break;case 22:case 23:yn(e),ld(),t!==null&&Ft(es);break;case 24:Ui(At)}}function jo(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&t)===t){i=void 0;var s=n.create,r=n.inst;i=s(),r.destroy=i}n=n.next}while(n!==a)}}catch(o){tt(e,e.return,o)}}function Ca(t,e,n){try{var i=e.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&t)===t){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,a=e;var l=n,c=o;try{c()}catch(f){tt(a,l,f)}}}i=i.next}while(i!==s)}}catch(f){tt(e,e.return,f)}}function my(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{wv(e,n)}catch(i){tt(t,t.return,i)}}}function gy(t,e,n){n.props=os(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){tt(t,e,i)}}function wo(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n=="function"?t.refCleanup=n(i):n.current=i}}catch(a){tt(t,e,a)}}function mi(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){tt(t,e,a)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){tt(t,e,a)}else n.current=null}function vy(t){var e=t.type,n=t.memoizedProps,i=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){tt(t,t.return,a)}}function Pf(t,e,n){try{var i=t.stateNode;QM(i,t.type,n,e),i[dn]=e}catch(a){tt(t,t.return,a)}}function yy(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&La(t.type)||t.tag===4}function Uf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||yy(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&La(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Eh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Ni));else if(i!==4&&(i===27&&La(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(Eh(t,e,n),t=t.sibling;t!==null;)Eh(t,e,n),t=t.sibling}function Mc(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&La(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(Mc(t,e,n),t=t.sibling;t!==null;)Mc(t,e,n),t=t.sibling}function xy(t){var e=t.stateNode,n=t.memoizedProps;try{for(var i=t.type,a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Yt(e,i,n),e[Wt]=t,e[dn]=n}catch(s){tt(t,t.return,s)}}var zi=!1,Tt=!1,Bf=!1,Kg=typeof WeakSet=="function"?WeakSet:Set,Bt=null;function LM(t,e){if(t=t.containerInfo,zh=Oc,t=rv(t),Kh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var r=0,o=-1,l=-1,c=0,f=0,h=t,u=null;t:for(;;){for(var d;h!==n||a!==0&&h.nodeType!==3||(o=r+a),h!==s||i!==0&&h.nodeType!==3||(l=r+i),h.nodeType===3&&(r+=h.nodeValue.length),(d=h.firstChild)!==null;)u=h,h=d;for(;;){if(h===t)break t;if(u===n&&++c===a&&(o=r),u===s&&++f===i&&(l=r),(d=h.nextSibling)!==null)break;h=u,u=h.parentNode}h=d}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Oh={focusedElem:t,selectionRange:n},Oc=!1,Bt=e;Bt!==null;)if(e=Bt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Bt=t;else for(;Bt!==null;){switch(e=Bt,s=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)a=t[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&s!==null){t=void 0,n=e,a=s.memoizedProps,s=s.memoizedState,i=n.stateNode;try{var x=os(n.type,a);t=i.getSnapshotBeforeUpdate(x,s),i.__reactInternalSnapshotBeforeUpdate=t}catch(p){tt(n,n.return,p)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)Ih(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Ih(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(Z(163))}if(t=e.sibling,t!==null){t.return=e.return,Bt=t;break}Bt=e.return}}function _y(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ri(t,n),i&4&&jo(5,n);break;case 1:if(Ri(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){tt(n,n.return,r)}else{var a=os(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(a,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){tt(n,n.return,r)}}i&64&&my(n),i&512&&wo(n,n.return);break;case 3:if(Ri(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{wv(t,e)}catch(r){tt(n,n.return,r)}}break;case 27:e===null&&i&4&&xy(n);case 26:case 5:Ri(t,n),e===null&&i&4&&vy(n),i&512&&wo(n,n.return);break;case 12:Ri(t,n);break;case 31:Ri(t,n),i&4&&Sy(t,n);break;case 13:Ri(t,n),i&4&&wy(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=FM.bind(null,n),aS(t,n))));break;case 22:if(i=n.memoizedState!==null||zi,!i){e=e!==null&&e.memoizedState!==null||Tt,a=zi;var s=Tt;zi=i,(Tt=e)&&!s?Di(t,n,(n.subtreeFlags&8772)!==0):Ri(t,n),zi=a,Tt=s}break;case 30:break;default:Ri(t,n)}}function by(t){var e=t.alternate;e!==null&&(t.alternate=null,by(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Xh(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var mt=null,un=!1;function Ci(t,e,n){for(n=n.child;n!==null;)My(t,e,n),n=n.sibling}function My(t,e,n){if(Mn&&typeof Mn.onCommitFiberUnmount=="function")try{Mn.onCommitFiberUnmount(Wo,n)}catch{}switch(n.tag){case 26:Tt||mi(n,e),Ci(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Tt||mi(n,e);var i=mt,a=un;La(n.type)&&(mt=n.stateNode,un=!1),Ci(t,e,n),Co(n.stateNode),mt=i,un=a;break;case 5:Tt||mi(n,e);case 6:if(i=mt,a=un,mt=null,Ci(t,e,n),mt=i,un=a,mt!==null)if(un)try{(mt.nodeType===9?mt.body:mt.nodeName==="HTML"?mt.ownerDocument.body:mt).removeChild(n.stateNode)}catch(s){tt(n,e,s)}else try{mt.removeChild(n.stateNode)}catch(s){tt(n,e,s)}break;case 18:mt!==null&&(un?(t=mt,d0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),dr(t)):d0(mt,n.stateNode));break;case 4:i=mt,a=un,mt=n.stateNode.containerInfo,un=!0,Ci(t,e,n),mt=i,un=a;break;case 0:case 11:case 14:case 15:Ca(2,n,e),Tt||Ca(4,n,e),Ci(t,e,n);break;case 1:Tt||(mi(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"&&gy(n,e,i)),Ci(t,e,n);break;case 21:Ci(t,e,n);break;case 22:Tt=(i=Tt)||n.memoizedState!==null,Ci(t,e,n),Tt=i;break;default:Ci(t,e,n)}}function Sy(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{dr(t)}catch(n){tt(e,e.return,n)}}}function wy(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{dr(t)}catch(n){tt(e,e.return,n)}}function zM(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Kg),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Kg),e;default:throw Error(Z(435,t.tag))}}function Hl(t,e){var n=zM(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var a=GM.bind(null,t,i);i.then(a,a)}})}function ln(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i],s=t,r=e,o=r;e:for(;o!==null;){switch(o.tag){case 27:if(La(o.type)){mt=o.stateNode,un=!1;break e}break;case 5:mt=o.stateNode,un=!1;break e;case 3:case 4:mt=o.stateNode.containerInfo,un=!0;break e}o=o.return}if(mt===null)throw Error(Z(160));My(s,r,a),mt=null,un=!1,s=a.alternate,s!==null&&(s.return=null),a.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Ey(e,t),e=e.sibling}var $n=null;function Ey(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:ln(e,t),cn(t),i&4&&(Ca(3,t,t.return),jo(3,t),Ca(5,t,t.return));break;case 1:ln(e,t),cn(t),i&512&&(Tt||n===null||mi(n,n.return)),i&64&&zi&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var a=$n;if(ln(e,t),cn(t),i&512&&(Tt||n===null||mi(n,n.return)),i&4){var s=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){e:{i=t.type,n=t.memoizedProps,a=a.ownerDocument||a;t:switch(i){case"title":s=a.getElementsByTagName("title")[0],(!s||s[Yo]||s[Wt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=a.createElement(i),a.head.insertBefore(s,a.querySelector("head > title"))),Yt(s,i,n),s[Wt]=t,Ht(s),i=s;break e;case"link":var r=_0("link","href",a).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(s=r[o],s.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&s.getAttribute("rel")===(n.rel==null?null:n.rel)&&s.getAttribute("title")===(n.title==null?null:n.title)&&s.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break t}}s=a.createElement(i),Yt(s,i,n),a.head.appendChild(s);break;case"meta":if(r=_0("meta","content",a).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(s=r[o],s.getAttribute("content")===(n.content==null?null:""+n.content)&&s.getAttribute("name")===(n.name==null?null:n.name)&&s.getAttribute("property")===(n.property==null?null:n.property)&&s.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&s.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break t}}s=a.createElement(i),Yt(s,i,n),a.head.appendChild(s);break;default:throw Error(Z(468,i))}s[Wt]=t,Ht(s),i=s}t.stateNode=i}else b0(a,t.type,t.stateNode);else t.stateNode=x0(a,i,t.memoizedProps);else s!==i?(s===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):s.count--,i===null?b0(a,t.type,t.stateNode):x0(a,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Pf(t,t.memoizedProps,n.memoizedProps)}break;case 27:ln(e,t),cn(t),i&512&&(Tt||n===null||mi(n,n.return)),n!==null&&i&4&&Pf(t,t.memoizedProps,n.memoizedProps);break;case 5:if(ln(e,t),cn(t),i&512&&(Tt||n===null||mi(n,n.return)),t.flags&32){a=t.stateNode;try{sr(a,"")}catch(x){tt(t,t.return,x)}}i&4&&t.stateNode!=null&&(a=t.memoizedProps,Pf(t,a,n!==null?n.memoizedProps:a)),i&1024&&(Bf=!0);break;case 6:if(ln(e,t),cn(t),i&4){if(t.stateNode===null)throw Error(Z(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(x){tt(t,t.return,x)}}break;case 3:if(ic=null,a=$n,$n=Dc(e.containerInfo),ln(e,t),$n=a,cn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{dr(e.containerInfo)}catch(x){tt(t,t.return,x)}Bf&&(Bf=!1,Ty(t));break;case 4:i=$n,$n=Dc(t.stateNode.containerInfo),ln(e,t),cn(t),$n=i;break;case 12:ln(e,t),cn(t);break;case 31:ln(e,t),cn(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Hl(t,i)));break;case 13:ln(e,t),cn(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Xc=bn()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Hl(t,i)));break;case 22:a=t.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=zi,f=Tt;if(zi=c||a,Tt=f||l,ln(e,t),Tt=f,zi=c,cn(t),i&8192)e:for(e=t.stateNode,e._visibility=a?e._visibility&-2:e._visibility|1,a&&(n===null||l||zi||Tt||ja(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){l=n=e;try{if(s=l.stateNode,a)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var h=l.memoizedProps.style,u=h!=null&&h.hasOwnProperty("display")?h.display:null;o.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(x){tt(l,l.return,x)}}}else if(e.tag===6){if(n===null){l=e;try{l.stateNode.nodeValue=a?"":l.memoizedProps}catch(x){tt(l,l.return,x)}}}else if(e.tag===18){if(n===null){l=e;try{var d=l.stateNode;a?p0(d,!0):p0(l.stateNode,!1)}catch(x){tt(l,l.return,x)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Hl(t,n))));break;case 19:ln(e,t),cn(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Hl(t,i)));break;case 30:break;case 21:break;default:ln(e,t),cn(t)}}function cn(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(yy(i)){n=i;break}i=i.return}if(n==null)throw Error(Z(160));switch(n.tag){case 27:var a=n.stateNode,s=Uf(t);Mc(t,s,a);break;case 5:var r=n.stateNode;n.flags&32&&(sr(r,""),n.flags&=-33);var o=Uf(t);Mc(t,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=Uf(t);Eh(t,c,l);break;default:throw Error(Z(161))}}catch(f){tt(t,t.return,f)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Ty(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;Ty(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Ri(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)_y(t,e.alternate,e),e=e.sibling}function ja(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Ca(4,e,e.return),ja(e);break;case 1:mi(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&gy(e,e.return,n),ja(e);break;case 27:Co(e.stateNode);case 26:case 5:mi(e,e.return),ja(e);break;case 22:e.memoizedState===null&&ja(e);break;case 30:ja(e);break;default:ja(e)}t=t.sibling}}function Di(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var i=e.alternate,a=t,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:Di(a,s,n),jo(4,s);break;case 1:if(Di(a,s,n),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(c){tt(i,i.return,c)}if(i=s,a=i.updateQueue,a!==null){var o=i.stateNode;try{var l=a.shared.hiddenCallbacks;if(l!==null)for(a.shared.hiddenCallbacks=null,a=0;a<l.length;a++)Sv(l[a],o)}catch(c){tt(i,i.return,c)}}n&&r&64&&my(s),wo(s,s.return);break;case 27:xy(s);case 26:case 5:Di(a,s,n),n&&i===null&&r&4&&vy(s),wo(s,s.return);break;case 12:Di(a,s,n);break;case 31:Di(a,s,n),n&&r&4&&Sy(a,s);break;case 13:Di(a,s,n),n&&r&4&&wy(a,s);break;case 22:s.memoizedState===null&&Di(a,s,n),wo(s,s.return);break;case 30:break;default:Di(a,s,n)}e=e.sibling}}function wd(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Jo(n))}function Ed(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Jo(t))}function Kn(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ay(t,e,n,i),e=e.sibling}function Ay(t,e,n,i){var a=e.flags;switch(e.tag){case 0:case 11:case 15:Kn(t,e,n,i),a&2048&&jo(9,e);break;case 1:Kn(t,e,n,i);break;case 3:Kn(t,e,n,i),a&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Jo(t)));break;case 12:if(a&2048){Kn(t,e,n,i),t=e.stateNode;try{var s=e.memoizedProps,r=s.id,o=s.onPostCommit;typeof o=="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){tt(e,e.return,l)}}else Kn(t,e,n,i);break;case 31:Kn(t,e,n,i);break;case 13:Kn(t,e,n,i);break;case 23:break;case 22:s=e.stateNode,r=e.alternate,e.memoizedState!==null?s._visibility&2?Kn(t,e,n,i):Eo(t,e):s._visibility&2?Kn(t,e,n,i):(s._visibility|=2,Ps(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),a&2048&&wd(r,e);break;case 24:Kn(t,e,n,i),a&2048&&Ed(e.alternate,e);break;default:Kn(t,e,n,i)}}function Ps(t,e,n,i,a){for(a=a&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Ps(s,r,o,l,a),jo(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Ps(s,r,o,l,a):Eo(s,r):(f._visibility|=2,Ps(s,r,o,l,a)),a&&c&2048&&wd(r.alternate,r);break;case 24:Ps(s,r,o,l,a),a&&c&2048&&Ed(r.alternate,r);break;default:Ps(s,r,o,l,a)}e=e.sibling}}function Eo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,a=i.flags;switch(i.tag){case 22:Eo(n,i),a&2048&&wd(i.alternate,i);break;case 24:Eo(n,i),a&2048&&Ed(i.alternate,i);break;default:Eo(n,i)}e=e.sibling}}var mo=8192;function Is(t,e,n){if(t.subtreeFlags&mo)for(t=t.child;t!==null;)Cy(t,e,n),t=t.sibling}function Cy(t,e,n){switch(t.tag){case 26:Is(t,e,n),t.flags&mo&&t.memoizedState!==null&&gS(n,$n,t.memoizedState,t.memoizedProps);break;case 5:Is(t,e,n);break;case 3:case 4:var i=$n;$n=Dc(t.stateNode.containerInfo),Is(t,e,n),$n=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=mo,mo=16777216,Is(t,e,n),mo=i):Is(t,e,n));break;default:Is(t,e,n)}}function Ry(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function oo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Bt=i,Ly(i,t)}Ry(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dy(t),t=t.sibling}function Dy(t){switch(t.tag){case 0:case 11:case 15:oo(t),t.flags&2048&&Ca(9,t,t.return);break;case 3:oo(t);break;case 12:oo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,tc(t)):oo(t);break;default:oo(t)}}function tc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Bt=i,Ly(i,t)}Ry(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ca(8,e,e.return),tc(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,tc(e));break;default:tc(e)}t=t.sibling}}function Ly(t,e){for(;Bt!==null;){var n=Bt;switch(n.tag){case 0:case 11:case 15:Ca(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Jo(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Bt=i;else e:for(n=t;Bt!==null;){i=Bt;var a=i.sibling,s=i.return;if(by(i),i===n){Bt=null;break e}if(a!==null){a.return=s,Bt=a;break e}Bt=s}}}var OM={getCacheForType:function(t){var e=Xt(At),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return Xt(At).controller.signal}},NM=typeof WeakMap=="function"?WeakMap:Map,Je=0,at=null,He=null,Fe=0,et=0,vn=null,pa=!1,yr=!1,Td=!1,ki=0,xt=0,Ra=0,ns=0,Ad=0,_n=0,cr=0,To=null,fn=null,Th=!1,Xc=0,zy=0,Sc=1/0,wc=null,ba=null,Dt=0,Ma=null,ur=null,Bi=0,Ah=0,Ch=null,Oy=null,Ao=0,Rh=null;function wn(){return(Je&2)!==0&&Fe!==0?Fe&-Fe:Ce.T!==null?Rd():V0()}function Ny(){if(_n===0)if((Fe&536870912)===0||Ge){var t=Rl;Rl<<=1,(Rl&3932160)===0&&(Rl=262144),_n=t}else _n=536870912;return t=Tn.current,t!==null&&(t.flags|=32),_n}function hn(t,e,n){(t===at&&(et===2||et===9)||t.cancelPendingCommit!==null)&&(fr(t,0),ma(t,Fe,_n,!1)),Xo(t,n),((Je&2)===0||t!==at)&&(t===at&&((Je&2)===0&&(ns|=n),xt===4&&ma(t,Fe,_n,!1)),yi(t))}function Iy(t,e,n){if((Je&6)!==0)throw Error(Z(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||qo(t,e),a=i?UM(t,e):Hf(t,e,!0),s=i;do{if(a===0){yr&&!i&&ma(t,e,0,!1);break}else{if(n=t.current.alternate,s&&!IM(n)){a=Hf(t,e,!1),s=!1;continue}if(a===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;a=To;var l=o.current.memoizedState.isDehydrated;if(l&&(fr(o,r).flags|=256),r=Hf(o,r,!1),r!==2){if(Td&&!l){o.errorRecoveryDisabledLanes|=s,ns|=s,a=4;break e}s=fn,fn=a,s!==null&&(fn===null?fn=s:fn.push.apply(fn,s))}a=r}if(s=!1,a!==2)continue}}if(a===1){fr(t,0),ma(t,e,0,!0);break}e:{switch(i=t,s=a,s){case 0:case 1:throw Error(Z(345));case 4:if((e&4194048)!==e)break;case 6:ma(i,e,_n,!pa);break e;case 2:fn=null;break;case 3:case 5:break;default:throw Error(Z(329))}if((e&62914560)===e&&(a=Xc+300-bn(),10<a)){if(ma(i,e,_n,!pa),Ic(i,0,!0)!==0)break e;Bi=e,i.timeoutHandle=tx($g.bind(null,i,n,fn,wc,Th,e,_n,ns,cr,pa,s,"Throttled",-0,0),a);break e}$g(i,n,fn,wc,Th,e,_n,ns,cr,pa,s,null,-0,0)}}break}while(!0);yi(t)}function $g(t,e,n,i,a,s,r,o,l,c,f,h,u,d){if(t.timeoutHandle=-1,h=e.subtreeFlags,h&8192||(h&16785408)===16785408){h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ni},Cy(e,s,h);var x=(s&62914560)===s?Xc-bn():(s&4194048)===s?zy-bn():0;if(x=vS(h,x),x!==null){Bi=s,t.cancelPendingCommit=x(t0.bind(null,t,e,s,n,i,a,r,o,l,f,h,null,u,d)),ma(t,s,r,!c);return}}t0(t,e,s,n,i,a,r,o,l)}function IM(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],s=a.getSnapshot;a=a.value;try{if(!En(s(),a))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ma(t,e,n,i){e&=~Ad,e&=~ns,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var a=e;0<a;){var s=31-Sn(a),r=1<<s;i[s]=-1,a&=~r}n!==0&&H0(t,n,e)}function Yc(){return(Je&6)===0?(Ko(0,!1),!1):!0}function Cd(){if(He!==null){if(et===0)var t=He.return;else t=He,Ii=hs=null,dd(t),er=null,Io=0,t=He;for(;t!==null;)py(t.alternate,t),t=t.return;He=null}}function fr(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,$M(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Bi=0,Cd(),at=t,He=n=Pi(t.current,null),Fe=e,et=0,vn=null,pa=!1,yr=qo(t,e),Td=!1,cr=_n=Ad=ns=Ra=xt=0,fn=To=null,Th=!1,(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var a=31-Sn(i),s=1<<a;e|=t[a],i&=~s}return ki=e,Hc(),n}function Py(t,e){ze=null,Ce.H=Uo,e===vr||e===Gc?(e=Lg(),et=3):e===rd?(e=Lg(),et=4):et=e===Md?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,vn=e,He===null&&(xt=1,_c(t,kn(e,t.current)))}function Uy(){var t=Tn.current;return t===null?!0:(Fe&4194048)===Fe?qn===null:(Fe&62914560)===Fe||(Fe&536870912)!==0?t===qn:!1}function By(){var t=Ce.H;return Ce.H=Uo,t===null?Uo:t}function Hy(){var t=Ce.A;return Ce.A=OM,t}function Ec(){xt=4,pa||(Fe&4194048)!==Fe&&Tn.current!==null||(yr=!0),(Ra&134217727)===0&&(ns&134217727)===0||at===null||ma(at,Fe,_n,!1)}function Hf(t,e,n){var i=Je;Je|=2;var a=By(),s=Hy();(at!==t||Fe!==e)&&(wc=null,fr(t,e)),e=!1;var r=xt;e:do try{if(et!==0&&He!==null){var o=He,l=vn;switch(et){case 8:Cd(),r=6;break e;case 3:case 2:case 9:case 6:Tn.current===null&&(e=!0);var c=et;if(et=0,vn=null,Js(t,o,l,c),n&&yr){r=0;break e}break;default:c=et,et=0,vn=null,Js(t,o,l,c)}}PM(),r=xt;break}catch(f){Py(t,f)}while(!0);return e&&t.shellSuspendCounter++,Ii=hs=null,Je=i,Ce.H=a,Ce.A=s,He===null&&(at=null,Fe=0,Hc()),r}function PM(){for(;He!==null;)Fy(He)}function UM(t,e){var n=Je;Je|=2;var i=By(),a=Hy();at!==t||Fe!==e?(wc=null,Sc=bn()+500,fr(t,e)):yr=qo(t,e);e:do try{if(et!==0&&He!==null){e=He;var s=vn;t:switch(et){case 1:et=0,vn=null,Js(t,e,s,1);break;case 2:case 9:if(Dg(s)){et=0,vn=null,e0(e);break}e=function(){et!==2&&et!==9||at!==t||(et=7),yi(t)},s.then(e,e);break e;case 3:et=7;break e;case 4:et=5;break e;case 7:Dg(s)?(et=0,vn=null,e0(e)):(et=0,vn=null,Js(t,e,s,7));break;case 5:var r=null;switch(He.tag){case 26:r=He.memoizedState;case 5:case 27:var o=He;if(r?rx(r):o.stateNode.complete){et=0,vn=null;var l=o.sibling;if(l!==null)He=l;else{var c=o.return;c!==null?(He=c,Zc(c)):He=null}break t}}et=0,vn=null,Js(t,e,s,5);break;case 6:et=0,vn=null,Js(t,e,s,6);break;case 8:Cd(),xt=6;break e;default:throw Error(Z(462))}}BM();break}catch(f){Py(t,f)}while(!0);return Ii=hs=null,Ce.H=i,Ce.A=a,Je=n,He!==null?0:(at=null,Fe=0,Hc(),xt)}function BM(){for(;He!==null&&!ob();)Fy(He)}function Fy(t){var e=dy(t.alternate,t,ki);t.memoizedProps=t.pendingProps,e===null?Zc(t):He=e}function e0(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Yg(n,e,e.pendingProps,e.type,void 0,Fe);break;case 11:e=Yg(n,e,e.pendingProps,e.type.render,e.ref,Fe);break;case 5:dd(e);default:py(n,e),e=He=pv(e,ki),e=dy(n,e,ki)}t.memoizedProps=t.pendingProps,e===null?Zc(t):He=e}function Js(t,e,n,i){Ii=hs=null,dd(e),er=null,Io=0;var a=e.return;try{if(TM(t,a,e,n,Fe)){xt=1,_c(t,kn(n,t.current)),He=null;return}}catch(s){if(a!==null)throw He=a,s;xt=1,_c(t,kn(n,t.current)),He=null;return}e.flags&32768?(Ge||i===1?t=!0:yr||(Fe&536870912)!==0?t=!1:(pa=t=!0,(i===2||i===9||i===3||i===6)&&(i=Tn.current,i!==null&&i.tag===13&&(i.flags|=16384))),Gy(e,t)):Zc(e)}function Zc(t){var e=t;do{if((e.flags&32768)!==0){Gy(e,pa);return}t=e.return;var n=RM(e.alternate,e,ki);if(n!==null){He=n;return}if(e=e.sibling,e!==null){He=e;return}He=e=t}while(e!==null);xt===0&&(xt=5)}function Gy(t,e){do{var n=DM(t.alternate,t);if(n!==null){n.flags&=32767,He=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){He=t;return}He=t=n}while(t!==null);xt=6,He=null}function t0(t,e,n,i,a,s,r,o,l){t.cancelPendingCommit=null;do Jc();while(Dt!==0);if((Je&6)!==0)throw Error(Z(327));if(e!==null){if(e===t.current)throw Error(Z(177));if(s=e.lanes|e.childLanes,s|=$h,vb(t,n,s,r,o,l),t===at&&(He=at=null,Fe=0),ur=e,Ma=t,Bi=n,Ah=s,Ch=a,Oy=i,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,VM(cc,function(){return Xy(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||i){i=Ce.T,Ce.T=null,a=Qe.p,Qe.p=2,r=Je,Je|=4;try{LM(t,e,n)}finally{Je=r,Qe.p=a,Ce.T=i}}Dt=1,Vy(),ky(),Wy()}}function Vy(){if(Dt===1){Dt=0;var t=Ma,e=ur,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=Ce.T,Ce.T=null;var i=Qe.p;Qe.p=2;var a=Je;Je|=4;try{Ey(e,t);var s=Oh,r=rv(t.containerInfo),o=s.focusedElem,l=s.selectionRange;if(r!==o&&o&&o.ownerDocument&&sv(o.ownerDocument.documentElement,o)){if(l!==null&&Kh(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var h=o.ownerDocument||document,u=h&&h.defaultView||window;if(u.getSelection){var d=u.getSelection(),x=o.textContent.length,p=Math.min(l.start,x),m=l.end===void 0?p:Math.min(l.end,x);!d.extend&&p>m&&(r=m,m=p,p=r);var g=Sg(o,p),v=Sg(o,m);if(g&&v&&(d.rangeCount!==1||d.anchorNode!==g.node||d.anchorOffset!==g.offset||d.focusNode!==v.node||d.focusOffset!==v.offset)){var y=h.createRange();y.setStart(g.node,g.offset),d.removeAllRanges(),p>m?(d.addRange(y),d.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),d.addRange(y))}}}}for(h=[],d=o;d=d.parentNode;)d.nodeType===1&&h.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<h.length;o++){var _=h[o];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}Oc=!!zh,Oh=zh=null}finally{Je=a,Qe.p=i,Ce.T=n}}t.current=e,Dt=2}}function ky(){if(Dt===2){Dt=0;var t=Ma,e=ur,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=Ce.T,Ce.T=null;var i=Qe.p;Qe.p=2;var a=Je;Je|=4;try{_y(t,e.alternate,e)}finally{Je=a,Qe.p=i,Ce.T=n}}Dt=3}}function Wy(){if(Dt===4||Dt===3){Dt=0,lb();var t=Ma,e=ur,n=Bi,i=Oy;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Dt=5:(Dt=0,ur=Ma=null,qy(t,t.pendingLanes));var a=t.pendingLanes;if(a===0&&(ba=null),qh(n),e=e.stateNode,Mn&&typeof Mn.onCommitFiberRoot=="function")try{Mn.onCommitFiberRoot(Wo,e,void 0,(e.current.flags&128)===128)}catch{}if(i!==null){e=Ce.T,a=Qe.p,Qe.p=2,Ce.T=null;try{for(var s=t.onRecoverableError,r=0;r<i.length;r++){var o=i[r];s(o.value,{componentStack:o.stack})}}finally{Ce.T=e,Qe.p=a}}(Bi&3)!==0&&Jc(),yi(t),a=t.pendingLanes,(n&261930)!==0&&(a&42)!==0?t===Rh?Ao++:(Ao=0,Rh=t):Ao=0,Ko(0,!1)}}function qy(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Jo(e)))}function Jc(){return Vy(),ky(),Wy(),Xy()}function Xy(){if(Dt!==5)return!1;var t=Ma,e=Ah;Ah=0;var n=qh(Bi),i=Ce.T,a=Qe.p;try{Qe.p=32>n?32:n,Ce.T=null,n=Ch,Ch=null;var s=Ma,r=Bi;if(Dt=0,ur=Ma=null,Bi=0,(Je&6)!==0)throw Error(Z(331));var o=Je;if(Je|=4,Dy(s.current),Ay(s,s.current,r,n),Je=o,Ko(0,!1),Mn&&typeof Mn.onPostCommitFiberRoot=="function")try{Mn.onPostCommitFiberRoot(Wo,s)}catch{}return!0}finally{Qe.p=a,Ce.T=i,qy(t,e)}}function n0(t,e,n){e=kn(n,e),e=Mh(t.stateNode,e,2),t=_a(t,e,2),t!==null&&(Xo(t,2),yi(t))}function tt(t,e,n){if(t.tag===3)n0(t,t,n);else for(;e!==null;){if(e.tag===3){n0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ba===null||!ba.has(i))){t=kn(n,t),n=oy(2),i=_a(e,n,2),i!==null&&(ly(n,i,e,t),Xo(i,2),yi(i));break}}e=e.return}}function Ff(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new NM;var a=new Set;i.set(e,a)}else a=i.get(e),a===void 0&&(a=new Set,i.set(e,a));a.has(n)||(Td=!0,a.add(n),t=HM.bind(null,t,e,n),e.then(t,t))}function HM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,at===t&&(Fe&n)===n&&(xt===4||xt===3&&(Fe&62914560)===Fe&&300>bn()-Xc?(Je&2)===0&&fr(t,0):Ad|=n,cr===Fe&&(cr=0)),yi(t)}function Yy(t,e){e===0&&(e=B0()),t=fs(t,e),t!==null&&(Xo(t,e),yi(t))}function FM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Yy(t,n)}function GM(t,e){var n=0;switch(t.tag){case 31:case 13:var i=t.stateNode,a=t.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(Z(314))}i!==null&&i.delete(e),Yy(t,n)}function VM(t,e){return kh(t,e)}var Tc=null,Us=null,Dh=!1,Ac=!1,Gf=!1,ga=0;function yi(t){t!==Us&&t.next===null&&(Us===null?Tc=Us=t:Us=Us.next=t),Ac=!0,Dh||(Dh=!0,WM())}function Ko(t,e){if(!Gf&&Ac){Gf=!0;do for(var n=!1,i=Tc;i!==null;){if(!e)if(t!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,o=i.pingedLanes;s=(1<<31-Sn(42|t)+1)-1,s&=a&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,i0(i,s))}else s=Fe,s=Ic(i,i===at?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(s&3)===0||qo(i,s)||(n=!0,i0(i,s));i=i.next}while(n);Gf=!1}}function kM(){Zy()}function Zy(){Ac=Dh=!1;var t=0;ga!==0&&KM()&&(t=ga);for(var e=bn(),n=null,i=Tc;i!==null;){var a=i.next,s=Jy(i,e);s===0?(i.next=null,n===null?Tc=a:n.next=a,a===null&&(Us=n)):(n=i,(t!==0||(s&3)!==0)&&(Ac=!0)),i=a}Dt!==0&&Dt!==5||Ko(t,!1),ga!==0&&(ga=0)}function Jy(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,a=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Sn(s),o=1<<r,l=a[r];l===-1?((o&n)===0||(o&i)!==0)&&(a[r]=gb(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=at,n=Fe,n=Ic(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(et===2||et===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&gf(i),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||qo(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&gf(i),qh(n)){case 2:case 8:n=P0;break;case 32:n=cc;break;case 268435456:n=U0;break;default:n=cc}return i=Qy.bind(null,t),n=kh(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&gf(i),t.callbackPriority=2,t.callbackNode=null,2}function Qy(t,e){if(Dt!==0&&Dt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Jc()&&t.callbackNode!==n)return null;var i=Fe;return i=Ic(t,t===at?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0?null:(Iy(t,i,e),Jy(t,bn()),t.callbackNode!=null&&t.callbackNode===n?Qy.bind(null,t):null)}function i0(t,e){if(Jc())return null;Iy(t,e,!0)}function WM(){eS(function(){(Je&6)!==0?kh(I0,kM):Zy()})}function Rd(){if(ga===0){var t=rr;t===0&&(t=Cl,Cl<<=1,(Cl&261888)===0&&(Cl=256)),ga=t}return ga}function a0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Xl(""+t)}function s0(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function qM(t,e,n,i,a){if(e==="submit"&&n&&n.stateNode===a){var s=a0((a[dn]||null).action),r=i.submitter;r&&(e=(e=r[dn]||null)?a0(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new Pc("action","action",null,i,a);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(ga!==0){var l=r?s0(a,r):new FormData(a);_h(n,{pending:!0,data:l,method:a.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=r?s0(a,r):new FormData(a),_h(n,{pending:!0,data:l,method:a.method,action:s},s,l))},currentTarget:a}]})}}for(Fl=0;Fl<lh.length;Fl++)Gl=lh[Fl],r0=Gl.toLowerCase(),o0=Gl[0].toUpperCase()+Gl.slice(1),ei(r0,"on"+o0);var Gl,r0,o0,Fl;ei(lv,"onAnimationEnd");ei(cv,"onAnimationIteration");ei(uv,"onAnimationStart");ei("dblclick","onDoubleClick");ei("focusin","onFocus");ei("focusout","onBlur");ei(cM,"onTransitionRun");ei(uM,"onTransitionStart");ei(fM,"onTransitionCancel");ei(fv,"onTransitionEnd");ar("onMouseEnter",["mouseout","mouseover"]);ar("onMouseLeave",["mouseout","mouseover"]);ar("onPointerEnter",["pointerout","pointerover"]);ar("onPointerLeave",["pointerout","pointerover"]);ls("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ls("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ls("onBeforeInput",["compositionend","keypress","textInput","paste"]);ls("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ls("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ls("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),XM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Bo));function jy(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],a=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&a.isPropagationStopped())break e;s=o,a.currentTarget=c;try{s(a)}catch(f){fc(f)}a.currentTarget=null,s=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&a.isPropagationStopped())break e;s=o,a.currentTarget=c;try{s(a)}catch(f){fc(f)}a.currentTarget=null,s=l}}}}function Be(t,e){var n=e[eh];n===void 0&&(n=e[eh]=new Set);var i=t+"__bubble";n.has(i)||(Ky(e,t,2,!1),n.add(i))}function Vf(t,e,n){var i=0;e&&(i|=4),Ky(n,t,i,e)}var Vl="_reactListening"+Math.random().toString(36).slice(2);function Dd(t){if(!t[Vl]){t[Vl]=!0,k0.forEach(function(n){n!=="selectionchange"&&(XM.has(n)||Vf(n,!1,t),Vf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Vl]||(e[Vl]=!0,Vf("selectionchange",!1,e))}}function Ky(t,e,n,i){switch(fx(e)){case 2:var a=_S;break;case 8:a=bS;break;default:a=Nd}n=a.bind(null,e,n,t),a=void 0,!sh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),i?a!==void 0?t.addEventListener(e,n,{capture:!0,passive:a}):t.addEventListener(e,n,!0):a!==void 0?t.addEventListener(e,n,{passive:a}):t.addEventListener(e,n,!1)}function kf(t,e,n,i,a){var s=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===a)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;o!==null;){if(r=Fs(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=s=r;continue e}o=o.parentNode}}i=i.return}j0(function(){var c=s,f=Zh(n),h=[];e:{var u=hv.get(t);if(u!==void 0){var d=Pc,x=t;switch(t){case"keypress":if(Zl(n)===0)break e;case"keydown":case"keyup":d=Gb;break;case"focusin":x="focus",d=bf;break;case"focusout":x="blur",d=bf;break;case"beforeblur":case"afterblur":d=bf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=pg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=Rb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=Wb;break;case lv:case cv:case uv:d=zb;break;case fv:d=Xb;break;case"scroll":case"scrollend":d=Ab;break;case"wheel":d=Zb;break;case"copy":case"cut":case"paste":d=Nb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=gg;break;case"toggle":case"beforetoggle":d=Qb}var p=(e&4)!==0,m=!p&&(t==="scroll"||t==="scrollend"),g=p?u!==null?u+"Capture":null:u;p=[];for(var v=c,y;v!==null;){var _=v;if(y=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||y===null||g===null||(_=Do(v,g),_!=null&&p.push(Ho(v,_,y))),m)break;v=v.return}0<p.length&&(u=new d(u,x,null,n,f),h.push({event:u,listeners:p}))}}if((e&7)===0){e:{if(u=t==="mouseover"||t==="pointerover",d=t==="mouseout"||t==="pointerout",u&&n!==ah&&(x=n.relatedTarget||n.fromElement)&&(Fs(x)||x[pr]))break e;if((d||u)&&(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,d?(x=n.relatedTarget||n.toElement,d=c,x=x?Fs(x):null,x!==null&&(m=ko(x),p=x.tag,x!==m||p!==5&&p!==27&&p!==6)&&(x=null)):(d=null,x=c),d!==x)){if(p=pg,_="onMouseLeave",g="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(p=gg,_="onPointerLeave",g="onPointerEnter",v="pointer"),m=d==null?u:ho(d),y=x==null?u:ho(x),u=new p(_,v+"leave",d,n,f),u.target=m,u.relatedTarget=y,_=null,Fs(f)===c&&(p=new p(g,v+"enter",x,n,f),p.target=y,p.relatedTarget=m,_=p),m=_,d&&x)t:{for(p=YM,g=d,v=x,y=0,_=g;_;_=p(_))y++;_=0;for(var S=v;S;S=p(S))_++;for(;0<y-_;)g=p(g),y--;for(;0<_-y;)v=p(v),_--;for(;y--;){if(g===v||v!==null&&g===v.alternate){p=g;break t}g=p(g),v=p(v)}p=null}else p=null;d!==null&&l0(h,u,d,p,!1),x!==null&&m!==null&&l0(h,m,x,p,!0)}}e:{if(u=c?ho(c):window,d=u.nodeName&&u.nodeName.toLowerCase(),d==="select"||d==="input"&&u.type==="file")var C=_g;else if(xg(u))if(iv)C=rM;else{C=aM;var T=iM}else d=u.nodeName,!d||d.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&Yh(c.elementType)&&(C=_g):C=sM;if(C&&(C=C(t,c))){nv(h,C,n,f);break e}T&&T(t,u,c),t==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&ih(u,"number",u.value)}switch(T=c?ho(c):window,t){case"focusin":(xg(T)||T.contentEditable==="true")&&(ks=T,rh=c,yo=null);break;case"focusout":yo=rh=ks=null;break;case"mousedown":oh=!0;break;case"contextmenu":case"mouseup":case"dragend":oh=!1,wg(h,n,f);break;case"selectionchange":if(lM)break;case"keydown":case"keyup":wg(h,n,f)}var b;if(jh)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else Vs?ev(t,n)&&(w="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&($0&&n.locale!=="ko"&&(Vs||w!=="onCompositionStart"?w==="onCompositionEnd"&&Vs&&(b=K0()):(da=f,Jh="value"in da?da.value:da.textContent,Vs=!0)),T=Cc(c,w),0<T.length&&(w=new mg(w,t,null,n,f),h.push({event:w,listeners:T}),b?w.data=b:(b=tv(n),b!==null&&(w.data=b)))),(b=Kb?$b(t,n):eM(t,n))&&(w=Cc(c,"onBeforeInput"),0<w.length&&(T=new mg("onBeforeInput","beforeinput",null,n,f),h.push({event:T,listeners:w}),T.data=b)),qM(h,t,c,n,f)}jy(h,e)})}function Ho(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Cc(t,e){for(var n=e+"Capture",i=[];t!==null;){var a=t,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=Do(t,n),a!=null&&i.unshift(Ho(t,a,s)),a=Do(t,e),a!=null&&i.push(Ho(t,a,s))),t.tag===3)return i;t=t.return}return[]}function YM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function l0(t,e,n,i,a){for(var s=e._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,a?(c=Do(n,s),c!=null&&r.unshift(Ho(n,c,l))):a||(c=Do(n,s),c!=null&&r.push(Ho(n,c,l)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var ZM=/\r\n?/g,JM=/\u0000|\uFFFD/g;function c0(t){return(typeof t=="string"?t:""+t).replace(ZM,`
`).replace(JM,"")}function $y(t,e){return e=c0(e),c0(t)===e}function nt(t,e,n,i,a,s){switch(n){case"children":typeof i=="string"?e==="body"||e==="textarea"&&i===""||sr(t,i):(typeof i=="number"||typeof i=="bigint")&&e!=="body"&&sr(t,""+i);break;case"className":Ll(t,"class",i);break;case"tabIndex":Ll(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Ll(t,n,i);break;case"style":Q0(t,i,s);break;case"data":if(e!=="object"){Ll(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=Xl(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(e!=="input"&&nt(t,e,"name",a.name,a,null),nt(t,e,"formEncType",a.formEncType,a,null),nt(t,e,"formMethod",a.formMethod,a,null),nt(t,e,"formTarget",a.formTarget,a,null)):(nt(t,e,"encType",a.encType,a,null),nt(t,e,"method",a.method,a,null),nt(t,e,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=Xl(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=Ni);break;case"onScroll":i!=null&&Be("scroll",t);break;case"onScrollEnd":i!=null&&Be("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(Z(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(Z(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":t.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){t.removeAttribute("xlink:href");break}n=Xl(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":Be("beforetoggle",t),Be("toggle",t),ql(t,"popover",i);break;case"xlinkActuate":Ti(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ti(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ti(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ti(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ti(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ti(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ti(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ti(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ti(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":ql(t,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=Eb.get(n)||n,ql(t,n,i))}}function Lh(t,e,n,i,a,s){switch(n){case"style":Q0(t,i,s);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(Z(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(Z(60));t.innerHTML=n}}break;case"children":typeof i=="string"?sr(t,i):(typeof i=="number"||typeof i=="bigint")&&sr(t,""+i);break;case"onScroll":i!=null&&Be("scroll",t);break;case"onScrollEnd":i!=null&&Be("scrollend",t);break;case"onClick":i!=null&&(t.onclick=Ni);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!W0.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),e=n.slice(2,a?n.length-7:void 0),s=t[dn]||null,s=s!=null?s[n]:null,typeof s=="function"&&t.removeEventListener(e,s,a),typeof i=="function")){typeof s!="function"&&s!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,a);break e}n in t?t[n]=i:i===!0?t.setAttribute(n,""):ql(t,n,i)}}}function Yt(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Be("error",t),Be("load",t);var i=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Z(137,e));default:nt(t,e,s,r,n,null)}}a&&nt(t,e,"srcSet",n.srcSet,n,null),i&&nt(t,e,"src",n.src,n,null);return;case"input":Be("invalid",t);var o=s=r=a=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":a=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":s=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(Z(137,e));break;default:nt(t,e,i,f,n,null)}}Y0(t,s,o,l,c,r,a,!1);return;case"select":Be("invalid",t),i=r=s=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:nt(t,e,a,o,n,null)}e=s,n=r,t.multiple=!!i,e!=null?js(t,!!i,e,!1):n!=null&&js(t,!!i,n,!0);return;case"textarea":Be("invalid",t),s=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":a=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(Z(91));break;default:nt(t,e,r,o,n,null)}J0(t,i,a,s);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?t.selected=i&&typeof i!="function"&&typeof i!="symbol":nt(t,e,l,i,n,null));return;case"dialog":Be("beforetoggle",t),Be("toggle",t),Be("cancel",t),Be("close",t);break;case"iframe":case"object":Be("load",t);break;case"video":case"audio":for(i=0;i<Bo.length;i++)Be(Bo[i],t);break;case"image":Be("error",t),Be("load",t);break;case"details":Be("toggle",t);break;case"embed":case"source":case"link":Be("error",t),Be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(Z(137,e));default:nt(t,e,c,i,n,null)}return;default:if(Yh(e)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&Lh(t,e,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&nt(t,e,o,i,n,null))}function QM(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,o=null,l=null,c=null,f=null;for(d in n){var h=n[d];if(n.hasOwnProperty(d)&&h!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=h;default:i.hasOwnProperty(d)||nt(t,e,d,null,i,h)}}for(var u in i){var d=i[u];if(h=n[u],i.hasOwnProperty(u)&&(d!=null||h!=null))switch(u){case"type":s=d;break;case"name":a=d;break;case"checked":c=d;break;case"defaultChecked":f=d;break;case"value":r=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(Z(137,e));break;default:d!==h&&nt(t,e,u,d,i,h)}}nh(t,r,o,l,c,f,s,a);return;case"select":d=r=o=u=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(s)||nt(t,e,s,null,i,l)}for(a in i)if(s=i[a],l=n[a],i.hasOwnProperty(a)&&(s!=null||l!=null))switch(a){case"value":u=s;break;case"defaultValue":o=s;break;case"multiple":r=s;default:s!==l&&nt(t,e,a,s,i,l)}e=o,n=r,i=d,u!=null?js(t,!!n,u,!1):!!i!=!!n&&(e!=null?js(t,!!n,e,!0):js(t,!!n,n?[]:"",!1));return;case"textarea":d=u=null;for(o in n)if(a=n[o],n.hasOwnProperty(o)&&a!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:nt(t,e,o,null,i,a)}for(r in i)if(a=i[r],s=n[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":u=a;break;case"defaultValue":d=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(Z(91));break;default:a!==s&&nt(t,e,r,a,i,s)}Z0(t,u,d);return;case"option":for(var x in n)u=n[x],n.hasOwnProperty(x)&&u!=null&&!i.hasOwnProperty(x)&&(x==="selected"?t.selected=!1:nt(t,e,x,null,i,u));for(l in i)u=i[l],d=n[l],i.hasOwnProperty(l)&&u!==d&&(u!=null||d!=null)&&(l==="selected"?t.selected=u&&typeof u!="function"&&typeof u!="symbol":nt(t,e,l,u,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var p in n)u=n[p],n.hasOwnProperty(p)&&u!=null&&!i.hasOwnProperty(p)&&nt(t,e,p,null,i,u);for(c in i)if(u=i[c],d=n[c],i.hasOwnProperty(c)&&u!==d&&(u!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(Z(137,e));break;default:nt(t,e,c,u,i,d)}return;default:if(Yh(e)){for(var m in n)u=n[m],n.hasOwnProperty(m)&&u!==void 0&&!i.hasOwnProperty(m)&&Lh(t,e,m,void 0,i,u);for(f in i)u=i[f],d=n[f],!i.hasOwnProperty(f)||u===d||u===void 0&&d===void 0||Lh(t,e,f,u,i,d);return}}for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!=null&&!i.hasOwnProperty(g)&&nt(t,e,g,null,i,u);for(h in i)u=i[h],d=n[h],!i.hasOwnProperty(h)||u===d||u==null&&d==null||nt(t,e,h,u,i,d)}function u0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function jM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],s=a.transferSize,r=a.initiatorType,o=a.duration;if(s&&o&&u0(r)){for(r=0,o=a.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,h=l.initiatorType;f&&u0(h)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,e+=8*(s+r)/(a.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var zh=null,Oh=null;function Rc(t){return t.nodeType===9?t:t.ownerDocument}function f0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ex(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Nh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Wf=null;function KM(){var t=window.event;return t&&t.type==="popstate"?t===Wf?!1:(Wf=t,!0):(Wf=null,!1)}var tx=typeof setTimeout=="function"?setTimeout:void 0,$M=typeof clearTimeout=="function"?clearTimeout:void 0,h0=typeof Promise=="function"?Promise:void 0,eS=typeof queueMicrotask=="function"?queueMicrotask:typeof h0<"u"?function(t){return h0.resolve(null).then(t).catch(tS)}:tx;function tS(t){setTimeout(function(){throw t})}function La(t){return t==="head"}function d0(t,e){var n=e,i=0;do{var a=n.nextSibling;if(t.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(a),dr(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Co(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Co(n);for(var s=n.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[Yo]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=r}}else n==="body"&&Co(t.ownerDocument.body);n=a}while(n);dr(e)}function p0(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function Ih(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Ih(n),Xh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function nS(t,e,n,i){for(;t.nodeType===1;){var a=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(i){if(!t[Yo])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==a.rel||t.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||t.getAttribute("title")!==(a.title==null?null:a.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(a.src==null?null:a.src)||t.getAttribute("type")!==(a.type==null?null:a.type)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=Xn(t.nextSibling),t===null)break}return null}function iS(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Xn(t.nextSibling),t===null))return null;return t}function nx(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Xn(t.nextSibling),t===null))return null;return t}function Ph(t){return t.data==="$?"||t.data==="$~"}function Uh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function aS(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function Xn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Bh=null;function m0(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Xn(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function g0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function ix(t,e,n){switch(e=Rc(n),t){case"html":if(t=e.documentElement,!t)throw Error(Z(452));return t;case"head":if(t=e.head,!t)throw Error(Z(453));return t;case"body":if(t=e.body,!t)throw Error(Z(454));return t;default:throw Error(Z(451))}}function Co(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Xh(t)}var Yn=new Map,v0=new Set;function Dc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Wi=Qe.d;Qe.d={f:sS,r:rS,D:oS,C:lS,L:cS,m:uS,X:hS,S:fS,M:dS};function sS(){var t=Wi.f(),e=Yc();return t||e}function rS(t){var e=mr(t);e!==null&&e.tag===5&&e.type==="form"?Qv(e):Wi.r(t)}var xr=typeof document>"u"?null:document;function ax(t,e,n){var i=xr;if(i&&typeof e=="string"&&e){var a=Vn(e);a='link[rel="'+t+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),v0.has(a)||(v0.add(a),t={rel:t,crossOrigin:n,href:e},i.querySelector(a)===null&&(e=i.createElement("link"),Yt(e,"link",t),Ht(e),i.head.appendChild(e)))}}function oS(t){Wi.D(t),ax("dns-prefetch",t,null)}function lS(t,e){Wi.C(t,e),ax("preconnect",t,e)}function cS(t,e,n){Wi.L(t,e,n);var i=xr;if(i&&t&&e){var a='link[rel="preload"][as="'+Vn(e)+'"]';e==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Vn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Vn(n.imageSizes)+'"]')):a+='[href="'+Vn(t)+'"]';var s=a;switch(e){case"style":s=hr(t);break;case"script":s=_r(t)}Yn.has(s)||(t=ft({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Yn.set(s,t),i.querySelector(a)!==null||e==="style"&&i.querySelector($o(s))||e==="script"&&i.querySelector(el(s))||(e=i.createElement("link"),Yt(e,"link",t),Ht(e),i.head.appendChild(e)))}}function uS(t,e){Wi.m(t,e);var n=xr;if(n&&t){var i=e&&typeof e.as=="string"?e.as:"script",a='link[rel="modulepreload"][as="'+Vn(i)+'"][href="'+Vn(t)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=_r(t)}if(!Yn.has(s)&&(t=ft({rel:"modulepreload",href:t},e),Yn.set(s,t),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(el(s)))return}i=n.createElement("link"),Yt(i,"link",t),Ht(i),n.head.appendChild(i)}}}function fS(t,e,n){Wi.S(t,e,n);var i=xr;if(i&&t){var a=Qs(i).hoistableStyles,s=hr(t);e=e||"default";var r=a.get(s);if(!r){var o={loading:0,preload:null};if(r=i.querySelector($o(s)))o.loading=5;else{t=ft({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Yn.get(s))&&Ld(t,n);var l=r=i.createElement("link");Ht(l),Yt(l,"link",t),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,nc(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:o},a.set(s,r)}}}function hS(t,e){Wi.X(t,e);var n=xr;if(n&&t){var i=Qs(n).hoistableScripts,a=_r(t),s=i.get(a);s||(s=n.querySelector(el(a)),s||(t=ft({src:t,async:!0},e),(e=Yn.get(a))&&zd(t,e),s=n.createElement("script"),Ht(s),Yt(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function dS(t,e){Wi.M(t,e);var n=xr;if(n&&t){var i=Qs(n).hoistableScripts,a=_r(t),s=i.get(a);s||(s=n.querySelector(el(a)),s||(t=ft({src:t,async:!0,type:"module"},e),(e=Yn.get(a))&&zd(t,e),s=n.createElement("script"),Ht(s),Yt(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function y0(t,e,n,i){var a=(a=va.current)?Dc(a):null;if(!a)throw Error(Z(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=hr(n.href),n=Qs(a).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=hr(n.href);var s=Qs(a).hoistableStyles,r=s.get(t);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=a.querySelector($o(t)))&&!s._p&&(r.instance=s,r.state.loading=5),Yn.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Yn.set(t,n),s||pS(a,t,n,r.state))),e&&i===null)throw Error(Z(528,""));return r}if(e&&i!==null)throw Error(Z(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=_r(n),n=Qs(a).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(Z(444,t))}}function hr(t){return'href="'+Vn(t)+'"'}function $o(t){return'link[rel="stylesheet"]['+t+"]"}function sx(t){return ft({},t,{"data-precedence":t.precedence,precedence:null})}function pS(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),Yt(e,"link",n),Ht(e),t.head.appendChild(e))}function _r(t){return'[src="'+Vn(t)+'"]'}function el(t){return"script[async]"+t}function x0(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Vn(n.href)+'"]');if(i)return e.instance=i,Ht(i),i;var a=ft({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),Ht(i),Yt(i,"style",a),nc(i,n.precedence,t),e.instance=i;case"stylesheet":a=hr(n.href);var s=t.querySelector($o(a));if(s)return e.state.loading|=4,e.instance=s,Ht(s),s;i=sx(n),(a=Yn.get(a))&&Ld(i,a),s=(t.ownerDocument||t).createElement("link"),Ht(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Yt(s,"link",i),e.state.loading|=4,nc(s,n.precedence,t),e.instance=s;case"script":return s=_r(n.src),(a=t.querySelector(el(s)))?(e.instance=a,Ht(a),a):(i=n,(a=Yn.get(s))&&(i=ft({},n),zd(i,a)),t=t.ownerDocument||t,a=t.createElement("script"),Ht(a),Yt(a,"link",i),t.head.appendChild(a),e.instance=a);case"void":return null;default:throw Error(Z(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(i=e.instance,e.state.loading|=4,nc(i,n.precedence,t));return e.instance}function nc(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===e)s=o;else if(s!==a)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Ld(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function zd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var ic=null;function _0(t,e,n){if(ic===null){var i=new Map,a=ic=new Map;a.set(n,i)}else a=ic,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(t))return i;for(i.set(t,null),n=n.getElementsByTagName(t),a=0;a<n.length;a++){var s=n[a];if(!(s[Yo]||s[Wt]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=i.get(r);o?o.push(s):i.set(r,[s])}}return i}function b0(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function mS(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function rx(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function gS(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=hr(i.href),s=e.querySelector($o(a));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Lc.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=s,Ht(s);return}s=e.ownerDocument||e,i=sx(i),(a=Yn.get(a))&&Ld(i,a),s=s.createElement("link"),Ht(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Yt(s,"link",i),n.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=Lc.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var qf=0;function vS(t,e){return t.stylesheets&&t.count===0&&ac(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&ac(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&qf===0&&(qf=62500*jM());var a=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ac(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>qf?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function Lc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ac(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var zc=null;function ac(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,zc=new Map,e.forEach(yS,t),zc=null,Lc.call(t))}function yS(t,e){if(!(e.state.loading&4)){var n=zc.get(t);if(n)var i=n.get(null);else{n=new Map,zc.set(t,n);for(var a=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=e.instance,r=a.getAttribute("data-precedence"),s=n.get(r)||i,s===i&&n.set(null,a),n.set(r,a),this.count++,i=Lc.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(a,t.firstChild)),e.state.loading|=4}}var Fo={$$typeof:Oi,Provider:null,Consumer:null,_currentValue:Ka,_currentValue2:Ka,_threadCount:0};function xS(t,e,n,i,a,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vf(0),this.hiddenUpdates=vf(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function ox(t,e,n,i,a,s,r,o,l,c,f,h){return t=new xS(t,e,n,r,l,c,f,h,o),e=1,s===!0&&(e|=24),s=xn(3,null,null,e),t.current=s,s.stateNode=t,e=ad(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:e},od(s),t}function lx(t){return t?(t=Xs,t):Xs}function cx(t,e,n,i,a,s){a=lx(a),i.context===null?i.context=a:i.pendingContext=a,i=xa(e),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=_a(t,i,e),n!==null&&(hn(n,t,e),_o(n,t,e))}function M0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Od(t,e){M0(t,e),(t=t.alternate)&&M0(t,e)}function ux(t){if(t.tag===13||t.tag===31){var e=fs(t,67108864);e!==null&&hn(e,t,67108864),Od(t,67108864)}}function S0(t){if(t.tag===13||t.tag===31){var e=wn();e=Wh(e);var n=fs(t,e);n!==null&&hn(n,t,e),Od(t,e)}}var Oc=!0;function _S(t,e,n,i){var a=Ce.T;Ce.T=null;var s=Qe.p;try{Qe.p=2,Nd(t,e,n,i)}finally{Qe.p=s,Ce.T=a}}function bS(t,e,n,i){var a=Ce.T;Ce.T=null;var s=Qe.p;try{Qe.p=8,Nd(t,e,n,i)}finally{Qe.p=s,Ce.T=a}}function Nd(t,e,n,i){if(Oc){var a=Hh(i);if(a===null)kf(t,e,i,Nc,n),w0(t,i);else if(SS(a,t,e,n,i))i.stopPropagation();else if(w0(t,i),e&4&&-1<MS.indexOf(t)){for(;a!==null;){var s=mr(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Ja(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Sn(r);o.entanglements[1]|=l,r&=~l}yi(s),(Je&6)===0&&(Sc=bn()+500,Ko(0,!1))}}break;case 31:case 13:o=fs(s,2),o!==null&&hn(o,s,2),Yc(),Od(s,2)}if(s=Hh(i),s===null&&kf(t,e,i,Nc,n),s===a)break;a=s}a!==null&&i.stopPropagation()}else kf(t,e,i,null,n)}}function Hh(t){return t=Zh(t),Id(t)}var Nc=null;function Id(t){if(Nc=null,t=Fs(t),t!==null){var e=ko(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=D0(e),t!==null)return t;t=null}else if(n===31){if(t=L0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Nc=t,null}function fx(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(cb()){case I0:return 2;case P0:return 8;case cc:case ub:return 32;case U0:return 268435456;default:return 32}default:return 32}}var Fh=!1,Sa=null,wa=null,Ea=null,Go=new Map,Vo=new Map,fa=[],MS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function w0(t,e){switch(t){case"focusin":case"focusout":Sa=null;break;case"dragenter":case"dragleave":wa=null;break;case"mouseover":case"mouseout":Ea=null;break;case"pointerover":case"pointerout":Go.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Vo.delete(e.pointerId)}}function lo(t,e,n,i,a,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},e!==null&&(e=mr(e),e!==null&&ux(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),t)}function SS(t,e,n,i,a){switch(e){case"focusin":return Sa=lo(Sa,t,e,n,i,a),!0;case"dragenter":return wa=lo(wa,t,e,n,i,a),!0;case"mouseover":return Ea=lo(Ea,t,e,n,i,a),!0;case"pointerover":var s=a.pointerId;return Go.set(s,lo(Go.get(s)||null,t,e,n,i,a)),!0;case"gotpointercapture":return s=a.pointerId,Vo.set(s,lo(Vo.get(s)||null,t,e,n,i,a)),!0}return!1}function hx(t){var e=Fs(t.target);if(e!==null){var n=ko(e);if(n!==null){if(e=n.tag,e===13){if(e=D0(n),e!==null){t.blockedOn=e,og(t.priority,function(){S0(n)});return}}else if(e===31){if(e=L0(n),e!==null){t.blockedOn=e,og(t.priority,function(){S0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function sc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Hh(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);ah=i,n.target.dispatchEvent(i),ah=null}else return e=mr(n),e!==null&&ux(e),t.blockedOn=n,!1;e.shift()}return!0}function E0(t,e,n){sc(t)&&n.delete(e)}function wS(){Fh=!1,Sa!==null&&sc(Sa)&&(Sa=null),wa!==null&&sc(wa)&&(wa=null),Ea!==null&&sc(Ea)&&(Ea=null),Go.forEach(E0),Vo.forEach(E0)}function kl(t,e){t.blockedOn===e&&(t.blockedOn=null,Fh||(Fh=!0,Lt.unstable_scheduleCallback(Lt.unstable_NormalPriority,wS)))}var Wl=null;function T0(t){Wl!==t&&(Wl=t,Lt.unstable_scheduleCallback(Lt.unstable_NormalPriority,function(){Wl===t&&(Wl=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],a=t[e+2];if(typeof i!="function"){if(Id(i||n)===null)continue;break}var s=mr(n);s!==null&&(t.splice(e,3),e-=3,_h(s,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function dr(t){function e(l){return kl(l,t)}Sa!==null&&kl(Sa,t),wa!==null&&kl(wa,t),Ea!==null&&kl(Ea,t),Go.forEach(e),Vo.forEach(e);for(var n=0;n<fa.length;n++){var i=fa[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<fa.length&&(n=fa[0],n.blockedOn===null);)hx(n),n.blockedOn===null&&fa.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],s=n[i+1],r=a[dn]||null;if(typeof s=="function")r||T0(n);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[dn]||null)o=r.formAction;else if(Id(a)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),T0(n)}}}function dx(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function e(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),a!==null&&(a(),a=null)}}}function Pd(t){this._internalRoot=t}Qc.prototype.render=Pd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Z(409));var n=e.current,i=wn();cx(n,i,t,e,null,null)};Qc.prototype.unmount=Pd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;cx(t.current,2,null,t,null,null),Yc(),e[pr]=null}};function Qc(t){this._internalRoot=t}Qc.prototype.unstable_scheduleHydration=function(t){if(t){var e=V0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<fa.length&&e!==0&&e<fa[n].priority;n++);fa.splice(n,0,t),n===0&&hx(t)}};var A0=C0.version;if(A0!=="19.2.3")throw Error(Z(527,A0,"19.2.3"));Qe.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Z(188)):(t=Object.keys(t).join(","),Error(Z(268,t)));return t=nb(e),t=t!==null?z0(t):null,t=t===null?null:t.stateNode,t};var ES={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:Ce,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(co=__REACT_DEVTOOLS_GLOBAL_HOOK__,!co.isDisabled&&co.supportsFiber))try{Wo=co.inject(ES),Mn=co}catch{}var co;jc.createRoot=function(t,e){if(!R0(t))throw Error(Z(299));var n=!1,i="",a=ay,s=sy,r=ry;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(a=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=ox(t,1,!1,null,null,n,i,null,a,s,r,dx),t[pr]=e.current,Dd(t),new Pd(e)};jc.hydrateRoot=function(t,e,n){if(!R0(t))throw Error(Z(299));var i=!1,a="",s=ay,r=sy,o=ry,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),e=ox(t,1,!0,e,n??null,i,a,l,s,r,o,dx),e.context=lx(null),n=e.current,i=wn(),i=Wh(i),a=xa(i),a.callback=null,_a(n,a,i),n=i,e.current.lanes=n,Xo(e,n),yi(e),t[pr]=e.current,Dd(t),new Qc(e)};jc.version="19.2.3"});var vx=fi((dC,gx)=>{"use strict";function mx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mx)}catch(t){console.error(t)}}mx(),gx.exports=px()});var _x=fi($c=>{"use strict";var TS=Symbol.for("react.transitional.element"),AS=Symbol.for("react.fragment");function xx(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var a in e)a!=="key"&&(n[a]=e[a])}else n=e;return e=n.ref,{$$typeof:TS,type:t,key:i,ref:e!==void 0?e:null,props:n}}$c.Fragment=AS;$c.jsx=xx;$c.jsxs=xx});var qi=fi((gC,bx)=>{"use strict";bx.exports=_x()});var na=on(ia(),1),w1=on(vx(),1);var An=on(ia(),1);var Kc=on(ia(),1);function yx(t){let e=(0,Kc.useRef)(null);return(0,Kc.useEffect)(()=>{let n=e.current;if(!n)return;let i=()=>{let s=n.scrollWidth-n.clientWidth-n.scrollLeft>2,r=n.scrollLeft>2;n.setAttribute("data-fade",s&&r?"both":s?"right":r?"left":"none")};i(),n.addEventListener("scroll",i,{passive:!0});let a=new ResizeObserver(i);return a.observe(n),()=>{n.removeEventListener("scroll",i),a.disconnect()}},[t]),e}var jt=on(qi(),1);function CS({text:t,label:e}){let[n,i]=(0,An.useState)(!1),a=(0,An.useRef)(null),s=(0,An.useRef)(null),r=(0,An.useRef)(null),o=(0,An.useRef)(void 0);(0,An.useLayoutEffect)(()=>{let c=()=>{let f=a.current,h=s.current,u=r.current;if(!f||!h||!u)return;let d=h.getBoundingClientRect().width,x=u.style.position;u.style.position="static",h.style.display="none";let p=u.getBoundingClientRect().width;h.style.display="",u.style.position=x,f.style.setProperty("--tt-w-a",`${d}px`),f.style.setProperty("--tt-w-b",`${p}px`)};c(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(c)},[]),(0,An.useEffect)(()=>()=>window.clearTimeout(o.current),[]);let l=(0,An.useCallback)(()=>{typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText(t).catch(()=>{}),i(!0),window.clearTimeout(o.current),o.current=window.setTimeout(()=>i(!1),1600)},[t]);return(0,jt.jsxs)("button",{type:"button",className:"detail-code-copy card-copy",onClick:l,"data-copied":n?"true":void 0,"aria-label":n?"Copied":e,children:[(0,jt.jsxs)("svg",{className:"icon-copy","aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,jt.jsx)("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2",ry:"2"}),(0,jt.jsx)("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]}),(0,jt.jsx)("svg",{className:"icon-check","aria-hidden":"true",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,jt.jsx)("path",{d:"M3.5 8.46889L6.26923 11.58L12.5 4.58"})}),(0,jt.jsx)("span",{className:"card-copy-tooltip","aria-hidden":"true",children:(0,jt.jsxs)("span",{className:"tt-text",children:["Cop",(0,jt.jsxs)("span",{className:"tt-swap",ref:a,"data-state":n?"copied":void 0,children:[(0,jt.jsx)("span",{className:"tt-label tt-a",ref:s,children:"y code"}),(0,jt.jsx)("span",{className:"tt-label tt-b",ref:r,children:"ied"})]})]})})]})}function Mx({code:t,label:e,className:n}){let i=yx(t);return(0,jt.jsxs)("div",{className:n?`code-block ${n}`:"code-block",children:[(0,jt.jsx)("pre",{ref:i,children:t}),(0,jt.jsx)(CS,{text:t,label:e})]})}var eu=on(ia(),1),vt=on(qi(),1);function RS(){let[t,e]=(0,eu.useState)(!1);return(0,eu.useEffect)(()=>{let n=()=>{let i=window.LibrariesPro?.state;e(!!(i&&i.authenticated&&i.pro))};return n(),document.addEventListener("pro:me",n),()=>document.removeEventListener("pro:me",n)},[]),t}function Sx({rows:t}){let e=RS();return(0,vt.jsxs)("div",{className:"pg-teaser",children:[(0,vt.jsx)("div",{className:"pg-teaser-locked","aria-hidden":"true",children:t.map(n=>(0,vt.jsxs)("div",{className:"pg-teaser-group",children:[(0,vt.jsxs)("div",{className:"pg-field",children:[(0,vt.jsx)("span",{className:"pg-label",children:n.label}),n.kind==="tabs"?(0,vt.jsx)("div",{className:"pg-tabs",children:n.options.map((i,a)=>(0,vt.jsx)("div",{className:"pg-tab","data-active":a===0?"true":"false",children:i},i))}):n.kind==="swatches"?(0,vt.jsx)("div",{className:"pg-swatches",children:n.colors.map((i,a)=>(0,vt.jsx)("div",{className:"pg-swatch","data-active":a===0?"true":"false",style:{background:i}},i))}):(0,vt.jsxs)("div",{className:"pg-vslider",children:[(0,vt.jsx)("div",{className:"pg-vslider-fill",style:{width:`${n.fill}%`}}),(0,vt.jsx)("span",{className:"pg-vslider-label",children:n.label}),(0,vt.jsx)("span",{className:"pg-vslider-value",children:n.value})]})]}),(0,vt.jsx)("div",{className:"pg-teaser-sep"})]},n.label))}),(0,vt.jsx)("div",{className:"pg-teaser-scrim","aria-hidden":"true"}),(0,vt.jsxs)("div",{className:"pg-teaser-cta",children:[(0,vt.jsxs)("div",{className:"pg-teaser-copy",children:[(0,vt.jsx)("p",{className:"pg-teaser-title",children:"Tune In Studio"}),(0,vt.jsx)("p",{className:"pg-teaser-sub",children:"Customize it to perfection in Studio with 20+ customization options and AI agent assistance."})]}),(0,vt.jsx)("a",{className:"t-pro-btn detail-studio pg-teaser-btn",href:e?"https://libraries.dev/studio/app.html":"https://libraries.dev/pro.html",children:(0,vt.jsx)("span",{className:"t-pro-btn-label",children:e?"Open Studio":"Get access"})})]})]})}var Te=on(ia(),1);var DS=0,wx=1,LS=2;var B_=1,zS=2,ll=3,Ha=0,In=1,Ua=2;var bi=0,Ba=1,Ex=2,Tx=3,Ax=4,OS=5,Ir=100,NS=101,IS=102,Cx=103,Rx=104,PS=200,US=201,BS=202,HS=203,H_=204,F_=205,FS=206,GS=207,VS=208,kS=209,WS=210,qS=0,XS=1,YS=2,gp=3,ZS=4,JS=5,QS=6,jS=7,G_=0,KS=1,$S=2,$i=0,e2=1,t2=2,n2=3,i2=4,a2=5,V_=300,Fr=301,Gr=302,vp=303,yp=304,Bu=306,xp=1e3,ai=1001,_p=1002,Vt=1003,Dx=1004;var Ud=1005;var Jn=1006,s2=1007;var hl=1008;var ta=1009,r2=1010,o2=1011,k_=1012,l2=1013,ys=1014,Ki=1015,bs=1016,c2=1017,u2=1018,Br=1020,f2=1021,On=1023,h2=1024,d2=1025,xs=1026,Vr=1027,p2=1028,m2=1029,g2=1030,v2=1031,y2=1033,Bd=33776,Hd=33777,Fd=33778,Gd=33779,Lx=35840,zx=35841,Ox=35842,Nx=35843,x2=36196,Ix=37492,Px=37496,Ux=37808,Bx=37809,Hx=37810,Fx=37811,Gx=37812,Vx=37813,kx=37814,Wx=37815,qx=37816,Xx=37817,Yx=37818,Zx=37819,Jx=37820,Qx=37821,Vd=36492,_2=36283,jx=36284,Kx=36285,$x=36286;var Mu=2300,Su=2301,kd=2302,e_=2400,t_=2401,n_=2402;var Ms=3e3,ht=3001,b2=3200,M2=3201,S2=0,w2=1;var xi="srgb",dl="srgb-linear";var Wd=7680;var E2=519,i_=35044;var a_="300 es",bp=1035,Fa=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let a=this._listeners[e];if(a!==void 0){let s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qd=Math.PI/180,s_=180/Math.PI;function xl(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[t&255]+Kt[t>>8&255]+Kt[t>>16&255]+Kt[t>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[n&63|128]+Kt[n>>8&255]+"-"+Kt[n>>16&255]+Kt[n>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function Ln(t,e,n){return Math.max(e,Math.min(n,t))}function T2(t,e){return(t%e+e)%e}function Xd(t,e,n){return(1-n)*t+n*e}function r_(t){return(t&t-1)===0&&t!==0}function Mp(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function tu(t,e){switch(e.constructor){case Float32Array:return t;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Cn(t,e){switch(e.constructor){case Float32Array:return t;case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var $e=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),a=Math.sin(n),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class t{constructor(){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,n,i,a,s,r,o,l,c){let f=this.elements;return f[0]=e,f[1]=a,f[2]=o,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,a=n.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],x=i[8],p=a[0],m=a[3],g=a[6],v=a[1],y=a[4],_=a[7],S=a[2],C=a[5],T=a[8];return s[0]=r*p+o*v+l*S,s[3]=r*m+o*y+l*C,s[6]=r*g+o*_+l*T,s[1]=c*p+f*v+h*S,s[4]=c*m+f*y+h*C,s[7]=c*g+f*_+h*T,s[2]=u*p+d*v+x*S,s[5]=u*m+d*y+x*C,s[8]=u*g+d*_+x*T,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return n*r*f-n*o*c-i*s*f+i*o*l+a*s*c-a*r*l}invert(){let e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=f*r-o*c,u=o*l-f*s,d=c*s-r*l,x=n*h+i*u+a*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/x;return e[0]=h*p,e[1]=(a*c-f*i)*p,e[2]=(o*i-a*r)*p,e[3]=u*p,e[4]=(f*n-a*l)*p,e[5]=(a*s-o*n)*p,e[6]=d*p,e[7]=(i*l-c*n)*p,e[8]=(r*n-i*s)*p,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,a,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Yd.makeScale(e,n)),this}rotate(e){return this.premultiply(Yd.makeRotation(-e)),this}translate(e,n){return this.premultiply(Yd.makeTranslation(e,n)),this}makeTranslation(e,n){return this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yd=new Nn;function W_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function wu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function _s(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function bu(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Zd={[xi]:{[dl]:_s},[dl]:{[xi]:bu}},sn={legacyMode:!0,get workingColorSpace(){return dl},set workingColorSpace(t){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(t,e,n){if(this.legacyMode||e===n||!e||!n)return t;if(Zd[e]&&Zd[e][n]!==void 0){let i=Zd[e][n];return t.r=i(t.r),t.g=i(t.g),t.b=i(t.b),t}throw new Error("Unsupported color space conversion.")},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)}},q_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zt={r:0,g:0,b:0},ti={h:0,s:0,l:0},nu={h:0,s:0,l:0};function Jd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}function iu(t,e){return e.r=t.r,e.g=t.g,e.b=t.b,e}var qe=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,n===void 0&&i===void 0?this.set(e):this.setRGB(e,n,i)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.toWorkingColorSpace(this,n),this}setRGB(e,n,i,a=sn.workingColorSpace){return this.r=e,this.g=n,this.b=i,sn.toWorkingColorSpace(this,a),this}setHSL(e,n,i,a=sn.workingColorSpace){if(e=T2(e,1),n=Ln(n,0,1),i=Ln(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=Jd(r,s,e+1/3),this.g=Jd(r,s,e),this.b=Jd(r,s,e-1/3)}return sn.toWorkingColorSpace(this,a),this}setStyle(e,n=xi){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let s,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(s[1],10))/255,this.g=Math.min(255,parseInt(s[2],10))/255,this.b=Math.min(255,parseInt(s[3],10))/255,sn.toWorkingColorSpace(this,n),i(s[4]),this;if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(s[1],10))/100,this.g=Math.min(100,parseInt(s[2],10))/100,this.b=Math.min(100,parseInt(s[3],10))/100,sn.toWorkingColorSpace(this,n),i(s[4]),this;break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){let l=parseFloat(s[1])/360,c=parseFloat(s[2])/100,f=parseFloat(s[3])/100;return i(s[4]),this.setHSL(l,c,f,n)}break}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=a[1],r=s.length;if(r===3)return this.r=parseInt(s.charAt(0)+s.charAt(0),16)/255,this.g=parseInt(s.charAt(1)+s.charAt(1),16)/255,this.b=parseInt(s.charAt(2)+s.charAt(2),16)/255,sn.toWorkingColorSpace(this,n),this;if(r===6)return this.r=parseInt(s.charAt(0)+s.charAt(1),16)/255,this.g=parseInt(s.charAt(2)+s.charAt(3),16)/255,this.b=parseInt(s.charAt(4)+s.charAt(5),16)/255,sn.toWorkingColorSpace(this,n),this}return e&&e.length>0?this.setColorName(e,n):this}setColorName(e,n=xi){let i=q_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=bu(e.r),this.g=bu(e.g),this.b=bu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return sn.fromWorkingColorSpace(iu(this,zt),e),Ln(zt.r*255,0,255)<<16^Ln(zt.g*255,0,255)<<8^Ln(zt.b*255,0,255)<<0}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=sn.workingColorSpace){sn.fromWorkingColorSpace(iu(this,zt),n);let i=zt.r,a=zt.g,s=zt.b,r=Math.max(i,a,s),o=Math.min(i,a,s),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let h=r-o;switch(c=f<=.5?h/(r+o):h/(2-r-o),r){case i:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-i)/h+2;break;case s:l=(i-a)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=sn.workingColorSpace){return sn.fromWorkingColorSpace(iu(this,zt),n),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=xi){return sn.fromWorkingColorSpace(iu(this,zt),e),e!==xi?`color(${e} ${zt.r} ${zt.g} ${zt.b})`:`rgb(${zt.r*255|0},${zt.g*255|0},${zt.b*255|0})`}offsetHSL(e,n,i){return this.getHSL(ti),ti.h+=e,ti.s+=n,ti.l+=i,this.setHSL(ti.h,ti.s,ti.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ti),e.getHSL(nu);let i=Xd(ti.h,nu.h,n),a=Xd(ti.s,nu.s,n),s=Xd(ti.l,nu.l,n);return this.setHSL(i,a,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};qe.NAMES=q_;var br,Eu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=wu("canvas")),br.width=e.width,br.height=e.height;let i=br.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=br}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=wu("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=_s(s[r]/255)*255;return i.putImageData(a,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(_s(n[i]/255)*255):n[i]=_s(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tu=class{constructor(e=null){this.isSource=!0,this.uuid=xl(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Qd(a[r].image)):s.push(Qd(a[r]))}else s=Qd(a);i.url=s}return n||(e.images[this.uuid]=i),i}};function Qd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Eu.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var A2=0,si=class t extends Fa{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=ai,a=ai,s=Jn,r=hl,o=On,l=ta,c=t.DEFAULT_ANISOTROPY,f=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A2++}),this.uuid=xl(),this.name="",this.source=new Tu(e),this.mipmaps=[],this.mapping=n,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==V_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xp:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case _p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xp:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case _p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=V_;si.DEFAULT_ANISOTROPY=1;var Zt=class t{constructor(e=0,n=0,i=0,a=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,a){return this.x=e,this.y=n,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,a,s,l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],x=l[9],p=l[2],m=l[6],g=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-p)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+p)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,_=(d+1)/2,S=(g+1)/2,C=(f+u)/4,T=(h+p)/4,b=(x+m)/4;return y>_&&y>S?y<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(y),a=C/i,s=T/i):_>S?_<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(_),i=C/a,s=b/a):S<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(S),i=T/s,a=b/s),this.set(i,a,s,n),this}let v=Math.sqrt((m-x)*(m-x)+(h-p)*(h-p)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(h-p)/v,this.z=(u-f)/v,this.w=Math.acos((c+d+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ri=class extends Fa{constructor(e=1,n=1,i={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Zt(0,0,e,n),this.scissorTest=!1,this.viewport=new Zt(0,0,e,n);let a={width:e,height:n,depth:1};this.texture=new si(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.internalFormat=i.internalFormat!==void 0?i.internalFormat:null,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Jn,this.depthBuffer=i.depthBuffer!==void 0?i.depthBuffer:!0,this.stencilBuffer=i.stencilBuffer!==void 0?i.stencilBuffer:!1,this.depthTexture=i.depthTexture!==void 0?i.depthTexture:null,this.samples=i.samples!==void 0?i.samples:0}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new Tu(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Au=class extends si{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sp=class extends si{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ga=class{constructor(e=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=a}static slerpFlat(e,n,i,a,s,r,o){let l=i[a+0],c=i[a+1],f=i[a+2],h=i[a+3],u=s[r+0],d=s[r+1],x=s[r+2],p=s[r+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h;return}if(o===1){e[n+0]=u,e[n+1]=d,e[n+2]=x,e[n+3]=p;return}if(h!==p||l!==u||c!==d||f!==x){let m=1-o,g=l*u+c*d+f*x+h*p,v=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let S=Math.sqrt(y),C=Math.atan2(S,g*v);m=Math.sin(m*C)/S,o=Math.sin(o*C)/S}let _=o*v;if(l=l*m+u*_,c=c*m+d*_,f=f*m+x*_,h=h*m+p*_,m===1-o){let S=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=S,c*=S,f*=S,h*=S}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,a,s,r){let o=i[a],l=i[a+1],c=i[a+2],f=i[a+3],h=s[r],u=s[r+1],d=s[r+2],x=s[r+3];return e[n]=o*x+f*h+l*d-c*u,e[n+1]=l*x+f*u+c*h-o*d,e[n+2]=c*x+f*d+o*u-l*h,e[n+3]=f*x-o*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,a){return this._x=e,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n){let i=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(a/2),h=o(s/2),u=l(i/2),d=l(a/2),x=l(s/2);switch(r){case"XYZ":this._x=u*f*h+c*d*x,this._y=c*d*h-u*f*x,this._z=c*f*x+u*d*h,this._w=c*f*h-u*d*x;break;case"YXZ":this._x=u*f*h+c*d*x,this._y=c*d*h-u*f*x,this._z=c*f*x-u*d*h,this._w=c*f*h+u*d*x;break;case"ZXY":this._x=u*f*h-c*d*x,this._y=c*d*h+u*f*x,this._z=c*f*x+u*d*h,this._w=c*f*h-u*d*x;break;case"ZYX":this._x=u*f*h-c*d*x,this._y=c*d*h+u*f*x,this._z=c*f*x-u*d*h,this._w=c*f*h+u*d*x;break;case"YZX":this._x=u*f*h+c*d*x,this._y=c*d*h+u*f*x,this._z=c*f*x-u*d*h,this._w=c*f*h-u*d*x;break;case"XZY":this._x=u*f*h-c*d*x,this._y=c*d*h-u*f*x,this._z=c*f*x+u*d*h,this._w=c*f*h+u*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],a=n[4],s=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],h=n[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(r-a)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(a+r)/d,this._z=(s+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(s-c)/d,this._x=(a+r)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(r-a)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ln(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,n/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,a=e._y,s=e._z,r=e._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+a*c-s*l,this._y=a*f+r*l+s*o-i*c,this._z=s*f+r*c+i*l-a*o,this._w=r*f-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,a=this._y,s=this._z,r=this._w,o=r*e._w+i*e._x+a*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=i,this._y=a,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-n;return this._w=d*r+n*this._w,this._x=d*i+n*this._x,this._y=d*a+n*this._y,this._z=d*s+n*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-n)*f)/c,u=Math.sin(n*f)/c;return this._w=r*h+this._w*u,this._x=i*h+this._x*u,this._y=a*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),a=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(a),i*Math.sin(s),i*Math.cos(s),n*Math.sin(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(o_.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(o_.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){let n=this.x,i=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=l*n+r*a-o*i,f=l*i+o*n-s*a,h=l*a+s*i-r*n,u=-s*n-r*i-o*a;return this.x=c*l+u*-s+f*-o-h*-r,this.y=f*l+u*-r+h*-s-c*-o,this.z=h*l+u*-o+c*-r-f*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,a=e.y,s=e.z,r=n.x,o=n.y,l=n.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jd.copy(this).projectOnVector(e),this.sub(jd)}reflect(e){return this.sub(jd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return n*n+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let a=Math.sin(n)*e;return this.x=a*Math.sin(i),this.y=Math.cos(n)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jd=new F,o_=new Ga,Ss=class{constructor(e=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){let n=1/0,i=1/0,a=1/0,s=-1/0,r=-1/0,o=-1/0;for(let l=0,c=e.length;l<c;l+=3){let f=e[l],h=e[l+1],u=e[l+2];f<n&&(n=f),h<i&&(i=h),u<a&&(a=u),f>s&&(s=f),h>r&&(r=h),u>o&&(o=u)}return this.min.set(n,i,a),this.max.set(s,r,o),this}setFromBufferAttribute(e){let n=1/0,i=1/0,a=1/0,s=-1/0,r=-1/0,o=-1/0;for(let l=0,c=e.count;l<c;l++){let f=e.getX(l),h=e.getY(l),u=e.getZ(l);f<n&&(n=f),h<i&&(i=h),u<a&&(a=u),f>s&&(s=f),h>r&&(r=h),u>o&&(o=u)}return this.min.set(n,i,a),this.max.set(s,r,o),this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=ds.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0)if(n&&i.attributes!=null&&i.attributes.position!==void 0){let s=i.attributes.position;for(let r=0,o=s.count;r<o;r++)ds.fromBufferAttribute(s,r).applyMatrix4(e.matrixWorld),this.expandByPoint(ds)}else i.boundingBox===null&&i.computeBoundingBox(),Kd.copy(i.boundingBox),Kd.applyMatrix4(e.matrixWorld),this.union(Kd);let a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ds),ds.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tl),au.subVectors(this.max,tl),Mr.subVectors(e.a,tl),Sr.subVectors(e.b,tl),wr.subVectors(e.c,tl),za.subVectors(Sr,Mr),Oa.subVectors(wr,Sr),ps.subVectors(Mr,wr);let n=[0,-za.z,za.y,0,-Oa.z,Oa.y,0,-ps.z,ps.y,za.z,0,-za.x,Oa.z,0,-Oa.x,ps.z,0,-ps.x,-za.y,za.x,0,-Oa.y,Oa.x,0,-ps.y,ps.x,0];return!$d(n,Mr,Sr,wr,au)||(n=[1,0,0,0,1,0,0,0,1],!$d(n,Mr,Sr,wr,au))?!1:(su.crossVectors(za,Oa),n=[su.x,su.y,su.z],$d(n,Mr,Sr,wr,au))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return ds.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return this.getCenter(e.center),e.radius=this.getSize(ds).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xi=[new F,new F,new F,new F,new F,new F,new F,new F],ds=new F,Kd=new Ss,Mr=new F,Sr=new F,wr=new F,za=new F,Oa=new F,ps=new F,tl=new F,au=new F,su=new F,ms=new F;function $d(t,e,n,i,a){for(let s=0,r=t.length-3;s<=r;s+=3){ms.fromArray(t,s);let o=a.x*Math.abs(ms.x)+a.y*Math.abs(ms.y)+a.z*Math.abs(ms.z),l=e.dot(ms),c=n.dot(ms),f=i.dot(ms);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var C2=new Ss,nl=new F,ep=new F,pl=class{constructor(e=new F,n=-1){this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):C2.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nl.subVectors(e,this.center);let n=nl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(nl,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ep.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nl.copy(e.center).add(ep)),this.expandByPoint(nl.copy(e.center).sub(ep))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yi=new F,tp=new F,ru=new F,Na=new F,np=new F,ou=new F,ip=new F,wp=class{constructor(e=new F,n=new F(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.direction).multiplyScalar(i).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Yi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Yi.copy(this.direction).multiplyScalar(n).add(this.origin),Yi.distanceToSquared(e))}distanceSqToSegment(e,n,i,a){tp.copy(e).add(n).multiplyScalar(.5),ru.copy(n).sub(e).normalize(),Na.copy(this.origin).sub(tp);let s=e.distanceTo(n)*.5,r=-this.direction.dot(ru),o=Na.dot(this.direction),l=-Na.dot(ru),c=Na.lengthSq(),f=Math.abs(1-r*r),h,u,d,x;if(f>0)if(h=r*l-o,u=r*o-l,x=s*f,h>=0)if(u>=-x)if(u<=x){let p=1/f;h*=p,u*=p,d=h*(h+r*u+2*o)+u*(r*h+u+2*l)+c}else u=s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-x?(h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+u*(u+2*l)+c):u<=x?(h=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+u*(u+2*l)+c);else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.direction).multiplyScalar(h).add(this.origin),a&&a.copy(ru).multiplyScalar(u).add(tp),d}intersectSphere(e,n){Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),a=Yi.dot(Yi)-i*i,s=e.radius*e.radius;if(a>s)return null;let r=Math.sqrt(s-a),o=i-r,l=i+r;return o<0&&l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,a,s,r,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,r=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,r=(e.min.y-u.y)*f),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,n,i,a,s){np.subVectors(n,e),ou.subVectors(i,e),ip.crossVectors(np,ou);let r=this.direction.dot(ip),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Na.subVectors(this.origin,e);let l=o*this.direction.dot(ou.crossVectors(Na,ou));if(l<0)return null;let c=o*this.direction.dot(np.cross(Na));if(c<0||l+c>r)return null;let f=-o*Na.dot(ip);return f<0?null:this.at(f/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class t{constructor(){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,n,i,a,s,r,o,l,c,f,h,u,d,x,p,m){let g=this.elements;return g[0]=e,g[4]=n,g[8]=i,g[12]=a,g[1]=s,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=h,g[14]=u,g[3]=d,g[7]=x,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,a=1/Er.setFromMatrixColumn(e,0).length(),s=1/Er.setFromMatrixColumn(e,1).length(),r=1/Er.setFromMatrixColumn(e,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*f,d=r*h,x=o*f,p=o*h;n[0]=l*f,n[4]=-l*h,n[8]=c,n[1]=d+x*c,n[5]=u-p*c,n[9]=-o*l,n[2]=p-u*c,n[6]=x+d*c,n[10]=r*l}else if(e.order==="YXZ"){let u=l*f,d=l*h,x=c*f,p=c*h;n[0]=u+p*o,n[4]=x*o-d,n[8]=r*c,n[1]=r*h,n[5]=r*f,n[9]=-o,n[2]=d*o-x,n[6]=p+u*o,n[10]=r*l}else if(e.order==="ZXY"){let u=l*f,d=l*h,x=c*f,p=c*h;n[0]=u-p*o,n[4]=-r*h,n[8]=x+d*o,n[1]=d+x*o,n[5]=r*f,n[9]=p-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(e.order==="ZYX"){let u=r*f,d=r*h,x=o*f,p=o*h;n[0]=l*f,n[4]=x*c-d,n[8]=u*c+p,n[1]=l*h,n[5]=p*c+u,n[9]=d*c-x,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(e.order==="YZX"){let u=r*l,d=r*c,x=o*l,p=o*c;n[0]=l*f,n[4]=p-u*h,n[8]=x*h+d,n[1]=h,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*h+x,n[10]=u-p*h}else if(e.order==="XZY"){let u=r*l,d=r*c,x=o*l,p=o*c;n[0]=l*f,n[4]=-h,n[8]=c*f,n[1]=u*h+p,n[5]=r*f,n[9]=d*h-x,n[2]=x*h-d,n[6]=o*f,n[10]=p*h+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R2,e,D2)}lookAt(e,n,i){let a=this.elements;return Rn.subVectors(e,n),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ia.crossVectors(i,Rn),Ia.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ia.crossVectors(i,Rn)),Ia.normalize(),lu.crossVectors(Rn,Ia),a[0]=Ia.x,a[4]=lu.x,a[8]=Rn.x,a[1]=Ia.y,a[5]=lu.y,a[9]=Rn.y,a[2]=Ia.z,a[6]=lu.z,a[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,a=n.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],x=i[2],p=i[6],m=i[10],g=i[14],v=i[3],y=i[7],_=i[11],S=i[15],C=a[0],T=a[4],b=a[8],w=a[12],R=a[1],U=a[5],B=a[9],N=a[13],L=a[2],H=a[6],J=a[10],Q=a[14],G=a[3],j=a[7],W=a[11],ce=a[15];return s[0]=r*C+o*R+l*L+c*G,s[4]=r*T+o*U+l*H+c*j,s[8]=r*b+o*B+l*J+c*W,s[12]=r*w+o*N+l*Q+c*ce,s[1]=f*C+h*R+u*L+d*G,s[5]=f*T+h*U+u*H+d*j,s[9]=f*b+h*B+u*J+d*W,s[13]=f*w+h*N+u*Q+d*ce,s[2]=x*C+p*R+m*L+g*G,s[6]=x*T+p*U+m*H+g*j,s[10]=x*b+p*B+m*J+g*W,s[14]=x*w+p*N+m*Q+g*ce,s[3]=v*C+y*R+_*L+S*G,s[7]=v*T+y*U+_*H+S*j,s[11]=v*b+y*B+_*J+S*W,s[15]=v*w+y*N+_*Q+S*ce,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],x=e[3],p=e[7],m=e[11],g=e[15];return x*(+s*l*h-a*c*h-s*o*u+i*c*u+a*o*d-i*l*d)+p*(+n*l*d-n*c*u+s*r*u-a*r*d+a*c*f-s*l*f)+m*(+n*c*h-n*o*d-s*r*h+i*r*d+s*o*f-i*c*f)+g*(-a*o*f-n*l*h+n*o*u+a*r*h-i*r*u+i*l*f)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],x=e[12],p=e[13],m=e[14],g=e[15],v=h*m*c-p*u*c+p*l*d-o*m*d-h*l*g+o*u*g,y=x*u*c-f*m*c-x*l*d+r*m*d+f*l*g-r*u*g,_=f*p*c-x*h*c+x*o*d-r*p*d-f*o*g+r*h*g,S=x*h*l-f*p*l-x*o*u+r*p*u+f*o*m-r*h*m,C=n*v+i*y+a*_+s*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return e[0]=v*T,e[1]=(p*u*s-h*m*s-p*a*d+i*m*d+h*a*g-i*u*g)*T,e[2]=(o*m*s-p*l*s+p*a*c-i*m*c-o*a*g+i*l*g)*T,e[3]=(h*l*s-o*u*s-h*a*c+i*u*c+o*a*d-i*l*d)*T,e[4]=y*T,e[5]=(f*m*s-x*u*s+x*a*d-n*m*d-f*a*g+n*u*g)*T,e[6]=(x*l*s-r*m*s-x*a*c+n*m*c+r*a*g-n*l*g)*T,e[7]=(r*u*s-f*l*s+f*a*c-n*u*c-r*a*d+n*l*d)*T,e[8]=_*T,e[9]=(x*h*s-f*p*s-x*i*d+n*p*d+f*i*g-n*h*g)*T,e[10]=(r*p*s-x*o*s+x*i*c-n*p*c-r*i*g+n*o*g)*T,e[11]=(f*o*s-r*h*s-f*i*c+n*h*c+r*i*d-n*o*d)*T,e[12]=S*T,e[13]=(f*p*a-x*h*a+x*i*u-n*p*u-f*i*m+n*h*m)*T,e[14]=(x*o*a-r*p*a-x*i*l+n*p*l+r*i*m-n*o*m)*T,e[15]=(r*h*a-f*o*a+f*i*l-n*h*l-r*i*u+n*o*u)*T,this}scale(e){let n=this.elements,i=e.x,a=e.y,s=e.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(e,n,i){return this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),a=Math.sin(n),s=1-i,r=e.x,o=e.y,l=e.z,c=s*r,f=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,f*o+i,f*l-a*r,0,c*l-a*o,f*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,n,a,1,0,0,0,0,1),this}compose(e,n,i){let a=this.elements,s=n._x,r=n._y,o=n._z,l=n._w,c=s+s,f=r+r,h=o+o,u=s*c,d=s*f,x=s*h,p=r*f,m=r*h,g=o*h,v=l*c,y=l*f,_=l*h,S=i.x,C=i.y,T=i.z;return a[0]=(1-(p+g))*S,a[1]=(d+_)*S,a[2]=(x-y)*S,a[3]=0,a[4]=(d-_)*C,a[5]=(1-(u+g))*C,a[6]=(m+v)*C,a[7]=0,a[8]=(x+y)*T,a[9]=(m-v)*T,a[10]=(1-(u+p))*T,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,i){let a=this.elements,s=Er.set(a[0],a[1],a[2]).length(),r=Er.set(a[4],a[5],a[6]).length(),o=Er.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),e.x=a[12],e.y=a[13],e.z=a[14],ni.copy(this);let c=1/s,f=1/r,h=1/o;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=f,ni.elements[5]*=f,ni.elements[6]*=f,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,n.setFromRotationMatrix(ni),i.x=s,i.y=r,i.z=o,this}makePerspective(e,n,i,a,s,r){let o=this.elements,l=2*s/(n-e),c=2*s/(i-a),f=(n+e)/(n-e),h=(i+a)/(i-a),u=-(r+s)/(r-s),d=-2*r*s/(r-s);return o[0]=l,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=c,o[9]=h,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=d,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,n,i,a,s,r){let o=this.elements,l=1/(n-e),c=1/(i-a),f=1/(r-s),h=(n+e)*l,u=(i+a)*c,d=(r+s)*f;return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-h,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=-2*f,o[14]=-d,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Er=new F,ni=new $t,R2=new F(0,0,0),D2=new F(1,1,1),Ia=new F,lu=new F,Rn=new F,l_=new $t,c_=new Ga,Cu=class t{constructor(e=0,n=0,i=0,a=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,a=this._order){return this._x=e,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],f=a[9],h=a[2],u=a[6],d=a[10];switch(n){case"XYZ":this._y=Math.asin(Ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ln(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ln(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return l_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(l_,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return c_.setFromEuler(this),this.setFromQuaternion(c_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cu.DEFAULT_ORDER="XYZ";var Ru=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},L2=0,u_=new F,Tr=new Ga,Zi=new $t,cu=new F,il=new F,z2=new F,O2=new Ga,f_=new F(1,0,0),h_=new F(0,1,0),d_=new F(0,0,1),N2={type:"added"},p_={type:"removed"},oi=class t extends Fa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=xl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new F,n=new Cu,i=new Ga,a=new F(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new $t},normalMatrix:{value:new Nn}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Tr.setFromAxisAngle(e,n),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,n){return Tr.setFromAxisAngle(e,n),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(f_,e)}rotateY(e){return this.rotateOnAxis(h_,e)}rotateZ(e){return this.rotateOnAxis(d_,e)}translateOnAxis(e,n){return u_.copy(e).applyQuaternion(this.quaternion),this.position.add(u_.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(f_,e)}translateY(e){return this.translateOnAxis(h_,e)}translateZ(e){return this.translateOnAxis(d_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?cu.copy(e):cu.set(e,n,i);let a=this.parent;this.updateWorldMatrix(!0,!1),il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(il,cu,this.up):Zi.lookAt(cu,il,this.up),this.quaternion.setFromRotationMatrix(Zi),a&&(Zi.extractRotation(a.matrixWorld),Tr.setFromRotationMatrix(Zi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(N2)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(p_)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){let n=this.children[e];n.parent=null,n.dispatchEvent(p_)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,a=this.children.length;i<a;i++){let r=this.children[i].getObjectByProperty(e,n);if(r!==void 0)return r}}getObjectsByProperty(e,n){let i=[];this[e]===n&&i.push(this);for(let a=0,s=this.children.length;a<s;a++){let r=this.children[a].getObjectsByProperty(e,n);r.length>0&&(i=i.concat(r))}return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,e,z2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,O2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,a=n.length;i<a;i++){let s=n[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let a=this.children;for(let s=0,r=a.length;s<r;s++){let o=a[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(e.animations,l))}}if(n){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),f=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),x=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=a,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}};oi.DEFAULT_UP=new F(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new F,Ji=new F,ap=new F,Qi=new F,Ar=new F,Cr=new F,m_=new F,sp=new F,rp=new F,op=new F,ul=class t{constructor(e=new F,n=new F,i=new F){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,a){a.subVectors(i,n),ii.subVectors(e,n),a.cross(ii);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,n,i,a,s){ii.subVectors(a,n),Ji.subVectors(i,n),ap.subVectors(e,n);let r=ii.dot(ii),o=ii.dot(Ji),l=ii.dot(ap),c=Ji.dot(Ji),f=Ji.dot(ap),h=r*c-o*o;if(h===0)return s.set(-2,-1,-1);let u=1/h,d=(c*l-o*f)*u,x=(r*f-o*l)*u;return s.set(1-d-x,x,d)}static containsPoint(e,n,i,a){return this.getBarycoord(e,n,i,a,Qi),Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getUV(e,n,i,a,s,r,o,l){return this.getBarycoord(e,n,i,a,Qi),l.set(0,0),l.addScaledVector(s,Qi.x),l.addScaledVector(r,Qi.y),l.addScaledVector(o,Qi.z),l}static isFrontFacing(e,n,i,a){return ii.subVectors(i,n),Ji.subVectors(e,n),ii.cross(Ji).dot(a)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,a){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,i,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),ii.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,a,s){return t.getUV(e,this.a,this.b,this.c,n,i,a,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,a=this.b,s=this.c,r,o;Ar.subVectors(a,i),Cr.subVectors(s,i),sp.subVectors(e,i);let l=Ar.dot(sp),c=Cr.dot(sp);if(l<=0&&c<=0)return n.copy(i);rp.subVectors(e,a);let f=Ar.dot(rp),h=Cr.dot(rp);if(f>=0&&h<=f)return n.copy(a);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return r=l/(l-f),n.copy(i).addScaledVector(Ar,r);op.subVectors(e,s);let d=Ar.dot(op),x=Cr.dot(op);if(x>=0&&d<=x)return n.copy(s);let p=d*c-l*x;if(p<=0&&c>=0&&x<=0)return o=c/(c-x),n.copy(i).addScaledVector(Cr,o);let m=f*x-d*h;if(m<=0&&h-f>=0&&d-x>=0)return m_.subVectors(s,a),o=(h-f)/(h-f+(d-x)),n.copy(a).addScaledVector(m_,o);let g=1/(m+p+u);return r=p*g,o=u*g,n.copy(i).addScaledVector(Ar,r).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},I2=0,kr=class extends Fa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I2++}),this.uuid=xl(),this.name="",this.type="Material",this.blending=Ba,this.side=Ha,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=H_,this.blendDst=F_,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=gp,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=E2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wd,this.stencilZFail=Wd,this.stencilZPass=Wd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn("THREE.Material: '"+n+"' parameter is undefined.");continue}let a=this[n];if(a===void 0){console.warn("THREE."+this.type+": '"+n+"' is not a property of this material.");continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ba&&(i.blending=this.blending),this.side!==Ha&&(i.side=this.side),this.vertexColors&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=this.transparent),i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.stencilWrite=this.stencilWrite,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(i.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(i.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(i.wireframe=this.wireframe),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=this.flatShading),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(n){let s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Du=class extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=G_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rt=new F,uu=new $e,jn=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=i_,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=n.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)uu.fromBufferAttribute(this,n),uu.applyMatrix3(e),this.setXY(n,uu.x,uu.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Rt.fromBufferAttribute(this,n),Rt.applyMatrix3(e),this.setXYZ(n,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Rt.fromBufferAttribute(this,n),Rt.applyMatrix4(e),this.setXYZ(n,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Rt.fromBufferAttribute(this,n),Rt.applyNormalMatrix(e),this.setXYZ(n,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Rt.fromBufferAttribute(this,n),Rt.transformDirection(e),this.setXYZ(n,Rt.x,Rt.y,Rt.z);return this}set(e,n=0){return this.array.set(e,n),this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=tu(n,this.array)),n}setX(e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=tu(n,this.array)),n}setY(e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=tu(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=tu(n,this.array)),n}setW(e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Cn(n,this.array),i=Cn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,a){return e*=this.itemSize,this.normalized&&(n=Cn(n,this.array),i=Cn(i,this.array),a=Cn(a,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,n,i,a,s){return e*=this.itemSize,this.normalized&&(n=Cn(n,this.array),i=Cn(i,this.array),a=Cn(a,this.array),s=Cn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==i_&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}};var Lu=class extends jn{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var zu=class extends jn{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var ea=class extends jn{constructor(e,n,i){super(new Float32Array(e),n,i)}};var P2=0,Zn=new $t,lp=new oi,Rr=new F,Dn=new Ss,al=new Ss,Gt=new F,ws=class t extends Fa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=xl(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W_(e)?zu:Lu)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Nn().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,n,i){return Zn.makeTranslation(e,n,i),this.applyMatrix4(Zn),this}scale(e,n,i){return Zn.makeScale(e,n,i),this.applyMatrix4(Zn),this}lookAt(e){return lp.lookAt(e),lp.updateMatrix(),this.applyMatrix4(lp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let n=[];for(let i=0,a=e.length;i<a;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ea(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,a=n.length;i<a;i++){let s=n[i];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pl);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),n)for(let s=0,r=n.length;s<r;s++){let o=n[s];al.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(Dn.min,al.min),Dn.expandByPoint(Gt),Gt.addVectors(Dn.max,al.max),Dn.expandByPoint(Gt)):(Dn.expandByPoint(al.min),Dn.expandByPoint(al.max))}Dn.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)Gt.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(Gt));if(n)for(let s=0,r=n.length;s<r;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Gt.fromBufferAttribute(o,c),l&&(Rr.fromBufferAttribute(e,c),Gt.add(Rr)),a=Math.max(a,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,a=n.position.array,s=n.normal.array,r=n.uv.array,o=a.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jn(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],f=[];for(let R=0;R<o;R++)c[R]=new F,f[R]=new F;let h=new F,u=new F,d=new F,x=new $e,p=new $e,m=new $e,g=new F,v=new F;function y(R,U,B){h.fromArray(a,R*3),u.fromArray(a,U*3),d.fromArray(a,B*3),x.fromArray(r,R*2),p.fromArray(r,U*2),m.fromArray(r,B*2),u.sub(h),d.sub(h),p.sub(x),m.sub(x);let N=1/(p.x*m.y-m.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(N),v.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(N),c[R].add(g),c[U].add(g),c[B].add(g),f[R].add(v),f[U].add(v),f[B].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:i.length}]);for(let R=0,U=_.length;R<U;++R){let B=_[R],N=B.start,L=B.count;for(let H=N,J=N+L;H<J;H+=3)y(i[H+0],i[H+1],i[H+2])}let S=new F,C=new F,T=new F,b=new F;function w(R){T.fromArray(s,R*3),b.copy(T);let U=c[R];S.copy(U),S.sub(T.multiplyScalar(T.dot(U))).normalize(),C.crossVectors(b,U);let N=C.dot(f[R])<0?-1:1;l[R*4]=S.x,l[R*4+1]=S.y,l[R*4+2]=S.z,l[R*4+3]=N}for(let R=0,U=_.length;R<U;++R){let B=_[R],N=B.start,L=B.count;for(let H=N,J=N+L;H<J;H+=3)w(i[H+0]),w(i[H+1]),w(i[H+2])}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let a=new F,s=new F,r=new F,o=new F,l=new F,c=new F,f=new F,h=new F;if(e)for(let u=0,d=e.count;u<d;u+=3){let x=e.getX(u+0),p=e.getX(u+1),m=e.getX(u+2);a.fromBufferAttribute(n,x),s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,m),f.subVectors(r,s),h.subVectors(a,s),f.cross(h),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)a.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),f.subVectors(r,s),h.subVectors(a,s),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Gt.fromBufferAttribute(e,n),Gt.normalize(),e.setXYZ(n,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,x=0;for(let p=0,m=l.length;p<m;p++){o.isInterleavedBufferAttribute?d=l[p]*o.data.stride+o.offset:d=l[p]*f;for(let g=0;g<f;g++)u[x++]=c[d++]}return new jn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,i);n.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=e(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(a[l]=f,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let a=e.attributes;for(let c in a){let f=a[c];this.setAttribute(c,f.clone(n))}let s=e.morphAttributes;for(let c in s){let f=[],h=s[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,f=r.length;c<f;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,e.parameters!==void 0&&(this.parameters=Object.assign({},e.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}},g_=new $t,Dr=new wp,cp=new pl,sl=new F,rl=new F,ol=new F,up=new F,fu=new F,hu=new $e,du=new $e,pu=new $e,fp=new F,mu=new F,Qn=class extends oi{constructor(e=new ws,n=new Du){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){let i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,e);let o=this.morphTargetInfluences;if(s&&o){fu.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=o[l],h=s[l];f!==0&&(up.fromBufferAttribute(h,e),r?fu.addScaledVector(up,f):fu.addScaledVector(up.sub(n),f))}n.add(fu)}return this.isSkinnedMesh&&this.boneTransform(e,n),n}raycast(e,n){let i=this.geometry,a=this.material,s=this.matrixWorld;if(a===void 0||(i.boundingSphere===null&&i.computeBoundingSphere(),cp.copy(i.boundingSphere),cp.applyMatrix4(s),e.ray.intersectsSphere(cp)===!1)||(g_.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(g_),i.boundingBox!==null&&Dr.intersectsBox(i.boundingBox)===!1))return;let r,o=i.index,l=i.attributes.position,c=i.attributes.uv,f=i.attributes.uv2,h=i.groups,u=i.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=h.length;d<x;d++){let p=h[d],m=a[p.materialIndex],g=Math.max(p.start,u.start),v=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let y=g,_=v;y<_;y+=3){let S=o.getX(y),C=o.getX(y+1),T=o.getX(y+2);r=gu(this,m,e,Dr,c,f,S,C,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{let d=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let p=d,m=x;p<m;p+=3){let g=o.getX(p),v=o.getX(p+1),y=o.getX(p+2);r=gu(this,a,e,Dr,c,f,g,v,y),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=h.length;d<x;d++){let p=h[d],m=a[p.materialIndex],g=Math.max(p.start,u.start),v=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let y=g,_=v;y<_;y+=3){let S=y,C=y+1,T=y+2;r=gu(this,m,e,Dr,c,f,S,C,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{let d=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let p=d,m=x;p<m;p+=3){let g=p,v=p+1,y=p+2;r=gu(this,a,e,Dr,c,f,g,v,y),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}}};function U2(t,e,n,i,a,s,r,o){let l;if(e.side===In?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,e.side===Ha,o),l===null)return null;mu.copy(o),mu.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(mu);return c<n.near||c>n.far?null:{distance:c,point:mu.clone(),object:t}}function gu(t,e,n,i,a,s,r,o,l){t.getVertexPosition(r,sl),t.getVertexPosition(o,rl),t.getVertexPosition(l,ol);let c=U2(t,e,n,i,sl,rl,ol,fp);if(c){a&&(hu.fromBufferAttribute(a,r),du.fromBufferAttribute(a,o),pu.fromBufferAttribute(a,l),c.uv=ul.getUV(fp,sl,rl,ol,hu,du,pu,new $e)),s&&(hu.fromBufferAttribute(s,r),du.fromBufferAttribute(s,o),pu.fromBufferAttribute(s,l),c.uv2=ul.getUV(fp,sl,rl,ol,hu,du,pu,new $e));let f={a:r,b:o,c:l,normal:new F,materialIndex:0};ul.getNormal(sl,rl,ol,f.normal),c.face=f}return c}var ml=class t extends ws{constructor(e=1,n=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};let o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],f=[],h=[],u=0,d=0;x("z","y","x",-1,-1,i,n,e,r,s,0),x("z","y","x",1,-1,i,n,-e,r,s,1),x("x","z","y",1,1,e,i,n,a,r,2),x("x","z","y",1,-1,e,i,-n,a,r,3),x("x","y","z",1,-1,e,n,i,a,s,4),x("x","y","z",-1,-1,e,n,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new ea(c,3)),this.setAttribute("normal",new ea(f,3)),this.setAttribute("uv",new ea(h,2));function x(p,m,g,v,y,_,S,C,T,b,w){let R=_/T,U=S/b,B=_/2,N=S/2,L=C/2,H=T+1,J=b+1,Q=0,G=0,j=new F;for(let W=0;W<J;W++){let ce=W*U-N;for(let z=0;z<H;z++){let K=z*R-B;j[p]=K*v,j[m]=ce*y,j[g]=L,c.push(j.x,j.y,j.z),j[p]=0,j[m]=0,j[g]=C>0?1:-1,f.push(j.x,j.y,j.z),h.push(z/T),h.push(1-W/b),Q+=1}}for(let W=0;W<b;W++)for(let ce=0;ce<T;ce++){let z=u+ce+H*W,K=u+ce+H*(W+1),se=u+(ce+1)+H*(W+1),$=u+(ce+1)+H*W;l.push(z,K,$),l.push(K,se,$),G+=6}o.addGroup(d,G,w),d+=G,u+=Q}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let a=t[n][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?e[n][i]=a.clone():Array.isArray(a)?e[n][i]=a.slice():e[n][i]=a}}return e}function rn(t){let e={};for(let n=0;n<t.length;n++){let i=Wr(t[n]);for(let a in i)e[a]=i[a]}return e}function B2(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function X_(t){return t.getRenderTarget()===null&&t.outputEncoding===ht?xi:dl}var H2={clone:Wr,merge:rn},F2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F2,this.fragmentShader=G2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=B2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ou=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(-n[8],-n[9],-n[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zn=class extends Ou{constructor(e=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=s_*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return s_*2*Math.atan(Math.tan(qd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,a,s,r){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(qd*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,s=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,n-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,n,n-i,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Lr=-90,zr=1,Ep=class extends oi{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i;let a=new zn(Lr,zr,e,n);a.layers=this.layers,a.up.set(0,1,0),a.lookAt(1,0,0),this.add(a);let s=new zn(Lr,zr,e,n);s.layers=this.layers,s.up.set(0,1,0),s.lookAt(-1,0,0),this.add(s);let r=new zn(Lr,zr,e,n);r.layers=this.layers,r.up.set(0,0,-1),r.lookAt(0,1,0),this.add(r);let o=new zn(Lr,zr,e,n);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(0,-1,0),this.add(o);let l=new zn(Lr,zr,e,n);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);let c=new zn(Lr,zr,e,n);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(e,n){this.parent===null&&this.updateMatrixWorld();let i=this.renderTarget,[a,s,r,o,l,c]=this.children,f=e.getRenderTarget(),h=e.toneMapping,u=e.xr.enabled;e.toneMapping=$i,e.xr.enabled=!1;let d=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0),e.render(n,a),e.setRenderTarget(i,1),e.render(n,s),e.setRenderTarget(i,2),e.render(n,r),e.setRenderTarget(i,3),e.render(n,o),e.setRenderTarget(i,4),e.render(n,l),i.texture.generateMipmaps=d,e.setRenderTarget(i,5),e.render(n,c),e.setRenderTarget(f),e.toneMapping=h,e.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},Nu=class extends si{constructor(e,n,i,a,s,r,o,l,c,f){e=e!==void 0?e:[],n=n!==void 0?n:Fr,super(e,n,i,a,s,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tp=class extends ri{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Nu(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Jn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.encoding=n.encoding,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ml(5,5,5),s=new li({name:"CubemapFromEquirect",uniforms:Wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:bi});s.uniforms.tEquirect.value=n;let r=new Qn(a,s),o=n.minFilter;return n.minFilter===hl&&(n.minFilter=Jn),new Ep(1,10,this).update(e,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,n,i,a){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(n,i,a);e.setRenderTarget(s)}},hp=new F,V2=new F,k2=new Nn,ji=class{constructor(e=new F(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,a){return this.normal.set(e,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let a=hp.subVectors(i,n).cross(V2.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,n){let i=e.delta(hp),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:n.copy(i).multiplyScalar(s).add(e.start)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||k2.getNormalMatrix(e),a=this.coplanarPoint(hp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Or=new pl,vu=new F,Iu=class{constructor(e=new ji,n=new ji,i=new ji,a=new ji,s=new ji,r=new ji){this.planes=[e,n,i,a,s,r]}set(e,n,i,a,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e){let n=this.planes,i=e.elements,a=i[0],s=i[1],r=i[2],o=i[3],l=i[4],c=i[5],f=i[6],h=i[7],u=i[8],d=i[9],x=i[10],p=i[11],m=i[12],g=i[13],v=i[14],y=i[15];return n[0].setComponents(o-a,h-l,p-u,y-m).normalize(),n[1].setComponents(o+a,h+l,p+u,y+m).normalize(),n[2].setComponents(o+s,h+c,p+d,y+g).normalize(),n[3].setComponents(o-s,h-c,p-d,y-g).normalize(),n[4].setComponents(o-r,h-f,p-x,y-v).normalize(),n[5].setComponents(o+r,h+f,p+x,y+v).normalize(),this}intersectsObject(e){let n=e.geometry;return n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSprite(e){return Or.center.set(0,0,0),Or.radius=.7071067811865476,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let n=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let a=n[i];if(vu.x=a.normal.x>0?e.max.x:e.min.x,vu.y=a.normal.y>0?e.max.y:e.min.y,vu.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(vu)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Y_(){let t=null,e=!1,n=null,i=null;function a(s,r){n(s,r),i=t.requestAnimationFrame(a)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(a),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function W2(t,e){let n=e.isWebGL2,i=new WeakMap;function a(c,f){let h=c.array,u=c.usage,d=t.createBuffer();t.bindBuffer(f,d),t.bufferData(f,h,u),c.onUploadCallback();let x;if(h instanceof Float32Array)x=5126;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)x=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=5123;else if(h instanceof Int16Array)x=5122;else if(h instanceof Uint32Array)x=5125;else if(h instanceof Int32Array)x=5124;else if(h instanceof Int8Array)x=5120;else if(h instanceof Uint8Array)x=5121;else if(h instanceof Uint8ClampedArray)x=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version}}function s(c,f,h){let u=f.array,d=f.updateRange;t.bindBuffer(h,c),d.count===-1?t.bufferSubData(h,0,u):(n?t.bufferSubData(h,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):t.bufferSubData(h,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),f.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);f&&(t.deleteBuffer(f.buffer),i.delete(c))}function l(c,f){if(c.isGLBufferAttribute){let u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h===void 0?i.set(c,a(c,f)):h.version<c.version&&(s(h.buffer,c,f),h.version=c.version)}return{get:r,remove:o,update:l}}var gl=class t extends ws{constructor(e=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:a};let s=e/2,r=n/2,o=Math.floor(i),l=Math.floor(a),c=o+1,f=l+1,h=e/o,u=n/l,d=[],x=[],p=[],m=[];for(let g=0;g<f;g++){let v=g*u-r;for(let y=0;y<c;y++){let _=y*h-s;x.push(_,-v,0),p.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let y=v+c*g,_=v+c*(g+1),S=v+1+c*(g+1),C=v+1+c*g;d.push(y,_,C),d.push(_,S,C)}this.setIndex(d),this.setAttribute("position",new ea(x,3)),this.setAttribute("normal",new ea(p,3)),this.setAttribute("uv",new ea(m,2))}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},q2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,X2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y2=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Z2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Q2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j2="vec3 transformed = vec3( position );",K2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$2=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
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
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float roughness ) {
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
#ifdef USE_IRIDESCENCE
	vec3 BRDF_GGX_Iridescence( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float iridescence, const in vec3 iridescenceFresnel, const in float roughness ) {
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = mix( F_Schlick( f0, f90, dotVH ), iridescenceFresnel, iridescence );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
float G_BlinnPhong_Implicit( ) {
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
#endif`,ew=`#ifdef USE_IRIDESCENCE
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
		float R21 = R12;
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
#endif`,tw=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nw=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,iw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,aw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ow=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cw=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,uw=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,fw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,hw=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,dw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,mw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vw="gl_FragColor = linearToOutputTexel( gl_FragColor );",yw=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_w=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bw=`#ifdef USE_ENVMAP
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
#endif`,Mw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ww=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ew=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Aw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cw=`#ifdef USE_GRADIENTMAP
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
}`,Rw=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Dw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ow=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( PHYSICALLY_CORRECT_LIGHTS )
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#else
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,Nw=`#if defined( USE_ENVMAP )
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,Iw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULARINTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vUv ).a;
		#endif
		#ifdef USE_SPECULARCOLORMAP
			specularColorFactor *= texture2D( specularColorMap, vUv ).rgb;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEENCOLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEENROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vUv ).a;
	#endif
#endif`,Fw=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	#ifdef USE_IRIDESCENCE
		reflectedLight.directSpecular += irradiance * BRDF_GGX_Iridescence( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness );
	#else
		reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.roughness );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gw=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Ww=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qw=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xw=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Yw=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Zw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$w=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e3=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,n3=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,i3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,a3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,s3=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,r3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,u3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,f3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,h3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,d3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,g3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M3=`#if NUM_SPOT_LIGHT_COORDS > 0
  varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
  uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,S3=`#if NUM_SPOT_LIGHT_COORDS > 0
  uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
  varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,w3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,E3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,T3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A3=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,C3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R3=`#ifdef USE_SKINNING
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
#endif`,D3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmission = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmission.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
#endif`,I3=`#ifdef USE_TRANSMISSION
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
		float framebufferLod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		#ifdef texture2DLodEXT
			return texture2DLodEXT( transmissionSamplerMap, fragCoord.xy, framebufferLod );
		#else
			return texture2D( transmissionSamplerMap, fragCoord.xy, framebufferLod );
		#endif
	}
	vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,P3=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,U3=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,B3=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,H3=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,F3=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,G3=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,V3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W3=`uniform sampler2D t2D;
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
	#include <encodings_fragment>
}`,q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X3=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,J3=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Q3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,j3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,K3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,tE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iE=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,aE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,rE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,lE=`#define MATCAP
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
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,hE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,pE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULARINTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
	#ifdef USE_SPECULARCOLORMAP
		uniform sampler2D specularColorMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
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
	#ifdef USE_SHEENCOLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEENROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,gE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,yE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xE=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_E=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,bE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,ME=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Ne={alphamap_fragment:q2,alphamap_pars_fragment:X2,alphatest_fragment:Y2,alphatest_pars_fragment:Z2,aomap_fragment:J2,aomap_pars_fragment:Q2,begin_vertex:j2,beginnormal_vertex:K2,bsdfs:$2,iridescence_fragment:ew,bumpmap_pars_fragment:tw,clipping_planes_fragment:nw,clipping_planes_pars_fragment:iw,clipping_planes_pars_vertex:aw,clipping_planes_vertex:sw,color_fragment:rw,color_pars_fragment:ow,color_pars_vertex:lw,color_vertex:cw,common:uw,cube_uv_reflection_fragment:fw,defaultnormal_vertex:hw,displacementmap_pars_vertex:dw,displacementmap_vertex:pw,emissivemap_fragment:mw,emissivemap_pars_fragment:gw,encodings_fragment:vw,encodings_pars_fragment:yw,envmap_fragment:xw,envmap_common_pars_fragment:_w,envmap_pars_fragment:bw,envmap_pars_vertex:Mw,envmap_physical_pars_fragment:Nw,envmap_vertex:Sw,fog_vertex:ww,fog_pars_vertex:Ew,fog_fragment:Tw,fog_pars_fragment:Aw,gradientmap_pars_fragment:Cw,lightmap_fragment:Rw,lightmap_pars_fragment:Dw,lights_lambert_fragment:Lw,lights_lambert_pars_fragment:zw,lights_pars_begin:Ow,lights_toon_fragment:Iw,lights_toon_pars_fragment:Pw,lights_phong_fragment:Uw,lights_phong_pars_fragment:Bw,lights_physical_fragment:Hw,lights_physical_pars_fragment:Fw,lights_fragment_begin:Gw,lights_fragment_maps:Vw,lights_fragment_end:kw,logdepthbuf_fragment:Ww,logdepthbuf_pars_fragment:qw,logdepthbuf_pars_vertex:Xw,logdepthbuf_vertex:Yw,map_fragment:Zw,map_pars_fragment:Jw,map_particle_fragment:Qw,map_particle_pars_fragment:jw,metalnessmap_fragment:Kw,metalnessmap_pars_fragment:$w,morphcolor_vertex:e3,morphnormal_vertex:t3,morphtarget_pars_vertex:n3,morphtarget_vertex:i3,normal_fragment_begin:a3,normal_fragment_maps:s3,normal_pars_fragment:r3,normal_pars_vertex:o3,normal_vertex:l3,normalmap_pars_fragment:c3,clearcoat_normal_fragment_begin:u3,clearcoat_normal_fragment_maps:f3,clearcoat_pars_fragment:h3,iridescence_pars_fragment:d3,output_fragment:p3,packing:m3,premultiplied_alpha_fragment:g3,project_vertex:v3,dithering_fragment:y3,dithering_pars_fragment:x3,roughnessmap_fragment:_3,roughnessmap_pars_fragment:b3,shadowmap_pars_fragment:M3,shadowmap_pars_vertex:S3,shadowmap_vertex:w3,shadowmask_pars_fragment:E3,skinbase_vertex:T3,skinning_pars_vertex:A3,skinning_vertex:C3,skinnormal_vertex:R3,specularmap_fragment:D3,specularmap_pars_fragment:L3,tonemapping_fragment:z3,tonemapping_pars_fragment:O3,transmission_fragment:N3,transmission_pars_fragment:I3,uv_pars_fragment:P3,uv_pars_vertex:U3,uv_vertex:B3,uv2_pars_fragment:H3,uv2_pars_vertex:F3,uv2_vertex:G3,worldpos_vertex:V3,background_vert:k3,background_frag:W3,backgroundCube_vert:q3,backgroundCube_frag:X3,cube_vert:Y3,cube_frag:Z3,depth_vert:J3,depth_frag:Q3,distanceRGBA_vert:j3,distanceRGBA_frag:K3,equirect_vert:$3,equirect_frag:eE,linedashed_vert:tE,linedashed_frag:nE,meshbasic_vert:iE,meshbasic_frag:aE,meshlambert_vert:sE,meshlambert_frag:rE,meshmatcap_vert:oE,meshmatcap_frag:lE,meshnormal_vert:cE,meshnormal_frag:uE,meshphong_vert:fE,meshphong_frag:hE,meshphysical_vert:dE,meshphysical_frag:pE,meshtoon_vert:mE,meshtoon_frag:gE,points_vert:vE,points_frag:yE,shadow_vert:xE,shadow_frag:_E,sprite_vert:bE,sprite_frag:ME},ue={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new Nn},uv2Transform:{value:new Nn},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Nn}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Nn}}},_i={basic:{uniforms:rn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:rn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:rn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:rn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:rn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:rn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:rn([ue.points,ue.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:rn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:rn([ue.common,ue.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:rn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:rn([ue.sprite,ue.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Nn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:rn([ue.common,ue.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:rn([ue.lights,ue.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};_i.physical={uniforms:rn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new $e(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var yu={r:0,b:0,g:0};function SE(t,e,n,i,a,s,r){let o=new qe(0),l=s===!0?0:1,c,f,h=null,u=0,d=null;function x(m,g){let v=!1,y=g.isScene===!0?g.background:null;y&&y.isTexture&&(y=(g.backgroundBlurriness>0?n:e).get(y));let _=t.xr,S=_.getSession&&_.getSession();S&&S.environmentBlendMode==="additive"&&(y=null),y===null?p(o,l):y&&y.isColor&&(p(y,1),v=!0),(t.autoClear||v)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Bu)?(f===void 0&&(f=new Qn(new ml(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Wr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(f)),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,f.material.toneMapped=y.encoding!==ht,(h!==y||u!==y.version||d!==t.toneMapping)&&(f.material.needsUpdate=!0,h=y,u=y.version,d=t.toneMapping),f.layers.enableAll(),m.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Qn(new gl(2,2),new li({name:"BackgroundMaterial",uniforms:Wr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ha,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=y.encoding!==ht,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function p(m,g){m.getRGB(yu,X_(t)),i.buffers.color.setClear(yu.r,yu.g,yu.b,g,r)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),l=g,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,p(o,l)},render:x}}function wE(t,e,n,i){let a=t.getParameter(34921),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),r=i.isWebGL2||s!==null,o={},l=m(null),c=l,f=!1;function h(L,H,J,Q,G){let j=!1;if(r){let W=p(Q,J,H);c!==W&&(c=W,d(c.object)),j=g(L,Q,J,G),j&&v(L,Q,J,G)}else{let W=H.wireframe===!0;(c.geometry!==Q.id||c.program!==J.id||c.wireframe!==W)&&(c.geometry=Q.id,c.program=J.id,c.wireframe=W,j=!0)}G!==null&&n.update(G,34963),(j||f)&&(f=!1,b(L,H,J,Q),G!==null&&t.bindBuffer(34963,n.get(G).buffer))}function u(){return i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()}function d(L){return i.isWebGL2?t.bindVertexArray(L):s.bindVertexArrayOES(L)}function x(L){return i.isWebGL2?t.deleteVertexArray(L):s.deleteVertexArrayOES(L)}function p(L,H,J){let Q=J.wireframe===!0,G=o[L.id];G===void 0&&(G={},o[L.id]=G);let j=G[H.id];j===void 0&&(j={},G[H.id]=j);let W=j[Q];return W===void 0&&(W=m(u()),j[Q]=W),W}function m(L){let H=[],J=[],Q=[];for(let G=0;G<a;G++)H[G]=0,J[G]=0,Q[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:J,attributeDivisors:Q,object:L,attributes:{},index:null}}function g(L,H,J,Q){let G=c.attributes,j=H.attributes,W=0,ce=J.getAttributes();for(let z in ce)if(ce[z].location>=0){let se=G[z],$=j[z];if($===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),se===void 0||se.attribute!==$||$&&se.data!==$.data)return!0;W++}return c.attributesNum!==W||c.index!==Q}function v(L,H,J,Q){let G={},j=H.attributes,W=0,ce=J.getAttributes();for(let z in ce)if(ce[z].location>=0){let se=j[z];se===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(se=L.instanceColor));let $={};$.attribute=se,se&&se.data&&($.data=se.data),G[z]=$,W++}c.attributes=G,c.attributesNum=W,c.index=Q}function y(){let L=c.newAttributes;for(let H=0,J=L.length;H<J;H++)L[H]=0}function _(L){S(L,0)}function S(L,H){let J=c.newAttributes,Q=c.enabledAttributes,G=c.attributeDivisors;J[L]=1,Q[L]===0&&(t.enableVertexAttribArray(L),Q[L]=1),G[L]!==H&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,H),G[L]=H)}function C(){let L=c.newAttributes,H=c.enabledAttributes;for(let J=0,Q=H.length;J<Q;J++)H[J]!==L[J]&&(t.disableVertexAttribArray(J),H[J]=0)}function T(L,H,J,Q,G,j){i.isWebGL2===!0&&(J===5124||J===5125)?t.vertexAttribIPointer(L,H,J,G,j):t.vertexAttribPointer(L,H,J,Q,G,j)}function b(L,H,J,Q){if(i.isWebGL2===!1&&(L.isInstancedMesh||Q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let G=Q.attributes,j=J.getAttributes(),W=H.defaultAttributeValues;for(let ce in j){let z=j[ce];if(z.location>=0){let K=G[ce];if(K===void 0&&(ce==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),ce==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let se=K.normalized,$=K.itemSize,I=n.get(K);if(I===void 0)continue;let ge=I.buffer,re=I.type,he=I.bytesPerElement;if(K.isInterleavedBufferAttribute){let te=K.data,we=te.stride,Se=K.offset;if(te.isInstancedInterleavedBuffer){for(let _e=0;_e<z.locationSize;_e++)S(z.location+_e,te.meshPerAttribute);L.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let _e=0;_e<z.locationSize;_e++)_(z.location+_e);t.bindBuffer(34962,ge);for(let _e=0;_e<z.locationSize;_e++)T(z.location+_e,$/z.locationSize,re,se,we*he,(Se+$/z.locationSize*_e)*he)}else{if(K.isInstancedBufferAttribute){for(let te=0;te<z.locationSize;te++)S(z.location+te,K.meshPerAttribute);L.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let te=0;te<z.locationSize;te++)_(z.location+te);t.bindBuffer(34962,ge);for(let te=0;te<z.locationSize;te++)T(z.location+te,$/z.locationSize,re,se,$*he,$/z.locationSize*te*he)}}else if(W!==void 0){let se=W[ce];if(se!==void 0)switch(se.length){case 2:t.vertexAttrib2fv(z.location,se);break;case 3:t.vertexAttrib3fv(z.location,se);break;case 4:t.vertexAttrib4fv(z.location,se);break;default:t.vertexAttrib1fv(z.location,se)}}}}C()}function w(){B();for(let L in o){let H=o[L];for(let J in H){let Q=H[J];for(let G in Q)x(Q[G].object),delete Q[G];delete H[J]}delete o[L]}}function R(L){if(o[L.id]===void 0)return;let H=o[L.id];for(let J in H){let Q=H[J];for(let G in Q)x(Q[G].object),delete Q[G];delete H[J]}delete o[L.id]}function U(L){for(let H in o){let J=o[H];if(J[L.id]===void 0)continue;let Q=J[L.id];for(let G in Q)x(Q[G].object),delete Q[G];delete J[L.id]}}function B(){N(),f=!0,c!==l&&(c=l,d(c.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:B,resetDefaultState:N,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:_,disableUnusedAttributes:C}}function EE(t,e,n,i){let a=i.isWebGL2,s;function r(c){s=c}function o(c,f){t.drawArrays(s,c,f),n.update(f,s,1)}function l(c,f,h){if(h===0)return;let u,d;if(a)u=t,d="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[d](s,c,f,h),n.update(f,s,h)}this.setMode=r,this.render=o,this.renderInstances=l}function TE(t,e,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(T){if(T==="highp"){if(t.getShaderPrecisionFormat(35633,36338).precision>0&&t.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(35633,36337).precision>0&&t.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext,o=n.precision!==void 0?n.precision:"highp",l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=r||e.has("WEBGL_draw_buffers"),f=n.logarithmicDepthBuffer===!0,h=t.getParameter(34930),u=t.getParameter(35660),d=t.getParameter(3379),x=t.getParameter(34076),p=t.getParameter(34921),m=t.getParameter(36347),g=t.getParameter(36348),v=t.getParameter(36349),y=u>0,_=r||e.has("OES_texture_float"),S=y&&_,C=r?t.getParameter(36183):0;return{isWebGL2:r,drawBuffers:c,getMaxAnisotropy:a,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:f,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:m,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:_,floatVertexTextures:S,maxSamples:C}}function AE(t){let e=this,n=null,i=0,a=!1,s=!1,r=new ji,o=new Nn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||a;return a=u,i=h.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){n=f(h,u,0)},this.setState=function(h,u,d){let x=h.clippingPlanes,p=h.clipIntersection,m=h.clipShadows,g=t.get(h);if(!a||x===null||x.length===0||s&&!m)s?f(null):c();else{let v=s?0:i,y=v*4,_=g.clippingState||null;l.value=_,_=f(x,u,y,d);for(let S=0;S!==y;++S)_[S]=n[S];g.clippingState=_,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,x){let p=h!==null?h.length:0,m=null;if(p!==0){if(m=l.value,x!==!0||m===null){let g=d+p*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=d;y!==p;++y,_+=4)r.copy(h[y]).applyMatrix4(v,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,m}}function CE(t){let e=new WeakMap;function n(r,o){return o===vp?r.mapping=Fr:o===yp&&(r.mapping=Gr),r}function i(r){if(r&&r.isTexture&&r.isRenderTargetTexture===!1){let o=r.mapping;if(o===vp||o===yp)if(e.has(r)){let l=e.get(r).texture;return n(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Tp(l.height/2);return c.fromEquirectangularTexture(t,r),e.set(r,c),r.addEventListener("dispose",a),n(c.texture,r.mapping)}else return null}}return r}function a(r){let o=r.target;o.removeEventListener("dispose",a);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var vl=class extends Ou{constructor(e=-1,n=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=i-e,r=i+e,o=a+n,l=a-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Pr=4,v_=[.125,.215,.35,.446,.526,.582],vs=20,dp=new vl,y_=new qe,pp=null,gs=(1+Math.sqrt(5))/2,Nr=1/gs,x_=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,gs,Nr),new F(0,gs,-Nr),new F(Nr,0,gs),new F(-Nr,0,gs),new F(gs,Nr,0),new F(-gs,Nr,0)],Pu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,a=100){pp=this._renderer.getRenderTarget(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,a,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=M_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pp),e.scissorTest=!1,xu(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Fr||e.mapping===Gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pp=this._renderer.getRenderTarget();let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:bs,format:On,encoding:Ms,depthBuffer:!1},a=__(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=__(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=RE(s)),this._blurMaterial=DE(s,e,n)}return a}_compileMaterial(e){let n=new Qn(this._lodPlanes[0],e);this._renderer.compile(n,dp)}_sceneToCubeUV(e,n,i,a){let o=new zn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(y_),f.toneMapping=$i,f.autoClear=!1;let d=new Du({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),x=new Qn(new ml,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(y_),p=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):v===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let y=this._cubeSize;xu(a,v*y,g>2?y:0,y,y),f.setRenderTarget(a),p&&f.render(x,o),f.render(e,o)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=u,f.autoClear=h,e.background=m}_textureToCubeUV(e,n){let i=this._renderer,a=e.mapping===Fr||e.mapping===Gr;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=M_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=b_());let s=a?this._cubemapMaterial:this._equirectMaterial,r=new Qn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;xu(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,dp)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let a=1;a<this._lodPlanes.length;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=x_[(a-1)%x_.length];this._blur(e,a-1,a,s,r)}n.autoClear=i}_blur(e,n,i,a,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,n,i,a,"latitudinal",s),this._halfBlur(r,e,i,i,a,"longitudinal",s)}_halfBlur(e,n,i,a,s,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Qn(this._lodPlanes[a],c),u=c.uniforms,d=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*vs-1),p=s/x,m=isFinite(s)?1+Math.floor(f*p):vs;m>vs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let g=[],v=0;for(let T=0;T<vs;++T){let b=T/p,w=Math.exp(-b*b/2);g.push(w),T===0?v+=w:T<m&&(v+=2*w)}for(let T=0;T<g.length;T++)g[T]=g[T]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=x,u.mipInt.value=y-i;let _=this._sizeLods[a],S=3*_*(a>y-Pr?a-y+Pr:0),C=4*(this._cubeSize-_);xu(n,S,C,3*_,2*_),l.setRenderTarget(n),l.render(h,dp)}};function RE(t){let e=[],n=[],i=[],a=t,s=t-Pr+1+v_.length;for(let r=0;r<s;r++){let o=Math.pow(2,a);n.push(o);let l=1/o;r>t-Pr?l=v_[r-t+Pr-1]:r===0&&(l=0),i.push(l);let c=1/(o-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,x=6,p=3,m=2,g=1,v=new Float32Array(p*x*d),y=new Float32Array(m*x*d),_=new Float32Array(g*x*d);for(let C=0;C<d;C++){let T=C%3*2/3-1,b=C>2?0:-1,w=[T,b,0,T+2/3,b,0,T+2/3,b+1,0,T,b,0,T+2/3,b+1,0,T,b+1,0];v.set(w,p*x*C),y.set(u,m*x*C);let R=[C,C,C,C,C,C];_.set(R,g*x*C)}let S=new ws;S.setAttribute("position",new jn(v,p)),S.setAttribute("uv",new jn(y,m)),S.setAttribute("faceIndex",new jn(_,g)),e.push(S),a>Pr&&a--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function __(t,e,n){let i=new ri(t,e,n);return i.texture.mapping=Bu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xu(t,e,n,i,a){t.viewport.set(e,n,i,a),t.scissor.set(e,n,i,a)}function DE(t,e,n){let i=new Float32Array(vs),a=new F(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Yp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function b_(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yp(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function M_(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Yp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function LE(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===vp||l===yp,f=l===Fr||l===Gr;if(c||f)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return n===null&&(n=new Pu(t)),h=c?n.fromEquirectangular(o,h):n.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(c&&h&&h.height>0||f&&h&&a(h)){n===null&&(n=new Pu(t));let u=c?n.fromEquirectangular(o):n.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",s),u.texture}else return null}}}return o}function a(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function zE(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let a;switch(i){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(i)}return e[i]=a,a}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?n("EXT_color_buffer_float"):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let a=n(i);return a===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function OE(t,e,n,i){let a={},s=new WeakMap;function r(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",r),delete a[u.id];let d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(h,u){return a[u.id]===!0||(u.addEventListener("dispose",r),a[u.id]=!0,n.memory.geometries++),u}function l(h){let u=h.attributes;for(let x in u)e.update(u[x],34962);let d=h.morphAttributes;for(let x in d){let p=d[x];for(let m=0,g=p.length;m<g;m++)e.update(p[m],34962)}}function c(h){let u=[],d=h.index,x=h.attributes.position,p=0;if(d!==null){let v=d.array;p=d.version;for(let y=0,_=v.length;y<_;y+=3){let S=v[y+0],C=v[y+1],T=v[y+2];u.push(S,C,C,T,T,S)}}else{let v=x.array;p=x.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let S=y+0,C=y+1,T=y+2;u.push(S,C,C,T,T,S)}}let m=new(W_(u)?zu:Lu)(u,1);m.version=p;let g=s.get(h);g&&e.remove(g),s.set(h,m)}function f(h){let u=s.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function NE(t,e,n,i){let a=i.isWebGL2,s;function r(u){s=u}let o,l;function c(u){o=u.type,l=u.bytesPerElement}function f(u,d){t.drawElements(s,d,o,u*l),n.update(d,s,1)}function h(u,d,x){if(x===0)return;let p,m;if(a)p=t,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](s,d,o,u*l,x),n.update(d,s,x)}this.setMode=r,this.setIndex=c,this.render=f,this.renderInstances=h}function IE(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(n.calls++,r){case 4:n.triangles+=o*(s/3);break;case 1:n.lines+=o*(s/2);break;case 3:n.lines+=o*(s-1);break;case 2:n.lines+=o*s;break;case 0:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){n.frame++,n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:i}}function PE(t,e){return t[0]-e[0]}function UE(t,e){return Math.abs(e[1])-Math.abs(t[1])}function BE(t,e,n){let i={},a=new Float32Array(8),s=new WeakMap,r=new Zt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,f,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let x=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,p=x!==void 0?x.length:0,m=s.get(f);if(m===void 0||m.count!==p){let H=function(){N.dispose(),s.delete(f),f.removeEventListener("dispose",H)};m!==void 0&&m.texture.dispose();let y=f.morphAttributes.position!==void 0,_=f.morphAttributes.normal!==void 0,S=f.morphAttributes.color!==void 0,C=f.morphAttributes.position||[],T=f.morphAttributes.normal||[],b=f.morphAttributes.color||[],w=0;y===!0&&(w=1),_===!0&&(w=2),S===!0&&(w=3);let R=f.attributes.position.count*w,U=1;R>e.maxTextureSize&&(U=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let B=new Float32Array(R*U*4*p),N=new Au(B,R,U,p);N.type=Ki,N.needsUpdate=!0;let L=w*4;for(let J=0;J<p;J++){let Q=C[J],G=T[J],j=b[J],W=R*U*4*J;for(let ce=0;ce<Q.count;ce++){let z=ce*L;y===!0&&(r.fromBufferAttribute(Q,ce),B[W+z+0]=r.x,B[W+z+1]=r.y,B[W+z+2]=r.z,B[W+z+3]=0),_===!0&&(r.fromBufferAttribute(G,ce),B[W+z+4]=r.x,B[W+z+5]=r.y,B[W+z+6]=r.z,B[W+z+7]=0),S===!0&&(r.fromBufferAttribute(j,ce),B[W+z+8]=r.x,B[W+z+9]=r.y,B[W+z+10]=r.z,B[W+z+11]=j.itemSize===4?r.w:1)}}m={count:p,texture:N,size:new $e(R,U)},s.set(f,m),f.addEventListener("dispose",H)}let g=0;for(let y=0;y<d.length;y++)g+=d[y];let v=f.morphTargetsRelative?1:1-g;u.getUniforms().setValue(t,"morphTargetBaseInfluence",v),u.getUniforms().setValue(t,"morphTargetInfluences",d),u.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),u.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}else{let x=d===void 0?0:d.length,p=i[f.id];if(p===void 0||p.length!==x){p=[];for(let _=0;_<x;_++)p[_]=[_,0];i[f.id]=p}for(let _=0;_<x;_++){let S=p[_];S[0]=_,S[1]=d[_]}p.sort(UE);for(let _=0;_<8;_++)_<x&&p[_][1]?(o[_][0]=p[_][0],o[_][1]=p[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(PE);let m=f.morphAttributes.position,g=f.morphAttributes.normal,v=0;for(let _=0;_<8;_++){let S=o[_],C=S[0],T=S[1];C!==Number.MAX_SAFE_INTEGER&&T?(m&&f.getAttribute("morphTarget"+_)!==m[C]&&f.setAttribute("morphTarget"+_,m[C]),g&&f.getAttribute("morphNormal"+_)!==g[C]&&f.setAttribute("morphNormal"+_,g[C]),a[_]=T,v+=T):(m&&f.hasAttribute("morphTarget"+_)===!0&&f.deleteAttribute("morphTarget"+_),g&&f.hasAttribute("morphNormal"+_)===!0&&f.deleteAttribute("morphNormal"+_),a[_]=0)}let y=f.morphTargetsRelative?1:1-v;u.getUniforms().setValue(t,"morphTargetBaseInfluence",y),u.getUniforms().setValue(t,"morphTargetInfluences",a)}}return{update:l}}function HE(t,e,n,i){let a=new WeakMap;function s(l){let c=i.render.frame,f=l.geometry,h=e.get(l,f);return a.get(h)!==c&&(e.update(h),a.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.update(l.instanceMatrix,34962),l.instanceColor!==null&&n.update(l.instanceColor,34962)),h}function r(){a=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:r}}var Z_=new si,J_=new Au,Q_=new Sp,j_=new Nu,S_=[],w_=[],E_=new Float32Array(16),T_=new Float32Array(9),A_=new Float32Array(4);function Xr(t,e,n){let i=t[0];if(i<=0||i>0)return t;let a=e*n,s=S_[a];if(s===void 0&&(s=new Float32Array(a),S_[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(s,o)}return s}function Ot(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Nt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Hu(t,e){let n=w_[e];n===void 0&&(n=new Int32Array(e),w_[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function FE(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function GE(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ot(n,e))return;t.uniform2fv(this.addr,e),Nt(n,e)}}function VE(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ot(n,e))return;t.uniform3fv(this.addr,e),Nt(n,e)}}function kE(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ot(n,e))return;t.uniform4fv(this.addr,e),Nt(n,e)}}function WE(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ot(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Nt(n,e)}else{if(Ot(n,i))return;A_.set(i),t.uniformMatrix2fv(this.addr,!1,A_),Nt(n,i)}}function qE(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ot(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Nt(n,e)}else{if(Ot(n,i))return;T_.set(i),t.uniformMatrix3fv(this.addr,!1,T_),Nt(n,i)}}function XE(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ot(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Nt(n,e)}else{if(Ot(n,i))return;E_.set(i),t.uniformMatrix4fv(this.addr,!1,E_),Nt(n,i)}}function YE(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function ZE(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ot(n,e))return;t.uniform2iv(this.addr,e),Nt(n,e)}}function JE(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ot(n,e))return;t.uniform3iv(this.addr,e),Nt(n,e)}}function QE(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ot(n,e))return;t.uniform4iv(this.addr,e),Nt(n,e)}}function jE(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function KE(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ot(n,e))return;t.uniform2uiv(this.addr,e),Nt(n,e)}}function $E(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ot(n,e))return;t.uniform3uiv(this.addr,e),Nt(n,e)}}function eT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ot(n,e))return;t.uniform4uiv(this.addr,e),Nt(n,e)}}function tT(t,e,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture2D(e||Z_,a)}function nT(t,e,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(e||Q_,a)}function iT(t,e,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTextureCube(e||j_,a)}function aT(t,e,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(e||J_,a)}function sT(t){switch(t){case 5126:return FE;case 35664:return GE;case 35665:return VE;case 35666:return kE;case 35674:return WE;case 35675:return qE;case 35676:return XE;case 5124:case 35670:return YE;case 35667:case 35671:return ZE;case 35668:case 35672:return JE;case 35669:case 35673:return QE;case 5125:return jE;case 36294:return KE;case 36295:return $E;case 36296:return eT;case 35678:case 36198:case 36298:case 36306:case 35682:return tT;case 35679:case 36299:case 36307:return nT;case 35680:case 36300:case 36308:case 36293:return iT;case 36289:case 36303:case 36311:case 36292:return aT}}function rT(t,e){t.uniform1fv(this.addr,e)}function oT(t,e){let n=Xr(e,this.size,2);t.uniform2fv(this.addr,n)}function lT(t,e){let n=Xr(e,this.size,3);t.uniform3fv(this.addr,n)}function cT(t,e){let n=Xr(e,this.size,4);t.uniform4fv(this.addr,n)}function uT(t,e){let n=Xr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function fT(t,e){let n=Xr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function hT(t,e){let n=Xr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function dT(t,e){t.uniform1iv(this.addr,e)}function pT(t,e){t.uniform2iv(this.addr,e)}function mT(t,e){t.uniform3iv(this.addr,e)}function gT(t,e){t.uniform4iv(this.addr,e)}function vT(t,e){t.uniform1uiv(this.addr,e)}function yT(t,e){t.uniform2uiv(this.addr,e)}function xT(t,e){t.uniform3uiv(this.addr,e)}function _T(t,e){t.uniform4uiv(this.addr,e)}function bT(t,e,n){let i=this.cache,a=e.length,s=Hu(n,a);Ot(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let r=0;r!==a;++r)n.setTexture2D(e[r]||Z_,s[r])}function MT(t,e,n){let i=this.cache,a=e.length,s=Hu(n,a);Ot(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let r=0;r!==a;++r)n.setTexture3D(e[r]||Q_,s[r])}function ST(t,e,n){let i=this.cache,a=e.length,s=Hu(n,a);Ot(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let r=0;r!==a;++r)n.setTextureCube(e[r]||j_,s[r])}function wT(t,e,n){let i=this.cache,a=e.length,s=Hu(n,a);Ot(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let r=0;r!==a;++r)n.setTexture2DArray(e[r]||J_,s[r])}function ET(t){switch(t){case 5126:return rT;case 35664:return oT;case 35665:return lT;case 35666:return cT;case 35674:return uT;case 35675:return fT;case 35676:return hT;case 5124:case 35670:return dT;case 35667:case 35671:return pT;case 35668:case 35672:return mT;case 35669:case 35673:return gT;case 5125:return vT;case 36294:return yT;case 36295:return xT;case 36296:return _T;case 35678:case 36198:case 36298:case 36306:case 35682:return bT;case 35679:case 36299:case 36307:return MT;case 35680:case 36300:case 36308:case 36293:return ST;case 36289:case 36303:case 36311:case 36292:return wT}}var Ap=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.setValue=sT(n.type)}},Cp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.size=n.size,this.setValue=ET(n.type)}},Rp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let a=this.seq;for(let s=0,r=a.length;s!==r;++s){let o=a[s];o.setValue(e,n[o.id],i)}}},mp=/(\w+)(\])?(\[|\.)?/g;function C_(t,e){t.seq.push(e),t.map[e.id]=e}function TT(t,e,n){let i=t.name,a=i.length;for(mp.lastIndex=0;;){let s=mp.exec(i),r=mp.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){C_(n,c===void 0?new Ap(o,t,e):new Cp(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new Rp(o),C_(n,h)),n=h}}}var Hr=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,35718);for(let a=0;a<i;++a){let s=e.getActiveUniform(n,a),r=e.getUniformLocation(n,s.name);TT(s,r,this)}}setValue(e,n,i,a){let s=this.map[n];s!==void 0&&s.setValue(e,i,a)}setOptional(e,n,i){let a=n[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,n,i,a){for(let s=0,r=n.length;s!==r;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,n){let i=[];for(let a=0,s=e.length;a!==s;++a){let r=e[a];r.id in n&&i.push(r)}return i}};function R_(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var AT=0;function CT(t,e){let n=t.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let r=a;r<s;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}function RT(t){switch(t){case Ms:return["Linear","( value )"];case ht:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",t),["Linear","( value )"]}}function D_(t,e,n){let i=t.getShaderParameter(e,35713),a=t.getShaderInfoLog(e).trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let r=parseInt(s[1]);return n.toUpperCase()+`

`+a+`

`+CT(t.getShaderSource(e),r)}else return a}function DT(t,e){let n=RT(e);return"vec4 "+t+"( vec4 value ) { return LinearTo"+n[0]+n[1]+"; }"}function LT(t,e){let n;switch(e){case e2:n="Linear";break;case t2:n="Reinhard";break;case n2:n="OptimizedCineon";break;case i2:n="ACESFilmic";break;case a2:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function zT(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.tangentSpaceNormalMap||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(cl).join(`
`)}function OT(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function NT(t,e){let n={},i=t.getProgramParameter(e,35721);for(let a=0;a<i;a++){let s=t.getActiveAttrib(e,a),r=s.name,o=1;s.type===35674&&(o=2),s.type===35675&&(o=3),s.type===35676&&(o=4),n[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function cl(t){return t!==""}function L_(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function z_(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dp(t){return t.replace(IT,PT)}function PT(t,e){let n=Ne[e];if(n===void 0)throw new Error("Can not resolve #include <"+e+">");return Dp(n)}var UT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O_(t){return t.replace(UT,BT)}function BT(t,e,n,i){let a="";for(let s=parseInt(e);s<parseInt(n);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function N_(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function HT(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===B_?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===zS?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ll&&(e="SHADOWMAP_TYPE_VSM"),e}function FT(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Fr:case Gr:e="ENVMAP_TYPE_CUBE";break;case Bu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function GT(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Gr&&(e="ENVMAP_MODE_REFRACTION"),e}function VT(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case G_:e="ENVMAP_BLENDING_MULTIPLY";break;case KS:e="ENVMAP_BLENDING_MIX";break;case $S:e="ENVMAP_BLENDING_ADD";break}return e}function kT(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function WT(t,e,n,i){let a=t.getContext(),s=n.defines,r=n.vertexShader,o=n.fragmentShader,l=HT(n),c=FT(n),f=GT(n),h=VT(n),u=kT(n),d=n.isWebGL2?"":zT(n),x=OT(s),p=a.createProgram(),m,g,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=[x].filter(cl).join(`
`),m.length>0&&(m+=`
`),g=[d,x].filter(cl).join(`
`),g.length>0&&(g+=`
`)):(m=[N_(n),"#define SHADER_NAME "+n.shaderName,x,n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.supportsVertexTextures?"#define VERTEX_TEXTURES":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMap&&n.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",n.normalMap&&n.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.displacementMap&&n.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",n.specularColorMap?"#define USE_SPECULARCOLORMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEENCOLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",n.vertexTangents?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUvs?"#define USE_UV":"",n.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),g=[d,N_(n),"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMap&&n.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",n.normalMap&&n.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",n.specularColorMap?"#define USE_SPECULARCOLORMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEENCOLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.vertexTangents?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUvs?"#define USE_UV":"",n.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==$i?"#define TONE_MAPPING":"",n.toneMapping!==$i?Ne.tonemapping_pars_fragment:"",n.toneMapping!==$i?LT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ne.encodings_pars_fragment,DT("linearToOutputTexel",n.outputEncoding),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(cl).join(`
`)),r=Dp(r),r=L_(r,n),r=z_(r,n),o=Dp(o),o=L_(o,n),o=z_(o,n),r=O_(r),o=O_(o),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",n.glslVersion===a_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===a_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=v+m+r,_=v+g+o,S=R_(a,35633,y),C=R_(a,35632,_);if(a.attachShader(p,S),a.attachShader(p,C),n.index0AttributeName!==void 0?a.bindAttribLocation(p,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(p,0,"position"),a.linkProgram(p),t.debug.checkShaderErrors){let w=a.getProgramInfoLog(p).trim(),R=a.getShaderInfoLog(S).trim(),U=a.getShaderInfoLog(C).trim(),B=!0,N=!0;if(a.getProgramParameter(p,35714)===!1){B=!1;let L=D_(a,S,"vertex"),H=D_(a,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(p,35715)+`

Program Info Log: `+w+`
`+L+`
`+H)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(R===""||U==="")&&(N=!1);N&&(this.diagnostics={runnable:B,programLog:w,vertexShader:{log:R,prefix:m},fragmentShader:{log:U,prefix:g}})}a.deleteShader(S),a.deleteShader(C);let T;this.getUniforms=function(){return T===void 0&&(T=new Hr(a,p)),T};let b;return this.getAttributes=function(){return b===void 0&&(b=NT(a,p)),b},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(p),this.program=void 0},this.name=n.shaderName,this.id=AT++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=C,this}var qT=0,Lp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(n),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new zp(e),n.set(e,i)),i}},zp=class{constructor(e){this.id=qT++,this.code=e,this.usedTimes=0}};function XT(t,e,n,i,a,s,r){let o=new Ru,l=new Lp,c=[],f=a.isWebGL2,h=a.logarithmicDepthBuffer,u=a.vertexTextures,d=a.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b,w,R,U,B){let N=U.fog,L=B.geometry,H=b.isMeshStandardMaterial?U.environment:null,J=(b.isMeshStandardMaterial?n:e).get(b.envMap||H),Q=J&&J.mapping===Bu?J.image.height:null,G=x[b.type];b.precision!==null&&(d=a.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=j!==void 0?j.length:0,ce=0;L.morphAttributes.position!==void 0&&(ce=1),L.morphAttributes.normal!==void 0&&(ce=2),L.morphAttributes.color!==void 0&&(ce=3);let z,K,se,$;if(G){let we=_i[G];z=we.vertexShader,K=we.fragmentShader}else z=b.vertexShader,K=b.fragmentShader,l.update(b),se=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);let I=t.getRenderTarget(),ge=b.alphaTest>0,re=b.clearcoat>0,he=b.iridescence>0;return{isWebGL2:f,shaderID:G,shaderName:b.type,vertexShader:z,fragmentShader:K,defines:b.defines,customVertexShaderID:se,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,instancing:B.isInstancedMesh===!0,instancingColor:B.isInstancedMesh===!0&&B.instanceColor!==null,supportsVertexTextures:u,outputEncoding:I===null?t.outputEncoding:I.isXRRenderTarget===!0?I.texture.encoding:Ms,map:!!b.map,matcap:!!b.matcap,envMap:!!J,envMapMode:J&&J.mapping,envMapCubeUVHeight:Q,lightMap:!!b.lightMap,aoMap:!!b.aoMap,emissiveMap:!!b.emissiveMap,bumpMap:!!b.bumpMap,normalMap:!!b.normalMap,objectSpaceNormalMap:b.normalMapType===w2,tangentSpaceNormalMap:b.normalMapType===S2,decodeVideoTexture:!!b.map&&b.map.isVideoTexture===!0&&b.map.encoding===ht,clearcoat:re,clearcoatMap:re&&!!b.clearcoatMap,clearcoatRoughnessMap:re&&!!b.clearcoatRoughnessMap,clearcoatNormalMap:re&&!!b.clearcoatNormalMap,iridescence:he,iridescenceMap:he&&!!b.iridescenceMap,iridescenceThicknessMap:he&&!!b.iridescenceThicknessMap,displacementMap:!!b.displacementMap,roughnessMap:!!b.roughnessMap,metalnessMap:!!b.metalnessMap,specularMap:!!b.specularMap,specularIntensityMap:!!b.specularIntensityMap,specularColorMap:!!b.specularColorMap,opaque:b.transparent===!1&&b.blending===Ba,alphaMap:!!b.alphaMap,alphaTest:ge,gradientMap:!!b.gradientMap,sheen:b.sheen>0,sheenColorMap:!!b.sheenColorMap,sheenRoughnessMap:!!b.sheenRoughnessMap,transmission:b.transmission>0,transmissionMap:!!b.transmissionMap,thicknessMap:!!b.thicknessMap,combine:b.combine,vertexTangents:!!b.normalMap&&!!L.attributes.tangent,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUvs:!!b.map||!!b.bumpMap||!!b.normalMap||!!b.specularMap||!!b.alphaMap||!!b.emissiveMap||!!b.roughnessMap||!!b.metalnessMap||!!b.clearcoatMap||!!b.clearcoatRoughnessMap||!!b.clearcoatNormalMap||!!b.iridescenceMap||!!b.iridescenceThicknessMap||!!b.displacementMap||!!b.transmissionMap||!!b.thicknessMap||!!b.specularIntensityMap||!!b.specularColorMap||!!b.sheenColorMap||!!b.sheenRoughnessMap,uvsVertexOnly:!(b.map||b.bumpMap||b.normalMap||b.specularMap||b.alphaMap||b.emissiveMap||b.roughnessMap||b.metalnessMap||b.clearcoatNormalMap||b.iridescenceMap||b.iridescenceThicknessMap||b.transmission>0||b.transmissionMap||b.thicknessMap||b.specularIntensityMap||b.specularColorMap||b.sheen>0||b.sheenColorMap||b.sheenRoughnessMap)&&!!b.displacementMap,fog:!!N,useFog:b.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:!!b.flatShading,sizeAttenuation:b.sizeAttenuation,logarithmicDepthBuffer:h,skinning:B.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ce,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:b.toneMapped?t.toneMapping:$i,physicallyCorrectLights:t.physicallyCorrectLights,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ua,flipSided:b.side===In,useDepthPacking:!!b.depthPacking,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:b.extensions&&b.extensions.derivatives,extensionFragDepth:b.extensions&&b.extensions.fragDepth,extensionDrawBuffers:b.extensions&&b.extensions.drawBuffers,extensionShaderTextureLOD:b.extensions&&b.extensions.shaderTextureLOD,rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),customProgramCacheKey:b.customProgramCacheKey()}}function m(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(w,b),v(w,b),w.push(t.outputEncoding)),w.push(b.customProgramCacheKey),w.join()}function g(b,w){b.push(w.precision),b.push(w.outputEncoding),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.combine),b.push(w.vertexUvs),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function v(b,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.map&&o.enable(4),w.matcap&&o.enable(5),w.envMap&&o.enable(6),w.lightMap&&o.enable(7),w.aoMap&&o.enable(8),w.emissiveMap&&o.enable(9),w.bumpMap&&o.enable(10),w.normalMap&&o.enable(11),w.objectSpaceNormalMap&&o.enable(12),w.tangentSpaceNormalMap&&o.enable(13),w.clearcoat&&o.enable(14),w.clearcoatMap&&o.enable(15),w.clearcoatRoughnessMap&&o.enable(16),w.clearcoatNormalMap&&o.enable(17),w.iridescence&&o.enable(18),w.iridescenceMap&&o.enable(19),w.iridescenceThicknessMap&&o.enable(20),w.displacementMap&&o.enable(21),w.specularMap&&o.enable(22),w.roughnessMap&&o.enable(23),w.metalnessMap&&o.enable(24),w.gradientMap&&o.enable(25),w.alphaMap&&o.enable(26),w.alphaTest&&o.enable(27),w.vertexColors&&o.enable(28),w.vertexAlphas&&o.enable(29),w.vertexUvs&&o.enable(30),w.vertexTangents&&o.enable(31),w.uvsVertexOnly&&o.enable(32),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.physicallyCorrectLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.specularIntensityMap&&o.enable(15),w.specularColorMap&&o.enable(16),w.transmission&&o.enable(17),w.transmissionMap&&o.enable(18),w.thicknessMap&&o.enable(19),w.sheen&&o.enable(20),w.sheenColorMap&&o.enable(21),w.sheenRoughnessMap&&o.enable(22),w.decodeVideoTexture&&o.enable(23),w.opaque&&o.enable(24),b.push(o.mask)}function y(b){let w=x[b.type],R;if(w){let U=_i[w];R=H2.clone(U.uniforms)}else R=b.uniforms;return R}function _(b,w){let R;for(let U=0,B=c.length;U<B;U++){let N=c[U];if(N.cacheKey===w){R=N,++R.usedTimes;break}}return R===void 0&&(R=new WT(t,w,b,s),c.push(R)),R}function S(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),b.destroy()}}function C(b){l.remove(b)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:_,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:T}}function YT(){let t=new WeakMap;function e(s){let r=t.get(s);return r===void 0&&(r={},t.set(s,r)),r}function n(s){t.delete(s)}function i(s,r,o){t.get(s)[r]=o}function a(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:a}}function ZT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function I_(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function P_(){let t=[],e=0,n=[],i=[],a=[];function s(){e=0,n.length=0,i.length=0,a.length=0}function r(h,u,d,x,p,m){let g=t[e];return g===void 0?(g={id:h.id,object:h,geometry:u,material:d,groupOrder:x,renderOrder:h.renderOrder,z:p,group:m},t[e]=g):(g.id=h.id,g.object=h,g.geometry=u,g.material=d,g.groupOrder=x,g.renderOrder=h.renderOrder,g.z=p,g.group=m),e++,g}function o(h,u,d,x,p,m){let g=r(h,u,d,x,p,m);d.transmission>0?i.push(g):d.transparent===!0?a.push(g):n.push(g)}function l(h,u,d,x,p,m){let g=r(h,u,d,x,p,m);d.transmission>0?i.unshift(g):d.transparent===!0?a.unshift(g):n.unshift(g)}function c(h,u){n.length>1&&n.sort(h||ZT),i.length>1&&i.sort(u||I_),a.length>1&&a.sort(u||I_)}function f(){for(let h=e,u=t.length;h<u;h++){let d=t[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:a,init:s,push:o,unshift:l,finish:f,sort:c}}function JT(){let t=new WeakMap;function e(i,a){let s=t.get(i),r;return s===void 0?(r=new P_,t.set(i,[r])):a>=s.length?(r=new P_,s.push(r)):r=s[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}function QT(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new F,color:new qe};break;case"SpotLight":n={position:new F,direction:new F,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=n,n}}}function jT(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var KT=0;function $T(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function eA(t,e){let n=new QT,i=jT(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let f=0;f<9;f++)a.probe.push(new F);let s=new F,r=new $t,o=new $t;function l(f,h){let u=0,d=0,x=0;for(let U=0;U<9;U++)a.probe[U].set(0,0,0);let p=0,m=0,g=0,v=0,y=0,_=0,S=0,C=0,T=0,b=0;f.sort($T);let w=h!==!0?Math.PI:1;for(let U=0,B=f.length;U<B;U++){let N=f[U],L=N.color,H=N.intensity,J=N.distance,Q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=L.r*H*w,d+=L.g*H*w,x+=L.b*H*w;else if(N.isLightProbe)for(let G=0;G<9;G++)a.probe[G].addScaledVector(N.sh.coefficients[G],H);else if(N.isDirectionalLight){let G=n.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity*w),N.castShadow){let j=N.shadow,W=i.get(N);W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,a.directionalShadow[p]=W,a.directionalShadowMap[p]=Q,a.directionalShadowMatrix[p]=N.shadow.matrix,_++}a.directional[p]=G,p++}else if(N.isSpotLight){let G=n.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(L).multiplyScalar(H*w),G.distance=J,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,a.spot[g]=G;let j=N.shadow;if(N.map&&(a.spotLightMap[T]=N.map,T++,j.updateMatrices(N),N.castShadow&&b++),a.spotLightMatrix[g]=j.matrix,N.castShadow){let W=i.get(N);W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,a.spotShadow[g]=W,a.spotShadowMap[g]=Q,C++}g++}else if(N.isRectAreaLight){let G=n.get(N);G.color.copy(L).multiplyScalar(H),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),a.rectArea[v]=G,v++}else if(N.isPointLight){let G=n.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity*w),G.distance=N.distance,G.decay=N.decay,N.castShadow){let j=N.shadow,W=i.get(N);W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,a.pointShadow[m]=W,a.pointShadowMap[m]=Q,a.pointShadowMatrix[m]=N.shadow.matrix,S++}a.point[m]=G,m++}else if(N.isHemisphereLight){let G=n.get(N);G.skyColor.copy(N.color).multiplyScalar(H*w),G.groundColor.copy(N.groundColor).multiplyScalar(H*w),a.hemi[y]=G,y++}}v>0&&(e.isWebGL2||t.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=ue.LTC_FLOAT_1,a.rectAreaLTC2=ue.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(a.rectAreaLTC1=ue.LTC_HALF_1,a.rectAreaLTC2=ue.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),a.ambient[0]=u,a.ambient[1]=d,a.ambient[2]=x;let R=a.hash;(R.directionalLength!==p||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==v||R.hemiLength!==y||R.numDirectionalShadows!==_||R.numPointShadows!==S||R.numSpotShadows!==C||R.numSpotMaps!==T)&&(a.directional.length=p,a.spot.length=g,a.rectArea.length=v,a.point.length=m,a.hemi.length=y,a.directionalShadow.length=_,a.directionalShadowMap.length=_,a.pointShadow.length=S,a.pointShadowMap.length=S,a.spotShadow.length=C,a.spotShadowMap.length=C,a.directionalShadowMatrix.length=_,a.pointShadowMatrix.length=S,a.spotLightMatrix.length=C+T-b,a.spotLightMap.length=T,a.numSpotLightShadowsWithMaps=b,R.directionalLength=p,R.pointLength=m,R.spotLength=g,R.rectAreaLength=v,R.hemiLength=y,R.numDirectionalShadows=_,R.numPointShadows=S,R.numSpotShadows=C,R.numSpotMaps=T,a.version=KT++)}function c(f,h){let u=0,d=0,x=0,p=0,m=0,g=h.matrixWorldInverse;for(let v=0,y=f.length;v<y;v++){let _=f[v];if(_.isDirectionalLight){let S=a.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(_.isSpotLight){let S=a.spot[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),x++}else if(_.isRectAreaLight){let S=a.rectArea[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let S=a.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let S=a.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:l,setupView:c,state:a}}function U_(t,e){let n=new eA(t,e),i=[],a=[];function s(){i.length=0,a.length=0}function r(h){i.push(h)}function o(h){a.push(h)}function l(h){n.setup(i,h)}function c(h){n.setupView(i,h)}return{init:s,state:{lightsArray:i,shadowsArray:a,lights:n},setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function tA(t,e){let n=new WeakMap;function i(s,r=0){let o=n.get(s),l;return o===void 0?(l=new U_(t,e),n.set(s,[l])):r>=o.length?(l=new U_(t,e),o.push(l)):l=o[r],l}function a(){n=new WeakMap}return{get:i,dispose:a}}var Op=class extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Np=class extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new F,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},nA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function aA(t,e,n){let i=new Iu,a=new $e,s=new $e,r=new Zt,o=new Op({depthPacking:M2}),l=new Np,c={},f=n.maxTextureSize,h={[Ha]:In,[In]:Ha,[Ua]:Ua},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:nA,fragmentShader:iA}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new ws;x.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Qn(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=B_,this.render=function(_,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let T=t.getRenderTarget(),b=t.getActiveCubeFace(),w=t.getActiveMipmapLevel(),R=t.state;R.setBlending(bi),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);for(let U=0,B=_.length;U<B;U++){let N=_[U],L=N.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;a.copy(L.mapSize);let H=L.getFrameExtents();if(a.multiply(H),s.copy(L.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/H.x),a.x=s.x*H.x,L.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/H.y),a.y=s.y*H.y,L.mapSize.y=s.y)),L.map===null){let Q=this.type!==ll?{minFilter:Vt,magFilter:Vt}:{};L.map=new ri(a.x,a.y,Q),L.map.texture.name=N.name+".shadowMap",L.camera.updateProjectionMatrix()}t.setRenderTarget(L.map),t.clear();let J=L.getViewportCount();for(let Q=0;Q<J;Q++){let G=L.getViewport(Q);r.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),R.viewport(r),L.updateMatrices(N,Q),i=L.getFrustum(),y(S,C,L.camera,N,this.type)}L.isPointLightShadow!==!0&&this.type===ll&&g(L,C),L.needsUpdate=!1}m.needsUpdate=!1,t.setRenderTarget(T,b,w)};function g(_,S){let C=e.update(p);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new ri(a.x,a.y)),u.uniforms.shadow_pass.value=_.map.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,t.setRenderTarget(_.mapPass),t.clear(),t.renderBufferDirect(S,null,C,u,p,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,t.setRenderTarget(_.map),t.clear(),t.renderBufferDirect(S,null,C,d,p,null)}function v(_,S,C,T,b,w){let R=null,U=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(U!==void 0)R=U;else if(R=C.isPointLight===!0?l:o,t.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let B=R.uuid,N=S.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let H=L[N];H===void 0&&(H=R.clone(),L[N]=H),R=H}return R.visible=S.visible,R.wireframe=S.wireframe,w===ll?R.side=S.shadowSide!==null?S.shadowSide:S.side:R.side=S.shadowSide!==null?S.shadowSide:h[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,C.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(R.referencePosition.setFromMatrixPosition(C.matrixWorld),R.nearDistance=T,R.farDistance=b),R}function y(_,S,C,T,b){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===ll)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);let U=e.update(_),B=_.material;if(Array.isArray(B)){let N=U.groups;for(let L=0,H=N.length;L<H;L++){let J=N[L],Q=B[J.materialIndex];if(Q&&Q.visible){let G=v(_,Q,T,C.near,C.far,b);t.renderBufferDirect(C,null,U,G,_,J)}}}else if(B.visible){let N=v(_,B,T,C.near,C.far,b);t.renderBufferDirect(C,null,U,N,_,null)}}let R=_.children;for(let U=0,B=R.length;U<B;U++)y(R[U],S,C,T,b)}}function sA(t,e,n){let i=n.isWebGL2;function a(){let D=!1,q=new Zt,ie=null,ye=new Zt(0,0,0,0);return{setMask:function(Me){ie!==Me&&!D&&(t.colorMask(Me,Me,Me,Me),ie=Me)},setLocked:function(Me){D=Me},setClear:function(Me,Ke,Pt,Jt,ka){ka===!0&&(Me*=Jt,Ke*=Jt,Pt*=Jt),q.set(Me,Ke,Pt,Jt),ye.equals(q)===!1&&(t.clearColor(Me,Ke,Pt,Jt),ye.copy(q))},reset:function(){D=!1,ie=null,ye.set(-1,0,0,0)}}}function s(){let D=!1,q=null,ie=null,ye=null;return{setTest:function(Me){Me?ge(2929):re(2929)},setMask:function(Me){q!==Me&&!D&&(t.depthMask(Me),q=Me)},setFunc:function(Me){if(ie!==Me){switch(Me){case qS:t.depthFunc(512);break;case XS:t.depthFunc(519);break;case YS:t.depthFunc(513);break;case gp:t.depthFunc(515);break;case ZS:t.depthFunc(514);break;case JS:t.depthFunc(518);break;case QS:t.depthFunc(516);break;case jS:t.depthFunc(517);break;default:t.depthFunc(515)}ie=Me}},setLocked:function(Me){D=Me},setClear:function(Me){ye!==Me&&(t.clearDepth(Me),ye=Me)},reset:function(){D=!1,q=null,ie=null,ye=null}}}function r(){let D=!1,q=null,ie=null,ye=null,Me=null,Ke=null,Pt=null,Jt=null,ka=null;return{setTest:function(dt){D||(dt?ge(2960):re(2960))},setMask:function(dt){q!==dt&&!D&&(t.stencilMask(dt),q=dt)},setFunc:function(dt,Si,Pn){(ie!==dt||ye!==Si||Me!==Pn)&&(t.stencilFunc(dt,Si,Pn),ie=dt,ye=Si,Me=Pn)},setOp:function(dt,Si,Pn){(Ke!==dt||Pt!==Si||Jt!==Pn)&&(t.stencilOp(dt,Si,Pn),Ke=dt,Pt=Si,Jt=Pn)},setLocked:function(dt){D=dt},setClear:function(dt){ka!==dt&&(t.clearStencil(dt),ka=dt)},reset:function(){D=!1,q=null,ie=null,ye=null,Me=null,Ke=null,Pt=null,Jt=null,ka=null}}}let o=new a,l=new s,c=new r,f=new WeakMap,h=new WeakMap,u={},d={},x=new WeakMap,p=[],m=null,g=!1,v=null,y=null,_=null,S=null,C=null,T=null,b=null,w=!1,R=null,U=null,B=null,N=null,L=null,H=t.getParameter(35661),J=!1,Q=0,G=t.getParameter(7938);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),J=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),J=Q>=2);let j=null,W={},ce=t.getParameter(3088),z=t.getParameter(2978),K=new Zt().fromArray(ce),se=new Zt().fromArray(z);function $(D,q,ie){let ye=new Uint8Array(4),Me=t.createTexture();t.bindTexture(D,Me),t.texParameteri(D,10241,9728),t.texParameteri(D,10240,9728);for(let Ke=0;Ke<ie;Ke++)t.texImage2D(q+Ke,0,6408,1,1,0,6408,5121,ye);return Me}let I={};I[3553]=$(3553,3553,1),I[34067]=$(34067,34069,6),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ge(2929),l.setFunc(gp),Pe(!1),st(wx),ge(2884),je(bi);function ge(D){u[D]!==!0&&(t.enable(D),u[D]=!0)}function re(D){u[D]!==!1&&(t.disable(D),u[D]=!1)}function he(D,q){return d[D]!==q?(t.bindFramebuffer(D,q),d[D]=q,i&&(D===36009&&(d[36160]=q),D===36160&&(d[36009]=q)),!0):!1}function te(D,q){let ie=p,ye=!1;if(D)if(ie=x.get(q),ie===void 0&&(ie=[],x.set(q,ie)),D.isWebGLMultipleRenderTargets){let Me=D.texture;if(ie.length!==Me.length||ie[0]!==36064){for(let Ke=0,Pt=Me.length;Ke<Pt;Ke++)ie[Ke]=36064+Ke;ie.length=Me.length,ye=!0}}else ie[0]!==36064&&(ie[0]=36064,ye=!0);else ie[0]!==1029&&(ie[0]=1029,ye=!0);ye&&(n.isWebGL2?t.drawBuffers(ie):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ie))}function we(D){return m!==D?(t.useProgram(D),m=D,!0):!1}let Se={[Ir]:32774,[NS]:32778,[IS]:32779};if(i)Se[Cx]=32775,Se[Rx]=32776;else{let D=e.get("EXT_blend_minmax");D!==null&&(Se[Cx]=D.MIN_EXT,Se[Rx]=D.MAX_EXT)}let _e={[PS]:0,[US]:1,[BS]:768,[H_]:770,[WS]:776,[VS]:774,[FS]:772,[HS]:769,[F_]:771,[kS]:775,[GS]:773};function je(D,q,ie,ye,Me,Ke,Pt,Jt){if(D===bi){g===!0&&(re(3042),g=!1);return}if(g===!1&&(ge(3042),g=!0),D!==OS){if(D!==v||Jt!==w){if((y!==Ir||C!==Ir)&&(t.blendEquation(32774),y=Ir,C=Ir),Jt)switch(D){case Ba:t.blendFuncSeparate(1,771,1,771);break;case Ex:t.blendFunc(1,1);break;case Tx:t.blendFuncSeparate(0,769,0,1);break;case Ax:t.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ba:t.blendFuncSeparate(770,771,1,771);break;case Ex:t.blendFunc(770,1);break;case Tx:t.blendFuncSeparate(0,769,0,1);break;case Ax:t.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,S=null,T=null,b=null,v=D,w=Jt}return}Me=Me||q,Ke=Ke||ie,Pt=Pt||ye,(q!==y||Me!==C)&&(t.blendEquationSeparate(Se[q],Se[Me]),y=q,C=Me),(ie!==_||ye!==S||Ke!==T||Pt!==b)&&(t.blendFuncSeparate(_e[ie],_e[ye],_e[Ke],_e[Pt]),_=ie,S=ye,T=Ke,b=Pt),v=D,w=!1}function le(D,q){D.side===Ua?re(2884):ge(2884);let ie=D.side===In;q&&(ie=!ie),Pe(ie),D.blending===Ba&&D.transparent===!1?je(bi):je(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let ye=D.stencilWrite;c.setTest(ye),ye&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ae(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ge(32926):re(32926)}function Pe(D){R!==D&&(D?t.frontFace(2304):t.frontFace(2305),R=D)}function st(D){D!==DS?(ge(2884),D!==U&&(D===wx?t.cullFace(1029):D===LS?t.cullFace(1028):t.cullFace(1032))):re(2884),U=D}function Ze(D){D!==B&&(J&&t.lineWidth(D),B=D)}function Ae(D,q,ie){D?(ge(32823),(N!==q||L!==ie)&&(t.polygonOffset(q,ie),N=q,L=ie)):re(32823)}function It(D){D?ge(3089):re(3089)}function Mt(D){D===void 0&&(D=33984+H-1),j!==D&&(t.activeTexture(D),j=D)}function A(D,q,ie){ie===void 0&&(j===null?ie=33984+H-1:ie=j);let ye=W[ie];ye===void 0&&(ye={type:void 0,texture:void 0},W[ie]=ye),(ye.type!==D||ye.texture!==q)&&(j!==ie&&(t.activeTexture(ie),j=ie),t.bindTexture(D,q||I[D]),ye.type=D,ye.texture=q)}function M(){let D=W[j];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function V(){try{t.compressedTexImage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{t.compressedTexImage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{t.texSubImage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{t.texSubImage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{t.texStorage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{t.texStorage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{t.texImage2D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{t.texImage3D.apply(t,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(D){K.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function be(D){se.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),se.copy(D))}function Le(D,q){let ie=h.get(q);ie===void 0&&(ie=new WeakMap,h.set(q,ie));let ye=ie.get(D);ye===void 0&&(ye=t.getUniformBlockIndex(q,D.name),ie.set(D,ye))}function Xe(D,q){let ye=h.get(q).get(D);f.get(q)!==ye&&(t.uniformBlockBinding(q,ye,D.__bindingPointIndex),f.set(q,ye))}function rt(){t.disable(3042),t.disable(2884),t.disable(2929),t.disable(32823),t.disable(3089),t.disable(2960),t.disable(32926),t.blendEquation(32774),t.blendFunc(1,0),t.blendFuncSeparate(1,0,1,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(513),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(519,0,4294967295),t.stencilOp(7680,7680,7680),t.clearStencil(0),t.cullFace(1029),t.frontFace(2305),t.polygonOffset(0,0),t.activeTexture(33984),t.bindFramebuffer(36160,null),i===!0&&(t.bindFramebuffer(36009,null),t.bindFramebuffer(36008,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},j=null,W={},d={},x=new WeakMap,p=[],m=null,g=!1,v=null,y=null,_=null,S=null,C=null,T=null,b=null,w=!1,R=null,U=null,B=null,N=null,L=null,K.set(0,0,t.canvas.width,t.canvas.height),se.set(0,0,t.canvas.width,t.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ge,disable:re,bindFramebuffer:he,drawBuffers:te,useProgram:we,setBlending:je,setMaterial:le,setFlipSided:Pe,setCullFace:st,setLineWidth:Ze,setPolygonOffset:Ae,setScissorTest:It,activeTexture:Mt,bindTexture:A,unbindTexture:M,compressedTexImage2D:V,compressedTexImage3D:ne,texImage2D:me,texImage3D:ee,updateUBOMapping:Le,uniformBlockBinding:Xe,texStorage2D:k,texStorage3D:ve,texSubImage2D:oe,texSubImage3D:pe,compressedTexSubImage2D:de,compressedTexSubImage3D:ae,scissor:fe,viewport:be,reset:rt}}function rA(t,e,n,i,a,s,r){let o=a.isWebGL2,l=a.maxTextures,c=a.maxCubemapSize,f=a.maxTextureSize,h=a.maxSamples,u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new WeakMap,p,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,M){return g?new OffscreenCanvas(A,M):wu("canvas")}function y(A,M,V,ne){let oe=1;if((A.width>ne||A.height>ne)&&(oe=ne/Math.max(A.width,A.height)),oe<1||M===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let pe=M?Mp:Math.floor,de=pe(oe*A.width),ae=pe(oe*A.height);p===void 0&&(p=v(de,ae));let k=V?v(de,ae):p;return k.width=de,k.height=ae,k.getContext("2d").drawImage(A,0,0,de,ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+de+"x"+ae+")."),k}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function _(A){return r_(A.width)&&r_(A.height)}function S(A){return o?!1:A.wrapS!==ai||A.wrapT!==ai||A.minFilter!==Vt&&A.minFilter!==Jn}function C(A,M){return A.generateMipmaps&&M&&A.minFilter!==Vt&&A.minFilter!==Jn}function T(A){t.generateMipmap(A)}function b(A,M,V,ne,oe=!1){if(o===!1)return M;if(A!==null){if(t[A]!==void 0)return t[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe=M;return M===6403&&(V===5126&&(pe=33326),V===5131&&(pe=33325),V===5121&&(pe=33321)),M===33319&&(V===5126&&(pe=33328),V===5131&&(pe=33327),V===5121&&(pe=33323)),M===6408&&(V===5126&&(pe=34836),V===5131&&(pe=34842),V===5121&&(pe=ne===ht&&oe===!1?35907:32856),V===32819&&(pe=32854),V===32820&&(pe=32855)),(pe===33325||pe===33326||pe===33327||pe===33328||pe===34842||pe===34836)&&e.get("EXT_color_buffer_float"),pe}function w(A,M,V){return C(A,V)===!0||A.isFramebufferTexture&&A.minFilter!==Vt&&A.minFilter!==Jn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function R(A){return A===Vt||A===Dx||A===Ud?9728:9729}function U(A){let M=A.target;M.removeEventListener("dispose",U),N(M),M.isVideoTexture&&x.delete(M)}function B(A){let M=A.target;M.removeEventListener("dispose",B),H(M)}function N(A){let M=i.get(A);if(M.__webglInit===void 0)return;let V=A.source,ne=m.get(V);if(ne){let oe=ne[M.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&L(A),Object.keys(ne).length===0&&m.delete(V)}i.remove(A)}function L(A){let M=i.get(A);t.deleteTexture(M.__webglTexture);let V=A.source,ne=m.get(V);delete ne[M.__cacheKey],r.memory.textures--}function H(A){let M=A.texture,V=i.get(A),ne=i.get(M);if(ne.__webglTexture!==void 0&&(t.deleteTexture(ne.__webglTexture),r.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++)t.deleteFramebuffer(V.__webglFramebuffer[oe]),V.__webglDepthbuffer&&t.deleteRenderbuffer(V.__webglDepthbuffer[oe]);else{if(t.deleteFramebuffer(V.__webglFramebuffer),V.__webglDepthbuffer&&t.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&t.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let oe=0;oe<V.__webglColorRenderbuffer.length;oe++)V.__webglColorRenderbuffer[oe]&&t.deleteRenderbuffer(V.__webglColorRenderbuffer[oe]);V.__webglDepthRenderbuffer&&t.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let oe=0,pe=M.length;oe<pe;oe++){let de=i.get(M[oe]);de.__webglTexture&&(t.deleteTexture(de.__webglTexture),r.memory.textures--),i.remove(M[oe])}i.remove(M),i.remove(A)}let J=0;function Q(){J=0}function G(){let A=J;return A>=l&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+l),J+=1,A}function j(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.encoding),M.join()}function W(A,M){let V=i.get(A);if(A.isVideoTexture&&It(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let ne=A.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(V,A,M);return}}n.bindTexture(3553,V.__webglTexture,33984+M)}function ce(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){re(V,A,M);return}n.bindTexture(35866,V.__webglTexture,33984+M)}function z(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){re(V,A,M);return}n.bindTexture(32879,V.__webglTexture,33984+M)}function K(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){he(V,A,M);return}n.bindTexture(34067,V.__webglTexture,33984+M)}let se={[xp]:10497,[ai]:33071,[_p]:33648},$={[Vt]:9728,[Dx]:9984,[Ud]:9986,[Jn]:9729,[s2]:9985,[hl]:9987};function I(A,M,V){if(V?(t.texParameteri(A,10242,se[M.wrapS]),t.texParameteri(A,10243,se[M.wrapT]),(A===32879||A===35866)&&t.texParameteri(A,32882,se[M.wrapR]),t.texParameteri(A,10240,$[M.magFilter]),t.texParameteri(A,10241,$[M.minFilter])):(t.texParameteri(A,10242,33071),t.texParameteri(A,10243,33071),(A===32879||A===35866)&&t.texParameteri(A,32882,33071),(M.wrapS!==ai||M.wrapT!==ai)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(A,10240,R(M.magFilter)),t.texParameteri(A,10241,R(M.minFilter)),M.minFilter!==Vt&&M.minFilter!==Jn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){let ne=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===Vt||M.minFilter!==Ud&&M.minFilter!==hl||M.type===Ki&&e.has("OES_texture_float_linear")===!1||o===!1&&M.type===bs&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||i.get(M).__currentAnisotropy)&&(t.texParameterf(A,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy)}}function ge(A,M){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",U));let ne=M.source,oe=m.get(ne);oe===void 0&&(oe={},m.set(ne,oe));let pe=j(M);if(pe!==A.__cacheKey){oe[pe]===void 0&&(oe[pe]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,V=!0),oe[pe].usedTimes++;let de=oe[A.__cacheKey];de!==void 0&&(oe[A.__cacheKey].usedTimes--,de.usedTimes===0&&L(M)),A.__cacheKey=pe,A.__webglTexture=oe[pe].texture}return V}function re(A,M,V){let ne=3553;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=35866),M.isData3DTexture&&(ne=32879);let oe=ge(A,M),pe=M.source;n.bindTexture(ne,A.__webglTexture,33984+V);let de=i.get(pe);if(pe.version!==de.__version||oe===!0){n.activeTexture(33984+V),t.pixelStorei(37440,M.flipY),t.pixelStorei(37441,M.premultiplyAlpha),t.pixelStorei(3317,M.unpackAlignment),t.pixelStorei(37443,0);let ae=S(M)&&_(M.image)===!1,k=y(M.image,ae,!1,f);k=Mt(M,k);let ve=_(k)||o,me=s.convert(M.format,M.encoding),ee=s.convert(M.type),fe=b(M.internalFormat,me,ee,M.encoding,M.isVideoTexture);I(ne,M,ve);let be,Le=M.mipmaps,Xe=o&&M.isVideoTexture!==!0,rt=de.__version===void 0||oe===!0,D=w(M,k,ve);if(M.isDepthTexture)fe=6402,o?M.type===Ki?fe=36012:M.type===ys?fe=33190:M.type===Br?fe=35056:fe=33189:M.type===Ki&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===xs&&fe===6402&&M.type!==k_&&M.type!==ys&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=ys,ee=s.convert(M.type)),M.format===Vr&&fe===6402&&(fe=34041,M.type!==Br&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Br,ee=s.convert(M.type))),rt&&(Xe?n.texStorage2D(3553,1,fe,k.width,k.height):n.texImage2D(3553,0,fe,k.width,k.height,0,me,ee,null));else if(M.isDataTexture)if(Le.length>0&&ve){Xe&&rt&&n.texStorage2D(3553,D,fe,Le[0].width,Le[0].height);for(let q=0,ie=Le.length;q<ie;q++)be=Le[q],Xe?n.texSubImage2D(3553,q,0,0,be.width,be.height,me,ee,be.data):n.texImage2D(3553,q,fe,be.width,be.height,0,me,ee,be.data);M.generateMipmaps=!1}else Xe?(rt&&n.texStorage2D(3553,D,fe,k.width,k.height),n.texSubImage2D(3553,0,0,0,k.width,k.height,me,ee,k.data)):n.texImage2D(3553,0,fe,k.width,k.height,0,me,ee,k.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Xe&&rt&&n.texStorage3D(35866,D,fe,Le[0].width,Le[0].height,k.depth);for(let q=0,ie=Le.length;q<ie;q++)be=Le[q],M.format!==On?me!==null?Xe?n.compressedTexSubImage3D(35866,q,0,0,0,be.width,be.height,k.depth,me,be.data,0,0):n.compressedTexImage3D(35866,q,fe,be.width,be.height,k.depth,0,be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?n.texSubImage3D(35866,q,0,0,0,be.width,be.height,k.depth,me,ee,be.data):n.texImage3D(35866,q,fe,be.width,be.height,k.depth,0,me,ee,be.data)}else{Xe&&rt&&n.texStorage2D(3553,D,fe,Le[0].width,Le[0].height);for(let q=0,ie=Le.length;q<ie;q++)be=Le[q],M.format!==On?me!==null?Xe?n.compressedTexSubImage2D(3553,q,0,0,be.width,be.height,me,be.data):n.compressedTexImage2D(3553,q,fe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?n.texSubImage2D(3553,q,0,0,be.width,be.height,me,ee,be.data):n.texImage2D(3553,q,fe,be.width,be.height,0,me,ee,be.data)}else if(M.isDataArrayTexture)Xe?(rt&&n.texStorage3D(35866,D,fe,k.width,k.height,k.depth),n.texSubImage3D(35866,0,0,0,0,k.width,k.height,k.depth,me,ee,k.data)):n.texImage3D(35866,0,fe,k.width,k.height,k.depth,0,me,ee,k.data);else if(M.isData3DTexture)Xe?(rt&&n.texStorage3D(32879,D,fe,k.width,k.height,k.depth),n.texSubImage3D(32879,0,0,0,0,k.width,k.height,k.depth,me,ee,k.data)):n.texImage3D(32879,0,fe,k.width,k.height,k.depth,0,me,ee,k.data);else if(M.isFramebufferTexture){if(rt)if(Xe)n.texStorage2D(3553,D,fe,k.width,k.height);else{let q=k.width,ie=k.height;for(let ye=0;ye<D;ye++)n.texImage2D(3553,ye,fe,q,ie,0,me,ee,null),q>>=1,ie>>=1}}else if(Le.length>0&&ve){Xe&&rt&&n.texStorage2D(3553,D,fe,Le[0].width,Le[0].height);for(let q=0,ie=Le.length;q<ie;q++)be=Le[q],Xe?n.texSubImage2D(3553,q,0,0,me,ee,be):n.texImage2D(3553,q,fe,me,ee,be);M.generateMipmaps=!1}else Xe?(rt&&n.texStorage2D(3553,D,fe,k.width,k.height),n.texSubImage2D(3553,0,0,0,me,ee,k)):n.texImage2D(3553,0,fe,me,ee,k);C(M,ve)&&T(ne),de.__version=pe.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function he(A,M,V){if(M.image.length!==6)return;let ne=ge(A,M),oe=M.source;n.bindTexture(34067,A.__webglTexture,33984+V);let pe=i.get(oe);if(oe.version!==pe.__version||ne===!0){n.activeTexture(33984+V),t.pixelStorei(37440,M.flipY),t.pixelStorei(37441,M.premultiplyAlpha),t.pixelStorei(3317,M.unpackAlignment),t.pixelStorei(37443,0);let de=M.isCompressedTexture||M.image[0].isCompressedTexture,ae=M.image[0]&&M.image[0].isDataTexture,k=[];for(let q=0;q<6;q++)!de&&!ae?k[q]=y(M.image[q],!1,!0,c):k[q]=ae?M.image[q].image:M.image[q],k[q]=Mt(M,k[q]);let ve=k[0],me=_(ve)||o,ee=s.convert(M.format,M.encoding),fe=s.convert(M.type),be=b(M.internalFormat,ee,fe,M.encoding),Le=o&&M.isVideoTexture!==!0,Xe=pe.__version===void 0||ne===!0,rt=w(M,ve,me);I(34067,M,me);let D;if(de){Le&&Xe&&n.texStorage2D(34067,rt,be,ve.width,ve.height);for(let q=0;q<6;q++){D=k[q].mipmaps;for(let ie=0;ie<D.length;ie++){let ye=D[ie];M.format!==On?ee!==null?Le?n.compressedTexSubImage2D(34069+q,ie,0,0,ye.width,ye.height,ee,ye.data):n.compressedTexImage2D(34069+q,ie,be,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?n.texSubImage2D(34069+q,ie,0,0,ye.width,ye.height,ee,fe,ye.data):n.texImage2D(34069+q,ie,be,ye.width,ye.height,0,ee,fe,ye.data)}}}else{D=M.mipmaps,Le&&Xe&&(D.length>0&&rt++,n.texStorage2D(34067,rt,be,k[0].width,k[0].height));for(let q=0;q<6;q++)if(ae){Le?n.texSubImage2D(34069+q,0,0,0,k[q].width,k[q].height,ee,fe,k[q].data):n.texImage2D(34069+q,0,be,k[q].width,k[q].height,0,ee,fe,k[q].data);for(let ie=0;ie<D.length;ie++){let Me=D[ie].image[q].image;Le?n.texSubImage2D(34069+q,ie+1,0,0,Me.width,Me.height,ee,fe,Me.data):n.texImage2D(34069+q,ie+1,be,Me.width,Me.height,0,ee,fe,Me.data)}}else{Le?n.texSubImage2D(34069+q,0,0,0,ee,fe,k[q]):n.texImage2D(34069+q,0,be,ee,fe,k[q]);for(let ie=0;ie<D.length;ie++){let ye=D[ie];Le?n.texSubImage2D(34069+q,ie+1,0,0,ee,fe,ye.image[q]):n.texImage2D(34069+q,ie+1,be,ee,fe,ye.image[q])}}}C(M,me)&&T(34067),pe.__version=oe.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function te(A,M,V,ne,oe){let pe=s.convert(V.format,V.encoding),de=s.convert(V.type),ae=b(V.internalFormat,pe,de,V.encoding);i.get(M).__hasExternalTextures||(oe===32879||oe===35866?n.texImage3D(oe,0,ae,M.width,M.height,M.depth,0,pe,de,null):n.texImage2D(oe,0,ae,M.width,M.height,0,pe,de,null)),n.bindFramebuffer(36160,A),Ae(M)?u.framebufferTexture2DMultisampleEXT(36160,ne,oe,i.get(V).__webglTexture,0,Ze(M)):(oe===3553||oe>=34069&&oe<=34074)&&t.framebufferTexture2D(36160,ne,oe,i.get(V).__webglTexture,0),n.bindFramebuffer(36160,null)}function we(A,M,V){if(t.bindRenderbuffer(36161,A),M.depthBuffer&&!M.stencilBuffer){let ne=33189;if(V||Ae(M)){let oe=M.depthTexture;oe&&oe.isDepthTexture&&(oe.type===Ki?ne=36012:oe.type===ys&&(ne=33190));let pe=Ze(M);Ae(M)?u.renderbufferStorageMultisampleEXT(36161,pe,ne,M.width,M.height):t.renderbufferStorageMultisample(36161,pe,ne,M.width,M.height)}else t.renderbufferStorage(36161,ne,M.width,M.height);t.framebufferRenderbuffer(36160,36096,36161,A)}else if(M.depthBuffer&&M.stencilBuffer){let ne=Ze(M);V&&Ae(M)===!1?t.renderbufferStorageMultisample(36161,ne,35056,M.width,M.height):Ae(M)?u.renderbufferStorageMultisampleEXT(36161,ne,35056,M.width,M.height):t.renderbufferStorage(36161,34041,M.width,M.height),t.framebufferRenderbuffer(36160,33306,36161,A)}else{let ne=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let oe=0;oe<ne.length;oe++){let pe=ne[oe],de=s.convert(pe.format,pe.encoding),ae=s.convert(pe.type),k=b(pe.internalFormat,de,ae,pe.encoding),ve=Ze(M);V&&Ae(M)===!1?t.renderbufferStorageMultisample(36161,ve,k,M.width,M.height):Ae(M)?u.renderbufferStorageMultisampleEXT(36161,ve,k,M.width,M.height):t.renderbufferStorage(36161,k,M.width,M.height)}}t.bindRenderbuffer(36161,null)}function Se(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(36160,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);let ne=i.get(M.depthTexture).__webglTexture,oe=Ze(M);if(M.depthTexture.format===xs)Ae(M)?u.framebufferTexture2DMultisampleEXT(36160,36096,3553,ne,0,oe):t.framebufferTexture2D(36160,36096,3553,ne,0);else if(M.depthTexture.format===Vr)Ae(M)?u.framebufferTexture2DMultisampleEXT(36160,33306,3553,ne,0,oe):t.framebufferTexture2D(36160,33306,3553,ne,0);else throw new Error("Unknown depthTexture format")}function _e(A){let M=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Se(M.__webglFramebuffer,A)}else if(V){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)n.bindFramebuffer(36160,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]=t.createRenderbuffer(),we(M.__webglDepthbuffer[ne],A,!1)}else n.bindFramebuffer(36160,M.__webglFramebuffer),M.__webglDepthbuffer=t.createRenderbuffer(),we(M.__webglDepthbuffer,A,!1);n.bindFramebuffer(36160,null)}function je(A,M,V){let ne=i.get(A);M!==void 0&&te(ne.__webglFramebuffer,A,A.texture,36064,3553),V!==void 0&&_e(A)}function le(A){let M=A.texture,V=i.get(A),ne=i.get(M);A.addEventListener("dispose",B),A.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=t.createTexture()),ne.__version=M.version,r.memory.textures++);let oe=A.isWebGLCubeRenderTarget===!0,pe=A.isWebGLMultipleRenderTargets===!0,de=_(A)||o;if(oe){V.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)V.__webglFramebuffer[ae]=t.createFramebuffer()}else{if(V.__webglFramebuffer=t.createFramebuffer(),pe)if(a.drawBuffers){let ae=A.texture;for(let k=0,ve=ae.length;k<ve;k++){let me=i.get(ae[k]);me.__webglTexture===void 0&&(me.__webglTexture=t.createTexture(),r.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&Ae(A)===!1){let ae=pe?M:[M];V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(36160,V.__webglMultisampledFramebuffer);for(let k=0;k<ae.length;k++){let ve=ae[k];V.__webglColorRenderbuffer[k]=t.createRenderbuffer(),t.bindRenderbuffer(36161,V.__webglColorRenderbuffer[k]);let me=s.convert(ve.format,ve.encoding),ee=s.convert(ve.type),fe=b(ve.internalFormat,me,ee,ve.encoding,A.isXRRenderTarget===!0),be=Ze(A);t.renderbufferStorageMultisample(36161,be,fe,A.width,A.height),t.framebufferRenderbuffer(36160,36064+k,36161,V.__webglColorRenderbuffer[k])}t.bindRenderbuffer(36161,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),we(V.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(36160,null)}}if(oe){n.bindTexture(34067,ne.__webglTexture),I(34067,M,de);for(let ae=0;ae<6;ae++)te(V.__webglFramebuffer[ae],A,M,36064,34069+ae);C(M,de)&&T(34067),n.unbindTexture()}else if(pe){let ae=A.texture;for(let k=0,ve=ae.length;k<ve;k++){let me=ae[k],ee=i.get(me);n.bindTexture(3553,ee.__webglTexture),I(3553,me,de),te(V.__webglFramebuffer,A,me,36064+k,3553),C(me,de)&&T(3553)}n.unbindTexture()}else{let ae=3553;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?ae=A.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(ae,ne.__webglTexture),I(ae,M,de),te(V.__webglFramebuffer,A,M,36064,ae),C(M,de)&&T(ae),n.unbindTexture()}A.depthBuffer&&_e(A)}function Pe(A){let M=_(A)||o,V=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ne=0,oe=V.length;ne<oe;ne++){let pe=V[ne];if(C(pe,M)){let de=A.isWebGLCubeRenderTarget?34067:3553,ae=i.get(pe).__webglTexture;n.bindTexture(de,ae),T(de),n.unbindTexture()}}}function st(A){if(o&&A.samples>0&&Ae(A)===!1){let M=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],V=A.width,ne=A.height,oe=16384,pe=[],de=A.stencilBuffer?33306:36096,ae=i.get(A),k=A.isWebGLMultipleRenderTargets===!0;if(k)for(let ve=0;ve<M.length;ve++)n.bindFramebuffer(36160,ae.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(36160,36064+ve,36161,null),n.bindFramebuffer(36160,ae.__webglFramebuffer),t.framebufferTexture2D(36009,36064+ve,3553,null,0);n.bindFramebuffer(36008,ae.__webglMultisampledFramebuffer),n.bindFramebuffer(36009,ae.__webglFramebuffer);for(let ve=0;ve<M.length;ve++){pe.push(36064+ve),A.depthBuffer&&pe.push(de);let me=ae.__ignoreDepthValues!==void 0?ae.__ignoreDepthValues:!1;if(me===!1&&(A.depthBuffer&&(oe|=256),A.stencilBuffer&&(oe|=1024)),k&&t.framebufferRenderbuffer(36008,36064,36161,ae.__webglColorRenderbuffer[ve]),me===!0&&(t.invalidateFramebuffer(36008,[de]),t.invalidateFramebuffer(36009,[de])),k){let ee=i.get(M[ve]).__webglTexture;t.framebufferTexture2D(36009,36064,3553,ee,0)}t.blitFramebuffer(0,0,V,ne,0,0,V,ne,oe,9728),d&&t.invalidateFramebuffer(36008,pe)}if(n.bindFramebuffer(36008,null),n.bindFramebuffer(36009,null),k)for(let ve=0;ve<M.length;ve++){n.bindFramebuffer(36160,ae.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(36160,36064+ve,36161,ae.__webglColorRenderbuffer[ve]);let me=i.get(M[ve]).__webglTexture;n.bindFramebuffer(36160,ae.__webglFramebuffer),t.framebufferTexture2D(36009,36064+ve,3553,me,0)}n.bindFramebuffer(36009,ae.__webglMultisampledFramebuffer)}}function Ze(A){return Math.min(h,A.samples)}function Ae(A){let M=i.get(A);return o&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function It(A){let M=r.render.frame;x.get(A)!==M&&(x.set(A,M),A.update())}function Mt(A,M){let V=A.encoding,ne=A.format,oe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===bp||V!==Ms&&(V===ht?o===!1?e.has("EXT_sRGB")===!0&&ne===On?(A.format=bp,A.minFilter=Jn,A.generateMipmaps=!1):M=Eu.sRGBToLinear(M):(ne!==On||oe!==ta)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",V)),M}this.allocateTextureUnit=G,this.resetTextureUnits=Q,this.setTexture2D=W,this.setTexture2DArray=ce,this.setTexture3D=z,this.setTextureCube=K,this.rebindTextures=je,this.setupRenderTarget=le,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ae}function oA(t,e,n){let i=n.isWebGL2;function a(s,r=null){let o;if(s===ta)return 5121;if(s===c2)return 32819;if(s===u2)return 32820;if(s===r2)return 5120;if(s===o2)return 5122;if(s===k_)return 5123;if(s===l2)return 5124;if(s===ys)return 5125;if(s===Ki)return 5126;if(s===bs)return i?5131:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===f2)return 6406;if(s===On)return 6408;if(s===h2)return 6409;if(s===d2)return 6410;if(s===xs)return 6402;if(s===Vr)return 34041;if(s===bp)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===p2)return 6403;if(s===m2)return 36244;if(s===g2)return 33319;if(s===v2)return 33320;if(s===y2)return 36249;if(s===Bd||s===Hd||s===Fd||s===Gd)if(r===ht)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===Bd)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Hd)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Fd)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Gd)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Bd)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Hd)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Fd)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Gd)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Lx||s===zx||s===Ox||s===Nx)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===Lx)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===zx)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Ox)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Nx)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===x2)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Ix||s===Px)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===Ix)return r===ht?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===Px)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Ux||s===Bx||s===Hx||s===Fx||s===Gx||s===Vx||s===kx||s===Wx||s===qx||s===Xx||s===Yx||s===Zx||s===Jx||s===Qx)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===Ux)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Bx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Hx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Fx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Gx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Vx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===kx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Wx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===qx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Xx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Yx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Zx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Jx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Qx)return r===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Vd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===Vd)return r===ht?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(s===_2||s===jx||s===Kx||s===$x)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===Vd)return o.COMPRESSED_RED_RGTC1_EXT;if(s===jx)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Kx)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===$x)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Br?i?34042:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):t[s]!==void 0?t[s]:null}return{convert:a}}var Ip=class extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ur=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},lA={type:"move"},fl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ur,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ur,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ur,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let a=null,s=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let p of e.hand.values()){let m=n.getJointPose(p,i),g=this._getHandJoint(c,p);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=n.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lA)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Ur;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Pp=class extends si{constructor(e,n,i,a,s,r,o,l,c,f){if(f=f!==void 0?f:xs,f!==xs&&f!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===xs&&(i=ys),i===void 0&&f===Vr&&(i=Br),super(null,a,s,r,o,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:Vt,this.minFilter=l!==void 0?l:Vt,this.flipY=!1,this.generateMipmaps=!1}},Up=class extends Fa{constructor(e,n){super();let i=this,a=null,s=1,r=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,x=null,p=n.getContextAttributes(),m=null,g=null,v=[],y=[],_=new Set,S=new Map,C=new zn;C.layers.enable(1),C.viewport=new Zt;let T=new zn;T.layers.enable(2),T.viewport=new Zt;let b=[C,T],w=new Ip;w.layers.enable(1),w.layers.enable(2);let R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=v[z];return K===void 0&&(K=new fl,v[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=v[z];return K===void 0&&(K=new fl,v[z]=K),K.getGripSpace()},this.getHand=function(z){let K=v[z];return K===void 0&&(K=new fl,v[z]=K),K.getHandSpace()};function B(z){let K=y.indexOf(z.inputSource);if(K===-1)return;let se=v[K];se!==void 0&&se.dispatchEvent({type:z.type,data:z.inputSource})}function N(){a.removeEventListener("select",B),a.removeEventListener("selectstart",B),a.removeEventListener("selectend",B),a.removeEventListener("squeeze",B),a.removeEventListener("squeezestart",B),a.removeEventListener("squeezeend",B),a.removeEventListener("end",N),a.removeEventListener("inputsourceschange",L);for(let z=0;z<v.length;z++){let K=y[z];K!==null&&(y[z]=null,v[z].disconnect(K))}R=null,U=null,e.setRenderTarget(m),d=null,u=null,h=null,a=null,g=null,ce.stop(),i.isPresenting=!1,i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return a},this.setSession=async function(z){if(a=z,a!==null){if(m=e.getRenderTarget(),a.addEventListener("select",B),a.addEventListener("selectstart",B),a.addEventListener("selectend",B),a.addEventListener("squeeze",B),a.addEventListener("squeezestart",B),a.addEventListener("squeezeend",B),a.addEventListener("end",N),a.addEventListener("inputsourceschange",L),p.xrCompatible!==!0&&await n.makeXRCompatible(),a.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:a.renderState.layers===void 0?p.antialias:!0,alpha:p.alpha,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(a,n,K),a.updateRenderState({baseLayer:d}),g=new ri(d.framebufferWidth,d.framebufferHeight,{format:On,type:ta,encoding:e.outputEncoding,stencilBuffer:p.stencil})}else{let K=null,se=null,$=null;p.depth&&($=p.stencil?35056:33190,K=p.stencil?Vr:xs,se=p.stencil?Br:ys);let I={colorFormat:32856,depthFormat:$,scaleFactor:s};h=new XRWebGLBinding(a,n),u=h.createProjectionLayer(I),a.updateRenderState({layers:[u]}),g=new ri(u.textureWidth,u.textureHeight,{format:On,type:ta,depthTexture:new Pp(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,encoding:e.outputEncoding,samples:p.antialias?4:0});let ge=e.properties.get(g);ge.__ignoreDepthValues=u.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),ce.setContext(a),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}};function L(z){for(let K=0;K<z.removed.length;K++){let se=z.removed[K],$=y.indexOf(se);$>=0&&(y[$]=null,v[$].disconnect(se))}for(let K=0;K<z.added.length;K++){let se=z.added[K],$=y.indexOf(se);if($===-1){for(let ge=0;ge<v.length;ge++)if(ge>=y.length){y.push(se),$=ge;break}else if(y[ge]===null){y[ge]=se,$=ge;break}if($===-1)break}let I=v[$];I&&I.connect(se)}}let H=new F,J=new F;function Q(z,K,se){H.setFromMatrixPosition(K.matrixWorld),J.setFromMatrixPosition(se.matrixWorld);let $=H.distanceTo(J),I=K.projectionMatrix.elements,ge=se.projectionMatrix.elements,re=I[14]/(I[10]-1),he=I[14]/(I[10]+1),te=(I[9]+1)/I[5],we=(I[9]-1)/I[5],Se=(I[8]-1)/I[0],_e=(ge[8]+1)/ge[0],je=re*Se,le=re*_e,Pe=$/(-Se+_e),st=Pe*-Se;K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(st),z.translateZ(Pe),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let Ze=re+Pe,Ae=he+Pe,It=je-st,Mt=le+($-st),A=te*he/Ae*Ze,M=we*he/Ae*Ze;z.projectionMatrix.makePerspective(It,Mt,A,M,Ze,Ae)}function G(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(a===null)return;w.near=T.near=C.near=z.near,w.far=T.far=C.far=z.far,(R!==w.near||U!==w.far)&&(a.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,U=w.far);let K=z.parent,se=w.cameras;G(w,K);for(let I=0;I<se.length;I++)G(se[I],K);w.matrixWorld.decompose(w.position,w.quaternion,w.scale),z.matrix.copy(w.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);let $=z.children;for(let I=0,ge=$.length;I<ge;I++)$[I].updateMatrixWorld(!0);se.length===2?Q(w,C,T):w.projectionMatrix.copy(C.projectionMatrix)},this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.getPlanes=function(){return _};let j=null;function W(z,K){if(f=K.getViewerPose(c||r),x=K,f!==null){let se=f.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let $=!1;se.length!==w.cameras.length&&(w.cameras.length=0,$=!0);for(let I=0;I<se.length;I++){let ge=se[I],re=null;if(d!==null)re=d.getViewport(ge);else{let te=h.getViewSubImage(u,ge);re=te.viewport,I===0&&(e.setRenderTargetTextures(g,te.colorTexture,u.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(g))}let he=b[I];he===void 0&&(he=new zn,he.layers.enable(I),he.viewport=new Zt,b[I]=he),he.matrix.fromArray(ge.transform.matrix),he.projectionMatrix.fromArray(ge.projectionMatrix),he.viewport.set(re.x,re.y,re.width,re.height),I===0&&w.matrix.copy(he.matrix),$===!0&&w.cameras.push(he)}}for(let se=0;se<v.length;se++){let $=y[se],I=v[se];$!==null&&I!==void 0&&I.update($,K,c||r)}if(j&&j(z,K),K.detectedPlanes){i.dispatchEvent({type:"planesdetected",data:K.detectedPlanes});let se=null;for(let $ of _)K.detectedPlanes.has($)||(se===null&&(se=[]),se.push($));if(se!==null)for(let $ of se)_.delete($),S.delete($),i.dispatchEvent({type:"planeremoved",data:$});for(let $ of K.detectedPlanes)if(!_.has($))_.add($),S.set($,K.lastChangedTime),i.dispatchEvent({type:"planeadded",data:$});else{let I=S.get($);$.lastChangedTime>I&&(S.set($,$.lastChangedTime),i.dispatchEvent({type:"planechanged",data:$}))}}x=null}let ce=new Y_;ce.setAnimationLoop(W),this.setAnimationLoop=function(z){j=z},this.dispose=function(){}}};function cA(t,e){function n(p,m){m.color.getRGB(p.fogColor.value,X_(t)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,g,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(p,m):m.isMeshToonMaterial?(a(p,m),f(p,m)):m.isMeshPhongMaterial?(a(p,m),c(p,m)):m.isMeshStandardMaterial?(a(p,m),h(p,m),m.isMeshPhysicalMaterial&&u(p,m,y)):m.isMeshMatcapMaterial?(a(p,m),d(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),x(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(s(p,m),m.isLineDashedMaterial&&r(p,m)):m.isPointsMaterial?o(p,m,g,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map),m.alphaMap&&(p.alphaMap.value=m.alphaMap),m.bumpMap&&(p.bumpMap.value=m.bumpMap,p.bumpScale.value=m.bumpScale,m.side===In&&(p.bumpScale.value*=-1)),m.displacementMap&&(p.displacementMap.value=m.displacementMap,p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap),m.normalMap&&(p.normalMap.value=m.normalMap,p.normalScale.value.copy(m.normalScale),m.side===In&&p.normalScale.value.negate()),m.specularMap&&(p.specularMap.value=m.specularMap),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let g=e.get(m).envMap;if(g&&(p.envMap.value=g,p.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=t.physicallyCorrectLights!==!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity);let v;m.map?v=m.map:m.specularMap?v=m.specularMap:m.displacementMap?v=m.displacementMap:m.normalMap?v=m.normalMap:m.bumpMap?v=m.bumpMap:m.roughnessMap?v=m.roughnessMap:m.metalnessMap?v=m.metalnessMap:m.alphaMap?v=m.alphaMap:m.emissiveMap?v=m.emissiveMap:m.clearcoatMap?v=m.clearcoatMap:m.clearcoatNormalMap?v=m.clearcoatNormalMap:m.clearcoatRoughnessMap?v=m.clearcoatRoughnessMap:m.iridescenceMap?v=m.iridescenceMap:m.iridescenceThicknessMap?v=m.iridescenceThicknessMap:m.specularIntensityMap?v=m.specularIntensityMap:m.specularColorMap?v=m.specularColorMap:m.transmissionMap?v=m.transmissionMap:m.thicknessMap?v=m.thicknessMap:m.sheenColorMap?v=m.sheenColorMap:m.sheenRoughnessMap&&(v=m.sheenRoughnessMap),v!==void 0&&(v.isWebGLRenderTarget&&(v=v.texture),v.matrixAutoUpdate===!0&&v.updateMatrix(),p.uvTransform.value.copy(v.matrix));let y;m.aoMap?y=m.aoMap:m.lightMap&&(y=m.lightMap),y!==void 0&&(y.isWebGLRenderTarget&&(y=y.texture),y.matrixAutoUpdate===!0&&y.updateMatrix(),p.uv2Transform.value.copy(y.matrix))}function s(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity}function r(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function o(p,m,g,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*g,p.scale.value=v*.5,m.map&&(p.map.value=m.map),m.alphaMap&&(p.alphaMap.value=m.alphaMap),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y;m.map?y=m.map:m.alphaMap&&(y=m.alphaMap),y!==void 0&&(y.matrixAutoUpdate===!0&&y.updateMatrix(),p.uvTransform.value.copy(y.matrix))}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map),m.alphaMap&&(p.alphaMap.value=m.alphaMap),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let g;m.map?g=m.map:m.alphaMap&&(g=m.alphaMap),g!==void 0&&(g.matrixAutoUpdate===!0&&g.updateMatrix(),p.uvTransform.value.copy(g.matrix))}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.roughness.value=m.roughness,p.metalness.value=m.metalness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap),m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,g){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap)),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap),m.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),p.clearcoatNormalMap.value=m.clearcoatNormalMap,m.side===In&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap)),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=g.texture,p.transmissionSamplerSize.value.set(g.width,g.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap)}function d(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){p.referencePosition.value.copy(m.referencePosition),p.nearDistance.value=m.nearDistance,p.farDistance.value=m.farDistance}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function uA(t,e,n,i){let a={},s={},r=[],o=n.isWebGL2?t.getParameter(35375):0;function l(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function c(v,y){let _=a[v.id];_===void 0&&(x(v),_=f(v),a[v.id]=_,v.addEventListener("dispose",m));let S=y.program;i.updateUBOMapping(v,S);let C=e.render.frame;s[v.id]!==C&&(u(v),s[v.id]=C)}function f(v){let y=h();v.__bindingPointIndex=y;let _=t.createBuffer(),S=v.__size,C=v.usage;return t.bindBuffer(35345,_),t.bufferData(35345,S,C),t.bindBuffer(35345,null),t.bindBufferBase(35345,y,_),_}function h(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=a[v.id],_=v.uniforms,S=v.__cache;t.bindBuffer(35345,y);for(let C=0,T=_.length;C<T;C++){let b=_[C];if(d(b,C,S)===!0){let w=b.__offset,R=Array.isArray(b.value)?b.value:[b.value],U=0;for(let B=0;B<R.length;B++){let N=R[B],L=p(N);typeof N=="number"?(b.__data[0]=N,t.bufferSubData(35345,w+U,b.__data)):N.isMatrix3?(b.__data[0]=N.elements[0],b.__data[1]=N.elements[1],b.__data[2]=N.elements[2],b.__data[3]=N.elements[0],b.__data[4]=N.elements[3],b.__data[5]=N.elements[4],b.__data[6]=N.elements[5],b.__data[7]=N.elements[0],b.__data[8]=N.elements[6],b.__data[9]=N.elements[7],b.__data[10]=N.elements[8],b.__data[11]=N.elements[0]):(N.toArray(b.__data,U),U+=L.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(35345,w,b.__data)}}t.bindBuffer(35345,null)}function d(v,y,_){let S=v.value;if(_[y]===void 0){if(typeof S=="number")_[y]=S;else{let C=Array.isArray(S)?S:[S],T=[];for(let b=0;b<C.length;b++)T.push(C[b].clone());_[y]=T}return!0}else if(typeof S=="number"){if(_[y]!==S)return _[y]=S,!0}else{let C=Array.isArray(_[y])?_[y]:[_[y]],T=Array.isArray(S)?S:[S];for(let b=0;b<C.length;b++){let w=C[b];if(w.equals(T[b])===!1)return w.copy(T[b]),!0}}return!1}function x(v){let y=v.uniforms,_=0,S=16,C=0;for(let T=0,b=y.length;T<b;T++){let w=y[T],R={boundary:0,storage:0},U=Array.isArray(w.value)?w.value:[w.value];for(let B=0,N=U.length;B<N;B++){let L=U[B],H=p(L);R.boundary+=H.boundary,R.storage+=H.storage}if(w.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=_,T>0){C=_%S;let B=S-C;C!==0&&B-R.boundary<0&&(_+=S-C,w.__offset=_)}_+=R.storage}return C=_%S,C>0&&(_+=S-C),v.__size=_,v.__cache={},this}function p(v){let y={boundary:0,storage:0};return typeof v=="number"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),t.deleteBuffer(a[y.id]),delete a[y.id],delete s[y.id]}function g(){for(let v in a)t.deleteBuffer(a[v]);r=[],a={},s={}}return{bind:l,update:c,dispose:g}}function fA(){let t=wu("canvas");return t.style.display="block",t}function Zp(t={}){this.isWebGLRenderer=!0;let e=t.canvas!==void 0?t.canvas:fA(),n=t.context!==void 0?t.context:null,i=t.depth!==void 0?t.depth:!0,a=t.stencil!==void 0?t.stencil:!0,s=t.antialias!==void 0?t.antialias:!1,r=t.premultipliedAlpha!==void 0?t.premultipliedAlpha:!0,o=t.preserveDrawingBuffer!==void 0?t.preserveDrawingBuffer:!1,l=t.powerPreference!==void 0?t.powerPreference:"default",c=t.failIfMajorPerformanceCaveat!==void 0?t.failIfMajorPerformanceCaveat:!1,f;n!==null?f=n.getContextAttributes().alpha:f=t.alpha!==void 0?t.alpha:!1;let h=null,u=null,d=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=Ms,this.physicallyCorrectLights=!1,this.toneMapping=$i,this.toneMappingExposure=1;let p=this,m=!1,g=0,v=0,y=null,_=-1,S=null,C=new Zt,T=new Zt,b=null,w=e.width,R=e.height,U=1,B=null,N=null,L=new Zt(0,0,w,R),H=new Zt(0,0,w,R),J=!1,Q=new Iu,G=!1,j=!1,W=null,ce=new $t,z=new $e,K=new F,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $(){return y===null?U:1}let I=n;function ge(E,P){for(let X=0;X<E.length;X++){let O=E[X],Y=e.getContext(O,P);if(Y!==null)return Y}return null}try{let E={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:r,preserveDrawingBuffer:o,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r149"),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",be,!1),e.addEventListener("webglcontextcreationerror",Le,!1),I===null){let P=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&P.shift(),I=ge(P,E),I===null)throw ge(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let re,he,te,we,Se,_e,je,le,Pe,st,Ze,Ae,It,Mt,A,M,V,ne,oe,pe,de,ae,k,ve;function me(){re=new zE(I),he=new TE(I,re,t),re.init(he),ae=new oA(I,re,he),te=new sA(I,re,he),we=new IE,Se=new YT,_e=new rA(I,re,te,Se,he,ae,we),je=new CE(p),le=new LE(p),Pe=new W2(I,he),k=new wE(I,re,Pe,he),st=new OE(I,Pe,we,k),Ze=new HE(I,st,Pe,we),oe=new BE(I,he,_e),M=new AE(Se),Ae=new XT(p,je,le,re,he,k,M),It=new cA(p,Se),Mt=new JT,A=new tA(re,he),ne=new SE(p,je,le,te,Ze,f,r),V=new aA(p,Ze,he),ve=new uA(I,we,he,te),pe=new EE(I,re,we,he),de=new NE(I,re,we,he),we.programs=Ae.programs,p.capabilities=he,p.extensions=re,p.properties=Se,p.renderLists=Mt,p.shadowMap=V,p.state=te,p.info=we}me();let ee=new Up(p,I);this.xr=ee,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(w,R,!1))},this.getSize=function(E){return E.set(w,R)},this.setSize=function(E,P,X){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}w=E,R=P,e.width=Math.floor(E*U),e.height=Math.floor(P*U),X!==!1&&(e.style.width=E+"px",e.style.height=P+"px"),this.setViewport(0,0,E,P)},this.getDrawingBufferSize=function(E){return E.set(w*U,R*U).floor()},this.setDrawingBufferSize=function(E,P,X){w=E,R=P,U=X,e.width=Math.floor(E*X),e.height=Math.floor(P*X),this.setViewport(0,0,E,P)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(L)},this.setViewport=function(E,P,X,O){E.isVector4?L.set(E.x,E.y,E.z,E.w):L.set(E,P,X,O),te.viewport(C.copy(L).multiplyScalar(U).floor())},this.getScissor=function(E){return E.copy(H)},this.setScissor=function(E,P,X,O){E.isVector4?H.set(E.x,E.y,E.z,E.w):H.set(E,P,X,O),te.scissor(T.copy(H).multiplyScalar(U).floor())},this.getScissorTest=function(){return J},this.setScissorTest=function(E){te.setScissorTest(J=E)},this.setOpaqueSort=function(E){B=E},this.setTransparentSort=function(E){N=E},this.getClearColor=function(E){return E.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor.apply(ne,arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha.apply(ne,arguments)},this.clear=function(E=!0,P=!0,X=!0){let O=0;E&&(O|=16384),P&&(O|=256),X&&(O|=1024),I.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",be,!1),e.removeEventListener("webglcontextcreationerror",Le,!1),Mt.dispose(),A.dispose(),Se.dispose(),je.dispose(),le.dispose(),Ze.dispose(),k.dispose(),ve.dispose(),Ae.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",ye),ee.removeEventListener("sessionend",Me),W&&(W.dispose(),W=null),Ke.stop()};function fe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),m=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),m=!1;let E=we.autoReset,P=V.enabled,X=V.autoUpdate,O=V.needsUpdate,Y=V.type;me(),we.autoReset=E,V.enabled=P,V.autoUpdate=X,V.needsUpdate=O,V.type=Y}function Le(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xe(E){let P=E.target;P.removeEventListener("dispose",Xe),rt(P)}function rt(E){D(E),Se.remove(E)}function D(E){let P=Se.get(E).programs;P!==void 0&&(P.forEach(function(X){Ae.releaseProgram(X)}),E.isShaderMaterial&&Ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,P,X,O,Y,Ee){P===null&&(P=se);let Re=Y.isMesh&&Y.matrixWorld.determinant()<0,Ie=E1(E,P,X,O,Y);te.setMaterial(O,Re);let Ue=X.index,Ye=1;O.wireframe===!0&&(Ue=st.getWireframeAttribute(X),Ye=2);let Ve=X.drawRange,ke=X.attributes.position,St=Ve.start*Ye,mn=(Ve.start+Ve.count)*Ye;Ee!==null&&(St=Math.max(St,Ee.start*Ye),mn=Math.min(mn,(Ee.start+Ee.count)*Ye)),Ue!==null?(St=Math.max(St,0),mn=Math.min(mn,Ue.count)):ke!=null&&(St=Math.max(St,0),mn=Math.min(mn,ke.count));let wi=mn-St;if(wi<0||wi===1/0)return;k.setup(Y,O,Ie,X,Ue);let Wa,wt=pe;if(Ue!==null&&(Wa=Pe.get(Ue),wt=de,wt.setIndex(Wa)),Y.isMesh)O.wireframe===!0?(te.setLineWidth(O.wireframeLinewidth*$()),wt.setMode(1)):wt.setMode(4);else if(Y.isLine){let We=O.linewidth;We===void 0&&(We=1),te.setLineWidth(We*$()),Y.isLineSegments?wt.setMode(1):Y.isLineLoop?wt.setMode(2):wt.setMode(3)}else Y.isPoints?wt.setMode(0):Y.isSprite&&wt.setMode(4);if(Y.isInstancedMesh)wt.renderInstances(St,wi,Y.count);else if(X.isInstancedBufferGeometry){let We=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Yu=Math.min(X.instanceCount,We);wt.renderInstances(St,wi,Yu)}else wt.render(St,wi)},this.compile=function(E,P){function X(O,Y,Ee){O.transparent===!0&&O.side===Ua&&O.forceSinglePass===!1?(O.side=In,O.needsUpdate=!0,Pn(O,Y,Ee),O.side=Ha,O.needsUpdate=!0,Pn(O,Y,Ee),O.side=Ua):Pn(O,Y,Ee)}u=A.get(E),u.init(),x.push(u),E.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),u.setupLights(p.physicallyCorrectLights),E.traverse(function(O){let Y=O.material;if(Y)if(Array.isArray(Y))for(let Ee=0;Ee<Y.length;Ee++){let Re=Y[Ee];X(Re,E,O)}else X(Y,E,O)}),x.pop(),u=null};let q=null;function ie(E){q&&q(E)}function ye(){Ke.stop()}function Me(){Ke.start()}let Ke=new Y_;Ke.setAnimationLoop(ie),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(E){q=E,ee.setAnimationLoop(E),E===null?Ke.stop():Ke.start()},ee.addEventListener("sessionstart",ye),ee.addEventListener("sessionend",Me),this.render=function(E,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(m===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(P),P=ee.getCamera()),E.isScene===!0&&E.onBeforeRender(p,E,P,y),u=A.get(E,x.length),u.init(),x.push(u),ce.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Q.setFromProjectionMatrix(ce),j=this.localClippingEnabled,G=M.init(this.clippingPlanes,j),h=Mt.get(E,d.length),h.init(),d.push(h),Pt(E,P,0,p.sortObjects),h.finish(),p.sortObjects===!0&&h.sort(B,N),G===!0&&M.beginShadows();let X=u.state.shadowsArray;if(V.render(X,E,P),G===!0&&M.endShadows(),this.info.autoReset===!0&&this.info.reset(),ne.render(h,E),u.setupLights(p.physicallyCorrectLights),P.isArrayCamera){let O=P.cameras;for(let Y=0,Ee=O.length;Y<Ee;Y++){let Re=O[Y];Jt(h,E,Re,Re.viewport)}}else Jt(h,E,P);y!==null&&(_e.updateMultisampleRenderTarget(y),_e.updateRenderTargetMipmap(y)),E.isScene===!0&&E.onAfterRender(p,E,P),k.resetDefaultState(),_=-1,S=null,x.pop(),x.length>0?u=x[x.length-1]:u=null,d.pop(),d.length>0?h=d[d.length-1]:h=null};function Pt(E,P,X,O){if(E.visible===!1)return;if(E.layers.test(P.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(P);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Q.intersectsSprite(E)){O&&K.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ce);let Re=Ze.update(E),Ie=E.material;Ie.visible&&h.push(E,Re,Ie,X,K.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(E.isSkinnedMesh&&E.skeleton.frame!==we.render.frame&&(E.skeleton.update(),E.skeleton.frame=we.render.frame),!E.frustumCulled||Q.intersectsObject(E))){O&&K.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ce);let Re=Ze.update(E),Ie=E.material;if(Array.isArray(Ie)){let Ue=Re.groups;for(let Ye=0,Ve=Ue.length;Ye<Ve;Ye++){let ke=Ue[Ye],St=Ie[ke.materialIndex];St&&St.visible&&h.push(E,Re,St,X,K.z,ke)}}else Ie.visible&&h.push(E,Re,Ie,X,K.z,null)}}let Ee=E.children;for(let Re=0,Ie=Ee.length;Re<Ie;Re++)Pt(Ee[Re],P,X,O)}function Jt(E,P,X,O){let Y=E.opaque,Ee=E.transmissive,Re=E.transparent;u.setupLightsView(X),G===!0&&M.setGlobalState(p.clippingPlanes,X),Ee.length>0&&ka(Y,P,X),O&&te.viewport(C.copy(O)),Y.length>0&&dt(Y,P,X),Ee.length>0&&dt(Ee,P,X),Re.length>0&&dt(Re,P,X),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function ka(E,P,X){let O=he.isWebGL2;W===null&&(W=new ri(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")?bs:ta,minFilter:hl,samples:O&&s===!0?4:0})),p.getDrawingBufferSize(z),O?W.setSize(z.x,z.y):W.setSize(Mp(z.x),Mp(z.y));let Y=p.getRenderTarget();p.setRenderTarget(W),p.clear();let Ee=p.toneMapping;p.toneMapping=$i,dt(E,P,X),p.toneMapping=Ee,_e.updateMultisampleRenderTarget(W),_e.updateRenderTargetMipmap(W),p.setRenderTarget(Y)}function dt(E,P,X){let O=P.isScene===!0?P.overrideMaterial:null;for(let Y=0,Ee=E.length;Y<Ee;Y++){let Re=E[Y],Ie=Re.object,Ue=Re.geometry,Ye=O===null?Re.material:O,Ve=Re.group;Ie.layers.test(X.layers)&&Si(Ie,P,X,Ue,Ye,Ve)}}function Si(E,P,X,O,Y,Ee){E.onBeforeRender(p,P,X,O,Y,Ee),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(p,P,X,O,E,Ee),Y.transparent===!0&&Y.side===Ua&&Y.forceSinglePass===!1?(Y.side=In,Y.needsUpdate=!0,p.renderBufferDirect(X,P,O,Y,E,Ee),Y.side=Ha,Y.needsUpdate=!0,p.renderBufferDirect(X,P,O,Y,E,Ee),Y.side=Ua):p.renderBufferDirect(X,P,O,Y,E,Ee),E.onAfterRender(p,P,X,O,Y,Ee)}function Pn(E,P,X){P.isScene!==!0&&(P=se);let O=Se.get(E),Y=u.state.lights,Ee=u.state.shadowsArray,Re=Y.state.version,Ie=Ae.getParameters(E,Y.state,Ee,P,X),Ue=Ae.getProgramCacheKey(Ie),Ye=O.programs;O.environment=E.isMeshStandardMaterial?P.environment:null,O.fog=P.fog,O.envMap=(E.isMeshStandardMaterial?le:je).get(E.envMap||O.environment),Ye===void 0&&(E.addEventListener("dispose",Xe),Ye=new Map,O.programs=Ye);let Ve=Ye.get(Ue);if(Ve!==void 0){if(O.currentProgram===Ve&&O.lightsStateVersion===Re)return wm(E,Ie),Ve}else Ie.uniforms=Ae.getUniforms(E),E.onBuild(X,Ie,p),E.onBeforeCompile(Ie,p),Ve=Ae.acquireProgram(Ie,Ue),Ye.set(Ue,Ve),O.uniforms=Ie.uniforms;let ke=O.uniforms;(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=M.uniform),wm(E,Ie),O.needsLights=A1(E),O.lightsStateVersion=Re,O.needsLights&&(ke.ambientLightColor.value=Y.state.ambient,ke.lightProbe.value=Y.state.probe,ke.directionalLights.value=Y.state.directional,ke.directionalLightShadows.value=Y.state.directionalShadow,ke.spotLights.value=Y.state.spot,ke.spotLightShadows.value=Y.state.spotShadow,ke.rectAreaLights.value=Y.state.rectArea,ke.ltc_1.value=Y.state.rectAreaLTC1,ke.ltc_2.value=Y.state.rectAreaLTC2,ke.pointLights.value=Y.state.point,ke.pointLightShadows.value=Y.state.pointShadow,ke.hemisphereLights.value=Y.state.hemi,ke.directionalShadowMap.value=Y.state.directionalShadowMap,ke.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ke.spotShadowMap.value=Y.state.spotShadowMap,ke.spotLightMatrix.value=Y.state.spotLightMatrix,ke.spotLightMap.value=Y.state.spotLightMap,ke.pointShadowMap.value=Y.state.pointShadowMap,ke.pointShadowMatrix.value=Y.state.pointShadowMatrix);let St=Ve.getUniforms(),mn=Hr.seqWithValue(St.seq,ke);return O.currentProgram=Ve,O.uniformsList=mn,Ve}function wm(E,P){let X=Se.get(E);X.outputEncoding=P.outputEncoding,X.instancing=P.instancing,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function E1(E,P,X,O,Y){P.isScene!==!0&&(P=se),_e.resetTextureUnits();let Ee=P.fog,Re=O.isMeshStandardMaterial?P.environment:null,Ie=y===null?p.outputEncoding:y.isXRRenderTarget===!0?y.texture.encoding:Ms,Ue=(O.isMeshStandardMaterial?le:je).get(O.envMap||Re),Ye=O.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ve=!!O.normalMap&&!!X.attributes.tangent,ke=!!X.morphAttributes.position,St=!!X.morphAttributes.normal,mn=!!X.morphAttributes.color,wi=O.toneMapped?p.toneMapping:$i,Wa=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wt=Wa!==void 0?Wa.length:0,We=Se.get(O),Yu=u.state.lights;if(G===!0&&(j===!0||E!==S)){let gn=E===S&&O.id===_;M.setState(O,E,gn)}let Ut=!1;O.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Yu.state.version||We.outputEncoding!==Ie||Y.isInstancedMesh&&We.instancing===!1||!Y.isInstancedMesh&&We.instancing===!0||Y.isSkinnedMesh&&We.skinning===!1||!Y.isSkinnedMesh&&We.skinning===!0||We.envMap!==Ue||O.fog===!0&&We.fog!==Ee||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==M.numPlanes||We.numIntersection!==M.numIntersection)||We.vertexAlphas!==Ye||We.vertexTangents!==Ve||We.morphTargets!==ke||We.morphNormals!==St||We.morphColors!==mn||We.toneMapping!==wi||he.isWebGL2===!0&&We.morphTargetsCount!==wt)&&(Ut=!0):(Ut=!0,We.__version=O.version);let qa=We.currentProgram;Ut===!0&&(qa=Pn(O,P,Y));let Em=!1,Kr=!1,Zu=!1,en=qa.getUniforms(),Xa=We.uniforms;if(te.useProgram(qa.program)&&(Em=!0,Kr=!0,Zu=!0),O.id!==_&&(_=O.id,Kr=!0),Em||S!==E){if(en.setValue(I,"projectionMatrix",E.projectionMatrix),he.logarithmicDepthBuffer&&en.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),S!==E&&(S=E,Kr=!0,Zu=!0),O.isShaderMaterial||O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshStandardMaterial||O.envMap){let gn=en.map.cameraPosition;gn!==void 0&&gn.setValue(I,K.setFromMatrixPosition(E.matrixWorld))}(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&en.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial||O.isShadowMaterial||Y.isSkinnedMesh)&&en.setValue(I,"viewMatrix",E.matrixWorldInverse)}if(Y.isSkinnedMesh){en.setOptional(I,Y,"bindMatrix"),en.setOptional(I,Y,"bindMatrixInverse");let gn=Y.skeleton;gn&&(he.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),en.setValue(I,"boneTexture",gn.boneTexture,_e),en.setValue(I,"boneTextureSize",gn.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}let Ju=X.morphAttributes;if((Ju.position!==void 0||Ju.normal!==void 0||Ju.color!==void 0&&he.isWebGL2===!0)&&oe.update(Y,X,O,qa),(Kr||We.receiveShadow!==Y.receiveShadow)&&(We.receiveShadow=Y.receiveShadow,en.setValue(I,"receiveShadow",Y.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Xa.envMap.value=Ue,Xa.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),Kr&&(en.setValue(I,"toneMappingExposure",p.toneMappingExposure),We.needsLights&&T1(Xa,Zu),Ee&&O.fog===!0&&It.refreshFogUniforms(Xa,Ee),It.refreshMaterialUniforms(Xa,O,U,R,W),Hr.upload(I,We.uniformsList,Xa,_e)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Hr.upload(I,We.uniformsList,Xa,_e),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&en.setValue(I,"center",Y.center),en.setValue(I,"modelViewMatrix",Y.modelViewMatrix),en.setValue(I,"normalMatrix",Y.normalMatrix),en.setValue(I,"modelMatrix",Y.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let gn=O.uniformsGroups;for(let Qu=0,C1=gn.length;Qu<C1;Qu++)if(he.isWebGL2){let Tm=gn[Qu];ve.update(Tm,qa),ve.bind(Tm,qa)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return qa}function T1(E,P){E.ambientLightColor.needsUpdate=P,E.lightProbe.needsUpdate=P,E.directionalLights.needsUpdate=P,E.directionalLightShadows.needsUpdate=P,E.pointLights.needsUpdate=P,E.pointLightShadows.needsUpdate=P,E.spotLights.needsUpdate=P,E.spotLightShadows.needsUpdate=P,E.rectAreaLights.needsUpdate=P,E.hemisphereLights.needsUpdate=P}function A1(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(E,P,X){Se.get(E.texture).__webglTexture=P,Se.get(E.depthTexture).__webglTexture=X;let O=Se.get(E);O.__hasExternalTextures=!0,O.__hasExternalTextures&&(O.__autoAllocateDepthBuffer=X===void 0,O.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,P){let X=Se.get(E);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(E,P=0,X=0){y=E,g=P,v=X;let O=!0,Y=null,Ee=!1,Re=!1;if(E){let Ue=Se.get(E);Ue.__useDefaultFramebuffer!==void 0?(te.bindFramebuffer(36160,null),O=!1):Ue.__webglFramebuffer===void 0?_e.setupRenderTarget(E):Ue.__hasExternalTextures&&_e.rebindTextures(E,Se.get(E.texture).__webglTexture,Se.get(E.depthTexture).__webglTexture);let Ye=E.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Re=!0);let Ve=Se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Y=Ve[P],Ee=!0):he.isWebGL2&&E.samples>0&&_e.useMultisampledRTT(E)===!1?Y=Se.get(E).__webglMultisampledFramebuffer:Y=Ve,C.copy(E.viewport),T.copy(E.scissor),b=E.scissorTest}else C.copy(L).multiplyScalar(U).floor(),T.copy(H).multiplyScalar(U).floor(),b=J;if(te.bindFramebuffer(36160,Y)&&he.drawBuffers&&O&&te.drawBuffers(E,Y),te.viewport(C),te.scissor(T),te.setScissorTest(b),Ee){let Ue=Se.get(E.texture);I.framebufferTexture2D(36160,36064,34069+P,Ue.__webglTexture,X)}else if(Re){let Ue=Se.get(E.texture),Ye=P||0;I.framebufferTextureLayer(36160,36064,Ue.__webglTexture,X||0,Ye)}_=-1},this.readRenderTargetPixels=function(E,P,X,O,Y,Ee,Re){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie){te.bindFramebuffer(36160,Ie);try{let Ue=E.texture,Ye=Ue.format,Ve=Ue.type;if(Ye!==On&&ae.convert(Ye)!==I.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ke=Ve===bs&&(re.has("EXT_color_buffer_half_float")||he.isWebGL2&&re.has("EXT_color_buffer_float"));if(Ve!==ta&&ae.convert(Ve)!==I.getParameter(35738)&&!(Ve===Ki&&(he.isWebGL2||re.has("OES_texture_float")||re.has("WEBGL_color_buffer_float")))&&!ke){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=E.width-O&&X>=0&&X<=E.height-Y&&I.readPixels(P,X,O,Y,ae.convert(Ye),ae.convert(Ve),Ee)}finally{let Ue=y!==null?Se.get(y).__webglFramebuffer:null;te.bindFramebuffer(36160,Ue)}}},this.copyFramebufferToTexture=function(E,P,X=0){let O=Math.pow(2,-X),Y=Math.floor(P.image.width*O),Ee=Math.floor(P.image.height*O);_e.setTexture2D(P,0),I.copyTexSubImage2D(3553,X,0,0,E.x,E.y,Y,Ee),te.unbindTexture()},this.copyTextureToTexture=function(E,P,X,O=0){let Y=P.image.width,Ee=P.image.height,Re=ae.convert(X.format),Ie=ae.convert(X.type);_e.setTexture2D(X,0),I.pixelStorei(37440,X.flipY),I.pixelStorei(37441,X.premultiplyAlpha),I.pixelStorei(3317,X.unpackAlignment),P.isDataTexture?I.texSubImage2D(3553,O,E.x,E.y,Y,Ee,Re,Ie,P.image.data):P.isCompressedTexture?I.compressedTexSubImage2D(3553,O,E.x,E.y,P.mipmaps[0].width,P.mipmaps[0].height,Re,P.mipmaps[0].data):I.texSubImage2D(3553,O,E.x,E.y,Re,Ie,P.image),O===0&&X.generateMipmaps&&I.generateMipmap(3553),te.unbindTexture()},this.copyTextureToTexture3D=function(E,P,X,O,Y=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ee=E.max.x-E.min.x+1,Re=E.max.y-E.min.y+1,Ie=E.max.z-E.min.z+1,Ue=ae.convert(O.format),Ye=ae.convert(O.type),Ve;if(O.isData3DTexture)_e.setTexture3D(O,0),Ve=32879;else if(O.isDataArrayTexture)_e.setTexture2DArray(O,0),Ve=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(37440,O.flipY),I.pixelStorei(37441,O.premultiplyAlpha),I.pixelStorei(3317,O.unpackAlignment);let ke=I.getParameter(3314),St=I.getParameter(32878),mn=I.getParameter(3316),wi=I.getParameter(3315),Wa=I.getParameter(32877),wt=X.isCompressedTexture?X.mipmaps[0]:X.image;I.pixelStorei(3314,wt.width),I.pixelStorei(32878,wt.height),I.pixelStorei(3316,E.min.x),I.pixelStorei(3315,E.min.y),I.pixelStorei(32877,E.min.z),X.isDataTexture||X.isData3DTexture?I.texSubImage3D(Ve,Y,P.x,P.y,P.z,Ee,Re,Ie,Ue,Ye,wt.data):X.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(Ve,Y,P.x,P.y,P.z,Ee,Re,Ie,Ue,wt.data)):I.texSubImage3D(Ve,Y,P.x,P.y,P.z,Ee,Re,Ie,Ue,Ye,wt),I.pixelStorei(3314,ke),I.pixelStorei(32878,St),I.pixelStorei(3316,mn),I.pixelStorei(3315,wi),I.pixelStorei(32877,Wa),Y===0&&O.generateMipmaps&&I.generateMipmap(Ve),te.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?_e.setTextureCube(E,0):E.isData3DTexture?_e.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?_e.setTexture2DArray(E,0):_e.setTexture2D(E,0),te.unbindTexture()},this.resetState=function(){g=0,v=0,y=null,te.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}var Bp=class extends Zp{};Bp.prototype.isWebGL1Renderer=!0;var Uu=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}};function Pa(t,e,n){return K_(t)?new t.constructor(t.subarray(e,n!==void 0?n:t.length)):t.slice(e,n)}function _u(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function K_(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var qr=class{constructor(e,n,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,a=n[i],s=n[i-1];e:{t:{let r;n:{i:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=a,a=n[++i],e<a)break t}r=n.length;break n}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=s,s=n[--i-1],e>=s)break t}r=i,i=0;break n}break e}for(;i<r;){let o=i+r>>>1;e<n[o]?r=o:i=o+1}if(a=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,a)}return this.interpolate_(i,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)n[r]=i[s+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hp=class extends qr{constructor(e,n,i,a){super(e,n,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:e_,endingEnd:e_}}intervalChanged_(e,n,i){let a=this.parameterPositions,s=e-2,r=e+1,o=a[s],l=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case t_:s=e,o=2*n-i;break;case n_:s=a.length-2,o=n+a[s]-a[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case t_:r=e,l=2*i-n;break;case n_:r=1,l=i+a[1]-a[0];break;default:r=e-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(e,n,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(i-n)/(a-n),p=x*x,m=p*x,g=-u*m+2*u*p-u*x,v=(1+u)*m+(-1.5-2*u)*p+(-.5+u)*x+1,y=(-1-d)*m+(1.5+d)*p+.5*x,_=d*m-d*p;for(let S=0;S!==o;++S)s[S]=g*r[f+S]+v*r[c+S]+y*r[l+S]+_*r[h+S];return s}},Fp=class extends qr{constructor(e,n,i,a){super(e,n,i,a)}interpolate_(e,n,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-n)/(a-n),h=1-f;for(let u=0;u!==o;++u)s[u]=r[c+u]*h+r[l+u]*f;return s}},Gp=class extends qr{constructor(e,n,i,a){super(e,n,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},ci=class{constructor(e,n,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_u(n,this.TimeBufferType),this.values=_u(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:_u(e.times,Array),values:_u(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Mu:n=this.InterpolantFactoryMethodDiscrete;break;case Su:n=this.InterpolantFactoryMethodLinear;break;case kd:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mu;case this.InterpolantFactoryMethodLinear:return Su;case this.InterpolantFactoryMethodSmooth:return kd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,a=n.length;i!==a;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,a=n.length;i!==a;++i)n[i]*=e}return this}trim(e,n){let i=this.times,a=i.length,s=0,r=a-1;for(;s!==a&&i[s]<e;)++s;for(;r!==-1&&i[r]>n;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=Pa(i,s,r),this.values=Pa(this.values,s*o,r*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(a!==void 0&&K_(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=Pa(this.times),n=Pa(this.values),i=this.getValueSize(),a=this.getInterpolation()===kd,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(a)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let x=0;x!==i;++x){let p=n[h+x];if(p!==n[u+x]||p!==n[d+x]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let h=o*i,u=r*i;for(let d=0;d!==i;++d)n[u+d]=n[h+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==e.length?(this.times=Pa(e,0,r),this.values=Pa(n,0,r*i)):(this.times=e,this.values=n),this}clone(){let e=Pa(this.times,0),n=Pa(this.values,0),i=this.constructor,a=new i(this.name,e,n);return a.createInterpolant=this.createInterpolant,a}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Su;var Es=class extends ci{};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Mu;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Vp=class extends ci{};Vp.prototype.ValueTypeName="color";var kp=class extends ci{};kp.prototype.ValueTypeName="number";var Wp=class extends qr{constructor(e,n,i,a){super(e,n,i,a)}interpolate_(e,n,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(a-n),c=e*o;for(let f=c+o;c!==f;c+=4)Ga.slerpFlat(s,0,r,c-o,r,c,l);return s}},yl=class extends ci{InterpolantFactoryMethodLinear(e){return new Wp(this.times,this.values,this.getValueSize(),e)}};yl.prototype.ValueTypeName="quaternion";yl.prototype.DefaultInterpolation=Su;yl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends ci{};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Mu;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var qp=class extends ci{};qp.prototype.ValueTypeName="vector";var Jp="\\[\\]\\.:\\/",hA=new RegExp("["+Jp+"]","g"),Qp="[^"+Jp+"]",dA="[^"+Jp.replace("\\.","")+"]",pA=/((?:WC+[\/:])*)/.source.replace("WC",Qp),mA=/(WCOD+)?/.source.replace("WCOD",dA),gA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qp),vA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qp),yA=new RegExp("^"+pA+mA+gA+vA+"$"),xA=["material","materials","bones","map"],Xp=class{constructor(e,n,i){let a=i||gt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,a)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=i.length;a!==s;++a)i[a].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},gt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hA,"")}static parseTrackName(e){let n=yA.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=i.nodeName.substring(a+1);xA.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)e[n++]=i[a]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,a=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[a];if(r===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Xp;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _C=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"149"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="149");var $_={name:"pixels-mechanic",modes:{dark:{theme:"dark",effectIndex:11,colors:["#949494","#2d2d2d","#333333","#3a3a3a","#0b0b0b","#060606","#2f2f2f"],alphas:[1,1,1,1,1,1,1],cardBg:"#0f0f0f",dotMode:1,pixelConfig:{cellSize:.22,gap:.14,dotOpacity:.68,dotSize:.8,dotSoftness:.1,hlScale:.8,fillOpacity:.44,edgeFade:24,fadeStr:1},dotConfig:{cellSize:.58,gap:0,dotOpacity:1,dotSize:.22,dotSoftness:.1,hlScale:.26,fillOpacity:0,edgeFade:34,fadeStr:.34},direction:0,speed:.7,intensity:1,scale:1.4,softness:.76,distortion:.3,flicker:.5,complexity:.2,shape:.52,blur:1,highlight:.32,vignette:.26,vigOpacity:1,shaderOpacity:1,revealConfig:{duration:3,easing:"easeOutCubic",maskShape:"shaderColor4",softness:.5,blur:0,pixDuration:2.65,pixEasing:"easeOutCubic",dotDuration:2.05,dotEasing:"easeOutCubic"},effect:"Nebula"},light:{theme:"light",effectIndex:11,colors:["#e0e0e0","#fdfdfd","#f2f2f2","#0a0a0a","#dcdcdc","#f5f5f5","#f5f5f5"],alphas:[1,1,1,1,1,1,1],cardBg:"#f5f5f5",dotMode:1,pixelConfig:{cellSize:.22,gap:.14,dotOpacity:.68,dotSize:.8,dotSoftness:.1,hlScale:.8,fillOpacity:.18,edgeFade:20,fadeStr:1},dotConfig:{cellSize:.58,gap:0,dotOpacity:1,dotSize:.22,dotSoftness:.1,hlScale:.26,fillOpacity:0,edgeFade:34,fadeStr:.34},direction:25,speed:.55,intensity:.85,scale:.9,softness:.76,distortion:.3,flicker:.5,complexity:.2,shape:.52,blur:1,highlight:.92,vignette:0,vigOpacity:0,shaderOpacity:1,revealConfig:{duration:3,easing:"easeOutCubic",maskShape:"shaderColor3",softness:.5,blur:0,pixDuration:2.6,pixEasing:"easeOutCubic",dotDuration:2.05,dotEasing:"easeOutCubic"},effect:"Nebula"}}};var e1={name:"pixels-organic",modes:{dark:{theme:"dark",effectIndex:22,colors:["#0f0f0f","#4a4949","#b9b9b9","#0f0f0f","#d8d8d8","#0f0f0f","#2f2f2f"],alphas:[1,1,1,1,1,1,1],cardBg:"#0f0f0f",dotMode:1,pixelConfig:{cellSize:.22,gap:.14,dotOpacity:.68,dotSize:.8,dotSoftness:.1,hlScale:.8,fillOpacity:.44,edgeFade:24,fadeStr:1},dotConfig:{cellSize:.58,gap:0,dotOpacity:1,dotSize:.22,dotSoftness:.1,hlScale:.26,fillOpacity:0,edgeFade:34,fadeStr:.34},direction:0,speed:.3,intensity:1,scale:1,softness:.76,distortion:.3,complexity:.2,shape:.52,blur:1,highlight:.2,vignette:.26,vigOpacity:1,shaderOpacity:1,revealConfig:{duration:3,easing:"easeOutCubic",maskShape:"shaderColor4",softness:.5,blur:0,pixDuration:2.65,pixEasing:"easeOutCubic",dotDuration:2.05,dotEasing:"easeOutCubic"},effect:"Chromium Flow"},light:{theme:"light",effectIndex:22,colors:["#e3e3e3","#ffffff","#f5f5f5","#f5f5f5","#080808","#f5f5f5","#f5f5f5"],alphas:[1,1,1,1,1,1,1],cardBg:"#f5f5f5",dotMode:1,pixelConfig:{cellSize:.22,gap:.14,dotOpacity:.68,dotSize:.8,dotSoftness:.1,hlScale:.8,fillOpacity:.18,edgeFade:20,fadeStr:1},dotConfig:{cellSize:.58,gap:0,dotOpacity:1,dotSize:.22,dotSoftness:.1,hlScale:.26,fillOpacity:0,edgeFade:34,fadeStr:.34},direction:25,speed:.3,intensity:.85,scale:1,softness:.76,distortion:.3,complexity:.2,shape:.52,blur:1,highlight:.7,vignette:0,vigOpacity:0,shaderOpacity:1,revealConfig:{duration:3,easing:"easeOutCubic",maskShape:"shaderColor4",softness:.5,blur:0,pixDuration:2.55,pixEasing:"easeOutCubic",dotDuration:2.05,dotEasing:"easeOutCubic"},effect:"Chromium Flow"}}};var t1={name:"sweep-gradient",modes:{dark:{theme:"dark",effectIndex:25,colors:["#0f0f0f","#0f0f0f","#282828","#3a3a3a","#525252","#0f0f0f","#0f0f0f"],alphas:[1,1,1,1,1,1,1],cardBg:"#0f0f0f",dotMode:1,pixelConfig:{cellSize:.22,gap:.14,dotOpacity:.68,dotSize:.8,dotSoftness:.1,hlScale:.8,fillOpacity:.44,edgeFade:24,fadeStr:1},dotConfig:{cellSize:.58,gap:0,dotOpacity:1,dotSize:.22,dotSoftness:.1,hlScale:.26,fillOpacity:0,edgeFade:34,fadeStr:.34},direction:0,speed:2.65,intensity:1,scale:1,softness:.76,distortion:.3,flicker:.5,complexity:.2,shape:.52,blur:1,highlight:.32,vignette:.26,vigOpacity:1,shaderOpacity:1,sweepEase:1,revealConfig:{duration:3,easing:"easeOutCubic",maskShape:"gradientSweep",softness:.5,blur:0,pixDuration:2.65,pixEasing:"easeOutCubic",dotDuration:2.05,dotEasing:"easeOutCubic"},effect:"Gradient Sweep"},light:{theme:"light",effectIndex:25,colors:["#f5f5f5","#f5f5f5","#ededed","#eaeaea","#d2d2d2","#f5f5f5","#f5f5f5"],alphas:[1,1,1,1,1,1,1],cardBg:"#f5f5f5",dotMode:1,pixelConfig:{cellSize:.22,gap:.14,dotOpacity:.68,dotSize:.8,dotSoftness:.1,hlScale:.8,fillOpacity:.18,edgeFade:20,fadeStr:1},dotConfig:{cellSize:.58,gap:0,dotOpacity:1,dotSize:.22,dotSoftness:.1,hlScale:.26,fillOpacity:0,edgeFade:34,fadeStr:.34},direction:0,speed:2.65,intensity:.85,scale:1,softness:.76,distortion:.3,flicker:.5,complexity:.2,shape:.52,blur:1,highlight:.92,vignette:0,vigOpacity:0,shaderOpacity:1,sweepEase:1,revealConfig:{duration:3,easing:"easeOutCubic",maskShape:"gradientSweep",softness:.5,blur:0,pixDuration:2.6,pixEasing:"easeOutCubic",dotDuration:2.05,dotEasing:"easeOutCubic"},effect:"Gradient Sweep"}}};var bA={"pixels-organic":e1,"pixels-mechanic":$_,"sweep-gradient":t1},Fu=bA;var _l;function MA(){if(_l!==void 0)return _l;if(typeof document>"u")return _l=null,null;let t=document.createElement("canvas");return t.width=1,t.height=1,_l=t.getContext("2d"),_l}function Mi(t){if(typeof t!="string"||t.length===0)return[0,0,0];if(t[0]==="#"){let r=t.slice(1);if(r.length===3&&(r=r[0]+r[0]+r[1]+r[1]+r[2]+r[2]),(r.length===6||r.length===8)&&/^[0-9a-fA-F]+$/.test(r))return[parseInt(r.slice(0,2),16)/255,parseInt(r.slice(2,4),16)/255,parseInt(r.slice(4,6),16)/255]}let e=MA();if(!e)return[0,0,0];e.fillStyle="#000000",e.fillStyle=t;let n=e.fillStyle;e.fillStyle="#ffffff",e.fillStyle=t;let i=e.fillStyle;if(n!==i)return[0,0,0];let a=n;if(a[0]==="#")return[parseInt(a.slice(1,3),16)/255,parseInt(a.slice(3,5),16)/255,parseInt(a.slice(5,7),16)/255];let s=a.match(/^rgba?\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)/);if(s){let r=o=>Math.max(0,Math.min(255,o))/255;return[r(parseFloat(s[1])),r(parseFloat(s[2])),r(parseFloat(s[3]))]}return[0,0,0]}var n1=`
  void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Gu=`
  uniform vec2 u_resolution;
  uniform float u_dpr;
  uniform float u_time;
  uniform vec3 u_color1, u_color2, u_color3, u_color4, u_color5, u_color6, u_color7, u_cardBg;
  uniform float u_alpha1, u_alpha2, u_alpha3, u_alpha4, u_alpha5, u_alpha6, u_alpha7;
  uniform float u_speed, u_intensity, u_scale, u_direction;
  uniform float u_softness, u_distortion, u_complexity, u_shape, u_flicker;
  uniform float u_vignette, u_vigOpacity, u_blur, u_highlight, u_shaderOpacity;
  uniform float u_cellSize, u_gap, u_dotSize, u_dotSoftness, u_dotOpacity, u_hlScale, u_fillOpacity, u_edgeFade, u_fadeStr;
  uniform float u_dotMode;
  uniform int u_effect;
  uniform int u_sweepEase;
  // Two-pass mosaic (see the mosaic stages above main). Unused by IMGFX_PASS 0.
  uniform vec2 u_grid;
  uniform vec2 u_fieldSize;
  uniform highp sampler2D u_field;
  #ifndef IMGFX_PASS
  #define IMGFX_PASS 0
  #endif

  // Reference card edge length (CSS px) at which the original preset cellSize
  // gives the canonical cell count. Cell PIXEL size stays constant across card
  // sizes by scaling gridSize proportionally to (currentCssDim / REF_DIM).
  const float REF_DIM = 320.0;

  /** Anisotropic cell count: returns the number of cells along x and y so that
   *  each cell stays SQUARE in screen space regardless of the card's aspect
   *  ratio. A 600\xD7300 card gets twice as many cells horizontally as vertically;
   *  cells stay the same physical size as on a 300\xD7300 card. */
  vec2 gridCounts(float baseCount) {
    vec2 cssRes = u_resolution / max(u_dpr, 0.0001);
    return max(vec2(2.0), floor(baseCount * cssRes / REF_DIM));
  }

  vec3 mod289(vec3 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec2 mod289v2(vec2 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289((x * 34.0 + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289v2(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m * m; m = m * m;
    vec3 x_ = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x_) - 0.5;
    vec3 ox = floor(x_ + 0.5);
    vec3 a0 = x_ - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p, float oct) {
    float val = 0.0, amp = 0.5;
    int n = int(oct);
    for (int i = 0; i < 4; i++) {
      if (i >= n) break;
      val += amp * snoise(p);
      p *= 2.0;
      amp *= 0.5;
    }
    return val;
  }

  float nfbm(vec2 p) { return fbm(p, 2.0 + u_complexity * 2.0); }

  vec3 palette(float t) {
    t = clamp(t, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    float k = 64.0;
    float w1 = u_alpha1 * exp(-k * t * t);
    float w2 = u_alpha2 * exp(-k * (t - 0.25) * (t - 0.25));
    float w3 = u_alpha3 * exp(-k * (t - 0.5)  * (t - 0.5));
    float w4 = u_alpha4 * exp(-k * (t - 0.75) * (t - 0.75));
    float w5 = u_alpha5 * exp(-k * (t - 1.0)  * (t - 1.0));
    float total = w1 + w2 + w3 + w4 + w5 + 0.0001;
    return (u_color1*w1 + u_color2*w2 + u_color3*w3 + u_color4*w4 + u_color5*w5) / total;
  }

  vec3 softBlend(float a, float b, float c) {
    a = clamp(a, 0.0, 1.0); a *= a;
    b = clamp(b, 0.0, 1.0); b *= b;
    c = clamp(c, 0.0, 1.0); c *= c;
    float d = clamp(a * 0.7 + c * 0.3, 0.0, 1.0); d *= d;
    float e = clamp(b * 0.5 + c * 0.5, 0.0, 1.0); e *= e;
    a *= u_alpha1; b *= u_alpha2; c *= u_alpha3; d *= u_alpha4; e *= u_alpha5;
    float total = a + b + c + d + e;
    float floorW = max(0.001 - total, 0.0);
    vec3 fallback = (u_color1 + u_color2 + u_color3 + u_color4 + u_color5) * 0.2;
    return (u_color1 * a + u_color2 * b + u_color3 * c + u_color4 * d + u_color5 * e + fallback * floorW) / (total + floorW);
  }

  vec2 warp(vec2 p, float t) {
    float str = u_distortion * 2.0;
    return vec2(
      nfbm(p + vec2(t * 0.1, 0.0)),
      nfbm(p + vec2(0.0, t * 0.12) + 5.0)
    ) * str;
  }

  float sweepEase(float x) {
    if (u_sweepEase == 1) return x * x * (3.0 - 2.0 * x);
    if (u_sweepEase == 2) {
      float p = 1.0 - x;
      return 1.0 - p * p * p;
    }
    if (u_sweepEase == 3) {
      return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) * 0.5;
    }
    if (u_sweepEase == 4) return 1.0 - pow(2.0, -10.0 * x) * (1.0 - x);
    return x;
  }

  float blob(vec2 p, vec2 center, float radius) {
    float r = radius * (0.5 + u_shape * 0.8);
    float soft = 0.05 + u_softness * 0.4;
    return smoothstep(r + soft, r - soft * 0.5, length(p - center));
  }

  vec3 computeEffect(vec2 uv, float aspect, float t, float dist, float soft, float cpx, float shp) {
    vec2 p = (uv - 0.5) * u_scale;
    p.x *= aspect;
    p += vec2(cos(u_direction), sin(u_direction)) * t * 0.15;
    vec3 col = vec3(0.0);

    if (u_effect == 0) {
      float val = sin(p.x * 3.0 + t) * 0.5 + 0.5;
      val += sin(p.y * 2.0 + t * 0.7) * 0.3;
      val += sin((p.x + p.y) * (1.0 + cpx * 3.0) - t * 0.5) * 0.2;
      vec2 w = warp(p, t);
      val += (w.x + w.y) * 0.15;
      col = palette(clamp(val * u_intensity, 0.0, 1.0));

    } else if (u_effect == 1) {
      float freq = 3.0 + cpx * 8.0;
      float val = 0.0;
      val += sin(p.x * freq + t);
      val += sin(p.y * freq + t * 1.3);
      val += sin((p.x + p.y) * freq * 0.7 + t * 0.7);
      val += sin(length(p) * freq * 0.8 - t * 1.5);
      vec2 w = warp(p, t);
      val += (w.x + w.y) * dist;
      val = val * 0.2 * u_intensity + 0.5;
      col = palette(clamp(val, 0.0, 1.0));

    } else if (u_effect == 2) {
      vec2 q = vec2(nfbm(p + t * 0.3), nfbm(p + vec2(5.2, 1.3) + t * 0.2));
      float val = nfbm(p + q * (1.0 + dist * 3.0) + t * 0.1);
      val = val * u_intensity * 0.5 + 0.5;
      col = palette(clamp(val, 0.0, 1.0));

    } else if (u_effect == 3) {
      float d = length(p);
      float val = sin(d * (3.0 + cpx * 6.0) - t * 2.0) * 0.5 + 0.5;
      val *= exp(-d * (0.3 + shp * 1.0));
      val += sin(atan(p.y, p.x) * (1.5 + cpx * 2.0) + t) * 0.15;
      col = palette(clamp(val * u_intensity, 0.0, 1.0));

    } else if (u_effect == 4) {
      vec2 q = vec2(nfbm(p * (0.5 + shp * 0.6) + vec2(t * 0.12, t * 0.08)), nfbm(p * (0.5 + shp * 0.6) + vec2(t * 0.09, -t * 0.11)));
      vec2 r = vec2(nfbm(p + q * (1.0 + dist * 2.0) + vec2(1.7, 9.2) + t * 0.06), nfbm(p + q * (1.0 + dist * 2.0) + vec2(8.3, 2.8) - t * 0.08));
      float val = nfbm(p + r * 2.0);
      float lo = -0.3 - soft * 0.5;
      float hi = 0.5 + soft * 0.5;
      val = smoothstep(lo, hi, val * u_intensity);
      col = palette(val);

    } else if (u_effect == 5) {
      float n1 = nfbm(vec2(p.x * 0.5 + t * 0.15, p.y * (1.0 + cpx * 1.5)));
      float n2 = nfbm(vec2(p.x * 0.3 - t * 0.1, p.y * (0.8 + cpx * 1.0) + 3.0));
      float band = sin(p.y * 3.0 + n1 * (1.0 + dist * 2.0) + t * 0.3) * 0.5 + 0.5;
      float shimmer = sin(p.y * 4.0 + n2 * 1.5 - t * 0.2) * 0.5 + 0.5;
      float w1 = band * (0.5 + 0.5 * sin(p.x * 1.5 + t * 0.2 + n1));
      float w2 = shimmer * (0.5 + 0.5 * cos(p.x * 1.0 - t * 0.15 + n2));
      float w3 = nfbm(p * 0.5 + t * 0.05) * 0.5 + 0.5;
      col = softBlend(w1 * u_intensity, w2 * u_intensity, w3 * 0.6 * u_intensity);

    } else if (u_effect == 6) {
      vec2 wp = warp(p * 1.2, t);
      float blobR = 0.15 + shp * 0.2;
      float b1 = blob(p, vec2(sin(t * 0.3) * 0.3, cos(t * 0.2) * 0.4) + wp * 0.2, blobR);
      float b2 = blob(p, vec2(cos(t * 0.25) * 0.4, sin(t * 0.35) * 0.3 - 0.2) + wp * 0.15, blobR * 1.2);
      float b3 = blob(p, vec2(-sin(t * 0.2) * 0.3, -cos(t * 0.3) * 0.35) + wp * 0.18, blobR);
      float bg = nfbm(p * 0.5 + t * 0.05) * 0.3 + 0.15;
      col = softBlend((b1 + bg * 0.5) * u_intensity, (b2 + bg * 0.3) * u_intensity, (b3 + bg * 0.4) * u_intensity);

    } else if (u_effect == 7) {
      float sz = 0.4 + shp * 0.6;
      float sigma = sz * sz * 2.0;
      vec2 a1 = vec2(-0.45 + sin(t * 0.07) * 0.06, 0.45 + cos(t * 0.09) * 0.05);
      vec2 a2 = vec2(0.45 + cos(t * 0.08) * 0.06, 0.45 + sin(t * 0.06) * 0.05);
      vec2 a3 = vec2(0.0 + sin(t * 0.05) * 0.1, 0.0 + cos(t * 0.07) * 0.1);
      vec2 a4 = vec2(-0.4 + cos(t * 0.06) * 0.07, -0.3 + sin(t * 0.08) * 0.06);
      vec2 a5 = vec2(0.4 + sin(t * 0.07) * 0.06, -0.4 + cos(t * 0.05) * 0.06);
      float g1 = exp(-dot(p - a1, p - a1) / sigma);
      float g2 = exp(-dot(p - a2, p - a2) / sigma);
      float g3 = exp(-dot(p - a3, p - a3) / sigma);
      float g4 = exp(-dot(p - a4, p - a4) / sigma);
      float g5 = exp(-dot(p - a5, p - a5) / sigma);
      float nudge = dist > 0.01 ? snoise(p * (0.5 + cpx) + t * 0.04) * dist * 0.08 : 0.0;
      float w1 = (g1 + g4 + nudge) * u_intensity;
      float w2 = (g2 + g5 + nudge) * u_intensity;
      float w3 = (g3 + nudge) * u_intensity;
      col = softBlend(w1, w2, w3);

    } else if (u_effect == 8) {
      vec2 w1 = vec2(nfbm(p * (0.7 + cpx * 0.5) + t * 0.1), nfbm(p * (0.7 + cpx * 0.5) + vec2(3.3, 7.7) + t * 0.08));
      vec2 w2 = vec2(nfbm(p * 0.6 + w1 * (1.0 + dist) + t * 0.06), nfbm(p * 0.6 + w1 * (1.0 + dist) + vec2(1.7, 4.2) - t * 0.07));
      float f1 = nfbm(p + w2 * 1.5);
      float f2 = nfbm(p + w2 * 1.5 + vec2(4.1, 2.3));
      float f3 = nfbm(p + w2 * 1.5 + vec2(7.5, 6.1));
      col = softBlend((f1 * 0.5 + 0.5) * u_intensity, (f2 * 0.5 + 0.5) * u_intensity, (f3 * 0.5 + 0.5) * u_intensity);

    } else if (u_effect == 9) {
      vec2 sw = vec2(sin(p.y * 2.0 + t * 0.3) * 0.15 + snoise(p * 1.5 + t * 0.15) * dist * 0.3, cos(p.x * 1.8 + t * 0.25) * 0.15 + snoise(p * 1.5 + vec2(5.0, 0.0) + t * 0.12) * dist * 0.3);
      vec2 wp = p + sw;
      float caustic = (snoise(wp * (1.5 + cpx * 2.0) + t * 0.2) * 0.5 + 0.5) + (snoise(wp * (2.0 + cpx * 2.0) - t * 0.15) * 0.5 + 0.5) * 0.5;
      caustic = caustic / 1.5;
      float depth = nfbm(vec2(p.x * 0.3, p.y * 0.8) + t * 0.05) * 0.5 + 0.5;
      col = softBlend(depth * u_intensity, (1.0 - depth) * u_intensity, caustic * u_intensity);

    } else if (u_effect == 10) {
      float angle = 0.6 + shp * 1.2;
      float ca = cos(angle), sa = sin(angle);
      vec2 rp = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
      float n1 = nfbm(rp * 0.8 + t * 0.12) * (1.0 + dist * 2.0);
      float n2 = nfbm(rp * 0.6 + vec2(3.0, 0.0) + t * 0.1) * (1.0 + dist * 1.5);
      float wave = sin(rp.x * (2.0 + cpx * 2.0) + n1 + t * 0.3);
      float wave2 = sin(rp.x * (1.5 + cpx * 1.5) + n2 - t * 0.2);
      float ribbon1 = exp(-2.0 * (rp.y - wave * 0.35) * (rp.y - wave * 0.35)) * u_intensity;
      float ribbon2 = exp(-2.0 * (rp.y - 0.15 - wave2 * 0.3) * (rp.y - 0.15 - wave2 * 0.3)) * u_intensity;
      float bg = nfbm(p * 0.4 + t * 0.03) * 0.5 + 0.5;
      col = softBlend(ribbon1, ribbon2, bg * 0.5 * u_intensity);

    } else if (u_effect == 11) {
      vec2 q = vec2(nfbm(p * 0.5 + vec2(t * 0.05, 0.0)), nfbm(p * 0.5 + vec2(0.0, t * 0.07)));
      vec2 r = vec2(nfbm(p * 0.6 + q * (1.0 + dist * 1.5) + vec2(1.7, 9.2) + t * 0.03), nfbm(p * 0.6 + q * (1.0 + dist * 1.5) + vec2(8.3, 2.8) + t * 0.04));
      float f = nfbm(p + r * 1.5);
      float f2 = nfbm(p * 0.7 + r + vec2(3.0, 7.0));
      col = softBlend((f * 0.5 + 0.5) * u_intensity, (f2 * 0.5 + 0.5) * u_intensity, (nfbm(p * 0.4 - t * 0.02) * 0.5 + 0.5) * u_intensity);

    } else if (u_effect == 12) {
      vec2 w = warp(p * 0.5, t * 0.7);
      float fold1 = sin(p.x * (1.5 + cpx * 2.0) + w.x * 1.5 + t * 0.2) * 0.5 + 0.5;
      float fold2 = sin(p.y * (1.2 + cpx * 1.5) + w.y * 1.5 - t * 0.15) * 0.5 + 0.5;
      float fold3 = sin((p.x - p.y) * (0.8 + cpx * 0.8) + (w.x + w.y) + t * 0.1) * 0.5 + 0.5;
      col = softBlend(fold1 * u_intensity, fold2 * u_intensity, fold3 * 0.7 * u_intensity);

    } else if (u_effect == 13) {
      float spread = 0.25 + shp * 0.35;
      vec2 w = warp(p, t * 0.5);
      vec2 c1 = vec2(sin(t * 0.08) * spread, cos(t * 0.11) * spread) + w * 0.15;
      vec2 c2 = vec2(cos(t * 0.09) * spread * 1.3, sin(t * 0.07) * spread) + w * 0.12;
      vec2 c3 = vec2(-sin(t * 0.1) * spread, -cos(t * 0.08) * spread * 1.2) + w * 0.1;
      float falloff = 0.3 + soft * 0.7;
      float d1 = 1.0 - smoothstep(0.0, falloff, length(p - c1 + w * dist * 0.3));
      float d2 = 1.0 - smoothstep(0.0, falloff, length(p - c2 + w * dist * 0.25));
      float d3 = 1.0 - smoothstep(0.0, falloff, length(p - c3 + w * dist * 0.2));
      float detail = nfbm(p * 2.0 + t * 0.05) * cpx * 0.3;
      col = softBlend((d1 + detail) * u_intensity, (d2 + detail) * u_intensity, (d3 + detail) * u_intensity);

    } else if (u_effect == 14) {
      vec2 w = warp(p * 0.6, t * 0.6);
      float angle = atan(p.y + w.y * dist, p.x + w.x * dist);
      float radius = length(p);
      float field1 = sin(angle * (2.0 + cpx * 4.0) + radius * (3.0 + cpx * 3.0) + t * 0.4 + nfbm(p + t * 0.1) * dist * 2.0) * 0.5 + 0.5;
      float field2 = sin(angle * (1.5 + cpx * 2.5) - radius * 2.0 - t * 0.3 + nfbm(p * 0.6 + t * 0.08) * dist * 1.5) * 0.5 + 0.5;
      float bg = nfbm(p * 0.3 + t * 0.03) * 0.5 + 0.5;
      col = softBlend(field1 * u_intensity, field2 * u_intensity, bg * 0.5 * u_intensity);

    } else if (u_effect == 15) {
      vec2 drift = vec2(t * 0.06, t * 0.03);
      float c1 = nfbm((p + drift) * (0.4 + cpx * 0.5)) * 0.5 + 0.5;
      float c2 = nfbm((p + drift + vec2(3.7, 1.2)) * (0.35 + cpx * 0.4)) * 0.5 + 0.5;
      float c3 = nfbm((p + drift + vec2(7.1, 4.5)) * (0.3 + cpx * 0.35)) * 0.5 + 0.5;
      vec2 w = warp(p * 0.2, t * 0.4);
      c1 += w.x * dist * 0.3;
      c2 += w.y * dist * 0.25;
      col = softBlend(c1 * u_intensity, c2 * u_intensity, c3 * u_intensity);

    } else if (u_effect == 16) {
      vec2 w = warp(vec2(p.x * 0.3, p.y * 0.6), t * 0.5);
      float c1 = sin(p.x * (1.5 + cpx * 2.0) + w.x * (1.0 + dist * 2.0) + t * 0.15) * 0.5 + 0.5;
      float c2 = sin(p.x * (1.0 + cpx * 1.5) + w.y * (1.0 + dist * 1.5) - t * 0.12 + 2.0) * 0.5 + 0.5;
      float c3 = sin(p.x * (0.8 + cpx * 1.0) + (w.x + w.y) * 0.5 * (1.0 + dist) + t * 0.08 + 4.0) * 0.5 + 0.5;
      float fade = nfbm(vec2(p.x * 0.3, p.y * 0.5) + t * 0.03) * 0.5 + 0.5;
      col = softBlend(c1 * fade * u_intensity, c2 * fade * u_intensity, c3 * (1.0 - fade * 0.4) * u_intensity * 0.7);

    } else if (u_effect == 17) {
      vec2 w = warp(p * 0.8, t * 0.6);
      vec2 w2 = warp(p * 0.5 + w * 0.4, t * 0.4);
      float r1 = (snoise((p + w * dist * 0.5) * (1.5 + cpx * 2.0) + t * 0.1) * 0.5 + 0.5) * u_intensity;
      float r2 = (snoise((p + w2 * dist * 0.4) * (1.2 + cpx * 1.5) + t * 0.08 + 3.0) * 0.5 + 0.5) * u_intensity;
      float r3 = (snoise((p + (w + w2) * dist * 0.3) * (0.8 + cpx * 1.0) - t * 0.06 + 7.0) * 0.5 + 0.5) * u_intensity;
      col = softBlend(r1, r2, r3);

    } else if (u_effect == 18) {
      vec2 w = warp(p * 0.5, t * 0.5);
      float blobSize = 0.2 + shp * 0.3;
      float total1 = 0.0, total2 = 0.0;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        vec2 c1 = vec2(sin(t * 0.1 + fi * 2.1) * 0.4, cos(t * 0.13 + fi * 1.7) * 0.35) + w * dist * 0.15;
        vec2 c2 = vec2(cos(t * 0.12 + fi * 1.9) * 0.35, sin(t * 0.09 + fi * 2.3) * 0.4) + w * dist * 0.12;
        total1 += blobSize * blobSize / (dot(p - c1, p - c1) + 0.02);
        total2 += blobSize * blobSize / (dot(p - c2, p - c2) + 0.02);
      }
      total1 = clamp(total1 * 0.25, 0.0, 1.0);
      total2 = clamp(total2 * 0.25, 0.0, 1.0);
      float total3 = nfbm(p + w * dist * 0.3 + t * 0.05) * 0.5 + 0.5;
      col = softBlend(total1 * u_intensity, total2 * u_intensity, total3 * 0.7 * u_intensity);

    } else if (u_effect == 19) {
      vec2 w = warp(p * 0.4, t * 0.4);
      float angle = atan(p.y, p.x);
      float radius = length(p);
      float s1 = sin(angle * (1.5 + cpx * 2.0) + radius * (3.0 + cpx * 3.0) + t * 0.3 + w.x * dist * 1.5) * 0.5 + 0.5;
      float s2 = sin(angle * (1.2 + cpx * 1.5) - radius * (2.5 + cpx * 2.5) - t * 0.25 + w.y * dist * 1.5 + 1.5) * 0.5 + 0.5;
      float s3 = sin((angle + 3.14) * (0.8 + cpx) + radius * (2.0 + cpx * 2.0) + t * 0.15 + (w.x + w.y) * dist) * 0.5 + 0.5;
      float fade = exp(-radius * (0.5 - shp * 0.3));
      col = softBlend(s1 * fade * u_intensity, s2 * fade * u_intensity, s3 * fade * 0.7 * u_intensity);

    } else if (u_effect == 20) {
      vec2 w = warp(p * 0.5, t * 0.4);
      vec2 wp = p + w * (0.4 + dist * 0.6);
      float scale = 0.6 + cpx * 0.8;
      float h  = nfbm(wp * scale + t * 0.08);
      float eps = 0.06;
      float hx = nfbm((wp + vec2(eps, 0.0)) * scale + t * 0.08) - h;
      float hy = nfbm((wp + vec2(0.0, eps)) * scale + t * 0.08) - h;
      vec3 n = normalize(vec3(-hx * 6.0, -hy * 6.0, 1.0));
      vec3 lightDir = normalize(vec3(0.55, 0.65, 0.8));
      float light = max(dot(n, lightDir), 0.0);
      float spec = pow(light, 6.0 + shp * 26.0);
      float diffuse = light * 0.6 + 0.35;
      float fres = pow(1.0 - max(n.z, 0.0), 2.0);
      float w1 = (diffuse + spec * 0.5) * u_intensity;
      float w2 = (h * 0.5 + 0.5 + spec * 0.3 + fres * 0.3) * u_intensity;
      float w3 = (spec * 1.4 + fres * 0.5) * u_intensity;
      col = softBlend(w1, w2, w3);

    } else if (u_effect == 21) {
      vec2 w = warp(p * 0.4, t * 0.3);
      float angle = 0.2 + shp * 1.3;
      float ca = cos(angle), sa = sin(angle);
      vec2 rp = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
      float band = sin(rp.y * (3.0 + cpx * 5.0) + w.x * (1.0 + dist * 2.5) + t * 0.35);
      float ridge = 1.0 - abs(band);
      ridge = pow(ridge, 5.0 + shp * 10.0);
      float band2 = sin(rp.y * (2.0 + cpx * 3.0) + w.y * (0.8 + dist * 2.0) - t * 0.22 + 1.4);
      float ridge2 = 1.0 - abs(band2);
      ridge2 = pow(ridge2, 3.0 + shp * 8.0);
      float bg = nfbm(p * 0.45 + t * 0.05) * 0.5 + 0.5;
      float w1 = (ridge * 1.4 + bg * 0.25) * u_intensity;
      float w2 = (ridge2 * 1.0 + bg * 0.45) * u_intensity;
      float w3 = (ridge * 0.5 + ridge2 * 0.5) * u_intensity * 0.8;
      col = softBlend(w1, w2, w3);

    } else if (u_effect == 22) {
      vec2 w  = warp(p * 0.7, t * 0.5);
      vec2 w2 = warp(p * 0.4 + w * 0.3, t * 0.3);
      vec2 wp = p + w * (0.4 + dist * 0.6);
      float n1 = snoise(wp * (1.4 + cpx * 1.6) + t * 0.14);
      float n2 = snoise((wp + w2 * dist * 0.4) * (2.0 + cpx * 2.0) + vec2(3.0, 7.0) - t * 0.1);
      float ridge1 = 1.0 - abs(n1);
      ridge1 = pow(ridge1, 5.0 + shp * 12.0);
      float ridge2 = 1.0 - abs(n2);
      ridge2 = pow(ridge2, 4.0 + shp * 10.0);
      float base = (n1 + n2) * 0.25 + 0.5;
      float w1 = (base * 0.6 + ridge1 * 1.2) * u_intensity;
      float w2c = ((1.0 - base) * 0.6 + ridge2 * 1.0) * u_intensity;
      float w3 = (ridge1 * 0.8 + ridge2 * 0.6) * u_intensity;
      col = softBlend(w1, w2c, w3);

    } else if (u_effect == 23) {
      float angle = 0.1 + shp * 1.4;
      float ca = cos(angle), sa = sin(angle);
      vec2 rp = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
      vec2 stretch = vec2(rp.x * (5.0 + cpx * 4.0), rp.y * (0.35 + cpx * 0.3));
      vec2 sw = warp(stretch * 0.3, t * 0.3) * dist;
      float n1 = snoise(stretch + sw + t * 0.08);
      float n2 = snoise(stretch * 1.4 + vec2(2.0, 5.0) + sw - t * 0.06);
      float streak = 1.0 - abs(n1);
      streak = pow(streak, 6.0 + shp * 12.0);
      float streak2 = 1.0 - abs(n2);
      streak2 = pow(streak2, 4.0 + shp * 8.0);
      float bg = nfbm(p * 0.4 + t * 0.04) * 0.4 + 0.4;
      float w1 = (streak * 1.4 + bg * 0.3) * u_intensity;
      float w2 = (streak2 * 0.9 + bg * 0.5) * u_intensity;
      float w3 = (streak * 0.7 + streak2 * 0.4) * u_intensity * 0.8;
      col = softBlend(w1, w2, w3);

    } else if (u_effect == 24) {
      vec2 w1 = warp(p * 0.55, t * 0.4);
      vec2 w2 = warp(p * 0.7 + w1 * 0.4, t * 0.3);
      vec2 wp = p + (w1 + w2) * (0.4 + dist * 0.7);

      float scale = 0.65 + cpx * 0.7;
      float n1 = nfbm(wp * scale + vec2(0.0, 0.0) + t * 0.10);
      float n2 = nfbm(wp * scale + vec2(3.7, 5.2) - t * 0.07);
      float n3 = nfbm(wp * scale + vec2(7.1, 2.3) + t * 0.06);
      float n4 = nfbm(wp * scale + vec2(1.8, 8.4) - t * 0.08);
      float n5 = nfbm(wp * scale + vec2(4.9, 1.1) + t * 0.05);
      float n6 = nfbm(wp * scale + vec2(6.3, 7.8) - t * 0.09);
      float n7 = nfbm(wp * scale + vec2(2.4, 4.6) + t * 0.04);

      float pw = 2.5 + shp * 5.0;
      n1 = pow(clamp(n1, 0.0, 1.0), pw);
      n2 = pow(clamp(n2, 0.0, 1.0), pw);
      n3 = pow(clamp(n3, 0.0, 1.0), pw);
      n4 = pow(clamp(n4, 0.0, 1.0), pw);
      n5 = pow(clamp(n5, 0.0, 1.0), pw);
      n6 = pow(clamp(n6, 0.0, 1.0), pw);
      n7 = pow(clamp(n7, 0.0, 1.0), pw);

      float intens = 0.5 + u_intensity * 0.9;
      float a1 = n1 * u_alpha1 * intens;
      float a2 = n2 * u_alpha2 * intens;
      float a3 = n3 * u_alpha3 * intens;
      float a4 = n4 * u_alpha4 * intens;
      float a5 = n5 * u_alpha5 * intens;
      float a6 = n6 * u_alpha6 * intens;
      float a7 = n7 * u_alpha7 * intens;
      float total = a1 + a2 + a3 + a4 + a5 + a6 + a7 + 0.001;
      col = (u_color1 * a1 + u_color2 * a2 + u_color3 * a3 + u_color4 * a4
           + u_color5 * a5 + u_color6 * a6 + u_color7 * a7) / total;

    } else if (u_effect == 25) {
      float d = (uv.x + (1.0 - uv.y)) * 0.5;
      float w = 0.9 / max(u_scale, 0.25);
      float cyc = t * 0.08;
      float pA = mix(-w, 1.0 + w, sweepEase(fract(cyc)));
      float pB = mix(-w, 1.0 + w, sweepEase(fract(cyc + 0.5)));
      float band = max(
        clamp(1.0 - abs(d - pA) / w, 0.0, 1.0),
        clamp(1.0 - abs(d - pB) / w, 0.0, 1.0)
      );
      float v = band * u_intensity;

      vec2 ggs = gridCounts(6.0 + u_cellSize * 74.0);
      if (u_dotMode > 1.5) {
        ggs = max(vec2(2.0), floor(ggs * (1.0 - u_gap * 0.8)));
      }
      vec2 cell = floor(uv * ggs);
      float clk = t * 1.6;
      // Wrap the stepped clock to keep sin() arguments small. u_time grows
      // unbounded over a session; on mediump-float GPUs (older Android, some
      // iOS) large hash inputs lose precision and the flicker bands/freezes.
      // mod(x, 1024) keeps the crossfade continuous across the wrap
      // (step 1023 fades into step 0, whose hash is the next s0).
      float step0 = mod(floor(clk), 1024.0);
      float step1 = mod(step0 + 1.0, 1024.0);
      float fz = smoothstep(0.0, 1.0, fract(clk));
      float cellSeed = dot(cell, vec2(127.1, 311.7));
      float r1 = fract(sin(cellSeed + step0 * 17.23) * 43758.5453);
      float r2 = fract(sin(cellSeed + step1 * 17.23) * 43758.5453);
      float rnd = mix(r1, r2, fz);
      v += (rnd - 0.5) * u_flicker * 0.9 * (0.15 + band * 0.85);

      col = palette(clamp(v, 0.0, 1.0));
    }

    return col;
  }

  // \u2500\u2500 Mosaic stages \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
  // In the pixel / dot mosaic everything except the per-pixel cell mask is
  // constant across a cell: the effect colour, its blur taps and the
  // highlight wave are all sampled at the cell centre. The renderer uses that
  // for a two-pass path \u2014 IMGFX_PASS 1 evaluates the cell field once per cell
  // into a tiny gridX\xD7gridY target, IMGFX_PASS 2 shades every pixel from it \u2014
  // which draws the same image as the single pass (IMGFX_PASS 0) with a few
  // hundred noise evaluations per frame instead of hundreds of thousands.

  /** Mosaic grid (cells along x / y) of the active mosaic mode. */
  vec2 imgfx_mosaicGrid() {
    vec2 gs = gridCounts(6.0 + u_cellSize * 74.0);
    if (u_dotMode > 1.5) {
      gs = max(vec2(2.0), floor(gs * (1.0 - u_gap * 0.8)));
    }
    return gs;
  }

  /** Effect colour at sampleUV, with the optional 5-tap blur. */
  vec3 imgfx_effectColor(vec2 sampleUV, float aspect, float t) {
    float dist = u_distortion;
    float soft = u_softness;
    float cpx = u_complexity;
    float shp = u_shape;
    if (u_blur < 0.01) {
      return computeEffect(sampleUV, aspect, t, dist, soft, cpx, shp);
    }
    float r = u_blur * 0.02;
    vec3 col = computeEffect(sampleUV, aspect, t, dist, soft, cpx, shp) * 0.4;
    col += computeEffect(sampleUV + vec2( r,  0.0), aspect, t, dist, soft, cpx, shp) * 0.15;
    col += computeEffect(sampleUV + vec2(-r,  0.0), aspect, t, dist, soft, cpx, shp) * 0.15;
    col += computeEffect(sampleUV + vec2( 0.0,  r), aspect, t, dist, soft, cpx, shp) * 0.15;
    col += computeEffect(sampleUV + vec2( 0.0, -r), aspect, t, dist, soft, cpx, shp) * 0.15;
    return col;
  }

  /** Highlight wave weight of the cell centred at cellCenter. */
  float imgfx_cellHighlight(vec2 cellCenter, float aspect, float t) {
    if (u_highlight <= 0.01 && u_hlScale <= 0.01) return 0.0;
    vec2 cp2 = (cellCenter - 0.5) * u_scale;
    cp2.x *= aspect;
    float lw = sin(cp2.x * 3.0 + t * 1.5) * 0.5 + 0.5;
    lw *= sin(cp2.y * 2.5 - t * 1.1) * 0.5 + 0.5;
    lw += (snoise(cp2 * 2.0 + t * 0.6) * 0.5 + 0.5) * 0.3;
    float hlFactor = clamp(lw, 0.0, 1.0);
    return hlFactor * hlFactor;
  }

  /** Per-pixel stage: vignette, colour alpha and \u2014 in mosaic modes \u2014 the
   *  cell mask, highlight and edge fade. col is the effect colour of the
   *  pixel's cell (or of the pixel itself in raw mode). */
  vec4 imgfx_shade(vec2 uv, vec3 col, float hlFactor, vec2 gridSize) {
    vec3 baseCol = col;
    if (u_dotMode < 0.5) {
      col = pow(col, vec3(1.3));
    }

    // CSS-pixel distance to the nearest edge \u2014 keeps the vignette / edge-fade
    // bands a consistent physical width on every side of any aspect ratio.
    vec2 cssRes = u_resolution / max(u_dpr, 0.0001);
    vec2 cssCoord = uv * cssRes;
    float edgeDistPx = min(
      min(cssCoord.x, cssRes.x - cssCoord.x),
      min(cssCoord.y, cssRes.y - cssCoord.y)
    );
    float vigRangePx = 40.0 * (1.0 + u_vignette * 3.0);
    float vig = (edgeDistPx * edgeDistPx) / (vigRangePx * vigRangePx);
    vig = smoothstep(0.0, 1.0, vig);
    col *= mix(1.0, vig, u_vignette * u_vigOpacity);

    float colorAlpha = (u_alpha1 + u_alpha2 + u_alpha3 + u_alpha4 + u_alpha5) / 5.0;
    if (colorAlpha < 0.999) {
      vec3 c1d = col - u_color1, c2d = col - u_color2, c3d = col - u_color3, c4d = col - u_color4, c5d = col - u_color5;
      float prox1 = exp(-8.0 * dot(c1d, c1d));
      float prox2 = exp(-8.0 * dot(c2d, c2d));
      float prox3 = exp(-8.0 * dot(c3d, c3d));
      float prox4 = exp(-8.0 * dot(c4d, c4d));
      float prox5 = exp(-8.0 * dot(c5d, c5d));
      float pTotal = prox1 + prox2 + prox3 + prox4 + prox5 + 0.0001;
      colorAlpha = (prox1*u_alpha1 + prox2*u_alpha2 + prox3*u_alpha3 + prox4*u_alpha4 + prox5*u_alpha5) / pTotal;
    }
    float alpha = colorAlpha;

    if (u_dotMode > 0.5) {
      // cellLocal is in [0,1] within each cell. Because gridSize was chosen so
      // that cell PIXEL size is square, distance / mask math here works in
      // screen-square units even though we're operating in normalised cell uv.
      vec2 cellLocal = fract(uv * gridSize);

      float scaleBoost = 1.0 + smoothstep(0.2, 0.8, hlFactor) * u_hlScale * 1.2;

      float mask = 1.0;
      if (u_dotMode < 1.5) {
        float gapW = u_gap * 0.35 / scaleBoost;
        if (gapW > 0.003) {
          mask = step(gapW, cellLocal.x) * step(gapW, 1.0 - cellLocal.x)
               * step(gapW, cellLocal.y) * step(gapW, 1.0 - cellLocal.y);
        }
      } else {
        // Render the circular dot mask in screen-pixel space rather than
        // cell-local UV. We map the cell-local offset to actual pixels
        // (cellPx = u_resolution / gridSize), then apply a 1-pixel AA
        // floor to the smoothstep edge so the dot rim is crisp and
        // properly anti-aliased even at u_dotSoftness near 0. The user
        // softness slider still scales linearly on top of the floor.
        // No fwidth() / GL_OES_standard_derivatives needed - dPx is
        // already in pixel units, so a fixed 1-px edge IS pixel-perfect.
        // gridCounts() already keeps cells square in screen space, so
        // pxOffset traces true circles (not ellipses) on any aspect.
        vec2 cellPx = u_resolution / gridSize;
        vec2 pxOffset = (cellLocal - 0.5) * cellPx;
        float dPx = length(pxOffset);
        float minCellPx = min(cellPx.x, cellPx.y);
        float radiusPx = u_dotSize * 0.5 * minCellPx * scaleBoost;
        // 0.5-px AA floor (1-px total smoothstep ramp) keeps the rim
        // pixel-perfect at u_dotSoftness=0 while letting the user softness
        // value dominate at the bundled preset defaults (e.g. softness=0.1
        // on a ~28-px cell yields softPx=0.56 -> ~1.1-px ramp, matching
        // the original cell-local behaviour). A larger floor (e.g. 1.0)
        // would widen low-softness dots and visually lighten dot presets.
        float aaPx = 0.5;
        float softPx = u_dotSoftness * 0.2 * minCellPx;
        float edgePx = max(aaPx, softPx);
        mask = 1.0 - smoothstep(radiusPx - edgePx, radiusPx + edgePx, dPx);
      }

      if (u_highlight > 0.01) {
        float hl = hlFactor * u_highlight;
        col = col * (1.0 + hl * 2.5) + vec3(hl * hl * 0.3);
      }

      if (u_edgeFade > 0.5 && u_fadeStr > 0.005) {
        float ef = smoothstep(0.0, u_edgeFade, edgeDistPx);
        mask *= mix(1.0, ef, u_fadeStr);
      }

      float baseOpacity = (u_dotMode < 1.5) ? u_fillOpacity : 0.0;
      alpha = colorAlpha * mix(baseOpacity, u_dotOpacity, mask);

      float bgLum  = dot(u_cardBg, vec3(0.299, 0.587, 0.114));
      float colLum = dot(baseCol, vec3(0.299, 0.587, 0.114));
      alpha *= smoothstep(0.0, 0.33, abs(colLum - bgLum));
    }

    return vec4(col, alpha * u_shaderOpacity);
  }

  void main() {
    float aspect = u_resolution.x / u_resolution.y;
    float t = u_time * u_speed;
  #if IMGFX_PASS == 1
    // Cell field: one fragment per cell (viewport = u_grid), so the fragment
    // coordinate is the cell centre in grid units.
    vec2 cellCenter = gl_FragCoord.xy / u_grid;
    gl_FragColor = vec4(imgfx_effectColor(cellCenter, aspect, t), imgfx_cellHighlight(cellCenter, aspect, t));
  #elif IMGFX_PASS == 2
    // Composite: every pixel reads its cell's field texel.
    vec2 uv = gl_FragCoord.xy / u_resolution;
    vec4 field = texture2D(u_field, (floor(uv * u_grid) + 0.5) / u_fieldSize);
    gl_FragColor = imgfx_shade(uv, field.rgb, field.a, u_grid);
  #else
    vec2 uv = gl_FragCoord.xy / u_resolution;
    vec2 gridSize = imgfx_mosaicGrid();
    vec2 sampleUV = uv;
    float hlFactor = 0.0;
    if (u_dotMode > 0.5) {
      sampleUV = (floor(uv * gridSize) + vec2(0.5)) / gridSize;
      hlFactor = imgfx_cellHighlight(sampleUV, aspect, t);
    }
    gl_FragColor = imgfx_shade(uv, imgfx_effectColor(sampleUV, aspect, t), hlFactor, gridSize);
  #endif
  }
`;var SA=/\bif\s*\(\s*u_effect\s*==\s*(\d+)\s*\)\s*\{/,wA=/^\s*else\s+if\s*\(\s*u_effect\s*==\s*(\d+)\s*\)\s*\{/;function EA(t,e){let n=0;for(let i=e;i<t.length;i++){let a=t[i];if(a==="{")n++;else if(a==="}"&&--n===0)return i}return-1}function i1(t,e){let n=/uniform\s+int\s+u_effect\s*;/;if(!n.test(t))return t;let i=t.replace(n,`const int u_effect = ${e|0};`),a=SA.exec(i);if(!a)return i;let s=a.index,r=s+a[0].length-1,o="{}",l=-1,c=Number(a[1]);for(;;){let f=EA(i,r);if(f<0)return i;c===e&&(o=i.slice(r,f+1)),l=f+1;let h=wA.exec(i.slice(l));if(!h)break;c=Number(h[1]),r=l+h[0].length-1}return/^\s*else\b/.test(i.slice(l))?i:i.slice(0,s)+o+i.slice(l)}var a1=1e3/10,$p=1.25,TA=2;function o1(){return typeof window>"u"?1:Math.min(window.devicePixelRatio||1,TA)}var xe=null;function AA(){return{u_resolution:{value:new $e(1,1)},u_dpr:{value:1},u_time:{value:0},u_color1:{value:new qe(1710618)},u_color2:{value:new qe(8421504)},u_color3:{value:new qe(14277081)},u_color4:{value:new qe(4210752)},u_color5:{value:new qe(12632256)},u_color6:{value:new qe(6316128)},u_color7:{value:new qe(10526880)},u_cardBg:{value:new qe(986895)},u_alpha1:{value:1},u_alpha2:{value:1},u_alpha3:{value:1},u_alpha4:{value:1},u_alpha5:{value:1},u_alpha6:{value:1},u_alpha7:{value:1},u_speed:{value:1},u_intensity:{value:1},u_scale:{value:1.5},u_direction:{value:0},u_softness:{value:.75},u_distortion:{value:.3},u_complexity:{value:.2},u_shape:{value:.5},u_flicker:{value:0},u_vignette:{value:.25},u_vigOpacity:{value:1},u_blur:{value:0},u_highlight:{value:.4},u_shaderOpacity:{value:1},u_cellSize:{value:.5},u_gap:{value:.3},u_dotSize:{value:.8},u_dotSoftness:{value:.1},u_dotOpacity:{value:1},u_hlScale:{value:0},u_fillOpacity:{value:0},u_edgeFade:{value:16},u_fadeStr:{value:1},u_dotMode:{value:2},u_effect:{value:4},u_sweepEase:{value:0},u_grid:{value:new $e(2,2)},u_fieldSize:{value:new $e(1,1)},u_field:{value:null}}}function l1(){if(xe)return xe;let t=document.createElement("canvas");t.width=8,t.height=8;let e=new Zp({canvas:t,alpha:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!1,antialias:!1,powerPreference:"high-performance"});e.setPixelRatio(Math.min(typeof window<"u"?window.devicePixelRatio:1,$p)),e.setClearColor(0,0),e.autoClear=!0;let n=e.getContext(),i=new Uu,a=new vl(-1,1,1,-1,0,1),s=AA(),r=new gl(2,2),o=new Qn(r);i.add(o),xe={glCanvas:t,gl:n,renderer:e,scene:i,camera:a,fragSrc:Gu,materials:new Map,fieldTarget:null,geometry:r,mesh:o,uniforms:s,instances:new Set,rafId:0,lastFrameMs:0,lastTickMs:performance.now(),lastInstance:null,onContextLost:null,onContextRestored:null,contextLost:!1};let l=f=>{f.preventDefault(),xe&&(xe.contextLost=!0,xe.rafId!==0&&(cancelAnimationFrame(xe.rafId),xe.rafId=0))},c=()=>{if(xe){xe.contextLost=!1,xe.lastInstance=null;for(let f of xe.instances)f.uniformsDirty=!0;Yr()}};return t.addEventListener("webglcontextlost",l,!1),t.addEventListener("webglcontextrestored",c,!1),xe.onContextLost=l,xe.onContextRestored=c,Yr(),xe}function CA(){if(xe){xe.rafId!==0&&cancelAnimationFrame(xe.rafId),xe.onContextLost&&xe.glCanvas.removeEventListener("webglcontextlost",xe.onContextLost,!1),xe.onContextRestored&&xe.glCanvas.removeEventListener("webglcontextrestored",xe.onContextRestored,!1),xe.geometry.dispose();for(let t of xe.materials.values())t.dispose();xe.materials.clear(),xe.fieldTarget?.dispose(),xe.renderer.dispose(),xe=null}}function RA(t,e){let n=e.preset,i=t.uniforms;i.u_effect.value=n.effectIndex,i.u_speed.value=n.speed;let a=1+Math.max(0,e.strength-1)*2.2;i.u_intensity.value=n.intensity*a,i.u_scale.value=n.scale,i.u_direction.value=n.direction*Math.PI/180,i.u_softness.value=n.softness,i.u_distortion.value=n.distortion,i.u_complexity.value=n.complexity,i.u_shape.value=n.shape,i.u_flicker.value=n.flicker??0,i.u_vignette.value=n.vignette,i.u_vigOpacity.value=n.vigOpacity,i.u_blur.value=n.blur,i.u_highlight.value=n.highlight*a,i.u_shaderOpacity.value=n.shaderOpacity,i.u_dotMode.value=n.dotMode,i.u_sweepEase.value=n.sweepEase!=null?Math.floor(n.sweepEase):0;let s=n.dotMode===1?n.pixelConfig:n.dotConfig;i.u_cellSize.value=As(s.cellSize,e.pixelScale),i.u_gap.value=s.gap,i.u_dotSize.value=s.dotSize,i.u_dotSoftness.value=s.dotSoftness,i.u_dotOpacity.value=s.dotOpacity,i.u_hlScale.value=s.hlScale,i.u_fillOpacity.value=s.fillOpacity,i.u_edgeFade.value=s.edgeFade,i.u_fadeStr.value=s.fadeStr;let[r,o,l]=Mi(e.cardBgOverride??n.cardBg);for(let c=0;c<7;c++){let f=e.colorsOverride?.[c],[h,u,d]=f!=null?Mi(f):bl(e,c);i[`u_color${c+1}`].value.setRGB(h,u,d),i[`u_alpha${c+1}`].value=n.alphas[c]}i.u_cardBg.value.setRGB(r,o,l),e.uniformsDirty=!1}function em(t){return t.cardBgOverride??t.preset.cardBg}function bl(t,e){let n=t.preset,[i,a,s]=Mi(n.colors[e]);if(t.cardBgOverride==null)return[i,a,s];let[r,o,l]=Mi(n.cardBg),c=f=>Math.round(f*255);return c(i)===c(r)&&c(a)===c(o)&&c(s)===c(l)?Mi(t.cardBgOverride):[i,a,s]}function DA(t){return{iw:Math.max(1,Math.floor(t.cssWidth*t.dpr)),ih:Math.max(1,Math.floor(t.cssHeight*t.dpr))}}function c1(t){let e=0,n=0;for(let f of t.instances)!f.visible||f.paused||(f.cssWidth>e&&(e=f.cssWidth),f.cssHeight>n&&(n=f.cssHeight));if(e<=0||n<=0)return;let i=t.renderer.getPixelRatio(),a=Math.max(1,Math.floor(e*i)),s=Math.max(1,Math.floor(n*i)),r=t.glCanvas.width,o=t.glCanvas.height;if(a<=r&&s<=o)return;let l=Math.max(e,r/Math.max(i,1e-4)),c=Math.max(n,o/Math.max(i,1e-4));t.renderer.setSize(l,c,!1)}var LA=!0,s1=320;function jp(t,e,n){let i=`${n}:${e}`,a=t.materials.get(i);if(a)return a;let s=n===1;return a=new li({vertexShader:n1,fragmentShader:i1(t.fragSrc,e),defines:{IMGFX_PASS:n},uniforms:t.uniforms,transparent:!s,depthTest:!1,depthWrite:!1,blending:s?bi:Ba}),t.materials.set(i,a),a}function zA(t){let e=Math.fround,n=t.u_resolution.value,i=e(Math.max(t.u_dpr.value,1e-4)),a=e(6+e(e(t.u_cellSize.value)*74)),s=Math.max(2,Math.floor(e(e(a*e(e(n.x)/i))/s1))),r=Math.max(2,Math.floor(e(e(a*e(e(n.y)/i))/s1)));if(t.u_dotMode.value>1.5){let o=e(1-e(e(t.u_gap.value)*.8));s=Math.max(2,Math.floor(e(s*o))),r=Math.max(2,Math.floor(e(r*o)))}return{gx:s,gy:r}}function Kp(t,e,n,i){let a=new ri(e,n,{type:i,format:On,minFilter:Vt,magFilter:Vt,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1});t.renderer.setRenderTarget(a);let s=t.gl,r=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;return t.renderer.setRenderTarget(null),r?a:(a.dispose(),null)}function OA(t,e,n){let i=t.fieldTarget;if(i&&i.width>=e&&i.height>=n)return i;let a=Math.max(e,i?.width??64),s=Math.max(n,i?.height??64);return i?(i.setSize(a,s),i):(t.fieldTarget=Kp(t,a,s,Ki)??Kp(t,a,s,bs)??Kp(t,a,s,ta),t.fieldTarget)}function tm(t){let e=t.uniforms,n=e.u_effect.value,i=e.u_dotMode.value>.5,a=LA&&i&&t.fragSrc===Gu?NA(t):null;if(!a){t.mesh.material=jp(t,n,0),t.renderer.render(t.scene,t.camera);return}let s=e.u_grid.value;a.viewport.set(0,0,s.x,s.y),t.mesh.material=jp(t,n,1),t.renderer.setRenderTarget(a),t.renderer.render(t.scene,t.camera),t.renderer.setRenderTarget(null),e.u_fieldSize.value.set(a.width,a.height),e.u_field.value=a.texture,t.mesh.material=jp(t,n,2),t.renderer.render(t.scene,t.camera)}function NA(t){let{gx:e,gy:n}=zA(t.uniforms);return t.uniforms.u_grid.value.set(e,n),OA(t,e,n)}function u1(t,e,n){if(t.contextLost)return;let{iw:i,ih:a}=DA(e),s=Math.max(1,e.cssWidth),r=Math.max(1,e.cssHeight);t.renderer.setViewport(0,0,s,r),t.renderer.setScissor(0,0,s,r),t.renderer.setScissorTest(!0),t.uniforms.u_resolution.value.set(i,a),t.uniforms.u_dpr.value=e.dpr||1,t.lastInstance===e&&!e.uniformsDirty||(RA(t,e),t.lastInstance=e),t.uniforms.u_time.value=e.accumulatedTime,tm(t);let l=Math.max(1,Math.floor(e.cssWidth*e.canvasDpr)),c=Math.max(1,Math.floor(e.cssHeight*e.canvasDpr));(e.canvas.width!==l||e.canvas.height!==c)&&(e.canvas.width=l,e.canvas.height=c),e.ctx.clearRect(0,0,l,c);let f=t.glCanvas.height-a;e.ctx.imageSmoothingEnabled=!1,e.ctx.drawImage(t.glCanvas,0,f,i,a,0,0,l,c),e.reveal?.afterShaderFrame(t,e,n),e.reveal&&e.reveal.isActive()&&(t.lastInstance=null)}function IA(t,e,n){!e.visible||e.paused||e.cssWidth<1||e.cssHeight<1||u1(t,e,n)}function Zr(t){xe&&(xe.contextLost||t.visible&&(t.cssWidth<1||t.cssHeight<1||(c1(xe),u1(xe,t,performance.now()))))}var r1=null;function PA(t){for(let e of t.instances)if(e.visible&&!e.paused)return!0;return!1}var f1=t=>{if(!xe)return;if(xe.contextLost){xe.rafId=0;return}if(!PA(xe)){xe.rafId=0,r1?.();return}xe.rafId=requestAnimationFrame(f1);let e=t-xe.lastFrameMs;if(e<a1)return;xe.lastFrameMs=t-e%a1;let n=(t-xe.lastTickMs)/1e3;xe.lastTickMs=t;for(let i of xe.instances)i.visible&&!i.paused&&(i.accumulatedTime+=n*i.speedMul);c1(xe);for(let i of xe.instances)IA(xe,i,t);r1?.()};function Yr(){xe&&(xe.contextLost||xe.rafId===0&&(xe.lastTickMs=performance.now(),xe.lastFrameMs=xe.lastTickMs,xe.rafId=requestAnimationFrame(f1)))}function As(t,e){return!(e>0)||e===1?t:((6+t*74)/e-6)/74}function nm(t){let e=l1(),n=t.canvas.getContext("2d");if(!n)throw new Error("img-fx: 2D context unavailable");let i={canvas:t.canvas,ctx:n,cssWidth:t.cssWidth,cssHeight:t.cssHeight,dpr:Math.min(typeof window<"u"?window.devicePixelRatio:1,$p),canvasDpr:o1(),preset:t.preset,cardBgOverride:t.cardBg??null,colorsOverride:null,strength:Math.max(0,Math.min(2,t.strength??1)),speedMul:t.speed!=null&&t.speed>0?t.speed:1,pixelScale:t.pixelScale!=null&&t.pixelScale>0?t.pixelScale:1,visible:!0,paused:!1,uniformsDirty:!0,reveal:null,accumulatedTime:Math.random()*1e3,startedAtMs:performance.now()};return e.instances.add(i),Yr(),i}function im(t){xe&&(xe.instances.delete(t),xe.lastInstance===t&&(xe.lastInstance=null),t.reveal?.dispose(),t.reveal=null,xe.instances.size===0&&CA())}function am(t,e,n){t.cssWidth=e,t.cssHeight=n,typeof window<"u"&&(t.dpr=Math.min(window.devicePixelRatio,$p),t.canvasDpr=o1())}function sm(t,e){t.preset=e,t.uniformsDirty=!0}function rm(t,e){t.cardBgOverride=e,t.uniformsDirty=!0}function om(t,e){t.colorsOverride=e&&e.length>0?e.slice(0,7):null,t.uniformsDirty=!0}function lm(t,e){t.visible=e,e&&Yr()}function cm(t,e){t.paused=e,e||Yr()}function um(t,e){t.strength=Math.max(0,Math.min(2,e)),t.uniformsDirty=!0}function fm(t,e){t.speedMul=e>0?e:1}function hm(t,e){t.pixelScale=e>0?e:1,t.uniformsDirty=!0}function Vu(t){let e=l1(),n=t??Gu;if(e.fragSrc!==n){e.fragSrc=n;for(let i of e.materials.values())i.dispose();e.materials.clear();for(let i of e.instances)i.uniformsDirty=!0;Yr()}}var h1={linear:t=>t,smoothstep:t=>t*t*(3-2*t),easeOutCubic:t=>1-Math.pow(1-t,3),easeOutQuint:t=>1-Math.pow(1-t,5),easeInOutCubic:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,easeOutExpo:t=>t===1?1:1-Math.pow(2,-10*t),easeOutBack:t=>1+2.70158*Math.pow(t-1,3)+1.70158*Math.pow(t-1,2)};function Jr(t,e){return(h1[t]??h1.smoothstep)(Math.max(0,Math.min(1,e)))}var UA=64,BA=96,Qr=320,HA=.006;function gm(t,e,n){let i=e/Math.max(1,n),a=t.width/Math.max(1,t.height),s=0,r=0,o=t.width,l=t.height;a>i?(o=t.height*i,s=(t.width-o)/2):(l=t.width/i,r=(t.height-l)/2);let c=Math.min(o,l)*HA;return o-2*c>1&&l-2*c>1&&(s+=c,r+=c,o-=2*c,l-=2*c),{sx:s,sy:r,sw:o,sh:l}}var dm=new Map;function vm(t){let e=dm.get(t);return e||(e=new Promise((n,i)=>{let a=new Image,s=()=>n(a);a.onerror=r=>{dm.delete(t),i(r)},typeof a.decode=="function"?(a.src=t,a.decode().then(s,()=>{a.complete&&a.naturalWidth>0?s():a.onload=s})):(a.onload=s,a.src=t)}),dm.set(t,e),e)}function ui(t,e,n,i,a){let s=e==="a"?t.coverA:t.coverB;if(!s){let r=document.createElement("canvas"),o=r.getContext("2d");if(!o)throw new Error("img-fx: 2D context unavailable for cover bitmap");s={canvas:r,ctx:o,img:null,w:0,h:0},e==="a"?t.coverA=s:t.coverB=s}if(s.img!==n||s.w!==i||s.h!==a){s.canvas.width=i,s.canvas.height=a,s.w=i,s.h=a,s.img=n;let{sx:r,sy:o,sw:l,sh:c}=gm(n,i,a);s.ctx.clearRect(0,0,i,a),s.ctx.imageSmoothingEnabled=!0,s.ctx.imageSmoothingQuality="high",s.ctx.drawImage(n,r,o,l,c,0,0,i,a)}return s.canvas}function m1(t){return t.dotMode===2?BA:UA}function g1(t){let e=t.revealConfig;return t.dotMode===2?{duration:Math.max(.05,e.dotDuration),easingKey:e.dotEasing}:{duration:Math.max(.05,e.duration),easingKey:e.easing}}function FA(t,e,n,i){let a=n/(i-1),s=e/(i-1),r=a-.5,o=s-.5;switch(t){case"radialCenter":return 1-Math.sqrt(r*r+o*o)*2;case"radialCorner":return 1-Math.sqrt(a*a+s*s)/1.414;case"linearTop":return 1-s;case"linearBottom":return s;case"linearLeft":return 1-a;case"linearRight":return a;case"diagonalTL":return 1-(a+s)/2;case"diagonalBR":return(a+s)/2;case"diamond":return 1-(Math.abs(r)+Math.abs(o));case"blindsH":return 1-s*8%1;case"blindsV":return 1-a*8%1;default:return-1}}function v1(t,e,n,i,a){let s=e.uniforms.u_dotMode.value,r=e.uniforms.u_fillOpacity.value,o=n.preset.dotMode,l=o<1.5?0:1;e.uniforms.u_dotMode.value=l,e.uniforms.u_fillOpacity.value=l>.5?o===1?n.preset.pixelConfig.fillOpacity:n.preset.dotConfig.fillOpacity:0,tm(e);let c=Math.max(1,Math.floor(n.cssWidth*n.dpr)),f=Math.max(1,Math.floor(n.cssHeight*n.dpr)),h=Math.max(0,e.glCanvas.height-f);t.sampleGpuCanvas||(t.sampleGpuCanvas=document.createElement("canvas"),t.sampleGpuCtx=t.sampleGpuCanvas.getContext("2d"));let u=t.sampleGpuCanvas,d=t.sampleGpuCtx;return(u.width!==a||u.height!==a)&&(u.width=a,u.height=a),d.clearRect(0,0,a,a),d.drawImage(e.glCanvas,0,h,c,f,0,0,a,a),i.clearRect(0,0,a,a),i.drawImage(u,0,0),e.uniforms.u_dotMode.value=s,e.uniforms.u_fillOpacity.value=r,t.sampleImgData=i.getImageData(0,0,a,a),t.sampleDataCache=t.sampleImgData.data,t.sampleDataCache}function y1(t,e){t.sampleCanvas||(t.sampleCanvas=document.createElement("canvas"),t.sampleCtx=t.sampleCanvas.getContext("2d",{willReadFrequently:!0})),(t.sampleCanvas.width!==e||t.sampleCanvas.height!==e)&&(t.sampleCanvas.width=e,t.sampleCanvas.height=e,t.sampleImgData=null,t.sampleDataCache=null,t.sampleFrameCounter=0),t.maskGrad||(t.maskGrad=document.createElement("canvas"),t.maskGradCtx=t.maskGrad.getContext("2d")),(t.maskGrad.width!==e||t.maskGrad.height!==e)&&(t.maskGrad.width=e,t.maskGrad.height=e,t.maskImgData=null),!t.maskImgData&&t.maskGradCtx&&(t.maskImgData=t.maskGradCtx.createImageData(e,e))}function GA(t,e,n,i){if(!t.image)return;let a=n.preset,s=n.canvas.width,r=n.canvas.height;(i.canvas.width!==s||i.canvas.height!==r)&&(i.canvas.width=s,i.canvas.height=r),i.clearRect(0,0,s,r);let{duration:o,easingKey:l}=g1(a),c=(performance.now()-t.revealStartMs)/1e3,f=Math.min(c/o,1),h=Jr(l,f),u=t.image,{sx:d,sy:x,sw:p,sh:m}=gm(u,s,r),g=a.revealConfig.blur;if(f<1&&g>0){let $=g*(1-h);i.canvas.style.filter=$>.1?`blur(${$.toFixed(1)}px)`:"none"}else i.canvas.style.filter="none";if(f>=1){i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",i.drawImage(ui(t,"a",u,s,r),0,0);return}let v=m1(a);y1(t,v);let y=t.sampleCtx,_=t.maskGrad,S=t.maskGradCtx,C=a.revealConfig.maskShape,T=a.revealConfig.softness,b=C.startsWith("shader"),w=null,R=null,U=null;if(b){let $=t.sampleFrameCounter++;t.sampleDataCache==null||($&1)===0?w=v1(t,e,n,y,v):w=t.sampleDataCache;let ge={shaderColor1:0,shaderColor2:1,shaderColor3:2,shaderColor4:3,shaderColor5:4};if(ge[C]!=null&&(R=bl(n,ge[C])),C==="shaderHighlight"){let re=Mi(em(n));U=[];for(let he=0;he<5;he++){let te=bl(n,he),we=te[0]-re[0],Se=te[1]-re[1],_e=te[2]-re[2];Math.sqrt(we*we+Se*Se+_e*_e)>.15&&U.push(te)}U.length===0&&(U=[bl(n,0)])}}let B=1-h*(1+T),N=C==="gradientSweep",L=0,H=0,J=2,Q=a.flicker??0,G=null,j=null,W=0,ce=0,z=0;if(Q>.003){J=Math.max(2,Math.floor(6+As(a.pixelConfig.cellSize,n.pixelScale)*74));let $=n.accumulatedTime*Math.max(a.speed,2)*1.6,I=Math.floor($);W=I%1024,ce=(W+1)%1024,z=$-I,z=z*z*(3-2*z);let ge=(he,te)=>{let we=Math.sin(he*127.1+te*17.23)*43758.5453;return we-Math.floor(we)};j=ge;let re=J*J;(!t.gsFlickerTable||t.gsFlickerTable.length!==re)&&(t.gsFlickerTable=new Float32Array(re)),G=t.gsFlickerTable;for(let he=0;he<re;he++){let te=ge(he,W)*(1-z)+ge(he,ce)*z;G[he]=(te-.5)*Q*1.6}}N&&(L=.9/Math.max(a.scale,.25),H=-L+h*(1+2*L));let K=t.maskImgData,se=K.data;for(let $=0;$<v;$++)for(let I=0;I<v;I++){let ge;if(b&&w){let te=($*v+I)*4,we=w[te]/255,Se=w[te+1]/255,_e=w[te+2]/255;if(U){let je=0;for(let le of U){let Pe=we-le[0],st=Se-le[1],Ze=_e-le[2],Ae=Math.exp(-10*(Pe*Pe+st*st+Ze*Ze));Ae>je&&(je=Ae)}ge=je}else if(R){let je=we-R[0],le=Se-R[1],Pe=_e-R[2];ge=Math.exp(-8*(je*je+le*le+Pe*Pe))}else ge=(w[te]*.299+w[te+1]*.587+w[te+2]*.114)/255}else N?ge=0:ge=FA(C,$,I,v);let re;if(N){let te=I/(v-1),we=$/(v-1),Se=(te+we)*.5;re=(H+L-Se)/(2*L)}else re=(ge-B)/T;if(G&&re>-.5&&re<1.5){let te=re<0?0:re>1?1:re,we=te*(1-te)*4;if(we>.001){let Se=I/(v-1),_e=$/(v-1),je=Math.floor(_e*J)*J+Math.floor(Se*J);re+=G[je]*we}}re<0?re=0:re>1&&(re=1),re=re*re*(3-2*re);let he=($*v+I)*4;se[he]=255,se[he+1]=255,se[he+2]=255,se[he+3]=re*255+.5|0}if(S.putImageData(K,0,0),a.dotMode===1)kA(t,i,u,d,x,p,m,a,c,s,r,n,N?0:Q,j,W,ce,z);else{a.dotMode===2?VA(t,i,u,d,x,p,m,As(a.pixelConfig.cellSize,n.pixelScale),c,a.revealConfig.pixDuration,a.revealConfig.pixEasing,n,s,r):(i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",i.drawImage(ui(t,"a",u,s,r),0,0)),i.globalCompositeOperation="destination-in";let $=a.dotMode===2&&b;$&&(i.imageSmoothingEnabled=!1),i.drawImage(_,0,0,s,r),$&&(i.imageSmoothingEnabled=!0),i.globalCompositeOperation="source-over"}}function VA(t,e,n,i,a,s,r,o,l,c,f,h,u,d){let x=6+o*74,p=Math.max(1,h.cssWidth),m=Math.max(1,h.cssHeight),g=Math.max(2,Math.floor(x*p/Qr)),v=Math.max(2,Math.floor(x*m/Qr)),y=g*v,_=Math.max(.05,c),S=Math.max(0,Math.min(1,l/_)),C=Jr(f,S);t.pixCanvas||(t.pixCanvas=document.createElement("canvas"),t.pixCtx=t.pixCanvas.getContext("2d"));let T=t.pixCanvas,b=t.pixCtx;(T.width!==g||T.height!==v)&&(T.width=g,T.height=v),t.pixDrop||(t.pixDrop=document.createElement("canvas"),t.pixDropCtx=t.pixDrop.getContext("2d"));let w=t.pixDrop,R=t.pixDropCtx;if(w.width!==g||w.height!==v){w.width=g,w.height=v,t.pixDropImgData=R.createImageData(g,v);let H=t.pixDropImgData.data;for(let J=0;J<H.length;J+=4)H[J]=255,H[J+1]=255,H[J+2]=255}let U=.07,B=1/(2*U);if(!t.pixDropPattern||t.pixDropPatternW!==g||t.pixDropPatternH!==v||t.pixDropRevealStart!==t.revealStartMs){t.pixDropPattern=new Float32Array(y);let H=U,J=1-2*U;for(let Q=0;Q<t.pixDropPattern.length;Q++)t.pixDropPattern[Q]=H+Math.random()*J;t.pixDropPatternW=g,t.pixDropPatternH=v,t.pixDropRevealStart=t.revealStartMs}let N=t.pixDropImgData.data,L=t.pixDropPattern;for(let H=0;H<L.length;H++){let Q=.5+(L[H]-C)*B;Q<0?Q=0:Q>1&&(Q=1),N[H*4+3]=Q*255+.5|0}R.putImageData(t.pixDropImgData,0,0),b.globalCompositeOperation="source-over",b.clearRect(0,0,g,v),b.imageSmoothingEnabled=!0,b.imageSmoothingQuality="high",b.drawImage(ui(t,"a",n,u,d),0,0,u,d,0,0,g,v),b.globalCompositeOperation="destination-in",b.imageSmoothingEnabled=!1,b.drawImage(w,0,0),b.globalCompositeOperation="source-over",e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(ui(t,"a",n,u,d),0,0),e.imageSmoothingEnabled=!1,e.drawImage(T,0,0,g,v,0,0,u,d),e.imageSmoothingEnabled=!0}function kA(t,e,n,i,a,s,r,o,l,c,f,h,u,d,x,p,m){let v=6+As(o.pixelConfig.cellSize,h.pixelScale)*74,y=Math.max(1,h.cssWidth),_=Math.max(1,h.cssHeight),S=Math.max(2,Math.floor(v*y/Qr)),C=Math.max(2,Math.floor(v*_/Qr)),T=S*C,b=Math.max(.05,o.revealConfig.pixDuration),w=Math.max(0,Math.min(1,l/b)),R=Jr(o.revealConfig.pixEasing,w);t.pixCanvas||(t.pixCanvas=document.createElement("canvas"),t.pixCtx=t.pixCanvas.getContext("2d"));let U=t.pixCanvas,B=t.pixCtx;(U.width!==S||U.height!==C)&&(U.width=S,U.height=C),t.pixDrop||(t.pixDrop=document.createElement("canvas"),t.pixDropCtx=t.pixDrop.getContext("2d"));let N=t.pixDrop,L=t.pixDropCtx;if(N.width!==S||N.height!==C){N.width=S,N.height=C,t.pixDropImgData=L.createImageData(S,C);let W=t.pixDropImgData.data;for(let ce=0;ce<W.length;ce+=4)W[ce]=255,W[ce+1]=255,W[ce+2]=255}let H=.07,J=1/(2*H);if(!t.pixDropPattern||t.pixDropPatternW!==S||t.pixDropPatternH!==C||t.pixDropRevealStart!==t.revealStartMs){t.pixDropPattern=new Float32Array(T);let W=H,ce=1-2*H;for(let z=0;z<t.pixDropPattern.length;z++)t.pixDropPattern[z]=W+Math.random()*ce;t.pixDropPatternW=S,t.pixDropPatternH=C,t.pixDropRevealStart=t.revealStartMs}let Q=t.pixDropImgData.data,G=t.pixDropPattern,j=u>.003&&d!=null;for(let W=0;W<G.length;W++){let ce=G[W],z=.5+(ce-R)*J;if(z<0?z=0:z>1&&(z=1),j){let K=1-Math.abs(R-ce)*6.25;if(K>0){let se=d(W,x)*(1-m)+d(W,p)*m;z+=(se-.5)*u*1.6*K,z<0?z=0:z>1&&(z=1)}}Q[W*4+3]=z*255+.5|0}L.putImageData(t.pixDropImgData,0,0),B.globalCompositeOperation="source-over",B.clearRect(0,0,S,C),B.imageSmoothingEnabled=!0,B.imageSmoothingQuality="high",B.drawImage(ui(t,"a",n,c,f),0,0,c,f,0,0,S,C),B.globalCompositeOperation="destination-in",B.imageSmoothingEnabled=!1,B.drawImage(N,0,0),B.globalCompositeOperation="source-over",e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(ui(t,"a",n,c,f),0,0),e.imageSmoothingEnabled=!1,e.drawImage(U,0,0,S,C,0,0,c,f),e.imageSmoothingEnabled=!0,B.globalCompositeOperation="source-over",B.clearRect(0,0,S,C),B.imageSmoothingEnabled=!0,B.imageSmoothingQuality="high",B.drawImage(t.maskGrad,0,0,S,C),e.imageSmoothingEnabled=!1,e.globalCompositeOperation="destination-in",e.drawImage(U,0,0,S,C,0,0,c,f),e.imageSmoothingEnabled=!0,e.globalCompositeOperation="source-over"}var pm=800,mm=300,WA=1,qA=.5,XA=.03,d1=.6,p1=800,YA=400,ZA=1200;function JA(t,e,n,i,a,s){let r=t.image;if(!r)return;let o=n.preset,l=n.canvas.width,c=n.canvas.height;(i.canvas.width!==l||i.canvas.height!==c)&&(i.canvas.width=l,i.canvas.height=c),i.canvas.style.filter="none";let h=6+As(o.pixelConfig.cellSize,n.pixelScale)*74,u=Math.max(1,n.cssWidth),d=Math.max(1,n.cssHeight),x=Math.max(2,Math.floor(h*u/Qr)),p=Math.max(2,Math.floor(h*d/Qr)),m=x*p,g=t.pendingReveal,v=g&&t.boilHandoffStartMs>0?s-t.boilHandoffStartMs:-1,y=de=>de*de*(3-2*de),_=v<0?0:y(Math.min(1,v/p1)),S=v<0?-1:v-p1,C=S<=0?0:y(Math.min(1,S/YA)),T=S<=0?0:Math.min(1,S/ZA),b=g!=null&&S>0,w=s-t.boilStartMs,R=Math.min(1,w/pm),U=R*R*(3-2*R),B=R<1,N=Math.min(1,Math.max(0,w-(pm-mm))/mm),L=1-N*N*(3-2*N),H=Math.min(1,Math.max(0,w-(pm-mm))/(WA*1e3)),J=H*H*(3-2*H),Q=J*qA;a.style.opacity=String(J),t.pixCanvas||(t.pixCanvas=document.createElement("canvas"),t.pixCtx=t.pixCanvas.getContext("2d"));let G=t.pixCanvas,j=t.pixCtx;(G.width!==x||G.height!==p)&&(G.width=x,G.height=p),t.pixDrop||(t.pixDrop=document.createElement("canvas"),t.pixDropCtx=t.pixDrop.getContext("2d"));let W=t.pixDrop,ce=t.pixDropCtx;if(W.width!==x||W.height!==p||!t.pixDropImgData){W.width=x,W.height=p,t.pixDropImgData=ce.createImageData(x,p);let de=t.pixDropImgData.data;for(let ae=0;ae<de.length;ae+=4)de[ae]=255,de[ae+1]=255,de[ae+2]=255}if(!t.boilPattern||t.boilPatternW!==x||t.boilPatternH!==p){t.boilPattern=new Float32Array(m);for(let de=0;de<m;de++)t.boilPattern[de]=Math.random();t.boilPatternW=x,t.boilPatternH=p}let z=Math.max(o.flicker??0,.5),K=n.accumulatedTime*Math.max(o.speed,2)*1.6,se=Math.floor(K),$=se%1024,I=($+1)%1024,ge=K-se;ge=ge*ge*(3-2*ge);let re=(de,ae)=>{let k=Math.sin(de*127.1+ae*17.23)*43758.5453;return k-Math.floor(k)},he=t.pixDropImgData.data,te=t.boilPattern,we=m1(o);y1(t,we);let Se=t.sampleFrameCounter++,_e=t.sampleDataCache==null||Se%3===0,je=!t.boilField||t.boilField.length!==m,le=_e?v1(t,e,n,t.sampleCtx,we):t.sampleDataCache;if(_e||je){je&&(t.boilField=new Float32Array(m));let de=t.boilField,ae=1,k=0;for(let me=0;me<p;me++){let ee=Math.min(we-1,(me+.5)*we/p|0);for(let fe=0;fe<x;fe++){let be=Math.min(we-1,(fe+.5)*we/x|0),Le=(ee*we+be)*4,Xe=(le[Le]*.299+le[Le+1]*.587+le[Le+2]*.114)/255;de[me*x+fe]=Xe,Xe<ae&&(ae=Xe),Xe>k&&(k=Xe)}}let ve=k-ae>.001?1/(k-ae):0;for(let me=0;me<m;me++)de[me]=ve>0?(de[me]-ae)*ve:.5}let Pe=t.boilField,st=1/(2*XA),Ze=z*.6*(1-T),Ae=1-d1,It=b?Jr(o.revealConfig.pixEasing,T):0,A=1/(2*.07),M=o.flicker??0;for(let de=0;de<m;de++){let ae=re(de,$)*(1-ge)+re(de,I)*ge,ve=.5+(Pe[de]*d1+te[de]*Ae+(ae-.5)*Ze-Q)*st;if(ve<0?ve=0:ve>1&&(ve=1),B){let me=te[de],ee=.5+(U-me)*A;ee<0?ee=0:ee>1&&(ee=1);let fe=1-Math.abs(U-me)*6.25;fe>0&&(ee+=(ae-.5)*z*1.6*fe,ee<0?ee=0:ee>1&&(ee=1)),ee<ve&&(ve=ee)}if(b){let me=te[de],ee=.5+(me-It)*A;if(ee<0?ee=0:ee>1&&(ee=1),M>.003){let fe=1-Math.abs(It-me)*6.25;fe>0&&(ee+=(ae-.5)*M*1.6*fe,ee<0?ee=0:ee>1&&(ee=1))}ee<ve&&(ve=ee)}he[de*4+3]=ve*255+.5|0}ce.putImageData(t.pixDropImgData,0,0);let{sx:V,sy:ne,sw:oe,sh:pe}=gm(r,l,c);j.globalCompositeOperation="source-over",j.clearRect(0,0,x,p),j.imageSmoothingEnabled=!0,j.imageSmoothingQuality="high",_<1&&j.drawImage(ui(t,"a",r,l,c),0,0,l,c,0,0,x,p),g&&_>0&&(j.globalAlpha=_,j.drawImage(ui(t,"b",g.image,l,c),0,0,l,c,0,0,x,p),j.globalAlpha=1),j.globalCompositeOperation="destination-in",j.imageSmoothingEnabled=!1,j.drawImage(W,0,0),j.globalCompositeOperation="source-over",i.clearRect(0,0,l,c),B&&L>0?(i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",i.globalAlpha=L,i.drawImage(ui(t,"a",r,l,c),0,0),i.globalAlpha=1):b&&g&&C>0&&(i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",i.globalAlpha=C,i.drawImage(ui(t,"b",g.image,l,c),0,0),i.globalAlpha=1),i.imageSmoothingEnabled=!1,i.drawImage(G,0,0,x,p,0,0,l,c),i.imageSmoothingEnabled=!0,b&&g&&T>=1&&C>=1&&(t.image=g.image,t.pendingReveal=null,t.boilHandoffStartMs=0,t.holdPaintedImg=null,t.phase="hold",a.style.opacity="0",t.onRevealComplete?.())}function ym(t){let e=t.canvas.getContext("2d");if(!e)throw new Error("img-fx: 2D context unavailable for reveal canvas");let n={active:!1,phase:"idle",revealStartMs:0,hideStartMs:0,hideDurationMs:300,boilStartMs:0,boilPattern:null,boilPatternW:0,boilPatternH:0,boilField:null,boilHandoffStartMs:0,pendingReveal:null,image:null,cssWidth:t.cssWidth,cssHeight:t.cssHeight,sampleCanvas:null,sampleCtx:null,sampleImgData:null,sampleDataCache:null,sampleFrameCounter:0,maskGrad:null,maskGradCtx:null,maskImgData:null,gsFlickerTable:null,pixCanvas:null,pixCtx:null,pixDrop:null,pixDropCtx:null,pixDropImgData:null,pixDropPattern:null,pixDropPatternW:0,pixDropPatternH:0,pixDropRevealStart:-1,coverA:null,coverB:null,holdPaintedImg:null,holdPaintedW:0,holdPaintedH:0,sampleGpuCanvas:null,sampleGpuCtx:null},i=t.shaderCanvas;function a(r){n.image=r.image,n.cssWidth=r.cssWidth,n.cssHeight=r.cssHeight,n.onRevealComplete=r.onRevealComplete,n.revealStartMs=performance.now(),n.phase="reveal",n.active=!0,n.boilHandoffStartMs=0,n.pendingReveal=null,n.sampleFrameCounter=0,n.sampleDataCache=null,n.holdPaintedImg=null,e.canvas.style.opacity="1"}return{canvas:t.canvas,ctx:e,afterShaderFrame(r,o,l){if(n.cssWidth=o.cssWidth,n.cssHeight=o.cssHeight,!n.active){e.canvas.style.filter="none";return}let{duration:c,easingKey:f}=g1(o.preset);if(n.phase==="reveal"&&n.image){let h=(l-n.revealStartMs)/1e3,u=Math.min(h/c,1),d=Jr(f,u);i.style.opacity=String(1-d),GA(n,r,o,e),u>=1&&(n.phase="hold",i.style.opacity="0",n.onRevealComplete?.())}else if(n.phase==="hold"&&n.image){e.canvas.style.filter="none";let h=n.image,u=o.canvas.width,d=o.canvas.height;(e.canvas.width!==u||e.canvas.height!==d)&&(e.canvas.width=u,e.canvas.height=d,n.holdPaintedImg=null),(n.holdPaintedImg!==h||n.holdPaintedW!==u||n.holdPaintedH!==d)&&(e.clearRect(0,0,u,d),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(ui(n,"a",h,u,d),0,0),n.holdPaintedImg=h,n.holdPaintedW=u,n.holdPaintedH=d),i.style.opacity="0"}else if(n.phase==="boil"&&n.image)JA(n,r,o,e,i,l);else if(n.phase==="hide"){let h=l-n.hideStartMs,u=Math.min(h/Math.max(1,n.hideDurationMs),1),d=1-u;e.canvas.style.opacity=String(d),i.style.opacity=String(u),u>=1&&(n.active=!1,n.phase="idle",e.canvas.style.opacity="1",e.clearRect(0,0,e.canvas.width,e.canvas.height),i.style.opacity="1",n.image=null)}},startReveal(r){if(n.phase==="boil"&&n.active){n.pendingReveal=r,n.onRevealComplete=r.onRevealComplete,n.cssWidth=r.cssWidth,n.cssHeight=r.cssHeight,n.boilHandoffStartMs===0&&(n.boilHandoffStartMs=performance.now());return}a(r)},startHide(r=300){!n.active||n.phase==="hide"||(n.phase="hide",n.hideStartMs=performance.now(),n.hideDurationMs=r)},startBoil(){!n.active||!n.image||n.phase!=="hold"&&n.phase!=="reveal"||(n.phase="boil",n.boilStartMs=performance.now(),n.boilHandoffStartMs=0,n.pendingReveal=null,n.boilPattern=null,n.sampleFrameCounter=0,n.sampleDataCache=null,n.holdPaintedImg=null,e.canvas.style.opacity="1")},clear(){let r=n.active;n.active=!1,n.phase="idle",n.image=null,n.boilHandoffStartMs=0,n.pendingReveal=null,n.holdPaintedImg=null,e.clearRect(0,0,e.canvas.width,e.canvas.height),r&&(e.canvas.style.filter="none",e.canvas.style.opacity="1",i.style.opacity="1")},isActive(){return n.active},dispose(){n.image=null,n.sampleCanvas=null,n.sampleCtx=null,n.sampleImgData=null,n.sampleDataCache=null,n.sampleFrameCounter=0,n.maskGrad=null,n.maskGradCtx=null,n.maskImgData=null,n.gsFlickerTable=null,n.pixCanvas=null,n.pixCtx=null,n.pixDrop=null,n.pixDropCtx=null,n.pixDropImgData=null,n.pixDropPattern=null,n.boilPattern=null,n.boilField=null,n.pendingReveal=null,n.coverA=null,n.coverB=null,n.holdPaintedImg=null,n.sampleGpuCanvas=null,n.sampleGpuCtx=null}}}function ku(t,e){if(t.length===0)return null;if(t.length===1)return{src:t[0],idx:0};let n;do n=Math.floor(Math.random()*t.length);while(n===e);return{src:t[n],idx:n}}function xm(t){let e=t.images.slice(),n=t.delayRange,i=t.holdMs,a=t.fadeOutMs,s=t.onPhase,r=t.excludeSrcs,o="idle",l=null,c=-1,f=!1,h=!1,u=null,d=!1,x="auto";function p(T){o=T,s?.({phase:T,src:u})}function m(){l!=null&&(clearTimeout(l),l=null)}function g(){if(typeof i=="number")return Math.max(0,i);let[T,b]=i,w=Math.max(0,Math.min(T,b)),R=Math.max(0,Math.max(T,b));return w+Math.random()*(R-w)}function v(T){if(!f||h)return;p("idle");let[b,w]=n,R=b+Math.random()*Math.max(0,w-b),U=T??R*1e3;m(),l=setTimeout(()=>{l=null,S(!0,"auto")},U)}function y(){h||(p("hide"),t.reveal.startHide(a),m(),l=setTimeout(()=>{l=null,!h&&(u=null,d?v():(f=!1,p("idle")))},a))}function _(){if(e.length===0)return null;let T=r?.(),b=T==null?null:T instanceof Set?T:new Set(T);if(!b||b.size===0)return ku(e,c);let w=c>=0&&c<e.length?e[c]:null,R=[];for(let B=0;B<e.length;B++){let N=e[B];b.has(N)||N===w&&e.length>b.size+1||R.push(B)}if(R.length===0)return ku(e,c);let U=R[Math.floor(Math.random()*R.length)];return{src:e[U],idx:U}}function S(T,b){if(!f||h)return;if(e.length===0){T?v(500):f=!1;return}let w=_();if(!w){T?v(500):f=!1;return}c=w.idx,u=w.src,d=T,x=b,vm(w.src).then(R=>{!f||h||(p("reveal"),t.reveal.startReveal({image:R,cssWidth:t.reveal.canvas.clientWidth||t.reveal.canvas.width,cssHeight:t.reveal.canvas.clientHeight||t.reveal.canvas.height,onRevealComplete:()=>{if(!f||h)return;if(p("visible"),b==="manual"){m();return}m();let U=g();l=setTimeout(()=>{l=null,!(!f||h)&&y()},U)}}))}).catch(()=>{u=null,T?v(500):f=!1})}function C(T){if(h||o==="reveal"||o==="visible"||o==="hide")return;let b=f;m(),b||(f=!0),S(b,T?.hold??"auto")}return{start(){if(f)return;f=!0,h=!1;let T=t.initialDelayMs??Math.random()*1500;v(T)},stop(){f=!1,m(),t.reveal.clear(),u=null,o="idle"},triggerOnce(T){C(T)},triggerHide(){h||o!=="reveal"&&o!=="visible"||y()},triggerBoil(T){if(h||o!=="reveal"&&o!=="visible")return;m(),t.reveal.startBoil(),u=null,f=!1,p("idle");let b=T?.autoRevealAfterMs;b!=null&&Number.isFinite(b)&&(l=setTimeout(()=>{l=null,C({hold:"manual"})},Math.max(0,b)))},getPhase(){return o},setPaused(T){if(h!==T){if(h=T,h)m();else if(f)if(o==="visible"){if(x==="manual")return;m(),l=setTimeout(()=>{l=null,y()},Math.min(g(),500))}else o==="hide"?(m(),l=setTimeout(()=>{l=null,u=null,v()},a)):v()}},setImages(T){e=T.slice(),c=-1},setExcludeSrcs(T){r=T??void 0},setOptions(T){T.delayRange&&(n=T.delayRange),T.holdMs!=null&&(i=T.holdMs),T.fadeOutMs!=null&&(a=T.fadeOutMs),T.onPhase&&(s=T.onPhase)},isRunning(){return f&&!h},dispose(){f=!1,m()}}}var x1=(t,e,n)=>.299*t+.587*e+.114*n,_1=(t,e,n)=>`#${[t,e,n].map(i=>Math.round(i).toString(16).padStart(2,"0")).join("")}`,Va=24,Wu=null,qu=null;function QA(){return qu||(typeof document>"u"?null:(Wu=document.createElement("canvas"),Wu.width=Va,Wu.height=Va,qu=Wu.getContext("2d",{willReadFrequently:!0}),qu))}function _m(t,e){if(t.width===0||t.height===0)return null;let n=QA();if(!n)return null;n.imageSmoothingEnabled=!0,n.clearRect(0,0,Va,Va),n.drawImage(t,0,0,Va,Va);let i;try{i=n.getImageData(0,0,Va,Va).data}catch{return null}let a=[],s=0,r=0,o=0;for(let h=0;h<i.length;h+=4){if(i[h+3]<8)continue;let u=i[h],d=i[h+1],x=i[h+2];a.push({r:u,g:d,b:x,lum:x1(u,d,x)}),s+=u,r+=d,o+=x}if(a.length===0)return null;a.sort((h,u)=>h.lum-u.lum);let l=_1(s/a.length,r/a.length,o/a.length),c=e.map((h,u)=>{let[d,x,p]=Mi(h);return{slot:u,lum:x1(d,x,p)}}).sort((h,u)=>h.lum-u.lum),f=new Array(c.length);for(let h=0;h<c.length;h++){let u=.05+.9*h/Math.max(1,c.length-1),d=a[Math.min(a.length-1,Math.round(u*(a.length-1)))];f[c[h].slot]=_1(d.r,d.g,d.b)}return{colors:f,cardBg:l}}var b1="img-fx-styles",jA=`
.image-gen-root {
  position: relative;
  display: inline-block;
  isolation: isolate;
  overflow: hidden;
  vertical-align: top;
  line-height: 0;
  flex: 0 0 auto;
}

.image-gen-root > .image-gen-shader,
.image-gen-root > .image-gen-overlay {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  border-radius: inherit;
  display: block;
}

.image-gen-root > .image-gen-shader {
  z-index: 1;
}

.image-gen-root > .image-gen-overlay {
  z-index: 2;
}

.image-gen-root > .image-gen-child {
  position: relative;
  z-index: 0;
  display: block;
  line-height: normal;
}
`,bm=!1;function Mm(){if(typeof document>"u"||bm)return;if(document.getElementById(b1)){bm=!0;return}let t=document.createElement("style");t.id=b1,t.textContent=jA,document.head.appendChild(t),bm=!0}var jr=on(qi(),1);Mm();function M1(){if(typeof document>"u")return"dark";let t=document.documentElement,e=t.getAttribute("data-theme");if(e==="dark"||e==="light")return e;if(t.classList.contains("dark"))return"dark";if(t.classList.contains("light"))return"light";let n=t.style.colorScheme||getComputedStyle(t).colorScheme;return n==="dark"?"dark":n==="light"?"light":typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark"}function KA(t){let[e,n]=(0,Te.useState)(()=>t!=="auto"?t:M1());return(0,Te.useEffect)(()=>{if(t!=="auto"){n(t);return}if(typeof window>"u")return;let i=()=>n(M1());i();let a=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;a?.addEventListener("change",i);let s=null;return typeof document<"u"&&typeof MutationObserver<"u"&&(s=new MutationObserver(i),s.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]})),()=>{a?.removeEventListener("change",i),s?.disconnect()}},[t]),e}function $A(t){return t?typeof t=="string"?[t]:t.slice():[]}var Sm=["pixels-mechanic","pixels-organic"];function eC(t){return Sm.includes(t)}var Cs=(0,Te.forwardRef)(function({children:e,preset:n="pixels-organic",theme:i="auto",strength:a=1,speed:s=1,pixelScale:r=1,cardBg:o,colors:l,images:c,autoReveal:f=!1,revealDelayRange:h=[2,4],revealInitialDelay:u,revealHoldMs:d=2e3,revealFadeOutMs:x=300,borderRadius:p,paused:m=!1,fragmentShader:g,onCycle:v,excludeSrcs:y,className:_,style:S,...C},T){let b=(0,Te.useRef)(null),w=(0,Te.useRef)(null),R=(0,Te.useRef)(null),U=(0,Te.useRef)(null),B=(0,Te.useRef)(null),N=(0,Te.useRef)(null),L=(0,Te.useRef)(null),H=(0,Te.useRef)(v),J=(0,Te.useRef)(y),[Q,G]=(0,Te.useState)(null),[j,W]=(0,Te.useState)(null);(0,Te.useImperativeHandle)(T,()=>({get element(){return b.current},triggerReveal(le){L.current?.triggerOnce(le)},triggerHide(){L.current?.triggerHide()},triggerRegenerate(le){let Pe=L.current;if(!Pe||ge.current)return;let st=Pe.getPhase();if(st!=="reveal"&&st!=="visible")return;let Ze=$.current,Ae=eC(Ze)?null:Sm[Math.floor(Math.random()*Sm.length)];if(le?.tintFromImage??!0){let Mt=R.current;if(Mt){let A=Ae?Fu[Ae].modes[I.current].colors:se.current.colors,M=_m(Mt,A);M&&G(M)}}Ae&&W(Ae);let It=le?.autoReveal??!0;Pe.triggerBoil(It?{autoRevealAfterMs:le?.durationMs??4e3}:void 0)},isImageActive(){let le=L.current?.getPhase()??"idle";return le==="reveal"||le==="visible"||le==="hide"}}),[]),(0,Te.useLayoutEffect)(()=>{Mm()},[]),(0,Te.useEffect)(()=>{H.current=v},[v]),(0,Te.useEffect)(()=>{J.current=y},[y]);let ce=KA(i),z=(0,Te.useMemo)(()=>Fu[n].modes[ce],[n,ce]),K=o??z.cardBg,se=(0,Te.useRef)(z);se.current=z;let $=(0,Te.useRef)(n);$.current=n;let I=(0,Te.useRef)(ce);I.current=ce;let ge=(0,Te.useRef)(m);ge.current=m;let re=(0,Te.useMemo)(()=>$A(c),[c]),he=(0,Te.useRef)(re),te=(0,Te.useRef)(h),we=(0,Te.useRef)(d),Se=(0,Te.useRef)(x);he.current=re,te.current=h,we.current=d,Se.current=x;let _e=(0,Te.useRef)((0,Te.useMemo)(()=>{if(u==null)return;if(typeof u=="number")return Math.max(0,u)*1e3;let[le,Pe]=u,st=Math.max(0,Math.min(le,Pe)),Ze=Math.max(0,Math.max(le,Pe));return(st+Math.random()*(Ze-st))*1e3},[]));(0,Te.useLayoutEffect)(()=>{let le=b.current,Pe=w.current,st=R.current;if(!le||!Pe||!st)return;let Ze=()=>{let ee=le.getBoundingClientRect(),fe=Math.max(1,Math.round(ee.width)),be=Math.max(1,Math.round(ee.height)),Le=0;if(typeof p=="number")Le=p;else{let Xe=U.current?.firstElementChild;if(Xe){let rt=parseFloat(getComputedStyle(Xe).borderTopLeftRadius);Number.isFinite(rt)&&rt>0&&(Le=rt)}if(Le===0){let rt=parseFloat(getComputedStyle(le).borderTopLeftRadius);Number.isFinite(rt)&&rt>0&&(Le=rt)}}return{w:fe,h:be,r:Le}},Ae=Ze(),It=nm({canvas:Pe,cssWidth:Ae.w,cssHeight:Ae.h,preset:z,strength:a,speed:s,cardBg:o??null,pixelScale:r});B.current=It,It.canvas.style.opacity=String(Math.max(0,Math.min(1,a)));let Mt=ym({canvas:st,cssWidth:Ae.w,cssHeight:Ae.h,shaderCanvas:Pe});It.reveal=Mt,N.current=Mt;let A=xm({reveal:Mt,images:he.current,delayRange:te.current,holdMs:we.current,fadeOutMs:Se.current,initialDelayMs:_e.current,onPhase:ee=>{ee.phase==="visible"&&(G(null),W(null)),H.current?.(ee)},excludeSrcs:()=>J.current?.()??null});L.current=A,m&&A.setPaused(!0),le.style.setProperty("--image-gen-radius",`${Ae.r}px`),le.style.borderRadius=`${Ae.r}px`;let M=0,V=-1,ne=-1,oe=-1,pe=()=>{M=0;let ee=B.current;if(!ee)return;let fe=Ze();(fe.w!==V||fe.h!==ne)&&(am(ee,fe.w,fe.h),V=fe.w,ne=fe.h),fe.r!==oe&&(le.style.setProperty("--image-gen-radius",`${fe.r}px`),le.style.borderRadius=`${fe.r}px`,oe=fe.r)},de=()=>{M===0&&(M=requestAnimationFrame(pe))},ae=new ResizeObserver(de);ae.observe(le);let k=U.current?.firstElementChild;k&&ae.observe(k);let ve=null;k&&typeof MutationObserver<"u"&&(ve=new MutationObserver(de),ve.observe(k,{attributes:!0,attributeFilter:["class","style"]})),V=Ae.w,ne=Ae.h,oe=Ae.r;let me=null;return typeof IntersectionObserver<"u"&&(me=new IntersectionObserver(ee=>{let fe=B.current;if(fe)for(let be of ee)lm(fe,be.isIntersecting)},{rootMargin:"64px"}),me.observe(le)),()=>{ae.disconnect(),ve?.disconnect(),me?.disconnect(),M!==0&&cancelAnimationFrame(M),L.current?.dispose(),L.current=null,Mt.dispose(),N.current=null;let ee=B.current;ee&&im(ee),B.current=null}},[]),(0,Te.useEffect)(()=>{let le=B.current;if(!le)return;let Pe=j?Fu[j].modes[ce]:z;sm(le,Pe),Zr(le)},[z,j,ce]),(0,Te.useEffect)(()=>{let le=B.current;le&&(rm(le,Q?.cardBg??o??null),Zr(le))},[o,Q]),(0,Te.useEffect)(()=>{let le=B.current;le&&(om(le,Q?.colors??l??null),Zr(le))},[l,Q]),(0,Te.useEffect)(()=>{let le=B.current;le&&(um(le,a),le.canvas&&(le.canvas.style.opacity=String(Math.max(0,Math.min(1,a)))))},[a]),(0,Te.useEffect)(()=>{let le=B.current;le&&fm(le,s)},[s]),(0,Te.useEffect)(()=>{let le=B.current;le&&(hm(le,r),Zr(le))},[r]),(0,Te.useEffect)(()=>{if(g)return Vu(g),()=>Vu(null)},[g]),(0,Te.useEffect)(()=>{let le=B.current;le&&cm(le,m),L.current?.setPaused(m)},[m]),(0,Te.useEffect)(()=>{L.current?.setImages(re)},[re]),(0,Te.useEffect)(()=>{L.current?.setOptions({delayRange:h,holdMs:d,fadeOutMs:x})},[h,d,x]),(0,Te.useEffect)(()=>{let le=L.current;if(le){if(f)return le.start(),()=>le.stop();le.stop()}},[f]);let je=(0,Te.useMemo)(()=>({background:Q?.cardBg??K,...S}),[K,Q,S]);return(0,jr.jsxs)("div",{...C,ref:b,className:["image-gen-root",_].filter(Boolean).join(" "),"data-preset":n,"data-theme":ce,"data-paused":m?"true":void 0,style:je,children:[(0,jr.jsx)("canvas",{ref:w,className:"image-gen-shader","aria-hidden":"true"}),(0,jr.jsx)("canvas",{ref:R,className:"image-gen-overlay","aria-hidden":"true"}),(0,jr.jsx)("div",{ref:U,className:"image-gen-child",children:e})]})});Cs.displayName="ImageGeneration";var Oe=on(qi(),1),tC=[{value:"pixels-organic",label:"Organic"},{value:"pixels-mechanic",label:"Mechanic"},{value:"sweep-gradient",label:"Gradient Sweep"}],Xu=["./images/gen-1.jpg","./images/gen-2.jpg","./images/gen-3.jpg"];function nC(t,e){let n=["import { ImageGeneration } from 'img-fx';","","<ImageGeneration",`  preset="${t}"`];return e!==100&&n.push(`  strength={${(e/100).toFixed(2)}}`),n.push("  images={['/images/gen-1.jpg', '/images/gen-2.jpg']}",">","  <div style={{ width: 280, height: 280, borderRadius: 20 }} />","</ImageGeneration>"),n.join(`
`)}function iC({min:t,max:e,step:n,value:i,onChange:a,format:s,ariaLabel:r}){let o=(i-t)/(e-t)*100;return(0,Oe.jsxs)("div",{className:"pg-vslider",children:[(0,Oe.jsx)("div",{className:"pg-vslider-fill",style:{width:`${o}%`}}),(0,Oe.jsx)("span",{className:"pg-vslider-label",children:r}),(0,Oe.jsx)("span",{className:"pg-vslider-value",children:s(i)}),(0,Oe.jsx)("input",{type:"range",min:t,max:e,step:n,value:i,onChange:l=>a(Number(l.target.value)),"aria-label":r})]})}function aC(){let[t,e]=(0,na.useState)("pixels-organic"),[n,i]=(0,na.useState)(100),[a,s]=(0,na.useState)(!0),[r,o]=(0,na.useState)(!1),l=(0,na.useRef)(null),c=nC(t,n),f=d=>{d.phase==="reveal"||d.phase==="visible"?o(!0):d.phase==="idle"&&o(!1)},h=()=>{let d=l.current;d&&(d.isImageActive()?d.triggerHide():d.triggerReveal({hold:"manual"}))},u=()=>{l.current?.triggerRegenerate({durationMs:3e3})};return(0,Oe.jsxs)(Oe.Fragment,{children:[(0,Oe.jsxs)("div",{className:"detail-examples",children:[(0,Oe.jsx)("div",{className:"example-row-full",children:(0,Oe.jsx)(Cs,{preset:"pixels-organic",theme:"dark",cardBg:"#1B1B1B",images:Xu,autoReveal:!0,children:(0,Oe.jsx)("div",{className:"ex-image-card"})})}),(0,Oe.jsxs)("div",{className:"example-row-split",children:[(0,Oe.jsx)("div",{className:"example-cell",children:(0,Oe.jsx)(Cs,{preset:"pixels-mechanic",theme:"dark",cardBg:"#1B1B1B",images:Xu,autoReveal:!0,children:(0,Oe.jsx)("div",{className:"ex-image-card ex-image-card--sm"})})}),(0,Oe.jsx)("div",{className:"example-cell",children:(0,Oe.jsx)(Cs,{preset:"sweep-gradient",theme:"dark",cardBg:"#1B1B1B",images:Xu,autoReveal:!0,children:(0,Oe.jsx)("div",{className:"ex-image-card ex-image-card--sm"})})})]})]}),(0,Oe.jsx)("p",{className:"detail-playground-label",children:"Playground"}),(0,Oe.jsxs)("div",{className:"pg",children:[(0,Oe.jsxs)("div",{className:"pg-stage",children:[(0,Oe.jsx)(Cs,{ref:l,preset:t,theme:"dark",cardBg:"#1B1B1B",strength:n/100,images:Xu,paused:a,onCycle:f,children:(0,Oe.jsx)("div",{style:{width:280,height:280,borderRadius:20}})}),(0,Oe.jsxs)("div",{className:"pg-toolbar",children:[(0,Oe.jsx)("button",{type:"button",className:"btn-animate",onClick:()=>s(d=>!d),"aria-pressed":!a,children:a?"Play":"Pause"}),(0,Oe.jsx)("button",{type:"button",className:"btn-animate",onClick:h,"aria-pressed":r,disabled:a,"aria-disabled":a,title:a?"Press Play to enable":void 0,children:r?"Hide image":"Reveal image"}),(0,Oe.jsx)("button",{type:"button",className:"btn-animate",onClick:u,disabled:a||!r,"aria-disabled":a||!r,title:a?"Press Play to enable":r?void 0:"Reveal an image first",children:"Regenerate"})]})]}),(0,Oe.jsxs)("div",{className:"pg-controls",children:[(0,Oe.jsxs)("div",{className:"pg-field",role:"radiogroup","aria-label":"Shader preset",children:[(0,Oe.jsx)("span",{className:"pg-label",children:"Type"}),(0,Oe.jsx)("div",{className:"pg-tabs",children:tC.map(({value:d,label:x})=>(0,Oe.jsx)("button",{type:"button",className:"pg-tab",role:"radio","aria-checked":t===d,"data-active":t===d,onClick:()=>e(d),children:x},d))})]}),(0,Oe.jsx)("div",{className:"pg-field",children:(0,Oe.jsx)(iC,{min:0,max:100,step:1,value:n,onChange:i,format:d=>`${d}%`,ariaLabel:"Strength"})}),(0,Oe.jsx)(Sx,{rows:[{kind:"slider",label:"Speed",value:"1\xD7",fill:31},{kind:"tabs",label:"Palette",options:["Preset","Ocean","Ember"]},{kind:"slider",label:"Pixel scale",value:"1\xD7",fill:33},{kind:"tabs",label:"Card background",options:["Charcoal","Ink","Navy"]}]})]})]}),(0,Oe.jsx)(Mx,{code:c,label:"Copy playground snippet",className:"pg-snippet"})]})}var S1=document.getElementById("playground-root");S1&&(0,w1.createRoot)(S1).render((0,Oe.jsx)(na.StrictMode,{children:(0,Oe.jsx)(aC,{})}));})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
