(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var ah={exports:{}},fe={};var Kg;function SM(){if(Kg)return fe;Kg=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(B){return B===null||typeof B!="object"?null:(B=M&&B[M]||B["@@iterator"],typeof B=="function"?B:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function D(B,$,k){this.props=B,this.context=$,this.refs=S,this.updater=k||C}D.prototype.isReactComponent={},D.prototype.setState=function(B,$){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,$,"setState")},D.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function U(){}U.prototype=D.prototype;function L(B,$,k){this.props=B,this.context=$,this.refs=S,this.updater=k||C}var I=L.prototype=new U;I.constructor=L,y(I,D.prototype),I.isPureReactComponent=!0;var N=Array.isArray;function z(){}var V={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function A(B,$,k){var et=k.ref;return{$$typeof:o,type:B,key:$,ref:et!==void 0?et:null,props:k}}function G(B,$){return A(B.type,$,B.props)}function W(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function st(B){var $={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(k){return $[k]})}var dt=/\/+/g;function ct(B,$){return typeof B=="object"&&B!==null&&B.key!=null?st(""+B.key):$.toString(36)}function Y(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(z,z):(B.status="pending",B.then(function($){B.status==="pending"&&(B.status="fulfilled",B.value=$)},function($){B.status==="pending"&&(B.status="rejected",B.reason=$)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function ot(B,$,k,et,vt){var Nt=typeof B;(Nt==="undefined"||Nt==="boolean")&&(B=null);var Tt=!1;if(B===null)Tt=!0;else switch(Nt){case"bigint":case"string":case"number":Tt=!0;break;case"object":switch(B.$$typeof){case o:case e:Tt=!0;break;case _:return Tt=B._init,ot(Tt(B._payload),$,k,et,vt)}}if(Tt)return vt=vt(B),Tt=et===""?"."+ct(B,0):et,N(vt)?(k="",Tt!=null&&(k=Tt.replace(dt,"$&/")+"/"),ot(vt,$,k,"",function(ie){return ie})):vt!=null&&(W(vt)&&(vt=G(vt,k+(vt.key==null||B&&B.key===vt.key?"":(""+vt.key).replace(dt,"$&/")+"/")+Tt)),$.push(vt)),1;Tt=0;var Mt=et===""?".":et+":";if(N(B))for(var Gt=0;Gt<B.length;Gt++)et=B[Gt],Nt=Mt+ct(et,Gt),Tt+=ot(et,$,k,Nt,vt);else if(Gt=T(B),typeof Gt=="function")for(B=Gt.call(B),Gt=0;!(et=B.next()).done;)et=et.value,Nt=Mt+ct(et,Gt++),Tt+=ot(et,$,k,Nt,vt);else if(Nt==="object"){if(typeof B.then=="function")return ot(Y(B),$,k,et,vt);throw $=String(B),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.")}return Tt}function J(B,$,k){if(B==null)return B;var et=[],vt=0;return ot(B,et,"","",function(Nt){return $.call(k,Nt,vt++)}),et}function gt(B){if(B._status===-1){var $=B._result,k=$();k.then(function(et){(B._status===0||B._status===-1)&&(B._status=1,B._result=et,k.status===void 0&&(k.status="fulfilled",k.value=et))},function(et){(B._status===0||B._status===-1)&&(B._status=2,B._result=et,k.status===void 0&&(k.status="rejected",k.reason=et))}),B._status===-1&&(B._status=0,B._result=k)}if(B._status===1)return B._result.default;throw B._result}var xt=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var $=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent($))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function Ht(B){var $=V.T,k={};k.types=$!==null?$.types:null,V.T=k;try{var et=B(),vt=V.S;vt!==null&&vt(k,et),typeof et=="object"&&et!==null&&typeof et.then=="function"&&et.then(z,xt)}catch(Nt){xt(Nt)}finally{$!==null&&k.types!==null&&($.types=k.types),V.T=$}}function oe(B){var $=V.T;if($!==null){var k=$.types;k===null?$.types=[B]:k.indexOf(B)===-1&&k.push(B)}else Ht(oe.bind(null,B))}var ye={map:J,forEach:function(B,$,k){J(B,function(){$.apply(this,arguments)},k)},count:function(B){var $=0;return J(B,function(){$++}),$},toArray:function(B){return J(B,function($){return $})||[]},only:function(B){if(!W(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return fe.Activity=p,fe.Children=ye,fe.Component=D,fe.Fragment=i,fe.Profiler=u,fe.PureComponent=L,fe.StrictMode=s,fe.Suspense=x,fe.ViewTransition=v,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,fe.__COMPILER_RUNTIME={__proto__:null,c:function(B){return V.H.useMemoCache(B)}},fe.addTransitionType=oe,fe.cache=function(B){return function(){return B.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(B,$,k){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var et=y({},B.props),vt=B.key;if($!=null)for(Nt in $.key!==void 0&&(vt=""+$.key),$)!R.call($,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&$.ref===void 0||(et[Nt]=$[Nt]);var Nt=arguments.length-2;if(Nt===1)et.children=k;else if(1<Nt){for(var Tt=Array(Nt),Mt=0;Mt<Nt;Mt++)Tt[Mt]=arguments[Mt+2];et.children=Tt}return A(B.type,vt,et)},fe.createContext=function(B){return B={$$typeof:d,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:f,_context:B},B},fe.createElement=function(B,$,k){var et,vt={},Nt=null;if($!=null)for(et in $.key!==void 0&&(Nt=""+$.key),$)R.call($,et)&&et!=="key"&&et!=="__self"&&et!=="__source"&&(vt[et]=$[et]);var Tt=arguments.length-2;if(Tt===1)vt.children=k;else if(1<Tt){for(var Mt=Array(Tt),Gt=0;Gt<Tt;Gt++)Mt[Gt]=arguments[Gt+2];vt.children=Mt}if(B&&B.defaultProps)for(et in Tt=B.defaultProps,Tt)vt[et]===void 0&&(vt[et]=Tt[et]);return A(B,Nt,vt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(B){return{$$typeof:h,render:B}},fe.isValidElement=W,fe.lazy=function(B){return{$$typeof:_,_payload:{_status:-1,_result:B},_init:gt}},fe.memo=function(B,$){return{$$typeof:m,type:B,compare:$===void 0?null:$}},fe.startTransition=Ht,fe.unstable_useCacheRefresh=function(){return V.H.useCacheRefresh()},fe.use=function(B){return V.H.use(B)},fe.useActionState=function(B,$,k){return V.H.useActionState(B,$,k)},fe.useCallback=function(B,$){return V.H.useCallback(B,$)},fe.useContext=function(B){return V.H.useContext(B)},fe.useDebugValue=function(){},fe.useDeferredValue=function(B,$){return V.H.useDeferredValue(B,$)},fe.useEffect=function(B,$){return V.H.useEffect(B,$)},fe.useEffectEvent=function(B){return V.H.useEffectEvent(B)},fe.useId=function(){return V.H.useId()},fe.useImperativeHandle=function(B,$,k){return V.H.useImperativeHandle(B,$,k)},fe.useInsertionEffect=function(B,$){return V.H.useInsertionEffect(B,$)},fe.useLayoutEffect=function(B,$){return V.H.useLayoutEffect(B,$)},fe.useMemo=function(B,$){return V.H.useMemo(B,$)},fe.useOptimistic=function(B,$){return V.H.useOptimistic(B,$)},fe.useReducer=function(B,$,k){return V.H.useReducer(B,$,k)},fe.useRef=function(B){return V.H.useRef(B)},fe.useState=function(B){return V.H.useState(B)},fe.useSyncExternalStore=function(B,$,k){return V.H.useSyncExternalStore(B,$,k)},fe.useTransition=function(){return V.H.useTransition()},fe.version="19.3.1",fe}var Qg;function Cp(){return Qg||(Qg=1,ah.exports=SM()),ah.exports}var Qs=Cp(),rh={exports:{}},nl={},sh={exports:{}},oh={};var Jg;function yM(){return Jg||(Jg=1,(function(o){function e(Y,ot){var J=Y.length;Y.push(ot);t:for(;0<J;){var gt=J-1>>>1,xt=Y[gt];if(0<u(xt,ot))Y[gt]=ot,Y[J]=xt,J=gt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var ot=Y[0],J=Y.pop();if(J!==ot){Y[0]=J;t:for(var gt=0,xt=Y.length,Ht=xt>>>1;gt<Ht;){var oe=2*(gt+1)-1,ye=Y[oe],B=oe+1,$=Y[B];if(0>u(ye,J))B<xt&&0>u($,ye)?(Y[gt]=$,Y[B]=J,gt=B):(Y[gt]=ye,Y[oe]=J,gt=oe);else if(B<xt&&0>u($,J))Y[gt]=$,Y[B]=J,gt=B;else break t}}return ot}function u(Y,ot){var J=Y.sortIndex-ot.sortIndex;return J!==0?J:Y.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var x=[],m=[],_=1,p=null,v=3,M=!1,T=!1,C=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function L(Y){for(var ot=i(m);ot!==null;){if(ot.callback===null)s(m);else if(ot.startTime<=Y)s(m),ot.sortIndex=ot.expirationTime,e(x,ot);else break;ot=i(m)}}function I(Y){if(C=!1,L(Y),!T)if(i(x)!==null)T=!0,N||(N=!0,W());else{var ot=i(m);ot!==null&&ct(I,ot.startTime-Y)}}var N=!1,z=-1,V=5,R=-1;function A(){return y?!0:!(o.unstable_now()-R<V)}function G(){if(y=!1,N){var Y=o.unstable_now();R=Y;var ot=!0;try{t:{T=!1,C&&(C=!1,D(z),z=-1),M=!0;var J=v;try{e:{for(L(Y),p=i(x);p!==null&&!(p.expirationTime>Y&&A());){var gt=p.callback;if(typeof gt=="function"){p.callback=null,v=p.priorityLevel;var xt=gt(p.expirationTime<=Y);if(Y=o.unstable_now(),typeof xt=="function"){p.callback=xt,L(Y),ot=!0;break e}p===i(x)&&s(x),L(Y)}else s(x);p=i(x)}if(p!==null)ot=!0;else{var Ht=i(m);Ht!==null&&ct(I,Ht.startTime-Y),ot=!1}}break t}finally{p=null,v=J,M=!1}ot=void 0}}finally{ot?W():N=!1}}}var W;if(typeof U=="function")W=function(){U(G)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,dt=st.port2;st.port1.onmessage=G,W=function(){dt.postMessage(null)}}else W=function(){S(G,0)};function ct(Y,ot){z=S(function(){Y(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(Y){switch(v){case 1:case 2:case 3:var ot=3;break;default:ot=v}var J=v;v=ot;try{return Y()}finally{v=J}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Y,ot){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var J=v;v=Y;try{return ot()}finally{v=J}},o.unstable_scheduleCallback=function(Y,ot,J){var gt=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?gt+J:gt):J=gt,Y){case 1:var xt=-1;break;case 2:xt=250;break;case 5:xt=1073741823;break;case 4:xt=1e4;break;default:xt=5e3}return xt=J+xt,Y={id:_++,callback:ot,priorityLevel:Y,startTime:J,expirationTime:xt,sortIndex:-1},J>gt?(Y.sortIndex=J,e(m,Y),i(x)===null&&Y===i(m)&&(C?(D(z),z=-1):C=!0,ct(I,J-gt))):(Y.sortIndex=xt,e(x,Y),T||M||(T=!0,N||(N=!0,W()))),Y},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(Y){var ot=v;return function(){var J=v;v=ot;try{return Y.apply(this,arguments)}finally{v=J}}}})(oh)),oh}var $g;function MM(){return $g||($g=1,sh.exports=yM()),sh.exports}var lh={exports:{}},Un={};var t_;function bM(){if(t_)return Un;t_=1;var o=Cp();function e(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,p,v){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===d?d:""+M,children:_,containerInfo:p,implementation:v}}var x=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Un.browser=function(_){return{$$typeof:f,_reason:_}},Un.createPortal=function(_,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(_,p,null,v)},Un.flushSync=function(_){var p=x.T,v=s.p;try{if(x.T=null,s.p=2,_)return _()}finally{x.T=p,s.p=v,s.d.f()}},Un.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(_,p))},Un.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Un.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var v=p.as,M=m(v,p.crossOrigin),T=typeof p.integrity=="string"?p.integrity:void 0,C=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?s.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:C}):v==="script"&&s.d.X(_,{crossOrigin:M,integrity:T,fetchPriority:C,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Un.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=m(p.as,p.crossOrigin);s.d.M(_,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(_)},Un.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,M=m(v,p.crossOrigin);s.d.L(_,v,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Un.preloadModule=function(_,p){if(typeof _=="string")if(p){var v=m(p.as,p.crossOrigin);s.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(_)},Un.requestFormReset=function(_){s.d.r(_)},Un.unstable_batchedUpdates=function(_,p){return _(p)},Un.useFormState=function(_,p,v){return x.H.useFormState(_,p,v)},Un.useFormStatus=function(){return x.H.useHostTransitionStatus()},Un.version="19.3.1",Un}var e_;function EM(){if(e_)return lh.exports;e_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),lh.exports=bM(),lh.exports}var n_;function TM(){if(n_)return nl;n_=1;var o=MM(),e=Cp(),i=EM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function x(t){if(f(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){a=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return x(l),t;if(c===r)return x(l),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=l,r=c;else{for(var g=!1,b=l.child;b;){if(b===a){g=!0,a=l,r=c;break}if(b===r){g=!0,r=l,a=c;break}b=b.sibling}if(!g){for(b=c.child;b;){if(b===a){g=!0,a=c,r=l;break}if(b===r){g=!0,r=c,a=l;break}b=b.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,r,l,c))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=v(t);return a===null||C(n,t,a.child,{foundSelf:!1}),n}function C(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(t,n,a.child,r))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,D=null;function U(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function L(t,n,a){return t===a?(D=t,!1):t===n?(D!==null&&(S=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function N(t,n,a){for(var r=0,l=t;l;l=a(l))r++;l=0;for(var c=n;c;c=a(c))l++;for(;0<r-l;)t=a(t),r--;for(;0<l-r;)n=a(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,V=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),dt=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),gt=Symbol.for("react.memo"),xt=Symbol.for("react.lazy"),Ht=Symbol.for("react.activity"),oe=Symbol.for("react.legacy_hidden"),ye=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),$=Symbol.for("react.recoverable"),k=Symbol.iterator;function et(t){return t===null||typeof t!="object"?null:(t=k&&t[k]||t["@@iterator"],typeof t=="function"?t:null)}var vt=Symbol.for("react.client.reference");function Nt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===vt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case st:return"Profiler";case W:return"StrictMode";case ot:return"Suspense";case J:return"SuspenseList";case Ht:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case ct:return t.displayName||"Context";case dt:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case gt:return n=t.displayName||null,n!==null?n:Nt(t.type)||"Memo";case xt:n=t._payload,t=t._init;try{return Nt(t(n))}catch{}}return null}var Tt=Array.isArray,Mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ie={pending:!1,data:null,method:null,action:null},Be=[],F=-1;function le(t){return{current:t}}function Qt(t){0>F||(t.current=Be[F],Be[F]=null,F--)}function $t(t,n){F++,Be[F]=t.current,t.current=n}var It=le(null),He=le(null),qt=le(null),re=le(null);function O(t,n){switch($t(qt,n),$t(He,t),$t(It,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?rg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=rg(n),t=sg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(It),$t(It,t)}function E(){Qt(It),Qt(He),Qt(qt)}function it(t){var n=t.memoizedState;n!==null&&(Os._currentValue=n.memoizedState,$t(re,t)),n=It.current;var a=sg(n,t.type);n!==a&&($t(He,t),$t(It,a))}function mt(t){He.current===t&&(Qt(It),Qt(He)),re.current===t&&(Qt(re),Os._currentValue=ie)}var St,ft;function Vt(t){if(St===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);St=n&&n[1]||"",ft=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+St+t+ft}var Ut=!1;function Zt(t,n){if(!t||Ut)return"";Ut=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Dt){var q=Dt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Dt){q=Dt}pt=!1;try{var nt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(nt!==void 0?Object.defineProperty(t.prototype,"props",nt):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){q=Dt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Dt){if(Dt&&q&&typeof Dt.stack=="string")return[Dt.stack,q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],b=c[1];if(g&&b){var P=g.split(`
`),Z=b.split(`
`);for(l=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Z.length&&!Z[l].includes("DetermineComponentFrameRoot");)l++;if(r===P.length||l===Z.length)for(r=P.length-1,l=Z.length-1;1<=r&&0<=l&&P[r]!==Z[l];)l--;for(;1<=r&&0<=l;r--,l--)if(P[r]!==Z[l]){if(r!==1||l!==1)do if(r--,l--,0>l||P[r]!==Z[l]){var rt=`
`+P[r].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=r&&0<=l);break}}}finally{Ut=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Vt(a):""}function Yt(t,n){switch(t.tag){case 26:case 27:case 5:return Vt(t.type);case 16:return Vt("Lazy");case 13:return t.child!==n&&n!==null?Vt("Suspense Fallback"):Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 15:return Zt(t.type,!1);case 11:return Zt(t.type.render,!1);case 1:return Zt(t.type,!0);case 31:return Vt("Activity");case 30:return Vt("ViewTransition");default:return""}}function yt(t){try{var n="",a=null;do n+=Yt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Rt=Object.prototype.hasOwnProperty,te=o.unstable_scheduleCallback,Jt=o.unstable_cancelCallback,Bt=o.unstable_shouldYield,se=o.unstable_requestPaint,H=o.unstable_now,Lt=o.unstable_getCurrentPriorityLevel,Ct=o.unstable_ImmediatePriority,wt=o.unstable_UserBlockingPriority,bt=o.unstable_NormalPriority,_t=o.unstable_LowPriority,Xt=o.unstable_IdlePriority,ce=o.log,We=o.unstable_setDisableYieldValue,De=null,tn=null;function fn(t){if(typeof ce=="function"&&We(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(De,t)}catch{}}var Bn=Math.clz32?Math.clz32:ea,bl=Math.log,El=Math.LN2;function ea(t){return t>>>=0,t===0?32:31-(bl(t)/El|0)|0}var wa=256,pr=262144,mr=4194304;function di(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function xr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~c,r!==0?l=di(r):(g&=b,g!==0?l=di(g):a||(a=b&~t,a!==0&&(l=di(a))))):(b=r&~c,b!==0?l=di(b):g!==0?l=di(g):a||(a=r&~t,a!==0&&(l=di(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Pi(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function co(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Bn(a),l=1<<r;n|=t[r],a&=~l}return n}function Tl(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Al(){var t=mr;return mr<<=1,(mr&62914560)===0&&(mr=4194304),t}function fo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function gr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Nc(t,n,a,r,l,c){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,P=t.expirationTimes,Z=t.hiddenUpdates;for(a=g&~a;0<a;){var rt=31-Bn(a),pt=1<<rt;b[rt]=0,P[rt]=-1;var q=Z[rt];if(q!==null)for(Z[rt]=null,rt=0;rt<q.length;rt++){var nt=q[rt];nt!==null&&(nt.lane&=-536870913)}a&=~pt}r!==0&&Rl(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~n))}function Rl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Bn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function Cl(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Bn(a),l=1<<r;l&n|t[r]&n&&(t[r]|=n),a&=~l}}function w(t,n){var a=n&-n;return a=(a&42)!==0?1:K(a),(a&(t.suspendedLanes|n))!==0?0:a}function K(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function lt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ut(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:Xg(t.type))}function Q(t,n){var a=Gt.p;try{return Gt.p=t,n()}finally{Gt.p=a}}var Et=Math.random().toString(36).slice(2),At="__reactFiber$"+Et,Ot="__reactProps$"+Et,Pt="__reactContainer$"+Et,ee="__reactEvents$"+Et,ae="__reactListeners$"+Et,Kt="__reactHandles$"+Et,_e="__reactResources$"+Et,Ue="__reactMarker$"+Et,je="__reactLoad$"+Et;function Ze(t){delete t[At],delete t[Ot],delete t[ae],delete t[Kt]}function Ce(t){var n;if(n=t[At])return n;for(var a=t.parentNode;a;){if(n=a[Pt]||a[At]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=bg(t);t!==null;){if(a=t[At])return a;t=bg(t)}return n}t=a,a=t.parentNode}return null}function Wt(t){if(t=t[At]||t[Pt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ge(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function ve(t){var n=t[_e];return n||(n=t[_e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Le(t){t[Ue]=!0}function na(t){t[je]=void 0}var Ln=new Set,Da={};function ze(t,n){on(t,n),on(t+"Capture",n)}function on(t,n){for(Da[t]=n,t=0;t<n.length;t++)Ln.add(n[t])}var Yn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Sn={},Tn={};function ho(t){return Rt.call(Tn,t)?!0:Rt.call(Sn,t)?!1:Yn.test(t)?Tn[t]=!0:(Sn[t]=!0,!1)}var xe=!1;function qp(){var t=xe;return xe=!1,t}function wl(t,n,a){if(ho(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Dl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ei(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Yp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Hv(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,c.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Lc(t){if(!t._valueTracker){var n=Yp(t)?"checked":"value";t._valueTracker=Hv(t,n,""+t[n])}}function Wp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Yp(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Gv=/[\n"\\]/g;function hi(t){return t.replace(Gv,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Oc(t,n,a,r,l,c,g,b){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ei(n)):t.value!==""+ei(n)&&(t.value=""+ei(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?zc(t,ei(t.value)):zc(t,ei(n)):a!=null?zc(t,ei(a)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ei(b):t.removeAttribute("name")}function jp(t,n,a,r,l,c,g,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Lc(t);return}a=a!=null?""+ei(a):"",n=n!=null?""+ei(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Lc(t)}function zc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Jr(t,n,a,r){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ei(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Zp(t,n,a){if(n!=null&&(n=""+ei(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ei(a):""}function Kp(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Tt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ei(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Lc(t)}function $r(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Vv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Qp(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Vv.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Jp(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",xe=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&a[l]!==r&&(Qp(t,l,r),xe=!0)}else for(var c in n)n.hasOwnProperty(c)&&Qp(t,c,n[c])}function Pc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),kv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ul(t){return kv.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ii(){}var Ic=null;function Bc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ts=null,es=null;function $p(t){var n=Wt(t);if(n&&(t=n.stateNode)){var a=t[Ot]||null;t:switch(t=n.stateNode,n.type){case"input":if(Oc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+hi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var l=r[Ot]||null;if(!l)throw Error(s(90));Oc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Wp(r)}break t;case"textarea":Zp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Jr(t,!!a.multiple,n,!1)}}}var Fc=!1;function t0(t,n,a){if(Fc)return t(n,a);Fc=!0;try{var r=t(n);return r}finally{if(Fc=!1,(ts!==null||es!==null)&&(Uu(),ts&&(n=ts,t=es,es=ts=null,$p(n),t)))for(n=0;n<t.length;n++)$p(t[n])}}function po(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ot]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hc=!1;if(aa)try{var mo={};Object.defineProperty(mo,"passive",{get:function(){Hc=!0}}),window.addEventListener("test",mo,mo),window.removeEventListener("test",mo,mo)}catch{Hc=!1}var Ua=null,Gc=null,Nl=null;function e0(){if(Nl)return Nl;var t,n=Gc,a=n.length,r,l="value"in Ua?Ua.value:Ua.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var g=a-t;for(r=1;r<=g&&n[a-r]===l[c-r];r++);return Nl=l.slice(t,1<r?1-r:void 0)}function Ll(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ol(){return!0}function n0(){return!1}function Fn(t){function n(a,r,l,c,g){this._reactName=a,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Ol:n0,this.isPropagationStopped=n0,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ol)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ol)},persist:function(){},isPersistent:Ol}),n}var Na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zl=Fn(Na),xo=z({},Na,{view:0,detail:0}),qv=Fn(xo),Vc,Xc,go,Pl=z({},xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==go&&(go&&t.type==="mousemove"?(Vc=t.screenX-go.screenX,Xc=t.screenY-go.screenY):Xc=Vc=0,go=t),Vc)},movementY:function(t){return"movementY"in t?t.movementY:Xc}}),i0=Fn(Pl),Yv=z({},Pl,{dataTransfer:0}),Wv=Fn(Yv),jv=z({},xo,{relatedTarget:0}),kc=Fn(jv),Zv=z({},Na,{animationName:0,elapsedTime:0,pseudoElement:0}),Kv=Fn(Zv),Qv=z({},Na,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Jv=Fn(Qv),$v=z({},Na,{data:0}),a0=Fn($v),tS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},eS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},nS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function iS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=nS[t])?!!n[t]:!1}function qc(){return iS}var aS=z({},xo,{key:function(t){if(t.key){var n=tS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ll(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?eS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qc,charCode:function(t){return t.type==="keypress"?Ll(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ll(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),rS=Fn(aS),sS=z({},Pl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),r0=Fn(sS),oS=z({},Na,{submitter:0}),lS=Fn(oS),uS=z({},xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qc}),cS=Fn(uS),fS=z({},Na,{propertyName:0,elapsedTime:0,pseudoElement:0}),dS=Fn(fS),hS=z({},Pl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),pS=Fn(hS),mS=z({},Na,{newState:0,oldState:0,source:0}),xS=Fn(mS),gS=[9,13,27,32],Yc=aa&&"CompositionEvent"in window,_o=null;aa&&"documentMode"in document&&(_o=document.documentMode);var _S=aa&&"TextEvent"in window&&!_o,s0=aa&&(!Yc||_o&&8<_o&&11>=_o),o0=" ",l0=!1;function u0(t,n){switch(t){case"keyup":return gS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function c0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ns=!1;function vS(t,n){switch(t){case"compositionend":return c0(n);case"keypress":return n.which!==32?null:(l0=!0,o0);case"textInput":return t=n.data,t===o0&&l0?null:t;default:return null}}function SS(t,n){if(ns)return t==="compositionend"||!Yc&&u0(t,n)?(t=e0(),Nl=Gc=Ua=null,ns=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return s0&&n.locale!=="ko"?null:n.data;default:return null}}var yS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function f0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!yS[t.type]:n==="textarea"}function d0(t,n,a,r){ts?es?es.push(r):es=[r]:ts=r,n=Iu(n,"onChange"),0<n.length&&(a=new zl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var vo=null,So=null;function MS(t){$x(t,0)}function Il(t){var n=Ge(t);if(Wp(n))return t}function h0(t,n){if(t==="change")return n}var p0=!1;if(aa){var Wc;if(aa){var jc="oninput"in document;if(!jc){var m0=document.createElement("div");m0.setAttribute("oninput","return;"),jc=typeof m0.oninput=="function"}Wc=jc}else Wc=!1;p0=Wc&&(!document.documentMode||9<document.documentMode)}function x0(){vo&&(vo.detachEvent("onpropertychange",g0),So=vo=null)}function g0(t){if(t.propertyName==="value"&&Il(So)){var n=[];d0(n,So,t,Bc(t)),t0(MS,n)}}function bS(t,n,a){t==="focusin"?(x0(),vo=n,So=a,vo.attachEvent("onpropertychange",g0)):t==="focusout"&&x0()}function ES(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Il(So)}function TS(t,n){if(t==="click")return Il(n)}function AS(t,n){if(t==="input"||t==="change")return Il(n)}function RS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ni=typeof Object.is=="function"?Object.is:RS;function yo(t,n){if(ni(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var l=a[r];if(!Rt.call(n,l)||!ni(t[l],n[l]))return!1}return!0}function Zc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function _0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function v0(t,n){var a=_0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=_0(a)}}function S0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?S0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function y0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Zc(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Zc(t.document)}return n}function Kc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var CS=aa&&"documentMode"in document&&11>=document.documentMode,is=null,Qc=null,Mo=null,Jc=!1;function M0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Jc||is==null||is!==Zc(r)||(r=is,"selectionStart"in r&&Kc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Mo&&yo(Mo,r)||(Mo=r,r=Iu(Qc,"onSelect"),0<r.length&&(n=new zl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=is)))}function _r(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var as={animationend:_r("Animation","AnimationEnd"),animationiteration:_r("Animation","AnimationIteration"),animationstart:_r("Animation","AnimationStart"),transitionrun:_r("Transition","TransitionRun"),transitionstart:_r("Transition","TransitionStart"),transitioncancel:_r("Transition","TransitionCancel"),transitionend:_r("Transition","TransitionEnd")},$c={},b0={};aa&&(b0=document.createElement("div").style,"AnimationEvent"in window||(delete as.animationend.animation,delete as.animationiteration.animation,delete as.animationstart.animation),"TransitionEvent"in window||delete as.transitionend.transition);function vr(t){if($c[t])return $c[t];if(!as[t])return t;var n=as[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in b0)return $c[t]=n[a];return t}var E0=vr("animationend"),T0=vr("animationiteration"),A0=vr("animationstart"),wS=vr("transitionrun"),DS=vr("transitionstart"),US=vr("transitioncancel"),R0=vr("transitionend"),C0=new Map,tf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");tf.push("scrollEnd");function Ti(t,n){C0.set(t,n),ze(n,[t])}var NS=0;function ra(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=wi.identifierPrefix;var a=NS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function w0(t){if(t==null||typeof t=="string")return t;var n=null,a=Es;if(a!==null)for(var r=0;r<a.length;r++){var l=t[a[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function sa(t,n){return t=w0(t),n=w0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Bl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},pi=[],rs=0,ef=0;function Fl(){for(var t=rs,n=ef=rs=0;n<t;){var a=pi[n];pi[n++]=null;var r=pi[n];pi[n++]=null;var l=pi[n];pi[n++]=null;var c=pi[n];if(pi[n++]=null,r!==null&&l!==null){var g=r.pending;g===null?l.next=l:(l.next=g.next,g.next=l),r.pending=l}c!==0&&D0(a,l,c)}}function Hl(t,n,a,r){pi[rs++]=t,pi[rs++]=n,pi[rs++]=a,pi[rs++]=r,ef|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function nf(t,n,a,r){return Hl(t,n,a,r),Gl(t)}function Sr(t,n){return Hl(t,null,null,n),Gl(t)}function D0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-Bn(a),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=a|536870912),c):null}function Gl(t){if(50<ko)throw ko=0,Du=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ss={};function LS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,n,a,r){return new LS(t,n,a,r)}function af(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=Wn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function U0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Vl(t,n,a,r,l,c){var g=0;if(r=t,typeof r=="function")af(r)&&(g=1);else if(typeof r=="string")g=oM(t,a,It.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ht:return t=Wn(31,a,n,l),t.elementType=Ht,t.lanes=c,t;case G:return yr(a.children,l,c,n);case W:g=8,l|=24;break;case st:return t=Wn(12,a,n,l|2),t.elementType=st,t.lanes=c,t;case ot:return t=Wn(13,a,n,l),t.elementType=ot,t.lanes=c,t;case J:return t=Wn(19,a,n,l),t.elementType=J,t.lanes=c,t;case oe:case B:return t=l|32,t=Wn(30,a,n,t),t.elementType=B,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ct:g=10;break t;case dt:g=9;break t;case Y:g=11;break t;case gt:g=14;break t;case xt:g=16,r=null;break t}g=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Wn(g,a,n,l),n.elementType=t,n.type=r,n.lanes=c,n}function yr(t,n,a,r){return t=Wn(7,t,r,n),t.lanes=a,t}function rf(t,n,a){return t=Wn(6,t,null,n),t.lanes=a,t}function N0(t){var n=Wn(18,null,null,0);return n.stateNode=t,n}function sf(t,n,a){return n=Wn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var L0=new WeakMap;function mi(t,n){if(typeof t=="object"&&t!==null){var a=L0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:yt(n)},L0.set(t,n),n)}return{value:t,source:n,stack:yt(n)}}var os=[],ls=0,Xl=null,bo=0,xi=[],gi=0,La=null,Bi=1,Fi="";function la(t,n){os[ls++]=bo,os[ls++]=Xl,Xl=t,bo=n}function O0(t,n,a){xi[gi++]=Bi,xi[gi++]=Fi,xi[gi++]=La,La=t;var r=Bi;t=Fi;var l=32-Bn(r)-1;r&=~(1<<l),a+=1;var c=32-Bn(n)+l;if(30<c){var g=l-l%5;c=(r&(1<<g)-1).toString(32),r>>=g,l-=g,Bi=1<<32-Bn(n)+l|a<<l|r,Fi=c+t}else Bi=1<<c|a<<l|r,Fi=t}function kl(t){t.return!==null&&(la(t,1),O0(t,1,0))}function of(t){for(;t===Xl;)Xl=os[--ls],os[ls]=null,bo=os[--ls],os[ls]=null;for(;t===La;)La=xi[--gi],xi[gi]=null,Fi=xi[--gi],xi[gi]=null,Bi=xi[--gi],xi[gi]=null}function z0(t,n){xi[gi++]=Bi,xi[gi++]=Fi,xi[gi++]=La,Bi=n.id,Fi=n.overflow,La=t}var yn=null,Qe=null,Se=!1,Oa=null,_i=!1,lf=Error(s(519));function za(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Eo(mi(n,t)),lf}function P0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[At]=t,n[Ot]=r,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<Yo.length;a++)be(Yo[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),jp(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),Kp(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||ig(n.textContent,a)?(r.popover!=null&&(be("beforetoggle",n),be("toggle",n)),r.onScroll!=null&&be("scroll",n),r.onScrollEnd!=null&&be("scrollend",n),r.onClick!=null&&(n.onclick=Ii),n=!0):n=!1,n||za(t,!0)}function ql(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:_i=!1;return;case 27:case 3:_i=!0;return;default:yn=yn.return}}function us(t){if(t!==yn)return!1;if(!Se)return ql(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Bd(t.type,t.memoizedProps)),a=!a),a&&Qe&&za(t),ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=Mg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=Mg(t)}else n===27?(n=Qe,Qa(t.type)?(t=Wd,Wd=null,Qe=t):Qe=n):Qe=yn?Si(t.stateNode.nextSibling):null;return!0}function Mr(){Qe=yn=null,Se=!1}function uf(){var t=Oa;return t!==null&&(Kn===null?Kn=t:Kn.push.apply(Kn,t),Oa=null),t}function Eo(t){Oa===null?Oa=[t]:Oa.push(t)}var cf=le(null),br=null,ua=null;function Pa(t,n,a){$t(cf,n._currentValue),n._currentValue=a}function ca(t){t._currentValue=cf.current,Qt(cf)}function Yl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function ff(t,n,a,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=l;for(var P=0;P<n.length;P++)if(b.context===n[P]){c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),Yl(c.return,a,t),r||(g=null);break t}c=b.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(s(341));g.lanes|=a,c=g.alternate,c!==null&&(c.lanes|=a),Yl(g,a,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),Yl(l.return,a,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Er(t,n,a,r){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var b=l.type;ni(l.pendingProps.value,g.value)||(t!==null?t.push(b):t=[b])}}else if(l===re.current){if(g=l.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Os):t=[Os])}l=l.return}return t!==null&&ff(n,t,a,r),n.flags|=262144,t!==null}function Wl(t){for(t=t.firstContext;t!==null;){if(!ni(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Tr(t){br=t,ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function An(t){return I0(br,t)}function jl(t,n){return br===null&&Tr(t),I0(t,n)}function I0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(t===null)throw Error(s(308));ua=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ua=ua.next=n;return a}var OS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},zS=o.unstable_scheduleCallback,PS=o.unstable_NormalPriority,dn={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function df(){return{controller:new OS,data:new Map,refCount:0}}function To(t){t.refCount--,t.refCount===0&&zS(PS,function(){t.controller.abort()})}function B0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Ao=null;function IS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ro=null,hf=0,Ar=0,cs=null;function BS(t,n){if(Ro===null){var a=Ro=[];hf=0,Ar=wd(),cs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return hf++,n.then(F0,F0),n}function F0(){if(--hf===0&&(Ao=null,Ro!==null)){cs!==null&&(cs.status="fulfilled");var t=Ro;Ro=null,Ar=0,cs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function FS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),r}var H0=Mt.S;Mt.S=function(t,n){if(Nx=H(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&BS(t,n),Ao!==null)for(var a=Cs;a!==null;)B0(a,Ao),a=a.next;if(a=t.types,a!==null){for(var r=Cs;r!==null;)B0(r,a),r=r.next;if(Ar!==0){r=Ao,r===null&&(r=Ao=[]);for(var l=0;l<a.length;l++){var c=a[l];r.indexOf(c)===-1&&r.push(c)}}}H0!==null&&H0(t,n)};var Rr=le(null);function pf(){var t=Rr.current;return t!==null?t:Ke.pooledCache}function Zl(t,n){n===null?$t(Rr,Rr.current):$t(Rr,n.pool)}function G0(){var t=pf();return t===null?null:{parent:dn._currentValue,pool:t}}var fs=Error(s(460)),mf=Error(s(474)),Kl=Error(s(542)),Ql={then:function(){}};function V0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function X0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ii,Ii),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,q0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ii,Ii);else{if(t=Ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,q0(t),t}throw wr=n,fs}}function Cr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(wr=a,fs):a}}var wr=null;function k0(){if(wr===null)throw Error(s(459));var t=wr;return wr=null,t}function q0(t){if(t===fs||t===Kl)throw Error(s(483))}var ds=null,Co=0;function Jl(t){var n=Co;return Co+=1,ds===null&&(ds=[]),X0(ds,t,n)}function Ia(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function $l(t,n){throw n.$$typeof===V?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Y0(t){function n(j,X){if(t){var tt=j.deletions;tt===null?(j.deletions=[X],j.flags|=16):tt.push(X)}}function a(j,X){if(!t)return null;for(;X!==null;)n(j,X),X=X.sibling;return null}function r(j){for(var X=new Map;j!==null;)j.key===null?X.set(j.index,j):X.set(j.key,j),j=j.sibling;return X}function l(j,X){return j=oa(j,X),j.index=0,j.sibling=null,j}function c(j,X,tt){return j.index=tt,t?(tt=j.alternate,tt!==null?(tt=tt.index,tt<X?(j.flags|=2,X):tt):(j.flags|=134217730,X)):(j.flags|=1048576,X)}function g(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function b(j,X,tt,ht){return X===null||X.tag!==6?(X=rf(tt,j.mode,ht),X.return=j,X):(X=l(X,tt),X.return=j,X)}function P(j,X,tt,ht){var Ft=tt.type;return Ft===G?(j=rt(j,X,tt.props.children,ht,tt.key),Ia(j,tt),j):X!==null&&(X.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===xt&&Cr(Ft)===X.type)?(X=l(X,tt.props),Ia(X,tt),X.return=j,X):(X=Vl(tt.type,tt.key,tt.props,null,j.mode,ht),Ia(X,tt),X.return=j,X)}function Z(j,X,tt,ht){return X===null||X.tag!==4||X.stateNode.containerInfo!==tt.containerInfo||X.stateNode.implementation!==tt.implementation?(X=sf(tt,j.mode,ht),X.return=j,X):(X=l(X,tt.children||[]),X.return=j,X)}function rt(j,X,tt,ht,Ft){return X===null||X.tag!==7?(X=yr(tt,j.mode,ht,Ft),X.return=j,X):(X=l(X,tt),X.return=j,X)}function pt(j,X,tt){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=rf(""+X,j.mode,tt),X.return=j,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case R:return tt=Vl(X.type,X.key,X.props,null,j.mode,tt),Ia(tt,X),tt.return=j,tt;case A:return X=sf(X,j.mode,tt),X.return=j,X;case xt:return X=Cr(X),pt(j,X,tt)}if(Tt(X)||et(X))return X=yr(X,j.mode,tt,null),X.return=j,X;if(typeof X.then=="function")return pt(j,Jl(X),tt);if(X.$$typeof===ct)return pt(j,jl(j,X),tt);$l(j,X)}return null}function q(j,X,tt,ht){var Ft=X!==null?X.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Ft!==null?null:b(j,X,""+tt,ht);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case R:return tt.key===Ft?P(j,X,tt,ht):null;case A:return tt.key===Ft?Z(j,X,tt,ht):null;case xt:return tt=Cr(tt),q(j,X,tt,ht)}if(Tt(tt)||et(tt))return Ft!==null?null:rt(j,X,tt,ht,null);if(typeof tt.then=="function")return q(j,X,Jl(tt),ht);if(tt.$$typeof===ct)return q(j,X,jl(j,tt),ht);$l(j,tt)}return null}function nt(j,X,tt,ht,Ft){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return j=j.get(tt)||null,b(X,j,""+ht,Ft);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case R:return j=j.get(ht.key===null?tt:ht.key)||null,P(X,j,ht,Ft);case A:return j=j.get(ht.key===null?tt:ht.key)||null,Z(X,j,ht,Ft);case xt:return ht=Cr(ht),nt(j,X,tt,ht,Ft)}if(Tt(ht)||et(ht))return j=j.get(tt)||null,rt(X,j,ht,Ft,null);if(typeof ht.then=="function")return nt(j,X,tt,Jl(ht),Ft);if(ht.$$typeof===ct)return nt(j,X,tt,jl(X,ht),Ft);$l(X,ht)}return null}function Dt(j,X,tt,ht){for(var Ft=null,Te=null,jt=X,ne=X=0,mn=null;jt!==null&&ne<tt.length;ne++){jt.index>ne?(mn=jt,jt=null):mn=jt.sibling;var Ne=q(j,jt,tt[ne],ht);if(Ne===null){jt===null&&(jt=mn);break}t&&jt&&Ne.alternate===null&&n(j,jt),X=c(Ne,X,ne),Te===null?Ft=Ne:Te.sibling=Ne,Te=Ne,jt=mn}if(ne===tt.length)return a(j,jt),Se&&la(j,ne),Ft;if(jt===null){for(;ne<tt.length;ne++)jt=pt(j,tt[ne],ht),jt!==null&&(X=c(jt,X,ne),Te===null?Ft=jt:Te.sibling=jt,Te=jt);return Se&&la(j,ne),Ft}for(jt=r(jt);ne<tt.length;ne++)mn=nt(jt,j,ne,tt[ne],ht),mn!==null&&(t&&(Ne=mn.alternate,Ne!==null&&jt.delete(Ne.key===null?ne:Ne.key)),X=c(mn,X,ne),Te===null?Ft=mn:Te.sibling=mn,Te=mn);return t&&jt.forEach(function(nr){return n(j,nr)}),Se&&la(j,ne),Ft}function kt(j,X,tt,ht){if(tt==null)throw Error(s(151));for(var Ft=null,Te=null,jt=X,ne=X=0,mn=null,Ne=tt.next();jt!==null&&!Ne.done;ne++,Ne=tt.next()){jt.index>ne?(mn=jt,jt=null):mn=jt.sibling;var nr=q(j,jt,Ne.value,ht);if(nr===null){jt===null&&(jt=mn);break}t&&jt&&nr.alternate===null&&n(j,jt),X=c(nr,X,ne),Te===null?Ft=nr:Te.sibling=nr,Te=nr,jt=mn}if(Ne.done)return a(j,jt),Se&&la(j,ne),Ft;if(jt===null){for(;!Ne.done;ne++,Ne=tt.next())Ne=pt(j,Ne.value,ht),Ne!==null&&(X=c(Ne,X,ne),Te===null?Ft=Ne:Te.sibling=Ne,Te=Ne);return Se&&la(j,ne),Ft}for(jt=r(jt);!Ne.done;ne++,Ne=tt.next())Ne=nt(jt,j,ne,Ne.value,ht),Ne!==null&&(t&&(mn=Ne.alternate,mn!==null&&jt.delete(mn.key===null?ne:mn.key)),X=c(Ne,X,ne),Te===null?Ft=Ne:Te.sibling=Ne,Te=Ne);return t&&jt.forEach(function(vM){return n(j,vM)}),Se&&la(j,ne),Ft}function pe(j,X,tt,ht){if(typeof tt=="object"&&tt!==null&&tt.type===G&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case R:t:{for(var Ft=tt.key;X!==null;){if(X.key===Ft){if(Ft=tt.type,Ft===G){if(X.tag===7){a(j,X.sibling),ht=l(X,tt.props.children),Ia(ht,tt),ht.return=j,j=ht;break t}}else if(X.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===xt&&Cr(Ft)===X.type){a(j,X.sibling),ht=l(X,tt.props),Ia(ht,tt),ht.return=j,j=ht;break t}a(j,X);break}else n(j,X);X=X.sibling}tt.type===G?(ht=yr(tt.props.children,j.mode,ht,tt.key),Ia(ht,tt),ht.return=j,j=ht):(ht=Vl(tt.type,tt.key,tt.props,null,j.mode,ht),Ia(ht,tt),ht.return=j,j=ht)}return g(j);case A:t:{for(Ft=tt.key;X!==null;){if(X.key===Ft)if(X.tag===4&&X.stateNode.containerInfo===tt.containerInfo&&X.stateNode.implementation===tt.implementation){a(j,X.sibling),ht=l(X,tt.children||[]),ht.return=j,j=ht;break t}else{a(j,X);break}else n(j,X);X=X.sibling}ht=sf(tt,j.mode,ht),ht.return=j,j=ht}return g(j);case xt:return tt=Cr(tt),pe(j,X,tt,ht)}if(Tt(tt))return Dt(j,X,tt,ht);if(et(tt)){if(Ft=et(tt),typeof Ft!="function")throw Error(s(150));return tt=Ft.call(tt),kt(j,X,tt,ht)}if(typeof tt.then=="function")return pe(j,X,Jl(tt),ht);if(tt.$$typeof===ct)return pe(j,X,jl(j,tt),ht);$l(j,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,X!==null&&X.tag===6?(a(j,X.sibling),ht=l(X,tt),ht.return=j,j=ht):(a(j,X),ht=rf(tt,j.mode,ht),ht.return=j,j=ht),g(j)):a(j,X)}return function(j,X,tt,ht){try{Co=0;var Ft=pe(j,X,tt,ht);return ds=null,Ft}catch(jt){if(jt===fs||jt===Kl)throw jt;var Te=Wn(29,jt,null,j.mode);return Te.lanes=ht,Te.return=j,Te}}}var Dr=Y0(!0),W0=Y0(!1),Ba=!1;function xf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function gf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Fa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ha(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Gl(t),D0(t,null,a),n}return Hl(t,r,n,a),Gl(t)}function wo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Cl(t,a)}}function _f(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var vf=!1;function Do(){if(vf){var t=cs;if(t!==null)throw t}}function Uo(t,n,a,r){vf=!1;var l=t.updateQueue;Ba=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var P=b,Z=P.next;P.next=null,g===null?c=Z:g.next=Z,g=P;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,b=rt.lastBaseUpdate,b!==g&&(b===null?rt.firstBaseUpdate=Z:b.next=Z,rt.lastBaseUpdate=P))}if(c!==null){var pt=l.baseState;g=0,rt=Z=P=null,b=c;do{var q=b.lane&-536870913,nt=q!==b.lane;if(nt?(Ee&q)===q:(r&q)===q){q!==0&&q===Ar&&(vf=!0),rt!==null&&(rt=rt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Dt=t,kt=b;q=n;var pe=a;switch(kt.tag){case 1:if(Dt=kt.payload,typeof Dt=="function"){pt=Dt.call(pe,pt,q);break t}pt=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=kt.payload,q=typeof Dt=="function"?Dt.call(pe,pt,q):Dt,q==null)break t;pt=z({},pt,q);break t;case 2:Ba=!0}}q=b.callback,q!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=l.callbacks,nt===null?l.callbacks=[q]:nt.push(q))}else nt={lane:q,tag:b.tag,payload:b.payload,callback:b.callback,next:null},rt===null?(Z=rt=nt,P=pt):rt=rt.next=nt,g|=q;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;nt=b,b=nt.next,nt.next=null,l.lastBaseUpdate=nt,l.shared.pending=null}}while(!0);rt===null&&(P=pt),l.baseState=P,l.firstBaseUpdate=Z,l.lastBaseUpdate=rt,c===null&&(l.shared.lanes=0),Wa|=g,t.lanes=g,t.memoizedState=pt}}function j0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Z0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)j0(a[t],n)}var Ga=le(null),tu=le(0);function K0(t,n){t=ma,$t(tu,t),$t(Ga,n),ma=t|n.baseLanes}function Sf(){$t(tu,ma),$t(Ga,Ga.current)}function yf(){ma=tu.current,Qt(Ga),Qt(tu)}var Rn=le(null),On=null;function Va(t){var n=t.alternate;$t(Cn,Cn.current&1),$t(Rn,t),On===null&&(n===null||Ga.current!==null||n.memoizedState!==null)&&(On=t)}function Mf(t){$t(Cn,Cn.current),$t(Rn,t),On===null&&(On=t)}function Q0(t){t.tag===22?($t(Cn,Cn.current),$t(Rn,t),On===null&&(On=t)):Xa()}function Xa(){$t(Cn,Cn.current),$t(Rn,Rn.current)}function ii(t){Qt(Rn),On===t&&(On=null),Qt(Cn)}var Cn=le(0);function No(t,n){$t(Rn,Rn.current),$t(Cn,n)}function bf(t){Qt(Cn),Qt(Rn),On===t&&(On=null)}function eu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||qd(a)||Yd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,he=null,qe=null,hn=null,nu=!1,hs=!1,Ur=!1,iu=0,Lo=0,ps=null,HS=0;function an(){throw Error(s(321))}function Ef(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ni(t[a],n[a]))return!1;return!0}function Tf(t,n,a,r,l,c){return fa=c,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Mt.H=t===null||t.memoizedState===null?Om:zm,Ur=!1,c=a(r,l),Ur=!1,hs&&(c=$0(n,a,r,l)),J0(t),c}function J0(t){Mt.H=cu;var n=qe!==null&&qe.next!==null;if(fa=0,hn=qe=he=null,nu=!1,Lo=0,ps=null,n)throw Error(s(300));t===null||pn||(t=t.dependencies,t!==null&&Wl(t)&&(pn=!0))}function $0(t,n,a,r){he=t;var l=0;do{if(hs&&(ps=null),Lo=0,hs=!1,25<=l)throw Error(s(301));if(l+=1,hn=qe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=jS,c=n(a,r)}while(hs);return c}function GS(){var t=Mt.H,n=t.useState()[0];return n=typeof n.then=="function"?Oo(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(he.flags|=1024),n}function Af(){var t=iu!==0;return iu=0,t}function Rf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Cf(t){if(nu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}nu=!1}fa=0,hn=qe=he=null,hs=!1,Lo=iu=0,ps=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?he.memoizedState=hn=t:hn=hn.next=t,hn}function ln(){if(qe===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=hn===null?he.memoizedState:hn.next;if(n!==null)hn=n,qe=t;else{if(t===null)throw he.alternate===null?Error(s(467)):Error(s(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},hn===null?he.memoizedState=hn=t:hn=hn.next=t}return hn}function au(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Oo(t){var n=Lo;return Lo+=1,ps===null&&(ps=[]),t=X0(ps,t,n),n=he,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,Mt.H=n===null||n.memoizedState===null?Om:zm),t}function ru(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Oo(t);if(t.$$typeof===$)return;if(t.$$typeof===ct)return An(t)}throw Error(s(438,String(t)))}function wf(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=he.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=au(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ye;return n.index++,a}function da(t,n){return typeof n=="function"?n(t):n}function su(t){var n=ln();return Df(n,qe,t)}function Df(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}n.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var b=g=null,P=null,Z=n,rt=!1;do{var pt=Z.lane&-536870913;if(pt!==Z.lane?(Ee&pt)===pt:(fa&pt)===pt){var q=Z.revertLane;if(q===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),pt===Ar&&(rt=!0);else if((fa&q)===q){Z=Z.next,q===Ar&&(rt=!0);continue}else pt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},P===null?(b=P=pt,g=c):P=P.next=pt,he.lanes|=q,Wa|=q;pt=Z.action,Ur&&a(c,pt),c=Z.hasEagerState?Z.eagerState:a(c,pt)}else q={lane:pt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},P===null?(b=P=q,g=c):P=P.next=q,he.lanes|=pt,Wa|=pt;Z=Z.next}while(Z!==null&&Z!==n);if(P===null?g=c:P.next=b,!ni(c,t.memoizedState)&&(pn=!0,rt&&(a=cs,a!==null)))throw a;t.memoizedState=c,t.baseState=g,t.baseQueue=P,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Uf(t){var n=ln(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);ni(c,n.memoizedState)||(pn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function tm(t,n,a){var r=he,l=ln(),c=Se;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!ni((qe||l).memoizedState,a);if(g&&(l.memoizedState=a,pn=!0),l=l.queue,Of(im.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||g||hn!==null&&(hn.memoizedState.tag&1)!==0,ms(t?9:8,{destroy:void 0},nm.bind(null,r,l,a,n),null),t){if(r.flags|=2048,Ke===null)throw Error(s(349));c||(fa&127)!==0||em(r,n,a)}return a}function em(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=au(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function nm(t,n,a,r){n.value=a,n.getSnapshot=r,am(n)&&rm(t)}function im(t,n,a){return a(function(){am(n)&&rm(t)})}function am(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ni(t,a)}catch{return!0}}function rm(t){var n=Sr(t,2);n!==null&&Qn(n,t,2)}function Nf(t){var n=Hn();if(typeof t=="function"){var a=t;if(t=a(),Ur){fn(!0);try{a()}finally{fn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},n}function sm(t,n,a,r){return t.baseState=a,Df(t,qe,typeof r=="function"?r:da)}function VS(t,n,a,r,l){if(uu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};Mt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,om(n,c)):(c.next=a.next,n.pending=a.next=c)}}function om(t,n){var a=n.action,r=n.payload,l=t.state;if(n.isTransition){var c=Mt.T,g={};g.types=c!==null?c.types:null,Mt.T=g;try{var b=a(l,r),P=Mt.S;P!==null&&P(g,b),lm(t,n,b)}catch(Z){Lf(t,n,Z)}finally{c!==null&&g.types!==null&&(c.types=g.types),Mt.T=c}}else try{c=a(l,r),lm(t,n,c)}catch(Z){Lf(t,n,Z)}}function lm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){um(t,n,r)},function(r){return Lf(t,n,r)}):um(t,n,a)}function um(t,n,a){n.status="fulfilled",n.value=a,cm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,om(t,a)))}function Lf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,cm(n),n=n.next;while(n!==r)}t.action=null}function cm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function fm(t,n){return n}function dm(t,n){if(Se){var a=Ke.formState;if(a!==null){t:{var r=he;if(Se){if(Qe){e:{for(var l=Qe,c=_i;l.nodeType!==8;){if(!c){l=null;break e}if(l=Si(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Qe=Si(l.nextSibling),r=l.data==="F!";break t}}za(r)}r=!1}r&&(n=a[0])}}return a=Hn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fm,lastRenderedState:n},a.queue=r,a=Um.bind(null,he,r),r.dispatch=a,r=Nf(!1),c=Ff.bind(null,he,!1,r.queue),r=Hn(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,a=VS.bind(null,he,l,c,a),l.dispatch=a,r.memoizedState=t,[n,a,!1]}function hm(t){var n=ln();return pm(n,qe,t)}function pm(t,n,a){if(n=Df(t,n,fm)[0],t=su(da)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Oo(n)}catch(g){throw g===fs?Kl:g}else r=n;n=ln();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(he.flags|=2048,ms(9,{destroy:void 0},XS.bind(null,l,a),null)),[r,c,t]}function XS(t,n){t.action=n}function mm(t){var n=ln(),a=qe;if(a!==null)return pm(n,a,t);ln(),n=n.memoizedState,a=ln();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function ms(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=he.updateQueue,n===null&&(n=au(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function xm(){return ln().memoizedState}function ou(t,n,a,r){var l=Hn();he.flags|=t,l.memoizedState=ms(1|n,{destroy:void 0},a,r===void 0?null:r)}function lu(t,n,a,r){var l=ln();r=r===void 0?null:r;var c=l.memoizedState.inst;qe!==null&&r!==null&&Ef(r,qe.memoizedState.deps)?l.memoizedState=ms(n,c,a,r):(he.flags|=t,l.memoizedState=ms(1|n,c,a,r))}function gm(t,n){ou(8390656,8,t,n)}function Of(t,n){lu(2048,8,t,n)}function kS(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=au(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function _m(t){var n=ln().memoizedState;return kS({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function vm(t,n){return lu(4,2,t,n)}function Sm(t,n){return lu(4,4,t,n)}function ym(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Mm(t,n,a){a=a!=null?a.concat([t]):null,lu(4,4,ym.bind(null,n,t),a)}function zf(){}function bm(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Ef(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Em(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Ef(n,r[1]))return r[0];if(r=t(),Ur){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[r,n],r}function Pf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Ox(),he.lanes|=t,Wa|=t,a)}function Tm(t,n,a,r){return ni(a,n)?a:Ga.current!==null?(t=Pf(t,a,r),ni(t,n)||(pn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Ee&261930)===0?(pn=!0,t.memoizedState=a):(t=Ox(),he.lanes|=t,Wa|=t,n)}function Am(t,n,a,r,l){var c=Gt.p;Gt.p=c!==0&&8>c?c:8;var g=Mt.T,b={};b.types=g!==null?g.types:null,Mt.T=b,Ff(t,!1,n,a);try{var P=l(),Z=Mt.S;if(Z!==null&&Z(b,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var rt=FS(P,r);zo(t,n,rt,oi(t))}else zo(t,n,r,oi(t))}catch(pt){zo(t,n,{then:function(){},status:"rejected",reason:pt},oi())}finally{Gt.p=c,g!==null&&b.types!==null&&(g.types=b.types),Mt.T=g}}function qS(){}function If(t,n,a,r){if(t.tag!==5)throw Error(s(476));var l=Rm(t).queue;Am(t,l,n,ie,a===null?qS:function(){return Cm(t),a(r)})}function Rm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ie,baseState:ie,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:ie},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Cm(t){var n=Rm(t);n.next===null&&(n=t.alternate.memoizedState),zo(t,n.next.queue,{},oi())}function Bf(){return An(Os)}function wm(){return ln().memoizedState}function Dm(){return ln().memoizedState}function YS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=oi();t=Fa(a);var r=Ha(n,t,a);r!==null&&(Qn(r,n,a),wo(r,n,a)),n={cache:df()},t.payload=n;return}n=n.return}}function WS(t,n,a){var r=oi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},uu(t)?Nm(n,a):(a=nf(t,n,a,r),a!==null&&(Qn(a,t,r),Lm(a,n,r)))}function Um(t,n,a){var r=oi();zo(t,n,a,r)}function zo(t,n,a,r){var l={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(uu(t))Nm(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,b=c(g,a);if(l.hasEagerState=!0,l.eagerState=b,ni(b,g))return Hl(t,n,l,0),Ke===null&&Fl(),!1}catch{}if(a=nf(t,n,l,r),a!==null)return Qn(a,t,r),Lm(a,n,r),!0}return!1}function Ff(t,n,a,r){if(r={lane:2,revertLane:wd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uu(t)){if(n)throw Error(s(479))}else n=nf(t,a,r,2),n!==null&&Qn(n,t,2)}function uu(t){var n=t.alternate;return t===he||n!==null&&n===he}function Nm(t,n){hs=nu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Lm(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Cl(t,a)}}var cu={readContext:An,use:ru,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},Om={readContext:An,use:ru,useCallback:function(t,n){return Hn().memoizedState=[t,n===void 0?null:n],t},useContext:An,useEffect:gm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,ou(4194308,4,ym.bind(null,n,t),a)},useLayoutEffect:function(t,n){return ou(4194308,4,t,n)},useInsertionEffect:function(t,n){ou(4,2,t,n)},useMemo:function(t,n){var a=Hn();n=n===void 0?null:n;var r=t();if(Ur){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Hn();if(a!==void 0){var l=a(n);if(Ur){fn(!0);try{a(n)}finally{fn(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=WS.bind(null,he,t),[r.memoizedState,t]},useRef:function(t){var n=Hn();return t={current:t},n.memoizedState=t},useState:function(t){t=Nf(t);var n=t.queue,a=Um.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:zf,useDeferredValue:function(t,n){var a=Hn();return Pf(a,t,n)},useTransition:function(){var t=Nf(!1);return t=Am.bind(null,he,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=he,l=Hn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ke===null)throw Error(s(349));(Ee&127)!==0||em(r,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,gm(im.bind(null,r,c,t),[t]),r.flags|=2048,ms(9,{destroy:void 0},nm.bind(null,r,c,a,n),null),a},useId:function(){var t=Hn(),n=Ke.identifierPrefix;if(Se){var a=Fi,r=Bi;a=(r&~(1<<32-Bn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=iu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=HS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Bf,useFormState:dm,useActionState:dm,useOptimistic:function(t){var n=Hn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Ff.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:wf,useCacheRefresh:function(){return Hn().memoizedState=YS.bind(null,he)},useEffectEvent:function(t){var n=Hn(),a={impl:t};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},zm={readContext:An,use:ru,useCallback:bm,useContext:An,useEffect:Of,useImperativeHandle:Mm,useInsertionEffect:vm,useLayoutEffect:Sm,useMemo:Em,useReducer:su,useRef:xm,useState:function(){return su(da)},useDebugValue:zf,useDeferredValue:function(t,n){var a=ln();return Tm(a,qe.memoizedState,t,n)},useTransition:function(){var t=su(da)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Oo(t),n]},useSyncExternalStore:tm,useId:wm,useHostTransitionStatus:Bf,useFormState:hm,useActionState:hm,useOptimistic:function(t,n){var a=ln();return sm(a,qe,t,n)},useMemoCache:wf,useCacheRefresh:Dm,useEffectEvent:_m},jS={readContext:An,use:ru,useCallback:bm,useContext:An,useEffect:Of,useImperativeHandle:Mm,useInsertionEffect:vm,useLayoutEffect:Sm,useMemo:Em,useReducer:Uf,useRef:xm,useState:function(){return Uf(da)},useDebugValue:zf,useDeferredValue:function(t,n){var a=ln();return qe===null?Pf(a,t,n):Tm(a,qe.memoizedState,t,n)},useTransition:function(){var t=Uf(da)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Oo(t),n]},useSyncExternalStore:tm,useId:wm,useHostTransitionStatus:Bf,useFormState:mm,useActionState:mm,useOptimistic:function(t,n){var a=ln();return qe!==null?sm(a,qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:wf,useCacheRefresh:Dm,useEffectEvent:_m};function Hf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Gf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=oi(),l=Fa(r);l.payload=n,a!=null&&(l.callback=a),n=Ha(t,l,r),n!==null&&(Qn(n,t,r),wo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=oi(),l=Fa(r);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ha(t,l,r),n!==null&&(Qn(n,t,r),wo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=oi(),r=Fa(a);r.tag=2,n!=null&&(r.callback=n),n=Ha(t,r,a),n!==null&&(Qn(n,t,a),wo(n,t,a))}};function Pm(t,n,a,r,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):n.prototype&&n.prototype.isPureReactComponent?!yo(a,r)||!yo(l,c):!0}function Im(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Gf.enqueueReplaceState(n,n.state,null)}function Nr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Bm(t){Bl(t)}function Fm(t){console.error(t)}function Hm(t){Bl(t)}function fu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Gm(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Vf(t,n,a){return a=Fa(a),a.tag=3,a.payload={element:null},a.callback=function(){fu(t,n)},a}function Vm(t){return t=Fa(t),t.tag=3,t}function Xm(t,n,a,r){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Gm(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Gm(n,a,r),typeof l!="function"&&(ja===null?ja=new Set([this]):ja.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function ZS(t,n,a,r,l){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Er(n,a,l,!0),a=Rn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return On===null?Nu():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,r===Ql?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Ad(t,r,l)),!1;case 22:return a.flags|=65536,r===Ql?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Ad(t,r,l)),!1}throw Error(s(435,a.tag))}return Ad(t,r,l),Nu(),!1}if(Se)return n=Rn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==lf&&(t=Error(s(422),{cause:r}),Eo(mi(t,a)))):(r!==lf&&(n=Error(s(423),{cause:r}),Eo(mi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=mi(r,a),l=Vf(t.stateNode,r,l),_f(t,l),rn!==4&&(rn=2)),!1;var c=Error(s(520),{cause:r});if(c=mi(c,a),Xo===null?Xo=[c]:Xo.push(c),rn!==4&&(rn=2),n===null)return!0;r=mi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Vf(a.stateNode,r,t),_f(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ja===null||!ja.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Vm(l),Xm(l,t,a,r),_f(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Xf=Error(s(461)),pn=!1;function gn(t,n,a,r){n.child=t===null?W0(n,null,a,r):Dr(n,t.child,a,r)}function km(t,n,a,r,l){a=a.render;var c=n.ref;if("ref"in r){var g={};for(var b in r)b!=="ref"&&(g[b]=r[b])}else g=r;return Tr(n),r=Tf(t,n,a,g,c,l),b=Af(),t!==null&&!pn?(Rf(t,n,l),ha(t,n,l)):(Se&&b&&kl(n),n.flags|=1,gn(t,n,r,l),n.child)}function qm(t,n,a,r,l){if(t===null){var c=a.type;return typeof c=="function"&&!af(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Ym(t,n,c,r,l)):(t=Vl(a.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!Qf(t,l)){var g=c.memoizedProps;if(a=a.compare,a=a!==null?a:yo,a(g,r)&&t.ref===n.ref)return ha(t,n,l)}return n.flags|=1,t=oa(c,r),t.ref=n.ref,t.return=n,n.child=t}function Ym(t,n,a,r,l){if(t!==null){var c=t.memoizedProps;if(yo(c,r)&&t.ref===n.ref)if(pn=!1,n.pendingProps=r=c,Qf(t,l))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,ha(t,n,l)}return kf(t,n,a,r,l)}function Wm(t,n,a,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,n.child=null;return jm(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Zl(n,c!==null?c.cachePool:null),c!==null?K0(n,c):Sf(),Q0(n);else return r=n.lanes=536870912,jm(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(Zl(n,c.cachePool),K0(n,c),Xa(),n.memoizedState=null):(t!==null&&Zl(n,null),Sf(),Xa());return gn(t,n,l,a),n.child}function Po(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function jm(t,n,a,r,l){var c=pf();return c=c===null?null:{parent:dn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&Zl(n,null),Sf(),Q0(n),t!==null&&Er(t,n,r,!0),n.childLanes=l,null}function du(t,n){return n=hu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Zm(t,n,a){return Dr(n,t.child,null,a),t=du(n,n.pendingProps),t.flags|=2,ii(n),n.memoizedState=null,t}function KS(t,n,a){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=du(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Po(null,t);if(Mf(n),(t=Qe)?(t=yg(t,_i),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=N0(t),a.return=n,n.child=a,yn=n,Qe=null)):t=null,t===null)throw za(n);return n.lanes=536870912,null}return du(n,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(Mf(n),l)if(n.flags&256)n.flags&=-257,n=Zm(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(pn||Er(t,n,a,!1),l=(a&t.childLanes)!==0,pn||l){if(Ga.current===null){if(r=Ke,r!==null&&(g=w(r,a),g!==0&&g!==c.retryLane))throw c.retryLane=g,Sr(t,g),Qn(r,t,g),Xf;Nu()}n=Zm(t,n,a)}else t=c.treeContext,Qe=Si(g.nextSibling),yn=n,Se=!0,Oa=null,_i=!1,t!==null&&z0(n,t),n=du(n,r),n.flags|=134221824;return n}return t=oa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function xs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function kf(t,n,a,r,l){return Tr(n),a=Tf(t,n,a,r,void 0,l),r=Af(),t!==null&&!pn?(Rf(t,n,l),ha(t,n,l)):(Se&&r&&kl(n),n.flags|=1,gn(t,n,a,l),n.child)}function Km(t,n,a,r,l,c){return Tr(n),n.updateQueue=null,a=$0(n,r,a,l),J0(t),r=Af(),t!==null&&!pn?(Rf(t,n,c),ha(t,n,c)):(Se&&r&&kl(n),n.flags|=1,gn(t,n,a,c),n.child)}function Qm(t,n,a,r,l){if(Tr(n),n.stateNode===null){var c=ss,g=a.contextType;typeof g=="object"&&g!==null&&(c=An(g)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Gf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},xf(n),g=a.contextType,c.context=typeof g=="object"&&g!==null?An(g):ss,c.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Hf(n,a,g,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&Gf.enqueueReplaceState(c,c.state,null),Uo(n,r,c,l),Do(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,P=Nr(a,b);c.props=P;var Z=c.context,rt=a.contextType;g=ss,typeof rt=="object"&&rt!==null&&(g=An(rt));var pt=a.getDerivedStateFromProps;rt=typeof pt=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,rt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||Z!==g)&&Im(n,c,r,g),Ba=!1;var q=n.memoizedState;c.state=q,Uo(n,r,c,l),Do(),Z=n.memoizedState,b||q!==Z||Ba?(typeof pt=="function"&&(Hf(n,a,pt,r),Z=n.memoizedState),(P=Ba||Pm(n,a,P,r,q,Z,g))?(rt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Z),c.props=r,c.state=Z,c.context=g,r=P):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,gf(t,n),g=n.memoizedProps,rt=Nr(a,g),c.props=rt,pt=n.pendingProps,q=c.context,Z=a.contextType,P=ss,typeof Z=="object"&&Z!==null&&(P=An(Z)),b=a.getDerivedStateFromProps,(Z=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==pt||q!==P)&&Im(n,c,r,P),Ba=!1,q=n.memoizedState,c.state=q,Uo(n,r,c,l),Do();var nt=n.memoizedState;g!==pt||q!==nt||Ba||t!==null&&t.dependencies!==null&&Wl(t.dependencies)?(typeof b=="function"&&(Hf(n,a,b,r),nt=n.memoizedState),(rt=Ba||Pm(n,a,rt,r,q,nt,P)||t!==null&&t.dependencies!==null&&Wl(t.dependencies))?(Z||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,nt,P),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,nt,P)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=nt),c.props=r,c.state=nt,c.context=P,r=rt):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,xs(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Dr(n,t.child,null,l),n.child=Dr(n,null,a,l)):gn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=ha(t,n,l),t}function Jm(t,n,a,r){return Mr(),n.flags|=256,gn(t,n,a,r),n.child}var qf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yf(t){return{baseLanes:t,cachePool:G0()}}function Wf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=si),t}function $m(t,n,a){var r=n.pendingProps,l=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(Cn.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(l?Va(n):Xa(),(t=Qe)?(t=yg(t,_i),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=N0(t),a.return=n,n.child=a,yn=n,Qe=null)):t=null,t===null)throw za(n);return Yd(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Xa(),l=n.mode,c=hu({mode:"hidden",children:c},l),r=yr(r,l,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=Yf(a),r.childLanes=Wf(t,g,a),n.memoizedState=qf,Po(null,r)):(Va(n),jf(n,c))}var b=t.memoizedState;if(b!==null){var P=b.dehydrated;if(P!==null)return QS(t,n,c,g,r,P,b,a)}return l?(Xa(),l=r.fallback,c=n.mode,b=t.child,P=b.sibling,r=oa(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,P!==null?l=oa(P,l):(l=yr(l,c,a,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,Po(null,r),r=n.child,l=t.child.memoizedState,l===null?l=Yf(a):(c=l.cachePool,c!==null?(b=dn._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=G0(),l={baseLanes:l.baseLanes|a,cachePool:c}),r.memoizedState=l,r.childLanes=Wf(t,g,a),n.memoizedState=qf,Po(t.child,r)):(Va(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function jf(t,n){return n=hu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function hu(t,n){return t=Wn(22,t,null,n),t.lanes=0,t}function pu(t,n,a){return Dr(n,t.child,null,a),t=jf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function QS(t,n,a,r,l,c,g,b){if(a)return n.flags&256?(Va(n),n.flags&=-257,pu(t,n,b)):n.memoizedState!==null?(Xa(),n.child=t.child,n.flags|=128,null):(Xa(),c=l.fallback,g=n.mode,l=hu({mode:"visible",children:l.children},g),c=yr(c,g,b,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Dr(n,t.child,null,b),l=n.child,l.memoizedState=Yf(b),l.childLanes=Wf(t,r,b),n.memoizedState=qf,Po(null,l));if(Va(n),Yd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Eo({value:l,source:null,stack:null})),pu(t,n,b)}if(pn||Er(t,n,b,!1),r=(b&t.childLanes)!==0,pn||r){if(Ga.current!==null)return pu(t,n,b);if(r=Ke,r!==null&&(l=w(r,b),l!==0&&l!==g.retryLane))throw g.retryLane=l,Sr(t,l),Qn(r,t,l),Xf;return qd(c)||Nu(),pu(t,n,b)}return qd(c)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Qe=Si(c.nextSibling),yn=n,Se=!0,Oa=null,_i=!1,t!==null&&z0(n,t),n=jf(n,l.children),n.flags|=134221824,n)}function tx(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Yl(t.return,n,a)}function ex(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&eu(a)===null&&(n=t),t=t.sibling}return n}function mu(t,n,a,r,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:l,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=l,g.treeForkCount=c)}function Zf(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Kf(t,n,a){var r=n.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var g=Cn.current;if(n.flags&128)return No(n,g),null;var b=(g&2)!==0;if(b?(g=g&1|2,n.flags|=128):g&=1,No(n,g),l==="backwards"&&t!==null?(Zf(t),gn(t,n,r,a),Zf(t)):gn(t,n,r,a),r=Se?bo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&tx(t,a,n);else if(t.tag===19)tx(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=ex(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,Zf(n)),mu(n,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&eu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}mu(n,!0,a,null,c,r);break;case"together":mu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=ex(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),mu(n,!1,l,a,c,r)}return n.child}function nx(t,n,a){var r=n.pendingProps;return Pa(n,n.type,r.value),gn(t,n,r.children,a),n.child}function ha(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Wa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Er(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Qf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Wl(t)))}function JS(t,n,a){switch(n.tag){case 3:O(n,n.stateNode.containerInfo),Pa(n,dn,t.memoizedState.cache),Mr();break;case 27:case 5:it(n);break;case 4:O(n,n.stateNode.containerInfo);break;case 10:Pa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Mf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Va(n),n.flags|=128,null;r=Er(t,n,a,!1);var l=n.child.childLanes;return r||(a&l)!==0?$m(t,n,a):(Va(n),t=ha(t,n,a),t!==null?t.sibling:null)}Va(n);break;case 19:if(n.flags&128)return Kf(t,n,a);if(l=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Er(t,n,a,!1),r=(a&n.childLanes)!==0),l){if(r)return Kf(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),No(n,Cn.current),r)break;return null;case 22:return n.lanes=0,Wm(t,n,a,n.pendingProps);case 24:Pa(n,dn,t.memoizedState.cache)}return ha(t,n,a)}function ix(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!Qf(t,a)&&(n.flags&128)===0)return pn=!1,JS(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,Se&&(n.flags&1048576)!==0&&O0(n,bo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Cr(n.elementType),n.type=t,typeof t=="function")af(t)?(r=Nr(t,r),n.tag=1,n=Qm(null,n,t,r,a)):(n.tag=0,n=kf(null,n,t,r,a));else{if(t!=null){var l=t.$$typeof;if(l===Y){n.tag=11,n=km(null,n,t,r,a);break t}else if(l===gt){n.tag=14,n=qm(null,n,t,r,a);break t}else if(l===ct){n.tag=10,n.type=t,n=nx(null,n,a);break t}}throw n=Nt(t)||t,Error(s(306,n,""))}}return n;case 0:return kf(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,l=Nr(r,n.pendingProps),Qm(t,n,r,l,a);case 3:t:{if(O(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;l=c.element,gf(t,n),Uo(n,r,null,a);var g=n.memoizedState;if(r=g.cache,Pa(n,dn,r),r!==c.cache&&ff(n,[dn],a,!0),Do(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=Jm(t,n,r,a);break t}else if(r!==l){l=mi(Error(s(424)),n),Eo(l),n=Jm(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Qe=Si(t.firstChild),yn=n,Se=!0,Oa=null,_i=!0,a=W0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Mr(),r===l){n=ha(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return xs(t,n),t===null?(a=Cg(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=og(n.type,n.pendingProps,qt.current,n)):n.memoizedState=Cg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return it(n),t===null&&Se&&(r=n.stateNode=Eg(n.type,n.pendingProps,qt.current),yn=n,_i=!0,l=Qe,Qa(n.type)?(Wd=l,Qe=Si(r.firstChild)):Qe=l),gn(t,n,n.pendingProps.children,a),xs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((l=r=Qe)&&(r=Yy(r,n.type,n.pendingProps,_i),r!==null?(n.stateNode=r,yn=n,Qe=Si(r.firstChild),_i=!1,l=!0):l=!1),l||za(n)),it(n),l=n.type,c=n.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,Bd(l,c)?r=null:g!==null&&Bd(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Tf(t,n,GS,null,null,a),Os._currentValue=l),xs(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&Se&&((t=a=Qe)&&(a=Wy(a,n.pendingProps,_i),a!==null?(n.stateNode=a,yn=n,Qe=null,t=!0):t=!1),t||za(n)),null;case 13:return $m(t,n,a);case 4:return O(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Dr(n,null,r,a):gn(t,n,r,a),n.child;case 11:return km(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,xs(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return nx(t,n,a);case 9:return l=n.type._context,r=n.pendingProps.children,Tr(n),l=An(l),r=r(l),n.flags|=1,gn(t,n,r,a),n.child;case 14:return qm(t,n,n.type,n.pendingProps,a);case 15:return Ym(t,n,n.type,n.pendingProps,a);case 19:return Kf(t,n,a);case 31:return KS(t,n,a);case 22:return Wm(t,n,a,n.pendingProps);case 24:return Tr(n),r=An(dn),t===null?(l=pf(),l===null&&(l=Ke,c=df(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:r,cache:l},xf(n),Pa(n,dn,l)):((t.lanes&a)!==0&&(gf(t,n),Uo(n,null,null,a),Do()),l=t.memoizedState,c=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Pa(n,dn,r)):(r=c.cache,Pa(n,dn,r),r!==l.cache&&ff(n,[dn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&kl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:xs(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function pa(t){t.flags|=4}function Jf(t,n,a,r,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Ng(n,r):Ng(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Bx())t.flags|=8192;else throw wr=Ql,mf}else t.flags&=-16777217}function ax(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Lg(n))if(Bx())t.flags|=8192;else throw wr=Ql,mf}function xu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Al():536870912,t.lanes|=n,ys|=n)}function Io(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function $S(t,n,a){var r=n.pendingProps;switch(of(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ca(dn),E(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(us(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,uf())),Je(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(pa(n),c!==null?(Je(n),ax(n,c)):(Je(n),Jf(n,l,null,r,a))):c?c!==t.memoizedState?(pa(n),Je(n),ax(n,c)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&pa(n),Je(n),Jf(n,l,t,r,a)),null;case 27:if(mt(n),a=qt.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}t=It.current,us(n)?P0(n):(t=Eg(l,r,a),n.stateNode=t,pa(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}if(c=It.current,us(n))P0(n);else{var g=jo(qt.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(l,{is:r.is}):g.createElement(l)}}c[At]=n,c[Ot]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;t:switch(Dn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&pa(n)}}return Je(n),n.subtreeFlags&=-33554433,Jf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=qt.current,us(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,l=yn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[At]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||ig(t.nodeValue,a)),t||za(n,!0)}else t=jo(t).createTextNode(r),t[At]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=us(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[At]=n}else Mr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ii(n),n):(ii(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Je(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=us(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[At]=n}else Mr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),l=!1}else l=uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ii(n),n):(ii(n),null)}return ii(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),xu(n,n.updateQueue),Je(n),null);case 4:return E(),t===null&&Ld(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return ca(n.type),Je(n),null;case 19:if(bf(n),r=n.memoizedState,r===null)return Je(n),null;if(l=(n.flags&128)!==0,c=r.rendering,c===null)if(l)Io(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=eu(t),c!==null){for(n.flags|=128,Io(r,!1),t=c.updateQueue,n.updateQueue=t,xu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)U0(a,t),a=a.sibling;return No(n,Cn.current&1|2),Se&&la(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&H()>Cu&&(n.flags|=128,l=!0,Io(r,!1),n.lanes=4194304)}else{if(!l)if(t=eu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,xu(n,t),Io(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Se)return Je(n),null}else 2*H()-r.renderingStartTime>Cu&&a!==536870912&&(n.flags|=128,l=!0,Io(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=H(),t.sibling=null,c=Cn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?No(n,c):(a=c,$t(Rn,n),$t(Cn,a),On===null&&(On=n)),Se&&la(n,r.treeForkCount),t}return Je(n),null;case 22:case 23:return ii(n),yf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&xu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Qt(Rr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ca(dn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(s(156,n.tag))}function ty(t,n){switch(of(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ca(dn),E(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ii(n),n.alternate===null)throw Error(s(340));Mr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ii(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Mr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return bf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return E(),null;case 10:return ca(n.type),null;case 22:case 23:return ii(n),yf(),t!==null&&Qt(Rr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ca(dn),null;case 25:return null;default:return null}}function rx(t,n){switch(of(n),n.tag){case 3:ca(dn),E();break;case 26:case 27:case 5:mt(n);break;case 4:E();break;case 31:n.memoizedState!==null&&ii(n);break;case 13:ii(n);break;case 19:bf(n);break;case 10:ca(n.type);break;case 22:case 23:ii(n),yf(),t!==null&&Qt(Rr);break;case 24:ca(dn)}}function Bo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&t)===t){r=void 0;var c=a.create,g=a.inst;r=c(),g.destroy=r}a=a.next}while(a!==l)}}catch(b){Xe(n,n.return,b)}}function ka(t,n,a){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var g=r.inst,b=g.destroy;if(b!==void 0){g.destroy=void 0,l=n;var P=a,Z=b;try{Z()}catch(rt){Xe(l,P,rt)}}}r=r.next}while(r!==c)}}catch(rt){Xe(n,n.return,rt)}}function sx(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Z0(n,a)}catch(r){Xe(t,t.return,r)}}}function ox(t,n,a){a.props=Nr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Xe(t,n,r)}}function Hi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=ra(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=pg(c)),r=l.ref;break;case 7:if(t.stateNode===null){var g=new li(t);p(t.child,!1,ky,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Xe(t,n,b)}}function wn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(l){Xe(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Xe(t,n,l)}else a.current=null}function gu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Sg(t.stateNode,n[a])}function lx(t){for(var n=t.return;n!==null&&(td(n)&&Sg(t.stateNode,n.stateNode),!$f(n));)n=n.return}function Fo(t){for(var n=t.return;n!==null&&(td(n)&&qy(t.stateNode,n.stateNode),!$f(n));)n=n.return}function $f(t){return t.tag===5||t.tag===3||t.tag===27}function td(t){return t&&t.tag===7&&t.stateNode!==null}function ed(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(l){Xe(t,t.return,l)}}function nd(t,n,a){try{var r=t.stateNode;Ay(r,t.type,a,n),r[Ot]=n}catch(l){Xe(t,t.return,l)}}function ux(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Qa(t.type)||t.tag===4}function id(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||ux(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ad(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ii)),gu(t,r),xe=!0;else if(l!==4&&(l===27&&(gu(t,r),r=null,Qa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(ad(t,n,a,r),t=t.sibling;t!==null;)ad(t,n,a,r),t=t.sibling}function _u(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),gu(t,r),xe=!0;else if(l!==4&&(l===27&&(gu(t,r),r=null,Qa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(_u(t,n,a,r),t=t.sibling;t!==null;)_u(t,n,a,r),t=t.sibling}function cx(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Dn(n,r,a),n[At]=t,n[Ot]=a}catch(c){Xe(t,t.return,c)}}var vu=!1,ai=null;function fx(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(vu=!0)}var Gi=null;function dx(){var t=Gi;return Gi=null,t}var jn=0;function gs(t,n,a,r,l){return jn=0,hx(t.child,n,a,r,l)}function hx(t,n,a,r,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var b=Gd(g);r.push(b),b.view&&(c=!0)}else c||Gd(g).view&&(c=!0);vu=!0,dg(g,jn===0?n:n+"_"+jn,a),jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||hx(t.child,n,a,r,l)&&(c=!0));t=t.sibling}return c}function Vi(t,n){for(;t!==null;)t.tag===5?hg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Vi(t.child,n)),t=t.sibling}function Su(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Su(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=sa(n.default,n.share),n!=="none"&&(gs(t,a,n,null,!1)||Vi(t.child,!1))}t=t.sibling}}function rd(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,l=ra(r,a),c=sa(r.default,a.paired?r.share:r.enter);c!=="none"?gs(t,l,c,null,!1)?(Su(t),a.paired||n||Ts(t,r.onEnter)):Vi(t.child,!1):Su(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)rd(t,n),t=t.sibling;else Su(t)}function sd(t){if(ai!==null&&ai.size!==0){var n=ai;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var c=sa(a.default,a.share);if(c!=="none"&&(gs(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Ts(t,a.onShare)):Vi(t.child,!1)),n.delete(r),n.size===0)break}}}sd(t)}t=t.sibling}}}function od(t){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode),r=ai!==null?ai.get(a):void 0,l=sa(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(gs(t,a,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ai.delete(a),Ts(t,n.onShare)):Ts(t,n.onExit):Vi(t.child,!1)),ai!==null&&sd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)od(t),t=t.sibling;else ai!==null&&sd(t)}function px(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode);n=sa(n.default,n.update),t.flags&=-5,n!=="none"&&gs(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&px(t);t=t.sibling}}function ld(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Vi(t.child,!1))}ld(t)}t=t.sibling}}function yu(t){if(t.tag===30)t.stateNode.paired=null,Vi(t.child,!1),ld(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yu(t),t=t.sibling;else ld(t)}function mx(t){for(t=t.child;t!==null;)t.tag===30?Vi(t.child,!1):(t.subtreeFlags&33554432)!==0&&mx(t),t=t.sibling}function ud(t,n,a,r,l,c,g){for(var b=!1;n!==null;){if(n.tag===5){var P=n.stateNode;if(c!==null&&jn<c.length){var Z=c[jn],rt=Gd(P);(Z.view||rt.view)&&(b=!0);var pt;if(pt=(t.flags&4)===0)if(rt.clip)pt=!0;else{pt=Z.rect;var q=rt.rect;pt=pt.y!==q.y||pt.x!==q.x||pt.height!==q.height||pt.width!==q.width}pt&&(t.flags|=4),rt.abs?rt=!Z.abs:(Z=Z.rect,rt=rt.rect,rt=Z.height!==rt.height||Z.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&dg(P,jn===0?a:a+"_"+jn,l),b&&(t.flags&4)!==0||(Gi===null&&(Gi=[]),Gi.push(P,jn===0?r:r+"_"+jn,n.memoizedProps)),jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:ud(t,n.child,a,r,l,c,g)&&(b=!0));n=n.sibling}return b}function xx(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,l=ra(a,r),c=sa(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;jn=0,l=ud(r,b,l,l,c,g,!1),(t.flags&4)!==0&&l&&Ts(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&xx(t);t=t.sibling}}var Mn=!1,Fe=!1,Xi=!1,cd=!1,gx=typeof WeakSet=="function"?WeakSet:Set,bn=null,ki=!1,Ho=!1,Mu=!1,fd=!1;function ey(t,n,a){if(t=t.containerInfo,Pd=zs,t=y0(t),Kc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var b=0,P=-1,Z=-1,rt=0,pt=0,q=t,nt=null;e:for(;;){for(var Dt;q!==r||c!==0&&q.nodeType!==3||(P=b+c),q!==g||l!==0&&q.nodeType!==3||(Z=b+l),q.nodeType===3&&(b+=q.nodeValue.length),(Dt=q.firstChild)!==null;)nt=q,q=Dt;for(;;){if(q===t)break e;if(nt===r&&++rt===c&&(P=b),nt===g&&++pt===l&&(Z=b),(Dt=q.nextSibling)!==null)break;q=nt,nt=q.parentNode}q=Dt}r=P===-1||Z===-1?null:{start:P,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(Id={focusedElem:t,selectionRange:r},zs=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&od(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&fx(t),bu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&od(r),bu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&fx(t),bu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,bn=r):(a&&px(t),bu(a))}}ai=null}function bu(t){for(;bn!==null;){var n=bn,a=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){a=void 0,l=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var g=Nr(n.type,l);a=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(b){Xe(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)kd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":kd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ra(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=sa(l.default,l.update),l!=="none"&&gs(r,a,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function _x(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:qi(t,a),r&4&&Bo(5,a);break;case 1:if(qi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Xe(a,a.return,g)}else{var l=Nr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Xe(a,a.return,g)}}r&64&&sx(a),r&512&&Hi(a,a.return);break;case 3:if(qi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Z0(t,n)}catch(g){Xe(a,a.return,g)}}break;case 27:n===null&&r&4&&cx(a);case 26:case 5:qi(t,a),n===null&&r&4&&ed(a),r&512&&Hi(a,a.return);break;case 12:qi(t,a);break;case 31:qi(t,a),r&4&&Mx(t,a);break;case 13:qi(t,a),r&4&&bx(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=hy.bind(null,a),jy(t,a))));break;case 22:if(r=a.memoizedState!==null||Mn,!r){var c=n!==null&&n.memoizedState!==null||Fe;n=Mn,l=Fe,Mn=r,(Fe=c)&&!l?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ci(t,a,r)):qi(t,a),Mn=n,Fe=l}break;case 30:qi(t,a),r&512&&Hi(a,a.return);break;case 7:r&512&&Hi(a,a.return);default:qi(t,a)}}function dd(t,n){for(t=t.child;t!==null;)vx(t,n),t=t.sibling}function vx(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(P){Xe(t,t.return,P)}hd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,xe=!0}catch(P){Xe(t,t.return,P)}break;case 18:try{var b=t.stateNode;n?fg(b,!0):fg(t.stateNode,!1)}catch(P){Xe(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&dd(t,n);break;default:dd(t,n)}}function hd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:vx(a,r);break t;case 22:a.memoizedState===null&&hd(a,r);break t;default:hd(a,r)}}t=t.sibling}}function Sx(t){var n=t.alternate;n!==null&&(t.alternate=null,Sx(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ze(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Zn=!1;function Ai(t,n,a){for(a=a.child;a!==null;)yx(t,n,a),a=a.sibling}function yx(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(De,a)}catch{}switch(a.tag){case 26:Fe||wn(a,n),Ai(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||wn(a,n),Fo(a);var r=en,l=Zn;Qa(a.type)&&(en=a.stateNode,Zn=!1),Ai(t,n,a),Tg(a.stateNode,a.type,a.memoizedProps),en=r,Zn=l;break;case 5:Fe||wn(a,n),Fo(a);case 6:if(a.tag===6&&Fo(a),r=en,l=Zn,en=null,Ai(t,n,a),en=r,Zn=l,en!==null)if(Zn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),xe=!0}catch(c){Xe(a,n,c)}else try{en.removeChild(a.stateNode),xe=!0}catch(c){Xe(a,n,c)}break;case 18:en!==null&&(Zn?(t=en,cg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ps(t)):cg(en,a.stateNode));break;case 4:r=en,l=Zn,en=a.stateNode.containerInfo,Zn=!0,Ai(t,n,a),en=r,Zn=l;break;case 0:case 11:case 14:case 15:ka(2,a,n),Fe||ka(4,a,n),Ai(t,n,a);break;case 1:Fe||(wn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&ox(a,n,r)),Ai(t,n,a);break;case 21:Ai(t,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Ai(t,n,a),Fe=r;break;case 30:wn(a,n),Ai(t,n,a);break;case 7:Fe||wn(a,n),Ai(t,n,a);break;default:Ai(t,n,a)}}function Mx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ps(t)}catch(a){Xe(n,n.return,a)}}}function bx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ps(t)}catch(a){Xe(n,n.return,a)}}function ny(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new gx),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new gx),n;default:throw Error(s(435,t.tag))}}function Eu(t,n){var a=ny(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var l=py.bind(null,t,r);r.then(l,l)}})}function Gn(t,n,a){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],g=t,b=n,P=b;t:for(;P!==null;){switch(P.tag){case 27:if(Qa(P.type)){en=P.stateNode,Zn=!1;break t}break;case 5:en=P.stateNode,Zn=!1;break t;case 3:case 4:en=P.stateNode.containerInfo,Zn=!0;break t}P=P.return}if(en===null)throw Error(s(160));yx(g,b,c),en=null,Zn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ex(n,t,a),n=n.sibling}var Ri=null;function Ex(t,n,a){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Gn(n,t,a),Vn(t),l&4&&(ka(3,t,t.return),Bo(3,t),ka(5,t,t.return));break;case 1:Gn(n,t,a),Vn(t),l&512&&(Fe||r===null||wn(r,r.return)),l&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ri,Gn(n,t,a),Vn(t),l&512&&(Fe||r===null||wn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Mn)t.stateNode=og(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Ue]||r[At]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Dn(r,n,a),r[At]=t,Le(r),n=r;break t;case"link":if(c=Ug("link","href",l).get(n+(a.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(g,1);break e}}r=l.createElement(n),Dn(r,n,a),l.head.appendChild(r);break;case"meta":if(c=Ug("meta","content",l).get(n+(a.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(g,1);break e}}r=l.createElement(n),Dn(r,n,a),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[At]=t,Le(r),n=r}t.stateNode=n}else Mn||Qd(c,t.type,t.stateNode);else t.stateNode=Dg(c,a,t.memoizedProps);else l!==a?(l===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):l.count--,a===null?Mn||Qd(c,t.type,t.stateNode):Dg(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&nd(t,t.memoizedProps,r.memoizedProps);break;case 27:Gn(n,t,a),Vn(t),l&512&&(Fe||r===null||wn(r,r.return)),r!==null&&l&4&&nd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Xi,Xi=!1,Gn(n,t,a),Xi=c,Vn(t),l&512&&(Fe||r===null||wn(r,r.return)),t.flags&32){n=t.stateNode;try{$r(n,""),xe=!0}catch(rt){Xe(t,t.return,rt)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,nd(t,n,r!==null?r.memoizedProps:n)),l&1024&&(cd=!0);break;case 6:if(Gn(n,t,a),Vn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,xe=!0}catch(rt){Xe(t,t.return,rt)}}break;case 3:if(xe=!1,Fu=null,c=Ri,Ri=Zo(n.containerInfo),Gn(n,t,a),Ri=c,Vn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Ps(n.containerInfo)}catch(rt){Xe(t,t.return,rt)}cd&&(cd=!1,Tx(t)),xe=!1;break;case 4:l=Xi,Xi=Mn,r=qp(),c=Ri,Ri=Zo(t.stateNode.containerInfo),Gn(n,t,a),Vn(t),Ri=c,xe&&Ho&&(Mu=!0),xe=r,Xi=l;break;case 12:Gn(n,t,a),Vn(t);break;case 31:Gn(n,t,a),Vn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Eu(t,n)));break;case 13:Gn(n,t,a),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Ru=H()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Eu(t,n)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var b=Mn,P=Fe,Z=Xi;Mn=b||c,Xi=Z||c,Fe=P||g,Gn(n,t,a),Fe=P,Xi=Z,Mn=b,Vn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||g||Mn||Fe||(n=g||Fe,a=Mn,r=Fe,Mn=c||Mn,Fe=n,qa(t,2),Mn=a,Fe=r),!c&&Xi||dd(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Eu(t,a))));break;case 19:Gn(n,t,a),Vn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Eu(t,n)));break;case 30:l&512&&(Fe||r===null||wn(r,r.return)),l=qp(),c=Ho,g=(a&335544064)===a,b=t.memoizedProps,Ho=g&&sa(b.default,b.update)!=="none",Gn(n,t,a),Vn(t),g&&r!==null&&xe&&(t.flags|=4),Ho=c,xe=l;break;case 21:break;case 7:l&512&&(Fe||r===null||wn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Gn(n,t,a),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(ux(r)){a=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(td(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if($f(l))break;l=l.return}var g=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,P=id(t);_u(t,P,b,g);break;case 5:var Z=a.stateNode;a.flags&32&&($r(Z,""),a.flags&=-33);var rt=id(t);_u(t,rt,Z,g);break;case 3:case 4:var pt=a.stateNode.containerInfo,q=id(t);ad(t,q,pt,g);break;default:throw Error(s(161))}}catch(nt){Xe(t,t.return,nt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Tx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Tx(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,zs=!0,n.reset(),zs=!1),t=t.sibling}}function _s(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Ax(n,t),n=n.sibling;else xx(n)}function Ax(t,n){var a=t.alternate;if(a===null)rd(t,!1);else switch(t.tag){case 3:if(fd=ki=!1,dx(),_s(n,t),!ki&&!Mu){if(t=Gi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var l=t[r+1];hg(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),fd=!0}Gi=null;break;case 5:_s(n,t);break;case 4:r=ki,ki=!1,_s(n,t),ki&&(Mu=!0),ki=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?rd(t,!1):_s(n,t));break;case 30:r=ki,l=dx(),ki=!1,_s(n,t),ki&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;n=ra(c,g),g=ra(a.memoizedProps,g);var b=sa(c.default,c.update);b==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,jn=0,n=ud(t,a,n,g,b,c,!0),jn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ts(t,t.memoizedProps.onUpdate),Gi=l):l!==null&&(l.push.apply(l,Gi),Gi=l),ki=(t.flags&32)!==0?!0:r;break;default:_s(n,t)}}function qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)_x(t,n.alternate,n),n=n.sibling}function qa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ka(4,a,a.return),qa(a,r);break;case 1:wn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&ox(a,a.return,l),qa(a,r);break;case 27:(r&2)!==0&&Tg(a.stateNode,a.type,a.memoizedProps);case 5:wn(a,a.return),a.tag!==5&&a.tag!==27||Fo(a),qa(a,r);break;case 6:Fo(a);break;case 26:wn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Fe||l.parentNode.removeChild(l),qa(a,r);break;case 22:a.memoizedState===null&&qa(a,r);break;case 30:wn(a,a.return),qa(a,r);break;case 7:wn(a,a.return);default:qa(a,r)}t=t.sibling}}function Ci(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,l=t,c=n,g=c.flags,b=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ci(l,c,a),Bo(4,c);break;case 1:if(Ci(l,c,a),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(rt){Xe(r,r.return,rt)}if(r=c,l=r.updateQueue,l!==null){var P=r.stateNode;try{var Z=l.shared.hiddenCallbacks;if(Z!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Z.length;l++)j0(Z[l],P)}catch(rt){Xe(r,r.return,rt)}}b&&g&64&&sx(c),Hi(c,c.return);break;case 27:(a&2)!==0&&cx(c);case 5:c.tag!==5&&c.tag!==27||lx(c),Ci(l,c,a),b&&r===null&&g&4&&ed(c),Hi(c,c.return);break;case 6:lx(c);break;case 26:P=c.stateNode,c.memoizedState!==null||P===null||Mn||Qd(Zo(P.ownerDocument),c.type,P),Ci(l,c,a),b&&r===null&&g&4&&ed(c),Hi(c,c.return);break;case 12:Ci(l,c,a);break;case 31:Ci(l,c,a),b&&g&4&&Mx(l,c);break;case 13:Ci(l,c,a),b&&g&4&&bx(l,c);break;case 22:c.memoizedState===null&&Ci(l,c,a),Hi(c,c.return);break;case 30:Ci(l,c,a),Hi(c,c.return);break;case 7:Hi(c,c.return);default:Ci(l,c,a)}n=n.sibling}}function pd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&To(a))}function md(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&To(t))}function vi(t,n,a,r){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Rx(t,n,a,r),n=n.sibling;else l&&mx(n)}function Rx(t,n,a,r){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&yu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,r),c&2048&&Bo(9,n);break;case 1:vi(t,n,a,r);break;case 3:vi(t,n,a,r),l&&fd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&To(c)));break;case 12:if(c&2048){vi(t,n,a,r),c=n.stateNode;try{var g=n.memoizedProps,b=g.id,P=g.onPostCommit;typeof P=="function"&&P(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Z){Xe(n,n.return,Z)}}else vi(t,n,a,r);break;case 31:vi(t,n,a,r);break;case 13:vi(t,n,a,r);break;case 23:break;case 22:g=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&yu(b),g._visibility&2?vi(t,n,a,r):Go(t,n)):(l&&b!==null&&b.memoizedState!==null&&yu(n),g._visibility&2?vi(t,n,a,r):(g._visibility|=2,vs(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&pd(b,n);break;case 24:vi(t,n,a,r),c&2048&&md(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Vi(c.child,!0),Vi(n.child,!0))),vi(t,n,a,r);break;default:vi(t,n,a,r)}}function vs(t,n,a,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,g=n,b=a,P=r,Z=g.flags;switch(g.tag){case 0:case 11:case 15:vs(c,g,b,P,l),Bo(8,g);break;case 23:break;case 22:var rt=g.stateNode;g.memoizedState!==null?rt._visibility&2?vs(c,g,b,P,l):Go(c,g):(rt._visibility|=2,vs(c,g,b,P,l)),l&&Z&2048&&pd(g.alternate,g);break;case 24:vs(c,g,b,P,l),l&&Z&2048&&md(g.alternate,g);break;default:vs(c,g,b,P,l)}n=n.sibling}}function Go(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,l=r.flags;switch(r.tag){case 22:Go(a,r),l&2048&&pd(r.alternate,r);break;case 24:Go(a,r),l&2048&&md(r.alternate,r);break;default:Go(a,r)}n=n.sibling}}var Lr=8192;function Or(t,n,a){if(t.subtreeFlags&Lr)for(t=t.child;t!==null;)Cx(t,n,a),t=t.sibling}function Cx(t,n,a){switch(t.tag){case 26:Or(t,n,a),t.flags&Lr&&(t.memoizedState!==null?lM(a,Ri,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&zg(a,t)));break;case 5:Or(t,n,a),t.flags&Lr&&(t=t.stateNode,(n&335544128)===n&&zg(a,t));break;case 3:case 4:var r=Ri;Ri=Zo(t.stateNode.containerInfo),Or(t,n,a),Ri=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Lr,Lr=16777216,Or(t,n,a),Lr=r):Or(t,n,a));break;case 30:if((t.flags&Lr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ai===null&&(ai=new Map),ai.set(r,l)}Or(t,n,a);break;default:Or(t,n,a)}}function wx(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Vo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,Ux(r,t)}wx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dx(t),t=t.sibling}function Dx(t){switch(t.tag){case 0:case 11:case 15:Vo(t),t.flags&2048&&ka(9,t,t.return);break;case 3:Vo(t);break;case 12:Vo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Tu(t)):Vo(t);break;default:Vo(t)}}function Tu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,Ux(r,t)}wx(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ka(8,n,n.return),Tu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Tu(n));break;default:Tu(n)}t=t.sibling}}function Ux(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:ka(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:To(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=t;bn!==null;){r=bn;var l=r.sibling,c=r.return;if(Sx(r),r===a){bn=null;break t}if(l!==null){l.return=c,bn=l;break t}bn=c}}}var iy={getCacheForType:function(t){var n=An(dn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return An(dn).controller.signal}},ay=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ke=null,Me=null,Ee=0,Ve=0,ri=null,Ya=!1,Ss=!1,xd=!1,ma=0,rn=0,Wa=0,zr=0,Au=0,si=0,ys=0,Xo=null,Kn=null,gd=!1,Ru=0,Nx=0,Cu=1/0,wu=null,ja=null,nn=0,wi=null,Pr=null,Yi=0,_d=0,vd=null,Lx=null,Ms=null,bs=null,Es=null,ko=0,Du=null;function oi(){return(Pe&2)!==0&&Ee!==0?Ee&-Ee:Mt.T!==null?wd():ut()}function Ox(){if(si===0)if((Ee&536870912)===0||Se){var t=pr;pr<<=1,(pr&3932160)===0&&(pr=262144),si=t}else si=536870912;return t=Rn.current,t!==null&&(t.flags|=32),si}function Ts(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=pg(ra(t.memoizedProps,a))),bs===null&&(bs=[]),bs.push(n.bind(null,r))}}function Qn(t,n,a){(t===Ke&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)&&(As(t,0),Za(t,Ee,si,!1)),gr(t,a),((Pe&2)===0||t!==Ke)&&(t===Ke&&((Pe&2)===0&&(zr|=a),rn===4&&Za(t,Ee,si,!1)),Wi(t))}function zx(t,n,a){if((Pe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Pi(t,n),l=r?oy(t,n):yd(t,n,!0),c=r;do{if(l===0){Ss&&!r&&Za(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!ry(a)){l=yd(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var b=t;l=Xo;var P=b.current.memoizedState.isDehydrated;if(P&&(As(b,g).flags|=256),g=yd(b,g,!1),g!==2&&g!==6){if(xd&&!P){b.errorRecoveryDisabledLanes|=c,zr|=c,l=4;break t}c=Kn,Kn=l,c!==null&&(Kn===null?Kn=c:Kn.push.apply(Kn,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){As(t,0),Za(t,n,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Za(r,n,si,!Ya);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=Ru+300-H(),10<l)){if(Za(r,n,si,!Ya),xr(r,0,!0)!==0)break t;Yi=n,r.timeoutHandle=Hd(Px.bind(null,r,a,Kn,wu,gd,n,si,zr,ys,Ya,c,"Throttled",-0,0),l);break t}Px(r,a,Kn,wu,gd,n,si,zr,ys,Ya,c,null,-0,0)}}break}while(!0);Wi(t)}function Px(t,n,a,r,l,c,g,b,P,Z,rt,pt,q,nt){t.timeoutHandle=-1;var Dt=n.subtreeFlags,kt=(c&335544064)===c;if(pt=null,(kt||Dt&8192||(Dt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},ai=null,Cx(n,c,pt),kt&&(Dt=pt,kt=t.containerInfo,kt=(kt.nodeType===9?kt:kt.ownerDocument).__reactViewTransition,kt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=Jo.bind(Dt),kt.finished.then(Dt,Dt))),Dt=(c&62914560)===c?Ru-H():(c&4194048)===c?Nx-H():0,Dt=uM(pt,Dt),Dt!==null)){Yi=c,t.cancelPendingCommit=Dt(kx.bind(null,t,n,c,a,r,l,g,b,P,Z,rt,pt,null,q,nt)),Za(t,c,g,!Z);return}kx(t,n,c,a,r,l,g,b,P,Z,rt,pt)}function ry(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var l=a[r],c=l.getSnapshot;l=l.value;try{if(!ni(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Za(t,n,a,r){n=co(t,n),n&=~Au,n&=~zr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var c=31-Bn(l),g=1<<c;r[c]=-1,l&=~g}a!==0&&Rl(t,a,n)}function Uu(){return(Pe&6)===0?(qo(0),!1):!0}function Sd(){if(Me!==null){if(Ve===0)var t=Me.return;else t=Me,ua=br=null,Cf(t),ds=null,Co=0,t=Me;for(;t!==null;)rx(t.alternate,t),t=t.return;Me=null}}function As(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,wy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Yi=0,Sd(),Ke=t,Me=a=oa(t.current,null),Ee=n,Ve=0,ri=null,Ya=!1,Ss=Pi(t,n),xd=!1,ys=si=Au=zr=Wa=rn=0,Kn=Xo=null,gd=!1,ma=co(t,n),Fl(),a}function Ix(t,n){he=null,Mt.H=cu,n===fs||n===Kl?(n=k0(),Ve=3):n===mf?(n=k0(),Ve=4):Ve=n===Xf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,Me===null&&(rn=1,fu(t,mi(n,t.current)))}function Bx(){var t=Rn.current;return t===null?!0:(Ee&4194048)===Ee?On===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===On:!1}function Fx(){var t=Mt.H;return Mt.H=cu,t===null?cu:t}function Hx(){var t=Mt.A;return Mt.A=iy,t}function Nu(){rn=4,Ya||(Ee&4194048)!==Ee&&Rn.current!==null||(Ss=!0),(Wa&134217727)===0&&(zr&134217727)===0||Ke===null||Za(Ke,Ee,si,!1)}function yd(t,n,a){var r=Pe;Pe|=2;var l=Fx(),c=Hx();(Ke!==t||Ee!==n)&&(wu=null,As(t,n)),n=!1;var g=rn;t:do try{if(Ve!==0&&Me!==null){var b=Me,P=ri;switch(Ve){case 8:Sd(),g=6;break t;case 3:case 2:case 9:case 6:Rn.current===null&&(n=!0);var Z=Ve;if(Ve=0,ri=null,Rs(t,b,P,Z),a&&Ss){g=0;break t}break;default:Z=Ve,Ve=0,ri=null,Rs(t,b,P,Z)}}sy(),g=rn;break}catch(rt){Ix(t,rt)}while(!0);return n&&t.shellSuspendCounter++,ua=br=null,Pe=r,Mt.H=l,Mt.A=c,Me===null&&(Ke=null,Ee=0,Fl()),g}function sy(){for(;Me!==null;)Gx(Me)}function oy(t,n){var a=Pe;Pe|=2;var r=Fx(),l=Hx();Ke!==t||Ee!==n?(wu=null,Cu=H()+500,As(t,n)):Ss=Pi(t,n);t:do try{if(Ve!==0&&Me!==null){n=Me;var c=ri;e:switch(Ve){case 1:Ve=0,ri=null,Rs(t,n,c,1);break;case 2:case 9:if(V0(c)){Ve=0,ri=null,Vx(n);break}n=function(){Ve!==2&&Ve!==9||Ke!==t||(Ve=7),Wi(t)},c.then(n,n);break t;case 3:Ve=7;break t;case 4:Ve=5;break t;case 7:V0(c)?(Ve=0,ri=null,Vx(n)):(Ve=0,ri=null,Rs(t,n,c,7));break;case 5:var g=null;switch(Me.tag){case 26:g=Me.memoizedState;case 5:case 27:var b=Me;if(g?Lg(g):b.stateNode.complete){Ve=0,ri=null;var P=b.sibling;if(P!==null)Me=P;else{var Z=b.return;Z!==null?(Me=Z,Lu(Z)):Me=null}break e}}Ve=0,ri=null,Rs(t,n,c,5);break;case 6:Ve=0,ri=null,Rs(t,n,c,6);break;case 8:Sd(),rn=6;break t;default:throw Error(s(462))}}ly();break}catch(rt){Ix(t,rt)}while(!0);return ua=br=null,Mt.H=r,Mt.A=l,Pe=a,Me!==null?0:(Ke=null,Ee=0,Fl(),rn)}function ly(){for(;Me!==null&&!Bt();)Gx(Me)}function Gx(t){var n=ix(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Lu(t):Me=n}function Vx(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Km(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=Km(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:Cf(n);var r=n;r===yn&&(Se?(ql(r),r.tag===5&&r.stateNode!=null&&(Qe=r.stateNode)):(ql(r),Se=!0));default:rx(a,n),n=Me=U0(n,ma),n=ix(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?Lu(t):Me=n}function Rs(t,n,a,r){ua=br=null,Cf(n),ds=null,Co=0;var l=n.return;try{if(ZS(t,l,n,a,Ee)){rn=1,fu(t,mi(a,t.current)),Me=null;return}}catch(c){if(l!==null)throw Me=l,c;rn=1,fu(t,mi(a,t.current)),Me=null;return}n.flags&32768?(Se||r===1?t=!0:Ss||(Ee&536870912)!==0?t=!1:(Ya=t=!0,(r===2||r===9||r===3||r===6)&&(r=Rn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Xx(n,t)):Lu(n)}function Lu(t){var n=t;do{if((n.flags&32768)!==0){Xx(n,Ya);return}t=n.return;var a=$S(n.alternate,n,ma);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);rn===0&&(rn=5)}function Xx(t,n){do{var a=ty(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);rn=6,Me=null}function kx(t,n,a,r,l,c,g,b,P,Z,rt,pt){t.cancelPendingCommit=null;do Ou();while(nn!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ke&&(Me=Ke=null,Ee=0),Pr=n,wi=t,Yi=a,vd=l,Lx=r,uy(t,n,a,g,b,P,pt)}}function uy(t,n,a,r,l,c,g){var b=n.lanes|n.childLanes;if(_d=b,b|=ef,Nc(t,a,b,r,l,c),bs=null,(a&335544064)===a?(Es=IS(t),r=10262):(Es=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,my(bt,function(){return Td(),null})):(t.callbackNode=null,t.callbackPriority=0),vu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null,l=Gt.p,Gt.p=2,c=Pe,Pe|=4;try{ey(t,n,a)}finally{Pe=c,Gt.p=l,Mt.T=r}}nn=1,vu?Ms=zy(g,t.containerInfo,Es,Md,bd,fy,Ed,Td,cy):(Md(),bd(),Ed())}function cy(t){if(nn!==0){var n=wi.onRecoverableError;n(t,{componentStack:null})}}function fy(){nn===3&&(nn=0,Ax(Pr,wi),nn=4)}function Md(){if(nn===1){nn=0;var t=wi,n=Pr,a=Yi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null;var l=Gt.p;Gt.p=2;var c=Pe;Pe|=4;try{Ho=Mu=!1,Ex(n,t,a),a=Id;var g=y0(t.containerInfo),b=a.focusedElem,P=a.selectionRange;if(g!==b&&b&&b.ownerDocument&&S0(b.ownerDocument.documentElement,b)){if(P!==null&&Kc(b)){var Z=P.start,rt=P.end;if(rt===void 0&&(rt=Z),"selectionStart"in b)b.selectionStart=Z,b.selectionEnd=Math.min(rt,b.value.length);else{var pt=b.ownerDocument||document,q=pt&&pt.defaultView||window;if(q.getSelection){var nt=q.getSelection(),Dt=b.textContent.length,kt=Math.min(P.start,Dt),pe=P.end===void 0?kt:Math.min(P.end,Dt);!nt.extend&&kt>pe&&(g=pe,pe=kt,kt=g);var j=v0(b,kt),X=v0(b,pe);if(j&&X&&(nt.rangeCount!==1||nt.anchorNode!==j.node||nt.anchorOffset!==j.offset||nt.focusNode!==X.node||nt.focusOffset!==X.offset)){var tt=pt.createRange();tt.setStart(j.node,j.offset),nt.removeAllRanges(),kt>pe?(nt.addRange(tt),nt.extend(X.node,X.offset)):(tt.setEnd(X.node,X.offset),nt.addRange(tt))}}}}for(pt=[],nt=b;nt=nt.parentNode;)nt.nodeType===1&&pt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<pt.length;b++){var ht=pt[b];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}zs=!!Pd,Id=Pd=null}finally{Pe=c,Gt.p=l,Mt.T=r}}t.current=n,nn=2}}function bd(){if(nn===2){nn=0;var t=wi,n=Pr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Mt.T,Mt.T=null;var r=Gt.p;Gt.p=2;var l=Pe;Pe|=4;try{_x(t,n.alternate,n)}finally{Pe=l,Gt.p=r,Mt.T=a}}nn=3}}function Ed(){if(nn===4||nn===3){nn=0;var t=Ms;Ms=null,se();var n=wi,a=Pr,r=Yi,l=Lx,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?nn=5:(nn=0,Pr=wi=null,qx(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(ja=null),lt(r),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(De,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Mt.T,c=Gt.p,Gt.p=2,Mt.T=null;try{for(var g=n.onRecoverableError,b=0;b<l.length;b++){var P=l[b];g(P.value,{componentStack:P.stack})}}finally{Mt.T=a,Gt.p=c}}if(l=bs,g=Es,Es=null,l!==null&&(bs=null,g===null&&(g=[]),t!==null))for(P=0;P<l.length;P++)a=(0,l[P])(g),a!==void 0&&t.finished.finally(a);(Yi&3)!==0&&Ou(),Wi(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Du?ko++:(ko=0,Du=n):(ko=0,Du=null),qo(0)}}function qx(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,To(n)))}function Ou(){return Ms!==null&&(Ms.skipTransition(),Ms=null),Md(),bd(),Ed(),Td()}function Td(){if(nn!==5)return!1;var t=wi,n=_d;_d=0;var a=lt(Yi),r=Mt.T,l=Gt.p;try{Gt.p=32>a?32:a,Mt.T=null,a=vd,vd=null;var c=wi,g=Yi;if(nn=0,Pr=wi=null,Yi=0,(Pe&6)!==0)throw Error(s(331));var b=Pe;if(Pe|=4,Dx(c.current),Rx(c,c.current,g,a),Pe=b,qo(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(De,c)}catch{}return!0}finally{Gt.p=l,Mt.T=r,qx(t,n)}}function Yx(t,n,a){n=mi(a,n),n=Vf(t.stateNode,n,2),t=Ha(t,n,2),t!==null&&(gr(t,2),Wi(t))}function Xe(t,n,a){if(t.tag===3)Yx(t,t,a);else for(;n!==null;){if(n.tag===3){Yx(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ja===null||!ja.has(r))){t=mi(a,t),a=Vm(2),r=Ha(n,a,2),r!==null&&(Xm(a,r,n,t),gr(r,2),Wi(r));break}}n=n.return}}function Ad(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new ay;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(a)||(xd=!0,l.add(a),t=dy.bind(null,t,n,a),n.then(t,t))}function dy(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ke===t&&(Ee&a)===a&&((rn===4||rn===3&&(Ee&62914560)===Ee&&300>H()-Ru)&&(Pe&2)===0?As(t,0):Au|=a,ys===Ee&&(ys=0)),Wi(t)}function Wx(t,n){n===0&&(n=Al()),t=Sr(t,n),t!==null&&(gr(t,n),Wi(t))}function hy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Wx(t,a)}function py(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Wx(t,a)}function my(t,n){return te(t,n)}var Cs=null,ws=null,Rd=!1,zu=!1,Cd=!1,Ka=0;function Wi(t){t!==ws&&t.next===null&&(ws===null?Cs=ws=t:ws=ws.next=t),zu=!0,Rd||(Rd=!0,gy())}function qo(t,n){if(!Cd&&zu){Cd=!0;do for(var a=!1,r=Cs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var g=r.suspendedLanes,b=r.pingedLanes;c=(1<<31-Bn(42|t)+1)-1,c&=l&~(g&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,Qx(r,c))}else c=Ee,c=xr(r,r===Ke?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Pi(r,c)||(a=!0,Qx(r,c));r=r.next}while(a);Cd=!1}}function xy(){jx()}function jx(){zu=Rd=!1;var t=0;Ka!==0&&Cy()&&(t=Ka);for(var n=H(),a=null,r=Cs;r!==null;){var l=r.next,c=Zx(r,n);c===0?(r.next=null,a===null?Cs=l:a.next=l,l===null&&(ws=a)):(a=r,(t!==0||(c&3)!==0)&&(zu=!0)),r=l}nn!==0&&nn!==5||qo(t),Ka!==0&&(Ka=0)}function Zx(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-Bn(c),b=1<<g,P=l[g];P===-1?((b&a)===0||(b&r)!==0)&&(l[g]=Tl(b,n)):P<=n&&(t.expiredLanes|=b),c&=~b}if(n=Ke,a=Ee,a=xr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Jt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Pi(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Jt(r),lt(a)){case 2:case 8:a=wt;break;case 32:a=bt;break;case 268435456:a=Xt;break;default:a=bt}return r=Kx.bind(null,t),a=te(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Jt(r),t.callbackPriority=2,t.callbackNode=null,2}function Kx(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ou()&&t.callbackNode!==a)return null;var r=Ee;return r=xr(t,t===Ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(zx(t,r,n),Zx(t,H()),t.callbackNode!=null&&t.callbackNode===a?Kx.bind(null,t):null)}function Qx(t,n){if(Ou())return null;zx(t,n,!0)}function gy(){Dy(function(){(Pe&6)!==0?te(Ct,xy):jx()})}function wd(){if(Ka===0){var t=Ar;t===0&&(t=wa,wa<<=1,(wa&261888)===0&&(wa=256)),Ka=t}return Ka}function Jx(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ul(t)}function _y(t,n,a,r,l){if(n==="submit"&&a&&a.stateNode===l){var c=Jx((l[Ot]||null).action),g=r.submitter;g&&(n=(n=g[Ot]||null)?Jx(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var b=new zl("action","action",null,r,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ka!==0){var P=new FormData(l,g);If(a,{pending:!0,data:P,method:l.method,action:c},null,P)}}else typeof c=="function"&&(b.preventDefault(),P=new FormData(l,g),If(a,{pending:!0,data:P,method:l.method,action:c},c,P))},currentTarget:l}]})}}for(var Dd=0;Dd<tf.length;Dd++){var Ud=tf[Dd],vy=Ud.toLowerCase(),Sy=Ud[0].toUpperCase()+Ud.slice(1);Ti(vy,"on"+Sy)}Ti(E0,"onAnimationEnd"),Ti(T0,"onAnimationIteration"),Ti(A0,"onAnimationStart"),Ti("dblclick","onDoubleClick"),Ti("focusin","onFocus"),Ti("focusout","onBlur"),Ti(wS,"onTransitionRun"),Ti(DS,"onTransitionStart"),Ti(US,"onTransitionCancel"),Ti(R0,"onTransitionEnd"),on("onMouseEnter",["mouseout","mouseover"]),on("onMouseLeave",["mouseout","mouseover"]),on("onPointerEnter",["pointerout","pointerover"]),on("onPointerLeave",["pointerout","pointerover"]),ze("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ze("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ze("onBeforeInput",["compositionend","keypress","textInput","paste"]),ze("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ze("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ze("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Yo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),yy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Yo));function $x(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],l=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var g=r.length-1;0<=g;g--){var b=r[g],P=b.instance,Z=b.currentTarget;if(b=b.listener,P!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=Z;try{c(l)}catch(rt){Bl(rt)}l.currentTarget=null,c=P}else for(g=0;g<r.length;g++){if(b=r[g],P=b.instance,Z=b.currentTarget,b=b.listener,P!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=Z;try{c(l)}catch(rt){Bl(rt)}l.currentTarget=null,c=P}}}}function be(t,n){var a=n[ee];a===void 0&&(a=n[ee]=new Set);var r=t+"__bubble";a.has(r)||(tg(n,t,2,!1),a.add(r))}function Nd(t,n,a){var r=0;n&&(r|=4),tg(a,t,r,n)}var Pu="_reactListening"+Math.random().toString(36).slice(2);function Ld(t){if(!t[Pu]){t[Pu]=!0,Ln.forEach(function(a){a!=="selectionchange"&&(yy.has(a)||Nd(a,!1,t),Nd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Pu]||(n[Pu]=!0,Nd("selectionchange",!1,n))}}function tg(t,n,a,r){switch(Xg(n)){case 2:var l=hM;break;case 8:l=pM;break;default:l=$d}a=l.bind(null,n,a,t),l=void 0,!Hc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Od(t,n,a,r,l){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var b=r.stateNode.containerInfo;if(b===l)break;if(g===4)for(g=r.return;g!==null;){var P=g.tag;if((P===3||P===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;b!==null;){if(g=Ce(b),g===null)return;if(P=g.tag,P===5||P===6||P===26||P===27){r=c=g;continue t}b=b.parentNode}}r=r.return}t0(function(){var Z=c,rt=Bc(a),pt=[];t:{var q=C0.get(t);if(q!==void 0){var nt=zl,Dt=t;switch(t){case"keypress":if(Ll(a)===0)break t;case"keydown":case"keyup":nt=rS;break;case"focusin":Dt="focus",nt=kc;break;case"focusout":Dt="blur",nt=kc;break;case"beforeblur":case"afterblur":nt=kc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=i0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=Wv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=cS;break;case E0:case T0:case A0:nt=Kv;break;case R0:nt=dS;break;case"scroll":case"scrollend":nt=qv;break;case"wheel":nt=pS;break;case"copy":case"cut":case"paste":nt=Jv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=r0;break;case"submit":nt=lS;break;case"toggle":case"beforetoggle":nt=xS}var kt=(n&4)!==0,pe=!kt&&(t==="scroll"||t==="scrollend"),j=kt?q!==null?q+"Capture":null:q;kt=[];for(var X=Z,tt;X!==null;){var ht=X;if(tt=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||tt===null||j===null||(ht=po(X,j),ht!=null&&kt.push(Wo(X,ht,tt))),pe)break;X=X.return}0<kt.length&&(q=new nt(q,Dt,null,a,rt),pt.push({event:q,listeners:kt}))}}if((n&7)===0){t:{if(nt=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",nt&&a!==Ic&&(Dt=a.relatedTarget||a.fromElement)&&(Ce(Dt)||Dt[Pt]))break t;(q||nt)&&(Dt=rt.window===rt?rt:(nt=rt.ownerDocument)?nt.defaultView||nt.parentWindow:window,q?(nt=a.relatedTarget||a.toElement,q=Z,nt=nt?Ce(nt):null,nt!==null&&(pe=f(nt),kt=nt.tag,nt!==pe||kt!==5&&kt!==27&&kt!==6)&&(nt=null)):(q=null,nt=Z),q!==nt&&(kt=i0,ht="onMouseLeave",j="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(kt=r0,ht="onPointerLeave",j="onPointerEnter",X="pointer"),pe=q==null?Dt:Ge(q),tt=nt==null?Dt:Ge(nt),Dt=new kt(ht,X+"leave",q,a,rt),Dt.target=pe,Dt.relatedTarget=tt,ht=null,Ce(rt)===Z&&(kt=new kt(j,X+"enter",nt,a,rt),kt.target=tt,kt.relatedTarget=pe,ht=kt),pe=ht,kt=q&&nt?N(q,nt,My):null,q!==null&&eg(pt,Dt,q,kt,!1),nt!==null&&pe!==null&&eg(pt,pe,nt,kt,!0)))}t:{if(q=Z?Ge(Z):window,nt=q.nodeName&&q.nodeName.toLowerCase(),nt==="select"||nt==="input"&&q.type==="file")var Ft=h0;else if(f0(q))if(p0)Ft=AS;else{Ft=ES;var Te=bS}else nt=q.nodeName,!nt||nt.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?Z&&Pc(Z.elementType)&&(Ft=h0):Ft=TS;if(Ft&&(Ft=Ft(t,Z))){d0(pt,Ft,a,rt);break t}Te&&Te(t,q,Z)}switch(Te=Z?Ge(Z):window,t){case"focusin":(f0(Te)||Te.contentEditable==="true")&&(is=Te,Qc=Z,Mo=null);break;case"focusout":Mo=Qc=is=null;break;case"mousedown":Jc=!0;break;case"contextmenu":case"mouseup":case"dragend":Jc=!1,M0(pt,a,rt);break;case"selectionchange":if(CS)break;case"keydown":case"keyup":M0(pt,a,rt)}var jt;if(Yc)t:{switch(t){case"compositionstart":var ne="onCompositionStart";break t;case"compositionend":ne="onCompositionEnd";break t;case"compositionupdate":ne="onCompositionUpdate";break t}ne=void 0}else ns?u0(t,a)&&(ne="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ne="onCompositionStart");ne&&(s0&&a.locale!=="ko"&&(ns||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&ns&&(jt=e0()):(Ua=rt,Gc="value"in Ua?Ua.value:Ua.textContent,ns=!0)),Te=Iu(Z,ne),0<Te.length&&(ne=new a0(ne,t,null,a,rt),pt.push({event:ne,listeners:Te}),jt?ne.data=jt:(jt=c0(a),jt!==null&&(ne.data=jt)))),(jt=_S?vS(t,a):SS(t,a))&&(ne=Iu(Z,"onBeforeInput"),0<ne.length&&(Te=new a0("onBeforeInput","beforeinput",null,a,rt),pt.push({event:Te,listeners:ne}),Te.data=jt)),_y(pt,t,Z,a,rt)}$x(pt,n)})}function Wo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Iu(t,n){for(var a=n+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=po(t,a),l!=null&&r.unshift(Wo(t,l,c)),l=po(t,n),l!=null&&r.push(Wo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function My(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function eg(t,n,a,r,l){for(var c=n._reactName,g=[];a!==null&&a!==r;){var b=a,P=b.alternate,Z=b.stateNode;if(b=b.tag,P!==null&&P===r)break;b!==5&&b!==26&&b!==27||Z===null||(P=Z,l?(Z=po(a,c),Z!=null&&g.unshift(Wo(a,Z,P))):l||(Z=po(a,c),Z!=null&&g.push(Wo(a,Z,P)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var by=/\r\n?/g,Ey=/\u0000|\uFFFD/g;function ng(t){return(typeof t=="string"?t:""+t).replace(by,`
`).replace(Ey,"")}function ig(t,n){return n=ng(n),ng(t)===n}function ke(t,n,a,r,l,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||$r(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&$r(t,""+r);else return;break;case"className":Dl(t,"class",r);break;case"tabIndex":Dl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Dl(t,a,r);break;case"style":Jp(t,r,c);return;case"data":if(n!=="object"){Dl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ul(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",l.name,l,null),ke(t,n,"formEncType",l.formEncType,l,null),ke(t,n,"formMethod",l.formMethod,l,null),ke(t,n,"formTarget",l.formTarget,l,null)):(ke(t,n,"encType",l.encType,l,null),ke(t,n,"method",l.method,l,null),ke(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ul(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ii);return;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Ul(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":be("beforetoggle",t),be("toggle",t),wl(t,"popover",r);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":wl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Xv.get(a)||a,wl(t,a,r);else return}xe=!0}function zd(t,n,a,r,l,c){switch(a){case"style":Jp(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")$r(t,r);else if(typeof r=="number"||typeof r=="bigint")$r(t,""+r);else return;break;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ii);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Da.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Ot]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,l);break t}xe=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):wl(t,a,r)}return}xe=!0}function Dn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var r=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var g=a[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,c,g,a,null)}}l&&ke(t,n,"srcSet",a.srcSet,a,null),r&&ke(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var b=c=g=l=null,P=null,Z=null;for(r in a)if(a.hasOwnProperty(r)){var rt=a[r];if(rt!=null)switch(r){case"name":l=rt;break;case"type":g=rt;break;case"checked":P=rt;break;case"defaultChecked":Z=rt;break;case"value":c=rt;break;case"defaultValue":b=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:ke(t,n,r,rt,a,null)}}jp(t,c,b,P,Z,g,l,!1);return;case"select":be("invalid",t),r=g=c=null;for(l in a)if(a.hasOwnProperty(l)&&(b=a[l],b!=null))switch(l){case"value":c=b;break;case"defaultValue":g=b;break;case"multiple":r=b;default:ke(t,n,l,b,a,null)}n=c,a=g,t.multiple=!!r,n!=null?Jr(t,!!r,n,!1):a!=null&&Jr(t,!!r,a,!0);return;case"textarea":be("invalid",t),c=l=r=null;for(g in a)if(a.hasOwnProperty(g)&&(b=a[g],b!=null))switch(g){case"value":r=b;break;case"defaultValue":l=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:ke(t,n,g,b,a,null)}Kp(t,r,l,c);return;case"option":for(P in a)a.hasOwnProperty(P)&&(r=a[P],r!=null)&&(P==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":ke(t,n,P,r,a,null));return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(r=0;r<Yo.length;r++)be(Yo[r],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(r=a[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,Z,r,a,null)}return;default:if(Pc(n)){for(rt in a)a.hasOwnProperty(rt)&&(r=a[rt],r!==void 0&&zd(t,n,rt,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&ke(t,n,b,r,a,null))}var Ty={};function Ay(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,b=null,P=null,Z=null,rt=null;for(nt in a){var pt=a[nt];if(a.hasOwnProperty(nt)&&pt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":P=pt;default:r.hasOwnProperty(nt)||ke(t,n,nt,null,r,pt)}}for(var q in r){var nt=r[q];if(pt=a[q],r.hasOwnProperty(q)&&(nt!=null||pt!=null))switch(q){case"type":nt!==pt&&(xe=!0),c=nt;break;case"name":nt!==pt&&(xe=!0),l=nt;break;case"checked":nt!==pt&&(xe=!0),Z=nt;break;case"defaultChecked":nt!==pt&&(xe=!0),rt=nt;break;case"value":nt!==pt&&(xe=!0),g=nt;break;case"defaultValue":nt!==pt&&(xe=!0),b=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,n));break;default:nt!==pt&&ke(t,n,q,nt,r,pt)}}Oc(t,g,b,P,Z,rt,c,l);return;case"select":nt=g=b=q=null;for(c in a)if(P=a[c],a.hasOwnProperty(c)&&P!=null)switch(c){case"value":break;case"multiple":nt=P;default:r.hasOwnProperty(c)||ke(t,n,c,null,r,P)}for(l in r)if(c=r[l],P=a[l],r.hasOwnProperty(l)&&(c!=null||P!=null))switch(l){case"value":c!==P&&(xe=!0),q=c;break;case"defaultValue":c!==P&&(xe=!0),b=c;break;case"multiple":c!==P&&(xe=!0),g=c;default:c!==P&&ke(t,n,l,c,r,P)}n=b,a=g,r=nt,q!=null?Jr(t,!!a,q,!1):!!r!=!!a&&(n!=null?Jr(t,!!a,n,!0):Jr(t,!!a,a?[]:"",!1));return;case"textarea":nt=q=null;for(b in a)if(l=a[b],a.hasOwnProperty(b)&&l!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:ke(t,n,b,null,r,l)}for(g in r)if(l=r[g],c=a[g],r.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(xe=!0),q=l;break;case"defaultValue":l!==c&&(xe=!0),nt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&ke(t,n,g,l,r,c)}Zp(t,q,nt);return;case"option":for(var Dt in a)q=a[Dt],a.hasOwnProperty(Dt)&&q!=null&&!r.hasOwnProperty(Dt)&&(Dt==="selected"?t.selected=!1:ke(t,n,Dt,null,r,q));for(P in r)q=r[P],nt=a[P],r.hasOwnProperty(P)&&q!==nt&&(q!=null||nt!=null)&&(P==="selected"?(q!==nt&&(xe=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol"):ke(t,n,P,q,r,nt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var kt in a)q=a[kt],a.hasOwnProperty(kt)&&q!=null&&!r.hasOwnProperty(kt)&&ke(t,n,kt,null,r,q);for(Z in r)if(q=r[Z],nt=a[Z],r.hasOwnProperty(Z)&&q!==nt&&(q!=null||nt!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(s(137,n));break;default:ke(t,n,Z,q,r,nt)}return;default:if(Pc(n)){for(var pe in a)q=a[pe],a.hasOwnProperty(pe)&&q!==void 0&&!r.hasOwnProperty(pe)&&zd(t,n,pe,void 0,r,q);for(rt in r)q=r[rt],nt=a[rt],!r.hasOwnProperty(rt)||q===nt||q===void 0&&nt===void 0||zd(t,n,rt,q,r,nt);return}}for(var j in a)q=a[j],a.hasOwnProperty(j)&&q!=null&&!r.hasOwnProperty(j)&&ke(t,n,j,null,r,q);for(pt in r)q=r[pt],nt=a[pt],!r.hasOwnProperty(pt)||q===nt||q==null&&nt==null||ke(t,n,pt,q,r,nt)}function ag(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ry(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var l=a[r],c=l.transferSize,g=l.initiatorType,b=l.duration;if(c&&b&&ag(g)){for(g=0,b=l.responseEnd,r+=1;r<a.length;r++){var P=a[r],Z=P.startTime;if(Z>b)break;var rt=P.transferSize,pt=P.initiatorType;rt&&ag(pt)&&(P=P.responseEnd,g+=rt*(P<b?1:(b-Z)/(P-Z)))}if(--r,n+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Pd=null,Id=null;function jo(t){return t.nodeType===9?t:t.ownerDocument}function rg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function sg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function og(t,n,a,r){return a=jo(a).createElement(t),a[At]=r,a[Ot]=n,Dn(a,t,n),Le(a),a}function Bd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Fd=null;function Cy(){var t=window.event;return t&&t.type==="popstate"?t===Fd?!1:(Fd=t,!0):(Fd=null,!1)}var Hd=typeof setTimeout=="function"?setTimeout:void 0,wy=typeof clearTimeout=="function"?clearTimeout:void 0,lg=typeof Promise=="function"?Promise:void 0,ug=typeof requestAnimationFrame=="function"?requestAnimationFrame:Hd,Dy=typeof queueMicrotask=="function"?queueMicrotask:typeof lg<"u"?function(t){return lg.resolve(null).then(t).catch(Uy)}:Hd;function Uy(t){setTimeout(function(){throw t})}function Qa(t){return t==="head"}function cg(t,n){var a=n,r=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(l),Ps(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")jd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,jd(a);for(var c=a.firstChild;c;){var g=c.nextSibling,b=c.nodeName;c[Ue]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=g}}else a==="body"&&jd(t.ownerDocument.body);a=l}while(a);Ps(n)}function fg(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function dg(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function hg(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Ny(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Gd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return Ny(n,a,t)}function Ly(t){return t.documentElement.clientHeight}function Oy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function zy(t,n,a,r,l,c,g,b,P){var Z=n.nodeType===9?n:n.ownerDocument;try{var rt=Z.startViewTransition({update:function(){var q=Z.defaultView,nt=q.navigation&&q.navigation.transition,Dt=Z.fonts.status;r();var kt=[];if(Dt==="loaded"&&(Ly(Z),Z.fonts.status==="loading"&&kt.push(Z.fonts.ready)),Dt=kt.length,t!==null)for(var pe=t.suspenseyImages,j=0,X=0;X<pe.length;X++){var tt=pe[X];if(!tt.complete){var ht=tt.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<q.innerHeight&&ht.left<q.innerWidth){if(j+=Og(tt),j>Hu){kt.length=Dt;break}tt=new Promise(Oy.bind(tt)),kt.push(tt)}}}if(0<kt.length)return q=Promise.race([Promise.all(kt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(l,l),(nt?Promise.allSettled([nt.finished,q]):q).then(c,c);if(l(),nt)return nt.finished.then(c,c);c()},types:a});Z.__reactViewTransition=rt;var pt=[];return rt.ready.then(function(){for(var q=Z.documentElement.getAnimations({subtree:!0}),nt=0;nt<q.length;nt++){var Dt=q[nt],kt=Dt.effect,pe=kt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){pt.push(Dt),Dt=kt.getKeyframes();for(var j=pe=void 0,X=!0,tt=0;tt<Dt.length;tt++){var ht=Dt[tt],Ft=ht.width;if(pe===void 0)pe=Ft;else if(pe!==Ft){X=!1;break}if(Ft=ht.height,j===void 0)j=Ft;else if(j!==Ft){X=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}X&&pe!==void 0&&j!==void 0&&(kt.setKeyframes(Dt),X=getComputedStyle(kt.target,kt.pseudoElement),X.width!==pe||X.height!==j)&&(X=Dt[0],X.width=pe,X.height=j,X=Dt[Dt.length-1],X.width=pe,X.height=j,kt.setKeyframes(Dt))}}g()},function(q){Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null);try{typeof q=="object"&&q!==null&&q.name==="InvalidStateError"&&(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null),q!==null&&P(q)}finally{r(),l(),g()}}),rt.finished.finally(function(){for(var q=0;q<pt.length;q++)pt[q].cancel();Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null),b()}),rt}catch{return r(),l(),g(),null}}function Ir(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ir.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ir.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[l])}return r},Ir.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function pg(t){return{name:t,group:new Ir("group",t),imagePair:new Ir("image-pair",t),old:new Ir("old",t),new:new Ir("new",t)}}function li(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}li.prototype.addEventListener=function(t,n,a){var r=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(xg(c,t,n,a)===-1){var g=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(P){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,P):n.handleEvent(P)}),r!==null&&(l=g.removeEventListener.bind(g,t,n,a),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Ds(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:l}),p(this._fragmentFiber.child,!1,Py,t,b,r)}this._eventListeners=c}};function Py(t,n,a,r){return y(t).addEventListener(n,a,r),!1}li.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=xg(r,t,n,a),n!==-1)){var l=r[n];a=l.attachedListener;var c=l.cleanup;l=Ds(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Iy,t,a,l),r.splice(n,1),c!==null&&c()}};function Iy(t,n,a,r){return y(t).removeEventListener(n,a,r),!1}function Ds(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function mg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function xg(t,n,a,r){if(t.length===0)return-1;r=mg(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&mg(c.optionsOrUseCapture)===r)return l}return-1}li.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];r.addEventListener(c.type,c.attachedListener,Ds(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],r.removeEventListener(c.type,c.attachedListener,Ds(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},li.prototype.focus=function(t){p(this._fragmentFiber.child,!0,gg,t,void 0,void 0)};function gg(t,n){return t.tag===6?!1:(t=y(t),Zy(t,n))}li.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,Vd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!gg(n[a],t);a--);};function Vd(t,n){return n.push(t),!1}li.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=y(t),t=jo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,By,t,void 0,void 0))};function By(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}li.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,Fy,t,void 0,void 0)};function Fy(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}li.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,Hy,t,void 0,void 0);for(var a=n=0;a<Di.length;a++){var r=Di[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Di[n++]=r}Di.length=n}};function Hy(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Di=[],Xd=!1;function Gy(t,n,a){Di.push({fragmentInstance:t,observer:n,instance:a}),Xd||(Xd=!0,Ky(function(){Xd=!1;var r=Di;Di=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}li.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Vy,t,void 0,void 0),t};function Vy(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}li.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},li.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,Vd,a,void 0,void 0);var r=y(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=r=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),P=g&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&l===t||P||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xy(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xy(t,n,a,r,l){var c=Ce(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=v(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=N(a,c,I),n===null?n=!1:(p(n,!0,U,c,a),c=S,S=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=N(r,c,I),n===null?n=!1:(p(n,!0,L,c,r),c=S,D=S=null,n=c!==null)),n):!1}function _g(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}li.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,Vd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),_g(t,a);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var l=n[r];l.tag===6?(l=y(l),_g(l,a)):y(l).scrollIntoView(t),r+=a?-1:1}};function ky(t,n){return t=y(t),vg(t,n),!1}function vg(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Sg(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.addEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var g=0,b=0;b<Di.length;b++){var P=Di[b];(P.fragmentInstance!==n||P.observer!==c||P.instance!==t)&&(Di[g++]=P)}Di.length=g,c.observe(t)}),vg(t,n))}function qy(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.removeEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?Gy(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function kd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":kd(a),Ze(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Yy(t,n,a,r){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ue])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Si(t.nextSibling),t===null)break}return null}function Wy(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Si(t.nextSibling),t===null))return null;return t}function yg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Si(t.nextSibling),t===null))return null;return t}function qd(t){return t.data==="$?"||t.data==="$~"}function Yd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function jy(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Wd=null;function Mg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function bg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function Zy(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function Ky(t){ug(function(){ug(function(n){return t(n)})})}function Eg(t,n,a){switch(n=jo(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Tg(t,n,a){for(var r in a){var l=a[r];a.hasOwnProperty(r)&&l!=null&&ke(t,n,r,null,Ty,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ii&&(t.onclick=null),Ze(t)}function jd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ze(t)}var yi=new Map,Ag=new Set;function Zo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var xa=Gt.d;Gt.d={f:Qy,r:Jy,D:$y,C:tM,L:eM,m:nM,X:aM,S:iM,M:rM};function Qy(){var t=xa.f(),n=Uu();return t||n}function Jy(t){var n=Wt(t);n!==null&&n.tag===5&&n.type==="form"?Cm(n):xa.r(t)}var Us=typeof document>"u"?null:document;function Rg(t,n,a){var r=Us;if(r&&typeof n=="string"&&n){var l=hi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Ag.has(l)||(Ag.add(l),t={rel:t,crossOrigin:a,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Dn(n,"link",t),Le(n),r.head.appendChild(n)))}}function $y(t){xa.D(t),Rg("dns-prefetch",t,null)}function tM(t,n){xa.C(t,n),Rg("preconnect",t,n)}function eM(t,n,a){xa.L(t,n,a);var r=Us;if(r&&t&&n){var l='link[rel="preload"][as="'+hi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+hi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+hi(a.imageSizes)+'"]')):l+='[href="'+hi(t)+'"]';var c=l;switch(n){case"style":c=Ns(t);break;case"script":c=Ls(t)}if(!(yi.has(c)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(c,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(Ko(c))||n==="script"&&r.querySelector(Qo(c))))){var g=r.createElement("link");Dn(g,"link",t),n==="style"&&(g[je]=!0,g.onload=g.onerror=function(){na(g)}),Le(g),r.head.appendChild(g)}}}function nM(t,n){xa.m(t,n);var a=Us;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+hi(r)+'"][href="'+hi(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ls(t)}if(!yi.has(c)&&(t=z({rel:"modulepreload",href:t},n),yi.set(c,t),a.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Qo(c)))return}r=a.createElement("link"),Dn(r,"link",t),Le(r),a.head.appendChild(r)}}}function iM(t,n,a){xa.S(t,n,a);var r=Us;if(r&&t){var l=ve(r).hoistableStyles,c=Ns(t);n=n||"default";var g=l.get(c);if(!g){var b={loading:0,preload:null};if(g=r.querySelector(Ko(c)))b.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(c))&&Zd(t,a);var P=g=r.createElement("link");Le(P),Dn(P,"link",t),P._p=new Promise(function(Z,rt){P.onload=Z,P.onerror=rt}),P.addEventListener("load",function(){b.loading|=1}),P.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Bu(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:b},l.set(c,g)}}}function aM(t,n){xa.X(t,n);var a=Us;if(a&&t){var r=ve(a).hoistableScripts,l=Ls(t),c=r.get(l);c||(c=a.querySelector(Qo(l)),c||(t=z({src:t,async:!0},n),(n=yi.get(l))&&Kd(t,n),c=a.createElement("script"),Le(c),Dn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function rM(t,n){xa.M(t,n);var a=Us;if(a&&t){var r=ve(a).hoistableScripts,l=Ls(t),c=r.get(l);c||(c=a.querySelector(Qo(l)),c||(t=z({src:t,async:!0,type:"module"},n),(n=yi.get(l))&&Kd(t,n),c=a.createElement("script"),Le(c),Dn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Cg(t,n,a,r){var l=(l=qt.current)?Zo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ns(a.href),n=ve(l).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ns(a.href);var c=ve(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector(Ko(t)))?c._p||(g.instance=c,g.state.loading=5):(c=yi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,c)),sM(l,t,c,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ls(a),n=ve(l).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ns(t){return'href="'+hi(t)+'"'}function Ko(t){return'link[rel="stylesheet"]['+t+"]"}function wg(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function sM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[je]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[je]=!0,n.onload=n.onerror=na.bind(null,n),Dn(n,"link",a),Le(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Ls(t){return'[src="'+hi(t)+'"]'}function Qo(t){return"script[async]"+t}function Dg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+hi(a.href)+'"]');if(r)return n.instance=r,Le(r),r;var l=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Le(r),Dn(r,"style",l),Bu(r,a.precedence,t),n.instance=r;case"stylesheet":l=Ns(a.href);var c=t.querySelector(Ko(l));if(c)return n.state.loading|=4,n.instance=c,Le(c),c;r=wg(a),(l=yi.get(l))&&Zd(r,l),c=(t.ownerDocument||t).createElement("link"),Le(c);var g=c;return g._p=new Promise(function(b,P){g.onload=b,g.onerror=P}),Dn(c,"link",r),n.state.loading|=4,Bu(c,a.precedence,t),n.instance=c;case"script":return c=Ls(a.src),(l=t.querySelector(Qo(c)))?(n.instance=l,Le(l),l):(r=a,(l=yi.get(c))&&(r=z({},a),Kd(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Le(l),Dn(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Bu(r,a.precedence,t));return n.instance}function Bu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,g=0;g<r.length;g++){var b=r[g];if(b.dataset.precedence===n)c=b;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Zd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Kd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Fu=null;function Ug(t,n,a){if(Fu===null){var r=new Map,l=Fu=new Map;l.set(a,r)}else l=Fu,r=l.get(a),r||(r=new Map,l.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Ue]||c[At]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=t+g;var b=r.get(g);b?b.push(c):r.set(g,[c])}}return r}function Qd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function oM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Ng(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Lg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Og(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function zg(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Og(n),t.suspenseyImages.push(n)),t=cM.bind(t),n.decode().then(t,t))}function lM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Ns(r.href),c=n.querySelector(Ko(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Jo.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Le(c);return}c=n.ownerDocument||n,r=wg(r),(l=yi.get(l))&&Zd(r,l),c=c.createElement("link"),Le(c);var g=c;g._p=new Promise(function(b,P){g.onload=b,g.onerror=P}),Dn(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Jo.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Hu=0;function uM(t,n){return t.stylesheets&&t.count===0&&Vu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Vu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Hu===0&&(Hu=62500*Ry());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Vu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Hu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Pg(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Vu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Jo(){this.count--,Pg(this)}function cM(){this.imgCount--,Pg(this)}var Gu=null;function Vu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Gu=new Map,n.forEach(fM,t),Gu=null,Jo.call(t))}function fM(t,n){if(!(n.state.loading&4)){var a=Gu.get(t);if(a)var r=a.get(null);else{a=new Map,Gu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}l=n.instance,g=l.getAttribute("data-precedence"),c=a.get(g)||r,c===r&&a.set(null,l),a.set(g,l),this.count++,r=Jo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Os={$$typeof:ct,Provider:null,Consumer:null,_currentValue:ie,_currentValue2:ie,_threadCount:0};function dM(t,n,a,r,l,c,g,b,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fo(0),this.hiddenUpdates=fo(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ig(t,n,a,r,l,c,g,b,P,Z,rt,pt){return t=new dM(t,n,a,g,P,Z,rt,pt,b),n=1,c===!0&&(n|=24),c=Wn(3,null,null,n),t.current=c,c.stateNode=t,n=df(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},xf(c),t}function Bg(t){return t?(t=ss,t):ss}function Fg(t,n,a,r,l,c){l=Bg(l),r.context===null?r.context=l:r.pendingContext=l,r=Fa(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Ha(t,r,n),a!==null&&(Qn(a,t,n),wo(a,t,n))}function Hg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Jd(t,n){Hg(t,n),(t=t.alternate)&&Hg(t,n)}function Gg(t){if(t.tag===13||t.tag===31){var n=Sr(t,67108864);n!==null&&Qn(n,t,67108864),Jd(t,67108864)}}function Vg(t){if(t.tag===13||t.tag===31){var n=oi();n=K(n);var a=Sr(t,n);a!==null&&Qn(a,t,n),Jd(t,n)}}var zs=!0;function hM(t,n,a,r){var l=Mt.T;Mt.T=null;var c=Gt.p;try{Gt.p=2,$d(t,n,a,r)}finally{Gt.p=c,Mt.T=l}}function pM(t,n,a,r){var l=Mt.T;Mt.T=null;var c=Gt.p;try{Gt.p=8,$d(t,n,a,r)}finally{Gt.p=c,Mt.T=l}}function $d(t,n,a,r){if(zs){var l=th(r);if(l===null)Od(t,n,r,Xu,a),kg(t,r);else if(xM(l,t,n,a,r))r.stopPropagation();else if(kg(t,r),n&4&&-1<mM.indexOf(t)){for(;l!==null;){var c=Wt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=di(c.pendingLanes);if(g!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;g;){var P=1<<31-Bn(g);b.entanglements[1]|=P,g&=~P}Wi(c),(Pe&6)===0&&(Cu=H()+500,qo(0))}}break;case 31:case 13:b=Sr(c,2),b!==null&&Qn(b,c,2),Uu(),Jd(c,2)}if(c=th(r),c===null&&Od(t,n,r,Xu,a),c===l)break;l=c}l!==null&&r.stopPropagation()}else Od(t,n,r,null,a)}}function th(t){return t=Bc(t),eh(t)}var Xu=null;function eh(t){if(Xu=null,t=Ce(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Xu=t,null}function Xg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Lt()){case Ct:return 2;case wt:return 8;case bt:case _t:return 32;case Xt:return 268435456;default:return 32}default:return 32}}var nh=!1,Ja=null,$a=null,tr=null,$o=new Map,tl=new Map,er=[],mM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function kg(t,n){switch(t){case"focusin":case"focusout":Ja=null;break;case"dragenter":case"dragleave":$a=null;break;case"mouseover":case"mouseout":tr=null;break;case"pointerover":case"pointerout":$o.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":tl.delete(n.pointerId)}}function el(t,n,a,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},n!==null&&(n=Wt(n),n!==null&&Gg(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function xM(t,n,a,r,l){switch(n){case"focusin":return Ja=el(Ja,t,n,a,r,l),!0;case"dragenter":return $a=el($a,t,n,a,r,l),!0;case"mouseover":return tr=el(tr,t,n,a,r,l),!0;case"pointerover":var c=l.pointerId;return $o.set(c,el($o.get(c)||null,t,n,a,r,l)),!0;case"gotpointercapture":return c=l.pointerId,tl.set(c,el(tl.get(c)||null,t,n,a,r,l)),!0}return!1}function qg(t){var n=Ce(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Q(t.priority,function(){Vg(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Q(t.priority,function(){Vg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ku(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=th(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Ic=r,a.target.dispatchEvent(r),Ic=null}else return n=Wt(a),n!==null&&Gg(n),t.blockedOn=a,!1;n.shift()}return!0}function Yg(t,n,a){ku(t)&&a.delete(n)}function gM(){nh=!1,Ja!==null&&ku(Ja)&&(Ja=null),$a!==null&&ku($a)&&($a=null),tr!==null&&ku(tr)&&(tr=null),$o.forEach(Yg),tl.forEach(Yg)}function qu(t,n){t.blockedOn===n&&(t.blockedOn=null,nh||(nh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,gM)))}var Yu=null;function Wg(t){Yu!==t&&(Yu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Yu===t&&(Yu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(eh(r||a)===null)continue;break}var c=Wt(a);c!==null&&(t.splice(n,3),n-=3,If(c,{pending:!0,data:l,method:a.method,action:r},r,l))}}))}function Ps(t){function n(P){return qu(P,t)}Ja!==null&&qu(Ja,t),$a!==null&&qu($a,t),tr!==null&&qu(tr,t),$o.forEach(n),tl.forEach(n);for(var a=0;a<er.length;a++){var r=er[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<er.length&&(a=er[0],a.blockedOn===null);)qg(a),a.blockedOn===null&&er.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var l=a[r],c=a[r+1],g=l[Ot]||null;if(typeof c=="function")g||Wg(a);else if(g){var b=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[Ot]||null)b=g.formAction;else if(eh(l)!==null)continue}else b=g.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),Wg(a)}}}function jg(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function ih(t){this._internalRoot=t}Wu.prototype.render=ih.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=oi();Fg(a,r,t,n,null,null)},Wu.prototype.unmount=ih.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Fg(t.current,2,null,t,null,null),Uu(),n[Pt]=null}};function Wu(t){this._internalRoot=t}Wu.prototype.unstable_scheduleHydration=function(t){if(t){var n=ut();t={blockedOn:null,target:t,priority:n};for(var a=0;a<er.length&&n!==0&&n<er[a].priority;a++);er.splice(a,0,t),a===0&&qg(t)}};var Zg=e.version;if(Zg!=="19.3.1")throw Error(s(527,Zg,"19.3.1"));Gt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var _M={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ju=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ju.isDisabled&&ju.supportsFiber)try{De=ju.inject(_M),tn=ju}catch{}}return nl.createRoot=function(t,n){if(!u(t))throw Error(s(299));var a=!1,r="",l=Bm,c=Fm,g=Hm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Ig(t,1,!1,null,null,a,r,null,l,c,g,jg),t[Pt]=n.current,Ld(t),new ih(n)},nl.hydrateRoot=function(t,n,a){if(!u(t))throw Error(s(299));var r=!1,l="",c=Bm,g=Fm,b=Hm,P=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(P=a.formState)),n=Ig(t,1,!0,n,a??null,r,l,P,c,g,b,jg),n.context=Bg(null),a=n.current,r=oi(),r=K(r),l=Fa(r),l.callback=null,Ha(a,l,r),a=r,n.current.lanes=a,gr(n,a),Wi(n),t[Pt]=n.current,Ld(t),new Wu(n)},nl.version="19.3.1",nl}var i_;function AM(){if(i_)return rh.exports;i_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),rh.exports=TM(),rh.exports}var RM=AM(),uh={exports:{}},il={};var a_;function CM(){if(a_)return il;a_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return il.Fragment=e,il.jsx=i,il.jsxs=i,il}var r_;function wM(){return r_||(r_=1,uh.exports=CM()),uh.exports}var ue=wM();const wp="181",DM=0,s_=1,UM=2,lv=1,uv=2,ba=3,hr=0,$n=1,Zi=2,Aa=0,$s=1,o_=2,l_=3,u_=4,NM=5,Yr=100,LM=101,OM=102,zM=103,PM=104,IM=200,BM=201,FM=202,HM=203,Fh=204,Hh=205,GM=206,VM=207,XM=208,kM=209,qM=210,YM=211,WM=212,jM=213,ZM=214,Gh=0,Vh=1,Xh=2,eo=3,kh=4,qh=5,Yh=6,Wh=7,cv=0,KM=1,QM=2,fr=0,JM=1,$M=2,t1=3,fv=4,e1=5,n1=6,i1=7,dv=300,no=301,io=302,jh=303,Zh=304,Tc=306,Kh=1e3,Ea=1001,Qh=1002,fi=1003,a1=1004,Zu=1005,Ei=1006,ch=1007,jr=1008,$i=1009,hv=1010,pv=1011,hl=1012,Dp=1013,Kr=1014,Ta=1015,so=1016,Up=1017,Np=1018,pl=1020,mv=35902,xv=35899,gv=1021,_v=1022,zi=1023,ml=1026,xl=1027,vv=1028,Lp=1029,Op=1030,zp=1031,Pp=1033,mc=33776,xc=33777,gc=33778,_c=33779,Jh=35840,$h=35841,tp=35842,ep=35843,np=36196,ip=37492,ap=37496,rp=37808,sp=37809,op=37810,lp=37811,up=37812,cp=37813,fp=37814,dp=37815,hp=37816,pp=37817,mp=37818,xp=37819,gp=37820,_p=37821,vp=36492,Sp=36494,yp=36495,Mp=36283,bp=36284,Ep=36285,Tp=36286,r1=3200,s1=3201,Sv=0,o1=1,ur="",Jn="srgb",ao="srgb-linear",Sc="linear",Ye="srgb",Is=7680,c_=519,l1=512,u1=513,c1=514,yv=515,f1=516,d1=517,h1=518,p1=519,f_=35044,d_="300 es",Ki=2e3,yc=2001;function Mv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Mc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function m1(){const o=Mc("canvas");return o.style.display="block",o}const h_={};function p_(...o){const e="THREE."+o.shift();console.log(e,...o)}function de(...o){const e="THREE."+o.shift();console.warn(e,...o)}function un(...o){const e="THREE."+o.shift();console.error(e,...o)}function gl(...o){const e=o.join(" ");e in h_||(h_[e]=!0,de(...o))}function x1(o,e,i){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}class oo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const u=s[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,e);e.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let m_=1234567;const cl=Math.PI/180,_l=180/Math.PI;function lo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(zn[o&255]+zn[o>>8&255]+zn[o>>16&255]+zn[o>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[i&63|128]+zn[i>>8&255]+"-"+zn[i>>16&255]+zn[i>>24&255]+zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]).toLowerCase()}function Ae(o,e,i){return Math.max(e,Math.min(i,o))}function Ip(o,e){return(o%e+e)%e}function g1(o,e,i,s,u){return s+(o-e)*(u-s)/(i-e)}function _1(o,e,i){return o!==e?(i-o)/(e-o):0}function fl(o,e,i){return(1-i)*o+i*e}function v1(o,e,i,s){return fl(o,e,1-Math.exp(-i*s))}function S1(o,e=1){return e-Math.abs(Ip(o,e*2)-e)}function y1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function M1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function b1(o,e){return o+Math.floor(Math.random()*(e-o+1))}function E1(o,e){return o+Math.random()*(e-o)}function T1(o){return o*(.5-Math.random())}function A1(o){o!==void 0&&(m_=o);let e=m_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R1(o){return o*cl}function C1(o){return o*_l}function w1(o){return(o&o-1)===0&&o!==0}function D1(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function U1(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function N1(o,e,i,s,u){const f=Math.cos,d=Math.sin,h=f(i/2),x=d(i/2),m=f((e+s)/2),_=d((e+s)/2),p=f((e-s)/2),v=d((e-s)/2),M=f((s-e)/2),T=d((s-e)/2);switch(u){case"XYX":o.set(h*_,x*p,x*v,h*m);break;case"YZY":o.set(x*v,h*_,x*p,h*m);break;case"ZXZ":o.set(x*p,x*v,h*_,h*m);break;case"XZX":o.set(h*_,x*T,x*M,h*m);break;case"YXY":o.set(x*M,h*_,x*T,h*m);break;case"ZYZ":o.set(x*T,x*M,h*_,h*m);break;default:de("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function Js(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Xn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Ap={DEG2RAD:cl,RAD2DEG:_l,generateUUID:lo,clamp:Ae,euclideanModulo:Ip,mapLinear:g1,inverseLerp:_1,lerp:fl,damp:v1,pingpong:S1,smoothstep:y1,smootherstep:M1,randInt:b1,randFloat:E1,randFloatSpread:T1,seededRandom:A1,degToRad:R1,radToDeg:C1,isPowerOfTwo:w1,ceilPowerOfTwo:D1,floorPowerOfTwo:U1,setQuaternionFromProperEuler:N1,normalize:Xn,denormalize:Js};class Re{constructor(e=0,i=0){Re.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6],this.y=u[1]*i+u[4]*s+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ae(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),u=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*u+e.x,this.y=f*u+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vl{constructor(e=0,i=0,s=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=u}static slerpFlat(e,i,s,u,f,d,h){let x=s[u+0],m=s[u+1],_=s[u+2],p=s[u+3],v=f[d+0],M=f[d+1],T=f[d+2],C=f[d+3];if(h<=0){e[i+0]=x,e[i+1]=m,e[i+2]=_,e[i+3]=p;return}if(h>=1){e[i+0]=v,e[i+1]=M,e[i+2]=T,e[i+3]=C;return}if(p!==C||x!==v||m!==M||_!==T){let y=x*v+m*M+_*T+p*C;y<0&&(v=-v,M=-M,T=-T,C=-C,y=-y);let S=1-h;if(y<.9995){const D=Math.acos(y),U=Math.sin(D);S=Math.sin(S*D)/U,h=Math.sin(h*D)/U,x=x*S+v*h,m=m*S+M*h,_=_*S+T*h,p=p*S+C*h}else{x=x*S+v*h,m=m*S+M*h,_=_*S+T*h,p=p*S+C*h;const D=1/Math.sqrt(x*x+m*m+_*_+p*p);x*=D,m*=D,_*=D,p*=D}}e[i]=x,e[i+1]=m,e[i+2]=_,e[i+3]=p}static multiplyQuaternionsFlat(e,i,s,u,f,d){const h=s[u],x=s[u+1],m=s[u+2],_=s[u+3],p=f[d],v=f[d+1],M=f[d+2],T=f[d+3];return e[i]=h*T+_*p+x*M-m*v,e[i+1]=x*T+_*v+m*p-h*M,e[i+2]=m*T+_*M+h*v-x*p,e[i+3]=_*T-h*p-x*v-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,u){return this._x=e,this._y=i,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,u=e._y,f=e._z,d=e._order,h=Math.cos,x=Math.sin,m=h(s/2),_=h(u/2),p=h(f/2),v=x(s/2),M=x(u/2),T=x(f/2);switch(d){case"XYZ":this._x=v*_*p+m*M*T,this._y=m*M*p-v*_*T,this._z=m*_*T+v*M*p,this._w=m*_*p-v*M*T;break;case"YXZ":this._x=v*_*p+m*M*T,this._y=m*M*p-v*_*T,this._z=m*_*T-v*M*p,this._w=m*_*p+v*M*T;break;case"ZXY":this._x=v*_*p-m*M*T,this._y=m*M*p+v*_*T,this._z=m*_*T+v*M*p,this._w=m*_*p-v*M*T;break;case"ZYX":this._x=v*_*p-m*M*T,this._y=m*M*p+v*_*T,this._z=m*_*T-v*M*p,this._w=m*_*p+v*M*T;break;case"YZX":this._x=v*_*p+m*M*T,this._y=m*M*p+v*_*T,this._z=m*_*T-v*M*p,this._w=m*_*p-v*M*T;break;case"XZY":this._x=v*_*p-m*M*T,this._y=m*M*p-v*_*T,this._z=m*_*T+v*M*p,this._w=m*_*p+v*M*T;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,u=Math.sin(s);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],u=i[4],f=i[8],d=i[1],h=i[5],x=i[9],m=i[2],_=i[6],p=i[10],v=s+h+p;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(_-x)*M,this._y=(f-m)*M,this._z=(d-u)*M}else if(s>h&&s>p){const M=2*Math.sqrt(1+s-h-p);this._w=(_-x)/M,this._x=.25*M,this._y=(u+d)/M,this._z=(f+m)/M}else if(h>p){const M=2*Math.sqrt(1+h-s-p);this._w=(f-m)/M,this._x=(u+d)/M,this._y=.25*M,this._z=(x+_)/M}else{const M=2*Math.sqrt(1+p-s-h);this._w=(d-u)/M,this._x=(f+m)/M,this._y=(x+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ae(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const u=Math.min(1,i/s);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,u=e._y,f=e._z,d=e._w,h=i._x,x=i._y,m=i._z,_=i._w;return this._x=s*_+d*h+u*m-f*x,this._y=u*_+d*x+f*h-s*m,this._z=f*_+d*m+s*x-u*h,this._w=d*_-s*h-u*x-f*m,this._onChangeCallback(),this}slerp(e,i){if(i<=0)return this;if(i>=1)return this.copy(e);let s=e._x,u=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(s=-s,u=-u,f=-f,d=-d,h=-h);let x=1-i;if(h<.9995){const m=Math.acos(h),_=Math.sin(m);x=Math.sin(x*m)/_,i=Math.sin(i*m)/_,this._x=this._x*x+s*i,this._y=this._y*x+u*i,this._z=this._z*x+f*i,this._w=this._w*x+d*i,this._onChangeCallback()}else this._x=this._x*x+s*i,this._y=this._y*x+u*i,this._z=this._z*x+f*i,this._w=this._w*x+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,s=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(x_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(x_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*u,this.y=f[1]*i+f[4]*s+f[7]*u,this.z=f[2]*i+f[5]*s+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=e.elements,d=1/(f[3]*i+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,u=this.z,f=e.x,d=e.y,h=e.z,x=e.w,m=2*(d*u-h*s),_=2*(h*i-f*u),p=2*(f*s-d*i);return this.x=i+x*m+d*p-h*_,this.y=s+x*_+h*m-f*p,this.z=u+x*p+f*_-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*u,this.y=f[1]*i+f[5]*s+f[9]*u,this.z=f[2]*i+f[6]*s+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this.z=Ae(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this.z=Ae(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,u=e.y,f=e.z,d=i.x,h=i.y,x=i.z;return this.x=u*x-f*h,this.y=f*d-s*x,this.z=s*h-u*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return fh.copy(this).projectOnVector(e),this.sub(fh)}reflect(e){return this.sub(fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ae(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,u=this.z-e.z;return i*i+s*s+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const u=Math.sin(i)*e;return this.x=u*Math.sin(s),this.y=Math.cos(i)*e,this.z=u*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fh=new at,x_=new vl;class me{constructor(e,i,s,u,f,d,h,x,m){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,d,h,x,m)}set(e,i,s,u,f,d,h,x,m){const _=this.elements;return _[0]=e,_[1]=u,_[2]=h,_[3]=i,_[4]=f,_[5]=x,_[6]=s,_[7]=d,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,d=s[0],h=s[3],x=s[6],m=s[1],_=s[4],p=s[7],v=s[2],M=s[5],T=s[8],C=u[0],y=u[3],S=u[6],D=u[1],U=u[4],L=u[7],I=u[2],N=u[5],z=u[8];return f[0]=d*C+h*D+x*I,f[3]=d*y+h*U+x*N,f[6]=d*S+h*L+x*z,f[1]=m*C+_*D+p*I,f[4]=m*y+_*U+p*N,f[7]=m*S+_*L+p*z,f[2]=v*C+M*D+T*I,f[5]=v*y+M*U+T*N,f[8]=v*S+M*L+T*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],x=e[6],m=e[7],_=e[8];return i*d*_-i*h*m-s*f*_+s*h*x+u*f*m-u*d*x}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],x=e[6],m=e[7],_=e[8],p=_*d-h*m,v=h*x-_*f,M=m*f-d*x,T=i*p+s*v+u*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=p*C,e[1]=(u*m-_*s)*C,e[2]=(h*s-u*d)*C,e[3]=v*C,e[4]=(_*i-u*x)*C,e[5]=(u*f-h*i)*C,e[6]=M*C,e[7]=(s*x-m*i)*C,e[8]=(d*i-s*f)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,u,f,d,h){const x=Math.cos(f),m=Math.sin(f);return this.set(s*x,s*m,-s*(x*d+m*h)+d+e,-u*m,u*x,-u*(-m*d+x*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(dh.makeScale(e,i)),this}rotate(e){return this.premultiply(dh.makeRotation(-e)),this}translate(e,i){return this.premultiply(dh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<9;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const dh=new me,g_=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),__=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L1(){const o={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Ye&&(u.r=Ra(u.r),u.g=Ra(u.g),u.b=Ra(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Ye&&(u.r=to(u.r),u.g=to(u.g),u.b=to(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===ur?Sc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return gl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return gl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[ao]:{primaries:e,whitePoint:s,transfer:Sc,toXYZ:g_,fromXYZ:__,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:s,transfer:Ye,toXYZ:g_,fromXYZ:__,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),o}const Oe=L1();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function to(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Bs;class O1{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Bs===void 0&&(Bs=Mc("canvas")),Bs.width=e.width,Bs.height=e.height;const u=Bs.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),s=Bs}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Mc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const u=s.getImageData(0,0,e.width,e.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Ra(f[d]/255)*255;return s.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ra(i[s]/255)*255):i[s]=Ra(i[s]);return{data:i,width:e.width,height:e.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let z1=0;class Bp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=lo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(hh(u[d].image)):f.push(hh(u[d]))}else f=hh(u);s.url=f}return i||(e.images[this.uuid]=s),s}}function hh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?O1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}let P1=0;const ph=new at;class In extends oo{constructor(e=In.DEFAULT_IMAGE,i=In.DEFAULT_MAPPING,s=Ea,u=Ea,f=Ei,d=jr,h=zi,x=$i,m=In.DEFAULT_ANISOTROPY,_=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=lo(),this.name="",this.source=new Bp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=x,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){de(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){de(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kh:e.x=e.x-Math.floor(e.x);break;case Ea:e.x=e.x<0?0:1;break;case Qh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kh:e.y=e.y-Math.floor(e.y);break;case Ea:e.y=e.y<0?0:1;break;case Qh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=dv;In.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,s=0,u=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,u){return this.x=e,this.y=i,this.z=s,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*u+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,u,f;const x=e.elements,m=x[0],_=x[4],p=x[8],v=x[1],M=x[5],T=x[9],C=x[2],y=x[6],S=x[10];if(Math.abs(_-v)<.01&&Math.abs(p-C)<.01&&Math.abs(T-y)<.01){if(Math.abs(_+v)<.1&&Math.abs(p+C)<.1&&Math.abs(T+y)<.1&&Math.abs(m+M+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(m+1)/2,L=(M+1)/2,I=(S+1)/2,N=(_+v)/4,z=(p+C)/4,V=(T+y)/4;return U>L&&U>I?U<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(U),u=N/s,f=z/s):L>I?L<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(L),s=N/u,f=V/u):I<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(I),s=z/f,u=V/f),this.set(s,u,f,i),this}let D=Math.sqrt((y-T)*(y-T)+(p-C)*(p-C)+(v-_)*(v-_));return Math.abs(D)<.001&&(D=1),this.x=(y-T)/D,this.y=(p-C)/D,this.z=(v-_)/D,this.w=Math.acos((m+M+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this.z=Ae(this.z,e.z,i.z),this.w=Ae(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this.z=Ae(this.z,e,i),this.w=Ae(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class I1 extends oo{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const u={width:e,height:i,depth:s.depth},f=new In(u);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=s,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new Bp(u)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qr extends I1{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class bv extends In{constructor(e=null,i=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=fi,this.minFilter=fi,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class B1 extends In{constructor(e=null,i=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=fi,this.minFilter=fi,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sl{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ui.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ui.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ui.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ui):Ui.fromBufferAttribute(f,d),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ku.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ku.copy(s.boundingBox)),Ku.applyMatrix4(e.matrixWorld),this.union(Ku)}const u=e.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(al),Qu.subVectors(this.max,al),Fs.subVectors(e.a,al),Hs.subVectors(e.b,al),Gs.subVectors(e.c,al),ir.subVectors(Hs,Fs),ar.subVectors(Gs,Hs),Br.subVectors(Fs,Gs);let i=[0,-ir.z,ir.y,0,-ar.z,ar.y,0,-Br.z,Br.y,ir.z,0,-ir.x,ar.z,0,-ar.x,Br.z,0,-Br.x,-ir.y,ir.x,0,-ar.y,ar.x,0,-Br.y,Br.x,0];return!mh(i,Fs,Hs,Gs,Qu)||(i=[1,0,0,0,1,0,0,0,1],!mh(i,Fs,Hs,Gs,Qu))?!1:(Ju.crossVectors(ir,ar),i=[Ju.x,Ju.y,Ju.z],mh(i,Fs,Hs,Gs,Qu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ga=[new at,new at,new at,new at,new at,new at,new at,new at],Ui=new at,Ku=new Sl,Fs=new at,Hs=new at,Gs=new at,ir=new at,ar=new at,Br=new at,al=new at,Qu=new at,Ju=new at,Fr=new at;function mh(o,e,i,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Fr.fromArray(o,f);const h=u.x*Math.abs(Fr.x)+u.y*Math.abs(Fr.y)+u.z*Math.abs(Fr.z),x=e.dot(Fr),m=i.dot(Fr),_=s.dot(Fr);if(Math.max(-Math.max(x,m,_),Math.min(x,m,_))>h)return!1}return!0}const F1=new Sl,rl=new at,xh=new at;class Fp{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):F1.setFromPoints(e).getCenter(s);let u=0;for(let f=0,d=e.length;f<d;f++)u=Math.max(u,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rl.subVectors(e,this.center);const i=rl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),u=(s-this.radius)*.5;this.center.addScaledVector(rl,u/s),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rl.copy(e.center).add(xh)),this.expandByPoint(rl.copy(e.center).sub(xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _a=new at,gh=new at,$u=new at,rr=new at,_h=new at,tc=new at,vh=new at;class H1{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_a)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=_a.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(_a.copy(this.origin).addScaledVector(this.direction,i),_a.distanceToSquared(e))}distanceSqToSegment(e,i,s,u){gh.copy(e).add(i).multiplyScalar(.5),$u.copy(i).sub(e).normalize(),rr.copy(this.origin).sub(gh);const f=e.distanceTo(i)*.5,d=-this.direction.dot($u),h=rr.dot(this.direction),x=-rr.dot($u),m=rr.lengthSq(),_=Math.abs(1-d*d);let p,v,M,T;if(_>0)if(p=d*x-h,v=d*h-x,T=f*_,p>=0)if(v>=-T)if(v<=T){const C=1/_;p*=C,v*=C,M=p*(p+d*v+2*h)+v*(d*p+v+2*x)+m}else v=f,p=Math.max(0,-(d*v+h)),M=-p*p+v*(v+2*x)+m;else v=-f,p=Math.max(0,-(d*v+h)),M=-p*p+v*(v+2*x)+m;else v<=-T?(p=Math.max(0,-(-d*f+h)),v=p>0?-f:Math.min(Math.max(-f,-x),f),M=-p*p+v*(v+2*x)+m):v<=T?(p=0,v=Math.min(Math.max(-f,-x),f),M=v*(v+2*x)+m):(p=Math.max(0,-(d*f+h)),v=p>0?f:Math.min(Math.max(-f,-x),f),M=-p*p+v*(v+2*x)+m);else v=d>0?-f:f,p=Math.max(0,-(d*v+h)),M=-p*p+v*(v+2*x)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(gh).addScaledVector($u,v),M}intersectSphere(e,i){_a.subVectors(e.center,this.origin);const s=_a.dot(this.direction),u=_a.dot(_a)-s*s,f=e.radius*e.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,x=s+d;return x<0?null:h<0?this.at(x,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,u,f,d,h,x;const m=1/this.direction.x,_=1/this.direction.y,p=1/this.direction.z,v=this.origin;return m>=0?(s=(e.min.x-v.x)*m,u=(e.max.x-v.x)*m):(s=(e.max.x-v.x)*m,u=(e.min.x-v.x)*m),_>=0?(f=(e.min.y-v.y)*_,d=(e.max.y-v.y)*_):(f=(e.max.y-v.y)*_,d=(e.min.y-v.y)*_),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),p>=0?(h=(e.min.z-v.z)*p,x=(e.max.z-v.z)*p):(h=(e.max.z-v.z)*p,x=(e.min.z-v.z)*p),s>x||h>u)||((h>s||s!==s)&&(s=h),(x<u||u!==u)&&(u=x),u<0)?null:this.at(s>=0?s:u,i)}intersectsBox(e){return this.intersectBox(e,_a)!==null}intersectTriangle(e,i,s,u,f){_h.subVectors(i,e),tc.subVectors(s,e),vh.crossVectors(_h,tc);let d=this.direction.dot(vh),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;rr.subVectors(this.origin,e);const x=h*this.direction.dot(tc.crossVectors(rr,tc));if(x<0)return null;const m=h*this.direction.dot(_h.cross(rr));if(m<0||x+m>d)return null;const _=-h*rr.dot(vh);return _<0?null:this.at(_/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cn{constructor(e,i,s,u,f,d,h,x,m,_,p,v,M,T,C,y){cn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,d,h,x,m,_,p,v,M,T,C,y)}set(e,i,s,u,f,d,h,x,m,_,p,v,M,T,C,y){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=u,S[1]=f,S[5]=d,S[9]=h,S[13]=x,S[2]=m,S[6]=_,S[10]=p,S[14]=v,S[3]=M,S[7]=T,S[11]=C,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,u=1/Vs.setFromMatrixColumn(e,0).length(),f=1/Vs.setFromMatrixColumn(e,1).length(),d=1/Vs.setFromMatrixColumn(e,2).length();return i[0]=s[0]*u,i[1]=s[1]*u,i[2]=s[2]*u,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,u=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),x=Math.cos(u),m=Math.sin(u),_=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const v=d*_,M=d*p,T=h*_,C=h*p;i[0]=x*_,i[4]=-x*p,i[8]=m,i[1]=M+T*m,i[5]=v-C*m,i[9]=-h*x,i[2]=C-v*m,i[6]=T+M*m,i[10]=d*x}else if(e.order==="YXZ"){const v=x*_,M=x*p,T=m*_,C=m*p;i[0]=v+C*h,i[4]=T*h-M,i[8]=d*m,i[1]=d*p,i[5]=d*_,i[9]=-h,i[2]=M*h-T,i[6]=C+v*h,i[10]=d*x}else if(e.order==="ZXY"){const v=x*_,M=x*p,T=m*_,C=m*p;i[0]=v-C*h,i[4]=-d*p,i[8]=T+M*h,i[1]=M+T*h,i[5]=d*_,i[9]=C-v*h,i[2]=-d*m,i[6]=h,i[10]=d*x}else if(e.order==="ZYX"){const v=d*_,M=d*p,T=h*_,C=h*p;i[0]=x*_,i[4]=T*m-M,i[8]=v*m+C,i[1]=x*p,i[5]=C*m+v,i[9]=M*m-T,i[2]=-m,i[6]=h*x,i[10]=d*x}else if(e.order==="YZX"){const v=d*x,M=d*m,T=h*x,C=h*m;i[0]=x*_,i[4]=C-v*p,i[8]=T*p+M,i[1]=p,i[5]=d*_,i[9]=-h*_,i[2]=-m*_,i[6]=M*p+T,i[10]=v-C*p}else if(e.order==="XZY"){const v=d*x,M=d*m,T=h*x,C=h*m;i[0]=x*_,i[4]=-p,i[8]=m*_,i[1]=v*p+C,i[5]=d*_,i[9]=M*p-T,i[2]=T*p-M,i[6]=h*_,i[10]=C*p+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G1,e,V1)}lookAt(e,i,s){const u=this.elements;return ui.subVectors(e,i),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),sr.crossVectors(s,ui),sr.lengthSq()===0&&(Math.abs(s.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),sr.crossVectors(s,ui)),sr.normalize(),ec.crossVectors(ui,sr),u[0]=sr.x,u[4]=ec.x,u[8]=ui.x,u[1]=sr.y,u[5]=ec.y,u[9]=ui.y,u[2]=sr.z,u[6]=ec.z,u[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,d=s[0],h=s[4],x=s[8],m=s[12],_=s[1],p=s[5],v=s[9],M=s[13],T=s[2],C=s[6],y=s[10],S=s[14],D=s[3],U=s[7],L=s[11],I=s[15],N=u[0],z=u[4],V=u[8],R=u[12],A=u[1],G=u[5],W=u[9],st=u[13],dt=u[2],ct=u[6],Y=u[10],ot=u[14],J=u[3],gt=u[7],xt=u[11],Ht=u[15];return f[0]=d*N+h*A+x*dt+m*J,f[4]=d*z+h*G+x*ct+m*gt,f[8]=d*V+h*W+x*Y+m*xt,f[12]=d*R+h*st+x*ot+m*Ht,f[1]=_*N+p*A+v*dt+M*J,f[5]=_*z+p*G+v*ct+M*gt,f[9]=_*V+p*W+v*Y+M*xt,f[13]=_*R+p*st+v*ot+M*Ht,f[2]=T*N+C*A+y*dt+S*J,f[6]=T*z+C*G+y*ct+S*gt,f[10]=T*V+C*W+y*Y+S*xt,f[14]=T*R+C*st+y*ot+S*Ht,f[3]=D*N+U*A+L*dt+I*J,f[7]=D*z+U*G+L*ct+I*gt,f[11]=D*V+U*W+L*Y+I*xt,f[15]=D*R+U*st+L*ot+I*Ht,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],u=e[8],f=e[12],d=e[1],h=e[5],x=e[9],m=e[13],_=e[2],p=e[6],v=e[10],M=e[14],T=e[3],C=e[7],y=e[11],S=e[15];return T*(+f*x*p-u*m*p-f*h*v+s*m*v+u*h*M-s*x*M)+C*(+i*x*M-i*m*v+f*d*v-u*d*M+u*m*_-f*x*_)+y*(+i*m*p-i*h*M-f*d*p+s*d*M+f*h*_-s*m*_)+S*(-u*h*_-i*x*p+i*h*v+u*d*p-s*d*v+s*x*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],x=e[6],m=e[7],_=e[8],p=e[9],v=e[10],M=e[11],T=e[12],C=e[13],y=e[14],S=e[15],D=p*y*m-C*v*m+C*x*M-h*y*M-p*x*S+h*v*S,U=T*v*m-_*y*m-T*x*M+d*y*M+_*x*S-d*v*S,L=_*C*m-T*p*m+T*h*M-d*C*M-_*h*S+d*p*S,I=T*p*x-_*C*x-T*h*v+d*C*v+_*h*y-d*p*y,N=i*D+s*U+u*L+f*I;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/N;return e[0]=D*z,e[1]=(C*v*f-p*y*f-C*u*M+s*y*M+p*u*S-s*v*S)*z,e[2]=(h*y*f-C*x*f+C*u*m-s*y*m-h*u*S+s*x*S)*z,e[3]=(p*x*f-h*v*f-p*u*m+s*v*m+h*u*M-s*x*M)*z,e[4]=U*z,e[5]=(_*y*f-T*v*f+T*u*M-i*y*M-_*u*S+i*v*S)*z,e[6]=(T*x*f-d*y*f-T*u*m+i*y*m+d*u*S-i*x*S)*z,e[7]=(d*v*f-_*x*f+_*u*m-i*v*m-d*u*M+i*x*M)*z,e[8]=L*z,e[9]=(T*p*f-_*C*f-T*s*M+i*C*M+_*s*S-i*p*S)*z,e[10]=(d*C*f-T*h*f+T*s*m-i*C*m-d*s*S+i*h*S)*z,e[11]=(_*h*f-d*p*f-_*s*m+i*p*m+d*s*M-i*h*M)*z,e[12]=I*z,e[13]=(_*C*u-T*p*u+T*s*v-i*C*v-_*s*y+i*p*y)*z,e[14]=(T*h*u-d*C*u-T*s*x+i*C*x+d*s*y-i*h*y)*z,e[15]=(d*p*u-_*h*u+_*s*x-i*p*x-d*s*v+i*h*v)*z,this}scale(e){const i=this.elements,s=e.x,u=e.y,f=e.z;return i[0]*=s,i[4]*=u,i[8]*=f,i[1]*=s,i[5]*=u,i[9]*=f,i[2]*=s,i[6]*=u,i[10]*=f,i[3]*=s,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,u))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),u=Math.sin(i),f=1-s,d=e.x,h=e.y,x=e.z,m=f*d,_=f*h;return this.set(m*d+s,m*h-u*x,m*x+u*h,0,m*h+u*x,_*h+s,_*x-u*d,0,m*x-u*h,_*x+u*d,f*x*x+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,u,f,d){return this.set(1,s,f,0,e,1,d,0,i,u,1,0,0,0,0,1),this}compose(e,i,s){const u=this.elements,f=i._x,d=i._y,h=i._z,x=i._w,m=f+f,_=d+d,p=h+h,v=f*m,M=f*_,T=f*p,C=d*_,y=d*p,S=h*p,D=x*m,U=x*_,L=x*p,I=s.x,N=s.y,z=s.z;return u[0]=(1-(C+S))*I,u[1]=(M+L)*I,u[2]=(T-U)*I,u[3]=0,u[4]=(M-L)*N,u[5]=(1-(v+S))*N,u[6]=(y+D)*N,u[7]=0,u[8]=(T+U)*z,u[9]=(y-D)*z,u[10]=(1-(v+C))*z,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,s){const u=this.elements;let f=Vs.set(u[0],u[1],u[2]).length();const d=Vs.set(u[4],u[5],u[6]).length(),h=Vs.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Ni.copy(this);const m=1/f,_=1/d,p=1/h;return Ni.elements[0]*=m,Ni.elements[1]*=m,Ni.elements[2]*=m,Ni.elements[4]*=_,Ni.elements[5]*=_,Ni.elements[6]*=_,Ni.elements[8]*=p,Ni.elements[9]*=p,Ni.elements[10]*=p,i.setFromRotationMatrix(Ni),s.x=f,s.y=d,s.z=h,this}makePerspective(e,i,s,u,f,d,h=Ki,x=!1){const m=this.elements,_=2*f/(i-e),p=2*f/(s-u),v=(i+e)/(i-e),M=(s+u)/(s-u);let T,C;if(x)T=f/(d-f),C=d*f/(d-f);else if(h===Ki)T=-(d+f)/(d-f),C=-2*d*f/(d-f);else if(h===yc)T=-d/(d-f),C=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=p,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=C,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,u,f,d,h=Ki,x=!1){const m=this.elements,_=2/(i-e),p=2/(s-u),v=-(i+e)/(i-e),M=-(s+u)/(s-u);let T,C;if(x)T=1/(d-f),C=d/(d-f);else if(h===Ki)T=-2/(d-f),C=-(d+f)/(d-f);else if(h===yc)T=-1/(d-f),C=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=p,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=T,m[14]=C,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<16;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Vs=new at,Ni=new cn,G1=new at(0,0,0),V1=new at(1,1,1),sr=new at,ec=new at,ui=new at,v_=new cn,S_=new vl;class ta{constructor(e=0,i=0,s=0,u=ta.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,u=this._order){return this._x=e,this._y=i,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const u=e.elements,f=u[0],d=u[4],h=u[8],x=u[1],m=u[5],_=u[9],p=u[2],v=u[6],M=u[10];switch(i){case"XYZ":this._y=Math.asin(Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(x,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(x,f));break;case"ZYX":this._y=Math.asin(-Ae(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(x,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ae(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return v_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(v_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return S_.setFromEuler(this),this.setFromQuaternion(S_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ta.DEFAULT_ORDER="XYZ";class Ev{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let X1=0;const y_=new at,Xs=new vl,va=new cn,nc=new at,sl=new at,k1=new at,q1=new vl,M_=new at(1,0,0),b_=new at(0,1,0),E_=new at(0,0,1),T_={type:"added"},Y1={type:"removed"},ks={type:"childadded",child:null},Sh={type:"childremoved",child:null};class Nn extends oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nn.DEFAULT_UP.clone();const e=new at,i=new ta,s=new vl,u=new at(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new cn},normalMatrix:{value:new me}}),this.matrix=new cn,this.matrixWorld=new cn,this.matrixAutoUpdate=Nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ev,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Xs.setFromAxisAngle(e,i),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,i){return Xs.setFromAxisAngle(e,i),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(M_,e)}rotateY(e){return this.rotateOnAxis(b_,e)}rotateZ(e){return this.rotateOnAxis(E_,e)}translateOnAxis(e,i){return y_.copy(e).applyQuaternion(this.quaternion),this.position.add(y_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(M_,e)}translateY(e){return this.translateOnAxis(b_,e)}translateZ(e){return this.translateOnAxis(E_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(va.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?nc.copy(e):nc.set(e,i,s);const u=this.parent;this.updateWorldMatrix(!0,!1),sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?va.lookAt(sl,nc,this.up):va.lookAt(nc,sl,this.up),this.quaternion.setFromRotationMatrix(va),u&&(va.extractRotation(u.matrixWorld),Xs.setFromRotationMatrix(va),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(un("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(T_),ks.child=e,this.dispatchEvent(ks),ks.child=null):un("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Y1),Sh.child=e,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),va.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),va.multiply(e.parent.matrixWorld)),e.applyMatrix4(va),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(T_),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,e,k1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,q1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,x){return h[x.uuid]===void 0&&(h[x.uuid]=x.toJSON(e)),x.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const x=h.shapes;if(Array.isArray(x))for(let m=0,_=x.length;m<_;m++){const p=x[m];f(e.shapes,p)}else f(e.shapes,x)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let x=0,m=this.material.length;x<m;x++)h.push(f(e.materials,this.material[x]));u.material=h}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const x=this.animations[h];u.animations.push(f(e.animations,x))}}if(i){const h=d(e.geometries),x=d(e.materials),m=d(e.textures),_=d(e.images),p=d(e.shapes),v=d(e.skeletons),M=d(e.animations),T=d(e.nodes);h.length>0&&(s.geometries=h),x.length>0&&(s.materials=x),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),p.length>0&&(s.shapes=p),v.length>0&&(s.skeletons=v),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=u,s;function d(h){const x=[];for(const m in h){const _=h[m];delete _.metadata,x.push(_)}return x}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const u=e.children[s];this.add(u.clone())}return this}}Nn.DEFAULT_UP=new at(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new at,Sa=new at,yh=new at,ya=new at,qs=new at,Ys=new at,A_=new at,Mh=new at,bh=new at,Eh=new at,Th=new sn,Ah=new sn,Rh=new sn;class Oi{constructor(e=new at,i=new at,s=new at){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,u){u.subVectors(s,i),Li.subVectors(e,i),u.cross(Li);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,s,u,f){Li.subVectors(u,i),Sa.subVectors(s,i),yh.subVectors(e,i);const d=Li.dot(Li),h=Li.dot(Sa),x=Li.dot(yh),m=Sa.dot(Sa),_=Sa.dot(yh),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const v=1/p,M=(m*x-h*_)*v,T=(d*_-h*x)*v;return f.set(1-M-T,T,M)}static containsPoint(e,i,s,u){return this.getBarycoord(e,i,s,u,ya)===null?!1:ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(e,i,s,u,f,d,h,x){return this.getBarycoord(e,i,s,u,ya)===null?(x.x=0,x.y=0,"z"in x&&(x.z=0),"w"in x&&(x.w=0),null):(x.setScalar(0),x.addScaledVector(f,ya.x),x.addScaledVector(d,ya.y),x.addScaledVector(h,ya.z),x)}static getInterpolatedAttribute(e,i,s,u,f,d){return Th.setScalar(0),Ah.setScalar(0),Rh.setScalar(0),Th.fromBufferAttribute(e,i),Ah.fromBufferAttribute(e,s),Rh.fromBufferAttribute(e,u),d.setScalar(0),d.addScaledVector(Th,f.x),d.addScaledVector(Ah,f.y),d.addScaledVector(Rh,f.z),d}static isFrontFacing(e,i,s,u){return Li.subVectors(s,i),Sa.subVectors(e,i),Li.cross(Sa).dot(u)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,u){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,s,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Li.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Oi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,u,f){return Oi.getInterpolation(e,this.a,this.b,this.c,i,s,u,f)}containsPoint(e){return Oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,u=this.b,f=this.c;let d,h;qs.subVectors(u,s),Ys.subVectors(f,s),Mh.subVectors(e,s);const x=qs.dot(Mh),m=Ys.dot(Mh);if(x<=0&&m<=0)return i.copy(s);bh.subVectors(e,u);const _=qs.dot(bh),p=Ys.dot(bh);if(_>=0&&p<=_)return i.copy(u);const v=x*p-_*m;if(v<=0&&x>=0&&_<=0)return d=x/(x-_),i.copy(s).addScaledVector(qs,d);Eh.subVectors(e,f);const M=qs.dot(Eh),T=Ys.dot(Eh);if(T>=0&&M<=T)return i.copy(f);const C=M*m-x*T;if(C<=0&&m>=0&&T<=0)return h=m/(m-T),i.copy(s).addScaledVector(Ys,h);const y=_*T-M*p;if(y<=0&&p-_>=0&&M-T>=0)return A_.subVectors(f,u),h=(p-_)/(p-_+(M-T)),i.copy(u).addScaledVector(A_,h);const S=1/(y+C+v);return d=C*S,h=v*S,i.copy(s).addScaledVector(qs,d).addScaledVector(Ys,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Tv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Ch(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class we{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,u=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Oe.colorSpaceToWorking(this,u),this}setHSL(e,i,s,u=Oe.workingColorSpace){if(e=Ip(e,1),i=Ae(i,0,1),s=Ae(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Ch(d,f,e+1/3),this.g=Ch(d,f,e),this.b=Ch(d,f,e-1/3)}return Oe.colorSpaceToWorking(this,u),this}setStyle(e,i=Jn){function s(f){f!==void 0&&parseFloat(f)<1&&de("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:de("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);de("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Jn){const s=Tv[e.toLowerCase()];return s!==void 0?this.setHex(s,i):de("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Oe.workingToColorSpace(Pn.copy(this),e),Math.round(Ae(Pn.r*255,0,255))*65536+Math.round(Ae(Pn.g*255,0,255))*256+Math.round(Ae(Pn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(Pn.copy(this),i);const s=Pn.r,u=Pn.g,f=Pn.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let x,m;const _=(h+d)/2;if(h===d)x=0,m=0;else{const p=d-h;switch(m=_<=.5?p/(d+h):p/(2-d-h),d){case s:x=(u-f)/p+(u<f?6:0);break;case u:x=(f-s)/p+2;break;case f:x=(s-u)/p+4;break}x/=6}return e.h=x,e.s=m,e.l=_,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(Pn.copy(this),i),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Jn){Oe.workingToColorSpace(Pn.copy(this),e);const i=Pn.r,s=Pn.g,u=Pn.b;return e!==Jn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(e,i,s){return this.getHSL(or),this.setHSL(or.h+e,or.s+i,or.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(or),e.getHSL(ic);const s=fl(or.h,ic.h,i),u=fl(or.s,ic.s,i),f=fl(or.l,ic.l,i);return this.setHSL(s,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*u,this.g=f[1]*i+f[4]*s+f[7]*u,this.b=f[2]*i+f[5]*s+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new we;we.NAMES=Tv;let W1=0;class yl extends oo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=$s,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Hh,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=c_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){de(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){de(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(s.blending=this.blending),this.side!==hr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Fh&&(s.blendSrc=this.blendSrc),this.blendDst!==Hh&&(s.blendDst=this.blendDst),this.blendEquation!==Yr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==c_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const x=f[h];delete x.metadata,d.push(x)}return d}if(i){const f=u(e.textures),d=u(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const u=i.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class bc extends yl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=cv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xn=new at,ac=new Re;let j1=0;class Qi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j1++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=f_,this.updateRanges=[],this.gpuType=Ta,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[s+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)ac.fromBufferAttribute(this,i),ac.applyMatrix3(e),this.setXY(i,ac.x,ac.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Js(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Xn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Js(i,this.array)),i}setX(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Js(i,this.array)),i}setY(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Js(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Js(i,this.array)),i}setW(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,u){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array),u=Xn(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this}setXYZW(e,i,s,u,f){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array),u=Xn(u,this.array),f=Xn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==f_&&(e.usage=this.usage),e}}class Av extends Qi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Rv extends Qi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class $e extends Qi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let Z1=0;const Mi=new cn,wh=new Nn,Ws=new at,ci=new Sl,ol=new Sl,En=new at;class ti extends oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mv(e)?Rv:Av)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new me().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,i,s){return Mi.makeTranslation(e,i,s),this.applyMatrix4(Mi),this}scale(e,i,s){return Mi.makeScale(e,i,s),this.applyMatrix4(Mi),this}lookAt(e){return wh.lookAt(e),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let u=0,f=e.length;u<f;u++){const d=e[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new $e(s,3))}else{const s=Math.min(e.length,i.count);for(let u=0;u<s;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,u=i.length;s<u;s++){const f=i[s];ci.setFromBufferAttribute(f),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const s=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];ol.setFromBufferAttribute(h),this.morphTargetsRelative?(En.addVectors(ci.min,ol.min),ci.expandByPoint(En),En.addVectors(ci.max,ol.max),ci.expandByPoint(En)):(ci.expandByPoint(ol.min),ci.expandByPoint(ol.max))}ci.getCenter(s);let u=0;for(let f=0,d=e.count;f<d;f++)En.fromBufferAttribute(e,f),u=Math.max(u,s.distanceToSquared(En));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],x=this.morphTargetsRelative;for(let m=0,_=h.count;m<_;m++)En.fromBufferAttribute(h,m),x&&(Ws.fromBufferAttribute(e,m),En.add(Ws)),u=Math.max(u,s.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&un('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){un("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,u=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qi(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],x=[];for(let V=0;V<s.count;V++)h[V]=new at,x[V]=new at;const m=new at,_=new at,p=new at,v=new Re,M=new Re,T=new Re,C=new at,y=new at;function S(V,R,A){m.fromBufferAttribute(s,V),_.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),v.fromBufferAttribute(f,V),M.fromBufferAttribute(f,R),T.fromBufferAttribute(f,A),_.sub(m),p.sub(m),M.sub(v),T.sub(v);const G=1/(M.x*T.y-T.x*M.y);isFinite(G)&&(C.copy(_).multiplyScalar(T.y).addScaledVector(p,-M.y).multiplyScalar(G),y.copy(p).multiplyScalar(M.x).addScaledVector(_,-T.x).multiplyScalar(G),h[V].add(C),h[R].add(C),h[A].add(C),x[V].add(y),x[R].add(y),x[A].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let V=0,R=D.length;V<R;++V){const A=D[V],G=A.start,W=A.count;for(let st=G,dt=G+W;st<dt;st+=3)S(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const U=new at,L=new at,I=new at,N=new at;function z(V){I.fromBufferAttribute(u,V),N.copy(I);const R=h[V];U.copy(R),U.sub(I.multiplyScalar(I.dot(R))).normalize(),L.crossVectors(N,R);const G=L.dot(x[V])<0?-1:1;d.setXYZW(V,U.x,U.y,U.z,G)}for(let V=0,R=D.length;V<R;++V){const A=D[V],G=A.start,W=A.count;for(let st=G,dt=G+W;st<dt;st+=3)z(e.getX(st+0)),z(e.getX(st+1)),z(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Qi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,M=s.count;v<M;v++)s.setXYZ(v,0,0,0);const u=new at,f=new at,d=new at,h=new at,x=new at,m=new at,_=new at,p=new at;if(e)for(let v=0,M=e.count;v<M;v+=3){const T=e.getX(v+0),C=e.getX(v+1),y=e.getX(v+2);u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,C),d.fromBufferAttribute(i,y),_.subVectors(d,f),p.subVectors(u,f),_.cross(p),h.fromBufferAttribute(s,T),x.fromBufferAttribute(s,C),m.fromBufferAttribute(s,y),h.add(_),x.add(_),m.add(_),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(C,x.x,x.y,x.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let v=0,M=i.count;v<M;v+=3)u.fromBufferAttribute(i,v+0),f.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),_.subVectors(d,f),p.subVectors(u,f),_.cross(p),s.setXYZ(v+0,_.x,_.y,_.z),s.setXYZ(v+1,_.x,_.y,_.z),s.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)En.fromBufferAttribute(e,i),En.normalize(),e.setXYZ(i,En.x,En.y,En.z)}toNonIndexed(){function e(h,x){const m=h.array,_=h.itemSize,p=h.normalized,v=new m.constructor(x.length*_);let M=0,T=0;for(let C=0,y=x.length;C<y;C++){h.isInterleavedBufferAttribute?M=x[C]*h.data.stride+h.offset:M=x[C]*_;for(let S=0;S<_;S++)v[T++]=m[M++]}return new Qi(v,_,p)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ti,s=this.index.array,u=this.attributes;for(const h in u){const x=u[h],m=e(x,s);i.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const x=[],m=f[h];for(let _=0,p=m.length;_<p;_++){const v=m[_],M=e(v,s);x.push(M)}i.morphAttributes[h]=x}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,x=d.length;h<x;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const x=this.parameters;for(const m in x)x[m]!==void 0&&(e[m]=x[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const x in s){const m=s[x];e.data.attributes[x]=m.toJSON(e.data)}const u={};let f=!1;for(const x in this.morphAttributes){const m=this.morphAttributes[x],_=[];for(let p=0,v=m.length;p<v;p++){const M=m[p];_.push(M.toJSON(e.data))}_.length>0&&(u[x]=_,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const u=e.attributes;for(const m in u){const _=u[m];this.setAttribute(m,_.clone(i))}const f=e.morphAttributes;for(const m in f){const _=[],p=f[m];for(let v=0,M=p.length;v<M;v++)_.push(p[v].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,_=d.length;m<_;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const x=e.boundingSphere;return x!==null&&(this.boundingSphere=x.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const R_=new cn,Hr=new H1,rc=new Fp,C_=new at,sc=new at,oc=new at,lc=new at,Dh=new at,uc=new at,w_=new at,cc=new at;class Ie extends Nn{constructor(e=new ti,i=new bc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const u=i[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(u,e);const h=this.morphTargetInfluences;if(f&&h){uc.set(0,0,0);for(let x=0,m=f.length;x<m;x++){const _=h[x],p=f[x];_!==0&&(Dh.fromBufferAttribute(p,e),d?uc.addScaledVector(Dh,_):uc.addScaledVector(Dh.sub(i),_))}i.add(uc)}return i}raycast(e,i){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),rc.copy(s.boundingSphere),rc.applyMatrix4(f),Hr.copy(e.ray).recast(e.near),!(rc.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(rc,C_)===null||Hr.origin.distanceToSquared(C_)>(e.far-e.near)**2))&&(R_.copy(f).invert(),Hr.copy(e.ray).applyMatrix4(R_),!(s.boundingBox!==null&&Hr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Hr)))}_computeIntersections(e,i,s){let u;const f=this.geometry,d=this.material,h=f.index,x=f.attributes.position,m=f.attributes.uv,_=f.attributes.uv1,p=f.attributes.normal,v=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,C=v.length;T<C;T++){const y=v[T],S=d[y.materialIndex],D=Math.max(y.start,M.start),U=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let L=D,I=U;L<I;L+=3){const N=h.getX(L),z=h.getX(L+1),V=h.getX(L+2);u=fc(this,S,e,s,m,_,p,N,z,V),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const T=Math.max(0,M.start),C=Math.min(h.count,M.start+M.count);for(let y=T,S=C;y<S;y+=3){const D=h.getX(y),U=h.getX(y+1),L=h.getX(y+2);u=fc(this,d,e,s,m,_,p,D,U,L),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}else if(x!==void 0)if(Array.isArray(d))for(let T=0,C=v.length;T<C;T++){const y=v[T],S=d[y.materialIndex],D=Math.max(y.start,M.start),U=Math.min(x.count,Math.min(y.start+y.count,M.start+M.count));for(let L=D,I=U;L<I;L+=3){const N=L,z=L+1,V=L+2;u=fc(this,S,e,s,m,_,p,N,z,V),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const T=Math.max(0,M.start),C=Math.min(x.count,M.start+M.count);for(let y=T,S=C;y<S;y+=3){const D=y,U=y+1,L=y+2;u=fc(this,d,e,s,m,_,p,D,U,L),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}}}function K1(o,e,i,s,u,f,d,h){let x;if(e.side===$n?x=s.intersectTriangle(d,f,u,!0,h):x=s.intersectTriangle(u,f,d,e.side===hr,h),x===null)return null;cc.copy(h),cc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(cc);return m<i.near||m>i.far?null:{distance:m,point:cc.clone(),object:o}}function fc(o,e,i,s,u,f,d,h,x,m){o.getVertexPosition(h,sc),o.getVertexPosition(x,oc),o.getVertexPosition(m,lc);const _=K1(o,e,i,s,sc,oc,lc,w_);if(_){const p=new at;Oi.getBarycoord(w_,sc,oc,lc,p),u&&(_.uv=Oi.getInterpolatedAttribute(u,h,x,m,p,new Re)),f&&(_.uv1=Oi.getInterpolatedAttribute(f,h,x,m,p,new Re)),d&&(_.normal=Oi.getInterpolatedAttribute(d,h,x,m,p,new at),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const v={a:h,b:x,c:m,normal:new at,materialIndex:0};Oi.getNormal(sc,oc,lc,v.normal),_.face=v,_.barycoord=p}return _}class dr extends ti{constructor(e=1,i=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const x=[],m=[],_=[],p=[];let v=0,M=0;T("z","y","x",-1,-1,s,i,e,d,f,0),T("z","y","x",1,-1,s,i,-e,d,f,1),T("x","z","y",1,1,e,s,i,u,d,2),T("x","z","y",1,-1,e,s,-i,u,d,3),T("x","y","z",1,-1,e,i,s,u,f,4),T("x","y","z",-1,-1,e,i,-s,u,f,5),this.setIndex(x),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(p,2));function T(C,y,S,D,U,L,I,N,z,V,R){const A=L/z,G=I/V,W=L/2,st=I/2,dt=N/2,ct=z+1,Y=V+1;let ot=0,J=0;const gt=new at;for(let xt=0;xt<Y;xt++){const Ht=xt*G-st;for(let oe=0;oe<ct;oe++){const ye=oe*A-W;gt[C]=ye*D,gt[y]=Ht*U,gt[S]=dt,m.push(gt.x,gt.y,gt.z),gt[C]=0,gt[y]=0,gt[S]=N>0?1:-1,_.push(gt.x,gt.y,gt.z),p.push(oe/z),p.push(1-xt/V),ot+=1}}for(let xt=0;xt<V;xt++)for(let Ht=0;Ht<z;Ht++){const oe=v+Ht+ct*xt,ye=v+Ht+ct*(xt+1),B=v+(Ht+1)+ct*(xt+1),$=v+(Ht+1)+ct*xt;x.push(oe,ye,$),x.push(ye,B,$),J+=6}h.addGroup(M,J,R),M+=J,v+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ro(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const u=o[i][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=u.clone():Array.isArray(u)?e[i][s]=u.slice():e[i][s]=u}}return e}function kn(o){const e={};for(let i=0;i<o.length;i++){const s=ro(o[i]);for(const u in s)e[u]=s[u]}return e}function Q1(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Cv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const J1={clone:ro,merge:kn};var $1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ca extends yl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$1,this.fragmentShader=t3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=Q1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?i.uniforms[u]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[u]={type:"m4",value:d.toArray()}:i.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class wv extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new cn,this.projectionMatrix=new cn,this.projectionMatrixInverse=new cn,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const lr=new at,D_=new Re,U_=new Re;class bi extends wv{constructor(e=50,i=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=_l*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,i){return this.getViewBounds(e,D_,U_),i.subVectors(U_,D_)}setViewOffset(e,i,s,u,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(cl*.5*this.fov)/this.zoom,s=2*i,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const x=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/x,i-=d.offsetY*s/m,u*=d.width/x,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const js=-90,Zs=1;class e3 extends Nn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new bi(js,Zs,e,i);u.layers=this.layers,this.add(u);const f=new bi(js,Zs,e,i);f.layers=this.layers,this.add(f);const d=new bi(js,Zs,e,i);d.layers=this.layers,this.add(d);const h=new bi(js,Zs,e,i);h.layers=this.layers,this.add(h);const x=new bi(js,Zs,e,i);x.layers=this.layers,this.add(x);const m=new bi(js,Zs,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,u,f,d,h,x]=i;for(const m of i)this.remove(m);if(e===Ki)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),x.up.set(0,1,0),x.lookAt(0,0,-1);else if(e===yc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),x.up.set(0,-1,0),x.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,x,m,_]=this.children,p=e.getRenderTarget(),v=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,u),e.render(i,f),e.setRenderTarget(s,1,u),e.render(i,d),e.setRenderTarget(s,2,u),e.render(i,h),e.setRenderTarget(s,3,u),e.render(i,x),e.setRenderTarget(s,4,u),e.render(i,m),s.texture.generateMipmaps=C,e.setRenderTarget(s,5,u),e.render(i,_),e.setRenderTarget(p,v,M),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Dv extends In{constructor(e=[],i=no,s,u,f,d,h,x,m,_){super(e,i,s,u,f,d,h,x,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class n3 extends Qr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},u=[s,s,s,s,s,s];this.texture=new Dv(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new dr(5,5,5),f=new Ca({name:"CubemapFromEquirect",uniforms:ro(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:$n,blending:Aa});f.uniforms.tEquirect.value=i;const d=new Ie(u,f),h=i.minFilter;return i.minFilter===jr&&(i.minFilter=Ei),new e3(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,u=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,u);e.setRenderTarget(f)}}class Zr extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const i3={type:"move"};class Uh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let u=null,f=null,d=null;const h=this._targetRay,x=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const C of e.hand.values()){const y=i.getJointPose(C,s),S=this._getHandJoint(m,C);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const _=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],v=_.position.distanceTo(p.position),M=.02,T=.005;m.inputState.pinching&&v>M+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=M-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else x!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,f.linearVelocity?(x.hasLinearVelocity=!0,x.linearVelocity.copy(f.linearVelocity)):x.hasLinearVelocity=!1,f.angularVelocity?(x.hasAngularVelocity=!0,x.angularVelocity.copy(f.angularVelocity)):x.hasAngularVelocity=!1));h!==null&&(u=i.getPose(e.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(i3)))}return h!==null&&(h.visible=u!==null),x!==null&&(x.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Zr;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class Hp{constructor(e,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=i,this.far=s}clone(){return new Hp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class a3 extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class r3 extends In{constructor(e=null,i=1,s=1,u,f,d,h,x,m=fi,_=fi,p,v){super(null,d,h,x,m,_,u,f,p,v),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nh=new at,s3=new at,o3=new me;class qr{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,u){return this.normal.set(e,i,s),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const u=Nh.subVectors(s,i).cross(s3.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Nh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||o3.getNormalMatrix(e),u=this.coplanarPoint(Nh).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gr=new Fp,l3=new Re(.5,.5),dc=new at;class Gp{constructor(e=new qr,i=new qr,s=new qr,u=new qr,f=new qr,d=new qr){this.planes=[e,i,s,u,f,d]}set(e,i,s,u,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ki,s=!1){const u=this.planes,f=e.elements,d=f[0],h=f[1],x=f[2],m=f[3],_=f[4],p=f[5],v=f[6],M=f[7],T=f[8],C=f[9],y=f[10],S=f[11],D=f[12],U=f[13],L=f[14],I=f[15];if(u[0].setComponents(m-d,M-_,S-T,I-D).normalize(),u[1].setComponents(m+d,M+_,S+T,I+D).normalize(),u[2].setComponents(m+h,M+p,S+C,I+U).normalize(),u[3].setComponents(m-h,M-p,S-C,I-U).normalize(),s)u[4].setComponents(x,v,y,L).normalize(),u[5].setComponents(m-x,M-v,S-y,I-L).normalize();else if(u[4].setComponents(m-x,M-v,S-y,I-L).normalize(),i===Ki)u[5].setComponents(m+x,M+v,S+y,I+L).normalize();else if(i===yc)u[5].setComponents(x,v,y,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);const i=l3.distanceTo(e.center);return Gr.radius=.7071067811865476+i,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){const i=this.planes,s=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const u=i[s];if(dc.x=u.normal.x>0?e.max.x:e.min.x,dc.y=u.normal.y>0?e.max.y:e.min.y,dc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class u3 extends In{constructor(e,i,s,u,f,d,h,x,m){super(e,i,s,u,f,d,h,x,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Uv extends In{constructor(e,i,s=Kr,u,f,d,h=fi,x=fi,m,_=ml,p=1){if(_!==ml&&_!==xl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:i,depth:p};super(v,u,f,d,h,x,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Nv extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class dl extends ti{constructor(e=1,i=1,s=4,u=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:s,radialSegments:u,heightSegments:f},i=Math.max(0,i),s=Math.max(1,Math.floor(s)),u=Math.max(3,Math.floor(u)),f=Math.max(1,Math.floor(f));const d=[],h=[],x=[],m=[],_=i/2,p=Math.PI/2*e,v=i,M=2*p+v,T=s*2+f,C=u+1,y=new at,S=new at;for(let D=0;D<=T;D++){let U=0,L=0,I=0,N=0;if(D<=s){const R=D/s,A=R*Math.PI/2;L=-_-e*Math.cos(A),I=e*Math.sin(A),N=-e*Math.cos(A),U=R*p}else if(D<=s+f){const R=(D-s)/f;L=-_+R*i,I=e,N=0,U=p+R*v}else{const R=(D-s-f)/s,A=R*Math.PI/2;L=_+e*Math.sin(A),I=e*Math.cos(A),N=e*Math.sin(A),U=p+v+R*p}const z=Math.max(0,Math.min(1,U/M));let V=0;D===0?V=.5/u:D===T&&(V=-.5/u);for(let R=0;R<=u;R++){const A=R/u,G=A*Math.PI*2,W=Math.sin(G),st=Math.cos(G);S.x=-I*st,S.y=L,S.z=I*W,h.push(S.x,S.y,S.z),y.set(-I*st,N,I*W),y.normalize(),x.push(y.x,y.y,y.z),m.push(A+V,z)}if(D>0){const R=(D-1)*C;for(let A=0;A<u;A++){const G=R+A,W=R+A+1,st=D*C+A,dt=D*C+A+1;d.push(G,W,st),d.push(W,dt,st)}}}this.setIndex(d),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Vp extends ti{constructor(e=1,i=32,s=0,u=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:u},i=Math.max(3,i);const f=[],d=[],h=[],x=[],m=new at,_=new Re;d.push(0,0,0),h.push(0,0,1),x.push(.5,.5);for(let p=0,v=3;p<=i;p++,v+=3){const M=s+p/i*u;m.x=e*Math.cos(M),m.y=e*Math.sin(M),d.push(m.x,m.y,m.z),h.push(0,0,1),_.x=(d[v]/e+1)/2,_.y=(d[v+1]/e+1)/2,x.push(_.x,_.y)}for(let p=1;p<=i;p++)f.push(p,p+1,0);this.setIndex(f),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ji extends ti{constructor(e=1,i=1,s=1,u=32,f=1,d=!1,h=0,x=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:u,heightSegments:f,openEnded:d,thetaStart:h,thetaLength:x};const m=this;u=Math.floor(u),f=Math.floor(f);const _=[],p=[],v=[],M=[];let T=0;const C=[],y=s/2;let S=0;D(),d===!1&&(e>0&&U(!0),i>0&&U(!1)),this.setIndex(_),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(M,2));function D(){const L=new at,I=new at;let N=0;const z=(i-e)/s;for(let V=0;V<=f;V++){const R=[],A=V/f,G=A*(i-e)+e;for(let W=0;W<=u;W++){const st=W/u,dt=st*x+h,ct=Math.sin(dt),Y=Math.cos(dt);I.x=G*ct,I.y=-A*s+y,I.z=G*Y,p.push(I.x,I.y,I.z),L.set(ct,z,Y).normalize(),v.push(L.x,L.y,L.z),M.push(st,1-A),R.push(T++)}C.push(R)}for(let V=0;V<u;V++)for(let R=0;R<f;R++){const A=C[R][V],G=C[R+1][V],W=C[R+1][V+1],st=C[R][V+1];(e>0||R!==0)&&(_.push(A,G,st),N+=3),(i>0||R!==f-1)&&(_.push(G,W,st),N+=3)}m.addGroup(S,N,0),S+=N}function U(L){const I=T,N=new Re,z=new at;let V=0;const R=L===!0?e:i,A=L===!0?1:-1;for(let W=1;W<=u;W++)p.push(0,y*A,0),v.push(0,A,0),M.push(.5,.5),T++;const G=T;for(let W=0;W<=u;W++){const dt=W/u*x+h,ct=Math.cos(dt),Y=Math.sin(dt);z.x=R*Y,z.y=y*A,z.z=R*ct,p.push(z.x,z.y,z.z),v.push(0,A,0),N.x=ct*.5+.5,N.y=Y*.5*A+.5,M.push(N.x,N.y),T++}for(let W=0;W<u;W++){const st=I+W,dt=G+W;L===!0?_.push(dt,dt+1,st):_.push(dt+1,dt,st),V+=3}m.addGroup(S,V,L===!0?1:2),S+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ac extends Ji{constructor(e=1,i=1,s=32,u=1,f=!1,d=0,h=Math.PI*2){super(0,e,i,s,u,f,d,h),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:u,openEnded:f,thetaStart:d,thetaLength:h}}static fromJSON(e){return new Ac(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rc extends ti{constructor(e=[],i=[],s=1,u=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:u};const f=[],d=[];h(u),m(s),_(),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(f.slice(),3)),this.setAttribute("uv",new $e(d,2)),u===0?this.computeVertexNormals():this.normalizeNormals();function h(D){const U=new at,L=new at,I=new at;for(let N=0;N<i.length;N+=3)M(i[N+0],U),M(i[N+1],L),M(i[N+2],I),x(U,L,I,D)}function x(D,U,L,I){const N=I+1,z=[];for(let V=0;V<=N;V++){z[V]=[];const R=D.clone().lerp(L,V/N),A=U.clone().lerp(L,V/N),G=N-V;for(let W=0;W<=G;W++)W===0&&V===N?z[V][W]=R:z[V][W]=R.clone().lerp(A,W/G)}for(let V=0;V<N;V++)for(let R=0;R<2*(N-V)-1;R++){const A=Math.floor(R/2);R%2===0?(v(z[V][A+1]),v(z[V+1][A]),v(z[V][A])):(v(z[V][A+1]),v(z[V+1][A+1]),v(z[V+1][A]))}}function m(D){const U=new at;for(let L=0;L<f.length;L+=3)U.x=f[L+0],U.y=f[L+1],U.z=f[L+2],U.normalize().multiplyScalar(D),f[L+0]=U.x,f[L+1]=U.y,f[L+2]=U.z}function _(){const D=new at;for(let U=0;U<f.length;U+=3){D.x=f[U+0],D.y=f[U+1],D.z=f[U+2];const L=y(D)/2/Math.PI+.5,I=S(D)/Math.PI+.5;d.push(L,1-I)}T(),p()}function p(){for(let D=0;D<d.length;D+=6){const U=d[D+0],L=d[D+2],I=d[D+4],N=Math.max(U,L,I),z=Math.min(U,L,I);N>.9&&z<.1&&(U<.2&&(d[D+0]+=1),L<.2&&(d[D+2]+=1),I<.2&&(d[D+4]+=1))}}function v(D){f.push(D.x,D.y,D.z)}function M(D,U){const L=D*3;U.x=e[L+0],U.y=e[L+1],U.z=e[L+2]}function T(){const D=new at,U=new at,L=new at,I=new at,N=new Re,z=new Re,V=new Re;for(let R=0,A=0;R<f.length;R+=9,A+=6){D.set(f[R+0],f[R+1],f[R+2]),U.set(f[R+3],f[R+4],f[R+5]),L.set(f[R+6],f[R+7],f[R+8]),N.set(d[A+0],d[A+1]),z.set(d[A+2],d[A+3]),V.set(d[A+4],d[A+5]),I.copy(D).add(U).add(L).divideScalar(3);const G=y(I);C(N,A+0,D,G),C(z,A+2,U,G),C(V,A+4,L,G)}}function C(D,U,L,I){I<0&&D.x===1&&(d[U]=D.x-1),L.x===0&&L.z===0&&(d[U]=I/2/Math.PI+.5)}function y(D){return Math.atan2(D.z,-D.x)}function S(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rc(e.vertices,e.indices,e.radius,e.details)}}class Xp extends Rc{constructor(e=1,i=0){const s=(1+Math.sqrt(5))/2,u=1/s,f=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-u,-s,0,-u,s,0,u,-s,0,u,s,-u,-s,0,-u,s,0,u,-s,0,u,s,0,-s,0,-u,s,0,-u,-s,0,u,s,0,u],d=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(f,d,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Xp(e.radius,e.detail)}}class kp extends Rc{constructor(e=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],u=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,u,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new kp(e.radius,e.detail)}}class Ml extends ti{constructor(e=1,i=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:u};const f=e/2,d=i/2,h=Math.floor(s),x=Math.floor(u),m=h+1,_=x+1,p=e/h,v=i/x,M=[],T=[],C=[],y=[];for(let S=0;S<_;S++){const D=S*v-d;for(let U=0;U<m;U++){const L=U*p-f;T.push(L,-D,0),C.push(0,0,1),y.push(U/h),y.push(1-S/x)}}for(let S=0;S<x;S++)for(let D=0;D<h;D++){const U=D+m*S,L=D+m*(S+1),I=D+1+m*(S+1),N=D+1+m*S;M.push(U,L,N),M.push(L,I,N)}this.setIndex(M),this.setAttribute("position",new $e(T,3)),this.setAttribute("normal",new $e(C,3)),this.setAttribute("uv",new $e(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ml(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ec extends ti{constructor(e=1,i=32,s=16,u=0,f=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:u,phiLength:f,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const x=Math.min(d+h,Math.PI);let m=0;const _=[],p=new at,v=new at,M=[],T=[],C=[],y=[];for(let S=0;S<=s;S++){const D=[],U=S/s;let L=0;S===0&&d===0?L=.5/i:S===s&&x===Math.PI&&(L=-.5/i);for(let I=0;I<=i;I++){const N=I/i;p.x=-e*Math.cos(u+N*f)*Math.sin(d+U*h),p.y=e*Math.cos(d+U*h),p.z=e*Math.sin(u+N*f)*Math.sin(d+U*h),T.push(p.x,p.y,p.z),v.copy(p).normalize(),C.push(v.x,v.y,v.z),y.push(N+L,1-U),D.push(m++)}_.push(D)}for(let S=0;S<s;S++)for(let D=0;D<i;D++){const U=_[S][D+1],L=_[S][D],I=_[S+1][D],N=_[S+1][D+1];(S!==0||d>0)&&M.push(U,L,N),(S!==s-1||x<Math.PI)&&M.push(L,I,N)}this.setIndex(M),this.setAttribute("position",new $e(T,3)),this.setAttribute("normal",new $e(C,3)),this.setAttribute("uv",new $e(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ec(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cc extends ti{constructor(e=1,i=.4,s=12,u=48,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:u,arc:f},s=Math.floor(s),u=Math.floor(u);const d=[],h=[],x=[],m=[],_=new at,p=new at,v=new at;for(let M=0;M<=s;M++)for(let T=0;T<=u;T++){const C=T/u*f,y=M/s*Math.PI*2;p.x=(e+i*Math.cos(y))*Math.cos(C),p.y=(e+i*Math.cos(y))*Math.sin(C),p.z=i*Math.sin(y),h.push(p.x,p.y,p.z),_.x=e*Math.cos(C),_.y=e*Math.sin(C),v.subVectors(p,_).normalize(),x.push(v.x,v.y,v.z),m.push(T/u),m.push(M/s)}for(let M=1;M<=s;M++)for(let T=1;T<=u;T++){const C=(u+1)*M+T-1,y=(u+1)*(M-1)+T-1,S=(u+1)*(M-1)+T,D=(u+1)*M+T;d.push(C,y,D),d.push(y,S,D)}this.setIndex(d),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class qn extends yl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sv,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class c3 extends yl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class f3 extends yl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Lv extends Nn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class d3 extends Lv{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Lh=new cn,N_=new at,L_=new at;class h3{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new cn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gp,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;N_.setFromMatrixPosition(e.matrixWorld),i.position.copy(N_),L_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(L_),i.updateMatrixWorld(),Lh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh,i.coordinateSystem,i.reversedDepth),i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ov extends wv{constructor(e=-1,i=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=u+i,x=u-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=_*this.view.offsetY,x=h-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,x,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class p3 extends h3{constructor(){super(new Ov(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class O_ extends Lv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new p3}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class m3 extends bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class x3{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function z_(o,e,i,s){const u=g3(s);switch(i){case gv:return o*e;case vv:return o*e/u.components*u.byteLength;case Lp:return o*e/u.components*u.byteLength;case Op:return o*e*2/u.components*u.byteLength;case zp:return o*e*2/u.components*u.byteLength;case _v:return o*e*3/u.components*u.byteLength;case zi:return o*e*4/u.components*u.byteLength;case Pp:return o*e*4/u.components*u.byteLength;case mc:case xc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case gc:case _c:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case $h:case ep:return Math.max(o,16)*Math.max(e,8)/4;case Jh:case tp:return Math.max(o,8)*Math.max(e,8)/2;case np:case ip:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case rp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case sp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case op:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case lp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case up:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case cp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case fp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case dp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case hp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case pp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case mp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case xp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case gp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case _p:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case vp:case Sp:case yp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Mp:case bp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Ep:case Tp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function g3(o){switch(o){case $i:case hv:return{byteLength:1,components:1};case hl:case pv:case so:return{byteLength:2,components:1};case Up:case Np:return{byteLength:2,components:4};case Kr:case Dp:case Ta:return{byteLength:4,components:1};case mv:case xv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wp}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wp);function zv(){let o=null,e=!1,i=null,s=null;function u(f,d){i(f,d),s=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function _3(o){const e=new WeakMap;function i(h,x){const m=h.array,_=h.usage,p=m.byteLength,v=o.createBuffer();o.bindBuffer(x,v),o.bufferData(x,m,_),h.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,x,m){const _=x.array,p=x.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,_);else{p.sort((M,T)=>M.start-T.start);let v=0;for(let M=1;M<p.length;M++){const T=p[v],C=p[M];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++v,p[v]=C)}p.length=v+1;for(let M=0,T=p.length;M<T;M++){const C=p[M];o.bufferSubData(m,C.start*_.BYTES_PER_ELEMENT,_,C.start,C.count)}x.clearUpdateRanges()}x.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const x=e.get(h);x&&(o.deleteBuffer(x.buffer),e.delete(h))}function d(h,x){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=e.get(h);(!_||_.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,x));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,x),m.version=h.version}}return{get:u,remove:f,update:d}}var v3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S3=`#ifdef USE_ALPHAHASH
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
#endif`,y3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T3=`#ifdef USE_AOMAP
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
#endif`,A3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R3=`#ifdef USE_BATCHING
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
#endif`,C3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N3=`#ifdef USE_IRIDESCENCE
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
#endif`,L3=`#ifdef USE_BUMPMAP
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
#endif`,O3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V3=`#define PI 3.141592653589793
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
} // validated`,X3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k3=`vec3 transformedNormal = objectNormal;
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
#endif`,q3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z3="gl_FragColor = linearToOutputTexel( gl_FragColor );",K3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q3=`#ifdef USE_ENVMAP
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
#endif`,J3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$3=`#ifdef USE_ENVMAP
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
#endif`,tb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eb=`#ifdef USE_ENVMAP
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
#endif`,nb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ib=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ab=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sb=`#ifdef USE_GRADIENTMAP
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
}`,ob=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cb=`uniform bool receiveShadow;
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
#endif`,fb=`#ifdef USE_ENVMAP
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
#endif`,db=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xb=`PhysicalMaterial material;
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
#endif`,gb=`uniform sampler2D dfgLUT;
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
}`,_b=`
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
#endif`,vb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ab=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cb=`#if defined( USE_POINTS_UV )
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
#endif`,wb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Db=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ub=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ob=`#ifdef USE_MORPHTARGETS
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
#endif`,zb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gb=`#ifdef USE_NORMALMAP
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
#endif`,Vb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$b=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iE=`float getShadowMask() {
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
}`,aE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rE=`#ifdef USE_SKINNING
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
#endif`,sE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oE=`#ifdef USE_SKINNING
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
#endif`,lE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dE=`#ifdef USE_TRANSMISSION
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
#endif`,hE=`#ifdef USE_TRANSMISSION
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
#endif`,pE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _E=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vE=`uniform sampler2D t2D;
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
}`,SE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ME=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EE=`#include <common>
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
}`,TE=`#if DEPTH_PACKING == 3200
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
}`,AE=`#define DISTANCE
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
}`,RE=`#define DISTANCE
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
}`,CE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DE=`uniform float scale;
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
}`,UE=`uniform vec3 diffuse;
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
}`,NE=`#include <common>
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
}`,LE=`uniform vec3 diffuse;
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
}`,OE=`#define LAMBERT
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
}`,zE=`#define LAMBERT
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
}`,PE=`#define MATCAP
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
}`,IE=`#define MATCAP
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
}`,BE=`#define NORMAL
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
}`,FE=`#define NORMAL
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
}`,HE=`#define PHONG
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
}`,GE=`#define PHONG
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
}`,VE=`#define STANDARD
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
}`,XE=`#define STANDARD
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
}`,kE=`#define TOON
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
}`,qE=`#define TOON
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
}`,YE=`uniform float size;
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
}`,WE=`uniform vec3 diffuse;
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
}`,jE=`#include <common>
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
}`,ZE=`uniform vec3 color;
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
}`,KE=`uniform float rotation;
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
}`,QE=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:v3,alphahash_pars_fragment:S3,alphamap_fragment:y3,alphamap_pars_fragment:M3,alphatest_fragment:b3,alphatest_pars_fragment:E3,aomap_fragment:T3,aomap_pars_fragment:A3,batching_pars_vertex:R3,batching_vertex:C3,begin_vertex:w3,beginnormal_vertex:D3,bsdfs:U3,iridescence_fragment:N3,bumpmap_pars_fragment:L3,clipping_planes_fragment:O3,clipping_planes_pars_fragment:z3,clipping_planes_pars_vertex:P3,clipping_planes_vertex:I3,color_fragment:B3,color_pars_fragment:F3,color_pars_vertex:H3,color_vertex:G3,common:V3,cube_uv_reflection_fragment:X3,defaultnormal_vertex:k3,displacementmap_pars_vertex:q3,displacementmap_vertex:Y3,emissivemap_fragment:W3,emissivemap_pars_fragment:j3,colorspace_fragment:Z3,colorspace_pars_fragment:K3,envmap_fragment:Q3,envmap_common_pars_fragment:J3,envmap_pars_fragment:$3,envmap_pars_vertex:tb,envmap_physical_pars_fragment:fb,envmap_vertex:eb,fog_vertex:nb,fog_pars_vertex:ib,fog_fragment:ab,fog_pars_fragment:rb,gradientmap_pars_fragment:sb,lightmap_pars_fragment:ob,lights_lambert_fragment:lb,lights_lambert_pars_fragment:ub,lights_pars_begin:cb,lights_toon_fragment:db,lights_toon_pars_fragment:hb,lights_phong_fragment:pb,lights_phong_pars_fragment:mb,lights_physical_fragment:xb,lights_physical_pars_fragment:gb,lights_fragment_begin:_b,lights_fragment_maps:vb,lights_fragment_end:Sb,logdepthbuf_fragment:yb,logdepthbuf_pars_fragment:Mb,logdepthbuf_pars_vertex:bb,logdepthbuf_vertex:Eb,map_fragment:Tb,map_pars_fragment:Ab,map_particle_fragment:Rb,map_particle_pars_fragment:Cb,metalnessmap_fragment:wb,metalnessmap_pars_fragment:Db,morphinstance_vertex:Ub,morphcolor_vertex:Nb,morphnormal_vertex:Lb,morphtarget_pars_vertex:Ob,morphtarget_vertex:zb,normal_fragment_begin:Pb,normal_fragment_maps:Ib,normal_pars_fragment:Bb,normal_pars_vertex:Fb,normal_vertex:Hb,normalmap_pars_fragment:Gb,clearcoat_normal_fragment_begin:Vb,clearcoat_normal_fragment_maps:Xb,clearcoat_pars_fragment:kb,iridescence_pars_fragment:qb,opaque_fragment:Yb,packing:Wb,premultiplied_alpha_fragment:jb,project_vertex:Zb,dithering_fragment:Kb,dithering_pars_fragment:Qb,roughnessmap_fragment:Jb,roughnessmap_pars_fragment:$b,shadowmap_pars_fragment:tE,shadowmap_pars_vertex:eE,shadowmap_vertex:nE,shadowmask_pars_fragment:iE,skinbase_vertex:aE,skinning_pars_vertex:rE,skinning_vertex:sE,skinnormal_vertex:oE,specularmap_fragment:lE,specularmap_pars_fragment:uE,tonemapping_fragment:cE,tonemapping_pars_fragment:fE,transmission_fragment:dE,transmission_pars_fragment:hE,uv_pars_fragment:pE,uv_pars_vertex:mE,uv_vertex:xE,worldpos_vertex:gE,background_vert:_E,background_frag:vE,backgroundCube_vert:SE,backgroundCube_frag:yE,cube_vert:ME,cube_frag:bE,depth_vert:EE,depth_frag:TE,distanceRGBA_vert:AE,distanceRGBA_frag:RE,equirect_vert:CE,equirect_frag:wE,linedashed_vert:DE,linedashed_frag:UE,meshbasic_vert:NE,meshbasic_frag:LE,meshlambert_vert:OE,meshlambert_frag:zE,meshmatcap_vert:PE,meshmatcap_frag:IE,meshnormal_vert:BE,meshnormal_frag:FE,meshphong_vert:HE,meshphong_frag:GE,meshphysical_vert:VE,meshphysical_frag:XE,meshtoon_vert:kE,meshtoon_frag:qE,points_vert:YE,points_frag:WE,shadow_vert:jE,shadow_frag:ZE,sprite_vert:KE,sprite_frag:QE},zt={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},ji={basic:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new we(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:kn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:kn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new we(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:kn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:kn([zt.points,zt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:kn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:kn([zt.common,zt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:kn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:kn([zt.sprite,zt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:kn([zt.common,zt.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:kn([zt.lights,zt.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};ji.physical={uniforms:kn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const hc={r:0,b:0,g:0},Vr=new ta,JE=new cn;function $E(o,e,i,s,u,f,d){const h=new we(0);let x=f===!0?0:1,m,_,p=null,v=0,M=null;function T(U){let L=U.isScene===!0?U.background:null;return L&&L.isTexture&&(L=(U.backgroundBlurriness>0?i:e).get(L)),L}function C(U){let L=!1;const I=T(U);I===null?S(h,x):I&&I.isColor&&(S(I,1),L=!0);const N=o.xr.getEnvironmentBlendMode();N==="additive"?s.buffers.color.setClear(0,0,0,1,d):N==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||L)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(U,L){const I=T(L);I&&(I.isCubeTexture||I.mapping===Tc)?(_===void 0&&(_=new Ie(new dr(1,1,1),new Ca({name:"BackgroundCubeMaterial",uniforms:ro(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(N,z,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(_)),Vr.copy(L.backgroundRotation),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),_.material.uniforms.envMap.value=I,_.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(JE.makeRotationFromEuler(Vr)),_.material.toneMapped=Oe.getTransfer(I.colorSpace)!==Ye,(p!==I||v!==I.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,p=I,v=I.version,M=o.toneMapping),_.layers.enableAll(),U.unshift(_,_.geometry,_.material,0,0,null)):I&&I.isTexture&&(m===void 0&&(m=new Ie(new Ml(2,2),new Ca({name:"BackgroundMaterial",uniforms:ro(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=I,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(I.colorSpace)!==Ye,I.matrixAutoUpdate===!0&&I.updateMatrix(),m.material.uniforms.uvTransform.value.copy(I.matrix),(p!==I||v!==I.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,p=I,v=I.version,M=o.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null))}function S(U,L){U.getRGB(hc,Cv(o)),s.buffers.color.setClear(hc.r,hc.g,hc.b,L,d)}function D(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(U,L=1){h.set(U),x=L,S(h,x)},getClearAlpha:function(){return x},setClearAlpha:function(U){x=U,S(h,x)},render:C,addToRenderList:y,dispose:D}}function tT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=v(null);let f=u,d=!1;function h(A,G,W,st,dt){let ct=!1;const Y=p(st,W,G);f!==Y&&(f=Y,m(f.object)),ct=M(A,st,W,dt),ct&&T(A,st,W,dt),dt!==null&&e.update(dt,o.ELEMENT_ARRAY_BUFFER),(ct||d)&&(d=!1,L(A,G,W,st),dt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(dt).buffer))}function x(){return o.createVertexArray()}function m(A){return o.bindVertexArray(A)}function _(A){return o.deleteVertexArray(A)}function p(A,G,W){const st=W.wireframe===!0;let dt=s[A.id];dt===void 0&&(dt={},s[A.id]=dt);let ct=dt[G.id];ct===void 0&&(ct={},dt[G.id]=ct);let Y=ct[st];return Y===void 0&&(Y=v(x()),ct[st]=Y),Y}function v(A){const G=[],W=[],st=[];for(let dt=0;dt<i;dt++)G[dt]=0,W[dt]=0,st[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:W,attributeDivisors:st,object:A,attributes:{},index:null}}function M(A,G,W,st){const dt=f.attributes,ct=G.attributes;let Y=0;const ot=W.getAttributes();for(const J in ot)if(ot[J].location>=0){const xt=dt[J];let Ht=ct[J];if(Ht===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(Ht=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(Ht=A.instanceColor)),xt===void 0||xt.attribute!==Ht||Ht&&xt.data!==Ht.data)return!0;Y++}return f.attributesNum!==Y||f.index!==st}function T(A,G,W,st){const dt={},ct=G.attributes;let Y=0;const ot=W.getAttributes();for(const J in ot)if(ot[J].location>=0){let xt=ct[J];xt===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(xt=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(xt=A.instanceColor));const Ht={};Ht.attribute=xt,xt&&xt.data&&(Ht.data=xt.data),dt[J]=Ht,Y++}f.attributes=dt,f.attributesNum=Y,f.index=st}function C(){const A=f.newAttributes;for(let G=0,W=A.length;G<W;G++)A[G]=0}function y(A){S(A,0)}function S(A,G){const W=f.newAttributes,st=f.enabledAttributes,dt=f.attributeDivisors;W[A]=1,st[A]===0&&(o.enableVertexAttribArray(A),st[A]=1),dt[A]!==G&&(o.vertexAttribDivisor(A,G),dt[A]=G)}function D(){const A=f.newAttributes,G=f.enabledAttributes;for(let W=0,st=G.length;W<st;W++)G[W]!==A[W]&&(o.disableVertexAttribArray(W),G[W]=0)}function U(A,G,W,st,dt,ct,Y){Y===!0?o.vertexAttribIPointer(A,G,W,dt,ct):o.vertexAttribPointer(A,G,W,st,dt,ct)}function L(A,G,W,st){C();const dt=st.attributes,ct=W.getAttributes(),Y=G.defaultAttributeValues;for(const ot in ct){const J=ct[ot];if(J.location>=0){let gt=dt[ot];if(gt===void 0&&(ot==="instanceMatrix"&&A.instanceMatrix&&(gt=A.instanceMatrix),ot==="instanceColor"&&A.instanceColor&&(gt=A.instanceColor)),gt!==void 0){const xt=gt.normalized,Ht=gt.itemSize,oe=e.get(gt);if(oe===void 0)continue;const ye=oe.buffer,B=oe.type,$=oe.bytesPerElement,k=B===o.INT||B===o.UNSIGNED_INT||gt.gpuType===Dp;if(gt.isInterleavedBufferAttribute){const et=gt.data,vt=et.stride,Nt=gt.offset;if(et.isInstancedInterleavedBuffer){for(let Tt=0;Tt<J.locationSize;Tt++)S(J.location+Tt,et.meshPerAttribute);A.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Tt=0;Tt<J.locationSize;Tt++)y(J.location+Tt);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let Tt=0;Tt<J.locationSize;Tt++)U(J.location+Tt,Ht/J.locationSize,B,xt,vt*$,(Nt+Ht/J.locationSize*Tt)*$,k)}else{if(gt.isInstancedBufferAttribute){for(let et=0;et<J.locationSize;et++)S(J.location+et,gt.meshPerAttribute);A.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let et=0;et<J.locationSize;et++)y(J.location+et);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let et=0;et<J.locationSize;et++)U(J.location+et,Ht/J.locationSize,B,xt,Ht*$,Ht/J.locationSize*et*$,k)}}else if(Y!==void 0){const xt=Y[ot];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(J.location,xt);break;case 3:o.vertexAttrib3fv(J.location,xt);break;case 4:o.vertexAttrib4fv(J.location,xt);break;default:o.vertexAttrib1fv(J.location,xt)}}}}D()}function I(){V();for(const A in s){const G=s[A];for(const W in G){const st=G[W];for(const dt in st)_(st[dt].object),delete st[dt];delete G[W]}delete s[A]}}function N(A){if(s[A.id]===void 0)return;const G=s[A.id];for(const W in G){const st=G[W];for(const dt in st)_(st[dt].object),delete st[dt];delete G[W]}delete s[A.id]}function z(A){for(const G in s){const W=s[G];if(W[A.id]===void 0)continue;const st=W[A.id];for(const dt in st)_(st[dt].object),delete st[dt];delete W[A.id]}}function V(){R(),d=!0,f!==u&&(f=u,m(f.object))}function R(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:V,resetDefaultState:R,dispose:I,releaseStatesOfGeometry:N,releaseStatesOfProgram:z,initAttributes:C,enableAttribute:y,disableUnusedAttributes:D}}function eT(o,e,i){let s;function u(m){s=m}function f(m,_){o.drawArrays(s,m,_),i.update(_,s,1)}function d(m,_,p){p!==0&&(o.drawArraysInstanced(s,m,_,p),i.update(_,s,p))}function h(m,_,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,p);let M=0;for(let T=0;T<p;T++)M+=_[T];i.update(M,s,1)}function x(m,_,p,v){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<m.length;T++)d(m[T],_[T],v[T]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,_,0,v,0,p);let T=0;for(let C=0;C<p;C++)T+=_[C]*v[C];i.update(T,s,1)}}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=x}function nT(o,e,i,s){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(z){return!(z!==zi&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(z){const V=z===so&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==$i&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Ta&&!V)}function x(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=x(m);_!==m&&(de("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const p=i.logarithmicDepthBuffer===!0,v=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=T>0,N=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:x,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:v,maxTextures:M,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:D,maxVaryings:U,maxFragmentUniforms:L,vertexTextures:I,maxSamples:N}}function iT(o){const e=this;let i=null,s=0,u=!1,f=!1;const d=new qr,h=new me,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(p,v){const M=p.length!==0||v||s!==0||u;return u=v,s=p.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,v){i=_(p,v,0)},this.setState=function(p,v,M){const T=p.clippingPlanes,C=p.clipIntersection,y=p.clipShadows,S=o.get(p);if(!u||T===null||T.length===0||f&&!y)f?_(null):m();else{const D=f?0:s,U=D*4;let L=S.clippingState||null;x.value=L,L=_(T,v,U,M);for(let I=0;I!==U;++I)L[I]=i[I];S.clippingState=L,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=D}};function m(){x.value!==i&&(x.value=i,x.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(p,v,M,T){const C=p!==null?p.length:0;let y=null;if(C!==0){if(y=x.value,T!==!0||y===null){const S=M+C*4,D=v.matrixWorldInverse;h.getNormalMatrix(D),(y===null||y.length<S)&&(y=new Float32Array(S));for(let U=0,L=M;U!==C;++U,L+=4)d.copy(p[U]).applyMatrix4(D,h),d.normal.toArray(y,L),y[L+3]=d.constant}x.value=y,x.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,y}}function aT(o){let e=new WeakMap;function i(d,h){return h===jh?d.mapping=no:h===Zh&&(d.mapping=io),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===jh||h===Zh)if(e.has(d)){const x=e.get(d).texture;return i(x,d.mapping)}else{const x=d.image;if(x&&x.height>0){const m=new n3(x.height);return m.fromEquirectangularTexture(o,d),e.set(d,m),d.addEventListener("dispose",u),i(m.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const x=e.get(h);x!==void 0&&(e.delete(h),x.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const cr=4,P_=[.125,.215,.35,.446,.526,.582],Wr=20,rT=256,ll=new Ov,I_=new we;let Oh=null,zh=0,Ph=0,Ih=!1;const sT=new at;class B_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,s=.1,u=100,f={}){const{size:d=256,position:h=sT}=f;Oh=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const x=this._allocateTargets();return x.depthBuffer=!0,this._sceneToCubeUV(e,s,u,x,h),i>0&&this._blur(x,0,0,i),this._applyPMREM(x),this._cleanup(x),x}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Oh,zh,Ph),this._renderer.xr.enabled=Ih,e.scissorTest=!1,Ks(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===no||e.mapping===io?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oh=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:so,format:zi,colorSpace:ao,depthBuffer:!1},u=F_(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=F_(e,i,s);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=oT(f)),this._blurMaterial=uT(f,e,i),this._ggxMaterial=lT(f,e,i)}return u}_compileMaterial(e){const i=new Ie(new ti,e);this._renderer.compile(i,ll)}_sceneToCubeUV(e,i,s,u,f){const x=new bi(90,1,i,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],p=this._renderer,v=p.autoClear,M=p.toneMapping;p.getClearColor(I_),p.toneMapping=fr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ie(new dr,new bc({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,y=C.material;let S=!1;const D=e.background;D?D.isColor&&(y.color.copy(D),e.background=null,S=!0):(y.color.copy(I_),S=!0);for(let U=0;U<6;U++){const L=U%3;L===0?(x.up.set(0,m[U],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x+_[U],f.y,f.z)):L===1?(x.up.set(0,0,m[U]),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y+_[U],f.z)):(x.up.set(0,m[U],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y,f.z+_[U]));const I=this._cubeSize;Ks(u,L*I,U>2?I:0,I,I),p.setRenderTarget(u),S&&p.render(C,x),p.render(e,x)}p.toneMapping=M,p.autoClear=v,e.background=D}_textureToCubeUV(e,i){const s=this._renderer,u=e.mapping===no||e.mapping===io;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=G_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=H_());const f=u?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=f;const h=f.uniforms;h.envMap.value=e;const x=this._cubeSize;Ks(i,0,0,3*x,2*x),s.setRenderTarget(i),s.render(d,ll)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const u=this._lodMeshes.length;for(let f=1;f<u;f++)this._applyGGXFilter(e,f-1,f);i.autoClear=s}_applyGGXFilter(e,i,s){const u=this._renderer,f=this._pingPongRenderTarget,d=this._ggxMaterial,h=this._lodMeshes[s];h.material=d;const x=d.uniforms,m=s/(this._lodMeshes.length-1),_=i/(this._lodMeshes.length-1),p=Math.sqrt(m*m-_*_),v=.05+m*.95,M=p*v,{_lodMax:T}=this,C=this._sizeLods[s],y=3*C*(s>T-cr?s-T+cr:0),S=4*(this._cubeSize-C);x.envMap.value=e.texture,x.roughness.value=M,x.mipInt.value=T-i,Ks(f,y,S,3*C,2*C),u.setRenderTarget(f),u.render(h,ll),x.envMap.value=f.texture,x.roughness.value=0,x.mipInt.value=T-s,Ks(e,y,S,3*C,2*C),u.setRenderTarget(e),u.render(h,ll)}_blur(e,i,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,u,"latitudinal",f),this._halfBlur(d,e,s,s,u,"longitudinal",f)}_halfBlur(e,i,s,u,f,d,h){const x=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&un("blur direction must be either latitudinal or longitudinal!");const _=3,p=this._lodMeshes[u];p.material=m;const v=m.uniforms,M=this._sizeLods[s]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Wr-1),C=f/T,y=isFinite(f)?1+Math.floor(_*C):Wr;y>Wr&&de(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Wr}`);const S=[];let D=0;for(let z=0;z<Wr;++z){const V=z/C,R=Math.exp(-V*V/2);S.push(R),z===0?D+=R:z<y&&(D+=2*R)}for(let z=0;z<S.length;z++)S[z]=S[z]/D;v.envMap.value=e.texture,v.samples.value=y,v.weights.value=S,v.latitudinal.value=d==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:U}=this;v.dTheta.value=T,v.mipInt.value=U-s;const L=this._sizeLods[u],I=3*L*(u>U-cr?u-U+cr:0),N=4*(this._cubeSize-L);Ks(i,I,N,3*L,2*L),x.setRenderTarget(i),x.render(p,ll)}}function oT(o){const e=[],i=[],s=[];let u=o;const f=o-cr+1+P_.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);e.push(h);let x=1/h;d>o-cr?x=P_[d-o+cr-1]:d===0&&(x=0),i.push(x);const m=1/(h-2),_=-m,p=1+m,v=[_,_,p,_,p,p,_,_,p,p,_,p],M=6,T=6,C=3,y=2,S=1,D=new Float32Array(C*T*M),U=new Float32Array(y*T*M),L=new Float32Array(S*T*M);for(let N=0;N<M;N++){const z=N%3*2/3-1,V=N>2?0:-1,R=[z,V,0,z+2/3,V,0,z+2/3,V+1,0,z,V,0,z+2/3,V+1,0,z,V+1,0];D.set(R,C*T*N),U.set(v,y*T*N);const A=[N,N,N,N,N,N];L.set(A,S*T*N)}const I=new ti;I.setAttribute("position",new Qi(D,C)),I.setAttribute("uv",new Qi(U,y)),I.setAttribute("faceIndex",new Qi(L,S)),s.push(new Ie(I,null)),u>cr&&u--}return{lodMeshes:s,sizeLods:e,sigmas:i}}function F_(o,e,i){const s=new Qr(o,e,i);return s.texture.mapping=Tc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Ks(o,e,i,s,u){o.viewport.set(e,i,s,u),o.scissor.set(e,i,s,u)}function lT(o,e,i){return new Ca({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Aa,depthTest:!1,depthWrite:!1})}function uT(o,e,i){const s=new Float32Array(Wr),u=new at(0,1,0);return new Ca({name:"SphericalGaussianBlur",defines:{n:Wr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Aa,depthTest:!1,depthWrite:!1})}function H_(){return new Ca({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Aa,depthTest:!1,depthWrite:!1})}function G_(){return new Ca({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Aa,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function cT(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const x=h.mapping,m=x===jh||x===Zh,_=x===no||x===io;if(m||_){let p=e.get(h);const v=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return i===null&&(i=new B_(o)),p=m?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const M=h.image;return m&&M&&M.height>0||_&&M&&u(M)?(i===null&&(i=new B_(o)),p=m?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function u(h){let x=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&x++;return x===m}function f(h){const x=h.target;x.removeEventListener("dispose",f);const m=e.get(x);m!==void 0&&(e.delete(x),m.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function fT(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const u=o.getExtension(s);return e[s]=u,u}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const u=i(s);return u===null&&gl("WebGLRenderer: "+s+" extension not supported."),u}}}function dT(o,e,i,s){const u={},f=new WeakMap;function d(p){const v=p.target;v.index!==null&&e.remove(v.index);for(const T in v.attributes)e.remove(v.attributes[T]);v.removeEventListener("dispose",d),delete u[v.id];const M=f.get(v);M&&(e.remove(M),f.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function h(p,v){return u[v.id]===!0||(v.addEventListener("dispose",d),u[v.id]=!0,i.memory.geometries++),v}function x(p){const v=p.attributes;for(const M in v)e.update(v[M],o.ARRAY_BUFFER)}function m(p){const v=[],M=p.index,T=p.attributes.position;let C=0;if(M!==null){const D=M.array;C=M.version;for(let U=0,L=D.length;U<L;U+=3){const I=D[U+0],N=D[U+1],z=D[U+2];v.push(I,N,N,z,z,I)}}else if(T!==void 0){const D=T.array;C=T.version;for(let U=0,L=D.length/3-1;U<L;U+=3){const I=U+0,N=U+1,z=U+2;v.push(I,N,N,z,z,I)}}else return;const y=new(Mv(v)?Rv:Av)(v,1);y.version=C;const S=f.get(p);S&&e.remove(S),f.set(p,y)}function _(p){const v=f.get(p);if(v){const M=p.index;M!==null&&v.version<M.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:x,getWireframeAttribute:_}}function hT(o,e,i){let s;function u(v){s=v}let f,d;function h(v){f=v.type,d=v.bytesPerElement}function x(v,M){o.drawElements(s,M,f,v*d),i.update(M,s,1)}function m(v,M,T){T!==0&&(o.drawElementsInstanced(s,M,f,v*d,T),i.update(M,s,T))}function _(v,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,v,0,T);let y=0;for(let S=0;S<T;S++)y+=M[S];i.update(y,s,1)}function p(v,M,T,C){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<v.length;S++)m(v[S]/d,M[S],C[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,v,0,C,0,T);let S=0;for(let D=0;D<T;D++)S+=M[D]*C[D];i.update(S,s,1)}}this.setMode=u,this.setIndex=h,this.render=x,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=p}function pT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:un("WebGLInfo: Unknown draw mode:",d);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:s}}function mT(o,e,i){const s=new WeakMap,u=new sn;function f(d,h,x){const m=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=_!==void 0?_.length:0;let v=s.get(h);if(v===void 0||v.count!==p){let A=function(){V.dispose(),s.delete(h),h.removeEventListener("dispose",A)};var M=A;v!==void 0&&v.texture.dispose();const T=h.morphAttributes.position!==void 0,C=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],U=h.morphAttributes.color||[];let L=0;T===!0&&(L=1),C===!0&&(L=2),y===!0&&(L=3);let I=h.attributes.position.count*L,N=1;I>e.maxTextureSize&&(N=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const z=new Float32Array(I*N*4*p),V=new bv(z,I,N,p);V.type=Ta,V.needsUpdate=!0;const R=L*4;for(let G=0;G<p;G++){const W=S[G],st=D[G],dt=U[G],ct=I*N*4*G;for(let Y=0;Y<W.count;Y++){const ot=Y*R;T===!0&&(u.fromBufferAttribute(W,Y),z[ct+ot+0]=u.x,z[ct+ot+1]=u.y,z[ct+ot+2]=u.z,z[ct+ot+3]=0),C===!0&&(u.fromBufferAttribute(st,Y),z[ct+ot+4]=u.x,z[ct+ot+5]=u.y,z[ct+ot+6]=u.z,z[ct+ot+7]=0),y===!0&&(u.fromBufferAttribute(dt,Y),z[ct+ot+8]=u.x,z[ct+ot+9]=u.y,z[ct+ot+10]=u.z,z[ct+ot+11]=dt.itemSize===4?u.w:1)}}v={count:p,texture:V,size:new Re(I,N)},s.set(h,v),h.addEventListener("dispose",A)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)x.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let y=0;y<m.length;y++)T+=m[y];const C=h.morphTargetsRelative?1:1-T;x.getUniforms().setValue(o,"morphTargetBaseInfluence",C),x.getUniforms().setValue(o,"morphTargetInfluences",m)}x.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),x.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function xT(o,e,i,s){let u=new WeakMap;function f(x){const m=s.render.frame,_=x.geometry,p=e.get(x,_);if(u.get(p)!==m&&(e.update(p),u.set(p,m)),x.isInstancedMesh&&(x.hasEventListener("dispose",h)===!1&&x.addEventListener("dispose",h),u.get(x)!==m&&(i.update(x.instanceMatrix,o.ARRAY_BUFFER),x.instanceColor!==null&&i.update(x.instanceColor,o.ARRAY_BUFFER),u.set(x,m))),x.isSkinnedMesh){const v=x.skeleton;u.get(v)!==m&&(v.update(),u.set(v,m))}return p}function d(){u=new WeakMap}function h(x){const m=x.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:f,dispose:d}}const Pv=new In,V_=new Uv(1,1),Iv=new bv,Bv=new B1,Fv=new Dv,X_=[],k_=[],q_=new Float32Array(16),Y_=new Float32Array(9),W_=new Float32Array(4);function uo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const u=e*i;let f=X_[u];if(f===void 0&&(f=new Float32Array(u),X_[u]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function vn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Dc(o,e){let i=k_[e];i===void 0&&(i=new Int32Array(e),k_[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function gT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function _T(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),vn(i,e)}}function vT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),vn(i,e)}}function ST(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),vn(i,e)}}function yT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;W_.set(s),o.uniformMatrix2fv(this.addr,!1,W_),vn(i,s)}}function MT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;Y_.set(s),o.uniformMatrix3fv(this.addr,!1,Y_),vn(i,s)}}function bT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;q_.set(s),o.uniformMatrix4fv(this.addr,!1,q_),vn(i,s)}}function ET(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function TT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),vn(i,e)}}function AT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),vn(i,e)}}function RT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),vn(i,e)}}function CT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function wT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),vn(i,e)}}function DT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),vn(i,e)}}function UT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),vn(i,e)}}function NT(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(V_.compareFunction=yv,f=V_):f=Pv,i.setTexture2D(e||f,u)}function LT(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture3D(e||Bv,u)}function OT(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTextureCube(e||Fv,u)}function zT(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture2DArray(e||Iv,u)}function PT(o){switch(o){case 5126:return gT;case 35664:return _T;case 35665:return vT;case 35666:return ST;case 35674:return yT;case 35675:return MT;case 35676:return bT;case 5124:case 35670:return ET;case 35667:case 35671:return TT;case 35668:case 35672:return AT;case 35669:case 35673:return RT;case 5125:return CT;case 36294:return wT;case 36295:return DT;case 36296:return UT;case 35678:case 36198:case 36298:case 36306:case 35682:return NT;case 35679:case 36299:case 36307:return LT;case 35680:case 36300:case 36308:case 36293:return OT;case 36289:case 36303:case 36311:case 36292:return zT}}function IT(o,e){o.uniform1fv(this.addr,e)}function BT(o,e){const i=uo(e,this.size,2);o.uniform2fv(this.addr,i)}function FT(o,e){const i=uo(e,this.size,3);o.uniform3fv(this.addr,i)}function HT(o,e){const i=uo(e,this.size,4);o.uniform4fv(this.addr,i)}function GT(o,e){const i=uo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function VT(o,e){const i=uo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function XT(o,e){const i=uo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function kT(o,e){o.uniform1iv(this.addr,e)}function qT(o,e){o.uniform2iv(this.addr,e)}function YT(o,e){o.uniform3iv(this.addr,e)}function WT(o,e){o.uniform4iv(this.addr,e)}function jT(o,e){o.uniform1uiv(this.addr,e)}function ZT(o,e){o.uniform2uiv(this.addr,e)}function KT(o,e){o.uniform3uiv(this.addr,e)}function QT(o,e){o.uniform4uiv(this.addr,e)}function JT(o,e,i){const s=this.cache,u=e.length,f=Dc(i,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let d=0;d!==u;++d)i.setTexture2D(e[d]||Pv,f[d])}function $T(o,e,i){const s=this.cache,u=e.length,f=Dc(i,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let d=0;d!==u;++d)i.setTexture3D(e[d]||Bv,f[d])}function t2(o,e,i){const s=this.cache,u=e.length,f=Dc(i,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let d=0;d!==u;++d)i.setTextureCube(e[d]||Fv,f[d])}function e2(o,e,i){const s=this.cache,u=e.length,f=Dc(i,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let d=0;d!==u;++d)i.setTexture2DArray(e[d]||Iv,f[d])}function n2(o){switch(o){case 5126:return IT;case 35664:return BT;case 35665:return FT;case 35666:return HT;case 35674:return GT;case 35675:return VT;case 35676:return XT;case 5124:case 35670:return kT;case 35667:case 35671:return qT;case 35668:case 35672:return YT;case 35669:case 35673:return WT;case 5125:return jT;case 36294:return ZT;case 36295:return KT;case 36296:return QT;case 35678:case 36198:case 36298:case 36306:case 35682:return JT;case 35679:case 36299:case 36307:return $T;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return e2}}class i2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=PT(i.type)}}class a2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=n2(i.type)}}class r2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(e,i[h.id],s)}}}const Bh=/(\w+)(\])?(\[|\.)?/g;function j_(o,e){o.seq.push(e),o.map[e.id]=e}function s2(o,e,i){const s=o.name,u=s.length;for(Bh.lastIndex=0;;){const f=Bh.exec(s),d=Bh.lastIndex;let h=f[1];const x=f[2]==="]",m=f[3];if(x&&(h=h|0),m===void 0||m==="["&&d+2===u){j_(i,m===void 0?new i2(h,o,e):new a2(h,o,e));break}else{let p=i.map[h];p===void 0&&(p=new r2(h),j_(i,p)),i=p}}}class vc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=e.getActiveUniform(i,u),d=e.getUniformLocation(i,f.name);s2(f,d,this)}}setValue(e,i,s,u){const f=this.map[i];f!==void 0&&f.setValue(e,s,u)}setOptional(e,i,s){const u=i[s];u!==void 0&&this.setValue(e,s,u)}static upload(e,i,s,u){for(let f=0,d=i.length;f!==d;++f){const h=i[f],x=s[h.id];x.needsUpdate!==!1&&h.setValue(e,x.value,u)}}static seqWithValue(e,i){const s=[];for(let u=0,f=e.length;u!==f;++u){const d=e[u];d.id in i&&s.push(d)}return s}}function Z_(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const o2=37297;let l2=0;function u2(o,e){const i=o.split(`
`),s=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const K_=new me;function c2(o){Oe._getMatrix(K_,Oe.workingColorSpace,o);const e=`mat3( ${K_.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Sc:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Q_(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+u2(o.getShaderSource(e),h)}else return f}function f2(o,e){const i=c2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function d2(o,e){let i;switch(e){case JM:i="Linear";break;case $M:i="Reinhard";break;case t1:i="Cineon";break;case fv:i="ACESFilmic";break;case n1:i="AgX";break;case i1:i="Neutral";break;case e1:i="Custom";break;default:de("WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const pc=new at;function h2(){Oe.getLuminanceCoefficients(pc);const o=pc.x.toFixed(4),e=pc.y.toFixed(4),i=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ul).join(`
`)}function m2(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function x2(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(e,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function ul(o){return o!==""}function J_(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $_(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const g2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rp(o){return o.replace(g2,v2)}const _2=new Map;function v2(o,e){let i=ge[e];if(i===void 0){const s=_2.get(e);if(s!==void 0)i=ge[s],de('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Rp(i)}const S2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tv(o){return o.replace(S2,y2)}function y2(o,e,i,s){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function ev(o){let e=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function M2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===lv?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===uv?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ba&&(e="SHADOWMAP_TYPE_VSM"),e}function b2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case no:case io:e="ENVMAP_TYPE_CUBE";break;case Tc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E2(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===io&&(e="ENVMAP_MODE_REFRACTION"),e}function T2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case cv:e="ENVMAP_BLENDING_MULTIPLY";break;case KM:e="ENVMAP_BLENDING_MIX";break;case QM:e="ENVMAP_BLENDING_ADD";break}return e}function A2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function R2(o,e,i,s){const u=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const x=M2(i),m=b2(i),_=E2(i),p=T2(i),v=A2(i),M=p2(i),T=m2(f),C=u.createProgram();let y,S,D=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(ul).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(ul).join(`
`),S.length>0&&(S+=`
`)):(y=[ev(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ul).join(`
`),S=[ev(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+p:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+x:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==fr?"#define TONE_MAPPING":"",i.toneMapping!==fr?ge.tonemapping_pars_fragment:"",i.toneMapping!==fr?d2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,f2("linearToOutputTexel",i.outputColorSpace),h2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ul).join(`
`)),d=Rp(d),d=J_(d,i),d=$_(d,i),h=Rp(h),h=J_(h,i),h=$_(h,i),d=tv(d),h=tv(h),i.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",i.glslVersion===d_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===d_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const U=D+y+d,L=D+S+h,I=Z_(u,u.VERTEX_SHADER,U),N=Z_(u,u.FRAGMENT_SHADER,L);u.attachShader(C,I),u.attachShader(C,N),i.index0AttributeName!==void 0?u.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&u.bindAttribLocation(C,0,"position"),u.linkProgram(C);function z(G){if(o.debug.checkShaderErrors){const W=u.getProgramInfoLog(C)||"",st=u.getShaderInfoLog(I)||"",dt=u.getShaderInfoLog(N)||"",ct=W.trim(),Y=st.trim(),ot=dt.trim();let J=!0,gt=!0;if(u.getProgramParameter(C,u.LINK_STATUS)===!1)if(J=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,C,I,N);else{const xt=Q_(u,I,"vertex"),Ht=Q_(u,N,"fragment");un("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(C,u.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ct+`
`+xt+`
`+Ht)}else ct!==""?de("WebGLProgram: Program Info Log:",ct):(Y===""||ot==="")&&(gt=!1);gt&&(G.diagnostics={runnable:J,programLog:ct,vertexShader:{log:Y,prefix:y},fragmentShader:{log:ot,prefix:S}})}u.deleteShader(I),u.deleteShader(N),V=new vc(u,C),R=x2(u,C)}let V;this.getUniforms=function(){return V===void 0&&z(this),V};let R;this.getAttributes=function(){return R===void 0&&z(this),R};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=u.getProgramParameter(C,o2)),A},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=l2++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=I,this.fragmentShader=N,this}let C2=0;class w2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,u=this._getShaderStage(i),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new D2(e),i.set(e,s)),s}}class D2{constructor(e){this.id=C2++,this.code=e,this.usedTimes=0}}function U2(o,e,i,s,u,f,d){const h=new Ev,x=new w2,m=new Set,_=[],p=u.logarithmicDepthBuffer,v=u.vertexTextures;let M=u.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(R){return m.add(R),R===0?"uv":`uv${R}`}function y(R,A,G,W,st){const dt=W.fog,ct=st.geometry,Y=R.isMeshStandardMaterial?W.environment:null,ot=(R.isMeshStandardMaterial?i:e).get(R.envMap||Y),J=ot&&ot.mapping===Tc?ot.image.height:null,gt=T[R.type];R.precision!==null&&(M=u.getMaxPrecision(R.precision),M!==R.precision&&de("WebGLProgram.getParameters:",R.precision,"not supported, using",M,"instead."));const xt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ht=xt!==void 0?xt.length:0;let oe=0;ct.morphAttributes.position!==void 0&&(oe=1),ct.morphAttributes.normal!==void 0&&(oe=2),ct.morphAttributes.color!==void 0&&(oe=3);let ye,B,$,k;if(gt){const De=ji[gt];ye=De.vertexShader,B=De.fragmentShader}else ye=R.vertexShader,B=R.fragmentShader,x.update(R),$=x.getVertexShaderID(R),k=x.getFragmentShaderID(R);const et=o.getRenderTarget(),vt=o.state.buffers.depth.getReversed(),Nt=st.isInstancedMesh===!0,Tt=st.isBatchedMesh===!0,Mt=!!R.map,Gt=!!R.matcap,ie=!!ot,Be=!!R.aoMap,F=!!R.lightMap,le=!!R.bumpMap,Qt=!!R.normalMap,$t=!!R.displacementMap,It=!!R.emissiveMap,He=!!R.metalnessMap,qt=!!R.roughnessMap,re=R.anisotropy>0,O=R.clearcoat>0,E=R.dispersion>0,it=R.iridescence>0,mt=R.sheen>0,St=R.transmission>0,ft=re&&!!R.anisotropyMap,Vt=O&&!!R.clearcoatMap,Ut=O&&!!R.clearcoatNormalMap,Zt=O&&!!R.clearcoatRoughnessMap,Yt=it&&!!R.iridescenceMap,yt=it&&!!R.iridescenceThicknessMap,Rt=mt&&!!R.sheenColorMap,te=mt&&!!R.sheenRoughnessMap,Jt=!!R.specularMap,Bt=!!R.specularColorMap,se=!!R.specularIntensityMap,H=St&&!!R.transmissionMap,Lt=St&&!!R.thicknessMap,Ct=!!R.gradientMap,wt=!!R.alphaMap,bt=R.alphaTest>0,_t=!!R.alphaHash,Xt=!!R.extensions;let ce=fr;R.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ce=o.toneMapping);const We={shaderID:gt,shaderType:R.type,shaderName:R.name,vertexShader:ye,fragmentShader:B,defines:R.defines,customVertexShaderID:$,customFragmentShaderID:k,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:M,batching:Tt,batchingColor:Tt&&st._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&st.instanceColor!==null,instancingMorph:Nt&&st.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:et===null?o.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ao,alphaToCoverage:!!R.alphaToCoverage,map:Mt,matcap:Gt,envMap:ie,envMapMode:ie&&ot.mapping,envMapCubeUVHeight:J,aoMap:Be,lightMap:F,bumpMap:le,normalMap:Qt,displacementMap:v&&$t,emissiveMap:It,normalMapObjectSpace:Qt&&R.normalMapType===o1,normalMapTangentSpace:Qt&&R.normalMapType===Sv,metalnessMap:He,roughnessMap:qt,anisotropy:re,anisotropyMap:ft,clearcoat:O,clearcoatMap:Vt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:Zt,dispersion:E,iridescence:it,iridescenceMap:Yt,iridescenceThicknessMap:yt,sheen:mt,sheenColorMap:Rt,sheenRoughnessMap:te,specularMap:Jt,specularColorMap:Bt,specularIntensityMap:se,transmission:St,transmissionMap:H,thicknessMap:Lt,gradientMap:Ct,opaque:R.transparent===!1&&R.blending===$s&&R.alphaToCoverage===!1,alphaMap:wt,alphaTest:bt,alphaHash:_t,combine:R.combine,mapUv:Mt&&C(R.map.channel),aoMapUv:Be&&C(R.aoMap.channel),lightMapUv:F&&C(R.lightMap.channel),bumpMapUv:le&&C(R.bumpMap.channel),normalMapUv:Qt&&C(R.normalMap.channel),displacementMapUv:$t&&C(R.displacementMap.channel),emissiveMapUv:It&&C(R.emissiveMap.channel),metalnessMapUv:He&&C(R.metalnessMap.channel),roughnessMapUv:qt&&C(R.roughnessMap.channel),anisotropyMapUv:ft&&C(R.anisotropyMap.channel),clearcoatMapUv:Vt&&C(R.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&C(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&C(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&C(R.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&C(R.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&C(R.sheenColorMap.channel),sheenRoughnessMapUv:te&&C(R.sheenRoughnessMap.channel),specularMapUv:Jt&&C(R.specularMap.channel),specularColorMapUv:Bt&&C(R.specularColorMap.channel),specularIntensityMapUv:se&&C(R.specularIntensityMap.channel),transmissionMapUv:H&&C(R.transmissionMap.channel),thicknessMapUv:Lt&&C(R.thicknessMap.channel),alphaMapUv:wt&&C(R.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Qt||re),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!ct.attributes.uv&&(Mt||wt),fog:!!dt,useFog:R.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:vt,skinning:st.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:oe,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:ce,decodeVideoTexture:Mt&&R.map.isVideoTexture===!0&&Oe.getTransfer(R.map.colorSpace)===Ye,decodeVideoTextureEmissive:It&&R.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(R.emissiveMap.colorSpace)===Ye,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Zi,flipSided:R.side===$n,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Xt&&R.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&R.extensions.multiDraw===!0||Tt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return We.vertexUv1s=m.has(1),We.vertexUv2s=m.has(2),We.vertexUv3s=m.has(3),m.clear(),We}function S(R){const A=[];if(R.shaderID?A.push(R.shaderID):(A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID)),R.defines!==void 0)for(const G in R.defines)A.push(G),A.push(R.defines[G]);return R.isRawShaderMaterial===!1&&(D(A,R),U(A,R),A.push(o.outputColorSpace)),A.push(R.customProgramCacheKey),A.join()}function D(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function U(R,A){h.disableAll(),A.supportsVertexTextures&&h.enable(0),A.instancing&&h.enable(1),A.instancingColor&&h.enable(2),A.instancingMorph&&h.enable(3),A.matcap&&h.enable(4),A.envMap&&h.enable(5),A.normalMapObjectSpace&&h.enable(6),A.normalMapTangentSpace&&h.enable(7),A.clearcoat&&h.enable(8),A.iridescence&&h.enable(9),A.alphaTest&&h.enable(10),A.vertexColors&&h.enable(11),A.vertexAlphas&&h.enable(12),A.vertexUv1s&&h.enable(13),A.vertexUv2s&&h.enable(14),A.vertexUv3s&&h.enable(15),A.vertexTangents&&h.enable(16),A.anisotropy&&h.enable(17),A.alphaHash&&h.enable(18),A.batching&&h.enable(19),A.dispersion&&h.enable(20),A.batchingColor&&h.enable(21),A.gradientMap&&h.enable(22),R.push(h.mask),h.disableAll(),A.fog&&h.enable(0),A.useFog&&h.enable(1),A.flatShading&&h.enable(2),A.logarithmicDepthBuffer&&h.enable(3),A.reversedDepthBuffer&&h.enable(4),A.skinning&&h.enable(5),A.morphTargets&&h.enable(6),A.morphNormals&&h.enable(7),A.morphColors&&h.enable(8),A.premultipliedAlpha&&h.enable(9),A.shadowMapEnabled&&h.enable(10),A.doubleSided&&h.enable(11),A.flipSided&&h.enable(12),A.useDepthPacking&&h.enable(13),A.dithering&&h.enable(14),A.transmission&&h.enable(15),A.sheen&&h.enable(16),A.opaque&&h.enable(17),A.pointsUvs&&h.enable(18),A.decodeVideoTexture&&h.enable(19),A.decodeVideoTextureEmissive&&h.enable(20),A.alphaToCoverage&&h.enable(21),R.push(h.mask)}function L(R){const A=T[R.type];let G;if(A){const W=ji[A];G=J1.clone(W.uniforms)}else G=R.uniforms;return G}function I(R,A){let G;for(let W=0,st=_.length;W<st;W++){const dt=_[W];if(dt.cacheKey===A){G=dt,++G.usedTimes;break}}return G===void 0&&(G=new R2(o,A,R,f),_.push(G)),G}function N(R){if(--R.usedTimes===0){const A=_.indexOf(R);_[A]=_[_.length-1],_.pop(),R.destroy()}}function z(R){x.remove(R)}function V(){x.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:L,acquireProgram:I,releaseProgram:N,releaseShaderCache:z,programs:_,dispose:V}}function N2(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,x){o.get(d)[h]=x}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:u,dispose:f}}function L2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function nv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function iv(){const o=[];let e=0;const i=[],s=[],u=[];function f(){e=0,i.length=0,s.length=0,u.length=0}function d(p,v,M,T,C,y){let S=o[e];return S===void 0?(S={id:p.id,object:p,geometry:v,material:M,groupOrder:T,renderOrder:p.renderOrder,z:C,group:y},o[e]=S):(S.id=p.id,S.object=p,S.geometry=v,S.material=M,S.groupOrder=T,S.renderOrder=p.renderOrder,S.z=C,S.group=y),e++,S}function h(p,v,M,T,C,y){const S=d(p,v,M,T,C,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):i.push(S)}function x(p,v,M,T,C,y){const S=d(p,v,M,T,C,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):i.unshift(S)}function m(p,v){i.length>1&&i.sort(p||L2),s.length>1&&s.sort(v||nv),u.length>1&&u.sort(v||nv)}function _(){for(let p=e,v=o.length;p<v;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:u,init:f,push:h,unshift:x,finish:_,sort:m}}function O2(){let o=new WeakMap;function e(s,u){const f=o.get(s);let d;return f===void 0?(d=new iv,o.set(s,[d])):u>=f.length?(d=new iv,f.push(d)):d=f[u],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function z2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new we};break;case"SpotLight":i={position:new at,direction:new at,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new we,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new we,groundColor:new we};break;case"RectAreaLight":i={color:new we,position:new at,halfWidth:new at,halfHeight:new at};break}return o[e.id]=i,i}}}function P2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let I2=0;function B2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function F2(o){const e=new z2,i=P2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new at);const u=new at,f=new cn,d=new cn;function h(m){let _=0,p=0,v=0;for(let R=0;R<9;R++)s.probe[R].set(0,0,0);let M=0,T=0,C=0,y=0,S=0,D=0,U=0,L=0,I=0,N=0,z=0;m.sort(B2);for(let R=0,A=m.length;R<A;R++){const G=m[R],W=G.color,st=G.intensity,dt=G.distance,ct=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)_+=W.r*st,p+=W.g*st,v+=W.b*st;else if(G.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(G.sh.coefficients[Y],st);z++}else if(G.isDirectionalLight){const Y=e.get(G);if(Y.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ot=G.shadow,J=i.get(G);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,s.directionalShadow[M]=J,s.directionalShadowMap[M]=ct,s.directionalShadowMatrix[M]=G.shadow.matrix,D++}s.directional[M]=Y,M++}else if(G.isSpotLight){const Y=e.get(G);Y.position.setFromMatrixPosition(G.matrixWorld),Y.color.copy(W).multiplyScalar(st),Y.distance=dt,Y.coneCos=Math.cos(G.angle),Y.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),Y.decay=G.decay,s.spot[C]=Y;const ot=G.shadow;if(G.map&&(s.spotLightMap[I]=G.map,I++,ot.updateMatrices(G),G.castShadow&&N++),s.spotLightMatrix[C]=ot.matrix,G.castShadow){const J=i.get(G);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,s.spotShadow[C]=J,s.spotShadowMap[C]=ct,L++}C++}else if(G.isRectAreaLight){const Y=e.get(G);Y.color.copy(W).multiplyScalar(st),Y.halfWidth.set(G.width*.5,0,0),Y.halfHeight.set(0,G.height*.5,0),s.rectArea[y]=Y,y++}else if(G.isPointLight){const Y=e.get(G);if(Y.color.copy(G.color).multiplyScalar(G.intensity),Y.distance=G.distance,Y.decay=G.decay,G.castShadow){const ot=G.shadow,J=i.get(G);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,J.shadowCameraNear=ot.camera.near,J.shadowCameraFar=ot.camera.far,s.pointShadow[T]=J,s.pointShadowMap[T]=ct,s.pointShadowMatrix[T]=G.shadow.matrix,U++}s.point[T]=Y,T++}else if(G.isHemisphereLight){const Y=e.get(G);Y.skyColor.copy(G.color).multiplyScalar(st),Y.groundColor.copy(G.groundColor).multiplyScalar(st),s.hemi[S]=Y,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=zt.LTC_FLOAT_1,s.rectAreaLTC2=zt.LTC_FLOAT_2):(s.rectAreaLTC1=zt.LTC_HALF_1,s.rectAreaLTC2=zt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=p,s.ambient[2]=v;const V=s.hash;(V.directionalLength!==M||V.pointLength!==T||V.spotLength!==C||V.rectAreaLength!==y||V.hemiLength!==S||V.numDirectionalShadows!==D||V.numPointShadows!==U||V.numSpotShadows!==L||V.numSpotMaps!==I||V.numLightProbes!==z)&&(s.directional.length=M,s.spot.length=C,s.rectArea.length=y,s.point.length=T,s.hemi.length=S,s.directionalShadow.length=D,s.directionalShadowMap.length=D,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=L,s.spotShadowMap.length=L,s.directionalShadowMatrix.length=D,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=L+I-N,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=z,V.directionalLength=M,V.pointLength=T,V.spotLength=C,V.rectAreaLength=y,V.hemiLength=S,V.numDirectionalShadows=D,V.numPointShadows=U,V.numSpotShadows=L,V.numSpotMaps=I,V.numLightProbes=z,s.version=I2++)}function x(m,_){let p=0,v=0,M=0,T=0,C=0;const y=_.matrixWorldInverse;for(let S=0,D=m.length;S<D;S++){const U=m[S];if(U.isDirectionalLight){const L=s.directional[p];L.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),L.direction.sub(u),L.direction.transformDirection(y),p++}else if(U.isSpotLight){const L=s.spot[M];L.position.setFromMatrixPosition(U.matrixWorld),L.position.applyMatrix4(y),L.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),L.direction.sub(u),L.direction.transformDirection(y),M++}else if(U.isRectAreaLight){const L=s.rectArea[T];L.position.setFromMatrixPosition(U.matrixWorld),L.position.applyMatrix4(y),d.identity(),f.copy(U.matrixWorld),f.premultiply(y),d.extractRotation(f),L.halfWidth.set(U.width*.5,0,0),L.halfHeight.set(0,U.height*.5,0),L.halfWidth.applyMatrix4(d),L.halfHeight.applyMatrix4(d),T++}else if(U.isPointLight){const L=s.point[v];L.position.setFromMatrixPosition(U.matrixWorld),L.position.applyMatrix4(y),v++}else if(U.isHemisphereLight){const L=s.hemi[C];L.direction.setFromMatrixPosition(U.matrixWorld),L.direction.transformDirection(y),C++}}}return{setup:h,setupView:x,state:s}}function av(o){const e=new F2(o),i=[],s=[];function u(_){m.camera=_,i.length=0,s.length=0}function f(_){i.push(_)}function d(_){s.push(_)}function h(){e.setup(i)}function x(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:h,setupLightsView:x,pushLight:f,pushShadow:d}}function H2(o){let e=new WeakMap;function i(u,f=0){const d=e.get(u);let h;return d===void 0?(h=new av(o),e.set(u,[h])):f>=d.length?(h=new av(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const G2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V2=`uniform sampler2D shadow_pass;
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
}`;function X2(o,e,i){let s=new Gp;const u=new Re,f=new Re,d=new sn,h=new c3({depthPacking:s1}),x=new f3,m={},_=i.maxTextureSize,p={[hr]:$n,[$n]:hr,[Zi]:Zi},v=new Ca({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:G2,fragmentShader:V2}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const T=new ti;T.setAttribute("position",new Qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Ie(T,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lv;let S=this.type;this.render=function(N,z,V){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;const R=o.getRenderTarget(),A=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),W=o.state;W.setBlending(Aa),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const st=S!==ba&&this.type===ba,dt=S===ba&&this.type!==ba;for(let ct=0,Y=N.length;ct<Y;ct++){const ot=N[ct],J=ot.shadow;if(J===void 0){de("WebGLShadowMap:",ot,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;u.copy(J.mapSize);const gt=J.getFrameExtents();if(u.multiply(gt),f.copy(J.mapSize),(u.x>_||u.y>_)&&(u.x>_&&(f.x=Math.floor(_/gt.x),u.x=f.x*gt.x,J.mapSize.x=f.x),u.y>_&&(f.y=Math.floor(_/gt.y),u.y=f.y*gt.y,J.mapSize.y=f.y)),J.map===null||st===!0||dt===!0){const Ht=this.type!==ba?{minFilter:fi,magFilter:fi}:{};J.map!==null&&J.map.dispose(),J.map=new Qr(u.x,u.y,Ht),J.map.texture.name=ot.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const xt=J.getViewportCount();for(let Ht=0;Ht<xt;Ht++){const oe=J.getViewport(Ht);d.set(f.x*oe.x,f.y*oe.y,f.x*oe.z,f.y*oe.w),W.viewport(d),J.updateMatrices(ot,Ht),s=J.getFrustum(),L(z,V,J.camera,ot,this.type)}J.isPointLightShadow!==!0&&this.type===ba&&D(J,V),J.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(R,A,G)};function D(N,z){const V=e.update(C);v.defines.VSM_SAMPLES!==N.blurSamples&&(v.defines.VSM_SAMPLES=N.blurSamples,M.defines.VSM_SAMPLES=N.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Qr(u.x,u.y)),v.uniforms.shadow_pass.value=N.map.texture,v.uniforms.resolution.value=N.mapSize,v.uniforms.radius.value=N.radius,o.setRenderTarget(N.mapPass),o.clear(),o.renderBufferDirect(z,null,V,v,C,null),M.uniforms.shadow_pass.value=N.mapPass.texture,M.uniforms.resolution.value=N.mapSize,M.uniforms.radius.value=N.radius,o.setRenderTarget(N.map),o.clear(),o.renderBufferDirect(z,null,V,M,C,null)}function U(N,z,V,R){let A=null;const G=V.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(G!==void 0)A=G;else if(A=V.isPointLight===!0?x:h,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const W=A.uuid,st=z.uuid;let dt=m[W];dt===void 0&&(dt={},m[W]=dt);let ct=dt[st];ct===void 0&&(ct=A.clone(),dt[st]=ct,z.addEventListener("dispose",I)),A=ct}if(A.visible=z.visible,A.wireframe=z.wireframe,R===ba?A.side=z.shadowSide!==null?z.shadowSide:z.side:A.side=z.shadowSide!==null?z.shadowSide:p[z.side],A.alphaMap=z.alphaMap,A.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,A.map=z.map,A.clipShadows=z.clipShadows,A.clippingPlanes=z.clippingPlanes,A.clipIntersection=z.clipIntersection,A.displacementMap=z.displacementMap,A.displacementScale=z.displacementScale,A.displacementBias=z.displacementBias,A.wireframeLinewidth=z.wireframeLinewidth,A.linewidth=z.linewidth,V.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const W=o.properties.get(A);W.light=V}return A}function L(N,z,V,R,A){if(N.visible===!1)return;if(N.layers.test(z.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&A===ba)&&(!N.frustumCulled||s.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,N.matrixWorld);const st=e.update(N),dt=N.material;if(Array.isArray(dt)){const ct=st.groups;for(let Y=0,ot=ct.length;Y<ot;Y++){const J=ct[Y],gt=dt[J.materialIndex];if(gt&&gt.visible){const xt=U(N,gt,R,A);N.onBeforeShadow(o,N,z,V,st,xt,J),o.renderBufferDirect(V,null,st,xt,N,J),N.onAfterShadow(o,N,z,V,st,xt,J)}}}else if(dt.visible){const ct=U(N,dt,R,A);N.onBeforeShadow(o,N,z,V,st,ct,null),o.renderBufferDirect(V,null,st,ct,N,null),N.onAfterShadow(o,N,z,V,st,ct,null)}}const W=N.children;for(let st=0,dt=W.length;st<dt;st++)L(W[st],z,V,R,A)}function I(N){N.target.removeEventListener("dispose",I);for(const V in m){const R=m[V],A=N.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}const k2={[Gh]:Vh,[Xh]:Yh,[kh]:Wh,[eo]:qh,[Vh]:Gh,[Yh]:Xh,[Wh]:kh,[qh]:eo};function q2(o,e){function i(){let H=!1;const Lt=new sn;let Ct=null;const wt=new sn(0,0,0,0);return{setMask:function(bt){Ct!==bt&&!H&&(o.colorMask(bt,bt,bt,bt),Ct=bt)},setLocked:function(bt){H=bt},setClear:function(bt,_t,Xt,ce,We){We===!0&&(bt*=ce,_t*=ce,Xt*=ce),Lt.set(bt,_t,Xt,ce),wt.equals(Lt)===!1&&(o.clearColor(bt,_t,Xt,ce),wt.copy(Lt))},reset:function(){H=!1,Ct=null,wt.set(-1,0,0,0)}}}function s(){let H=!1,Lt=!1,Ct=null,wt=null,bt=null;return{setReversed:function(_t){if(Lt!==_t){const Xt=e.get("EXT_clip_control");_t?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Lt=_t;const ce=bt;bt=null,this.setClear(ce)}},getReversed:function(){return Lt},setTest:function(_t){_t?et(o.DEPTH_TEST):vt(o.DEPTH_TEST)},setMask:function(_t){Ct!==_t&&!H&&(o.depthMask(_t),Ct=_t)},setFunc:function(_t){if(Lt&&(_t=k2[_t]),wt!==_t){switch(_t){case Gh:o.depthFunc(o.NEVER);break;case Vh:o.depthFunc(o.ALWAYS);break;case Xh:o.depthFunc(o.LESS);break;case eo:o.depthFunc(o.LEQUAL);break;case kh:o.depthFunc(o.EQUAL);break;case qh:o.depthFunc(o.GEQUAL);break;case Yh:o.depthFunc(o.GREATER);break;case Wh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}wt=_t}},setLocked:function(_t){H=_t},setClear:function(_t){bt!==_t&&(Lt&&(_t=1-_t),o.clearDepth(_t),bt=_t)},reset:function(){H=!1,Ct=null,wt=null,bt=null,Lt=!1}}}function u(){let H=!1,Lt=null,Ct=null,wt=null,bt=null,_t=null,Xt=null,ce=null,We=null;return{setTest:function(De){H||(De?et(o.STENCIL_TEST):vt(o.STENCIL_TEST))},setMask:function(De){Lt!==De&&!H&&(o.stencilMask(De),Lt=De)},setFunc:function(De,tn,fn){(Ct!==De||wt!==tn||bt!==fn)&&(o.stencilFunc(De,tn,fn),Ct=De,wt=tn,bt=fn)},setOp:function(De,tn,fn){(_t!==De||Xt!==tn||ce!==fn)&&(o.stencilOp(De,tn,fn),_t=De,Xt=tn,ce=fn)},setLocked:function(De){H=De},setClear:function(De){We!==De&&(o.clearStencil(De),We=De)},reset:function(){H=!1,Lt=null,Ct=null,wt=null,bt=null,_t=null,Xt=null,ce=null,We=null}}}const f=new i,d=new s,h=new u,x=new WeakMap,m=new WeakMap;let _={},p={},v=new WeakMap,M=[],T=null,C=!1,y=null,S=null,D=null,U=null,L=null,I=null,N=null,z=new we(0,0,0),V=0,R=!1,A=null,G=null,W=null,st=null,dt=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ot=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),Y=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Y=ot>=2);let gt=null,xt={};const Ht=o.getParameter(o.SCISSOR_BOX),oe=o.getParameter(o.VIEWPORT),ye=new sn().fromArray(Ht),B=new sn().fromArray(oe);function $(H,Lt,Ct,wt){const bt=new Uint8Array(4),_t=o.createTexture();o.bindTexture(H,_t),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Xt=0;Xt<Ct;Xt++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,wt,0,o.RGBA,o.UNSIGNED_BYTE,bt):o.texImage2D(Lt+Xt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,bt);return _t}const k={};k[o.TEXTURE_2D]=$(o.TEXTURE_2D,o.TEXTURE_2D,1),k[o.TEXTURE_CUBE_MAP]=$(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[o.TEXTURE_2D_ARRAY]=$(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),k[o.TEXTURE_3D]=$(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),et(o.DEPTH_TEST),d.setFunc(eo),le(!1),Qt(s_),et(o.CULL_FACE),Be(Aa);function et(H){_[H]!==!0&&(o.enable(H),_[H]=!0)}function vt(H){_[H]!==!1&&(o.disable(H),_[H]=!1)}function Nt(H,Lt){return p[H]!==Lt?(o.bindFramebuffer(H,Lt),p[H]=Lt,H===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Lt),H===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Tt(H,Lt){let Ct=M,wt=!1;if(H){Ct=v.get(Lt),Ct===void 0&&(Ct=[],v.set(Lt,Ct));const bt=H.textures;if(Ct.length!==bt.length||Ct[0]!==o.COLOR_ATTACHMENT0){for(let _t=0,Xt=bt.length;_t<Xt;_t++)Ct[_t]=o.COLOR_ATTACHMENT0+_t;Ct.length=bt.length,wt=!0}}else Ct[0]!==o.BACK&&(Ct[0]=o.BACK,wt=!0);wt&&o.drawBuffers(Ct)}function Mt(H){return T!==H?(o.useProgram(H),T=H,!0):!1}const Gt={[Yr]:o.FUNC_ADD,[LM]:o.FUNC_SUBTRACT,[OM]:o.FUNC_REVERSE_SUBTRACT};Gt[zM]=o.MIN,Gt[PM]=o.MAX;const ie={[IM]:o.ZERO,[BM]:o.ONE,[FM]:o.SRC_COLOR,[Fh]:o.SRC_ALPHA,[qM]:o.SRC_ALPHA_SATURATE,[XM]:o.DST_COLOR,[GM]:o.DST_ALPHA,[HM]:o.ONE_MINUS_SRC_COLOR,[Hh]:o.ONE_MINUS_SRC_ALPHA,[kM]:o.ONE_MINUS_DST_COLOR,[VM]:o.ONE_MINUS_DST_ALPHA,[YM]:o.CONSTANT_COLOR,[WM]:o.ONE_MINUS_CONSTANT_COLOR,[jM]:o.CONSTANT_ALPHA,[ZM]:o.ONE_MINUS_CONSTANT_ALPHA};function Be(H,Lt,Ct,wt,bt,_t,Xt,ce,We,De){if(H===Aa){C===!0&&(vt(o.BLEND),C=!1);return}if(C===!1&&(et(o.BLEND),C=!0),H!==NM){if(H!==y||De!==R){if((S!==Yr||L!==Yr)&&(o.blendEquation(o.FUNC_ADD),S=Yr,L=Yr),De)switch(H){case $s:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case o_:o.blendFunc(o.ONE,o.ONE);break;case l_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case u_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:un("WebGLState: Invalid blending: ",H);break}else switch(H){case $s:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case o_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case l_:un("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case u_:un("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:un("WebGLState: Invalid blending: ",H);break}D=null,U=null,I=null,N=null,z.set(0,0,0),V=0,y=H,R=De}return}bt=bt||Lt,_t=_t||Ct,Xt=Xt||wt,(Lt!==S||bt!==L)&&(o.blendEquationSeparate(Gt[Lt],Gt[bt]),S=Lt,L=bt),(Ct!==D||wt!==U||_t!==I||Xt!==N)&&(o.blendFuncSeparate(ie[Ct],ie[wt],ie[_t],ie[Xt]),D=Ct,U=wt,I=_t,N=Xt),(ce.equals(z)===!1||We!==V)&&(o.blendColor(ce.r,ce.g,ce.b,We),z.copy(ce),V=We),y=H,R=!1}function F(H,Lt){H.side===Zi?vt(o.CULL_FACE):et(o.CULL_FACE);let Ct=H.side===$n;Lt&&(Ct=!Ct),le(Ct),H.blending===$s&&H.transparent===!1?Be(Aa):Be(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),d.setFunc(H.depthFunc),d.setTest(H.depthTest),d.setMask(H.depthWrite),f.setMask(H.colorWrite);const wt=H.stencilWrite;h.setTest(wt),wt&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),It(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?et(o.SAMPLE_ALPHA_TO_COVERAGE):vt(o.SAMPLE_ALPHA_TO_COVERAGE)}function le(H){A!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),A=H)}function Qt(H){H!==DM?(et(o.CULL_FACE),H!==G&&(H===s_?o.cullFace(o.BACK):H===UM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):vt(o.CULL_FACE),G=H}function $t(H){H!==W&&(Y&&o.lineWidth(H),W=H)}function It(H,Lt,Ct){H?(et(o.POLYGON_OFFSET_FILL),(st!==Lt||dt!==Ct)&&(o.polygonOffset(Lt,Ct),st=Lt,dt=Ct)):vt(o.POLYGON_OFFSET_FILL)}function He(H){H?et(o.SCISSOR_TEST):vt(o.SCISSOR_TEST)}function qt(H){H===void 0&&(H=o.TEXTURE0+ct-1),gt!==H&&(o.activeTexture(H),gt=H)}function re(H,Lt,Ct){Ct===void 0&&(gt===null?Ct=o.TEXTURE0+ct-1:Ct=gt);let wt=xt[Ct];wt===void 0&&(wt={type:void 0,texture:void 0},xt[Ct]=wt),(wt.type!==H||wt.texture!==Lt)&&(gt!==Ct&&(o.activeTexture(Ct),gt=Ct),o.bindTexture(H,Lt||k[H]),wt.type=H,wt.texture=Lt)}function O(){const H=xt[gt];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function it(){try{o.compressedTexImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function mt(){try{o.texSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function St(){try{o.texSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function ft(){try{o.compressedTexSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Vt(){try{o.compressedTexSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Ut(){try{o.texStorage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Zt(){try{o.texStorage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Yt(){try{o.texImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function yt(){try{o.texImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Rt(H){ye.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),ye.copy(H))}function te(H){B.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),B.copy(H))}function Jt(H,Lt){let Ct=m.get(Lt);Ct===void 0&&(Ct=new WeakMap,m.set(Lt,Ct));let wt=Ct.get(H);wt===void 0&&(wt=o.getUniformBlockIndex(Lt,H.name),Ct.set(H,wt))}function Bt(H,Lt){const wt=m.get(Lt).get(H);x.get(Lt)!==wt&&(o.uniformBlockBinding(Lt,wt,H.__bindingPointIndex),x.set(Lt,wt))}function se(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},gt=null,xt={},p={},v=new WeakMap,M=[],T=null,C=!1,y=null,S=null,D=null,U=null,L=null,I=null,N=null,z=new we(0,0,0),V=0,R=!1,A=null,G=null,W=null,st=null,dt=null,ye.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:et,disable:vt,bindFramebuffer:Nt,drawBuffers:Tt,useProgram:Mt,setBlending:Be,setMaterial:F,setFlipSided:le,setCullFace:Qt,setLineWidth:$t,setPolygonOffset:It,setScissorTest:He,activeTexture:qt,bindTexture:re,unbindTexture:O,compressedTexImage2D:E,compressedTexImage3D:it,texImage2D:Yt,texImage3D:yt,updateUBOMapping:Jt,uniformBlockBinding:Bt,texStorage2D:Ut,texStorage3D:Zt,texSubImage2D:mt,texSubImage3D:St,compressedTexSubImage2D:ft,compressedTexSubImage3D:Vt,scissor:Rt,viewport:te,reset:se}}function Y2(o,e,i,s,u,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Re,_=new WeakMap;let p;const v=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,E){return M?new OffscreenCanvas(O,E):Mc("canvas")}function C(O,E,it){let mt=1;const St=re(O);if((St.width>it||St.height>it)&&(mt=it/Math.max(St.width,St.height)),mt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ft=Math.floor(mt*St.width),Vt=Math.floor(mt*St.height);p===void 0&&(p=T(ft,Vt));const Ut=E?T(ft,Vt):p;return Ut.width=ft,Ut.height=Vt,Ut.getContext("2d").drawImage(O,0,0,ft,Vt),de("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+ft+"x"+Vt+")."),Ut}else return"data"in O&&de("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),O;return O}function y(O){return O.generateMipmaps}function S(O){o.generateMipmap(O)}function D(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(O,E,it,mt,St=!1){if(O!==null){if(o[O]!==void 0)return o[O];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ft=E;if(E===o.RED&&(it===o.FLOAT&&(ft=o.R32F),it===o.HALF_FLOAT&&(ft=o.R16F),it===o.UNSIGNED_BYTE&&(ft=o.R8)),E===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(ft=o.R8UI),it===o.UNSIGNED_SHORT&&(ft=o.R16UI),it===o.UNSIGNED_INT&&(ft=o.R32UI),it===o.BYTE&&(ft=o.R8I),it===o.SHORT&&(ft=o.R16I),it===o.INT&&(ft=o.R32I)),E===o.RG&&(it===o.FLOAT&&(ft=o.RG32F),it===o.HALF_FLOAT&&(ft=o.RG16F),it===o.UNSIGNED_BYTE&&(ft=o.RG8)),E===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(ft=o.RG8UI),it===o.UNSIGNED_SHORT&&(ft=o.RG16UI),it===o.UNSIGNED_INT&&(ft=o.RG32UI),it===o.BYTE&&(ft=o.RG8I),it===o.SHORT&&(ft=o.RG16I),it===o.INT&&(ft=o.RG32I)),E===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(ft=o.RGB8UI),it===o.UNSIGNED_SHORT&&(ft=o.RGB16UI),it===o.UNSIGNED_INT&&(ft=o.RGB32UI),it===o.BYTE&&(ft=o.RGB8I),it===o.SHORT&&(ft=o.RGB16I),it===o.INT&&(ft=o.RGB32I)),E===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(ft=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(ft=o.RGBA16UI),it===o.UNSIGNED_INT&&(ft=o.RGBA32UI),it===o.BYTE&&(ft=o.RGBA8I),it===o.SHORT&&(ft=o.RGBA16I),it===o.INT&&(ft=o.RGBA32I)),E===o.RGB&&(it===o.UNSIGNED_INT_5_9_9_9_REV&&(ft=o.RGB9_E5),it===o.UNSIGNED_INT_10F_11F_11F_REV&&(ft=o.R11F_G11F_B10F)),E===o.RGBA){const Vt=St?Sc:Oe.getTransfer(mt);it===o.FLOAT&&(ft=o.RGBA32F),it===o.HALF_FLOAT&&(ft=o.RGBA16F),it===o.UNSIGNED_BYTE&&(ft=Vt===Ye?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(ft=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(ft=o.RGB5_A1)}return(ft===o.R16F||ft===o.R32F||ft===o.RG16F||ft===o.RG32F||ft===o.RGBA16F||ft===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ft}function L(O,E){let it;return O?E===null||E===Kr||E===pl?it=o.DEPTH24_STENCIL8:E===Ta?it=o.DEPTH32F_STENCIL8:E===hl&&(it=o.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Kr||E===pl?it=o.DEPTH_COMPONENT24:E===Ta?it=o.DEPTH_COMPONENT32F:E===hl&&(it=o.DEPTH_COMPONENT16),it}function I(O,E){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==fi&&O.minFilter!==Ei?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function N(O){const E=O.target;E.removeEventListener("dispose",N),V(E),E.isVideoTexture&&_.delete(E)}function z(O){const E=O.target;E.removeEventListener("dispose",z),A(E)}function V(O){const E=s.get(O);if(E.__webglInit===void 0)return;const it=O.source,mt=v.get(it);if(mt){const St=mt[E.__cacheKey];St.usedTimes--,St.usedTimes===0&&R(O),Object.keys(mt).length===0&&v.delete(it)}s.remove(O)}function R(O){const E=s.get(O);o.deleteTexture(E.__webglTexture);const it=O.source,mt=v.get(it);delete mt[E.__cacheKey],d.memory.textures--}function A(O){const E=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(E.__webglFramebuffer[mt]))for(let St=0;St<E.__webglFramebuffer[mt].length;St++)o.deleteFramebuffer(E.__webglFramebuffer[mt][St]);else o.deleteFramebuffer(E.__webglFramebuffer[mt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let mt=0;mt<E.__webglFramebuffer.length;mt++)o.deleteFramebuffer(E.__webglFramebuffer[mt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let mt=0;mt<E.__webglColorRenderbuffer.length;mt++)E.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[mt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const it=O.textures;for(let mt=0,St=it.length;mt<St;mt++){const ft=s.get(it[mt]);ft.__webglTexture&&(o.deleteTexture(ft.__webglTexture),d.memory.textures--),s.remove(it[mt])}s.remove(O)}let G=0;function W(){G=0}function st(){const O=G;return O>=u.maxTextures&&de("WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+u.maxTextures),G+=1,O}function dt(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function ct(O,E){const it=s.get(O);if(O.isVideoTexture&&He(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&it.__version!==O.version){const mt=O.image;if(mt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{k(it,O,E);return}}else O.isExternalTexture&&(it.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+E)}function Y(O,E){const it=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){k(it,O,E);return}else O.isExternalTexture&&(it.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+E)}function ot(O,E){const it=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){k(it,O,E);return}i.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+E)}function J(O,E){const it=s.get(O);if(O.version>0&&it.__version!==O.version){et(it,O,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+E)}const gt={[Kh]:o.REPEAT,[Ea]:o.CLAMP_TO_EDGE,[Qh]:o.MIRRORED_REPEAT},xt={[fi]:o.NEAREST,[a1]:o.NEAREST_MIPMAP_NEAREST,[Zu]:o.NEAREST_MIPMAP_LINEAR,[Ei]:o.LINEAR,[ch]:o.LINEAR_MIPMAP_NEAREST,[jr]:o.LINEAR_MIPMAP_LINEAR},Ht={[l1]:o.NEVER,[p1]:o.ALWAYS,[u1]:o.LESS,[yv]:o.LEQUAL,[c1]:o.EQUAL,[h1]:o.GEQUAL,[f1]:o.GREATER,[d1]:o.NOTEQUAL};function oe(O,E){if(E.type===Ta&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ei||E.magFilter===ch||E.magFilter===Zu||E.magFilter===jr||E.minFilter===Ei||E.minFilter===ch||E.minFilter===Zu||E.minFilter===jr)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,gt[E.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,gt[E.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,gt[E.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,xt[E.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,xt[E.minFilter]),E.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Ht[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fi||E.minFilter!==Zu&&E.minFilter!==jr||E.type===Ta&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const it=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,u.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function ye(O,E){let it=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",N));const mt=E.source;let St=v.get(mt);St===void 0&&(St={},v.set(mt,St));const ft=dt(E);if(ft!==O.__cacheKey){St[ft]===void 0&&(St[ft]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,it=!0),St[ft].usedTimes++;const Vt=St[O.__cacheKey];Vt!==void 0&&(St[O.__cacheKey].usedTimes--,Vt.usedTimes===0&&R(E)),O.__cacheKey=ft,O.__webglTexture=St[ft].texture}return it}function B(O,E,it){return Math.floor(Math.floor(O/it)/E)}function $(O,E,it,mt){const ft=O.updateRanges;if(ft.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,it,mt,E.data);else{ft.sort((yt,Rt)=>yt.start-Rt.start);let Vt=0;for(let yt=1;yt<ft.length;yt++){const Rt=ft[Vt],te=ft[yt],Jt=Rt.start+Rt.count,Bt=B(te.start,E.width,4),se=B(Rt.start,E.width,4);te.start<=Jt+1&&Bt===se&&B(te.start+te.count-1,E.width,4)===Bt?Rt.count=Math.max(Rt.count,te.start+te.count-Rt.start):(++Vt,ft[Vt]=te)}ft.length=Vt+1;const Ut=o.getParameter(o.UNPACK_ROW_LENGTH),Zt=o.getParameter(o.UNPACK_SKIP_PIXELS),Yt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let yt=0,Rt=ft.length;yt<Rt;yt++){const te=ft[yt],Jt=Math.floor(te.start/4),Bt=Math.ceil(te.count/4),se=Jt%E.width,H=Math.floor(Jt/E.width),Lt=Bt,Ct=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,se),o.pixelStorei(o.UNPACK_SKIP_ROWS,H),i.texSubImage2D(o.TEXTURE_2D,0,se,H,Lt,Ct,it,mt,E.data)}O.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ut),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Zt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Yt)}}function k(O,E,it){let mt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=o.TEXTURE_3D);const St=ye(O,E),ft=E.source;i.bindTexture(mt,O.__webglTexture,o.TEXTURE0+it);const Vt=s.get(ft);if(ft.version!==Vt.__version||St===!0){i.activeTexture(o.TEXTURE0+it);const Ut=Oe.getPrimaries(Oe.workingColorSpace),Zt=E.colorSpace===ur?null:Oe.getPrimaries(E.colorSpace),Yt=E.colorSpace===ur||Ut===Zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let yt=C(E.image,!1,u.maxTextureSize);yt=qt(E,yt);const Rt=f.convert(E.format,E.colorSpace),te=f.convert(E.type);let Jt=U(E.internalFormat,Rt,te,E.colorSpace,E.isVideoTexture);oe(mt,E);let Bt;const se=E.mipmaps,H=E.isVideoTexture!==!0,Lt=Vt.__version===void 0||St===!0,Ct=ft.dataReady,wt=I(E,yt);if(E.isDepthTexture)Jt=L(E.format===xl,E.type),Lt&&(H?i.texStorage2D(o.TEXTURE_2D,1,Jt,yt.width,yt.height):i.texImage2D(o.TEXTURE_2D,0,Jt,yt.width,yt.height,0,Rt,te,null));else if(E.isDataTexture)if(se.length>0){H&&Lt&&i.texStorage2D(o.TEXTURE_2D,wt,Jt,se[0].width,se[0].height);for(let bt=0,_t=se.length;bt<_t;bt++)Bt=se[bt],H?Ct&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Bt.width,Bt.height,Rt,te,Bt.data):i.texImage2D(o.TEXTURE_2D,bt,Jt,Bt.width,Bt.height,0,Rt,te,Bt.data);E.generateMipmaps=!1}else H?(Lt&&i.texStorage2D(o.TEXTURE_2D,wt,Jt,yt.width,yt.height),Ct&&$(E,yt,Rt,te)):i.texImage2D(o.TEXTURE_2D,0,Jt,yt.width,yt.height,0,Rt,te,yt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){H&&Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,wt,Jt,se[0].width,se[0].height,yt.depth);for(let bt=0,_t=se.length;bt<_t;bt++)if(Bt=se[bt],E.format!==zi)if(Rt!==null)if(H){if(Ct)if(E.layerUpdates.size>0){const Xt=z_(Bt.width,Bt.height,E.format,E.type);for(const ce of E.layerUpdates){const We=Bt.data.subarray(ce*Xt/Bt.data.BYTES_PER_ELEMENT,(ce+1)*Xt/Bt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,ce,Bt.width,Bt.height,1,Rt,We)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Bt.width,Bt.height,yt.depth,Rt,Bt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,bt,Jt,Bt.width,Bt.height,yt.depth,0,Bt.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Ct&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Bt.width,Bt.height,yt.depth,Rt,te,Bt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,bt,Jt,Bt.width,Bt.height,yt.depth,0,Rt,te,Bt.data)}else{H&&Lt&&i.texStorage2D(o.TEXTURE_2D,wt,Jt,se[0].width,se[0].height);for(let bt=0,_t=se.length;bt<_t;bt++)Bt=se[bt],E.format!==zi?Rt!==null?H?Ct&&i.compressedTexSubImage2D(o.TEXTURE_2D,bt,0,0,Bt.width,Bt.height,Rt,Bt.data):i.compressedTexImage2D(o.TEXTURE_2D,bt,Jt,Bt.width,Bt.height,0,Bt.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Ct&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Bt.width,Bt.height,Rt,te,Bt.data):i.texImage2D(o.TEXTURE_2D,bt,Jt,Bt.width,Bt.height,0,Rt,te,Bt.data)}else if(E.isDataArrayTexture)if(H){if(Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,wt,Jt,yt.width,yt.height,yt.depth),Ct)if(E.layerUpdates.size>0){const bt=z_(yt.width,yt.height,E.format,E.type);for(const _t of E.layerUpdates){const Xt=yt.data.subarray(_t*bt/yt.data.BYTES_PER_ELEMENT,(_t+1)*bt/yt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,yt.width,yt.height,1,Rt,te,Xt)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Rt,te,yt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Jt,yt.width,yt.height,yt.depth,0,Rt,te,yt.data);else if(E.isData3DTexture)H?(Lt&&i.texStorage3D(o.TEXTURE_3D,wt,Jt,yt.width,yt.height,yt.depth),Ct&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Rt,te,yt.data)):i.texImage3D(o.TEXTURE_3D,0,Jt,yt.width,yt.height,yt.depth,0,Rt,te,yt.data);else if(E.isFramebufferTexture){if(Lt)if(H)i.texStorage2D(o.TEXTURE_2D,wt,Jt,yt.width,yt.height);else{let bt=yt.width,_t=yt.height;for(let Xt=0;Xt<wt;Xt++)i.texImage2D(o.TEXTURE_2D,Xt,Jt,bt,_t,0,Rt,te,null),bt>>=1,_t>>=1}}else if(se.length>0){if(H&&Lt){const bt=re(se[0]);i.texStorage2D(o.TEXTURE_2D,wt,Jt,bt.width,bt.height)}for(let bt=0,_t=se.length;bt<_t;bt++)Bt=se[bt],H?Ct&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Rt,te,Bt):i.texImage2D(o.TEXTURE_2D,bt,Jt,Rt,te,Bt);E.generateMipmaps=!1}else if(H){if(Lt){const bt=re(yt);i.texStorage2D(o.TEXTURE_2D,wt,Jt,bt.width,bt.height)}Ct&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Rt,te,yt)}else i.texImage2D(o.TEXTURE_2D,0,Jt,Rt,te,yt);y(E)&&S(mt),Vt.__version=ft.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function et(O,E,it){if(E.image.length!==6)return;const mt=ye(O,E),St=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+it);const ft=s.get(St);if(St.version!==ft.__version||mt===!0){i.activeTexture(o.TEXTURE0+it);const Vt=Oe.getPrimaries(Oe.workingColorSpace),Ut=E.colorSpace===ur?null:Oe.getPrimaries(E.colorSpace),Zt=E.colorSpace===ur||Vt===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const Yt=E.isCompressedTexture||E.image[0].isCompressedTexture,yt=E.image[0]&&E.image[0].isDataTexture,Rt=[];for(let _t=0;_t<6;_t++)!Yt&&!yt?Rt[_t]=C(E.image[_t],!0,u.maxCubemapSize):Rt[_t]=yt?E.image[_t].image:E.image[_t],Rt[_t]=qt(E,Rt[_t]);const te=Rt[0],Jt=f.convert(E.format,E.colorSpace),Bt=f.convert(E.type),se=U(E.internalFormat,Jt,Bt,E.colorSpace),H=E.isVideoTexture!==!0,Lt=ft.__version===void 0||mt===!0,Ct=St.dataReady;let wt=I(E,te);oe(o.TEXTURE_CUBE_MAP,E);let bt;if(Yt){H&&Lt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,wt,se,te.width,te.height);for(let _t=0;_t<6;_t++){bt=Rt[_t].mipmaps;for(let Xt=0;Xt<bt.length;Xt++){const ce=bt[Xt];E.format!==zi?Jt!==null?H?Ct&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,0,0,ce.width,ce.height,Jt,ce.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,se,ce.width,ce.height,0,ce.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,0,0,ce.width,ce.height,Jt,Bt,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,se,ce.width,ce.height,0,Jt,Bt,ce.data)}}}else{if(bt=E.mipmaps,H&&Lt){bt.length>0&&wt++;const _t=re(Rt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,wt,se,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(yt){H?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Rt[_t].width,Rt[_t].height,Jt,Bt,Rt[_t].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,se,Rt[_t].width,Rt[_t].height,0,Jt,Bt,Rt[_t].data);for(let Xt=0;Xt<bt.length;Xt++){const We=bt[Xt].image[_t].image;H?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,0,0,We.width,We.height,Jt,Bt,We.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,se,We.width,We.height,0,Jt,Bt,We.data)}}else{H?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Jt,Bt,Rt[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,se,Jt,Bt,Rt[_t]);for(let Xt=0;Xt<bt.length;Xt++){const ce=bt[Xt];H?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,0,0,Jt,Bt,ce.image[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,se,Jt,Bt,ce.image[_t])}}}y(E)&&S(o.TEXTURE_CUBE_MAP),ft.__version=St.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function vt(O,E,it,mt,St,ft){const Vt=f.convert(it.format,it.colorSpace),Ut=f.convert(it.type),Zt=U(it.internalFormat,Vt,Ut,it.colorSpace),Yt=s.get(E),yt=s.get(it);if(yt.__renderTarget=E,!Yt.__hasExternalTextures){const Rt=Math.max(1,E.width>>ft),te=Math.max(1,E.height>>ft);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,ft,Zt,Rt,te,E.depth,0,Vt,Ut,null):i.texImage2D(St,ft,Zt,Rt,te,0,Vt,Ut,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),It(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,St,yt.__webglTexture,0,$t(E)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,St,yt.__webglTexture,ft),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Nt(O,E,it){if(o.bindRenderbuffer(o.RENDERBUFFER,O),E.depthBuffer){const mt=E.depthTexture,St=mt&&mt.isDepthTexture?mt.type:null,ft=L(E.stencilBuffer,St),Vt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=$t(E);It(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ut,ft,E.width,E.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ut,ft,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ft,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Vt,o.RENDERBUFFER,O)}else{const mt=E.textures;for(let St=0;St<mt.length;St++){const ft=mt[St],Vt=f.convert(ft.format,ft.colorSpace),Ut=f.convert(ft.type),Zt=U(ft.internalFormat,Vt,Ut,ft.colorSpace),Yt=$t(E);it&&It(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,Zt,E.width,E.height):It(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Yt,Zt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Zt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(O,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(E.depthTexture);mt.__renderTarget=E,(!mt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ct(E.depthTexture,0);const St=mt.__webglTexture,ft=$t(E);if(E.depthTexture.format===ml)It(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(E.depthTexture.format===xl)It(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Mt(O){const E=s.get(O),it=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const mt=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),mt){const St=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,mt.removeEventListener("dispose",St)};mt.addEventListener("dispose",St),E.__depthDisposeCallback=St}E.__boundDepthTexture=mt}if(O.depthTexture&&!E.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const mt=O.texture.mipmaps;mt&&mt.length>0?Tt(E.__webglFramebuffer[0],O):Tt(E.__webglFramebuffer,O)}else if(it){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]===void 0)E.__webglDepthbuffer[mt]=o.createRenderbuffer(),Nt(E.__webglDepthbuffer[mt],O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ft)}}else{const mt=O.texture.mipmaps;if(mt&&mt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Nt(E.__webglDepthbuffer,O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ft)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Gt(O,E,it){const mt=s.get(O);E!==void 0&&vt(mt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&Mt(O)}function ie(O){const E=O.texture,it=s.get(O),mt=s.get(E);O.addEventListener("dispose",z);const St=O.textures,ft=O.isWebGLCubeRenderTarget===!0,Vt=St.length>1;if(Vt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=E.version,d.memory.textures++),ft){it.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(E.mipmaps&&E.mipmaps.length>0){it.__webglFramebuffer[Ut]=[];for(let Zt=0;Zt<E.mipmaps.length;Zt++)it.__webglFramebuffer[Ut][Zt]=o.createFramebuffer()}else it.__webglFramebuffer[Ut]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ut=0;Ut<E.mipmaps.length;Ut++)it.__webglFramebuffer[Ut]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Vt)for(let Ut=0,Zt=St.length;Ut<Zt;Ut++){const Yt=s.get(St[Ut]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=o.createTexture(),d.memory.textures++)}if(O.samples>0&&It(O)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ut=0;Ut<St.length;Ut++){const Zt=St[Ut];it.__webglColorRenderbuffer[Ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Ut]);const Yt=f.convert(Zt.format,Zt.colorSpace),yt=f.convert(Zt.type),Rt=U(Zt.internalFormat,Yt,yt,Zt.colorSpace,O.isXRRenderTarget===!0),te=$t(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Rt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,it.__webglColorRenderbuffer[Ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),Nt(it.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ft){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),oe(o.TEXTURE_CUBE_MAP,E);for(let Ut=0;Ut<6;Ut++)if(E.mipmaps&&E.mipmaps.length>0)for(let Zt=0;Zt<E.mipmaps.length;Zt++)vt(it.__webglFramebuffer[Ut][Zt],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Zt);else vt(it.__webglFramebuffer[Ut],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);y(E)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Vt){for(let Ut=0,Zt=St.length;Ut<Zt;Ut++){const Yt=St[Ut],yt=s.get(Yt);let Rt=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Rt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Rt,yt.__webglTexture),oe(Rt,Yt),vt(it.__webglFramebuffer,O,Yt,o.COLOR_ATTACHMENT0+Ut,Rt,0),y(Yt)&&S(Rt)}i.unbindTexture()}else{let Ut=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ut=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ut,mt.__webglTexture),oe(Ut,E),E.mipmaps&&E.mipmaps.length>0)for(let Zt=0;Zt<E.mipmaps.length;Zt++)vt(it.__webglFramebuffer[Zt],O,E,o.COLOR_ATTACHMENT0,Ut,Zt);else vt(it.__webglFramebuffer,O,E,o.COLOR_ATTACHMENT0,Ut,0);y(E)&&S(Ut),i.unbindTexture()}O.depthBuffer&&Mt(O)}function Be(O){const E=O.textures;for(let it=0,mt=E.length;it<mt;it++){const St=E[it];if(y(St)){const ft=D(O),Vt=s.get(St).__webglTexture;i.bindTexture(ft,Vt),S(ft),i.unbindTexture()}}}const F=[],le=[];function Qt(O){if(O.samples>0){if(It(O)===!1){const E=O.textures,it=O.width,mt=O.height;let St=o.COLOR_BUFFER_BIT;const ft=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Vt=s.get(O),Ut=E.length>1;if(Ut)for(let Yt=0;Yt<E.length;Yt++)i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);const Zt=O.texture.mipmaps;Zt&&Zt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Yt=0;Yt<E.length;Yt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[Yt]);const yt=s.get(E[Yt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,yt,0)}o.blitFramebuffer(0,0,it,mt,0,0,it,mt,St,o.NEAREST),x===!0&&(F.length=0,le.length=0,F.push(o.COLOR_ATTACHMENT0+Yt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(F.push(ft),le.push(ft),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,le)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,F))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ut)for(let Yt=0;Yt<E.length;Yt++){i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[Yt]);const yt=s.get(E[Yt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.TEXTURE_2D,yt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&x){const E=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function $t(O){return Math.min(u.maxSamples,O.samples)}function It(O){const E=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function He(O){const E=d.render.frame;_.get(O)!==E&&(_.set(O,E),O.update())}function qt(O,E){const it=O.colorSpace,mt=O.format,St=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||it!==ao&&it!==ur&&(Oe.getTransfer(it)===Ye?(mt!==zi||St!==$i)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):un("WebGLTextures: Unsupported texture color space:",it)),E}function re(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=st,this.resetTextureUnits=W,this.setTexture2D=ct,this.setTexture2DArray=Y,this.setTexture3D=ot,this.setTextureCube=J,this.rebindTextures=Gt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=It}function W2(o,e){function i(s,u=ur){let f;const d=Oe.getTransfer(u);if(s===$i)return o.UNSIGNED_BYTE;if(s===Up)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Np)return o.UNSIGNED_SHORT_5_5_5_1;if(s===mv)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===xv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===hv)return o.BYTE;if(s===pv)return o.SHORT;if(s===hl)return o.UNSIGNED_SHORT;if(s===Dp)return o.INT;if(s===Kr)return o.UNSIGNED_INT;if(s===Ta)return o.FLOAT;if(s===so)return o.HALF_FLOAT;if(s===gv)return o.ALPHA;if(s===_v)return o.RGB;if(s===zi)return o.RGBA;if(s===ml)return o.DEPTH_COMPONENT;if(s===xl)return o.DEPTH_STENCIL;if(s===vv)return o.RED;if(s===Lp)return o.RED_INTEGER;if(s===Op)return o.RG;if(s===zp)return o.RG_INTEGER;if(s===Pp)return o.RGBA_INTEGER;if(s===mc||s===xc||s===gc||s===_c)if(d===Ye)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===mc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===xc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===gc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===_c)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===mc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===xc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===gc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===_c)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Jh||s===$h||s===tp||s===ep)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Jh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===$h)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===tp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===ep)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===np||s===ip||s===ap)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===np||s===ip)return d===Ye?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===ap)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===rp||s===sp||s===op||s===lp||s===up||s===cp||s===fp||s===dp||s===hp||s===pp||s===mp||s===xp||s===gp||s===_p)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===rp)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===sp)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===op)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===lp)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===up)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===cp)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===fp)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===dp)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===hp)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===pp)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===mp)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===xp)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===gp)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===_p)return d===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===vp||s===Sp||s===yp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===vp)return d===Ye?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Sp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===yp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Mp||s===bp||s===Ep||s===Tp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Mp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===bp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ep)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Tp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===pl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const j2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z2=`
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

}`;class K2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Nv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Ca({vertexShader:j2,fragmentShader:Z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ie(new Ml(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q2 extends oo{constructor(e,i){super();const s=this;let u=null,f=1,d=null,h="local-floor",x=1,m=null,_=null,p=null,v=null,M=null,T=null;const C=typeof XRWebGLBinding<"u",y=new K2,S={},D=i.getContextAttributes();let U=null,L=null;const I=[],N=[],z=new Re;let V=null;const R=new bi;R.viewport=new sn;const A=new bi;A.viewport=new sn;const G=[R,A],W=new m3;let st=null,dt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let et=I[k];return et===void 0&&(et=new Uh,I[k]=et),et.getTargetRaySpace()},this.getControllerGrip=function(k){let et=I[k];return et===void 0&&(et=new Uh,I[k]=et),et.getGripSpace()},this.getHand=function(k){let et=I[k];return et===void 0&&(et=new Uh,I[k]=et),et.getHandSpace()};function ct(k){const et=N.indexOf(k.inputSource);if(et===-1)return;const vt=I[et];vt!==void 0&&(vt.update(k.inputSource,k.frame,m||d),vt.dispatchEvent({type:k.type,data:k.inputSource}))}function Y(){u.removeEventListener("select",ct),u.removeEventListener("selectstart",ct),u.removeEventListener("selectend",ct),u.removeEventListener("squeeze",ct),u.removeEventListener("squeezestart",ct),u.removeEventListener("squeezeend",ct),u.removeEventListener("end",Y),u.removeEventListener("inputsourceschange",ot);for(let k=0;k<I.length;k++){const et=N[k];et!==null&&(N[k]=null,I[k].disconnect(et))}st=null,dt=null,y.reset();for(const k in S)delete S[k];e.setRenderTarget(U),M=null,v=null,p=null,u=null,L=null,$.stop(),s.isPresenting=!1,e.setPixelRatio(V),e.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){f=k,s.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){h=k,s.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(k){m=k},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return p===null&&C&&(p=new XRWebGLBinding(u,i)),p},this.getFrame=function(){return T},this.getSession=function(){return u},this.setSession=async function(k){if(u=k,u!==null){if(U=e.getRenderTarget(),u.addEventListener("select",ct),u.addEventListener("selectstart",ct),u.addEventListener("selectend",ct),u.addEventListener("squeeze",ct),u.addEventListener("squeezestart",ct),u.addEventListener("squeezeend",ct),u.addEventListener("end",Y),u.addEventListener("inputsourceschange",ot),D.xrCompatible!==!0&&await i.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(z),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Nt=null,Tt=null;D.depth&&(Tt=D.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,vt=D.stencil?xl:ml,Nt=D.stencil?pl:Kr);const Mt={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:f};p=this.getBinding(),v=p.createProjectionLayer(Mt),u.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new Qr(v.textureWidth,v.textureHeight,{format:zi,type:$i,depthTexture:new Uv(v.textureWidth,v.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const vt={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,i,vt),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new Qr(M.framebufferWidth,M.framebufferHeight,{format:zi,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(x),m=null,d=await u.requestReferenceSpace(h),$.setContext(u),$.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot(k){for(let et=0;et<k.removed.length;et++){const vt=k.removed[et],Nt=N.indexOf(vt);Nt>=0&&(N[Nt]=null,I[Nt].disconnect(vt))}for(let et=0;et<k.added.length;et++){const vt=k.added[et];let Nt=N.indexOf(vt);if(Nt===-1){for(let Mt=0;Mt<I.length;Mt++)if(Mt>=N.length){N.push(vt),Nt=Mt;break}else if(N[Mt]===null){N[Mt]=vt,Nt=Mt;break}if(Nt===-1)break}const Tt=I[Nt];Tt&&Tt.connect(vt)}}const J=new at,gt=new at;function xt(k,et,vt){J.setFromMatrixPosition(et.matrixWorld),gt.setFromMatrixPosition(vt.matrixWorld);const Nt=J.distanceTo(gt),Tt=et.projectionMatrix.elements,Mt=vt.projectionMatrix.elements,Gt=Tt[14]/(Tt[10]-1),ie=Tt[14]/(Tt[10]+1),Be=(Tt[9]+1)/Tt[5],F=(Tt[9]-1)/Tt[5],le=(Tt[8]-1)/Tt[0],Qt=(Mt[8]+1)/Mt[0],$t=Gt*le,It=Gt*Qt,He=Nt/(-le+Qt),qt=He*-le;if(et.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(qt),k.translateZ(He),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Tt[10]===-1)k.projectionMatrix.copy(et.projectionMatrix),k.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const re=Gt+He,O=ie+He,E=$t-qt,it=It+(Nt-qt),mt=Be*ie/O*re,St=F*ie/O*re;k.projectionMatrix.makePerspective(E,it,mt,St,re,O),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Ht(k,et){et===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(et.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(u===null)return;let et=k.near,vt=k.far;y.texture!==null&&(y.depthNear>0&&(et=y.depthNear),y.depthFar>0&&(vt=y.depthFar)),W.near=A.near=R.near=et,W.far=A.far=R.far=vt,(st!==W.near||dt!==W.far)&&(u.updateRenderState({depthNear:W.near,depthFar:W.far}),st=W.near,dt=W.far),W.layers.mask=k.layers.mask|6,R.layers.mask=W.layers.mask&3,A.layers.mask=W.layers.mask&5;const Nt=k.parent,Tt=W.cameras;Ht(W,Nt);for(let Mt=0;Mt<Tt.length;Mt++)Ht(Tt[Mt],Nt);Tt.length===2?xt(W,R,A):W.projectionMatrix.copy(R.projectionMatrix),oe(k,W,Nt)};function oe(k,et,vt){vt===null?k.matrix.copy(et.matrixWorld):(k.matrix.copy(vt.matrixWorld),k.matrix.invert(),k.matrix.multiply(et.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(et.projectionMatrix),k.projectionMatrixInverse.copy(et.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=_l*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(v===null&&M===null))return x},this.setFoveation=function(k){x=k,v!==null&&(v.fixedFoveation=k),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=k)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(W)},this.getCameraTexture=function(k){return S[k]};let ye=null;function B(k,et){if(_=et.getViewerPose(m||d),T=et,_!==null){const vt=_.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let Nt=!1;vt.length!==W.cameras.length&&(W.cameras.length=0,Nt=!0);for(let ie=0;ie<vt.length;ie++){const Be=vt[ie];let F=null;if(M!==null)F=M.getViewport(Be);else{const Qt=p.getViewSubImage(v,Be);F=Qt.viewport,ie===0&&(e.setRenderTargetTextures(L,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(L))}let le=G[ie];le===void 0&&(le=new bi,le.layers.enable(ie),le.viewport=new sn,G[ie]=le),le.matrix.fromArray(Be.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Be.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(F.x,F.y,F.width,F.height),ie===0&&(W.matrix.copy(le.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Nt===!0&&W.cameras.push(le)}const Tt=u.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&C){p=s.getBinding();const ie=p.getDepthInformation(vt[0]);ie&&ie.isValid&&ie.texture&&y.init(ie,u.renderState)}if(Tt&&Tt.includes("camera-access")&&C){e.state.unbindTexture(),p=s.getBinding();for(let ie=0;ie<vt.length;ie++){const Be=vt[ie].camera;if(Be){let F=S[Be];F||(F=new Nv,S[Be]=F);const le=p.getCameraImage(Be);F.sourceTexture=le}}}}for(let vt=0;vt<I.length;vt++){const Nt=N[vt],Tt=I[vt];Nt!==null&&Tt!==void 0&&Tt.update(Nt,et,m||d)}ye&&ye(k,et),et.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:et}),T=null}const $=new zv;$.setAnimationLoop(B),this.setAnimationLoop=function(k){ye=k},this.dispose=function(){}}}const Xr=new ta,J2=new cn;function $2(o,e){function i(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,Cv(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,D,U,L){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),p(y,S)):S.isMeshPhongMaterial?(f(y,S),_(y,S)):S.isMeshStandardMaterial?(f(y,S),v(y,S),S.isMeshPhysicalMaterial&&M(y,S,L)):S.isMeshMatcapMaterial?(f(y,S),T(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),C(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(d(y,S),S.isLineDashedMaterial&&h(y,S)):S.isPointsMaterial?x(y,S,D,U):S.isSpriteMaterial?m(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,i(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===$n&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,i(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===$n&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,i(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,i(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const D=e.get(S),U=D.envMap,L=D.envMapRotation;U&&(y.envMap.value=U,Xr.copy(L),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),y.envMapRotation.value.setFromMatrix4(J2.makeRotationFromEuler(Xr)),y.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,y.aoMapTransform))}function d(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform))}function h(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function x(y,S,D,U){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*D,y.scale.value=U*.5,S.map&&(y.map.value=S.map,i(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function m(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function _(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function p(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function v(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,D){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===$n&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=D.texture,y.transmissionSamplerSize.value.set(D.width,D.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,S){S.matcap&&(y.matcap.value=S.matcap)}function C(y,S){const D=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(D.matrixWorld),y.nearDistance.value=D.shadow.camera.near,y.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function tA(o,e,i,s){let u={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function x(D,U){const L=U.program;s.uniformBlockBinding(D,L)}function m(D,U){let L=u[D.id];L===void 0&&(T(D),L=_(D),u[D.id]=L,D.addEventListener("dispose",y));const I=U.program;s.updateUBOMapping(D,I);const N=e.render.frame;f[D.id]!==N&&(v(D),f[D.id]=N)}function _(D){const U=p();D.__bindingPointIndex=U;const L=o.createBuffer(),I=D.__size,N=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,L),o.bufferData(o.UNIFORM_BUFFER,I,N),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,L),L}function p(){for(let D=0;D<h;D++)if(d.indexOf(D)===-1)return d.push(D),D;return un("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(D){const U=u[D.id],L=D.uniforms,I=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let N=0,z=L.length;N<z;N++){const V=Array.isArray(L[N])?L[N]:[L[N]];for(let R=0,A=V.length;R<A;R++){const G=V[R];if(M(G,N,R,I)===!0){const W=G.__offset,st=Array.isArray(G.value)?G.value:[G.value];let dt=0;for(let ct=0;ct<st.length;ct++){const Y=st[ct],ot=C(Y);typeof Y=="number"||typeof Y=="boolean"?(G.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,W+dt,G.__data)):Y.isMatrix3?(G.__data[0]=Y.elements[0],G.__data[1]=Y.elements[1],G.__data[2]=Y.elements[2],G.__data[3]=0,G.__data[4]=Y.elements[3],G.__data[5]=Y.elements[4],G.__data[6]=Y.elements[5],G.__data[7]=0,G.__data[8]=Y.elements[6],G.__data[9]=Y.elements[7],G.__data[10]=Y.elements[8],G.__data[11]=0):(Y.toArray(G.__data,dt),dt+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,W,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(D,U,L,I){const N=D.value,z=U+"_"+L;if(I[z]===void 0)return typeof N=="number"||typeof N=="boolean"?I[z]=N:I[z]=N.clone(),!0;{const V=I[z];if(typeof N=="number"||typeof N=="boolean"){if(V!==N)return I[z]=N,!0}else if(V.equals(N)===!1)return V.copy(N),!0}return!1}function T(D){const U=D.uniforms;let L=0;const I=16;for(let z=0,V=U.length;z<V;z++){const R=Array.isArray(U[z])?U[z]:[U[z]];for(let A=0,G=R.length;A<G;A++){const W=R[A],st=Array.isArray(W.value)?W.value:[W.value];for(let dt=0,ct=st.length;dt<ct;dt++){const Y=st[dt],ot=C(Y),J=L%I,gt=J%ot.boundary,xt=J+gt;L+=gt,xt!==0&&I-xt<ot.storage&&(L+=I-xt),W.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=L,L+=ot.storage}}}const N=L%I;return N>0&&(L+=I-N),D.__size=L,D.__cache={},this}function C(D){const U={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(U.boundary=4,U.storage=4):D.isVector2?(U.boundary=8,U.storage=8):D.isVector3||D.isColor?(U.boundary=16,U.storage=12):D.isVector4?(U.boundary=16,U.storage=16):D.isMatrix3?(U.boundary=48,U.storage=48):D.isMatrix4?(U.boundary=64,U.storage=64):D.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):de("WebGLRenderer: Unsupported uniform value type.",D),U}function y(D){const U=D.target;U.removeEventListener("dispose",y);const L=d.indexOf(U.__bindingPointIndex);d.splice(L,1),o.deleteBuffer(u[U.id]),delete u[U.id],delete f[U.id]}function S(){for(const D in u)o.deleteBuffer(u[D]);d=[],u={},f={}}return{bind:x,update:m,dispose:S}}const eA=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Ma=null;function nA(){return Ma===null&&(Ma=new r3(eA,32,32,Op,so),Ma.minFilter=Ei,Ma.magFilter=Ei,Ma.wrapS=Ea,Ma.wrapT=Ea,Ma.generateMipmaps=!1,Ma.needsUpdate=!0),Ma}class iA{constructor(e={}){const{canvas:i=m1(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const T=new Set([Pp,zp,Lp]),C=new Set([$i,Kr,hl,pl,Up,Np]),y=new Uint32Array(4),S=new Int32Array(4);let D=null,U=null;const L=[],I=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let z=!1;this._outputColorSpace=Jn;let V=0,R=0,A=null,G=-1,W=null;const st=new sn,dt=new sn;let ct=null;const Y=new we(0);let ot=0,J=i.width,gt=i.height,xt=1,Ht=null,oe=null;const ye=new sn(0,0,J,gt),B=new sn(0,0,J,gt);let $=!1;const k=new Gp;let et=!1,vt=!1;const Nt=new cn,Tt=new at,Mt=new sn,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function Be(){return A===null?xt:1}let F=s;function le(w,K){return i.getContext(w,K)}try{const w={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:x,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${wp}`),i.addEventListener("webglcontextlost",bt,!1),i.addEventListener("webglcontextrestored",_t,!1),i.addEventListener("webglcontextcreationerror",Xt,!1),F===null){const K="webgl2";if(F=le(K,w),F===null)throw le(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw w("WebGLRenderer: "+w.message),w}let Qt,$t,It,He,qt,re,O,E,it,mt,St,ft,Vt,Ut,Zt,Yt,yt,Rt,te,Jt,Bt,se,H,Lt;function Ct(){Qt=new fT(F),Qt.init(),se=new W2(F,Qt),$t=new nT(F,Qt,e,se),It=new q2(F,Qt),$t.reversedDepthBuffer&&v&&It.buffers.depth.setReversed(!0),He=new pT(F),qt=new N2,re=new Y2(F,Qt,It,qt,$t,se,He),O=new aT(N),E=new cT(N),it=new _3(F),H=new tT(F,it),mt=new dT(F,it,He,H),St=new xT(F,mt,it,He),te=new mT(F,$t,re),Yt=new iT(qt),ft=new U2(N,O,E,Qt,$t,H,Yt),Vt=new $2(N,qt),Ut=new O2,Zt=new H2(Qt),Rt=new $E(N,O,E,It,St,M,x),yt=new X2(N,St,$t),Lt=new tA(F,He,$t,It),Jt=new eT(F,Qt,He),Bt=new hT(F,Qt,He),He.programs=ft.programs,N.capabilities=$t,N.extensions=Qt,N.properties=qt,N.renderLists=Ut,N.shadowMap=yt,N.state=It,N.info=He}Ct();const wt=new Q2(N,F);this.xr=wt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=Qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(w){w!==void 0&&(xt=w,this.setSize(J,gt,!1))},this.getSize=function(w){return w.set(J,gt)},this.setSize=function(w,K,lt=!0){if(wt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}J=w,gt=K,i.width=Math.floor(w*xt),i.height=Math.floor(K*xt),lt===!0&&(i.style.width=w+"px",i.style.height=K+"px"),this.setViewport(0,0,w,K)},this.getDrawingBufferSize=function(w){return w.set(J*xt,gt*xt).floor()},this.setDrawingBufferSize=function(w,K,lt){J=w,gt=K,xt=lt,i.width=Math.floor(w*lt),i.height=Math.floor(K*lt),this.setViewport(0,0,w,K)},this.getCurrentViewport=function(w){return w.copy(st)},this.getViewport=function(w){return w.copy(ye)},this.setViewport=function(w,K,lt,ut){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,K,lt,ut),It.viewport(st.copy(ye).multiplyScalar(xt).round())},this.getScissor=function(w){return w.copy(B)},this.setScissor=function(w,K,lt,ut){w.isVector4?B.set(w.x,w.y,w.z,w.w):B.set(w,K,lt,ut),It.scissor(dt.copy(B).multiplyScalar(xt).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(w){It.setScissorTest($=w)},this.setOpaqueSort=function(w){Ht=w},this.setTransparentSort=function(w){oe=w},this.getClearColor=function(w){return w.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(w=!0,K=!0,lt=!0){let ut=0;if(w){let Q=!1;if(A!==null){const Et=A.texture.format;Q=T.has(Et)}if(Q){const Et=A.texture.type,At=C.has(Et),Ot=Rt.getClearColor(),Pt=Rt.getClearAlpha(),ee=Ot.r,ae=Ot.g,Kt=Ot.b;At?(y[0]=ee,y[1]=ae,y[2]=Kt,y[3]=Pt,F.clearBufferuiv(F.COLOR,0,y)):(S[0]=ee,S[1]=ae,S[2]=Kt,S[3]=Pt,F.clearBufferiv(F.COLOR,0,S))}else ut|=F.COLOR_BUFFER_BIT}K&&(ut|=F.DEPTH_BUFFER_BIT),lt&&(ut|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",bt,!1),i.removeEventListener("webglcontextrestored",_t,!1),i.removeEventListener("webglcontextcreationerror",Xt,!1),Rt.dispose(),Ut.dispose(),Zt.dispose(),qt.dispose(),O.dispose(),E.dispose(),St.dispose(),H.dispose(),Lt.dispose(),ft.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",bl),wt.removeEventListener("sessionend",El),ea.stop()};function bt(w){w.preventDefault(),p_("WebGLRenderer: Context Lost."),z=!0}function _t(){p_("WebGLRenderer: Context Restored."),z=!1;const w=He.autoReset,K=yt.enabled,lt=yt.autoUpdate,ut=yt.needsUpdate,Q=yt.type;Ct(),He.autoReset=w,yt.enabled=K,yt.autoUpdate=lt,yt.needsUpdate=ut,yt.type=Q}function Xt(w){un("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ce(w){const K=w.target;K.removeEventListener("dispose",ce),We(K)}function We(w){De(w),qt.remove(w)}function De(w){const K=qt.get(w).programs;K!==void 0&&(K.forEach(function(lt){ft.releaseProgram(lt)}),w.isShaderMaterial&&ft.releaseShaderCache(w))}this.renderBufferDirect=function(w,K,lt,ut,Q,Et){K===null&&(K=Gt);const At=Q.isMesh&&Q.matrixWorld.determinant()<0,Ot=Al(w,K,lt,ut,Q);It.setMaterial(ut,At);let Pt=lt.index,ee=1;if(ut.wireframe===!0){if(Pt=mt.getWireframeAttribute(lt),Pt===void 0)return;ee=2}const ae=lt.drawRange,Kt=lt.attributes.position;let _e=ae.start*ee,Ue=(ae.start+ae.count)*ee;Et!==null&&(_e=Math.max(_e,Et.start*ee),Ue=Math.min(Ue,(Et.start+Et.count)*ee)),Pt!==null?(_e=Math.max(_e,0),Ue=Math.min(Ue,Pt.count)):Kt!=null&&(_e=Math.max(_e,0),Ue=Math.min(Ue,Kt.count));const je=Ue-_e;if(je<0||je===1/0)return;H.setup(Q,ut,Ot,lt,Pt);let Ze,Ce=Jt;if(Pt!==null&&(Ze=it.get(Pt),Ce=Bt,Ce.setIndex(Ze)),Q.isMesh)ut.wireframe===!0?(It.setLineWidth(ut.wireframeLinewidth*Be()),Ce.setMode(F.LINES)):Ce.setMode(F.TRIANGLES);else if(Q.isLine){let Wt=ut.linewidth;Wt===void 0&&(Wt=1),It.setLineWidth(Wt*Be()),Q.isLineSegments?Ce.setMode(F.LINES):Q.isLineLoop?Ce.setMode(F.LINE_LOOP):Ce.setMode(F.LINE_STRIP)}else Q.isPoints?Ce.setMode(F.POINTS):Q.isSprite&&Ce.setMode(F.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)gl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Wt=Q._multiDrawStarts,Ge=Q._multiDrawCounts,ve=Q._multiDrawCount,Le=Pt?it.get(Pt).bytesPerElement:1,na=qt.get(ut).currentProgram.getUniforms();for(let Ln=0;Ln<ve;Ln++)na.setValue(F,"_gl_DrawID",Ln),Ce.render(Wt[Ln]/Le,Ge[Ln])}else if(Q.isInstancedMesh)Ce.renderInstances(_e,je,Q.count);else if(lt.isInstancedBufferGeometry){const Wt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Ge=Math.min(lt.instanceCount,Wt);Ce.renderInstances(_e,je,Ge)}else Ce.render(_e,je)};function tn(w,K,lt){w.transparent===!0&&w.side===Zi&&w.forceSinglePass===!1?(w.side=$n,w.needsUpdate=!0,Pi(w,K,lt),w.side=hr,w.needsUpdate=!0,Pi(w,K,lt),w.side=Zi):Pi(w,K,lt)}this.compile=function(w,K,lt=null){lt===null&&(lt=w),U=Zt.get(lt),U.init(K),I.push(U),lt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(U.pushLight(Q),Q.castShadow&&U.pushShadow(Q))}),w!==lt&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(U.pushLight(Q),Q.castShadow&&U.pushShadow(Q))}),U.setupLights();const ut=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Et=Q.material;if(Et)if(Array.isArray(Et))for(let At=0;At<Et.length;At++){const Ot=Et[At];tn(Ot,lt,Q),ut.add(Ot)}else tn(Et,lt,Q),ut.add(Et)}),U=I.pop(),ut},this.compileAsync=function(w,K,lt=null){const ut=this.compile(w,K,lt);return new Promise(Q=>{function Et(){if(ut.forEach(function(At){qt.get(At).currentProgram.isReady()&&ut.delete(At)}),ut.size===0){Q(w);return}setTimeout(Et,10)}Qt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let fn=null;function Bn(w){fn&&fn(w)}function bl(){ea.stop()}function El(){ea.start()}const ea=new zv;ea.setAnimationLoop(Bn),typeof self<"u"&&ea.setContext(self),this.setAnimationLoop=function(w){fn=w,wt.setAnimationLoop(w),w===null?ea.stop():ea.start()},wt.addEventListener("sessionstart",bl),wt.addEventListener("sessionend",El),this.render=function(w,K){if(K!==void 0&&K.isCamera!==!0){un("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(K),K=wt.getCamera()),w.isScene===!0&&w.onBeforeRender(N,w,K,A),U=Zt.get(w,I.length),U.init(K),I.push(U),Nt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k.setFromProjectionMatrix(Nt,Ki,K.reversedDepth),vt=this.localClippingEnabled,et=Yt.init(this.clippingPlanes,vt),D=Ut.get(w,L.length),D.init(),L.push(D),wt.enabled===!0&&wt.isPresenting===!0){const Et=N.xr.getDepthSensingMesh();Et!==null&&wa(Et,K,-1/0,N.sortObjects)}wa(w,K,0,N.sortObjects),D.finish(),N.sortObjects===!0&&D.sort(Ht,oe),ie=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,ie&&Rt.addToRenderList(D,w),this.info.render.frame++,et===!0&&Yt.beginShadows();const lt=U.state.shadowsArray;yt.render(lt,w,K),et===!0&&Yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=D.opaque,Q=D.transmissive;if(U.setupLights(),K.isArrayCamera){const Et=K.cameras;if(Q.length>0)for(let At=0,Ot=Et.length;At<Ot;At++){const Pt=Et[At];mr(ut,Q,w,Pt)}ie&&Rt.render(w);for(let At=0,Ot=Et.length;At<Ot;At++){const Pt=Et[At];pr(D,w,Pt,Pt.viewport)}}else Q.length>0&&mr(ut,Q,w,K),ie&&Rt.render(w),pr(D,w,K);A!==null&&R===0&&(re.updateMultisampleRenderTarget(A),re.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(N,w,K),H.resetDefaultState(),G=-1,W=null,I.pop(),I.length>0?(U=I[I.length-1],et===!0&&Yt.setGlobalState(N.clippingPlanes,U.state.camera)):U=null,L.pop(),L.length>0?D=L[L.length-1]:D=null};function wa(w,K,lt,ut){if(w.visible===!1)return;if(w.layers.test(K.layers)){if(w.isGroup)lt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(K);else if(w.isLight)U.pushLight(w),w.castShadow&&U.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||k.intersectsSprite(w)){ut&&Mt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Nt);const At=St.update(w),Ot=w.material;Ot.visible&&D.push(w,At,Ot,lt,Mt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||k.intersectsObject(w))){const At=St.update(w),Ot=w.material;if(ut&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Mt.copy(w.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Mt.copy(At.boundingSphere.center)),Mt.applyMatrix4(w.matrixWorld).applyMatrix4(Nt)),Array.isArray(Ot)){const Pt=At.groups;for(let ee=0,ae=Pt.length;ee<ae;ee++){const Kt=Pt[ee],_e=Ot[Kt.materialIndex];_e&&_e.visible&&D.push(w,At,_e,lt,Mt.z,Kt)}}else Ot.visible&&D.push(w,At,Ot,lt,Mt.z,null)}}const Et=w.children;for(let At=0,Ot=Et.length;At<Ot;At++)wa(Et[At],K,lt,ut)}function pr(w,K,lt,ut){const{opaque:Q,transmissive:Et,transparent:At}=w;U.setupLightsView(lt),et===!0&&Yt.setGlobalState(N.clippingPlanes,lt),ut&&It.viewport(st.copy(ut)),Q.length>0&&di(Q,K,lt),Et.length>0&&di(Et,K,lt),At.length>0&&di(At,K,lt),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function mr(w,K,lt,ut){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;U.state.transmissionRenderTarget[ut.id]===void 0&&(U.state.transmissionRenderTarget[ut.id]=new Qr(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?so:$i,minFilter:jr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Et=U.state.transmissionRenderTarget[ut.id],At=ut.viewport||st;Et.setSize(At.z*N.transmissionResolutionScale,At.w*N.transmissionResolutionScale);const Ot=N.getRenderTarget(),Pt=N.getActiveCubeFace(),ee=N.getActiveMipmapLevel();N.setRenderTarget(Et),N.getClearColor(Y),ot=N.getClearAlpha(),ot<1&&N.setClearColor(16777215,.5),N.clear(),ie&&Rt.render(lt);const ae=N.toneMapping;N.toneMapping=fr;const Kt=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),U.setupLightsView(ut),et===!0&&Yt.setGlobalState(N.clippingPlanes,ut),di(w,lt,ut),re.updateMultisampleRenderTarget(Et),re.updateRenderTargetMipmap(Et),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let Ue=0,je=K.length;Ue<je;Ue++){const Ze=K[Ue],{object:Ce,geometry:Wt,material:Ge,group:ve}=Ze;if(Ge.side===Zi&&Ce.layers.test(ut.layers)){const Le=Ge.side;Ge.side=$n,Ge.needsUpdate=!0,xr(Ce,lt,ut,Wt,Ge,ve),Ge.side=Le,Ge.needsUpdate=!0,_e=!0}}_e===!0&&(re.updateMultisampleRenderTarget(Et),re.updateRenderTargetMipmap(Et))}N.setRenderTarget(Ot,Pt,ee),N.setClearColor(Y,ot),Kt!==void 0&&(ut.viewport=Kt),N.toneMapping=ae}function di(w,K,lt){const ut=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,Et=w.length;Q<Et;Q++){const At=w[Q],{object:Ot,geometry:Pt,group:ee}=At;let ae=At.material;ae.allowOverride===!0&&ut!==null&&(ae=ut),Ot.layers.test(lt.layers)&&xr(Ot,K,lt,Pt,ae,ee)}}function xr(w,K,lt,ut,Q,Et){w.onBeforeRender(N,K,lt,ut,Q,Et),w.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(N,K,lt,ut,w,Et),Q.transparent===!0&&Q.side===Zi&&Q.forceSinglePass===!1?(Q.side=$n,Q.needsUpdate=!0,N.renderBufferDirect(lt,K,ut,Q,w,Et),Q.side=hr,Q.needsUpdate=!0,N.renderBufferDirect(lt,K,ut,Q,w,Et),Q.side=Zi):N.renderBufferDirect(lt,K,ut,Q,w,Et),w.onAfterRender(N,K,lt,ut,Q,Et)}function Pi(w,K,lt){K.isScene!==!0&&(K=Gt);const ut=qt.get(w),Q=U.state.lights,Et=U.state.shadowsArray,At=Q.state.version,Ot=ft.getParameters(w,Q.state,Et,K,lt),Pt=ft.getProgramCacheKey(Ot);let ee=ut.programs;ut.environment=w.isMeshStandardMaterial?K.environment:null,ut.fog=K.fog,ut.envMap=(w.isMeshStandardMaterial?E:O).get(w.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&w.envMap===null?K.environmentRotation:w.envMapRotation,ee===void 0&&(w.addEventListener("dispose",ce),ee=new Map,ut.programs=ee);let ae=ee.get(Pt);if(ae!==void 0){if(ut.currentProgram===ae&&ut.lightsStateVersion===At)return Tl(w,Ot),ae}else Ot.uniforms=ft.getUniforms(w),w.onBeforeCompile(Ot,N),ae=ft.acquireProgram(Ot,Pt),ee.set(Pt,ae),ut.uniforms=Ot.uniforms;const Kt=ut.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Kt.clippingPlanes=Yt.uniform),Tl(w,Ot),ut.needsLights=gr(w),ut.lightsStateVersion=At,ut.needsLights&&(Kt.ambientLightColor.value=Q.state.ambient,Kt.lightProbe.value=Q.state.probe,Kt.directionalLights.value=Q.state.directional,Kt.directionalLightShadows.value=Q.state.directionalShadow,Kt.spotLights.value=Q.state.spot,Kt.spotLightShadows.value=Q.state.spotShadow,Kt.rectAreaLights.value=Q.state.rectArea,Kt.ltc_1.value=Q.state.rectAreaLTC1,Kt.ltc_2.value=Q.state.rectAreaLTC2,Kt.pointLights.value=Q.state.point,Kt.pointLightShadows.value=Q.state.pointShadow,Kt.hemisphereLights.value=Q.state.hemi,Kt.directionalShadowMap.value=Q.state.directionalShadowMap,Kt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Kt.spotShadowMap.value=Q.state.spotShadowMap,Kt.spotLightMatrix.value=Q.state.spotLightMatrix,Kt.spotLightMap.value=Q.state.spotLightMap,Kt.pointShadowMap.value=Q.state.pointShadowMap,Kt.pointShadowMatrix.value=Q.state.pointShadowMatrix),ut.currentProgram=ae,ut.uniformsList=null,ae}function co(w){if(w.uniformsList===null){const K=w.currentProgram.getUniforms();w.uniformsList=vc.seqWithValue(K.seq,w.uniforms)}return w.uniformsList}function Tl(w,K){const lt=qt.get(w);lt.outputColorSpace=K.outputColorSpace,lt.batching=K.batching,lt.batchingColor=K.batchingColor,lt.instancing=K.instancing,lt.instancingColor=K.instancingColor,lt.instancingMorph=K.instancingMorph,lt.skinning=K.skinning,lt.morphTargets=K.morphTargets,lt.morphNormals=K.morphNormals,lt.morphColors=K.morphColors,lt.morphTargetsCount=K.morphTargetsCount,lt.numClippingPlanes=K.numClippingPlanes,lt.numIntersection=K.numClipIntersection,lt.vertexAlphas=K.vertexAlphas,lt.vertexTangents=K.vertexTangents,lt.toneMapping=K.toneMapping}function Al(w,K,lt,ut,Q){K.isScene!==!0&&(K=Gt),re.resetTextureUnits();const Et=K.fog,At=ut.isMeshStandardMaterial?K.environment:null,Ot=A===null?N.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ao,Pt=(ut.isMeshStandardMaterial?E:O).get(ut.envMap||At),ee=ut.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ae=!!lt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Kt=!!lt.morphAttributes.position,_e=!!lt.morphAttributes.normal,Ue=!!lt.morphAttributes.color;let je=fr;ut.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(je=N.toneMapping);const Ze=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Ce=Ze!==void 0?Ze.length:0,Wt=qt.get(ut),Ge=U.state.lights;if(et===!0&&(vt===!0||w!==W)){const Sn=w===W&&ut.id===G;Yt.setState(ut,w,Sn)}let ve=!1;ut.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ge.state.version||Wt.outputColorSpace!==Ot||Q.isBatchedMesh&&Wt.batching===!1||!Q.isBatchedMesh&&Wt.batching===!0||Q.isBatchedMesh&&Wt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Wt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Wt.instancing===!1||!Q.isInstancedMesh&&Wt.instancing===!0||Q.isSkinnedMesh&&Wt.skinning===!1||!Q.isSkinnedMesh&&Wt.skinning===!0||Q.isInstancedMesh&&Wt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Wt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Wt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Wt.instancingMorph===!1&&Q.morphTexture!==null||Wt.envMap!==Pt||ut.fog===!0&&Wt.fog!==Et||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Yt.numPlanes||Wt.numIntersection!==Yt.numIntersection)||Wt.vertexAlphas!==ee||Wt.vertexTangents!==ae||Wt.morphTargets!==Kt||Wt.morphNormals!==_e||Wt.morphColors!==Ue||Wt.toneMapping!==je||Wt.morphTargetsCount!==Ce)&&(ve=!0):(ve=!0,Wt.__version=ut.version);let Le=Wt.currentProgram;ve===!0&&(Le=Pi(ut,K,Q));let na=!1,Ln=!1,Da=!1;const ze=Le.getUniforms(),on=Wt.uniforms;if(It.useProgram(Le.program)&&(na=!0,Ln=!0,Da=!0),ut.id!==G&&(G=ut.id,Ln=!0),na||W!==w){It.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ze.setValue(F,"projectionMatrix",w.projectionMatrix),ze.setValue(F,"viewMatrix",w.matrixWorldInverse);const Tn=ze.map.cameraPosition;Tn!==void 0&&Tn.setValue(F,Tt.setFromMatrixPosition(w.matrixWorld)),$t.logarithmicDepthBuffer&&ze.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&ze.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,Ln=!0,Da=!0)}if(Q.isSkinnedMesh){ze.setOptional(F,Q,"bindMatrix"),ze.setOptional(F,Q,"bindMatrixInverse");const Sn=Q.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),ze.setValue(F,"boneTexture",Sn.boneTexture,re))}Q.isBatchedMesh&&(ze.setOptional(F,Q,"batchingTexture"),ze.setValue(F,"batchingTexture",Q._matricesTexture,re),ze.setOptional(F,Q,"batchingIdTexture"),ze.setValue(F,"batchingIdTexture",Q._indirectTexture,re),ze.setOptional(F,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ze.setValue(F,"batchingColorTexture",Q._colorsTexture,re));const Yn=lt.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&te.update(Q,lt,Le),(Ln||Wt.receiveShadow!==Q.receiveShadow)&&(Wt.receiveShadow=Q.receiveShadow,ze.setValue(F,"receiveShadow",Q.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(on.envMap.value=Pt,on.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&K.environment!==null&&(on.envMapIntensity.value=K.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=nA()),Ln&&(ze.setValue(F,"toneMappingExposure",N.toneMappingExposure),Wt.needsLights&&fo(on,Da),Et&&ut.fog===!0&&Vt.refreshFogUniforms(on,Et),Vt.refreshMaterialUniforms(on,ut,xt,gt,U.state.transmissionRenderTarget[w.id]),vc.upload(F,co(Wt),on,re)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(vc.upload(F,co(Wt),on,re),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&ze.setValue(F,"center",Q.center),ze.setValue(F,"modelViewMatrix",Q.modelViewMatrix),ze.setValue(F,"normalMatrix",Q.normalMatrix),ze.setValue(F,"modelMatrix",Q.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const Sn=ut.uniformsGroups;for(let Tn=0,ho=Sn.length;Tn<ho;Tn++){const xe=Sn[Tn];Lt.update(xe,Le),Lt.bind(xe,Le)}}return Le}function fo(w,K){w.ambientLightColor.needsUpdate=K,w.lightProbe.needsUpdate=K,w.directionalLights.needsUpdate=K,w.directionalLightShadows.needsUpdate=K,w.pointLights.needsUpdate=K,w.pointLightShadows.needsUpdate=K,w.spotLights.needsUpdate=K,w.spotLightShadows.needsUpdate=K,w.rectAreaLights.needsUpdate=K,w.hemisphereLights.needsUpdate=K}function gr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,K,lt){const ut=qt.get(w);ut.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),qt.get(w.texture).__webglTexture=K,qt.get(w.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:lt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,K){const lt=qt.get(w);lt.__webglFramebuffer=K,lt.__useDefaultFramebuffer=K===void 0};const Nc=F.createFramebuffer();this.setRenderTarget=function(w,K=0,lt=0){A=w,V=K,R=lt;let ut=!0,Q=null,Et=!1,At=!1;if(w){const Pt=qt.get(w);if(Pt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(F.FRAMEBUFFER,null),ut=!1;else if(Pt.__webglFramebuffer===void 0)re.setupRenderTarget(w);else if(Pt.__hasExternalTextures)re.rebindTextures(w,qt.get(w.texture).__webglTexture,qt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Kt=w.depthTexture;if(Pt.__boundDepthTexture!==Kt){if(Kt!==null&&qt.has(Kt)&&(w.width!==Kt.image.width||w.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(w)}}const ee=w.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(At=!0);const ae=qt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ae[K])?Q=ae[K][lt]:Q=ae[K],Et=!0):w.samples>0&&re.useMultisampledRTT(w)===!1?Q=qt.get(w).__webglMultisampledFramebuffer:Array.isArray(ae)?Q=ae[lt]:Q=ae,st.copy(w.viewport),dt.copy(w.scissor),ct=w.scissorTest}else st.copy(ye).multiplyScalar(xt).floor(),dt.copy(B).multiplyScalar(xt).floor(),ct=$;if(lt!==0&&(Q=Nc),It.bindFramebuffer(F.FRAMEBUFFER,Q)&&ut&&It.drawBuffers(w,Q),It.viewport(st),It.scissor(dt),It.setScissorTest(ct),Et){const Pt=qt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt.__webglTexture,lt)}else if(At){const Pt=K;for(let ee=0;ee<w.textures.length;ee++){const ae=qt.get(w.textures[ee]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ee,ae.__webglTexture,lt,Pt)}}else if(w!==null&&lt!==0){const Pt=qt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pt.__webglTexture,lt)}G=-1},this.readRenderTargetPixels=function(w,K,lt,ut,Q,Et,At,Ot=0){if(!(w&&w.isWebGLRenderTarget)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(Pt=Pt[At]),Pt){It.bindFramebuffer(F.FRAMEBUFFER,Pt);try{const ee=w.textures[Ot],ae=ee.format,Kt=ee.type;if(!$t.textureFormatReadable(ae)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Kt)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=w.width-ut&&lt>=0&&lt<=w.height-Q&&(w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot),F.readPixels(K,lt,ut,Q,se.convert(ae),se.convert(Kt),Et))}finally{const ee=A!==null?qt.get(A).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(w,K,lt,ut,Q,Et,At,Ot=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(Pt=Pt[At]),Pt)if(K>=0&&K<=w.width-ut&&lt>=0&&lt<=w.height-Q){It.bindFramebuffer(F.FRAMEBUFFER,Pt);const ee=w.textures[Ot],ae=ee.format,Kt=ee.type;if(!$t.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,_e),F.bufferData(F.PIXEL_PACK_BUFFER,Et.byteLength,F.STREAM_READ),w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot),F.readPixels(K,lt,ut,Q,se.convert(ae),se.convert(Kt),0);const Ue=A!==null?qt.get(A).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,Ue);const je=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await x1(F,je,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,_e),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Et),F.deleteBuffer(_e),F.deleteSync(je),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,K=null,lt=0){const ut=Math.pow(2,-lt),Q=Math.floor(w.image.width*ut),Et=Math.floor(w.image.height*ut),At=K!==null?K.x:0,Ot=K!==null?K.y:0;re.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,lt,0,0,At,Ot,Q,Et),It.unbindTexture()};const Rl=F.createFramebuffer(),Cl=F.createFramebuffer();this.copyTextureToTexture=function(w,K,lt=null,ut=null,Q=0,Et=null){Et===null&&(Q!==0?(gl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=Q,Q=0):Et=0);let At,Ot,Pt,ee,ae,Kt,_e,Ue,je;const Ze=w.isCompressedTexture?w.mipmaps[Et]:w.image;if(lt!==null)At=lt.max.x-lt.min.x,Ot=lt.max.y-lt.min.y,Pt=lt.isBox3?lt.max.z-lt.min.z:1,ee=lt.min.x,ae=lt.min.y,Kt=lt.isBox3?lt.min.z:0;else{const Yn=Math.pow(2,-Q);At=Math.floor(Ze.width*Yn),Ot=Math.floor(Ze.height*Yn),w.isDataArrayTexture?Pt=Ze.depth:w.isData3DTexture?Pt=Math.floor(Ze.depth*Yn):Pt=1,ee=0,ae=0,Kt=0}ut!==null?(_e=ut.x,Ue=ut.y,je=ut.z):(_e=0,Ue=0,je=0);const Ce=se.convert(K.format),Wt=se.convert(K.type);let Ge;K.isData3DTexture?(re.setTexture3D(K,0),Ge=F.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(re.setTexture2DArray(K,0),Ge=F.TEXTURE_2D_ARRAY):(re.setTexture2D(K,0),Ge=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,K.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,K.unpackAlignment);const ve=F.getParameter(F.UNPACK_ROW_LENGTH),Le=F.getParameter(F.UNPACK_IMAGE_HEIGHT),na=F.getParameter(F.UNPACK_SKIP_PIXELS),Ln=F.getParameter(F.UNPACK_SKIP_ROWS),Da=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ze.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ze.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ee),F.pixelStorei(F.UNPACK_SKIP_ROWS,ae),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Kt);const ze=w.isDataArrayTexture||w.isData3DTexture,on=K.isDataArrayTexture||K.isData3DTexture;if(w.isDepthTexture){const Yn=qt.get(w),Sn=qt.get(K),Tn=qt.get(Yn.__renderTarget),ho=qt.get(Sn.__renderTarget);It.bindFramebuffer(F.READ_FRAMEBUFFER,Tn.__webglFramebuffer),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,ho.__webglFramebuffer);for(let xe=0;xe<Pt;xe++)ze&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.get(w).__webglTexture,Q,Kt+xe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.get(K).__webglTexture,Et,je+xe)),F.blitFramebuffer(ee,ae,At,Ot,_e,Ue,At,Ot,F.DEPTH_BUFFER_BIT,F.NEAREST);It.bindFramebuffer(F.READ_FRAMEBUFFER,null),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Q!==0||w.isRenderTargetTexture||qt.has(w)){const Yn=qt.get(w),Sn=qt.get(K);It.bindFramebuffer(F.READ_FRAMEBUFFER,Rl),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,Cl);for(let Tn=0;Tn<Pt;Tn++)ze?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yn.__webglTexture,Q,Kt+Tn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yn.__webglTexture,Q),on?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Sn.__webglTexture,Et,je+Tn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Sn.__webglTexture,Et),Q!==0?F.blitFramebuffer(ee,ae,At,Ot,_e,Ue,At,Ot,F.COLOR_BUFFER_BIT,F.NEAREST):on?F.copyTexSubImage3D(Ge,Et,_e,Ue,je+Tn,ee,ae,At,Ot):F.copyTexSubImage2D(Ge,Et,_e,Ue,ee,ae,At,Ot);It.bindFramebuffer(F.READ_FRAMEBUFFER,null),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else on?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ge,Et,_e,Ue,je,At,Ot,Pt,Ce,Wt,Ze.data):K.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,Et,_e,Ue,je,At,Ot,Pt,Ce,Ze.data):F.texSubImage3D(Ge,Et,_e,Ue,je,At,Ot,Pt,Ce,Wt,Ze):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Et,_e,Ue,At,Ot,Ce,Wt,Ze.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Et,_e,Ue,Ze.width,Ze.height,Ce,Ze.data):F.texSubImage2D(F.TEXTURE_2D,Et,_e,Ue,At,Ot,Ce,Wt,Ze);F.pixelStorei(F.UNPACK_ROW_LENGTH,ve),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Le),F.pixelStorei(F.UNPACK_SKIP_PIXELS,na),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ln),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Da),Et===0&&K.generateMipmaps&&F.generateMipmap(Ge),It.unbindTexture()},this.initRenderTarget=function(w){qt.get(w).__webglFramebuffer===void 0&&re.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?re.setTextureCube(w,0):w.isData3DTexture?re.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?re.setTexture2DArray(w,0):re.setTexture2D(w,0),It.unbindTexture()},this.resetState=function(){V=0,R=0,A=null,It.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}function aA(o,e){const i=document.createElement("canvas");i.width=512,i.height=128;const s=i.getContext("2d");s.clearRect(0,0,i.width,i.height),s.fillStyle="rgba(9, 20, 37, 0.82)",s.strokeStyle=e,s.lineWidth=5,s.fillRect(8,8,496,112),s.strokeRect(8,8,496,112),s.fillStyle="#f4f8ff",s.font="700 38px Inter, Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(o.toUpperCase(),256,65,450);const u=new u3(i);return u.colorSpace=Jn,u}function rA(o){const e=new Zr;e.name=`Portal-${o.id}`,e.position.set(o.position.x,.92,o.position.z),e.rotation.y=Math.atan2(-o.position.x,-o.position.z);const i=new we(o.color),s=new qn({color:i,emissive:i,emissiveIntensity:1.35,metalness:.48,roughness:.28}),u=new bc({color:i,transparent:!0,opacity:.2,side:Zi,depthWrite:!1}),f=new qn({color:5465980,roughness:.75}),d=new Ie(new Ji(1.45,1.58,.28,32),f);d.position.y=0,d.receiveShadow=!0,d.castShadow=!0,e.add(d);const h=new Ie(new Vp(1.12,48),u);h.position.z=-.035,h.name="PortalEnergySurface",e.add(h);const x=new Ie(new Cc(1.3,.16,12,64),s);x.name="PortalRing",x.castShadow=!0,e.add(x);const m=aA(o.label,o.color),_=new Ie(new Ml(3.1,.78),new bc({map:m,transparent:!0,depthWrite:!1}));_.position.set(0,2.35,0),e.add(_);const p=new Ji(.13,.18,2.2,8);for(const v of[-1,1]){const M=new Ie(p,f);M.position.set(v*1.48,.32,0),M.castShadow=!0,e.add(M)}return e.userData.portalData=o,e.userData.ring=x,e.userData.inner=h,e.userData.ringMaterial=s,e.userData.innerMaterial=u,e}const rv=[{id:"mathematics",label:"Mathematics",color:"#55b7ff",position:{x:-7.2,z:-5.1}},{id:"science",label:"Science",color:"#50e0b0",position:{x:7.2,z:-5.1}},{id:"reasoning",label:"Logical Reasoning",color:"#c49aff",position:{x:-7.2,z:5.1}},{id:"coding",label:"Coding",color:"#ffc36e",position:{x:7.2,z:5.1}}];function sA(o,e,i,s){for(let f=1;f<=7;f+=1){const d=f/8,h=Ap.lerp(e.x,i.x,d),x=Ap.lerp(e.z,i.z,d),m=new Ie(new Ji(.64,.72,.16,6),s);m.position.set(h,.9,x),m.rotation.y=f%2*.24,m.receiveShadow=!0,m.castShadow=!0,o.add(m)}}function oA(o,e,i,s=1){const u=new qn({color:7754043,roughness:.95}),f=new qn({color:4096096,roughness:.9}),d=new Ie(new Ji(.12,.18,1.1,7),u);d.position.set(e,1.38*s,i),d.scale.setScalar(s),d.castShadow=!0,o.add(d);const h=new Ie(new Ac(.8,2.1,7),f);h.position.set(e,2.55*s,i),h.scale.setScalar(s),h.castShadow=!0,o.add(h)}function lA(){const o=new Zr;o.name="KnowledgeHubIsland";const e=new qn({color:6458472,roughness:.96}),i=new qn({color:7363408,roughness:.98}),s=new qn({color:6715009,roughness:.9}),u=new qn({color:11908258,roughness:.88}),f=[],d=new Ie(new Ji(12.3,8.5,4.1,64,1,!1),i);d.position.y=-1.55,d.castShadow=!0,d.receiveShadow=!0,o.add(d);const h=new Ie(new Ji(12.45,12.3,.42,64),e);h.position.y=.72,h.receiveShadow=!0,h.castShadow=!0,o.add(h);const x=new Ie(new Ac(8.55,3.6,48,1,!0),s);x.position.y=-4.05,x.rotation.y=.08,x.castShadow=!0,o.add(x);const m=[[-8.4,-2.8,-5.1,1.1],[7.7,-3.1,-6.2,1.3],[-6.4,-3.7,6.4,1.25],[6.6,-2.9,6.1,.9],[-1.2,-4.2,-8.1,.8],[2.5,-3.6,7.8,1.05],[-9.5,-3.6,1.8,.75],[9.2,-3.5,-1.5,.85]];for(const[y,S,D,U]of m){const L=new Ie(new Xp(1,0),s);L.position.set(y,S,D),L.scale.set(U*1.25,U,U),L.rotation.set(.3,y*.1,D*.08),L.castShadow=!0,o.add(L)}const _=rv.map(y=>y.position);for(const y of _)sA(o,{x:0,z:0},y,u);const p=new Ie(new Ji(2.45,2.7,.26,32),new qn({color:9546157,metalness:.18,roughness:.56}));p.position.y=.8,p.receiveShadow=!0,p.castShadow=!0,o.add(p);const v=new Ie(new kp(.92,1),new qn({color:10283504,emissive:3055274,emissiveIntensity:.85,metalness:.25,roughness:.22}));v.position.set(0,2.1,0),v.castShadow=!0,o.add(v);const M=new Ie(new Cc(1.32,.045,8,64),new qn({color:9168364,emissive:2522503,emissiveIntensity:.8}));M.position.y=1.95,M.rotation.x=Math.PI/2.5,o.add(M);const T=[[-10.2,-7.4,.85],[-10.3,7.1,.9],[10.3,7.1,.85],[10.4,-7.2,.92],[-4.5,-10.3,.72],[4.5,10.1,.75]];for(const[y,S,D]of T)oA(o,y,S,D),f.push({x:y,z:S,radius:.62*D});const C=rv.map(y=>{const S=rA(y);return o.add(S),{...y,position:new at(y.position.x,.92,y.position.z),object:S}});return{group:o,portals:C,obstacles:f,crystal:v,crystalRing:M}}function uA(){const o=new Zr;o.name="KnowledgeQuestPlayer";const e=new qn({color:2506342,roughness:.48,metalness:.12}),i=new qn({color:5822672,emissive:1195066,emissiveIntensity:.65,roughness:.35}),s=new qn({color:14264191,roughness:.78}),u=new qn({color:1581621,roughness:.8}),f=new Ie(new dl(.34,.78,5,10),e);f.position.y=1.05,f.castShadow=!0,f.name="PlayerBody",o.add(f);const d=new Ie(new Ec(.27,16,12),s);d.position.y=1.86,d.castShadow=!0,o.add(d);const h=new Ie(new dr(.34,.1,.12),i);h.position.set(0,1.9,-.235),o.add(h);const x=new Ie(new dr(.42,.5,.22),u);x.position.set(0,1.12,.34),x.castShadow=!0,o.add(x);const m=new dl(.13,.42,4,8),_=new dr(.25,.14,.42);for(const M of[-1,1]){const T=new Ie(m,u);T.position.set(M*.17,.35,.02),T.castShadow=!0,o.add(T);const C=new Ie(_,u);C.position.set(M*.17,.1,-.06),C.castShadow=!0,o.add(C)}const p=new dl(.105,.52,4,8);for(const M of[-1,1]){const T=new Ie(p,e);T.position.set(M*.43,1.08,.01),T.rotation.z=M*-.12,T.castShadow=!0,o.add(T)}const v=new Ie(new Ec(.12,10,8),i);return v.position.set(-.38,1.34,0),o.add(v),o.position.set(0,.9,0),o.userData.materials=[e,i,s,u],o}const Uc=Object.freeze({speed:5.2,islandRadius:12.35,collisionRadius:.42,portalInteractionRadius:5});function cA(o,e,i){const s=Math.sin(i),u=-Math.cos(i),f=Math.cos(i),d=Math.sin(i);let h=s*o+f*e,x=u*o+d*e;const m=Math.hypot(h,x);return m>1&&(h/=m,x/=m),Object.is(h,-0)&&(h=0),Object.is(x,-0)&&(x=0),{x:h,z:x}}function sv(o,e=Uc.islandRadius){const i=Math.hypot(o.x,o.z);if(i<=e||i===0)return{x:o.x,z:o.z};const s=e/i;return{x:o.x*s,z:o.z*s}}function fA(o,e,i=Uc.collisionRadius){let s=o.x,u=o.z;for(const f of e){const d=s-f.x,h=u-f.z,x=i+f.radius,m=Math.hypot(d,h);if(m<x)if(m===0)s+=x;else{const _=x/m;s=f.x+d*_,u=f.z+h*_}}return{x:s,z:u}}function ov(o,e,i=Uc.portalInteractionRadius){let s=null,u=i;for(const f of e){const d=o.x-f.position.x,h=o.z-f.position.z,x=Math.hypot(d,h);x<=u&&(s=f,u=x)}return s?{portal:s,distance:u}:null}const kr=Object.freeze({distance:6.8,height:3.1,sensitivity:.0022,minPitch:-.18,maxPitch:.72});function dA(o){return o instanceof HTMLElement&&(o.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(o.tagName))}function hA(o,e={}){const i=Math.max(o.clientWidth,1),s=Math.max(o.clientHeight,1),u=new a3;u.background=new we("#8eafc2"),u.fog=new Hp("#8eafc2",34,82);const f=new bi(55,i/s,.1,140);f.position.set(0,4.2,kr.distance),f.lookAt(0,1,0);const d=new iA({antialias:!0,alpha:!1});d.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),d.setSize(i,s),d.shadowMap.enabled=!0,d.shadowMap.type=uv,d.outputColorSpace=Jn,d.toneMapping=fv,d.toneMappingExposure=1.08,o.appendChild(d.domElement),d.domElement.setAttribute("aria-label","Interactive Knowledge Quest 3D world"),d.domElement.setAttribute("data-testid","knowledge-quest-canvas"),d.domElement.tabIndex=0,d.domElement.focus({preventScroll:!0}),u.add(new d3(15135999,5401432,1.9));const h=new O_(16771012,2.6);h.position.set(-9,18,11),h.castShadow=!0,h.shadow.mapSize.set(1536,1536),h.shadow.camera.left=-18,h.shadow.camera.right=18,h.shadow.camera.top=18,h.shadow.camera.bottom=-18,u.add(h);const x=new O_(9358335,.7);x.position.set(12,8,-12),u.add(x);const m=lA();u.add(m.group);const _=uA();u.add(_);const p=new Set,v=new WeakSet;let M=0,T=.22,C=!1,y=!1,S=null,D=null,U=!1,L=0;const I=$=>e.onStatus?.($),N=$=>{const k=$?.id??null;k!==D&&(D=k,e.onPortalFocus?.($??null))},z=()=>p.clear(),V=$=>{if(v.has($)||(v.add($),dA($.target)))return;const k=$.key.toLowerCase();if(["w","a","s","d","e","arrowup","arrowdown","arrowleft","arrowright"," "].includes(k)&&$.preventDefault(),p.add(k),["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(k)&&I("Movement controls active."),k==="e"&&!$.repeat){const et=ov(_.position,m.portals);et&&e.onPortalEnter?.(et.portal)}},R=$=>{v.has($)||(v.add($),p.delete($.key.toLowerCase()),p.size===0&&I("Explore the island · WASD to move."))},A=()=>{z(),y=!1},G=()=>{if(typeof d.domElement.requestPointerLock=="function")try{d.domElement.requestPointerLock()?.catch?.(()=>{I("Mouse lock unavailable — drag the scene to look around.")})}catch{I("Mouse lock unavailable — drag the scene to look around.")}},W=()=>{C=document.pointerLockElement===d.domElement,C&&(y=!1,I("Mouse camera active · press Escape to release."))},st=$=>{d.domElement.focus({preventScroll:!0}),!C&&(y=!0,S={x:$.clientX,y:$.clientY},d.domElement.setPointerCapture?.($.pointerId))},dt=()=>{y=!1,S=null},ct=($,k)=>{M-=$*kr.sensitivity,T=Ap.clamp(T+k*kr.sensitivity,kr.minPitch,kr.maxPitch)},Y=$=>{!C&&y&&S&&(ct($.clientX-S.x,$.clientY-S.y),S={x:$.clientX,y:$.clientY})},ot=$=>{C&&ct($.movementX,$.movementY)};d.domElement.addEventListener("click",G),d.domElement.addEventListener("pointerdown",st),d.domElement.addEventListener("pointerup",dt),d.domElement.addEventListener("pointercancel",dt),d.domElement.addEventListener("pointermove",Y),d.domElement.addEventListener("keydown",V),d.domElement.addEventListener("keyup",R),document.addEventListener("mousemove",ot),document.addEventListener("pointerlockchange",W),window.addEventListener("keydown",V),window.addEventListener("keyup",R),window.addEventListener("blur",A);const J=new ResizeObserver(()=>{const $=Math.max(o.clientWidth,1),k=Math.max(o.clientHeight,1);f.aspect=$/k,f.updateProjectionMatrix(),d.setSize($,k),d.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75))});J.observe(o);const gt=new x3,xt=new at,Ht=new at,oe=new at,ye=$=>{const k=Number(p.has("w")||p.has("arrowup"))-Number(p.has("s")||p.has("arrowdown")),et=Number(p.has("d")||p.has("arrowright"))-Number(p.has("a")||p.has("arrowleft")),vt=cA(k,et,M);if(xt.set(vt.x,0,vt.z),xt.lengthSq()>0){const Mt=Uc.speed*$,Gt={x:_.position.x+xt.x*Mt,z:_.position.z+xt.z*Mt},ie=sv(Gt),Be=fA(ie,m.obstacles),F=sv(Be);_.position.x=F.x,_.position.z=F.z,_.rotation.y=Math.atan2(xt.x,-xt.z)}const Nt=ov(_.position,m.portals);N(Nt?.portal??null);const Tt=kr.distance*Math.cos(T);Ht.set(_.position.x-Math.sin(M)*Tt,_.position.y+kr.height+Math.sin(T)*2.2,_.position.z+Math.cos(M)*Tt),f.position.lerp(Ht,1-Math.exp(-$*7)),oe.set(_.position.x,_.position.y+1.05,_.position.z),f.lookAt(oe)},B=$=>{if(U)return;const k=Math.min(gt.getDelta(),.05);ye(k),m.crystal.rotation.y+=k*.48,m.crystal.rotation.x=Math.sin($*35e-5)*.08,m.crystalRing.rotation.z+=k*.25;for(const et of m.portals){const vt=et.id===D;et.object.userData.ring.rotation.z+=k*(vt?.55:.18),et.object.userData.ringMaterial.emissiveIntensity=vt?2.2:1.25,et.object.userData.innerMaterial.opacity=vt?.34:.19,et.object.scale.setScalar(vt?1.045:1)}d.render(u,f),L=window.requestAnimationFrame(B)};return L=window.requestAnimationFrame(B),I("Explore the island · WASD to move · drag or click to look around."),{scene:u,camera:f,renderer:d,player:_,portals:m.portals,dispose(){U||(U=!0,window.cancelAnimationFrame(L),gt.stop(),J.disconnect(),z(),d.domElement.removeEventListener("click",G),d.domElement.removeEventListener("pointerdown",st),d.domElement.removeEventListener("pointerup",dt),d.domElement.removeEventListener("pointercancel",dt),d.domElement.removeEventListener("pointermove",Y),d.domElement.removeEventListener("keydown",V),d.domElement.removeEventListener("keyup",R),document.removeEventListener("mousemove",ot),document.removeEventListener("pointerlockchange",W),document.pointerLockElement===d.domElement&&document.exitPointerLock?.(),window.removeEventListener("keydown",V),window.removeEventListener("keyup",R),window.removeEventListener("blur",A),u.traverse($=>{$.geometry?.dispose?.(),Array.isArray($.material)?$.material.forEach(k=>{k.map?.dispose?.(),k.dispose()}):($.material?.map?.dispose?.(),$.material?.dispose?.())}),d.dispose(),d.domElement.remove())}}}const pA=Object.freeze({title:"Knowledge Quest",visualStyle:"stylized-realistic-3d",cameraMode:"third-person",controls:Object.freeze(["W","A","S","D","MOUSE"]),playerMode:"single-player",supportedGrades:Object.freeze([3,4,5,6,7,8,9,10]),challengeCountPerLevel:5,levelCountPerWorld:10,worlds:Object.freeze([Object.freeze({id:"mathematics",label:"Mathematics",selection:"grade"}),Object.freeze({id:"science",label:"Science",selection:"grade"}),Object.freeze({id:"reasoning",label:"Logical Reasoning",selection:"difficulty"}),Object.freeze({id:"coding",label:"Coding",selection:"difficulty"})]),difficultyOptions:Object.freeze(["beginner","intermediate","advanced"]),currency:"Knowledge Coins"});function mA(){const o=Qs.useRef(null),[e,i]=Qs.useState("Preparing the 3D world..."),[s,u]=Qs.useState(null),[f,d]=Qs.useState(null);return Qs.useEffect(()=>{if(!o.current)return;let h;try{h=hA(o.current,{onStatus:i,onPortalFocus:u,onPortalEnter:x=>d(x)}),i("Knowledge Hub ready · Explore the island.")}catch(x){console.error("Knowledge Quest could not initialise its 3D scene.",x),i("3D renderer unavailable. Check browser WebGL support.")}return()=>h?.dispose()},[]),ue.jsxs("main",{className:"game-shell",children:[ue.jsx("div",{className:"scene-host",ref:o,"aria-label":"Knowledge Quest 3D scene"}),ue.jsxs("header",{className:"top-bar",children:[ue.jsxs("div",{className:"brand-lockup",children:[ue.jsx("span",{className:"brand-mark",children:"KQ"}),ue.jsxs("div",{children:[ue.jsx("p",{className:"brand-kicker",children:"THE LEARNING ADVENTURE"}),ue.jsx("h1",{children:"Knowledge Quest"})]})]}),ue.jsxs("div",{className:"hub-badge",children:[ue.jsx("span",{className:"online-dot"}),"KNOWLEDGE HUB"]})]}),ue.jsxs("section",{className:"world-panel","aria-label":"Learning portals",children:[ue.jsx("p",{className:"panel-kicker",children:"CHOOSE YOUR ADVENTURE"}),ue.jsx("h2",{children:"Four worlds. One quest."}),ue.jsxs("p",{className:"panel-copy",children:["Click the world to activate controls. Walk to a portal and press ",ue.jsx("kbd",{children:"E"})," to enter."]}),ue.jsx("div",{className:"portal-list",children:pA.worlds.map(h=>ue.jsxs("div",{className:`portal-item portal-item-${h.id} ${s?.id===h.id?"is-focused":""}`,"data-testid":`portal-${h.id}`,children:[ue.jsx("span",{className:"portal-dot"}),ue.jsx("span",{children:h.label}),s?.id===h.id&&ue.jsx("span",{className:"portal-hint",children:"PRESS E"})]},h.id))}),ue.jsx("p",{className:"scene-status",role:"status","aria-live":"polite",children:e})]}),ue.jsxs("aside",{className:"controls-panel","aria-label":"Game controls",children:[ue.jsxs("div",{className:"control-group",children:[ue.jsx("span",{className:"control-title",children:"MOVE"}),ue.jsxs("div",{className:"key-cluster","aria-label":"W A S D keys",children:[ue.jsx("kbd",{children:"W"}),ue.jsxs("div",{children:[ue.jsx("kbd",{children:"A"}),ue.jsx("kbd",{children:"S"}),ue.jsx("kbd",{children:"D"})]})]})]}),ue.jsx("div",{className:"control-divider"}),ue.jsxs("div",{className:"control-group",children:[ue.jsx("span",{className:"control-title",children:"LOOK"}),ue.jsx("span",{className:"mouse-symbol",children:"↗"}),ue.jsx("span",{className:"control-caption",children:"Mouse / drag"})]}),ue.jsx("div",{className:"control-divider"}),ue.jsxs("div",{className:"control-group",children:[ue.jsx("span",{className:"control-title",children:"ENTER"}),ue.jsx("kbd",{className:"wide-key",children:"E"}),ue.jsx("span",{className:"control-caption",children:"Near a portal"})]})]}),f&&ue.jsx("div",{className:"modal-backdrop",role:"presentation",onClick:()=>d(null),children:ue.jsxs("section",{className:"portal-modal",role:"dialog","aria-modal":"true","aria-labelledby":"portal-modal-title",onClick:h=>h.stopPropagation(),children:[ue.jsx("p",{className:"panel-kicker",children:"PORTAL DISCOVERED"}),ue.jsx("h2",{id:"portal-modal-title",children:f.label}),ue.jsx("p",{children:"This world entrance is ready for its next development milestone. Your adventure will begin here."}),ue.jsx("button",{type:"button",onClick:()=>d(null),children:"Back to the Knowledge Hub"})]})}),ue.jsx("div",{className:"bottom-note",children:"MILESTONE 1 · THE HUB IS YOURS TO EXPLORE"})]})}RM.createRoot(document.getElementById("root")).render(Qs.createElement(mA));
