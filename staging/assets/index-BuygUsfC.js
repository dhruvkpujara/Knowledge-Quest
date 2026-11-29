(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var Yd={exports:{}},ue={};var Pg;function nM(){if(Pg)return ue;Pg=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(I){return I===null||typeof I!="object"?null:(I=M&&I[M]||I["@@iterator"],typeof I=="function"?I:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function z(I,ft,$){this.props=I,this.context=ft,this.refs=S,this.updater=$||C}z.prototype.isReactComponent={},z.prototype.setState=function(I,ft){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ft,"setState")},z.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function L(){}L.prototype=z.prototype;function P(I,ft,$){this.props=I,this.context=ft,this.refs=S,this.updater=$||C}var V=P.prototype=new L;V.constructor=P,y(V,z.prototype),V.isPureReactComponent=!0;var U=Array.isArray;function O(){}var W={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function R(I,ft,$){var nt=$.ref;return{$$typeof:o,type:I,key:ft,ref:nt!==void 0?nt:null,props:$}}function G(I,ft){return R(I.type,ft,I.props)}function J(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function rt(I){var ft={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function($){return ft[$]})}var pt=/\/+/g;function lt(I,ft){return typeof I=="object"&&I!==null&&I.key!=null?rt(""+I.key):ft.toString(36)}function Y(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(O,O):(I.status="pending",I.then(function(ft){I.status==="pending"&&(I.status="fulfilled",I.value=ft)},function(ft){I.status==="pending"&&(I.status="rejected",I.reason=ft)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function st(I,ft,$,nt,yt){var Ot=typeof I;(Ot==="undefined"||Ot==="boolean")&&(I=null);var At=!1;if(I===null)At=!0;else switch(Ot){case"bigint":case"string":case"number":At=!0;break;case"object":switch(I.$$typeof){case o:case n:At=!0;break;case _:return At=I._init,st(At(I._payload),ft,$,nt,yt)}}if(At)return yt=yt(I),At=nt===""?"."+lt(I,0):nt,U(yt)?($="",At!=null&&($=At.replace(pt,"$&/")+"/"),st(yt,ft,$,"",function(se){return se})):yt!=null&&(J(yt)&&(yt=G(yt,$+(yt.key==null||I&&I.key===yt.key?"":(""+yt.key).replace(pt,"$&/")+"/")+At)),ft.push(yt)),1;At=0;var Mt=nt===""?".":nt+":";if(U(I))for(var Ht=0;Ht<I.length;Ht++)nt=I[Ht],Ot=Mt+lt(nt,Ht),At+=st(nt,ft,$,Ot,yt);else if(Ht=T(I),typeof Ht=="function")for(I=Ht.call(I),Ht=0;!(nt=I.next()).done;)nt=nt.value,Ot=Mt+lt(nt,Ht++),At+=st(nt,ft,$,Ot,yt);else if(Ot==="object"){if(typeof I.then=="function")return st(Y(I),ft,$,nt,yt);throw ft=String(I),Error("Objects are not valid as a React child (found: "+(ft==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ft)+"). If you meant to render a collection of children, use an array instead.")}return At}function K(I,ft,$){if(I==null)return I;var nt=[],yt=0;return st(I,nt,"","",function(Ot){return ft.call($,Ot,yt++)}),nt}function gt(I){if(I._status===-1){var ft=I._result,$=ft();$.then(function(nt){(I._status===0||I._status===-1)&&(I._status=1,I._result=nt,$.status===void 0&&($.status="fulfilled",$.value=nt))},function(nt){(I._status===0||I._status===-1)&&(I._status=2,I._result=nt,$.status===void 0&&($.status="rejected",$.reason=nt))}),I._status===-1&&(I._status=0,I._result=$)}if(I._status===1)return I._result.default;throw I._result}var _t=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ft=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(ft))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)};function qt(I){var ft=W.T,$={};$.types=ft!==null?ft.types:null,W.T=$;try{var nt=I(),yt=W.S;yt!==null&&yt($,nt),typeof nt=="object"&&nt!==null&&typeof nt.then=="function"&&nt.then(O,_t)}catch(Ot){_t(Ot)}finally{ft!==null&&$.types!==null&&(ft.types=$.types),W.T=ft}}function ce(I){var ft=W.T;if(ft!==null){var $=ft.types;$===null?ft.types=[I]:$.indexOf(I)===-1&&$.push(I)}else qt(ce.bind(null,I))}var Me={map:K,forEach:function(I,ft,$){K(I,function(){ft.apply(this,arguments)},$)},count:function(I){var ft=0;return K(I,function(){ft++}),ft},toArray:function(I){return K(I,function(ft){return ft})||[]},only:function(I){if(!J(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return ue.Activity=m,ue.Children=Me,ue.Component=z,ue.Fragment=a,ue.Profiler=u,ue.PureComponent=P,ue.StrictMode=s,ue.Suspense=g,ue.ViewTransition=v,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=W,ue.__COMPILER_RUNTIME={__proto__:null,c:function(I){return W.H.useMemoCache(I)}},ue.addTransitionType=ce,ue.cache=function(I){return function(){return I.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(I,ft,$){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var nt=y({},I.props),yt=I.key;if(ft!=null)for(Ot in ft.key!==void 0&&(yt=""+ft.key),ft)!w.call(ft,Ot)||Ot==="key"||Ot==="__self"||Ot==="__source"||Ot==="ref"&&ft.ref===void 0||(nt[Ot]=ft[Ot]);var Ot=arguments.length-2;if(Ot===1)nt.children=$;else if(1<Ot){for(var At=Array(Ot),Mt=0;Mt<Ot;Mt++)At[Mt]=arguments[Mt+2];nt.children=At}return R(I.type,yt,nt)},ue.createContext=function(I){return I={$$typeof:d,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:f,_context:I},I},ue.createElement=function(I,ft,$){var nt,yt={},Ot=null;if(ft!=null)for(nt in ft.key!==void 0&&(Ot=""+ft.key),ft)w.call(ft,nt)&&nt!=="key"&&nt!=="__self"&&nt!=="__source"&&(yt[nt]=ft[nt]);var At=arguments.length-2;if(At===1)yt.children=$;else if(1<At){for(var Mt=Array(At),Ht=0;Ht<At;Ht++)Mt[Ht]=arguments[Ht+2];yt.children=Mt}if(I&&I.defaultProps)for(nt in At=I.defaultProps,At)yt[nt]===void 0&&(yt[nt]=At[nt]);return R(I,Ot,yt)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(I){return{$$typeof:h,render:I}},ue.isValidElement=J,ue.lazy=function(I){return{$$typeof:_,_payload:{_status:-1,_result:I},_init:gt}},ue.memo=function(I,ft){return{$$typeof:x,type:I,compare:ft===void 0?null:ft}},ue.startTransition=qt,ue.unstable_useCacheRefresh=function(){return W.H.useCacheRefresh()},ue.use=function(I){return W.H.use(I)},ue.useActionState=function(I,ft,$){return W.H.useActionState(I,ft,$)},ue.useCallback=function(I,ft){return W.H.useCallback(I,ft)},ue.useContext=function(I){return W.H.useContext(I)},ue.useDebugValue=function(){},ue.useDeferredValue=function(I,ft){return W.H.useDeferredValue(I,ft)},ue.useEffect=function(I,ft){return W.H.useEffect(I,ft)},ue.useEffectEvent=function(I){return W.H.useEffectEvent(I)},ue.useId=function(){return W.H.useId()},ue.useImperativeHandle=function(I,ft,$){return W.H.useImperativeHandle(I,ft,$)},ue.useInsertionEffect=function(I,ft){return W.H.useInsertionEffect(I,ft)},ue.useLayoutEffect=function(I,ft){return W.H.useLayoutEffect(I,ft)},ue.useMemo=function(I,ft){return W.H.useMemo(I,ft)},ue.useOptimistic=function(I,ft){return W.H.useOptimistic(I,ft)},ue.useReducer=function(I,ft,$){return W.H.useReducer(I,ft,$)},ue.useRef=function(I){return W.H.useRef(I)},ue.useState=function(I){return W.H.useState(I)},ue.useSyncExternalStore=function(I,ft,$){return W.H.useSyncExternalStore(I,ft,$)},ue.useTransition=function(){return W.H.useTransition()},ue.version="19.3.1",ue}var Ig;function gp(){return Ig||(Ig=1,Yd.exports=nM()),Yd.exports}var oc=gp(),kd={exports:{}},Zo={},Wd={exports:{}},Zd={};var Bg;function iM(){return Bg||(Bg=1,(function(o){function n(Y,st){var K=Y.length;Y.push(st);t:for(;0<K;){var gt=K-1>>>1,_t=Y[gt];if(0<u(_t,st))Y[gt]=st,Y[K]=_t,K=gt;else break t}}function a(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var st=Y[0],K=Y.pop();if(K!==st){Y[0]=K;t:for(var gt=0,_t=Y.length,qt=_t>>>1;gt<qt;){var ce=2*(gt+1)-1,Me=Y[ce],I=ce+1,ft=Y[I];if(0>u(Me,K))I<_t&&0>u(ft,Me)?(Y[gt]=ft,Y[I]=K,gt=I):(Y[gt]=Me,Y[ce]=K,gt=ce);else if(I<_t&&0>u(ft,K))Y[gt]=ft,Y[I]=K,gt=I;else break t}}return st}function u(Y,st){var K=Y.sortIndex-st.sortIndex;return K!==0?K:Y.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],x=[],_=1,m=null,v=3,M=!1,T=!1,C=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function P(Y){for(var st=a(x);st!==null;){if(st.callback===null)s(x);else if(st.startTime<=Y)s(x),st.sortIndex=st.expirationTime,n(g,st);else break;st=a(x)}}function V(Y){if(C=!1,P(Y),!T)if(a(g)!==null)T=!0,U||(U=!0,J());else{var st=a(x);st!==null&&lt(V,st.startTime-Y)}}var U=!1,O=-1,W=5,w=-1;function R(){return y?!0:!(o.unstable_now()-w<W)}function G(){if(y=!1,U){var Y=o.unstable_now();w=Y;var st=!0;try{t:{T=!1,C&&(C=!1,z(O),O=-1),M=!0;var K=v;try{e:{for(P(Y),m=a(g);m!==null&&!(m.expirationTime>Y&&R());){var gt=m.callback;if(typeof gt=="function"){m.callback=null,v=m.priorityLevel;var _t=gt(m.expirationTime<=Y);if(Y=o.unstable_now(),typeof _t=="function"){m.callback=_t,P(Y),st=!0;break e}m===a(g)&&s(g),P(Y)}else s(g);m=a(g)}if(m!==null)st=!0;else{var qt=a(x);qt!==null&&lt(V,qt.startTime-Y),st=!1}}break t}finally{m=null,v=K,M=!1}st=void 0}}finally{st?J():U=!1}}}var J;if(typeof L=="function")J=function(){L(G)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,pt=rt.port2;rt.port1.onmessage=G,J=function(){pt.postMessage(null)}}else J=function(){S(G,0)};function lt(Y,st){O=S(function(){Y(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(Y){switch(v){case 1:case 2:case 3:var st=3;break;default:st=v}var K=v;v=st;try{return Y()}finally{v=K}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Y,st){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var K=v;v=Y;try{return st()}finally{v=K}},o.unstable_scheduleCallback=function(Y,st,K){var gt=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?gt+K:gt):K=gt,Y){case 1:var _t=-1;break;case 2:_t=250;break;case 5:_t=1073741823;break;case 4:_t=1e4;break;default:_t=5e3}return _t=K+_t,Y={id:_++,callback:st,priorityLevel:Y,startTime:K,expirationTime:_t,sortIndex:-1},K>gt?(Y.sortIndex=K,n(x,Y),a(g)===null&&Y===a(x)&&(C?(z(O),O=-1):C=!0,lt(V,K-gt))):(Y.sortIndex=_t,n(g,Y),T||M||(T=!0,U||(U=!0,J()))),Y},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(Y){var st=v;return function(){var K=v;v=st;try{return Y.apply(this,arguments)}finally{v=K}}}})(Zd)),Zd}var Fg;function aM(){return Fg||(Fg=1,Wd.exports=iM()),Wd.exports}var jd={exports:{}},Cn={};var Hg;function rM(){if(Hg)return Cn;Hg=1;var o=gp();function n(_){var m="https://react.dev/errors/"+_;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)m+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,m,v){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===d?d:""+M,children:_,containerInfo:m,implementation:v}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function x(_,m){if(_==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Cn.browser=function(_){return{$$typeof:f,_reason:_}},Cn.createPortal=function(_,m){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(n(299));return h(_,m,null,v)},Cn.flushSync=function(_){var m=g.T,v=s.p;try{if(g.T=null,s.p=2,_)return _()}finally{g.T=m,s.p=v,s.d.f()}},Cn.preconnect=function(_,m){typeof _=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(_,m))},Cn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Cn.preinit=function(_,m){if(typeof _=="string"&&m&&typeof m.as=="string"){var v=m.as,M=x(v,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,C=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;v==="style"?s.d.S(_,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:C}):v==="script"&&s.d.X(_,{crossOrigin:M,integrity:T,fetchPriority:C,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Cn.preinitModule=function(_,m){if(typeof _=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var v=x(m.as,m.crossOrigin);s.d.M(_,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(_)},Cn.preload=function(_,m){if(typeof _=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var v=m.as,M=x(v,m.crossOrigin);s.d.L(_,v,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Cn.preloadModule=function(_,m){if(typeof _=="string")if(m){var v=x(m.as,m.crossOrigin);s.d.m(_,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(_)},Cn.requestFormReset=function(_){s.d.r(_)},Cn.unstable_batchedUpdates=function(_,m){return _(m)},Cn.useFormState=function(_,m,v){return g.H.useFormState(_,m,v)},Cn.useFormStatus=function(){return g.H.useHostTransitionStatus()},Cn.version="19.3.1",Cn}var Gg;function sM(){if(Gg)return jd.exports;Gg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),jd.exports=rM(),jd.exports}var Vg;function oM(){if(Vg)return Zo;Vg=1;var o=aM(),n=gp(),a=sM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function x(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return g(l),t;if(c===r)return g(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var p=!1,b=l.child;b;){if(b===i){p=!0,i=l,r=c;break}if(b===r){p=!0,r=l,i=c;break}b=b.sibling}if(!p){for(b=c.child;b;){if(b===i){p=!0,i=c,r=l;break}if(b===r){p=!0,r=c,i=l;break}b=b.sibling}if(!p)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function _(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=_(t),e!==null)return e;t=t.sibling}return null}function m(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&m(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function T(t){var e=[null,null],i=v(t);return i===null||C(e,t,i.child,{foundSelf:!1}),e}function C(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&C(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,z=null;function L(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function P(t,e,i){return t===i?(z=t,!1):t===e?(z!==null&&(S=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function U(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var O=Object.assign,W=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),rt=Symbol.for("react.profiler"),pt=Symbol.for("react.consumer"),lt=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),gt=Symbol.for("react.memo"),_t=Symbol.for("react.lazy"),qt=Symbol.for("react.activity"),ce=Symbol.for("react.legacy_hidden"),Me=Symbol.for("react.memo_cache_sentinel"),I=Symbol.for("react.view_transition"),ft=Symbol.for("react.recoverable"),$=Symbol.iterator;function nt(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var yt=Symbol.for("react.client.reference");function Ot(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===yt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case rt:return"Profiler";case J:return"StrictMode";case st:return"Suspense";case K:return"SuspenseList";case qt:return"Activity";case I:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case lt:return t.displayName||"Context";case pt:return(t._context.displayName||"Context")+".Consumer";case Y:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case gt:return e=t.displayName||null,e!==null?e:Ot(t.type)||"Memo";case _t:e=t._payload,t=t._init;try{return Ot(t(e))}catch{}}return null}var At=Array.isArray,Mt=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ht=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},Ve=[],F=-1;function oe(t){return{current:t}}function Qt(t){0>F||(t.current=Ve[F],Ve[F]=null,F--)}function $t(t,e){F++,Ve[F]=t.current,t.current=e}var It=oe(null),Ie=oe(null),Yt=oe(null),ae=oe(null);function D(t,e){switch($t(Yt,e),$t(Ie,t),$t(It,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Yx(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Yx(e),t=kx(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(It),$t(It,t)}function E(){Qt(It),Qt(Ie),Qt(Yt)}function et(t){var e=t.memoizedState;e!==null&&(ws._currentValue=e.memoizedState,$t(ae,t)),e=It.current;var i=kx(e,t.type);e!==i&&($t(Ie,t),$t(It,i))}function mt(t){Ie.current===t&&(Qt(It),Qt(Ie)),ae.current===t&&(Qt(ae),ws._currentValue=se)}var vt,ct;function Gt(t){if(vt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);vt=e&&e[1]||"",ct=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vt+t+ct}var Ut=!1;function jt(t,e){if(!t||Ut)return"";Ut=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var ht=function(){throw Error()};if(Object.defineProperty(ht.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ht,[])}catch(Dt){var X=Dt}Reflect.construct(t,[],ht)}else{try{ht.call()}catch(Dt){X=Dt}ht=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ht=!0,new t}finally{ht&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){X=Dt}(ht=t())&&typeof ht.catch=="function"&&ht.catch(function(){})}}catch(Dt){if(Dt&&X&&typeof Dt.stack=="string")return[Dt.stack,X.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),p=c[0],b=c[1];if(p&&b){var N=p.split(`
`),k=b.split(`
`);for(l=r=0;r<N.length&&!N[r].includes("DetermineComponentFrameRoot");)r++;for(;l<k.length&&!k[l].includes("DetermineComponentFrameRoot");)l++;if(r===N.length||l===k.length)for(r=N.length-1,l=k.length-1;1<=r&&0<=l&&N[r]!==k[l];)l--;for(;1<=r&&0<=l;r--,l--)if(N[r]!==k[l]){if(r!==1||l!==1)do if(r--,l--,0>l||N[r]!==k[l]){var it=`
`+N[r].replace(" at new "," at ");return t.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",t.displayName)),it}while(1<=r&&0<=l);break}}}finally{Ut=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Gt(i):""}function kt(t,e){switch(t.tag){case 26:case 27:case 5:return Gt(t.type);case 16:return Gt("Lazy");case 13:return t.child!==e&&e!==null?Gt("Suspense Fallback"):Gt("Suspense");case 19:return Gt("SuspenseList");case 0:case 15:return jt(t.type,!1);case 11:return jt(t.type.render,!1);case 1:return jt(t.type,!0);case 31:return Gt("Activity");case 30:return Gt("ViewTransition");default:return""}}function St(t){try{var e="",i=null;do e+=kt(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Rt=Object.prototype.hasOwnProperty,te=o.unstable_scheduleCallback,Jt=o.unstable_cancelCallback,Bt=o.unstable_shouldYield,re=o.unstable_requestPaint,B=o.unstable_now,Nt=o.unstable_getCurrentPriorityLevel,Ct=o.unstable_ImmediatePriority,wt=o.unstable_UserBlockingPriority,bt=o.unstable_NormalPriority,xt=o.unstable_LowPriority,Vt=o.unstable_IdlePriority,le=o.log,Ye=o.unstable_setDisableYieldValue,Re=null,Qe=null;function ln(t){if(typeof le=="function"&&Ye(t),Qe&&typeof Qe.setStrictMode=="function")try{Qe.setStrictMode(Re,t)}catch{}}var On=Math.clz32?Math.clz32:Qi,pl=Math.log,ml=Math.LN2;function Qi(t){return t>>>=0,t===0?32:31-(pl(t)/ml|0)|0}var Ra=256,fr=262144,dr=4194304;function oi(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function hr(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,p=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~c,r!==0?l=oi(r):(p&=b,p!==0?l=oi(p):i||(i=b&~t,i!==0&&(l=oi(i))))):(b=r&~c,b!==0?l=oi(b):p!==0?l=oi(p):i||(i=r&~t,i!==0&&(l=oi(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Ui(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function no(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-On(i),l=1<<r;e|=t[r],i&=~l}return e}function xl(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gl(){var t=dr;return dr<<=1,(dr&62914560)===0&&(dr=4194304),t}function io(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function pr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function vc(t,e,i,r,l,c){var p=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var b=t.entanglements,N=t.expirationTimes,k=t.hiddenUpdates;for(i=p&~i;0<i;){var it=31-On(i),ht=1<<it;b[it]=0,N[it]=-1;var X=k[it];if(X!==null)for(k[it]=null,it=0;it<X.length;it++){var tt=X[it];tt!==null&&(tt.lane&=-536870913)}i&=~ht}r!==0&&_l(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(p&~e))}function _l(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-On(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function vl(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-On(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function A(t,e){var i=e&-e;return i=(i&42)!==0?1:Z(i),(i&(t.suspendedLanes|e))!==0?0:i}function Z(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function at(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ot(){var t=Ht.p;return t!==0?t:(t=window.event,t===void 0?32:wg(t.type))}function j(t,e){var i=Ht.p;try{return Ht.p=t,e()}finally{Ht.p=i}}var Et=Math.random().toString(36).slice(2),Tt="__reactFiber$"+Et,Lt="__reactProps$"+Et,Pt="__reactContainer$"+Et,ee="__reactEvents$"+Et,ie="__reactListeners$"+Et,Kt="__reactHandles$"+Et,ge="__reactResources$"+Et,Ce="__reactMarker$"+Et,ke="__reactLoad$"+Et;function We(t){delete t[Tt],delete t[Lt],delete t[ie],delete t[Kt]}function Te(t){var e;if(e=t[Tt])return e;for(var i=t.parentNode;i;){if(e=i[Pt]||i[Tt]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=ug(t);t!==null;){if(i=t[Tt])return i;t=ug(t)}return e}t=i,i=t.parentNode}return null}function Wt(t){if(t=t[Tt]||t[Pt]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Be(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function _e(t){var e=t[ge];return e||(e=t[ge]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ue(t){t[Ce]=!0}function Ji(t){t[ke]=void 0}var Dn=new Set,Ca={};function Oe(t,e){an(t,e),an(t+"Capture",e)}function an(t,e){for(Ca[t]=e,t=0;t<e.length;t++)Dn.add(e[t])}var Gn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),gn={},Mn={};function ao(t){return Rt.call(Mn,t)?!0:Rt.call(gn,t)?!1:Gn.test(t)?Mn[t]=!0:(gn[t]=!0,!1)}var me=!1;function Up(){var t=me;return me=!1,t}function Sl(t,e,i){if(ao(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function yl(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function $i(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function jn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Np(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Mv(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(p){i=""+p,c.call(this,p)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(p){i=""+p},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Sc(t){if(!t._valueTracker){var e=Np(t)?"checked":"value";t._valueTracker=Mv(t,e,""+t[e])}}function Lp(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Np(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var bv=/[\n"\\]/g;function li(t){return t.replace(bv,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function yc(t,e,i,r,l,c,p,b){t.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?t.type=p:t.removeAttribute("type"),e!=null?p==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+jn(e)):t.value!==""+jn(e)&&(t.value=""+jn(e)):p!=="submit"&&p!=="reset"||t.removeAttribute("value"),e!=null?p==="number"&&t.value==e?Mc(t,jn(t.value)):Mc(t,jn(e)):i!=null?Mc(t,jn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+jn(b):t.removeAttribute("name")}function Op(t,e,i,r,l,c,p,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Sc(t);return}i=i!=null?""+jn(i):"",e=e!=null?""+jn(e):i,b||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(t.name=p),Sc(t)}function Mc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Wr(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+jn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function zp(t,e,i){if(e!=null&&(e=""+jn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+jn(i):""}function Pp(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(At(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=jn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Sc(t)}function Zr(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var Ev=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ip(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||Ev.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Bp(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",me=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Ip(t,l,r),me=!0)}else for(var c in e)e.hasOwnProperty(c)&&Ip(t,c,e[c])}function bc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Tv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Av=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ml(t){return Av.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ni(){}var Ec=null;function Tc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var jr=null,Kr=null;function Fp(t){var e=Wt(t);if(e&&(t=e.stateNode)){var i=t[Lt]||null;t:switch(t=e.stateNode,e.type){case"input":if(yc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+li(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Lt]||null;if(!l)throw Error(s(90));yc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Lp(r)}break t;case"textarea":zp(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&Wr(t,!!i.multiple,e,!1)}}}var Ac=!1;function Hp(t,e,i){if(Ac)return t(e,i);Ac=!0;try{var r=t(e);return r}finally{if(Ac=!1,(jr!==null||Kr!==null)&&(Mu(),jr&&(e=jr,t=Kr,Kr=jr=null,Fp(e),t)))for(e=0;e<t.length;e++)Fp(t[e])}}function ro(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Lt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var ta=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Rc=!1;if(ta)try{var so={};Object.defineProperty(so,"passive",{get:function(){Rc=!0}}),window.addEventListener("test",so,so),window.removeEventListener("test",so,so)}catch{Rc=!1}var wa=null,Cc=null,bl=null;function Gp(){if(bl)return bl;var t,e=Cc,i=e.length,r,l="value"in wa?wa.value:wa.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var p=i-t;for(r=1;r<=p&&e[i-r]===l[c-r];r++);return bl=l.slice(t,1<r?1-r:void 0)}function El(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Tl(){return!0}function Vp(){return!1}function zn(t){function e(i,r,l,c,p){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=p,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(i=t[b],this[b]=i?i(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Tl:Vp,this.isPropagationStopped=Vp,this}return O(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Tl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Tl)},persist:function(){},isPersistent:Tl}),e}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Al=zn(Da),oo=O({},Da,{view:0,detail:0}),Rv=zn(oo),wc,Dc,lo,Rl=O({},oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==lo&&(lo&&t.type==="mousemove"?(wc=t.screenX-lo.screenX,Dc=t.screenY-lo.screenY):Dc=wc=0,lo=t),wc)},movementY:function(t){return"movementY"in t?t.movementY:Dc}}),Xp=zn(Rl),Cv=O({},Rl,{dataTransfer:0}),wv=zn(Cv),Dv=O({},oo,{relatedTarget:0}),Uc=zn(Dv),Uv=O({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),Nv=zn(Uv),Lv=O({},Da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ov=zn(Lv),zv=O({},Da,{data:0}),qp=zn(zv),Pv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Iv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Bv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Fv(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Bv[t])?!!e[t]:!1}function Nc(){return Fv}var Hv=O({},oo,{key:function(t){if(t.key){var e=Pv[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=El(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Iv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nc,charCode:function(t){return t.type==="keypress"?El(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?El(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Gv=zn(Hv),Vv=O({},Rl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yp=zn(Vv),Xv=O({},Da,{submitter:0}),qv=zn(Xv),Yv=O({},oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Nc}),kv=zn(Yv),Wv=O({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zv=zn(Wv),jv=O({},Rl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Kv=zn(jv),Qv=O({},Da,{newState:0,oldState:0,source:0}),Jv=zn(Qv),$v=[9,13,27,32],Lc=ta&&"CompositionEvent"in window,uo=null;ta&&"documentMode"in document&&(uo=document.documentMode);var tS=ta&&"TextEvent"in window&&!uo,kp=ta&&(!Lc||uo&&8<uo&&11>=uo),Wp=" ",Zp=!1;function jp(t,e){switch(t){case"keyup":return $v.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Kp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Qr=!1;function eS(t,e){switch(t){case"compositionend":return Kp(e);case"keypress":return e.which!==32?null:(Zp=!0,Wp);case"textInput":return t=e.data,t===Wp&&Zp?null:t;default:return null}}function nS(t,e){if(Qr)return t==="compositionend"||!Lc&&jp(t,e)?(t=Gp(),bl=Cc=wa=null,Qr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return kp&&e.locale!=="ko"?null:e.data;default:return null}}var iS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!iS[t.type]:e==="textarea"}function Jp(t,e,i,r){jr?Kr?Kr.push(r):Kr=[r]:jr=r,e=Cu(e,"onChange"),0<e.length&&(i=new Al("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var co=null,fo=null;function aS(t){Fx(t,0)}function Cl(t){var e=Be(t);if(Lp(e))return t}function $p(t,e){if(t==="change")return e}var t0=!1;if(ta){var Oc;if(ta){var zc="oninput"in document;if(!zc){var e0=document.createElement("div");e0.setAttribute("oninput","return;"),zc=typeof e0.oninput=="function"}Oc=zc}else Oc=!1;t0=Oc&&(!document.documentMode||9<document.documentMode)}function n0(){co&&(co.detachEvent("onpropertychange",i0),fo=co=null)}function i0(t){if(t.propertyName==="value"&&Cl(fo)){var e=[];Jp(e,fo,t,Tc(t)),Hp(aS,e)}}function rS(t,e,i){t==="focusin"?(n0(),co=e,fo=i,co.attachEvent("onpropertychange",i0)):t==="focusout"&&n0()}function sS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Cl(fo)}function oS(t,e){if(t==="click")return Cl(e)}function lS(t,e){if(t==="input"||t==="change")return Cl(e)}function uS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Kn=typeof Object.is=="function"?Object.is:uS;function ho(t,e){if(Kn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Rt.call(e,l)||!Kn(t[l],e[l]))return!1}return!0}function Pc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function a0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function r0(t,e){var i=a0(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=a0(i)}}function s0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?s0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function o0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Pc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Pc(t.document)}return e}function Ic(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var cS=ta&&"documentMode"in document&&11>=document.documentMode,Jr=null,Bc=null,po=null,Fc=!1;function l0(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Fc||Jr==null||Jr!==Pc(r)||(r=Jr,"selectionStart"in r&&Ic(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),po&&ho(po,r)||(po=r,r=Cu(Bc,"onSelect"),0<r.length&&(e=new Al("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=Jr)))}function mr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var $r={animationend:mr("Animation","AnimationEnd"),animationiteration:mr("Animation","AnimationIteration"),animationstart:mr("Animation","AnimationStart"),transitionrun:mr("Transition","TransitionRun"),transitionstart:mr("Transition","TransitionStart"),transitioncancel:mr("Transition","TransitionCancel"),transitionend:mr("Transition","TransitionEnd")},Hc={},u0={};ta&&(u0=document.createElement("div").style,"AnimationEvent"in window||(delete $r.animationend.animation,delete $r.animationiteration.animation,delete $r.animationstart.animation),"TransitionEvent"in window||delete $r.transitionend.transition);function xr(t){if(Hc[t])return Hc[t];if(!$r[t])return t;var e=$r[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in u0)return Hc[t]=e[i];return t}var c0=xr("animationend"),f0=xr("animationiteration"),d0=xr("animationstart"),fS=xr("transitionrun"),dS=xr("transitionstart"),hS=xr("transitioncancel"),h0=xr("transitionend"),p0=new Map,Gc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Gc.push("scrollEnd");function Si(t,e){p0.set(t,e),Oe(e,[t])}var pS=0;function ea(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ei.identifierPrefix;var i=pS++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function m0(t){if(t==null||typeof t=="string")return t;var e=null,i=vs;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function na(t,e){return t=m0(t),e=m0(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var wl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],ts=0,Vc=0;function Dl(){for(var t=ts,e=Vc=ts=0;e<t;){var i=ui[e];ui[e++]=null;var r=ui[e];ui[e++]=null;var l=ui[e];ui[e++]=null;var c=ui[e];if(ui[e++]=null,r!==null&&l!==null){var p=r.pending;p===null?l.next=l:(l.next=p.next,p.next=l),r.pending=l}c!==0&&x0(i,l,c)}}function Ul(t,e,i,r){ui[ts++]=t,ui[ts++]=e,ui[ts++]=i,ui[ts++]=r,Vc|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Xc(t,e,i,r){return Ul(t,e,i,r),Nl(t)}function gr(t,e){return Ul(t,null,null,e),Nl(t)}function x0(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-On(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function Nl(t){if(50<Po)throw Po=0,yu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var es={};function mS(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,e,i,r){return new mS(t,e,i,r)}function qc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ia(t,e){var i=t.alternate;return i===null?(i=Vn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function g0(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Ll(t,e,i,r,l,c){var p=0;if(r=t,typeof r=="function")qc(r)&&(p=1);else if(typeof r=="string")p=Xy(t,i,It.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case qt:return t=Vn(31,i,e,l),t.elementType=qt,t.lanes=c,t;case G:return _r(i.children,l,c,e);case J:p=8,l|=24;break;case rt:return t=Vn(12,i,e,l|2),t.elementType=rt,t.lanes=c,t;case st:return t=Vn(13,i,e,l),t.elementType=st,t.lanes=c,t;case K:return t=Vn(19,i,e,l),t.elementType=K,t.lanes=c,t;case ce:case I:return t=l|32,t=Vn(30,i,e,t),t.elementType=I,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case lt:p=10;break t;case pt:p=9;break t;case Y:p=11;break t;case gt:p=14;break t;case _t:p=16,r=null;break t}p=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Vn(p,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function _r(t,e,i,r){return t=Vn(7,t,r,e),t.lanes=i,t}function Yc(t,e,i){return t=Vn(6,t,null,e),t.lanes=i,t}function _0(t){var e=Vn(18,null,null,0);return e.stateNode=t,e}function kc(t,e,i){return e=Vn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var v0=new WeakMap;function ci(t,e){if(typeof t=="object"&&t!==null){var i=v0.get(t);return i!==void 0?i:(e={value:t,source:e,stack:St(e)},v0.set(t,e),e)}return{value:t,source:e,stack:St(e)}}var ns=[],is=0,Ol=null,mo=0,fi=[],di=0,Ua=null,Li=1,Oi="";function aa(t,e){ns[is++]=mo,ns[is++]=Ol,Ol=t,mo=e}function S0(t,e,i){fi[di++]=Li,fi[di++]=Oi,fi[di++]=Ua,Ua=t;var r=Li;t=Oi;var l=32-On(r)-1;r&=~(1<<l),i+=1;var c=32-On(e)+l;if(30<c){var p=l-l%5;c=(r&(1<<p)-1).toString(32),r>>=p,l-=p,Li=1<<32-On(e)+l|i<<l|r,Oi=c+t}else Li=1<<c|i<<l|r,Oi=t}function zl(t){t.return!==null&&(aa(t,1),S0(t,1,0))}function Wc(t){for(;t===Ol;)Ol=ns[--is],ns[is]=null,mo=ns[--is],ns[is]=null;for(;t===Ua;)Ua=fi[--di],fi[di]=null,Oi=fi[--di],fi[di]=null,Li=fi[--di],fi[di]=null}function y0(t,e){fi[di++]=Li,fi[di++]=Oi,fi[di++]=Ua,Li=e.id,Oi=e.overflow,Ua=t}var _n=null,je=null,ve=!1,Na=null,hi=!1,Zc=Error(s(519));function La(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xo(ci(e,t)),Zc}function M0(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Tt]=t,e[Lt]=r,i){case"dialog":ye("cancel",e),ye("close",e);break;case"iframe":case"object":case"embed":ye("load",e);break;case"video":case"audio":for(i=0;i<Bo.length;i++)ye(Bo[i],e);break;case"source":ye("error",e);break;case"img":case"image":case"link":ye("error",e),ye("load",e);break;case"details":ye("toggle",e);break;case"input":ye("invalid",e),Op(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ye("invalid",e);break;case"textarea":ye("invalid",e),Pp(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||Xx(e.textContent,i)?(r.popover!=null&&(ye("beforetoggle",e),ye("toggle",e)),r.onScroll!=null&&ye("scroll",e),r.onScrollEnd!=null&&ye("scrollend",e),r.onClick!=null&&(e.onclick=Ni),e=!0):e=!1,e||La(t,!0)}function Pl(t){for(_n=t.return;_n;)switch(_n.tag){case 5:case 31:case 13:hi=!1;return;case 27:case 3:hi=!0;return;default:_n=_n.return}}function as(t){if(t!==_n)return!1;if(!ve)return Pl(t),ve=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Td(t.type,t.memoizedProps)),i=!i),i&&je&&La(t),Pl(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));je=lg(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));je=lg(t)}else e===27?(e=je,ja(t.type)?(t=Od,Od=null,je=t):je=e):je=_n?mi(t.stateNode.nextSibling):null;return!0}function vr(){je=_n=null,ve=!1}function jc(){var t=Na;return t!==null&&(Yn===null?Yn=t:Yn.push.apply(Yn,t),Na=null),t}function xo(t){Na===null?Na=[t]:Na.push(t)}var Kc=oe(null),Sr=null,ra=null;function Oa(t,e,i){$t(Kc,e._currentValue),e._currentValue=i}function sa(t){t._currentValue=Kc.current,Qt(Kc)}function Il(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function Qc(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var p=l.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=l;for(var N=0;N<e.length;N++)if(b.context===e[N]){c.lanes|=i,b=c.alternate,b!==null&&(b.lanes|=i),Il(c.return,i,t),r||(p=null);break t}c=b.next}}else if(l.tag===18){if(p=l.return,p===null)throw Error(s(341));p.lanes|=i,c=p.alternate,c!==null&&(c.lanes|=i),Il(p,i,t),p=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,p=l.alternate,p!==null&&(p.lanes|=i),Il(l.return,i,t),p=l.child,p=p!==null?p.sibling:null):p=l.child;if(p!==null)p.return=l;else for(p=l;p!==null;){if(p===t){p=null;break}if(l=p.sibling,l!==null){l.return=p.return,p=l;break}p=p.return}l=p}}function yr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var p=l.alternate;if(p===null)throw Error(s(387));if(p=p.memoizedProps,p!==null){var b=l.type;Kn(l.pendingProps.value,p.value)||(t!==null?t.push(b):t=[b])}}else if(l===ae.current){if(p=l.alternate,p===null)throw Error(s(387));p.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(ws):t=[ws])}l=l.return}return t!==null&&Qc(e,t,i,r),e.flags|=262144,t!==null}function Bl(t){for(t=t.firstContext;t!==null;){if(!Kn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Mr(t){Sr=t,ra=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function bn(t){return b0(Sr,t)}function Fl(t,e){return Sr===null&&Mr(t),b0(t,e)}function b0(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},ra===null){if(t===null)throw Error(s(308));ra=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ra=ra.next=e;return i}var xS=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},gS=o.unstable_scheduleCallback,_S=o.unstable_NormalPriority,un={$$typeof:lt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Jc(){return{controller:new xS,data:new Map,refCount:0}}function go(t){t.refCount--,t.refCount===0&&gS(_S,function(){t.controller.abort()})}function E0(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var _o=null;function vS(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var vo=null,$c=0,br=0,rs=null;function SS(t,e){if(vo===null){var i=vo=[];$c=0,br=xd(),rs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return $c++,e.then(T0,T0),e}function T0(){if(--$c===0&&(_o=null,vo!==null)){rs!==null&&(rs.status="fulfilled");var t=vo;vo=null,br=0,rs=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function yS(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var A0=Mt.S;Mt.S=function(t,e){if(_x=B(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&SS(t,e),_o!==null)for(var i=bs;i!==null;)E0(i,_o),i=i.next;if(i=t.types,i!==null){for(var r=bs;r!==null;)E0(r,i),r=r.next;if(br!==0){r=_o,r===null&&(r=_o=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}A0!==null&&A0(t,e)};var Er=oe(null);function tf(){var t=Er.current;return t!==null?t:Ze.pooledCache}function Hl(t,e){e===null?$t(Er,Er.current):$t(Er,e.pool)}function R0(){var t=tf();return t===null?null:{parent:un._currentValue,pool:t}}var ss=Error(s(460)),ef=Error(s(474)),Gl=Error(s(542)),Vl={then:function(){}};function C0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function w0(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Ni,Ni),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,U0(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Ni,Ni);else{if(t=Ze,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,U0(t),t}throw Ar=e,ss}}function Tr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Ar=i,ss):i}}var Ar=null;function D0(){if(Ar===null)throw Error(s(459));var t=Ar;return Ar=null,t}function U0(t){if(t===ss||t===Gl)throw Error(s(483))}var os=null,So=0;function Xl(t){var e=So;return So+=1,os===null&&(os=[]),w0(os,t,e)}function za(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function ql(t,e){throw e.$$typeof===W?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function N0(t){function e(q,H){if(t){var Q=q.deletions;Q===null?(q.deletions=[H],q.flags|=16):Q.push(H)}}function i(q,H){if(!t)return null;for(;H!==null;)e(q,H),H=H.sibling;return null}function r(q){for(var H=new Map;q!==null;)q.key===null?H.set(q.index,q):H.set(q.key,q),q=q.sibling;return H}function l(q,H){return q=ia(q,H),q.index=0,q.sibling=null,q}function c(q,H,Q){return q.index=Q,t?(Q=q.alternate,Q!==null?(Q=Q.index,Q<H?(q.flags|=2,H):Q):(q.flags|=134217730,H)):(q.flags|=1048576,H)}function p(q){return t&&q.alternate===null&&(q.flags|=134217730),q}function b(q,H,Q,dt){return H===null||H.tag!==6?(H=Yc(Q,q.mode,dt),H.return=q,H):(H=l(H,Q),H.return=q,H)}function N(q,H,Q,dt){var Ft=Q.type;return Ft===G?(q=it(q,H,Q.props.children,dt,Q.key),za(q,Q),q):H!==null&&(H.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===_t&&Tr(Ft)===H.type)?(H=l(H,Q.props),za(H,Q),H.return=q,H):(H=Ll(Q.type,Q.key,Q.props,null,q.mode,dt),za(H,Q),H.return=q,H)}function k(q,H,Q,dt){return H===null||H.tag!==4||H.stateNode.containerInfo!==Q.containerInfo||H.stateNode.implementation!==Q.implementation?(H=kc(Q,q.mode,dt),H.return=q,H):(H=l(H,Q.children||[]),H.return=q,H)}function it(q,H,Q,dt,Ft){return H===null||H.tag!==7?(H=_r(Q,q.mode,dt,Ft),H.return=q,H):(H=l(H,Q),H.return=q,H)}function ht(q,H,Q){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=Yc(""+H,q.mode,Q),H.return=q,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case w:return Q=Ll(H.type,H.key,H.props,null,q.mode,Q),za(Q,H),Q.return=q,Q;case R:return H=kc(H,q.mode,Q),H.return=q,H;case _t:return H=Tr(H),ht(q,H,Q)}if(At(H)||nt(H))return H=_r(H,q.mode,Q,null),H.return=q,H;if(typeof H.then=="function")return ht(q,Xl(H),Q);if(H.$$typeof===lt)return ht(q,Fl(q,H),Q);ql(q,H)}return null}function X(q,H,Q,dt){var Ft=H!==null?H.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return Ft!==null?null:b(q,H,""+Q,dt);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case w:return Q.key===Ft?N(q,H,Q,dt):null;case R:return Q.key===Ft?k(q,H,Q,dt):null;case _t:return Q=Tr(Q),X(q,H,Q,dt)}if(At(Q)||nt(Q))return Ft!==null?null:it(q,H,Q,dt,null);if(typeof Q.then=="function")return X(q,H,Xl(Q),dt);if(Q.$$typeof===lt)return X(q,H,Fl(q,Q),dt);ql(q,Q)}return null}function tt(q,H,Q,dt,Ft){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return q=q.get(Q)||null,b(H,q,""+dt,Ft);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case w:return q=q.get(dt.key===null?Q:dt.key)||null,N(H,q,dt,Ft);case R:return q=q.get(dt.key===null?Q:dt.key)||null,k(H,q,dt,Ft);case _t:return dt=Tr(dt),tt(q,H,Q,dt,Ft)}if(At(dt)||nt(dt))return q=q.get(Q)||null,it(H,q,dt,Ft,null);if(typeof dt.then=="function")return tt(q,H,Q,Xl(dt),Ft);if(dt.$$typeof===lt)return tt(q,H,Q,Fl(H,dt),Ft);ql(H,dt)}return null}function Dt(q,H,Q,dt){for(var Ft=null,Ee=null,Zt=H,ne=H=0,dn=null;Zt!==null&&ne<Q.length;ne++){Zt.index>ne?(dn=Zt,Zt=null):dn=Zt.sibling;var we=X(q,Zt,Q[ne],dt);if(we===null){Zt===null&&(Zt=dn);break}t&&Zt&&we.alternate===null&&e(q,Zt),H=c(we,H,ne),Ee===null?Ft=we:Ee.sibling=we,Ee=we,Zt=dn}if(ne===Q.length)return i(q,Zt),ve&&aa(q,ne),Ft;if(Zt===null){for(;ne<Q.length;ne++)Zt=ht(q,Q[ne],dt),Zt!==null&&(H=c(Zt,H,ne),Ee===null?Ft=Zt:Ee.sibling=Zt,Ee=Zt);return ve&&aa(q,ne),Ft}for(Zt=r(Zt);ne<Q.length;ne++)dn=tt(Zt,q,ne,Q[ne],dt),dn!==null&&(t&&(we=dn.alternate,we!==null&&Zt.delete(we.key===null?ne:we.key)),H=c(dn,H,ne),Ee===null?Ft=dn:Ee.sibling=dn,Ee=dn);return t&&Zt.forEach(function(tr){return e(q,tr)}),ve&&aa(q,ne),Ft}function Xt(q,H,Q,dt){if(Q==null)throw Error(s(151));for(var Ft=null,Ee=null,Zt=H,ne=H=0,dn=null,we=Q.next();Zt!==null&&!we.done;ne++,we=Q.next()){Zt.index>ne?(dn=Zt,Zt=null):dn=Zt.sibling;var tr=X(q,Zt,we.value,dt);if(tr===null){Zt===null&&(Zt=dn);break}t&&Zt&&tr.alternate===null&&e(q,Zt),H=c(tr,H,ne),Ee===null?Ft=tr:Ee.sibling=tr,Ee=tr,Zt=dn}if(we.done)return i(q,Zt),ve&&aa(q,ne),Ft;if(Zt===null){for(;!we.done;ne++,we=Q.next())we=ht(q,we.value,dt),we!==null&&(H=c(we,H,ne),Ee===null?Ft=we:Ee.sibling=we,Ee=we);return ve&&aa(q,ne),Ft}for(Zt=r(Zt);!we.done;ne++,we=Q.next())we=tt(Zt,q,ne,we.value,dt),we!==null&&(t&&(dn=we.alternate,dn!==null&&Zt.delete(dn.key===null?ne:dn.key)),H=c(we,H,ne),Ee===null?Ft=we:Ee.sibling=we,Ee=we);return t&&Zt.forEach(function(eM){return e(q,eM)}),ve&&aa(q,ne),Ft}function de(q,H,Q,dt){if(typeof Q=="object"&&Q!==null&&Q.type===G&&Q.key===null&&Q.props.ref===void 0&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case w:t:{for(var Ft=Q.key;H!==null;){if(H.key===Ft){if(Ft=Q.type,Ft===G){if(H.tag===7){i(q,H.sibling),dt=l(H,Q.props.children),za(dt,Q),dt.return=q,q=dt;break t}}else if(H.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===_t&&Tr(Ft)===H.type){i(q,H.sibling),dt=l(H,Q.props),za(dt,Q),dt.return=q,q=dt;break t}i(q,H);break}else e(q,H);H=H.sibling}Q.type===G?(dt=_r(Q.props.children,q.mode,dt,Q.key),za(dt,Q),dt.return=q,q=dt):(dt=Ll(Q.type,Q.key,Q.props,null,q.mode,dt),za(dt,Q),dt.return=q,q=dt)}return p(q);case R:t:{for(Ft=Q.key;H!==null;){if(H.key===Ft)if(H.tag===4&&H.stateNode.containerInfo===Q.containerInfo&&H.stateNode.implementation===Q.implementation){i(q,H.sibling),dt=l(H,Q.children||[]),dt.return=q,q=dt;break t}else{i(q,H);break}else e(q,H);H=H.sibling}dt=kc(Q,q.mode,dt),dt.return=q,q=dt}return p(q);case _t:return Q=Tr(Q),de(q,H,Q,dt)}if(At(Q))return Dt(q,H,Q,dt);if(nt(Q)){if(Ft=nt(Q),typeof Ft!="function")throw Error(s(150));return Q=Ft.call(Q),Xt(q,H,Q,dt)}if(typeof Q.then=="function")return de(q,H,Xl(Q),dt);if(Q.$$typeof===lt)return de(q,H,Fl(q,Q),dt);ql(q,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint"?(Q=""+Q,H!==null&&H.tag===6?(i(q,H.sibling),dt=l(H,Q),dt.return=q,q=dt):(i(q,H),dt=Yc(Q,q.mode,dt),dt.return=q,q=dt),p(q)):i(q,H)}return function(q,H,Q,dt){try{So=0;var Ft=de(q,H,Q,dt);return os=null,Ft}catch(Zt){if(Zt===ss||Zt===Gl)throw Zt;var Ee=Vn(29,Zt,null,q.mode);return Ee.lanes=dt,Ee.return=q,Ee}}}var Rr=N0(!0),L0=N0(!1),Pa=!1;function nf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function af(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ia(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(ze&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Nl(t),x0(t,null,i),e}return Ul(t,r,e,i),Nl(t)}function yo(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,vl(t,i)}}function rf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var p={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=p:c=c.next=p,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var sf=!1;function Mo(){if(sf){var t=rs;if(t!==null)throw t}}function bo(t,e,i,r){sf=!1;var l=t.updateQueue;Pa=!1;var c=l.firstBaseUpdate,p=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var N=b,k=N.next;N.next=null,p===null?c=k:p.next=k,p=N;var it=t.alternate;it!==null&&(it=it.updateQueue,b=it.lastBaseUpdate,b!==p&&(b===null?it.firstBaseUpdate=k:b.next=k,it.lastBaseUpdate=N))}if(c!==null){var ht=l.baseState;p=0,it=k=N=null,b=c;do{var X=b.lane&-536870913,tt=X!==b.lane;if(tt?(be&X)===X:(r&X)===X){X!==0&&X===br&&(sf=!0),it!==null&&(it=it.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Dt=t,Xt=b;X=e;var de=i;switch(Xt.tag){case 1:if(Dt=Xt.payload,typeof Dt=="function"){ht=Dt.call(de,ht,X);break t}ht=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=Xt.payload,X=typeof Dt=="function"?Dt.call(de,ht,X):Dt,X==null)break t;ht=O({},ht,X);break t;case 2:Pa=!0}}X=b.callback,X!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=l.callbacks,tt===null?l.callbacks=[X]:tt.push(X))}else tt={lane:X,tag:b.tag,payload:b.payload,callback:b.callback,next:null},it===null?(k=it=tt,N=ht):it=it.next=tt,p|=X;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;tt=b,b=tt.next,tt.next=null,l.lastBaseUpdate=tt,l.shared.pending=null}}while(!0);it===null&&(N=ht),l.baseState=N,l.firstBaseUpdate=k,l.lastBaseUpdate=it,c===null&&(l.shared.lanes=0),Ya|=p,t.lanes=p,t.memoizedState=ht}}function O0(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function z0(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)O0(i[t],e)}var Fa=oe(null),Yl=oe(0);function P0(t,e){t=fa,$t(Yl,t),$t(Fa,e),fa=t|e.baseLanes}function of(){$t(Yl,fa),$t(Fa,Fa.current)}function lf(){fa=Yl.current,Qt(Fa),Qt(Yl)}var En=oe(null),Un=null;function Ha(t){var e=t.alternate;$t(Tn,Tn.current&1),$t(En,t),Un===null&&(e===null||Fa.current!==null||e.memoizedState!==null)&&(Un=t)}function uf(t){$t(Tn,Tn.current),$t(En,t),Un===null&&(Un=t)}function I0(t){t.tag===22?($t(Tn,Tn.current),$t(En,t),Un===null&&(Un=t)):Ga()}function Ga(){$t(Tn,Tn.current),$t(En,En.current)}function Qn(t){Qt(En),Un===t&&(Un=null),Qt(Tn)}var Tn=oe(0);function Eo(t,e){$t(En,En.current),$t(Tn,e)}function cf(t){Qt(Tn),Qt(En),Un===t&&(Un=null)}function kl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Nd(i)||Ld(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var oa=0,fe=null,Xe=null,cn=null,Wl=!1,ls=!1,Cr=!1,Zl=0,To=0,us=null,MS=0;function tn(){throw Error(s(321))}function ff(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!Kn(t[i],e[i]))return!1;return!0}function df(t,e,i,r,l,c){return oa=c,fe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Mt.H=t===null||t.memoizedState===null?Sm:ym,Cr=!1,c=i(r,l),Cr=!1,ls&&(c=F0(e,i,r,l)),B0(t),c}function B0(t){Mt.H=eu;var e=Xe!==null&&Xe.next!==null;if(oa=0,cn=Xe=fe=null,Wl=!1,To=0,us=null,e)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&Bl(t)&&(fn=!0))}function F0(t,e,i,r){fe=t;var l=0;do{if(ls&&(us=null),To=0,ls=!1,25<=l)throw Error(s(301));if(l+=1,cn=Xe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=DS,c=e(i,r)}while(ls);return c}function bS(){var t=Mt.H,e=t.useState()[0];return e=typeof e.then=="function"?Ao(e):e,t=t.useState()[0],(Xe!==null?Xe.memoizedState:null)!==t&&(fe.flags|=1024),e}function hf(){var t=Zl!==0;return Zl=0,t}function pf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function mf(t){if(Wl){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Wl=!1}oa=0,cn=Xe=fe=null,ls=!1,To=Zl=0,us=null}function Pn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?fe.memoizedState=cn=t:cn=cn.next=t,cn}function rn(){if(Xe===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Xe.next;var e=cn===null?fe.memoizedState:cn.next;if(e!==null)cn=e,Xe=t;else{if(t===null)throw fe.alternate===null?Error(s(467)):Error(s(310));Xe=t,t={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},cn===null?fe.memoizedState=cn=t:cn=cn.next=t}return cn}function jl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ao(t){var e=To;return To+=1,us===null&&(us=[]),t=w0(us,t,e),e=fe,(cn===null?e.memoizedState:cn.next)===null&&(e=e.alternate,Mt.H=e===null||e.memoizedState===null?Sm:ym),t}function Kl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ao(t);if(t.$$typeof===ft)return;if(t.$$typeof===lt)return bn(t)}throw Error(s(438,String(t)))}function xf(t){var e=null,i=fe.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=fe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=jl(),fe.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=Me;return e.index++,i}function la(t,e){return typeof e=="function"?e(t):e}function Ql(t){var e=rn();return gf(e,Xe,t)}function gf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var p=l.next;l.next=c.next,c.next=p}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var b=p=null,N=null,k=e,it=!1;do{var ht=k.lane&-536870913;if(ht!==k.lane?(be&ht)===ht:(oa&ht)===ht){var X=k.revertLane;if(X===0)N!==null&&(N=N.next={lane:0,revertLane:0,gesture:null,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null}),ht===br&&(it=!0);else if((oa&X)===X){k=k.next,X===br&&(it=!0);continue}else ht={lane:0,revertLane:k.revertLane,gesture:null,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null},N===null?(b=N=ht,p=c):N=N.next=ht,fe.lanes|=X,Ya|=X;ht=k.action,Cr&&i(c,ht),c=k.hasEagerState?k.eagerState:i(c,ht)}else X={lane:ht,revertLane:k.revertLane,gesture:k.gesture,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null},N===null?(b=N=X,p=c):N=N.next=X,fe.lanes|=ht,Ya|=ht;k=k.next}while(k!==null&&k!==e);if(N===null?p=c:N.next=b,!Kn(c,t.memoizedState)&&(fn=!0,it&&(i=rs,i!==null)))throw i;t.memoizedState=c,t.baseState=p,t.baseQueue=N,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function _f(t){var e=rn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var p=l=l.next;do c=t(c,p.action),p=p.next;while(p!==l);Kn(c,e.memoizedState)||(fn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function H0(t,e,i){var r=fe,l=rn(),c=ve;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var p=!Kn((Xe||l).memoizedState,i);if(p&&(l.memoizedState=i,fn=!0),l=l.queue,yf(X0.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||p||cn!==null&&(cn.memoizedState.tag&1)!==0,cs(t?9:8,{destroy:void 0},V0.bind(null,r,l,i,e),null),t){if(r.flags|=2048,Ze===null)throw Error(s(349));c||(oa&127)!==0||G0(r,e,i)}return i}function G0(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=fe.updateQueue,e===null?(e=jl(),fe.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function V0(t,e,i,r){e.value=i,e.getSnapshot=r,q0(e)&&Y0(t)}function X0(t,e,i){return i(function(){q0(e)&&Y0(t)})}function q0(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!Kn(t,i)}catch{return!0}}function Y0(t){var e=gr(t,2);e!==null&&kn(e,t,2)}function vf(t){var e=Pn();if(typeof t=="function"){var i=t;if(t=i(),Cr){ln(!0);try{i()}finally{ln(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:t},e}function k0(t,e,i,r){return t.baseState=i,gf(t,Xe,typeof r=="function"?r:la)}function ES(t,e,i,r,l){if(tu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){c.listeners.push(p)}};Mt.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,W0(e,c)):(c.next=i.next,e.pending=i.next=c)}}function W0(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Mt.T,p={};p.types=c!==null?c.types:null,Mt.T=p;try{var b=i(l,r),N=Mt.S;N!==null&&N(p,b),Z0(t,e,b)}catch(k){Sf(t,e,k)}finally{c!==null&&p.types!==null&&(c.types=p.types),Mt.T=c}}else try{c=i(l,r),Z0(t,e,c)}catch(k){Sf(t,e,k)}}function Z0(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){j0(t,e,r)},function(r){return Sf(t,e,r)}):j0(t,e,i)}function j0(t,e,i){e.status="fulfilled",e.value=i,K0(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,W0(t,i)))}function Sf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,K0(e),e=e.next;while(e!==r)}t.action=null}function K0(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Q0(t,e){return e}function J0(t,e){if(ve){var i=Ze.formState;if(i!==null){t:{var r=fe;if(ve){if(je){e:{for(var l=je,c=hi;l.nodeType!==8;){if(!c){l=null;break e}if(l=mi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){je=mi(l.nextSibling),r=l.data==="F!";break t}}La(r)}r=!1}r&&(e=i[0])}}return i=Pn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Q0,lastRenderedState:e},i.queue=r,i=gm.bind(null,fe,r),r.dispatch=i,r=vf(!1),c=Af.bind(null,fe,!1,r.queue),r=Pn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=ES.bind(null,fe,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function $0(t){var e=rn();return tm(e,Xe,t)}function tm(t,e,i){if(e=gf(t,e,Q0)[0],t=Ql(la)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Ao(e)}catch(p){throw p===ss?Gl:p}else r=e;e=rn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(fe.flags|=2048,cs(9,{destroy:void 0},TS.bind(null,l,i),null)),[r,c,t]}function TS(t,e){t.action=e}function em(t){var e=rn(),i=Xe;if(i!==null)return tm(e,i,t);rn(),e=e.memoizedState,i=rn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function cs(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=fe.updateQueue,e===null&&(e=jl(),fe.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function nm(){return rn().memoizedState}function Jl(t,e,i,r){var l=Pn();fe.flags|=t,l.memoizedState=cs(1|e,{destroy:void 0},i,r===void 0?null:r)}function $l(t,e,i,r){var l=rn();r=r===void 0?null:r;var c=l.memoizedState.inst;Xe!==null&&r!==null&&ff(r,Xe.memoizedState.deps)?l.memoizedState=cs(e,c,i,r):(fe.flags|=t,l.memoizedState=cs(1|e,c,i,r))}function im(t,e){Jl(8390656,8,t,e)}function yf(t,e){$l(2048,8,t,e)}function AS(t){fe.flags|=4;var e=fe.updateQueue;if(e===null)e=jl(),fe.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function am(t){var e=rn().memoizedState;return AS({ref:e,nextImpl:t}),function(){if((ze&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function rm(t,e){return $l(4,2,t,e)}function sm(t,e){return $l(4,4,t,e)}function om(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function lm(t,e,i){i=i!=null?i.concat([t]):null,$l(4,4,om.bind(null,e,t),i)}function Mf(){}function um(t,e){var i=rn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&ff(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function cm(t,e){var i=rn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&ff(e,r[1]))return r[0];if(r=t(),Cr){ln(!0);try{t()}finally{ln(!1)}}return i.memoizedState=[r,e],r}function bf(t,e,i){return i===void 0||(oa&1073741824)!==0&&(be&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=Sx(),fe.lanes|=t,Ya|=t,i)}function fm(t,e,i,r){return Kn(i,e)?i:Fa.current!==null?(t=bf(t,i,r),Kn(t,e)||(fn=!0),t):(oa&106)===0||(oa&1073741824)!==0&&(be&261930)===0?(fn=!0,t.memoizedState=i):(t=Sx(),fe.lanes|=t,Ya|=t,e)}function dm(t,e,i,r,l){var c=Ht.p;Ht.p=c!==0&&8>c?c:8;var p=Mt.T,b={};b.types=p!==null?p.types:null,Mt.T=b,Af(t,!1,e,i);try{var N=l(),k=Mt.S;if(k!==null&&k(b,N),N!==null&&typeof N=="object"&&typeof N.then=="function"){var it=yS(N,r);Ro(t,e,it,ei(t))}else Ro(t,e,r,ei(t))}catch(ht){Ro(t,e,{then:function(){},status:"rejected",reason:ht},ei())}finally{Ht.p=c,p!==null&&b.types!==null&&(p.types=b.types),Mt.T=p}}function RS(){}function Ef(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=hm(t).queue;dm(t,l,e,se,i===null?RS:function(){return pm(t),i(r)})}function hm(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:se},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function pm(t){var e=hm(t);e.next===null&&(e=t.alternate.memoizedState),Ro(t,e.next.queue,{},ei())}function Tf(){return bn(ws)}function mm(){return rn().memoizedState}function xm(){return rn().memoizedState}function CS(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=ei();t=Ia(i);var r=Ba(e,t,i);r!==null&&(kn(r,e,i),yo(r,e,i)),e={cache:Jc()},t.payload=e;return}e=e.return}}function wS(t,e,i){var r=ei();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},tu(t)?_m(e,i):(i=Xc(t,e,i,r),i!==null&&(kn(i,t,r),vm(i,e,r)))}function gm(t,e,i){var r=ei();Ro(t,e,i,r)}function Ro(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(tu(t))_m(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var p=e.lastRenderedState,b=c(p,i);if(l.hasEagerState=!0,l.eagerState=b,Kn(b,p))return Ul(t,e,l,0),Ze===null&&Dl(),!1}catch{}if(i=Xc(t,e,l,r),i!==null)return kn(i,t,r),vm(i,e,r),!0}return!1}function Af(t,e,i,r){if(r={lane:2,revertLane:xd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},tu(t)){if(e)throw Error(s(479))}else e=Xc(t,i,r,2),e!==null&&kn(e,t,2)}function tu(t){var e=t.alternate;return t===fe||e!==null&&e===fe}function _m(t,e){ls=Wl=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function vm(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,vl(t,i)}}var eu={readContext:bn,use:Kl,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn,useEffectEvent:tn},Sm={readContext:bn,use:Kl,useCallback:function(t,e){return Pn().memoizedState=[t,e===void 0?null:e],t},useContext:bn,useEffect:im,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,Jl(4194308,4,om.bind(null,e,t),i)},useLayoutEffect:function(t,e){return Jl(4194308,4,t,e)},useInsertionEffect:function(t,e){Jl(4,2,t,e)},useMemo:function(t,e){var i=Pn();e=e===void 0?null:e;var r=t();if(Cr){ln(!0);try{t()}finally{ln(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Pn();if(i!==void 0){var l=i(e);if(Cr){ln(!0);try{i(e)}finally{ln(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=wS.bind(null,fe,t),[r.memoizedState,t]},useRef:function(t){var e=Pn();return t={current:t},e.memoizedState=t},useState:function(t){t=vf(t);var e=t.queue,i=gm.bind(null,fe,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Mf,useDeferredValue:function(t,e){var i=Pn();return bf(i,t,e)},useTransition:function(){var t=vf(!1);return t=dm.bind(null,fe,t.queue,!0,!1),Pn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=fe,l=Pn();if(ve){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),Ze===null)throw Error(s(349));(be&127)!==0||G0(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,im(X0.bind(null,r,c,t),[t]),r.flags|=2048,cs(9,{destroy:void 0},V0.bind(null,r,c,i,e),null),i},useId:function(){var t=Pn(),e=Ze.identifierPrefix;if(ve){var i=Oi,r=Li;i=(r&~(1<<32-On(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=Zl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=MS++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Tf,useFormState:J0,useActionState:J0,useOptimistic:function(t){var e=Pn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Af.bind(null,fe,!0,i),i.dispatch=e,[t,e]},useMemoCache:xf,useCacheRefresh:function(){return Pn().memoizedState=CS.bind(null,fe)},useEffectEvent:function(t){var e=Pn(),i={impl:t};return e.memoizedState=i,function(){if((ze&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},ym={readContext:bn,use:Kl,useCallback:um,useContext:bn,useEffect:yf,useImperativeHandle:lm,useInsertionEffect:rm,useLayoutEffect:sm,useMemo:cm,useReducer:Ql,useRef:nm,useState:function(){return Ql(la)},useDebugValue:Mf,useDeferredValue:function(t,e){var i=rn();return fm(i,Xe.memoizedState,t,e)},useTransition:function(){var t=Ql(la)[0],e=rn().memoizedState;return[typeof t=="boolean"?t:Ao(t),e]},useSyncExternalStore:H0,useId:mm,useHostTransitionStatus:Tf,useFormState:$0,useActionState:$0,useOptimistic:function(t,e){var i=rn();return k0(i,Xe,t,e)},useMemoCache:xf,useCacheRefresh:xm,useEffectEvent:am},DS={readContext:bn,use:Kl,useCallback:um,useContext:bn,useEffect:yf,useImperativeHandle:lm,useInsertionEffect:rm,useLayoutEffect:sm,useMemo:cm,useReducer:_f,useRef:nm,useState:function(){return _f(la)},useDebugValue:Mf,useDeferredValue:function(t,e){var i=rn();return Xe===null?bf(i,t,e):fm(i,Xe.memoizedState,t,e)},useTransition:function(){var t=_f(la)[0],e=rn().memoizedState;return[typeof t=="boolean"?t:Ao(t),e]},useSyncExternalStore:H0,useId:mm,useHostTransitionStatus:Tf,useFormState:em,useActionState:em,useOptimistic:function(t,e){var i=rn();return Xe!==null?k0(i,Xe,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:xf,useCacheRefresh:xm,useEffectEvent:am};function Rf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:O({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Cf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=ei(),l=Ia(r);l.payload=e,i!=null&&(l.callback=i),e=Ba(t,l,r),e!==null&&(kn(e,t,r),yo(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=ei(),l=Ia(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Ba(t,l,r),e!==null&&(kn(e,t,r),yo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=ei(),r=Ia(i);r.tag=2,e!=null&&(r.callback=e),e=Ba(t,r,i),e!==null&&(kn(e,t,i),yo(e,t,i))}};function Mm(t,e,i,r,l,c,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,p):e.prototype&&e.prototype.isPureReactComponent?!ho(i,r)||!ho(l,c):!0}function bm(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Cf.enqueueReplaceState(e,e.state,null)}function wr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=O({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Em(t){wl(t)}function Tm(t){console.error(t)}function Am(t){wl(t)}function nu(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Rm(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function wf(t,e,i){return i=Ia(i),i.tag=3,i.payload={element:null},i.callback=function(){nu(t,e)},i}function Cm(t){return t=Ia(t),t.tag=3,t}function wm(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Rm(e,i,r)}}var p=i.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(t.callback=function(){Rm(e,i,r),typeof l!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function US(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&yr(e,i,l,!0),i=En.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Un===null?bu():i.alternate===null&&en===0&&(en=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Vl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),hd(t,r,l)),!1;case 22:return i.flags|=65536,r===Vl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),hd(t,r,l)),!1}throw Error(s(435,i.tag))}return hd(t,r,l),bu(),!1}if(ve)return e=En.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==Zc&&(t=Error(s(422),{cause:r}),xo(ci(t,i)))):(r!==Zc&&(e=Error(s(423),{cause:r}),xo(ci(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=ci(r,i),l=wf(t.stateNode,r,l),rf(t,l),en!==4&&(en=2)),!1;var c=Error(s(520),{cause:r});if(c=ci(c,i),zo===null?zo=[c]:zo.push(c),en!==4&&(en=2),e===null)return!0;r=ci(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=wf(i.stateNode,r,t),rf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ka===null||!ka.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Cm(l),wm(l,t,i,r),rf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Df=Error(s(461)),fn=!1;function pn(t,e,i,r){e.child=t===null?L0(e,null,i,r):Rr(e,t.child,i,r)}function Dm(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var p={};for(var b in r)b!=="ref"&&(p[b]=r[b])}else p=r;return Mr(e),r=df(t,e,i,p,c,l),b=hf(),t!==null&&!fn?(pf(t,e,l),ua(t,e,l)):(ve&&b&&zl(e),e.flags|=1,pn(t,e,r,l),e.child)}function Um(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!qc(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Nm(t,e,c,r,l)):(t=Ll(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!Bf(t,l)){var p=c.memoizedProps;if(i=i.compare,i=i!==null?i:ho,i(p,r)&&t.ref===e.ref)return ua(t,e,l)}return e.flags|=1,t=ia(c,r),t.ref=e.ref,t.return=e,e.child=t}function Nm(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(ho(c,r)&&t.ref===e.ref)if(fn=!1,e.pendingProps=r=c,Bf(t,l))(t.flags&131072)!==0&&(fn=!0);else return e.lanes=t.lanes,ua(t,e,l)}return Uf(t,e,i,r,l)}function Lm(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Om(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Hl(e,c!==null?c.cachePool:null),c!==null?P0(e,c):of(),I0(e);else return r=e.lanes=536870912,Om(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(Hl(e,c.cachePool),P0(e,c),Ga(),e.memoizedState=null):(t!==null&&Hl(e,null),of(),Ga());return pn(t,e,l,i),e.child}function Co(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Om(t,e,i,r,l){var c=tf();return c=c===null?null:{parent:un._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&Hl(e,null),of(),I0(e),t!==null&&yr(t,e,r,!0),e.childLanes=l,null}function iu(t,e){return e=au({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function zm(t,e,i){return Rr(e,t.child,null,i),t=iu(e,e.pendingProps),t.flags|=2,Qn(e),e.memoizedState=null,t}function NS(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ve){if(r.mode==="hidden")return t=iu(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Co(null,t);if(uf(e),(t=je)?(t=og(t,hi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Li,overflow:Oi}:null,retryLane:536870912,hydrationErrors:null},i=_0(t),i.return=e,e.child=i,_n=e,je=null)):t=null,t===null)throw La(e);return e.lanes=536870912,null}return iu(e,r)}var c=t.memoizedState;if(c!==null){var p=c.dehydrated;if(uf(e),l)if(e.flags&256)e.flags&=-257,e=zm(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(fn||yr(t,e,i,!1),l=(i&t.childLanes)!==0,fn||l){if(Fa.current===null){if(r=Ze,r!==null&&(p=A(r,i),p!==0&&p!==c.retryLane))throw c.retryLane=p,gr(t,p),kn(r,t,p),Df;bu()}e=zm(t,e,i)}else t=c.treeContext,je=mi(p.nextSibling),_n=e,ve=!0,Na=null,hi=!1,t!==null&&y0(e,t),e=iu(e,r),e.flags|=134221824;return e}return t=ia(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function fs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function Uf(t,e,i,r,l){return Mr(e),i=df(t,e,i,r,void 0,l),r=hf(),t!==null&&!fn?(pf(t,e,l),ua(t,e,l)):(ve&&r&&zl(e),e.flags|=1,pn(t,e,i,l),e.child)}function Pm(t,e,i,r,l,c){return Mr(e),e.updateQueue=null,i=F0(e,r,i,l),B0(t),r=hf(),t!==null&&!fn?(pf(t,e,c),ua(t,e,c)):(ve&&r&&zl(e),e.flags|=1,pn(t,e,i,c),e.child)}function Im(t,e,i,r,l){if(Mr(e),e.stateNode===null){var c=es,p=i.contextType;typeof p=="object"&&p!==null&&(c=bn(p)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Cf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},nf(e),p=i.contextType,c.context=typeof p=="object"&&p!==null?bn(p):es,c.state=e.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(Rf(e,i,p,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(p=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),p!==c.state&&Cf.enqueueReplaceState(c,c.state,null),bo(e,r,c,l),Mo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var b=e.memoizedProps,N=wr(i,b);c.props=N;var k=c.context,it=i.contextType;p=es,typeof it=="object"&&it!==null&&(p=bn(it));var ht=i.getDerivedStateFromProps;it=typeof ht=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=e.pendingProps!==b,it||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||k!==p)&&bm(e,c,r,p),Pa=!1;var X=e.memoizedState;c.state=X,bo(e,r,c,l),Mo(),k=e.memoizedState,b||X!==k||Pa?(typeof ht=="function"&&(Rf(e,i,ht,r),k=e.memoizedState),(N=Pa||Mm(e,i,N,r,X,k,p))?(it||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=k),c.props=r,c.state=k,c.context=p,r=N):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,af(t,e),p=e.memoizedProps,it=wr(i,p),c.props=it,ht=e.pendingProps,X=c.context,k=i.contextType,N=es,typeof k=="object"&&k!==null&&(N=bn(k)),b=i.getDerivedStateFromProps,(k=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==ht||X!==N)&&bm(e,c,r,N),Pa=!1,X=e.memoizedState,c.state=X,bo(e,r,c,l),Mo();var tt=e.memoizedState;p!==ht||X!==tt||Pa||t!==null&&t.dependencies!==null&&Bl(t.dependencies)?(typeof b=="function"&&(Rf(e,i,b,r),tt=e.memoizedState),(it=Pa||Mm(e,i,it,r,X,tt,N)||t!==null&&t.dependencies!==null&&Bl(t.dependencies))?(k||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,tt,N),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,tt,N)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=tt),c.props=r,c.state=tt,c.context=N,r=it):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,fs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Rr(e,t.child,null,l),e.child=Rr(e,null,i,l)):pn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=ua(t,e,l),t}function Bm(t,e,i,r){return vr(),e.flags|=256,pn(t,e,i,r),e.child}var Nf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Lf(t){return{baseLanes:t,cachePool:R0()}}function Of(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=ti),t}function Fm(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,p;if((p=c)||(p=t!==null&&t.memoizedState===null?!1:(Tn.current&2)!==0),p&&(l=!0,e.flags&=-129),p=(e.flags&32)!==0,e.flags&=-33,t===null){if(ve){if(l?Ha(e):Ga(),(t=je)?(t=og(t,hi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Li,overflow:Oi}:null,retryLane:536870912,hydrationErrors:null},i=_0(t),i.return=e,e.child=i,_n=e,je=null)):t=null,t===null)throw La(e);return Ld(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Ga(),l=e.mode,c=au({mode:"hidden",children:c},l),r=_r(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=Lf(i),r.childLanes=Of(t,p,i),e.memoizedState=Nf,Co(null,r)):(Ha(e),zf(e,c))}var b=t.memoizedState;if(b!==null){var N=b.dehydrated;if(N!==null)return LS(t,e,c,p,r,N,b,i)}return l?(Ga(),l=r.fallback,c=e.mode,b=t.child,N=b.sibling,r=ia(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,N!==null?l=ia(N,l):(l=_r(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Co(null,r),r=e.child,l=t.child.memoizedState,l===null?l=Lf(i):(c=l.cachePool,c!==null?(b=un._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=R0(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Of(t,p,i),e.memoizedState=Nf,Co(t.child,r)):(Ha(e),i=t.child,t=i.sibling,i=ia(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(p=e.deletions,p===null?(e.deletions=[t],e.flags|=16):p.push(t)),e.child=i,e.memoizedState=null,i)}function zf(t,e){return e=au({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function au(t,e){return t=Vn(22,t,null,e),t.lanes=0,t}function ru(t,e,i){return Rr(e,t.child,null,i),t=zf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function LS(t,e,i,r,l,c,p,b){if(i)return e.flags&256?(Ha(e),e.flags&=-257,ru(t,e,b)):e.memoizedState!==null?(Ga(),e.child=t.child,e.flags|=128,null):(Ga(),c=l.fallback,p=e.mode,l=au({mode:"visible",children:l.children},p),c=_r(c,p,b,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Rr(e,t.child,null,b),l=e.child,l.memoizedState=Lf(b),l.childLanes=Of(t,r,b),e.memoizedState=Nf,Co(null,l));if(Ha(e),Ld(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var N=r.dgst;return r=N,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,xo({value:l,source:null,stack:null})),ru(t,e,b)}if(fn||yr(t,e,b,!1),r=(b&t.childLanes)!==0,fn||r){if(Fa.current!==null)return ru(t,e,b);if(r=Ze,r!==null&&(l=A(r,b),l!==0&&l!==p.retryLane))throw p.retryLane=l,gr(t,l),kn(r,t,l),Df;return Nd(c)||bu(),ru(t,e,b)}return Nd(c)?(e.flags|=192,e.child=t.child,null):(t=p.treeContext,je=mi(c.nextSibling),_n=e,ve=!0,Na=null,hi=!1,t!==null&&y0(e,t),e=zf(e,l.children),e.flags|=134221824,e)}function Hm(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Il(t.return,e,i)}function Gm(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&kl(i)===null&&(e=t),t=t.sibling}return e}function su(t,e,i,r,l,c){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(p.isBackwards=e,p.rendering=null,p.renderingStartTime=0,p.last=r,p.tail=i,p.tailMode=l,p.treeForkCount=c)}function Pf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function If(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var p=Tn.current;if(e.flags&128)return Eo(e,p),null;var b=(p&2)!==0;if(b?(p=p&1|2,e.flags|=128):p&=1,Eo(e,p),l==="backwards"&&t!==null?(Pf(t),pn(t,e,r,i),Pf(t)):pn(t,e,r,i),r=ve?mo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Hm(t,i,e);else if(t.tag===19)Hm(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Gm(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Pf(e)),su(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&kl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}su(e,!0,i,null,c,r);break;case"together":su(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Gm(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),su(e,!1,l,i,c,r)}return e.child}function Vm(t,e,i){var r=e.pendingProps;return Oa(e,e.type,r.value),pn(t,e,r.children,i),e.child}function ua(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),Ya|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(yr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=ia(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=ia(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function Bf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Bl(t)))}function OS(t,e,i){switch(e.tag){case 3:D(e,e.stateNode.containerInfo),Oa(e,un,t.memoizedState.cache),vr();break;case 27:case 5:et(e);break;case 4:D(e,e.stateNode.containerInfo);break;case 10:Oa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,uf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ha(e),e.flags|=128,null;r=yr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Fm(t,e,i):(Ha(e),t=ua(t,e,i),t!==null?t.sibling:null)}Ha(e);break;case 19:if(e.flags&128)return If(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(yr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return If(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Eo(e,Tn.current),r)break;return null;case 22:return e.lanes=0,Lm(t,e,i,e.pendingProps);case 24:Oa(e,un,t.memoizedState.cache)}return ua(t,e,i)}function Xm(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)fn=!0;else{if(!Bf(t,i)&&(e.flags&128)===0)return fn=!1,OS(t,e,i);fn=(t.flags&131072)!==0}else fn=!1,ve&&(e.flags&1048576)!==0&&S0(e,mo,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Tr(e.elementType),e.type=t,typeof t=="function")qc(t)?(r=wr(t,r),e.tag=1,e=Im(null,e,t,r,i)):(e.tag=0,e=Uf(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===Y){e.tag=11,e=Dm(null,e,t,r,i);break t}else if(l===gt){e.tag=14,e=Um(null,e,t,r,i);break t}else if(l===lt){e.tag=10,e.type=t,e=Vm(null,e,i);break t}}throw e=Ot(t)||t,Error(s(306,e,""))}}return e;case 0:return Uf(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=wr(r,e.pendingProps),Im(t,e,r,l,i);case 3:t:{if(D(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,af(t,e),bo(e,r,null,i);var p=e.memoizedState;if(r=p.cache,Oa(e,un,r),r!==c.cache&&Qc(e,[un],i,!0),Mo(),r=p.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:p.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Bm(t,e,r,i);break t}else if(r!==l){l=ci(Error(s(424)),e),xo(l),e=Bm(t,e,r,i);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,je=mi(t.firstChild),_n=e,ve=!0,Na=null,hi=!0,i=L0(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling;else{if(vr(),r===l){e=ua(t,e,i);break t}pn(t,e,r,i)}e=e.child}return e;case 26:return fs(t,e),t===null?(i=pg(e.type,null,e.pendingProps,null))?e.memoizedState=i:ve||(e.stateNode=Wx(e.type,e.pendingProps,Yt.current,e)):e.memoizedState=pg(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return et(e),t===null&&ve&&(r=e.stateNode=cg(e.type,e.pendingProps,Yt.current),_n=e,hi=!0,l=je,ja(e.type)?(Od=l,je=mi(r.firstChild)):je=l),pn(t,e,e.pendingProps.children,i),fs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&ve&&((l=r=je)&&(r=Cy(r,e.type,e.pendingProps,hi),r!==null?(e.stateNode=r,_n=e,je=mi(r.firstChild),hi=!1,l=!0):l=!1),l||La(e)),et(e),l=e.type,c=e.pendingProps,p=t!==null?t.memoizedProps:null,r=c.children,Td(l,c)?r=null:p!==null&&Td(l,p)&&(e.flags|=32),e.memoizedState!==null&&(l=df(t,e,bS,null,null,i),ws._currentValue=l),fs(t,e),pn(t,e,r,i),e.child;case 6:return t===null&&ve&&((t=i=je)&&(i=wy(i,e.pendingProps,hi),i!==null?(e.stateNode=i,_n=e,je=null,t=!0):t=!1),t||La(e)),null;case 13:return Fm(t,e,i);case 4:return D(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Rr(e,null,r,i):pn(t,e,r,i),e.child;case 11:return Dm(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,fs(t,e),pn(t,e,r,i),e.child;case 8:return pn(t,e,e.pendingProps.children,i),e.child;case 12:return pn(t,e,e.pendingProps.children,i),e.child;case 10:return Vm(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Mr(e),l=bn(l),r=r(l),e.flags|=1,pn(t,e,r,i),e.child;case 14:return Um(t,e,e.type,e.pendingProps,i);case 15:return Nm(t,e,e.type,e.pendingProps,i);case 19:return If(t,e,i);case 31:return NS(t,e,i);case 22:return Lm(t,e,i,e.pendingProps);case 24:return Mr(e),r=bn(un),t===null?(l=tf(),l===null&&(l=Ze,c=Jc(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},nf(e),Oa(e,un,l)):((t.lanes&i)!==0&&(af(t,e),bo(e,null,null,i),Mo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Oa(e,un,r)):(r=c.cache,Oa(e,un,r),r!==l.cache&&Qc(e,[un],i,!0))),pn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:ve&&zl(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:fs(t,e),pn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function ca(t){t.flags|=4}function Ff(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?_g(e,r):_g(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Ex())t.flags|=8192;else throw Ar=Vl,ef}else t.flags&=-16777217}function qm(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!vg(e))if(Ex())t.flags|=8192;else throw Ar=Vl,ef}function ou(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?gl():536870912,t.lanes|=e,xs|=e)}function wo(t,e){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function Ke(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function zS(t,e,i){var r=e.pendingProps;switch(Wc(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(e),null;case 1:return Ke(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),sa(un),E(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(as(e)?ca(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,jc())),Ke(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(ca(e),c!==null?(Ke(e),qm(e,c)):(Ke(e),Ff(e,l,null,r,i))):c?c!==t.memoizedState?(ca(e),Ke(e),qm(e,c)):(Ke(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&ca(e),Ke(e),Ff(e,l,t,r,i)),null;case 27:if(mt(e),i=Yt.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ca(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Ke(e),e.subtreeFlags&=-33554433,null}t=It.current,as(e)?M0(e):(t=cg(l,r,i),e.stateNode=t,ca(e))}return Ke(e),e.subtreeFlags&=-33554433,null;case 5:if(mt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ca(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Ke(e),e.subtreeFlags&=-33554433,null}if(c=It.current,as(e))M0(e);else{var p=Ho(Yt.current);switch(c){case 1:c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=p.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?p.createElement("select",{is:r.is}):p.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?p.createElement(l,{is:r.is}):p.createElement(l)}}c[Tt]=e,c[Lt]=r;t:for(p=e.child;p!==null;){if(p.tag===5||p.tag===6)c.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break t;for(;p.sibling===null;){if(p.return===null||p.return===e)break t;p=p.return}p.sibling.return=p.return,p=p.sibling}e.stateNode=c;t:switch(Rn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ca(e)}}return Ke(e),e.subtreeFlags&=-33554433,Ff(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&ca(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=Yt.current,as(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=_n,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Tt]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||Xx(t.nodeValue,i)),t||La(e,!0)}else t=Ho(t).createTextNode(r),t[Tt]=e,e.stateNode=t}return Ke(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=as(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Tt]=e}else vr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ke(e),t=!1}else i=jc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(Qn(e),e):(Qn(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Ke(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=as(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Tt]=e}else vr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ke(e),l=!1}else l=jc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(Qn(e),e):(Qn(e),null)}return Qn(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),ou(e,e.updateQueue),Ke(e),null);case 4:return E(),t===null&&Sd(e.stateNode.containerInfo),e.flags|=67108864,Ke(e),null;case 10:return sa(e.type),Ke(e),null;case 19:if(cf(e),r=e.memoizedState,r===null)return Ke(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)wo(r,!1);else{if(en!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=kl(t),c!==null){for(e.flags|=128,wo(r,!1),t=c.updateQueue,e.updateQueue=t,ou(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)g0(i,t),i=i.sibling;return Eo(e,Tn.current&1|2),ve&&aa(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&B()>vu&&(e.flags|=128,l=!0,wo(r,!1),e.lanes=4194304)}else{if(!l)if(t=kl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,ou(e,t),wo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!ve)return Ke(e),null}else 2*B()-r.renderingStartTime>vu&&i!==536870912&&(e.flags|=128,l=!0,wo(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=B(),t.sibling=null,c=Tn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||ve?Eo(e,c):(i=c,$t(En,e),$t(Tn,i),Un===null&&(Un=e)),ve&&aa(e,r.treeForkCount),t}return Ke(e),null;case 22:case 23:return Qn(e),lf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(Ke(e),e.subtreeFlags&6&&(e.flags|=8192)):Ke(e),i=e.updateQueue,i!==null&&ou(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Qt(Er),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),sa(un),Ke(e),null;case 25:return null;case 30:return e.flags|=33554432,Ke(e),null}throw Error(s(156,e.tag))}function PS(t,e){switch(Wc(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return sa(un),E(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return mt(e),null;case 31:if(e.memoizedState!==null){if(Qn(e),e.alternate===null)throw Error(s(340));vr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Qn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));vr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return cf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return E(),null;case 10:return sa(e.type),null;case 22:case 23:return Qn(e),lf(),t!==null&&Qt(Er),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return sa(un),null;case 25:return null;default:return null}}function Ym(t,e){switch(Wc(e),e.tag){case 3:sa(un),E();break;case 26:case 27:case 5:mt(e);break;case 4:E();break;case 31:e.memoizedState!==null&&Qn(e);break;case 13:Qn(e);break;case 19:cf(e);break;case 10:sa(e.type);break;case 22:case 23:Qn(e),lf(),t!==null&&Qt(Er);break;case 24:sa(un)}}function Do(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,p=i.inst;r=c(),p.destroy=r}i=i.next}while(i!==l)}}catch(b){He(e,e.return,b)}}function Va(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var p=r.inst,b=p.destroy;if(b!==void 0){p.destroy=void 0,l=e;var N=i,k=b;try{k()}catch(it){He(l,N,it)}}}r=r.next}while(r!==c)}}catch(it){He(e,e.return,it)}}function km(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{z0(e,i)}catch(r){He(t,t.return,r)}}}function Wm(t,e,i){i.props=wr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){He(t,e,r)}}function zi(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=ea(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=tg(c)),r=l.ref;break;case 7:if(t.stateNode===null){var p=new ni(t);m(t.child,!1,Ay,p,void 0,void 0),t.stateNode=p}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(b){He(t,e,b)}}function An(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){He(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){He(t,e,l)}else i.current=null}function lu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)sg(t.stateNode,e[i])}function Zm(t){for(var e=t.return;e!==null&&(Gf(e)&&sg(t.stateNode,e.stateNode),!Hf(e));)e=e.return}function Uo(t){for(var e=t.return;e!==null&&(Gf(e)&&Ry(t.stateNode,e.stateNode),!Hf(e));)e=e.return}function Hf(t){return t.tag===5||t.tag===3||t.tag===27}function Gf(t){return t&&t.tag===7&&t.stateNode!==null}function Vf(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){He(t,t.return,l)}}function Xf(t,e,i){try{var r=t.stateNode;ly(r,t.type,i,e),r[Lt]=e}catch(l){He(t,t.return,l)}}function jm(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ja(t.type)||t.tag===4}function qf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||jm(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Yf(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Ni)),lu(t,r),me=!0;else if(l!==4&&(l===27&&(lu(t,r),r=null,ja(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(Yf(t,e,i,r),t=t.sibling;t!==null;)Yf(t,e,i,r),t=t.sibling}function uu(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),lu(t,r),me=!0;else if(l!==4&&(l===27&&(lu(t,r),r=null,ja(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(uu(t,e,i,r),t=t.sibling;t!==null;)uu(t,e,i,r),t=t.sibling}function Km(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Rn(e,r,i),e[Tt]=t,e[Lt]=i}catch(c){He(t,t.return,c)}}var cu=!1,Jn=null;function Qm(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(cu=!0)}var Pi=null;function Jm(){var t=Pi;return Pi=null,t}var Xn=0;function ds(t,e,i,r,l){return Xn=0,$m(t.child,e,i,r,l)}function $m(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(r!==null){var b=Cd(p);r.push(b),b.view&&(c=!0)}else c||Cd(p).view&&(c=!0);cu=!0,Jx(p,Xn===0?e:e+"_"+Xn,i),Xn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||$m(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Ii(t,e){for(;t!==null;)t.tag===5?$x(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Ii(t.child,e)),t=t.sibling}function fu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(fu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=na(e.default,e.share),e!=="none"&&(ds(t,i,e,null,!1)||Ii(t.child,!1))}t=t.sibling}}function kf(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ea(r,i),c=na(r.default,i.paired?r.share:r.enter);c!=="none"?ds(t,l,c,null,!1)?(fu(t),i.paired||e||Ss(t,r.onEnter)):Ii(t.child,!1):fu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)kf(t,e),t=t.sibling;else fu(t)}function Wf(t){if(Jn!==null&&Jn.size!==0){var e=Jn;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=na(i.default,i.share);if(c!=="none"&&(ds(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Ss(t,i.onShare)):Ii(t.child,!1)),e.delete(r),e.size===0)break}}}Wf(t)}t=t.sibling}}}function Zf(t){if(t.tag===30){var e=t.memoizedProps,i=ea(e,t.stateNode),r=Jn!==null?Jn.get(i):void 0,l=na(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(ds(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,Jn.delete(i),Ss(t,e.onShare)):Ss(t,e.onExit):Ii(t.child,!1)),Jn!==null&&Wf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Zf(t),t=t.sibling;else Jn!==null&&Wf(t)}function tx(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=ea(e,t.stateNode);e=na(e.default,e.update),t.flags&=-5,e!=="none"&&ds(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&tx(t);t=t.sibling}}function jf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Ii(t.child,!1))}jf(t)}t=t.sibling}}function du(t){if(t.tag===30)t.stateNode.paired=null,Ii(t.child,!1),jf(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)du(t),t=t.sibling;else jf(t)}function ex(t){for(t=t.child;t!==null;)t.tag===30?Ii(t.child,!1):(t.subtreeFlags&33554432)!==0&&ex(t),t=t.sibling}function Kf(t,e,i,r,l,c,p){for(var b=!1;e!==null;){if(e.tag===5){var N=e.stateNode;if(c!==null&&Xn<c.length){var k=c[Xn],it=Cd(N);(k.view||it.view)&&(b=!0);var ht;if(ht=(t.flags&4)===0)if(it.clip)ht=!0;else{ht=k.rect;var X=it.rect;ht=ht.y!==X.y||ht.x!==X.x||ht.height!==X.height||ht.width!==X.width}ht&&(t.flags|=4),it.abs?it=!k.abs:(k=k.rect,it=it.rect,it=k.height!==it.height||k.width!==it.width),it&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Jx(N,Xn===0?i:i+"_"+Xn,l),b&&(t.flags&4)!==0||(Pi===null&&(Pi=[]),Pi.push(N,Xn===0?r:r+"_"+Xn,e.memoizedProps)),Xn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&p?t.flags|=e.flags&32:Kf(t,e.child,i,r,l,c,p)&&(b=!0));e=e.sibling}return b}function nx(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ea(i,r),c=na(i.default,i.update),p;p=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;Xn=0,l=Kf(r,b,l,l,c,p,!1),(t.flags&4)!==0&&l&&Ss(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&nx(t);t=t.sibling}}var vn=!1,Pe=!1,Bi=!1,Qf=!1,ix=typeof WeakSet=="function"?WeakSet:Set,Sn=null,Fi=!1,No=!1,hu=!1,Jf=!1;function IS(t,e,i){if(t=t.containerInfo,bd=Ds,t=o0(t),Ic(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{r.nodeType,p.nodeType}catch{r=null;break t}var b=0,N=-1,k=-1,it=0,ht=0,X=t,tt=null;e:for(;;){for(var Dt;X!==r||c!==0&&X.nodeType!==3||(N=b+c),X!==p||l!==0&&X.nodeType!==3||(k=b+l),X.nodeType===3&&(b+=X.nodeValue.length),(Dt=X.firstChild)!==null;)tt=X,X=Dt;for(;;){if(X===t)break e;if(tt===r&&++it===c&&(N=b),tt===p&&++ht===l&&(k=b),(Dt=X.nextSibling)!==null)break;X=tt,tt=X.parentNode}X=Dt}r=N===-1||k===-1?null:{start:N,end:k}}else r=null}r=r||{start:0,end:0}}else r=null;for(Ed={focusedElem:t,selectionRange:r},Ds=!1,i=(i&335544064)===i,Sn=e,e=i?9270:1024;Sn!==null;){if(t=Sn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&Zf(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&Qm(t),pu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&Zf(r),pu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&Qm(t),pu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,Sn=r):(i&&tx(t),pu(i))}}Jn=null}function pu(t){for(;Sn!==null;){var e=Sn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var p=wr(e.type,l);i=c.getSnapshotBeforeUpdate(p,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(b){He(e,e.return,b)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Ud(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Ud(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ea(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=na(l.default,l.update),l!=="none"&&ds(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,Sn=r;break}Sn=e.return}}function ax(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Hi(t,i),r&4&&Do(5,i);break;case 1:if(Hi(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(p){He(i,i.return,p)}else{var l=wr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(p){He(i,i.return,p)}}r&64&&km(i),r&512&&zi(i,i.return);break;case 3:if(Hi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{z0(t,e)}catch(p){He(i,i.return,p)}}break;case 27:e===null&&r&4&&Km(i);case 26:case 5:Hi(t,i),e===null&&r&4&&Vf(i),r&512&&zi(i,i.return);break;case 12:Hi(t,i);break;case 31:Hi(t,i),r&4&&lx(t,i);break;case 13:Hi(t,i),r&4&&ux(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=jS.bind(null,i),Dy(t,i))));break;case 22:if(r=i.memoizedState!==null||vn,!r){var c=e!==null&&e.memoizedState!==null||Pe;e=vn,l=Pe,vn=r,(Pe=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),bi(t,i,r)):Hi(t,i),vn=e,Pe=l}break;case 30:Hi(t,i),r&512&&zi(i,i.return);break;case 7:r&512&&zi(i,i.return);default:Hi(t,i)}}function $f(t,e){for(t=t.child;t!==null;)rx(t,e),t=t.sibling}function rx(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,p=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(N){He(t,t.return,N)}td(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,me=!0}catch(N){He(t,t.return,N)}break;case 18:try{var b=t.stateNode;e?Qx(b,!0):Qx(t.stateNode,!1)}catch(N){He(t,t.return,N)}break;case 22:case 23:t.memoizedState===null&&$f(t,e);break;default:$f(t,e)}}function td(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:rx(i,r);break t;case 22:i.memoizedState===null&&td(i,r);break t;default:td(i,r)}}t=t.sibling}}function sx(t){var e=t.alternate;e!==null&&(t.alternate=null,sx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&We(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Je=null,qn=!1;function yi(t,e,i){for(i=i.child;i!==null;)ox(t,e,i),i=i.sibling}function ox(t,e,i){if(Qe&&typeof Qe.onCommitFiberUnmount=="function")try{Qe.onCommitFiberUnmount(Re,i)}catch{}switch(i.tag){case 26:Pe||An(i,e),yi(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Pe&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Pe||An(i,e),Uo(i);var r=Je,l=qn;ja(i.type)&&(Je=i.stateNode,qn=!1),yi(t,e,i),fg(i.stateNode,i.type,i.memoizedProps),Je=r,qn=l;break;case 5:Pe||An(i,e),Uo(i);case 6:if(i.tag===6&&Uo(i),r=Je,l=qn,Je=null,yi(t,e,i),Je=r,qn=l,Je!==null)if(qn)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(i.stateNode),me=!0}catch(c){He(i,e,c)}else try{Je.removeChild(i.stateNode),me=!0}catch(c){He(i,e,c)}break;case 18:Je!==null&&(qn?(t=Je,Kx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Us(t)):Kx(Je,i.stateNode));break;case 4:r=Je,l=qn,Je=i.stateNode.containerInfo,qn=!0,yi(t,e,i),Je=r,qn=l;break;case 0:case 11:case 14:case 15:Va(2,i,e),Pe||Va(4,i,e),yi(t,e,i);break;case 1:Pe||(An(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&Wm(i,e,r)),yi(t,e,i);break;case 21:yi(t,e,i);break;case 22:Pe=(r=Pe)||i.memoizedState!==null,yi(t,e,i),Pe=r;break;case 30:An(i,e),yi(t,e,i);break;case 7:Pe||An(i,e),yi(t,e,i);break;default:yi(t,e,i)}}function lx(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Us(t)}catch(i){He(e,e.return,i)}}}function ux(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Us(t)}catch(i){He(e,e.return,i)}}function BS(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new ix),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new ix),e;default:throw Error(s(435,t.tag))}}function mu(t,e){var i=BS(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=KS.bind(null,t,r);r.then(l,l)}})}function In(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],p=t,b=e,N=b;t:for(;N!==null;){switch(N.tag){case 27:if(ja(N.type)){Je=N.stateNode,qn=!1;break t}break;case 5:Je=N.stateNode,qn=!1;break t;case 3:case 4:Je=N.stateNode.containerInfo,qn=!0;break t}N=N.return}if(Je===null)throw Error(s(160));ox(p,b,c),Je=null,qn=!1,p=c.alternate,p!==null&&(p.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)cx(e,t,i),e=e.sibling}var Mi=null;function cx(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var p=r[c];p.ref.impl=p.nextImpl}In(e,t,i),Bn(t),l&4&&(Va(3,t,t.return),Do(3,t),Va(5,t,t.return));break;case 1:In(e,t,i),Bn(t),l&512&&(Pe||r===null||An(r,r.return)),l&64&&vn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Mi,In(e,t,i),Bn(t),l&512&&(Pe||r===null||An(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(vn)t.stateNode=Wx(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Ce]||r[Tt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Rn(r,e,i),r[Tt]=t,Ue(r),e=r;break t;case"link":if(c=gg("link","href",l).get(e+(i.href||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(p,1);break e}}r=l.createElement(e),Rn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=gg("meta","content",l).get(e+(i.content||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(p,1);break e}}r=l.createElement(e),Rn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Tt]=t,Ue(r),e=r}t.stateNode=e}else vn||Bd(c,t.type,t.stateNode);else t.stateNode=xg(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Pe||e.parentNode.removeChild(e)):l.count--,i===null?vn||Bd(c,t.type,t.stateNode):xg(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Xf(t,t.memoizedProps,r.memoizedProps);break;case 27:In(e,t,i),Bn(t),l&512&&(Pe||r===null||An(r,r.return)),r!==null&&l&4&&Xf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Bi,Bi=!1,In(e,t,i),Bi=c,Bn(t),l&512&&(Pe||r===null||An(r,r.return)),t.flags&32){e=t.stateNode;try{Zr(e,""),me=!0}catch(it){He(t,t.return,it)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,Xf(t,e,r!==null?r.memoizedProps:e)),l&1024&&(Qf=!0);break;case 6:if(In(e,t,i),Bn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,me=!0}catch(it){He(t,t.return,it)}}break;case 3:if(me=!1,Du=null,c=Mi,Mi=Go(e.containerInfo),In(e,t,i),Mi=c,Bn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Us(e.containerInfo)}catch(it){He(t,t.return,it)}Qf&&(Qf=!1,fx(t)),me=!1;break;case 4:l=Bi,Bi=vn,r=Up(),c=Mi,Mi=Go(t.stateNode.containerInfo),In(e,t,i),Bn(t),Mi=c,me&&No&&(hu=!0),me=r,Bi=l;break;case 12:In(e,t,i),Bn(t);break;case 31:In(e,t,i),Bn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,mu(t,e)));break;case 13:In(e,t,i),Bn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(_u=B()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,mu(t,e)));break;case 22:c=t.memoizedState!==null,p=r!==null&&r.memoizedState!==null;var b=vn,N=Pe,k=Bi;vn=b||c,Bi=k||c,Pe=N||p,In(e,t,i),Pe=N,Bi=k,vn=b,Bn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||p||vn||Pe||(e=p||Pe,i=vn,r=Pe,vn=c||vn,Pe=e,Xa(t,2),vn=i,Pe=r),!c&&Bi||$f(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,mu(t,i))));break;case 19:In(e,t,i),Bn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,mu(t,e)));break;case 30:l&512&&(Pe||r===null||An(r,r.return)),l=Up(),c=No,p=(i&335544064)===i,b=t.memoizedProps,No=p&&na(b.default,b.update)!=="none",In(e,t,i),Bn(t),p&&r!==null&&me&&(t.flags|=4),No=c,me=l;break;case 21:break;case 7:l&512&&(Pe||r===null||An(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:In(e,t,i),Bn(t)}}function Bn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(jm(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Gf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(Hf(l))break;l=l.return}var p=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var b=i.stateNode,N=qf(t);uu(t,N,b,p);break;case 5:var k=i.stateNode;i.flags&32&&(Zr(k,""),i.flags&=-33);var it=qf(t);uu(t,it,k,p);break;case 3:case 4:var ht=i.stateNode.containerInfo,X=qf(t);Yf(t,X,ht,p);break;default:throw Error(s(161))}}catch(tt){He(t,t.return,tt)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function fx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;fx(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Ds=!0,e.reset(),Ds=!1),t=t.sibling}}function hs(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)dx(e,t),e=e.sibling;else nx(e)}function dx(t,e){var i=t.alternate;if(i===null)kf(t,!1);else switch(t.tag){case 3:if(Jf=Fi=!1,Jm(),hs(e,t),!Fi&&!hu){if(t=Pi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];$x(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Jf=!0}Pi=null;break;case 5:hs(e,t);break;case 4:r=Fi,Fi=!1,hs(e,t),Fi&&(hu=!0),Fi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?kf(t,!1):hs(e,t));break;case 30:r=Fi,l=Jm(),Fi=!1,hs(e,t),Fi&&(t.flags|=4);var c=t.memoizedProps,p=t.stateNode;e=ea(c,p),p=ea(i.memoizedProps,p);var b=na(c.default,c.update);b==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Xn=0,e=Kf(t,i,e,p,b,c,!0),Xn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Ss(t,t.memoizedProps.onUpdate),Pi=l):l!==null&&(l.push.apply(l,Pi),Pi=l),Fi=(t.flags&32)!==0?!0:r;break;default:hs(e,t)}}function Hi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ax(t,e.alternate,e),e=e.sibling}function Xa(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Va(4,i,i.return),Xa(i,r);break;case 1:An(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&Wm(i,i.return,l),Xa(i,r);break;case 27:(r&2)!==0&&fg(i.stateNode,i.type,i.memoizedProps);case 5:An(i,i.return),i.tag!==5&&i.tag!==27||Uo(i),Xa(i,r);break;case 6:Uo(i);break;case 26:An(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Pe||l.parentNode.removeChild(l),Xa(i,r);break;case 22:i.memoizedState===null&&Xa(i,r);break;case 30:An(i,i.return),Xa(i,r);break;case 7:An(i,i.return);default:Xa(i,r)}t=t.sibling}}function bi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,p=c.flags,b=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:bi(l,c,i),Do(4,c);break;case 1:if(bi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(it){He(r,r.return,it)}if(r=c,l=r.updateQueue,l!==null){var N=r.stateNode;try{var k=l.shared.hiddenCallbacks;if(k!==null)for(l.shared.hiddenCallbacks=null,l=0;l<k.length;l++)O0(k[l],N)}catch(it){He(r,r.return,it)}}b&&p&64&&km(c),zi(c,c.return);break;case 27:(i&2)!==0&&Km(c);case 5:c.tag!==5&&c.tag!==27||Zm(c),bi(l,c,i),b&&r===null&&p&4&&Vf(c),zi(c,c.return);break;case 6:Zm(c);break;case 26:N=c.stateNode,c.memoizedState!==null||N===null||vn||Bd(Go(N.ownerDocument),c.type,N),bi(l,c,i),b&&r===null&&p&4&&Vf(c),zi(c,c.return);break;case 12:bi(l,c,i);break;case 31:bi(l,c,i),b&&p&4&&lx(l,c);break;case 13:bi(l,c,i),b&&p&4&&ux(l,c);break;case 22:c.memoizedState===null&&bi(l,c,i),zi(c,c.return);break;case 30:bi(l,c,i),zi(c,c.return);break;case 7:zi(c,c.return);default:bi(l,c,i)}e=e.sibling}}function ed(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&go(i))}function nd(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&go(t))}function pi(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)hx(t,e,i,r),e=e.sibling;else l&&ex(e)}function hx(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&du(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:pi(t,e,i,r),c&2048&&Do(9,e);break;case 1:pi(t,e,i,r);break;case 3:pi(t,e,i,r),l&&Jf&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&go(c)));break;case 12:if(c&2048){pi(t,e,i,r),c=e.stateNode;try{var p=e.memoizedProps,b=p.id,N=p.onPostCommit;typeof N=="function"&&N(b,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(k){He(e,e.return,k)}}else pi(t,e,i,r);break;case 31:pi(t,e,i,r);break;case 13:pi(t,e,i,r);break;case 23:break;case 22:p=e.stateNode,b=e.alternate,e.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&du(b),p._visibility&2?pi(t,e,i,r):Lo(t,e)):(l&&b!==null&&b.memoizedState!==null&&du(e),p._visibility&2?pi(t,e,i,r):(p._visibility|=2,ps(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&ed(b,e);break;case 24:pi(t,e,i,r),c&2048&&nd(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Ii(c.child,!0),Ii(e.child,!0))),pi(t,e,i,r);break;default:pi(t,e,i,r)}}function ps(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,p=e,b=i,N=r,k=p.flags;switch(p.tag){case 0:case 11:case 15:ps(c,p,b,N,l),Do(8,p);break;case 23:break;case 22:var it=p.stateNode;p.memoizedState!==null?it._visibility&2?ps(c,p,b,N,l):Lo(c,p):(it._visibility|=2,ps(c,p,b,N,l)),l&&k&2048&&ed(p.alternate,p);break;case 24:ps(c,p,b,N,l),l&&k&2048&&nd(p.alternate,p);break;default:ps(c,p,b,N,l)}e=e.sibling}}function Lo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Lo(i,r),l&2048&&ed(r.alternate,r);break;case 24:Lo(i,r),l&2048&&nd(r.alternate,r);break;default:Lo(i,r)}e=e.sibling}}var Dr=8192;function Ur(t,e,i){if(t.subtreeFlags&Dr)for(t=t.child;t!==null;)px(t,e,i),t=t.sibling}function px(t,e,i){switch(t.tag){case 26:Ur(t,e,i),t.flags&Dr&&(t.memoizedState!==null?qy(i,Mi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&yg(i,t)));break;case 5:Ur(t,e,i),t.flags&Dr&&(t=t.stateNode,(e&335544128)===e&&yg(i,t));break;case 3:case 4:var r=Mi;Mi=Go(t.stateNode.containerInfo),Ur(t,e,i),Mi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Dr,Dr=16777216,Ur(t,e,i),Dr=r):Ur(t,e,i));break;case 30:if((t.flags&Dr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,Jn===null&&(Jn=new Map),Jn.set(r,l)}Ur(t,e,i);break;default:Ur(t,e,i)}}function mx(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Oo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];Sn=r,gx(r,t)}mx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)xx(t),t=t.sibling}function xx(t){switch(t.tag){case 0:case 11:case 15:Oo(t),t.flags&2048&&Va(9,t,t.return);break;case 3:Oo(t);break;case 12:Oo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,xu(t)):Oo(t);break;default:Oo(t)}}function xu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];Sn=r,gx(r,t)}mx(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Va(8,e,e.return),xu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,xu(e));break;default:xu(e)}t=t.sibling}}function gx(t,e){for(;Sn!==null;){var i=Sn;switch(i.tag){case 0:case 11:case 15:Va(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:go(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,Sn=r;else t:for(i=t;Sn!==null;){r=Sn;var l=r.sibling,c=r.return;if(sx(r),r===i){Sn=null;break t}if(l!==null){l.return=c,Sn=l;break t}Sn=c}}}var FS={getCacheForType:function(t){var e=bn(un),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return bn(un).controller.signal}},HS=typeof WeakMap=="function"?WeakMap:Map,ze=0,Ze=null,Se=null,be=0,Fe=0,$n=null,qa=!1,ms=!1,id=!1,fa=0,en=0,Ya=0,Nr=0,gu=0,ti=0,xs=0,zo=null,Yn=null,ad=!1,_u=0,_x=0,vu=1/0,Su=null,ka=null,$e=0,Ei=null,Lr=null,Gi=0,rd=0,sd=null,vx=null,gs=null,_s=null,vs=null,Po=0,yu=null;function ei(){return(ze&2)!==0&&be!==0?be&-be:Mt.T!==null?xd():ot()}function Sx(){if(ti===0)if((be&536870912)===0||ve){var t=fr;fr<<=1,(fr&3932160)===0&&(fr=262144),ti=t}else ti=536870912;return t=En.current,t!==null&&(t.flags|=32),ti}function Ss(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=tg(ea(t.memoizedProps,i))),_s===null&&(_s=[]),_s.push(e.bind(null,r))}}function kn(t,e,i){(t===Ze&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)&&(ys(t,0),Wa(t,be,ti,!1)),pr(t,i),((ze&2)===0||t!==Ze)&&(t===Ze&&((ze&2)===0&&(Nr|=i),en===4&&Wa(t,be,ti,!1)),Vi(t))}function yx(t,e,i){if((ze&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Ui(t,e),l=r?XS(t,e):ld(t,e,!0),c=r;do{if(l===0){ms&&!r&&Wa(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!GS(i)){l=ld(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var p=0;else p=t.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){e=p;t:{var b=t;l=zo;var N=b.current.memoizedState.isDehydrated;if(N&&(ys(b,p).flags|=256),p=ld(b,p,!1),p!==2&&p!==6){if(id&&!N){b.errorRecoveryDisabledLanes|=c,Nr|=c,l=4;break t}c=Yn,Yn=l,c!==null&&(Yn===null?Yn=c:Yn.push.apply(Yn,c))}l=p}if(c=!1,l!==2)continue}}if(l===1){ys(t,0),Wa(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Wa(r,e,ti,!qa);break t;case 2:Yn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=_u+300-B(),10<l)){if(Wa(r,e,ti,!qa),hr(r,0,!0)!==0)break t;Gi=e,r.timeoutHandle=Rd(Mx.bind(null,r,i,Yn,Su,ad,e,ti,Nr,xs,qa,c,"Throttled",-0,0),l);break t}Mx(r,i,Yn,Su,ad,e,ti,Nr,xs,qa,c,null,-0,0)}}break}while(!0);Vi(t)}function Mx(t,e,i,r,l,c,p,b,N,k,it,ht,X,tt){t.timeoutHandle=-1;var Dt=e.subtreeFlags,Xt=(c&335544064)===c;if(ht=null,(Xt||Dt&8192||(Dt&16785408)===16785408)&&(ht={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ni},Jn=null,px(e,c,ht),Xt&&(Dt=ht,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=qo.bind(Dt),Xt.finished.then(Dt,Dt))),Dt=(c&62914560)===c?_u-B():(c&4194048)===c?_x-B():0,Dt=Yy(ht,Dt),Dt!==null)){Gi=c,t.cancelPendingCommit=Dt(Dx.bind(null,t,e,c,i,r,l,p,b,N,k,it,ht,null,X,tt)),Wa(t,c,p,!k);return}Dx(t,e,c,i,r,l,p,b,N,k,it,ht)}function GS(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!Kn(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Wa(t,e,i,r){e=no(t,e),e&=~gu,e&=~Nr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-On(l),p=1<<c;r[c]=-1,l&=~p}i!==0&&_l(t,i,e)}function Mu(){return(ze&6)===0?(Io(0),!1):!0}function od(){if(Se!==null){if(Fe===0)var t=Se.return;else t=Se,ra=Sr=null,mf(t),os=null,So=0,t=Se;for(;t!==null;)Ym(t.alternate,t),t=t.return;Se=null}}function ys(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,fy(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Gi=0,od(),Ze=t,Se=i=ia(t.current,null),be=e,Fe=0,$n=null,qa=!1,ms=Ui(t,e),id=!1,xs=ti=gu=Nr=Ya=en=0,Yn=zo=null,ad=!1,fa=no(t,e),Dl(),i}function bx(t,e){fe=null,Mt.H=eu,e===ss||e===Gl?(e=D0(),Fe=3):e===ef?(e=D0(),Fe=4):Fe=e===Df?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,$n=e,Se===null&&(en=1,nu(t,ci(e,t.current)))}function Ex(){var t=En.current;return t===null?!0:(be&4194048)===be?Un===null:(be&62914560)===be||(be&536870912)!==0?t===Un:!1}function Tx(){var t=Mt.H;return Mt.H=eu,t===null?eu:t}function Ax(){var t=Mt.A;return Mt.A=FS,t}function bu(){en=4,qa||(be&4194048)!==be&&En.current!==null||(ms=!0),(Ya&134217727)===0&&(Nr&134217727)===0||Ze===null||Wa(Ze,be,ti,!1)}function ld(t,e,i){var r=ze;ze|=2;var l=Tx(),c=Ax();(Ze!==t||be!==e)&&(Su=null,ys(t,e)),e=!1;var p=en;t:do try{if(Fe!==0&&Se!==null){var b=Se,N=$n;switch(Fe){case 8:od(),p=6;break t;case 3:case 2:case 9:case 6:En.current===null&&(e=!0);var k=Fe;if(Fe=0,$n=null,Ms(t,b,N,k),i&&ms){p=0;break t}break;default:k=Fe,Fe=0,$n=null,Ms(t,b,N,k)}}VS(),p=en;break}catch(it){bx(t,it)}while(!0);return e&&t.shellSuspendCounter++,ra=Sr=null,ze=r,Mt.H=l,Mt.A=c,Se===null&&(Ze=null,be=0,Dl()),p}function VS(){for(;Se!==null;)Rx(Se)}function XS(t,e){var i=ze;ze|=2;var r=Tx(),l=Ax();Ze!==t||be!==e?(Su=null,vu=B()+500,ys(t,e)):ms=Ui(t,e);t:do try{if(Fe!==0&&Se!==null){e=Se;var c=$n;e:switch(Fe){case 1:Fe=0,$n=null,Ms(t,e,c,1);break;case 2:case 9:if(C0(c)){Fe=0,$n=null,Cx(e);break}e=function(){Fe!==2&&Fe!==9||Ze!==t||(Fe=7),Vi(t)},c.then(e,e);break t;case 3:Fe=7;break t;case 4:Fe=5;break t;case 7:C0(c)?(Fe=0,$n=null,Cx(e)):(Fe=0,$n=null,Ms(t,e,c,7));break;case 5:var p=null;switch(Se.tag){case 26:p=Se.memoizedState;case 5:case 27:var b=Se;if(p?vg(p):b.stateNode.complete){Fe=0,$n=null;var N=b.sibling;if(N!==null)Se=N;else{var k=b.return;k!==null?(Se=k,Eu(k)):Se=null}break e}}Fe=0,$n=null,Ms(t,e,c,5);break;case 6:Fe=0,$n=null,Ms(t,e,c,6);break;case 8:od(),en=6;break t;default:throw Error(s(462))}}qS();break}catch(it){bx(t,it)}while(!0);return ra=Sr=null,Mt.H=r,Mt.A=l,ze=i,Se!==null?0:(Ze=null,be=0,Dl(),en)}function qS(){for(;Se!==null&&!Bt();)Rx(Se)}function Rx(t){var e=Xm(t.alternate,t,fa);t.memoizedProps=t.pendingProps,e===null?Eu(t):Se=e}function Cx(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=Pm(i,e,e.pendingProps,e.type,void 0,be);break;case 11:e=Pm(i,e,e.pendingProps,e.type.render,e.ref,be);break;case 5:mf(e);var r=e;r===_n&&(ve?(Pl(r),r.tag===5&&r.stateNode!=null&&(je=r.stateNode)):(Pl(r),ve=!0));default:Ym(i,e),e=Se=g0(e,fa),e=Xm(i,e,fa)}t.memoizedProps=t.pendingProps,e===null?Eu(t):Se=e}function Ms(t,e,i,r){ra=Sr=null,mf(e),os=null,So=0;var l=e.return;try{if(US(t,l,e,i,be)){en=1,nu(t,ci(i,t.current)),Se=null;return}}catch(c){if(l!==null)throw Se=l,c;en=1,nu(t,ci(i,t.current)),Se=null;return}e.flags&32768?(ve||r===1?t=!0:ms||(be&536870912)!==0?t=!1:(qa=t=!0,(r===2||r===9||r===3||r===6)&&(r=En.current,r!==null&&r.tag===13&&(r.flags|=16384))),wx(e,t)):Eu(e)}function Eu(t){var e=t;do{if((e.flags&32768)!==0){wx(e,qa);return}t=e.return;var i=zS(e.alternate,e,fa);if(i!==null){Se=i;return}if(e=e.sibling,e!==null){Se=e;return}Se=e=t}while(e!==null);en===0&&(en=5)}function wx(t,e){do{var i=PS(t.alternate,t);if(i!==null){i.flags&=32767,Se=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){Se=t;return}Se=t=i}while(t!==null);en=6,Se=null}function Dx(t,e,i,r,l,c,p,b,N,k,it,ht){t.cancelPendingCommit=null;do Tu();while($e!==0);if((ze&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===Ze&&(Se=Ze=null,be=0),Lr=e,Ei=t,Gi=i,sd=l,vx=r,YS(t,e,i,p,b,N,ht)}}function YS(t,e,i,r,l,c,p){var b=e.lanes|e.childLanes;if(rd=b,b|=Vc,vc(t,i,b,r,l,c),_s=null,(i&335544064)===i?(vs=vS(t),r=10262):(vs=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,QS(bt,function(){return dd(),null})):(t.callbackNode=null,t.callbackPriority=0),cu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null,l=Ht.p,Ht.p=2,c=ze,ze|=4;try{IS(t,e,i)}finally{ze=c,Ht.p=l,Mt.T=r}}$e=1,cu?gs=gy(p,t.containerInfo,vs,ud,cd,WS,fd,dd,kS):(ud(),cd(),fd())}function kS(t){if($e!==0){var e=Ei.onRecoverableError;e(t,{componentStack:null})}}function WS(){$e===3&&($e=0,dx(Lr,Ei),$e=4)}function ud(){if($e===1){$e=0;var t=Ei,e=Lr,i=Gi,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null;var l=Ht.p;Ht.p=2;var c=ze;ze|=4;try{No=hu=!1,cx(e,t,i),i=Ed;var p=o0(t.containerInfo),b=i.focusedElem,N=i.selectionRange;if(p!==b&&b&&b.ownerDocument&&s0(b.ownerDocument.documentElement,b)){if(N!==null&&Ic(b)){var k=N.start,it=N.end;if(it===void 0&&(it=k),"selectionStart"in b)b.selectionStart=k,b.selectionEnd=Math.min(it,b.value.length);else{var ht=b.ownerDocument||document,X=ht&&ht.defaultView||window;if(X.getSelection){var tt=X.getSelection(),Dt=b.textContent.length,Xt=Math.min(N.start,Dt),de=N.end===void 0?Xt:Math.min(N.end,Dt);!tt.extend&&Xt>de&&(p=de,de=Xt,Xt=p);var q=r0(b,Xt),H=r0(b,de);if(q&&H&&(tt.rangeCount!==1||tt.anchorNode!==q.node||tt.anchorOffset!==q.offset||tt.focusNode!==H.node||tt.focusOffset!==H.offset)){var Q=ht.createRange();Q.setStart(q.node,q.offset),tt.removeAllRanges(),Xt>de?(tt.addRange(Q),tt.extend(H.node,H.offset)):(Q.setEnd(H.node,H.offset),tt.addRange(Q))}}}}for(ht=[],tt=b;tt=tt.parentNode;)tt.nodeType===1&&ht.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<ht.length;b++){var dt=ht[b];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Ds=!!bd,Ed=bd=null}finally{ze=c,Ht.p=l,Mt.T=r}}t.current=e,$e=2}}function cd(){if($e===2){$e=0;var t=Ei,e=Lr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Mt.T,Mt.T=null;var r=Ht.p;Ht.p=2;var l=ze;ze|=4;try{ax(t,e.alternate,e)}finally{ze=l,Ht.p=r,Mt.T=i}}$e=3}}function fd(){if($e===4||$e===3){$e=0;var t=gs;gs=null,re();var e=Ei,i=Lr,r=Gi,l=vx,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?$e=5:($e=0,Lr=Ei=null,Ux(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(ka=null),at(r),i=i.stateNode,Qe&&typeof Qe.onCommitFiberRoot=="function")try{Qe.onCommitFiberRoot(Re,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Mt.T,c=Ht.p,Ht.p=2,Mt.T=null;try{for(var p=e.onRecoverableError,b=0;b<l.length;b++){var N=l[b];p(N.value,{componentStack:N.stack})}}finally{Mt.T=i,Ht.p=c}}if(l=_s,p=vs,vs=null,l!==null&&(_s=null,p===null&&(p=[]),t!==null))for(N=0;N<l.length;N++)i=(0,l[N])(p),i!==void 0&&t.finished.finally(i);(Gi&3)!==0&&Tu(),Vi(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===yu?Po++:(Po=0,yu=e):(Po=0,yu=null),Io(0)}}function Ux(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,go(e)))}function Tu(){return gs!==null&&(gs.skipTransition(),gs=null),ud(),cd(),fd(),dd()}function dd(){if($e!==5)return!1;var t=Ei,e=rd;rd=0;var i=at(Gi),r=Mt.T,l=Ht.p;try{Ht.p=32>i?32:i,Mt.T=null,i=sd,sd=null;var c=Ei,p=Gi;if($e=0,Lr=Ei=null,Gi=0,(ze&6)!==0)throw Error(s(331));var b=ze;if(ze|=4,xx(c.current),hx(c,c.current,p,i),ze=b,Io(0,!1),Qe&&typeof Qe.onPostCommitFiberRoot=="function")try{Qe.onPostCommitFiberRoot(Re,c)}catch{}return!0}finally{Ht.p=l,Mt.T=r,Ux(t,e)}}function Nx(t,e,i){e=ci(i,e),e=wf(t.stateNode,e,2),t=Ba(t,e,2),t!==null&&(pr(t,2),Vi(t))}function He(t,e,i){if(t.tag===3)Nx(t,t,i);else for(;e!==null;){if(e.tag===3){Nx(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ka===null||!ka.has(r))){t=ci(i,t),i=Cm(2),r=Ba(e,i,2),r!==null&&(wm(i,r,e,t),pr(r,2),Vi(r));break}}e=e.return}}function hd(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new HS;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(id=!0,l.add(i),t=ZS.bind(null,t,e,i),e.then(t,t))}function ZS(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Ze===t&&(be&i)===i&&((en===4||en===3&&(be&62914560)===be&&300>B()-_u)&&(ze&2)===0?ys(t,0):gu|=i,xs===be&&(xs=0)),Vi(t)}function Lx(t,e){e===0&&(e=gl()),t=gr(t,e),t!==null&&(pr(t,e),Vi(t))}function jS(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),Lx(t,i)}function KS(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),Lx(t,i)}function QS(t,e){return te(t,e)}var bs=null,Es=null,pd=!1,Au=!1,md=!1,Za=0;function Vi(t){t!==Es&&t.next===null&&(Es===null?bs=Es=t:Es=Es.next=t),Au=!0,pd||(pd=!0,$S())}function Io(t,e){if(!md&&Au){md=!0;do for(var i=!1,r=bs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var p=r.suspendedLanes,b=r.pingedLanes;c=(1<<31-On(42|t)+1)-1,c&=l&~(p&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,Ix(r,c))}else c=be,c=hr(r,r===Ze?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ui(r,c)||(i=!0,Ix(r,c));r=r.next}while(i);md=!1}}function JS(){Ox()}function Ox(){Au=pd=!1;var t=0;Za!==0&&cy()&&(t=Za);for(var e=B(),i=null,r=bs;r!==null;){var l=r.next,c=zx(r,e);c===0?(r.next=null,i===null?bs=l:i.next=l,l===null&&(Es=i)):(i=r,(t!==0||(c&3)!==0)&&(Au=!0)),r=l}$e!==0&&$e!==5||Io(t),Za!==0&&(Za=0)}function zx(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var p=31-On(c),b=1<<p,N=l[p];N===-1?((b&i)===0||(b&r)!==0)&&(l[p]=xl(b,e)):N<=e&&(t.expiredLanes|=b),c&=~b}if(e=Ze,i=be,i=hr(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Jt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Ui(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&Jt(r),at(i)){case 2:case 8:i=wt;break;case 32:i=bt;break;case 268435456:i=Vt;break;default:i=bt}return r=Px.bind(null,t),i=te(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&Jt(r),t.callbackPriority=2,t.callbackNode=null,2}function Px(t,e){if($e!==0&&$e!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Tu()&&t.callbackNode!==i)return null;var r=be;return r=hr(t,t===Ze?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(yx(t,r,e),zx(t,B()),t.callbackNode!=null&&t.callbackNode===i?Px.bind(null,t):null)}function Ix(t,e){if(Tu())return null;yx(t,e,!0)}function $S(){dy(function(){(ze&6)!==0?te(Ct,JS):Ox()})}function xd(){if(Za===0){var t=br;t===0&&(t=Ra,Ra<<=1,(Ra&261888)===0&&(Ra=256)),Za=t}return Za}function Bx(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ml(t)}function ty(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=Bx((l[Lt]||null).action),p=r.submitter;p&&(e=(e=p[Lt]||null)?Bx(e.formAction):p.getAttribute("formAction"),e!==null&&(c=e,p=null));var b=new Al("action","action",null,r,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Za!==0){var N=new FormData(l,p);Ef(i,{pending:!0,data:N,method:l.method,action:c},null,N)}}else typeof c=="function"&&(b.preventDefault(),N=new FormData(l,p),Ef(i,{pending:!0,data:N,method:l.method,action:c},c,N))},currentTarget:l}]})}}for(var gd=0;gd<Gc.length;gd++){var _d=Gc[gd],ey=_d.toLowerCase(),ny=_d[0].toUpperCase()+_d.slice(1);Si(ey,"on"+ny)}Si(c0,"onAnimationEnd"),Si(f0,"onAnimationIteration"),Si(d0,"onAnimationStart"),Si("dblclick","onDoubleClick"),Si("focusin","onFocus"),Si("focusout","onBlur"),Si(fS,"onTransitionRun"),Si(dS,"onTransitionStart"),Si(hS,"onTransitionCancel"),Si(h0,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),Oe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Oe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Oe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Oe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Oe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Oe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Bo));function Fx(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var p=r.length-1;0<=p;p--){var b=r[p],N=b.instance,k=b.currentTarget;if(b=b.listener,N!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=k;try{c(l)}catch(it){wl(it)}l.currentTarget=null,c=N}else for(p=0;p<r.length;p++){if(b=r[p],N=b.instance,k=b.currentTarget,b=b.listener,N!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=k;try{c(l)}catch(it){wl(it)}l.currentTarget=null,c=N}}}}function ye(t,e){var i=e[ee];i===void 0&&(i=e[ee]=new Set);var r=t+"__bubble";i.has(r)||(Hx(e,t,2,!1),i.add(r))}function vd(t,e,i){var r=0;e&&(r|=4),Hx(i,t,r,e)}var Ru="_reactListening"+Math.random().toString(36).slice(2);function Sd(t){if(!t[Ru]){t[Ru]=!0,Dn.forEach(function(i){i!=="selectionchange"&&(iy.has(i)||vd(i,!1,t),vd(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ru]||(e[Ru]=!0,vd("selectionchange",!1,e))}}function Hx(t,e,i,r){switch(wg(e)){case 2:var l=jy;break;case 8:l=Ky;break;default:l=Hd}i=l.bind(null,e,i,t),l=void 0,!Rc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function yd(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var p=r.tag;if(p===3||p===4){var b=r.stateNode.containerInfo;if(b===l)break;if(p===4)for(p=r.return;p!==null;){var N=p.tag;if((N===3||N===4)&&p.stateNode.containerInfo===l)return;p=p.return}for(;b!==null;){if(p=Te(b),p===null)return;if(N=p.tag,N===5||N===6||N===26||N===27){r=c=p;continue t}b=b.parentNode}}r=r.return}Hp(function(){var k=c,it=Tc(i),ht=[];t:{var X=p0.get(t);if(X!==void 0){var tt=Al,Dt=t;switch(t){case"keypress":if(El(i)===0)break t;case"keydown":case"keyup":tt=Gv;break;case"focusin":Dt="focus",tt=Uc;break;case"focusout":Dt="blur",tt=Uc;break;case"beforeblur":case"afterblur":tt=Uc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=Xp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=wv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=kv;break;case c0:case f0:case d0:tt=Nv;break;case h0:tt=Zv;break;case"scroll":case"scrollend":tt=Rv;break;case"wheel":tt=Kv;break;case"copy":case"cut":case"paste":tt=Ov;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=Yp;break;case"submit":tt=qv;break;case"toggle":case"beforetoggle":tt=Jv}var Xt=(e&4)!==0,de=!Xt&&(t==="scroll"||t==="scrollend"),q=Xt?X!==null?X+"Capture":null:X;Xt=[];for(var H=k,Q;H!==null;){var dt=H;if(Q=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||Q===null||q===null||(dt=ro(H,q),dt!=null&&Xt.push(Fo(H,dt,Q))),de)break;H=H.return}0<Xt.length&&(X=new tt(X,Dt,null,i,it),ht.push({event:X,listeners:Xt}))}}if((e&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",tt&&i!==Ec&&(Dt=i.relatedTarget||i.fromElement)&&(Te(Dt)||Dt[Pt]))break t;(X||tt)&&(Dt=it.window===it?it:(tt=it.ownerDocument)?tt.defaultView||tt.parentWindow:window,X?(tt=i.relatedTarget||i.toElement,X=k,tt=tt?Te(tt):null,tt!==null&&(de=f(tt),Xt=tt.tag,tt!==de||Xt!==5&&Xt!==27&&Xt!==6)&&(tt=null)):(X=null,tt=k),X!==tt&&(Xt=Xp,dt="onMouseLeave",q="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=Yp,dt="onPointerLeave",q="onPointerEnter",H="pointer"),de=X==null?Dt:Be(X),Q=tt==null?Dt:Be(tt),Dt=new Xt(dt,H+"leave",X,i,it),Dt.target=de,Dt.relatedTarget=Q,dt=null,Te(it)===k&&(Xt=new Xt(q,H+"enter",tt,i,it),Xt.target=Q,Xt.relatedTarget=de,dt=Xt),de=dt,Xt=X&&tt?U(X,tt,ay):null,X!==null&&Gx(ht,Dt,X,Xt,!1),tt!==null&&de!==null&&Gx(ht,de,tt,Xt,!0)))}t:{if(X=k?Be(k):window,tt=X.nodeName&&X.nodeName.toLowerCase(),tt==="select"||tt==="input"&&X.type==="file")var Ft=$p;else if(Qp(X))if(t0)Ft=lS;else{Ft=sS;var Ee=rS}else tt=X.nodeName,!tt||tt.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?k&&bc(k.elementType)&&(Ft=$p):Ft=oS;if(Ft&&(Ft=Ft(t,k))){Jp(ht,Ft,i,it);break t}Ee&&Ee(t,X,k)}switch(Ee=k?Be(k):window,t){case"focusin":(Qp(Ee)||Ee.contentEditable==="true")&&(Jr=Ee,Bc=k,po=null);break;case"focusout":po=Bc=Jr=null;break;case"mousedown":Fc=!0;break;case"contextmenu":case"mouseup":case"dragend":Fc=!1,l0(ht,i,it);break;case"selectionchange":if(cS)break;case"keydown":case"keyup":l0(ht,i,it)}var Zt;if(Lc)t:{switch(t){case"compositionstart":var ne="onCompositionStart";break t;case"compositionend":ne="onCompositionEnd";break t;case"compositionupdate":ne="onCompositionUpdate";break t}ne=void 0}else Qr?jp(t,i)&&(ne="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ne="onCompositionStart");ne&&(kp&&i.locale!=="ko"&&(Qr||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&Qr&&(Zt=Gp()):(wa=it,Cc="value"in wa?wa.value:wa.textContent,Qr=!0)),Ee=Cu(k,ne),0<Ee.length&&(ne=new qp(ne,t,null,i,it),ht.push({event:ne,listeners:Ee}),Zt?ne.data=Zt:(Zt=Kp(i),Zt!==null&&(ne.data=Zt)))),(Zt=tS?eS(t,i):nS(t,i))&&(ne=Cu(k,"onBeforeInput"),0<ne.length&&(Ee=new qp("onBeforeInput","beforeinput",null,i,it),ht.push({event:Ee,listeners:ne}),Ee.data=Zt)),ty(ht,t,k,i,it)}Fx(ht,e)})}function Fo(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Cu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=ro(t,i),l!=null&&r.unshift(Fo(t,l,c)),l=ro(t,e),l!=null&&r.push(Fo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function ay(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Gx(t,e,i,r,l){for(var c=e._reactName,p=[];i!==null&&i!==r;){var b=i,N=b.alternate,k=b.stateNode;if(b=b.tag,N!==null&&N===r)break;b!==5&&b!==26&&b!==27||k===null||(N=k,l?(k=ro(i,c),k!=null&&p.unshift(Fo(i,k,N))):l||(k=ro(i,c),k!=null&&p.push(Fo(i,k,N)))),i=i.return}p.length!==0&&t.push({event:e,listeners:p})}var ry=/\r\n?/g,sy=/\u0000|\uFFFD/g;function Vx(t){return(typeof t=="string"?t:""+t).replace(ry,`
`).replace(sy,"")}function Xx(t,e){return e=Vx(e),Vx(t)===e}function Ge(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||Zr(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&Zr(t,""+r);else return;break;case"className":yl(t,"class",r);break;case"tabIndex":yl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":yl(t,i,r);break;case"style":Bp(t,r,c);return;case"data":if(e!=="object"){yl(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Ml(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Ge(t,e,"name",l.name,l,null),Ge(t,e,"formEncType",l.formEncType,l,null),Ge(t,e,"formMethod",l.formMethod,l,null),Ge(t,e,"formTarget",l.formTarget,l,null)):(Ge(t,e,"encType",l.encType,l,null),Ge(t,e,"method",l.method,l,null),Ge(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Ml(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Ni);return;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=Ml(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":ye("beforetoggle",t),ye("toggle",t),Sl(t,"popover",r);break;case"xlinkActuate":$i(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":$i(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":$i(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":$i(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":$i(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":$i(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":$i(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":$i(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":$i(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Sl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=Tv.get(i)||i,Sl(t,i,r);else return}me=!0}function Md(t,e,i,r,l,c){switch(i){case"style":Bp(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")Zr(t,r);else if(typeof r=="number"||typeof r=="bigint")Zr(t,""+r);else return;break;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ni);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ca.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Lt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}me=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):Sl(t,i,r)}return}me=!0}function Rn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var p=i[c];if(p!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ge(t,e,c,p,i,null)}}l&&Ge(t,e,"srcSet",i.srcSet,i,null),r&&Ge(t,e,"src",i.src,i,null);return;case"input":ye("invalid",t);var b=c=p=l=null,N=null,k=null;for(r in i)if(i.hasOwnProperty(r)){var it=i[r];if(it!=null)switch(r){case"name":l=it;break;case"type":p=it;break;case"checked":N=it;break;case"defaultChecked":k=it;break;case"value":c=it;break;case"defaultValue":b=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,e));break;default:Ge(t,e,r,it,i,null)}}Op(t,c,b,N,k,p,l,!1);return;case"select":ye("invalid",t),r=p=c=null;for(l in i)if(i.hasOwnProperty(l)&&(b=i[l],b!=null))switch(l){case"value":c=b;break;case"defaultValue":p=b;break;case"multiple":r=b;default:Ge(t,e,l,b,i,null)}e=c,i=p,t.multiple=!!r,e!=null?Wr(t,!!r,e,!1):i!=null&&Wr(t,!!r,i,!0);return;case"textarea":ye("invalid",t),c=l=r=null;for(p in i)if(i.hasOwnProperty(p)&&(b=i[p],b!=null))switch(p){case"value":r=b;break;case"defaultValue":l=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Ge(t,e,p,b,i,null)}Pp(t,r,l,c);return;case"option":for(N in i)i.hasOwnProperty(N)&&(r=i[N],r!=null)&&(N==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Ge(t,e,N,r,i,null));return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(r=0;r<Bo.length;r++)ye(Bo[r],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(k in i)if(i.hasOwnProperty(k)&&(r=i[k],r!=null))switch(k){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ge(t,e,k,r,i,null)}return;default:if(bc(e)){for(it in i)i.hasOwnProperty(it)&&(r=i[it],r!==void 0&&Md(t,e,it,r,i,void 0));return}}for(b in i)i.hasOwnProperty(b)&&(r=i[b],r!=null&&Ge(t,e,b,r,i,null))}var oy={};function ly(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,p=null,b=null,N=null,k=null,it=null;for(tt in i){var ht=i[tt];if(i.hasOwnProperty(tt)&&ht!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":N=ht;default:r.hasOwnProperty(tt)||Ge(t,e,tt,null,r,ht)}}for(var X in r){var tt=r[X];if(ht=i[X],r.hasOwnProperty(X)&&(tt!=null||ht!=null))switch(X){case"type":tt!==ht&&(me=!0),c=tt;break;case"name":tt!==ht&&(me=!0),l=tt;break;case"checked":tt!==ht&&(me=!0),k=tt;break;case"defaultChecked":tt!==ht&&(me=!0),it=tt;break;case"value":tt!==ht&&(me=!0),p=tt;break;case"defaultValue":tt!==ht&&(me=!0),b=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,e));break;default:tt!==ht&&Ge(t,e,X,tt,r,ht)}}yc(t,p,b,N,k,it,c,l);return;case"select":tt=p=b=X=null;for(c in i)if(N=i[c],i.hasOwnProperty(c)&&N!=null)switch(c){case"value":break;case"multiple":tt=N;default:r.hasOwnProperty(c)||Ge(t,e,c,null,r,N)}for(l in r)if(c=r[l],N=i[l],r.hasOwnProperty(l)&&(c!=null||N!=null))switch(l){case"value":c!==N&&(me=!0),X=c;break;case"defaultValue":c!==N&&(me=!0),b=c;break;case"multiple":c!==N&&(me=!0),p=c;default:c!==N&&Ge(t,e,l,c,r,N)}e=b,i=p,r=tt,X!=null?Wr(t,!!i,X,!1):!!r!=!!i&&(e!=null?Wr(t,!!i,e,!0):Wr(t,!!i,i?[]:"",!1));return;case"textarea":tt=X=null;for(b in i)if(l=i[b],i.hasOwnProperty(b)&&l!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ge(t,e,b,null,r,l)}for(p in r)if(l=r[p],c=i[p],r.hasOwnProperty(p)&&(l!=null||c!=null))switch(p){case"value":l!==c&&(me=!0),X=l;break;case"defaultValue":l!==c&&(me=!0),tt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ge(t,e,p,l,r,c)}zp(t,X,tt);return;case"option":for(var Dt in i)X=i[Dt],i.hasOwnProperty(Dt)&&X!=null&&!r.hasOwnProperty(Dt)&&(Dt==="selected"?t.selected=!1:Ge(t,e,Dt,null,r,X));for(N in r)X=r[N],tt=i[N],r.hasOwnProperty(N)&&X!==tt&&(X!=null||tt!=null)&&(N==="selected"?(X!==tt&&(me=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol"):Ge(t,e,N,X,r,tt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in i)X=i[Xt],i.hasOwnProperty(Xt)&&X!=null&&!r.hasOwnProperty(Xt)&&Ge(t,e,Xt,null,r,X);for(k in r)if(X=r[k],tt=i[k],r.hasOwnProperty(k)&&X!==tt&&(X!=null||tt!=null))switch(k){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(s(137,e));break;default:Ge(t,e,k,X,r,tt)}return;default:if(bc(e)){for(var de in i)X=i[de],i.hasOwnProperty(de)&&X!==void 0&&!r.hasOwnProperty(de)&&Md(t,e,de,void 0,r,X);for(it in r)X=r[it],tt=i[it],!r.hasOwnProperty(it)||X===tt||X===void 0&&tt===void 0||Md(t,e,it,X,r,tt);return}}for(var q in i)X=i[q],i.hasOwnProperty(q)&&X!=null&&!r.hasOwnProperty(q)&&Ge(t,e,q,null,r,X);for(ht in r)X=r[ht],tt=i[ht],!r.hasOwnProperty(ht)||X===tt||X==null&&tt==null||Ge(t,e,ht,X,r,tt)}function qx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function uy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,p=l.initiatorType,b=l.duration;if(c&&b&&qx(p)){for(p=0,b=l.responseEnd,r+=1;r<i.length;r++){var N=i[r],k=N.startTime;if(k>b)break;var it=N.transferSize,ht=N.initiatorType;it&&qx(ht)&&(N=N.responseEnd,p+=it*(N<b?1:(b-k)/(N-k)))}if(--r,e+=8*(c+p)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var bd=null,Ed=null;function Ho(t){return t.nodeType===9?t:t.ownerDocument}function Yx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function kx(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Wx(t,e,i,r){return i=Ho(i).createElement(t),i[Tt]=r,i[Lt]=e,Rn(i,t,e),Ue(i),i}function Td(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ad=null;function cy(){var t=window.event;return t&&t.type==="popstate"?t===Ad?!1:(Ad=t,!0):(Ad=null,!1)}var Rd=typeof setTimeout=="function"?setTimeout:void 0,fy=typeof clearTimeout=="function"?clearTimeout:void 0,Zx=typeof Promise=="function"?Promise:void 0,jx=typeof requestAnimationFrame=="function"?requestAnimationFrame:Rd,dy=typeof queueMicrotask=="function"?queueMicrotask:typeof Zx<"u"?function(t){return Zx.resolve(null).then(t).catch(hy)}:Rd;function hy(t){setTimeout(function(){throw t})}function ja(t){return t==="head"}function Kx(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Us(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")zd(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,zd(i);for(var c=i.firstChild;c;){var p=c.nextSibling,b=c.nodeName;c[Ce]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=p}}else i==="body"&&zd(t.ownerDocument.body);i=l}while(i);Us(e)}function Qx(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function Jx(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function $x(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function py(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Cd(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return py(e,i,t)}function my(t){return t.documentElement.clientHeight}function xy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function gy(t,e,i,r,l,c,p,b,N){var k=e.nodeType===9?e:e.ownerDocument;try{var it=k.startViewTransition({update:function(){var X=k.defaultView,tt=X.navigation&&X.navigation.transition,Dt=k.fonts.status;r();var Xt=[];if(Dt==="loaded"&&(my(k),k.fonts.status==="loading"&&Xt.push(k.fonts.ready)),Dt=Xt.length,t!==null)for(var de=t.suspenseyImages,q=0,H=0;H<de.length;H++){var Q=de[H];if(!Q.complete){var dt=Q.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<X.innerHeight&&dt.left<X.innerWidth){if(q+=Sg(Q),q>Uu){Xt.length=Dt;break}Q=new Promise(xy.bind(Q)),Xt.push(Q)}}}if(0<Xt.length)return X=Promise.race([Promise.all(Xt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(l,l),(tt?Promise.allSettled([tt.finished,X]):X).then(c,c);if(l(),tt)return tt.finished.then(c,c);c()},types:i});k.__reactViewTransition=it;var ht=[];return it.ready.then(function(){for(var X=k.documentElement.getAnimations({subtree:!0}),tt=0;tt<X.length;tt++){var Dt=X[tt],Xt=Dt.effect,de=Xt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){ht.push(Dt),Dt=Xt.getKeyframes();for(var q=de=void 0,H=!0,Q=0;Q<Dt.length;Q++){var dt=Dt[Q],Ft=dt.width;if(de===void 0)de=Ft;else if(de!==Ft){H=!1;break}if(Ft=dt.height,q===void 0)q=Ft;else if(q!==Ft){H=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}H&&de!==void 0&&q!==void 0&&(Xt.setKeyframes(Dt),H=getComputedStyle(Xt.target,Xt.pseudoElement),H.width!==de||H.height!==q)&&(H=Dt[0],H.width=de,H.height=q,H=Dt[Dt.length-1],H.width=de,H.height=q,Xt.setKeyframes(Dt))}}p()},function(X){k.__reactViewTransition===it&&(k.__reactViewTransition=null);try{typeof X=="object"&&X!==null&&X.name==="InvalidStateError"&&(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null),X!==null&&N(X)}finally{r(),l(),p()}}),it.finished.finally(function(){for(var X=0;X<ht.length;X++)ht[X].cancel();k.__reactViewTransition===it&&(k.__reactViewTransition=null),b()}),it}catch{return r(),l(),p(),null}}function Or(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Or.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:O({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Or.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Or.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function tg(t){return{name:t,group:new Or("group",t),imagePair:new Or("image-pair",t),old:new Or("old",t),new:new Or("new",t)}}function ni(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ni.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(ng(c,t,e,i)===-1){var p=this,b=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(b=function(N){p.removeEventListener(t,e,i),typeof e=="function"?e.call(this,N):e.handleEvent(N)}),r!==null&&(l=p.removeEventListener.bind(p,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Ts(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:b,cleanup:l}),m(this._fragmentFiber.child,!1,_y,t,b,r)}this._eventListeners=c}};function _y(t,e,i,r){return y(t).addEventListener(e,i,r),!1}ni.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=ng(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Ts(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,vy,t,i,l),r.splice(e,1),c!==null&&c()}};function vy(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function Ts(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function eg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function ng(t,e,i,r){if(t.length===0)return-1;r=eg(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&eg(c.optionsOrUseCapture)===r)return l}return-1}ni.prototype.dispatchEvent=function(t){var e=v(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Ts(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Ts(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ni.prototype.focus=function(t){m(this._fragmentFiber.child,!0,ig,t,void 0,void 0)};function ig(t,e){return t.tag===6?!1:(t=y(t),Uy(t,e))}ni.prototype.focusLast=function(t){var e=[];m(this._fragmentFiber.child,!0,wd,e,void 0,void 0);for(var i=e.length-1;0<=i&&!ig(e[i],t);i--);};function wd(t,e){return e.push(t),!1}ni.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=y(t),t=Ho(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,Sy,t,void 0,void 0))};function Sy(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ni.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,yy,t,void 0,void 0)};function yy(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}ni.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),m(this._fragmentFiber.child,!1,My,t,void 0,void 0);for(var i=e=0;i<Ti.length;i++){var r=Ti[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ti[e++]=r}Ti.length=e}};function My(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Ti=[],Dd=!1;function by(t,e,i){Ti.push({fragmentInstance:t,observer:e,instance:i}),Dd||(Dd=!0,Ny(function(){Dd=!1;var r=Ti;Ti=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ni.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,Ey,t,void 0,void 0),t};function Ey(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}ni.prototype.getRootNode=function(t){var e=v(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},ni.prototype.compareDocumentPosition=function(t){var e=v(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];m(this._fragmentFiber.child,!1,wd,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=T(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var p=e.compareDocumentPosition(t),b=l.compareDocumentPosition(t),N=p&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&c&&p&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||N||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:p,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ty(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ty(t,e,i,r,l){var c=Te(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=v(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=U(i,c,V),e===null?e=!1:(m(e,!0,L,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=U(r,c,V),e===null?e=!1:(m(e,!0,P,c,r),c=S,z=S=null,e=c!==null)),e):!1}function ag(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ni.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];m(this._fragmentFiber.child,!1,wd,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=T(this._fragmentFiber);if(r=i?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),ag(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),ag(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function Ay(t,e){return t=y(t),rg(t,e),!1}function rg(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function sg(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Ts(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var p=0,b=0;b<Ti.length;b++){var N=Ti[b];(N.fragmentInstance!==e||N.observer!==c||N.instance!==t)&&(Ti[p++]=N)}Ti.length=p,c.observe(t)}),rg(t,e))}function Ry(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Ts(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?by(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Ud(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Ud(i),We(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function Cy(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ce])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=mi(t.nextSibling),t===null)break}return null}function wy(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=mi(t.nextSibling),t===null))return null;return t}function og(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=mi(t.nextSibling),t===null))return null;return t}function Nd(t){return t.data==="$?"||t.data==="$~"}function Ld(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Dy(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function mi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Od=null;function lg(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return mi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function ug(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Uy(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Ny(t){jx(function(){jx(function(e){return t(e)})})}function cg(t,e,i){switch(e=Ho(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function fg(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ge(t,e,r,null,oy,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ni&&(t.onclick=null),We(t)}function zd(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);We(t)}var xi=new Map,dg=new Set;function Go(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var da=Ht.d;Ht.d={f:Ly,r:Oy,D:zy,C:Py,L:Iy,m:By,X:Hy,S:Fy,M:Gy};function Ly(){var t=da.f(),e=Mu();return t||e}function Oy(t){var e=Wt(t);e!==null&&e.tag===5&&e.type==="form"?pm(e):da.r(t)}var As=typeof document>"u"?null:document;function hg(t,e,i){var r=As;if(r&&typeof e=="string"&&e){var l=li(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),dg.has(l)||(dg.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Rn(e,"link",t),Ue(e),r.head.appendChild(e)))}}function zy(t){da.D(t),hg("dns-prefetch",t,null)}function Py(t,e){da.C(t,e),hg("preconnect",t,e)}function Iy(t,e,i){da.L(t,e,i);var r=As;if(r&&t&&e){var l='link[rel="preload"][as="'+li(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+li(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+li(i.imageSizes)+'"]')):l+='[href="'+li(t)+'"]';var c=l;switch(e){case"style":c=Rs(t);break;case"script":c=Cs(t)}if(!(xi.has(c)||(t=O({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),xi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(Vo(c))||e==="script"&&r.querySelector(Xo(c))))){var p=r.createElement("link");Rn(p,"link",t),e==="style"&&(p[ke]=!0,p.onload=p.onerror=function(){Ji(p)}),Ue(p),r.head.appendChild(p)}}}function By(t,e){da.m(t,e);var i=As;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+li(r)+'"][href="'+li(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Cs(t)}if(!xi.has(c)&&(t=O({rel:"modulepreload",href:t},e),xi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Xo(c)))return}r=i.createElement("link"),Rn(r,"link",t),Ue(r),i.head.appendChild(r)}}}function Fy(t,e,i){da.S(t,e,i);var r=As;if(r&&t){var l=_e(r).hoistableStyles,c=Rs(t);e=e||"default";var p=l.get(c);if(!p){var b={loading:0,preload:null};if(p=r.querySelector(Vo(c)))b.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":e},i),(i=xi.get(c))&&Pd(t,i);var N=p=r.createElement("link");Ue(N),Rn(N,"link",t),N._p=new Promise(function(k,it){N.onload=k,N.onerror=it}),N.addEventListener("load",function(){b.loading|=1}),N.addEventListener("error",function(){b.loading|=2}),b.loading|=4,wu(p,e,r)}p={type:"stylesheet",instance:p,count:1,state:b},l.set(c,p)}}}function Hy(t,e){da.X(t,e);var i=As;if(i&&t){var r=_e(i).hoistableScripts,l=Cs(t),c=r.get(l);c||(c=i.querySelector(Xo(l)),c||(t=O({src:t,async:!0},e),(e=xi.get(l))&&Id(t,e),c=i.createElement("script"),Ue(c),Rn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Gy(t,e){da.M(t,e);var i=As;if(i&&t){var r=_e(i).hoistableScripts,l=Cs(t),c=r.get(l);c||(c=i.querySelector(Xo(l)),c||(t=O({src:t,async:!0,type:"module"},e),(e=xi.get(l))&&Id(t,e),c=i.createElement("script"),Ue(c),Rn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function pg(t,e,i,r){var l=(l=Yt.current)?Go(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Rs(i.href),e=_e(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Rs(i.href);var c=_e(l).hoistableStyles,p=c.get(t);if(p||(l=l.ownerDocument||l,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,p),(c=l.querySelector(Vo(t)))?c._p||(p.instance=c,p.state.loading=5):(c=xi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},xi.set(t,c)),Vy(l,t,c,p.state))),e&&r===null)throw Error(s(528,""));return p}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Cs(i),e=_e(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Rs(t){return'href="'+li(t)+'"'}function Vo(t){return'link[rel="stylesheet"]['+t+"]"}function mg(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function Vy(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[ke]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[ke]=!0,e.onload=e.onerror=Ji.bind(null,e),Rn(e,"link",i),Ue(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Cs(t){return'[src="'+li(t)+'"]'}function Xo(t){return"script[async]"+t}function xg(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+li(i.href)+'"]');if(r)return e.instance=r,Ue(r),r;var l=O({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ue(r),Rn(r,"style",l),wu(r,i.precedence,t),e.instance=r;case"stylesheet":l=Rs(i.href);var c=t.querySelector(Vo(l));if(c)return e.state.loading|=4,e.instance=c,Ue(c),c;r=mg(i),(l=xi.get(l))&&Pd(r,l),c=(t.ownerDocument||t).createElement("link"),Ue(c);var p=c;return p._p=new Promise(function(b,N){p.onload=b,p.onerror=N}),Rn(c,"link",r),e.state.loading|=4,wu(c,i.precedence,t),e.instance=c;case"script":return c=Cs(i.src),(l=t.querySelector(Xo(c)))?(e.instance=l,Ue(l),l):(r=i,(l=xi.get(c))&&(r=O({},i),Id(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ue(l),Rn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,wu(r,i.precedence,t));return e.instance}function wu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,p=0;p<r.length;p++){var b=r[p];if(b.dataset.precedence===e)c=b;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Pd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Id(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Du=null;function gg(t,e,i){if(Du===null){var r=new Map,l=Du=new Map;l.set(i,r)}else l=Du,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[Ce]||c[Tt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var p=c.getAttribute(e)||"";p=t+p;var b=r.get(p);b?b.push(c):r.set(p,[c])}}return r}function Bd(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function Xy(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function _g(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function vg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Sg(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function yg(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=Sg(e),t.suspenseyImages.push(e)),t=ky.bind(t),e.decode().then(t,t))}function qy(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Rs(r.href),c=e.querySelector(Vo(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=qo.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,Ue(c);return}c=e.ownerDocument||e,r=mg(r),(l=xi.get(l))&&Pd(r,l),c=c.createElement("link"),Ue(c);var p=c;p._p=new Promise(function(b,N){p.onload=b,p.onerror=N}),Rn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=qo.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Uu=0;function Yy(t,e){return t.stylesheets&&t.count===0&&Lu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Lu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Uu===0&&(Uu=62500*uy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Lu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Uu?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Mg(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Lu(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function qo(){this.count--,Mg(this)}function ky(){this.imgCount--,Mg(this)}var Nu=null;function Lu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Nu=new Map,e.forEach(Wy,t),Nu=null,qo.call(t))}function Wy(t,e){if(!(e.state.loading&4)){var i=Nu.get(t);if(i)var r=i.get(null);else{i=new Map,Nu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var p=l[c];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(i.set(p.dataset.precedence,p),r=p)}r&&i.set(null,r)}l=e.instance,p=l.getAttribute("data-precedence"),c=i.get(p)||r,c===r&&i.set(null,l),i.set(p,l),this.count++,r=qo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var ws={$$typeof:lt,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function Zy(t,e,i,r,l,c,p,b,N){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=io(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=io(0),this.hiddenUpdates=io(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=N,this.transitionTypes=null,this.incompleteTransitions=new Map}function bg(t,e,i,r,l,c,p,b,N,k,it,ht){return t=new Zy(t,e,i,p,N,k,it,ht,b),e=1,c===!0&&(e|=24),c=Vn(3,null,null,e),t.current=c,c.stateNode=t,e=Jc(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},nf(c),t}function Eg(t){return t?(t=es,t):es}function Tg(t,e,i,r,l,c){l=Eg(l),r.context===null?r.context=l:r.pendingContext=l,r=Ia(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Ba(t,r,e),i!==null&&(kn(i,t,e),yo(i,t,e))}function Ag(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Fd(t,e){Ag(t,e),(t=t.alternate)&&Ag(t,e)}function Rg(t){if(t.tag===13||t.tag===31){var e=gr(t,67108864);e!==null&&kn(e,t,67108864),Fd(t,67108864)}}function Cg(t){if(t.tag===13||t.tag===31){var e=ei();e=Z(e);var i=gr(t,e);i!==null&&kn(i,t,e),Fd(t,e)}}var Ds=!0;function jy(t,e,i,r){var l=Mt.T;Mt.T=null;var c=Ht.p;try{Ht.p=2,Hd(t,e,i,r)}finally{Ht.p=c,Mt.T=l}}function Ky(t,e,i,r){var l=Mt.T;Mt.T=null;var c=Ht.p;try{Ht.p=8,Hd(t,e,i,r)}finally{Ht.p=c,Mt.T=l}}function Hd(t,e,i,r){if(Ds){var l=Gd(r);if(l===null)yd(t,e,r,Ou,i),Dg(t,r);else if(Jy(l,t,e,i,r))r.stopPropagation();else if(Dg(t,r),e&4&&-1<Qy.indexOf(t)){for(;l!==null;){var c=Wt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var p=oi(c.pendingLanes);if(p!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;p;){var N=1<<31-On(p);b.entanglements[1]|=N,p&=~N}Vi(c),(ze&6)===0&&(vu=B()+500,Io(0))}}break;case 31:case 13:b=gr(c,2),b!==null&&kn(b,c,2),Mu(),Fd(c,2)}if(c=Gd(r),c===null&&yd(t,e,r,Ou,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else yd(t,e,r,null,i)}}function Gd(t){return t=Tc(t),Vd(t)}var Ou=null;function Vd(t){if(Ou=null,t=Te(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=d(e),t!==null)return t;t=null}else if(i===31){if(t=h(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Ou=t,null}function wg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Nt()){case Ct:return 2;case wt:return 8;case bt:case xt:return 32;case Vt:return 268435456;default:return 32}default:return 32}}var Xd=!1,Ka=null,Qa=null,Ja=null,Yo=new Map,ko=new Map,$a=[],Qy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Dg(t,e){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":Yo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ko.delete(e.pointerId)}}function Wo(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=Wt(e),e!==null&&Rg(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function Jy(t,e,i,r,l){switch(e){case"focusin":return Ka=Wo(Ka,t,e,i,r,l),!0;case"dragenter":return Qa=Wo(Qa,t,e,i,r,l),!0;case"mouseover":return Ja=Wo(Ja,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return Yo.set(c,Wo(Yo.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,ko.set(c,Wo(ko.get(c)||null,t,e,i,r,l)),!0}return!1}function Ug(t){var e=Te(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=d(i),e!==null){t.blockedOn=e,j(t.priority,function(){Cg(i)});return}}else if(e===31){if(e=h(i),e!==null){t.blockedOn=e,j(t.priority,function(){Cg(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function zu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Gd(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Ec=r,i.target.dispatchEvent(r),Ec=null}else return e=Wt(i),e!==null&&Rg(e),t.blockedOn=i,!1;e.shift()}return!0}function Ng(t,e,i){zu(t)&&i.delete(e)}function $y(){Xd=!1,Ka!==null&&zu(Ka)&&(Ka=null),Qa!==null&&zu(Qa)&&(Qa=null),Ja!==null&&zu(Ja)&&(Ja=null),Yo.forEach(Ng),ko.forEach(Ng)}function Pu(t,e){t.blockedOn===e&&(t.blockedOn=null,Xd||(Xd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,$y)))}var Iu=null;function Lg(t){Iu!==t&&(Iu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Iu===t&&(Iu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(Vd(r||i)===null)continue;break}var c=Wt(i);c!==null&&(t.splice(e,3),e-=3,Ef(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Us(t){function e(N){return Pu(N,t)}Ka!==null&&Pu(Ka,t),Qa!==null&&Pu(Qa,t),Ja!==null&&Pu(Ja,t),Yo.forEach(e),ko.forEach(e);for(var i=0;i<$a.length;i++){var r=$a[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<$a.length&&(i=$a[0],i.blockedOn===null);)Ug(i),i.blockedOn===null&&$a.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],p=l[Lt]||null;if(typeof c=="function")p||Lg(i);else if(p){var b=null;if(c&&c.hasAttribute("formAction")){if(l=c,p=c[Lt]||null)b=p.formAction;else if(Vd(l)!==null)continue}else b=p.action;typeof b=="function"?i[r+1]=b:(i.splice(r,3),r-=3),Lg(i)}}}function Og(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(p){return l=p})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function qd(t){this._internalRoot=t}Bu.prototype.render=qd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=ei();Tg(i,r,t,e,null,null)},Bu.prototype.unmount=qd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Tg(t.current,2,null,t,null,null),Mu(),e[Pt]=null}};function Bu(t){this._internalRoot=t}Bu.prototype.unstable_scheduleHydration=function(t){if(t){var e=ot();t={blockedOn:null,target:t,priority:e};for(var i=0;i<$a.length&&e!==0&&e<$a[i].priority;i++);$a.splice(i,0,t),i===0&&Ug(t)}};var zg=n.version;if(zg!=="19.3.1")throw Error(s(527,zg,"19.3.1"));Ht.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=x(e),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var tM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Fu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Fu.isDisabled&&Fu.supportsFiber)try{Re=Fu.inject(tM),Qe=Fu}catch{}}return Zo.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Em,c=Tm,p=Am;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(p=e.onRecoverableError)),e=bg(t,1,!1,null,null,i,r,null,l,c,p,Og),t[Pt]=e.current,Sd(t),new qd(e)},Zo.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Em,p=Tm,b=Am,N=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(p=i.onCaughtError),i.onRecoverableError!==void 0&&(b=i.onRecoverableError),i.formState!==void 0&&(N=i.formState)),e=bg(t,1,!0,e,i??null,r,l,N,c,p,b,Og),e.context=Eg(null),i=e.current,r=ei(),r=Z(r),l=Ia(r),l.callback=null,Ba(i,l,r),i=r,e.current.lanes=i,pr(e,i),Vi(e),t[Pt]=e.current,Sd(t),new Bu(e)},Zo.version="19.3.1",Zo}var Xg;function lM(){if(Xg)return kd.exports;Xg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),kd.exports=oM(),kd.exports}var uM=lM(),Kd={exports:{}},jo={};var qg;function cM(){if(qg)return jo;qg=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return jo.Fragment=n,jo.jsx=a,jo.jsxs=a,jo}var Yg;function fM(){return Yg||(Yg=1,Kd.exports=cM()),Kd.exports}var Xi=fM();const _p="181",dM=0,kg=1,hM=2,q_=1,Y_=2,va=3,cr=0,Zn=1,Sa=2,ba=0,ks=1,Wg=2,Zg=3,jg=4,pM=5,Vr=100,mM=101,xM=102,gM=103,_M=104,vM=200,SM=201,yM=202,MM=203,Ch=204,wh=205,bM=206,EM=207,TM=208,AM=209,RM=210,CM=211,wM=212,DM=213,UM=214,Dh=0,Uh=1,Nh=2,Zs=3,Lh=4,Oh=5,zh=6,Ph=7,k_=0,NM=1,LM=2,ur=0,OM=1,zM=2,PM=3,IM=4,BM=5,FM=6,HM=7,W_=300,js=301,Ks=302,Ih=303,Bh=304,xc=306,Fh=1e3,ya=1001,Hh=1002,si=1003,GM=1004,Hu=1005,vi=1006,Qd=1007,qr=1008,Zi=1009,Z_=1010,j_=1011,il=1012,vp=1013,Yr=1014,Ma=1015,$s=1016,Sp=1017,yp=1018,al=1020,K_=35902,Q_=35899,J_=1021,$_=1022,Di=1023,rl=1026,sl=1027,tv=1028,Mp=1029,bp=1030,Ep=1031,Tp=1033,lc=33776,uc=33777,cc=33778,fc=33779,Gh=35840,Vh=35841,Xh=35842,qh=35843,Yh=36196,kh=37492,Wh=37496,Zh=37808,jh=37809,Kh=37810,Qh=37811,Jh=37812,$h=37813,tp=37814,ep=37815,np=37816,ip=37817,ap=37818,rp=37819,sp=37820,op=37821,lp=36492,up=36494,cp=36495,fp=36283,dp=36284,hp=36285,pp=36286,VM=3200,XM=3201,ev=0,qM=1,or="",ri="srgb",Qs="srgb-linear",hc="linear",qe="srgb",Ns=7680,Kg=519,YM=512,kM=513,WM=514,nv=515,ZM=516,jM=517,KM=518,QM=519,Qg=35044,Jg="300 es",Yi=2e3,pc=2001;function iv(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function mc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function JM(){const o=mc("canvas");return o.style.display="block",o}const $g={};function t_(...o){const n="THREE."+o.shift();console.log(n,...o)}function he(...o){const n="THREE."+o.shift();console.warn(n,...o)}function sn(...o){const n="THREE."+o.shift();console.error(n,...o)}function ol(...o){const n=o.join(" ");n in $g||($g[n]=!0,he(...o))}function $M(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}class to{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,n);n.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jd=Math.PI/180,mp=180/Math.PI;function ll(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Nn[o&255]+Nn[o>>8&255]+Nn[o>>16&255]+Nn[o>>24&255]+"-"+Nn[n&255]+Nn[n>>8&255]+"-"+Nn[n>>16&15|64]+Nn[n>>24&255]+"-"+Nn[a&63|128]+Nn[a>>8&255]+"-"+Nn[a>>16&255]+Nn[a>>24&255]+Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]).toLowerCase()}function Ae(o,n,a){return Math.max(n,Math.min(a,o))}function t3(o,n){return(o%n+n)%n}function $d(o,n,a){return(1-a)*o+a*n}function Ko(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Wn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Le{constructor(n=0,a=0){Le.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Ae(this.x,n.x,a.x),this.y=Ae(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Ae(this.x,n,a),this.y=Ae(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Ae(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,d=this.y-n.y;return this.x=f*s-d*u+n.x,this.y=f*u+d*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ul{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,d,h){let g=s[u+0],x=s[u+1],_=s[u+2],m=s[u+3],v=f[d+0],M=f[d+1],T=f[d+2],C=f[d+3];if(h<=0){n[a+0]=g,n[a+1]=x,n[a+2]=_,n[a+3]=m;return}if(h>=1){n[a+0]=v,n[a+1]=M,n[a+2]=T,n[a+3]=C;return}if(m!==C||g!==v||x!==M||_!==T){let y=g*v+x*M+_*T+m*C;y<0&&(v=-v,M=-M,T=-T,C=-C,y=-y);let S=1-h;if(y<.9995){const z=Math.acos(y),L=Math.sin(z);S=Math.sin(S*z)/L,h=Math.sin(h*z)/L,g=g*S+v*h,x=x*S+M*h,_=_*S+T*h,m=m*S+C*h}else{g=g*S+v*h,x=x*S+M*h,_=_*S+T*h,m=m*S+C*h;const z=1/Math.sqrt(g*g+x*x+_*_+m*m);g*=z,x*=z,_*=z,m*=z}}n[a]=g,n[a+1]=x,n[a+2]=_,n[a+3]=m}static multiplyQuaternionsFlat(n,a,s,u,f,d){const h=s[u],g=s[u+1],x=s[u+2],_=s[u+3],m=f[d],v=f[d+1],M=f[d+2],T=f[d+3];return n[a]=h*T+_*m+g*M-x*v,n[a+1]=g*T+_*v+x*m-h*M,n[a+2]=x*T+_*M+h*v-g*m,n[a+3]=_*T-h*m-g*v-x*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,d=n._order,h=Math.cos,g=Math.sin,x=h(s/2),_=h(u/2),m=h(f/2),v=g(s/2),M=g(u/2),T=g(f/2);switch(d){case"XYZ":this._x=v*_*m+x*M*T,this._y=x*M*m-v*_*T,this._z=x*_*T+v*M*m,this._w=x*_*m-v*M*T;break;case"YXZ":this._x=v*_*m+x*M*T,this._y=x*M*m-v*_*T,this._z=x*_*T-v*M*m,this._w=x*_*m+v*M*T;break;case"ZXY":this._x=v*_*m-x*M*T,this._y=x*M*m+v*_*T,this._z=x*_*T+v*M*m,this._w=x*_*m-v*M*T;break;case"ZYX":this._x=v*_*m-x*M*T,this._y=x*M*m+v*_*T,this._z=x*_*T-v*M*m,this._w=x*_*m+v*M*T;break;case"YZX":this._x=v*_*m+x*M*T,this._y=x*M*m+v*_*T,this._z=x*_*T-v*M*m,this._w=x*_*m-v*M*T;break;case"XZY":this._x=v*_*m-x*M*T,this._y=x*M*m-v*_*T,this._z=x*_*T+v*M*m,this._w=x*_*m+v*M*T;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],g=a[9],x=a[2],_=a[6],m=a[10],v=s+h+m;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(_-g)*M,this._y=(f-x)*M,this._z=(d-u)*M}else if(s>h&&s>m){const M=2*Math.sqrt(1+s-h-m);this._w=(_-g)/M,this._x=.25*M,this._y=(u+d)/M,this._z=(f+x)/M}else if(h>m){const M=2*Math.sqrt(1+h-s-m);this._w=(f-x)/M,this._x=(u+d)/M,this._y=.25*M,this._z=(g+_)/M}else{const M=2*Math.sqrt(1+m-s-h);this._w=(d-u)/M,this._x=(f+x)/M,this._y=(g+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Ae(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,d=n._w,h=a._x,g=a._y,x=a._z,_=a._w;return this._x=s*_+d*h+u*x-f*g,this._y=u*_+d*g+f*h-s*x,this._z=f*_+d*x+s*g-u*h,this._w=d*_-s*h-u*g-f*x,this._onChangeCallback(),this}slerp(n,a){if(a<=0)return this;if(a>=1)return this.copy(n);let s=n._x,u=n._y,f=n._z,d=n._w,h=this.dot(n);h<0&&(s=-s,u=-u,f=-f,d=-d,h=-h);let g=1-a;if(h<.9995){const x=Math.acos(h),_=Math.sin(x);g=Math.sin(g*x)/_,a=Math.sin(a*x)/_,this._x=this._x*g+s*a,this._y=this._y*g+u*a,this._z=this._z*g+f*a,this._w=this._w*g+d*a,this._onChangeCallback()}else this._x=this._x*g+s*a,this._y=this._y*g+u*a,this._z=this._z*g+f*a,this._w=this._w*g+d*a,this.normalize();return this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(n=0,a=0,s=0){ut.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(e_.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(e_.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,d=n.y,h=n.z,g=n.w,x=2*(d*u-h*s),_=2*(h*a-f*u),m=2*(f*s-d*a);return this.x=a+g*x+d*m-h*_,this.y=s+g*_+h*x-f*m,this.z=u+g*m+f*_-d*x,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Ae(this.x,n.x,a.x),this.y=Ae(this.y,n.y,a.y),this.z=Ae(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Ae(this.x,n,a),this.y=Ae(this.y,n,a),this.z=Ae(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,d=a.x,h=a.y,g=a.z;return this.x=u*g-f*h,this.y=f*d-s*g,this.z=s*h-u*d,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return th.copy(this).projectOnVector(n),this.sub(th)}reflect(n){return this.sub(th.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Ae(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const th=new ut,e_=new ul;class pe{constructor(n,a,s,u,f,d,h,g,x){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,g,x)}set(n,a,s,u,f,d,h,g,x){const _=this.elements;return _[0]=n,_[1]=u,_[2]=h,_[3]=a,_[4]=f,_[5]=g,_[6]=s,_[7]=d,_[8]=x,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],g=s[6],x=s[1],_=s[4],m=s[7],v=s[2],M=s[5],T=s[8],C=u[0],y=u[3],S=u[6],z=u[1],L=u[4],P=u[7],V=u[2],U=u[5],O=u[8];return f[0]=d*C+h*z+g*V,f[3]=d*y+h*L+g*U,f[6]=d*S+h*P+g*O,f[1]=x*C+_*z+m*V,f[4]=x*y+_*L+m*U,f[7]=x*S+_*P+m*O,f[2]=v*C+M*z+T*V,f[5]=v*y+M*L+T*U,f[8]=v*S+M*P+T*O,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],g=n[6],x=n[7],_=n[8];return a*d*_-a*h*x-s*f*_+s*h*g+u*f*x-u*d*g}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],g=n[6],x=n[7],_=n[8],m=_*d-h*x,v=h*g-_*f,M=x*f-d*g,T=a*m+s*v+u*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return n[0]=m*C,n[1]=(u*x-_*s)*C,n[2]=(h*s-u*d)*C,n[3]=v*C,n[4]=(_*a-u*g)*C,n[5]=(u*f-h*a)*C,n[6]=M*C,n[7]=(s*g-x*a)*C,n[8]=(d*a-s*f)*C,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,d,h){const g=Math.cos(f),x=Math.sin(f);return this.set(s*g,s*x,-s*(g*d+x*h)+d+n,-u*x,u*g,-u*(-x*d+g*h)+h+a,0,0,1),this}scale(n,a){return this.premultiply(eh.makeScale(n,a)),this}rotate(n){return this.premultiply(eh.makeRotation(-n)),this}translate(n,a){return this.premultiply(eh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const eh=new pe,n_=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),i_=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e3(){const o={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===qe&&(u.r=Ea(u.r),u.g=Ea(u.g),u.b=Ea(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===qe&&(u.r=Ws(u.r),u.g=Ws(u.g),u.b=Ws(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===or?hc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return ol("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return ol("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Qs]:{primaries:n,whitePoint:s,transfer:hc,toXYZ:n_,fromXYZ:i_,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:n,whitePoint:s,transfer:qe,toXYZ:n_,fromXYZ:i_,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),o}const Ne=e3();function Ea(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ws(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ls;class n3{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Ls===void 0&&(Ls=mc("canvas")),Ls.width=n.width,Ls.height=n.height;const u=Ls.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Ls}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=mc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Ea(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Ea(a[s]/255)*255):a[s]=Ea(a[s]);return{data:a,width:n.width,height:n.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let i3=0;class Ap{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i3++}),this.uuid=ll(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(nh(u[d].image)):f.push(nh(u[d]))}else f=nh(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function nh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?n3.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}let a3=0;const ih=new ut;class Hn extends to{constructor(n=Hn.DEFAULT_IMAGE,a=Hn.DEFAULT_MAPPING,s=ya,u=ya,f=vi,d=qr,h=Di,g=Zi,x=Hn.DEFAULT_ANISOTROPY,_=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a3++}),this.uuid=ll(),this.name="",this.source=new Ap(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=x,this.format=h,this.internalFormat=null,this.type=g,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){he(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){he(`Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==W_)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case Fh:n.x=n.x-Math.floor(n.x);break;case ya:n.x=n.x<0?0:1;break;case Hh:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case Fh:n.y=n.y-Math.floor(n.y);break;case ya:n.y=n.y<0?0:1;break;case Hh:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=W_;Hn.DEFAULT_ANISOTROPY=1;class nn{constructor(n=0,a=0,s=0,u=1){nn.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,d=n.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const g=n.elements,x=g[0],_=g[4],m=g[8],v=g[1],M=g[5],T=g[9],C=g[2],y=g[6],S=g[10];if(Math.abs(_-v)<.01&&Math.abs(m-C)<.01&&Math.abs(T-y)<.01){if(Math.abs(_+v)<.1&&Math.abs(m+C)<.1&&Math.abs(T+y)<.1&&Math.abs(x+M+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const L=(x+1)/2,P=(M+1)/2,V=(S+1)/2,U=(_+v)/4,O=(m+C)/4,W=(T+y)/4;return L>P&&L>V?L<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(L),u=U/s,f=O/s):P>V?P<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(P),s=U/u,f=W/u):V<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(V),s=O/f,u=W/f),this.set(s,u,f,a),this}let z=Math.sqrt((y-T)*(y-T)+(m-C)*(m-C)+(v-_)*(v-_));return Math.abs(z)<.001&&(z=1),this.x=(y-T)/z,this.y=(m-C)/z,this.z=(v-_)/z,this.w=Math.acos((x+M+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Ae(this.x,n.x,a.x),this.y=Ae(this.y,n.y,a.y),this.z=Ae(this.z,n.z,a.z),this.w=Ae(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Ae(this.x,n,a),this.y=Ae(this.y,n,a),this.z=Ae(this.z,n,a),this.w=Ae(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class r3 extends to{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new nn(0,0,n,a),this.scissorTest=!1,this.viewport=new nn(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new Hn(u);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new Ap(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kr extends r3{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class av extends Hn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=si,this.minFilter=si,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class s3 extends Hn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=si,this.minFilter=si,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cl{constructor(n=new ut(1/0,1/0,1/0),a=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Ai.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Ai.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Ai.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)n.isMesh===!0?n.getVertexPosition(d,Ai):Ai.fromBufferAttribute(f,d),Ai.applyMatrix4(n.matrixWorld),this.expandByPoint(Ai);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),Gu.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Gu.copy(s.boundingBox)),Gu.applyMatrix4(n.matrixWorld),this.union(Gu)}const u=n.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Ai),Ai.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(Qo),Vu.subVectors(this.max,Qo),Os.subVectors(n.a,Qo),zs.subVectors(n.b,Qo),Ps.subVectors(n.c,Qo),er.subVectors(zs,Os),nr.subVectors(Ps,zs),zr.subVectors(Os,Ps);let a=[0,-er.z,er.y,0,-nr.z,nr.y,0,-zr.z,zr.y,er.z,0,-er.x,nr.z,0,-nr.x,zr.z,0,-zr.x,-er.y,er.x,0,-nr.y,nr.x,0,-zr.y,zr.x,0];return!ah(a,Os,zs,Ps,Vu)||(a=[1,0,0,0,1,0,0,0,1],!ah(a,Os,zs,Ps,Vu))?!1:(Xu.crossVectors(er,nr),a=[Xu.x,Xu.y,Xu.z],ah(a,Os,zs,Ps,Vu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Ai).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Ai).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ha),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const ha=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],Ai=new ut,Gu=new cl,Os=new ut,zs=new ut,Ps=new ut,er=new ut,nr=new ut,zr=new ut,Qo=new ut,Vu=new ut,Xu=new ut,Pr=new ut;function ah(o,n,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Pr.fromArray(o,f);const h=u.x*Math.abs(Pr.x)+u.y*Math.abs(Pr.y)+u.z*Math.abs(Pr.z),g=n.dot(Pr),x=a.dot(Pr),_=s.dot(Pr);if(Math.max(-Math.max(g,x,_),Math.min(g,x,_))>h)return!1}return!0}const o3=new cl,Jo=new ut,rh=new ut;class Rp{constructor(n=new ut,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):o3.setFromPoints(n).getCenter(s);let u=0;for(let f=0,d=n.length;f<d;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;Jo.subVectors(n,this.center);const a=Jo.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(Jo,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(rh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(Jo.copy(n.center).add(rh)),this.expandByPoint(Jo.copy(n.center).sub(rh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const pa=new ut,sh=new ut,qu=new ut,ir=new ut,oh=new ut,Yu=new ut,lh=new ut;class l3{constructor(n=new ut,a=new ut(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,pa)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=pa.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(pa.copy(this.origin).addScaledVector(this.direction,a),pa.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){sh.copy(n).add(a).multiplyScalar(.5),qu.copy(a).sub(n).normalize(),ir.copy(this.origin).sub(sh);const f=n.distanceTo(a)*.5,d=-this.direction.dot(qu),h=ir.dot(this.direction),g=-ir.dot(qu),x=ir.lengthSq(),_=Math.abs(1-d*d);let m,v,M,T;if(_>0)if(m=d*g-h,v=d*h-g,T=f*_,m>=0)if(v>=-T)if(v<=T){const C=1/_;m*=C,v*=C,M=m*(m+d*v+2*h)+v*(d*m+v+2*g)+x}else v=f,m=Math.max(0,-(d*v+h)),M=-m*m+v*(v+2*g)+x;else v=-f,m=Math.max(0,-(d*v+h)),M=-m*m+v*(v+2*g)+x;else v<=-T?(m=Math.max(0,-(-d*f+h)),v=m>0?-f:Math.min(Math.max(-f,-g),f),M=-m*m+v*(v+2*g)+x):v<=T?(m=0,v=Math.min(Math.max(-f,-g),f),M=v*(v+2*g)+x):(m=Math.max(0,-(d*f+h)),v=m>0?f:Math.min(Math.max(-f,-g),f),M=-m*m+v*(v+2*g)+x);else v=d>0?-f:f,m=Math.max(0,-(d*v+h)),M=-m*m+v*(v+2*g)+x;return s&&s.copy(this.origin).addScaledVector(this.direction,m),u&&u.copy(sh).addScaledVector(qu,v),M}intersectSphere(n,a){pa.subVectors(n.center,this.origin);const s=pa.dot(this.direction),u=pa.dot(pa)-s*s,f=n.radius*n.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,a):this.at(h,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,d,h,g;const x=1/this.direction.x,_=1/this.direction.y,m=1/this.direction.z,v=this.origin;return x>=0?(s=(n.min.x-v.x)*x,u=(n.max.x-v.x)*x):(s=(n.max.x-v.x)*x,u=(n.min.x-v.x)*x),_>=0?(f=(n.min.y-v.y)*_,d=(n.max.y-v.y)*_):(f=(n.max.y-v.y)*_,d=(n.min.y-v.y)*_),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),m>=0?(h=(n.min.z-v.z)*m,g=(n.max.z-v.z)*m):(h=(n.max.z-v.z)*m,g=(n.min.z-v.z)*m),s>g||h>u)||((h>s||s!==s)&&(s=h),(g<u||u!==u)&&(u=g),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,pa)!==null}intersectTriangle(n,a,s,u,f){oh.subVectors(a,n),Yu.subVectors(s,n),lh.crossVectors(oh,Yu);let d=this.direction.dot(lh),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;ir.subVectors(this.origin,n);const g=h*this.direction.dot(Yu.crossVectors(ir,Yu));if(g<0)return null;const x=h*this.direction.dot(oh.cross(ir));if(x<0||g+x>d)return null;const _=-h*ir.dot(lh);return _<0?null:this.at(_/d,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on{constructor(n,a,s,u,f,d,h,g,x,_,m,v,M,T,C,y){on.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,g,x,_,m,v,M,T,C,y)}set(n,a,s,u,f,d,h,g,x,_,m,v,M,T,C,y){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=d,S[9]=h,S[13]=g,S[2]=x,S[6]=_,S[10]=m,S[14]=v,S[3]=M,S[7]=T,S[11]=C,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new on().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/Is.setFromMatrixColumn(n,0).length(),f=1/Is.setFromMatrixColumn(n,1).length(),d=1/Is.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(u),x=Math.sin(u),_=Math.cos(f),m=Math.sin(f);if(n.order==="XYZ"){const v=d*_,M=d*m,T=h*_,C=h*m;a[0]=g*_,a[4]=-g*m,a[8]=x,a[1]=M+T*x,a[5]=v-C*x,a[9]=-h*g,a[2]=C-v*x,a[6]=T+M*x,a[10]=d*g}else if(n.order==="YXZ"){const v=g*_,M=g*m,T=x*_,C=x*m;a[0]=v+C*h,a[4]=T*h-M,a[8]=d*x,a[1]=d*m,a[5]=d*_,a[9]=-h,a[2]=M*h-T,a[6]=C+v*h,a[10]=d*g}else if(n.order==="ZXY"){const v=g*_,M=g*m,T=x*_,C=x*m;a[0]=v-C*h,a[4]=-d*m,a[8]=T+M*h,a[1]=M+T*h,a[5]=d*_,a[9]=C-v*h,a[2]=-d*x,a[6]=h,a[10]=d*g}else if(n.order==="ZYX"){const v=d*_,M=d*m,T=h*_,C=h*m;a[0]=g*_,a[4]=T*x-M,a[8]=v*x+C,a[1]=g*m,a[5]=C*x+v,a[9]=M*x-T,a[2]=-x,a[6]=h*g,a[10]=d*g}else if(n.order==="YZX"){const v=d*g,M=d*x,T=h*g,C=h*x;a[0]=g*_,a[4]=C-v*m,a[8]=T*m+M,a[1]=m,a[5]=d*_,a[9]=-h*_,a[2]=-x*_,a[6]=M*m+T,a[10]=v-C*m}else if(n.order==="XZY"){const v=d*g,M=d*x,T=h*g,C=h*x;a[0]=g*_,a[4]=-m,a[8]=x*_,a[1]=v*m+C,a[5]=d*_,a[9]=M*m-T,a[2]=T*m-M,a[6]=h*_,a[10]=C*m+v}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(u3,n,c3)}lookAt(n,a,s){const u=this.elements;return ii.subVectors(n,a),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),ar.crossVectors(s,ii),ar.lengthSq()===0&&(Math.abs(s.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),ar.crossVectors(s,ii)),ar.normalize(),ku.crossVectors(ii,ar),u[0]=ar.x,u[4]=ku.x,u[8]=ii.x,u[1]=ar.y,u[5]=ku.y,u[9]=ii.y,u[2]=ar.z,u[6]=ku.z,u[10]=ii.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],g=s[8],x=s[12],_=s[1],m=s[5],v=s[9],M=s[13],T=s[2],C=s[6],y=s[10],S=s[14],z=s[3],L=s[7],P=s[11],V=s[15],U=u[0],O=u[4],W=u[8],w=u[12],R=u[1],G=u[5],J=u[9],rt=u[13],pt=u[2],lt=u[6],Y=u[10],st=u[14],K=u[3],gt=u[7],_t=u[11],qt=u[15];return f[0]=d*U+h*R+g*pt+x*K,f[4]=d*O+h*G+g*lt+x*gt,f[8]=d*W+h*J+g*Y+x*_t,f[12]=d*w+h*rt+g*st+x*qt,f[1]=_*U+m*R+v*pt+M*K,f[5]=_*O+m*G+v*lt+M*gt,f[9]=_*W+m*J+v*Y+M*_t,f[13]=_*w+m*rt+v*st+M*qt,f[2]=T*U+C*R+y*pt+S*K,f[6]=T*O+C*G+y*lt+S*gt,f[10]=T*W+C*J+y*Y+S*_t,f[14]=T*w+C*rt+y*st+S*qt,f[3]=z*U+L*R+P*pt+V*K,f[7]=z*O+L*G+P*lt+V*gt,f[11]=z*W+L*J+P*Y+V*_t,f[15]=z*w+L*rt+P*st+V*qt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],d=n[1],h=n[5],g=n[9],x=n[13],_=n[2],m=n[6],v=n[10],M=n[14],T=n[3],C=n[7],y=n[11],S=n[15];return T*(+f*g*m-u*x*m-f*h*v+s*x*v+u*h*M-s*g*M)+C*(+a*g*M-a*x*v+f*d*v-u*d*M+u*x*_-f*g*_)+y*(+a*x*m-a*h*M-f*d*m+s*d*M+f*h*_-s*x*_)+S*(-u*h*_-a*g*m+a*h*v+u*d*m-s*d*v+s*g*_)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],g=n[6],x=n[7],_=n[8],m=n[9],v=n[10],M=n[11],T=n[12],C=n[13],y=n[14],S=n[15],z=m*y*x-C*v*x+C*g*M-h*y*M-m*g*S+h*v*S,L=T*v*x-_*y*x-T*g*M+d*y*M+_*g*S-d*v*S,P=_*C*x-T*m*x+T*h*M-d*C*M-_*h*S+d*m*S,V=T*m*g-_*C*g-T*h*v+d*C*v+_*h*y-d*m*y,U=a*z+s*L+u*P+f*V;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/U;return n[0]=z*O,n[1]=(C*v*f-m*y*f-C*u*M+s*y*M+m*u*S-s*v*S)*O,n[2]=(h*y*f-C*g*f+C*u*x-s*y*x-h*u*S+s*g*S)*O,n[3]=(m*g*f-h*v*f-m*u*x+s*v*x+h*u*M-s*g*M)*O,n[4]=L*O,n[5]=(_*y*f-T*v*f+T*u*M-a*y*M-_*u*S+a*v*S)*O,n[6]=(T*g*f-d*y*f-T*u*x+a*y*x+d*u*S-a*g*S)*O,n[7]=(d*v*f-_*g*f+_*u*x-a*v*x-d*u*M+a*g*M)*O,n[8]=P*O,n[9]=(T*m*f-_*C*f-T*s*M+a*C*M+_*s*S-a*m*S)*O,n[10]=(d*C*f-T*h*f+T*s*x-a*C*x-d*s*S+a*h*S)*O,n[11]=(_*h*f-d*m*f-_*s*x+a*m*x+d*s*M-a*h*M)*O,n[12]=V*O,n[13]=(_*C*u-T*m*u+T*s*v-a*C*v-_*s*y+a*m*y)*O,n[14]=(T*h*u-d*C*u-T*s*g+a*C*g+d*s*y-a*h*y)*O,n[15]=(d*m*u-_*h*u+_*s*g-a*m*g-d*s*v+a*h*v)*O,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=n.x,h=n.y,g=n.z,x=f*d,_=f*h;return this.set(x*d+s,x*h-u*g,x*g+u*h,0,x*h+u*g,_*h+s,_*g-u*d,0,x*g-u*h,_*g+u*d,f*g*g+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,d){return this.set(1,s,f,0,n,1,d,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,g=a._w,x=f+f,_=d+d,m=h+h,v=f*x,M=f*_,T=f*m,C=d*_,y=d*m,S=h*m,z=g*x,L=g*_,P=g*m,V=s.x,U=s.y,O=s.z;return u[0]=(1-(C+S))*V,u[1]=(M+P)*V,u[2]=(T-L)*V,u[3]=0,u[4]=(M-P)*U,u[5]=(1-(v+S))*U,u[6]=(y+z)*U,u[7]=0,u[8]=(T+L)*O,u[9]=(y-z)*O,u[10]=(1-(v+C))*O,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=Is.set(u[0],u[1],u[2]).length();const d=Is.set(u[4],u[5],u[6]).length(),h=Is.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Ri.copy(this);const x=1/f,_=1/d,m=1/h;return Ri.elements[0]*=x,Ri.elements[1]*=x,Ri.elements[2]*=x,Ri.elements[4]*=_,Ri.elements[5]*=_,Ri.elements[6]*=_,Ri.elements[8]*=m,Ri.elements[9]*=m,Ri.elements[10]*=m,a.setFromRotationMatrix(Ri),s.x=f,s.y=d,s.z=h,this}makePerspective(n,a,s,u,f,d,h=Yi,g=!1){const x=this.elements,_=2*f/(a-n),m=2*f/(s-u),v=(a+n)/(a-n),M=(s+u)/(s-u);let T,C;if(g)T=f/(d-f),C=d*f/(d-f);else if(h===Yi)T=-(d+f)/(d-f),C=-2*d*f/(d-f);else if(h===pc)T=-d/(d-f),C=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return x[0]=_,x[4]=0,x[8]=v,x[12]=0,x[1]=0,x[5]=m,x[9]=M,x[13]=0,x[2]=0,x[6]=0,x[10]=T,x[14]=C,x[3]=0,x[7]=0,x[11]=-1,x[15]=0,this}makeOrthographic(n,a,s,u,f,d,h=Yi,g=!1){const x=this.elements,_=2/(a-n),m=2/(s-u),v=-(a+n)/(a-n),M=-(s+u)/(s-u);let T,C;if(g)T=1/(d-f),C=d/(d-f);else if(h===Yi)T=-2/(d-f),C=-(d+f)/(d-f);else if(h===pc)T=-1/(d-f),C=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return x[0]=_,x[4]=0,x[8]=0,x[12]=v,x[1]=0,x[5]=m,x[9]=0,x[13]=M,x[2]=0,x[6]=0,x[10]=T,x[14]=C,x[3]=0,x[7]=0,x[11]=0,x[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Is=new ut,Ri=new on,u3=new ut(0,0,0),c3=new ut(1,1,1),ar=new ut,ku=new ut,ii=new ut,a_=new on,r_=new ul;class ji{constructor(n=0,a=0,s=0,u=ji.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],d=u[4],h=u[8],g=u[1],x=u[5],_=u[9],m=u[2],v=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(v,x),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(g,x)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-d,x)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ae(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,x));break;case"YZX":this._z=Math.asin(Ae(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-_,x),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,x),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return a_.makeRotationFromQuaternion(n),this.setFromRotationMatrix(a_,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return r_.setFromEuler(this),this.setFromQuaternion(r_,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ji.DEFAULT_ORDER="XYZ";class rv{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let f3=0;const s_=new ut,Bs=new ul,ma=new on,Wu=new ut,$o=new ut,d3=new ut,h3=new ul,o_=new ut(1,0,0),l_=new ut(0,1,0),u_=new ut(0,0,1),c_={type:"added"},p3={type:"removed"},Fs={type:"childadded",child:null},uh={type:"childremoved",child:null};class wn extends to{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f3++}),this.uuid=ll(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const n=new ut,a=new ji,s=new ul,u=new ut(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new on},normalMatrix:{value:new pe}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Bs.setFromAxisAngle(n,a),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(n,a){return Bs.setFromAxisAngle(n,a),this.quaternion.premultiply(Bs),this}rotateX(n){return this.rotateOnAxis(o_,n)}rotateY(n){return this.rotateOnAxis(l_,n)}rotateZ(n){return this.rotateOnAxis(u_,n)}translateOnAxis(n,a){return s_.copy(n).applyQuaternion(this.quaternion),this.position.add(s_.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(o_,n)}translateY(n){return this.translateOnAxis(l_,n)}translateZ(n){return this.translateOnAxis(u_,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(ma.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?Wu.copy(n):Wu.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ma.lookAt($o,Wu,this.up):ma.lookAt(Wu,$o,this.up),this.quaternion.setFromRotationMatrix(ma),u&&(ma.extractRotation(u.matrixWorld),Bs.setFromRotationMatrix(ma),this.quaternion.premultiply(Bs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(sn("Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(c_),Fs.child=n,this.dispatchEvent(Fs),Fs.child=null):sn("Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(p3),uh.child=n,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),ma.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),ma.multiply(n.parent.matrixWorld)),n.applyMatrix4(ma),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(c_),Fs.child=n,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(n,a);if(d!==void 0)return d}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,n,d3),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,h3,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(n)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let x=0,_=g.length;x<_;x++){const m=g[x];f(n.shapes,m)}else f(n.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,x=this.material.length;g<x;g++)h.push(f(n.materials,this.material[g]));u.material=h}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];u.animations.push(f(n.animations,g))}}if(a){const h=d(n.geometries),g=d(n.materials),x=d(n.textures),_=d(n.images),m=d(n.shapes),v=d(n.skeletons),M=d(n.animations),T=d(n.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),x.length>0&&(s.textures=x),_.length>0&&(s.images=_),m.length>0&&(s.shapes=m),v.length>0&&(s.skeletons=v),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=u,s;function d(h){const g=[];for(const x in h){const _=h[x];delete _.metadata,g.push(_)}return g}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}wn.DEFAULT_UP=new ut(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new ut,xa=new ut,ch=new ut,ga=new ut,Hs=new ut,Gs=new ut,f_=new ut,fh=new ut,dh=new ut,hh=new ut,ph=new nn,mh=new nn,xh=new nn;class wi{constructor(n=new ut,a=new ut,s=new ut){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),Ci.subVectors(n,a),u.cross(Ci);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){Ci.subVectors(u,a),xa.subVectors(s,a),ch.subVectors(n,a);const d=Ci.dot(Ci),h=Ci.dot(xa),g=Ci.dot(ch),x=xa.dot(xa),_=xa.dot(ch),m=d*x-h*h;if(m===0)return f.set(0,0,0),null;const v=1/m,M=(x*g-h*_)*v,T=(d*_-h*g)*v;return f.set(1-M-T,T,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,ga)===null?!1:ga.x>=0&&ga.y>=0&&ga.x+ga.y<=1}static getInterpolation(n,a,s,u,f,d,h,g){return this.getBarycoord(n,a,s,u,ga)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,ga.x),g.addScaledVector(d,ga.y),g.addScaledVector(h,ga.z),g)}static getInterpolatedAttribute(n,a,s,u,f,d){return ph.setScalar(0),mh.setScalar(0),xh.setScalar(0),ph.fromBufferAttribute(n,a),mh.fromBufferAttribute(n,s),xh.fromBufferAttribute(n,u),d.setScalar(0),d.addScaledVector(ph,f.x),d.addScaledVector(mh,f.y),d.addScaledVector(xh,f.z),d}static isFrontFacing(n,a,s,u){return Ci.subVectors(s,a),xa.subVectors(n,a),Ci.cross(xa).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Ci.subVectors(this.c,this.b),xa.subVectors(this.a,this.b),Ci.cross(xa).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return wi.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return wi.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return wi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return wi.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return wi.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let d,h;Hs.subVectors(u,s),Gs.subVectors(f,s),fh.subVectors(n,s);const g=Hs.dot(fh),x=Gs.dot(fh);if(g<=0&&x<=0)return a.copy(s);dh.subVectors(n,u);const _=Hs.dot(dh),m=Gs.dot(dh);if(_>=0&&m<=_)return a.copy(u);const v=g*m-_*x;if(v<=0&&g>=0&&_<=0)return d=g/(g-_),a.copy(s).addScaledVector(Hs,d);hh.subVectors(n,f);const M=Hs.dot(hh),T=Gs.dot(hh);if(T>=0&&M<=T)return a.copy(f);const C=M*x-g*T;if(C<=0&&x>=0&&T<=0)return h=x/(x-T),a.copy(s).addScaledVector(Gs,h);const y=_*T-M*m;if(y<=0&&m-_>=0&&M-T>=0)return f_.subVectors(f,u),h=(m-_)/(m-_+(M-T)),a.copy(u).addScaledVector(f_,h);const S=1/(y+C+v);return d=C*S,h=v*S,a.copy(s).addScaledVector(Hs,d).addScaledVector(Gs,h)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const sv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Zu={h:0,s:0,l:0};function gh(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class De{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=ri){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Ne.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=Ne.workingColorSpace){return this.r=n,this.g=a,this.b=s,Ne.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=Ne.workingColorSpace){if(n=t3(n,1),a=Ae(a,0,1),s=Ae(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=gh(d,f,n+1/3),this.g=gh(d,f,n),this.b=gh(d,f,n-1/3)}return Ne.colorSpaceToWorking(this,u),this}setStyle(n,a=ri){function s(f){f!==void 0&&parseFloat(f)<1&&he("Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:he("Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);he("Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=ri){const s=sv[n.toLowerCase()];return s!==void 0?this.setHex(s,a):he("Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Ea(n.r),this.g=Ea(n.g),this.b=Ea(n.b),this}copyLinearToSRGB(n){return this.r=Ws(n.r),this.g=Ws(n.g),this.b=Ws(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=ri){return Ne.workingToColorSpace(Ln.copy(this),n),Math.round(Ae(Ln.r*255,0,255))*65536+Math.round(Ae(Ln.g*255,0,255))*256+Math.round(Ae(Ln.b*255,0,255))}getHexString(n=ri){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Ne.workingColorSpace){Ne.workingToColorSpace(Ln.copy(this),a);const s=Ln.r,u=Ln.g,f=Ln.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let g,x;const _=(h+d)/2;if(h===d)g=0,x=0;else{const m=d-h;switch(x=_<=.5?m/(d+h):m/(2-d-h),d){case s:g=(u-f)/m+(u<f?6:0);break;case u:g=(f-s)/m+2;break;case f:g=(s-u)/m+4;break}g/=6}return n.h=g,n.s=x,n.l=_,n}getRGB(n,a=Ne.workingColorSpace){return Ne.workingToColorSpace(Ln.copy(this),a),n.r=Ln.r,n.g=Ln.g,n.b=Ln.b,n}getStyle(n=ri){Ne.workingToColorSpace(Ln.copy(this),n);const a=Ln.r,s=Ln.g,u=Ln.b;return n!==ri?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(rr),this.setHSL(rr.h+n,rr.s+a,rr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(rr),n.getHSL(Zu);const s=$d(rr.h,Zu.h,a),u=$d(rr.s,Zu.s,a),f=$d(rr.l,Zu.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new De;De.NAMES=sv;let m3=0;class fl extends to{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m3++}),this.uuid=ll(),this.name="",this.type="Material",this.blending=ks,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=wh,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){he(`Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){he(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(s.blending=this.blending),this.side!==cr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Ch&&(s.blendSrc=this.blendSrc),this.blendDst!==wh&&(s.blendDst=this.blendDst),this.blendEquation!==Vr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kg&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(a){const f=u(n.textures),d=u(n.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class ov extends fl{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=k_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const hn=new ut,ju=new Le;let x3=0;class ki{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x3++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=Qg,this.updateRanges=[],this.gpuType=Ma,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)ju.fromBufferAttribute(this,a),ju.applyMatrix3(n),this.setXY(a,ju.x,ju.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix3(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix4(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyNormalMatrix(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.transformDirection(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=Ko(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Wn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=Ko(a,this.array)),a}setX(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=Ko(a,this.array)),a}setY(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=Ko(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=Ko(a,this.array)),a}setW(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Wn(a,this.array),s=Wn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=Wn(a,this.array),s=Wn(s,this.array),u=Wn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=Wn(a,this.array),s=Wn(s,this.array),u=Wn(u,this.array),f=Wn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==Qg&&(n.usage=this.usage),n}}class lv extends ki{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class uv extends ki{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class Wi extends ki{constructor(n,a,s){super(new Float32Array(n),a,s)}}let g3=0;const gi=new on,_h=new wn,Vs=new ut,ai=new cl,tl=new cl,yn=new ut;class Aa extends to{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g3++}),this.uuid=ll(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(iv(n)?uv:lv)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new pe().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return gi.makeRotationFromQuaternion(n),this.applyMatrix4(gi),this}rotateX(n){return gi.makeRotationX(n),this.applyMatrix4(gi),this}rotateY(n){return gi.makeRotationY(n),this.applyMatrix4(gi),this}rotateZ(n){return gi.makeRotationZ(n),this.applyMatrix4(gi),this}translate(n,a,s){return gi.makeTranslation(n,a,s),this.applyMatrix4(gi),this}scale(n,a,s){return gi.makeScale(n,a,s),this.applyMatrix4(gi),this}lookAt(n){return _h.lookAt(n),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const d=n[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Wi(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){sn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];ai.setFromBufferAttribute(f),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&sn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rp);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){sn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(n){const s=this.boundingSphere.center;if(ai.setFromBufferAttribute(n),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];tl.setFromBufferAttribute(h),this.morphTargetsRelative?(yn.addVectors(ai.min,tl.min),ai.expandByPoint(yn),yn.addVectors(ai.max,tl.max),ai.expandByPoint(yn)):(ai.expandByPoint(tl.min),ai.expandByPoint(tl.max))}ai.getCenter(s);let u=0;for(let f=0,d=n.count;f<d;f++)yn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(yn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],g=this.morphTargetsRelative;for(let x=0,_=h.count;x<_;x++)yn.fromBufferAttribute(h,x),g&&(Vs.fromBufferAttribute(n,x),yn.add(Vs)),u=Math.max(u,s.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&sn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){sn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ki(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],g=[];for(let W=0;W<s.count;W++)h[W]=new ut,g[W]=new ut;const x=new ut,_=new ut,m=new ut,v=new Le,M=new Le,T=new Le,C=new ut,y=new ut;function S(W,w,R){x.fromBufferAttribute(s,W),_.fromBufferAttribute(s,w),m.fromBufferAttribute(s,R),v.fromBufferAttribute(f,W),M.fromBufferAttribute(f,w),T.fromBufferAttribute(f,R),_.sub(x),m.sub(x),M.sub(v),T.sub(v);const G=1/(M.x*T.y-T.x*M.y);isFinite(G)&&(C.copy(_).multiplyScalar(T.y).addScaledVector(m,-M.y).multiplyScalar(G),y.copy(m).multiplyScalar(M.x).addScaledVector(_,-T.x).multiplyScalar(G),h[W].add(C),h[w].add(C),h[R].add(C),g[W].add(y),g[w].add(y),g[R].add(y))}let z=this.groups;z.length===0&&(z=[{start:0,count:n.count}]);for(let W=0,w=z.length;W<w;++W){const R=z[W],G=R.start,J=R.count;for(let rt=G,pt=G+J;rt<pt;rt+=3)S(n.getX(rt+0),n.getX(rt+1),n.getX(rt+2))}const L=new ut,P=new ut,V=new ut,U=new ut;function O(W){V.fromBufferAttribute(u,W),U.copy(V);const w=h[W];L.copy(w),L.sub(V.multiplyScalar(V.dot(w))).normalize(),P.crossVectors(U,w);const G=P.dot(g[W])<0?-1:1;d.setXYZW(W,L.x,L.y,L.z,G)}for(let W=0,w=z.length;W<w;++W){const R=z[W],G=R.start,J=R.count;for(let rt=G,pt=G+J;rt<pt;rt+=3)O(n.getX(rt+0)),O(n.getX(rt+1)),O(n.getX(rt+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ki(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let v=0,M=s.count;v<M;v++)s.setXYZ(v,0,0,0);const u=new ut,f=new ut,d=new ut,h=new ut,g=new ut,x=new ut,_=new ut,m=new ut;if(n)for(let v=0,M=n.count;v<M;v+=3){const T=n.getX(v+0),C=n.getX(v+1),y=n.getX(v+2);u.fromBufferAttribute(a,T),f.fromBufferAttribute(a,C),d.fromBufferAttribute(a,y),_.subVectors(d,f),m.subVectors(u,f),_.cross(m),h.fromBufferAttribute(s,T),g.fromBufferAttribute(s,C),x.fromBufferAttribute(s,y),h.add(_),g.add(_),x.add(_),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(C,g.x,g.y,g.z),s.setXYZ(y,x.x,x.y,x.z)}else for(let v=0,M=a.count;v<M;v+=3)u.fromBufferAttribute(a,v+0),f.fromBufferAttribute(a,v+1),d.fromBufferAttribute(a,v+2),_.subVectors(d,f),m.subVectors(u,f),_.cross(m),s.setXYZ(v+0,_.x,_.y,_.z),s.setXYZ(v+1,_.x,_.y,_.z),s.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)yn.fromBufferAttribute(n,a),yn.normalize(),n.setXYZ(a,yn.x,yn.y,yn.z)}toNonIndexed(){function n(h,g){const x=h.array,_=h.itemSize,m=h.normalized,v=new x.constructor(g.length*_);let M=0,T=0;for(let C=0,y=g.length;C<y;C++){h.isInterleavedBufferAttribute?M=g[C]*h.data.stride+h.offset:M=g[C]*_;for(let S=0;S<_;S++)v[T++]=x[M++]}return new ki(v,_,m)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Aa,s=this.index.array,u=this.attributes;for(const h in u){const g=u[h],x=n(g,s);a.setAttribute(h,x)}const f=this.morphAttributes;for(const h in f){const g=[],x=f[h];for(let _=0,m=x.length;_<m;_++){const v=x[_],M=n(v,s);g.push(M)}a.morphAttributes[h]=g}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const x=d[h];a.addGroup(x.start,x.count,x.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const x in g)g[x]!==void 0&&(n[x]=g[x]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const g in s){const x=s[g];n.data.attributes[g]=x.toJSON(n.data)}const u={};let f=!1;for(const g in this.morphAttributes){const x=this.morphAttributes[g],_=[];for(let m=0,v=x.length;m<v;m++){const M=x[m];_.push(M.toJSON(n.data))}_.length>0&&(u[g]=_,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(n.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(n.data.boundingSphere=h.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const x in u){const _=u[x];this.setAttribute(x,_.clone(a))}const f=n.morphAttributes;for(const x in f){const _=[],m=f[x];for(let v=0,M=m.length;v<M;v++)_.push(m[v].clone(a));this.morphAttributes[x]=_}this.morphTargetsRelative=n.morphTargetsRelative;const d=n.groups;for(let x=0,_=d.length;x<_;x++){const m=d[x];this.addGroup(m.start,m.count,m.materialIndex)}const h=n.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=n.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const d_=new on,Ir=new l3,Ku=new Rp,h_=new ut,Qu=new ut,Ju=new ut,$u=new ut,vh=new ut,tc=new ut,p_=new ut,ec=new ut;class Ki extends wn{constructor(n=new Aa,a=new ov){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const h=this.morphTargetInfluences;if(f&&h){tc.set(0,0,0);for(let g=0,x=f.length;g<x;g++){const _=h[g],m=f[g];_!==0&&(vh.fromBufferAttribute(m,n),d?tc.addScaledVector(vh,_):tc.addScaledVector(vh.sub(a),_))}a.add(tc)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Ku.copy(s.boundingSphere),Ku.applyMatrix4(f),Ir.copy(n.ray).recast(n.near),!(Ku.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Ku,h_)===null||Ir.origin.distanceToSquared(h_)>(n.far-n.near)**2))&&(d_.copy(f).invert(),Ir.copy(n.ray).applyMatrix4(d_),!(s.boundingBox!==null&&Ir.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Ir)))}_computeIntersections(n,a,s){let u;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,x=f.attributes.uv,_=f.attributes.uv1,m=f.attributes.normal,v=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,C=v.length;T<C;T++){const y=v[T],S=d[y.materialIndex],z=Math.max(y.start,M.start),L=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let P=z,V=L;P<V;P+=3){const U=h.getX(P),O=h.getX(P+1),W=h.getX(P+2);u=nc(this,S,n,s,x,_,m,U,O,W),u&&(u.faceIndex=Math.floor(P/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const T=Math.max(0,M.start),C=Math.min(h.count,M.start+M.count);for(let y=T,S=C;y<S;y+=3){const z=h.getX(y),L=h.getX(y+1),P=h.getX(y+2);u=nc(this,d,n,s,x,_,m,z,L,P),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(g!==void 0)if(Array.isArray(d))for(let T=0,C=v.length;T<C;T++){const y=v[T],S=d[y.materialIndex],z=Math.max(y.start,M.start),L=Math.min(g.count,Math.min(y.start+y.count,M.start+M.count));for(let P=z,V=L;P<V;P+=3){const U=P,O=P+1,W=P+2;u=nc(this,S,n,s,x,_,m,U,O,W),u&&(u.faceIndex=Math.floor(P/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const T=Math.max(0,M.start),C=Math.min(g.count,M.start+M.count);for(let y=T,S=C;y<S;y+=3){const z=y,L=y+1,P=y+2;u=nc(this,d,n,s,x,_,m,z,L,P),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function _3(o,n,a,s,u,f,d,h){let g;if(n.side===Zn?g=s.intersectTriangle(d,f,u,!0,h):g=s.intersectTriangle(u,f,d,n.side===cr,h),g===null)return null;ec.copy(h),ec.applyMatrix4(o.matrixWorld);const x=a.ray.origin.distanceTo(ec);return x<a.near||x>a.far?null:{distance:x,point:ec.clone(),object:o}}function nc(o,n,a,s,u,f,d,h,g,x){o.getVertexPosition(h,Qu),o.getVertexPosition(g,Ju),o.getVertexPosition(x,$u);const _=_3(o,n,a,s,Qu,Ju,$u,p_);if(_){const m=new ut;wi.getBarycoord(p_,Qu,Ju,$u,m),u&&(_.uv=wi.getInterpolatedAttribute(u,h,g,x,m,new Le)),f&&(_.uv1=wi.getInterpolatedAttribute(f,h,g,x,m,new Le)),d&&(_.normal=wi.getInterpolatedAttribute(d,h,g,x,m,new ut),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const v={a:h,b:g,c:x,normal:new ut,materialIndex:0};wi.getNormal(Qu,Ju,$u,v.normal),_.face=v,_.barycoord=m}return _}class dl extends Aa{constructor(n=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const g=[],x=[],_=[],m=[];let v=0,M=0;T("z","y","x",-1,-1,s,a,n,d,f,0),T("z","y","x",1,-1,s,a,-n,d,f,1),T("x","z","y",1,1,n,s,a,u,d,2),T("x","z","y",1,-1,n,s,-a,u,d,3),T("x","y","z",1,-1,n,a,s,u,f,4),T("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(g),this.setAttribute("position",new Wi(x,3)),this.setAttribute("normal",new Wi(_,3)),this.setAttribute("uv",new Wi(m,2));function T(C,y,S,z,L,P,V,U,O,W,w){const R=P/O,G=V/W,J=P/2,rt=V/2,pt=U/2,lt=O+1,Y=W+1;let st=0,K=0;const gt=new ut;for(let _t=0;_t<Y;_t++){const qt=_t*G-rt;for(let ce=0;ce<lt;ce++){const Me=ce*R-J;gt[C]=Me*z,gt[y]=qt*L,gt[S]=pt,x.push(gt.x,gt.y,gt.z),gt[C]=0,gt[y]=0,gt[S]=U>0?1:-1,_.push(gt.x,gt.y,gt.z),m.push(ce/O),m.push(1-_t/W),st+=1}}for(let _t=0;_t<W;_t++)for(let qt=0;qt<O;qt++){const ce=v+qt+lt*_t,Me=v+qt+lt*(_t+1),I=v+(qt+1)+lt*(_t+1),ft=v+(qt+1)+lt*_t;g.push(ce,Me,ft),g.push(Me,I,ft),K+=6}h.addGroup(M,K,w),M+=K,v+=st}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new dl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function Js(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Fn(o){const n={};for(let a=0;a<o.length;a++){const s=Js(o[a]);for(const u in s)n[u]=s[u]}return n}function v3(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function cv(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Ne.workingColorSpace}const S3={clone:Js,merge:Fn};var y3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ta extends fl{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y3,this.fragmentShader=M3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=Js(n.uniforms),this.uniformsGroups=v3(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(n).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class fv extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const sr=new ut,m_=new Le,x_=new Le;class _i extends fv{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=mp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(Jd*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return mp*2*Math.atan(Math.tan(Jd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(sr.x,sr.y).multiplyScalar(-n/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(sr.x,sr.y).multiplyScalar(-n/sr.z)}getViewSize(n,a){return this.getViewBounds(n,m_,x_),a.subVectors(x_,m_)}setViewOffset(n,a,s,u,f,d){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(Jd*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,x=d.fullHeight;f+=d.offsetX*u/g,a-=d.offsetY*s/x,u*=d.width/g,s*=d.height/x}const h=this.filmOffset;h!==0&&(f+=n*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Xs=-90,qs=1;class b3 extends wn{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new _i(Xs,qs,n,a);u.layers=this.layers,this.add(u);const f=new _i(Xs,qs,n,a);f.layers=this.layers,this.add(f);const d=new _i(Xs,qs,n,a);d.layers=this.layers,this.add(d);const h=new _i(Xs,qs,n,a);h.layers=this.layers,this.add(h);const g=new _i(Xs,qs,n,a);g.layers=this.layers,this.add(g);const x=new _i(Xs,qs,n,a);x.layers=this.layers,this.add(x)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,g]=a;for(const x of a)this.remove(x);if(n===Yi)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(n===pc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const x of a)this.add(x),x.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,x,_]=this.children,m=n.getRenderTarget(),v=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),T=n.xr.enabled;n.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,d),n.setRenderTarget(s,2,u),n.render(a,h),n.setRenderTarget(s,3,u),n.render(a,g),n.setRenderTarget(s,4,u),n.render(a,x),s.texture.generateMipmaps=C,n.setRenderTarget(s,5,u),n.render(a,_),n.setRenderTarget(m,v,M),n.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class dv extends Hn{constructor(n=[],a=js,s,u,f,d,h,g,x,_){super(n,a,s,u,f,d,h,g,x,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class E3 extends kr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new dv(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new dl(5,5,5),f=new Ta({name:"CubemapFromEquirect",uniforms:Js(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Zn,blending:ba});f.uniforms.tEquirect.value=a;const d=new Ki(u,f),h=a.minFilter;return a.minFilter===qr&&(a.minFilter=vi),new b3(1,10,this).update(n,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(a,s,u);n.setRenderTarget(f)}}class ic extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const T3={type:"move"};class Sh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ic,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ic,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ic,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,d=null;const h=this._targetRay,g=this._grip,x=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(x&&n.hand){d=!0;for(const C of n.hand.values()){const y=a.getJointPose(C,s),S=this._getHandJoint(x,C);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const _=x.joints["index-finger-tip"],m=x.joints["thumb-tip"],v=_.position.distanceTo(m.position),M=.02,T=.005;x.inputState.pinching&&v>M+T?(x.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!x.inputState.pinching&&v<=M-T&&(x.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else g!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));h!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(T3)))}return h!==null&&(h.visible=u!==null),g!==null&&(g.visible=f!==null),x!==null&&(x.visible=d!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new ic;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class Cp{constructor(n,a=1,s=1e3){this.isFog=!0,this.name="",this.color=new De(n),this.near=a,this.far=s}clone(){return new Cp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class A3 extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class R3 extends Hn{constructor(n=null,a=1,s=1,u,f,d,h,g,x=si,_=si,m,v){super(null,d,h,g,x,_,u,f,m,v),this.isDataTexture=!0,this.image={data:n,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const yh=new ut,C3=new ut,w3=new pe;class Gr{constructor(n=new ut(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=yh.subVectors(s,a).cross(C3.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(yh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||w3.getNormalMatrix(n),u=this.coplanarPoint(yh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Br=new Rp,D3=new Le(.5,.5),ac=new ut;class wp{constructor(n=new Gr,a=new Gr,s=new Gr,u=new Gr,f=new Gr,d=new Gr){this.planes=[n,a,s,u,f,d]}set(n,a,s,u,f,d){const h=this.planes;return h[0].copy(n),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Yi,s=!1){const u=this.planes,f=n.elements,d=f[0],h=f[1],g=f[2],x=f[3],_=f[4],m=f[5],v=f[6],M=f[7],T=f[8],C=f[9],y=f[10],S=f[11],z=f[12],L=f[13],P=f[14],V=f[15];if(u[0].setComponents(x-d,M-_,S-T,V-z).normalize(),u[1].setComponents(x+d,M+_,S+T,V+z).normalize(),u[2].setComponents(x+h,M+m,S+C,V+L).normalize(),u[3].setComponents(x-h,M-m,S-C,V-L).normalize(),s)u[4].setComponents(g,v,y,P).normalize(),u[5].setComponents(x-g,M-v,S-y,V-P).normalize();else if(u[4].setComponents(x-g,M-v,S-y,V-P).normalize(),a===Yi)u[5].setComponents(x+g,M+v,S+y,V+P).normalize();else if(a===pc)u[5].setComponents(g,v,y,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Br.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(n){Br.center.set(0,0,0);const a=D3.distanceTo(n.center);return Br.radius=.7071067811865476+a,Br.applyMatrix4(n.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(ac.x=u.normal.x>0?n.max.x:n.min.x,ac.y=u.normal.y>0?n.max.y:n.min.y,ac.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(ac)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hv extends Hn{constructor(n,a,s=Yr,u,f,d,h=si,g=si,x,_=rl,m=1){if(_!==rl&&_!==sl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:n,height:a,depth:m};super(v,u,f,d,h,g,_,s,x),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new Ap(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class pv extends Hn{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class Dp extends Aa{constructor(n=1,a=1,s=1,u=32,f=1,d=!1,h=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:n,radiusBottom:a,height:s,radialSegments:u,heightSegments:f,openEnded:d,thetaStart:h,thetaLength:g};const x=this;u=Math.floor(u),f=Math.floor(f);const _=[],m=[],v=[],M=[];let T=0;const C=[],y=s/2;let S=0;z(),d===!1&&(n>0&&L(!0),a>0&&L(!1)),this.setIndex(_),this.setAttribute("position",new Wi(m,3)),this.setAttribute("normal",new Wi(v,3)),this.setAttribute("uv",new Wi(M,2));function z(){const P=new ut,V=new ut;let U=0;const O=(a-n)/s;for(let W=0;W<=f;W++){const w=[],R=W/f,G=R*(a-n)+n;for(let J=0;J<=u;J++){const rt=J/u,pt=rt*g+h,lt=Math.sin(pt),Y=Math.cos(pt);V.x=G*lt,V.y=-R*s+y,V.z=G*Y,m.push(V.x,V.y,V.z),P.set(lt,O,Y).normalize(),v.push(P.x,P.y,P.z),M.push(rt,1-R),w.push(T++)}C.push(w)}for(let W=0;W<u;W++)for(let w=0;w<f;w++){const R=C[w][W],G=C[w+1][W],J=C[w+1][W+1],rt=C[w][W+1];(n>0||w!==0)&&(_.push(R,G,rt),U+=3),(a>0||w!==f-1)&&(_.push(G,J,rt),U+=3)}x.addGroup(S,U,0),S+=U}function L(P){const V=T,U=new Le,O=new ut;let W=0;const w=P===!0?n:a,R=P===!0?1:-1;for(let J=1;J<=u;J++)m.push(0,y*R,0),v.push(0,R,0),M.push(.5,.5),T++;const G=T;for(let J=0;J<=u;J++){const pt=J/u*g+h,lt=Math.cos(pt),Y=Math.sin(pt);O.x=w*Y,O.y=y*R,O.z=w*lt,m.push(O.x,O.y,O.z),v.push(0,R,0),U.x=lt*.5+.5,U.y=Y*.5*R+.5,M.push(U.x,U.y),T++}for(let J=0;J<u;J++){const rt=V+J,pt=G+J;P===!0?_.push(pt,pt+1,rt):_.push(pt+1,pt,rt),W+=3}x.addGroup(S,W,P===!0?1:2),S+=W}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Dp(n.radiusTop,n.radiusBottom,n.height,n.radialSegments,n.heightSegments,n.openEnded,n.thetaStart,n.thetaLength)}}class hl extends Aa{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,d=a/2,h=Math.floor(s),g=Math.floor(u),x=h+1,_=g+1,m=n/h,v=a/g,M=[],T=[],C=[],y=[];for(let S=0;S<_;S++){const z=S*v-d;for(let L=0;L<x;L++){const P=L*m-f;T.push(P,-z,0),C.push(0,0,1),y.push(L/h),y.push(1-S/g)}}for(let S=0;S<g;S++)for(let z=0;z<h;z++){const L=z+x*S,P=z+x*(S+1),V=z+1+x*(S+1),U=z+1+x*S;M.push(L,P,U),M.push(P,V,U)}this.setIndex(M),this.setAttribute("position",new Wi(T,3)),this.setAttribute("normal",new Wi(C,3)),this.setAttribute("uv",new Wi(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new hl(n.width,n.height,n.widthSegments,n.heightSegments)}}class g_ extends fl{constructor(n){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ev,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.defines={STANDARD:""},this.color.copy(n.color),this.roughness=n.roughness,this.metalness=n.metalness,this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.emissive.copy(n.emissive),this.emissiveMap=n.emissiveMap,this.emissiveIntensity=n.emissiveIntensity,this.bumpMap=n.bumpMap,this.bumpScale=n.bumpScale,this.normalMap=n.normalMap,this.normalMapType=n.normalMapType,this.normalScale.copy(n.normalScale),this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.roughnessMap=n.roughnessMap,this.metalnessMap=n.metalnessMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.envMapIntensity=n.envMapIntensity,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.flatShading=n.flatShading,this.fog=n.fog,this}}class U3 extends fl{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=VM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class N3 extends fl{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class mv extends wn{constructor(n,a=1){super(),this.isLight=!0,this.type="Light",this.color=new De(n),this.intensity=a}dispose(){}copy(n,a){return super.copy(n,a),this.color.copy(n.color),this.intensity=n.intensity,this}toJSON(n){const a=super.toJSON(n);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}}class L3 extends mv{constructor(n,a,s){super(n,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(a)}copy(n,a){return super.copy(n,a),this.groundColor.copy(n.groundColor),this}}const Mh=new on,__=new ut,v_=new ut;class O3{constructor(n){this.camera=n,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Zi,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wp,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(n){const a=this.camera,s=this.matrix;__.setFromMatrixPosition(n.matrixWorld),a.position.copy(__),v_.setFromMatrixPosition(n.target.matrixWorld),a.lookAt(v_),a.updateMatrixWorld(),Mh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mh,a.coordinateSystem,a.reversedDepth),a.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Mh)}getViewport(n){return this._viewports[n]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(n){return this.camera=n.camera.clone(),this.intensity=n.intensity,this.bias=n.bias,this.radius=n.radius,this.autoUpdate=n.autoUpdate,this.needsUpdate=n.needsUpdate,this.normalBias=n.normalBias,this.blurSamples=n.blurSamples,this.mapSize.copy(n.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const n={};return this.intensity!==1&&(n.intensity=this.intensity),this.bias!==0&&(n.bias=this.bias),this.normalBias!==0&&(n.normalBias=this.normalBias),this.radius!==1&&(n.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(n.mapSize=this.mapSize.toArray()),n.camera=this.camera.toJSON(!1).object,delete n.camera.matrix,n}}class xv extends fv{constructor(n=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,d=s+n,h=u+a,g=u-a;if(this.view!==null&&this.view.enabled){const x=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=x*this.view.offsetX,d=f+x*this.view.width,h-=_*this.view.offsetY,g=h-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class z3 extends O3{constructor(){super(new xv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class P3 extends mv{constructor(n,a){super(n,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new z3}dispose(){this.shadow.dispose()}copy(n){return super.copy(n),this.target=n.target.clone(),this.shadow=n.shadow.clone(),this}}class I3 extends _i{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}function S_(o,n,a,s){const u=B3(s);switch(a){case J_:return o*n;case tv:return o*n/u.components*u.byteLength;case Mp:return o*n/u.components*u.byteLength;case bp:return o*n*2/u.components*u.byteLength;case Ep:return o*n*2/u.components*u.byteLength;case $_:return o*n*3/u.components*u.byteLength;case Di:return o*n*4/u.components*u.byteLength;case Tp:return o*n*4/u.components*u.byteLength;case lc:case uc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case cc:case fc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Vh:case qh:return Math.max(o,16)*Math.max(n,8)/4;case Gh:case Xh:return Math.max(o,8)*Math.max(n,8)/2;case Yh:case kh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Wh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Zh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case jh:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case Kh:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case Qh:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case Jh:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case $h:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case tp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case ep:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case np:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case ip:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case ap:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case rp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case sp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case op:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case lp:case up:case cp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case fp:case dp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case hp:case pp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function B3(o){switch(o){case Zi:case Z_:return{byteLength:1,components:1};case il:case j_:case $s:return{byteLength:2,components:1};case Sp:case yp:return{byteLength:2,components:4};case Yr:case vp:case Ma:return{byteLength:4,components:1};case K_:case Q_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_p}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_p);function gv(){let o=null,n=!1,a=null,s=null;function u(f,d){a(f,d),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function F3(o){const n=new WeakMap;function a(h,g){const x=h.array,_=h.usage,m=x.byteLength,v=o.createBuffer();o.bindBuffer(g,v),o.bufferData(g,x,_),h.onUploadCallback();let M;if(x instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&x instanceof Float16Array)M=o.HALF_FLOAT;else if(x instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(x instanceof Int16Array)M=o.SHORT;else if(x instanceof Uint32Array)M=o.UNSIGNED_INT;else if(x instanceof Int32Array)M=o.INT;else if(x instanceof Int8Array)M=o.BYTE;else if(x instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:v,type:M,bytesPerElement:x.BYTES_PER_ELEMENT,version:h.version,size:m}}function s(h,g,x){const _=g.array,m=g.updateRanges;if(o.bindBuffer(x,h),m.length===0)o.bufferSubData(x,0,_);else{m.sort((M,T)=>M.start-T.start);let v=0;for(let M=1;M<m.length;M++){const T=m[v],C=m[M];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++v,m[v]=C)}m.length=v+1;for(let M=0,T=m.length;M<T;M++){const C=m[M];o.bufferSubData(x,C.start*_.BYTES_PER_ELEMENT,_,C.start,C.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=n.get(h);g&&(o.deleteBuffer(g.buffer),n.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=n.get(h);(!_||_.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const x=n.get(h);if(x===void 0)n.set(h,a(h,g));else if(x.version<h.version){if(x.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(x.buffer,h,g),x.version=h.version}}return{get:u,remove:f,update:d}}var H3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G3=`#ifdef USE_ALPHAHASH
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
#endif`,V3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k3=`#ifdef USE_AOMAP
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
#endif`,W3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z3=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,j3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$3=`#ifdef USE_IRIDESCENCE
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
#endif`,tb=`#ifdef USE_BUMPMAP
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
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ob=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ub=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,cb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fb=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,db=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xb="gl_FragColor = linearToOutputTexel( gl_FragColor );",gb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_b=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,vb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Sb=`#ifdef USE_ENVMAP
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
#endif`,yb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mb=`#ifdef USE_ENVMAP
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
#endif`,bb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ab=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rb=`#ifdef USE_GRADIENTMAP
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
}`,Cb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ub=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Nb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Lb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ib=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Bb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,Fb=`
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
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jb=`#if defined( USE_POINTS_UV )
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
#endif`,Kb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$b=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eE=`#ifdef USE_MORPHTARGETS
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
#endif`,nE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,aE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lE=`#ifdef USE_NORMALMAP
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
#endif`,uE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,mE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_E=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,SE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ME=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,bE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,EE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,TE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,AE=`#ifdef USE_SKINNING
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
#endif`,RE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,CE=`#ifdef USE_SKINNING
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
#endif`,wE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,UE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,LE=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,OE=`#ifdef USE_TRANSMISSION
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
#endif`,zE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const FE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HE=`uniform sampler2D t2D;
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
}`,GE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YE=`#include <common>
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
}`,kE=`#if DEPTH_PACKING == 3200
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
}`,WE=`#define DISTANCE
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
}`,ZE=`#define DISTANCE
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
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QE=`uniform float scale;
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
}`,JE=`uniform vec3 diffuse;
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
}`,$E=`#include <common>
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#define LAMBERT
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
}`,n1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,i1=`#define MATCAP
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
}`,a1=`#define MATCAP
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
}`,r1=`#define NORMAL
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
}`,s1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,o1=`#define PHONG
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
}`,l1=`#define PHONG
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
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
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
}`,u1=`#define STANDARD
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
}`,c1=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,f1=`#define TOON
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
}`,d1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,h1=`uniform float size;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,x1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,g1=`uniform float rotation;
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
}`,_1=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:H3,alphahash_pars_fragment:G3,alphamap_fragment:V3,alphamap_pars_fragment:X3,alphatest_fragment:q3,alphatest_pars_fragment:Y3,aomap_fragment:k3,aomap_pars_fragment:W3,batching_pars_vertex:Z3,batching_vertex:j3,begin_vertex:K3,beginnormal_vertex:Q3,bsdfs:J3,iridescence_fragment:$3,bumpmap_pars_fragment:tb,clipping_planes_fragment:eb,clipping_planes_pars_fragment:nb,clipping_planes_pars_vertex:ib,clipping_planes_vertex:ab,color_fragment:rb,color_pars_fragment:sb,color_pars_vertex:ob,color_vertex:lb,common:ub,cube_uv_reflection_fragment:cb,defaultnormal_vertex:fb,displacementmap_pars_vertex:db,displacementmap_vertex:hb,emissivemap_fragment:pb,emissivemap_pars_fragment:mb,colorspace_fragment:xb,colorspace_pars_fragment:gb,envmap_fragment:_b,envmap_common_pars_fragment:vb,envmap_pars_fragment:Sb,envmap_pars_vertex:yb,envmap_physical_pars_fragment:Nb,envmap_vertex:Mb,fog_vertex:bb,fog_pars_vertex:Eb,fog_fragment:Tb,fog_pars_fragment:Ab,gradientmap_pars_fragment:Rb,lightmap_pars_fragment:Cb,lights_lambert_fragment:wb,lights_lambert_pars_fragment:Db,lights_pars_begin:Ub,lights_toon_fragment:Lb,lights_toon_pars_fragment:Ob,lights_phong_fragment:zb,lights_phong_pars_fragment:Pb,lights_physical_fragment:Ib,lights_physical_pars_fragment:Bb,lights_fragment_begin:Fb,lights_fragment_maps:Hb,lights_fragment_end:Gb,logdepthbuf_fragment:Vb,logdepthbuf_pars_fragment:Xb,logdepthbuf_pars_vertex:qb,logdepthbuf_vertex:Yb,map_fragment:kb,map_pars_fragment:Wb,map_particle_fragment:Zb,map_particle_pars_fragment:jb,metalnessmap_fragment:Kb,metalnessmap_pars_fragment:Qb,morphinstance_vertex:Jb,morphcolor_vertex:$b,morphnormal_vertex:tE,morphtarget_pars_vertex:eE,morphtarget_vertex:nE,normal_fragment_begin:iE,normal_fragment_maps:aE,normal_pars_fragment:rE,normal_pars_vertex:sE,normal_vertex:oE,normalmap_pars_fragment:lE,clearcoat_normal_fragment_begin:uE,clearcoat_normal_fragment_maps:cE,clearcoat_pars_fragment:fE,iridescence_pars_fragment:dE,opaque_fragment:hE,packing:pE,premultiplied_alpha_fragment:mE,project_vertex:xE,dithering_fragment:gE,dithering_pars_fragment:_E,roughnessmap_fragment:vE,roughnessmap_pars_fragment:SE,shadowmap_pars_fragment:yE,shadowmap_pars_vertex:ME,shadowmap_vertex:bE,shadowmask_pars_fragment:EE,skinbase_vertex:TE,skinning_pars_vertex:AE,skinning_vertex:RE,skinnormal_vertex:CE,specularmap_fragment:wE,specularmap_pars_fragment:DE,tonemapping_fragment:UE,tonemapping_pars_fragment:NE,transmission_fragment:LE,transmission_pars_fragment:OE,uv_pars_fragment:zE,uv_pars_vertex:PE,uv_vertex:IE,worldpos_vertex:BE,background_vert:FE,background_frag:HE,backgroundCube_vert:GE,backgroundCube_frag:VE,cube_vert:XE,cube_frag:qE,depth_vert:YE,depth_frag:kE,distanceRGBA_vert:WE,distanceRGBA_frag:ZE,equirect_vert:jE,equirect_frag:KE,linedashed_vert:QE,linedashed_frag:JE,meshbasic_vert:$E,meshbasic_frag:t1,meshlambert_vert:e1,meshlambert_frag:n1,meshmatcap_vert:i1,meshmatcap_frag:a1,meshnormal_vert:r1,meshnormal_frag:s1,meshphong_vert:o1,meshphong_frag:l1,meshphysical_vert:u1,meshphysical_frag:c1,meshtoon_vert:f1,meshtoon_frag:d1,points_vert:h1,points_frag:p1,shadow_vert:m1,shadow_frag:x1,sprite_vert:g1,sprite_frag:_1},zt={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},qi={basic:{uniforms:Fn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Fn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new De(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Fn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Fn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Fn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new De(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Fn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Fn([zt.points,zt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Fn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Fn([zt.common,zt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Fn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Fn([zt.sprite,zt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Fn([zt.common,zt.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Fn([zt.lights,zt.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};qi.physical={uniforms:Fn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const rc={r:0,b:0,g:0},Fr=new ji,v1=new on;function S1(o,n,a,s,u,f,d){const h=new De(0);let g=f===!0?0:1,x,_,m=null,v=0,M=null;function T(L){let P=L.isScene===!0?L.background:null;return P&&P.isTexture&&(P=(L.backgroundBlurriness>0?a:n).get(P)),P}function C(L){let P=!1;const V=T(L);V===null?S(h,g):V&&V.isColor&&(S(V,1),P=!0);const U=o.xr.getEnvironmentBlendMode();U==="additive"?s.buffers.color.setClear(0,0,0,1,d):U==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||P)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(L,P){const V=T(P);V&&(V.isCubeTexture||V.mapping===xc)?(_===void 0&&(_=new Ki(new dl(1,1,1),new Ta({name:"BackgroundCubeMaterial",uniforms:Js(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(U,O,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(_)),Fr.copy(P.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),_.material.uniforms.envMap.value=V,_.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(Fr)),_.material.toneMapped=Ne.getTransfer(V.colorSpace)!==qe,(m!==V||v!==V.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,m=V,v=V.version,M=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null)):V&&V.isTexture&&(x===void 0&&(x=new Ki(new hl(2,2),new Ta({name:"BackgroundMaterial",uniforms:Js(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),Object.defineProperty(x.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(x)),x.material.uniforms.t2D.value=V,x.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,x.material.toneMapped=Ne.getTransfer(V.colorSpace)!==qe,V.matrixAutoUpdate===!0&&V.updateMatrix(),x.material.uniforms.uvTransform.value.copy(V.matrix),(m!==V||v!==V.version||M!==o.toneMapping)&&(x.material.needsUpdate=!0,m=V,v=V.version,M=o.toneMapping),x.layers.enableAll(),L.unshift(x,x.geometry,x.material,0,0,null))}function S(L,P){L.getRGB(rc,cv(o)),s.buffers.color.setClear(rc.r,rc.g,rc.b,P,d)}function z(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0)}return{getClearColor:function(){return h},setClearColor:function(L,P=1){h.set(L),g=P,S(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(L){g=L,S(h,g)},render:C,addToRenderList:y,dispose:z}}function y1(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=v(null);let f=u,d=!1;function h(R,G,J,rt,pt){let lt=!1;const Y=m(rt,J,G);f!==Y&&(f=Y,x(f.object)),lt=M(R,rt,J,pt),lt&&T(R,rt,J,pt),pt!==null&&n.update(pt,o.ELEMENT_ARRAY_BUFFER),(lt||d)&&(d=!1,P(R,G,J,rt),pt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(pt).buffer))}function g(){return o.createVertexArray()}function x(R){return o.bindVertexArray(R)}function _(R){return o.deleteVertexArray(R)}function m(R,G,J){const rt=J.wireframe===!0;let pt=s[R.id];pt===void 0&&(pt={},s[R.id]=pt);let lt=pt[G.id];lt===void 0&&(lt={},pt[G.id]=lt);let Y=lt[rt];return Y===void 0&&(Y=v(g()),lt[rt]=Y),Y}function v(R){const G=[],J=[],rt=[];for(let pt=0;pt<a;pt++)G[pt]=0,J[pt]=0,rt[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:J,attributeDivisors:rt,object:R,attributes:{},index:null}}function M(R,G,J,rt){const pt=f.attributes,lt=G.attributes;let Y=0;const st=J.getAttributes();for(const K in st)if(st[K].location>=0){const _t=pt[K];let qt=lt[K];if(qt===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(qt=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(qt=R.instanceColor)),_t===void 0||_t.attribute!==qt||qt&&_t.data!==qt.data)return!0;Y++}return f.attributesNum!==Y||f.index!==rt}function T(R,G,J,rt){const pt={},lt=G.attributes;let Y=0;const st=J.getAttributes();for(const K in st)if(st[K].location>=0){let _t=lt[K];_t===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(_t=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(_t=R.instanceColor));const qt={};qt.attribute=_t,_t&&_t.data&&(qt.data=_t.data),pt[K]=qt,Y++}f.attributes=pt,f.attributesNum=Y,f.index=rt}function C(){const R=f.newAttributes;for(let G=0,J=R.length;G<J;G++)R[G]=0}function y(R){S(R,0)}function S(R,G){const J=f.newAttributes,rt=f.enabledAttributes,pt=f.attributeDivisors;J[R]=1,rt[R]===0&&(o.enableVertexAttribArray(R),rt[R]=1),pt[R]!==G&&(o.vertexAttribDivisor(R,G),pt[R]=G)}function z(){const R=f.newAttributes,G=f.enabledAttributes;for(let J=0,rt=G.length;J<rt;J++)G[J]!==R[J]&&(o.disableVertexAttribArray(J),G[J]=0)}function L(R,G,J,rt,pt,lt,Y){Y===!0?o.vertexAttribIPointer(R,G,J,pt,lt):o.vertexAttribPointer(R,G,J,rt,pt,lt)}function P(R,G,J,rt){C();const pt=rt.attributes,lt=J.getAttributes(),Y=G.defaultAttributeValues;for(const st in lt){const K=lt[st];if(K.location>=0){let gt=pt[st];if(gt===void 0&&(st==="instanceMatrix"&&R.instanceMatrix&&(gt=R.instanceMatrix),st==="instanceColor"&&R.instanceColor&&(gt=R.instanceColor)),gt!==void 0){const _t=gt.normalized,qt=gt.itemSize,ce=n.get(gt);if(ce===void 0)continue;const Me=ce.buffer,I=ce.type,ft=ce.bytesPerElement,$=I===o.INT||I===o.UNSIGNED_INT||gt.gpuType===vp;if(gt.isInterleavedBufferAttribute){const nt=gt.data,yt=nt.stride,Ot=gt.offset;if(nt.isInstancedInterleavedBuffer){for(let At=0;At<K.locationSize;At++)S(K.location+At,nt.meshPerAttribute);R.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let At=0;At<K.locationSize;At++)y(K.location+At);o.bindBuffer(o.ARRAY_BUFFER,Me);for(let At=0;At<K.locationSize;At++)L(K.location+At,qt/K.locationSize,I,_t,yt*ft,(Ot+qt/K.locationSize*At)*ft,$)}else{if(gt.isInstancedBufferAttribute){for(let nt=0;nt<K.locationSize;nt++)S(K.location+nt,gt.meshPerAttribute);R.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let nt=0;nt<K.locationSize;nt++)y(K.location+nt);o.bindBuffer(o.ARRAY_BUFFER,Me);for(let nt=0;nt<K.locationSize;nt++)L(K.location+nt,qt/K.locationSize,I,_t,qt*ft,qt/K.locationSize*nt*ft,$)}}else if(Y!==void 0){const _t=Y[st];if(_t!==void 0)switch(_t.length){case 2:o.vertexAttrib2fv(K.location,_t);break;case 3:o.vertexAttrib3fv(K.location,_t);break;case 4:o.vertexAttrib4fv(K.location,_t);break;default:o.vertexAttrib1fv(K.location,_t)}}}}z()}function V(){W();for(const R in s){const G=s[R];for(const J in G){const rt=G[J];for(const pt in rt)_(rt[pt].object),delete rt[pt];delete G[J]}delete s[R]}}function U(R){if(s[R.id]===void 0)return;const G=s[R.id];for(const J in G){const rt=G[J];for(const pt in rt)_(rt[pt].object),delete rt[pt];delete G[J]}delete s[R.id]}function O(R){for(const G in s){const J=s[G];if(J[R.id]===void 0)continue;const rt=J[R.id];for(const pt in rt)_(rt[pt].object),delete rt[pt];delete J[R.id]}}function W(){w(),d=!0,f!==u&&(f=u,x(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:W,resetDefaultState:w,dispose:V,releaseStatesOfGeometry:U,releaseStatesOfProgram:O,initAttributes:C,enableAttribute:y,disableUnusedAttributes:z}}function M1(o,n,a){let s;function u(x){s=x}function f(x,_){o.drawArrays(s,x,_),a.update(_,s,1)}function d(x,_,m){m!==0&&(o.drawArraysInstanced(s,x,_,m),a.update(_,s,m))}function h(x,_,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,x,0,_,0,m);let M=0;for(let T=0;T<m;T++)M+=_[T];a.update(M,s,1)}function g(x,_,m,v){if(m===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<x.length;T++)d(x[T],_[T],v[T]);else{M.multiDrawArraysInstancedWEBGL(s,x,0,_,0,v,0,m);let T=0;for(let C=0;C<m;C++)T+=_[C]*v[C];a.update(T,s,1)}}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=g}function b1(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const O=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(O){return!(O!==Di&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(O){const W=O===$s&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(O!==Zi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Ma&&!W)}function g(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let x=a.precision!==void 0?a.precision:"highp";const _=g(x);_!==x&&(he("WebGLRenderer:",x,"not supported, using",_,"instead."),x=_);const m=a.logarithmicDepthBuffer===!0,v=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),P=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=T>0,U=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:x,logarithmicDepthBuffer:m,reversedDepthBuffer:v,maxTextures:M,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:z,maxVaryings:L,maxFragmentUniforms:P,vertexTextures:V,maxSamples:U}}function E1(o){const n=this;let a=null,s=0,u=!1,f=!1;const d=new Gr,h=new pe,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(m,v){const M=m.length!==0||v||s!==0||u;return u=v,s=m.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,v){a=_(m,v,0)},this.setState=function(m,v,M){const T=m.clippingPlanes,C=m.clipIntersection,y=m.clipShadows,S=o.get(m);if(!u||T===null||T.length===0||f&&!y)f?_(null):x();else{const z=f?0:s,L=z*4;let P=S.clippingState||null;g.value=P,P=_(T,v,L,M);for(let V=0;V!==L;++V)P[V]=a[V];S.clippingState=P,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=z}};function x(){g.value!==a&&(g.value=a,g.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function _(m,v,M,T){const C=m!==null?m.length:0;let y=null;if(C!==0){if(y=g.value,T!==!0||y===null){const S=M+C*4,z=v.matrixWorldInverse;h.getNormalMatrix(z),(y===null||y.length<S)&&(y=new Float32Array(S));for(let L=0,P=M;L!==C;++L,P+=4)d.copy(m[L]).applyMatrix4(z,h),d.normal.toArray(y,P),y[P+3]=d.constant}g.value=y,g.needsUpdate=!0}return n.numPlanes=C,n.numIntersection=0,y}}function T1(o){let n=new WeakMap;function a(d,h){return h===Ih?d.mapping=js:h===Bh&&(d.mapping=Ks),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Ih||h===Bh)if(n.has(d)){const g=n.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const x=new E3(g.height);return x.fromEquirectangularTexture(o,d),n.set(d,x),d.addEventListener("dispose",u),a(x.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const g=n.get(h);g!==void 0&&(n.delete(h),g.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const lr=4,y_=[.125,.215,.35,.446,.526,.582],Xr=20,A1=256,el=new xv,M_=new De;let bh=null,Eh=0,Th=0,Ah=!1;const R1=new ut;class b_{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,a=0,s=.1,u=100,f={}){const{size:d=256,position:h=R1}=f;bh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(n,s,u,g,h),a>0&&this._blur(g,0,0,a),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=A_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=T_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(bh,Eh,Th),this._renderer.xr.enabled=Ah,n.scissorTest=!1,Ys(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===js||n.mapping===Ks?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),bh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:$s,format:Di,colorSpace:Qs,depthBuffer:!1},u=E_(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=E_(n,a,s);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=C1(f)),this._blurMaterial=D1(f,n,a),this._ggxMaterial=w1(f,n,a)}return u}_compileMaterial(n){const a=new Ki(new Aa,n);this._renderer.compile(a,el)}_sceneToCubeUV(n,a,s,u,f){const g=new _i(90,1,a,s),x=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],m=this._renderer,v=m.autoClear,M=m.toneMapping;m.getClearColor(M_),m.toneMapping=ur,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(u),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ki(new dl,new ov({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,y=C.material;let S=!1;const z=n.background;z?z.isColor&&(y.color.copy(z),n.background=null,S=!0):(y.color.copy(M_),S=!0);for(let L=0;L<6;L++){const P=L%3;P===0?(g.up.set(0,x[L],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+_[L],f.y,f.z)):P===1?(g.up.set(0,0,x[L]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+_[L],f.z)):(g.up.set(0,x[L],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+_[L]));const V=this._cubeSize;Ys(u,P*V,L>2?V:0,V,V),m.setRenderTarget(u),S&&m.render(C,g),m.render(n,g)}m.toneMapping=M,m.autoClear=v,n.background=z}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===js||n.mapping===Ks;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=A_()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=T_());const f=u?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=f;const h=f.uniforms;h.envMap.value=n;const g=this._cubeSize;Ys(a,0,0,3*g,2*g),s.setRenderTarget(a),s.render(d,el)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodMeshes.length;for(let f=1;f<u;f++)this._applyGGXFilter(n,f-1,f);a.autoClear=s}_applyGGXFilter(n,a,s){const u=this._renderer,f=this._pingPongRenderTarget,d=this._ggxMaterial,h=this._lodMeshes[s];h.material=d;const g=d.uniforms,x=s/(this._lodMeshes.length-1),_=a/(this._lodMeshes.length-1),m=Math.sqrt(x*x-_*_),v=.05+x*.95,M=m*v,{_lodMax:T}=this,C=this._sizeLods[s],y=3*C*(s>T-lr?s-T+lr:0),S=4*(this._cubeSize-C);g.envMap.value=n.texture,g.roughness.value=M,g.mipInt.value=T-a,Ys(f,y,S,3*C,2*C),u.setRenderTarget(f),u.render(h,el),g.envMap.value=f.texture,g.roughness.value=0,g.mipInt.value=T-s,Ys(n,y,S,3*C,2*C),u.setRenderTarget(n),u.render(h,el)}_blur(n,a,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(n,d,a,s,u,"latitudinal",f),this._halfBlur(d,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,d,h){const g=this._renderer,x=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&sn("blur direction must be either latitudinal or longitudinal!");const _=3,m=this._lodMeshes[u];m.material=x;const v=x.uniforms,M=this._sizeLods[s]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Xr-1),C=f/T,y=isFinite(f)?1+Math.floor(_*C):Xr;y>Xr&&he(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Xr}`);const S=[];let z=0;for(let O=0;O<Xr;++O){const W=O/C,w=Math.exp(-W*W/2);S.push(w),O===0?z+=w:O<y&&(z+=2*w)}for(let O=0;O<S.length;O++)S[O]=S[O]/z;v.envMap.value=n.texture,v.samples.value=y,v.weights.value=S,v.latitudinal.value=d==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:L}=this;v.dTheta.value=T,v.mipInt.value=L-s;const P=this._sizeLods[u],V=3*P*(u>L-lr?u-L+lr:0),U=4*(this._cubeSize-P);Ys(a,V,U,3*P,2*P),g.setRenderTarget(a),g.render(m,el)}}function C1(o){const n=[],a=[],s=[];let u=o;const f=o-lr+1+y_.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);n.push(h);let g=1/h;d>o-lr?g=y_[d-o+lr-1]:d===0&&(g=0),a.push(g);const x=1/(h-2),_=-x,m=1+x,v=[_,_,m,_,m,m,_,_,m,m,_,m],M=6,T=6,C=3,y=2,S=1,z=new Float32Array(C*T*M),L=new Float32Array(y*T*M),P=new Float32Array(S*T*M);for(let U=0;U<M;U++){const O=U%3*2/3-1,W=U>2?0:-1,w=[O,W,0,O+2/3,W,0,O+2/3,W+1,0,O,W,0,O+2/3,W+1,0,O,W+1,0];z.set(w,C*T*U),L.set(v,y*T*U);const R=[U,U,U,U,U,U];P.set(R,S*T*U)}const V=new Aa;V.setAttribute("position",new ki(z,C)),V.setAttribute("uv",new ki(L,y)),V.setAttribute("faceIndex",new ki(P,S)),s.push(new Ki(V,null)),u>lr&&u--}return{lodMeshes:s,sizeLods:n,sigmas:a}}function E_(o,n,a){const s=new kr(o,n,a);return s.texture.mapping=xc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Ys(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function w1(o,n,a){return new Ta({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:A1,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:gc(),fragmentShader:`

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

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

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
		`,blending:ba,depthTest:!1,depthWrite:!1})}function D1(o,n,a){const s=new Float32Array(Xr),u=new ut(0,1,0);return new Ta({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:gc(),fragmentShader:`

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
		`,blending:ba,depthTest:!1,depthWrite:!1})}function T_(){return new Ta({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gc(),fragmentShader:`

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
		`,blending:ba,depthTest:!1,depthWrite:!1})}function A_(){return new Ta({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ba,depthTest:!1,depthWrite:!1})}function gc(){return`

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
	`}function U1(o){let n=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const g=h.mapping,x=g===Ih||g===Bh,_=g===js||g===Ks;if(x||_){let m=n.get(h);const v=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return a===null&&(a=new b_(o)),m=x?a.fromEquirectangular(h,m):a.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture;if(m!==void 0)return m.texture;{const M=h.image;return x&&M&&M.height>0||_&&M&&u(M)?(a===null&&(a=new b_(o)),m=x?a.fromEquirectangular(h):a.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function u(h){let g=0;const x=6;for(let _=0;_<x;_++)h[_]!==void 0&&g++;return g===x}function f(h){const g=h.target;g.removeEventListener("dispose",f);const x=n.get(g);x!==void 0&&(n.delete(g),x.dispose())}function d(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function N1(o){const n={};function a(s){if(n[s]!==void 0)return n[s];const u=o.getExtension(s);return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&ol("WebGLRenderer: "+s+" extension not supported."),u}}}function L1(o,n,a,s){const u={},f=new WeakMap;function d(m){const v=m.target;v.index!==null&&n.remove(v.index);for(const T in v.attributes)n.remove(v.attributes[T]);v.removeEventListener("dispose",d),delete u[v.id];const M=f.get(v);M&&(n.remove(M),f.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,a.memory.geometries--}function h(m,v){return u[v.id]===!0||(v.addEventListener("dispose",d),u[v.id]=!0,a.memory.geometries++),v}function g(m){const v=m.attributes;for(const M in v)n.update(v[M],o.ARRAY_BUFFER)}function x(m){const v=[],M=m.index,T=m.attributes.position;let C=0;if(M!==null){const z=M.array;C=M.version;for(let L=0,P=z.length;L<P;L+=3){const V=z[L+0],U=z[L+1],O=z[L+2];v.push(V,U,U,O,O,V)}}else if(T!==void 0){const z=T.array;C=T.version;for(let L=0,P=z.length/3-1;L<P;L+=3){const V=L+0,U=L+1,O=L+2;v.push(V,U,U,O,O,V)}}else return;const y=new(iv(v)?uv:lv)(v,1);y.version=C;const S=f.get(m);S&&n.remove(S),f.set(m,y)}function _(m){const v=f.get(m);if(v){const M=m.index;M!==null&&v.version<M.version&&x(m)}else x(m);return f.get(m)}return{get:h,update:g,getWireframeAttribute:_}}function O1(o,n,a){let s;function u(v){s=v}let f,d;function h(v){f=v.type,d=v.bytesPerElement}function g(v,M){o.drawElements(s,M,f,v*d),a.update(M,s,1)}function x(v,M,T){T!==0&&(o.drawElementsInstanced(s,M,f,v*d,T),a.update(M,s,T))}function _(v,M,T){if(T===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,v,0,T);let y=0;for(let S=0;S<T;S++)y+=M[S];a.update(y,s,1)}function m(v,M,T,C){if(T===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<v.length;S++)x(v[S]/d,M[S],C[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,v,0,C,0,T);let S=0;for(let z=0;z<T;z++)S+=M[z]*C[z];a.update(S,s,1)}}this.setMode=u,this.setIndex=h,this.render=g,this.renderInstances=x,this.renderMultiDraw=_,this.renderMultiDrawInstances=m}function z1(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:sn("WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function P1(o,n,a){const s=new WeakMap,u=new nn;function f(d,h,g){const x=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=_!==void 0?_.length:0;let v=s.get(h);if(v===void 0||v.count!==m){let R=function(){W.dispose(),s.delete(h),h.removeEventListener("dispose",R)};var M=R;v!==void 0&&v.texture.dispose();const T=h.morphAttributes.position!==void 0,C=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],z=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let P=0;T===!0&&(P=1),C===!0&&(P=2),y===!0&&(P=3);let V=h.attributes.position.count*P,U=1;V>n.maxTextureSize&&(U=Math.ceil(V/n.maxTextureSize),V=n.maxTextureSize);const O=new Float32Array(V*U*4*m),W=new av(O,V,U,m);W.type=Ma,W.needsUpdate=!0;const w=P*4;for(let G=0;G<m;G++){const J=S[G],rt=z[G],pt=L[G],lt=V*U*4*G;for(let Y=0;Y<J.count;Y++){const st=Y*w;T===!0&&(u.fromBufferAttribute(J,Y),O[lt+st+0]=u.x,O[lt+st+1]=u.y,O[lt+st+2]=u.z,O[lt+st+3]=0),C===!0&&(u.fromBufferAttribute(rt,Y),O[lt+st+4]=u.x,O[lt+st+5]=u.y,O[lt+st+6]=u.z,O[lt+st+7]=0),y===!0&&(u.fromBufferAttribute(pt,Y),O[lt+st+8]=u.x,O[lt+st+9]=u.y,O[lt+st+10]=u.z,O[lt+st+11]=pt.itemSize===4?u.w:1)}}v={count:m,texture:W,size:new Le(V,U)},s.set(h,v),h.addEventListener("dispose",R)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let T=0;for(let y=0;y<x.length;y++)T+=x[y];const C=h.morphTargetsRelative?1:1-T;g.getUniforms().setValue(o,"morphTargetBaseInfluence",C),g.getUniforms().setValue(o,"morphTargetInfluences",x)}g.getUniforms().setValue(o,"morphTargetsTexture",v.texture,a),g.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function I1(o,n,a,s){let u=new WeakMap;function f(g){const x=s.render.frame,_=g.geometry,m=n.get(g,_);if(u.get(m)!==x&&(n.update(m),u.set(m,x)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),u.get(g)!==x&&(a.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&a.update(g.instanceColor,o.ARRAY_BUFFER),u.set(g,x))),g.isSkinnedMesh){const v=g.skeleton;u.get(v)!==x&&(v.update(),u.set(v,x))}return m}function d(){u=new WeakMap}function h(g){const x=g.target;x.removeEventListener("dispose",h),a.remove(x.instanceMatrix),x.instanceColor!==null&&a.remove(x.instanceColor)}return{update:f,dispose:d}}const _v=new Hn,R_=new hv(1,1),vv=new av,Sv=new s3,yv=new dv,C_=[],w_=[],D_=new Float32Array(16),U_=new Float32Array(9),N_=new Float32Array(4);function eo(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=C_[u];if(f===void 0&&(f=new Float32Array(u),C_[u]=f),n!==0){s.toArray(f,0);for(let d=1,h=0;d!==n;++d)h+=a,o[d].toArray(f,h)}return f}function mn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function xn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function _c(o,n){let a=w_[n];a===void 0&&(a=new Int32Array(n),w_[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function B1(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function F1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(mn(a,n))return;o.uniform2fv(this.addr,n),xn(a,n)}}function H1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(mn(a,n))return;o.uniform3fv(this.addr,n),xn(a,n)}}function G1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(mn(a,n))return;o.uniform4fv(this.addr,n),xn(a,n)}}function V1(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(mn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),xn(a,n)}else{if(mn(a,s))return;N_.set(s),o.uniformMatrix2fv(this.addr,!1,N_),xn(a,s)}}function X1(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(mn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),xn(a,n)}else{if(mn(a,s))return;U_.set(s),o.uniformMatrix3fv(this.addr,!1,U_),xn(a,s)}}function q1(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(mn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),xn(a,n)}else{if(mn(a,s))return;D_.set(s),o.uniformMatrix4fv(this.addr,!1,D_),xn(a,s)}}function Y1(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function k1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(mn(a,n))return;o.uniform2iv(this.addr,n),xn(a,n)}}function W1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(mn(a,n))return;o.uniform3iv(this.addr,n),xn(a,n)}}function Z1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(mn(a,n))return;o.uniform4iv(this.addr,n),xn(a,n)}}function j1(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function K1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(mn(a,n))return;o.uniform2uiv(this.addr,n),xn(a,n)}}function Q1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(mn(a,n))return;o.uniform3uiv(this.addr,n),xn(a,n)}}function J1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(mn(a,n))return;o.uniform4uiv(this.addr,n),xn(a,n)}}function $1(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(R_.compareFunction=nv,f=R_):f=_v,a.setTexture2D(n||f,u)}function tT(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||Sv,u)}function eT(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||yv,u)}function nT(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||vv,u)}function iT(o){switch(o){case 5126:return B1;case 35664:return F1;case 35665:return H1;case 35666:return G1;case 35674:return V1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return k1;case 35668:case 35672:return W1;case 35669:case 35673:return Z1;case 5125:return j1;case 36294:return K1;case 36295:return Q1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return tT;case 35680:case 36300:case 36308:case 36293:return eT;case 36289:case 36303:case 36311:case 36292:return nT}}function aT(o,n){o.uniform1fv(this.addr,n)}function rT(o,n){const a=eo(n,this.size,2);o.uniform2fv(this.addr,a)}function sT(o,n){const a=eo(n,this.size,3);o.uniform3fv(this.addr,a)}function oT(o,n){const a=eo(n,this.size,4);o.uniform4fv(this.addr,a)}function lT(o,n){const a=eo(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function uT(o,n){const a=eo(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function cT(o,n){const a=eo(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function fT(o,n){o.uniform1iv(this.addr,n)}function dT(o,n){o.uniform2iv(this.addr,n)}function hT(o,n){o.uniform3iv(this.addr,n)}function pT(o,n){o.uniform4iv(this.addr,n)}function mT(o,n){o.uniform1uiv(this.addr,n)}function xT(o,n){o.uniform2uiv(this.addr,n)}function gT(o,n){o.uniform3uiv(this.addr,n)}function _T(o,n){o.uniform4uiv(this.addr,n)}function vT(o,n,a){const s=this.cache,u=n.length,f=_c(a,u);mn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==u;++d)a.setTexture2D(n[d]||_v,f[d])}function ST(o,n,a){const s=this.cache,u=n.length,f=_c(a,u);mn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==u;++d)a.setTexture3D(n[d]||Sv,f[d])}function yT(o,n,a){const s=this.cache,u=n.length,f=_c(a,u);mn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==u;++d)a.setTextureCube(n[d]||yv,f[d])}function MT(o,n,a){const s=this.cache,u=n.length,f=_c(a,u);mn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(n[d]||vv,f[d])}function bT(o){switch(o){case 5126:return aT;case 35664:return rT;case 35665:return sT;case 35666:return oT;case 35674:return lT;case 35675:return uT;case 35676:return cT;case 5124:case 35670:return fT;case 35667:case 35671:return dT;case 35668:case 35672:return hT;case 35669:case 35673:return pT;case 5125:return mT;case 36294:return xT;case 36295:return gT;case 36296:return _T;case 35678:case 36198:case 36298:case 36306:case 35682:return vT;case 35679:case 36299:case 36307:return ST;case 35680:case 36300:case 36308:case 36293:return yT;case 36289:case 36303:case 36311:case 36292:return MT}}class ET{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=iT(a.type)}}class TT{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=bT(a.type)}}class AT{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(n,a[h.id],s)}}}const Rh=/(\w+)(\])?(\[|\.)?/g;function L_(o,n){o.seq.push(n),o.map[n.id]=n}function RT(o,n,a){const s=o.name,u=s.length;for(Rh.lastIndex=0;;){const f=Rh.exec(s),d=Rh.lastIndex;let h=f[1];const g=f[2]==="]",x=f[3];if(g&&(h=h|0),x===void 0||x==="["&&d+2===u){L_(a,x===void 0?new ET(h,o,n):new TT(h,o,n));break}else{let m=a.map[h];m===void 0&&(m=new AT(h),L_(a,m)),a=m}}}class dc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),d=n.getUniformLocation(a,f.name);RT(f,d,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(n,g.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const d=n[u];d.id in a&&s.push(d)}return s}}function O_(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const CT=37297;let wT=0;function DT(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===n?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const z_=new pe;function UT(o){Ne._getMatrix(z_,Ne.workingColorSpace,o);const n=`mat3( ${z_.elements.map(a=>a.toFixed(4))} )`;switch(Ne.getTransfer(o)){case hc:return[n,"LinearTransferOETF"];case qe:return[n,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function P_(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+DT(o.getShaderSource(n),h)}else return f}function NT(o,n){const a=UT(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function LT(o,n){let a;switch(n){case OM:a="Linear";break;case zM:a="Reinhard";break;case PM:a="Cineon";break;case IM:a="ACESFilmic";break;case FM:a="AgX";break;case HM:a="Neutral";break;case BM:a="Custom";break;default:he("WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const sc=new ut;function OT(){Ne.getLuminanceCoefficients(sc);const o=sc.x.toFixed(4),n=sc.y.toFixed(4),a=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zT(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)}function PT(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function IT(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(n,d),locationSize:h}}return a}function nl(o){return o!==""}function I_(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function B_(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const BT=/^[ \t]*#include +<([\w\d./]+)>/gm;function xp(o){return o.replace(BT,HT)}const FT=new Map;function HT(o,n){let a=xe[n];if(a===void 0){const s=FT.get(n);if(s!==void 0)a=xe[s],he('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return xp(a)}const GT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F_(o){return o.replace(GT,VT)}function VT(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function H_(o){let n=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function XT(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===q_?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===Y_?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===va&&(n="SHADOWMAP_TYPE_VSM"),n}function qT(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case js:case Ks:n="ENVMAP_TYPE_CUBE";break;case xc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function YT(o){let n="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Ks&&(n="ENVMAP_MODE_REFRACTION"),n}function kT(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case k_:n="ENVMAP_BLENDING_MULTIPLY";break;case NM:n="ENVMAP_BLENDING_MIX";break;case LM:n="ENVMAP_BLENDING_ADD";break}return n}function WT(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function ZT(o,n,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const g=XT(a),x=qT(a),_=YT(a),m=kT(a),v=WT(a),M=zT(a),T=PT(f),C=u.createProgram();let y,S,z=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(nl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(nl).join(`
`),S.length>0&&(S+=`
`)):(y=[H_(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),S=[H_(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+x:"",a.envMap?"#define "+_:"",a.envMap?"#define "+m:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==ur?"#define TONE_MAPPING":"",a.toneMapping!==ur?xe.tonemapping_pars_fragment:"",a.toneMapping!==ur?LT("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,NT("linearToOutputTexel",a.outputColorSpace),OT(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(nl).join(`
`)),d=xp(d),d=I_(d,a),d=B_(d,a),h=xp(h),h=I_(h,a),h=B_(h,a),d=F_(d),h=F_(h),a.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",a.glslVersion===Jg?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Jg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const L=z+y+d,P=z+S+h,V=O_(u,u.VERTEX_SHADER,L),U=O_(u,u.FRAGMENT_SHADER,P);u.attachShader(C,V),u.attachShader(C,U),a.index0AttributeName!==void 0?u.bindAttribLocation(C,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(C,0,"position"),u.linkProgram(C);function O(G){if(o.debug.checkShaderErrors){const J=u.getProgramInfoLog(C)||"",rt=u.getShaderInfoLog(V)||"",pt=u.getShaderInfoLog(U)||"",lt=J.trim(),Y=rt.trim(),st=pt.trim();let K=!0,gt=!0;if(u.getProgramParameter(C,u.LINK_STATUS)===!1)if(K=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,C,V,U);else{const _t=P_(u,V,"vertex"),qt=P_(u,U,"fragment");sn("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(C,u.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+lt+`
`+_t+`
`+qt)}else lt!==""?he("WebGLProgram: Program Info Log:",lt):(Y===""||st==="")&&(gt=!1);gt&&(G.diagnostics={runnable:K,programLog:lt,vertexShader:{log:Y,prefix:y},fragmentShader:{log:st,prefix:S}})}u.deleteShader(V),u.deleteShader(U),W=new dc(u,C),w=IT(u,C)}let W;this.getUniforms=function(){return W===void 0&&O(this),W};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let R=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=u.getProgramParameter(C,CT)),R},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(C),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=wT++,this.cacheKey=n,this.usedTimes=1,this.program=C,this.vertexShader=V,this.fragmentShader=U,this}let jT=0;class KT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(n);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new QT(n),a.set(n,s)),s}}class QT{constructor(n){this.id=jT++,this.code=n,this.usedTimes=0}}function JT(o,n,a,s,u,f,d){const h=new rv,g=new KT,x=new Set,_=[],m=u.logarithmicDepthBuffer,v=u.vertexTextures;let M=u.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(w){return x.add(w),w===0?"uv":`uv${w}`}function y(w,R,G,J,rt){const pt=J.fog,lt=rt.geometry,Y=w.isMeshStandardMaterial?J.environment:null,st=(w.isMeshStandardMaterial?a:n).get(w.envMap||Y),K=st&&st.mapping===xc?st.image.height:null,gt=T[w.type];w.precision!==null&&(M=u.getMaxPrecision(w.precision),M!==w.precision&&he("WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const _t=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,qt=_t!==void 0?_t.length:0;let ce=0;lt.morphAttributes.position!==void 0&&(ce=1),lt.morphAttributes.normal!==void 0&&(ce=2),lt.morphAttributes.color!==void 0&&(ce=3);let Me,I,ft,$;if(gt){const Re=qi[gt];Me=Re.vertexShader,I=Re.fragmentShader}else Me=w.vertexShader,I=w.fragmentShader,g.update(w),ft=g.getVertexShaderID(w),$=g.getFragmentShaderID(w);const nt=o.getRenderTarget(),yt=o.state.buffers.depth.getReversed(),Ot=rt.isInstancedMesh===!0,At=rt.isBatchedMesh===!0,Mt=!!w.map,Ht=!!w.matcap,se=!!st,Ve=!!w.aoMap,F=!!w.lightMap,oe=!!w.bumpMap,Qt=!!w.normalMap,$t=!!w.displacementMap,It=!!w.emissiveMap,Ie=!!w.metalnessMap,Yt=!!w.roughnessMap,ae=w.anisotropy>0,D=w.clearcoat>0,E=w.dispersion>0,et=w.iridescence>0,mt=w.sheen>0,vt=w.transmission>0,ct=ae&&!!w.anisotropyMap,Gt=D&&!!w.clearcoatMap,Ut=D&&!!w.clearcoatNormalMap,jt=D&&!!w.clearcoatRoughnessMap,kt=et&&!!w.iridescenceMap,St=et&&!!w.iridescenceThicknessMap,Rt=mt&&!!w.sheenColorMap,te=mt&&!!w.sheenRoughnessMap,Jt=!!w.specularMap,Bt=!!w.specularColorMap,re=!!w.specularIntensityMap,B=vt&&!!w.transmissionMap,Nt=vt&&!!w.thicknessMap,Ct=!!w.gradientMap,wt=!!w.alphaMap,bt=w.alphaTest>0,xt=!!w.alphaHash,Vt=!!w.extensions;let le=ur;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(le=o.toneMapping);const Ye={shaderID:gt,shaderType:w.type,shaderName:w.name,vertexShader:Me,fragmentShader:I,defines:w.defines,customVertexShaderID:ft,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:At,batchingColor:At&&rt._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&rt.instanceColor!==null,instancingMorph:Ot&&rt.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:nt===null?o.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Qs,alphaToCoverage:!!w.alphaToCoverage,map:Mt,matcap:Ht,envMap:se,envMapMode:se&&st.mapping,envMapCubeUVHeight:K,aoMap:Ve,lightMap:F,bumpMap:oe,normalMap:Qt,displacementMap:v&&$t,emissiveMap:It,normalMapObjectSpace:Qt&&w.normalMapType===qM,normalMapTangentSpace:Qt&&w.normalMapType===ev,metalnessMap:Ie,roughnessMap:Yt,anisotropy:ae,anisotropyMap:ct,clearcoat:D,clearcoatMap:Gt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:jt,dispersion:E,iridescence:et,iridescenceMap:kt,iridescenceThicknessMap:St,sheen:mt,sheenColorMap:Rt,sheenRoughnessMap:te,specularMap:Jt,specularColorMap:Bt,specularIntensityMap:re,transmission:vt,transmissionMap:B,thicknessMap:Nt,gradientMap:Ct,opaque:w.transparent===!1&&w.blending===ks&&w.alphaToCoverage===!1,alphaMap:wt,alphaTest:bt,alphaHash:xt,combine:w.combine,mapUv:Mt&&C(w.map.channel),aoMapUv:Ve&&C(w.aoMap.channel),lightMapUv:F&&C(w.lightMap.channel),bumpMapUv:oe&&C(w.bumpMap.channel),normalMapUv:Qt&&C(w.normalMap.channel),displacementMapUv:$t&&C(w.displacementMap.channel),emissiveMapUv:It&&C(w.emissiveMap.channel),metalnessMapUv:Ie&&C(w.metalnessMap.channel),roughnessMapUv:Yt&&C(w.roughnessMap.channel),anisotropyMapUv:ct&&C(w.anisotropyMap.channel),clearcoatMapUv:Gt&&C(w.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&C(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:jt&&C(w.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&C(w.iridescenceMap.channel),iridescenceThicknessMapUv:St&&C(w.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&C(w.sheenColorMap.channel),sheenRoughnessMapUv:te&&C(w.sheenRoughnessMap.channel),specularMapUv:Jt&&C(w.specularMap.channel),specularColorMapUv:Bt&&C(w.specularColorMap.channel),specularIntensityMapUv:re&&C(w.specularIntensityMap.channel),transmissionMapUv:B&&C(w.transmissionMap.channel),thicknessMapUv:Nt&&C(w.thicknessMap.channel),alphaMapUv:wt&&C(w.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(Qt||ae),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!lt.attributes.uv&&(Mt||wt),fog:!!pt,useFog:w.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:yt,skinning:rt.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:qt,morphTextureStride:ce,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:le,decodeVideoTexture:Mt&&w.map.isVideoTexture===!0&&Ne.getTransfer(w.map.colorSpace)===qe,decodeVideoTextureEmissive:It&&w.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(w.emissiveMap.colorSpace)===qe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Sa,flipSided:w.side===Zn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Vt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&w.extensions.multiDraw===!0||At)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ye.vertexUv1s=x.has(1),Ye.vertexUv2s=x.has(2),Ye.vertexUv3s=x.has(3),x.clear(),Ye}function S(w){const R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(const G in w.defines)R.push(G),R.push(w.defines[G]);return w.isRawShaderMaterial===!1&&(z(R,w),L(R,w),R.push(o.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function z(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function L(w,R){h.disableAll(),R.supportsVertexTextures&&h.enable(0),R.instancing&&h.enable(1),R.instancingColor&&h.enable(2),R.instancingMorph&&h.enable(3),R.matcap&&h.enable(4),R.envMap&&h.enable(5),R.normalMapObjectSpace&&h.enable(6),R.normalMapTangentSpace&&h.enable(7),R.clearcoat&&h.enable(8),R.iridescence&&h.enable(9),R.alphaTest&&h.enable(10),R.vertexColors&&h.enable(11),R.vertexAlphas&&h.enable(12),R.vertexUv1s&&h.enable(13),R.vertexUv2s&&h.enable(14),R.vertexUv3s&&h.enable(15),R.vertexTangents&&h.enable(16),R.anisotropy&&h.enable(17),R.alphaHash&&h.enable(18),R.batching&&h.enable(19),R.dispersion&&h.enable(20),R.batchingColor&&h.enable(21),R.gradientMap&&h.enable(22),w.push(h.mask),h.disableAll(),R.fog&&h.enable(0),R.useFog&&h.enable(1),R.flatShading&&h.enable(2),R.logarithmicDepthBuffer&&h.enable(3),R.reversedDepthBuffer&&h.enable(4),R.skinning&&h.enable(5),R.morphTargets&&h.enable(6),R.morphNormals&&h.enable(7),R.morphColors&&h.enable(8),R.premultipliedAlpha&&h.enable(9),R.shadowMapEnabled&&h.enable(10),R.doubleSided&&h.enable(11),R.flipSided&&h.enable(12),R.useDepthPacking&&h.enable(13),R.dithering&&h.enable(14),R.transmission&&h.enable(15),R.sheen&&h.enable(16),R.opaque&&h.enable(17),R.pointsUvs&&h.enable(18),R.decodeVideoTexture&&h.enable(19),R.decodeVideoTextureEmissive&&h.enable(20),R.alphaToCoverage&&h.enable(21),w.push(h.mask)}function P(w){const R=T[w.type];let G;if(R){const J=qi[R];G=S3.clone(J.uniforms)}else G=w.uniforms;return G}function V(w,R){let G;for(let J=0,rt=_.length;J<rt;J++){const pt=_[J];if(pt.cacheKey===R){G=pt,++G.usedTimes;break}}return G===void 0&&(G=new ZT(o,R,w,f),_.push(G)),G}function U(w){if(--w.usedTimes===0){const R=_.indexOf(w);_[R]=_[_.length-1],_.pop(),w.destroy()}}function O(w){g.remove(w)}function W(){g.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:P,acquireProgram:V,releaseProgram:U,releaseShaderCache:O,programs:_,dispose:W}}function $T(){let o=new WeakMap;function n(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function tA(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function G_(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function V_(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function d(m,v,M,T,C,y){let S=o[n];return S===void 0?(S={id:m.id,object:m,geometry:v,material:M,groupOrder:T,renderOrder:m.renderOrder,z:C,group:y},o[n]=S):(S.id=m.id,S.object=m,S.geometry=v,S.material=M,S.groupOrder=T,S.renderOrder=m.renderOrder,S.z=C,S.group=y),n++,S}function h(m,v,M,T,C,y){const S=d(m,v,M,T,C,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):a.push(S)}function g(m,v,M,T,C,y){const S=d(m,v,M,T,C,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):a.unshift(S)}function x(m,v){a.length>1&&a.sort(m||tA),s.length>1&&s.sort(v||G_),u.length>1&&u.sort(v||G_)}function _(){for(let m=n,v=o.length;m<v;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:h,unshift:g,finish:_,sort:x}}function eA(){let o=new WeakMap;function n(s,u){const f=o.get(s);let d;return f===void 0?(d=new V_,o.set(s,[d])):u>=f.length?(d=new V_,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:n,dispose:a}}function nA(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ut,color:new De};break;case"SpotLight":a={position:new ut,direction:new ut,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ut,color:new De,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ut,skyColor:new De,groundColor:new De};break;case"RectAreaLight":a={color:new De,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return o[n.id]=a,a}}}function iA(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let aA=0;function rA(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function sA(o){const n=new nA,a=iA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let x=0;x<9;x++)s.probe.push(new ut);const u=new ut,f=new on,d=new on;function h(x){let _=0,m=0,v=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let M=0,T=0,C=0,y=0,S=0,z=0,L=0,P=0,V=0,U=0,O=0;x.sort(rA);for(let w=0,R=x.length;w<R;w++){const G=x[w],J=G.color,rt=G.intensity,pt=G.distance,lt=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)_+=J.r*rt,m+=J.g*rt,v+=J.b*rt;else if(G.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(G.sh.coefficients[Y],rt);O++}else if(G.isDirectionalLight){const Y=n.get(G);if(Y.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const st=G.shadow,K=a.get(G);K.shadowIntensity=st.intensity,K.shadowBias=st.bias,K.shadowNormalBias=st.normalBias,K.shadowRadius=st.radius,K.shadowMapSize=st.mapSize,s.directionalShadow[M]=K,s.directionalShadowMap[M]=lt,s.directionalShadowMatrix[M]=G.shadow.matrix,z++}s.directional[M]=Y,M++}else if(G.isSpotLight){const Y=n.get(G);Y.position.setFromMatrixPosition(G.matrixWorld),Y.color.copy(J).multiplyScalar(rt),Y.distance=pt,Y.coneCos=Math.cos(G.angle),Y.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),Y.decay=G.decay,s.spot[C]=Y;const st=G.shadow;if(G.map&&(s.spotLightMap[V]=G.map,V++,st.updateMatrices(G),G.castShadow&&U++),s.spotLightMatrix[C]=st.matrix,G.castShadow){const K=a.get(G);K.shadowIntensity=st.intensity,K.shadowBias=st.bias,K.shadowNormalBias=st.normalBias,K.shadowRadius=st.radius,K.shadowMapSize=st.mapSize,s.spotShadow[C]=K,s.spotShadowMap[C]=lt,P++}C++}else if(G.isRectAreaLight){const Y=n.get(G);Y.color.copy(J).multiplyScalar(rt),Y.halfWidth.set(G.width*.5,0,0),Y.halfHeight.set(0,G.height*.5,0),s.rectArea[y]=Y,y++}else if(G.isPointLight){const Y=n.get(G);if(Y.color.copy(G.color).multiplyScalar(G.intensity),Y.distance=G.distance,Y.decay=G.decay,G.castShadow){const st=G.shadow,K=a.get(G);K.shadowIntensity=st.intensity,K.shadowBias=st.bias,K.shadowNormalBias=st.normalBias,K.shadowRadius=st.radius,K.shadowMapSize=st.mapSize,K.shadowCameraNear=st.camera.near,K.shadowCameraFar=st.camera.far,s.pointShadow[T]=K,s.pointShadowMap[T]=lt,s.pointShadowMatrix[T]=G.shadow.matrix,L++}s.point[T]=Y,T++}else if(G.isHemisphereLight){const Y=n.get(G);Y.skyColor.copy(G.color).multiplyScalar(rt),Y.groundColor.copy(G.groundColor).multiplyScalar(rt),s.hemi[S]=Y,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=zt.LTC_FLOAT_1,s.rectAreaLTC2=zt.LTC_FLOAT_2):(s.rectAreaLTC1=zt.LTC_HALF_1,s.rectAreaLTC2=zt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=m,s.ambient[2]=v;const W=s.hash;(W.directionalLength!==M||W.pointLength!==T||W.spotLength!==C||W.rectAreaLength!==y||W.hemiLength!==S||W.numDirectionalShadows!==z||W.numPointShadows!==L||W.numSpotShadows!==P||W.numSpotMaps!==V||W.numLightProbes!==O)&&(s.directional.length=M,s.spot.length=C,s.rectArea.length=y,s.point.length=T,s.hemi.length=S,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=P,s.spotShadowMap.length=P,s.directionalShadowMatrix.length=z,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=P+V-U,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=O,W.directionalLength=M,W.pointLength=T,W.spotLength=C,W.rectAreaLength=y,W.hemiLength=S,W.numDirectionalShadows=z,W.numPointShadows=L,W.numSpotShadows=P,W.numSpotMaps=V,W.numLightProbes=O,s.version=aA++)}function g(x,_){let m=0,v=0,M=0,T=0,C=0;const y=_.matrixWorldInverse;for(let S=0,z=x.length;S<z;S++){const L=x[S];if(L.isDirectionalLight){const P=s.directional[m];P.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(u),P.direction.transformDirection(y),m++}else if(L.isSpotLight){const P=s.spot[M];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(u),P.direction.transformDirection(y),M++}else if(L.isRectAreaLight){const P=s.rectArea[T];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(y),d.identity(),f.copy(L.matrixWorld),f.premultiply(y),d.extractRotation(f),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),P.halfWidth.applyMatrix4(d),P.halfHeight.applyMatrix4(d),T++}else if(L.isPointLight){const P=s.point[v];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(y),v++}else if(L.isHemisphereLight){const P=s.hemi[C];P.direction.setFromMatrixPosition(L.matrixWorld),P.direction.transformDirection(y),C++}}}return{setup:h,setupView:g,state:s}}function X_(o){const n=new sA(o),a=[],s=[];function u(_){x.camera=_,a.length=0,s.length=0}function f(_){a.push(_)}function d(_){s.push(_)}function h(){n.setup(a)}function g(_){n.setupView(a,_)}const x={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:x,setupLights:h,setupLightsView:g,pushLight:f,pushShadow:d}}function oA(o){let n=new WeakMap;function a(u,f=0){const d=n.get(u);let h;return d===void 0?(h=new X_(o),n.set(u,[h])):f>=d.length?(h=new X_(o),d.push(h)):h=d[f],h}function s(){n=new WeakMap}return{get:a,dispose:s}}const lA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uA=`uniform sampler2D shadow_pass;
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
}`;function cA(o,n,a){let s=new wp;const u=new Le,f=new Le,d=new nn,h=new U3({depthPacking:XM}),g=new N3,x={},_=a.maxTextureSize,m={[cr]:Zn,[Zn]:cr,[Sa]:Sa},v=new Ta({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:lA,fragmentShader:uA}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const T=new Aa;T.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Ki(T,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=q_;let S=this.type;this.render=function(U,O,W){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;const w=o.getRenderTarget(),R=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),J=o.state;J.setBlending(ba),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const rt=S!==va&&this.type===va,pt=S===va&&this.type!==va;for(let lt=0,Y=U.length;lt<Y;lt++){const st=U[lt],K=st.shadow;if(K===void 0){he("WebGLShadowMap:",st,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;u.copy(K.mapSize);const gt=K.getFrameExtents();if(u.multiply(gt),f.copy(K.mapSize),(u.x>_||u.y>_)&&(u.x>_&&(f.x=Math.floor(_/gt.x),u.x=f.x*gt.x,K.mapSize.x=f.x),u.y>_&&(f.y=Math.floor(_/gt.y),u.y=f.y*gt.y,K.mapSize.y=f.y)),K.map===null||rt===!0||pt===!0){const qt=this.type!==va?{minFilter:si,magFilter:si}:{};K.map!==null&&K.map.dispose(),K.map=new kr(u.x,u.y,qt),K.map.texture.name=st.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const _t=K.getViewportCount();for(let qt=0;qt<_t;qt++){const ce=K.getViewport(qt);d.set(f.x*ce.x,f.y*ce.y,f.x*ce.z,f.y*ce.w),J.viewport(d),K.updateMatrices(st,qt),s=K.getFrustum(),P(O,W,K.camera,st,this.type)}K.isPointLightShadow!==!0&&this.type===va&&z(K,W),K.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(w,R,G)};function z(U,O){const W=n.update(C);v.defines.VSM_SAMPLES!==U.blurSamples&&(v.defines.VSM_SAMPLES=U.blurSamples,M.defines.VSM_SAMPLES=U.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new kr(u.x,u.y)),v.uniforms.shadow_pass.value=U.map.texture,v.uniforms.resolution.value=U.mapSize,v.uniforms.radius.value=U.radius,o.setRenderTarget(U.mapPass),o.clear(),o.renderBufferDirect(O,null,W,v,C,null),M.uniforms.shadow_pass.value=U.mapPass.texture,M.uniforms.resolution.value=U.mapSize,M.uniforms.radius.value=U.radius,o.setRenderTarget(U.map),o.clear(),o.renderBufferDirect(O,null,W,M,C,null)}function L(U,O,W,w){let R=null;const G=W.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(G!==void 0)R=G;else if(R=W.isPointLight===!0?g:h,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const J=R.uuid,rt=O.uuid;let pt=x[J];pt===void 0&&(pt={},x[J]=pt);let lt=pt[rt];lt===void 0&&(lt=R.clone(),pt[rt]=lt,O.addEventListener("dispose",V)),R=lt}if(R.visible=O.visible,R.wireframe=O.wireframe,w===va?R.side=O.shadowSide!==null?O.shadowSide:O.side:R.side=O.shadowSide!==null?O.shadowSide:m[O.side],R.alphaMap=O.alphaMap,R.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,R.map=O.map,R.clipShadows=O.clipShadows,R.clippingPlanes=O.clippingPlanes,R.clipIntersection=O.clipIntersection,R.displacementMap=O.displacementMap,R.displacementScale=O.displacementScale,R.displacementBias=O.displacementBias,R.wireframeLinewidth=O.wireframeLinewidth,R.linewidth=O.linewidth,W.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const J=o.properties.get(R);J.light=W}return R}function P(U,O,W,w,R){if(U.visible===!1)return;if(U.layers.test(O.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&R===va)&&(!U.frustumCulled||s.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,U.matrixWorld);const rt=n.update(U),pt=U.material;if(Array.isArray(pt)){const lt=rt.groups;for(let Y=0,st=lt.length;Y<st;Y++){const K=lt[Y],gt=pt[K.materialIndex];if(gt&&gt.visible){const _t=L(U,gt,w,R);U.onBeforeShadow(o,U,O,W,rt,_t,K),o.renderBufferDirect(W,null,rt,_t,U,K),U.onAfterShadow(o,U,O,W,rt,_t,K)}}}else if(pt.visible){const lt=L(U,pt,w,R);U.onBeforeShadow(o,U,O,W,rt,lt,null),o.renderBufferDirect(W,null,rt,lt,U,null),U.onAfterShadow(o,U,O,W,rt,lt,null)}}const J=U.children;for(let rt=0,pt=J.length;rt<pt;rt++)P(J[rt],O,W,w,R)}function V(U){U.target.removeEventListener("dispose",V);for(const W in x){const w=x[W],R=U.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}const fA={[Dh]:Uh,[Nh]:zh,[Lh]:Ph,[Zs]:Oh,[Uh]:Dh,[zh]:Nh,[Ph]:Lh,[Oh]:Zs};function dA(o,n){function a(){let B=!1;const Nt=new nn;let Ct=null;const wt=new nn(0,0,0,0);return{setMask:function(bt){Ct!==bt&&!B&&(o.colorMask(bt,bt,bt,bt),Ct=bt)},setLocked:function(bt){B=bt},setClear:function(bt,xt,Vt,le,Ye){Ye===!0&&(bt*=le,xt*=le,Vt*=le),Nt.set(bt,xt,Vt,le),wt.equals(Nt)===!1&&(o.clearColor(bt,xt,Vt,le),wt.copy(Nt))},reset:function(){B=!1,Ct=null,wt.set(-1,0,0,0)}}}function s(){let B=!1,Nt=!1,Ct=null,wt=null,bt=null;return{setReversed:function(xt){if(Nt!==xt){const Vt=n.get("EXT_clip_control");xt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Nt=xt;const le=bt;bt=null,this.setClear(le)}},getReversed:function(){return Nt},setTest:function(xt){xt?nt(o.DEPTH_TEST):yt(o.DEPTH_TEST)},setMask:function(xt){Ct!==xt&&!B&&(o.depthMask(xt),Ct=xt)},setFunc:function(xt){if(Nt&&(xt=fA[xt]),wt!==xt){switch(xt){case Dh:o.depthFunc(o.NEVER);break;case Uh:o.depthFunc(o.ALWAYS);break;case Nh:o.depthFunc(o.LESS);break;case Zs:o.depthFunc(o.LEQUAL);break;case Lh:o.depthFunc(o.EQUAL);break;case Oh:o.depthFunc(o.GEQUAL);break;case zh:o.depthFunc(o.GREATER);break;case Ph:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}wt=xt}},setLocked:function(xt){B=xt},setClear:function(xt){bt!==xt&&(Nt&&(xt=1-xt),o.clearDepth(xt),bt=xt)},reset:function(){B=!1,Ct=null,wt=null,bt=null,Nt=!1}}}function u(){let B=!1,Nt=null,Ct=null,wt=null,bt=null,xt=null,Vt=null,le=null,Ye=null;return{setTest:function(Re){B||(Re?nt(o.STENCIL_TEST):yt(o.STENCIL_TEST))},setMask:function(Re){Nt!==Re&&!B&&(o.stencilMask(Re),Nt=Re)},setFunc:function(Re,Qe,ln){(Ct!==Re||wt!==Qe||bt!==ln)&&(o.stencilFunc(Re,Qe,ln),Ct=Re,wt=Qe,bt=ln)},setOp:function(Re,Qe,ln){(xt!==Re||Vt!==Qe||le!==ln)&&(o.stencilOp(Re,Qe,ln),xt=Re,Vt=Qe,le=ln)},setLocked:function(Re){B=Re},setClear:function(Re){Ye!==Re&&(o.clearStencil(Re),Ye=Re)},reset:function(){B=!1,Nt=null,Ct=null,wt=null,bt=null,xt=null,Vt=null,le=null,Ye=null}}}const f=new a,d=new s,h=new u,g=new WeakMap,x=new WeakMap;let _={},m={},v=new WeakMap,M=[],T=null,C=!1,y=null,S=null,z=null,L=null,P=null,V=null,U=null,O=new De(0,0,0),W=0,w=!1,R=null,G=null,J=null,rt=null,pt=null;const lt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,st=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(K)[1]),Y=st>=1):K.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Y=st>=2);let gt=null,_t={};const qt=o.getParameter(o.SCISSOR_BOX),ce=o.getParameter(o.VIEWPORT),Me=new nn().fromArray(qt),I=new nn().fromArray(ce);function ft(B,Nt,Ct,wt){const bt=new Uint8Array(4),xt=o.createTexture();o.bindTexture(B,xt),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Vt=0;Vt<Ct;Vt++)B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY?o.texImage3D(Nt,0,o.RGBA,1,1,wt,0,o.RGBA,o.UNSIGNED_BYTE,bt):o.texImage2D(Nt+Vt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,bt);return xt}const $={};$[o.TEXTURE_2D]=ft(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=ft(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=ft(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=ft(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),nt(o.DEPTH_TEST),d.setFunc(Zs),oe(!1),Qt(kg),nt(o.CULL_FACE),Ve(ba);function nt(B){_[B]!==!0&&(o.enable(B),_[B]=!0)}function yt(B){_[B]!==!1&&(o.disable(B),_[B]=!1)}function Ot(B,Nt){return m[B]!==Nt?(o.bindFramebuffer(B,Nt),m[B]=Nt,B===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Nt),B===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Nt),!0):!1}function At(B,Nt){let Ct=M,wt=!1;if(B){Ct=v.get(Nt),Ct===void 0&&(Ct=[],v.set(Nt,Ct));const bt=B.textures;if(Ct.length!==bt.length||Ct[0]!==o.COLOR_ATTACHMENT0){for(let xt=0,Vt=bt.length;xt<Vt;xt++)Ct[xt]=o.COLOR_ATTACHMENT0+xt;Ct.length=bt.length,wt=!0}}else Ct[0]!==o.BACK&&(Ct[0]=o.BACK,wt=!0);wt&&o.drawBuffers(Ct)}function Mt(B){return T!==B?(o.useProgram(B),T=B,!0):!1}const Ht={[Vr]:o.FUNC_ADD,[mM]:o.FUNC_SUBTRACT,[xM]:o.FUNC_REVERSE_SUBTRACT};Ht[gM]=o.MIN,Ht[_M]=o.MAX;const se={[vM]:o.ZERO,[SM]:o.ONE,[yM]:o.SRC_COLOR,[Ch]:o.SRC_ALPHA,[RM]:o.SRC_ALPHA_SATURATE,[TM]:o.DST_COLOR,[bM]:o.DST_ALPHA,[MM]:o.ONE_MINUS_SRC_COLOR,[wh]:o.ONE_MINUS_SRC_ALPHA,[AM]:o.ONE_MINUS_DST_COLOR,[EM]:o.ONE_MINUS_DST_ALPHA,[CM]:o.CONSTANT_COLOR,[wM]:o.ONE_MINUS_CONSTANT_COLOR,[DM]:o.CONSTANT_ALPHA,[UM]:o.ONE_MINUS_CONSTANT_ALPHA};function Ve(B,Nt,Ct,wt,bt,xt,Vt,le,Ye,Re){if(B===ba){C===!0&&(yt(o.BLEND),C=!1);return}if(C===!1&&(nt(o.BLEND),C=!0),B!==pM){if(B!==y||Re!==w){if((S!==Vr||P!==Vr)&&(o.blendEquation(o.FUNC_ADD),S=Vr,P=Vr),Re)switch(B){case ks:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Wg:o.blendFunc(o.ONE,o.ONE);break;case Zg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case jg:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:sn("WebGLState: Invalid blending: ",B);break}else switch(B){case ks:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Wg:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Zg:sn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jg:sn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:sn("WebGLState: Invalid blending: ",B);break}z=null,L=null,V=null,U=null,O.set(0,0,0),W=0,y=B,w=Re}return}bt=bt||Nt,xt=xt||Ct,Vt=Vt||wt,(Nt!==S||bt!==P)&&(o.blendEquationSeparate(Ht[Nt],Ht[bt]),S=Nt,P=bt),(Ct!==z||wt!==L||xt!==V||Vt!==U)&&(o.blendFuncSeparate(se[Ct],se[wt],se[xt],se[Vt]),z=Ct,L=wt,V=xt,U=Vt),(le.equals(O)===!1||Ye!==W)&&(o.blendColor(le.r,le.g,le.b,Ye),O.copy(le),W=Ye),y=B,w=!1}function F(B,Nt){B.side===Sa?yt(o.CULL_FACE):nt(o.CULL_FACE);let Ct=B.side===Zn;Nt&&(Ct=!Ct),oe(Ct),B.blending===ks&&B.transparent===!1?Ve(ba):Ve(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),d.setFunc(B.depthFunc),d.setTest(B.depthTest),d.setMask(B.depthWrite),f.setMask(B.colorWrite);const wt=B.stencilWrite;h.setTest(wt),wt&&(h.setMask(B.stencilWriteMask),h.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),h.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),It(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?nt(o.SAMPLE_ALPHA_TO_COVERAGE):yt(o.SAMPLE_ALPHA_TO_COVERAGE)}function oe(B){R!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),R=B)}function Qt(B){B!==dM?(nt(o.CULL_FACE),B!==G&&(B===kg?o.cullFace(o.BACK):B===hM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):yt(o.CULL_FACE),G=B}function $t(B){B!==J&&(Y&&o.lineWidth(B),J=B)}function It(B,Nt,Ct){B?(nt(o.POLYGON_OFFSET_FILL),(rt!==Nt||pt!==Ct)&&(o.polygonOffset(Nt,Ct),rt=Nt,pt=Ct)):yt(o.POLYGON_OFFSET_FILL)}function Ie(B){B?nt(o.SCISSOR_TEST):yt(o.SCISSOR_TEST)}function Yt(B){B===void 0&&(B=o.TEXTURE0+lt-1),gt!==B&&(o.activeTexture(B),gt=B)}function ae(B,Nt,Ct){Ct===void 0&&(gt===null?Ct=o.TEXTURE0+lt-1:Ct=gt);let wt=_t[Ct];wt===void 0&&(wt={type:void 0,texture:void 0},_t[Ct]=wt),(wt.type!==B||wt.texture!==Nt)&&(gt!==Ct&&(o.activeTexture(Ct),gt=Ct),o.bindTexture(B,Nt||$[B]),wt.type=B,wt.texture=Nt)}function D(){const B=_t[gt];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function et(){try{o.compressedTexImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function mt(){try{o.texSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function vt(){try{o.texSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function ct(){try{o.compressedTexSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function Gt(){try{o.compressedTexSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Ut(){try{o.texStorage2D(...arguments)}catch(B){B("WebGLState:",B)}}function jt(){try{o.texStorage3D(...arguments)}catch(B){B("WebGLState:",B)}}function kt(){try{o.texImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function St(){try{o.texImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Rt(B){Me.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),Me.copy(B))}function te(B){I.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),I.copy(B))}function Jt(B,Nt){let Ct=x.get(Nt);Ct===void 0&&(Ct=new WeakMap,x.set(Nt,Ct));let wt=Ct.get(B);wt===void 0&&(wt=o.getUniformBlockIndex(Nt,B.name),Ct.set(B,wt))}function Bt(B,Nt){const wt=x.get(Nt).get(B);g.get(Nt)!==wt&&(o.uniformBlockBinding(Nt,wt,B.__bindingPointIndex),g.set(Nt,wt))}function re(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},gt=null,_t={},m={},v=new WeakMap,M=[],T=null,C=!1,y=null,S=null,z=null,L=null,P=null,V=null,U=null,O=new De(0,0,0),W=0,w=!1,R=null,G=null,J=null,rt=null,pt=null,Me.set(0,0,o.canvas.width,o.canvas.height),I.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:nt,disable:yt,bindFramebuffer:Ot,drawBuffers:At,useProgram:Mt,setBlending:Ve,setMaterial:F,setFlipSided:oe,setCullFace:Qt,setLineWidth:$t,setPolygonOffset:It,setScissorTest:Ie,activeTexture:Yt,bindTexture:ae,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:et,texImage2D:kt,texImage3D:St,updateUBOMapping:Jt,uniformBlockBinding:Bt,texStorage2D:Ut,texStorage3D:jt,texSubImage2D:mt,texSubImage3D:vt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Gt,scissor:Rt,viewport:te,reset:re}}function hA(o,n,a,s,u,f,d){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new Le,_=new WeakMap;let m;const v=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(D,E){return M?new OffscreenCanvas(D,E):mc("canvas")}function C(D,E,et){let mt=1;const vt=ae(D);if((vt.width>et||vt.height>et)&&(mt=et/Math.max(vt.width,vt.height)),mt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ct=Math.floor(mt*vt.width),Gt=Math.floor(mt*vt.height);m===void 0&&(m=T(ct,Gt));const Ut=E?T(ct,Gt):m;return Ut.width=ct,Ut.height=Gt,Ut.getContext("2d").drawImage(D,0,0,ct,Gt),he("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ct+"x"+Gt+")."),Ut}else return"data"in D&&he("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),D;return D}function y(D){return D.generateMipmaps}function S(D){o.generateMipmap(D)}function z(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(D,E,et,mt,vt=!1){if(D!==null){if(o[D]!==void 0)return o[D];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ct=E;if(E===o.RED&&(et===o.FLOAT&&(ct=o.R32F),et===o.HALF_FLOAT&&(ct=o.R16F),et===o.UNSIGNED_BYTE&&(ct=o.R8)),E===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.R8UI),et===o.UNSIGNED_SHORT&&(ct=o.R16UI),et===o.UNSIGNED_INT&&(ct=o.R32UI),et===o.BYTE&&(ct=o.R8I),et===o.SHORT&&(ct=o.R16I),et===o.INT&&(ct=o.R32I)),E===o.RG&&(et===o.FLOAT&&(ct=o.RG32F),et===o.HALF_FLOAT&&(ct=o.RG16F),et===o.UNSIGNED_BYTE&&(ct=o.RG8)),E===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.RG8UI),et===o.UNSIGNED_SHORT&&(ct=o.RG16UI),et===o.UNSIGNED_INT&&(ct=o.RG32UI),et===o.BYTE&&(ct=o.RG8I),et===o.SHORT&&(ct=o.RG16I),et===o.INT&&(ct=o.RG32I)),E===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.RGB8UI),et===o.UNSIGNED_SHORT&&(ct=o.RGB16UI),et===o.UNSIGNED_INT&&(ct=o.RGB32UI),et===o.BYTE&&(ct=o.RGB8I),et===o.SHORT&&(ct=o.RGB16I),et===o.INT&&(ct=o.RGB32I)),E===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(ct=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(ct=o.RGBA16UI),et===o.UNSIGNED_INT&&(ct=o.RGBA32UI),et===o.BYTE&&(ct=o.RGBA8I),et===o.SHORT&&(ct=o.RGBA16I),et===o.INT&&(ct=o.RGBA32I)),E===o.RGB&&(et===o.UNSIGNED_INT_5_9_9_9_REV&&(ct=o.RGB9_E5),et===o.UNSIGNED_INT_10F_11F_11F_REV&&(ct=o.R11F_G11F_B10F)),E===o.RGBA){const Gt=vt?hc:Ne.getTransfer(mt);et===o.FLOAT&&(ct=o.RGBA32F),et===o.HALF_FLOAT&&(ct=o.RGBA16F),et===o.UNSIGNED_BYTE&&(ct=Gt===qe?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT_4_4_4_4&&(ct=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(ct=o.RGB5_A1)}return(ct===o.R16F||ct===o.R32F||ct===o.RG16F||ct===o.RG32F||ct===o.RGBA16F||ct===o.RGBA32F)&&n.get("EXT_color_buffer_float"),ct}function P(D,E){let et;return D?E===null||E===Yr||E===al?et=o.DEPTH24_STENCIL8:E===Ma?et=o.DEPTH32F_STENCIL8:E===il&&(et=o.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Yr||E===al?et=o.DEPTH_COMPONENT24:E===Ma?et=o.DEPTH_COMPONENT32F:E===il&&(et=o.DEPTH_COMPONENT16),et}function V(D,E){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==si&&D.minFilter!==vi?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function U(D){const E=D.target;E.removeEventListener("dispose",U),W(E),E.isVideoTexture&&_.delete(E)}function O(D){const E=D.target;E.removeEventListener("dispose",O),R(E)}function W(D){const E=s.get(D);if(E.__webglInit===void 0)return;const et=D.source,mt=v.get(et);if(mt){const vt=mt[E.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&w(D),Object.keys(mt).length===0&&v.delete(et)}s.remove(D)}function w(D){const E=s.get(D);o.deleteTexture(E.__webglTexture);const et=D.source,mt=v.get(et);delete mt[E.__cacheKey],d.memory.textures--}function R(D){const E=s.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),s.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(E.__webglFramebuffer[mt]))for(let vt=0;vt<E.__webglFramebuffer[mt].length;vt++)o.deleteFramebuffer(E.__webglFramebuffer[mt][vt]);else o.deleteFramebuffer(E.__webglFramebuffer[mt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let mt=0;mt<E.__webglFramebuffer.length;mt++)o.deleteFramebuffer(E.__webglFramebuffer[mt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let mt=0;mt<E.__webglColorRenderbuffer.length;mt++)E.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[mt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const et=D.textures;for(let mt=0,vt=et.length;mt<vt;mt++){const ct=s.get(et[mt]);ct.__webglTexture&&(o.deleteTexture(ct.__webglTexture),d.memory.textures--),s.remove(et[mt])}s.remove(D)}let G=0;function J(){G=0}function rt(){const D=G;return D>=u.maxTextures&&he("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+u.maxTextures),G+=1,D}function pt(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function lt(D,E){const et=s.get(D);if(D.isVideoTexture&&Ie(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&et.__version!==D.version){const mt=D.image;if(mt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{$(et,D,E);return}}else D.isExternalTexture&&(et.__webglTexture=D.sourceTexture?D.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+E)}function Y(D,E){const et=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&et.__version!==D.version){$(et,D,E);return}else D.isExternalTexture&&(et.__webglTexture=D.sourceTexture?D.sourceTexture:null);a.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+E)}function st(D,E){const et=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&et.__version!==D.version){$(et,D,E);return}a.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+E)}function K(D,E){const et=s.get(D);if(D.version>0&&et.__version!==D.version){nt(et,D,E);return}a.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+E)}const gt={[Fh]:o.REPEAT,[ya]:o.CLAMP_TO_EDGE,[Hh]:o.MIRRORED_REPEAT},_t={[si]:o.NEAREST,[GM]:o.NEAREST_MIPMAP_NEAREST,[Hu]:o.NEAREST_MIPMAP_LINEAR,[vi]:o.LINEAR,[Qd]:o.LINEAR_MIPMAP_NEAREST,[qr]:o.LINEAR_MIPMAP_LINEAR},qt={[YM]:o.NEVER,[QM]:o.ALWAYS,[kM]:o.LESS,[nv]:o.LEQUAL,[WM]:o.EQUAL,[KM]:o.GEQUAL,[ZM]:o.GREATER,[jM]:o.NOTEQUAL};function ce(D,E){if(E.type===Ma&&n.has("OES_texture_float_linear")===!1&&(E.magFilter===vi||E.magFilter===Qd||E.magFilter===Hu||E.magFilter===qr||E.minFilter===vi||E.minFilter===Qd||E.minFilter===Hu||E.minFilter===qr)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,gt[E.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,gt[E.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,gt[E.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,_t[E.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,_t[E.minFilter]),E.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,qt[E.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===si||E.minFilter!==Hu&&E.minFilter!==qr||E.type===Ma&&n.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const et=n.get("EXT_texture_filter_anisotropic");o.texParameterf(D,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,u.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function Me(D,E){let et=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",U));const mt=E.source;let vt=v.get(mt);vt===void 0&&(vt={},v.set(mt,vt));const ct=pt(E);if(ct!==D.__cacheKey){vt[ct]===void 0&&(vt[ct]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,et=!0),vt[ct].usedTimes++;const Gt=vt[D.__cacheKey];Gt!==void 0&&(vt[D.__cacheKey].usedTimes--,Gt.usedTimes===0&&w(E)),D.__cacheKey=ct,D.__webglTexture=vt[ct].texture}return et}function I(D,E,et){return Math.floor(Math.floor(D/et)/E)}function ft(D,E,et,mt){const ct=D.updateRanges;if(ct.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,et,mt,E.data);else{ct.sort((St,Rt)=>St.start-Rt.start);let Gt=0;for(let St=1;St<ct.length;St++){const Rt=ct[Gt],te=ct[St],Jt=Rt.start+Rt.count,Bt=I(te.start,E.width,4),re=I(Rt.start,E.width,4);te.start<=Jt+1&&Bt===re&&I(te.start+te.count-1,E.width,4)===Bt?Rt.count=Math.max(Rt.count,te.start+te.count-Rt.start):(++Gt,ct[Gt]=te)}ct.length=Gt+1;const Ut=o.getParameter(o.UNPACK_ROW_LENGTH),jt=o.getParameter(o.UNPACK_SKIP_PIXELS),kt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let St=0,Rt=ct.length;St<Rt;St++){const te=ct[St],Jt=Math.floor(te.start/4),Bt=Math.ceil(te.count/4),re=Jt%E.width,B=Math.floor(Jt/E.width),Nt=Bt,Ct=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,re),o.pixelStorei(o.UNPACK_SKIP_ROWS,B),a.texSubImage2D(o.TEXTURE_2D,0,re,B,Nt,Ct,et,mt,E.data)}D.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ut),o.pixelStorei(o.UNPACK_SKIP_PIXELS,jt),o.pixelStorei(o.UNPACK_SKIP_ROWS,kt)}}function $(D,E,et){let mt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=o.TEXTURE_3D);const vt=Me(D,E),ct=E.source;a.bindTexture(mt,D.__webglTexture,o.TEXTURE0+et);const Gt=s.get(ct);if(ct.version!==Gt.__version||vt===!0){a.activeTexture(o.TEXTURE0+et);const Ut=Ne.getPrimaries(Ne.workingColorSpace),jt=E.colorSpace===or?null:Ne.getPrimaries(E.colorSpace),kt=E.colorSpace===or||Ut===jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let St=C(E.image,!1,u.maxTextureSize);St=Yt(E,St);const Rt=f.convert(E.format,E.colorSpace),te=f.convert(E.type);let Jt=L(E.internalFormat,Rt,te,E.colorSpace,E.isVideoTexture);ce(mt,E);let Bt;const re=E.mipmaps,B=E.isVideoTexture!==!0,Nt=Gt.__version===void 0||vt===!0,Ct=ct.dataReady,wt=V(E,St);if(E.isDepthTexture)Jt=P(E.format===sl,E.type),Nt&&(B?a.texStorage2D(o.TEXTURE_2D,1,Jt,St.width,St.height):a.texImage2D(o.TEXTURE_2D,0,Jt,St.width,St.height,0,Rt,te,null));else if(E.isDataTexture)if(re.length>0){B&&Nt&&a.texStorage2D(o.TEXTURE_2D,wt,Jt,re[0].width,re[0].height);for(let bt=0,xt=re.length;bt<xt;bt++)Bt=re[bt],B?Ct&&a.texSubImage2D(o.TEXTURE_2D,bt,0,0,Bt.width,Bt.height,Rt,te,Bt.data):a.texImage2D(o.TEXTURE_2D,bt,Jt,Bt.width,Bt.height,0,Rt,te,Bt.data);E.generateMipmaps=!1}else B?(Nt&&a.texStorage2D(o.TEXTURE_2D,wt,Jt,St.width,St.height),Ct&&ft(E,St,Rt,te)):a.texImage2D(o.TEXTURE_2D,0,Jt,St.width,St.height,0,Rt,te,St.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&Nt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,wt,Jt,re[0].width,re[0].height,St.depth);for(let bt=0,xt=re.length;bt<xt;bt++)if(Bt=re[bt],E.format!==Di)if(Rt!==null)if(B){if(Ct)if(E.layerUpdates.size>0){const Vt=S_(Bt.width,Bt.height,E.format,E.type);for(const le of E.layerUpdates){const Ye=Bt.data.subarray(le*Vt/Bt.data.BYTES_PER_ELEMENT,(le+1)*Vt/Bt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,le,Bt.width,Bt.height,1,Rt,Ye)}E.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Bt.width,Bt.height,St.depth,Rt,Bt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,bt,Jt,Bt.width,Bt.height,St.depth,0,Bt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Ct&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Bt.width,Bt.height,St.depth,Rt,te,Bt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,bt,Jt,Bt.width,Bt.height,St.depth,0,Rt,te,Bt.data)}else{B&&Nt&&a.texStorage2D(o.TEXTURE_2D,wt,Jt,re[0].width,re[0].height);for(let bt=0,xt=re.length;bt<xt;bt++)Bt=re[bt],E.format!==Di?Rt!==null?B?Ct&&a.compressedTexSubImage2D(o.TEXTURE_2D,bt,0,0,Bt.width,Bt.height,Rt,Bt.data):a.compressedTexImage2D(o.TEXTURE_2D,bt,Jt,Bt.width,Bt.height,0,Bt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Ct&&a.texSubImage2D(o.TEXTURE_2D,bt,0,0,Bt.width,Bt.height,Rt,te,Bt.data):a.texImage2D(o.TEXTURE_2D,bt,Jt,Bt.width,Bt.height,0,Rt,te,Bt.data)}else if(E.isDataArrayTexture)if(B){if(Nt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,wt,Jt,St.width,St.height,St.depth),Ct)if(E.layerUpdates.size>0){const bt=S_(St.width,St.height,E.format,E.type);for(const xt of E.layerUpdates){const Vt=St.data.subarray(xt*bt/St.data.BYTES_PER_ELEMENT,(xt+1)*bt/St.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,St.width,St.height,1,Rt,te,Vt)}E.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Rt,te,St.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Jt,St.width,St.height,St.depth,0,Rt,te,St.data);else if(E.isData3DTexture)B?(Nt&&a.texStorage3D(o.TEXTURE_3D,wt,Jt,St.width,St.height,St.depth),Ct&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Rt,te,St.data)):a.texImage3D(o.TEXTURE_3D,0,Jt,St.width,St.height,St.depth,0,Rt,te,St.data);else if(E.isFramebufferTexture){if(Nt)if(B)a.texStorage2D(o.TEXTURE_2D,wt,Jt,St.width,St.height);else{let bt=St.width,xt=St.height;for(let Vt=0;Vt<wt;Vt++)a.texImage2D(o.TEXTURE_2D,Vt,Jt,bt,xt,0,Rt,te,null),bt>>=1,xt>>=1}}else if(re.length>0){if(B&&Nt){const bt=ae(re[0]);a.texStorage2D(o.TEXTURE_2D,wt,Jt,bt.width,bt.height)}for(let bt=0,xt=re.length;bt<xt;bt++)Bt=re[bt],B?Ct&&a.texSubImage2D(o.TEXTURE_2D,bt,0,0,Rt,te,Bt):a.texImage2D(o.TEXTURE_2D,bt,Jt,Rt,te,Bt);E.generateMipmaps=!1}else if(B){if(Nt){const bt=ae(St);a.texStorage2D(o.TEXTURE_2D,wt,Jt,bt.width,bt.height)}Ct&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Rt,te,St)}else a.texImage2D(o.TEXTURE_2D,0,Jt,Rt,te,St);y(E)&&S(mt),Gt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function nt(D,E,et){if(E.image.length!==6)return;const mt=Me(D,E),vt=E.source;a.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+et);const ct=s.get(vt);if(vt.version!==ct.__version||mt===!0){a.activeTexture(o.TEXTURE0+et);const Gt=Ne.getPrimaries(Ne.workingColorSpace),Ut=E.colorSpace===or?null:Ne.getPrimaries(E.colorSpace),jt=E.colorSpace===or||Gt===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);const kt=E.isCompressedTexture||E.image[0].isCompressedTexture,St=E.image[0]&&E.image[0].isDataTexture,Rt=[];for(let xt=0;xt<6;xt++)!kt&&!St?Rt[xt]=C(E.image[xt],!0,u.maxCubemapSize):Rt[xt]=St?E.image[xt].image:E.image[xt],Rt[xt]=Yt(E,Rt[xt]);const te=Rt[0],Jt=f.convert(E.format,E.colorSpace),Bt=f.convert(E.type),re=L(E.internalFormat,Jt,Bt,E.colorSpace),B=E.isVideoTexture!==!0,Nt=ct.__version===void 0||mt===!0,Ct=vt.dataReady;let wt=V(E,te);ce(o.TEXTURE_CUBE_MAP,E);let bt;if(kt){B&&Nt&&a.texStorage2D(o.TEXTURE_CUBE_MAP,wt,re,te.width,te.height);for(let xt=0;xt<6;xt++){bt=Rt[xt].mipmaps;for(let Vt=0;Vt<bt.length;Vt++){const le=bt[Vt];E.format!==Di?Jt!==null?B?Ct&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt,0,0,le.width,le.height,Jt,le.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt,re,le.width,le.height,0,le.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt,0,0,le.width,le.height,Jt,Bt,le.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt,re,le.width,le.height,0,Jt,Bt,le.data)}}}else{if(bt=E.mipmaps,B&&Nt){bt.length>0&&wt++;const xt=ae(Rt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,wt,re,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(St){B?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Rt[xt].width,Rt[xt].height,Jt,Bt,Rt[xt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,re,Rt[xt].width,Rt[xt].height,0,Jt,Bt,Rt[xt].data);for(let Vt=0;Vt<bt.length;Vt++){const Ye=bt[Vt].image[xt].image;B?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt+1,0,0,Ye.width,Ye.height,Jt,Bt,Ye.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt+1,re,Ye.width,Ye.height,0,Jt,Bt,Ye.data)}}else{B?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Jt,Bt,Rt[xt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,re,Jt,Bt,Rt[xt]);for(let Vt=0;Vt<bt.length;Vt++){const le=bt[Vt];B?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt+1,0,0,Jt,Bt,le.image[xt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Vt+1,re,Jt,Bt,le.image[xt])}}}y(E)&&S(o.TEXTURE_CUBE_MAP),ct.__version=vt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function yt(D,E,et,mt,vt,ct){const Gt=f.convert(et.format,et.colorSpace),Ut=f.convert(et.type),jt=L(et.internalFormat,Gt,Ut,et.colorSpace),kt=s.get(E),St=s.get(et);if(St.__renderTarget=E,!kt.__hasExternalTextures){const Rt=Math.max(1,E.width>>ct),te=Math.max(1,E.height>>ct);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?a.texImage3D(vt,ct,jt,Rt,te,E.depth,0,Gt,Ut,null):a.texImage2D(vt,ct,jt,Rt,te,0,Gt,Ut,null)}a.bindFramebuffer(o.FRAMEBUFFER,D),It(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,vt,St.__webglTexture,0,$t(E)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,vt,St.__webglTexture,ct),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ot(D,E,et){if(o.bindRenderbuffer(o.RENDERBUFFER,D),E.depthBuffer){const mt=E.depthTexture,vt=mt&&mt.isDepthTexture?mt.type:null,ct=P(E.stencilBuffer,vt),Gt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=$t(E);It(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ut,ct,E.width,E.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ut,ct,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ct,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Gt,o.RENDERBUFFER,D)}else{const mt=E.textures;for(let vt=0;vt<mt.length;vt++){const ct=mt[vt],Gt=f.convert(ct.format,ct.colorSpace),Ut=f.convert(ct.type),jt=L(ct.internalFormat,Gt,Ut,ct.colorSpace),kt=$t(E);et&&It(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,kt,jt,E.width,E.height):It(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,kt,jt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,jt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(E.depthTexture);mt.__renderTarget=E,(!mt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),lt(E.depthTexture,0);const vt=mt.__webglTexture,ct=$t(E);if(E.depthTexture.format===rl)It(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0,ct):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0);else if(E.depthTexture.format===sl)It(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0,ct):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Mt(D){const E=s.get(D),et=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const mt=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),mt){const vt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,mt.removeEventListener("dispose",vt)};mt.addEventListener("dispose",vt),E.__depthDisposeCallback=vt}E.__boundDepthTexture=mt}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");const mt=D.texture.mipmaps;mt&&mt.length>0?At(E.__webglFramebuffer[0],D):At(E.__webglFramebuffer,D)}else if(et){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]===void 0)E.__webglDepthbuffer[mt]=o.createRenderbuffer(),Ot(E.__webglDepthbuffer[mt],D,!1);else{const vt=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ct)}}else{const mt=D.texture.mipmaps;if(mt&&mt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Ot(E.__webglDepthbuffer,D,!1);else{const vt=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ct)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ht(D,E,et){const mt=s.get(D);E!==void 0&&yt(mt.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&Mt(D)}function se(D){const E=D.texture,et=s.get(D),mt=s.get(E);D.addEventListener("dispose",O);const vt=D.textures,ct=D.isWebGLCubeRenderTarget===!0,Gt=vt.length>1;if(Gt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=E.version,d.memory.textures++),ct){et.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer[Ut]=[];for(let jt=0;jt<E.mipmaps.length;jt++)et.__webglFramebuffer[Ut][jt]=o.createFramebuffer()}else et.__webglFramebuffer[Ut]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer=[];for(let Ut=0;Ut<E.mipmaps.length;Ut++)et.__webglFramebuffer[Ut]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Gt)for(let Ut=0,jt=vt.length;Ut<jt;Ut++){const kt=s.get(vt[Ut]);kt.__webglTexture===void 0&&(kt.__webglTexture=o.createTexture(),d.memory.textures++)}if(D.samples>0&&It(D)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Ut=0;Ut<vt.length;Ut++){const jt=vt[Ut];et.__webglColorRenderbuffer[Ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[Ut]);const kt=f.convert(jt.format,jt.colorSpace),St=f.convert(jt.type),Rt=L(jt.internalFormat,kt,St,jt.colorSpace,D.isXRRenderTarget===!0),te=$t(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Rt,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,et.__webglColorRenderbuffer[Ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),Ot(et.__webglDepthRenderbuffer,D,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ct){a.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),ce(o.TEXTURE_CUBE_MAP,E);for(let Ut=0;Ut<6;Ut++)if(E.mipmaps&&E.mipmaps.length>0)for(let jt=0;jt<E.mipmaps.length;jt++)yt(et.__webglFramebuffer[Ut][jt],D,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,jt);else yt(et.__webglFramebuffer[Ut],D,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);y(E)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Gt){for(let Ut=0,jt=vt.length;Ut<jt;Ut++){const kt=vt[Ut],St=s.get(kt);let Rt=o.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Rt=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Rt,St.__webglTexture),ce(Rt,kt),yt(et.__webglFramebuffer,D,kt,o.COLOR_ATTACHMENT0+Ut,Rt,0),y(kt)&&S(Rt)}a.unbindTexture()}else{let Ut=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ut=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ut,mt.__webglTexture),ce(Ut,E),E.mipmaps&&E.mipmaps.length>0)for(let jt=0;jt<E.mipmaps.length;jt++)yt(et.__webglFramebuffer[jt],D,E,o.COLOR_ATTACHMENT0,Ut,jt);else yt(et.__webglFramebuffer,D,E,o.COLOR_ATTACHMENT0,Ut,0);y(E)&&S(Ut),a.unbindTexture()}D.depthBuffer&&Mt(D)}function Ve(D){const E=D.textures;for(let et=0,mt=E.length;et<mt;et++){const vt=E[et];if(y(vt)){const ct=z(D),Gt=s.get(vt).__webglTexture;a.bindTexture(ct,Gt),S(ct),a.unbindTexture()}}}const F=[],oe=[];function Qt(D){if(D.samples>0){if(It(D)===!1){const E=D.textures,et=D.width,mt=D.height;let vt=o.COLOR_BUFFER_BIT;const ct=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Gt=s.get(D),Ut=E.length>1;if(Ut)for(let kt=0;kt<E.length;kt++)a.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+kt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+kt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer);const jt=D.texture.mipmaps;jt&&jt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let kt=0;kt<E.length;kt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),Ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[kt]);const St=s.get(E[kt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,St,0)}o.blitFramebuffer(0,0,et,mt,0,0,et,mt,vt,o.NEAREST),g===!0&&(F.length=0,oe.length=0,F.push(o.COLOR_ATTACHMENT0+kt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(F.push(ct),oe.push(ct),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,oe)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,F))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ut)for(let kt=0;kt<E.length;kt++){a.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+kt,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[kt]);const St=s.get(E[kt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+kt,o.TEXTURE_2D,St,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&g){const E=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function $t(D){return Math.min(u.maxSamples,D.samples)}function It(D){const E=s.get(D);return D.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ie(D){const E=d.render.frame;_.get(D)!==E&&(_.set(D,E),D.update())}function Yt(D,E){const et=D.colorSpace,mt=D.format,vt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||et!==Qs&&et!==or&&(Ne.getTransfer(et)===qe?(mt!==Di||vt!==Zi)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):sn("WebGLTextures: Unsupported texture color space:",et)),E}function ae(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(x.width=D.naturalWidth||D.width,x.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(x.width=D.displayWidth,x.height=D.displayHeight):(x.width=D.width,x.height=D.height),x}this.allocateTextureUnit=rt,this.resetTextureUnits=J,this.setTexture2D=lt,this.setTexture2DArray=Y,this.setTexture3D=st,this.setTextureCube=K,this.rebindTextures=Ht,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=It}function pA(o,n){function a(s,u=or){let f;const d=Ne.getTransfer(u);if(s===Zi)return o.UNSIGNED_BYTE;if(s===Sp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===yp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===K_)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Q_)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Z_)return o.BYTE;if(s===j_)return o.SHORT;if(s===il)return o.UNSIGNED_SHORT;if(s===vp)return o.INT;if(s===Yr)return o.UNSIGNED_INT;if(s===Ma)return o.FLOAT;if(s===$s)return o.HALF_FLOAT;if(s===J_)return o.ALPHA;if(s===$_)return o.RGB;if(s===Di)return o.RGBA;if(s===rl)return o.DEPTH_COMPONENT;if(s===sl)return o.DEPTH_STENCIL;if(s===tv)return o.RED;if(s===Mp)return o.RED_INTEGER;if(s===bp)return o.RG;if(s===Ep)return o.RG_INTEGER;if(s===Tp)return o.RGBA_INTEGER;if(s===lc||s===uc||s===cc||s===fc)if(d===qe)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===lc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===uc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===cc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===fc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===lc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===uc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===cc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===fc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Gh||s===Vh||s===Xh||s===qh)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Gh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Vh)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Xh)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===qh)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Yh||s===kh||s===Wh)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Yh||s===kh)return d===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Wh)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Zh||s===jh||s===Kh||s===Qh||s===Jh||s===$h||s===tp||s===ep||s===np||s===ip||s===ap||s===rp||s===sp||s===op)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Zh)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===jh)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Kh)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Qh)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Jh)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===$h)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===tp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ep)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===np)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ip)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ap)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===rp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===sp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===op)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===lp||s===up||s===cp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===lp)return d===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===up)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===cp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===fp||s===dp||s===hp||s===pp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===fp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===dp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===hp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===pp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===al?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const mA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xA=`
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

}`;class gA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new pv(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new Ta({vertexShader:mA,fragmentShader:xA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Ki(new hl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _A extends to{constructor(n,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",g=1,x=null,_=null,m=null,v=null,M=null,T=null;const C=typeof XRWebGLBinding<"u",y=new gA,S={},z=a.getContextAttributes();let L=null,P=null;const V=[],U=[],O=new Le;let W=null;const w=new _i;w.viewport=new nn;const R=new _i;R.viewport=new nn;const G=[w,R],J=new I3;let rt=null,pt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=V[$];return nt===void 0&&(nt=new Sh,V[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=V[$];return nt===void 0&&(nt=new Sh,V[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=V[$];return nt===void 0&&(nt=new Sh,V[$]=nt),nt.getHandSpace()};function lt($){const nt=U.indexOf($.inputSource);if(nt===-1)return;const yt=V[nt];yt!==void 0&&(yt.update($.inputSource,$.frame,x||d),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){u.removeEventListener("select",lt),u.removeEventListener("selectstart",lt),u.removeEventListener("selectend",lt),u.removeEventListener("squeeze",lt),u.removeEventListener("squeezestart",lt),u.removeEventListener("squeezeend",lt),u.removeEventListener("end",Y),u.removeEventListener("inputsourceschange",st);for(let $=0;$<V.length;$++){const nt=U[$];nt!==null&&(U[$]=null,V[$].disconnect(nt))}rt=null,pt=null,y.reset();for(const $ in S)delete S[$];n.setRenderTarget(L),M=null,v=null,m=null,u=null,P=null,ft.stop(),s.isPresenting=!1,n.setPixelRatio(W),n.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,s.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){h=$,s.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return x||d},this.setReferenceSpace=function($){x=$},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(u,a)),m},this.getFrame=function(){return T},this.getSession=function(){return u},this.setSession=async function($){if(u=$,u!==null){if(L=n.getRenderTarget(),u.addEventListener("select",lt),u.addEventListener("selectstart",lt),u.addEventListener("selectend",lt),u.addEventListener("squeeze",lt),u.addEventListener("squeezestart",lt),u.addEventListener("squeezeend",lt),u.addEventListener("end",Y),u.addEventListener("inputsourceschange",st),z.xrCompatible!==!0&&await a.makeXRCompatible(),W=n.getPixelRatio(),n.getSize(O),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ot=null,At=null;z.depth&&(At=z.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,yt=z.stencil?sl:rl,Ot=z.stencil?al:Yr);const Mt={colorFormat:a.RGBA8,depthFormat:At,scaleFactor:f};m=this.getBinding(),v=m.createProjectionLayer(Mt),u.updateRenderState({layers:[v]}),n.setPixelRatio(1),n.setSize(v.textureWidth,v.textureHeight,!1),P=new kr(v.textureWidth,v.textureHeight,{format:Di,type:Zi,depthTexture:new hv(v.textureWidth,v.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:z.stencil,colorSpace:n.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const yt={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,yt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),P=new kr(M.framebufferWidth,M.framebufferHeight,{format:Di,type:Zi,colorSpace:n.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(g),x=null,d=await u.requestReferenceSpace(h),ft.setContext(u),ft.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function st($){for(let nt=0;nt<$.removed.length;nt++){const yt=$.removed[nt],Ot=U.indexOf(yt);Ot>=0&&(U[Ot]=null,V[Ot].disconnect(yt))}for(let nt=0;nt<$.added.length;nt++){const yt=$.added[nt];let Ot=U.indexOf(yt);if(Ot===-1){for(let Mt=0;Mt<V.length;Mt++)if(Mt>=U.length){U.push(yt),Ot=Mt;break}else if(U[Mt]===null){U[Mt]=yt,Ot=Mt;break}if(Ot===-1)break}const At=V[Ot];At&&At.connect(yt)}}const K=new ut,gt=new ut;function _t($,nt,yt){K.setFromMatrixPosition(nt.matrixWorld),gt.setFromMatrixPosition(yt.matrixWorld);const Ot=K.distanceTo(gt),At=nt.projectionMatrix.elements,Mt=yt.projectionMatrix.elements,Ht=At[14]/(At[10]-1),se=At[14]/(At[10]+1),Ve=(At[9]+1)/At[5],F=(At[9]-1)/At[5],oe=(At[8]-1)/At[0],Qt=(Mt[8]+1)/Mt[0],$t=Ht*oe,It=Ht*Qt,Ie=Ot/(-oe+Qt),Yt=Ie*-oe;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Yt),$.translateZ(Ie),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),At[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const ae=Ht+Ie,D=se+Ie,E=$t-Yt,et=It+(Ot-Yt),mt=Ve*se/D*ae,vt=F*se/D*ae;$.projectionMatrix.makePerspective(E,et,mt,vt,ae,D),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function qt($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(u===null)return;let nt=$.near,yt=$.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(yt=y.depthFar)),J.near=R.near=w.near=nt,J.far=R.far=w.far=yt,(rt!==J.near||pt!==J.far)&&(u.updateRenderState({depthNear:J.near,depthFar:J.far}),rt=J.near,pt=J.far),J.layers.mask=$.layers.mask|6,w.layers.mask=J.layers.mask&3,R.layers.mask=J.layers.mask&5;const Ot=$.parent,At=J.cameras;qt(J,Ot);for(let Mt=0;Mt<At.length;Mt++)qt(At[Mt],Ot);At.length===2?_t(J,w,R):J.projectionMatrix.copy(w.projectionMatrix),ce($,J,Ot)};function ce($,nt,yt){yt===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=mp*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(v===null&&M===null))return g},this.setFoveation=function($){g=$,v!==null&&(v.fixedFoveation=$),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(J)},this.getCameraTexture=function($){return S[$]};let Me=null;function I($,nt){if(_=nt.getViewerPose(x||d),T=nt,_!==null){const yt=_.views;M!==null&&(n.setRenderTargetFramebuffer(P,M.framebuffer),n.setRenderTarget(P));let Ot=!1;yt.length!==J.cameras.length&&(J.cameras.length=0,Ot=!0);for(let se=0;se<yt.length;se++){const Ve=yt[se];let F=null;if(M!==null)F=M.getViewport(Ve);else{const Qt=m.getViewSubImage(v,Ve);F=Qt.viewport,se===0&&(n.setRenderTargetTextures(P,Qt.colorTexture,Qt.depthStencilTexture),n.setRenderTarget(P))}let oe=G[se];oe===void 0&&(oe=new _i,oe.layers.enable(se),oe.viewport=new nn,G[se]=oe),oe.matrix.fromArray(Ve.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ve.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(F.x,F.y,F.width,F.height),se===0&&(J.matrix.copy(oe.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Ot===!0&&J.cameras.push(oe)}const At=u.enabledFeatures;if(At&&At.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&C){m=s.getBinding();const se=m.getDepthInformation(yt[0]);se&&se.isValid&&se.texture&&y.init(se,u.renderState)}if(At&&At.includes("camera-access")&&C){n.state.unbindTexture(),m=s.getBinding();for(let se=0;se<yt.length;se++){const Ve=yt[se].camera;if(Ve){let F=S[Ve];F||(F=new pv,S[Ve]=F);const oe=m.getCameraImage(Ve);F.sourceTexture=oe}}}}for(let yt=0;yt<V.length;yt++){const Ot=U[yt],At=V[yt];Ot!==null&&At!==void 0&&At.update(Ot,nt,x||d)}Me&&Me($,nt),nt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:nt}),T=null}const ft=new gv;ft.setAnimationLoop(I),this.setAnimationLoop=function($){Me=$},this.dispose=function(){}}}const Hr=new ji,vA=new on;function SA(o,n){function a(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,cv(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,z,L,P){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),m(y,S)):S.isMeshPhongMaterial?(f(y,S),_(y,S)):S.isMeshStandardMaterial?(f(y,S),v(y,S),S.isMeshPhysicalMaterial&&M(y,S,P)):S.isMeshMatcapMaterial?(f(y,S),T(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),C(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(d(y,S),S.isLineDashedMaterial&&h(y,S)):S.isPointsMaterial?g(y,S,z,L):S.isSpriteMaterial?x(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Zn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Zn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const z=n.get(S),L=z.envMap,P=z.envMapRotation;L&&(y.envMap.value=L,Hr.copy(P),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),y.envMapRotation.value.setFromMatrix4(vA.makeRotationFromEuler(Hr)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform))}function d(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform))}function h(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function g(y,S,z,L){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*z,y.scale.value=L*.5,S.map&&(y.map.value=S.map,a(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function x(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function _(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function m(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function v(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,z){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Zn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=z.texture,y.transmissionSamplerSize.value.set(z.width,z.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,S){S.matcap&&(y.matcap.value=S.matcap)}function C(y,S){const z=n.get(S).light;y.referencePosition.value.setFromMatrixPosition(z.matrixWorld),y.nearDistance.value=z.shadow.camera.near,y.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function yA(o,n,a,s){let u={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(z,L){const P=L.program;s.uniformBlockBinding(z,P)}function x(z,L){let P=u[z.id];P===void 0&&(T(z),P=_(z),u[z.id]=P,z.addEventListener("dispose",y));const V=L.program;s.updateUBOMapping(z,V);const U=n.render.frame;f[z.id]!==U&&(v(z),f[z.id]=U)}function _(z){const L=m();z.__bindingPointIndex=L;const P=o.createBuffer(),V=z.__size,U=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,P),o.bufferData(o.UNIFORM_BUFFER,V,U),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,P),P}function m(){for(let z=0;z<h;z++)if(d.indexOf(z)===-1)return d.push(z),z;return sn("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(z){const L=u[z.id],P=z.uniforms,V=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let U=0,O=P.length;U<O;U++){const W=Array.isArray(P[U])?P[U]:[P[U]];for(let w=0,R=W.length;w<R;w++){const G=W[w];if(M(G,U,w,V)===!0){const J=G.__offset,rt=Array.isArray(G.value)?G.value:[G.value];let pt=0;for(let lt=0;lt<rt.length;lt++){const Y=rt[lt],st=C(Y);typeof Y=="number"||typeof Y=="boolean"?(G.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,J+pt,G.__data)):Y.isMatrix3?(G.__data[0]=Y.elements[0],G.__data[1]=Y.elements[1],G.__data[2]=Y.elements[2],G.__data[3]=0,G.__data[4]=Y.elements[3],G.__data[5]=Y.elements[4],G.__data[6]=Y.elements[5],G.__data[7]=0,G.__data[8]=Y.elements[6],G.__data[9]=Y.elements[7],G.__data[10]=Y.elements[8],G.__data[11]=0):(Y.toArray(G.__data,pt),pt+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,J,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(z,L,P,V){const U=z.value,O=L+"_"+P;if(V[O]===void 0)return typeof U=="number"||typeof U=="boolean"?V[O]=U:V[O]=U.clone(),!0;{const W=V[O];if(typeof U=="number"||typeof U=="boolean"){if(W!==U)return V[O]=U,!0}else if(W.equals(U)===!1)return W.copy(U),!0}return!1}function T(z){const L=z.uniforms;let P=0;const V=16;for(let O=0,W=L.length;O<W;O++){const w=Array.isArray(L[O])?L[O]:[L[O]];for(let R=0,G=w.length;R<G;R++){const J=w[R],rt=Array.isArray(J.value)?J.value:[J.value];for(let pt=0,lt=rt.length;pt<lt;pt++){const Y=rt[pt],st=C(Y),K=P%V,gt=K%st.boundary,_t=K+gt;P+=gt,_t!==0&&V-_t<st.storage&&(P+=V-_t),J.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=P,P+=st.storage}}}const U=P%V;return U>0&&(P+=V-U),z.__size=P,z.__cache={},this}function C(z){const L={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(L.boundary=4,L.storage=4):z.isVector2?(L.boundary=8,L.storage=8):z.isVector3||z.isColor?(L.boundary=16,L.storage=12):z.isVector4?(L.boundary=16,L.storage=16):z.isMatrix3?(L.boundary=48,L.storage=48):z.isMatrix4?(L.boundary=64,L.storage=64):z.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):he("WebGLRenderer: Unsupported uniform value type.",z),L}function y(z){const L=z.target;L.removeEventListener("dispose",y);const P=d.indexOf(L.__bindingPointIndex);d.splice(P,1),o.deleteBuffer(u[L.id]),delete u[L.id],delete f[L.id]}function S(){for(const z in u)o.deleteBuffer(u[z]);d=[],u={},f={}}return{bind:g,update:x,dispose:S}}const MA=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let _a=null;function bA(){return _a===null&&(_a=new R3(MA,32,32,bp,$s),_a.minFilter=vi,_a.magFilter=vi,_a.wrapS=ya,_a.wrapT=ya,_a.generateMipmaps=!1,_a.needsUpdate=!0),_a}class EA{constructor(n={}){const{canvas:a=JM(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:x=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:v=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const T=new Set([Tp,Ep,Mp]),C=new Set([Zi,Yr,il,al,Sp,yp]),y=new Uint32Array(4),S=new Int32Array(4);let z=null,L=null;const P=[],V=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let O=!1;this._outputColorSpace=ri;let W=0,w=0,R=null,G=-1,J=null;const rt=new nn,pt=new nn;let lt=null;const Y=new De(0);let st=0,K=a.width,gt=a.height,_t=1,qt=null,ce=null;const Me=new nn(0,0,K,gt),I=new nn(0,0,K,gt);let ft=!1;const $=new wp;let nt=!1,yt=!1;const Ot=new on,At=new ut,Mt=new nn,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function Ve(){return R===null?_t:1}let F=s;function oe(A,Z){return a.getContext(A,Z)}try{const A={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:x,powerPreference:_,failIfMajorPerformanceCaveat:m};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${_p}`),a.addEventListener("webglcontextlost",bt,!1),a.addEventListener("webglcontextrestored",xt,!1),a.addEventListener("webglcontextcreationerror",Vt,!1),F===null){const Z="webgl2";if(F=oe(Z,A),F===null)throw oe(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let Qt,$t,It,Ie,Yt,ae,D,E,et,mt,vt,ct,Gt,Ut,jt,kt,St,Rt,te,Jt,Bt,re,B,Nt;function Ct(){Qt=new N1(F),Qt.init(),re=new pA(F,Qt),$t=new b1(F,Qt,n,re),It=new dA(F,Qt),$t.reversedDepthBuffer&&v&&It.buffers.depth.setReversed(!0),Ie=new z1(F),Yt=new $T,ae=new hA(F,Qt,It,Yt,$t,re,Ie),D=new T1(U),E=new U1(U),et=new F3(F),B=new y1(F,et),mt=new L1(F,et,Ie,B),vt=new I1(F,mt,et,Ie),te=new P1(F,$t,ae),kt=new E1(Yt),ct=new JT(U,D,E,Qt,$t,B,kt),Gt=new SA(U,Yt),Ut=new eA,jt=new oA(Qt),Rt=new S1(U,D,E,It,vt,M,g),St=new cA(U,vt,$t),Nt=new yA(F,Ie,$t,It),Jt=new M1(F,Qt,Ie),Bt=new O1(F,Qt,Ie),Ie.programs=ct.programs,U.capabilities=$t,U.extensions=Qt,U.properties=Yt,U.renderLists=Ut,U.shadowMap=St,U.state=It,U.info=Ie}Ct();const wt=new _A(U,F);this.xr=wt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=Qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(A){A!==void 0&&(_t=A,this.setSize(K,gt,!1))},this.getSize=function(A){return A.set(K,gt)},this.setSize=function(A,Z,at=!0){if(wt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,gt=Z,a.width=Math.floor(A*_t),a.height=Math.floor(Z*_t),at===!0&&(a.style.width=A+"px",a.style.height=Z+"px"),this.setViewport(0,0,A,Z)},this.getDrawingBufferSize=function(A){return A.set(K*_t,gt*_t).floor()},this.setDrawingBufferSize=function(A,Z,at){K=A,gt=Z,_t=at,a.width=Math.floor(A*at),a.height=Math.floor(Z*at),this.setViewport(0,0,A,Z)},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(Me)},this.setViewport=function(A,Z,at,ot){A.isVector4?Me.set(A.x,A.y,A.z,A.w):Me.set(A,Z,at,ot),It.viewport(rt.copy(Me).multiplyScalar(_t).round())},this.getScissor=function(A){return A.copy(I)},this.setScissor=function(A,Z,at,ot){A.isVector4?I.set(A.x,A.y,A.z,A.w):I.set(A,Z,at,ot),It.scissor(pt.copy(I).multiplyScalar(_t).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){It.setScissorTest(ft=A)},this.setOpaqueSort=function(A){qt=A},this.setTransparentSort=function(A){ce=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(A=!0,Z=!0,at=!0){let ot=0;if(A){let j=!1;if(R!==null){const Et=R.texture.format;j=T.has(Et)}if(j){const Et=R.texture.type,Tt=C.has(Et),Lt=Rt.getClearColor(),Pt=Rt.getClearAlpha(),ee=Lt.r,ie=Lt.g,Kt=Lt.b;Tt?(y[0]=ee,y[1]=ie,y[2]=Kt,y[3]=Pt,F.clearBufferuiv(F.COLOR,0,y)):(S[0]=ee,S[1]=ie,S[2]=Kt,S[3]=Pt,F.clearBufferiv(F.COLOR,0,S))}else ot|=F.COLOR_BUFFER_BIT}Z&&(ot|=F.DEPTH_BUFFER_BIT),at&&(ot|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",bt,!1),a.removeEventListener("webglcontextrestored",xt,!1),a.removeEventListener("webglcontextcreationerror",Vt,!1),Rt.dispose(),Ut.dispose(),jt.dispose(),Yt.dispose(),D.dispose(),E.dispose(),vt.dispose(),B.dispose(),Nt.dispose(),ct.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",pl),wt.removeEventListener("sessionend",ml),Qi.stop()};function bt(A){A.preventDefault(),t_("WebGLRenderer: Context Lost."),O=!0}function xt(){t_("WebGLRenderer: Context Restored."),O=!1;const A=Ie.autoReset,Z=St.enabled,at=St.autoUpdate,ot=St.needsUpdate,j=St.type;Ct(),Ie.autoReset=A,St.enabled=Z,St.autoUpdate=at,St.needsUpdate=ot,St.type=j}function Vt(A){sn("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function le(A){const Z=A.target;Z.removeEventListener("dispose",le),Ye(Z)}function Ye(A){Re(A),Yt.remove(A)}function Re(A){const Z=Yt.get(A).programs;Z!==void 0&&(Z.forEach(function(at){ct.releaseProgram(at)}),A.isShaderMaterial&&ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,Z,at,ot,j,Et){Z===null&&(Z=Ht);const Tt=j.isMesh&&j.matrixWorld.determinant()<0,Lt=gl(A,Z,at,ot,j);It.setMaterial(ot,Tt);let Pt=at.index,ee=1;if(ot.wireframe===!0){if(Pt=mt.getWireframeAttribute(at),Pt===void 0)return;ee=2}const ie=at.drawRange,Kt=at.attributes.position;let ge=ie.start*ee,Ce=(ie.start+ie.count)*ee;Et!==null&&(ge=Math.max(ge,Et.start*ee),Ce=Math.min(Ce,(Et.start+Et.count)*ee)),Pt!==null?(ge=Math.max(ge,0),Ce=Math.min(Ce,Pt.count)):Kt!=null&&(ge=Math.max(ge,0),Ce=Math.min(Ce,Kt.count));const ke=Ce-ge;if(ke<0||ke===1/0)return;B.setup(j,ot,Lt,at,Pt);let We,Te=Jt;if(Pt!==null&&(We=et.get(Pt),Te=Bt,Te.setIndex(We)),j.isMesh)ot.wireframe===!0?(It.setLineWidth(ot.wireframeLinewidth*Ve()),Te.setMode(F.LINES)):Te.setMode(F.TRIANGLES);else if(j.isLine){let Wt=ot.linewidth;Wt===void 0&&(Wt=1),It.setLineWidth(Wt*Ve()),j.isLineSegments?Te.setMode(F.LINES):j.isLineLoop?Te.setMode(F.LINE_LOOP):Te.setMode(F.LINE_STRIP)}else j.isPoints?Te.setMode(F.POINTS):j.isSprite&&Te.setMode(F.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ol("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))Te.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Wt=j._multiDrawStarts,Be=j._multiDrawCounts,_e=j._multiDrawCount,Ue=Pt?et.get(Pt).bytesPerElement:1,Ji=Yt.get(ot).currentProgram.getUniforms();for(let Dn=0;Dn<_e;Dn++)Ji.setValue(F,"_gl_DrawID",Dn),Te.render(Wt[Dn]/Ue,Be[Dn])}else if(j.isInstancedMesh)Te.renderInstances(ge,ke,j.count);else if(at.isInstancedBufferGeometry){const Wt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Be=Math.min(at.instanceCount,Wt);Te.renderInstances(ge,ke,Be)}else Te.render(ge,ke)};function Qe(A,Z,at){A.transparent===!0&&A.side===Sa&&A.forceSinglePass===!1?(A.side=Zn,A.needsUpdate=!0,Ui(A,Z,at),A.side=cr,A.needsUpdate=!0,Ui(A,Z,at),A.side=Sa):Ui(A,Z,at)}this.compile=function(A,Z,at=null){at===null&&(at=A),L=jt.get(at),L.init(Z),V.push(L),at.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(L.pushLight(j),j.castShadow&&L.pushShadow(j))}),A!==at&&A.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(L.pushLight(j),j.castShadow&&L.pushShadow(j))}),L.setupLights();const ot=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Et=j.material;if(Et)if(Array.isArray(Et))for(let Tt=0;Tt<Et.length;Tt++){const Lt=Et[Tt];Qe(Lt,at,j),ot.add(Lt)}else Qe(Et,at,j),ot.add(Et)}),L=V.pop(),ot},this.compileAsync=function(A,Z,at=null){const ot=this.compile(A,Z,at);return new Promise(j=>{function Et(){if(ot.forEach(function(Tt){Yt.get(Tt).currentProgram.isReady()&&ot.delete(Tt)}),ot.size===0){j(A);return}setTimeout(Et,10)}Qt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ln=null;function On(A){ln&&ln(A)}function pl(){Qi.stop()}function ml(){Qi.start()}const Qi=new gv;Qi.setAnimationLoop(On),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(A){ln=A,wt.setAnimationLoop(A),A===null?Qi.stop():Qi.start()},wt.addEventListener("sessionstart",pl),wt.addEventListener("sessionend",ml),this.render=function(A,Z){if(Z!==void 0&&Z.isCamera!==!0){sn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(Z),Z=wt.getCamera()),A.isScene===!0&&A.onBeforeRender(U,A,Z,R),L=jt.get(A,V.length),L.init(Z),V.push(L),Ot.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$.setFromProjectionMatrix(Ot,Yi,Z.reversedDepth),yt=this.localClippingEnabled,nt=kt.init(this.clippingPlanes,yt),z=Ut.get(A,P.length),z.init(),P.push(z),wt.enabled===!0&&wt.isPresenting===!0){const Et=U.xr.getDepthSensingMesh();Et!==null&&Ra(Et,Z,-1/0,U.sortObjects)}Ra(A,Z,0,U.sortObjects),z.finish(),U.sortObjects===!0&&z.sort(qt,ce),se=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,se&&Rt.addToRenderList(z,A),this.info.render.frame++,nt===!0&&kt.beginShadows();const at=L.state.shadowsArray;St.render(at,A,Z),nt===!0&&kt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=z.opaque,j=z.transmissive;if(L.setupLights(),Z.isArrayCamera){const Et=Z.cameras;if(j.length>0)for(let Tt=0,Lt=Et.length;Tt<Lt;Tt++){const Pt=Et[Tt];dr(ot,j,A,Pt)}se&&Rt.render(A);for(let Tt=0,Lt=Et.length;Tt<Lt;Tt++){const Pt=Et[Tt];fr(z,A,Pt,Pt.viewport)}}else j.length>0&&dr(ot,j,A,Z),se&&Rt.render(A),fr(z,A,Z);R!==null&&w===0&&(ae.updateMultisampleRenderTarget(R),ae.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(U,A,Z),B.resetDefaultState(),G=-1,J=null,V.pop(),V.length>0?(L=V[V.length-1],nt===!0&&kt.setGlobalState(U.clippingPlanes,L.state.camera)):L=null,P.pop(),P.length>0?z=P[P.length-1]:z=null};function Ra(A,Z,at,ot){if(A.visible===!1)return;if(A.layers.test(Z.layers)){if(A.isGroup)at=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Z);else if(A.isLight)L.pushLight(A),A.castShadow&&L.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){ot&&Mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ot);const Tt=vt.update(A),Lt=A.material;Lt.visible&&z.push(A,Tt,Lt,at,Mt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){const Tt=vt.update(A),Lt=A.material;if(ot&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Mt.copy(A.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Mt.copy(Tt.boundingSphere.center)),Mt.applyMatrix4(A.matrixWorld).applyMatrix4(Ot)),Array.isArray(Lt)){const Pt=Tt.groups;for(let ee=0,ie=Pt.length;ee<ie;ee++){const Kt=Pt[ee],ge=Lt[Kt.materialIndex];ge&&ge.visible&&z.push(A,Tt,ge,at,Mt.z,Kt)}}else Lt.visible&&z.push(A,Tt,Lt,at,Mt.z,null)}}const Et=A.children;for(let Tt=0,Lt=Et.length;Tt<Lt;Tt++)Ra(Et[Tt],Z,at,ot)}function fr(A,Z,at,ot){const{opaque:j,transmissive:Et,transparent:Tt}=A;L.setupLightsView(at),nt===!0&&kt.setGlobalState(U.clippingPlanes,at),ot&&It.viewport(rt.copy(ot)),j.length>0&&oi(j,Z,at),Et.length>0&&oi(Et,Z,at),Tt.length>0&&oi(Tt,Z,at),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function dr(A,Z,at,ot){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;L.state.transmissionRenderTarget[ot.id]===void 0&&(L.state.transmissionRenderTarget[ot.id]=new kr(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?$s:Zi,minFilter:qr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const Et=L.state.transmissionRenderTarget[ot.id],Tt=ot.viewport||rt;Et.setSize(Tt.z*U.transmissionResolutionScale,Tt.w*U.transmissionResolutionScale);const Lt=U.getRenderTarget(),Pt=U.getActiveCubeFace(),ee=U.getActiveMipmapLevel();U.setRenderTarget(Et),U.getClearColor(Y),st=U.getClearAlpha(),st<1&&U.setClearColor(16777215,.5),U.clear(),se&&Rt.render(at);const ie=U.toneMapping;U.toneMapping=ur;const Kt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),L.setupLightsView(ot),nt===!0&&kt.setGlobalState(U.clippingPlanes,ot),oi(A,at,ot),ae.updateMultisampleRenderTarget(Et),ae.updateRenderTargetMipmap(Et),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Ce=0,ke=Z.length;Ce<ke;Ce++){const We=Z[Ce],{object:Te,geometry:Wt,material:Be,group:_e}=We;if(Be.side===Sa&&Te.layers.test(ot.layers)){const Ue=Be.side;Be.side=Zn,Be.needsUpdate=!0,hr(Te,at,ot,Wt,Be,_e),Be.side=Ue,Be.needsUpdate=!0,ge=!0}}ge===!0&&(ae.updateMultisampleRenderTarget(Et),ae.updateRenderTargetMipmap(Et))}U.setRenderTarget(Lt,Pt,ee),U.setClearColor(Y,st),Kt!==void 0&&(ot.viewport=Kt),U.toneMapping=ie}function oi(A,Z,at){const ot=Z.isScene===!0?Z.overrideMaterial:null;for(let j=0,Et=A.length;j<Et;j++){const Tt=A[j],{object:Lt,geometry:Pt,group:ee}=Tt;let ie=Tt.material;ie.allowOverride===!0&&ot!==null&&(ie=ot),Lt.layers.test(at.layers)&&hr(Lt,Z,at,Pt,ie,ee)}}function hr(A,Z,at,ot,j,Et){A.onBeforeRender(U,Z,at,ot,j,Et),A.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(U,Z,at,ot,A,Et),j.transparent===!0&&j.side===Sa&&j.forceSinglePass===!1?(j.side=Zn,j.needsUpdate=!0,U.renderBufferDirect(at,Z,ot,j,A,Et),j.side=cr,j.needsUpdate=!0,U.renderBufferDirect(at,Z,ot,j,A,Et),j.side=Sa):U.renderBufferDirect(at,Z,ot,j,A,Et),A.onAfterRender(U,Z,at,ot,j,Et)}function Ui(A,Z,at){Z.isScene!==!0&&(Z=Ht);const ot=Yt.get(A),j=L.state.lights,Et=L.state.shadowsArray,Tt=j.state.version,Lt=ct.getParameters(A,j.state,Et,Z,at),Pt=ct.getProgramCacheKey(Lt);let ee=ot.programs;ot.environment=A.isMeshStandardMaterial?Z.environment:null,ot.fog=Z.fog,ot.envMap=(A.isMeshStandardMaterial?E:D).get(A.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&A.envMap===null?Z.environmentRotation:A.envMapRotation,ee===void 0&&(A.addEventListener("dispose",le),ee=new Map,ot.programs=ee);let ie=ee.get(Pt);if(ie!==void 0){if(ot.currentProgram===ie&&ot.lightsStateVersion===Tt)return xl(A,Lt),ie}else Lt.uniforms=ct.getUniforms(A),A.onBeforeCompile(Lt,U),ie=ct.acquireProgram(Lt,Pt),ee.set(Pt,ie),ot.uniforms=Lt.uniforms;const Kt=ot.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Kt.clippingPlanes=kt.uniform),xl(A,Lt),ot.needsLights=pr(A),ot.lightsStateVersion=Tt,ot.needsLights&&(Kt.ambientLightColor.value=j.state.ambient,Kt.lightProbe.value=j.state.probe,Kt.directionalLights.value=j.state.directional,Kt.directionalLightShadows.value=j.state.directionalShadow,Kt.spotLights.value=j.state.spot,Kt.spotLightShadows.value=j.state.spotShadow,Kt.rectAreaLights.value=j.state.rectArea,Kt.ltc_1.value=j.state.rectAreaLTC1,Kt.ltc_2.value=j.state.rectAreaLTC2,Kt.pointLights.value=j.state.point,Kt.pointLightShadows.value=j.state.pointShadow,Kt.hemisphereLights.value=j.state.hemi,Kt.directionalShadowMap.value=j.state.directionalShadowMap,Kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Kt.spotShadowMap.value=j.state.spotShadowMap,Kt.spotLightMatrix.value=j.state.spotLightMatrix,Kt.spotLightMap.value=j.state.spotLightMap,Kt.pointShadowMap.value=j.state.pointShadowMap,Kt.pointShadowMatrix.value=j.state.pointShadowMatrix),ot.currentProgram=ie,ot.uniformsList=null,ie}function no(A){if(A.uniformsList===null){const Z=A.currentProgram.getUniforms();A.uniformsList=dc.seqWithValue(Z.seq,A.uniforms)}return A.uniformsList}function xl(A,Z){const at=Yt.get(A);at.outputColorSpace=Z.outputColorSpace,at.batching=Z.batching,at.batchingColor=Z.batchingColor,at.instancing=Z.instancing,at.instancingColor=Z.instancingColor,at.instancingMorph=Z.instancingMorph,at.skinning=Z.skinning,at.morphTargets=Z.morphTargets,at.morphNormals=Z.morphNormals,at.morphColors=Z.morphColors,at.morphTargetsCount=Z.morphTargetsCount,at.numClippingPlanes=Z.numClippingPlanes,at.numIntersection=Z.numClipIntersection,at.vertexAlphas=Z.vertexAlphas,at.vertexTangents=Z.vertexTangents,at.toneMapping=Z.toneMapping}function gl(A,Z,at,ot,j){Z.isScene!==!0&&(Z=Ht),ae.resetTextureUnits();const Et=Z.fog,Tt=ot.isMeshStandardMaterial?Z.environment:null,Lt=R===null?U.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Qs,Pt=(ot.isMeshStandardMaterial?E:D).get(ot.envMap||Tt),ee=ot.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ie=!!at.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Kt=!!at.morphAttributes.position,ge=!!at.morphAttributes.normal,Ce=!!at.morphAttributes.color;let ke=ur;ot.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ke=U.toneMapping);const We=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Te=We!==void 0?We.length:0,Wt=Yt.get(ot),Be=L.state.lights;if(nt===!0&&(yt===!0||A!==J)){const gn=A===J&&ot.id===G;kt.setState(ot,A,gn)}let _e=!1;ot.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Be.state.version||Wt.outputColorSpace!==Lt||j.isBatchedMesh&&Wt.batching===!1||!j.isBatchedMesh&&Wt.batching===!0||j.isBatchedMesh&&Wt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Wt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Wt.instancing===!1||!j.isInstancedMesh&&Wt.instancing===!0||j.isSkinnedMesh&&Wt.skinning===!1||!j.isSkinnedMesh&&Wt.skinning===!0||j.isInstancedMesh&&Wt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Wt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Wt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Wt.instancingMorph===!1&&j.morphTexture!==null||Wt.envMap!==Pt||ot.fog===!0&&Wt.fog!==Et||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==kt.numPlanes||Wt.numIntersection!==kt.numIntersection)||Wt.vertexAlphas!==ee||Wt.vertexTangents!==ie||Wt.morphTargets!==Kt||Wt.morphNormals!==ge||Wt.morphColors!==Ce||Wt.toneMapping!==ke||Wt.morphTargetsCount!==Te)&&(_e=!0):(_e=!0,Wt.__version=ot.version);let Ue=Wt.currentProgram;_e===!0&&(Ue=Ui(ot,Z,j));let Ji=!1,Dn=!1,Ca=!1;const Oe=Ue.getUniforms(),an=Wt.uniforms;if(It.useProgram(Ue.program)&&(Ji=!0,Dn=!0,Ca=!0),ot.id!==G&&(G=ot.id,Dn=!0),Ji||J!==A){It.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Oe.setValue(F,"projectionMatrix",A.projectionMatrix),Oe.setValue(F,"viewMatrix",A.matrixWorldInverse);const Mn=Oe.map.cameraPosition;Mn!==void 0&&Mn.setValue(F,At.setFromMatrixPosition(A.matrixWorld)),$t.logarithmicDepthBuffer&&Oe.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Oe.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,Dn=!0,Ca=!0)}if(j.isSkinnedMesh){Oe.setOptional(F,j,"bindMatrix"),Oe.setOptional(F,j,"bindMatrixInverse");const gn=j.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Oe.setValue(F,"boneTexture",gn.boneTexture,ae))}j.isBatchedMesh&&(Oe.setOptional(F,j,"batchingTexture"),Oe.setValue(F,"batchingTexture",j._matricesTexture,ae),Oe.setOptional(F,j,"batchingIdTexture"),Oe.setValue(F,"batchingIdTexture",j._indirectTexture,ae),Oe.setOptional(F,j,"batchingColorTexture"),j._colorsTexture!==null&&Oe.setValue(F,"batchingColorTexture",j._colorsTexture,ae));const Gn=at.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&te.update(j,at,Ue),(Dn||Wt.receiveShadow!==j.receiveShadow)&&(Wt.receiveShadow=j.receiveShadow,Oe.setValue(F,"receiveShadow",j.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(an.envMap.value=Pt,an.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&Z.environment!==null&&(an.envMapIntensity.value=Z.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=bA()),Dn&&(Oe.setValue(F,"toneMappingExposure",U.toneMappingExposure),Wt.needsLights&&io(an,Ca),Et&&ot.fog===!0&&Gt.refreshFogUniforms(an,Et),Gt.refreshMaterialUniforms(an,ot,_t,gt,L.state.transmissionRenderTarget[A.id]),dc.upload(F,no(Wt),an,ae)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(dc.upload(F,no(Wt),an,ae),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Oe.setValue(F,"center",j.center),Oe.setValue(F,"modelViewMatrix",j.modelViewMatrix),Oe.setValue(F,"normalMatrix",j.normalMatrix),Oe.setValue(F,"modelMatrix",j.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const gn=ot.uniformsGroups;for(let Mn=0,ao=gn.length;Mn<ao;Mn++){const me=gn[Mn];Nt.update(me,Ue),Nt.bind(me,Ue)}}return Ue}function io(A,Z){A.ambientLightColor.needsUpdate=Z,A.lightProbe.needsUpdate=Z,A.directionalLights.needsUpdate=Z,A.directionalLightShadows.needsUpdate=Z,A.pointLights.needsUpdate=Z,A.pointLightShadows.needsUpdate=Z,A.spotLights.needsUpdate=Z,A.spotLightShadows.needsUpdate=Z,A.rectAreaLights.needsUpdate=Z,A.hemisphereLights.needsUpdate=Z}function pr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,Z,at){const ot=Yt.get(A);ot.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Yt.get(A.texture).__webglTexture=Z,Yt.get(A.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:at,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Z){const at=Yt.get(A);at.__webglFramebuffer=Z,at.__useDefaultFramebuffer=Z===void 0};const vc=F.createFramebuffer();this.setRenderTarget=function(A,Z=0,at=0){R=A,W=Z,w=at;let ot=!0,j=null,Et=!1,Tt=!1;if(A){const Pt=Yt.get(A);if(Pt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(F.FRAMEBUFFER,null),ot=!1;else if(Pt.__webglFramebuffer===void 0)ae.setupRenderTarget(A);else if(Pt.__hasExternalTextures)ae.rebindTextures(A,Yt.get(A.texture).__webglTexture,Yt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Kt=A.depthTexture;if(Pt.__boundDepthTexture!==Kt){if(Kt!==null&&Yt.has(Kt)&&(A.width!==Kt.image.width||A.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(A)}}const ee=A.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Tt=!0);const ie=Yt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ie[Z])?j=ie[Z][at]:j=ie[Z],Et=!0):A.samples>0&&ae.useMultisampledRTT(A)===!1?j=Yt.get(A).__webglMultisampledFramebuffer:Array.isArray(ie)?j=ie[at]:j=ie,rt.copy(A.viewport),pt.copy(A.scissor),lt=A.scissorTest}else rt.copy(Me).multiplyScalar(_t).floor(),pt.copy(I).multiplyScalar(_t).floor(),lt=ft;if(at!==0&&(j=vc),It.bindFramebuffer(F.FRAMEBUFFER,j)&&ot&&It.drawBuffers(A,j),It.viewport(rt),It.scissor(pt),It.setScissorTest(lt),Et){const Pt=Yt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Pt.__webglTexture,at)}else if(Tt){const Pt=Z;for(let ee=0;ee<A.textures.length;ee++){const ie=Yt.get(A.textures[ee]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ee,ie.__webglTexture,at,Pt)}}else if(A!==null&&at!==0){const Pt=Yt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pt.__webglTexture,at)}G=-1},this.readRenderTargetPixels=function(A,Z,at,ot,j,Et,Tt,Lt=0){if(!(A&&A.isWebGLRenderTarget)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(Pt=Pt[Tt]),Pt){It.bindFramebuffer(F.FRAMEBUFFER,Pt);try{const ee=A.textures[Lt],ie=ee.format,Kt=ee.type;if(!$t.textureFormatReadable(ie)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Kt)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=A.width-ot&&at>=0&&at<=A.height-j&&(A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Lt),F.readPixels(Z,at,ot,j,re.convert(ie),re.convert(Kt),Et))}finally{const ee=R!==null?Yt.get(R).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(A,Z,at,ot,j,Et,Tt,Lt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(Pt=Pt[Tt]),Pt)if(Z>=0&&Z<=A.width-ot&&at>=0&&at<=A.height-j){It.bindFramebuffer(F.FRAMEBUFFER,Pt);const ee=A.textures[Lt],ie=ee.format,Kt=ee.type;if(!$t.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ge),F.bufferData(F.PIXEL_PACK_BUFFER,Et.byteLength,F.STREAM_READ),A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Lt),F.readPixels(Z,at,ot,j,re.convert(ie),re.convert(Kt),0);const Ce=R!==null?Yt.get(R).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,Ce);const ke=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await $M(F,ke,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ge),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Et),F.deleteBuffer(ge),F.deleteSync(ke),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Z=null,at=0){const ot=Math.pow(2,-at),j=Math.floor(A.image.width*ot),Et=Math.floor(A.image.height*ot),Tt=Z!==null?Z.x:0,Lt=Z!==null?Z.y:0;ae.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,at,0,0,Tt,Lt,j,Et),It.unbindTexture()};const _l=F.createFramebuffer(),vl=F.createFramebuffer();this.copyTextureToTexture=function(A,Z,at=null,ot=null,j=0,Et=null){Et===null&&(j!==0?(ol("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=j,j=0):Et=0);let Tt,Lt,Pt,ee,ie,Kt,ge,Ce,ke;const We=A.isCompressedTexture?A.mipmaps[Et]:A.image;if(at!==null)Tt=at.max.x-at.min.x,Lt=at.max.y-at.min.y,Pt=at.isBox3?at.max.z-at.min.z:1,ee=at.min.x,ie=at.min.y,Kt=at.isBox3?at.min.z:0;else{const Gn=Math.pow(2,-j);Tt=Math.floor(We.width*Gn),Lt=Math.floor(We.height*Gn),A.isDataArrayTexture?Pt=We.depth:A.isData3DTexture?Pt=Math.floor(We.depth*Gn):Pt=1,ee=0,ie=0,Kt=0}ot!==null?(ge=ot.x,Ce=ot.y,ke=ot.z):(ge=0,Ce=0,ke=0);const Te=re.convert(Z.format),Wt=re.convert(Z.type);let Be;Z.isData3DTexture?(ae.setTexture3D(Z,0),Be=F.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ae.setTexture2DArray(Z,0),Be=F.TEXTURE_2D_ARRAY):(ae.setTexture2D(Z,0),Be=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Z.unpackAlignment);const _e=F.getParameter(F.UNPACK_ROW_LENGTH),Ue=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ji=F.getParameter(F.UNPACK_SKIP_PIXELS),Dn=F.getParameter(F.UNPACK_SKIP_ROWS),Ca=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,We.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,We.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ee),F.pixelStorei(F.UNPACK_SKIP_ROWS,ie),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Kt);const Oe=A.isDataArrayTexture||A.isData3DTexture,an=Z.isDataArrayTexture||Z.isData3DTexture;if(A.isDepthTexture){const Gn=Yt.get(A),gn=Yt.get(Z),Mn=Yt.get(Gn.__renderTarget),ao=Yt.get(gn.__renderTarget);It.bindFramebuffer(F.READ_FRAMEBUFFER,Mn.__webglFramebuffer),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,ao.__webglFramebuffer);for(let me=0;me<Pt;me++)Oe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.get(A).__webglTexture,j,Kt+me),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.get(Z).__webglTexture,Et,ke+me)),F.blitFramebuffer(ee,ie,Tt,Lt,ge,Ce,Tt,Lt,F.DEPTH_BUFFER_BIT,F.NEAREST);It.bindFramebuffer(F.READ_FRAMEBUFFER,null),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||Yt.has(A)){const Gn=Yt.get(A),gn=Yt.get(Z);It.bindFramebuffer(F.READ_FRAMEBUFFER,_l),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,vl);for(let Mn=0;Mn<Pt;Mn++)Oe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gn.__webglTexture,j,Kt+Mn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gn.__webglTexture,j),an?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gn.__webglTexture,Et,ke+Mn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gn.__webglTexture,Et),j!==0?F.blitFramebuffer(ee,ie,Tt,Lt,ge,Ce,Tt,Lt,F.COLOR_BUFFER_BIT,F.NEAREST):an?F.copyTexSubImage3D(Be,Et,ge,Ce,ke+Mn,ee,ie,Tt,Lt):F.copyTexSubImage2D(Be,Et,ge,Ce,ee,ie,Tt,Lt);It.bindFramebuffer(F.READ_FRAMEBUFFER,null),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else an?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Be,Et,ge,Ce,ke,Tt,Lt,Pt,Te,Wt,We.data):Z.isCompressedArrayTexture?F.compressedTexSubImage3D(Be,Et,ge,Ce,ke,Tt,Lt,Pt,Te,We.data):F.texSubImage3D(Be,Et,ge,Ce,ke,Tt,Lt,Pt,Te,Wt,We):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Et,ge,Ce,Tt,Lt,Te,Wt,We.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Et,ge,Ce,We.width,We.height,Te,We.data):F.texSubImage2D(F.TEXTURE_2D,Et,ge,Ce,Tt,Lt,Te,Wt,We);F.pixelStorei(F.UNPACK_ROW_LENGTH,_e),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ue),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ji),F.pixelStorei(F.UNPACK_SKIP_ROWS,Dn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ca),Et===0&&Z.generateMipmaps&&F.generateMipmap(Be),It.unbindTexture()},this.initRenderTarget=function(A){Yt.get(A).__webglFramebuffer===void 0&&ae.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ae.setTextureCube(A,0):A.isData3DTexture?ae.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ae.setTexture2DArray(A,0):ae.setTexture2D(A,0),It.unbindTexture()},this.resetState=function(){W=0,w=0,R=null,It.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(n),a.unpackColorSpace=Ne._getUnpackColorSpace()}}function TA(o){const n=Math.max(o.clientWidth,1),a=Math.max(o.clientHeight,1),s=new A3;s.background=new De("#9bb9ce"),s.fog=new Cp("#9bb9ce",24,75);const u=new _i(52,n/a,.1,120);u.position.set(9,8,12),u.lookAt(0,0,0);const f=new EA({antialias:!0,alpha:!1});f.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),f.setSize(n,a),f.shadowMap.enabled=!0,f.shadowMap.type=Y_,f.outputColorSpace=ri,o.appendChild(f.domElement),s.add(new L3(15004671,5398890,2.1));const d=new P3(16773586,2.4);d.position.set(8,14,7),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),s.add(d);const h=new Ki(new hl(100,100),new g_({color:7441529,roughness:.95}));h.rotation.x=-Math.PI/2,h.position.y=-.12,h.receiveShadow=!0,s.add(h);const g=new Ki(new Dp(4.8,5.4,.7,8),new g_({color:9149857,roughness:.82}));g.position.y=.25,g.castShadow=!0,g.receiveShadow=!0,s.add(g);const x=()=>{const T=Math.max(o.clientWidth,1),C=Math.max(o.clientHeight,1);u.aspect=T/C,u.updateProjectionMatrix(),f.setSize(T,C),f.setPixelRatio(Math.min(window.devicePixelRatio||1,2))},_=new ResizeObserver(x);_.observe(o);let m=0,v=!1;const M=()=>{v||(f.render(s,u),m=window.requestAnimationFrame(M))};return M(),{scene:s,camera:u,renderer:f,dispose(){v=!0,window.cancelAnimationFrame(m),_.disconnect(),f.dispose(),f.domElement.remove(),s.traverse(T=>{T.geometry?.dispose?.(),Array.isArray(T.material)?T.material.forEach(C=>C.dispose()):T.material?.dispose?.()})}}}const AA=Object.freeze({title:"Knowledge Quest",visualStyle:"stylized-realistic-3d",cameraMode:"third-person",controls:Object.freeze(["W","A","S","D","MOUSE"]),playerMode:"single-player",supportedGrades:Object.freeze([3,4,5,6,7,8,9,10]),challengeCountPerLevel:5,levelCountPerWorld:10,worlds:Object.freeze([Object.freeze({id:"mathematics",label:"Mathematics",selection:"grade"}),Object.freeze({id:"science",label:"Science",selection:"grade"}),Object.freeze({id:"reasoning",label:"Logical Reasoning",selection:"difficulty"}),Object.freeze({id:"coding",label:"Coding",selection:"difficulty"})]),difficultyOptions:Object.freeze(["beginner","intermediate","advanced"]),currency:"Knowledge Coins"});function RA(){const o=oc.useRef(null),[n,a]=oc.useState("Preparing the 3D world...");return oc.useEffect(()=>{if(!o.current)return;let s;try{s=TA(o.current),a("3D scene ready — Milestone 1 foundation")}catch(u){console.error("Knowledge Quest could not initialise its 3D scene.",u),a("3D renderer unavailable. Check browser WebGL support.")}return()=>s?.dispose()},[]),Xi.jsxs("main",{className:"game-shell",children:[Xi.jsx("div",{className:"scene-host",ref:o,"aria-label":"Knowledge Quest 3D scene"}),Xi.jsxs("section",{className:"intro-panel",children:[Xi.jsx("p",{className:"eyebrow",children:"A WORLD BUILT FOR LEARNING"}),Xi.jsx("h1",{children:"Knowledge Quest"}),Xi.jsx("p",{className:"intro-copy",children:"Four worlds. Forty interconnected levels. Learn, explore, and earn Knowledge Coins."}),Xi.jsx("div",{className:"world-preview","aria-label":"Four planned learning worlds",children:AA.worlds.map(s=>Xi.jsx("span",{className:"world-chip world-"+s.id,children:s.label},s.id))}),Xi.jsx("p",{className:"scene-status",role:"status",children:n}),Xi.jsx("p",{className:"milestone-note",children:"Milestone 1 · 3D foundation in progress"})]})]})}uM.createRoot(document.getElementById("root")).render(oc.createElement(RA));
