(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function Kv(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var bg={exports:{}},Yl={},Mg={exports:{}},Xe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ga=Symbol.for("react.element"),Zv=Symbol.for("react.portal"),Qv=Symbol.for("react.fragment"),Jv=Symbol.for("react.strict_mode"),ey=Symbol.for("react.profiler"),ty=Symbol.for("react.provider"),ny=Symbol.for("react.context"),iy=Symbol.for("react.forward_ref"),ry=Symbol.for("react.suspense"),sy=Symbol.for("react.memo"),ay=Symbol.for("react.lazy"),Kh=Symbol.iterator;function oy(t){return t===null||typeof t!="object"?null:(t=Kh&&t[Kh]||t["@@iterator"],typeof t=="function"?t:null)}var Eg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Tg=Object.assign,Ag={};function Us(t,e,n){this.props=t,this.context=e,this.refs=Ag,this.updater=n||Eg}Us.prototype.isReactComponent={};Us.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Us.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Cg(){}Cg.prototype=Us.prototype;function Ef(t,e,n){this.props=t,this.context=e,this.refs=Ag,this.updater=n||Eg}var Tf=Ef.prototype=new Cg;Tf.constructor=Ef;Tg(Tf,Us.prototype);Tf.isPureReactComponent=!0;var Zh=Array.isArray,Rg=Object.prototype.hasOwnProperty,Af={current:null},Ng={key:!0,ref:!0,__self:!0,__source:!0};function Pg(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Rg.call(e,i)&&!Ng.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Ga,type:t,key:s,ref:a,props:r,_owner:Af.current}}function ly(t,e){return{$$typeof:Ga,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Cf(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ga}function cy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Qh=/\/+/g;function Tc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?cy(""+t.key):e.toString(36)}function Xo(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Ga:case Zv:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+Tc(a,0):i,Zh(r)?(n="",t!=null&&(n=t.replace(Qh,"$&/")+"/"),Xo(r,e,n,"",function(u){return u})):r!=null&&(Cf(r)&&(r=ly(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Qh,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Zh(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+Tc(s,o);a+=Xo(s,e,n,l,r)}else if(l=oy(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+Tc(s,o++),a+=Xo(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function no(t,e,n){if(t==null)return t;var i=[],r=0;return Xo(t,i,"","",function(s){return e.call(n,s,r++)}),i}function uy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var qt={current:null},$o={transition:null},dy={ReactCurrentDispatcher:qt,ReactCurrentBatchConfig:$o,ReactCurrentOwner:Af};function Lg(){throw Error("act(...) is not supported in production builds of React.")}Xe.Children={map:no,forEach:function(t,e,n){no(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return no(t,function(){e++}),e},toArray:function(t){return no(t,function(e){return e})||[]},only:function(t){if(!Cf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Xe.Component=Us;Xe.Fragment=Qv;Xe.Profiler=ey;Xe.PureComponent=Ef;Xe.StrictMode=Jv;Xe.Suspense=ry;Xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dy;Xe.act=Lg;Xe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Tg({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Af.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)Rg.call(e,l)&&!Ng.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:Ga,type:t.type,key:r,ref:s,props:i,_owner:a}};Xe.createContext=function(t){return t={$$typeof:ny,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:ty,_context:t},t.Consumer=t};Xe.createElement=Pg;Xe.createFactory=function(t){var e=Pg.bind(null,t);return e.type=t,e};Xe.createRef=function(){return{current:null}};Xe.forwardRef=function(t){return{$$typeof:iy,render:t}};Xe.isValidElement=Cf;Xe.lazy=function(t){return{$$typeof:ay,_payload:{_status:-1,_result:t},_init:uy}};Xe.memo=function(t,e){return{$$typeof:sy,type:t,compare:e===void 0?null:e}};Xe.startTransition=function(t){var e=$o.transition;$o.transition={};try{t()}finally{$o.transition=e}};Xe.unstable_act=Lg;Xe.useCallback=function(t,e){return qt.current.useCallback(t,e)};Xe.useContext=function(t){return qt.current.useContext(t)};Xe.useDebugValue=function(){};Xe.useDeferredValue=function(t){return qt.current.useDeferredValue(t)};Xe.useEffect=function(t,e){return qt.current.useEffect(t,e)};Xe.useId=function(){return qt.current.useId()};Xe.useImperativeHandle=function(t,e,n){return qt.current.useImperativeHandle(t,e,n)};Xe.useInsertionEffect=function(t,e){return qt.current.useInsertionEffect(t,e)};Xe.useLayoutEffect=function(t,e){return qt.current.useLayoutEffect(t,e)};Xe.useMemo=function(t,e){return qt.current.useMemo(t,e)};Xe.useReducer=function(t,e,n){return qt.current.useReducer(t,e,n)};Xe.useRef=function(t){return qt.current.useRef(t)};Xe.useState=function(t){return qt.current.useState(t)};Xe.useSyncExternalStore=function(t,e,n){return qt.current.useSyncExternalStore(t,e,n)};Xe.useTransition=function(){return qt.current.useTransition()};Xe.version="18.3.1";Mg.exports=Xe;var $=Mg.exports;const fy=Kv($);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hy=$,py=Symbol.for("react.element"),my=Symbol.for("react.fragment"),gy=Object.prototype.hasOwnProperty,xy=hy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,vy={key:!0,ref:!0,__self:!0,__source:!0};function kg(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)gy.call(e,i)&&!vy.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:py,type:t,key:s,ref:a,props:r,_owner:xy.current}}Yl.Fragment=my;Yl.jsx=kg;Yl.jsxs=kg;bg.exports=Yl;var c=bg.exports,Iu={},Dg={exports:{}},xn={},Ig={exports:{}},Ug={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(_,D){var G=_.length;_.push(D);e:for(;0<G;){var ee=G-1>>>1,ne=_[ee];if(0<r(ne,D))_[ee]=D,_[G]=ne,G=ee;else break e}}function n(_){return _.length===0?null:_[0]}function i(_){if(_.length===0)return null;var D=_[0],G=_.pop();if(G!==D){_[0]=G;e:for(var ee=0,ne=_.length,we=ne>>>1;ee<we;){var Z=2*(ee+1)-1,ie=_[Z],ue=Z+1,de=_[ue];if(0>r(ie,G))ue<ne&&0>r(de,ie)?(_[ee]=de,_[ue]=G,ee=ue):(_[ee]=ie,_[Z]=G,ee=Z);else if(ue<ne&&0>r(de,G))_[ee]=de,_[ue]=G,ee=ue;else break e}}return D}function r(_,D){var G=_.sortIndex-D.sortIndex;return G!==0?G:_.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],u=[],f=1,p=null,h=3,g=!1,v=!1,w=!1,m=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,y=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(_){for(var D=n(u);D!==null;){if(D.callback===null)i(u);else if(D.startTime<=_)i(u),D.sortIndex=D.expirationTime,e(l,D);else break;D=n(u)}}function b(_){if(w=!1,x(_),!v)if(n(l)!==null)v=!0,H(P);else{var D=n(u);D!==null&&L(b,D.startTime-_)}}function P(_,D){v=!1,w&&(w=!1,d(R),R=-1),g=!0;var G=h;try{for(x(D),p=n(l);p!==null&&(!(p.expirationTime>D)||_&&!E());){var ee=p.callback;if(typeof ee=="function"){p.callback=null,h=p.priorityLevel;var ne=ee(p.expirationTime<=D);D=t.unstable_now(),typeof ne=="function"?p.callback=ne:p===n(l)&&i(l),x(D)}else i(l);p=n(l)}if(p!==null)var we=!0;else{var Z=n(u);Z!==null&&L(b,Z.startTime-D),we=!1}return we}finally{p=null,h=G,g=!1}}var C=!1,T=null,R=-1,q=5,S=-1;function E(){return!(t.unstable_now()-S<q)}function F(){if(T!==null){var _=t.unstable_now();S=_;var D=!0;try{D=T(!0,_)}finally{D?O():(C=!1,T=null)}}else C=!1}var O;if(typeof y=="function")O=function(){y(F)};else if(typeof MessageChannel<"u"){var z=new MessageChannel,B=z.port2;z.port1.onmessage=F,O=function(){B.postMessage(null)}}else O=function(){m(F,0)};function H(_){T=_,C||(C=!0,O())}function L(_,D){R=m(function(){_(t.unstable_now())},D)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(_){_.callback=null},t.unstable_continueExecution=function(){v||g||(v=!0,H(P))},t.unstable_forceFrameRate=function(_){0>_||125<_?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<_?Math.floor(1e3/_):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(_){switch(h){case 1:case 2:case 3:var D=3;break;default:D=h}var G=h;h=D;try{return _()}finally{h=G}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(_,D){switch(_){case 1:case 2:case 3:case 4:case 5:break;default:_=3}var G=h;h=_;try{return D()}finally{h=G}},t.unstable_scheduleCallback=function(_,D,G){var ee=t.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?ee+G:ee):G=ee,_){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=G+ne,_={id:f++,callback:D,priorityLevel:_,startTime:G,expirationTime:ne,sortIndex:-1},G>ee?(_.sortIndex=G,e(u,_),n(l)===null&&_===n(u)&&(w?(d(R),R=-1):w=!0,L(b,G-ee))):(_.sortIndex=ne,e(l,_),v||g||(v=!0,H(P))),_},t.unstable_shouldYield=E,t.unstable_wrapCallback=function(_){var D=h;return function(){var G=h;h=D;try{return _.apply(this,arguments)}finally{h=G}}}})(Ug);Ig.exports=Ug;var yy=Ig.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _y=$,gn=yy;function ce(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Og=new Set,Ea={};function Ir(t,e){ws(t,e),ws(t+"Capture",e)}function ws(t,e){for(Ea[t]=e,t=0;t<e.length;t++)Og.add(e[t])}var vi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Uu=Object.prototype.hasOwnProperty,Sy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Jh={},ep={};function wy(t){return Uu.call(ep,t)?!0:Uu.call(Jh,t)?!1:Sy.test(t)?ep[t]=!0:(Jh[t]=!0,!1)}function by(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function My(t,e,n,i){if(e===null||typeof e>"u"||by(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Yt(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var Ft={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Ft[t]=new Yt(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Ft[e]=new Yt(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Ft[t]=new Yt(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Ft[t]=new Yt(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Ft[t]=new Yt(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Ft[t]=new Yt(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Ft[t]=new Yt(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Ft[t]=new Yt(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Ft[t]=new Yt(t,5,!1,t.toLowerCase(),null,!1,!1)});var Rf=/[\-:]([a-z])/g;function Nf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Rf,Nf);Ft[e]=new Yt(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Rf,Nf);Ft[e]=new Yt(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Rf,Nf);Ft[e]=new Yt(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Ft[t]=new Yt(t,1,!1,t.toLowerCase(),null,!1,!1)});Ft.xlinkHref=new Yt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Ft[t]=new Yt(t,1,!1,t.toLowerCase(),null,!0,!0)});function Pf(t,e,n,i){var r=Ft.hasOwnProperty(e)?Ft[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(My(e,n,r,i)&&(n=null),i||r===null?wy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Mi=_y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,io=Symbol.for("react.element"),es=Symbol.for("react.portal"),ts=Symbol.for("react.fragment"),Lf=Symbol.for("react.strict_mode"),Ou=Symbol.for("react.profiler"),Fg=Symbol.for("react.provider"),zg=Symbol.for("react.context"),kf=Symbol.for("react.forward_ref"),Fu=Symbol.for("react.suspense"),zu=Symbol.for("react.suspense_list"),Df=Symbol.for("react.memo"),ki=Symbol.for("react.lazy"),Bg=Symbol.for("react.offscreen"),tp=Symbol.iterator;function Xs(t){return t===null||typeof t!="object"?null:(t=tp&&t[tp]||t["@@iterator"],typeof t=="function"?t:null)}var xt=Object.assign,Ac;function ua(t){if(Ac===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Ac=e&&e[1]||""}return`
`+Ac+t}var Cc=!1;function Rc(t,e){if(!t||Cc)return"";Cc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Cc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ua(t):""}function Ey(t){switch(t.tag){case 5:return ua(t.type);case 16:return ua("Lazy");case 13:return ua("Suspense");case 19:return ua("SuspenseList");case 0:case 2:case 15:return t=Rc(t.type,!1),t;case 11:return t=Rc(t.type.render,!1),t;case 1:return t=Rc(t.type,!0),t;default:return""}}function Bu(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ts:return"Fragment";case es:return"Portal";case Ou:return"Profiler";case Lf:return"StrictMode";case Fu:return"Suspense";case zu:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case zg:return(t.displayName||"Context")+".Consumer";case Fg:return(t._context.displayName||"Context")+".Provider";case kf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Df:return e=t.displayName||null,e!==null?e:Bu(t.type)||"Memo";case ki:e=t._payload,t=t._init;try{return Bu(t(e))}catch{}}return null}function Ty(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Bu(e);case 8:return e===Lf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ji(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Ay(t){var e=jg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ro(t){t._valueTracker||(t._valueTracker=Ay(t))}function Vg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=jg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function gl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ju(t,e){var n=e.checked;return xt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function np(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Ji(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Hg(t,e){e=e.checked,e!=null&&Pf(t,"checked",e,!1)}function Vu(t,e){Hg(t,e);var n=Ji(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Hu(t,e.type,n):e.hasOwnProperty("defaultValue")&&Hu(t,e.type,Ji(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function ip(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Hu(t,e,n){(e!=="number"||gl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var da=Array.isArray;function hs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Ji(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Gu(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ce(91));return xt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function rp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ce(92));if(da(n)){if(1<n.length)throw Error(ce(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Ji(n)}}function Gg(t,e){var n=Ji(e.value),i=Ji(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function sp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Wg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Wu(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Wg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var so,Xg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(so=so||document.createElement("div"),so.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=so.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ta(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ga={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Cy=["Webkit","ms","Moz","O"];Object.keys(ga).forEach(function(t){Cy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ga[e]=ga[t]})});function $g(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ga.hasOwnProperty(t)&&ga[t]?(""+e).trim():e+"px"}function qg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=$g(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Ry=xt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Xu(t,e){if(e){if(Ry[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ce(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ce(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ce(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ce(62))}}function $u(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var qu=null;function If(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Yu=null,ps=null,ms=null;function ap(t){if(t=$a(t)){if(typeof Yu!="function")throw Error(ce(280));var e=t.stateNode;e&&(e=ec(e),Yu(t.stateNode,t.type,e))}}function Yg(t){ps?ms?ms.push(t):ms=[t]:ps=t}function Kg(){if(ps){var t=ps,e=ms;if(ms=ps=null,ap(t),e)for(t=0;t<e.length;t++)ap(e[t])}}function Zg(t,e){return t(e)}function Qg(){}var Nc=!1;function Jg(t,e,n){if(Nc)return t(e,n);Nc=!0;try{return Zg(t,e,n)}finally{Nc=!1,(ps!==null||ms!==null)&&(Qg(),Kg())}}function Aa(t,e){var n=t.stateNode;if(n===null)return null;var i=ec(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ce(231,e,typeof n));return n}var Ku=!1;if(vi)try{var $s={};Object.defineProperty($s,"passive",{get:function(){Ku=!0}}),window.addEventListener("test",$s,$s),window.removeEventListener("test",$s,$s)}catch{Ku=!1}function Ny(t,e,n,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var xa=!1,xl=null,vl=!1,Zu=null,Py={onError:function(t){xa=!0,xl=t}};function Ly(t,e,n,i,r,s,a,o,l){xa=!1,xl=null,Ny.apply(Py,arguments)}function ky(t,e,n,i,r,s,a,o,l){if(Ly.apply(this,arguments),xa){if(xa){var u=xl;xa=!1,xl=null}else throw Error(ce(198));vl||(vl=!0,Zu=u)}}function Ur(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function e0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function op(t){if(Ur(t)!==t)throw Error(ce(188))}function Dy(t){var e=t.alternate;if(!e){if(e=Ur(t),e===null)throw Error(ce(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return op(r),t;if(s===i)return op(r),e;s=s.sibling}throw Error(ce(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(ce(189))}}if(n.alternate!==i)throw Error(ce(190))}if(n.tag!==3)throw Error(ce(188));return n.stateNode.current===n?t:e}function t0(t){return t=Dy(t),t!==null?n0(t):null}function n0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=n0(t);if(e!==null)return e;t=t.sibling}return null}var i0=gn.unstable_scheduleCallback,lp=gn.unstable_cancelCallback,Iy=gn.unstable_shouldYield,Uy=gn.unstable_requestPaint,St=gn.unstable_now,Oy=gn.unstable_getCurrentPriorityLevel,Uf=gn.unstable_ImmediatePriority,r0=gn.unstable_UserBlockingPriority,yl=gn.unstable_NormalPriority,Fy=gn.unstable_LowPriority,s0=gn.unstable_IdlePriority,Kl=null,Zn=null;function zy(t){if(Zn&&typeof Zn.onCommitFiberRoot=="function")try{Zn.onCommitFiberRoot(Kl,t,void 0,(t.current.flags&128)===128)}catch{}}var Vn=Math.clz32?Math.clz32:Vy,By=Math.log,jy=Math.LN2;function Vy(t){return t>>>=0,t===0?32:31-(By(t)/jy|0)|0}var ao=64,oo=4194304;function fa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function _l(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=fa(o):(s&=a,s!==0&&(i=fa(s)))}else a=n&~r,a!==0?i=fa(a):s!==0&&(i=fa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Vn(e),r=1<<n,i|=t[n],e&=~r;return i}function Hy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Gy(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Vn(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=Hy(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function Qu(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function a0(){var t=ao;return ao<<=1,!(ao&4194240)&&(ao=64),t}function Pc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Wa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Vn(e),t[e]=n}function Wy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Vn(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Of(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Vn(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var st=0;function o0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var l0,Ff,c0,u0,d0,Ju=!1,lo=[],Vi=null,Hi=null,Gi=null,Ca=new Map,Ra=new Map,Ii=[],Xy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function cp(t,e){switch(t){case"focusin":case"focusout":Vi=null;break;case"dragenter":case"dragleave":Hi=null;break;case"mouseover":case"mouseout":Gi=null;break;case"pointerover":case"pointerout":Ca.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ra.delete(e.pointerId)}}function qs(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=$a(e),e!==null&&Ff(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function $y(t,e,n,i,r){switch(e){case"focusin":return Vi=qs(Vi,t,e,n,i,r),!0;case"dragenter":return Hi=qs(Hi,t,e,n,i,r),!0;case"mouseover":return Gi=qs(Gi,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Ca.set(s,qs(Ca.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ra.set(s,qs(Ra.get(s)||null,t,e,n,i,r)),!0}return!1}function f0(t){var e=_r(t.target);if(e!==null){var n=Ur(e);if(n!==null){if(e=n.tag,e===13){if(e=e0(n),e!==null){t.blockedOn=e,d0(t.priority,function(){c0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function qo(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=ed(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);qu=i,n.target.dispatchEvent(i),qu=null}else return e=$a(n),e!==null&&Ff(e),t.blockedOn=n,!1;e.shift()}return!0}function up(t,e,n){qo(t)&&n.delete(e)}function qy(){Ju=!1,Vi!==null&&qo(Vi)&&(Vi=null),Hi!==null&&qo(Hi)&&(Hi=null),Gi!==null&&qo(Gi)&&(Gi=null),Ca.forEach(up),Ra.forEach(up)}function Ys(t,e){t.blockedOn===e&&(t.blockedOn=null,Ju||(Ju=!0,gn.unstable_scheduleCallback(gn.unstable_NormalPriority,qy)))}function Na(t){function e(r){return Ys(r,t)}if(0<lo.length){Ys(lo[0],t);for(var n=1;n<lo.length;n++){var i=lo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Vi!==null&&Ys(Vi,t),Hi!==null&&Ys(Hi,t),Gi!==null&&Ys(Gi,t),Ca.forEach(e),Ra.forEach(e),n=0;n<Ii.length;n++)i=Ii[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Ii.length&&(n=Ii[0],n.blockedOn===null);)f0(n),n.blockedOn===null&&Ii.shift()}var gs=Mi.ReactCurrentBatchConfig,Sl=!0;function Yy(t,e,n,i){var r=st,s=gs.transition;gs.transition=null;try{st=1,zf(t,e,n,i)}finally{st=r,gs.transition=s}}function Ky(t,e,n,i){var r=st,s=gs.transition;gs.transition=null;try{st=4,zf(t,e,n,i)}finally{st=r,gs.transition=s}}function zf(t,e,n,i){if(Sl){var r=ed(t,e,n,i);if(r===null)jc(t,e,i,wl,n),cp(t,i);else if($y(r,t,e,n,i))i.stopPropagation();else if(cp(t,i),e&4&&-1<Xy.indexOf(t)){for(;r!==null;){var s=$a(r);if(s!==null&&l0(s),s=ed(t,e,n,i),s===null&&jc(t,e,i,wl,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else jc(t,e,i,null,n)}}var wl=null;function ed(t,e,n,i){if(wl=null,t=If(i),t=_r(t),t!==null)if(e=Ur(t),e===null)t=null;else if(n=e.tag,n===13){if(t=e0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return wl=t,null}function h0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Oy()){case Uf:return 1;case r0:return 4;case yl:case Fy:return 16;case s0:return 536870912;default:return 16}default:return 16}}var Fi=null,Bf=null,Yo=null;function p0(){if(Yo)return Yo;var t,e=Bf,n=e.length,i,r="value"in Fi?Fi.value:Fi.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Yo=r.slice(t,1<i?1-i:void 0)}function Ko(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function co(){return!0}function dp(){return!1}function vn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?co:dp,this.isPropagationStopped=dp,this}return xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=co)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=co)},persist:function(){},isPersistent:co}),e}var Os={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jf=vn(Os),Xa=xt({},Os,{view:0,detail:0}),Zy=vn(Xa),Lc,kc,Ks,Zl=xt({},Xa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ks&&(Ks&&t.type==="mousemove"?(Lc=t.screenX-Ks.screenX,kc=t.screenY-Ks.screenY):kc=Lc=0,Ks=t),Lc)},movementY:function(t){return"movementY"in t?t.movementY:kc}}),fp=vn(Zl),Qy=xt({},Zl,{dataTransfer:0}),Jy=vn(Qy),e_=xt({},Xa,{relatedTarget:0}),Dc=vn(e_),t_=xt({},Os,{animationName:0,elapsedTime:0,pseudoElement:0}),n_=vn(t_),i_=xt({},Os,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),r_=vn(i_),s_=xt({},Os,{data:0}),hp=vn(s_),a_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},o_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},l_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function c_(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=l_[t])?!!e[t]:!1}function Vf(){return c_}var u_=xt({},Xa,{key:function(t){if(t.key){var e=a_[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ko(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?o_[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vf,charCode:function(t){return t.type==="keypress"?Ko(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ko(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),d_=vn(u_),f_=xt({},Zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pp=vn(f_),h_=xt({},Xa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vf}),p_=vn(h_),m_=xt({},Os,{propertyName:0,elapsedTime:0,pseudoElement:0}),g_=vn(m_),x_=xt({},Zl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),v_=vn(x_),y_=[9,13,27,32],Hf=vi&&"CompositionEvent"in window,va=null;vi&&"documentMode"in document&&(va=document.documentMode);var __=vi&&"TextEvent"in window&&!va,m0=vi&&(!Hf||va&&8<va&&11>=va),mp=" ",gp=!1;function g0(t,e){switch(t){case"keyup":return y_.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function x0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ns=!1;function S_(t,e){switch(t){case"compositionend":return x0(e);case"keypress":return e.which!==32?null:(gp=!0,mp);case"textInput":return t=e.data,t===mp&&gp?null:t;default:return null}}function w_(t,e){if(ns)return t==="compositionend"||!Hf&&g0(t,e)?(t=p0(),Yo=Bf=Fi=null,ns=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return m0&&e.locale!=="ko"?null:e.data;default:return null}}var b_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!b_[t.type]:e==="textarea"}function v0(t,e,n,i){Yg(i),e=bl(e,"onChange"),0<e.length&&(n=new jf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ya=null,Pa=null;function M_(t){R0(t,0)}function Ql(t){var e=ss(t);if(Vg(e))return t}function E_(t,e){if(t==="change")return e}var y0=!1;if(vi){var Ic;if(vi){var Uc="oninput"in document;if(!Uc){var vp=document.createElement("div");vp.setAttribute("oninput","return;"),Uc=typeof vp.oninput=="function"}Ic=Uc}else Ic=!1;y0=Ic&&(!document.documentMode||9<document.documentMode)}function yp(){ya&&(ya.detachEvent("onpropertychange",_0),Pa=ya=null)}function _0(t){if(t.propertyName==="value"&&Ql(Pa)){var e=[];v0(e,Pa,t,If(t)),Jg(M_,e)}}function T_(t,e,n){t==="focusin"?(yp(),ya=e,Pa=n,ya.attachEvent("onpropertychange",_0)):t==="focusout"&&yp()}function A_(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ql(Pa)}function C_(t,e){if(t==="click")return Ql(e)}function R_(t,e){if(t==="input"||t==="change")return Ql(e)}function N_(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Gn=typeof Object.is=="function"?Object.is:N_;function La(t,e){if(Gn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Uu.call(e,r)||!Gn(t[r],e[r]))return!1}return!0}function _p(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Sp(t,e){var n=_p(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=_p(n)}}function S0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?S0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function w0(){for(var t=window,e=gl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=gl(t.document)}return e}function Gf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function P_(t){var e=w0(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&S0(n.ownerDocument.documentElement,n)){if(i!==null&&Gf(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Sp(n,s);var a=Sp(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var L_=vi&&"documentMode"in document&&11>=document.documentMode,is=null,td=null,_a=null,nd=!1;function wp(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;nd||is==null||is!==gl(i)||(i=is,"selectionStart"in i&&Gf(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),_a&&La(_a,i)||(_a=i,i=bl(td,"onSelect"),0<i.length&&(e=new jf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=is)))}function uo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var rs={animationend:uo("Animation","AnimationEnd"),animationiteration:uo("Animation","AnimationIteration"),animationstart:uo("Animation","AnimationStart"),transitionend:uo("Transition","TransitionEnd")},Oc={},b0={};vi&&(b0=document.createElement("div").style,"AnimationEvent"in window||(delete rs.animationend.animation,delete rs.animationiteration.animation,delete rs.animationstart.animation),"TransitionEvent"in window||delete rs.transitionend.transition);function Jl(t){if(Oc[t])return Oc[t];if(!rs[t])return t;var e=rs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in b0)return Oc[t]=e[n];return t}var M0=Jl("animationend"),E0=Jl("animationiteration"),T0=Jl("animationstart"),A0=Jl("transitionend"),C0=new Map,bp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ir(t,e){C0.set(t,e),Ir(e,[t])}for(var Fc=0;Fc<bp.length;Fc++){var zc=bp[Fc],k_=zc.toLowerCase(),D_=zc[0].toUpperCase()+zc.slice(1);ir(k_,"on"+D_)}ir(M0,"onAnimationEnd");ir(E0,"onAnimationIteration");ir(T0,"onAnimationStart");ir("dblclick","onDoubleClick");ir("focusin","onFocus");ir("focusout","onBlur");ir(A0,"onTransitionEnd");ws("onMouseEnter",["mouseout","mouseover"]);ws("onMouseLeave",["mouseout","mouseover"]);ws("onPointerEnter",["pointerout","pointerover"]);ws("onPointerLeave",["pointerout","pointerover"]);Ir("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ir("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ir("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ir("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ir("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ir("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ha="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),I_=new Set("cancel close invalid load scroll toggle".split(" ").concat(ha));function Mp(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,ky(i,e,void 0,t),t.currentTarget=null}function R0(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Mp(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Mp(r,o,u),s=l}}}if(vl)throw t=Zu,vl=!1,Zu=null,t}function ut(t,e){var n=e[od];n===void 0&&(n=e[od]=new Set);var i=t+"__bubble";n.has(i)||(N0(e,t,2,!1),n.add(i))}function Bc(t,e,n){var i=0;e&&(i|=4),N0(n,t,i,e)}var fo="_reactListening"+Math.random().toString(36).slice(2);function ka(t){if(!t[fo]){t[fo]=!0,Og.forEach(function(n){n!=="selectionchange"&&(I_.has(n)||Bc(n,!1,t),Bc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[fo]||(e[fo]=!0,Bc("selectionchange",!1,e))}}function N0(t,e,n,i){switch(h0(e)){case 1:var r=Yy;break;case 4:r=Ky;break;default:r=zf}n=r.bind(null,e,n,t),r=void 0,!Ku||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function jc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=_r(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Jg(function(){var u=s,f=If(n),p=[];e:{var h=C0.get(t);if(h!==void 0){var g=jf,v=t;switch(t){case"keypress":if(Ko(n)===0)break e;case"keydown":case"keyup":g=d_;break;case"focusin":v="focus",g=Dc;break;case"focusout":v="blur",g=Dc;break;case"beforeblur":case"afterblur":g=Dc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=fp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=Jy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=p_;break;case M0:case E0:case T0:g=n_;break;case A0:g=g_;break;case"scroll":g=Zy;break;case"wheel":g=v_;break;case"copy":case"cut":case"paste":g=r_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=pp}var w=(e&4)!==0,m=!w&&t==="scroll",d=w?h!==null?h+"Capture":null:h;w=[];for(var y=u,x;y!==null;){x=y;var b=x.stateNode;if(x.tag===5&&b!==null&&(x=b,d!==null&&(b=Aa(y,d),b!=null&&w.push(Da(y,b,x)))),m)break;y=y.return}0<w.length&&(h=new g(h,v,null,n,f),p.push({event:h,listeners:w}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",h&&n!==qu&&(v=n.relatedTarget||n.fromElement)&&(_r(v)||v[yi]))break e;if((g||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,g?(v=n.relatedTarget||n.toElement,g=u,v=v?_r(v):null,v!==null&&(m=Ur(v),v!==m||v.tag!==5&&v.tag!==6)&&(v=null)):(g=null,v=u),g!==v)){if(w=fp,b="onMouseLeave",d="onMouseEnter",y="mouse",(t==="pointerout"||t==="pointerover")&&(w=pp,b="onPointerLeave",d="onPointerEnter",y="pointer"),m=g==null?h:ss(g),x=v==null?h:ss(v),h=new w(b,y+"leave",g,n,f),h.target=m,h.relatedTarget=x,b=null,_r(f)===u&&(w=new w(d,y+"enter",v,n,f),w.target=x,w.relatedTarget=m,b=w),m=b,g&&v)t:{for(w=g,d=v,y=0,x=w;x;x=Fr(x))y++;for(x=0,b=d;b;b=Fr(b))x++;for(;0<y-x;)w=Fr(w),y--;for(;0<x-y;)d=Fr(d),x--;for(;y--;){if(w===d||d!==null&&w===d.alternate)break t;w=Fr(w),d=Fr(d)}w=null}else w=null;g!==null&&Ep(p,h,g,w,!1),v!==null&&m!==null&&Ep(p,m,v,w,!0)}}e:{if(h=u?ss(u):window,g=h.nodeName&&h.nodeName.toLowerCase(),g==="select"||g==="input"&&h.type==="file")var P=E_;else if(xp(h))if(y0)P=R_;else{P=A_;var C=T_}else(g=h.nodeName)&&g.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(P=C_);if(P&&(P=P(t,u))){v0(p,P,n,f);break e}C&&C(t,h,u),t==="focusout"&&(C=h._wrapperState)&&C.controlled&&h.type==="number"&&Hu(h,"number",h.value)}switch(C=u?ss(u):window,t){case"focusin":(xp(C)||C.contentEditable==="true")&&(is=C,td=u,_a=null);break;case"focusout":_a=td=is=null;break;case"mousedown":nd=!0;break;case"contextmenu":case"mouseup":case"dragend":nd=!1,wp(p,n,f);break;case"selectionchange":if(L_)break;case"keydown":case"keyup":wp(p,n,f)}var T;if(Hf)e:{switch(t){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else ns?g0(t,n)&&(R="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&(m0&&n.locale!=="ko"&&(ns||R!=="onCompositionStart"?R==="onCompositionEnd"&&ns&&(T=p0()):(Fi=f,Bf="value"in Fi?Fi.value:Fi.textContent,ns=!0)),C=bl(u,R),0<C.length&&(R=new hp(R,t,null,n,f),p.push({event:R,listeners:C}),T?R.data=T:(T=x0(n),T!==null&&(R.data=T)))),(T=__?S_(t,n):w_(t,n))&&(u=bl(u,"onBeforeInput"),0<u.length&&(f=new hp("onBeforeInput","beforeinput",null,n,f),p.push({event:f,listeners:u}),f.data=T))}R0(p,e)})}function Da(t,e,n){return{instance:t,listener:e,currentTarget:n}}function bl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Aa(t,n),s!=null&&i.unshift(Da(t,s,r)),s=Aa(t,e),s!=null&&i.push(Da(t,s,r))),t=t.return}return i}function Fr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ep(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=Aa(n,s),l!=null&&a.unshift(Da(n,l,o))):r||(l=Aa(n,s),l!=null&&a.push(Da(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var U_=/\r\n?/g,O_=/\u0000|\uFFFD/g;function Tp(t){return(typeof t=="string"?t:""+t).replace(U_,`
`).replace(O_,"")}function ho(t,e,n){if(e=Tp(e),Tp(t)!==e&&n)throw Error(ce(425))}function Ml(){}var id=null,rd=null;function sd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ad=typeof setTimeout=="function"?setTimeout:void 0,F_=typeof clearTimeout=="function"?clearTimeout:void 0,Ap=typeof Promise=="function"?Promise:void 0,z_=typeof queueMicrotask=="function"?queueMicrotask:typeof Ap<"u"?function(t){return Ap.resolve(null).then(t).catch(B_)}:ad;function B_(t){setTimeout(function(){throw t})}function Vc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Na(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Na(e)}function Wi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Cp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Fs=Math.random().toString(36).slice(2),Yn="__reactFiber$"+Fs,Ia="__reactProps$"+Fs,yi="__reactContainer$"+Fs,od="__reactEvents$"+Fs,j_="__reactListeners$"+Fs,V_="__reactHandles$"+Fs;function _r(t){var e=t[Yn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[yi]||n[Yn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Cp(t);t!==null;){if(n=t[Yn])return n;t=Cp(t)}return e}t=n,n=t.parentNode}return null}function $a(t){return t=t[Yn]||t[yi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ss(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ce(33))}function ec(t){return t[Ia]||null}var ld=[],as=-1;function rr(t){return{current:t}}function ft(t){0>as||(t.current=ld[as],ld[as]=null,as--)}function lt(t,e){as++,ld[as]=t.current,t.current=e}var er={},Gt=rr(er),nn=rr(!1),Ar=er;function bs(t,e){var n=t.type.contextTypes;if(!n)return er;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function rn(t){return t=t.childContextTypes,t!=null}function El(){ft(nn),ft(Gt)}function Rp(t,e,n){if(Gt.current!==er)throw Error(ce(168));lt(Gt,e),lt(nn,n)}function P0(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ce(108,Ty(t)||"Unknown",r));return xt({},n,i)}function Tl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||er,Ar=Gt.current,lt(Gt,t),lt(nn,nn.current),!0}function Np(t,e,n){var i=t.stateNode;if(!i)throw Error(ce(169));n?(t=P0(t,e,Ar),i.__reactInternalMemoizedMergedChildContext=t,ft(nn),ft(Gt),lt(Gt,t)):ft(nn),lt(nn,n)}var di=null,tc=!1,Hc=!1;function L0(t){di===null?di=[t]:di.push(t)}function H_(t){tc=!0,L0(t)}function sr(){if(!Hc&&di!==null){Hc=!0;var t=0,e=st;try{var n=di;for(st=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}di=null,tc=!1}catch(r){throw di!==null&&(di=di.slice(t+1)),i0(Uf,sr),r}finally{st=e,Hc=!1}}return null}var os=[],ls=0,Al=null,Cl=0,Sn=[],wn=0,Cr=null,hi=1,pi="";function pr(t,e){os[ls++]=Cl,os[ls++]=Al,Al=t,Cl=e}function k0(t,e,n){Sn[wn++]=hi,Sn[wn++]=pi,Sn[wn++]=Cr,Cr=t;var i=hi;t=pi;var r=32-Vn(i)-1;i&=~(1<<r),n+=1;var s=32-Vn(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,hi=1<<32-Vn(e)+r|n<<r|i,pi=s+t}else hi=1<<s|n<<r|i,pi=t}function Wf(t){t.return!==null&&(pr(t,1),k0(t,1,0))}function Xf(t){for(;t===Al;)Al=os[--ls],os[ls]=null,Cl=os[--ls],os[ls]=null;for(;t===Cr;)Cr=Sn[--wn],Sn[wn]=null,pi=Sn[--wn],Sn[wn]=null,hi=Sn[--wn],Sn[wn]=null}var mn=null,pn=null,ht=!1,Fn=null;function D0(t,e){var n=Mn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Pp(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,mn=t,pn=Wi(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,mn=t,pn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Cr!==null?{id:hi,overflow:pi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Mn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,mn=t,pn=null,!0):!1;default:return!1}}function cd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ud(t){if(ht){var e=pn;if(e){var n=e;if(!Pp(t,e)){if(cd(t))throw Error(ce(418));e=Wi(n.nextSibling);var i=mn;e&&Pp(t,e)?D0(i,n):(t.flags=t.flags&-4097|2,ht=!1,mn=t)}}else{if(cd(t))throw Error(ce(418));t.flags=t.flags&-4097|2,ht=!1,mn=t}}}function Lp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;mn=t}function po(t){if(t!==mn)return!1;if(!ht)return Lp(t),ht=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!sd(t.type,t.memoizedProps)),e&&(e=pn)){if(cd(t))throw I0(),Error(ce(418));for(;e;)D0(t,e),e=Wi(e.nextSibling)}if(Lp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ce(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){pn=Wi(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}pn=null}}else pn=mn?Wi(t.stateNode.nextSibling):null;return!0}function I0(){for(var t=pn;t;)t=Wi(t.nextSibling)}function Ms(){pn=mn=null,ht=!1}function $f(t){Fn===null?Fn=[t]:Fn.push(t)}var G_=Mi.ReactCurrentBatchConfig;function Zs(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ce(309));var i=n.stateNode}if(!i)throw Error(ce(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(ce(284));if(!n._owner)throw Error(ce(290,t))}return t}function mo(t,e){throw t=Object.prototype.toString.call(e),Error(ce(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function kp(t){var e=t._init;return e(t._payload)}function U0(t){function e(d,y){if(t){var x=d.deletions;x===null?(d.deletions=[y],d.flags|=16):x.push(y)}}function n(d,y){if(!t)return null;for(;y!==null;)e(d,y),y=y.sibling;return null}function i(d,y){for(d=new Map;y!==null;)y.key!==null?d.set(y.key,y):d.set(y.index,y),y=y.sibling;return d}function r(d,y){return d=Yi(d,y),d.index=0,d.sibling=null,d}function s(d,y,x){return d.index=x,t?(x=d.alternate,x!==null?(x=x.index,x<y?(d.flags|=2,y):x):(d.flags|=2,y)):(d.flags|=1048576,y)}function a(d){return t&&d.alternate===null&&(d.flags|=2),d}function o(d,y,x,b){return y===null||y.tag!==6?(y=Kc(x,d.mode,b),y.return=d,y):(y=r(y,x),y.return=d,y)}function l(d,y,x,b){var P=x.type;return P===ts?f(d,y,x.props.children,b,x.key):y!==null&&(y.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===ki&&kp(P)===y.type)?(b=r(y,x.props),b.ref=Zs(d,y,x),b.return=d,b):(b=il(x.type,x.key,x.props,null,d.mode,b),b.ref=Zs(d,y,x),b.return=d,b)}function u(d,y,x,b){return y===null||y.tag!==4||y.stateNode.containerInfo!==x.containerInfo||y.stateNode.implementation!==x.implementation?(y=Zc(x,d.mode,b),y.return=d,y):(y=r(y,x.children||[]),y.return=d,y)}function f(d,y,x,b,P){return y===null||y.tag!==7?(y=Tr(x,d.mode,b,P),y.return=d,y):(y=r(y,x),y.return=d,y)}function p(d,y,x){if(typeof y=="string"&&y!==""||typeof y=="number")return y=Kc(""+y,d.mode,x),y.return=d,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case io:return x=il(y.type,y.key,y.props,null,d.mode,x),x.ref=Zs(d,null,y),x.return=d,x;case es:return y=Zc(y,d.mode,x),y.return=d,y;case ki:var b=y._init;return p(d,b(y._payload),x)}if(da(y)||Xs(y))return y=Tr(y,d.mode,x,null),y.return=d,y;mo(d,y)}return null}function h(d,y,x,b){var P=y!==null?y.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return P!==null?null:o(d,y,""+x,b);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case io:return x.key===P?l(d,y,x,b):null;case es:return x.key===P?u(d,y,x,b):null;case ki:return P=x._init,h(d,y,P(x._payload),b)}if(da(x)||Xs(x))return P!==null?null:f(d,y,x,b,null);mo(d,x)}return null}function g(d,y,x,b,P){if(typeof b=="string"&&b!==""||typeof b=="number")return d=d.get(x)||null,o(y,d,""+b,P);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case io:return d=d.get(b.key===null?x:b.key)||null,l(y,d,b,P);case es:return d=d.get(b.key===null?x:b.key)||null,u(y,d,b,P);case ki:var C=b._init;return g(d,y,x,C(b._payload),P)}if(da(b)||Xs(b))return d=d.get(x)||null,f(y,d,b,P,null);mo(y,b)}return null}function v(d,y,x,b){for(var P=null,C=null,T=y,R=y=0,q=null;T!==null&&R<x.length;R++){T.index>R?(q=T,T=null):q=T.sibling;var S=h(d,T,x[R],b);if(S===null){T===null&&(T=q);break}t&&T&&S.alternate===null&&e(d,T),y=s(S,y,R),C===null?P=S:C.sibling=S,C=S,T=q}if(R===x.length)return n(d,T),ht&&pr(d,R),P;if(T===null){for(;R<x.length;R++)T=p(d,x[R],b),T!==null&&(y=s(T,y,R),C===null?P=T:C.sibling=T,C=T);return ht&&pr(d,R),P}for(T=i(d,T);R<x.length;R++)q=g(T,d,R,x[R],b),q!==null&&(t&&q.alternate!==null&&T.delete(q.key===null?R:q.key),y=s(q,y,R),C===null?P=q:C.sibling=q,C=q);return t&&T.forEach(function(E){return e(d,E)}),ht&&pr(d,R),P}function w(d,y,x,b){var P=Xs(x);if(typeof P!="function")throw Error(ce(150));if(x=P.call(x),x==null)throw Error(ce(151));for(var C=P=null,T=y,R=y=0,q=null,S=x.next();T!==null&&!S.done;R++,S=x.next()){T.index>R?(q=T,T=null):q=T.sibling;var E=h(d,T,S.value,b);if(E===null){T===null&&(T=q);break}t&&T&&E.alternate===null&&e(d,T),y=s(E,y,R),C===null?P=E:C.sibling=E,C=E,T=q}if(S.done)return n(d,T),ht&&pr(d,R),P;if(T===null){for(;!S.done;R++,S=x.next())S=p(d,S.value,b),S!==null&&(y=s(S,y,R),C===null?P=S:C.sibling=S,C=S);return ht&&pr(d,R),P}for(T=i(d,T);!S.done;R++,S=x.next())S=g(T,d,R,S.value,b),S!==null&&(t&&S.alternate!==null&&T.delete(S.key===null?R:S.key),y=s(S,y,R),C===null?P=S:C.sibling=S,C=S);return t&&T.forEach(function(F){return e(d,F)}),ht&&pr(d,R),P}function m(d,y,x,b){if(typeof x=="object"&&x!==null&&x.type===ts&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case io:e:{for(var P=x.key,C=y;C!==null;){if(C.key===P){if(P=x.type,P===ts){if(C.tag===7){n(d,C.sibling),y=r(C,x.props.children),y.return=d,d=y;break e}}else if(C.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===ki&&kp(P)===C.type){n(d,C.sibling),y=r(C,x.props),y.ref=Zs(d,C,x),y.return=d,d=y;break e}n(d,C);break}else e(d,C);C=C.sibling}x.type===ts?(y=Tr(x.props.children,d.mode,b,x.key),y.return=d,d=y):(b=il(x.type,x.key,x.props,null,d.mode,b),b.ref=Zs(d,y,x),b.return=d,d=b)}return a(d);case es:e:{for(C=x.key;y!==null;){if(y.key===C)if(y.tag===4&&y.stateNode.containerInfo===x.containerInfo&&y.stateNode.implementation===x.implementation){n(d,y.sibling),y=r(y,x.children||[]),y.return=d,d=y;break e}else{n(d,y);break}else e(d,y);y=y.sibling}y=Zc(x,d.mode,b),y.return=d,d=y}return a(d);case ki:return C=x._init,m(d,y,C(x._payload),b)}if(da(x))return v(d,y,x,b);if(Xs(x))return w(d,y,x,b);mo(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,y!==null&&y.tag===6?(n(d,y.sibling),y=r(y,x),y.return=d,d=y):(n(d,y),y=Kc(x,d.mode,b),y.return=d,d=y),a(d)):n(d,y)}return m}var Es=U0(!0),O0=U0(!1),Rl=rr(null),Nl=null,cs=null,qf=null;function Yf(){qf=cs=Nl=null}function Kf(t){var e=Rl.current;ft(Rl),t._currentValue=e}function dd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function xs(t,e){Nl=t,qf=cs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(tn=!0),t.firstContext=null)}function An(t){var e=t._currentValue;if(qf!==t)if(t={context:t,memoizedValue:e,next:null},cs===null){if(Nl===null)throw Error(ce(308));cs=t,Nl.dependencies={lanes:0,firstContext:t}}else cs=cs.next=t;return e}var Sr=null;function Zf(t){Sr===null?Sr=[t]:Sr.push(t)}function F0(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Zf(e)):(n.next=r.next,r.next=n),e.interleaved=n,_i(t,i)}function _i(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Di=!1;function Qf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function z0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function xi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Xi(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Ze&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,_i(t,n)}return r=i.interleaved,r===null?(e.next=e,Zf(i)):(e.next=r.next,r.next=e),i.interleaved=e,_i(t,n)}function Zo(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Of(t,n)}}function Dp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Pl(t,e,n,i){var r=t.updateQueue;Di=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==a&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;a=0,f=u=l=null,o=s;do{var h=o.lane,g=o.eventTime;if((i&h)===h){f!==null&&(f=f.next={eventTime:g,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var v=t,w=o;switch(h=e,g=n,w.tag){case 1:if(v=w.payload,typeof v=="function"){p=v.call(g,p,h);break e}p=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=w.payload,h=typeof v=="function"?v.call(g,p,h):v,h==null)break e;p=xt({},p,h);break e;case 2:Di=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[o]:h.push(o))}else g={eventTime:g,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=g,l=p):f=f.next=g,a|=h;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;h=o,o=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(f===null&&(l=p),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Nr|=a,t.lanes=a,t.memoizedState=p}}function Ip(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ce(191,r));r.call(i)}}}var qa={},Qn=rr(qa),Ua=rr(qa),Oa=rr(qa);function wr(t){if(t===qa)throw Error(ce(174));return t}function Jf(t,e){switch(lt(Oa,e),lt(Ua,t),lt(Qn,qa),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Wu(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Wu(e,t)}ft(Qn),lt(Qn,e)}function Ts(){ft(Qn),ft(Ua),ft(Oa)}function B0(t){wr(Oa.current);var e=wr(Qn.current),n=Wu(e,t.type);e!==n&&(lt(Ua,t),lt(Qn,n))}function eh(t){Ua.current===t&&(ft(Qn),ft(Ua))}var mt=rr(0);function Ll(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Gc=[];function th(){for(var t=0;t<Gc.length;t++)Gc[t]._workInProgressVersionPrimary=null;Gc.length=0}var Qo=Mi.ReactCurrentDispatcher,Wc=Mi.ReactCurrentBatchConfig,Rr=0,gt=null,At=null,Lt=null,kl=!1,Sa=!1,Fa=0,W_=0;function zt(){throw Error(ce(321))}function nh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Gn(t[n],e[n]))return!1;return!0}function ih(t,e,n,i,r,s){if(Rr=s,gt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Qo.current=t===null||t.memoizedState===null?Y_:K_,t=n(i,r),Sa){s=0;do{if(Sa=!1,Fa=0,25<=s)throw Error(ce(301));s+=1,Lt=At=null,e.updateQueue=null,Qo.current=Z_,t=n(i,r)}while(Sa)}if(Qo.current=Dl,e=At!==null&&At.next!==null,Rr=0,Lt=At=gt=null,kl=!1,e)throw Error(ce(300));return t}function rh(){var t=Fa!==0;return Fa=0,t}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Lt===null?gt.memoizedState=Lt=t:Lt=Lt.next=t,Lt}function Cn(){if(At===null){var t=gt.alternate;t=t!==null?t.memoizedState:null}else t=At.next;var e=Lt===null?gt.memoizedState:Lt.next;if(e!==null)Lt=e,At=t;else{if(t===null)throw Error(ce(310));At=t,t={memoizedState:At.memoizedState,baseState:At.baseState,baseQueue:At.baseQueue,queue:At.queue,next:null},Lt===null?gt.memoizedState=Lt=t:Lt=Lt.next=t}return Lt}function za(t,e){return typeof e=="function"?e(t):e}function Xc(t){var e=Cn(),n=e.queue;if(n===null)throw Error(ce(311));n.lastRenderedReducer=t;var i=At,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var f=u.lane;if((Rr&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var p={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=p,a=i):l=l.next=p,gt.lanes|=f,Nr|=f}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,Gn(i,e.memoizedState)||(tn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,gt.lanes|=s,Nr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function $c(t){var e=Cn(),n=e.queue;if(n===null)throw Error(ce(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Gn(s,e.memoizedState)||(tn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function j0(){}function V0(t,e){var n=gt,i=Cn(),r=e(),s=!Gn(i.memoizedState,r);if(s&&(i.memoizedState=r,tn=!0),i=i.queue,sh(W0.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Lt!==null&&Lt.memoizedState.tag&1){if(n.flags|=2048,Ba(9,G0.bind(null,n,i,r,e),void 0,null),kt===null)throw Error(ce(349));Rr&30||H0(n,e,r)}return r}function H0(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=gt.updateQueue,e===null?(e={lastEffect:null,stores:null},gt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function G0(t,e,n,i){e.value=n,e.getSnapshot=i,X0(e)&&$0(t)}function W0(t,e,n){return n(function(){X0(e)&&$0(t)})}function X0(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Gn(t,n)}catch{return!0}}function $0(t){var e=_i(t,1);e!==null&&Hn(e,t,1,-1)}function Up(t){var e=Xn();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:za,lastRenderedState:t},e.queue=t,t=t.dispatch=q_.bind(null,gt,t),[e.memoizedState,t]}function Ba(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=gt.updateQueue,e===null?(e={lastEffect:null,stores:null},gt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function q0(){return Cn().memoizedState}function Jo(t,e,n,i){var r=Xn();gt.flags|=t,r.memoizedState=Ba(1|e,n,void 0,i===void 0?null:i)}function nc(t,e,n,i){var r=Cn();i=i===void 0?null:i;var s=void 0;if(At!==null){var a=At.memoizedState;if(s=a.destroy,i!==null&&nh(i,a.deps)){r.memoizedState=Ba(e,n,s,i);return}}gt.flags|=t,r.memoizedState=Ba(1|e,n,s,i)}function Op(t,e){return Jo(8390656,8,t,e)}function sh(t,e){return nc(2048,8,t,e)}function Y0(t,e){return nc(4,2,t,e)}function K0(t,e){return nc(4,4,t,e)}function Z0(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Q0(t,e,n){return n=n!=null?n.concat([t]):null,nc(4,4,Z0.bind(null,e,t),n)}function ah(){}function J0(t,e){var n=Cn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&nh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function ex(t,e){var n=Cn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&nh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function tx(t,e,n){return Rr&21?(Gn(n,e)||(n=a0(),gt.lanes|=n,Nr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,tn=!0),t.memoizedState=n)}function X_(t,e){var n=st;st=n!==0&&4>n?n:4,t(!0);var i=Wc.transition;Wc.transition={};try{t(!1),e()}finally{st=n,Wc.transition=i}}function nx(){return Cn().memoizedState}function $_(t,e,n){var i=qi(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},ix(t))rx(e,n);else if(n=F0(t,e,n,i),n!==null){var r=$t();Hn(n,t,i,r),sx(n,e,i)}}function q_(t,e,n){var i=qi(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(ix(t))rx(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Gn(o,a)){var l=e.interleaved;l===null?(r.next=r,Zf(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=F0(t,e,r,i),n!==null&&(r=$t(),Hn(n,t,i,r),sx(n,e,i))}}function ix(t){var e=t.alternate;return t===gt||e!==null&&e===gt}function rx(t,e){Sa=kl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function sx(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Of(t,n)}}var Dl={readContext:An,useCallback:zt,useContext:zt,useEffect:zt,useImperativeHandle:zt,useInsertionEffect:zt,useLayoutEffect:zt,useMemo:zt,useReducer:zt,useRef:zt,useState:zt,useDebugValue:zt,useDeferredValue:zt,useTransition:zt,useMutableSource:zt,useSyncExternalStore:zt,useId:zt,unstable_isNewReconciler:!1},Y_={readContext:An,useCallback:function(t,e){return Xn().memoizedState=[t,e===void 0?null:e],t},useContext:An,useEffect:Op,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Jo(4194308,4,Z0.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Jo(4194308,4,t,e)},useInsertionEffect:function(t,e){return Jo(4,2,t,e)},useMemo:function(t,e){var n=Xn();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Xn();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=$_.bind(null,gt,t),[i.memoizedState,t]},useRef:function(t){var e=Xn();return t={current:t},e.memoizedState=t},useState:Up,useDebugValue:ah,useDeferredValue:function(t){return Xn().memoizedState=t},useTransition:function(){var t=Up(!1),e=t[0];return t=X_.bind(null,t[1]),Xn().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=gt,r=Xn();if(ht){if(n===void 0)throw Error(ce(407));n=n()}else{if(n=e(),kt===null)throw Error(ce(349));Rr&30||H0(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Op(W0.bind(null,i,s,t),[t]),i.flags|=2048,Ba(9,G0.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Xn(),e=kt.identifierPrefix;if(ht){var n=pi,i=hi;n=(i&~(1<<32-Vn(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Fa++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=W_++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},K_={readContext:An,useCallback:J0,useContext:An,useEffect:sh,useImperativeHandle:Q0,useInsertionEffect:Y0,useLayoutEffect:K0,useMemo:ex,useReducer:Xc,useRef:q0,useState:function(){return Xc(za)},useDebugValue:ah,useDeferredValue:function(t){var e=Cn();return tx(e,At.memoizedState,t)},useTransition:function(){var t=Xc(za)[0],e=Cn().memoizedState;return[t,e]},useMutableSource:j0,useSyncExternalStore:V0,useId:nx,unstable_isNewReconciler:!1},Z_={readContext:An,useCallback:J0,useContext:An,useEffect:sh,useImperativeHandle:Q0,useInsertionEffect:Y0,useLayoutEffect:K0,useMemo:ex,useReducer:$c,useRef:q0,useState:function(){return $c(za)},useDebugValue:ah,useDeferredValue:function(t){var e=Cn();return At===null?e.memoizedState=t:tx(e,At.memoizedState,t)},useTransition:function(){var t=$c(za)[0],e=Cn().memoizedState;return[t,e]},useMutableSource:j0,useSyncExternalStore:V0,useId:nx,unstable_isNewReconciler:!1};function In(t,e){if(t&&t.defaultProps){e=xt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function fd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:xt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var ic={isMounted:function(t){return(t=t._reactInternals)?Ur(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=$t(),r=qi(t),s=xi(i,r);s.payload=e,n!=null&&(s.callback=n),e=Xi(t,s,r),e!==null&&(Hn(e,t,r,i),Zo(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=$t(),r=qi(t),s=xi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Xi(t,s,r),e!==null&&(Hn(e,t,r,i),Zo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=$t(),i=qi(t),r=xi(n,i);r.tag=2,e!=null&&(r.callback=e),e=Xi(t,r,i),e!==null&&(Hn(e,t,i,n),Zo(e,t,i))}};function Fp(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!La(n,i)||!La(r,s):!0}function ax(t,e,n){var i=!1,r=er,s=e.contextType;return typeof s=="object"&&s!==null?s=An(s):(r=rn(e)?Ar:Gt.current,i=e.contextTypes,s=(i=i!=null)?bs(t,r):er),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ic,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function zp(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&ic.enqueueReplaceState(e,e.state,null)}function hd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Qf(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=An(s):(s=rn(e)?Ar:Gt.current,r.context=bs(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(fd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&ic.enqueueReplaceState(r,r.state,null),Pl(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function As(t,e){try{var n="",i=e;do n+=Ey(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function qc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function pd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Q_=typeof WeakMap=="function"?WeakMap:Map;function ox(t,e,n){n=xi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Ul||(Ul=!0,Md=i),pd(t,e)},n}function lx(t,e,n){n=xi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){pd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){pd(t,e),typeof i!="function"&&($i===null?$i=new Set([this]):$i.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Bp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Q_;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=f1.bind(null,t,e,n),e.then(t,t))}function jp(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Vp(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=xi(-1,1),e.tag=2,Xi(n,e,1))),n.lanes|=1),t)}var J_=Mi.ReactCurrentOwner,tn=!1;function Xt(t,e,n,i){e.child=t===null?O0(e,null,n,i):Es(e,t.child,n,i)}function Hp(t,e,n,i,r){n=n.render;var s=e.ref;return xs(e,r),i=ih(t,e,n,i,s,r),n=rh(),t!==null&&!tn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Si(t,e,r)):(ht&&n&&Wf(e),e.flags|=1,Xt(t,e,i,r),e.child)}function Gp(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!ph(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,cx(t,e,s,i,r)):(t=il(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:La,n(a,i)&&t.ref===e.ref)return Si(t,e,r)}return e.flags|=1,t=Yi(s,i),t.ref=e.ref,t.return=e,e.child=t}function cx(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(La(s,i)&&t.ref===e.ref)if(tn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(tn=!0);else return e.lanes=t.lanes,Si(t,e,r)}return md(t,e,n,i,r)}function ux(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},lt(ds,fn),fn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,lt(ds,fn),fn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,lt(ds,fn),fn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,lt(ds,fn),fn|=i;return Xt(t,e,r,n),e.child}function dx(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function md(t,e,n,i,r){var s=rn(n)?Ar:Gt.current;return s=bs(e,s),xs(e,r),n=ih(t,e,n,i,s,r),i=rh(),t!==null&&!tn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Si(t,e,r)):(ht&&i&&Wf(e),e.flags|=1,Xt(t,e,n,r),e.child)}function Wp(t,e,n,i,r){if(rn(n)){var s=!0;Tl(e)}else s=!1;if(xs(e,r),e.stateNode===null)el(t,e),ax(e,n,i),hd(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=An(u):(u=rn(n)?Ar:Gt.current,u=bs(e,u));var f=n.getDerivedStateFromProps,p=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function";p||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&zp(e,a,i,u),Di=!1;var h=e.memoizedState;a.state=h,Pl(e,i,a,r),l=e.memoizedState,o!==i||h!==l||nn.current||Di?(typeof f=="function"&&(fd(e,n,f,i),l=e.memoizedState),(o=Di||Fp(e,n,o,i,h,l,u))?(p||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,z0(t,e),o=e.memoizedProps,u=e.type===e.elementType?o:In(e.type,o),a.props=u,p=e.pendingProps,h=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=An(l):(l=rn(n)?Ar:Gt.current,l=bs(e,l));var g=n.getDerivedStateFromProps;(f=typeof g=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==p||h!==l)&&zp(e,a,i,l),Di=!1,h=e.memoizedState,a.state=h,Pl(e,i,a,r);var v=e.memoizedState;o!==p||h!==v||nn.current||Di?(typeof g=="function"&&(fd(e,n,g,i),v=e.memoizedState),(u=Di||Fp(e,n,u,i,h,v,l)||!1)?(f||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,v,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,v,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),a.props=i,a.state=v,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return gd(t,e,n,i,s,r)}function gd(t,e,n,i,r,s){dx(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Np(e,n,!1),Si(t,e,s);i=e.stateNode,J_.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Es(e,t.child,null,s),e.child=Es(e,null,o,s)):Xt(t,e,o,s),e.memoizedState=i.state,r&&Np(e,n,!0),e.child}function fx(t){var e=t.stateNode;e.pendingContext?Rp(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Rp(t,e.context,!1),Jf(t,e.containerInfo)}function Xp(t,e,n,i,r){return Ms(),$f(r),e.flags|=256,Xt(t,e,n,i),e.child}var xd={dehydrated:null,treeContext:null,retryLane:0};function vd(t){return{baseLanes:t,cachePool:null,transitions:null}}function hx(t,e,n){var i=e.pendingProps,r=mt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),lt(mt,r&1),t===null)return ud(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=ac(a,i,0,null),t=Tr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=vd(n),e.memoizedState=xd,t):oh(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return e1(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Yi(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Yi(o,s):(s=Tr(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?vd(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=xd,i}return s=t.child,t=s.sibling,i=Yi(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function oh(t,e){return e=ac({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function go(t,e,n,i){return i!==null&&$f(i),Es(e,t.child,null,n),t=oh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function e1(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=qc(Error(ce(422))),go(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=ac({mode:"visible",children:i.children},r,0,null),s=Tr(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Es(e,t.child,null,a),e.child.memoizedState=vd(a),e.memoizedState=xd,s);if(!(e.mode&1))return go(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(ce(419)),i=qc(s,i,void 0),go(t,e,a,i)}if(o=(a&t.childLanes)!==0,tn||o){if(i=kt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,_i(t,r),Hn(i,t,r,-1))}return hh(),i=qc(Error(ce(421))),go(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=h1.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,pn=Wi(r.nextSibling),mn=e,ht=!0,Fn=null,t!==null&&(Sn[wn++]=hi,Sn[wn++]=pi,Sn[wn++]=Cr,hi=t.id,pi=t.overflow,Cr=e),e=oh(e,i.children),e.flags|=4096,e)}function $p(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),dd(t.return,e,n)}function Yc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function px(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Xt(t,e,i.children,n),i=mt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&$p(t,n,e);else if(t.tag===19)$p(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(lt(mt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Ll(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Yc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Ll(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Yc(e,!0,n,null,s);break;case"together":Yc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function el(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Si(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Nr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ce(153));if(e.child!==null){for(t=e.child,n=Yi(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Yi(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function t1(t,e,n){switch(e.tag){case 3:fx(e),Ms();break;case 5:B0(e);break;case 1:rn(e.type)&&Tl(e);break;case 4:Jf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;lt(Rl,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(lt(mt,mt.current&1),e.flags|=128,null):n&e.child.childLanes?hx(t,e,n):(lt(mt,mt.current&1),t=Si(t,e,n),t!==null?t.sibling:null);lt(mt,mt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return px(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),lt(mt,mt.current),i)break;return null;case 22:case 23:return e.lanes=0,ux(t,e,n)}return Si(t,e,n)}var mx,yd,gx,xx;mx=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};yd=function(){};gx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,wr(Qn.current);var s=null;switch(n){case"input":r=ju(t,r),i=ju(t,i),s=[];break;case"select":r=xt({},r,{value:void 0}),i=xt({},i,{value:void 0}),s=[];break;case"textarea":r=Gu(t,r),i=Gu(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Ml)}Xu(n,i);var a;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ea.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ea.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&ut("scroll",t),s||o===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};xx=function(t,e,n,i){n!==i&&(e.flags|=4)};function Qs(t,e){if(!ht)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Bt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function n1(t,e,n){var i=e.pendingProps;switch(Xf(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Bt(e),null;case 1:return rn(e.type)&&El(),Bt(e),null;case 3:return i=e.stateNode,Ts(),ft(nn),ft(Gt),th(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(po(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Fn!==null&&(Ad(Fn),Fn=null))),yd(t,e),Bt(e),null;case 5:eh(e);var r=wr(Oa.current);if(n=e.type,t!==null&&e.stateNode!=null)gx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ce(166));return Bt(e),null}if(t=wr(Qn.current),po(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Yn]=e,i[Ia]=s,t=(e.mode&1)!==0,n){case"dialog":ut("cancel",i),ut("close",i);break;case"iframe":case"object":case"embed":ut("load",i);break;case"video":case"audio":for(r=0;r<ha.length;r++)ut(ha[r],i);break;case"source":ut("error",i);break;case"img":case"image":case"link":ut("error",i),ut("load",i);break;case"details":ut("toggle",i);break;case"input":np(i,s),ut("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},ut("invalid",i);break;case"textarea":rp(i,s),ut("invalid",i)}Xu(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&ho(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&ho(i.textContent,o,t),r=["children",""+o]):Ea.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&ut("scroll",i)}switch(n){case"input":ro(i),ip(i,s,!0);break;case"textarea":ro(i),sp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ml)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Wg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Yn]=e,t[Ia]=i,mx(t,e,!1,!1),e.stateNode=t;e:{switch(a=$u(n,i),n){case"dialog":ut("cancel",t),ut("close",t),r=i;break;case"iframe":case"object":case"embed":ut("load",t),r=i;break;case"video":case"audio":for(r=0;r<ha.length;r++)ut(ha[r],t);r=i;break;case"source":ut("error",t),r=i;break;case"img":case"image":case"link":ut("error",t),ut("load",t),r=i;break;case"details":ut("toggle",t),r=i;break;case"input":np(t,i),r=ju(t,i),ut("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=xt({},i,{value:void 0}),ut("invalid",t);break;case"textarea":rp(t,i),r=Gu(t,i),ut("invalid",t);break;default:r=i}Xu(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?qg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Xg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ta(t,l):typeof l=="number"&&Ta(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ea.hasOwnProperty(s)?l!=null&&s==="onScroll"&&ut("scroll",t):l!=null&&Pf(t,s,l,a))}switch(n){case"input":ro(t),ip(t,i,!1);break;case"textarea":ro(t),sp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Ji(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?hs(t,!!i.multiple,s,!1):i.defaultValue!=null&&hs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Ml)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Bt(e),null;case 6:if(t&&e.stateNode!=null)xx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ce(166));if(n=wr(Oa.current),wr(Qn.current),po(e)){if(i=e.stateNode,n=e.memoizedProps,i[Yn]=e,(s=i.nodeValue!==n)&&(t=mn,t!==null))switch(t.tag){case 3:ho(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ho(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Yn]=e,e.stateNode=i}return Bt(e),null;case 13:if(ft(mt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ht&&pn!==null&&e.mode&1&&!(e.flags&128))I0(),Ms(),e.flags|=98560,s=!1;else if(s=po(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ce(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ce(317));s[Yn]=e}else Ms(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Bt(e),s=!1}else Fn!==null&&(Ad(Fn),Fn=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||mt.current&1?Ct===0&&(Ct=3):hh())),e.updateQueue!==null&&(e.flags|=4),Bt(e),null);case 4:return Ts(),yd(t,e),t===null&&ka(e.stateNode.containerInfo),Bt(e),null;case 10:return Kf(e.type._context),Bt(e),null;case 17:return rn(e.type)&&El(),Bt(e),null;case 19:if(ft(mt),s=e.memoizedState,s===null)return Bt(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Qs(s,!1);else{if(Ct!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Ll(t),a!==null){for(e.flags|=128,Qs(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return lt(mt,mt.current&1|2),e.child}t=t.sibling}s.tail!==null&&St()>Cs&&(e.flags|=128,i=!0,Qs(s,!1),e.lanes=4194304)}else{if(!i)if(t=Ll(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Qs(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!ht)return Bt(e),null}else 2*St()-s.renderingStartTime>Cs&&n!==1073741824&&(e.flags|=128,i=!0,Qs(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=St(),e.sibling=null,n=mt.current,lt(mt,i?n&1|2:n&1),e):(Bt(e),null);case 22:case 23:return fh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?fn&1073741824&&(Bt(e),e.subtreeFlags&6&&(e.flags|=8192)):Bt(e),null;case 24:return null;case 25:return null}throw Error(ce(156,e.tag))}function i1(t,e){switch(Xf(e),e.tag){case 1:return rn(e.type)&&El(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ts(),ft(nn),ft(Gt),th(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return eh(e),null;case 13:if(ft(mt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ce(340));Ms()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ft(mt),null;case 4:return Ts(),null;case 10:return Kf(e.type._context),null;case 22:case 23:return fh(),null;case 24:return null;default:return null}}var xo=!1,Ht=!1,r1=typeof WeakSet=="function"?WeakSet:Set,Se=null;function us(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){yt(t,e,i)}else n.current=null}function _d(t,e,n){try{n()}catch(i){yt(t,e,i)}}var qp=!1;function s1(t,e){if(id=Sl,t=w0(),Gf(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,u=0,f=0,p=t,h=null;t:for(;;){for(var g;p!==n||r!==0&&p.nodeType!==3||(o=a+r),p!==s||i!==0&&p.nodeType!==3||(l=a+i),p.nodeType===3&&(a+=p.nodeValue.length),(g=p.firstChild)!==null;)h=p,p=g;for(;;){if(p===t)break t;if(h===n&&++u===r&&(o=a),h===s&&++f===i&&(l=a),(g=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=g}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(rd={focusedElem:t,selectionRange:n},Sl=!1,Se=e;Se!==null;)if(e=Se,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Se=t;else for(;Se!==null;){e=Se;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var w=v.memoizedProps,m=v.memoizedState,d=e.stateNode,y=d.getSnapshotBeforeUpdate(e.elementType===e.type?w:In(e.type,w),m);d.__reactInternalSnapshotBeforeUpdate=y}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ce(163))}}catch(b){yt(e,e.return,b)}if(t=e.sibling,t!==null){t.return=e.return,Se=t;break}Se=e.return}return v=qp,qp=!1,v}function wa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&_d(e,n,s)}r=r.next}while(r!==i)}}function rc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Sd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function vx(t){var e=t.alternate;e!==null&&(t.alternate=null,vx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Yn],delete e[Ia],delete e[od],delete e[j_],delete e[V_])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function yx(t){return t.tag===5||t.tag===3||t.tag===4}function Yp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||yx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function wd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Ml));else if(i!==4&&(t=t.child,t!==null))for(wd(t,e,n),t=t.sibling;t!==null;)wd(t,e,n),t=t.sibling}function bd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(bd(t,e,n),t=t.sibling;t!==null;)bd(t,e,n),t=t.sibling}var It=null,Un=!1;function Ti(t,e,n){for(n=n.child;n!==null;)_x(t,e,n),n=n.sibling}function _x(t,e,n){if(Zn&&typeof Zn.onCommitFiberUnmount=="function")try{Zn.onCommitFiberUnmount(Kl,n)}catch{}switch(n.tag){case 5:Ht||us(n,e);case 6:var i=It,r=Un;It=null,Ti(t,e,n),It=i,Un=r,It!==null&&(Un?(t=It,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):It.removeChild(n.stateNode));break;case 18:It!==null&&(Un?(t=It,n=n.stateNode,t.nodeType===8?Vc(t.parentNode,n):t.nodeType===1&&Vc(t,n),Na(t)):Vc(It,n.stateNode));break;case 4:i=It,r=Un,It=n.stateNode.containerInfo,Un=!0,Ti(t,e,n),It=i,Un=r;break;case 0:case 11:case 14:case 15:if(!Ht&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&_d(n,e,a),r=r.next}while(r!==i)}Ti(t,e,n);break;case 1:if(!Ht&&(us(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){yt(n,e,o)}Ti(t,e,n);break;case 21:Ti(t,e,n);break;case 22:n.mode&1?(Ht=(i=Ht)||n.memoizedState!==null,Ti(t,e,n),Ht=i):Ti(t,e,n);break;default:Ti(t,e,n)}}function Kp(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new r1),e.forEach(function(i){var r=p1.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Pn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:It=o.stateNode,Un=!1;break e;case 3:It=o.stateNode.containerInfo,Un=!0;break e;case 4:It=o.stateNode.containerInfo,Un=!0;break e}o=o.return}if(It===null)throw Error(ce(160));_x(s,a,r),It=null,Un=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){yt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Sx(e,t),e=e.sibling}function Sx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Pn(e,t),Wn(t),i&4){try{wa(3,t,t.return),rc(3,t)}catch(w){yt(t,t.return,w)}try{wa(5,t,t.return)}catch(w){yt(t,t.return,w)}}break;case 1:Pn(e,t),Wn(t),i&512&&n!==null&&us(n,n.return);break;case 5:if(Pn(e,t),Wn(t),i&512&&n!==null&&us(n,n.return),t.flags&32){var r=t.stateNode;try{Ta(r,"")}catch(w){yt(t,t.return,w)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Hg(r,s),$u(o,a);var u=$u(o,s);for(a=0;a<l.length;a+=2){var f=l[a],p=l[a+1];f==="style"?qg(r,p):f==="dangerouslySetInnerHTML"?Xg(r,p):f==="children"?Ta(r,p):Pf(r,f,p,u)}switch(o){case"input":Vu(r,s);break;case"textarea":Gg(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?hs(r,!!s.multiple,g,!1):h!==!!s.multiple&&(s.defaultValue!=null?hs(r,!!s.multiple,s.defaultValue,!0):hs(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ia]=s}catch(w){yt(t,t.return,w)}}break;case 6:if(Pn(e,t),Wn(t),i&4){if(t.stateNode===null)throw Error(ce(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(w){yt(t,t.return,w)}}break;case 3:if(Pn(e,t),Wn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Na(e.containerInfo)}catch(w){yt(t,t.return,w)}break;case 4:Pn(e,t),Wn(t);break;case 13:Pn(e,t),Wn(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(uh=St())),i&4&&Kp(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(Ht=(u=Ht)||f,Pn(e,t),Ht=u):Pn(e,t),Wn(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(Se=t,f=t.child;f!==null;){for(p=Se=f;Se!==null;){switch(h=Se,g=h.child,h.tag){case 0:case 11:case 14:case 15:wa(4,h,h.return);break;case 1:us(h,h.return);var v=h.stateNode;if(typeof v.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(w){yt(i,n,w)}}break;case 5:us(h,h.return);break;case 22:if(h.memoizedState!==null){Qp(p);continue}}g!==null?(g.return=h,Se=g):Qp(p)}f=f.sibling}e:for(f=null,p=t;;){if(p.tag===5){if(f===null){f=p;try{r=p.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=p.stateNode,l=p.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=$g("display",a))}catch(w){yt(t,t.return,w)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=u?"":p.memoizedProps}catch(w){yt(t,t.return,w)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Pn(e,t),Wn(t),i&4&&Kp(t);break;case 21:break;default:Pn(e,t),Wn(t)}}function Wn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(yx(n)){var i=n;break e}n=n.return}throw Error(ce(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ta(r,""),i.flags&=-33);var s=Yp(t);bd(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Yp(t);wd(t,o,a);break;default:throw Error(ce(161))}}catch(l){yt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function a1(t,e,n){Se=t,wx(t)}function wx(t,e,n){for(var i=(t.mode&1)!==0;Se!==null;){var r=Se,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||xo;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Ht;o=xo;var u=Ht;if(xo=a,(Ht=l)&&!u)for(Se=r;Se!==null;)a=Se,l=a.child,a.tag===22&&a.memoizedState!==null?Jp(r):l!==null?(l.return=a,Se=l):Jp(r);for(;s!==null;)Se=s,wx(s),s=s.sibling;Se=r,xo=o,Ht=u}Zp(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Se=s):Zp(t)}}function Zp(t){for(;Se!==null;){var e=Se;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Ht||rc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Ht)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:In(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Ip(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Ip(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&Na(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ce(163))}Ht||e.flags&512&&Sd(e)}catch(h){yt(e,e.return,h)}}if(e===t){Se=null;break}if(n=e.sibling,n!==null){n.return=e.return,Se=n;break}Se=e.return}}function Qp(t){for(;Se!==null;){var e=Se;if(e===t){Se=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Se=n;break}Se=e.return}}function Jp(t){for(;Se!==null;){var e=Se;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{rc(4,e)}catch(l){yt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){yt(e,r,l)}}var s=e.return;try{Sd(e)}catch(l){yt(e,s,l)}break;case 5:var a=e.return;try{Sd(e)}catch(l){yt(e,a,l)}}}catch(l){yt(e,e.return,l)}if(e===t){Se=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Se=o;break}Se=e.return}}var o1=Math.ceil,Il=Mi.ReactCurrentDispatcher,lh=Mi.ReactCurrentOwner,Tn=Mi.ReactCurrentBatchConfig,Ze=0,kt=null,Mt=null,Ut=0,fn=0,ds=rr(0),Ct=0,ja=null,Nr=0,sc=0,ch=0,ba=null,Jt=null,uh=0,Cs=1/0,ui=null,Ul=!1,Md=null,$i=null,vo=!1,zi=null,Ol=0,Ma=0,Ed=null,tl=-1,nl=0;function $t(){return Ze&6?St():tl!==-1?tl:tl=St()}function qi(t){return t.mode&1?Ze&2&&Ut!==0?Ut&-Ut:G_.transition!==null?(nl===0&&(nl=a0()),nl):(t=st,t!==0||(t=window.event,t=t===void 0?16:h0(t.type)),t):1}function Hn(t,e,n,i){if(50<Ma)throw Ma=0,Ed=null,Error(ce(185));Wa(t,n,i),(!(Ze&2)||t!==kt)&&(t===kt&&(!(Ze&2)&&(sc|=n),Ct===4&&Ui(t,Ut)),sn(t,i),n===1&&Ze===0&&!(e.mode&1)&&(Cs=St()+500,tc&&sr()))}function sn(t,e){var n=t.callbackNode;Gy(t,e);var i=_l(t,t===kt?Ut:0);if(i===0)n!==null&&lp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&lp(n),e===1)t.tag===0?H_(em.bind(null,t)):L0(em.bind(null,t)),z_(function(){!(Ze&6)&&sr()}),n=null;else{switch(o0(i)){case 1:n=Uf;break;case 4:n=r0;break;case 16:n=yl;break;case 536870912:n=s0;break;default:n=yl}n=Nx(n,bx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function bx(t,e){if(tl=-1,nl=0,Ze&6)throw Error(ce(327));var n=t.callbackNode;if(vs()&&t.callbackNode!==n)return null;var i=_l(t,t===kt?Ut:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Fl(t,i);else{e=i;var r=Ze;Ze|=2;var s=Ex();(kt!==t||Ut!==e)&&(ui=null,Cs=St()+500,Er(t,e));do try{u1();break}catch(o){Mx(t,o)}while(!0);Yf(),Il.current=s,Ze=r,Mt!==null?e=0:(kt=null,Ut=0,e=Ct)}if(e!==0){if(e===2&&(r=Qu(t),r!==0&&(i=r,e=Td(t,r))),e===1)throw n=ja,Er(t,0),Ui(t,i),sn(t,St()),n;if(e===6)Ui(t,i);else{if(r=t.current.alternate,!(i&30)&&!l1(r)&&(e=Fl(t,i),e===2&&(s=Qu(t),s!==0&&(i=s,e=Td(t,s))),e===1))throw n=ja,Er(t,0),Ui(t,i),sn(t,St()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ce(345));case 2:mr(t,Jt,ui);break;case 3:if(Ui(t,i),(i&130023424)===i&&(e=uh+500-St(),10<e)){if(_l(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){$t(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=ad(mr.bind(null,t,Jt,ui),e);break}mr(t,Jt,ui);break;case 4:if(Ui(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Vn(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=St()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*o1(i/1960))-i,10<i){t.timeoutHandle=ad(mr.bind(null,t,Jt,ui),i);break}mr(t,Jt,ui);break;case 5:mr(t,Jt,ui);break;default:throw Error(ce(329))}}}return sn(t,St()),t.callbackNode===n?bx.bind(null,t):null}function Td(t,e){var n=ba;return t.current.memoizedState.isDehydrated&&(Er(t,e).flags|=256),t=Fl(t,e),t!==2&&(e=Jt,Jt=n,e!==null&&Ad(e)),t}function Ad(t){Jt===null?Jt=t:Jt.push.apply(Jt,t)}function l1(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Gn(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ui(t,e){for(e&=~ch,e&=~sc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Vn(e),i=1<<n;t[n]=-1,e&=~i}}function em(t){if(Ze&6)throw Error(ce(327));vs();var e=_l(t,0);if(!(e&1))return sn(t,St()),null;var n=Fl(t,e);if(t.tag!==0&&n===2){var i=Qu(t);i!==0&&(e=i,n=Td(t,i))}if(n===1)throw n=ja,Er(t,0),Ui(t,e),sn(t,St()),n;if(n===6)throw Error(ce(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,mr(t,Jt,ui),sn(t,St()),null}function dh(t,e){var n=Ze;Ze|=1;try{return t(e)}finally{Ze=n,Ze===0&&(Cs=St()+500,tc&&sr())}}function Pr(t){zi!==null&&zi.tag===0&&!(Ze&6)&&vs();var e=Ze;Ze|=1;var n=Tn.transition,i=st;try{if(Tn.transition=null,st=1,t)return t()}finally{st=i,Tn.transition=n,Ze=e,!(Ze&6)&&sr()}}function fh(){fn=ds.current,ft(ds)}function Er(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,F_(n)),Mt!==null)for(n=Mt.return;n!==null;){var i=n;switch(Xf(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&El();break;case 3:Ts(),ft(nn),ft(Gt),th();break;case 5:eh(i);break;case 4:Ts();break;case 13:ft(mt);break;case 19:ft(mt);break;case 10:Kf(i.type._context);break;case 22:case 23:fh()}n=n.return}if(kt=t,Mt=t=Yi(t.current,null),Ut=fn=e,Ct=0,ja=null,ch=sc=Nr=0,Jt=ba=null,Sr!==null){for(e=0;e<Sr.length;e++)if(n=Sr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}Sr=null}return t}function Mx(t,e){do{var n=Mt;try{if(Yf(),Qo.current=Dl,kl){for(var i=gt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}kl=!1}if(Rr=0,Lt=At=gt=null,Sa=!1,Fa=0,lh.current=null,n===null||n.return===null){Ct=1,ja=e,Mt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=Ut,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=o,p=f.tag;if(!(f.mode&1)&&(p===0||p===11||p===15)){var h=f.alternate;h?(f.updateQueue=h.updateQueue,f.memoizedState=h.memoizedState,f.lanes=h.lanes):(f.updateQueue=null,f.memoizedState=null)}var g=jp(a);if(g!==null){g.flags&=-257,Vp(g,a,o,s,e),g.mode&1&&Bp(s,u,e),e=g,l=u;var v=e.updateQueue;if(v===null){var w=new Set;w.add(l),e.updateQueue=w}else v.add(l);break e}else{if(!(e&1)){Bp(s,u,e),hh();break e}l=Error(ce(426))}}else if(ht&&o.mode&1){var m=jp(a);if(m!==null){!(m.flags&65536)&&(m.flags|=256),Vp(m,a,o,s,e),$f(As(l,o));break e}}s=l=As(l,o),Ct!==4&&(Ct=2),ba===null?ba=[s]:ba.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=ox(s,l,e);Dp(s,d);break e;case 1:o=l;var y=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof y.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&($i===null||!$i.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var b=lx(s,o,e);Dp(s,b);break e}}s=s.return}while(s!==null)}Ax(n)}catch(P){e=P,Mt===n&&n!==null&&(Mt=n=n.return);continue}break}while(!0)}function Ex(){var t=Il.current;return Il.current=Dl,t===null?Dl:t}function hh(){(Ct===0||Ct===3||Ct===2)&&(Ct=4),kt===null||!(Nr&268435455)&&!(sc&268435455)||Ui(kt,Ut)}function Fl(t,e){var n=Ze;Ze|=2;var i=Ex();(kt!==t||Ut!==e)&&(ui=null,Er(t,e));do try{c1();break}catch(r){Mx(t,r)}while(!0);if(Yf(),Ze=n,Il.current=i,Mt!==null)throw Error(ce(261));return kt=null,Ut=0,Ct}function c1(){for(;Mt!==null;)Tx(Mt)}function u1(){for(;Mt!==null&&!Iy();)Tx(Mt)}function Tx(t){var e=Rx(t.alternate,t,fn);t.memoizedProps=t.pendingProps,e===null?Ax(t):Mt=e,lh.current=null}function Ax(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=i1(n,e),n!==null){n.flags&=32767,Mt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ct=6,Mt=null;return}}else if(n=n1(n,e,fn),n!==null){Mt=n;return}if(e=e.sibling,e!==null){Mt=e;return}Mt=e=t}while(e!==null);Ct===0&&(Ct=5)}function mr(t,e,n){var i=st,r=Tn.transition;try{Tn.transition=null,st=1,d1(t,e,n,i)}finally{Tn.transition=r,st=i}return null}function d1(t,e,n,i){do vs();while(zi!==null);if(Ze&6)throw Error(ce(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ce(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Wy(t,s),t===kt&&(Mt=kt=null,Ut=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||vo||(vo=!0,Nx(yl,function(){return vs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Tn.transition,Tn.transition=null;var a=st;st=1;var o=Ze;Ze|=4,lh.current=null,s1(t,n),Sx(n,t),P_(rd),Sl=!!id,rd=id=null,t.current=n,a1(n),Uy(),Ze=o,st=a,Tn.transition=s}else t.current=n;if(vo&&(vo=!1,zi=t,Ol=r),s=t.pendingLanes,s===0&&($i=null),zy(n.stateNode),sn(t,St()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ul)throw Ul=!1,t=Md,Md=null,t;return Ol&1&&t.tag!==0&&vs(),s=t.pendingLanes,s&1?t===Ed?Ma++:(Ma=0,Ed=t):Ma=0,sr(),null}function vs(){if(zi!==null){var t=o0(Ol),e=Tn.transition,n=st;try{if(Tn.transition=null,st=16>t?16:t,zi===null)var i=!1;else{if(t=zi,zi=null,Ol=0,Ze&6)throw Error(ce(331));var r=Ze;for(Ze|=4,Se=t.current;Se!==null;){var s=Se,a=s.child;if(Se.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(Se=u;Se!==null;){var f=Se;switch(f.tag){case 0:case 11:case 15:wa(8,f,s)}var p=f.child;if(p!==null)p.return=f,Se=p;else for(;Se!==null;){f=Se;var h=f.sibling,g=f.return;if(vx(f),f===u){Se=null;break}if(h!==null){h.return=g,Se=h;break}Se=g}}}var v=s.alternate;if(v!==null){var w=v.child;if(w!==null){v.child=null;do{var m=w.sibling;w.sibling=null,w=m}while(w!==null)}}Se=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Se=a;else e:for(;Se!==null;){if(s=Se,s.flags&2048)switch(s.tag){case 0:case 11:case 15:wa(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Se=d;break e}Se=s.return}}var y=t.current;for(Se=y;Se!==null;){a=Se;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,Se=x;else e:for(a=y;Se!==null;){if(o=Se,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:rc(9,o)}}catch(P){yt(o,o.return,P)}if(o===a){Se=null;break e}var b=o.sibling;if(b!==null){b.return=o.return,Se=b;break e}Se=o.return}}if(Ze=r,sr(),Zn&&typeof Zn.onPostCommitFiberRoot=="function")try{Zn.onPostCommitFiberRoot(Kl,t)}catch{}i=!0}return i}finally{st=n,Tn.transition=e}}return!1}function tm(t,e,n){e=As(n,e),e=ox(t,e,1),t=Xi(t,e,1),e=$t(),t!==null&&(Wa(t,1,e),sn(t,e))}function yt(t,e,n){if(t.tag===3)tm(t,t,n);else for(;e!==null;){if(e.tag===3){tm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&($i===null||!$i.has(i))){t=As(n,t),t=lx(e,t,1),e=Xi(e,t,1),t=$t(),e!==null&&(Wa(e,1,t),sn(e,t));break}}e=e.return}}function f1(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=$t(),t.pingedLanes|=t.suspendedLanes&n,kt===t&&(Ut&n)===n&&(Ct===4||Ct===3&&(Ut&130023424)===Ut&&500>St()-uh?Er(t,0):ch|=n),sn(t,e)}function Cx(t,e){e===0&&(t.mode&1?(e=oo,oo<<=1,!(oo&130023424)&&(oo=4194304)):e=1);var n=$t();t=_i(t,e),t!==null&&(Wa(t,e,n),sn(t,n))}function h1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Cx(t,n)}function p1(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ce(314))}i!==null&&i.delete(e),Cx(t,n)}var Rx;Rx=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||nn.current)tn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return tn=!1,t1(t,e,n);tn=!!(t.flags&131072)}else tn=!1,ht&&e.flags&1048576&&k0(e,Cl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;el(t,e),t=e.pendingProps;var r=bs(e,Gt.current);xs(e,n),r=ih(null,e,i,t,r,n);var s=rh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,rn(i)?(s=!0,Tl(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Qf(e),r.updater=ic,e.stateNode=r,r._reactInternals=e,hd(e,i,t,n),e=gd(null,e,i,!0,s,n)):(e.tag=0,ht&&s&&Wf(e),Xt(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(el(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=g1(i),t=In(i,t),r){case 0:e=md(null,e,i,t,n);break e;case 1:e=Wp(null,e,i,t,n);break e;case 11:e=Hp(null,e,i,t,n);break e;case 14:e=Gp(null,e,i,In(i.type,t),n);break e}throw Error(ce(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:In(i,r),md(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:In(i,r),Wp(t,e,i,r,n);case 3:e:{if(fx(e),t===null)throw Error(ce(387));i=e.pendingProps,s=e.memoizedState,r=s.element,z0(t,e),Pl(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=As(Error(ce(423)),e),e=Xp(t,e,i,n,r);break e}else if(i!==r){r=As(Error(ce(424)),e),e=Xp(t,e,i,n,r);break e}else for(pn=Wi(e.stateNode.containerInfo.firstChild),mn=e,ht=!0,Fn=null,n=O0(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ms(),i===r){e=Si(t,e,n);break e}Xt(t,e,i,n)}e=e.child}return e;case 5:return B0(e),t===null&&ud(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,sd(i,r)?a=null:s!==null&&sd(i,s)&&(e.flags|=32),dx(t,e),Xt(t,e,a,n),e.child;case 6:return t===null&&ud(e),null;case 13:return hx(t,e,n);case 4:return Jf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Es(e,null,i,n):Xt(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:In(i,r),Hp(t,e,i,r,n);case 7:return Xt(t,e,e.pendingProps,n),e.child;case 8:return Xt(t,e,e.pendingProps.children,n),e.child;case 12:return Xt(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,lt(Rl,i._currentValue),i._currentValue=a,s!==null)if(Gn(s.value,a)){if(s.children===r.children&&!nn.current){e=Si(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=xi(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),dd(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(ce(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),dd(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Xt(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,xs(e,n),r=An(r),i=i(r),e.flags|=1,Xt(t,e,i,n),e.child;case 14:return i=e.type,r=In(i,e.pendingProps),r=In(i.type,r),Gp(t,e,i,r,n);case 15:return cx(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:In(i,r),el(t,e),e.tag=1,rn(i)?(t=!0,Tl(e)):t=!1,xs(e,n),ax(e,i,r),hd(e,i,r,n),gd(null,e,i,!0,t,n);case 19:return px(t,e,n);case 22:return ux(t,e,n)}throw Error(ce(156,e.tag))};function Nx(t,e){return i0(t,e)}function m1(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mn(t,e,n,i){return new m1(t,e,n,i)}function ph(t){return t=t.prototype,!(!t||!t.isReactComponent)}function g1(t){if(typeof t=="function")return ph(t)?1:0;if(t!=null){if(t=t.$$typeof,t===kf)return 11;if(t===Df)return 14}return 2}function Yi(t,e){var n=t.alternate;return n===null?(n=Mn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function il(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")ph(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case ts:return Tr(n.children,r,s,e);case Lf:a=8,r|=8;break;case Ou:return t=Mn(12,n,e,r|2),t.elementType=Ou,t.lanes=s,t;case Fu:return t=Mn(13,n,e,r),t.elementType=Fu,t.lanes=s,t;case zu:return t=Mn(19,n,e,r),t.elementType=zu,t.lanes=s,t;case Bg:return ac(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Fg:a=10;break e;case zg:a=9;break e;case kf:a=11;break e;case Df:a=14;break e;case ki:a=16,i=null;break e}throw Error(ce(130,t==null?t:typeof t,""))}return e=Mn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Tr(t,e,n,i){return t=Mn(7,t,i,e),t.lanes=n,t}function ac(t,e,n,i){return t=Mn(22,t,i,e),t.elementType=Bg,t.lanes=n,t.stateNode={isHidden:!1},t}function Kc(t,e,n){return t=Mn(6,t,null,e),t.lanes=n,t}function Zc(t,e,n){return e=Mn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function x1(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Pc(0),this.expirationTimes=Pc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function mh(t,e,n,i,r,s,a,o,l){return t=new x1(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Mn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Qf(s),t}function v1(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:es,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Px(t){if(!t)return er;t=t._reactInternals;e:{if(Ur(t)!==t||t.tag!==1)throw Error(ce(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(rn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ce(171))}if(t.tag===1){var n=t.type;if(rn(n))return P0(t,n,e)}return e}function Lx(t,e,n,i,r,s,a,o,l){return t=mh(n,i,!0,t,r,s,a,o,l),t.context=Px(null),n=t.current,i=$t(),r=qi(n),s=xi(i,r),s.callback=e??null,Xi(n,s,r),t.current.lanes=r,Wa(t,r,i),sn(t,i),t}function oc(t,e,n,i){var r=e.current,s=$t(),a=qi(r);return n=Px(n),e.context===null?e.context=n:e.pendingContext=n,e=xi(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Xi(r,e,a),t!==null&&(Hn(t,r,a,s),Zo(t,r,a)),a}function zl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function nm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function gh(t,e){nm(t,e),(t=t.alternate)&&nm(t,e)}function y1(){return null}var kx=typeof reportError=="function"?reportError:function(t){console.error(t)};function xh(t){this._internalRoot=t}lc.prototype.render=xh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ce(409));oc(t,e,null,null)};lc.prototype.unmount=xh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Pr(function(){oc(null,t,null,null)}),e[yi]=null}};function lc(t){this._internalRoot=t}lc.prototype.unstable_scheduleHydration=function(t){if(t){var e=u0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ii.length&&e!==0&&e<Ii[n].priority;n++);Ii.splice(n,0,t),n===0&&f0(t)}};function vh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function cc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function im(){}function _1(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=zl(a);s.call(u)}}var a=Lx(e,i,t,0,null,!1,!1,"",im);return t._reactRootContainer=a,t[yi]=a.current,ka(t.nodeType===8?t.parentNode:t),Pr(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=zl(l);o.call(u)}}var l=mh(t,0,!1,null,null,!1,!1,"",im);return t._reactRootContainer=l,t[yi]=l.current,ka(t.nodeType===8?t.parentNode:t),Pr(function(){oc(e,l,n,i)}),l}function uc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=zl(a);o.call(l)}}oc(e,a,t,r)}else a=_1(n,e,t,r,i);return zl(a)}l0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=fa(e.pendingLanes);n!==0&&(Of(e,n|1),sn(e,St()),!(Ze&6)&&(Cs=St()+500,sr()))}break;case 13:Pr(function(){var i=_i(t,1);if(i!==null){var r=$t();Hn(i,t,1,r)}}),gh(t,1)}};Ff=function(t){if(t.tag===13){var e=_i(t,134217728);if(e!==null){var n=$t();Hn(e,t,134217728,n)}gh(t,134217728)}};c0=function(t){if(t.tag===13){var e=qi(t),n=_i(t,e);if(n!==null){var i=$t();Hn(n,t,e,i)}gh(t,e)}};u0=function(){return st};d0=function(t,e){var n=st;try{return st=t,e()}finally{st=n}};Yu=function(t,e,n){switch(e){case"input":if(Vu(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=ec(i);if(!r)throw Error(ce(90));Vg(i),Vu(i,r)}}}break;case"textarea":Gg(t,n);break;case"select":e=n.value,e!=null&&hs(t,!!n.multiple,e,!1)}};Zg=dh;Qg=Pr;var S1={usingClientEntryPoint:!1,Events:[$a,ss,ec,Yg,Kg,dh]},Js={findFiberByHostInstance:_r,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},w1={bundleType:Js.bundleType,version:Js.version,rendererPackageName:Js.rendererPackageName,rendererConfig:Js.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Mi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=t0(t),t===null?null:t.stateNode},findFiberByHostInstance:Js.findFiberByHostInstance||y1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yo.isDisabled&&yo.supportsFiber)try{Kl=yo.inject(w1),Zn=yo}catch{}}xn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=S1;xn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vh(e))throw Error(ce(200));return v1(t,e,null,n)};xn.createRoot=function(t,e){if(!vh(t))throw Error(ce(299));var n=!1,i="",r=kx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=mh(t,1,!1,null,null,n,!1,i,r),t[yi]=e.current,ka(t.nodeType===8?t.parentNode:t),new xh(e)};xn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ce(188)):(t=Object.keys(t).join(","),Error(ce(268,t)));return t=t0(e),t=t===null?null:t.stateNode,t};xn.flushSync=function(t){return Pr(t)};xn.hydrate=function(t,e,n){if(!cc(e))throw Error(ce(200));return uc(null,t,e,!0,n)};xn.hydrateRoot=function(t,e,n){if(!vh(t))throw Error(ce(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=kx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=Lx(e,null,t,1,n??null,r,!1,s,a),t[yi]=e.current,ka(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new lc(e)};xn.render=function(t,e,n){if(!cc(e))throw Error(ce(200));return uc(null,t,e,!1,n)};xn.unmountComponentAtNode=function(t){if(!cc(t))throw Error(ce(40));return t._reactRootContainer?(Pr(function(){uc(null,null,t,!1,function(){t._reactRootContainer=null,t[yi]=null})}),!0):!1};xn.unstable_batchedUpdates=dh;xn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!cc(n))throw Error(ce(200));if(t==null||t._reactInternals===void 0)throw Error(ce(38));return uc(t,e,n,!1,i)};xn.version="18.3.1-next-f1338f8080-20240426";function Dx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Dx)}catch(t){console.error(t)}}Dx(),Dg.exports=xn;var b1=Dg.exports,rm=b1;Iu.createRoot=rm.createRoot,Iu.hydrateRoot=rm.hydrateRoot;/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M1=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ix=(...t)=>t.filter((e,n,i)=>!!e&&i.indexOf(e)===n).join(" ");/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var E1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=$.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:a,...o},l)=>$.createElement("svg",{ref:l,...E1,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:Ix("lucide",r),...o},[...a.map(([u,f])=>$.createElement(u,f)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const me=(t,e)=>{const n=$.forwardRef(({className:i,...r},s)=>$.createElement(T1,{ref:s,iconNode:e,className:Ix(`lucide-${M1(t)}`,i),...r}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=me("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=me("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=me("BellRing",[["path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",key:"1qo2s2"}],["path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0",key:"qgo35s"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8",key:"tap9e0"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6",key:"5bb3ad"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cd=me("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=me("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=me("Captions",[["rect",{width:"18",height:"14",x:"3",y:"5",rx:"2",ry:"2",key:"12ruh7"}],["path",{d:"M7 15h4M15 15h2M7 11h2M13 11h4",key:"1ueiar"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=me("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=me("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dc=me("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=me("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=me("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=me("Coins",[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I1=me("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U1=me("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O1=me("Cylinder",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5",key:"aqi0yr"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ya=me("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F1=me("EllipsisVertical",[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z1=me("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B1=me("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j1=me("FileAudio",[["path",{d:"M17.5 22h.5a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3",key:"rslqgf"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M2 19a2 2 0 1 1 4 0v1a2 2 0 1 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 1 1-4 0v-1a2 2 0 1 1 4 0",key:"9f7x3i"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=me("FilePenLine",[["path",{d:"m18 5-2.414-2.414A2 2 0 0 0 14.172 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2",key:"142zxg"}],["path",{d:"M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"2t3380"}],["path",{d:"M8 18h1",key:"13wk12"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bi=me("Film",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ox=me("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V1=me("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Va=me("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H1=me("Laptop",[["path",{d:"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16",key:"tarvll"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fx=me("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rs=me("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G1=me("LockOpen",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bl=me("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rd=me("LogIn",[["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}],["polyline",{points:"10 17 15 12 10 7",key:"1ail0h"}],["line",{x1:"15",x2:"3",y1:"12",y2:"12",key:"v6grx8"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=me("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W1=me("MessageSquarePlus",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M12 7v6",key:"lw1j43"}],["path",{d:"M9 10h6",key:"9gxzsh"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zx=me("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=me("Mic",[["path",{d:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",key:"131961"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X1=me("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $1=me("Music",[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q1=me("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y1=me("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K1=me("Paperclip",[["path",{d:"m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48",key:"1u3ebp"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _h=me("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z1=me("PenLine",[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",key:"1ykcvy"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=me("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ki=me("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q1=me("Power",[["path",{d:"M12 2v10",key:"mnfbl"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04",key:"obofu9"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bx=me("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J1=me("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=me("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lm=me("Scissors",[["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M8.12 8.12 12 12",key:"1alkpv"}],["path",{d:"M20 4 8.12 15.88",key:"xgtan2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M14.8 14.8 20 20",key:"ptml3r"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=me("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=me("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=me("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jl=me("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fc=me("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=me("ShoppingCart",[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=me("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=me("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zs=me("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=me("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=me("Star",[["polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",key:"8f66p6"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hc=me("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gx=me("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=me("Type",[["polyline",{points:"4 7 4 4 20 4 20 7",key:"1nosan"}],["line",{x1:"9",x2:"15",y1:"20",y2:"20",key:"swin9y"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20",key:"1tx1rr"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=me("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=me("UserCog",[["circle",{cx:"18",cy:"15",r:"3",key:"gjjjvw"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M10 15H6a4 4 0 0 0-4 4v2",key:"1nfge6"}],["path",{d:"m21.7 16.4-.9-.3",key:"12j9ji"}],["path",{d:"m15.2 13.9-.9-.3",key:"1fdjdi"}],["path",{d:"m16.6 18.7.3-.9",key:"heedtr"}],["path",{d:"m19.1 12.2.3-.9",key:"1af3ki"}],["path",{d:"m19.6 18.7-.4-1",key:"1x9vze"}],["path",{d:"m16.8 12.3-.4-1",key:"vqeiwj"}],["path",{d:"m14.3 16.6 1-.4",key:"1qlj63"}],["path",{d:"m20.7 13.8 1-.4",key:"1v5t8k"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=me("UserPlus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=me("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=me("Video",[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lr=me("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=me("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nd=me("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pd=me("WandSparkles",[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ji=me("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),ti=Object.create(null);ti.open="0";ti.close="1";ti.ping="2";ti.pong="3";ti.message="4";ti.upgrade="5";ti.noop="6";const rl=Object.create(null);Object.keys(ti).forEach(t=>{rl[ti[t]]=t});const Ld={type:"error",data:"parser error"},Xx=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",$x=typeof ArrayBuffer=="function",qx=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t&&t.buffer instanceof ArrayBuffer,wh=({type:t,data:e},n,i)=>Xx&&e instanceof Blob?n?i(e):um(e,i):$x&&(e instanceof ArrayBuffer||qx(e))?n?i(e):um(new Blob([e]),i):i(ti[t]+(e||"")),um=(t,e)=>{const n=new FileReader;return n.onload=function(){const i=n.result.split(",")[1];e("b"+(i||""))},n.readAsDataURL(t)};function dm(t){return t instanceof Uint8Array?t:t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}let Qc;function dS(t,e){if(Xx&&t.data instanceof Blob)return t.data.arrayBuffer().then(dm).then(e);if($x&&(t.data instanceof ArrayBuffer||qx(t.data)))return e(dm(t.data));wh(t,!1,n=>{Qc||(Qc=new TextEncoder),e(Qc.encode(n))})}const fm="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",pa=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let t=0;t<fm.length;t++)pa[fm.charCodeAt(t)]=t;const fS=t=>{let e=t.length*.75,n=t.length,i,r=0,s,a,o,l;t[t.length-1]==="="&&(e--,t[t.length-2]==="="&&e--);const u=new ArrayBuffer(e),f=new Uint8Array(u);for(i=0;i<n;i+=4)s=pa[t.charCodeAt(i)],a=pa[t.charCodeAt(i+1)],o=pa[t.charCodeAt(i+2)],l=pa[t.charCodeAt(i+3)],f[r++]=s<<2|a>>4,f[r++]=(a&15)<<4|o>>2,f[r++]=(o&3)<<6|l&63;return u},hS=typeof ArrayBuffer=="function",bh=(t,e)=>{if(typeof t!="string")return{type:"message",data:Yx(t,e)};const n=t.charAt(0);return n==="b"?{type:"message",data:pS(t.substring(1),e)}:rl[n]?t.length>1?{type:rl[n],data:t.substring(1)}:{type:rl[n]}:Ld},pS=(t,e)=>{if(hS){const n=fS(t);return Yx(n,e)}else return{base64:!0,data:t}},Yx=(t,e)=>{switch(e){case"blob":return t instanceof Blob?t:new Blob([t]);case"arraybuffer":default:return t instanceof ArrayBuffer?t:t.buffer}},Kx="",mS=(t,e)=>{const n=t.length,i=new Array(n);let r=0;t.forEach((s,a)=>{wh(s,!1,o=>{i[a]=o,++r===n&&e(i.join(Kx))})})},gS=(t,e)=>{const n=t.split(Kx),i=[];for(let r=0;r<n.length;r++){const s=bh(n[r],e);if(i.push(s),s.type==="error")break}return i};function xS(){return new TransformStream({transform(t,e){dS(t,n=>{const i=n.length;let r;if(i<126)r=new Uint8Array(1),new DataView(r.buffer).setUint8(0,i);else if(i<65536){r=new Uint8Array(3);const s=new DataView(r.buffer);s.setUint8(0,126),s.setUint16(1,i)}else{r=new Uint8Array(9);const s=new DataView(r.buffer);s.setUint8(0,127),s.setBigUint64(1,BigInt(i))}t.data&&typeof t.data!="string"&&(r[0]|=128),e.enqueue(r),e.enqueue(n)})}})}let Jc;function _o(t){return t.reduce((e,n)=>e+n.length,0)}function So(t,e){if(t[0].length===e)return t.shift();const n=new Uint8Array(e);let i=0;for(let r=0;r<e;r++)n[r]=t[0][i++],i===t[0].length&&(t.shift(),i=0);return t.length&&i<t[0].length&&(t[0]=t[0].slice(i)),n}function vS(t,e){Jc||(Jc=new TextDecoder);const n=[];let i=0,r=-1,s=!1;return new TransformStream({transform(a,o){for(n.push(a);;){if(i===0){if(_o(n)<1)break;const l=So(n,1);s=(l[0]&128)===128,r=l[0]&127,r<126?i=3:r===126?i=1:i=2}else if(i===1){if(_o(n)<2)break;const l=So(n,2);r=new DataView(l.buffer,l.byteOffset,l.length).getUint16(0),i=3}else if(i===2){if(_o(n)<8)break;const l=So(n,8),u=new DataView(l.buffer,l.byteOffset,l.length),f=u.getUint32(0);if(f>Math.pow(2,21)-1){o.enqueue(Ld);break}r=f*Math.pow(2,32)+u.getUint32(4),i=3}else{if(_o(n)<r)break;const l=So(n,r);o.enqueue(bh(s?l:Jc.decode(l),e)),i=0}if(r===0||r>t){o.enqueue(Ld);break}}}})}const Zx=4;function Et(t){if(t)return yS(t)}function yS(t){for(var e in Et.prototype)t[e]=Et.prototype[e];return t}Et.prototype.on=Et.prototype.addEventListener=function(t,e){return this._callbacks=this._callbacks||{},(this._callbacks["$"+t]=this._callbacks["$"+t]||[]).push(e),this};Et.prototype.once=function(t,e){function n(){this.off(t,n),e.apply(this,arguments)}return n.fn=e,this.on(t,n),this};Et.prototype.off=Et.prototype.removeListener=Et.prototype.removeAllListeners=Et.prototype.removeEventListener=function(t,e){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var n=this._callbacks["$"+t];if(!n)return this;if(arguments.length==1)return delete this._callbacks["$"+t],this;for(var i,r=0;r<n.length;r++)if(i=n[r],i===e||i.fn===e){n.splice(r,1);break}return n.length===0&&delete this._callbacks["$"+t],this};Et.prototype.emit=function(t){this._callbacks=this._callbacks||{};for(var e=new Array(arguments.length-1),n=this._callbacks["$"+t],i=1;i<arguments.length;i++)e[i-1]=arguments[i];if(n){n=n.slice(0);for(var i=0,r=n.length;i<r;++i)n[i].apply(this,e)}return this};Et.prototype.emitReserved=Et.prototype.emit;Et.prototype.listeners=function(t){return this._callbacks=this._callbacks||{},this._callbacks["$"+t]||[]};Et.prototype.hasListeners=function(t){return!!this.listeners(t).length};const pc=typeof Promise=="function"&&typeof Promise.resolve=="function"?e=>Promise.resolve().then(e):(e,n)=>n(e,0),bn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),_S="arraybuffer";function Qx(t,...e){return e.reduce((n,i)=>(t.hasOwnProperty(i)&&(n[i]=t[i]),n),{})}const SS=bn.setTimeout,wS=bn.clearTimeout;function mc(t,e){e.useNativeTimers?(t.setTimeoutFn=SS.bind(bn),t.clearTimeoutFn=wS.bind(bn)):(t.setTimeoutFn=bn.setTimeout.bind(bn),t.clearTimeoutFn=bn.clearTimeout.bind(bn))}function bS(t){var e;return typeof t=="string"?MS(t):Math.ceil(((e=t.byteLength)!==null&&e!==void 0?e:t.size)/3)*4}function MS(t){let e=0,n=0;for(let i=0,r=t.length;i<r;i++)e=t.charCodeAt(i),e<128?n+=1:e<2048?n+=2:e<55296||e>=57344?n+=3:(i++,n+=4);return n}function Jx(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function ES(t){let e="";for(let n in t)t.hasOwnProperty(n)&&(e.length&&(e+="&"),e+=encodeURIComponent(n)+"="+encodeURIComponent(t[n]));return e}function TS(t){let e={},n=t.split("&");for(let i=0,r=n.length;i<r;i++){let s=n[i].split("=");e[decodeURIComponent(s[0])]=decodeURIComponent(s.slice(1).join("="))}return e}class AS extends Error{constructor(e,n,i){super(e),this.description=n,this.context=i,this.type="TransportError"}}class Mh extends Et{constructor(e){super(),this.writable=!1,mc(this,e),this.opts=e,this.query=e.query,this.socket=e.socket,this.supportsBinary=!e.forceBase64}onError(e,n,i){return super.emitReserved("error",new AS(e,n,i)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(e){this.readyState==="open"&&this.write(e)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(e){const n=bh(e,this.socket.binaryType);this.onPacket(n)}onPacket(e){super.emitReserved("packet",e)}onClose(e){this.readyState="closed",super.emitReserved("close",e)}pause(e){}createUri(e,n={}){return e+"://"+this._hostname()+this._port()+this.opts.path+this._query(n)}_hostname(){const e=this.opts.hostname;return e.indexOf(":")===-1?e:"["+e+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(e){const n=ES(e);return n.length?"?"+n:""}}class CS extends Mh{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(e){this.readyState="pausing";const n=()=>{this.readyState="paused",e()};if(this._polling||!this.writable){let i=0;this._polling&&(i++,this.once("pollComplete",function(){--i||n()})),this.writable||(i++,this.once("drain",function(){--i||n()}))}else n()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(e){const n=i=>{if(this.readyState==="opening"&&i.type==="open"&&this.onOpen(),i.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(i)};gS(e,this.socket.binaryType).forEach(n),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){this.readyState==="open"&&this.write([{type:"close"}])}write(e){this.writable=!1,mS(e,n=>{this.doWrite(n,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const e=this.opts.secure?"https":"http",n=this.query||{};return this.opts.timestampRequests!==!1&&(n[this.opts.timestampParam]=Jx()),!this.supportsBinary&&!n.sid&&(n.b64=1),this.createUri(e,n)}}let ev=!1;try{ev=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const RS=ev;function NS(){}class PS extends CS{constructor(e){if(super(e),typeof location<"u"){const n=location.protocol==="https:";let i=location.port;i||(i=n?"443":"80"),this.xd=typeof location<"u"&&e.hostname!==location.hostname||i!==e.port}}doWrite(e,n){const i=this.request({method:"POST",data:e});i.on("success",n),i.on("error",(r,s)=>{this.onError("xhr post error",r,s)})}doPoll(){const e=this.request();e.on("data",this.onData.bind(this)),e.on("error",(n,i)=>{this.onError("xhr poll error",n,i)}),this.pollXhr=e}}class Jn extends Et{constructor(e,n,i){super(),this.createRequest=e,mc(this,i),this._opts=i,this._method=i.method||"GET",this._uri=n,this._data=i.data!==void 0?i.data:null,this._create()}_create(){var e;const n=Qx(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");n.xdomain=!!this._opts.xd;const i=this._xhr=this.createRequest(n);try{i.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){i.setDisableHeaderCheck&&i.setDisableHeaderCheck(!0);for(let r in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(r)&&i.setRequestHeader(r,this._opts.extraHeaders[r])}}catch{}if(this._method==="POST")try{i.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{i.setRequestHeader("Accept","*/*")}catch{}(e=this._opts.cookieJar)===null||e===void 0||e.addCookies(i),"withCredentials"in i&&(i.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(i.timeout=this._opts.requestTimeout),i.onreadystatechange=()=>{var r;i.readyState===3&&((r=this._opts.cookieJar)===null||r===void 0||r.parseCookies(i.getResponseHeader("set-cookie"))),i.readyState===4&&(i.status===200||i.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof i.status=="number"?i.status:0)},0))},i.send(this._data)}catch(r){this.setTimeoutFn(()=>{this._onError(r)},0);return}typeof document<"u"&&(this._index=Jn.requestsCount++,Jn.requests[this._index]=this)}_onError(e){this.emitReserved("error",e,this._xhr),this._cleanup(!0)}_cleanup(e){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=NS,e)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Jn.requests[this._index],this._xhr=null}}_onLoad(){const e=this._xhr.responseText;e!==null&&(this.emitReserved("data",e),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Jn.requestsCount=0;Jn.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",hm);else if(typeof addEventListener=="function"){const t="onpagehide"in bn?"pagehide":"unload";addEventListener(t,hm,!1)}}function hm(){for(let t in Jn.requests)Jn.requests.hasOwnProperty(t)&&Jn.requests[t].abort()}const LS=function(){const t=tv({xdomain:!1});return t&&t.responseType!==null}();class kS extends PS{constructor(e){super(e);const n=e&&e.forceBase64;this.supportsBinary=LS&&!n}request(e={}){return Object.assign(e,{xd:this.xd},this.opts),new Jn(tv,this.uri(),e)}}function tv(t){const e=t.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!e||RS))return new XMLHttpRequest}catch{}if(!e)try{return new bn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const nv=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class DS extends Mh{get name(){return"websocket"}doOpen(){const e=this.uri(),n=this.opts.protocols,i=nv?{}:Qx(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(i.headers=Object.assign({},this.opts.extraHeaders));try{this.ws=this.createSocket(e,n,i)}catch(r){return this.emitReserved("error",r)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=e=>this.onClose({description:"websocket connection closed",context:e}),this.ws.onmessage=e=>this.onData(e.data),this.ws.onerror=e=>this.onError("websocket error",e)}write(e){this.writable=!1;for(let n=0;n<e.length;n++){const i=e[n],r=n===e.length-1;wh(i,this.supportsBinary,s=>{try{this.doWrite(i,s)}catch{}r&&pc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const e=this.opts.secure?"wss":"ws",n=this.query||{};return this.opts.timestampRequests&&(n[this.opts.timestampParam]=Jx()),this.supportsBinary||(n.b64=1),this.createUri(e,n)}}const eu=bn.WebSocket||bn.MozWebSocket;class IS extends DS{createSocket(e,n,i){return nv?new eu(e,n,i):n?new eu(e,n):new eu(e)}doWrite(e,n){this.ws.send(n)}}class US extends Mh{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(e){return this.emitReserved("error",e)}this._transport.closed.then(()=>{this.onClose()}).catch(e=>{this.onError("webtransport error",e)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(e=>{const n=vS(Number.MAX_SAFE_INTEGER,this.socket.binaryType),i=e.readable.pipeThrough(n).getReader(),r=xS();r.readable.pipeTo(e.writable),this._writer=r.writable.getWriter();const s=()=>{i.read().then(({done:o,value:l})=>{o||(this.onPacket(l),s())}).catch(o=>{})};s();const a={type:"open"};this.query.sid&&(a.data=`{"sid":"${this.query.sid}"}`),this._writer.write(a).then(()=>this.onOpen())})})}write(e){this.writable=!1;for(let n=0;n<e.length;n++){const i=e[n],r=n===e.length-1;this._writer.write(i).then(()=>{r&&pc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var e;(e=this._transport)===null||e===void 0||e.close()}}const OS={websocket:IS,webtransport:US,polling:kS},FS=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,zS=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function kd(t){if(t.length>8e3)throw"URI too long";const e=t,n=t.indexOf("["),i=t.indexOf("]");n!=-1&&i!=-1&&(t=t.substring(0,n)+t.substring(n,i).replace(/:/g,";")+t.substring(i,t.length));let r=FS.exec(t||""),s={},a=14;for(;a--;)s[zS[a]]=r[a]||"";return n!=-1&&i!=-1&&(s.source=e,s.host=s.host.substring(1,s.host.length-1).replace(/;/g,":"),s.authority=s.authority.replace("[","").replace("]","").replace(/;/g,":"),s.ipv6uri=!0),s.pathNames=BS(s,s.path),s.queryKey=jS(s,s.query),s}function BS(t,e){const n=/\/{2,9}/g,i=e.replace(n,"/").split("/");return(e.slice(0,1)=="/"||e.length===0)&&i.splice(0,1),e.slice(-1)=="/"&&i.splice(i.length-1,1),i}function jS(t,e){const n={};return e.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(i,r,s){r&&(n[r]=s)}),n}const Dd=typeof addEventListener=="function"&&typeof removeEventListener=="function",sl=[],VS=2147483647;Dd&&addEventListener("offline",()=>{sl.forEach(t=>t())},!1);let iv=class Jr extends Et{constructor(e,n={}){var i,r;if(super(),this.binaryType=_S,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,e&&typeof e=="object"&&(n=e,e=null),e){const s=kd(e);n.hostname=s.host,n.secure=s.protocol==="https"||s.protocol==="wss",n.port=s.port,s.query&&(n.query=s.query)}else n.host&&(n.hostname=kd(n.host).host);if(mc(this,n),this.secure=n.secure!=null?n.secure:typeof location<"u"&&location.protocol==="https:",n.hostname&&!n.port&&(n.port=this.secure?"443":"80"),this.hostname=n.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=n.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),n.transportImplementations&&n.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");n.transportImplementations||!((i=n.transports)===null||i===void 0)&&i.length&&typeof n.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((r=n.transportImplementations)!==null&&r!==void 0?r:n.transports).forEach(s=>{const a=s.prototype.name;this.transports.push(a),this._transportsByName[a]=s})):(this.transports=n.transports?[...n.transports]:["polling","websocket","webtransport"],this._transportsByName=OS),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},n),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=TS(this.opts.query)),Dd&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},sl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(e){const n=Object.assign({},this.opts.query);n.EIO=Zx,n.transport=e,this.id&&(n.sid=this.id);const i=Object.assign({},this.opts,{query:n,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[e]);return new this._transportsByName[e](i)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const e=this.opts.rememberUpgrade&&Jr.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const n=this.createTransport(e);n.open(),this.setTransport(n)}setTransport(e){this.transport&&this.transport.removeAllListeners(),this.transport=e,e.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",n=>this._onClose("transport close",n))}_probe(e){let n=this.createTransport(e),i=!1;Jr.priorWebsocketSuccess=!1;const r=()=>{i||(n.send([{type:"ping",data:"probe"}]),n.once("packet",p=>{if(!i)if(p.type==="pong"&&p.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",n),!n)return;Jr.priorWebsocketSuccess=n.name==="websocket",this.transport.pause(()=>{i||this.readyState!=="closed"&&(f(),this.setTransport(n),n.send([{type:"upgrade"}]),this.upgrading=!1,this.emitReserved("upgrade",n),n=null,this.flush())})}else{const h=new Error("probe error");h.transport=n.name,s(),this.emitReserved("upgradeError",h)}}))};function s(){i||(i=!0,f(),n.close(),n=null)}const a=p=>{const h=new Error("probe error: "+p);h.transport=n.name,s(),this.emitReserved("upgradeError",h)};function o(){a("transport closed")}function l(){a("socket closed")}function u(p){n&&p.name!==n.name&&s()}const f=()=>{n.removeListener("open",r),n.removeListener("error",a),n.removeListener("close",o),this.off("close",l),this.off("upgrading",u)};n.once("open",r),n.once("error",a),n.once("close",o),this.once("close",l),this.once("upgrading",u),this._upgrades.indexOf("webtransport")!==-1&&e!=="webtransport"?this.setTimeoutFn(()=>{i||n.open()},200):n.open()}onOpen(){if(this.readyState==="closing"&&this.writeBuffer.length===0)return this._doClose();if(this.readyState="open",Jr.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let e=0;e<this._upgrades.length;e++)this._probe(this._upgrades[e])}_onPacket(e){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",e),this.emitReserved("heartbeat"),e.type){case"open":this.onHandshake(JSON.parse(e.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const n=new Error("server error");n.code=e.data,this._onError(n);break;case"message":this.emitReserved("data",e.data),this.emitReserved("message",e.data);break}}onHandshake(e){this.emitReserved("handshake",e),this.id=e.sid,this.transport.query.sid=e.sid,this._upgrades=this._filterUpgrades(e.upgrades),this._pingInterval=e.pingInterval,this._pingTimeout=e.pingTimeout,this._maxPayload=e.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const e=Math.min(this._pingInterval+this._pingTimeout,VS);this._pingTimeoutTime=Date.now()+e,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},e),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const e=this._getWritablePackets();this.transport.send(e),this._prevBufferLen=e.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let n=1;for(let i=0;i<this.writeBuffer.length;i++){const r=this.writeBuffer[i].data;if(r&&(n+=bS(r)),i>0&&n>this._maxPayload)return this.writeBuffer.slice(0,i);n+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const e=Date.now()>this._pingTimeoutTime;return e&&(this._pingTimeoutTime=0,pc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),e}write(e,n,i){return this._sendPacket("message",e,n,i),this}send(e,n,i){return this._sendPacket("message",e,n,i),this}_sendPacket(e,n,i,r){if(typeof n=="function"&&(r=n,n=void 0),typeof i=="function"&&(r=i,i={}),this.readyState==="closing"||this.readyState==="closed")return;i=i||{},i.compress=i.compress!==!1;const s={type:e,data:n,options:i};this.emitReserved("packetCreate",s),this.writeBuffer.push(s),r&&this.once("flush",r),this.flush()}close(){const e=()=>{this.off("upgrade",e),this.off("upgradeError",e),this._doClose()},n=()=>{this.once("upgrade",e),this.once("upgradeError",e)};if(this.readyState==="opening"||this.readyState==="open"){const i=this.readyState==="opening";this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?n():this._doClose()}):this.upgrading?n():i||this._doClose()}return this}_doClose(){this._onClose("forced close")}_onError(e){if(Jr.priorWebsocketSuccess=!1,this.readyState==="closing")return this._doClose();if(this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",e),this._onClose("transport error",e)}_onClose(e,n){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Dd&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const i=sl.indexOf(this._offlineEventListener);i!==-1&&sl.splice(i,1)}this.readyState="closed",this.id=null,this.emitReserved("close",e,n),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(e){const n=[];for(let i=0;i<e.length;i++)~this.transports.indexOf(e[i])&&n.push(e[i]);return n}};iv.protocol=Zx;function HS(t,e="",n){let i=t;n=n||typeof location<"u"&&location,t==null&&(t=n.protocol+"//"+n.host),typeof t=="string"&&(t.charAt(0)==="/"&&(t.charAt(1)==="/"?t=n.protocol+t:t=n.host+t),/^(https?|wss?):\/\//.test(t)||(typeof n<"u"?t=n.protocol+"//"+t:t="https://"+t),i=kd(t)),i.port||(/^(http|ws)$/.test(i.protocol)?i.port="80":/^(http|ws)s$/.test(i.protocol)&&(i.port="443")),i.path=i.path||"/";const s=i.host.indexOf(":")!==-1?"["+i.host+"]":i.host;return i.id=i.protocol+"://"+s+":"+i.port+e,i.href=i.protocol+"://"+s+(n&&n.port===i.port?"":":"+i.port),i}var $e;(function(t){t[t.CONNECT=0]="CONNECT",t[t.DISCONNECT=1]="DISCONNECT",t[t.EVENT=2]="EVENT",t[t.ACK=3]="ACK",t[t.CONNECT_ERROR=4]="CONNECT_ERROR",t[t.BINARY_EVENT=5]="BINARY_EVENT",t[t.BINARY_ACK=6]="BINARY_ACK"})($e||($e={}));const GS=typeof ArrayBuffer=="function",WS=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t.buffer instanceof ArrayBuffer,rv=Object.prototype.toString,XS=typeof Blob=="function"||typeof Blob<"u"&&rv.call(Blob)==="[object BlobConstructor]",$S=typeof File=="function"||typeof File<"u"&&rv.call(File)==="[object FileConstructor]";function Eh(t){return GS&&(t instanceof ArrayBuffer||WS(t))||XS&&t instanceof Blob||$S&&t instanceof File}function al(t,e){if(!t||typeof t!="object")return!1;if(Array.isArray(t)){for(let n=0,i=t.length;n<i;n++)if(al(t[n]))return!0;return!1}if(Eh(t))return!0;if(t.toJSON&&typeof t.toJSON=="function"&&!e)return al(t.toJSON(),!0);for(const n in t)if(Object.prototype.hasOwnProperty.call(t,n)&&al(t[n]))return!0;return!1}function qS(t){const e=[],n=t.data,i=t;return i.data=ol(n,e),i.attachments=e.length,{packet:i,buffers:e}}function ol(t,e,n){if(!t)return t;if(Eh(t)){const i={_placeholder:!0,num:e.length};return e.push(t),i}else if(Array.isArray(t)){const i=new Array(t.length);for(let r=0;r<t.length;r++)i[r]=ol(t[r],e);return i}else if(typeof t=="object"&&!(t instanceof Date)){if(t.toJSON&&typeof t.toJSON=="function"&&!n)return ol(t.toJSON(),e,!0);const i={};for(const r in t)Object.prototype.hasOwnProperty.call(t,r)&&(i[r]=ol(t[r],e));return i}return t}function YS(t,e,n){return t.data=Id(t.data,e,0,n),delete t.attachments,t}function Id(t,e,n,i){if(!t)return t;if(n>i)throw new Error("Maximum nesting depth exceeded");if(t&&t._placeholder===!0){if(Number.isInteger(t.num)&&t.num>=0&&t.num<e.length)return e[t.num];throw new Error("illegal attachments")}else if(Array.isArray(t))for(let r=0;r<t.length;r++)t[r]=Id(t[r],e,n+1,i);else if(typeof t=="object")for(const r in t)Object.prototype.hasOwnProperty.call(t,r)&&(t[r]=Id(t[r],e,n+1,i));return t}const pm=100,KS=100,ZS=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];class QS{constructor(e){this.replacer=e}encode(e){return(e.type===$e.EVENT||e.type===$e.ACK)&&al(e)?this.encodeAsBinary({type:e.type===$e.EVENT?$e.BINARY_EVENT:$e.BINARY_ACK,nsp:e.nsp,data:e.data,id:e.id}):[this.encodeAsString(e)]}encodeAsString(e){let n=""+e.type;return(e.type===$e.BINARY_EVENT||e.type===$e.BINARY_ACK)&&(n+=e.attachments+"-"),e.nsp&&e.nsp!=="/"&&(n+=e.nsp+","),e.id!=null&&(n+=e.id),e.data!=null&&(n+=JSON.stringify(e.data,this.replacer)),n}encodeAsBinary(e){const n=qS(e),i=this.encodeAsString(n.packet),r=n.buffers;return r.unshift(i),r}}class Th extends Et{constructor(e){super(),this.reconstructor=null,this.opts=Object.assign({reviver:void 0,maxAttachments:10,maxPayloadElements:pm,maxBinaryDepth:KS},typeof e=="function"?{reviver:e}:e)}add(e){let n;if(typeof e=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");n=this.decodeString(e);const i=n.type===$e.BINARY_EVENT;i||n.type===$e.BINARY_ACK?(n.type=i?$e.EVENT:$e.ACK,this.reconstructor=new JS(n,this.opts)):super.emitReserved("decoded",n)}else if(Eh(e)||e.base64)if(this.reconstructor)n=this.reconstructor.takeBinaryData(e),n&&(this.reconstructor=null,super.emitReserved("decoded",n));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+e)}decodeString(e){let n=0;const i={type:Number(e.charAt(0))};if($e[i.type]===void 0)throw new Error("unknown packet type "+i.type);if(i.type===$e.BINARY_EVENT||i.type===$e.BINARY_ACK){const s=n+1;for(;e.charAt(++n)!=="-"&&n!=e.length;);const a=e.substring(s,n);if(a!=Number(a)||e.charAt(n)!=="-")throw new Error("Illegal attachments");const o=Number(a);if(!ew(o)||o<1)throw new Error("Illegal attachments");if(o>this.opts.maxAttachments)throw new Error("too many attachments");i.attachments=o}if(e.charAt(n+1)==="/"){const s=n+1;for(;++n&&!(e.charAt(n)===","||n===e.length););i.nsp=e.substring(s,n)}else i.nsp="/";const r=e.charAt(n+1);if(r!==""&&Number(r)==r){const s=n+1;for(;++n;){const a=e.charAt(n);if(a==null||Number(a)!=a){--n;break}if(n===e.length)break}i.id=Number(e.substring(s,n+1))}if(++n<e.length&&(i.data=this.tryParse(e.substring(n))),!Th.isPayloadValid(i.type,i.data,this.opts.maxPayloadElements))throw new Error("invalid payload");return i}tryParse(e){try{return JSON.parse(e,this.opts.reviver)}catch{return}}static isPayloadValid(e,n,i=pm){switch(e){case $e.CONNECT:return n===void 0||mm(n);case $e.DISCONNECT:return n===void 0;case $e.CONNECT_ERROR:return typeof n=="string"||mm(n);case $e.EVENT:case $e.BINARY_EVENT:return Array.isArray(n)&&(typeof n[0]=="number"||typeof n[0]=="string"&&ZS.indexOf(n[0])===-1)&&n.length<=i;case $e.ACK:case $e.BINARY_ACK:return Array.isArray(n)&&n.length<=i}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class JS{constructor(e,n){this.buffers=[],this.reconPack=e,this.opts=n}takeBinaryData(e){if(this.buffers.push(e),this.buffers.length===this.reconPack.attachments){const n=YS(this.reconPack,this.buffers,this.opts.maxBinaryDepth);return this.finishedReconstruction(),n}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const ew=Number.isInteger||function(t){return typeof t=="number"&&isFinite(t)&&Math.floor(t)===t};function mm(t){return Object.prototype.toString.call(t)==="[object Object]"}const tw=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Th,Encoder:QS,get PacketType(){return $e}},Symbol.toStringTag,{value:"Module"}));function On(t,e,n){return t.on(e,n),function(){t.off(e,n)}}const nw=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class sv extends Et{constructor(e,n,i){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=e,this.nsp=n,i&&i.auth&&(this.auth=i.auth),this._opts=Object.assign({},i),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const e=this.io;this.subs=[On(e,"open",this.onopen.bind(this)),On(e,"packet",this.onpacket.bind(this)),On(e,"error",this.onerror.bind(this)),On(e,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...e){return e.unshift("message"),this.emit.apply(this,e),this}emit(e,...n){var i,r,s;if(nw.hasOwnProperty(e))throw new Error('"'+e.toString()+'" is a reserved event name');if(n.unshift(e),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(n),this;const a={type:$e.EVENT,data:n};if(a.options={},a.options.compress=this.flags.compress!==!1,typeof n[n.length-1]=="function"){const f=this.ids++,p=n.pop();this._registerAckCallback(f,p),a.id=f}const o=(r=(i=this.io.engine)===null||i===void 0?void 0:i.transport)===null||r===void 0?void 0:r.writable,l=this.connected&&!(!((s=this.io.engine)===null||s===void 0)&&s._hasPingExpired());return this.flags.volatile&&!o||(l?(this.notifyOutgoingListeners(a),this.packet(a)):this.sendBuffer.push(a)),this.flags={},this}_registerAckCallback(e,n){var i;const r=(i=this.flags.timeout)!==null&&i!==void 0?i:this._opts.ackTimeout;if(r===void 0){this.acks[e]=n;return}const s=this.io.setTimeoutFn(()=>{delete this.acks[e];for(let o=0;o<this.sendBuffer.length;o++)this.sendBuffer[o].id===e&&this.sendBuffer.splice(o,1);n.call(this,new Error("operation has timed out"))},r),a=(...o)=>{this.io.clearTimeoutFn(s),n.apply(this,o)};a.withError=!0,this.acks[e]=a}emitWithAck(e,...n){return new Promise((i,r)=>{const s=(a,o)=>a?r(a):i(o);s.withError=!0,n.push(s),this.emit(e,...n)})}_addToQueue(e){let n;typeof e[e.length-1]=="function"&&(n=e.pop());const i={id:this._queueSeq++,tryCount:0,pending:!1,args:e,flags:Object.assign({fromQueue:!0},this.flags)};e.push((r,...s)=>(this._queue[0],r!==null?i.tryCount>this._opts.retries&&(this._queue.shift(),n&&n(r)):(this._queue.shift(),n&&n(null,...s)),i.pending=!1,this._drainQueue())),this._queue.push(i),this._drainQueue()}_drainQueue(e=!1){if(!this.connected||this._queue.length===0)return;const n=this._queue[0];n.pending&&!e||(n.pending=!0,n.tryCount++,this.flags=n.flags,this.emit.apply(this,n.args))}packet(e){e.nsp=this.nsp,this.io._packet(e)}onopen(){typeof this.auth=="function"?this.auth(e=>{this._sendConnectPacket(e)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(e){this.packet({type:$e.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},e):e})}onerror(e){this.connected||this.emitReserved("connect_error",e)}onclose(e,n){this.connected=!1,delete this.id,this.emitReserved("disconnect",e,n),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(e=>{if(!this.sendBuffer.some(i=>String(i.id)===e)){const i=this.acks[e];delete this.acks[e],i.withError&&i.call(this,new Error("socket has been disconnected"))}})}onpacket(e){if(e.nsp===this.nsp)switch(e.type){case $e.CONNECT:e.data&&e.data.sid?this.onconnect(e.data.sid,e.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case $e.EVENT:case $e.BINARY_EVENT:this.onevent(e);break;case $e.ACK:case $e.BINARY_ACK:this.onack(e);break;case $e.DISCONNECT:this.ondisconnect();break;case $e.CONNECT_ERROR:this.destroy();const i=new Error(e.data.message);i.data=e.data.data,this.emitReserved("connect_error",i);break}}onevent(e){const n=e.data||[];e.id!=null&&n.push(this.ack(e.id)),this.connected?this.emitEvent(n):this.receiveBuffer.push(Object.freeze(n))}emitEvent(e){if(this._anyListeners&&this._anyListeners.length){const n=this._anyListeners.slice();for(const i of n)i.apply(this,e)}super.emit.apply(this,e),this._pid&&e.length&&typeof e[e.length-1]=="string"&&(this._lastOffset=e[e.length-1])}ack(e){const n=this;let i=!1;return function(...r){i||(i=!0,n.packet({type:$e.ACK,id:e,data:r}))}}onack(e){const n=this.acks[e.id];typeof n=="function"&&(delete this.acks[e.id],n.withError&&e.data.unshift(null),n.apply(this,e.data))}onconnect(e,n){this.id=e,this.recovered=n&&this._pid===n,this._pid=n,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(e=>this.emitEvent(e)),this.receiveBuffer=[],this.sendBuffer.forEach(e=>{this.notifyOutgoingListeners(e),this.packet(e)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(e=>e()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:$e.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(e){return this.flags.compress=e,this}get volatile(){return this.flags.volatile=!0,this}timeout(e){return this.flags.timeout=e,this}onAny(e){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(e),this}prependAny(e){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(e),this}offAny(e){if(!this._anyListeners)return this;if(e){const n=this._anyListeners;for(let i=0;i<n.length;i++)if(e===n[i])return n.splice(i,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(e){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(e),this}prependAnyOutgoing(e){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(e),this}offAnyOutgoing(e){if(!this._anyOutgoingListeners)return this;if(e){const n=this._anyOutgoingListeners;for(let i=0;i<n.length;i++)if(e===n[i])return n.splice(i,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(e){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const n=this._anyOutgoingListeners.slice();for(const i of n)i.apply(this,e.data)}}}function Bs(t){t=t||{},this.ms=t.min||100,this.max=t.max||1e4,this.factor=t.factor||2,this.jitter=t.jitter>0&&t.jitter<=1?t.jitter:0,this.attempts=0}Bs.prototype.duration=function(){var t=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var e=Math.random(),n=Math.floor(e*this.jitter*t);t=Math.floor(e*10)&1?t+n:t-n}return Math.min(t,this.max)|0};Bs.prototype.reset=function(){this.attempts=0};Bs.prototype.setMin=function(t){this.ms=t};Bs.prototype.setMax=function(t){this.max=t};Bs.prototype.setJitter=function(t){this.jitter=t};class Ud extends Et{constructor(e,n){var i;super(),this.nsps={},this.subs=[],e&&typeof e=="object"&&(n=e,e=void 0),n=n||{},n.path=n.path||"/socket.io",this.opts=n,mc(this,n),this.reconnection(n.reconnection!==!1),this.reconnectionAttempts(n.reconnectionAttempts||1/0),this.reconnectionDelay(n.reconnectionDelay||1e3),this.reconnectionDelayMax(n.reconnectionDelayMax||5e3),this.randomizationFactor((i=n.randomizationFactor)!==null&&i!==void 0?i:.5),this.backoff=new Bs({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(n.timeout==null?2e4:n.timeout),this._readyState="closed",this.uri=e;const r=n.parser||tw;this.encoder=new r.Encoder,this.decoder=new r.Decoder,this._autoConnect=n.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(e){return arguments.length?(this._reconnection=!!e,e||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(e){return e===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=e,this)}reconnectionDelay(e){var n;return e===void 0?this._reconnectionDelay:(this._reconnectionDelay=e,(n=this.backoff)===null||n===void 0||n.setMin(e),this)}randomizationFactor(e){var n;return e===void 0?this._randomizationFactor:(this._randomizationFactor=e,(n=this.backoff)===null||n===void 0||n.setJitter(e),this)}reconnectionDelayMax(e){var n;return e===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=e,(n=this.backoff)===null||n===void 0||n.setMax(e),this)}timeout(e){return arguments.length?(this._timeout=e,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(e){if(~this._readyState.indexOf("open"))return this;this.engine=new iv(this.uri,this.opts);const n=this.engine,i=this;this._readyState="opening",this.skipReconnect=!1;const r=On(n,"open",function(){i.onopen(),e&&e()}),s=o=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",o),e?e(o):this.maybeReconnectOnOpen()},a=On(n,"error",s);if(this._timeout!==!1){const o=this._timeout,l=this.setTimeoutFn(()=>{r(),s(new Error("timeout")),n.close()},o);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}return this.subs.push(r),this.subs.push(a),this}connect(e){return this.open(e)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const e=this.engine;this.subs.push(On(e,"ping",this.onping.bind(this)),On(e,"data",this.ondata.bind(this)),On(e,"error",this.onerror.bind(this)),On(e,"close",this.onclose.bind(this)),On(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(e){try{this.decoder.add(e)}catch(n){this.onclose("parse error",n)}}ondecoded(e){pc(()=>{this.emitReserved("packet",e)},this.setTimeoutFn)}onerror(e){this.emitReserved("error",e)}socket(e,n){let i=this.nsps[e];return i?this._autoConnect&&!i.active&&i.connect():(i=new sv(this,e,n),this.nsps[e]=i),i}_destroy(e){const n=Object.keys(this.nsps);for(const i of n)if(this.nsps[i].active)return;this._close()}_packet(e){const n=this.encoder.encode(e);for(let i=0;i<n.length;i++)this.engine.write(n[i],e.options)}cleanup(){this.subs.forEach(e=>e()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(e,n){var i;this.cleanup(),(i=this.engine)===null||i===void 0||i.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",e,n),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const e=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const n=this.backoff.duration();this._reconnecting=!0;const i=this.setTimeoutFn(()=>{e.skipReconnect||(this.emitReserved("reconnect_attempt",e.backoff.attempts),!e.skipReconnect&&e.open(r=>{r?(e._reconnecting=!1,e.reconnect(),this.emitReserved("reconnect_error",r)):e.onreconnect()}))},n);this.opts.autoUnref&&i.unref(),this.subs.push(()=>{this.clearTimeoutFn(i)})}}onreconnect(){const e=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",e)}}const ea={};function ll(t,e){typeof t=="object"&&(e=t,t=void 0),e=e||{};const n=HS(t,e.path||"/socket.io"),i=n.source,r=n.id,s=n.path,a=ea[r]&&s in ea[r].nsps,o=e.forceNew||e["force new connection"]||e.multiplex===!1||a;let l;return o?l=new Ud(i,e):(ea[r]||(ea[r]=new Ud(i,e)),l=ea[r]),n.query&&!e.query&&(e.query=n.queryKey),l.socket(n.path,e)}Object.assign(ll,{Manager:Ud,Socket:sv,io:ll,connect:ll});const gm="https://delicious-sheri-backend.onrender.com".replace(/\/+$/,""),iw="https://delicious-sheri-backend.onrender.com".replace(/\/+$/,""),xm="/api/aura-ai".replace(/\/+$/,"");function rw(t){return/^https?:\/\//i.test(t)?t:xm!=="/api"&&t.startsWith("/api/")?`${gm}${xm}${t.slice(4)}`:`${gm}${t}`}function sw(){try{return localStorage.getItem("aura_platform_token")||""}catch{return""}}async function ta(t,e,n=null){const i=sw(),r={"Content-Type":"application/json"};i&&(r.Authorization=`Bearer ${i}`);const s=await fetch(rw(e),{method:t,headers:r,body:n!==null?JSON.stringify(n):void 0}),a=await s.json().catch(()=>({}));if(!s.ok){const o=new Error(a.error||`Request failed (${s.status})`);throw o.status=s.status,o.code=a.code,o.data=a,o}return a}const nt={get:t=>ta("GET",t),post:(t,e)=>ta("POST",t,e),put:(t,e)=>ta("PUT",t,e),patch:(t,e)=>ta("PATCH",t,e),del:t=>ta("DELETE",t)},av=$.createContext(null);function wi(t,e="en-US",n=null){var i,r;if(typeof window>"u"||!("speechSynthesis"in window)||!t){typeof n=="function"&&n();return}try{window.speechSynthesis.cancel();const s=new SpeechSynthesisUtterance(String(t));s.lang=e||"en-US",s.rate=e.startsWith("ur")?.98:1.02,s.pitch=1.02;const a=((r=(i=window.speechSynthesis).getVoices)==null?void 0:r.call(i))||[],o=String(e||"en-US").toLowerCase().split("-")[0],l=a.find(u=>u.lang.toLowerCase()===String(e).toLowerCase()&&/natural|google|microsoft|neural/i.test(u.name))||a.find(u=>u.lang.toLowerCase().startsWith(o)&&/natural|google|microsoft|neural/i.test(u.name))||a.find(u=>u.lang.toLowerCase().startsWith(o));l&&(s.voice=l),s.onend=()=>{typeof n=="function"&&n()},s.onerror=()=>{typeof n=="function"&&n()},window.speechSynthesis.speak(s)}catch{typeof n=="function"&&n()}}function aw({children:t}){const[e,n]=$.useState(()=>{try{return localStorage.getItem("aura_platform_token")||""}catch{return""}}),[i,r]=$.useState(null),[s,a]=$.useState({}),[o,l]=$.useState([]),[u,f]=$.useState(null),[p,h]=$.useState(!!e),[g,v]=$.useState([]),[w,m]=$.useState(null),[d,y]=$.useState(null),x=$.useRef(null);$.useEffect(()=>{const O=z=>{z.preventDefault(),y(z)};return window.addEventListener("beforeinstallprompt",O),()=>window.removeEventListener("beforeinstallprompt",O)},[]);const b=$.useCallback(async()=>{if(!d)return!1;d.prompt();const O=await d.userChoice;return(O==null?void 0:O.outcome)==="accepted"&&y(null),(O==null?void 0:O.outcome)==="accepted"},[d]),P=$.useCallback(async O=>{if(!O){r(null),a({}),f(null),h(!1);return}h(!0);try{const z=await nt.get("/api/auth/me");r(z.user),a(z.permissions||{}),l(z.assets||[]),f(z.billing||null)}catch{localStorage.removeItem("aura_platform_token"),n(""),r(null),a({})}finally{h(!1)}},[]);$.useEffect(()=>{P(e)},[e,P]),$.useEffect(()=>{const O=ll(iw,{transports:["websocket","polling"]});return x.current=O,O.on("connect",()=>{e&&O.emit("auth:join",{token:e})}),O.on("rbac:permissions-updated",z=>{z!=null&&z.permissions&&a(z.permissions),(z==null?void 0:z.isSuspended)!==void 0&&r(B=>B&&{...B,isSuspended:z.isSuspended,suspensionReason:z.suspensionReason||""})}),O.on("guardian:alert",z=>{v(B=>[z,...B].slice(0,20)),wi(z.voiceMessage||z.title,"en-US")}),O.on("bridge:foreign-customer-prompt",z=>{m(z),wi(z.prompt,"en-US")}),()=>{O.disconnect(),x.current=null}},[e]);const C=async(O,z)=>{const B=await nt.post("/api/auth/login",{email:O,password:z});return localStorage.setItem("aura_platform_token",B.token),n(B.token),r(B.user),a(B.permissions||{}),l(B.assets||[]),f(B.billing||null),B},T=async({fullName:O,email:z,password:B,role:H="sub_admin",preferredLang:L="en"})=>{const _=await nt.post("/api/auth/register",{fullName:O,email:z,password:B,role:H,preferredLang:L});return localStorage.setItem("aura_platform_token",_.token),n(_.token),r(_.user),a(_.permissions||{}),l(_.assets||[]),f(_.billing||null),_},R=()=>{localStorage.removeItem("aura_platform_token"),n(""),r(null),a({}),f(null),v([])},q=O=>{v(z=>z.filter(B=>B.id!==O)),nt.post(`/api/rbac/master/alerts/${O}/ack`,{}).catch(()=>{})},S=$.useCallback((O,z={})=>{e&&nt.post("/api/rbac/telemetry",{actionType:O,routePath:z.routePath||window.location.hash||"/",assetId:z.assetId||null,featureKey:z.featureKey||null,details:z}).catch(()=>{})},[e]),E=O=>{var z,B;return(i==null?void 0:i.role)==="owner"?!0:!!((z=s==null?void 0:s[O])!=null&&z.pageEnabled&&!((B=s==null?void 0:s[O])!=null&&B.ownerOverrideLocked))},F=(O,z)=>{var B,H;return(i==null?void 0:i.role)==="owner"?!0:!!(E(O)&&((H=(B=s==null?void 0:s[O])==null?void 0:B.featureToggles)!=null&&H[z]))};return c.jsx(av.Provider,{value:{token:e,user:i,permissions:s,assets:o,billing:u,loading:p,socket:x.current,guardianAlerts:g,foreignPrompt:w,clearForeignPrompt:()=>m(null),dismissGuardianAlert:q,login:C,register:T,logout:R,refreshSession:()=>P(e),trackTelemetry:S,canAccessPage:E,canUseFeature:F,canInstallPwa:!!d,triggerPwaInstall:b},children:t})}function js(){const t=$.useContext(av);if(!t)throw new Error("useAuth must be used inside AuthProvider");return t}function ow(){var s;const{user:t,guardianAlerts:e,dismissGuardianAlert:n,foreignPrompt:i,clearForeignPrompt:r}=js();return(t==null?void 0:t.role)!=="owner"?null:c.jsxs("div",{className:"fixed top-4 right-4 z-[90] w-[360px] max-w-[calc(100vw-2rem)] space-y-2.5 pointer-events-auto",children:[i&&c.jsxs("div",{className:"rounded-2xl bg-[#0e1629]/95 border border-cyan-400/50 p-4 shadow-2xl backdrop-blur-xl space-y-2",children:[c.jsxs("div",{className:"flex items-start justify-between gap-2",children:[c.jsxs("div",{className:"flex items-center gap-2 text-cyan-300 font-bold text-xs",children:[c.jsx(V1,{size:15})," Foreign Customer Detected"]}),c.jsx("button",{type:"button",onClick:r,className:"text-white/50 hover:text-white",children:c.jsx(ji,{size:14})})]}),c.jsx("p",{className:"text-xs text-white/85",children:i.prompt}),((s=i.message)==null?void 0:s.translatedText)&&c.jsx("div",{className:"p-2 rounded-xl bg-black/50 text-xs text-emerald-300 font-semibold",dir:"auto",children:i.message.translatedText})]}),e.slice(0,3).map(a=>{var o;return c.jsxs("div",{className:"rounded-2xl bg-red-950/95 border border-red-400/60 p-4 shadow-2xl backdrop-blur-xl space-y-2",children:[c.jsxs("div",{className:"flex items-start justify-between gap-2",children:[c.jsxs("div",{className:"flex items-center gap-2 text-red-200 font-black text-xs uppercase tracking-wider",children:[c.jsx(jl,{size:16,className:"text-red-400 shrink-0"}),"Aura Security Alert"]}),c.jsx("button",{type:"button",onClick:()=>n(a.id),className:"text-red-200/70 hover:text-white",children:c.jsx(ji,{size:14})})]}),c.jsx("div",{className:"text-xs font-bold text-white",children:a.title}),c.jsx("p",{className:"text-[11px] text-red-100/85 leading-relaxed",children:a.voiceMessage}),c.jsxs("div",{className:"flex items-center justify-between pt-1 text-[10px] text-red-200/75",children:[c.jsxs("span",{children:["Webhook: ",((o=a.webhookStatus)==null?void 0:o.webhook)||"ready"]}),c.jsxs("button",{type:"button",onClick:()=>wi(a.voiceMessage,"en-US"),className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-500/30 hover:bg-red-500/50 text-white font-bold",children:[c.jsx(Lr,{size:11})," Speak Alert"]})]})]},a.id)})]})}function lw({active:t=!1,speaking:e=!1,size:n="lg",label:i="AURA CORE"}){const r=n==="sm"?"w-14 h-14":n==="md"?"w-24 h-24":"w-36 h-36";return c.jsxs("div",{className:"flex flex-col items-center justify-center gap-3 select-none",children:[c.jsxs("div",{className:`relative ${r} flex items-center justify-center`,children:[c.jsx("div",{className:`absolute inset-0 rounded-full border border-cyan-400/50 ${t||e?"aura-orb-orbit":""}`,style:{borderTopColor:"#00f2ff",borderRightColor:"#8b5cf6",borderBottomColor:"rgba(245, 158, 11, 0.5)"}}),c.jsx("div",{className:`w-[78%] h-[78%] rounded-full bg-gradient-to-br from-cyan-400 via-violet-500 to-amber-400 flex items-center justify-center shadow-2xl transition-transform ${t||e?"aura-orb-pulse":"opacity-85"}`,children:c.jsx("div",{className:"w-[54%] h-[54%] rounded-full bg-[#070a13]/75 backdrop-blur-md flex items-center justify-center border border-white/25",children:c.jsx("span",{className:"text-[10px] font-black tracking-[0.2em] text-cyan-200",children:e?"VOICE":t?"LIVE":"AI"})})})]}),i&&c.jsx("span",{className:"text-[10px] font-black uppercase tracking-[0.25em] text-cyan-300/80",children:i})]})}function Ah({video:t,uploadedMedia:e=[],onChangeVideo:n,onOpenInEditor:i}){const r=$.useRef(null),s=$.useRef(null),a=$.useRef(-1),[o,l]=$.useState(!1),[u,f]=$.useState(!0),[p,h]=$.useState(0),[g,v]=$.useState(!1),[w,m]=$.useState(!1),[d,y]=$.useState(!1),[x,b]=$.useState(0),[P,C]=$.useState(""),T=Array.isArray(t==null?void 0:t.scenes)?t.scenes:[],R=T.reduce((_,D)=>_+Math.max(1,Number(D.durationSec)||4),0)||12;$.useEffect(()=>{const _=(e||[]).find(G=>G.kind==="image"&&G.url);if(!_){s.current=null;return}const D=new Image;D.crossOrigin="anonymous",D.onload=()=>{s.current=D},D.src=_.url},[e]);const q=_=>{let D=0;for(let G=0;G<T.length;G+=1){const ee=Math.max(1,Number(T[G].durationSec)||4);if(_<=D+ee||G===T.length-1)return{scene:T[G],index:G,localTime:Math.max(0,_-D),dur:ee};D+=ee}return{scene:T[0],index:0,localTime:0,dur:4}},S=(_,D,G,ee)=>{const{scene:ne,index:we,localTime:Z,dur:ie}=q(ee);if(!ne)return;const ue=Math.min(1,Z/Math.max(.5,ie)),de=_.createLinearGradient(0,0,D,G);de.addColorStop(0,ne.bgHex||"#060a18"),de.addColorStop(1,"#0d152d"),_.fillStyle=de,_.fillRect(0,0,D,G),_.save(),_.strokeStyle="rgba(0, 242, 255, 0.08)",_.lineWidth=1;const Le=ee*28%64;for(let Te=-64+Le;Te<D+64;Te+=64)_.beginPath(),_.moveTo(Te,0),_.lineTo(Te,G),_.stroke();for(let Te=0;Te<G;Te+=64)_.beginPath(),_.moveTo(0,Te),_.lineTo(D,Te),_.stroke();_.restore();const ae=D*.5+Math.sin(ee*.9)*35,Oe=G*.43+Math.cos(ee*.7)*18,Ve=_.createRadialGradient(ae,Oe,20,ae,Oe,300);Ve.addColorStop(0,`${ne.accentHex||"#00f2ff"}66`),Ve.addColorStop(.55,`${ne.secondaryHex||"#8b5cf6"}22`),Ve.addColorStop(1,"rgba(6, 10, 24, 0)"),_.fillStyle=Ve,_.fillRect(0,0,D,G),_.save(),_.translate(ae,Oe);const De=.92+ue*.16;if(_.scale(De,De),ne.shape3d==="anime"){_.save();for(let Te=0;Te<28;Te+=1){const be=Te/28*Math.PI*2+ee*.25;_.strokeStyle=Te%2===0?`${ne.accentHex||"#f472b6"}66`:`${ne.secondaryHex||"#fde047"}44`,_.lineWidth=Te%3===0?3:1.5,_.beginPath(),_.moveTo(Math.cos(be)*145,Math.sin(be)*145),_.lineTo(Math.cos(be)*420,Math.sin(be)*420),_.stroke()}_.fillStyle=`${ne.accentHex||"#f472b6"}44`,_.beginPath(),_.arc(0,-10,118,0,Math.PI*2),_.fill(),_.strokeStyle=ne.secondaryHex||"#fde047",_.lineWidth=4,_.beginPath(),_.arc(0,-10,118+Math.sin(ee*3)*6,0,Math.PI*2),_.stroke(),_.rotate(Math.sin(ee*1.3)*.2),_.fillStyle="#ffffff",_.beginPath();for(let Te=0;Te<8;Te+=1){const be=Te%2===0?78:26,ke=Te*Math.PI/4;Te===0?_.moveTo(Math.cos(ke)*be,Math.sin(ke)*be):_.lineTo(Math.cos(ke)*be,Math.sin(ke)*be)}_.closePath(),_.fill(),_.strokeStyle=ne.accentHex||"#f472b6",_.lineWidth=3,_.stroke(),_.restore()}else if(ne.shape3d==="rings")for(let Te=0;Te<3;Te+=1)_.save(),_.rotate(ee*(.7+Te*.35)*(Te%2===0?1:-1)),_.strokeStyle=Te===0?ne.accentHex||"#00f2ff":ne.secondaryHex||"#8b5cf6",_.lineWidth=3.5,_.beginPath(),_.ellipse(0,0,155-Te*30,62+Te*14,0,0,Math.PI*2),_.stroke(),_.restore();else if(ne.shape3d==="prism")_.rotate(ee*.65),_.strokeStyle=ne.accentHex||"#00f2ff",_.lineWidth=4,_.beginPath(),_.moveTo(0,-135),_.lineTo(135,95),_.lineTo(-135,95),_.closePath(),_.stroke(),_.strokeStyle=ne.secondaryHex||"#f59e0b",_.beginPath(),_.moveTo(0,-135),_.lineTo(0,95),_.stroke();else{const be=ee*1.1,ke=ee*.55,Me=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(([Re,N,M])=>{const U=Re*Math.cos(be)-M*Math.sin(be),k=Re*Math.sin(be)+M*Math.cos(be),Y=N*Math.cos(ke)-k*Math.sin(ke),se=3.6/(3.6-(N*Math.sin(ke)+k*Math.cos(ke))*.7);return[U*96*se,Y*96*se]}),We=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];_.strokeStyle=ne.accentHex||"#00f2ff",_.lineWidth=3.5;for(const[Re,N]of We)_.beginPath(),_.moveTo(Me[Re][0],Me[Re][1]),_.lineTo(Me[N][0],Me[N][1]),_.stroke()}if(_.restore(),s.current){_.save();const Te=240,be=150,ke=D-Te-44,Me=44;_.fillStyle="rgba(0,0,0,0.55)",_.strokeStyle=ne.accentHex||"#00f2ff",_.lineWidth=2.5,_.fillRect(ke,Me,Te,be),_.drawImage(s.current,ke+6,Me+6,Te-12,be-12),_.strokeRect(ke,Me,Te,be),_.restore()}_.fillStyle="rgba(6, 9, 19, 0.75)",_.fillRect(42,36,390,44),_.strokeStyle=`${ne.accentHex||"#00f2ff"}88`,_.lineWidth=1.5,_.strokeRect(42,36,390,44),_.fillStyle=ne.accentHex||"#00f2ff",_.font="bold 15px system-ui, sans-serif",_.fillText(`AURA AI.COM  ·  SCENE ${we+1}/${T.length}`,60,64),_.fillStyle="rgba(5, 8, 18, 0.84)",_.fillRect(42,G-166,D-84,126),_.strokeStyle=`${ne.accentHex||"#00f2ff"}77`,_.lineWidth=2,_.strokeRect(42,G-166,D-84,126),_.fillStyle=ne.accentHex||"#00f2ff",_.font="bold 18px system-ui, sans-serif",_.fillText(`${ne.title||`Scene ${we+1}`}  —  ${ne.infoLine||ne.cameraMotion||""}`,68,G-126),_.fillStyle="#ffffff",_.font="600 22px system-ui, sans-serif";const I=String(ne.voiceover||ne.caption||"").slice(0,96);_.fillText(I,68,G-80),_.fillStyle="rgba(255,255,255,0.14)",_.fillRect(42,G-24,D-84,6),_.fillStyle=ne.accentHex||"#00f2ff",_.fillRect(42,G-24,(D-84)*Math.min(1,ee/R),6)};$.useEffect(()=>{const _=r.current;if(!_)return;const D=_.getContext("2d");D&&S(D,_.width,_.height,p)}),$.useEffect(()=>{if(!o)return;let _=0,D=performance.now();const G=ee=>{const ne=(ee-D)/1e3;D=ee,h(we=>{const Z=we+ne;if(Z>=R)return l(!1),a.current=-1,0;const{scene:ie,index:ue}=q(Z);return u&&a.current!==ue&&(ie!=null&&ie.voiceover)&&(a.current=ue,wi(ie.voiceover,(t==null?void 0:t.bcp47)||"en-US")),Z}),_=requestAnimationFrame(G)};return _=requestAnimationFrame(G),()=>cancelAnimationFrame(_)},[o,R,u,t==null?void 0:t.bcp47,T]);const E=()=>{if(o)l(!1),"speechSynthesis"in window&&window.speechSynthesis.cancel();else{a.current=-1;const{scene:_,index:D}=q(p);u&&(_!=null&&_.voiceover)&&(a.current=D,wi(_.voiceover,(t==null?void 0:t.bcp47)||"en-US")),l(!0)}},F=async()=>{m(!0),C("");const _={id:`local_${Date.now()}`,title:t.title||"Aura AI Generated Video",mode:"video",aspectRatio:"16:9",timelineState:{generatedVideo:t},updatedAt:new Date().toISOString()};try{const D=JSON.parse(localStorage.getItem("aura_local_projects_v1")||"[]");localStorage.setItem("aura_local_projects_v1",JSON.stringify([_,...D].slice(0,30)))}catch{}try{await nt.post("/api/studio/projects",{title:_.title,mode:"video",aspectRatio:"16:9",timelineState:{generatedVideo:t}}),C("Project saved cleanly to your Aura AI.com account & Saved Projects!")}catch{C("Project saved cleanly to Saved Projects!")}finally{m(!1)}},O=async()=>{const _=r.current;if(!_||typeof MediaRecorder>"u"){C("MediaRecorder is unavailable in this browser; exporting scene frame PNG instead.");const D=document.createElement("a");D.href=_.toDataURL("image/png"),D.download=`${(t.title||"aura-ai-video").replace(/[^a-z0-9]+/gi,"-")}.png`,D.click();return}l(!1),y(!0),b(0),C("Rendering real HD .webm video with synced audio track...");try{const D=_.captureStream(30);let G,ee;try{G=new(window.AudioContext||window.webkitAudioContext);const I=G.createMediaStreamDestination();ee=G.createOscillator();const Te=G.createGain();ee.type="sine",ee.frequency.value=220,Te.gain.value=.03,ee.connect(Te),Te.connect(I),ee.start(),I.stream.getAudioTracks().forEach(be=>D.addTrack(be))}catch{}const ne=MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus")?"video/webm;codecs=vp9,opus":MediaRecorder.isTypeSupported("video/webm;codecs=vp8")?"video/webm;codecs=vp8":"video/webm",we=new MediaRecorder(D,{mimeType:ne}),Z=[];we.ondataavailable=I=>{I.data&&I.data.size>0&&Z.push(I.data)};const ie=Math.min(R*1e3,12e3),ue=R*1e3/ie,de=new Promise(I=>{we.onstop=()=>I()});we.start();const Le=_.getContext("2d"),ae=performance.now();await new Promise(I=>{const Te=be=>{const ke=be-ae,Me=Math.min(1,ke/ie);b(Math.round(Me*100)),S(Le,_.width,_.height,ke*ue/1e3),ke<ie?requestAnimationFrame(Te):I()};requestAnimationFrame(Te)}),we.stop(),await de;try{ee==null||ee.stop(),await(G==null?void 0:G.close())}catch{}const Oe=new Blob(Z,{type:ne}),Ve=URL.createObjectURL(Oe),De=document.createElement("a");De.href=Ve,De.download=`${(t.title||"aura-ai-video").toLowerCase().replace(/[^a-z0-9]+/g,"-")}.webm`,De.click(),setTimeout(()=>URL.revokeObjectURL(Ve),5e3),C("Finished HD .webm video downloaded! Ready to play or share.")}catch(D){C(`Video export error: ${D.message}`)}finally{y(!1),b(0)}},z=async()=>{const _=`Watch my Aura AI.com video: "${t.title}" (${T.length} scenes, ${R.toFixed(0)}s)`,D=typeof window<"u"?window.location.href:"https://delicious-sheri-backend.onrender.com/aura-ai/";if(navigator.share)try{await navigator.share({title:t.title||"Aura AI.com Video",text:_,url:D}),C("Shared successfully!");return}catch{}try{await navigator.clipboard.writeText(`${_} — ${D}`),C("Direct share link copied to clipboard!")}catch{C(`Share link: ${D}`)}},B=(_,D)=>{if(!n)return;const G=T.map((ne,we)=>we===_?{...ne,...D}:ne),ee=G.reduce((ne,we)=>ne+Math.max(1,Number(we.durationSec)||4),0);n({...t,scenes:G,totalDurationSec:ee})},H=()=>{if(!n)return;const _=T.length+1,D=[...T,{id:`scn_${Date.now()}`,index:_,durationSec:4,title:`Scene ${_}: Custom Beat`,voiceover:`New custom scene ${_} created with Aura AI.com.`,caption:`New custom scene ${_} created with Aura AI.com.`,infoLine:"Aura AI.com · Custom Motion",bgHex:"#0a1428",accentHex:"#00f2ff",secondaryHex:"#f59e0b",shape3d:"rings",transition:"Cross Dissolve"}];n({...t,scenes:D})},L=_=>{!n||T.length<=1||n({...t,scenes:T.filter((D,G)=>G!==_)})};return!t||T.length===0?null:c.jsxs("div",{className:"rounded-3xl bg-[#0b1020] border border-cyan-400/35 p-4 sm:p-5 space-y-4 shadow-2xl",children:[Array.isArray(t.executionPipeline)&&c.jsx("div",{className:"grid grid-cols-2 lg:grid-cols-4 gap-2",children:t.executionPipeline.map(_=>c.jsxs("div",{className:"px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-[10px] text-emerald-200 flex items-center gap-1.5",children:[c.jsx(dc,{size:13,className:"text-emerald-400 shrink-0"}),c.jsx("span",{className:"truncate",children:_.label})]},_.step))}),c.jsxs("div",{className:"relative rounded-2xl overflow-hidden border border-white/15 bg-black",children:[c.jsx("canvas",{ref:r,width:1280,height:720,className:"w-full h-auto block aspect-video"}),c.jsxs("button",{type:"button",onClick:E,className:"absolute bottom-4 left-4 px-4 py-2 rounded-xl bg-cyan-400 text-black font-black text-xs inline-flex items-center gap-1.5 shadow-xl hover:opacity-90",children:[o?c.jsx(_h,{size:14}):c.jsx(Sh,{size:14}),o?"Pause Preview":"Play with Voiceover"]}),c.jsx("button",{type:"button",onClick:()=>f(_=>!_),className:"absolute bottom-4 right-4 p-2 rounded-xl bg-black/75 border border-white/20 text-white hover:text-cyan-300",title:u?"Mute Synced Voiceover":"Enable Synced Voiceover",children:u?c.jsx(Lr,{size:15}):c.jsx(uS,{size:15})})]}),c.jsxs("div",{className:"flex items-center gap-3 text-xs",children:[c.jsxs("span",{className:"font-mono text-cyan-300 shrink-0",children:[p.toFixed(1),"s"]}),c.jsx("input",{type:"range",min:"0",max:R,step:"0.1",value:p,onChange:_=>h(Number(_.target.value)),className:"flex-1 accent-cyan-400"}),c.jsxs("span",{className:"font-mono text-white/55 shrink-0",children:[R.toFixed(1),"s"]})]}),c.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[c.jsxs("button",{type:"button",onClick:()=>v(_=>!_),className:`px-3.5 py-2 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 ${g?"bg-violet-500 text-white border-violet-400":"bg-white/5 border-white/15 text-white hover:bg-white/10"}`,children:[c.jsx(Z1,{size:13})," ",g?"Close Scene Editor":"Edit Scenes & Timing"]}),c.jsxs("button",{type:"button",disabled:w,onClick:F,className:"px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1.5",children:[w?c.jsx(Rs,{size:13,className:"animate-spin"}):c.jsx(jx,{size:13})," Save Project"]}),c.jsxs("button",{type:"button",disabled:d,onClick:O,className:"px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-black text-xs font-black inline-flex items-center gap-1.5",children:[d?c.jsx(Rs,{size:13,className:"animate-spin"}):c.jsx(Ya,{size:13}),d?`Rendering ${x}%...`:"Download Video (.webm)"]}),c.jsxs("button",{type:"button",onClick:z,className:"px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1.5",children:[c.jsx(Hx,{size:13})," Share"]}),i&&c.jsxs("button",{type:"button",onClick:()=>i(t),className:"px-3.5 py-2 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-200 text-xs font-bold inline-flex items-center gap-1.5 ml-auto",children:[c.jsx(Bi,{size:13})," Open in Multi-Track Editor"]})]}),P&&c.jsxs("div",{className:"px-3.5 py-2 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-xs text-cyan-200 flex items-center gap-2",children:[c.jsx(zs,{size:13})," ",P]}),g&&c.jsxs("div",{className:"space-y-3 pt-3 border-t border-white/10",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsxs("h4",{className:"text-xs font-black uppercase tracking-wider text-violet-300",children:["Edit Scenes, Synced Voiceover & Timing (",T.length," Scenes)"]}),c.jsxs("button",{type:"button",onClick:H,className:"px-3 py-1 rounded-lg bg-violet-500 text-white text-[11px] font-bold inline-flex items-center gap-1",children:[c.jsx(Ki,{size:12})," Add Scene"]})]}),c.jsx("div",{className:"grid sm:grid-cols-2 gap-3",children:T.map((_,D)=>c.jsxs("div",{className:"p-3 rounded-2xl bg-black/50 border border-white/10 space-y-2 text-xs",children:[c.jsxs("div",{className:"flex items-center justify-between gap-2",children:[c.jsx("input",{type:"text",value:_.title,onChange:G=>B(D,{title:G.target.value}),className:"flex-1 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs font-bold text-white"}),c.jsx("button",{type:"button",onClick:()=>L(D),disabled:T.length<=1,className:"text-red-400 hover:text-red-300 disabled:opacity-30",children:c.jsx(hc,{size:13})})]}),c.jsx("textarea",{rows:2,dir:"auto",value:_.voiceover,onChange:G=>B(D,{voiceover:G.target.value,caption:G.target.value}),className:"w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-[11px] text-white",placeholder:"Synced voiceover & caption text"}),c.jsxs("div",{className:"grid grid-cols-3 gap-1.5",children:[c.jsx("input",{type:"number",min:"2",max:"30",value:_.durationSec,onChange:G=>B(D,{durationSec:Math.max(2,Number(G.target.value)||4)}),className:"bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-[11px]",title:"Scene duration (seconds)"}),c.jsxs("select",{value:_.shape3d||"cube",onChange:G=>B(D,{shape3d:G.target.value}),className:"bg-black/80 border border-white/10 rounded-lg px-1.5 py-1 text-[11px]",children:[c.jsx("option",{value:"anime",children:"Anime Cel"}),c.jsx("option",{value:"cube",children:"3D Cube"}),c.jsx("option",{value:"rings",children:"3D Rings"}),c.jsx("option",{value:"prism",children:"3D Prism"})]}),c.jsx("input",{type:"color",value:_.accentHex||"#00f2ff",onChange:G=>B(D,{accentHex:G.target.value}),className:"w-full h-7 rounded-lg bg-transparent border border-white/10 cursor-pointer",title:"Scene Neon Color"})]})]},_.id))})]})]})}function ov(t){const e=String(t||"").trim();if(/[\u4e00-\u9fff]/.test(e))return{lang:"zh",bcp47:"zh-CN",romanUrdu:!1};if(/[\u0679\u0688\u0691\u06ba\u06d2\u06c1\u06be\u067e\u0686\u06af]/.test(e))return{lang:"ur",bcp47:"ur-PK",romanUrdu:!1};if(/[\u0600-\u06ff]/.test(e))return{lang:"ar",bcp47:"ar-SA",romanUrdu:!1};const n=e.toLowerCase();return/\b(mujhe|mera|meri|mere|kaise|banao|bnao|banado|bana do|banaiye|kardo|kar do|chahiye|dikhao|batao|shukriya|salam|assalam)\b/i.test(n)?{lang:"ur",bcp47:"ur-PK",romanUrdu:!0}:{lang:"en",bcp47:"en-US",romanUrdu:!1}}function cw(t){const e=String(t||""),n=e.toLowerCase();return/\b(video|anime|animation|animated|3d|cartoon|reel|clip|short|movie|promo)\b/i.test(n)&&/\b(create|make|generate|build|render|produce|edit|animate|banao|bnao|banado|bana|banaiye|karo|do|chahiye|want|need)\b/i.test(n)||/\b(anime video|3d video|cartoon video)\b/i.test(n)||/(ویڈیو|اینیمی|اینیمیشن|کارٹون|تھری ڈی)/.test(e)}function uw(t){const e=String(t||"Aura AI Animated Production").trim(),n=ov(e),i=/anime|cartoon|manga|اینیمی|کارٹون/i.test(e),r=n.lang==="ur",s=[{id:`loc_scn_1_${Date.now()}`,index:1,durationSec:4,title:r?i?"منظر 1: اینیمی آغاز":"منظر 1: تھری ڈی تعارف":i?"Scene 1: Anime Opening":"Scene 1: 3D Opening",voiceover:r?`Aura AI نے "${e}" کی مکمل ${i?"اینیمی":"تھری ڈی"} ویڈیو تیار کر دی ہے۔`:`Welcome! Presenting your ${i?"anime-style":"3D animated"} video for ${e}.`,caption:e,infoLine:i?"Aura AI.com · Native Anime Engine":"Aura AI.com · Native 3D Engine",bgHex:i?"#1b0836":"#071024",accentHex:i?"#f472b6":"#00f2ff",secondaryHex:i?"#fde047":"#8b5cf6",shape3d:i?"anime":"cube",transition:"Anime Speed Flash"},{id:`loc_scn_2_${Date.now()}`,index:2,durationSec:4,title:r?"منظر 2: متحرک جھلک":"Scene 2: Dynamic Action",voiceover:r?`منظر 2 میں "${e}" کے خوبصورت رنگ، کیمرہ موشن اور اینیمیشن شامل ہیں۔`:`Dynamic visuals, camera motion, and vibrant energy bring ${e} to life.`,caption:e,infoLine:"30fps Canvas & WebGL Motion",bgHex:i?"#0f1238":"#120826",accentHex:i?"#38bdf8":"#f472b6",secondaryHex:i?"#fb7185":"#38bdf8",shape3d:i?"anime":"rings",transition:"Zoom Cut"},{id:`loc_scn_3_${Date.now()}`,index:3,durationSec:4,title:r?"منظر 3: خاص تفصیلات":"Scene 3: Spotlight Reveal",voiceover:r?"ہر سین مکمل طور پر ایڈٹ، محفوظ اور ڈاؤن لوڈ کیا جا سکتا ہے۔":"Every scene is completely editable, synced with voiceover, and ready to export.",caption:e,infoLine:"Synced Voiceover · HD 1280×720",bgHex:i?"#260a3a":"#081b26",accentHex:i?"#c084fc":"#34d399",secondaryHex:i?"#34d399":"#f59e0b",shape3d:i?"anime":"prism",transition:"Cross Dissolve"},{id:`loc_scn_4_${Date.now()}`,index:4,durationSec:4,title:r?"منظر 4: مکمل رینڈر":"Scene 4: Ready to Share",voiceover:r?"آپ کی ویڈیو تیار ہے۔ ابھی پلے، ڈاؤن لوڈ یا شیئر کریں!":"Your finished video is ready to play, save, download as WebM, or share directly!",caption:e,infoLine:"100% Built-In · Zero External APIs",bgHex:"#110c2e",accentHex:"#00f2ff",secondaryHex:"#f59e0b",shape3d:i?"anime":"cube",transition:"Light Leak"}];return{id:`loc_vid_${Date.now()}`,title:e.slice(0,64),prompt:e,style:i?"anime":"3d-render",language:n.lang,bcp47:n.bcp47,totalDurationSec:16,fps:30,resolution:"1280x720",executionPipeline:[{step:1,label:"Parsed creative prompt & style locally",status:"done"},{step:2,label:`Built 4 native ${i?"anime":"3D"} scenes (16s @ 30fps)`,status:"done"},{step:3,label:"Synchronized natural voiceover & captions",status:"done"},{step:4,label:"Ready to play, edit, download (.webm) & share",status:"done"}],scenes:s,createdAt:new Date().toISOString()}}function lv(t){const e=String(t||"").trim(),n=ov(e);if(cw(e)){const r=uw(e);return{reply:n.lang==="ur"?n.romanUrdu?`Aap ki ${r.style==="anime"?"anime":"3D"} video "${e}" ke liye mukammal tayyar hai! Neeche play, edit, download ya share karein.`:`آپ کی مکمل ${r.style==="anime"?"اینیمی":"تھری ڈی"} ویڈیو "${e}" کے لیے تیار ہے! آپ اسے نیچے پلے، ایڈٹ، ڈاؤن لوڈ اور شیئر کر سکتے ہیں۔`:`Your ${r.style==="anime"?"anime-style":"3D"} video for "${e}" is built and ready right below—play, edit, save, download, or share it anytime!`,detectedLang:n.lang,bcp47:n.bcp47,executedAction:"video_generated",generatedVideo:r,engine:"Aura Built-In Engine"}}return{reply:n.lang==="ur"?n.romanUrdu?`Ji bilkul, maine aap ki baat samajh li: "${e}". Aap jo bhi anime ya 3D video ya creative kaam karwana chahein, bas bol dein!`:`جی بالکل، میں نے آپ کی بات سمجھ لی: "${e}"۔ آپ جو بھی اینیمی یا تھری ڈی ویڈیو بنوانا چاہیں، بس فرمائیں!`:`Got it! "${e}" — tell me whenever you want to create an anime video, 3D animation, or edit media right here.`,detectedLang:n.lang,bcp47:n.bcp47,engine:"Aura Built-In Core"}}function dw({onOpenInCreator:t,onOpenNewConversation:e}){var M;const[n,i]=$.useState(null),r=$.useRef(null),s=$.useRef(null),a=$.useRef(null),o=$.useRef(0),l=$.useRef(!1),u=$.useRef(!1),f=$.useRef(!1),p=$.useRef(null),h=$.useRef([]),g=$.useRef("off"),[v,w]=$.useState(!1),[m,d]=$.useState(!1),[y,x]=$.useState(0),[b,P]=$.useState(""),[C,T]=$.useState(!1),[R,q]=$.useState(""),[S,E]=$.useState({text:'Tap "Start to Aura" to speak naturally, or type below to create an anime video, 3D animation, or artwork right here.',bcp47:"en-US",userPrompt:""}),F=$.useRef(null),O=$.useRef(null),[z,B]=$.useState("off"),[H,L]=$.useState(""),[_,D]=$.useState(!1),[G,ee]=$.useState([]),[ne,we]=$.useState(!1),Z=$.useRef(null),ie=$.useRef(null),ue=$.useRef(null),[de,Le]=$.useState(null),[ae,Oe]=$.useState(null);$.useEffect(()=>{h.current=G},[G]),$.useEffect(()=>{g.current=z},[z]),$.useEffect(()=>{nt.get("/api/aura/status").then(U=>i(U)).catch(()=>{})},[]);const Ve=()=>{var U;cancelAnimationFrame(o.current),o.current=0,x(0),d(!1);try{(U=s.current)==null||U.getTracks().forEach(k=>k.stop())}catch{}s.current=null;try{a.current&&a.current.state!=="closed"&&a.current.close()}catch{}a.current=null},De=()=>{var U;l.current=!1,w(!1),q(""),clearTimeout(p.current);try{(U=r.current)==null||U.abort()}catch{}r.current=null,Ve(),typeof window<"u"&&"speechSynthesis"in window&&window.speechSynthesis.cancel(),u.current=!1,T(!1)};$.useEffect(()=>()=>{var U;De(),(U=O.current)==null||U.getTracks().forEach(k=>k.stop())},[]);const I=()=>{var U;(U=O.current)==null||U.getTracks().forEach(k=>k.stop()),O.current=null,F.current&&(F.current.srcObject=null),B("off")},Te=async U=>{I();try{const k=U==="screen"?await navigator.mediaDevices.getDisplayMedia({video:!0,audio:!1}):await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"},audio:!1});O.current=k,B(U),setTimeout(()=>{F.current&&(F.current.srcObject=k,F.current.play().catch(()=>{}))},60)}catch(k){P(`Could not open ${U}: ${k.message}`)}},be=(U,k)=>{const Y=Array.from(k.target.files||[]);if(D(!1),!Y.length)return;const K=Y.map(se=>({id:`med_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,kind:U,name:se.name,sizeKb:Math.round(se.size/1024),mime:se.type,url:URL.createObjectURL(se)}));ee(se=>[...K,...se]),E({text:`Loaded ${K.map(se=>se.name).join(", ")}. Ready to edit or include inside your next video.`,bcp47:"en-US",userPrompt:""}),k.target.value=""},ke=U=>{ee(k=>k.filter(Y=>Y.id!==U))},Me=async(U=null,k=!1)=>{var oe;const Y=String(U??H).trim();if(!Y||f.current)return;U||L(""),f.current=!0,we(!0),E(he=>({...he,userPrompt:Y}));const K=g.current!=="off"&&F.current?{source:g.current,width:F.current.videoWidth||1280,height:F.current.videoHeight||720}:null;let se;try{se=await nt.post("/api/aura/chat",{prompt:Y,language:"auto",visionContext:K,uploadedMedia:h.current.map(({kind:he,name:Be,mime:le})=>({kind:he,name:Be,mime:le}))})}catch{se=lv(Y)}if(se.generatedVideo&&Le(se.generatedVideo),se.generatedImage&&Oe(se.generatedImage),E({text:se.reply,bcp47:se.bcp47||"en-US",userPrompt:Y}),k||l.current){u.current=!0,T(!0);try{(oe=r.current)==null||oe.stop()}catch{}wi(se.reply,se.bcp47||"en-US",()=>{u.current=!1,T(!1),l.current&&(clearTimeout(p.current),p.current=setTimeout(()=>We(),240))})}f.current=!1,we(!1)},We=(U=null)=>{var K;if(!l.current||u.current)return;const k=window.SpeechRecognition||window.webkitSpeechRecognition;if(!k)return;try{(K=r.current)==null||K.abort()}catch{}const Y=new k;Y.continuous=!0,Y.interimResults=!0,Y.maxAlternatives=1,Y.lang=U||(typeof navigator<"u"&&navigator.language?navigator.language:"en-US"),Y.onstart=()=>P(""),Y.onresult=se=>{var Be;let oe="",he="";for(let le=se.resultIndex;le<se.results.length;le+=1){const ge=((Be=se.results[le][0])==null?void 0:Be.transcript)||"";se.results[le].isFinal?he+=`${ge} `:oe+=ge}oe&&q(oe.trim()),he.trim()&&(q(""),Me(he.trim(),!0))},Y.onerror=se=>{const oe=(se==null?void 0:se.error)||"";oe==="not-allowed"||oe==="service-not-allowed"?(P("Microphone permission is blocked. Allow microphone access in your browser address bar, then click Start to Aura."),De()):oe==="audio-capture"?(P("No active microphone detected. Connect or enable your microphone and try again."),De()):oe==="language-not-supported"&&Y.lang!=="en-US"&&(clearTimeout(p.current),p.current=setTimeout(()=>We("en-US"),220))},Y.onend=()=>{l.current&&!u.current&&(clearTimeout(p.current),p.current=setTimeout(()=>We(U),240))},r.current=Y;try{Y.start()}catch{clearTimeout(p.current),p.current=setTimeout(()=>We(U),380)}},Re=async()=>{if(P(""),typeof window>"u")return;if(!(window.SpeechRecognition||window.webkitSpeechRecognition)){P("Live voice recognition works best in Chrome, Edge, or Android WebView. You can type directly below.");return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){P("Live microphone requires a secure HTTPS connection.");return}try{const k=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});s.current=k,d(!0);try{const Y=window.AudioContext||window.webkitAudioContext,K=new Y;a.current=K;const se=K.createMediaStreamSource(k),oe=K.createAnalyser();oe.fftSize=256,se.connect(oe);const he=new Uint8Array(oe.frequencyBinCount),Be=()=>{if(!l.current)return;oe.getByteTimeDomainData(he);let le=0;for(let ge=0;ge<he.length;ge+=1){const Ie=(he[ge]-128)/128;le+=Ie*Ie}x(Math.min(100,Math.round(Math.sqrt(le/he.length)*380))),o.current=requestAnimationFrame(Be)};l.current=!0,w(!0),o.current=requestAnimationFrame(Be)}catch{l.current=!0,w(!0)}We()}catch(k){Ve();const Y=(k==null?void 0:k.name)||"";P(Y==="NotAllowedError"||Y==="PermissionDeniedError"?"Microphone permission was denied. Please allow microphone access in your browser and click Start to Aura again.":Y==="NotFoundError"||Y==="DevicesNotFoundError"?"No microphone hardware found on this device.":`Could not start microphone: ${(k==null?void 0:k.message)||"Please check browser permissions."}`)}},N=[.45,.75,1,.85,.95,.65,.5];return c.jsxs("div",{className:"space-y-6 pb-20 md:pb-8",children:[c.jsx("input",{ref:Z,type:"file",accept:"video/*",multiple:!0,className:"hidden",onChange:U=>be("video",U)}),c.jsx("input",{ref:ie,type:"file",accept:"image/*",multiple:!0,className:"hidden",onChange:U=>be("image",U)}),c.jsx("input",{ref:ue,type:"file",accept:"audio/*,.pdf,.txt,.json,.glb,.gltf,*",multiple:!0,className:"hidden",onChange:U=>be("file",U)}),c.jsxs("div",{className:"max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3 px-1",children:[c.jsxs("div",{className:"flex items-center gap-2.5",children:[c.jsxs("h1",{className:"text-xl font-black tracking-tight text-white",children:["Aura AI",c.jsx("span",{className:"text-cyan-400",children:".com"})]}),c.jsx("span",{className:"px-2.5 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-400/35 text-[10px] font-black text-cyan-300",children:((M=n==null?void 0:n.activeModel)==null?void 0:M.name)||"Aura AI v3.0 Ultra"})]}),e&&c.jsxs("button",{type:"button",onClick:e,className:"px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-bold text-white inline-flex items-center gap-1.5",children:[c.jsx(W1,{size:14,className:"text-cyan-400"})," Open AI Conversation Page"]})]}),c.jsxs("section",{className:"max-w-4xl mx-auto rounded-3xl bg-gradient-to-b from-[#0f172d] via-[#0b1020] to-[#121029] border border-cyan-400/35 p-6 sm:p-8 space-y-5 shadow-2xl",children:[c.jsxs("div",{className:"flex flex-col items-center text-center gap-4",children:[c.jsxs("div",{className:"relative flex flex-col items-center",children:[v&&c.jsx("div",{className:"absolute -inset-3 rounded-full border-2 border-cyan-400/60 animate-ping pointer-events-none"}),c.jsx("button",{type:"button",onClick:()=>{v||Re()},"aria-label":"Start to Aura circular AI button",className:"focus:outline-none",children:c.jsx(lw,{size:"md",active:v||z!=="off"||ne,speaking:C,label:""})})]}),c.jsx("div",{className:"flex flex-wrap items-center justify-center gap-3",children:v?c.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3",children:[c.jsxs("div",{className:"px-4 py-2.5 rounded-full bg-emerald-500/15 border border-emerald-400/50 text-emerald-200 text-xs font-black inline-flex items-center gap-3 shadow-lg",children:[c.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"}),c.jsx("span",{children:C?"Aura Speaking...":m?"Listening Live...":"Connecting Mic..."}),c.jsx("div",{className:"flex items-end gap-0.5 h-4","aria-hidden":"true",children:N.map((U,k)=>{const Y=Math.max(4,Math.min(16,Math.round(y*U/5)+(C?6:3)));return c.jsx("span",{className:"w-1 rounded-full bg-cyan-300 transition-all duration-75",style:{height:`${Y}px`}},k)})})]}),c.jsxs("button",{type:"button",onClick:De,className:"px-4 py-2.5 rounded-full bg-red-500 hover:bg-red-600 text-white font-black text-xs inline-flex items-center gap-1.5 shadow-lg transition-colors",children:[c.jsx(rS,{size:12,className:"fill-white"}),"Stop",c.jsx(ji,{size:14})]})]}):c.jsxs("button",{type:"button",onClick:()=>void Re(),className:"px-7 py-3 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 text-black font-black text-sm tracking-wide shadow-[0_0_30px_rgba(0,242,255,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all inline-flex items-center gap-2.5",children:[c.jsx(om,{size:17}),"Start to Aura",c.jsx(Lr,{size:16})]})}),c.jsxs("div",{className:"w-full max-w-2xl rounded-2xl bg-white/[0.04] border border-white/10 px-5 py-4 space-y-2 text-center",children:[R&&c.jsxs("div",{dir:"auto",className:"text-xs text-cyan-300 font-semibold italic",children:["“",R,"”"]}),S.userPrompt&&!R&&c.jsxs("div",{dir:"auto",className:"text-[11px] text-white/45 truncate",children:["You: ",S.userPrompt]}),c.jsx("div",{dir:"auto",className:"text-sm sm:text-base text-white/95 font-medium leading-relaxed",children:ne?c.jsxs("span",{className:"inline-flex items-center gap-2 text-cyan-300 text-sm",children:[c.jsx(Rs,{size:15,className:"animate-spin"})," Aura AI is creating your response..."]}):S.text}),!ne&&S.text&&c.jsx("div",{className:"pt-1 flex justify-center",children:c.jsxs("button",{type:"button",onClick:()=>wi(S.text,S.bcp47||"en-US"),className:"px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 text-[11px] font-bold text-cyan-300 inline-flex items-center gap-1",children:[c.jsx(Lr,{size:12})," Replay Voice"]})})]}),b&&c.jsxs("div",{className:"max-w-xl p-3 rounded-2xl bg-amber-500/15 border border-amber-400/40 text-xs text-amber-100 flex items-start gap-2 text-left",children:[c.jsx(Gx,{size:15,className:"text-amber-300 shrink-0 mt-0.5"}),c.jsx("span",{className:"flex-1",children:b}),c.jsx("button",{type:"button",onClick:()=>P(""),className:"text-amber-200/70 hover:text-white",children:c.jsx(ji,{size:13})})]})]}),c.jsxs("form",{onSubmit:U=>{U.preventDefault(),Me()},className:"relative flex items-center gap-2 rounded-2xl bg-black/70 border border-white/15 focus-within:border-cyan-400 px-3 py-2 shadow-inner",children:[c.jsx(eS,{size:17,className:"text-cyan-400 shrink-0 ml-1"}),c.jsx("input",{type:"text",dir:"auto",value:H,onChange:U=>L(U.target.value),placeholder:"Ask Aura AI anything or describe an anime / 3D video to build right now...",className:"flex-1 bg-transparent text-sm text-white placeholder:text-white/40 outline-none py-1.5"}),!v&&c.jsx("button",{type:"button",onClick:()=>void Re(),title:"Start to Aura live microphone","aria-label":"Activate microphone",className:"p-2 rounded-xl bg-cyan-400/15 hover:bg-cyan-400/30 text-cyan-300 transition-colors shrink-0",children:c.jsx(om,{size:17})}),c.jsxs("div",{className:"relative shrink-0",children:[c.jsx("button",{type:"button",onClick:()=>D(U=>!U),"aria-label":"Upload video, image, or media files",title:"Upload Video, Image, or Media Files",className:"p-2 rounded-xl bg-white/5 hover:bg-white/15 text-white/80 hover:text-cyan-300 transition-colors",children:c.jsx(F1,{size:18})}),_&&c.jsxs("div",{className:"absolute right-0 mt-2 w-56 rounded-2xl bg-[#0e1424] border border-cyan-400/35 shadow-2xl p-2 z-50 space-y-1",children:[c.jsx("div",{className:"px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-cyan-300/80",children:"Upload Media to Aura AI"}),c.jsxs("button",{type:"button",onClick:()=>{var U;return(U=Z.current)==null?void 0:U.click()},className:"w-full px-3 py-2 rounded-xl hover:bg-white/10 text-xs font-bold text-white flex items-center gap-2.5 text-left",children:[c.jsx(cS,{size:15,className:"text-cyan-400"})," Upload Video"]}),c.jsxs("button",{type:"button",onClick:()=>{var U;return(U=ie.current)==null?void 0:U.click()},className:"w-full px-3 py-2 rounded-xl hover:bg-white/10 text-xs font-bold text-white flex items-center gap-2.5 text-left",children:[c.jsx(Va,{size:15,className:"text-violet-400"})," Upload Image / Photo"]}),c.jsxs("button",{type:"button",onClick:()=>{var U;return(U=ue.current)==null?void 0:U.click()},className:"w-full px-3 py-2 rounded-xl hover:bg-white/10 text-xs font-bold text-white flex items-center gap-2.5 text-left",children:[c.jsx(j1,{size:15,className:"text-amber-400"})," Upload Audio / Other Media"]})]})]}),c.jsxs("button",{type:"submit",disabled:ne,className:"px-4 py-2 rounded-xl bg-cyan-400 text-black font-black text-xs inline-flex items-center gap-1.5 hover:opacity-90 disabled:opacity-50 shrink-0",children:[ne?c.jsx(Rs,{size:14,className:"animate-spin"}):c.jsx(Vx,{size:14}),"Run"]})]}),G.length>0&&c.jsx("div",{className:"flex flex-wrap justify-center gap-2",children:G.map(U=>c.jsxs("div",{className:"flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/5 border border-cyan-400/25 text-xs",children:[U.kind==="image"?c.jsx("img",{src:U.url,alt:U.name,className:"w-7 h-7 rounded-lg object-cover"}):c.jsx(K1,{size:13,className:"text-cyan-300"}),c.jsx("span",{className:"max-w-[160px] truncate font-semibold text-white",children:U.name}),c.jsx("button",{type:"button",onClick:()=>ke(U.id),className:"text-white/50 hover:text-red-400",children:c.jsx(ji,{size:13})})]},U.id))}),c.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2 pt-1",children:[c.jsxs("button",{type:"button",onClick:()=>void Me("Create a vibrant anime style action video with glowing neon energy",!1),className:"px-3.5 py-1.5 rounded-xl bg-pink-500/20 hover:bg-pink-500/35 border border-pink-400/35 text-pink-200 text-xs font-bold inline-flex items-center gap-1.5",children:[c.jsx(zs,{size:13})," Create Anime Video"]}),c.jsxs("button",{type:"button",onClick:()=>void Me("Create a 3D animated showcase video for Aura AI.com",!1),className:"px-3.5 py-1.5 rounded-xl bg-violet-500/20 hover:bg-violet-500/35 border border-violet-400/35 text-violet-200 text-xs font-bold inline-flex items-center gap-1.5",children:[c.jsx(Bi,{size:13})," Create 3D Video"]}),c.jsxs("button",{type:"button",onClick:()=>z==="camera"?I():void Te("camera"),className:`px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 ${z==="camera"?"bg-emerald-500/20 border-emerald-400 text-emerald-200":"bg-white/5 border-white/15 text-white/75"}`,children:[c.jsx(yh,{size:13})," ",z==="camera"?"Camera ON":"Live Camera"]}),c.jsxs("button",{type:"button",onClick:()=>z==="screen"?I():void Te("screen"),className:`px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 ${z==="screen"?"bg-cyan-500/20 border-cyan-400 text-cyan-200":"bg-white/5 border-white/15 text-white/75"}`,children:[c.jsx(X1,{size:13})," ",z==="screen"?"Screen ON":"Share Screen"]})]}),z!=="off"&&c.jsxs("div",{className:"max-w-md mx-auto rounded-2xl overflow-hidden bg-black border border-cyan-400/30 relative",children:[c.jsx("video",{ref:F,autoPlay:!0,muted:!0,playsInline:!0,className:"w-full h-44 object-cover"}),c.jsxs("button",{type:"button",onClick:I,className:"absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-black/75 text-xs font-bold text-red-300 inline-flex items-center gap-1",children:[c.jsx(ji,{size:12})," Stop Vision"]})]})]}),de&&c.jsx("div",{className:"max-w-4xl mx-auto",children:c.jsx(Ah,{video:de,uploadedMedia:G,onChangeVideo:Le,onOpenInEditor:t})}),ae&&c.jsxs("div",{className:"max-w-4xl mx-auto rounded-3xl bg-[#0e1424] border border-cyan-400/30 p-4 space-y-3",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("span",{className:"text-xs font-black text-cyan-300 uppercase tracking-wider",children:"Generated Visual"}),c.jsxs("a",{href:ae.dataUrl,download:"aura-ai-visual.svg",className:"px-3 py-1.5 rounded-xl bg-cyan-400 text-black text-xs font-black inline-flex items-center gap-1",children:[c.jsx(Ya,{size:13})," Download"]})]}),c.jsx("img",{src:ae.dataUrl,alt:ae.prompt,className:"w-full max-h-[380px] object-contain rounded-2xl border border-white/10"})]})]})}const cv="aura_ai_conversation_pages_v1";function fw(){try{const t=JSON.parse(localStorage.getItem(cv)||"[]");if(Array.isArray(t)&&t.length>0)return t}catch{}return[{id:"conv_main",title:"Conversation 1",messages:[{role:"aura",text:'Welcome to your dedicated AI Conversation page. Click "+ New Page" anytime to start a fresh blank conversation.',bcp47:"en-US"}],video:null,updatedAt:new Date().toISOString()}]}function hw({activePageId:t,onSelectPage:e,onCreateNewPage:n,onOpenInCreator:i}){const[r,s]=$.useState(fw),[a,o]=$.useState(""),[l,u]=$.useState(!1);$.useEffect(()=>{try{localStorage.setItem(cv,JSON.stringify(r))}catch{}},[r]),$.useEffect(()=>{t&&s(v=>v.some(w=>w.id===t)?v:[{id:t,title:`New Conversation ${v.length+1}`,messages:[{role:"aura",text:"Fresh AI Conversation page ready. Ask anything or request an anime / 3D video!",bcp47:"en-US"}],video:null,updatedAt:new Date().toISOString()},...v])},[t]);const f=r.find(v=>v.id===t)||r[0],p=()=>{const v=`conv_${Date.now().toString(36)}`,w={id:v,title:`Conversation ${r.length+1}`,messages:[{role:"aura",text:"New blank conversation page opened. What would you like to talk about or create?",bcp47:"en-US"}],video:null,updatedAt:new Date().toISOString()};s(m=>[w,...m]),n&&n(v)},h=v=>{if(r.length<=1)return;const w=r.filter(m=>m.id!==v);s(w),f.id===v&&e&&e(w[0].id)},g=async v=>{v.preventDefault();const w=a.trim();if(!w||l||!f)return;o(""),u(!0);const m={role:"user",text:w};s(x=>x.map(b=>b.id===f.id?{...b,title:b.messages.length<=1?w.slice(0,32):b.title,messages:[...b.messages,m],updatedAt:new Date().toISOString()}:b));let d;try{d=await nt.post("/api/aura/chat",{prompt:w,language:"auto"})}catch{d=lv(w)}const y={role:"aura",text:d.reply,bcp47:d.bcp47||"en-US"};s(x=>x.map(b=>b.id===f.id?{...b,messages:[...b.messages,y],video:d.generatedVideo||b.video,updatedAt:new Date().toISOString()}:b)),u(!1)};return c.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 pb-16",children:[c.jsxs("aside",{className:"lg:col-span-4 rounded-3xl bg-[#0e1424] border border-white/10 p-4 space-y-3",children:[c.jsxs("div",{className:"flex items-center justify-between gap-2",children:[c.jsxs("h2",{className:"text-xs font-black uppercase tracking-wider text-cyan-300 flex items-center gap-1.5",children:[c.jsx(zx,{size:14})," Conversation Pages (",r.length,")"]}),c.jsxs("button",{type:"button",onClick:p,className:"px-3 py-1.5 rounded-xl bg-cyan-400 text-black text-xs font-black inline-flex items-center gap-1",children:[c.jsx(Ki,{size:13})," New Page"]})]}),c.jsx("div",{className:"space-y-2 max-h-[520px] overflow-y-auto studio-scroll",children:r.map(v=>c.jsxs("div",{onClick:()=>e&&e(v.id),className:`p-3 rounded-2xl border cursor-pointer flex items-center justify-between gap-2 transition-all ${(f==null?void 0:f.id)===v.id?"bg-cyan-400/15 border-cyan-400 text-white":"bg-white/[0.03] border-white/10 text-white/70 hover:border-white/25"}`,children:[c.jsxs("div",{className:"min-w-0",children:[c.jsx("div",{className:"font-bold text-xs truncate",children:v.title}),c.jsxs("div",{className:"text-[10px] text-white/45",children:[v.messages.length," messages"]})]}),r.length>1&&c.jsx("button",{type:"button",onClick:w=>{w.stopPropagation(),h(v.id)},className:"text-white/40 hover:text-red-400 p-1",children:c.jsx(hc,{size:13})})]},v.id))})]}),c.jsxs("section",{className:"lg:col-span-8 rounded-3xl bg-[#0e1424] border border-white/10 p-5 flex flex-col justify-between gap-4 min-h-[560px]",children:[c.jsxs("div",{className:"flex items-center justify-between gap-3 pb-3 border-b border-white/10",children:[c.jsxs("div",{children:[c.jsx("h1",{className:"font-black text-lg text-white",children:(f==null?void 0:f.title)||"AI Conversation"}),c.jsx("p",{className:"text-xs text-white/50",children:"Dedicated Aura AI.com conversation thread"})]}),c.jsxs("button",{type:"button",onClick:p,className:"px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1",children:[c.jsx(Ki,{size:13})," Open Fresh Page"]})]}),c.jsx("div",{className:"flex-1 space-y-3 overflow-y-auto max-h-[380px] pr-1 studio-scroll",children:((f==null?void 0:f.messages)||[]).map((v,w)=>c.jsx("div",{className:`flex ${v.role==="user"?"justify-end":"justify-start"}`,children:c.jsxs("div",{dir:"auto",className:`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${v.role==="user"?"bg-cyan-400 text-black font-semibold":"bg-white/[0.06] border border-white/10 text-white/95"}`,children:[c.jsx("div",{children:v.text}),v.role==="aura"&&c.jsxs("button",{type:"button",onClick:()=>wi(v.text,v.bcp47||"en-US"),className:"mt-2 inline-flex items-center gap-1 text-[10px] text-cyan-300 hover:text-white font-bold",children:[c.jsx(Lr,{size:11})," Play Voice"]})]})},w))}),(f==null?void 0:f.video)&&c.jsx(Ah,{video:f.video,onChangeVideo:v=>s(w=>w.map(m=>m.id===f.id?{...m,video:v}:m)),onOpenInEditor:i}),c.jsxs("form",{onSubmit:g,className:"flex gap-2 pt-2 border-t border-white/10",children:[c.jsx("input",{type:"text",dir:"auto",value:a,onChange:v=>o(v.target.value),placeholder:"Write your message or ask to build an anime / 3D video...",className:"flex-1 px-4 py-3 rounded-xl bg-black/55 border border-white/15 text-sm text-white outline-none focus:border-cyan-400"}),c.jsxs("button",{type:"submit",disabled:l,className:"px-5 py-3 rounded-xl bg-cyan-400 text-black font-black text-xs inline-flex items-center gap-1.5",children:[l?c.jsx(Rs,{size:14,className:"animate-spin"}):c.jsx(Vx,{size:14}),"Send"]})]})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ch="169",pw=0,vm=1,mw=2,uv=1,gw=2,ci=3,tr=0,an=1,fi=2,Zi=0,ys=1,ym=2,_m=3,Sm=4,xw=5,vr=100,vw=101,yw=102,_w=103,Sw=104,ww=200,bw=201,Mw=202,Ew=203,Od=204,Fd=205,Tw=206,Aw=207,Cw=208,Rw=209,Nw=210,Pw=211,Lw=212,kw=213,Dw=214,zd=0,Bd=1,jd=2,Ns=3,Vd=4,Hd=5,Gd=6,Wd=7,dv=0,Iw=1,Uw=2,Qi=0,Ow=1,Fw=2,zw=3,Bw=4,jw=5,Vw=6,Hw=7,fv=300,Ps=301,Ls=302,Xd=303,$d=304,gc=306,qd=1e3,br=1001,Yd=1002,En=1003,Gw=1004,wo=1005,zn=1006,tu=1007,Mr=1008,bi=1009,hv=1010,pv=1011,Ha=1012,Rh=1013,kr=1014,mi=1015,Ka=1016,Nh=1017,Ph=1018,ks=1020,mv=35902,gv=1021,xv=1022,jn=1023,vv=1024,yv=1025,_s=1026,Ds=1027,_v=1028,Lh=1029,Sv=1030,kh=1031,Dh=1033,cl=33776,ul=33777,dl=33778,fl=33779,Kd=35840,Zd=35841,Qd=35842,Jd=35843,ef=36196,tf=37492,nf=37496,rf=37808,sf=37809,af=37810,of=37811,lf=37812,cf=37813,uf=37814,df=37815,ff=37816,hf=37817,pf=37818,mf=37819,gf=37820,xf=37821,hl=36492,vf=36494,yf=36495,wv=36283,_f=36284,Sf=36285,wf=36286,Ww=3200,Xw=3201,bv=0,$w=1,Oi="",$n="srgb",ar="srgb-linear",Ih="display-p3",xc="display-p3-linear",Vl="linear",dt="srgb",Hl="rec709",Gl="p3",zr=7680,wm=519,qw=512,Yw=513,Kw=514,Mv=515,Zw=516,Qw=517,Jw=518,eb=519,bm=35044,Mm="300 es",gi=2e3,Wl=2001;class Vs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nu=Math.PI/180,bf=180/Math.PI;function Za(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[t&255]+jt[t>>8&255]+jt[t>>16&255]+jt[t>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[n&63|128]+jt[n>>8&255]+"-"+jt[n>>16&255]+jt[n>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function en(t,e,n){return Math.max(e,Math.min(n,t))}function tb(t,e){return(t%e+e)%e}function iu(t,e,n){return(1-n)*t+n*e}function na(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Qt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}class Qe{constructor(e=0,n=0){Qe.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,n,i,r,s,a,o,l,u){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u)}set(e,n,i,r,s,a,o,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],f=i[4],p=i[7],h=i[2],g=i[5],v=i[8],w=r[0],m=r[3],d=r[6],y=r[1],x=r[4],b=r[7],P=r[2],C=r[5],T=r[8];return s[0]=a*w+o*y+l*P,s[3]=a*m+o*x+l*C,s[6]=a*d+o*b+l*T,s[1]=u*w+f*y+p*P,s[4]=u*m+f*x+p*C,s[7]=u*d+f*b+p*T,s[2]=h*w+g*y+v*P,s[5]=h*m+g*x+v*C,s[8]=h*d+g*b+v*T,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return n*a*f-n*o*u-i*s*f+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],p=f*a-o*u,h=o*l-f*s,g=u*s-a*l,v=n*p+i*h+r*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/v;return e[0]=p*w,e[1]=(r*u-f*i)*w,e[2]=(o*i-r*a)*w,e[3]=h*w,e[4]=(f*n-r*l)*w,e[5]=(r*s-o*n)*w,e[6]=g*w,e[7]=(i*l-u*n)*w,e[8]=(a*n-i*s)*w,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(ru.makeScale(e,n)),this}rotate(e){return this.premultiply(ru.makeRotation(-e)),this}translate(e,n){return this.premultiply(ru.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ru=new Ge;function Ev(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Xl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function nb(){const t=Xl("canvas");return t.style.display="block",t}const Em={};function pl(t){t in Em||(Em[t]=!0,console.warn(t))}function ib(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function rb(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sb(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Tm=new Ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Am=new Ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ia={[ar]:{transfer:Vl,primaries:Hl,luminanceCoefficients:[.2126,.7152,.0722],toReference:t=>t,fromReference:t=>t},[$n]:{transfer:dt,primaries:Hl,luminanceCoefficients:[.2126,.7152,.0722],toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[xc]:{transfer:Vl,primaries:Gl,luminanceCoefficients:[.2289,.6917,.0793],toReference:t=>t.applyMatrix3(Am),fromReference:t=>t.applyMatrix3(Tm)},[Ih]:{transfer:dt,primaries:Gl,luminanceCoefficients:[.2289,.6917,.0793],toReference:t=>t.convertSRGBToLinear().applyMatrix3(Am),fromReference:t=>t.applyMatrix3(Tm).convertLinearToSRGB()}},ab=new Set([ar,xc]),it={enabled:!0,_workingColorSpace:ar,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!ab.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=ia[e].toReference,r=ia[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return ia[t].primaries},getTransfer:function(t){return t===Oi?Vl:ia[t].transfer},getLuminanceCoefficients:function(t,e=this._workingColorSpace){return t.fromArray(ia[e].luminanceCoefficients)}};function Ss(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function su(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Br;class ob{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Br===void 0&&(Br=Xl("canvas")),Br.width=e.width,Br.height=e.height;const i=Br.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Br}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Xl("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ss(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ss(n[i]/255)*255):n[i]=Ss(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lb=0;class Tv{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(au(r[a].image)):s.push(au(r[a]))}else s=au(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function au(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?ob.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cb=0;class on extends Vs{constructor(e=on.DEFAULT_IMAGE,n=on.DEFAULT_MAPPING,i=br,r=br,s=zn,a=Mr,o=jn,l=bi,u=on.DEFAULT_ANISOTROPY,f=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=Za(),this.name="",this.source=new Tv(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qd:e.x=e.x-Math.floor(e.x);break;case br:e.x=e.x<0?0:1;break;case Yd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qd:e.y=e.y-Math.floor(e.y);break;case br:e.y=e.y<0?0:1;break;case Yd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=fv;on.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,n=0,i=0,r=1){at.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],f=l[4],p=l[8],h=l[1],g=l[5],v=l[9],w=l[2],m=l[6],d=l[10];if(Math.abs(f-h)<.01&&Math.abs(p-w)<.01&&Math.abs(v-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(p+w)<.1&&Math.abs(v+m)<.1&&Math.abs(u+g+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(u+1)/2,b=(g+1)/2,P=(d+1)/2,C=(f+h)/4,T=(p+w)/4,R=(v+m)/4;return x>b&&x>P?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=C/i,s=T/i):b>P?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=C/r,s=R/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=T/s,r=R/s),this.set(i,r,s,n),this}let y=Math.sqrt((m-v)*(m-v)+(p-w)*(p-w)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(p-w)/y,this.z=(h-f)/y,this.w=Math.acos((u+g+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ub extends Vs{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new at(0,0,e,n),this.scissorTest=!1,this.viewport=new at(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new on(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Tv(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dr extends ub{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Av extends on{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class db extends on{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qa{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],u=i[r+1],f=i[r+2],p=i[r+3];const h=s[a+0],g=s[a+1],v=s[a+2],w=s[a+3];if(o===0){e[n+0]=l,e[n+1]=u,e[n+2]=f,e[n+3]=p;return}if(o===1){e[n+0]=h,e[n+1]=g,e[n+2]=v,e[n+3]=w;return}if(p!==w||l!==h||u!==g||f!==v){let m=1-o;const d=l*h+u*g+f*v+p*w,y=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const P=Math.sqrt(x),C=Math.atan2(P,d*y);m=Math.sin(m*C)/P,o=Math.sin(o*C)/P}const b=o*y;if(l=l*m+h*b,u=u*m+g*b,f=f*m+v*b,p=p*m+w*b,m===1-o){const P=1/Math.sqrt(l*l+u*u+f*f+p*p);l*=P,u*=P,f*=P,p*=P}}e[n]=l,e[n+1]=u,e[n+2]=f,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],f=i[r+3],p=s[a],h=s[a+1],g=s[a+2],v=s[a+3];return e[n]=o*v+f*p+l*g-u*h,e[n+1]=l*v+f*h+u*p-o*g,e[n+2]=u*v+f*g+o*h-l*p,e[n+3]=f*v-o*p-l*h-u*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),f=o(r/2),p=o(s/2),h=l(i/2),g=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=h*f*p+u*g*v,this._y=u*g*p-h*f*v,this._z=u*f*v+h*g*p,this._w=u*f*p-h*g*v;break;case"YXZ":this._x=h*f*p+u*g*v,this._y=u*g*p-h*f*v,this._z=u*f*v-h*g*p,this._w=u*f*p+h*g*v;break;case"ZXY":this._x=h*f*p-u*g*v,this._y=u*g*p+h*f*v,this._z=u*f*v+h*g*p,this._w=u*f*p-h*g*v;break;case"ZYX":this._x=h*f*p-u*g*v,this._y=u*g*p+h*f*v,this._z=u*f*v-h*g*p,this._w=u*f*p+h*g*v;break;case"YZX":this._x=h*f*p+u*g*v,this._y=u*g*p+h*f*v,this._z=u*f*v-h*g*p,this._w=u*f*p-h*g*v;break;case"XZY":this._x=h*f*p-u*g*v,this._y=u*g*p-h*f*v,this._z=u*f*v+h*g*p,this._w=u*f*p+h*g*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],u=n[2],f=n[6],p=n[10],h=i+o+p;if(h>0){const g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(f-l)*g,this._y=(s-u)*g,this._z=(a-r)*g}else if(i>o&&i>p){const g=2*Math.sqrt(1+i-o-p);this._w=(f-l)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+u)/g}else if(o>p){const g=2*Math.sqrt(1+o-i-p);this._w=(s-u)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(l+f)/g}else{const g=2*Math.sqrt(1+p-i-o);this._w=(a-r)/g,this._x=(s+u)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,u=n._z,f=n._w;return this._x=i*f+a*o+r*u-s*l,this._y=r*f+a*l+s*o-i*u,this._z=s*f+a*u+i*l-r*o,this._w=a*f-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const g=1-n;return this._w=g*a+n*this._w,this._x=g*i+n*this._x,this._y=g*r+n*this._y,this._z=g*s+n*this._z,this.normalize(),this}const u=Math.sqrt(l),f=Math.atan2(u,o),p=Math.sin((1-n)*f)/u,h=Math.sin(n*f)/u;return this._w=a*p+this._w*h,this._x=i*p+this._x*h,this._y=r*p+this._y*h,this._z=s*p+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,n=0,i=0){X.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Cm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Cm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),f=2*(o*n-s*r),p=2*(s*i-a*n);return this.x=n+l*u+a*p-o*f,this.y=i+l*f+o*u-s*p,this.z=r+l*p+s*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ou.copy(this).projectOnVector(e),this.sub(ou)}reflect(e){return this.sub(ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ou=new X,Cm=new Qa;class Ja{constructor(e=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ln.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ln.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Ln.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(s,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bo.copy(i.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),Mo.subVectors(this.max,ra),jr.subVectors(e.a,ra),Vr.subVectors(e.b,ra),Hr.subVectors(e.c,ra),Ai.subVectors(Vr,jr),Ci.subVectors(Hr,Vr),lr.subVectors(jr,Hr);let n=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-lr.z,lr.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,lr.z,0,-lr.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-lr.y,lr.x,0];return!lu(n,jr,Vr,Hr,Mo)||(n=[1,0,0,0,1,0,0,0,1],!lu(n,jr,Vr,Hr,Mo))?!1:(Eo.crossVectors(Ai,Ci),n=[Eo.x,Eo.y,Eo.z],lu(n,jr,Vr,Hr,Mo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ri=[new X,new X,new X,new X,new X,new X,new X,new X],Ln=new X,bo=new Ja,jr=new X,Vr=new X,Hr=new X,Ai=new X,Ci=new X,lr=new X,ra=new X,Mo=new X,Eo=new X,cr=new X;function lu(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){cr.fromArray(t,s);const o=r.x*Math.abs(cr.x)+r.y*Math.abs(cr.y)+r.z*Math.abs(cr.z),l=e.dot(cr),u=n.dot(cr),f=i.dot(cr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}const fb=new Ja,sa=new X,cu=new X;class vc{constructor(e=new X,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):fb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);const n=sa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(sa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(cu)),this.expandByPoint(sa.copy(e.center).sub(cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const si=new X,uu=new X,To=new X,Ri=new X,du=new X,Ao=new X,fu=new X;class Cv{constructor(e=new X,n=new X(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=si.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,n),si.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){uu.copy(e).add(n).multiplyScalar(.5),To.copy(n).sub(e).normalize(),Ri.copy(this.origin).sub(uu);const s=e.distanceTo(n)*.5,a=-this.direction.dot(To),o=Ri.dot(this.direction),l=-Ri.dot(To),u=Ri.lengthSq(),f=Math.abs(1-a*a);let p,h,g,v;if(f>0)if(p=a*l-o,h=a*o-l,v=s*f,p>=0)if(h>=-v)if(h<=v){const w=1/f;p*=w,h*=w,g=p*(p+a*h+2*o)+h*(a*p+h+2*l)+u}else h=s,p=Math.max(0,-(a*h+o)),g=-p*p+h*(h+2*l)+u;else h=-s,p=Math.max(0,-(a*h+o)),g=-p*p+h*(h+2*l)+u;else h<=-v?(p=Math.max(0,-(-a*s+o)),h=p>0?-s:Math.min(Math.max(-s,-l),s),g=-p*p+h*(h+2*l)+u):h<=v?(p=0,h=Math.min(Math.max(-s,-l),s),g=h*(h+2*l)+u):(p=Math.max(0,-(a*s+o)),h=p>0?s:Math.min(Math.max(-s,-l),s),g=-p*p+h*(h+2*l)+u);else h=a>0?-s:s,p=Math.max(0,-(a*h+o)),g=-p*p+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(uu).addScaledVector(To,h),g}intersectSphere(e,n){si.subVectors(e.center,this.origin);const i=si.dot(this.direction),r=si.dot(si)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,n,i,r,s){du.subVectors(n,e),Ao.subVectors(i,e),fu.crossVectors(du,Ao);let a=this.direction.dot(fu),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);const l=o*this.direction.dot(Ao.crossVectors(Ri,Ao));if(l<0)return null;const u=o*this.direction.dot(du.cross(Ri));if(u<0||l+u>a)return null;const f=-o*Ri.dot(fu);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,n,i,r,s,a,o,l,u,f,p,h,g,v,w,m){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u,f,p,h,g,v,w,m)}set(e,n,i,r,s,a,o,l,u,f,p,h,g,v,w,m){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=u,d[6]=f,d[10]=p,d[14]=h,d[3]=g,d[7]=v,d[11]=w,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/Gr.setFromMatrixColumn(e,0).length(),s=1/Gr.setFromMatrixColumn(e,1).length(),a=1/Gr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const h=a*f,g=a*p,v=o*f,w=o*p;n[0]=l*f,n[4]=-l*p,n[8]=u,n[1]=g+v*u,n[5]=h-w*u,n[9]=-o*l,n[2]=w-h*u,n[6]=v+g*u,n[10]=a*l}else if(e.order==="YXZ"){const h=l*f,g=l*p,v=u*f,w=u*p;n[0]=h+w*o,n[4]=v*o-g,n[8]=a*u,n[1]=a*p,n[5]=a*f,n[9]=-o,n[2]=g*o-v,n[6]=w+h*o,n[10]=a*l}else if(e.order==="ZXY"){const h=l*f,g=l*p,v=u*f,w=u*p;n[0]=h-w*o,n[4]=-a*p,n[8]=v+g*o,n[1]=g+v*o,n[5]=a*f,n[9]=w-h*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const h=a*f,g=a*p,v=o*f,w=o*p;n[0]=l*f,n[4]=v*u-g,n[8]=h*u+w,n[1]=l*p,n[5]=w*u+h,n[9]=g*u-v,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const h=a*l,g=a*u,v=o*l,w=o*u;n[0]=l*f,n[4]=w-h*p,n[8]=v*p+g,n[1]=p,n[5]=a*f,n[9]=-o*f,n[2]=-u*f,n[6]=g*p+v,n[10]=h-w*p}else if(e.order==="XZY"){const h=a*l,g=a*u,v=o*l,w=o*u;n[0]=l*f,n[4]=-p,n[8]=u*f,n[1]=h*p+w,n[5]=a*f,n[9]=g*p-v,n[2]=v*p-g,n[6]=o*f,n[10]=w*p+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hb,e,pb)}lookAt(e,n,i){const r=this.elements;return un.subVectors(e,n),un.lengthSq()===0&&(un.z=1),un.normalize(),Ni.crossVectors(i,un),Ni.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ni.crossVectors(i,un)),Ni.normalize(),Co.crossVectors(un,Ni),r[0]=Ni.x,r[4]=Co.x,r[8]=un.x,r[1]=Ni.y,r[5]=Co.y,r[9]=un.y,r[2]=Ni.z,r[6]=Co.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],f=i[1],p=i[5],h=i[9],g=i[13],v=i[2],w=i[6],m=i[10],d=i[14],y=i[3],x=i[7],b=i[11],P=i[15],C=r[0],T=r[4],R=r[8],q=r[12],S=r[1],E=r[5],F=r[9],O=r[13],z=r[2],B=r[6],H=r[10],L=r[14],_=r[3],D=r[7],G=r[11],ee=r[15];return s[0]=a*C+o*S+l*z+u*_,s[4]=a*T+o*E+l*B+u*D,s[8]=a*R+o*F+l*H+u*G,s[12]=a*q+o*O+l*L+u*ee,s[1]=f*C+p*S+h*z+g*_,s[5]=f*T+p*E+h*B+g*D,s[9]=f*R+p*F+h*H+g*G,s[13]=f*q+p*O+h*L+g*ee,s[2]=v*C+w*S+m*z+d*_,s[6]=v*T+w*E+m*B+d*D,s[10]=v*R+w*F+m*H+d*G,s[14]=v*q+w*O+m*L+d*ee,s[3]=y*C+x*S+b*z+P*_,s[7]=y*T+x*E+b*B+P*D,s[11]=y*R+x*F+b*H+P*G,s[15]=y*q+x*O+b*L+P*ee,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],f=e[2],p=e[6],h=e[10],g=e[14],v=e[3],w=e[7],m=e[11],d=e[15];return v*(+s*l*p-r*u*p-s*o*h+i*u*h+r*o*g-i*l*g)+w*(+n*l*g-n*u*h+s*a*h-r*a*g+r*u*f-s*l*f)+m*(+n*u*p-n*o*g-s*a*p+i*a*g+s*o*f-i*u*f)+d*(-r*o*f-n*l*p+n*o*h+r*a*p-i*a*h+i*l*f)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],p=e[9],h=e[10],g=e[11],v=e[12],w=e[13],m=e[14],d=e[15],y=p*m*u-w*h*u+w*l*g-o*m*g-p*l*d+o*h*d,x=v*h*u-f*m*u-v*l*g+a*m*g+f*l*d-a*h*d,b=f*w*u-v*p*u+v*o*g-a*w*g-f*o*d+a*p*d,P=v*p*l-f*w*l-v*o*h+a*w*h+f*o*m-a*p*m,C=n*y+i*x+r*b+s*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/C;return e[0]=y*T,e[1]=(w*h*s-p*m*s-w*r*g+i*m*g+p*r*d-i*h*d)*T,e[2]=(o*m*s-w*l*s+w*r*u-i*m*u-o*r*d+i*l*d)*T,e[3]=(p*l*s-o*h*s-p*r*u+i*h*u+o*r*g-i*l*g)*T,e[4]=x*T,e[5]=(f*m*s-v*h*s+v*r*g-n*m*g-f*r*d+n*h*d)*T,e[6]=(v*l*s-a*m*s-v*r*u+n*m*u+a*r*d-n*l*d)*T,e[7]=(a*h*s-f*l*s+f*r*u-n*h*u-a*r*g+n*l*g)*T,e[8]=b*T,e[9]=(v*p*s-f*w*s-v*i*g+n*w*g+f*i*d-n*p*d)*T,e[10]=(a*w*s-v*o*s+v*i*u-n*w*u-a*i*d+n*o*d)*T,e[11]=(f*o*s-a*p*s-f*i*u+n*p*u+a*i*g-n*o*g)*T,e[12]=P*T,e[13]=(f*w*r-v*p*r+v*i*h-n*w*h-f*i*m+n*p*m)*T,e[14]=(v*o*r-a*w*r-v*i*l+n*w*l+a*i*m-n*o*m)*T,e[15]=(a*p*r-f*o*r+f*i*l-n*p*l-a*i*h+n*o*h)*T,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,f=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,f*o+i,f*l-r*a,0,u*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,u=s+s,f=a+a,p=o+o,h=s*u,g=s*f,v=s*p,w=a*f,m=a*p,d=o*p,y=l*u,x=l*f,b=l*p,P=i.x,C=i.y,T=i.z;return r[0]=(1-(w+d))*P,r[1]=(g+b)*P,r[2]=(v-x)*P,r[3]=0,r[4]=(g-b)*C,r[5]=(1-(h+d))*C,r[6]=(m+y)*C,r[7]=0,r[8]=(v+x)*T,r[9]=(m-y)*T,r[10]=(1-(h+w))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=Gr.set(r[0],r[1],r[2]).length();const a=Gr.set(r[4],r[5],r[6]).length(),o=Gr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],kn.copy(this);const u=1/s,f=1/a,p=1/o;return kn.elements[0]*=u,kn.elements[1]*=u,kn.elements[2]*=u,kn.elements[4]*=f,kn.elements[5]*=f,kn.elements[6]*=f,kn.elements[8]*=p,kn.elements[9]*=p,kn.elements[10]*=p,n.setFromRotationMatrix(kn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=gi){const l=this.elements,u=2*s/(n-e),f=2*s/(i-r),p=(n+e)/(n-e),h=(i+r)/(i-r);let g,v;if(o===gi)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Wl)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=gi){const l=this.elements,u=1/(n-e),f=1/(i-r),p=1/(a-s),h=(n+e)*u,g=(i+r)*f;let v,w;if(o===gi)v=(a+s)*p,w=-2*p;else if(o===Wl)v=s*p,w=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=w,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Gr=new X,kn=new pt,hb=new X(0,0,0),pb=new X(1,1,1),Ni=new X,Co=new X,un=new X,Rm=new pt,Nm=new Qa;class ni{constructor(e=0,n=0,i=0,r=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],f=r[9],p=r[2],h=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-en(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Rm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Nm.setFromEuler(this),this.setFromQuaternion(Nm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class Rv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mb=0;const Pm=new X,Wr=new Qa,ai=new pt,Ro=new X,aa=new X,gb=new X,xb=new Qa,Lm=new X(1,0,0),km=new X(0,1,0),Dm=new X(0,0,1),Im={type:"added"},vb={type:"removed"},Xr={type:"childadded",child:null},hu={type:"childremoved",child:null};class Ot extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mb++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new X,n=new ni,i=new Qa,r=new X(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ge}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Wr.setFromAxisAngle(e,n),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,n){return Wr.setFromAxisAngle(e,n),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Lm,e)}rotateY(e){return this.rotateOnAxis(km,e)}rotateZ(e){return this.rotateOnAxis(Dm,e)}translateOnAxis(e,n){return Pm.copy(e).applyQuaternion(this.quaternion),this.position.add(Pm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Lm,e)}translateY(e){return this.translateOnAxis(km,e)}translateZ(e){return this.translateOnAxis(Dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ro.copy(e):Ro.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(aa,Ro,this.up):ai.lookAt(Ro,aa,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),Wr.setFromRotationMatrix(ai),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Im),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(vb),hu.child=e,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Im),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,gb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,xb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),f=a(e.images),p=a(e.shapes),h=a(e.skeletons),g=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){const l=[];for(const u in o){const f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ot.DEFAULT_UP=new X(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new X,oi=new X,pu=new X,li=new X,$r=new X,qr=new X,Um=new X,mu=new X,gu=new X,xu=new X,vu=new at,yu=new at,_u=new at;class Bn{constructor(e=new X,n=new X,i=new X){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Dn.subVectors(e,n),r.cross(Dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Dn.subVectors(r,n),oi.subVectors(i,n),pu.subVectors(e,n);const a=Dn.dot(Dn),o=Dn.dot(oi),l=Dn.dot(pu),u=oi.dot(oi),f=oi.dot(pu),p=a*u-o*o;if(p===0)return s.set(0,0,0),null;const h=1/p,g=(u*l-o*f)*h,v=(a*f-o*l)*h;return s.set(1-g-v,v,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return vu.setScalar(0),yu.setScalar(0),_u.setScalar(0),vu.fromBufferAttribute(e,n),yu.fromBufferAttribute(e,i),_u.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(vu,s.x),a.addScaledVector(yu,s.y),a.addScaledVector(_u,s.z),a}static isFrontFacing(e,n,i,r){return Dn.subVectors(i,n),oi.subVectors(e,n),Dn.cross(oi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Dn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Bn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Bn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;$r.subVectors(r,i),qr.subVectors(s,i),mu.subVectors(e,i);const l=$r.dot(mu),u=qr.dot(mu);if(l<=0&&u<=0)return n.copy(i);gu.subVectors(e,r);const f=$r.dot(gu),p=qr.dot(gu);if(f>=0&&p<=f)return n.copy(r);const h=l*p-f*u;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector($r,a);xu.subVectors(e,s);const g=$r.dot(xu),v=qr.dot(xu);if(v>=0&&g<=v)return n.copy(s);const w=g*u-l*v;if(w<=0&&u>=0&&v<=0)return o=u/(u-v),n.copy(i).addScaledVector(qr,o);const m=f*v-g*p;if(m<=0&&p-f>=0&&g-v>=0)return Um.subVectors(s,r),o=(p-f)/(p-f+(g-v)),n.copy(r).addScaledVector(Um,o);const d=1/(m+w+h);return a=w*d,o=h*d,n.copy(i).addScaledVector($r,a).addScaledVector(qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},No={h:0,s:0,l:0};function Su(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=it.workingColorSpace){return this.r=e,this.g=n,this.b=i,it.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=it.workingColorSpace){if(e=tb(e,1),n=en(n,0,1),i=en(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Su(a,s,e+1/3),this.g=Su(a,s,e),this.b=Su(a,s,e-1/3)}return it.toWorkingColorSpace(this,r),this}setStyle(e,n=$n){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=$n){const i=Nv[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=su(e.r),this.g=su(e.g),this.b=su(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return it.fromWorkingColorSpace(Vt.copy(this),e),Math.round(en(Vt.r*255,0,255))*65536+Math.round(en(Vt.g*255,0,255))*256+Math.round(en(Vt.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.fromWorkingColorSpace(Vt.copy(this),n);const i=Vt.r,r=Vt.g,s=Vt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const f=(o+a)/2;if(o===a)l=0,u=0;else{const p=a-o;switch(u=f<=.5?p/(a+o):p/(2-a-o),a){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,n=it.workingColorSpace){return it.fromWorkingColorSpace(Vt.copy(this),n),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=$n){it.fromWorkingColorSpace(Vt.copy(this),e);const n=Vt.r,i=Vt.g,r=Vt.b;return e!==$n?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+n,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Pi),e.getHSL(No);const i=iu(Pi.h,No.h,n),r=iu(Pi.s,No.s,n),s=iu(Pi.l,No.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new qe;qe.NAMES=Nv;let yb=0;class Hs extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yb++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=ys,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Od,this.blendDst=Fd,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Od&&(i.blendSrc=this.blendSrc),this.blendDst!==Fd&&(i.blendDst=this.blendDst),this.blendEquation!==vr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pv extends Hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=dv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new X,Po=new Qe;class ei{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=bm,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Po.fromBufferAttribute(this,n),Po.applyMatrix3(e),this.setXY(n,Po.x,Po.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.applyMatrix3(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.applyMatrix4(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.applyNormalMatrix(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.transformDirection(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=na(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=na(n,this.array)),n}setX(e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=na(n,this.array)),n}setY(e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=na(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=na(n,this.array)),n}setW(e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Qt(n,this.array),i=Qt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bm&&(e.usage=this.usage),e}}class Lv extends ei{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class kv extends ei{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Tt extends ei{constructor(e,n,i){super(new Float32Array(e),n,i)}}let _b=0;const _n=new pt,wu=new Ot,Yr=new X,dn=new Ja,oa=new Ja,Pt=new X;class Rn extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ev(e)?kv:Lv)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,n,i){return _n.makeTranslation(e,n,i),this.applyMatrix4(_n),this}scale(e,n,i){return _n.makeScale(e,n,i),this.applyMatrix4(_n),this}lookAt(e){return wu.lookAt(e),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Tt(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ja);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(dn.min,oa.min),dn.expandByPoint(Pt),Pt.addVectors(dn.max,oa.max),dn.expandByPoint(Pt)):(dn.expandByPoint(oa.min),dn.expandByPoint(oa.max))}dn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Pt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Pt));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)Pt.fromBufferAttribute(o,u),l&&(Yr.fromBufferAttribute(e,u),Pt.add(Yr)),r=Math.max(r,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ei(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new X,l[R]=new X;const u=new X,f=new X,p=new X,h=new Qe,g=new Qe,v=new Qe,w=new X,m=new X;function d(R,q,S){u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,q),p.fromBufferAttribute(i,S),h.fromBufferAttribute(s,R),g.fromBufferAttribute(s,q),v.fromBufferAttribute(s,S),f.sub(u),p.sub(u),g.sub(h),v.sub(h);const E=1/(g.x*v.y-v.x*g.y);isFinite(E)&&(w.copy(f).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(E),m.copy(p).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(E),o[R].add(w),o[q].add(w),o[S].add(w),l[R].add(m),l[q].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,q=y.length;R<q;++R){const S=y[R],E=S.start,F=S.count;for(let O=E,z=E+F;O<z;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const x=new X,b=new X,P=new X,C=new X;function T(R){P.fromBufferAttribute(r,R),C.copy(P);const q=o[R];x.copy(q),x.sub(P.multiplyScalar(P.dot(q))).normalize(),b.crossVectors(C,q);const E=b.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,E)}for(let R=0,q=y.length;R<q;++R){const S=y[R],E=S.start,F=S.count;for(let O=E,z=E+F;O<z;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ei(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);const r=new X,s=new X,a=new X,o=new X,l=new X,u=new X,f=new X,p=new X;if(e)for(let h=0,g=e.count;h<g;h+=3){const v=e.getX(h+0),w=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,w),a.fromBufferAttribute(n,m),f.subVectors(a,s),p.subVectors(r,s),f.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,w),u.fromBufferAttribute(i,m),o.add(f),l.add(f),u.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let h=0,g=n.count;h<g;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),f.subVectors(a,s),p.subVectors(r,s),f.cross(p),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Pt.fromBufferAttribute(e,n),Pt.normalize(),e.setXYZ(n,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){const u=o.array,f=o.itemSize,p=o.normalized,h=new u.constructor(l.length*f);let g=0,v=0;for(let w=0,m=l.length;w<m;w++){o.isInterleavedBufferAttribute?g=l[w]*o.data.stride+o.offset:g=l[w]*f;for(let d=0;d<f;d++)h[v++]=u[g++]}return new ei(h,f,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Rn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);n.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let f=0,p=u.length;f<p;f++){const h=u[f],g=e(h,i);l.push(g)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let p=0,h=u.length;p<h;p++){const g=u[p];f.push(g.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const s=e.morphAttributes;for(const u in s){const f=[],p=s[u];for(let h=0,g=p.length;h<g;h++)f.push(p[h].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,f=a.length;u<f;u++){const p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Om=new pt,ur=new Cv,Lo=new vc,Fm=new X,ko=new X,Do=new X,Io=new X,bu=new X,Uo=new X,zm=new X,Oo=new X;class Kn extends Ot{constructor(e=new Rn,n=new Pv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Uo.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=o[l],p=s[l];f!==0&&(bu.fromBufferAttribute(p,e),a?Uo.addScaledVector(bu,f):Uo.addScaledVector(bu.sub(n),f))}n.add(Uo)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(s),ur.copy(e.ray).recast(e.near),!(Lo.containsPoint(ur.origin)===!1&&(ur.intersectSphere(Lo,Fm)===null||ur.origin.distanceToSquared(Fm)>(e.far-e.near)**2))&&(Om.copy(s).invert(),ur.copy(e.ray).applyMatrix4(Om),!(i.boundingBox!==null&&ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ur)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,h=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,w=h.length;v<w;v++){const m=h[v],d=a[m.materialIndex],y=Math.max(m.start,g.start),x=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let b=y,P=x;b<P;b+=3){const C=o.getX(b),T=o.getX(b+1),R=o.getX(b+2);r=Fo(this,d,e,i,u,f,p,C,T,R),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const v=Math.max(0,g.start),w=Math.min(o.count,g.start+g.count);for(let m=v,d=w;m<d;m+=3){const y=o.getX(m),x=o.getX(m+1),b=o.getX(m+2);r=Fo(this,a,e,i,u,f,p,y,x,b),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,w=h.length;v<w;v++){const m=h[v],d=a[m.materialIndex],y=Math.max(m.start,g.start),x=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let b=y,P=x;b<P;b+=3){const C=b,T=b+1,R=b+2;r=Fo(this,d,e,i,u,f,p,C,T,R),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const v=Math.max(0,g.start),w=Math.min(l.count,g.start+g.count);for(let m=v,d=w;m<d;m+=3){const y=m,x=m+1,b=m+2;r=Fo(this,a,e,i,u,f,p,y,x,b),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function Sb(t,e,n,i,r,s,a,o){let l;if(e.side===an?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===tr,o),l===null)return null;Oo.copy(o),Oo.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Oo);return u<n.near||u>n.far?null:{distance:u,point:Oo.clone(),object:t}}function Fo(t,e,n,i,r,s,a,o,l,u){t.getVertexPosition(o,ko),t.getVertexPosition(l,Do),t.getVertexPosition(u,Io);const f=Sb(t,e,n,i,ko,Do,Io,zm);if(f){const p=new X;Bn.getBarycoord(zm,ko,Do,Io,p),r&&(f.uv=Bn.getInterpolatedAttribute(r,o,l,u,p,new Qe)),s&&(f.uv1=Bn.getInterpolatedAttribute(s,o,l,u,p,new Qe)),a&&(f.normal=Bn.getInterpolatedAttribute(a,o,l,u,p,new X),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:l,c:u,normal:new X,materialIndex:0};Bn.getNormal(ko,Do,Io,h.normal),f.face=h,f.barycoord=p}return f}class Gs extends Rn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],f=[],p=[];let h=0,g=0;v("z","y","x",-1,-1,i,n,e,a,s,0),v("z","y","x",1,-1,i,n,-e,a,s,1),v("x","z","y",1,1,e,i,n,r,a,2),v("x","z","y",1,-1,e,i,-n,r,a,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(f,3)),this.setAttribute("uv",new Tt(p,2));function v(w,m,d,y,x,b,P,C,T,R,q){const S=b/T,E=P/R,F=b/2,O=P/2,z=C/2,B=T+1,H=R+1;let L=0,_=0;const D=new X;for(let G=0;G<H;G++){const ee=G*E-O;for(let ne=0;ne<B;ne++){const we=ne*S-F;D[w]=we*y,D[m]=ee*x,D[d]=z,u.push(D.x,D.y,D.z),D[w]=0,D[m]=0,D[d]=C>0?1:-1,f.push(D.x,D.y,D.z),p.push(ne/T),p.push(1-G/R),L+=1}}for(let G=0;G<R;G++)for(let ee=0;ee<T;ee++){const ne=h+ee+B*G,we=h+ee+B*(G+1),Z=h+(ee+1)+B*(G+1),ie=h+(ee+1)+B*G;l.push(ne,we,ie),l.push(we,Z,ie),_+=6}o.addGroup(g,_,q),g+=_,h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Is(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Wt(t){const e={};for(let n=0;n<t.length;n++){const i=Is(t[n]);for(const r in i)e[r]=i[r]}return e}function wb(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Dv(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const bb={clone:Is,merge:Wt};var Mb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nr extends Hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mb,this.fragmentShader=Eb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=wb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Iv extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=gi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new X,Bm=new Qe,jm=new Qe;class hn extends Iv{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=bf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(nu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bf*2*Math.atan(Math.tan(nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,n){return this.getViewBounds(e,Bm,jm),n.subVectors(jm,Bm)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(nu*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Kr=-90,Zr=1;class Tb extends Ot{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new hn(Kr,Zr,e,n);r.layers=this.layers,this.add(r);const s=new hn(Kr,Zr,e,n);s.layers=this.layers,this.add(s);const a=new hn(Kr,Zr,e,n);a.layers=this.layers,this.add(a);const o=new hn(Kr,Zr,e,n);o.layers=this.layers,this.add(o);const l=new hn(Kr,Zr,e,n);l.layers=this.layers,this.add(l);const u=new hn(Kr,Zr,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const u of n)this.remove(u);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,f]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const w=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,u),i.texture.generateMipmaps=w,e.setRenderTarget(i,5,r),e.render(n,f),e.setRenderTarget(p,h,g),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Uv extends on{constructor(e,n,i,r,s,a,o,l,u,f){e=e!==void 0?e:[],n=n!==void 0?n:Ps,super(e,n,i,r,s,a,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ab extends Dr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Uv(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:zn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gs(5,5,5),s=new nr({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Zi});s.uniforms.tEquirect.value=n;const a=new Kn(r,s),o=n.minFilter;return n.minFilter===Mr&&(n.minFilter=zn),new Tb(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const Mu=new X,Cb=new X,Rb=new Ge;class gr{constructor(e=new X(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Mu.subVectors(i,n).cross(Cb.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Mu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Rb.getNormalMatrix(e),r=this.coplanarPoint(Mu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const dr=new vc,zo=new X;class Uh{constructor(e=new gr,n=new gr,i=new gr,r=new gr,s=new gr,a=new gr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=gi){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],u=r[4],f=r[5],p=r[6],h=r[7],g=r[8],v=r[9],w=r[10],m=r[11],d=r[12],y=r[13],x=r[14],b=r[15];if(i[0].setComponents(l-s,h-u,m-g,b-d).normalize(),i[1].setComponents(l+s,h+u,m+g,b+d).normalize(),i[2].setComponents(l+a,h+f,m+v,b+y).normalize(),i[3].setComponents(l-a,h-f,m-v,b-y).normalize(),i[4].setComponents(l-o,h-p,m-w,b-x).normalize(),n===gi)i[5].setComponents(l+o,h+p,m+w,b+x).normalize();else if(n===Wl)i[5].setComponents(o,p,w,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){return dr.center.set(0,0,0),dr.radius=.7071067811865476,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(zo.x=r.normal.x>0?e.max.x:e.min.x,zo.y=r.normal.y>0?e.max.y:e.min.y,zo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ov(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Nb(t){const e=new WeakMap;function n(o,l){const u=o.array,f=o.usage,p=u.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,u,f),o.onUploadCallback();let g;if(u instanceof Float32Array)g=t.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?g=t.HALF_FLOAT:g=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=t.SHORT;else if(u instanceof Uint32Array)g=t.UNSIGNED_INT;else if(u instanceof Int32Array)g=t.INT;else if(u instanceof Int8Array)g=t.BYTE;else if(u instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,u){const f=l.array,p=l.updateRanges;if(t.bindBuffer(u,o),p.length===0)t.bufferSubData(u,0,f);else{p.sort((g,v)=>g.start-v.start);let h=0;for(let g=1;g<p.length;g++){const v=p[h],w=p[g];w.start<=v.start+v.count+1?v.count=Math.max(v.count,w.start+w.count-v.start):(++h,p[h]=w)}p.length=h+1;for(let g=0,v=p.length;g<v;g++){const w=p[g];t.bufferSubData(u,w.start*f.BYTES_PER_ELEMENT,f,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}class yc extends Rn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),u=o+1,f=l+1,p=e/o,h=n/l,g=[],v=[],w=[],m=[];for(let d=0;d<f;d++){const y=d*h-a;for(let x=0;x<u;x++){const b=x*p-s;v.push(b,-y,0),w.push(0,0,1),m.push(x/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){const x=y+u*d,b=y+u*(d+1),P=y+1+u*(d+1),C=y+1+u*d;g.push(x,b,C),g.push(b,P,C)}this.setIndex(g),this.setAttribute("position",new Tt(v,3)),this.setAttribute("normal",new Tt(w,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yc(e.width,e.height,e.widthSegments,e.heightSegments)}}var Pb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lb=`#ifdef USE_ALPHAHASH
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
#endif`,kb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Db=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ib=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ub=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ob=`#ifdef USE_AOMAP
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
#endif`,Fb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zb=`#ifdef USE_BATCHING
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
#endif`,Bb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gb=`#ifdef USE_IRIDESCENCE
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
#endif`,Wb=`#ifdef USE_BUMPMAP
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
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,eM=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,tM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nM=`vec3 transformedNormal = objectNormal;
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
#endif`,iM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,aM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oM="gl_FragColor = linearToOutputTexel( gl_FragColor );",lM=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dM=`#ifdef USE_ENVMAP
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
#endif`,fM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hM=`#ifdef USE_ENVMAP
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
#endif`,pM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vM=`#ifdef USE_GRADIENTMAP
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
}`,yM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_M=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wM=`uniform bool receiveShadow;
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
#endif`,bM=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,MM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,EM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CM=`PhysicalMaterial material;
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
#endif`,RM=`struct PhysicalMaterial {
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,NM=`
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
#endif`,PM=`#if defined( RE_IndirectDiffuse )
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
#endif`,LM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,DM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,BM=`#if defined( USE_POINTS_UV )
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
#endif`,jM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,WM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XM=`#ifdef USE_MORPHTARGETS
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
#endif`,$M=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,YM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,KM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,JM=`#ifdef USE_NORMALMAP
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
#endif`,eE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mE=`float getShadowMask() {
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
}`,gE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xE=`#ifdef USE_SKINNING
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
#endif`,vE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yE=`#ifdef USE_SKINNING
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
#endif`,_E=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,SE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ME=`#ifdef USE_TRANSMISSION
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
#endif`,EE=`#ifdef USE_TRANSMISSION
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
#endif`,TE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const NE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PE=`uniform sampler2D t2D;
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
}`,LE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,DE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UE=`#include <common>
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
}`,OE=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,FE=`#define DISTANCE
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
}`,zE=`#define DISTANCE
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
}`,BE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VE=`uniform float scale;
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
}`,HE=`uniform vec3 diffuse;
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
}`,GE=`#include <common>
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
}`,WE=`uniform vec3 diffuse;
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
}`,XE=`#define LAMBERT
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
}`,$E=`#define LAMBERT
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
}`,qE=`#define MATCAP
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
}`,YE=`#define MATCAP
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
}`,KE=`#define NORMAL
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
}`,ZE=`#define NORMAL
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
}`,QE=`#define PHONG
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
}`,JE=`#define PHONG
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
}`,e2=`#define STANDARD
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
}`,t2=`#define STANDARD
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
}`,n2=`#define TOON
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
}`,i2=`#define TOON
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
}`,r2=`uniform float size;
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
}`,s2=`uniform vec3 diffuse;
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
}`,a2=`#include <common>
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
}`,o2=`uniform vec3 color;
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
}`,l2=`uniform float rotation;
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
}`,c2=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Pb,alphahash_pars_fragment:Lb,alphamap_fragment:kb,alphamap_pars_fragment:Db,alphatest_fragment:Ib,alphatest_pars_fragment:Ub,aomap_fragment:Ob,aomap_pars_fragment:Fb,batching_pars_vertex:zb,batching_vertex:Bb,begin_vertex:jb,beginnormal_vertex:Vb,bsdfs:Hb,iridescence_fragment:Gb,bumpmap_pars_fragment:Wb,clipping_planes_fragment:Xb,clipping_planes_pars_fragment:$b,clipping_planes_pars_vertex:qb,clipping_planes_vertex:Yb,color_fragment:Kb,color_pars_fragment:Zb,color_pars_vertex:Qb,color_vertex:Jb,common:eM,cube_uv_reflection_fragment:tM,defaultnormal_vertex:nM,displacementmap_pars_vertex:iM,displacementmap_vertex:rM,emissivemap_fragment:sM,emissivemap_pars_fragment:aM,colorspace_fragment:oM,colorspace_pars_fragment:lM,envmap_fragment:cM,envmap_common_pars_fragment:uM,envmap_pars_fragment:dM,envmap_pars_vertex:fM,envmap_physical_pars_fragment:bM,envmap_vertex:hM,fog_vertex:pM,fog_pars_vertex:mM,fog_fragment:gM,fog_pars_fragment:xM,gradientmap_pars_fragment:vM,lightmap_pars_fragment:yM,lights_lambert_fragment:_M,lights_lambert_pars_fragment:SM,lights_pars_begin:wM,lights_toon_fragment:MM,lights_toon_pars_fragment:EM,lights_phong_fragment:TM,lights_phong_pars_fragment:AM,lights_physical_fragment:CM,lights_physical_pars_fragment:RM,lights_fragment_begin:NM,lights_fragment_maps:PM,lights_fragment_end:LM,logdepthbuf_fragment:kM,logdepthbuf_pars_fragment:DM,logdepthbuf_pars_vertex:IM,logdepthbuf_vertex:UM,map_fragment:OM,map_pars_fragment:FM,map_particle_fragment:zM,map_particle_pars_fragment:BM,metalnessmap_fragment:jM,metalnessmap_pars_fragment:VM,morphinstance_vertex:HM,morphcolor_vertex:GM,morphnormal_vertex:WM,morphtarget_pars_vertex:XM,morphtarget_vertex:$M,normal_fragment_begin:qM,normal_fragment_maps:YM,normal_pars_fragment:KM,normal_pars_vertex:ZM,normal_vertex:QM,normalmap_pars_fragment:JM,clearcoat_normal_fragment_begin:eE,clearcoat_normal_fragment_maps:tE,clearcoat_pars_fragment:nE,iridescence_pars_fragment:iE,opaque_fragment:rE,packing:sE,premultiplied_alpha_fragment:aE,project_vertex:oE,dithering_fragment:lE,dithering_pars_fragment:cE,roughnessmap_fragment:uE,roughnessmap_pars_fragment:dE,shadowmap_pars_fragment:fE,shadowmap_pars_vertex:hE,shadowmap_vertex:pE,shadowmask_pars_fragment:mE,skinbase_vertex:gE,skinning_pars_vertex:xE,skinning_vertex:vE,skinnormal_vertex:yE,specularmap_fragment:_E,specularmap_pars_fragment:SE,tonemapping_fragment:wE,tonemapping_pars_fragment:bE,transmission_fragment:ME,transmission_pars_fragment:EE,uv_pars_fragment:TE,uv_pars_vertex:AE,uv_vertex:CE,worldpos_vertex:RE,background_vert:NE,background_frag:PE,backgroundCube_vert:LE,backgroundCube_frag:kE,cube_vert:DE,cube_frag:IE,depth_vert:UE,depth_frag:OE,distanceRGBA_vert:FE,distanceRGBA_frag:zE,equirect_vert:BE,equirect_frag:jE,linedashed_vert:VE,linedashed_frag:HE,meshbasic_vert:GE,meshbasic_frag:WE,meshlambert_vert:XE,meshlambert_frag:$E,meshmatcap_vert:qE,meshmatcap_frag:YE,meshnormal_vert:KE,meshnormal_frag:ZE,meshphong_vert:QE,meshphong_frag:JE,meshphysical_vert:e2,meshphysical_frag:t2,meshtoon_vert:n2,meshtoon_frag:i2,points_vert:r2,points_frag:s2,shadow_vert:a2,shadow_frag:o2,sprite_vert:l2,sprite_frag:c2},pe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},qn={basic:{uniforms:Wt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Wt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Wt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Wt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Wt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Wt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Wt([pe.points,pe.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Wt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Wt([pe.common,pe.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Wt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Wt([pe.sprite,pe.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Wt([pe.common,pe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Wt([pe.lights,pe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};qn.physical={uniforms:Wt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Bo={r:0,b:0,g:0},fr=new ni,u2=new pt;function d2(t,e,n,i,r,s,a){const o=new qe(0);let l=s===!0?0:1,u,f,p=null,h=0,g=null;function v(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?n:e).get(x)),x}function w(y){let x=!1;const b=v(y);b===null?d(o,l):b&&b.isColor&&(d(b,1),x=!0);const P=t.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(y,x){const b=v(x);b&&(b.isCubeTexture||b.mapping===gc)?(f===void 0&&(f=new Kn(new Gs(1,1,1),new nr({name:"BackgroundCubeMaterial",uniforms:Is(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),fr.copy(x.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),f.material.uniforms.envMap.value=b,f.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(u2.makeRotationFromEuler(fr)),f.material.toneMapped=it.getTransfer(b.colorSpace)!==dt,(p!==b||h!==b.version||g!==t.toneMapping)&&(f.material.needsUpdate=!0,p=b,h=b.version,g=t.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(u===void 0&&(u=new Kn(new yc(2,2),new nr({name:"BackgroundMaterial",uniforms:Is(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=b,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=it.getTransfer(b.colorSpace)!==dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),u.material.uniforms.uvTransform.value.copy(b.matrix),(p!==b||h!==b.version||g!==t.toneMapping)&&(u.material.needsUpdate=!0,p=b,h=b.version,g=t.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function d(y,x){y.getRGB(Bo,Dv(t)),i.buffers.color.setClear(Bo.r,Bo.g,Bo.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:w,addToRenderList:m}}function f2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(S,E,F,O,z){let B=!1;const H=p(O,F,E);s!==H&&(s=H,u(s.object)),B=g(S,O,F,z),B&&v(S,O,F,z),z!==null&&e.update(z,t.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(S,E,F,O),z!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return t.createVertexArray()}function u(S){return t.bindVertexArray(S)}function f(S){return t.deleteVertexArray(S)}function p(S,E,F){const O=F.wireframe===!0;let z=i[S.id];z===void 0&&(z={},i[S.id]=z);let B=z[E.id];B===void 0&&(B={},z[E.id]=B);let H=B[O];return H===void 0&&(H=h(l()),B[O]=H),H}function h(S){const E=[],F=[],O=[];for(let z=0;z<n;z++)E[z]=0,F[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:F,attributeDivisors:O,object:S,attributes:{},index:null}}function g(S,E,F,O){const z=s.attributes,B=E.attributes;let H=0;const L=F.getAttributes();for(const _ in L)if(L[_].location>=0){const G=z[_];let ee=B[_];if(ee===void 0&&(_==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),_==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor)),G===void 0||G.attribute!==ee||ee&&G.data!==ee.data)return!0;H++}return s.attributesNum!==H||s.index!==O}function v(S,E,F,O){const z={},B=E.attributes;let H=0;const L=F.getAttributes();for(const _ in L)if(L[_].location>=0){let G=B[_];G===void 0&&(_==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),_==="instanceColor"&&S.instanceColor&&(G=S.instanceColor));const ee={};ee.attribute=G,G&&G.data&&(ee.data=G.data),z[_]=ee,H++}s.attributes=z,s.attributesNum=H,s.index=O}function w(){const S=s.newAttributes;for(let E=0,F=S.length;E<F;E++)S[E]=0}function m(S){d(S,0)}function d(S,E){const F=s.newAttributes,O=s.enabledAttributes,z=s.attributeDivisors;F[S]=1,O[S]===0&&(t.enableVertexAttribArray(S),O[S]=1),z[S]!==E&&(t.vertexAttribDivisor(S,E),z[S]=E)}function y(){const S=s.newAttributes,E=s.enabledAttributes;for(let F=0,O=E.length;F<O;F++)E[F]!==S[F]&&(t.disableVertexAttribArray(F),E[F]=0)}function x(S,E,F,O,z,B,H){H===!0?t.vertexAttribIPointer(S,E,F,z,B):t.vertexAttribPointer(S,E,F,O,z,B)}function b(S,E,F,O){w();const z=O.attributes,B=F.getAttributes(),H=E.defaultAttributeValues;for(const L in B){const _=B[L];if(_.location>=0){let D=z[L];if(D===void 0&&(L==="instanceMatrix"&&S.instanceMatrix&&(D=S.instanceMatrix),L==="instanceColor"&&S.instanceColor&&(D=S.instanceColor)),D!==void 0){const G=D.normalized,ee=D.itemSize,ne=e.get(D);if(ne===void 0)continue;const we=ne.buffer,Z=ne.type,ie=ne.bytesPerElement,ue=Z===t.INT||Z===t.UNSIGNED_INT||D.gpuType===Rh;if(D.isInterleavedBufferAttribute){const de=D.data,Le=de.stride,ae=D.offset;if(de.isInstancedInterleavedBuffer){for(let Oe=0;Oe<_.locationSize;Oe++)d(_.location+Oe,de.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Oe=0;Oe<_.locationSize;Oe++)m(_.location+Oe);t.bindBuffer(t.ARRAY_BUFFER,we);for(let Oe=0;Oe<_.locationSize;Oe++)x(_.location+Oe,ee/_.locationSize,Z,G,Le*ie,(ae+ee/_.locationSize*Oe)*ie,ue)}else{if(D.isInstancedBufferAttribute){for(let de=0;de<_.locationSize;de++)d(_.location+de,D.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let de=0;de<_.locationSize;de++)m(_.location+de);t.bindBuffer(t.ARRAY_BUFFER,we);for(let de=0;de<_.locationSize;de++)x(_.location+de,ee/_.locationSize,Z,G,ee*ie,ee/_.locationSize*de*ie,ue)}}else if(H!==void 0){const G=H[L];if(G!==void 0)switch(G.length){case 2:t.vertexAttrib2fv(_.location,G);break;case 3:t.vertexAttrib3fv(_.location,G);break;case 4:t.vertexAttrib4fv(_.location,G);break;default:t.vertexAttrib1fv(_.location,G)}}}}y()}function P(){R();for(const S in i){const E=i[S];for(const F in E){const O=E[F];for(const z in O)f(O[z].object),delete O[z];delete E[F]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;const E=i[S.id];for(const F in E){const O=E[F];for(const z in O)f(O[z].object),delete O[z];delete E[F]}delete i[S.id]}function T(S){for(const E in i){const F=i[E];if(F[S.id]===void 0)continue;const O=F[S.id];for(const z in O)f(O[z].object),delete O[z];delete F[S.id]}}function R(){q(),a=!0,s!==r&&(s=r,u(s.object))}function q(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:q,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:w,enableAttribute:m,disableUnusedAttributes:y}}function h2(t,e,n){let i;function r(u){i=u}function s(u,f){t.drawArrays(i,u,f),n.update(f,i,1)}function a(u,f,p){p!==0&&(t.drawArraysInstanced(i,u,f,p),n.update(f,i,p))}function o(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,p);let g=0;for(let v=0;v<p;v++)g+=f[v];n.update(g,i,1)}function l(u,f,p,h){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let v=0;v<u.length;v++)a(u[v],f[v],h[v]);else{g.multiDrawArraysInstancedWEBGL(i,u,0,f,0,h,0,p);let v=0;for(let w=0;w<p;w++)v+=f[w];for(let w=0;w<h.length;w++)n.update(v,i,h[w])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function p2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==jn&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===Ka&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==bi&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==mi&&!R)}function l(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=l(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const p=n.logarithmicDepthBuffer===!0,h=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(h===!0){const T=e.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),b=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,C=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reverseDepthBuffer:h,maxTextures:g,maxVertexTextures:v,maxTextureSize:w,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:P,maxSamples:C}}function m2(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new gr,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const g=p.length!==0||h||i!==0||r;return r=h,i=p.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){n=f(p,h,0)},this.setState=function(p,h,g){const v=p.clippingPlanes,w=p.clipIntersection,m=p.clipShadows,d=t.get(p);if(!r||v===null||v.length===0||s&&!m)s?f(null):u();else{const y=s?0:i,x=y*4;let b=d.clippingState||null;l.value=b,b=f(v,h,x,g);for(let P=0;P!==x;++P)b[P]=n[P];d.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=y}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,h,g,v){const w=p!==null?p.length:0;let m=null;if(w!==0){if(m=l.value,v!==!0||m===null){const d=g+w*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,b=g;x!==w;++x,b+=4)a.copy(p[x]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,m}}function g2(t){let e=new WeakMap;function n(a,o){return o===Xd?a.mapping=Ps:o===$d&&(a.mapping=Ls),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Xd||o===$d)if(e.has(a)){const l=e.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const u=new Ab(l.height);return u.fromEquirectangularTexture(t,a),e.set(a,u),a.addEventListener("dispose",r),n(u.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Fv extends Iv{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const fs=4,Vm=[.125,.215,.35,.446,.526,.582],yr=20,Eu=new Fv,Hm=new qe;let Tu=null,Au=0,Cu=0,Ru=!1;const xr=(1+Math.sqrt(5))/2,Qr=1/xr,Gm=[new X(-xr,Qr,0),new X(xr,Qr,0),new X(-Qr,0,xr),new X(Qr,0,xr),new X(0,xr,-Qr),new X(0,xr,Qr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class Wm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Tu=this._renderer.getRenderTarget(),Au=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tu,Au,Cu),this._renderer.xr.enabled=Ru,e.scissorTest=!1,jo(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ps||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tu=this._renderer.getRenderTarget(),Au=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Ka,format:jn,colorSpace:ar,depthBuffer:!1},r=Xm(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xm(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x2(s)),this._blurMaterial=v2(s,e,n)}return r}_compileMaterial(e){const n=new Kn(this._lodPlanes[0],e);this._renderer.compile(n,Eu)}_sceneToCubeUV(e,n,i,r){const o=new hn(90,1,n,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,h=f.toneMapping;f.getClearColor(Hm),f.toneMapping=Qi,f.autoClear=!1;const g=new Pv({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),v=new Kn(new Gs,g);let w=!1;const m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,w=!0):(g.color.copy(Hm),w=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(u[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,u[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,u[d]));const x=this._cubeSize;jo(r,y*x,d>2?x:0,x,x),f.setRenderTarget(r),w&&f.render(v,o),f.render(e,o)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=h,f.autoClear=p,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Ps||e.mapping===Ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$m());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Kn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;jo(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Eu)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Gm[(r-s-1)%Gm.length];this._blur(e,s-1,s,a,o)}n.autoClear=i}_blur(e,n,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){const l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,p=new Kn(this._lodPlanes[r],u),h=u.uniforms,g=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*yr-1),w=s/v,m=isFinite(s)?1+Math.floor(f*w):yr;m>yr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yr}`);const d=[];let y=0;for(let T=0;T<yr;++T){const R=T/w,q=Math.exp(-R*R/2);d.push(q),T===0?y+=q:T<m&&(y+=2*q)}for(let T=0;T<d.length;T++)d[T]=d[T]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:x}=this;h.dTheta.value=v,h.mipInt.value=x-i;const b=this._sizeLods[r],P=3*b*(r>x-fs?r-x+fs:0),C=4*(this._cubeSize-b);jo(n,P,C,3*b,2*b),l.setRenderTarget(n),l.render(p,Eu)}}function x2(t){const e=[],n=[],i=[];let r=t;const s=t-fs+1+Vm.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);n.push(o);let l=1/o;a>t-fs?l=Vm[a-t+fs-1]:a===0&&(l=0),i.push(l);const u=1/(o-2),f=-u,p=1+u,h=[f,f,p,f,p,p,f,f,p,p,f,p],g=6,v=6,w=3,m=2,d=1,y=new Float32Array(w*v*g),x=new Float32Array(m*v*g),b=new Float32Array(d*v*g);for(let C=0;C<g;C++){const T=C%3*2/3-1,R=C>2?0:-1,q=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(q,w*v*C),x.set(h,m*v*C);const S=[C,C,C,C,C,C];b.set(S,d*v*C)}const P=new Rn;P.setAttribute("position",new ei(y,w)),P.setAttribute("uv",new ei(x,m)),P.setAttribute("faceIndex",new ei(b,d)),e.push(P),r>fs&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Xm(t,e,n){const i=new Dr(t,e,n);return i.texture.mapping=gc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jo(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function v2(t,e,n){const i=new Float32Array(yr),r=new X(0,1,0);return new nr({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function $m(){return new nr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function qm(){return new nr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Oh(){return`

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
	`}function y2(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){const l=o.mapping,u=l===Xd||l===$d,f=l===Ps||l===Ls;if(u||f){let p=e.get(o);const h=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return n===null&&(n=new Wm(t)),p=u?n.fromEquirectangular(o,p):n.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{const g=o.image;return u&&g&&g.height>0||f&&g&&r(g)?(n===null&&(n=new Wm(t)),p=u?n.fromEquirectangular(o):n.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",s),p.texture):null}}}return o}function r(o){let l=0;const u=6;for(let f=0;f<u;f++)o[f]!==void 0&&l++;return l===u}function s(o){const l=o.target;l.removeEventListener("dispose",s);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function _2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&pl("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function S2(t,e,n,i){const r={},s=new WeakMap;function a(p){const h=p.target;h.index!==null&&e.remove(h.index);for(const v in h.attributes)e.remove(h.attributes[v]);for(const v in h.morphAttributes){const w=h.morphAttributes[v];for(let m=0,d=w.length;m<d;m++)e.remove(w[m])}h.removeEventListener("dispose",a),delete r[h.id];const g=s.get(h);g&&(e.remove(g),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function o(p,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,n.memory.geometries++),h}function l(p){const h=p.attributes;for(const v in h)e.update(h[v],t.ARRAY_BUFFER);const g=p.morphAttributes;for(const v in g){const w=g[v];for(let m=0,d=w.length;m<d;m++)e.update(w[m],t.ARRAY_BUFFER)}}function u(p){const h=[],g=p.index,v=p.attributes.position;let w=0;if(g!==null){const y=g.array;w=g.version;for(let x=0,b=y.length;x<b;x+=3){const P=y[x+0],C=y[x+1],T=y[x+2];h.push(P,C,C,T,T,P)}}else if(v!==void 0){const y=v.array;w=v.version;for(let x=0,b=y.length/3-1;x<b;x+=3){const P=x+0,C=x+1,T=x+2;h.push(P,C,C,T,T,P)}}else return;const m=new(Ev(h)?kv:Lv)(h,1);m.version=w;const d=s.get(p);d&&e.remove(d),s.set(p,m)}function f(p){const h=s.get(p);if(h){const g=p.index;g!==null&&h.version<g.version&&u(p)}else u(p);return s.get(p)}return{get:o,update:l,getWireframeAttribute:f}}function w2(t,e,n){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,g){t.drawElements(i,g,s,h*a),n.update(g,i,1)}function u(h,g,v){v!==0&&(t.drawElementsInstanced(i,g,s,h*a,v),n.update(g,i,v))}function f(h,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,h,0,v);let m=0;for(let d=0;d<v;d++)m+=g[d];n.update(m,i,1)}function p(h,g,v,w){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)u(h[d]/a,g[d],w[d]);else{m.multiDrawElementsInstancedWEBGL(i,g,0,s,h,0,w,0,v);let d=0;for(let y=0;y<v;y++)d+=g[y];for(let y=0;y<w.length;y++)n.update(d,i,w[y])}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function b2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function M2(t,e,n){const i=new WeakMap,r=new at;function s(a,o,l){const u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0;let h=i.get(o);if(h===void 0||h.count!==p){let S=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var g=S;h!==void 0&&h.texture.dispose();const v=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let b=0;v===!0&&(b=1),w===!0&&(b=2),m===!0&&(b=3);let P=o.attributes.position.count*b,C=1;P>e.maxTextureSize&&(C=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const T=new Float32Array(P*C*4*p),R=new Av(T,P,C,p);R.type=mi,R.needsUpdate=!0;const q=b*4;for(let E=0;E<p;E++){const F=d[E],O=y[E],z=x[E],B=P*C*4*E;for(let H=0;H<F.count;H++){const L=H*q;v===!0&&(r.fromBufferAttribute(F,H),T[B+L+0]=r.x,T[B+L+1]=r.y,T[B+L+2]=r.z,T[B+L+3]=0),w===!0&&(r.fromBufferAttribute(O,H),T[B+L+4]=r.x,T[B+L+5]=r.y,T[B+L+6]=r.z,T[B+L+7]=0),m===!0&&(r.fromBufferAttribute(z,H),T[B+L+8]=r.x,T[B+L+9]=r.y,T[B+L+10]=r.z,T[B+L+11]=z.itemSize===4?r.w:1)}}h={count:p,texture:R,size:new Qe(P,C)},i.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let v=0;for(let m=0;m<u.length;m++)v+=u[m];const w=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",w),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function E2(t,e,n,i){let r=new WeakMap;function s(l){const u=i.render.frame,f=l.geometry,p=e.get(l,f);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return p}function a(){r=new WeakMap}function o(l){const u=l.target;u.removeEventListener("dispose",o),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:s,dispose:a}}class zv extends on{constructor(e,n,i,r,s,a,o,l,u,f=_s){if(f!==_s&&f!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===_s&&(i=kr),i===void 0&&f===Ds&&(i=ks),super(null,r,s,a,o,l,f,i,u),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Bv=new on,Ym=new zv(1,1),jv=new Av,Vv=new db,Hv=new Uv,Km=[],Zm=[],Qm=new Float32Array(16),Jm=new Float32Array(9),eg=new Float32Array(4);function Ws(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Km[r];if(s===void 0&&(s=new Float32Array(r),Km[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Rt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Nt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function _c(t,e){let n=Zm[e];n===void 0&&(n=new Int32Array(e),Zm[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function T2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function A2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Rt(n,e))return;t.uniform2fv(this.addr,e),Nt(n,e)}}function C2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Rt(n,e))return;t.uniform3fv(this.addr,e),Nt(n,e)}}function R2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Rt(n,e))return;t.uniform4fv(this.addr,e),Nt(n,e)}}function N2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Rt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Nt(n,e)}else{if(Rt(n,i))return;eg.set(i),t.uniformMatrix2fv(this.addr,!1,eg),Nt(n,i)}}function P2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Rt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Nt(n,e)}else{if(Rt(n,i))return;Jm.set(i),t.uniformMatrix3fv(this.addr,!1,Jm),Nt(n,i)}}function L2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Rt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Nt(n,e)}else{if(Rt(n,i))return;Qm.set(i),t.uniformMatrix4fv(this.addr,!1,Qm),Nt(n,i)}}function k2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function D2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Rt(n,e))return;t.uniform2iv(this.addr,e),Nt(n,e)}}function I2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Rt(n,e))return;t.uniform3iv(this.addr,e),Nt(n,e)}}function U2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Rt(n,e))return;t.uniform4iv(this.addr,e),Nt(n,e)}}function O2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function F2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Rt(n,e))return;t.uniform2uiv(this.addr,e),Nt(n,e)}}function z2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Rt(n,e))return;t.uniform3uiv(this.addr,e),Nt(n,e)}}function B2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Rt(n,e))return;t.uniform4uiv(this.addr,e),Nt(n,e)}}function j2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(Ym.compareFunction=Mv,s=Ym):s=Bv,n.setTexture2D(e||s,r)}function V2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Vv,r)}function H2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Hv,r)}function G2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||jv,r)}function W2(t){switch(t){case 5126:return T2;case 35664:return A2;case 35665:return C2;case 35666:return R2;case 35674:return N2;case 35675:return P2;case 35676:return L2;case 5124:case 35670:return k2;case 35667:case 35671:return D2;case 35668:case 35672:return I2;case 35669:case 35673:return U2;case 5125:return O2;case 36294:return F2;case 36295:return z2;case 36296:return B2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return V2;case 35680:case 36300:case 36308:case 36293:return H2;case 36289:case 36303:case 36311:case 36292:return G2}}function X2(t,e){t.uniform1fv(this.addr,e)}function $2(t,e){const n=Ws(e,this.size,2);t.uniform2fv(this.addr,n)}function q2(t,e){const n=Ws(e,this.size,3);t.uniform3fv(this.addr,n)}function Y2(t,e){const n=Ws(e,this.size,4);t.uniform4fv(this.addr,n)}function K2(t,e){const n=Ws(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Z2(t,e){const n=Ws(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Q2(t,e){const n=Ws(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function J2(t,e){t.uniform1iv(this.addr,e)}function eT(t,e){t.uniform2iv(this.addr,e)}function tT(t,e){t.uniform3iv(this.addr,e)}function nT(t,e){t.uniform4iv(this.addr,e)}function iT(t,e){t.uniform1uiv(this.addr,e)}function rT(t,e){t.uniform2uiv(this.addr,e)}function sT(t,e){t.uniform3uiv(this.addr,e)}function aT(t,e){t.uniform4uiv(this.addr,e)}function oT(t,e,n){const i=this.cache,r=e.length,s=_c(n,r);Rt(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||Bv,s[a])}function lT(t,e,n){const i=this.cache,r=e.length,s=_c(n,r);Rt(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Vv,s[a])}function cT(t,e,n){const i=this.cache,r=e.length,s=_c(n,r);Rt(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||Hv,s[a])}function uT(t,e,n){const i=this.cache,r=e.length,s=_c(n,r);Rt(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||jv,s[a])}function dT(t){switch(t){case 5126:return X2;case 35664:return $2;case 35665:return q2;case 35666:return Y2;case 35674:return K2;case 35675:return Z2;case 35676:return Q2;case 5124:case 35670:return J2;case 35667:case 35671:return eT;case 35668:case 35672:return tT;case 35669:case 35673:return nT;case 5125:return iT;case 36294:return rT;case 36295:return sT;case 36296:return aT;case 35678:case 36198:case 36298:case 36306:case 35682:return oT;case 35679:case 36299:case 36307:return lT;case 35680:case 36300:case 36308:case 36293:return cT;case 36289:case 36303:case 36311:case 36292:return uT}}class fT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=W2(n.type)}}class hT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=dT(n.type)}}class pT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Nu=/(\w+)(\])?(\[|\.)?/g;function tg(t,e){t.seq.push(e),t.map[e.id]=e}function mT(t,e,n){const i=t.name,r=i.length;for(Nu.lastIndex=0;;){const s=Nu.exec(i),a=Nu.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){tg(n,u===void 0?new fT(o,t,e):new hT(o,t,e));break}else{let p=n.map[o];p===void 0&&(p=new pT(o),tg(n,p)),n=p}}}class ml{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);mT(s,a,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function ng(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const gT=37297;let xT=0;function vT(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function yT(t){const e=it.getPrimaries(it.workingColorSpace),n=it.getPrimaries(t);let i;switch(e===n?i="":e===Gl&&n===Hl?i="LinearDisplayP3ToLinearSRGB":e===Hl&&n===Gl&&(i="LinearSRGBToLinearDisplayP3"),t){case ar:case xc:return[i,"LinearTransferOETF"];case $n:case Ih:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function ig(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+vT(t.getShaderSource(e),a)}else return r}function _T(t,e){const n=yT(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function ST(t,e){let n;switch(e){case Ow:n="Linear";break;case Fw:n="Reinhard";break;case zw:n="Cineon";break;case Bw:n="ACESFilmic";break;case Vw:n="AgX";break;case Hw:n="Neutral";break;case jw:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Vo=new X;function wT(){it.getLuminanceCoefficients(Vo);const t=Vo.x.toFixed(4),e=Vo.y.toFixed(4),n=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function MT(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function ET(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function ma(t){return t!==""}function rg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const TT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mf(t){return t.replace(TT,CT)}const AT=new Map;function CT(t,e){let n=He[e];if(n===void 0){const i=AT.get(e);if(i!==void 0)n=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Mf(n)}const RT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ag(t){return t.replace(RT,NT)}function NT(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function og(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function PT(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===uv?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===gw?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function LT(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ps:case Ls:e="ENVMAP_TYPE_CUBE";break;case gc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kT(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ls:e="ENVMAP_MODE_REFRACTION";break}return e}function DT(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case dv:e="ENVMAP_BLENDING_MULTIPLY";break;case Iw:e="ENVMAP_BLENDING_MIX";break;case Uw:e="ENVMAP_BLENDING_ADD";break}return e}function IT(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function UT(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=PT(n),u=LT(n),f=kT(n),p=DT(n),h=IT(n),g=bT(n),v=MT(s),w=r.createProgram();let m,d,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(ma).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(ma).join(`
`),d.length>0&&(d+=`
`)):(m=[og(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),d=[og(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Qi?"#define TONE_MAPPING":"",n.toneMapping!==Qi?He.tonemapping_pars_fragment:"",n.toneMapping!==Qi?ST("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,_T("linearToOutputTexel",n.outputColorSpace),wT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ma).join(`
`)),a=Mf(a),a=rg(a,n),a=sg(a,n),o=Mf(o),o=rg(o,n),o=sg(o,n),a=ag(a),o=ag(o),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",n.glslVersion===Mm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=y+m+a,b=y+d+o,P=ng(r,r.VERTEX_SHADER,x),C=ng(r,r.FRAGMENT_SHADER,b);r.attachShader(w,P),r.attachShader(w,C),n.index0AttributeName!==void 0?r.bindAttribLocation(w,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(w,0,"position"),r.linkProgram(w);function T(E){if(t.debug.checkShaderErrors){const F=r.getProgramInfoLog(w).trim(),O=r.getShaderInfoLog(P).trim(),z=r.getShaderInfoLog(C).trim();let B=!0,H=!0;if(r.getProgramParameter(w,r.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,w,P,C);else{const L=ig(r,P,"vertex"),_=ig(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(w,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+L+`
`+_)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||z==="")&&(H=!1);H&&(E.diagnostics={runnable:B,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:z,prefix:d}})}r.deleteShader(P),r.deleteShader(C),R=new ml(r,w),q=ET(r,w)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let q;this.getAttributes=function(){return q===void 0&&T(this),q};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(w,gT)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(w),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xT++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=P,this.fragmentShader=C,this}let OT=0;class FT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new zT(e),n.set(e,i)),i}}class zT{constructor(e){this.id=OT++,this.code=e,this.usedTimes=0}}function BT(t,e,n,i,r,s,a){const o=new Rv,l=new FT,u=new Set,f=[],p=r.logarithmicDepthBuffer,h=r.reverseDepthBuffer,g=r.vertexTextures;let v=r.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return u.add(S),S===0?"uv":`uv${S}`}function d(S,E,F,O,z){const B=O.fog,H=z.geometry,L=S.isMeshStandardMaterial?O.environment:null,_=(S.isMeshStandardMaterial?n:e).get(S.envMap||L),D=_&&_.mapping===gc?_.image.height:null,G=w[S.type];S.precision!==null&&(v=r.getMaxPrecision(S.precision),v!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",v,"instead."));const ee=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ne=ee!==void 0?ee.length:0;let we=0;H.morphAttributes.position!==void 0&&(we=1),H.morphAttributes.normal!==void 0&&(we=2),H.morphAttributes.color!==void 0&&(we=3);let Z,ie,ue,de;if(G){const Zt=qn[G];Z=Zt.vertexShader,ie=Zt.fragmentShader}else Z=S.vertexShader,ie=S.fragmentShader,l.update(S),ue=l.getVertexShaderID(S),de=l.getFragmentShaderID(S);const Le=t.getRenderTarget(),ae=z.isInstancedMesh===!0,Oe=z.isBatchedMesh===!0,Ve=!!S.map,De=!!S.matcap,I=!!_,Te=!!S.aoMap,be=!!S.lightMap,ke=!!S.bumpMap,Me=!!S.normalMap,We=!!S.displacementMap,Re=!!S.emissiveMap,N=!!S.metalnessMap,M=!!S.roughnessMap,U=S.anisotropy>0,k=S.clearcoat>0,Y=S.dispersion>0,K=S.iridescence>0,se=S.sheen>0,oe=S.transmission>0,he=U&&!!S.anisotropyMap,Be=k&&!!S.clearcoatMap,le=k&&!!S.clearcoatNormalMap,ge=k&&!!S.clearcoatRoughnessMap,Ie=K&&!!S.iridescenceMap,ze=K&&!!S.iridescenceThicknessMap,Ee=se&&!!S.sheenColorMap,Ye=se&&!!S.sheenRoughnessMap,je=!!S.specularMap,ot=!!S.specularColorMap,j=!!S.specularIntensityMap,ye=oe&&!!S.transmissionMap,te=oe&&!!S.thicknessMap,re=!!S.gradientMap,xe=!!S.alphaMap,_e=S.alphaTest>0,Ke=!!S.alphaHash,wt=!!S.extensions;let Kt=Qi;S.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(Kt=t.toneMapping);const Je={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:Z,fragmentShader:ie,defines:S.defines,customVertexShaderID:ue,customFragmentShaderID:de,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:v,batching:Oe,batchingColor:Oe&&z._colorsTexture!==null,instancing:ae,instancingColor:ae&&z.instanceColor!==null,instancingMorph:ae&&z.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Le===null?t.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:ar,alphaToCoverage:!!S.alphaToCoverage,map:Ve,matcap:De,envMap:I,envMapMode:I&&_.mapping,envMapCubeUVHeight:D,aoMap:Te,lightMap:be,bumpMap:ke,normalMap:Me,displacementMap:g&&We,emissiveMap:Re,normalMapObjectSpace:Me&&S.normalMapType===$w,normalMapTangentSpace:Me&&S.normalMapType===bv,metalnessMap:N,roughnessMap:M,anisotropy:U,anisotropyMap:he,clearcoat:k,clearcoatMap:Be,clearcoatNormalMap:le,clearcoatRoughnessMap:ge,dispersion:Y,iridescence:K,iridescenceMap:Ie,iridescenceThicknessMap:ze,sheen:se,sheenColorMap:Ee,sheenRoughnessMap:Ye,specularMap:je,specularColorMap:ot,specularIntensityMap:j,transmission:oe,transmissionMap:ye,thicknessMap:te,gradientMap:re,opaque:S.transparent===!1&&S.blending===ys&&S.alphaToCoverage===!1,alphaMap:xe,alphaTest:_e,alphaHash:Ke,combine:S.combine,mapUv:Ve&&m(S.map.channel),aoMapUv:Te&&m(S.aoMap.channel),lightMapUv:be&&m(S.lightMap.channel),bumpMapUv:ke&&m(S.bumpMap.channel),normalMapUv:Me&&m(S.normalMap.channel),displacementMapUv:We&&m(S.displacementMap.channel),emissiveMapUv:Re&&m(S.emissiveMap.channel),metalnessMapUv:N&&m(S.metalnessMap.channel),roughnessMapUv:M&&m(S.roughnessMap.channel),anisotropyMapUv:he&&m(S.anisotropyMap.channel),clearcoatMapUv:Be&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&m(S.sheenRoughnessMap.channel),specularMapUv:je&&m(S.specularMap.channel),specularColorMapUv:ot&&m(S.specularColorMap.channel),specularIntensityMapUv:j&&m(S.specularIntensityMap.channel),transmissionMapUv:ye&&m(S.transmissionMap.channel),thicknessMapUv:te&&m(S.thicknessMap.channel),alphaMapUv:xe&&m(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Me||U),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(Ve||xe),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:h,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:we,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&F.length>0,shadowMapType:t.shadowMap.type,toneMapping:Kt,decodeVideoTexture:Ve&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===fi,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:wt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&S.extensions.multiDraw===!0||Oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Je.vertexUv1s=u.has(1),Je.vertexUv2s=u.has(2),Je.vertexUv3s=u.has(3),u.clear(),Je}function y(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const F in S.defines)E.push(F),E.push(S.defines[F]);return S.isRawShaderMaterial===!1&&(x(E,S),b(E,S),E.push(t.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function x(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function b(S,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.alphaToCoverage&&o.enable(20),S.push(o.mask)}function P(S){const E=w[S.type];let F;if(E){const O=qn[E];F=bb.clone(O.uniforms)}else F=S.uniforms;return F}function C(S,E){let F;for(let O=0,z=f.length;O<z;O++){const B=f[O];if(B.cacheKey===E){F=B,++F.usedTimes;break}}return F===void 0&&(F=new UT(t,E,S,s),f.push(F)),F}function T(S){if(--S.usedTimes===0){const E=f.indexOf(S);f[E]=f[f.length-1],f.pop(),S.destroy()}}function R(S){l.remove(S)}function q(){l.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:P,acquireProgram:C,releaseProgram:T,releaseShaderCache:R,programs:f,dispose:q}}function jT(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function VT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function lg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function cg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(p,h,g,v,w,m){let d=t[e];return d===void 0?(d={id:p.id,object:p,geometry:h,material:g,groupOrder:v,renderOrder:p.renderOrder,z:w,group:m},t[e]=d):(d.id=p.id,d.object=p,d.geometry=h,d.material=g,d.groupOrder=v,d.renderOrder=p.renderOrder,d.z=w,d.group=m),e++,d}function o(p,h,g,v,w,m){const d=a(p,h,g,v,w,m);g.transmission>0?i.push(d):g.transparent===!0?r.push(d):n.push(d)}function l(p,h,g,v,w,m){const d=a(p,h,g,v,w,m);g.transmission>0?i.unshift(d):g.transparent===!0?r.unshift(d):n.unshift(d)}function u(p,h){n.length>1&&n.sort(p||VT),i.length>1&&i.sort(h||lg),r.length>1&&r.sort(h||lg)}function f(){for(let p=e,h=t.length;p<h;p++){const g=t[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:f,sort:u}}function HT(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new cg,t.set(i,[a])):r>=s.length?(a=new cg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function GT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new X,color:new qe};break;case"SpotLight":n={position:new X,direction:new X,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=n,n}}}function WT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let XT=0;function $T(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function qT(t){const e=new GT,n=WT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new X);const r=new X,s=new pt,a=new pt;function o(u){let f=0,p=0,h=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let g=0,v=0,w=0,m=0,d=0,y=0,x=0,b=0,P=0,C=0,T=0;u.sort($T);for(let q=0,S=u.length;q<S;q++){const E=u[q],F=E.color,O=E.intensity,z=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=F.r*O,p+=F.g*O,h+=F.b*O;else if(E.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(E.sh.coefficients[H],O);T++}else if(E.isDirectionalLight){const H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const L=E.shadow,_=n.get(E);_.shadowIntensity=L.intensity,_.shadowBias=L.bias,_.shadowNormalBias=L.normalBias,_.shadowRadius=L.radius,_.shadowMapSize=L.mapSize,i.directionalShadow[g]=_,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=E.shadow.matrix,y++}i.directional[g]=H,g++}else if(E.isSpotLight){const H=e.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(F).multiplyScalar(O),H.distance=z,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,i.spot[w]=H;const L=E.shadow;if(E.map&&(i.spotLightMap[P]=E.map,P++,L.updateMatrices(E),E.castShadow&&C++),i.spotLightMatrix[w]=L.matrix,E.castShadow){const _=n.get(E);_.shadowIntensity=L.intensity,_.shadowBias=L.bias,_.shadowNormalBias=L.normalBias,_.shadowRadius=L.radius,_.shadowMapSize=L.mapSize,i.spotShadow[w]=_,i.spotShadowMap[w]=B,b++}w++}else if(E.isRectAreaLight){const H=e.get(E);H.color.copy(F).multiplyScalar(O),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=H,m++}else if(E.isPointLight){const H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){const L=E.shadow,_=n.get(E);_.shadowIntensity=L.intensity,_.shadowBias=L.bias,_.shadowNormalBias=L.normalBias,_.shadowRadius=L.radius,_.shadowMapSize=L.mapSize,_.shadowCameraNear=L.camera.near,_.shadowCameraFar=L.camera.far,i.pointShadow[v]=_,i.pointShadowMap[v]=B,i.pointShadowMatrix[v]=E.shadow.matrix,x++}i.point[v]=H,v++}else if(E.isHemisphereLight){const H=e.get(E);H.skyColor.copy(E.color).multiplyScalar(O),H.groundColor.copy(E.groundColor).multiplyScalar(O),i.hemi[d]=H,d++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=h;const R=i.hash;(R.directionalLength!==g||R.pointLength!==v||R.spotLength!==w||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==b||R.numSpotMaps!==P||R.numLightProbes!==T)&&(i.directional.length=g,i.spot.length=w,i.rectArea.length=m,i.point.length=v,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=b+P-C,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,R.directionalLength=g,R.pointLength=v,R.spotLength=w,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=b,R.numSpotMaps=P,R.numLightProbes=T,i.version=XT++)}function l(u,f){let p=0,h=0,g=0,v=0,w=0;const m=f.matrixWorldInverse;for(let d=0,y=u.length;d<y;d++){const x=u[d];if(x.isDirectionalLight){const b=i.directional[p];b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),p++}else if(x.isSpotLight){const b=i.spot[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),g++}else if(x.isRectAreaLight){const b=i.rectArea[v];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){const b=i.point[h];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){const b=i.hemi[w];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),w++}}}return{setup:o,setupView:l,state:i}}function ug(t){const e=new qT(t),n=[],i=[];function r(f){u.camera=f,n.length=0,i.length=0}function s(f){n.push(f)}function a(f){i.push(f)}function o(){e.setup(n)}function l(f){e.setupView(n,f)}const u={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function YT(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new ug(t),e.set(r,[o])):s>=a.length?(o=new ug(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}class KT extends Hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ww,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ZT extends Hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const QT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JT=`uniform sampler2D shadow_pass;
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
}`;function eA(t,e,n){let i=new Uh;const r=new Qe,s=new Qe,a=new at,o=new KT({depthPacking:Xw}),l=new ZT,u={},f=n.maxTextureSize,p={[tr]:an,[an]:tr,[fi]:fi},h=new nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:QT,fragmentShader:JT}),g=h.clone();g.defines.HORIZONTAL_PASS=1;const v=new Rn;v.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Kn(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uv;let d=this.type;this.render=function(C,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const q=t.getRenderTarget(),S=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),F=t.state;F.setBlending(Zi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=d!==ci&&this.type===ci,z=d===ci&&this.type!==ci;for(let B=0,H=C.length;B<H;B++){const L=C[B],_=L.shadow;if(_===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;r.copy(_.mapSize);const D=_.getFrameExtents();if(r.multiply(D),s.copy(_.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/D.x),r.x=s.x*D.x,_.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/D.y),r.y=s.y*D.y,_.mapSize.y=s.y)),_.map===null||O===!0||z===!0){const ee=this.type!==ci?{minFilter:En,magFilter:En}:{};_.map!==null&&_.map.dispose(),_.map=new Dr(r.x,r.y,ee),_.map.texture.name=L.name+".shadowMap",_.camera.updateProjectionMatrix()}t.setRenderTarget(_.map),t.clear();const G=_.getViewportCount();for(let ee=0;ee<G;ee++){const ne=_.getViewport(ee);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),F.viewport(a),_.updateMatrices(L,ee),i=_.getFrustum(),b(T,R,_.camera,L,this.type)}_.isPointLightShadow!==!0&&this.type===ci&&y(_,R),_.needsUpdate=!1}d=this.type,m.needsUpdate=!1,t.setRenderTarget(q,S,E)};function y(C,T){const R=e.update(w);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Dr(r.x,r.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(T,null,R,h,w,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value=C.mapSize,g.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(T,null,R,g,w,null)}function x(C,T,R,q){let S=null;const E=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)S=E;else if(S=R.isPointLight===!0?l:o,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const F=S.uuid,O=T.uuid;let z=u[F];z===void 0&&(z={},u[F]=z);let B=z[O];B===void 0&&(B=S.clone(),z[O]=B,T.addEventListener("dispose",P)),S=B}if(S.visible=T.visible,S.wireframe=T.wireframe,q===ci?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:p[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=t.properties.get(S);F.light=R}return S}function b(C,T,R,q,S){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===ci)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);const O=e.update(C),z=C.material;if(Array.isArray(z)){const B=O.groups;for(let H=0,L=B.length;H<L;H++){const _=B[H],D=z[_.materialIndex];if(D&&D.visible){const G=x(C,D,q,S);C.onBeforeShadow(t,C,T,R,O,G,_),t.renderBufferDirect(R,null,O,G,C,_),C.onAfterShadow(t,C,T,R,O,G,_)}}}else if(z.visible){const B=x(C,z,q,S);C.onBeforeShadow(t,C,T,R,O,B,null),t.renderBufferDirect(R,null,O,B,C,null),C.onAfterShadow(t,C,T,R,O,B,null)}}const F=C.children;for(let O=0,z=F.length;O<z;O++)b(F[O],T,R,q,S)}function P(C){C.target.removeEventListener("dispose",P);for(const R in u){const q=u[R],S=C.target.uuid;S in q&&(q[S].dispose(),delete q[S])}}}const tA={[zd]:Bd,[jd]:Gd,[Vd]:Wd,[Ns]:Hd,[Bd]:zd,[Gd]:jd,[Wd]:Vd,[Hd]:Ns};function nA(t){function e(){let j=!1;const ye=new at;let te=null;const re=new at(0,0,0,0);return{setMask:function(xe){te!==xe&&!j&&(t.colorMask(xe,xe,xe,xe),te=xe)},setLocked:function(xe){j=xe},setClear:function(xe,_e,Ke,wt,Kt){Kt===!0&&(xe*=wt,_e*=wt,Ke*=wt),ye.set(xe,_e,Ke,wt),re.equals(ye)===!1&&(t.clearColor(xe,_e,Ke,wt),re.copy(ye))},reset:function(){j=!1,te=null,re.set(-1,0,0,0)}}}function n(){let j=!1,ye=!1,te=null,re=null,xe=null;return{setReversed:function(_e){ye=_e},setTest:function(_e){_e?ue(t.DEPTH_TEST):de(t.DEPTH_TEST)},setMask:function(_e){te!==_e&&!j&&(t.depthMask(_e),te=_e)},setFunc:function(_e){if(ye&&(_e=tA[_e]),re!==_e){switch(_e){case zd:t.depthFunc(t.NEVER);break;case Bd:t.depthFunc(t.ALWAYS);break;case jd:t.depthFunc(t.LESS);break;case Ns:t.depthFunc(t.LEQUAL);break;case Vd:t.depthFunc(t.EQUAL);break;case Hd:t.depthFunc(t.GEQUAL);break;case Gd:t.depthFunc(t.GREATER);break;case Wd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}re=_e}},setLocked:function(_e){j=_e},setClear:function(_e){xe!==_e&&(t.clearDepth(_e),xe=_e)},reset:function(){j=!1,te=null,re=null,xe=null}}}function i(){let j=!1,ye=null,te=null,re=null,xe=null,_e=null,Ke=null,wt=null,Kt=null;return{setTest:function(Je){j||(Je?ue(t.STENCIL_TEST):de(t.STENCIL_TEST))},setMask:function(Je){ye!==Je&&!j&&(t.stencilMask(Je),ye=Je)},setFunc:function(Je,Zt,ii){(te!==Je||re!==Zt||xe!==ii)&&(t.stencilFunc(Je,Zt,ii),te=Je,re=Zt,xe=ii)},setOp:function(Je,Zt,ii){(_e!==Je||Ke!==Zt||wt!==ii)&&(t.stencilOp(Je,Zt,ii),_e=Je,Ke=Zt,wt=ii)},setLocked:function(Je){j=Je},setClear:function(Je){Kt!==Je&&(t.clearStencil(Je),Kt=Je)},reset:function(){j=!1,ye=null,te=null,re=null,xe=null,_e=null,Ke=null,wt=null,Kt=null}}}const r=new e,s=new n,a=new i,o=new WeakMap,l=new WeakMap;let u={},f={},p=new WeakMap,h=[],g=null,v=!1,w=null,m=null,d=null,y=null,x=null,b=null,P=null,C=new qe(0,0,0),T=0,R=!1,q=null,S=null,E=null,F=null,O=null;const z=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,H=0;const L=t.getParameter(t.VERSION);L.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=H>=1):L.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=H>=2);let _=null,D={};const G=t.getParameter(t.SCISSOR_BOX),ee=t.getParameter(t.VIEWPORT),ne=new at().fromArray(G),we=new at().fromArray(ee);function Z(j,ye,te,re){const xe=new Uint8Array(4),_e=t.createTexture();t.bindTexture(j,_e),t.texParameteri(j,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(j,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ke=0;Ke<te;Ke++)j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY?t.texImage3D(ye,0,t.RGBA,1,1,re,0,t.RGBA,t.UNSIGNED_BYTE,xe):t.texImage2D(ye+Ke,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,xe);return _e}const ie={};ie[t.TEXTURE_2D]=Z(t.TEXTURE_2D,t.TEXTURE_2D,1),ie[t.TEXTURE_CUBE_MAP]=Z(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[t.TEXTURE_2D_ARRAY]=Z(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ie[t.TEXTURE_3D]=Z(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ue(t.DEPTH_TEST),s.setFunc(Ns),be(!1),ke(vm),ue(t.CULL_FACE),I(Zi);function ue(j){u[j]!==!0&&(t.enable(j),u[j]=!0)}function de(j){u[j]!==!1&&(t.disable(j),u[j]=!1)}function Le(j,ye){return f[j]!==ye?(t.bindFramebuffer(j,ye),f[j]=ye,j===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=ye),j===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=ye),!0):!1}function ae(j,ye){let te=h,re=!1;if(j){te=p.get(ye),te===void 0&&(te=[],p.set(ye,te));const xe=j.textures;if(te.length!==xe.length||te[0]!==t.COLOR_ATTACHMENT0){for(let _e=0,Ke=xe.length;_e<Ke;_e++)te[_e]=t.COLOR_ATTACHMENT0+_e;te.length=xe.length,re=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,re=!0);re&&t.drawBuffers(te)}function Oe(j){return g!==j?(t.useProgram(j),g=j,!0):!1}const Ve={[vr]:t.FUNC_ADD,[vw]:t.FUNC_SUBTRACT,[yw]:t.FUNC_REVERSE_SUBTRACT};Ve[_w]=t.MIN,Ve[Sw]=t.MAX;const De={[ww]:t.ZERO,[bw]:t.ONE,[Mw]:t.SRC_COLOR,[Od]:t.SRC_ALPHA,[Nw]:t.SRC_ALPHA_SATURATE,[Cw]:t.DST_COLOR,[Tw]:t.DST_ALPHA,[Ew]:t.ONE_MINUS_SRC_COLOR,[Fd]:t.ONE_MINUS_SRC_ALPHA,[Rw]:t.ONE_MINUS_DST_COLOR,[Aw]:t.ONE_MINUS_DST_ALPHA,[Pw]:t.CONSTANT_COLOR,[Lw]:t.ONE_MINUS_CONSTANT_COLOR,[kw]:t.CONSTANT_ALPHA,[Dw]:t.ONE_MINUS_CONSTANT_ALPHA};function I(j,ye,te,re,xe,_e,Ke,wt,Kt,Je){if(j===Zi){v===!0&&(de(t.BLEND),v=!1);return}if(v===!1&&(ue(t.BLEND),v=!0),j!==xw){if(j!==w||Je!==R){if((m!==vr||x!==vr)&&(t.blendEquation(t.FUNC_ADD),m=vr,x=vr),Je)switch(j){case ys:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ym:t.blendFunc(t.ONE,t.ONE);break;case _m:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Sm:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case ys:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ym:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case _m:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Sm:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}d=null,y=null,b=null,P=null,C.set(0,0,0),T=0,w=j,R=Je}return}xe=xe||ye,_e=_e||te,Ke=Ke||re,(ye!==m||xe!==x)&&(t.blendEquationSeparate(Ve[ye],Ve[xe]),m=ye,x=xe),(te!==d||re!==y||_e!==b||Ke!==P)&&(t.blendFuncSeparate(De[te],De[re],De[_e],De[Ke]),d=te,y=re,b=_e,P=Ke),(wt.equals(C)===!1||Kt!==T)&&(t.blendColor(wt.r,wt.g,wt.b,Kt),C.copy(wt),T=Kt),w=j,R=!1}function Te(j,ye){j.side===fi?de(t.CULL_FACE):ue(t.CULL_FACE);let te=j.side===an;ye&&(te=!te),be(te),j.blending===ys&&j.transparent===!1?I(Zi):I(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),s.setFunc(j.depthFunc),s.setTest(j.depthTest),s.setMask(j.depthWrite),r.setMask(j.colorWrite);const re=j.stencilWrite;a.setTest(re),re&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),We(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?ue(t.SAMPLE_ALPHA_TO_COVERAGE):de(t.SAMPLE_ALPHA_TO_COVERAGE)}function be(j){q!==j&&(j?t.frontFace(t.CW):t.frontFace(t.CCW),q=j)}function ke(j){j!==pw?(ue(t.CULL_FACE),j!==S&&(j===vm?t.cullFace(t.BACK):j===mw?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):de(t.CULL_FACE),S=j}function Me(j){j!==E&&(B&&t.lineWidth(j),E=j)}function We(j,ye,te){j?(ue(t.POLYGON_OFFSET_FILL),(F!==ye||O!==te)&&(t.polygonOffset(ye,te),F=ye,O=te)):de(t.POLYGON_OFFSET_FILL)}function Re(j){j?ue(t.SCISSOR_TEST):de(t.SCISSOR_TEST)}function N(j){j===void 0&&(j=t.TEXTURE0+z-1),_!==j&&(t.activeTexture(j),_=j)}function M(j,ye,te){te===void 0&&(_===null?te=t.TEXTURE0+z-1:te=_);let re=D[te];re===void 0&&(re={type:void 0,texture:void 0},D[te]=re),(re.type!==j||re.texture!==ye)&&(_!==te&&(t.activeTexture(te),_=te),t.bindTexture(j,ye||ie[j]),re.type=j,re.texture=ye)}function U(){const j=D[_];j!==void 0&&j.type!==void 0&&(t.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function k(){try{t.compressedTexImage2D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Y(){try{t.compressedTexImage3D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function K(){try{t.texSubImage2D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function se(){try{t.texSubImage3D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function oe(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function he(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Be(){try{t.texStorage2D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function le(){try{t.texStorage3D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ge(){try{t.texImage2D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ie(){try{t.texImage3D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ze(j){ne.equals(j)===!1&&(t.scissor(j.x,j.y,j.z,j.w),ne.copy(j))}function Ee(j){we.equals(j)===!1&&(t.viewport(j.x,j.y,j.z,j.w),we.copy(j))}function Ye(j,ye){let te=l.get(ye);te===void 0&&(te=new WeakMap,l.set(ye,te));let re=te.get(j);re===void 0&&(re=t.getUniformBlockIndex(ye,j.name),te.set(j,re))}function je(j,ye){const re=l.get(ye).get(j);o.get(ye)!==re&&(t.uniformBlockBinding(ye,re,j.__bindingPointIndex),o.set(ye,re))}function ot(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},_=null,D={},f={},p=new WeakMap,h=[],g=null,v=!1,w=null,m=null,d=null,y=null,x=null,b=null,P=null,C=new qe(0,0,0),T=0,R=!1,q=null,S=null,E=null,F=null,O=null,ne.set(0,0,t.canvas.width,t.canvas.height),we.set(0,0,t.canvas.width,t.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:ue,disable:de,bindFramebuffer:Le,drawBuffers:ae,useProgram:Oe,setBlending:I,setMaterial:Te,setFlipSided:be,setCullFace:ke,setLineWidth:Me,setPolygonOffset:We,setScissorTest:Re,activeTexture:N,bindTexture:M,unbindTexture:U,compressedTexImage2D:k,compressedTexImage3D:Y,texImage2D:ge,texImage3D:Ie,updateUBOMapping:Ye,uniformBlockBinding:je,texStorage2D:Be,texStorage3D:le,texSubImage2D:K,texSubImage3D:se,compressedTexSubImage2D:oe,compressedTexSubImage3D:he,scissor:ze,viewport:Ee,reset:ot}}function dg(t,e,n,i){const r=iA(i);switch(n){case gv:return t*e;case vv:return t*e;case yv:return t*e*2;case _v:return t*e/r.components*r.byteLength;case Lh:return t*e/r.components*r.byteLength;case Sv:return t*e*2/r.components*r.byteLength;case kh:return t*e*2/r.components*r.byteLength;case xv:return t*e*3/r.components*r.byteLength;case jn:return t*e*4/r.components*r.byteLength;case Dh:return t*e*4/r.components*r.byteLength;case cl:case ul:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case dl:case fl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Zd:case Jd:return Math.max(t,16)*Math.max(e,8)/4;case Kd:case Qd:return Math.max(t,8)*Math.max(e,8)/2;case ef:case tf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case nf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case rf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case sf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case af:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case of:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case lf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case cf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case uf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case df:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case ff:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case hf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case pf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case mf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case gf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case xf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case hl:case vf:case yf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case wv:case _f:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Sf:case wf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function iA(t){switch(t){case bi:case hv:return{byteLength:1,components:1};case Ha:case pv:case Ka:return{byteLength:2,components:1};case Nh:case Ph:return{byteLength:2,components:4};case kr:case Rh:case mi:return{byteLength:4,components:1};case mv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function rA(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Qe,f=new WeakMap;let p;const h=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,M){return g?new OffscreenCanvas(N,M):Xl("canvas")}function w(N,M,U){let k=1;const Y=Re(N);if((Y.width>U||Y.height>U)&&(k=U/Math.max(Y.width,Y.height)),k<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const K=Math.floor(k*Y.width),se=Math.floor(k*Y.height);p===void 0&&(p=v(K,se));const oe=M?v(K,se):p;return oe.width=K,oe.height=se,oe.getContext("2d").drawImage(N,0,0,K,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+K+"x"+se+")."),oe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),N;return N}function m(N){return N.generateMipmaps&&N.minFilter!==En&&N.minFilter!==zn}function d(N){t.generateMipmap(N)}function y(N,M,U,k,Y=!1){if(N!==null){if(t[N]!==void 0)return t[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let K=M;if(M===t.RED&&(U===t.FLOAT&&(K=t.R32F),U===t.HALF_FLOAT&&(K=t.R16F),U===t.UNSIGNED_BYTE&&(K=t.R8)),M===t.RED_INTEGER&&(U===t.UNSIGNED_BYTE&&(K=t.R8UI),U===t.UNSIGNED_SHORT&&(K=t.R16UI),U===t.UNSIGNED_INT&&(K=t.R32UI),U===t.BYTE&&(K=t.R8I),U===t.SHORT&&(K=t.R16I),U===t.INT&&(K=t.R32I)),M===t.RG&&(U===t.FLOAT&&(K=t.RG32F),U===t.HALF_FLOAT&&(K=t.RG16F),U===t.UNSIGNED_BYTE&&(K=t.RG8)),M===t.RG_INTEGER&&(U===t.UNSIGNED_BYTE&&(K=t.RG8UI),U===t.UNSIGNED_SHORT&&(K=t.RG16UI),U===t.UNSIGNED_INT&&(K=t.RG32UI),U===t.BYTE&&(K=t.RG8I),U===t.SHORT&&(K=t.RG16I),U===t.INT&&(K=t.RG32I)),M===t.RGB_INTEGER&&(U===t.UNSIGNED_BYTE&&(K=t.RGB8UI),U===t.UNSIGNED_SHORT&&(K=t.RGB16UI),U===t.UNSIGNED_INT&&(K=t.RGB32UI),U===t.BYTE&&(K=t.RGB8I),U===t.SHORT&&(K=t.RGB16I),U===t.INT&&(K=t.RGB32I)),M===t.RGBA_INTEGER&&(U===t.UNSIGNED_BYTE&&(K=t.RGBA8UI),U===t.UNSIGNED_SHORT&&(K=t.RGBA16UI),U===t.UNSIGNED_INT&&(K=t.RGBA32UI),U===t.BYTE&&(K=t.RGBA8I),U===t.SHORT&&(K=t.RGBA16I),U===t.INT&&(K=t.RGBA32I)),M===t.RGB&&U===t.UNSIGNED_INT_5_9_9_9_REV&&(K=t.RGB9_E5),M===t.RGBA){const se=Y?Vl:it.getTransfer(k);U===t.FLOAT&&(K=t.RGBA32F),U===t.HALF_FLOAT&&(K=t.RGBA16F),U===t.UNSIGNED_BYTE&&(K=se===dt?t.SRGB8_ALPHA8:t.RGBA8),U===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),U===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(N,M){let U;return N?M===null||M===kr||M===ks?U=t.DEPTH24_STENCIL8:M===mi?U=t.DEPTH32F_STENCIL8:M===Ha&&(U=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===kr||M===ks?U=t.DEPTH_COMPONENT24:M===mi?U=t.DEPTH_COMPONENT32F:M===Ha&&(U=t.DEPTH_COMPONENT16),U}function b(N,M){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==En&&N.minFilter!==zn?Math.log2(Math.max(M.width,M.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?M.mipmaps.length:1}function P(N){const M=N.target;M.removeEventListener("dispose",P),T(M),M.isVideoTexture&&f.delete(M)}function C(N){const M=N.target;M.removeEventListener("dispose",C),q(M)}function T(N){const M=i.get(N);if(M.__webglInit===void 0)return;const U=N.source,k=h.get(U);if(k){const Y=k[M.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&R(N),Object.keys(k).length===0&&h.delete(U)}i.remove(N)}function R(N){const M=i.get(N);t.deleteTexture(M.__webglTexture);const U=N.source,k=h.get(U);delete k[M.__cacheKey],a.memory.textures--}function q(N){const M=i.get(N);if(N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(M.__webglFramebuffer[k]))for(let Y=0;Y<M.__webglFramebuffer[k].length;Y++)t.deleteFramebuffer(M.__webglFramebuffer[k][Y]);else t.deleteFramebuffer(M.__webglFramebuffer[k]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[k])}else{if(Array.isArray(M.__webglFramebuffer))for(let k=0;k<M.__webglFramebuffer.length;k++)t.deleteFramebuffer(M.__webglFramebuffer[k]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let k=0;k<M.__webglColorRenderbuffer.length;k++)M.__webglColorRenderbuffer[k]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[k]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const U=N.textures;for(let k=0,Y=U.length;k<Y;k++){const K=i.get(U[k]);K.__webglTexture&&(t.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(U[k])}i.remove(N)}let S=0;function E(){S=0}function F(){const N=S;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),S+=1,N}function O(N){const M=[];return M.push(N.wrapS),M.push(N.wrapT),M.push(N.wrapR||0),M.push(N.magFilter),M.push(N.minFilter),M.push(N.anisotropy),M.push(N.internalFormat),M.push(N.format),M.push(N.type),M.push(N.generateMipmaps),M.push(N.premultiplyAlpha),M.push(N.flipY),M.push(N.unpackAlignment),M.push(N.colorSpace),M.join()}function z(N,M){const U=i.get(N);if(N.isVideoTexture&&Me(N),N.isRenderTargetTexture===!1&&N.version>0&&U.__version!==N.version){const k=N.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{we(U,N,M);return}}n.bindTexture(t.TEXTURE_2D,U.__webglTexture,t.TEXTURE0+M)}function B(N,M){const U=i.get(N);if(N.version>0&&U.__version!==N.version){we(U,N,M);return}n.bindTexture(t.TEXTURE_2D_ARRAY,U.__webglTexture,t.TEXTURE0+M)}function H(N,M){const U=i.get(N);if(N.version>0&&U.__version!==N.version){we(U,N,M);return}n.bindTexture(t.TEXTURE_3D,U.__webglTexture,t.TEXTURE0+M)}function L(N,M){const U=i.get(N);if(N.version>0&&U.__version!==N.version){Z(U,N,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,U.__webglTexture,t.TEXTURE0+M)}const _={[qd]:t.REPEAT,[br]:t.CLAMP_TO_EDGE,[Yd]:t.MIRRORED_REPEAT},D={[En]:t.NEAREST,[Gw]:t.NEAREST_MIPMAP_NEAREST,[wo]:t.NEAREST_MIPMAP_LINEAR,[zn]:t.LINEAR,[tu]:t.LINEAR_MIPMAP_NEAREST,[Mr]:t.LINEAR_MIPMAP_LINEAR},G={[qw]:t.NEVER,[eb]:t.ALWAYS,[Yw]:t.LESS,[Mv]:t.LEQUAL,[Kw]:t.EQUAL,[Jw]:t.GEQUAL,[Zw]:t.GREATER,[Qw]:t.NOTEQUAL};function ee(N,M){if(M.type===mi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===zn||M.magFilter===tu||M.magFilter===wo||M.magFilter===Mr||M.minFilter===zn||M.minFilter===tu||M.minFilter===wo||M.minFilter===Mr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(N,t.TEXTURE_WRAP_S,_[M.wrapS]),t.texParameteri(N,t.TEXTURE_WRAP_T,_[M.wrapT]),(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)&&t.texParameteri(N,t.TEXTURE_WRAP_R,_[M.wrapR]),t.texParameteri(N,t.TEXTURE_MAG_FILTER,D[M.magFilter]),t.texParameteri(N,t.TEXTURE_MIN_FILTER,D[M.minFilter]),M.compareFunction&&(t.texParameteri(N,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(N,t.TEXTURE_COMPARE_FUNC,G[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===En||M.minFilter!==wo&&M.minFilter!==Mr||M.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");t.texParameterf(N,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ne(N,M){let U=!1;N.__webglInit===void 0&&(N.__webglInit=!0,M.addEventListener("dispose",P));const k=M.source;let Y=h.get(k);Y===void 0&&(Y={},h.set(k,Y));const K=O(M);if(K!==N.__cacheKey){Y[K]===void 0&&(Y[K]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Y[K].usedTimes++;const se=Y[N.__cacheKey];se!==void 0&&(Y[N.__cacheKey].usedTimes--,se.usedTimes===0&&R(M)),N.__cacheKey=K,N.__webglTexture=Y[K].texture}return U}function we(N,M,U){let k=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(k=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(k=t.TEXTURE_3D);const Y=ne(N,M),K=M.source;n.bindTexture(k,N.__webglTexture,t.TEXTURE0+U);const se=i.get(K);if(K.version!==se.__version||Y===!0){n.activeTexture(t.TEXTURE0+U);const oe=it.getPrimaries(it.workingColorSpace),he=M.colorSpace===Oi?null:it.getPrimaries(M.colorSpace),Be=M.colorSpace===Oi||oe===he?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let le=w(M.image,!1,r.maxTextureSize);le=We(M,le);const ge=s.convert(M.format,M.colorSpace),Ie=s.convert(M.type);let ze=y(M.internalFormat,ge,Ie,M.colorSpace,M.isVideoTexture);ee(k,M);let Ee;const Ye=M.mipmaps,je=M.isVideoTexture!==!0,ot=se.__version===void 0||Y===!0,j=K.dataReady,ye=b(M,le);if(M.isDepthTexture)ze=x(M.format===Ds,M.type),ot&&(je?n.texStorage2D(t.TEXTURE_2D,1,ze,le.width,le.height):n.texImage2D(t.TEXTURE_2D,0,ze,le.width,le.height,0,ge,Ie,null));else if(M.isDataTexture)if(Ye.length>0){je&&ot&&n.texStorage2D(t.TEXTURE_2D,ye,ze,Ye[0].width,Ye[0].height);for(let te=0,re=Ye.length;te<re;te++)Ee=Ye[te],je?j&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,Ee.width,Ee.height,ge,Ie,Ee.data):n.texImage2D(t.TEXTURE_2D,te,ze,Ee.width,Ee.height,0,ge,Ie,Ee.data);M.generateMipmaps=!1}else je?(ot&&n.texStorage2D(t.TEXTURE_2D,ye,ze,le.width,le.height),j&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,le.width,le.height,ge,Ie,le.data)):n.texImage2D(t.TEXTURE_2D,0,ze,le.width,le.height,0,ge,Ie,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){je&&ot&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ye,ze,Ye[0].width,Ye[0].height,le.depth);for(let te=0,re=Ye.length;te<re;te++)if(Ee=Ye[te],M.format!==jn)if(ge!==null)if(je){if(j)if(M.layerUpdates.size>0){const xe=dg(Ee.width,Ee.height,M.format,M.type);for(const _e of M.layerUpdates){const Ke=Ee.data.subarray(_e*xe/Ee.data.BYTES_PER_ELEMENT,(_e+1)*xe/Ee.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,_e,Ee.width,Ee.height,1,ge,Ke,0,0)}M.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,Ee.width,Ee.height,le.depth,ge,Ee.data,0,0)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,te,ze,Ee.width,Ee.height,le.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?j&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,Ee.width,Ee.height,le.depth,ge,Ie,Ee.data):n.texImage3D(t.TEXTURE_2D_ARRAY,te,ze,Ee.width,Ee.height,le.depth,0,ge,Ie,Ee.data)}else{je&&ot&&n.texStorage2D(t.TEXTURE_2D,ye,ze,Ye[0].width,Ye[0].height);for(let te=0,re=Ye.length;te<re;te++)Ee=Ye[te],M.format!==jn?ge!==null?je?j&&n.compressedTexSubImage2D(t.TEXTURE_2D,te,0,0,Ee.width,Ee.height,ge,Ee.data):n.compressedTexImage2D(t.TEXTURE_2D,te,ze,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?j&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,Ee.width,Ee.height,ge,Ie,Ee.data):n.texImage2D(t.TEXTURE_2D,te,ze,Ee.width,Ee.height,0,ge,Ie,Ee.data)}else if(M.isDataArrayTexture)if(je){if(ot&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ye,ze,le.width,le.height,le.depth),j)if(M.layerUpdates.size>0){const te=dg(le.width,le.height,M.format,M.type);for(const re of M.layerUpdates){const xe=le.data.subarray(re*te/le.data.BYTES_PER_ELEMENT,(re+1)*te/le.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,re,le.width,le.height,1,ge,Ie,xe)}M.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ge,Ie,le.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ze,le.width,le.height,le.depth,0,ge,Ie,le.data);else if(M.isData3DTexture)je?(ot&&n.texStorage3D(t.TEXTURE_3D,ye,ze,le.width,le.height,le.depth),j&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ge,Ie,le.data)):n.texImage3D(t.TEXTURE_3D,0,ze,le.width,le.height,le.depth,0,ge,Ie,le.data);else if(M.isFramebufferTexture){if(ot)if(je)n.texStorage2D(t.TEXTURE_2D,ye,ze,le.width,le.height);else{let te=le.width,re=le.height;for(let xe=0;xe<ye;xe++)n.texImage2D(t.TEXTURE_2D,xe,ze,te,re,0,ge,Ie,null),te>>=1,re>>=1}}else if(Ye.length>0){if(je&&ot){const te=Re(Ye[0]);n.texStorage2D(t.TEXTURE_2D,ye,ze,te.width,te.height)}for(let te=0,re=Ye.length;te<re;te++)Ee=Ye[te],je?j&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,ge,Ie,Ee):n.texImage2D(t.TEXTURE_2D,te,ze,ge,Ie,Ee);M.generateMipmaps=!1}else if(je){if(ot){const te=Re(le);n.texStorage2D(t.TEXTURE_2D,ye,ze,te.width,te.height)}j&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ge,Ie,le)}else n.texImage2D(t.TEXTURE_2D,0,ze,ge,Ie,le);m(M)&&d(k),se.__version=K.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function Z(N,M,U){if(M.image.length!==6)return;const k=ne(N,M),Y=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+U);const K=i.get(Y);if(Y.version!==K.__version||k===!0){n.activeTexture(t.TEXTURE0+U);const se=it.getPrimaries(it.workingColorSpace),oe=M.colorSpace===Oi?null:it.getPrimaries(M.colorSpace),he=M.colorSpace===Oi||se===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Be=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,ge=[];for(let re=0;re<6;re++)!Be&&!le?ge[re]=w(M.image[re],!0,r.maxCubemapSize):ge[re]=le?M.image[re].image:M.image[re],ge[re]=We(M,ge[re]);const Ie=ge[0],ze=s.convert(M.format,M.colorSpace),Ee=s.convert(M.type),Ye=y(M.internalFormat,ze,Ee,M.colorSpace),je=M.isVideoTexture!==!0,ot=K.__version===void 0||k===!0,j=Y.dataReady;let ye=b(M,Ie);ee(t.TEXTURE_CUBE_MAP,M);let te;if(Be){je&&ot&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,Ye,Ie.width,Ie.height);for(let re=0;re<6;re++){te=ge[re].mipmaps;for(let xe=0;xe<te.length;xe++){const _e=te[xe];M.format!==jn?ze!==null?je?j&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe,0,0,_e.width,_e.height,ze,_e.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe,Ye,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe,0,0,_e.width,_e.height,ze,Ee,_e.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe,Ye,_e.width,_e.height,0,ze,Ee,_e.data)}}}else{if(te=M.mipmaps,je&&ot){te.length>0&&ye++;const re=Re(ge[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,Ye,re.width,re.height)}for(let re=0;re<6;re++)if(le){je?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ge[re].width,ge[re].height,ze,Ee,ge[re].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ye,ge[re].width,ge[re].height,0,ze,Ee,ge[re].data);for(let xe=0;xe<te.length;xe++){const Ke=te[xe].image[re].image;je?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe+1,0,0,Ke.width,Ke.height,ze,Ee,Ke.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe+1,Ye,Ke.width,Ke.height,0,ze,Ee,Ke.data)}}else{je?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ze,Ee,ge[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ye,ze,Ee,ge[re]);for(let xe=0;xe<te.length;xe++){const _e=te[xe];je?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe+1,0,0,ze,Ee,_e.image[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe+1,Ye,ze,Ee,_e.image[re])}}}m(M)&&d(t.TEXTURE_CUBE_MAP),K.__version=Y.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function ie(N,M,U,k,Y,K){const se=s.convert(U.format,U.colorSpace),oe=s.convert(U.type),he=y(U.internalFormat,se,oe,U.colorSpace);if(!i.get(M).__hasExternalTextures){const le=Math.max(1,M.width>>K),ge=Math.max(1,M.height>>K);Y===t.TEXTURE_3D||Y===t.TEXTURE_2D_ARRAY?n.texImage3D(Y,K,he,le,ge,M.depth,0,se,oe,null):n.texImage2D(Y,K,he,le,ge,0,se,oe,null)}n.bindFramebuffer(t.FRAMEBUFFER,N),ke(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,k,Y,i.get(U).__webglTexture,0,be(M)):(Y===t.TEXTURE_2D||Y>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,k,Y,i.get(U).__webglTexture,K),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ue(N,M,U){if(t.bindRenderbuffer(t.RENDERBUFFER,N),M.depthBuffer){const k=M.depthTexture,Y=k&&k.isDepthTexture?k.type:null,K=x(M.stencilBuffer,Y),se=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=be(M);ke(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,oe,K,M.width,M.height):U?t.renderbufferStorageMultisample(t.RENDERBUFFER,oe,K,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,K,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,N)}else{const k=M.textures;for(let Y=0;Y<k.length;Y++){const K=k[Y],se=s.convert(K.format,K.colorSpace),oe=s.convert(K.type),he=y(K.internalFormat,se,oe,K.colorSpace),Be=be(M);U&&ke(M)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Be,he,M.width,M.height):ke(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Be,he,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,he,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function de(N,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,N),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);const k=i.get(M.depthTexture).__webglTexture,Y=be(M);if(M.depthTexture.format===_s)ke(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,k,0,Y):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,k,0);else if(M.depthTexture.format===Ds)ke(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,k,0,Y):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function Le(N){const M=i.get(N),U=N.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==N.depthTexture){const k=N.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),k){const Y=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,k.removeEventListener("dispose",Y)};k.addEventListener("dispose",Y),M.__depthDisposeCallback=Y}M.__boundDepthTexture=k}if(N.depthTexture&&!M.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");de(M.__webglFramebuffer,N)}else if(U){M.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[k]),M.__webglDepthbuffer[k]===void 0)M.__webglDepthbuffer[k]=t.createRenderbuffer(),ue(M.__webglDepthbuffer[k],N,!1);else{const Y=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[k];t.bindRenderbuffer(t.RENDERBUFFER,K),t.framebufferRenderbuffer(t.FRAMEBUFFER,Y,t.RENDERBUFFER,K)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),ue(M.__webglDepthbuffer,N,!1);else{const k=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Y),t.framebufferRenderbuffer(t.FRAMEBUFFER,k,t.RENDERBUFFER,Y)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ae(N,M,U){const k=i.get(N);M!==void 0&&ie(k.__webglFramebuffer,N,N.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),U!==void 0&&Le(N)}function Oe(N){const M=N.texture,U=i.get(N),k=i.get(M);N.addEventListener("dispose",C);const Y=N.textures,K=N.isWebGLCubeRenderTarget===!0,se=Y.length>1;if(se||(k.__webglTexture===void 0&&(k.__webglTexture=t.createTexture()),k.__version=M.version,a.memory.textures++),K){U.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer[oe]=[];for(let he=0;he<M.mipmaps.length;he++)U.__webglFramebuffer[oe][he]=t.createFramebuffer()}else U.__webglFramebuffer[oe]=t.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)U.__webglFramebuffer[oe]=t.createFramebuffer()}else U.__webglFramebuffer=t.createFramebuffer();if(se)for(let oe=0,he=Y.length;oe<he;oe++){const Be=i.get(Y[oe]);Be.__webglTexture===void 0&&(Be.__webglTexture=t.createTexture(),a.memory.textures++)}if(N.samples>0&&ke(N)===!1){U.__webglMultisampledFramebuffer=t.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let oe=0;oe<Y.length;oe++){const he=Y[oe];U.__webglColorRenderbuffer[oe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,U.__webglColorRenderbuffer[oe]);const Be=s.convert(he.format,he.colorSpace),le=s.convert(he.type),ge=y(he.internalFormat,Be,le,he.colorSpace,N.isXRRenderTarget===!0),Ie=be(N);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ie,ge,N.width,N.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+oe,t.RENDERBUFFER,U.__webglColorRenderbuffer[oe])}t.bindRenderbuffer(t.RENDERBUFFER,null),N.depthBuffer&&(U.__webglDepthRenderbuffer=t.createRenderbuffer(),ue(U.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(K){n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture),ee(t.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0)for(let he=0;he<M.mipmaps.length;he++)ie(U.__webglFramebuffer[oe][he],N,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,he);else ie(U.__webglFramebuffer[oe],N,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(M)&&d(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(se){for(let oe=0,he=Y.length;oe<he;oe++){const Be=Y[oe],le=i.get(Be);n.bindTexture(t.TEXTURE_2D,le.__webglTexture),ee(t.TEXTURE_2D,Be),ie(U.__webglFramebuffer,N,Be,t.COLOR_ATTACHMENT0+oe,t.TEXTURE_2D,0),m(Be)&&d(t.TEXTURE_2D)}n.unbindTexture()}else{let oe=t.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(oe=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(oe,k.__webglTexture),ee(oe,M),M.mipmaps&&M.mipmaps.length>0)for(let he=0;he<M.mipmaps.length;he++)ie(U.__webglFramebuffer[he],N,M,t.COLOR_ATTACHMENT0,oe,he);else ie(U.__webglFramebuffer,N,M,t.COLOR_ATTACHMENT0,oe,0);m(M)&&d(oe),n.unbindTexture()}N.depthBuffer&&Le(N)}function Ve(N){const M=N.textures;for(let U=0,k=M.length;U<k;U++){const Y=M[U];if(m(Y)){const K=N.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,se=i.get(Y).__webglTexture;n.bindTexture(K,se),d(K),n.unbindTexture()}}}const De=[],I=[];function Te(N){if(N.samples>0){if(ke(N)===!1){const M=N.textures,U=N.width,k=N.height;let Y=t.COLOR_BUFFER_BIT;const K=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=i.get(N),oe=M.length>1;if(oe)for(let he=0;he<M.length;he++)n.bindFramebuffer(t.FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let he=0;he<M.length;he++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Y|=t.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Y|=t.STENCIL_BUFFER_BIT)),oe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,se.__webglColorRenderbuffer[he]);const Be=i.get(M[he]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Be,0)}t.blitFramebuffer(0,0,U,k,0,0,U,k,Y,t.NEAREST),l===!0&&(De.length=0,I.length=0,De.push(t.COLOR_ATTACHMENT0+he),N.depthBuffer&&N.resolveDepthBuffer===!1&&(De.push(K),I.push(K),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,I)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),oe)for(let he=0;he<M.length;he++){n.bindFramebuffer(t.FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.RENDERBUFFER,se.__webglColorRenderbuffer[he]);const Be=i.get(M[he]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.TEXTURE_2D,Be,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const M=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function be(N){return Math.min(r.maxSamples,N.samples)}function ke(N){const M=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Me(N){const M=a.render.frame;f.get(N)!==M&&(f.set(N,M),N.update())}function We(N,M){const U=N.colorSpace,k=N.format,Y=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||U!==ar&&U!==Oi&&(it.getTransfer(U)===dt?(k!==jn||Y!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),M}function Re(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=F,this.resetTextureUnits=E,this.setTexture2D=z,this.setTexture2DArray=B,this.setTexture3D=H,this.setTextureCube=L,this.rebindTextures=ae,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ke}function sA(t,e){function n(i,r=Oi){let s;const a=it.getTransfer(r);if(i===bi)return t.UNSIGNED_BYTE;if(i===Nh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ph)return t.UNSIGNED_SHORT_5_5_5_1;if(i===mv)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===hv)return t.BYTE;if(i===pv)return t.SHORT;if(i===Ha)return t.UNSIGNED_SHORT;if(i===Rh)return t.INT;if(i===kr)return t.UNSIGNED_INT;if(i===mi)return t.FLOAT;if(i===Ka)return t.HALF_FLOAT;if(i===gv)return t.ALPHA;if(i===xv)return t.RGB;if(i===jn)return t.RGBA;if(i===vv)return t.LUMINANCE;if(i===yv)return t.LUMINANCE_ALPHA;if(i===_s)return t.DEPTH_COMPONENT;if(i===Ds)return t.DEPTH_STENCIL;if(i===_v)return t.RED;if(i===Lh)return t.RED_INTEGER;if(i===Sv)return t.RG;if(i===kh)return t.RG_INTEGER;if(i===Dh)return t.RGBA_INTEGER;if(i===cl||i===ul||i===dl||i===fl)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===cl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===cl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ul)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kd||i===Zd||i===Qd||i===Jd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Kd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ef||i===tf||i===nf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ef||i===tf)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===nf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rf||i===sf||i===af||i===of||i===lf||i===cf||i===uf||i===df||i===ff||i===hf||i===pf||i===mf||i===gf||i===xf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===rf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===af)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===of)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===df)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ff)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hl||i===vf||i===yf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===hl)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wv||i===_f||i===Sf||i===wf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===hl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===_f)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class aA extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ho extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oA={type:"move"};class Pu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ho,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ho,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ho,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const w of e.hand.values()){const m=n.getJointPose(w,i),d=this._getHandJoint(u,w);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],h=f.position.distanceTo(p.position),g=.02,v=.005;u.inputState.pinching&&h>g+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=g-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oA)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ho;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const lA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cA=`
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

}`;class uA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new on,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new nr({vertexShader:lA,fragmentShader:cA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Kn(new yc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dA extends Vs{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,f=null,p=null,h=null,g=null,v=null;const w=new uA,m=n.getContextAttributes();let d=null,y=null;const x=[],b=[],P=new Qe;let C=null;const T=new hn;T.layers.enable(1),T.viewport=new at;const R=new hn;R.layers.enable(2),R.viewport=new at;const q=[T,R],S=new aA;S.layers.enable(1),S.layers.enable(2);let E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=x[Z];return ie===void 0&&(ie=new Pu,x[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=x[Z];return ie===void 0&&(ie=new Pu,x[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=x[Z];return ie===void 0&&(ie=new Pu,x[Z]=ie),ie.getHandSpace()};function O(Z){const ie=b.indexOf(Z.inputSource);if(ie===-1)return;const ue=x[ie];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,u||a),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",B);for(let Z=0;Z<x.length;Z++){const ie=b[Z];ie!==null&&(b[Z]=null,x[Z].disconnect(ie))}E=null,F=null,w.reset(),e.setRenderTarget(d),g=null,h=null,p=null,r=null,y=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return p},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",z),r.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await n.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){const ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,n,ie),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new Dr(g.framebufferWidth,g.framebufferHeight,{format:jn,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,ue=null,de=null;m.depth&&(de=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ie=m.stencil?Ds:_s,ue=m.stencil?ks:kr);const Le={colorFormat:n.RGBA8,depthFormat:de,scaleFactor:s};p=new XRWebGLBinding(r,n),h=p.createProjectionLayer(Le),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Dr(h.textureWidth,h.textureHeight,{format:jn,type:bi,depthTexture:new zv(h.textureWidth,h.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),we.setContext(r),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function B(Z){for(let ie=0;ie<Z.removed.length;ie++){const ue=Z.removed[ie],de=b.indexOf(ue);de>=0&&(b[de]=null,x[de].disconnect(ue))}for(let ie=0;ie<Z.added.length;ie++){const ue=Z.added[ie];let de=b.indexOf(ue);if(de===-1){for(let ae=0;ae<x.length;ae++)if(ae>=b.length){b.push(ue),de=ae;break}else if(b[ae]===null){b[ae]=ue,de=ae;break}if(de===-1)break}const Le=x[de];Le&&Le.connect(ue)}}const H=new X,L=new X;function _(Z,ie,ue){H.setFromMatrixPosition(ie.matrixWorld),L.setFromMatrixPosition(ue.matrixWorld);const de=H.distanceTo(L),Le=ie.projectionMatrix.elements,ae=ue.projectionMatrix.elements,Oe=Le[14]/(Le[10]-1),Ve=Le[14]/(Le[10]+1),De=(Le[9]+1)/Le[5],I=(Le[9]-1)/Le[5],Te=(Le[8]-1)/Le[0],be=(ae[8]+1)/ae[0],ke=Oe*Te,Me=Oe*be,We=de/(-Te+be),Re=We*-Te;if(ie.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Re),Z.translateZ(We),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Le[10]===-1)Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const N=Oe+We,M=Ve+We,U=ke-Re,k=Me+(de-Re),Y=De*Ve/M*N,K=I*Ve/M*N;Z.projectionMatrix.makePerspective(U,k,Y,K,N,M),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function D(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ie=Z.near,ue=Z.far;w.texture!==null&&(w.depthNear>0&&(ie=w.depthNear),w.depthFar>0&&(ue=w.depthFar)),S.near=R.near=T.near=ie,S.far=R.far=T.far=ue,(E!==S.near||F!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,F=S.far);const de=Z.parent,Le=S.cameras;D(S,de);for(let ae=0;ae<Le.length;ae++)D(Le[ae],de);Le.length===2?_(S,T,R):S.projectionMatrix.copy(T.projectionMatrix),G(Z,S,de)};function G(Z,ie,ue){ue===null?Z.matrix.copy(ie.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ie.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=bf*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(S)};let ee=null;function ne(Z,ie){if(f=ie.getViewerPose(u||a),v=ie,f!==null){const ue=f.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let de=!1;ue.length!==S.cameras.length&&(S.cameras.length=0,de=!0);for(let ae=0;ae<ue.length;ae++){const Oe=ue[ae];let Ve=null;if(g!==null)Ve=g.getViewport(Oe);else{const I=p.getViewSubImage(h,Oe);Ve=I.viewport,ae===0&&(e.setRenderTargetTextures(y,I.colorTexture,h.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(y))}let De=q[ae];De===void 0&&(De=new hn,De.layers.enable(ae),De.viewport=new at,q[ae]=De),De.matrix.fromArray(Oe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Oe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),ae===0&&(S.matrix.copy(De.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),de===!0&&S.cameras.push(De)}const Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")){const ae=p.getDepthInformation(ue[0]);ae&&ae.isValid&&ae.texture&&w.init(e,ae,r.renderState)}}for(let ue=0;ue<x.length;ue++){const de=b[ue],Le=x[ue];de!==null&&Le!==void 0&&Le.update(de,ie,u||a)}ee&&ee(Z,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),v=null}const we=new Ov;we.setAnimationLoop(ne),this.setAnimationLoop=function(Z){ee=Z},this.dispose=function(){}}}const hr=new ni,fA=new pt;function hA(t,e){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Dv(t)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,y,x,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),p(m,d)):d.isMeshPhongMaterial?(s(m,d),f(m,d)):d.isMeshStandardMaterial?(s(m,d),h(m,d),d.isMeshPhysicalMaterial&&g(m,d,b)):d.isMeshMatcapMaterial?(s(m,d),v(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),w(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,x):d.isSpriteMaterial?u(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===an&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===an&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const y=e.get(d),x=y.envMap,b=y.envMapRotation;x&&(m.envMap.value=x,hr.copy(b),hr.x*=-1,hr.y*=-1,hr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),m.envMapRotation.value.setFromMatrix4(fA.makeRotationFromEuler(hr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=x*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function g(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===an&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function w(m,d){const y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pA(t,e,n,i){let r={},s={},a=[];const o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const b=x.program;i.uniformBlockBinding(y,b)}function u(y,x){let b=r[y.id];b===void 0&&(v(y),b=f(y),r[y.id]=b,y.addEventListener("dispose",m));const P=x.program;i.updateUBOMapping(y,P);const C=e.render.frame;s[y.id]!==C&&(h(y),s[y.id]=C)}function f(y){const x=p();y.__bindingPointIndex=x;const b=t.createBuffer(),P=y.__size,C=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,P,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,x,b),b}function p(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const x=r[y.id],b=y.uniforms,P=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let C=0,T=b.length;C<T;C++){const R=Array.isArray(b[C])?b[C]:[b[C]];for(let q=0,S=R.length;q<S;q++){const E=R[q];if(g(E,C,q,P)===!0){const F=E.__offset,O=Array.isArray(E.value)?E.value:[E.value];let z=0;for(let B=0;B<O.length;B++){const H=O[B],L=w(H);typeof H=="number"||typeof H=="boolean"?(E.__data[0]=H,t.bufferSubData(t.UNIFORM_BUFFER,F+z,E.__data)):H.isMatrix3?(E.__data[0]=H.elements[0],E.__data[1]=H.elements[1],E.__data[2]=H.elements[2],E.__data[3]=0,E.__data[4]=H.elements[3],E.__data[5]=H.elements[4],E.__data[6]=H.elements[5],E.__data[7]=0,E.__data[8]=H.elements[6],E.__data[9]=H.elements[7],E.__data[10]=H.elements[8],E.__data[11]=0):(H.toArray(E.__data,z),z+=L.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,F,E.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function g(y,x,b,P){const C=y.value,T=x+"_"+b;if(P[T]===void 0)return typeof C=="number"||typeof C=="boolean"?P[T]=C:P[T]=C.clone(),!0;{const R=P[T];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return P[T]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function v(y){const x=y.uniforms;let b=0;const P=16;for(let T=0,R=x.length;T<R;T++){const q=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,E=q.length;S<E;S++){const F=q[S],O=Array.isArray(F.value)?F.value:[F.value];for(let z=0,B=O.length;z<B;z++){const H=O[z],L=w(H),_=b%P,D=_%L.boundary,G=_+D;b+=D,G!==0&&P-G<L.storage&&(b+=P-G),F.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=L.storage}}}const C=b%P;return C>0&&(b+=P-C),y.__size=b,y.__cache={},this}function w(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const y in r)t.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:u,dispose:d}}class mA{constructor(e={}){const{canvas:n=nb(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;const g=new Uint32Array(4),v=new Int32Array(4);let w=null,m=null;const d=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$n,this.toneMapping=Qi,this.toneMappingExposure=1;const x=this;let b=!1,P=0,C=0,T=null,R=-1,q=null;const S=new at,E=new at;let F=null;const O=new qe(0);let z=0,B=n.width,H=n.height,L=1,_=null,D=null;const G=new at(0,0,B,H),ee=new at(0,0,B,H);let ne=!1;const we=new Uh;let Z=!1,ie=!1;const ue=new pt,de=new pt,Le=new X,ae=new at,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function De(){return T===null?L:1}let I=i;function Te(A,V){return n.getContext(A,V)}try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Ch}`),n.addEventListener("webglcontextlost",re,!1),n.addEventListener("webglcontextrestored",xe,!1),n.addEventListener("webglcontextcreationerror",_e,!1),I===null){const V="webgl2";if(I=Te(V,A),I===null)throw Te(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let be,ke,Me,We,Re,N,M,U,k,Y,K,se,oe,he,Be,le,ge,Ie,ze,Ee,Ye,je,ot,j;function ye(){be=new _2(I),be.init(),je=new sA(I,be),ke=new p2(I,be,e,je),Me=new nA(I),ke.reverseDepthBuffer&&Me.buffers.depth.setReversed(!0),We=new b2(I),Re=new jT,N=new rA(I,be,Me,Re,ke,je,We),M=new g2(x),U=new y2(x),k=new Nb(I),ot=new f2(I,k),Y=new S2(I,k,We,ot),K=new E2(I,Y,k,We),ze=new M2(I,ke,N),le=new m2(Re),se=new BT(x,M,U,be,ke,ot,le),oe=new hA(x,Re),he=new HT,Be=new YT(be),Ie=new d2(x,M,U,Me,K,h,l),ge=new eA(x,K,ke),j=new pA(I,We,ke,Me),Ee=new h2(I,be,We),Ye=new w2(I,be,We),We.programs=se.programs,x.capabilities=ke,x.extensions=be,x.properties=Re,x.renderLists=he,x.shadowMap=ge,x.state=Me,x.info=We}ye();const te=new dA(x,I);this.xr=te,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(A){A!==void 0&&(L=A,this.setSize(B,H,!1))},this.getSize=function(A){return A.set(B,H)},this.setSize=function(A,V,Q=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,H=V,n.width=Math.floor(A*L),n.height=Math.floor(V*L),Q===!0&&(n.style.width=A+"px",n.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(B*L,H*L).floor()},this.setDrawingBufferSize=function(A,V,Q){B=A,H=V,L=Q,n.width=Math.floor(A*Q),n.height=Math.floor(V*Q),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(S)},this.getViewport=function(A){return A.copy(G)},this.setViewport=function(A,V,Q,J){A.isVector4?G.set(A.x,A.y,A.z,A.w):G.set(A,V,Q,J),Me.viewport(S.copy(G).multiplyScalar(L).round())},this.getScissor=function(A){return A.copy(ee)},this.setScissor=function(A,V,Q,J){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,V,Q,J),Me.scissor(E.copy(ee).multiplyScalar(L).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(A){Me.setScissorTest(ne=A)},this.setOpaqueSort=function(A){_=A},this.setTransparentSort=function(A){D=A},this.getClearColor=function(A){return A.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(A=!0,V=!0,Q=!0){let J=0;if(A){let W=!1;if(T!==null){const fe=T.texture.format;W=fe===Dh||fe===kh||fe===Lh}if(W){const fe=T.texture.type,ve=fe===bi||fe===kr||fe===Ha||fe===ks||fe===Nh||fe===Ph,Ae=Ie.getClearColor(),Ce=Ie.getClearAlpha(),Ue=Ae.r,Fe=Ae.g,Ne=Ae.b;ve?(g[0]=Ue,g[1]=Fe,g[2]=Ne,g[3]=Ce,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ue,v[1]=Fe,v[2]=Ne,v[3]=Ce,I.clearBufferiv(I.COLOR,0,v))}else J|=I.COLOR_BUFFER_BIT}V&&(J|=I.DEPTH_BUFFER_BIT,I.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Q&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",re,!1),n.removeEventListener("webglcontextrestored",xe,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),he.dispose(),Be.dispose(),Re.dispose(),M.dispose(),U.dispose(),K.dispose(),ot.dispose(),j.dispose(),se.dispose(),te.dispose(),te.removeEventListener("sessionstart",Vh),te.removeEventListener("sessionend",Hh),or.stop()};function re(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=We.autoReset,V=ge.enabled,Q=ge.autoUpdate,J=ge.needsUpdate,W=ge.type;ye(),We.autoReset=A,ge.enabled=V,ge.autoUpdate=Q,ge.needsUpdate=J,ge.type=W}function _e(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ke(A){const V=A.target;V.removeEventListener("dispose",Ke),wt(V)}function wt(A){Kt(A),Re.remove(A)}function Kt(A){const V=Re.get(A).programs;V!==void 0&&(V.forEach(function(Q){se.releaseProgram(Q)}),A.isShaderMaterial&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,Q,J,W,fe){V===null&&(V=Oe);const ve=W.isMesh&&W.matrixWorld.determinant()<0,Ae=Xv(A,V,Q,J,W);Me.setMaterial(J,ve);let Ce=Q.index,Ue=1;if(J.wireframe===!0){if(Ce=Y.getWireframeAttribute(Q),Ce===void 0)return;Ue=2}const Fe=Q.drawRange,Ne=Q.attributes.position;let rt=Fe.start*Ue,ct=(Fe.start+Fe.count)*Ue;fe!==null&&(rt=Math.max(rt,fe.start*Ue),ct=Math.min(ct,(fe.start+fe.count)*Ue)),Ce!==null?(rt=Math.max(rt,0),ct=Math.min(ct,Ce.count)):Ne!=null&&(rt=Math.max(rt,0),ct=Math.min(ct,Ne.count));const vt=ct-rt;if(vt<0||vt===1/0)return;ot.setup(W,J,Ae,Q,Ce);let ln,et=Ee;if(Ce!==null&&(ln=k.get(Ce),et=Ye,et.setIndex(ln)),W.isMesh)J.wireframe===!0?(Me.setLineWidth(J.wireframeLinewidth*De()),et.setMode(I.LINES)):et.setMode(I.TRIANGLES);else if(W.isLine){let Pe=J.linewidth;Pe===void 0&&(Pe=1),Me.setLineWidth(Pe*De()),W.isLineSegments?et.setMode(I.LINES):W.isLineLoop?et.setMode(I.LINE_LOOP):et.setMode(I.LINE_STRIP)}else W.isPoints?et.setMode(I.POINTS):W.isSprite&&et.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)et.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))et.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Pe=W._multiDrawStarts,Dt=W._multiDrawCounts,tt=W._multiDrawCount,Nn=Ce?k.get(Ce).bytesPerElement:1,Or=Re.get(J).currentProgram.getUniforms();for(let cn=0;cn<tt;cn++)Or.setValue(I,"_gl_DrawID",cn),et.render(Pe[cn]/Nn,Dt[cn])}else if(W.isInstancedMesh)et.renderInstances(rt,vt,W.count);else if(Q.isInstancedBufferGeometry){const Pe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Dt=Math.min(Q.instanceCount,Pe);et.renderInstances(rt,vt,Dt)}else et.render(rt,vt)};function Je(A,V,Q){A.transparent===!0&&A.side===fi&&A.forceSinglePass===!1?(A.side=an,A.needsUpdate=!0,to(A,V,Q),A.side=tr,A.needsUpdate=!0,to(A,V,Q),A.side=fi):to(A,V,Q)}this.compile=function(A,V,Q=null){Q===null&&(Q=A),m=Be.get(Q),m.init(V),y.push(m),Q.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),A!==Q&&A.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();const J=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const fe=W.material;if(fe)if(Array.isArray(fe))for(let ve=0;ve<fe.length;ve++){const Ae=fe[ve];Je(Ae,Q,W),J.add(Ae)}else Je(fe,Q,W),J.add(fe)}),y.pop(),m=null,J},this.compileAsync=function(A,V,Q=null){const J=this.compile(A,V,Q);return new Promise(W=>{function fe(){if(J.forEach(function(ve){Re.get(ve).currentProgram.isReady()&&J.delete(ve)}),J.size===0){W(A);return}setTimeout(fe,10)}be.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Zt=null;function ii(A){Zt&&Zt(A)}function Vh(){or.stop()}function Hh(){or.start()}const or=new Ov;or.setAnimationLoop(ii),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(A){Zt=A,te.setAnimationLoop(A),A===null?or.stop():or.start()},te.addEventListener("sessionstart",Vh),te.addEventListener("sessionend",Hh),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(V),V=te.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,V,T),m=Be.get(A,y.length),m.init(V),y.push(m),de.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),we.setFromProjectionMatrix(de),ie=this.localClippingEnabled,Z=le.init(this.clippingPlanes,ie),w=he.get(A,d.length),w.init(),d.push(w),te.enabled===!0&&te.isPresenting===!0){const fe=x.xr.getDepthSensingMesh();fe!==null&&wc(fe,V,-1/0,x.sortObjects)}wc(A,V,0,x.sortObjects),w.finish(),x.sortObjects===!0&&w.sort(_,D),Ve=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ve&&Ie.addToRenderList(w,A),this.info.render.frame++,Z===!0&&le.beginShadows();const Q=m.state.shadowsArray;ge.render(Q,A,V),Z===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=w.opaque,W=w.transmissive;if(m.setupLights(),V.isArrayCamera){const fe=V.cameras;if(W.length>0)for(let ve=0,Ae=fe.length;ve<Ae;ve++){const Ce=fe[ve];Wh(J,W,A,Ce)}Ve&&Ie.render(A);for(let ve=0,Ae=fe.length;ve<Ae;ve++){const Ce=fe[ve];Gh(w,A,Ce,Ce.viewport)}}else W.length>0&&Wh(J,W,A,V),Ve&&Ie.render(A),Gh(w,A,V);T!==null&&(N.updateMultisampleRenderTarget(T),N.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(x,A,V),ot.resetDefaultState(),R=-1,q=null,y.pop(),y.length>0?(m=y[y.length-1],Z===!0&&le.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,d.pop(),d.length>0?w=d[d.length-1]:w=null};function wc(A,V,Q,J){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||we.intersectsSprite(A)){J&&ae.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);const ve=K.update(A),Ae=A.material;Ae.visible&&w.push(A,ve,Ae,Q,ae.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||we.intersectsObject(A))){const ve=K.update(A),Ae=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ae.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ae.copy(ve.boundingSphere.center)),ae.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Ae)){const Ce=ve.groups;for(let Ue=0,Fe=Ce.length;Ue<Fe;Ue++){const Ne=Ce[Ue],rt=Ae[Ne.materialIndex];rt&&rt.visible&&w.push(A,ve,rt,Q,ae.z,Ne)}}else Ae.visible&&w.push(A,ve,Ae,Q,ae.z,null)}}const fe=A.children;for(let ve=0,Ae=fe.length;ve<Ae;ve++)wc(fe[ve],V,Q,J)}function Gh(A,V,Q,J){const W=A.opaque,fe=A.transmissive,ve=A.transparent;m.setupLightsView(Q),Z===!0&&le.setGlobalState(x.clippingPlanes,Q),J&&Me.viewport(S.copy(J)),W.length>0&&eo(W,V,Q),fe.length>0&&eo(fe,V,Q),ve.length>0&&eo(ve,V,Q),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Wh(A,V,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Dr(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Ka:bi,minFilter:Mr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const fe=m.state.transmissionRenderTarget[J.id],ve=J.viewport||S;fe.setSize(ve.z,ve.w);const Ae=x.getRenderTarget();x.setRenderTarget(fe),x.getClearColor(O),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Ve&&Ie.render(Q);const Ce=x.toneMapping;x.toneMapping=Qi;const Ue=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),Z===!0&&le.setGlobalState(x.clippingPlanes,J),eo(A,Q,J),N.updateMultisampleRenderTarget(fe),N.updateRenderTargetMipmap(fe),be.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Ne=0,rt=V.length;Ne<rt;Ne++){const ct=V[Ne],vt=ct.object,ln=ct.geometry,et=ct.material,Pe=ct.group;if(et.side===fi&&vt.layers.test(J.layers)){const Dt=et.side;et.side=an,et.needsUpdate=!0,Xh(vt,Q,J,ln,et,Pe),et.side=Dt,et.needsUpdate=!0,Fe=!0}}Fe===!0&&(N.updateMultisampleRenderTarget(fe),N.updateRenderTargetMipmap(fe))}x.setRenderTarget(Ae),x.setClearColor(O,z),Ue!==void 0&&(J.viewport=Ue),x.toneMapping=Ce}function eo(A,V,Q){const J=V.isScene===!0?V.overrideMaterial:null;for(let W=0,fe=A.length;W<fe;W++){const ve=A[W],Ae=ve.object,Ce=ve.geometry,Ue=J===null?ve.material:J,Fe=ve.group;Ae.layers.test(Q.layers)&&Xh(Ae,V,Q,Ce,Ue,Fe)}}function Xh(A,V,Q,J,W,fe){A.onBeforeRender(x,V,Q,J,W,fe),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(x,V,Q,J,A,fe),W.transparent===!0&&W.side===fi&&W.forceSinglePass===!1?(W.side=an,W.needsUpdate=!0,x.renderBufferDirect(Q,V,J,W,A,fe),W.side=tr,W.needsUpdate=!0,x.renderBufferDirect(Q,V,J,W,A,fe),W.side=fi):x.renderBufferDirect(Q,V,J,W,A,fe),A.onAfterRender(x,V,Q,J,W,fe)}function to(A,V,Q){V.isScene!==!0&&(V=Oe);const J=Re.get(A),W=m.state.lights,fe=m.state.shadowsArray,ve=W.state.version,Ae=se.getParameters(A,W.state,fe,V,Q),Ce=se.getProgramCacheKey(Ae);let Ue=J.programs;J.environment=A.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(A.isMeshStandardMaterial?U:M).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",Ke),Ue=new Map,J.programs=Ue);let Fe=Ue.get(Ce);if(Fe!==void 0){if(J.currentProgram===Fe&&J.lightsStateVersion===ve)return qh(A,Ae),Fe}else Ae.uniforms=se.getUniforms(A),A.onBeforeCompile(Ae,x),Fe=se.acquireProgram(Ae,Ce),Ue.set(Ce,Fe),J.uniforms=Ae.uniforms;const Ne=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=le.uniform),qh(A,Ae),J.needsLights=qv(A),J.lightsStateVersion=ve,J.needsLights&&(Ne.ambientLightColor.value=W.state.ambient,Ne.lightProbe.value=W.state.probe,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.directionalShadowMap.value=W.state.directionalShadowMap,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotShadowMap.value=W.state.spotShadowMap,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMap.value=W.state.pointShadowMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Fe,J.uniformsList=null,Fe}function $h(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=ml.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function qh(A,V){const Q=Re.get(A);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function Xv(A,V,Q,J,W){V.isScene!==!0&&(V=Oe),N.resetTextureUnits();const fe=V.fog,ve=J.isMeshStandardMaterial?V.environment:null,Ae=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ar,Ce=(J.isMeshStandardMaterial?U:M).get(J.envMap||ve),Ue=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Fe=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ne=!!Q.morphAttributes.position,rt=!!Q.morphAttributes.normal,ct=!!Q.morphAttributes.color;let vt=Qi;J.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(vt=x.toneMapping);const ln=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,et=ln!==void 0?ln.length:0,Pe=Re.get(J),Dt=m.state.lights;if(Z===!0&&(ie===!0||A!==q)){const yn=A===q&&J.id===R;le.setState(J,A,yn)}let tt=!1;J.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==Dt.state.version||Pe.outputColorSpace!==Ae||W.isBatchedMesh&&Pe.batching===!1||!W.isBatchedMesh&&Pe.batching===!0||W.isBatchedMesh&&Pe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Pe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Pe.instancing===!1||!W.isInstancedMesh&&Pe.instancing===!0||W.isSkinnedMesh&&Pe.skinning===!1||!W.isSkinnedMesh&&Pe.skinning===!0||W.isInstancedMesh&&Pe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Pe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Pe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Pe.instancingMorph===!1&&W.morphTexture!==null||Pe.envMap!==Ce||J.fog===!0&&Pe.fog!==fe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==le.numPlanes||Pe.numIntersection!==le.numIntersection)||Pe.vertexAlphas!==Ue||Pe.vertexTangents!==Fe||Pe.morphTargets!==Ne||Pe.morphNormals!==rt||Pe.morphColors!==ct||Pe.toneMapping!==vt||Pe.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Pe.__version=J.version);let Nn=Pe.currentProgram;tt===!0&&(Nn=to(J,V,W));let Or=!1,cn=!1,bc=!1;const _t=Nn.getUniforms(),Ei=Pe.uniforms;if(Me.useProgram(Nn.program)&&(Or=!0,cn=!0,bc=!0),J.id!==R&&(R=J.id,cn=!0),Or||q!==A){ke.reverseDepthBuffer?(ue.copy(A.projectionMatrix),rb(ue),sb(ue),_t.setValue(I,"projectionMatrix",ue)):_t.setValue(I,"projectionMatrix",A.projectionMatrix),_t.setValue(I,"viewMatrix",A.matrixWorldInverse);const yn=_t.map.cameraPosition;yn!==void 0&&yn.setValue(I,Le.setFromMatrixPosition(A.matrixWorld)),ke.logarithmicDepthBuffer&&_t.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_t.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,cn=!0,bc=!0)}if(W.isSkinnedMesh){_t.setOptional(I,W,"bindMatrix"),_t.setOptional(I,W,"bindMatrixInverse");const yn=W.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),_t.setValue(I,"boneTexture",yn.boneTexture,N))}W.isBatchedMesh&&(_t.setOptional(I,W,"batchingTexture"),_t.setValue(I,"batchingTexture",W._matricesTexture,N),_t.setOptional(I,W,"batchingIdTexture"),_t.setValue(I,"batchingIdTexture",W._indirectTexture,N),_t.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&_t.setValue(I,"batchingColorTexture",W._colorsTexture,N));const Mc=Q.morphAttributes;if((Mc.position!==void 0||Mc.normal!==void 0||Mc.color!==void 0)&&ze.update(W,Q,Nn),(cn||Pe.receiveShadow!==W.receiveShadow)&&(Pe.receiveShadow=W.receiveShadow,_t.setValue(I,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Ei.envMap.value=Ce,Ei.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Ei.envMapIntensity.value=V.environmentIntensity),cn&&(_t.setValue(I,"toneMappingExposure",x.toneMappingExposure),Pe.needsLights&&$v(Ei,bc),fe&&J.fog===!0&&oe.refreshFogUniforms(Ei,fe),oe.refreshMaterialUniforms(Ei,J,L,H,m.state.transmissionRenderTarget[A.id]),ml.upload(I,$h(Pe),Ei,N)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ml.upload(I,$h(Pe),Ei,N),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_t.setValue(I,"center",W.center),_t.setValue(I,"modelViewMatrix",W.modelViewMatrix),_t.setValue(I,"normalMatrix",W.normalMatrix),_t.setValue(I,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const yn=J.uniformsGroups;for(let Ec=0,Yv=yn.length;Ec<Yv;Ec++){const Yh=yn[Ec];j.update(Yh,Nn),j.bind(Yh,Nn)}}return Nn}function $v(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function qv(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,V,Q){Re.get(A.texture).__webglTexture=V,Re.get(A.depthTexture).__webglTexture=Q;const J=Re.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Q===void 0,J.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,V){const Q=Re.get(A);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,Q=0){T=A,P=V,C=Q;let J=!0,W=null,fe=!1,ve=!1;if(A){const Ce=Re.get(A);if(Ce.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(Ce.__webglFramebuffer===void 0)N.setupRenderTarget(A);else if(Ce.__hasExternalTextures)N.rebindTextures(A,Re.get(A.texture).__webglTexture,Re.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ne=A.depthTexture;if(Ce.__boundDepthTexture!==Ne){if(Ne!==null&&Re.has(Ne)&&(A.width!==Ne.image.width||A.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(A)}}const Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ve=!0);const Fe=Re.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Fe[V])?W=Fe[V][Q]:W=Fe[V],fe=!0):A.samples>0&&N.useMultisampledRTT(A)===!1?W=Re.get(A).__webglMultisampledFramebuffer:Array.isArray(Fe)?W=Fe[Q]:W=Fe,S.copy(A.viewport),E.copy(A.scissor),F=A.scissorTest}else S.copy(G).multiplyScalar(L).floor(),E.copy(ee).multiplyScalar(L).floor(),F=ne;if(Me.bindFramebuffer(I.FRAMEBUFFER,W)&&J&&Me.drawBuffers(A,W),Me.viewport(S),Me.scissor(E),Me.setScissorTest(F),fe){const Ce=Re.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ce.__webglTexture,Q)}else if(ve){const Ce=Re.get(A.texture),Ue=V||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ce.__webglTexture,Q||0,Ue)}R=-1},this.readRenderTargetPixels=function(A,V,Q,J,W,fe,ve){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){Me.bindFramebuffer(I.FRAMEBUFFER,Ae);try{const Ce=A.texture,Ue=Ce.format,Fe=Ce.type;if(!ke.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-J&&Q>=0&&Q<=A.height-W&&I.readPixels(V,Q,J,W,je.convert(Ue),je.convert(Fe),fe)}finally{const Ce=T!==null?Re.get(T).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(A,V,Q,J,W,fe,ve){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){const Ce=A.texture,Ue=Ce.format,Fe=Ce.type;if(!ke.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=A.width-J&&Q>=0&&Q<=A.height-W){Me.bindFramebuffer(I.FRAMEBUFFER,Ae);const Ne=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ne),I.bufferData(I.PIXEL_PACK_BUFFER,fe.byteLength,I.STREAM_READ),I.readPixels(V,Q,J,W,je.convert(Ue),je.convert(Fe),0);const rt=T!==null?Re.get(T).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,rt);const ct=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ib(I,ct,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ne),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,fe),I.deleteBuffer(Ne),I.deleteSync(ct),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,Q=0){A.isTexture!==!0&&(pl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1]);const J=Math.pow(2,-Q),W=Math.floor(A.image.width*J),fe=Math.floor(A.image.height*J),ve=V!==null?V.x:0,Ae=V!==null?V.y:0;N.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,Q,0,0,ve,Ae,W,fe),Me.unbindTexture()},this.copyTextureToTexture=function(A,V,Q=null,J=null,W=0){A.isTexture!==!0&&(pl("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],V=arguments[2],W=arguments[3]||0,Q=null);let fe,ve,Ae,Ce,Ue,Fe;Q!==null?(fe=Q.max.x-Q.min.x,ve=Q.max.y-Q.min.y,Ae=Q.min.x,Ce=Q.min.y):(fe=A.image.width,ve=A.image.height,Ae=0,Ce=0),J!==null?(Ue=J.x,Fe=J.y):(Ue=0,Fe=0);const Ne=je.convert(V.format),rt=je.convert(V.type);N.setTexture2D(V,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);const ct=I.getParameter(I.UNPACK_ROW_LENGTH),vt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ln=I.getParameter(I.UNPACK_SKIP_PIXELS),et=I.getParameter(I.UNPACK_SKIP_ROWS),Pe=I.getParameter(I.UNPACK_SKIP_IMAGES),Dt=A.isCompressedTexture?A.mipmaps[W]:A.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,Dt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ae),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ce),A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,W,Ue,Fe,fe,ve,Ne,rt,Dt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,W,Ue,Fe,Dt.width,Dt.height,Ne,Dt.data):I.texSubImage2D(I.TEXTURE_2D,W,Ue,Fe,fe,ve,Ne,rt,Dt),I.pixelStorei(I.UNPACK_ROW_LENGTH,ct),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ln),I.pixelStorei(I.UNPACK_SKIP_ROWS,et),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pe),W===0&&V.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),Me.unbindTexture()},this.copyTextureToTexture3D=function(A,V,Q=null,J=null,W=0){A.isTexture!==!0&&(pl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,J=arguments[1]||null,A=arguments[2],V=arguments[3],W=arguments[4]||0);let fe,ve,Ae,Ce,Ue,Fe,Ne,rt,ct;const vt=A.isCompressedTexture?A.mipmaps[W]:A.image;Q!==null?(fe=Q.max.x-Q.min.x,ve=Q.max.y-Q.min.y,Ae=Q.max.z-Q.min.z,Ce=Q.min.x,Ue=Q.min.y,Fe=Q.min.z):(fe=vt.width,ve=vt.height,Ae=vt.depth,Ce=0,Ue=0,Fe=0),J!==null?(Ne=J.x,rt=J.y,ct=J.z):(Ne=0,rt=0,ct=0);const ln=je.convert(V.format),et=je.convert(V.type);let Pe;if(V.isData3DTexture)N.setTexture3D(V,0),Pe=I.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)N.setTexture2DArray(V,0),Pe=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);const Dt=I.getParameter(I.UNPACK_ROW_LENGTH),tt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Nn=I.getParameter(I.UNPACK_SKIP_PIXELS),Or=I.getParameter(I.UNPACK_SKIP_ROWS),cn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,vt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ce),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ue),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fe),A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Pe,W,Ne,rt,ct,fe,ve,Ae,ln,et,vt.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(Pe,W,Ne,rt,ct,fe,ve,Ae,ln,vt.data):I.texSubImage3D(Pe,W,Ne,rt,ct,fe,ve,Ae,ln,et,vt),I.pixelStorei(I.UNPACK_ROW_LENGTH,Dt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,tt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Nn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Or),I.pixelStorei(I.UNPACK_SKIP_IMAGES,cn),W===0&&V.generateMipmaps&&I.generateMipmap(Pe),Me.unbindTexture()},this.initRenderTarget=function(A){Re.get(A).__webglFramebuffer===void 0&&N.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?N.setTextureCube(A,0):A.isData3DTexture?N.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?N.setTexture2DArray(A,0):N.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){P=0,C=0,T=null,Me.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===Ih?"display-p3":"srgb",n.unpackColorSpace=it.workingColorSpace===xc?"display-p3":"srgb"}}class gA extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Gv extends Hs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $l=new X,ql=new X,fg=new pt,la=new Cv,Go=new vc,Lu=new X,hg=new X;class xA extends Ot{constructor(e=new Rn,n=new Gv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)$l.fromBufferAttribute(n,r-1),ql.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=$l.distanceTo(ql);e.setAttribute("lineDistance",new Tt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(r),Go.radius+=s,e.ray.intersectsSphere(Go)===!1)return;fg.copy(r).invert(),la.copy(e.ray).applyMatrix4(fg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,f=i.index,h=i.attributes.position;if(f!==null){const g=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let w=g,m=v-1;w<m;w+=u){const d=f.getX(w),y=f.getX(w+1),x=Wo(this,e,la,l,d,y);x&&n.push(x)}if(this.isLineLoop){const w=f.getX(v-1),m=f.getX(g),d=Wo(this,e,la,l,w,m);d&&n.push(d)}}else{const g=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let w=g,m=v-1;w<m;w+=u){const d=Wo(this,e,la,l,w,w+1);d&&n.push(d)}if(this.isLineLoop){const w=Wo(this,e,la,l,v-1,g);w&&n.push(w)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Wo(t,e,n,i,r,s){const a=t.geometry.attributes.position;if($l.fromBufferAttribute(a,r),ql.fromBufferAttribute(a,s),n.distanceSqToSegment($l,ql,Lu,hg)>i)return;Lu.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(Lu);if(!(l<e.near||l>e.far))return{distance:l,point:hg.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}const pg=new X,mg=new X;class vA extends xA{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)pg.fromBufferAttribute(n,r),mg.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+pg.distanceTo(mg);e.setAttribute("lineDistance",new Tt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Sc extends Rn{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],p=[],h=[],g=[];let v=0;const w=[],m=i/2;let d=0;y(),a===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new Tt(p,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(g,2));function y(){const b=new X,P=new X;let C=0;const T=(n-e)/i;for(let R=0;R<=s;R++){const q=[],S=R/s,E=S*(n-e)+e;for(let F=0;F<=r;F++){const O=F/r,z=O*l+o,B=Math.sin(z),H=Math.cos(z);P.x=E*B,P.y=-S*i+m,P.z=E*H,p.push(P.x,P.y,P.z),b.set(B,T,H).normalize(),h.push(b.x,b.y,b.z),g.push(O,1-S),q.push(v++)}w.push(q)}for(let R=0;R<r;R++)for(let q=0;q<s;q++){const S=w[q][R],E=w[q+1][R],F=w[q+1][R+1],O=w[q][R+1];e>0&&(f.push(S,E,O),C+=3),n>0&&(f.push(E,F,O),C+=3)}u.addGroup(d,C,0),d+=C}function x(b){const P=v,C=new Qe,T=new X;let R=0;const q=b===!0?e:n,S=b===!0?1:-1;for(let F=1;F<=r;F++)p.push(0,m*S,0),h.push(0,S,0),g.push(.5,.5),v++;const E=v;for(let F=0;F<=r;F++){const z=F/r*l+o,B=Math.cos(z),H=Math.sin(z);T.x=q*H,T.y=m*S,T.z=q*B,p.push(T.x,T.y,T.z),h.push(0,S,0),C.x=B*.5+.5,C.y=H*.5*S+.5,g.push(C.x,C.y),v++}for(let F=0;F<r;F++){const O=P+F,z=E+F;b===!0?f.push(z,z+1,O):f.push(z+1,z,O),R+=3}u.addGroup(d,R,b===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fh extends Sc{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Fh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zh extends Rn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let u=0;const f=[],p=new X,h=new X,g=[],v=[],w=[],m=[];for(let d=0;d<=i;d++){const y=[],x=d/i;let b=0;d===0&&a===0?b=.5/n:d===i&&l===Math.PI&&(b=-.5/n);for(let P=0;P<=n;P++){const C=P/n;p.x=-e*Math.cos(r+C*s)*Math.sin(a+x*o),p.y=e*Math.cos(a+x*o),p.z=e*Math.sin(r+C*s)*Math.sin(a+x*o),v.push(p.x,p.y,p.z),h.copy(p).normalize(),w.push(h.x,h.y,h.z),m.push(C+b,1-x),y.push(u++)}f.push(y)}for(let d=0;d<i;d++)for(let y=0;y<n;y++){const x=f[d][y+1],b=f[d][y],P=f[d+1][y],C=f[d+1][y+1];(d!==0||a>0)&&g.push(x,b,C),(d!==i-1||l<Math.PI)&&g.push(b,P,C)}this.setIndex(g),this.setAttribute("position",new Tt(v,3)),this.setAttribute("normal",new Tt(w,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bh extends Rn{constructor(e=1,n=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:n,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);const o=[],l=[],u=[],f=[],p=new X,h=new X,g=new X,v=new X,w=new X,m=new X,d=new X;for(let x=0;x<=i;++x){const b=x/i*s*Math.PI*2;y(b,s,a,e,g),y(b+.01,s,a,e,v),m.subVectors(v,g),d.addVectors(v,g),w.crossVectors(m,d),d.crossVectors(w,m),w.normalize(),d.normalize();for(let P=0;P<=r;++P){const C=P/r*Math.PI*2,T=-n*Math.cos(C),R=n*Math.sin(C);p.x=g.x+(T*d.x+R*w.x),p.y=g.y+(T*d.y+R*w.y),p.z=g.z+(T*d.z+R*w.z),l.push(p.x,p.y,p.z),h.subVectors(p,g).normalize(),u.push(h.x,h.y,h.z),f.push(x/i),f.push(P/r)}}for(let x=1;x<=i;x++)for(let b=1;b<=r;b++){const P=(r+1)*(x-1)+(b-1),C=(r+1)*x+(b-1),T=(r+1)*x+b,R=(r+1)*(x-1)+b;o.push(P,C,R),o.push(C,T,R)}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(f,2));function y(x,b,P,C,T){const R=Math.cos(x),q=Math.sin(x),S=P/b*x,E=Math.cos(S);T.x=C*(2+E)*.5*R,T.y=C*(2+E)*q*.5,T.z=C*Math.sin(S)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bh(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class yA extends Hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bv,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jh extends Ot{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const ku=new pt,gg=new X,xg=new X;class Wv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uh,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;gg.setFromMatrixPosition(e.matrixWorld),n.position.copy(gg),xg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(xg),n.updateMatrixWorld(),ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const vg=new pt,ca=new X,Du=new X;class _A extends Wv{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qe(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,n=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ca.setFromMatrixPosition(e.matrixWorld),i.position.copy(ca),Du.copy(i.position),Du.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Du),i.updateMatrixWorld(),r.makeTranslation(-ca.x,-ca.y,-ca.z),vg.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vg)}}class SA extends jh{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new _A}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class wA extends Wv{constructor(){super(new Fv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bA extends jh{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new wA}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class MA extends jh{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class EA{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=yg();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function yg(){return performance.now()}class TA extends vA{constructor(e=10,n=10,i=4473924,r=8947848){i=new qe(i),r=new qe(r);const s=n/2,a=e/n,o=e/2,l=[],u=[];for(let h=0,g=0,v=-o;h<=n;h++,v+=a){l.push(-o,0,v,o,0,v),l.push(v,0,-o,v,0,o);const w=h===s?i:r;w.toArray(u,g),g+=3,w.toArray(u,g),g+=3,w.toArray(u,g),g+=3,w.toArray(u,g),g+=3}const f=new Rn;f.setAttribute("position",new Tt(l,3)),f.setAttribute("color",new Tt(u,3));const p=new Gv({vertexColors:!0,toneMapped:!1});super(f,p),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ch}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ch);function AA({onRenderToTimeline:t}){const e=$.useRef(null),n=$.useRef(null),i=$.useRef(null),r=$.useRef(null),s=$.useRef(new Map),[a,o]=$.useState([{id:"obj_hero_torus",name:"Neon Torus Knot",shape:"torusKnot",color:"#00f2ff",x:0,y:.3,z:0,scale:1,wireframe:!1,metalness:.55,spinSpeed:1},{id:"obj_pedestal",name:"Studio Stage Disc",shape:"cylinder",color:"#1e293b",x:0,y:-1.45,z:0,scale:1.4,wireframe:!1,metalness:.25,spinSpeed:0}]),[l,u]=$.useState("obj_hero_torus"),[f,p]=$.useState(!0),[h,g]=$.useState("#00f2ff"),[v,w]=$.useState(""),m=$.useRef(!0),d=$.useRef(a),y=$.useRef(null);$.useEffect(()=>{m.current=f},[f]),$.useEffect(()=>{d.current=a},[a]),$.useEffect(()=>{const R=e.current;if(!R)return;const q=R.clientWidth||640,S=R.clientHeight||360,E=new gA;E.background=new qe("#060913"),n.current=E;const F=new hn(48,q/S,.1,100);F.position.set(0,1.4,5.2),F.lookAt(0,0,0),r.current=F;const O=new mA({antialias:!0,preserveDrawingBuffer:!0});O.setSize(q,S),O.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),R.innerHTML="",R.appendChild(O.domElement),i.current=O;const z=new MA("#ffffff",.65);E.add(z);const B=new SA("#00f2ff",42,24);B.position.set(3.5,4,4),E.add(B),y.current=B;const H=new bA("#8b5cf6",2.2);H.position.set(-4,3,-3),E.add(H);const L=new TA(12,16,"#00f2ff","#1e293b");L.position.y=-1.75,E.add(L);let _=0;const D=new EA,G=()=>{_=requestAnimationFrame(G);const ne=D.getDelta();if(m.current)for(const we of d.current){const Z=s.current.get(we.id);Z&&we.spinSpeed&&(Z.rotation.y+=ne*.8*we.spinSpeed,Z.rotation.x+=ne*.25*we.spinSpeed)}O.render(E,F)};G();const ee=()=>{if(!e.current||!i.current||!r.current)return;const ne=e.current.clientWidth||640,we=e.current.clientHeight||360;r.current.aspect=ne/we,r.current.updateProjectionMatrix(),i.current.setSize(ne,we)};return window.addEventListener("resize",ee),()=>{window.removeEventListener("resize",ee),cancelAnimationFrame(_),O.dispose(),s.current.clear()}},[]),$.useEffect(()=>{var S,E;const R=n.current;if(!R)return;const q=new Set(a.map(F=>F.id));for(const[F,O]of s.current.entries())q.has(F)||(R.remove(O),(S=O.geometry)==null||S.dispose(),(E=O.material)==null||E.dispose(),s.current.delete(F));for(const F of a){let O=s.current.get(F.id);if(O)O.material.color.set(F.color),O.material.metalness=F.metalness,O.material.wireframe=F.wireframe;else{let z;F.shape==="cube"?z=new Gs(1.3,1.3,1.3):F.shape==="sphere"?z=new zh(.9,32,32):F.shape==="cone"?z=new Fh(.95,1.7,28):F.shape==="cylinder"?z=new Sc(1.6,1.8,.28,36):z=new Bh(.85,.26,120,18);const B=new yA({color:F.color,metalness:F.metalness,roughness:.25,wireframe:F.wireframe});O=new Kn(z,B),R.add(O),s.current.set(F.id,O)}O.position.set(F.x,F.y,F.z),O.scale.setScalar(F.scale)}},[a]),$.useEffect(()=>{y.current&&y.current.color.set(h)},[h]);const x=a.find(R=>R.id===l)||a[0]||null,b=R=>{x&&o(q=>q.map(S=>S.id===x.id?{...S,...R}:S))},P=(R,q)=>{const S=`obj_${Date.now()}`,E={id:S,name:`${q} ${a.length+1}`,shape:R,color:R==="cube"?"#8b5cf6":R==="sphere"?"#f59e0b":"#00f2ff",x:Number(((Math.random()-.5)*2.4).toFixed(2)),y:.2,z:Number(((Math.random()-.5)*1.4).toFixed(2)),scale:.85,wireframe:!1,metalness:.5,spinSpeed:1};o(F=>[...F,E]),u(S)},C=()=>{x&&(o(R=>R.filter(q=>q.id!==x.id)),u(""))},T=()=>{if(!i.current||!n.current||!r.current)return;i.current.render(n.current,r.current);const R=i.current.domElement.toDataURL("image/png");w(R),t&&t({title:`3D Render (${(x==null?void 0:x.name)||"Scene"})`,dataUrl:R})};return c.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4",children:[c.jsxs("div",{className:"lg:col-span-8 space-y-3",children:[c.jsxs("div",{className:"relative rounded-2xl overflow-hidden border border-cyan-400/25 bg-[#060913]",children:[c.jsx("div",{ref:e,className:"w-full h-[300px] sm:h-[380px]"}),c.jsx("div",{className:"absolute top-3 left-3 flex flex-wrap gap-1.5",children:c.jsx("span",{className:"px-2.5 py-1 rounded-full bg-black/70 border border-cyan-400/30 text-[10px] font-black uppercase tracking-wider text-cyan-300",children:"Three.js WebGL 3D Engine · 100% Free"})}),c.jsxs("div",{className:"absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2",children:[c.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[c.jsxs("button",{type:"button",onClick:()=>P("cube","3D Cube"),className:"px-2.5 py-1.5 rounded-xl bg-black/75 hover:bg-cyan-500/20 border border-white/15 text-[11px] font-bold inline-flex items-center gap-1",children:[c.jsx(Cd,{size:12})," + Cube"]}),c.jsxs("button",{type:"button",onClick:()=>P("sphere","3D Sphere"),className:"px-2.5 py-1.5 rounded-xl bg-black/75 hover:bg-cyan-500/20 border border-white/15 text-[11px] font-bold inline-flex items-center gap-1",children:[c.jsx(L1,{size:12})," + Sphere"]}),c.jsxs("button",{type:"button",onClick:()=>P("torusKnot","3D Sculpture"),className:"px-2.5 py-1.5 rounded-xl bg-black/75 hover:bg-cyan-500/20 border border-white/15 text-[11px] font-bold inline-flex items-center gap-1",children:[c.jsx(zs,{size:12})," + Sculpture"]}),c.jsxs("button",{type:"button",onClick:()=>P("cone","3D Pyramid"),className:"px-2.5 py-1.5 rounded-xl bg-black/75 hover:bg-cyan-500/20 border border-white/15 text-[11px] font-bold inline-flex items-center gap-1",children:[c.jsx(O1,{size:12})," + Pyramid"]})]}),c.jsxs("div",{className:"flex items-center gap-1.5",children:[c.jsxs("button",{type:"button",onClick:()=>p(R=>!R),className:"px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold inline-flex items-center gap-1",children:[f?c.jsx(_h,{size:12}):c.jsx(Sh,{size:12})," ",f?"Pause":"Animate"]}),c.jsxs("button",{type:"button",onClick:T,className:"px-3 py-1.5 rounded-xl bg-cyan-400 text-black text-[11px] font-black inline-flex items-center gap-1",children:[c.jsx(yh,{size:12})," Render to Timeline"]})]})]})]}),v&&c.jsxs("div",{className:"p-3 rounded-xl bg-white/5 border border-emerald-400/30 flex items-center justify-between gap-3 text-xs",children:[c.jsxs("div",{className:"flex items-center gap-3",children:[c.jsx("img",{src:v,alt:"3D Render",className:"w-20 h-12 rounded-lg object-cover border border-white/15"}),c.jsxs("div",{children:[c.jsx("div",{className:"font-bold text-emerald-300",children:"3D Frame Rendered & Added to Studio Overlay Track"}),c.jsx("div",{className:"text-[11px] text-white/55",children:"100% watermark-free WebGL PNG render."})]})]}),c.jsx("a",{href:v,download:"aura-3d-render.png",className:"px-3 py-1.5 rounded-lg bg-emerald-400 text-black font-bold text-[11px]",children:"Download PNG"})]})]}),c.jsxs("div",{className:"lg:col-span-4 rounded-2xl bg-[#0e1424] border border-white/10 p-4 space-y-4",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsxs("h4",{className:"text-xs font-black uppercase tracking-wider text-cyan-300 flex items-center gap-1.5",children:[c.jsx(Fx,{size:14})," 3D Scene Objects (",a.length,")"]}),c.jsxs("label",{className:"inline-flex items-center gap-1.5 text-[10px] text-white/65",children:["Key Light",c.jsx("input",{type:"color",value:h,onChange:R=>g(R.target.value),className:"w-5 h-5 rounded bg-transparent border-0 cursor-pointer"})]})]}),c.jsx("div",{className:"flex flex-wrap gap-1.5",children:a.map(R=>c.jsx("button",{type:"button",onClick:()=>u(R.id),className:`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${(x==null?void 0:x.id)===R.id?"bg-cyan-400/20 border-cyan-400 text-cyan-200":"bg-white/5 border-white/10 text-white/65"}`,children:R.name},R.id))}),x&&c.jsxs("div",{className:"space-y-3 pt-2 border-t border-white/10 text-xs",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("span",{className:"font-bold text-white",children:x.name}),c.jsxs("button",{type:"button",onClick:C,className:"text-red-400 hover:text-red-300 inline-flex items-center gap-1 text-[11px]",children:[c.jsx(hc,{size:12})," Remove"]})]}),c.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[c.jsxs("label",{className:"text-[11px] text-white/60",children:["Material Color",c.jsx("input",{type:"color",value:x.color,onChange:R=>b({color:R.target.value}),className:"mt-1 block w-full h-8 rounded-lg bg-black/40 border border-white/15 cursor-pointer"})]}),c.jsxs("label",{className:"text-[11px] text-white/60 flex flex-col justify-between",children:["Wireframe Mode",c.jsx("button",{type:"button",onClick:()=>b({wireframe:!x.wireframe}),className:`mt-1 h-8 rounded-lg border font-bold text-[11px] ${x.wireframe?"bg-cyan-400 text-black border-cyan-400":"bg-white/5 text-white border-white/15"}`,children:x.wireframe?"Wireframe ON":"Solid Shaded"})]})]}),[{key:"x",label:"Position X",min:-3,max:3,step:.1},{key:"y",label:"Position Y",min:-2,max:2.5,step:.1},{key:"scale",label:"Scale",min:.3,max:2.5,step:.05},{key:"spinSpeed",label:"Animation Spin Speed",min:0,max:4,step:.1},{key:"metalness",label:"Metallic Reflection",min:0,max:1,step:.05}].map(R=>c.jsxs("div",{children:[c.jsxs("div",{className:"flex justify-between text-[10px] text-white/60 mb-0.5",children:[c.jsx("span",{children:R.label}),c.jsx("span",{className:"font-mono text-cyan-300",children:x[R.key]})]}),c.jsx("input",{type:"range",min:R.min,max:R.max,step:R.step,value:x[R.key],onChange:q=>b({[R.key]:Number(q.target.value)}),className:"w-full accent-cyan-400"})]},R.key)),c.jsxs("button",{type:"button",onClick:()=>b({x:0,y:.2,z:0,scale:1,spinSpeed:1}),className:"w-full py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] text-white/75 inline-flex items-center justify-center gap-1",children:[c.jsx(J1,{size:12})," Reset Transform"]})]})]})]})}const CA=[{id:"c_vid1",track:"video",label:"Intro Reveal.mp4",start:0,duration:6,speed:1,transition:"Cross Dissolve",chromaKey:!1,color:"from-cyan-500/80 to-blue-600/80"},{id:"c_vid2",track:"video",label:"Product Hero Shot.mp4",start:6,duration:7,speed:1.25,transition:"Zoom Cut",chromaKey:!1,color:"from-violet-500/80 to-indigo-600/80"},{id:"c_ov1",track:"overlay",label:"3D Logo Badge",start:2,duration:8,speed:1,transition:"Fade In",chromaKey:!0,color:"from-amber-400/80 to-orange-500/80"},{id:"c_aud1",track:"audio",label:"Cinematic Beat (Free).mp3",start:0,duration:13,speed:1,transition:"None",chromaKey:!1,color:"from-emerald-500/80 to-teal-600/80"},{id:"c_txt1",track:"text",label:'Auto-Caption: "Welcome to Aura AI.com!"',start:1,duration:5,speed:1,transition:"Pop",chromaKey:!1,color:"from-pink-500/80 to-rose-500/80"}],_g=[{id:"none",label:"Original",css:""},{id:"cinema",label:"Cinema Teal",css:"contrast(1.18) saturate(1.22) sepia(0.08)"},{id:"cyber",label:"Cyber Neon",css:"contrast(1.25) saturate(1.55) hue-rotate(14deg)"},{id:"vintage",label:"Film Vintage",css:"sepia(0.38) contrast(1.08) brightness(0.95)"},{id:"crisp",label:"Crisp HD",css:"brightness(1.08) contrast(1.12) saturate(1.1)"}];function RA({incomingVideo:t=null}){var U;const{trackTelemetry:e}=js(),n=$.useRef(null),[i,r]=$.useState(()=>typeof window<"u"&&window.innerWidth<900?"mobile":"desktop"),[s,a]=$.useState("video"),[o,l]=$.useState("Aura AI.com Video Project"),[u,f]=$.useState(t),[p,h]=$.useState("16:9"),[g,v]=$.useState(CA),[w,m]=$.useState("c_vid1"),[d,y]=$.useState(2.5),[x,b]=$.useState(!1),[P,C]=$.useState(""),[T,R]=$.useState("none"),[q,S]=$.useState("cinema"),[E,F]=$.useState(105),[O,z]=$.useState(108),[B,H]=$.useState(112),[L,_]=$.useState(0),[D,G]=$.useState(!1),[ee,ne]=$.useState("AURA AI.COM · 100% FREE CREATOR"),[we,Z]=$.useState([{time:0,scale:1,opacity:1},{time:6,scale:1.12,opacity:1}]),[ie,ue]=$.useState(""),[de,Le]=$.useState("timeline");$.useEffect(()=>{t&&(f(t),t.title&&l(t.title))},[t]),$.useEffect(()=>{const k=()=>{window.innerWidth<900?r("mobile"):r("desktop")};return window.addEventListener("resize",k),()=>window.removeEventListener("resize",k)},[]),$.useEffect(()=>{if(!x)return;const k=setInterval(()=>{y(Y=>Y>=14?0:Number((Y+.1).toFixed(1)))},100);return()=>clearInterval(k)},[x]);const ae=g.find(k=>k.id===w)||g[0],Oe=k=>{ae&&v(Y=>Y.map(K=>K.id===ae.id?{...K,...k}:K))},Ve=()=>{if(!ae||ae.duration<=1.2)return;const k=Number((ae.duration/2).toFixed(1)),Y={...ae,duration:k,label:`${ae.label} (A)`},K={...ae,id:`c_${Date.now()}`,start:Number((ae.start+k).toFixed(1)),duration:Number((ae.duration-k).toFixed(1)),label:`${ae.label} (B)`};v(se=>se.flatMap(oe=>oe.id===ae.id?[Y,K]:[oe])),e("studio_split_clip",{assetId:"studio",featureKey:"timeline_edit",clipId:ae.id})},De=()=>{const k=`c_cap_${Date.now()}`;v(Y=>[...Y,{id:k,track:"text",label:`Auto-Caption (${d.toFixed(1)}s): "Zero Pro Locks — 100% Free!"`,start:d,duration:4.5,speed:1,transition:"Bounce",chromaKey:!1,color:"from-pink-500/80 to-fuchsia-600/80"}]),m(k),ue("Auto-Captions generated and placed on Track 4 (Text/Captions).")},I=()=>{Z(k=>[...k,{time:Number(d.toFixed(1)),scale:1.15,opacity:1}]),ue(`Keyframe added at ${d.toFixed(1)}s.`)},Te=k=>{var he;const Y=(he=k.target.files)==null?void 0:he[0];if(!Y)return;const K=URL.createObjectURL(Y);C(K);const se=Y.type.startsWith("video");R(se?"video":"image"),se||a("photo");const oe=`c_up_${Date.now()}`;v(Be=>[...Be,{id:oe,track:se?"video":"overlay",label:Y.name,start:d,duration:5,speed:1,transition:"Cross Dissolve",chromaKey:!1,color:se?"from-cyan-500/80 to-indigo-600/80":"from-amber-500/80 to-pink-600/80"}]),m(oe)},be=({title:k,dataUrl:Y})=>{C(Y),R("image");const K=`c_3d_${Date.now()}`;v(se=>[...se,{id:K,track:"overlay",label:k,start:d,duration:6,speed:1,transition:"3D Spin",chromaKey:!0,color:"from-cyan-400/90 to-violet-500/90"}]),m(K),ue(`"${k}" added directly to the Overlay Track!`)},ke=async()=>{try{await nt.post("/api/studio/projects",{title:o,mode:s,aspectRatio:p,timelineState:{clips:g,activeFilter:q,brightness:E,contrast:O,saturation:B,overlayText:ee,keyframes:we}}),ue("Project saved cleanly to backend (100% Free — Zero Paywalls)."),e("studio_save_project",{assetId:"studio",title:o})}catch(k){ue(`Saved locally (${k.message}).`)}},Me=()=>{const k=n.current||document.createElement("canvas");k.width=p==="9:16"?720:1280,k.height=p==="9:16"?1280:p==="1:1"?1080:720;const Y=k.getContext("2d");if(!Y)return;const K=Y.createLinearGradient(0,0,k.width,k.height);K.addColorStop(0,D?"#00000000":"#090f24"),K.addColorStop(1,D?"#00000000":"#1b1038"),Y.fillStyle=K,Y.fillRect(0,0,k.width,k.height),Y.fillStyle="#00f2ff",Y.font="bold 28px system-ui",Y.fillText(o,48,72),Y.fillStyle="#ffffff",Y.font="bold 42px system-ui",Y.fillText(ee,48,k.height-80);const se=document.createElement("a");se.href=k.toDataURL("image/png"),se.download=`${o.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-free-export.png`,se.click(),ue("Exported watermark-free high-res frame! All tools remain 100% free."),e("studio_export",{assetId:"studio",featureKey:"export_media"})},We=`${((U=_g.find(k=>k.id===q))==null?void 0:U.css)||""} brightness(${E}%) contrast(${O}%) saturate(${B}%) blur(${L}px)`,Re=c.jsxs("div",{className:"relative rounded-2xl overflow-hidden border border-white/10 bg-black flex items-center justify-center min-h-[260px] sm:min-h-[340px]",children:[c.jsx("canvas",{ref:n,className:"hidden"}),c.jsxs("div",{className:`relative overflow-hidden flex items-center justify-center transition-all ${p==="9:16"?"w-[210px] h-[340px]":p==="1:1"?"w-[310px] h-[310px]":"w-full h-[300px] sm:h-[340px]"} ${D?"bg-[repeating-conic-gradient(#1f2937_0%_25%,#0f172a_0%_50%)] bg-[length:16px_16px]":"bg-gradient-to-br from-[#0b132b] via-[#131836] to-[#1e1035]"}`,children:[P&&T==="video"?c.jsx("video",{src:P,controls:!0,style:{filter:We},className:"w-full h-full object-contain"}):P&&T==="image"?c.jsx("img",{src:P,alt:"Studio preview",style:{filter:We,mixBlendMode:D?"screen":"normal"},className:"w-full h-full object-contain"}):c.jsxs("div",{className:"text-center p-6 space-y-2",style:{filter:We},children:[c.jsx("div",{className:"w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center text-black shadow-lg",children:c.jsx(Bi,{size:30})}),c.jsx("div",{className:"font-black text-base text-white",children:(ae==null?void 0:ae.label)||"Aura AI.com Canvas"}),c.jsxs("div",{className:"text-xs text-cyan-300 font-mono",children:["Playhead ",d.toFixed(1),"s · Speed ",(ae==null?void 0:ae.speed)||1,"x · Transition: ",(ae==null?void 0:ae.transition)||"None"]}),(ae==null?void 0:ae.chromaKey)&&c.jsx("span",{className:"inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold",children:"Chroma Key Green-Screen Active"})]}),ee&&c.jsx("div",{className:"absolute bottom-4 left-4 right-4 text-center pointer-events-none",children:c.jsx("span",{className:"inline-block px-3.5 py-1.5 rounded-xl bg-black/70 border border-cyan-400/40 text-xs sm:text-sm font-black tracking-wide text-white shadow-xl",children:ee})})]}),c.jsx("div",{className:"absolute top-3 left-3 flex items-center gap-2",children:c.jsx("span",{className:"px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-black uppercase",children:"100% Free · Zero Pro Locks"})}),c.jsx("div",{className:"absolute top-3 right-3 flex items-center gap-1.5",children:["16:9","9:16","1:1"].map(k=>c.jsx("button",{type:"button",onClick:()=>h(k),className:`px-2 py-1 rounded-lg text-[10px] font-bold ${p===k?"bg-cyan-400 text-black":"bg-black/60 text-white/70 border border-white/10"}`,children:k},k))})]}),N=c.jsxs("div",{className:"rounded-2xl bg-[#0b1020] border border-white/10 p-3.5 space-y-3",children:[c.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsxs("button",{type:"button",onClick:()=>b(k=>!k),className:"px-3 py-1.5 rounded-xl bg-cyan-400 text-black font-black text-xs inline-flex items-center gap-1",children:[x?c.jsx(_h,{size:13}):c.jsx(Sh,{size:13})," ",x?"Pause":"Play"]}),c.jsxs("span",{className:"font-mono text-xs text-cyan-300",children:[d.toFixed(1),"s / 14.0s"]}),c.jsxs("button",{type:"button",onClick:Ve,className:"px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] font-bold inline-flex items-center gap-1",children:[c.jsx(lm,{size:12})," Split"]}),c.jsxs("button",{type:"button",onClick:I,className:"px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] font-bold inline-flex items-center gap-1",children:[c.jsx(zs,{size:12})," + Keyframe (",we.length,")"]}),c.jsxs("button",{type:"button",onClick:De,className:"px-2.5 py-1.5 rounded-xl bg-violet-500/20 hover:bg-violet-500/35 border border-violet-400/35 text-violet-200 text-[11px] font-bold inline-flex items-center gap-1",children:[c.jsx(sm,{size:12})," Auto-Captions"]})]}),c.jsxs("label",{className:"px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold cursor-pointer inline-flex items-center gap-1.5",children:[c.jsx(Wx,{size:12})," Import Video / Photo",c.jsx("input",{type:"file",accept:"video/*,image/*",onChange:Te,className:"hidden"})]})]}),c.jsx("input",{type:"range",min:"0",max:"14",step:"0.1",value:d,onChange:k=>y(Number(k.target.value)),className:"w-full accent-cyan-400"}),c.jsx("div",{className:"space-y-2 overflow-x-auto studio-scroll pb-1",children:[{key:"video",label:"V1 Video",icon:Bi},{key:"overlay",label:"V2 Overlay/3D",icon:Fx},{key:"audio",label:"A1 Audio",icon:$1},{key:"text",label:"T1 Captions",icon:sS}].map(k=>{const Y=g.filter(K=>K.track===k.key);return c.jsxs("div",{className:"flex items-center gap-2 min-w-[540px]",children:[c.jsxs("div",{className:"w-28 shrink-0 text-[10px] font-bold text-white/60 flex items-center gap-1.5 px-2 py-2 rounded-lg bg-white/[0.03]",children:[c.jsx(k.icon,{size:12,className:"text-cyan-400"})," ",k.label]}),c.jsxs("div",{className:"flex-1 relative h-10 rounded-xl bg-black/50 border border-white/5 overflow-hidden",children:[c.jsx("div",{className:"absolute top-0 bottom-0 w-0.5 bg-cyan-400 z-20 pointer-events-none",style:{left:`${d/14*100}%`}}),Y.map(K=>c.jsx("button",{type:"button",onClick:()=>m(K.id),style:{left:`${K.start/14*100}%`,width:`${Math.max(8,K.duration/14*100)}%`},className:`absolute top-1 bottom-1 rounded-lg bg-gradient-to-r ${K.color} px-2 text-left text-[10px] font-bold text-white truncate transition-all ${(ae==null?void 0:ae.id)===K.id?"ring-2 ring-white shadow-lg z-10":"opacity-85 hover:opacity-100"}`,children:K.label},K.id))]})]},k.key)})})]}),M=c.jsxs("div",{className:"rounded-2xl bg-[#0e1424] border border-white/10 p-4 space-y-4 text-xs",children:[c.jsxs("div",{className:"font-black uppercase tracking-wider text-cyan-300 flex items-center gap-1.5",children:[c.jsx(nS,{size:14})," Free Inspector (No Pro Locks)"]}),ae&&c.jsxs("div",{className:"space-y-3 pb-3 border-b border-white/10",children:[c.jsxs("div",{className:"font-bold text-white truncate",children:["Selected: ",ae.label]}),c.jsxs("div",{children:[c.jsxs("div",{className:"flex justify-between text-[11px] text-white/60",children:[c.jsx("span",{children:"Speed Curve"}),c.jsxs("span",{className:"font-mono text-cyan-300",children:[ae.speed,"x"]})]}),c.jsx("input",{type:"range",min:"0.25",max:"4",step:"0.25",value:ae.speed,onChange:k=>Oe({speed:Number(k.target.value)}),className:"w-full accent-cyan-400"})]}),c.jsxs("div",{children:[c.jsxs("div",{className:"flex justify-between text-[11px] text-white/60",children:[c.jsx("span",{children:"Trim Duration"}),c.jsxs("span",{className:"font-mono text-cyan-300",children:[ae.duration,"s"]})]}),c.jsx("input",{type:"range",min:"1",max:"14",step:"0.5",value:ae.duration,onChange:k=>Oe({duration:Number(k.target.value)}),className:"w-full accent-cyan-400"})]}),c.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[c.jsx("select",{value:ae.transition,onChange:k=>Oe({transition:k.target.value}),className:"px-2 py-1.5 rounded-lg bg-black/50 border border-white/15 text-[11px] text-white",children:["None","Cross Dissolve","Zoom Cut","Whip Pan","Glitch Flash","3D Spin"].map(k=>c.jsx("option",{value:k,children:k},k))}),c.jsxs("button",{type:"button",onClick:()=>Oe({chromaKey:!ae.chromaKey}),className:`px-2 py-1.5 rounded-lg border text-[11px] font-bold ${ae.chromaKey?"bg-emerald-500 text-black border-emerald-400":"bg-white/5 text-white border-white/15"}`,children:["Chroma Key ",ae.chromaKey?"ON":"OFF"]})]})]}),c.jsxs("div",{className:"space-y-2.5",children:[c.jsxs("div",{className:"font-bold text-white/80 flex items-center gap-1.5",children:[c.jsx(Pd,{size:13,className:"text-violet-400"})," Filters, Retouch & BG Removal"]}),c.jsx("div",{className:"flex flex-wrap gap-1.5",children:_g.map(k=>c.jsx("button",{type:"button",onClick:()=>S(k.id),className:`px-2.5 py-1 rounded-lg text-[10px] font-bold ${q===k.id?"bg-cyan-400 text-black":"bg-white/5 text-white/70"}`,children:k.label},k.id))}),c.jsx("button",{type:"button",onClick:()=>G(k=>!k),className:`w-full py-2 rounded-xl border text-[11px] font-bold ${D?"bg-emerald-500/20 border-emerald-400 text-emerald-200":"bg-white/5 border-white/15 text-white/80"}`,children:D?"✓ Smart Background Removal Active (Free)":"Enable Smart Background Removal (Free)"}),[{label:"Brightness",val:E,set:F,min:50,max:160},{label:"Contrast",val:O,set:z,min:50,max:170},{label:"Saturation",val:B,set:H,min:0,max:200},{label:"Skin Retouch Smooth",val:L,set:_,min:0,max:5}].map(k=>c.jsxs("div",{children:[c.jsxs("div",{className:"flex justify-between text-[10px] text-white/55",children:[c.jsx("span",{children:k.label}),c.jsx("span",{className:"font-mono text-cyan-300",children:k.val})]}),c.jsx("input",{type:"range",min:k.min,max:k.max,value:k.val,onChange:Y=>k.set(Number(Y.target.value)),className:"w-full accent-violet-400"})]},k.label)),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[10px] text-white/55 mb-1",children:"Live Title / Auto-Caption Text"}),c.jsx("input",{type:"text",value:ee,onChange:k=>ne(k.target.value),className:"w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs text-white"})]})]})]});return c.jsxs("div",{className:"space-y-4 pb-20 md:pb-8",children:[c.jsxs("div",{className:"rounded-2xl bg-[#0e1424] border border-white/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3",children:[c.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[c.jsx("img",{src:"./icons/aura-icon.svg",alt:"Aura Studio",className:"w-8 h-8 rounded-xl shrink-0"}),c.jsx("input",{type:"text",value:o,onChange:k=>l(k.target.value),className:"bg-transparent font-black text-sm sm:text-base text-white outline-none border-b border-transparent focus:border-cyan-400 truncate max-w-[200px] sm:max-w-xs"})]}),c.jsx("div",{className:"flex items-center gap-1 p-1 rounded-xl bg-black/50 border border-white/10",children:[{id:"video",label:"Video Editor",icon:Bi},{id:"photo",label:"Photo Retouch",icon:Va},{id:"3d",label:"3D Engine",icon:Cd}].map(k=>c.jsxs("button",{type:"button",onClick:()=>a(k.id),className:`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all ${s===k.id?"bg-cyan-400 text-black":"text-white/65 hover:text-white"}`,children:[c.jsx(k.icon,{size:13})," ",k.label]},k.id))}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsxs("div",{className:"hidden sm:flex items-center gap-1 p-1 rounded-xl bg-black/40 border border-white/10",children:[c.jsxs("button",{type:"button",onClick:()=>r("desktop"),className:`px-2 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 ${i==="desktop"?"bg-white/15 text-cyan-300":"text-white/50"}`,title:"Desktop / Laptop Pro Layout",children:[c.jsx(H1,{size:13})," Desktop"]}),c.jsxs("button",{type:"button",onClick:()=>r("mobile"),className:`px-2 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 ${i==="mobile"?"bg-white/15 text-cyan-300":"text-white/50"}`,title:"Mobile CapCut Layout",children:[c.jsx(iS,{size:13})," Mobile"]})]}),c.jsxs("button",{type:"button",onClick:ke,className:"px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1",children:[c.jsx(jx,{size:13})," Save"]}),c.jsxs("button",{type:"button",onClick:Me,className:"px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 text-black text-xs font-black inline-flex items-center gap-1",children:[c.jsx(Ya,{size:13})," Download"]}),c.jsxs("button",{type:"button",onClick:()=>{var Y;const k=window.location.href;navigator.share?navigator.share({title:o,url:k}).catch(()=>{}):((Y=navigator.clipboard)==null||Y.writeText(k).catch(()=>{}),ue("Project share link copied to clipboard!"))},className:"px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1",children:[c.jsx(Hx,{size:13})," Share"]})]})]}),u&&c.jsx(Ah,{video:u,onChangeVideo:f}),ie&&c.jsxs("div",{className:"px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-xs text-emerald-200 flex items-center justify-between",children:[c.jsx("span",{children:ie}),c.jsx("button",{type:"button",onClick:()=>ue(""),className:"text-white/60 hover:text-white",children:"✕"})]}),s==="3d"?c.jsx(AA,{onRenderToTimeline:be}):i==="mobile"?c.jsxs("div",{className:"max-w-md mx-auto space-y-3 pb-16",children:[Re,de==="timeline"&&N,(de==="edit"||de==="effects"||de==="text")&&M,c.jsx("div",{className:"fixed bottom-16 md:bottom-4 left-1/2 -translate-x-1/2 w-[94%] max-w-md z-40 rounded-2xl bg-[#0e1424]/95 border border-cyan-400/30 backdrop-blur-xl px-2 py-2 grid grid-cols-5 gap-1 shadow-2xl",children:[{id:"timeline",label:"Timeline",icon:Bi,action:()=>Le("timeline")},{id:"edit",label:"Split/Speed",icon:lm,action:()=>Le("edit")},{id:"effects",label:"BG/Filter",icon:Pd,action:()=>Le("effects")},{id:"text",label:"Captions",icon:sm,action:()=>{De(),Le("timeline")}},{id:"3d",label:"3D Engine",icon:Cd,action:()=>a("3d")}].map(k=>c.jsxs("button",{type:"button",onClick:k.action,className:`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold gap-1 ${de===k.id?"bg-cyan-400 text-black":"text-white/75 hover:bg-white/10"}`,children:[c.jsx(k.icon,{size:15}),c.jsx("span",{children:k.label})]},k.id))})]}):c.jsxs("div",{className:"space-y-4",children:[c.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4",children:[c.jsx("div",{className:"lg:col-span-8",children:Re}),c.jsx("div",{className:"lg:col-span-4",children:M})]}),N]})]})}const NA=[{id:"anime",label:"Anime Cel Art"},{id:"3d-render",label:"3D Neon Render"},{id:"cinematic",label:"Cinematic"},{id:"cyberpunk",label:"Cyberpunk"},{id:"product-showcase",label:"Product Showcase"}];function PA(){const[t,e]=$.useState("Glowing cyberpunk anime skyline with floating golden emblem"),[n,i]=$.useState("anime"),[r,s]=$.useState(null),[a,o]=$.useState(""),[l,u]=$.useState(105),[f,p]=$.useState(110),[h,g]=$.useState(115),[v,w]=$.useState(!1),[m,d]=$.useState(!1),y=async C=>{if(C.preventDefault(),!!t.trim()){d(!0);try{const T=await nt.post("/api/aura/generate/image",{prompt:t,style:n});s(T.asset),o("")}finally{d(!1)}}},x=C=>{var R;const T=(R=C.target.files)==null?void 0:R[0];T&&(o(URL.createObjectURL(T)),s(null))},b=a||(r==null?void 0:r.dataUrl)||"",P=`brightness(${l}%) contrast(${f}%) saturate(${h}%)`;return c.jsxs("div",{className:"space-y-5 pb-16",children:[c.jsxs("div",{className:"rounded-3xl bg-[#0e1424] border border-white/10 p-5 flex flex-wrap items-center justify-between gap-3",children:[c.jsxs("div",{children:[c.jsxs("h1",{className:"text-xl font-black text-white flex items-center gap-2",children:[c.jsx(Va,{size:20,className:"text-cyan-400"})," Image & Media Creator"]}),c.jsx("p",{className:"text-xs text-white/55",children:"100% built-in zero-API artwork generation, photo retouching, and background removal."})]}),c.jsxs("label",{className:"px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer inline-flex items-center gap-1.5",children:[c.jsx(Wx,{size:14})," Upload Photo to Edit",c.jsx("input",{type:"file",accept:"image/*",onChange:x,className:"hidden"})]})]}),c.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5",children:[c.jsxs("form",{onSubmit:y,className:"lg:col-span-5 rounded-3xl bg-[#0e1424] border border-white/10 p-5 space-y-4",children:[c.jsxs("h2",{className:"text-xs font-black uppercase tracking-wider text-cyan-300 flex items-center gap-1.5",children:[c.jsx(zs,{size:14})," Built-In Visual Generator"]}),c.jsx("textarea",{rows:3,dir:"auto",value:t,onChange:C=>e(C.target.value),className:"w-full px-3.5 py-2.5 rounded-xl bg-black/55 border border-white/15 text-sm text-white outline-none focus:border-cyan-400",placeholder:"Describe any anime scene, poster, logo, or 3D visual..."}),c.jsx("div",{className:"flex flex-wrap gap-1.5",children:NA.map(C=>c.jsx("button",{type:"button",onClick:()=>i(C.id),className:`px-3 py-1.5 rounded-xl text-xs font-bold ${n===C.id?"bg-cyan-400 text-black":"bg-white/5 text-white/70 hover:bg-white/10"}`,children:C.label},C.id))}),c.jsxs("button",{type:"submit",disabled:m,className:"w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 text-black font-black text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1.5",children:[m?c.jsx(Rs,{size:14,className:"animate-spin"}):c.jsx(Pd,{size:14}),"Generate Visual Instantly"]}),c.jsxs("div",{className:"pt-3 border-t border-white/10 space-y-3 text-xs",children:[c.jsx("div",{className:"font-bold text-white/80",children:"Live Color & Retouch Adjustments"}),[{label:"Brightness",val:l,set:u,min:50,max:160},{label:"Contrast",val:f,set:p,min:50,max:170},{label:"Saturation",val:h,set:g,min:0,max:200}].map(C=>c.jsxs("div",{children:[c.jsxs("div",{className:"flex justify-between text-[11px] text-white/60",children:[c.jsx("span",{children:C.label}),c.jsxs("span",{className:"font-mono text-cyan-300",children:[C.val,"%"]})]}),c.jsx("input",{type:"range",min:C.min,max:C.max,value:C.val,onChange:T=>C.set(Number(T.target.value)),className:"w-full accent-cyan-400"})]},C.label)),c.jsx("button",{type:"button",onClick:()=>w(C=>!C),className:`w-full py-2 rounded-xl border text-xs font-bold ${v?"bg-emerald-500/20 border-emerald-400 text-emerald-200":"bg-white/5 border-white/15 text-white/75"}`,children:v?"✓ Smart Background Cutout ON":"Toggle Smart Background Cutout"})]})]}),c.jsxs("div",{className:"lg:col-span-7 rounded-3xl bg-[#0e1424] border border-white/10 p-5 flex flex-col justify-between gap-4",children:[c.jsx("div",{className:`flex-1 min-h-[340px] rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden p-4 ${v?"bg-[repeating-conic-gradient(#1f2937_0%_25%,#0f172a_0%_50%)] bg-[length:16px_16px]":"bg-black/60"}`,children:b?c.jsx("img",{src:b,alt:"Created visual",style:{filter:P,mixBlendMode:v?"screen":"normal"},className:"max-h-[420px] w-auto object-contain rounded-xl"}):c.jsxs("div",{className:"text-center text-xs text-white/45 space-y-2",children:[c.jsx(Va,{size:36,className:"mx-auto opacity-35"}),c.jsx("p",{children:"Generate an instant visual on the left or upload a photo to edit."})]})}),b&&c.jsx("div",{className:"flex justify-end",children:c.jsxs("a",{href:b,download:"aura-ai-media.svg",className:"px-4 py-2 rounded-xl bg-cyan-400 text-black font-black text-xs inline-flex items-center gap-1.5",children:[c.jsx(Ya,{size:14})," Download High-Res Media"]})})]})]})]})}function LA({onOpenProject:t,onCreateNewVideoPage:e}){const[n,i]=$.useState([]),[r,s]=$.useState(!0),a=async()=>{s(!0);let l=[];try{const u=JSON.parse(localStorage.getItem("aura_local_projects_v1")||"[]");Array.isArray(u)&&(l=u)}catch{l=[]}try{const u=await nt.get("/api/studio/projects"),f=Array.isArray(u.projects)?u.projects:[],p=new Set(f.map(h=>h.id));i([...f,...l.filter(h=>!p.has(h.id))])}catch{i(l)}finally{s(!1)}};$.useEffect(()=>{a()},[]);const o=async l=>{if(String(l).startsWith("local_"))try{const u=JSON.parse(localStorage.getItem("aura_local_projects_v1")||"[]");localStorage.setItem("aura_local_projects_v1",JSON.stringify(u.filter(f=>f.id!==l)))}catch{}else await nt.del(`/api/studio/projects/${l}`).catch(()=>{});a()};return c.jsxs("div",{className:"space-y-5 pb-16",children:[c.jsxs("div",{className:"rounded-3xl bg-[#0e1424] border border-white/10 p-5 flex flex-wrap items-center justify-between gap-3",children:[c.jsxs("div",{children:[c.jsxs("h1",{className:"text-xl font-black text-white flex items-center gap-2",children:[c.jsx(Ox,{size:20,className:"text-cyan-400"})," Saved Projects"]}),c.jsx("p",{className:"text-xs text-white/55",children:"Every video, anime, and 3D project saved from your Aura AI.com workspace."})]}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsxs("button",{type:"button",onClick:()=>void a(),className:"px-3 py-2 rounded-xl bg-white/10 text-xs font-bold inline-flex items-center gap-1",children:[c.jsx(Bx,{size:13,className:r?"animate-spin":""})," Refresh"]}),c.jsxs("button",{type:"button",onClick:e,className:"px-4 py-2 rounded-xl bg-cyan-400 text-black font-black text-xs inline-flex items-center gap-1.5",children:[c.jsx(Ki,{size:14})," New Video Page"]})]})]}),r?c.jsx("div",{className:"p-8 text-center text-xs text-white/50",children:"Loading saved projects..."}):n.length===0?c.jsxs("div",{className:"rounded-3xl bg-[#0e1424] border border-dashed border-white/15 p-12 text-center space-y-3",children:[c.jsx(Bi,{size:36,className:"mx-auto text-white/30"}),c.jsx("div",{className:"font-bold text-white",children:"No Saved Projects Yet"}),c.jsx("p",{className:"text-xs text-white/50",children:"Generate a video with Aura AI or click Save inside the Video & 3D Creator to see it here."})]}):c.jsx("div",{className:"grid sm:grid-cols-2 lg:grid-cols-3 gap-4",children:n.map(l=>c.jsxs("div",{className:"rounded-2xl bg-[#0e1424] border border-white/10 p-4 flex flex-col justify-between gap-4",children:[c.jsxs("div",{className:"space-y-1.5",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsxs("span",{className:"px-2 py-0.5 rounded-full bg-cyan-400/15 text-cyan-300 text-[10px] font-black uppercase",children:[l.mode||"video"," · ",l.aspectRatio||"16:9"]}),c.jsx("button",{type:"button",onClick:()=>void o(l.id),className:"text-white/40 hover:text-red-400",children:c.jsx(hc,{size:14})})]}),c.jsx("div",{className:"font-black text-base text-white truncate",children:l.title}),c.jsxs("div",{className:"text-[11px] text-white/45 font-mono",children:["Updated ",new Date(l.updatedAt||l.createdAt).toLocaleString()]})]}),c.jsx("button",{type:"button",onClick:()=>t&&t(l),className:"w-full py-2 rounded-xl bg-white/10 hover:bg-cyan-400 hover:text-black text-xs font-black transition-colors",children:"Open Project Page →"})]},l.id))})]})}const Sg={chainId:"0x1248a",chainName:"NexVora Network",nativeCurrency:{name:"NexVora",symbol:"NVX",decimals:18},rpcUrls:["https://rpc.nexvora.network"],blockExplorerUrls:["https://explorer.nexvora.network"]};function kA(){const[t,e]=$.useState(""),[n,i]=$.useState("0.0000"),[r,s]=$.useState(""),[a,o]=$.useState(""),l=async()=>{o("");const u=typeof window<"u"?window.ethereum:null;if(!u){o("No browser EVM wallet detected here. Open inside MetaMask, Trust Wallet, or Coinbase Wallet mobile app.");return}try{const f=await u.request({method:"eth_requestAccounts"}),p=(f==null?void 0:f[0])||"";e(p);try{await u.request({method:"wallet_switchEthereumChain",params:[{chainId:Sg.chainId}]})}catch(m){(m==null?void 0:m.code)===4902&&await u.request({method:"wallet_addEthereumChain",params:[Sg]})}const h=await u.request({method:"eth_chainId"});s(h||"");const g=await u.request({method:"eth_getBalance",params:[p,"latest"]}),v=BigInt(g||"0x0"),w=Number(v/100000000000000n)/1e4;i(w.toFixed(4)),o("Wallet connected and synced with NexVora Network (Chain ID 74890).")}catch(f){o((f==null?void 0:f.message)||"Wallet connection cancelled.")}};return c.jsxs("div",{className:"max-w-4xl mx-auto space-y-5 pb-16",children:[c.jsxs("div",{className:"rounded-3xl bg-[#0e1424] border border-cyan-400/25 p-6 flex flex-wrap items-center justify-between gap-4",children:[c.jsxs("div",{children:[c.jsxs("h1",{className:"text-xl font-black text-white flex items-center gap-2",children:[c.jsx(Nd,{size:20,className:"text-cyan-400"})," Wallet & NVX Coins"]}),c.jsx("p",{className:"text-xs text-white/55 mt-0.5",children:"Connect MetaMask, Trust Wallet, or Coinbase Wallet on NexVora Network (Chain ID 74890 / 0x1248a)."})]}),c.jsxs("button",{type:"button",onClick:()=>void l(),className:"px-5 py-2.5 rounded-2xl bg-cyan-400 text-black font-black text-xs inline-flex items-center gap-2",children:[c.jsx(Nd,{size:14})," ",t?`${t.slice(0,6)}...${t.slice(-4)}`:"Connect EVM Wallet"]})]}),a&&c.jsxs("div",{className:"px-4 py-3 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 text-xs text-cyan-200 flex items-center gap-2",children:[c.jsx(dc,{size:15})," ",a]}),c.jsxs("div",{className:"grid sm:grid-cols-3 gap-4",children:[c.jsxs("div",{className:"rounded-2xl bg-[#0e1424] border border-white/10 p-5",children:[c.jsxs("div",{className:"text-[10px] uppercase tracking-wider text-white/45 flex items-center gap-1",children:[c.jsx(D1,{size:12,className:"text-cyan-400"})," Native Balance"]}),c.jsxs("div",{className:"text-2xl font-black text-white mt-1",children:[n," NVX"]})]}),c.jsxs("div",{className:"rounded-2xl bg-[#0e1424] border border-white/10 p-5",children:[c.jsxs("div",{className:"text-[10px] uppercase tracking-wider text-white/45 flex items-center gap-1",children:[c.jsx(q1,{size:12,className:"text-violet-400"})," Active Network"]}),c.jsx("div",{className:"text-lg font-black text-cyan-300 mt-1",children:r==="0x1248a"?"NexVora (74890)":r?`Chain ${parseInt(r,16)}`:"NexVora Ready"})]}),c.jsxs("div",{className:"rounded-2xl bg-[#0e1424] border border-white/10 p-5",children:[c.jsxs("div",{className:"text-[10px] uppercase tracking-wider text-white/45 flex items-center gap-1",children:[c.jsx(fc,{size:12,className:"text-emerald-400"})," Supply Cap"]}),c.jsx("div",{className:"text-lg font-black text-emerald-300 mt-1",children:"10,000,000 NVX"})]})]}),c.jsxs("div",{className:"rounded-3xl bg-[#0e1424] border border-white/10 p-5 flex flex-wrap items-center justify-between gap-4",children:[c.jsxs("div",{children:[c.jsx("div",{className:"font-bold text-sm text-white",children:"Buy, Sell & Two-Stage Escrow Market"}),c.jsx("p",{className:"text-xs text-white/55",children:"Open the live NexVora Coin Market, Bank Checkout, and Two-Stage Smart Contract Escrow desk."})]}),c.jsxs("a",{href:"https://nova-coin-d74c9.web.app/trade",target:"_blank",rel:"noreferrer",className:"px-4 py-2.5 rounded-xl bg-white/10 hover:bg-cyan-400 hover:text-black text-xs font-black inline-flex items-center gap-1.5 transition-colors",children:["Open NexVora Trade Desk ",c.jsx(C1,{size:14})," ",c.jsx(z1,{size:12})]})]})]})}function DA(){var H;const{user:t,socket:e}=js(),[n,i]=$.useState(null),[r,s]=$.useState(""),[a,o]=$.useState("rbac"),[l,u]=$.useState(""),[f,p]=$.useState(!0),[h,g]=$.useState(null),[v,w]=$.useState(!1),[m,d]=$.useState({name:"",version:"1.0",ollamaModel:"",endpoint:""}),y=async()=>{try{const L=await nt.get("/api/aura/models");g(L)}catch{}},x=async L=>{try{const _=await nt.put("/api/aura/models/select",{modelId:L});g(_),u(_.message||"Active AI model switched immediately.")}catch(_){u(_.message)}},b=async(L,_)=>{try{const D=await nt.put(`/api/aura/plugins/${L}`,{enabled:_});g(D)}catch(D){u(D.message)}},P=async L=>{if(L.preventDefault(),!!m.name.trim())try{const _=await nt.post("/api/aura/models/custom",{...m,engineType:m.ollamaModel?"ollama":"aura-core"});g(_),d({name:"",version:"1.0",ollamaModel:"",endpoint:""}),u(_.message||"Custom model attached & activated!")}catch(_){u(_.message)}},C=async()=>{var L;p(!0);try{const _=await nt.get("/api/rbac/master/overview");i(_),((L=_.subAdmins)==null?void 0:L.length)>0&&!r&&s(_.subAdmins[0].id)}catch(_){u(_.message)}finally{p(!1)}};if($.useEffect(()=>{(t==null?void 0:t.role)==="owner"&&(C(),y())},[t]),$.useEffect(()=>{if(!e||(t==null?void 0:t.role)!=="owner")return;const L=()=>void C();return e.on("guardian:activity",L),e.on("guardian:alert",L),e.on("guardian:snapshot",L),()=>{e.off("guardian:activity",L),e.off("guardian:alert",L),e.off("guardian:snapshot",L)}},[e,t]),(t==null?void 0:t.role)!=="owner")return c.jsxs("div",{className:"rounded-3xl bg-red-950/40 border border-red-500/40 p-8 text-center space-y-2",children:[c.jsx(jl,{size:36,className:"mx-auto text-red-400"}),c.jsx("h2",{className:"text-lg font-black text-white",children:"Isolated Master Owner Panel"}),c.jsx("p",{className:"text-xs text-red-200",children:"This control panel is strictly isolated and invisible to Sub-Admins and Customers."})]});const T=(n==null?void 0:n.subAdmins)||[],R=(n==null?void 0:n.assets)||[],q=T.find(L=>L.id===r)||T[0]||null,S=async(L,_)=>{if(q){u("");try{await nt.put(`/api/rbac/master/sub-admins/${q.id}/asset/${L}`,_),u(`Updated live permissions for ${q.fullName} (${L}).`),await C()}catch(D){u(D.message)}}},E=async L=>{const _=!L.isSuspended;await nt.post(`/api/rbac/master/sub-admins/${L.id}/suspend`,{suspended:_,reason:_?"Instant Master Override Kill-Switch activated by Owner.":""}),u(_?`Suspended ${L.fullName} immediately.`:`Restored ${L.fullName}.`),await C()},F=async(L,_)=>{await nt.put(`/api/contracts/master/${L}/plan`,_),u("Billing plan updated (1/2/3-month cycle & fixed/revenue-share settings saved)."),await C()},O=async(L,_)=>{const D=await nt.post(`/api/contracts/master/${L}/record-payment`,{planCycleMonths:_});u(D.message||"Payment recorded and access extended."),await C()},z=async L=>{await nt.post(`/api/contracts/master/${L}/simulate-expiry`,{}),u("Expired trial/billing cycle — Sub-Admin automatically suspended until payment."),await C()},B=async()=>{var _,D;const L=await nt.post("/api/rbac/master/alerts/test-webhook",{});u(`Test Aura Voice Alert & Webhook triggered (${((D=(_=L.alert)==null?void 0:_.webhookStatus)==null?void 0:D.webhook)||"ready"}).`),await C()};return c.jsxs("div",{className:"space-y-5 pb-20 md:pb-8",children:[c.jsxs("div",{className:"rounded-3xl bg-gradient-to-r from-[#0e1424] via-[#131a30] to-[#1a1030] border border-cyan-400/30 p-5 flex flex-wrap items-center justify-between gap-4",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-400/35 text-[10px] font-black uppercase tracking-widest text-cyan-300 mb-1.5",children:[c.jsx(fc,{size:12})," Isolated Owner Master Control"]}),c.jsx("h1",{className:"text-2xl font-black tracking-tight text-white",children:"RBAC, Security Guardian & Admin Contracts"}),c.jsx("p",{className:"text-xs text-white/55 mt-0.5",children:"Sub-Admins start with an empty workspace. Toggle individual pages & micro-features ON/OFF with instant Master Override."})]}),c.jsxs("div",{className:"flex flex-wrap gap-2",children:[[{id:"rbac",label:`RBAC Toggles (${T.length})`,icon:Bl},{id:"guardian",label:`Security Guardian (${(n==null?void 0:n.unreadAlertCount)||0})`,icon:jl},{id:"contracts",label:"Contracts & Billing",icon:U1}].map(L=>c.jsxs("button",{type:"button",onClick:()=>o(L.id),className:`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 ${a===L.id?"bg-cyan-400 text-black":"bg-white/5 text-white/75 hover:bg-white/10"}`,children:[c.jsx(L.icon,{size:14})," ",L.label]},L.id)),c.jsxs("button",{type:"button",onClick:()=>void C(),className:"px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1",children:[c.jsx(Bx,{size:13,className:f?"animate-spin":""})," Refresh"]})]})]}),l&&c.jsxs("div",{className:"px-4 py-3 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-xs text-emerald-200 flex items-center justify-between",children:[c.jsx("span",{children:l}),c.jsx("button",{type:"button",onClick:()=>u(""),className:"text-white/60 hover:text-white",children:"✕"})]}),c.jsxs("div",{className:"rounded-2xl bg-[#0e1424] border border-cyan-400/30 overflow-hidden",children:[c.jsxs("button",{type:"button",onClick:()=>w(L=>!L),className:"w-full px-4 py-3 flex flex-wrap items-center justify-between gap-2 hover:bg-white/[0.03] transition-colors text-left",children:[c.jsxs("div",{className:"flex items-center gap-2.5 text-xs",children:[c.jsx(I1,{size:15,className:"text-cyan-400 shrink-0"}),c.jsx("span",{className:"font-black uppercase tracking-wider text-white/60",children:"Active AI Model:"}),c.jsx("span",{className:"font-black text-cyan-300",children:h!=null&&h.activeModel?`${h.activeModel.name} (v${h.activeModel.version})`:"Aura AI v3.0 Ultra"}),c.jsxs("span",{className:"px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold",children:[((h==null?void 0:h.plugins)||[]).filter(L=>L.enabled).length,"/",((h==null?void 0:h.plugins)||[]).length," Plugins ON"]})]}),c.jsxs("span",{className:"text-[11px] font-bold text-white/65 inline-flex items-center gap-1",children:["Switch Model / Plugins ",c.jsx(P1,{size:14,className:`transition-transform ${v?"rotate-180":""}`})]})]}),v&&c.jsxs("div",{className:"p-4 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-4 bg-black/35",children:[c.jsxs("div",{className:"lg:col-span-7 space-y-2.5",children:[c.jsx("div",{className:"text-[11px] font-black uppercase tracking-wider text-cyan-300",children:"Available AI Models & Versions (Click to Activate Immediately)"}),c.jsx("div",{className:"grid sm:grid-cols-2 gap-2",children:((h==null?void 0:h.models)||[]).map(L=>{const _=L.id===(h==null?void 0:h.activeModelId);return c.jsxs("button",{type:"button",onClick:()=>void x(L.id),className:`p-3 rounded-xl border text-left transition-all ${_?"bg-cyan-400/20 border-cyan-400 text-white":"bg-white/[0.03] border-white/10 text-white/75 hover:border-white/25"}`,children:[c.jsxs("div",{className:"flex items-center justify-between gap-1 text-xs font-bold",children:[c.jsx("span",{className:"truncate",children:L.name}),c.jsx("span",{className:`text-[9px] px-1.5 py-0.5 rounded-full font-black ${_?"bg-cyan-400 text-black":"bg-white/10 text-white/60"}`,children:_?"ACTIVE":`v${L.version}`})]}),c.jsx("div",{className:"text-[10px] text-white/55 mt-0.5",children:L.badge})]},L.id)})}),c.jsxs("form",{onSubmit:P,className:"grid sm:grid-cols-4 gap-2 pt-2 border-t border-white/10 text-xs",children:[c.jsx("input",{required:!0,placeholder:"Custom Model Name",value:m.name,onChange:L=>d(_=>({..._,name:L.target.value})),className:"px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-white"}),c.jsx("input",{placeholder:"Version (e.g. 4.0)",value:m.version,onChange:L=>d(_=>({..._,version:L.target.value})),className:"px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-white"}),c.jsx("input",{placeholder:"Ollama Tag / Endpoint",value:m.ollamaModel,onChange:L=>d(_=>({..._,ollamaModel:L.target.value})),className:"px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-white"}),c.jsxs("button",{type:"submit",className:"px-3 py-1.5 rounded-lg bg-cyan-400 text-black font-black inline-flex items-center justify-center gap-1",children:[c.jsx(Ki,{size:12})," Attach Model"]})]})]}),c.jsxs("div",{className:"lg:col-span-5 space-y-2",children:[c.jsx("div",{className:"text-[11px] font-black uppercase tracking-wider text-violet-300",children:"Attached Plugins & Toolsets"}),c.jsx("div",{className:"space-y-1.5",children:((h==null?void 0:h.plugins)||[]).map(L=>c.jsxs("div",{className:"px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-2 text-xs",children:[c.jsxs("div",{className:"min-w-0",children:[c.jsx("div",{className:"font-bold text-white truncate",children:L.name}),c.jsx("div",{className:"text-[10px] text-white/45",children:L.category})]}),c.jsx("button",{type:"button",onClick:()=>void b(L.id,!L.enabled),className:`px-2.5 py-0.5 rounded-full text-[10px] font-black shrink-0 ${L.enabled?"bg-emerald-400 text-black":"bg-white/10 text-white/55"}`,children:L.enabled?"ON":"OFF"})]},L.id))})]})]})]}),a==="rbac"&&c.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5",children:[c.jsxs("div",{className:"lg:col-span-4 rounded-3xl bg-[#0e1424] border border-white/10 p-4 space-y-3",children:[c.jsx("div",{className:"flex items-center justify-between",children:c.jsxs("h2",{className:"text-xs font-black uppercase tracking-wider text-cyan-300 flex items-center gap-1.5",children:[c.jsx(lS,{size:14})," Sub-Admin Accounts (",T.length,")"]})}),T.length===0?c.jsxs("div",{className:"p-5 rounded-2xl bg-black/40 border border-dashed border-white/15 text-xs text-white/55 text-center space-y-1.5",children:[c.jsx("p",{className:"font-bold text-white",children:"No Sub-Admins registered yet."}),c.jsx("p",{children:"Sign out and register a Sub-Admin account (starts with 0 pages) to test live RBAC toggles & Aura tamper alerts."})]}):c.jsx("div",{className:"space-y-2",children:T.map(L=>c.jsxs("button",{type:"button",onClick:()=>s(L.id),className:`w-full p-3.5 rounded-2xl border text-left transition-all ${(q==null?void 0:q.id)===L.id?"bg-cyan-400/15 border-cyan-400 text-white":"bg-white/[0.03] border-white/10 text-white/75 hover:border-white/25"}`,children:[c.jsxs("div",{className:"flex items-center justify-between gap-2",children:[c.jsx("span",{className:"font-bold text-sm truncate",children:L.fullName}),c.jsx("span",{className:`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${L.isSuspended?"bg-red-500/25 text-red-300":L.isOnline?"bg-emerald-500/25 text-emerald-300":"bg-white/10 text-white/50"}`,children:L.isSuspended?"Suspended":L.isOnline?"Online":"Idle"})]}),c.jsx("div",{className:"text-[11px] text-white/50 truncate",children:L.email}),c.jsxs("div",{className:"mt-1.5 flex items-center justify-between text-[10px] font-mono text-cyan-300/80",children:[c.jsxs("span",{children:[L.enabledPagesCount," / ",R.length," Pages Open"]}),c.jsxs("span",{children:["Route: ",L.lastActiveRoute||"/sub-admin"]})]})]},L.id))})]}),c.jsx("div",{className:"lg:col-span-8 rounded-3xl bg-[#0e1424] border border-white/10 p-5 space-y-4",children:q?c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10",children:[c.jsxs("div",{children:[c.jsx("h3",{className:"font-black text-lg text-white",children:q.fullName}),c.jsxs("p",{className:"text-xs text-white/55",children:[q.email," · Contract: ",c.jsx("strong",{className:"text-cyan-300",children:((H=q.billing)==null?void 0:H.code)||"PENDING"})]})]}),c.jsxs("button",{type:"button",onClick:()=>void E(q),className:`px-4 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1.5 ${q.isSuspended?"bg-emerald-400 text-black":"bg-red-500 text-white"}`,children:[c.jsx(Q1,{size:14})," ",q.isSuspended?"Restore Sub-Admin Access":"Master Kill-Switch (Suspend)"]})]}),c.jsx("div",{className:"space-y-3",children:R.map(L=>{var D;const _=((D=q.permissions)==null?void 0:D[L.id])||{pageEnabled:!1,featureToggles:{},ownerOverrideLocked:!1};return c.jsxs("div",{className:"p-4 rounded-2xl bg-black/45 border border-white/10 space-y-3",children:[c.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[c.jsxs("div",{children:[c.jsx("div",{className:"font-bold text-sm text-white",children:L.label}),c.jsx("div",{className:"text-[11px] text-white/50",children:L.description})]}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsxs("button",{type:"button",onClick:()=>void S(L.id,{ownerOverrideLocked:!_.ownerOverrideLocked}),className:`px-2.5 py-1 rounded-lg text-[10px] font-bold border inline-flex items-center gap-1 ${_.ownerOverrideLocked?"bg-amber-500/20 border-amber-400 text-amber-200":"bg-white/5 border-white/15 text-white/60"}`,children:[_.ownerOverrideLocked?c.jsx(Bl,{size:11}):c.jsx(G1,{size:11}),_.ownerOverrideLocked?"Override Locked":"Override Open"]}),c.jsx("button",{type:"button",onClick:()=>void S(L.id,{pageEnabled:!_.pageEnabled}),className:`px-3.5 py-1.5 rounded-full text-xs font-black ${_.pageEnabled?"bg-emerald-400 text-black":"bg-white/10 text-white/65"}`,children:_.pageEnabled?"● PAGE ON":"○ PAGE OFF"})]})]}),c.jsx("div",{className:"grid sm:grid-cols-2 gap-2 pt-2 border-t border-white/5",children:L.microFeatures.map(G=>{var ne;const ee=!!((ne=_.featureToggles)!=null&&ne[G.key]);return c.jsxs("button",{type:"button",onClick:()=>void S(L.id,{pageEnabled:_.pageEnabled||!ee,featureToggles:{[G.key]:!ee}}),className:`px-3 py-2 rounded-xl border text-left text-xs flex items-center justify-between gap-2 transition-all ${ee?"bg-cyan-400/15 border-cyan-400/50 text-cyan-100":"bg-white/[0.02] border-white/10 text-white/55 hover:border-white/25"}`,children:[c.jsx("span",{className:"font-semibold",children:G.label}),c.jsx("span",{className:`text-[10px] font-black px-2 py-0.5 rounded-full ${ee?"bg-cyan-400 text-black":"bg-white/10 text-white/50"}`,children:ee?"ON":"OFF"})]},G.key)})})]},L.id)})})]}):c.jsx("div",{className:"py-16 text-center text-xs text-white/45",children:"Select a Sub-Admin on the left to assign or revoke individual pages and micro-features."})})]}),a==="guardian"&&c.jsxs("div",{className:"space-y-5",children:[c.jsxs("div",{className:"rounded-3xl bg-[#0e1424] border border-red-400/25 p-5 space-y-4",children:[c.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[c.jsxs("div",{children:[c.jsxs("h2",{className:"font-black text-lg text-red-300 flex items-center gap-2",children:[c.jsx(R1,{size:18})," Aura Security Guardian — Tamper Alerts & Voice/Call Hooks"]}),c.jsx("p",{className:"text-xs text-white/55",children:"Any unauthorized Sub-Admin click, restricted edit, or tamper attempt triggers an instant Aura Voice Alert and Push/SMS/Call webhook."})]}),c.jsxs("button",{type:"button",onClick:B,className:"px-4 py-2 rounded-xl bg-red-500 text-white font-black text-xs inline-flex items-center gap-1.5",children:[c.jsx(Lr,{size:14})," Test Aura Voice & Webhook Alert"]})]}),c.jsxs("div",{className:"space-y-2.5 max-h-72 overflow-y-auto studio-scroll",children:[((n==null?void 0:n.securityAlerts)||[]).map(L=>{var _;return c.jsxs("div",{className:"p-3.5 rounded-2xl bg-red-950/35 border border-red-400/30 text-xs flex flex-wrap items-center justify-between gap-3",children:[c.jsxs("div",{className:"space-y-1",children:[c.jsxs("div",{className:"font-bold text-white flex items-center gap-2",children:[c.jsx("span",{className:"px-2 py-0.5 rounded bg-red-500/30 text-red-200 uppercase text-[10px]",children:L.severity}),L.title]}),c.jsx("div",{className:"text-red-100/80",children:L.voiceMessage}),c.jsxs("div",{className:"text-[10px] text-white/45 font-mono",children:[new Date(L.createdAt).toLocaleString()," · Target: ",L.targetEmail," · Webhook: ",((_=L.webhookStatus)==null?void 0:_.webhook)||"standby"]})]}),c.jsxs("button",{type:"button",onClick:()=>wi(L.voiceMessage,"en-US"),className:"px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold inline-flex items-center gap-1",children:[c.jsx(Lr,{size:12})," Replay Voice"]})]},L.id)}),(!(n!=null&&n.securityAlerts)||n.securityAlerts.length===0)&&c.jsx("div",{className:"text-xs text-white/45 py-4 text-center",children:"No tamper alerts yet — system clean."})]})]}),c.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5",children:[c.jsxs("div",{className:"lg:col-span-8 rounded-3xl bg-[#0e1424] border border-white/10 p-5 space-y-3",children:[c.jsxs("h3",{className:"font-black text-sm text-cyan-300 flex items-center gap-1.5",children:[c.jsx(A1,{size:15})," Live Sub-Admin Activity Feed (Clicks, Edits, Navigation)"]}),c.jsx("div",{className:"overflow-x-auto max-h-80 overflow-y-auto studio-scroll",children:c.jsxs("table",{className:"w-full text-xs",children:[c.jsx("thead",{className:"text-left text-white/45 border-b border-white/10",children:c.jsxs("tr",{children:[c.jsx("th",{className:"pb-2",children:"Time"}),c.jsx("th",{className:"pb-2",children:"User"}),c.jsx("th",{className:"pb-2",children:"Action"}),c.jsx("th",{className:"pb-2",children:"Route / Asset"})]})}),c.jsx("tbody",{children:((n==null?void 0:n.activityLogs)||[]).slice(0,40).map(L=>c.jsxs("tr",{className:`border-b border-white/5 ${L.isSuspicious?"bg-red-500/10 text-red-200":""}`,children:[c.jsx("td",{className:"py-2 pr-2 font-mono text-[10px] text-white/55",children:new Date(L.createdAt).toLocaleTimeString()}),c.jsx("td",{className:"py-2 pr-2 font-semibold",children:L.userEmail}),c.jsx("td",{className:"py-2 pr-2 font-mono text-[11px]",children:L.actionType}),c.jsx("td",{className:"py-2 font-mono text-[11px] text-cyan-300",children:L.assetId||L.routePath})]},L.id))})]})})]}),c.jsxs("div",{className:"lg:col-span-4 rounded-3xl bg-[#0e1424] border border-white/10 p-5 space-y-3",children:[c.jsxs("h3",{className:"font-black text-sm text-violet-300 flex items-center gap-1.5",children:[c.jsx(B1,{size:15})," Consent Verification Snapshots"]}),c.jsx("p",{className:"text-[11px] text-white/50",children:"Captured strictly after Sub-Admin signs the Digital Monitoring Agreement."}),c.jsxs("div",{className:"space-y-2.5 max-h-72 overflow-y-auto studio-scroll",children:[((n==null?void 0:n.verificationSnapshots)||[]).map(L=>c.jsxs("div",{className:"p-2.5 rounded-xl bg-black/50 border border-white/10 space-y-1.5",children:[L.snapshotData&&c.jsx("img",{src:L.snapshotData,alt:"Verification",className:"w-full h-28 object-cover rounded-lg"}),c.jsxs("div",{className:"text-[10px] font-bold text-white",children:[L.userName," (",L.userEmail,")"]}),c.jsx("div",{className:"text-[10px] text-white/45 font-mono",children:new Date(L.createdAt).toLocaleString()})]},L.id)),(!(n!=null&&n.verificationSnapshots)||n.verificationSnapshots.length===0)&&c.jsx("div",{className:"text-xs text-white/45 py-4 text-center",children:"No consent snapshots uploaded yet."})]})]})]})]}),a==="contracts"&&c.jsx("div",{className:"space-y-4",children:T.length===0?c.jsx("div",{className:"rounded-3xl bg-[#0e1424] border border-white/10 p-10 text-center text-xs text-white/50",children:"No Sub-Admin contracts yet. Register a Sub-Admin to review digital signing, 1-Month Free Trial tracking, and 1/2/3-month recurring plans."}):T.map(L=>{var G,ee,ne,we;const _=(G=L.billing)==null?void 0:G.contract,D=(ee=L.billing)==null?void 0:ee.subscription;return c.jsxs("div",{className:"rounded-3xl bg-[#0e1424] border border-white/10 p-5 space-y-4",children:[c.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"font-black text-base text-white flex items-center gap-2",children:[c.jsx(Ux,{size:16,className:"text-cyan-400"})," ",L.fullName," (",L.email,")"]}),c.jsxs("div",{className:"text-xs text-white/60 mt-0.5",children:["Status: ",c.jsx("strong",{className:"text-cyan-300",children:(ne=L.billing)==null?void 0:ne.code})," · ",(we=L.billing)==null?void 0:we.reason]})]}),c.jsxs("div",{className:"text-right text-xs",children:[c.jsx("div",{className:"font-bold text-emerald-300",children:(D==null?void 0:D.billingModel)==="revenue_share"?`${(D==null?void 0:D.revenueSharePercent)||0}% Revenue Share`:`$${(D==null?void 0:D.fixedFeeUsd)||49} / ${(D==null?void 0:D.planCycleMonths)||1} Month(s)`}),c.jsxs("div",{className:"text-[10px] text-white/45",children:["Signed: ",_!=null&&_.signedAt?`${_.signedFullName} (${new Date(_.signedAt).toLocaleDateString()})`:"Not Signed Yet"]})]})]}),c.jsxs("div",{className:"grid sm:grid-cols-4 gap-3 text-xs pt-2 border-t border-white/10",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-[10px] text-white/50 mb-1",children:"Billing Cycle"}),c.jsxs("select",{value:(D==null?void 0:D.planCycleMonths)||1,onChange:Z=>void F(L.id,{planCycleMonths:Number(Z.target.value)}),className:"w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-white",children:[c.jsx("option",{value:1,children:"1-Month Plan"}),c.jsx("option",{value:2,children:"2-Month Plan"}),c.jsx("option",{value:3,children:"3-Month Plan"})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[10px] text-white/50 mb-1",children:"Billing Model"}),c.jsxs("select",{value:(D==null?void 0:D.billingModel)||"fixed",onChange:Z=>void F(L.id,{billingModel:Z.target.value}),className:"w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-white",children:[c.jsx("option",{value:"fixed",children:"Fixed Fee (USD)"}),c.jsx("option",{value:"revenue_share",children:"Revenue Share (%)"}),c.jsx("option",{value:"hybrid",children:"Hybrid (Fee + %)"})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[10px] text-white/50 mb-1",children:"Fixed Fee (USD) / Rev Share %"}),c.jsxs("div",{className:"flex gap-1.5",children:[c.jsx("input",{type:"number",defaultValue:(D==null?void 0:D.fixedFeeUsd)??49,onBlur:Z=>void F(L.id,{fixedFeeUsd:Number(Z.target.value)}),className:"w-1/2 px-2.5 py-2 rounded-xl bg-black/50 border border-white/15 text-white",title:"Fixed USD Fee"}),c.jsx("input",{type:"number",defaultValue:(D==null?void 0:D.revenueSharePercent)??0,onBlur:Z=>void F(L.id,{revenueSharePercent:Number(Z.target.value)}),className:"w-1/2 px-2.5 py-2 rounded-xl bg-black/50 border border-white/15 text-white",title:"Revenue Share %"})]})]}),c.jsxs("div",{className:"flex items-end gap-1.5",children:[c.jsxs("button",{type:"button",onClick:()=>void O(L.id,(D==null?void 0:D.planCycleMonths)||1),className:"flex-1 py-2 rounded-xl bg-emerald-400 text-black font-black text-[11px] inline-flex items-center justify-center gap-1",children:[c.jsx(dc,{size:13})," Mark Paid"]}),c.jsx("button",{type:"button",onClick:()=>void z(L.id),className:"px-2.5 py-2 rounded-xl bg-red-500/20 border border-red-400/35 text-red-200 font-bold text-[10px]",title:"Test Automatic Suspension on Contract/Trial Expiry",children:"Expire Now"})]})]})]},L.id)})})]})}function IA({onNavigateTab:t}){var z;const{user:e,permissions:n,assets:i,billing:r,refreshSession:s,canAccessPage:a,canUseFeature:o,trackTelemetry:l}=js(),[u,f]=$.useState((e==null?void 0:e.fullName)||""),[p,h]=$.useState(!1),[g,v]=$.useState(!1),[w,m]=$.useState(!1),[d,y]=$.useState([]),[x,b]=$.useState([]),[P,C]=$.useState(null),[T,R]=$.useState(null),q=(i||[]).filter(B=>a(B.id));$.useEffect(()=>{l("navigate",{routePath:"/sub-admin"})},[l]);const S=async B=>{B.preventDefault(),m(!0),R(null);try{const H=await nt.post("/api/contracts/sign",{signedFullName:u,confidentialityAccepted:p,monitoringConsent:g});R({type:"ok",text:H.message}),await s()}catch(H){R({type:"err",text:H.message})}finally{m(!1)}},E=async B=>{R(null);try{if(B==="products"){const H=await nt.get("/api/rbac/workspace/products");y(H.products||[])}else if(B==="orders"){const H=await nt.get("/api/rbac/workspace/orders");b(H.orders||[])}else if(B==="analytics"){const H=await nt.get("/api/rbac/workspace/analytics");C(H.overview||null)}}catch(H){R({type:"err",text:H.message})}},F=async(B="prod_1")=>{R(null);try{await nt.patch(`/api/rbac/workspace/products/${B}/price`,{priceUsd:999}),R({type:"ok",text:"Price updated (you have the edit_price micro-feature enabled)."}),await E("products")}catch(H){R({type:"err",text:`${H.message} (Aura Security Guardian has alerted the Master Owner!)`})}},O=async()=>{try{const B=document.createElement("canvas");B.width=320,B.height=180;const H=B.getContext("2d");H.fillStyle="#0e1424",H.fillRect(0,0,320,180),H.fillStyle="#00f2ff",H.font="bold 14px system-ui",H.fillText(`Verified Check-In: ${e==null?void 0:e.fullName}`,18,70),H.fillStyle="#94a3b8",H.font="12px monospace",H.fillText(new Date().toLocaleString(),18,102),await nt.post("/api/rbac/verification-snapshot",{routePath:"/sub-admin",snapshotData:B.toDataURL("image/png")}),R({type:"ok",text:"Consent-based verification snapshot logged to Owner Oversight Dashboard."})}catch(B){R({type:"err",text:B.message})}};return e!=null&&e.isSuspended||(r==null?void 0:r.code)==="SUBSCRIPTION_OVERDUE"?c.jsxs("div",{className:"max-w-2xl mx-auto rounded-3xl bg-red-950/40 border border-red-400/40 p-8 text-center space-y-3",children:[c.jsx(jl,{size:40,className:"mx-auto text-red-400"}),c.jsx("h2",{className:"text-xl font-black text-white",children:"Workspace Access Suspended"}),c.jsx("p",{className:"text-xs text-red-200",children:(e==null?void 0:e.suspensionReason)||(r==null?void 0:r.reason)}),c.jsx("p",{className:"text-[11px] text-white/60",children:"Contact the Master Owner to renew your 1-Month, 2-Month, or 3-Month plan or restore access."})]}):(e==null?void 0:e.role)==="sub_admin"&&(r==null?void 0:r.code)==="CONTRACT_UNSIGNED"?c.jsxs("div",{className:"max-w-3xl mx-auto rounded-3xl bg-[#0e1424] border border-cyan-400/30 p-6 space-y-5",children:[c.jsxs("div",{className:"flex items-center gap-3",children:[c.jsx("div",{className:"w-11 h-11 rounded-2xl bg-cyan-400/15 border border-cyan-400/35 flex items-center justify-center text-cyan-300",children:c.jsx(Ux,{size:22})}),c.jsxs("div",{children:[c.jsx("h1",{className:"text-xl font-black text-white",children:"Sub-Admin Digital Agreement & 1-Month Free Trial"}),c.jsx("p",{className:"text-xs text-white/55",children:"Sign below to activate your automatic 30-Day Free Trial and acknowledge monitoring/confidentiality policies."})]})]}),c.jsx("pre",{className:"p-4 rounded-2xl bg-black/50 border border-white/10 text-xs text-white/80 whitespace-pre-wrap font-sans leading-relaxed max-h-64 overflow-y-auto studio-scroll",children:(z=r.contract)==null?void 0:z.agreementText}),T&&c.jsx("div",{className:`p-3 rounded-xl text-xs ${T.type==="ok"?"bg-emerald-500/15 text-emerald-200":"bg-red-500/15 text-red-200"}`,children:T.text}),c.jsxs("form",{onSubmit:S,className:"space-y-3",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-white/70 mb-1",children:"Full Legal Name (Digital Signature) *"}),c.jsx("input",{type:"text",required:!0,value:u,onChange:B=>f(B.target.value),placeholder:"Type your full name",className:"w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white"})]}),c.jsxs("label",{className:"flex items-start gap-2.5 text-xs text-white/80 cursor-pointer",children:[c.jsx("input",{type:"checkbox",checked:p,onChange:B=>h(B.target.checked),className:"mt-0.5"}),c.jsx("span",{children:"I accept the Zero-Trust RBAC, Confidentiality, and Post-Trial Billing (1/2/3-month cycle) terms."})]}),c.jsxs("label",{className:"flex items-start gap-2.5 text-xs text-white/80 cursor-pointer",children:[c.jsx("input",{type:"checkbox",checked:g,onChange:B=>v(B.target.checked),className:"mt-0.5"}),c.jsx("span",{children:"I consent to continuous activity logging, Aura Security Guardian monitoring, and policy-agreed verification snapshots."})]}),c.jsx("button",{type:"submit",disabled:w,className:"w-full py-3 rounded-2xl bg-cyan-400 text-black font-black text-xs uppercase tracking-wider",children:w?"Signing...":"Digitally Sign & Activate 1-Month Free Trial"})]})]}):c.jsxs("div",{className:"space-y-5 pb-20 md:pb-8",children:[c.jsxs("div",{className:"rounded-3xl bg-[#0e1424] border border-white/10 p-5 flex flex-wrap items-center justify-between gap-4",children:[c.jsxs("div",{children:[c.jsx("h1",{className:"text-xl font-black text-white",children:"Sub-Admin Workspace"}),c.jsx("p",{className:"text-xs text-white/55 mt-0.5",children:(r==null?void 0:r.reason)||"Zero-trust workspace — only pages & micro-features toggled ON by the Master Owner appear here."})]}),c.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[c.jsxs("span",{className:"px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold inline-flex items-center gap-1.5",children:[c.jsx(k1,{size:13})," ",(r==null?void 0:r.daysRemaining)??30," Days Left (",r==null?void 0:r.code,")"]}),c.jsxs("button",{type:"button",onClick:O,className:"px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1.5",children:[c.jsx(yh,{size:13})," Consent Check-In"]})]})]}),T&&c.jsxs("div",{className:`p-3.5 rounded-2xl border text-xs flex items-center gap-2 ${T.type==="ok"?"bg-emerald-500/15 border-emerald-400/35 text-emerald-200":"bg-red-500/15 border-red-400/35 text-red-200"}`,children:[T.type==="ok"?c.jsx(dc,{size:15}):c.jsx(Gx,{size:15}),c.jsx("span",{children:T.text})]}),q.length===0?c.jsxs("div",{className:"rounded-3xl bg-[#0e1424] border border-dashed border-white/15 p-10 text-center space-y-4",children:[c.jsx("div",{className:"w-14 h-14 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40",children:c.jsx(Bl,{size:24})}),c.jsxs("div",{className:"space-y-1",children:[c.jsx("h2",{className:"text-lg font-black text-white",children:"Your Dashboard Is Empty By Default"}),c.jsx("p",{className:"text-xs text-white/55 max-w-md mx-auto",children:"Zero pages or features open automatically for new Sub-Admins. Ask the Master Owner to toggle individual pages and micro-features ON for your account."})]}),c.jsx("button",{type:"button",onClick:()=>void F(),className:"px-4 py-2 rounded-xl bg-red-500/20 border border-red-400/40 text-red-200 text-xs font-bold",children:"Test Tamper Detection (Try Restricted Price Edit → Triggers Aura Owner Alert)"})]}):c.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:q.map(B=>{var L;const H=((L=n==null?void 0:n[B.id])==null?void 0:L.featureToggles)||{};return c.jsxs("div",{className:"rounded-2xl bg-[#0e1424] border border-cyan-400/25 p-5 space-y-3",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsxs("h3",{className:"font-black text-base text-white flex items-center gap-2",children:[B.id==="products"?c.jsx(Y1,{size:16,className:"text-cyan-400"}):B.id==="orders"?c.jsx(tS,{size:16,className:"text-cyan-400"}):c.jsx(N1,{size:16,className:"text-cyan-400"}),B.label]}),c.jsx("span",{className:"px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold",children:"ASSIGNED"})]}),c.jsx("div",{className:"flex flex-wrap gap-1.5",children:B.microFeatures.map(_=>c.jsx("span",{className:`px-2 py-0.5 rounded-md text-[10px] font-bold ${H[_.key]?"bg-cyan-400/20 text-cyan-200":"bg-white/5 text-white/35 line-through"}`,children:_.label},_.key))}),c.jsxs("div",{className:"flex flex-wrap gap-2 pt-2",children:[(B.id==="studio"||B.id==="aura_ai")&&t&&c.jsxs("button",{type:"button",onClick:()=>t(B.id==="studio"?"studio":"aura"),className:"px-3.5 py-2 rounded-xl bg-cyan-400 text-black font-black text-xs",children:["Open ",B.id==="studio"?"Free Studio":"Aura AI"," →"]}),B.id==="products"&&c.jsxs(c.Fragment,{children:[c.jsx("button",{type:"button",onClick:()=>void E("products"),className:"px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold",children:"Load Products"}),c.jsx("button",{type:"button",onClick:()=>void F(),className:`px-3 py-1.5 rounded-xl text-xs font-bold ${o("products","edit_price")?"bg-emerald-400 text-black":"bg-red-500/20 border border-red-400/35 text-red-200"}`,children:o("products","edit_price")?"Edit Price (Allowed)":"Try Restricted Edit Price (Triggers Alert)"})]}),B.id==="orders"&&c.jsx("button",{type:"button",onClick:()=>void E("orders"),className:"px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold",children:"Load Orders"}),B.id==="analytics"&&c.jsx("button",{type:"button",onClick:()=>void E("analytics"),className:"px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold",children:"Load Overview"})]}),B.id==="products"&&d.length>0&&c.jsx("div",{className:"pt-2 border-t border-white/10 space-y-1 text-xs",children:d.map(_=>c.jsxs("div",{className:"flex justify-between",children:[c.jsx("span",{children:_.name}),c.jsxs("span",{className:"font-mono text-cyan-300",children:["$",_.priceUsd]})]},_.id))}),B.id==="orders"&&x.length>0&&c.jsx("div",{className:"pt-2 border-t border-white/10 space-y-1 text-xs",children:x.map(_=>c.jsxs("div",{className:"flex justify-between",children:[c.jsx("span",{children:_.customer}),c.jsxs("span",{className:"font-mono text-emerald-300",children:["$",_.totalUsd," · ",_.status]})]},_.id))}),B.id==="analytics"&&P&&c.jsxs("div",{className:"pt-2 border-t border-white/10 text-xs text-cyan-200 font-mono",children:["Projects: ",P.totalProjects," · Orders: ",P.totalOrders," · Products: ",P.totalProducts]})]},B.id)})})]})}function UA({onSuccess:t}){const{login:e,register:n}=js(),[i,r]=$.useState("login"),[s,a]=$.useState(""),[o,l]=$.useState(""),[u,f]=$.useState(""),[p,h]=$.useState("sub_admin"),[g,v]=$.useState(!1),[w,m]=$.useState(""),d=async y=>{y.preventDefault(),v(!0),m("");try{const x=i==="login"?await e(o,u):await n({fullName:s,email:o,password:u,role:p});t&&t(x.user)}catch(x){m(x.message)}finally{v(!1)}};return c.jsxs("div",{className:"max-w-md mx-auto rounded-3xl bg-[#0e1424] border border-cyan-400/25 p-6 space-y-5 shadow-2xl",children:[c.jsxs("div",{className:"text-center space-y-2",children:[c.jsx("img",{src:"./icons/aura-icon.svg",alt:"Aura AI.com",className:"w-14 h-14 mx-auto rounded-2xl"}),c.jsxs("h1",{className:"text-xl font-black text-white",children:["Aura AI",c.jsx("span",{className:"text-cyan-400",children:".com"})," Access"]}),c.jsx("p",{className:"text-xs text-white/55",children:"Sign in as isolated Master Owner, or register a new Sub-Admin (starts with an empty workspace & 1-Month Free Trial contract)."})]}),c.jsxs("div",{className:"grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-black/50 border border-white/10",children:[c.jsxs("button",{type:"button",onClick:()=>r("login"),className:`py-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 ${i==="login"?"bg-cyan-400 text-black":"text-white/65"}`,children:[c.jsx(Rd,{size:13})," Sign In"]}),c.jsxs("button",{type:"button",onClick:()=>{r("register"),l(""),f("")},className:`py-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 ${i==="register"?"bg-cyan-400 text-black":"text-white/65"}`,children:[c.jsx(oS,{size:13})," Register Sub-Admin"]})]}),w&&c.jsx("div",{className:"p-3 rounded-xl bg-red-500/15 border border-red-400/35 text-xs text-red-200",children:w}),c.jsxs("form",{onSubmit:d,className:"space-y-3",children:[i==="register"&&c.jsxs(c.Fragment,{children:[c.jsx("input",{type:"text",required:!0,placeholder:"Full Name",value:s,onChange:y=>a(y.target.value),className:"w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white"}),c.jsxs("select",{value:p,onChange:y=>h(y.target.value),className:"w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white",children:[c.jsx("option",{value:"sub_admin",children:"Sub-Admin (Starts Empty · Digital Contract + 1-Mo Free Trial)"}),c.jsx("option",{value:"customer",children:"Creator / Customer (100% Free Studio & Aura AI)"})]})]}),c.jsx("input",{type:"email",required:!0,placeholder:"Email address",value:o,onChange:y=>l(y.target.value),className:"w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white"}),c.jsx("input",{type:"password",required:!0,placeholder:"Password",value:u,onChange:y=>f(y.target.value),className:"w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white"}),c.jsx("button",{type:"submit",disabled:g,className:"w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 text-black font-black text-xs uppercase tracking-wider",children:g?"Please wait...":i==="login"?"Sign In":"Create Account"})]}),i==="login"&&c.jsxs("div",{className:"p-3 rounded-xl bg-white/[0.03] border border-white/10 text-[11px] text-white/60 flex items-center justify-between gap-2",children:[c.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[c.jsx(fc,{size:14,className:"text-cyan-400"})," Master Owner credentials are secured via server environment variables"]}),c.jsx(Bl,{size:12,className:"text-white/40"})]})]})}function wg(){if(typeof window>"u")return{page:"home",subId:""};const t=(window.location.hash||"#/home").replace(/^#\/?/,""),[e,n]=t.split("/");return{page:new Set(["home","conversation","creator","media","projects","wallet","master","subadmin","auth"]).has(e)?e:"home",subId:n||""}}function OA(){const{user:t,logout:e,canInstallPwa:n,triggerPwaInstall:i}=js(),[r,s]=$.useState(wg),[a,o]=$.useState(!0),[l,u]=$.useState(!1),[f,p]=$.useState(null);$.useEffect(()=>{const d=()=>s(wg());return window.addEventListener("hashchange",d),()=>window.removeEventListener("hashchange",d)},[]);const h=(d,y="")=>{const x=y?`#/${d}/${y}`:`#/${d}`;window.location.hash!==x?window.location.hash=x:s({page:d,subId:y}),u(!1)},g=()=>{h("conversation",`conv_${Date.now().toString(36)}`)},v=()=>{p(null),h("creator",`vid_${Date.now().toString(36)}`)},w=d=>{p(d),h("creator",(d==null?void 0:d.id)||`vid_${Date.now().toString(36)}`)},m=[{id:"home",label:"Start to Aura (Home)",icon:zs,show:!0},{id:"conversation",label:"AI Conversation",icon:zx,show:!0},{id:"creator",label:"Video & 3D Creator",icon:Bi,show:!0},{id:"media",label:"Image & Media Creator",icon:Va,show:!0},{id:"projects",label:"Saved Projects",icon:Ox,show:!0},{id:"wallet",label:"Wallet & Coins",icon:Nd,show:!0},{id:"master",label:"Master Admin & Models",icon:fc,show:(t==null?void 0:t.role)==="owner"},{id:"subadmin",label:"Sub-Admin Portal",icon:aS,show:(t==null?void 0:t.role)==="sub_admin"}].filter(d=>d.show);return c.jsxs("div",{className:"min-h-screen bg-[#060913] text-white flex flex-col md:flex-row",children:[c.jsx(ow,{}),c.jsxs("aside",{className:"hidden md:flex w-64 shrink-0 bg-[#0b1020] border-r border-white/10 flex-col justify-between p-4 sticky top-0 h-screen overflow-y-auto studio-scroll",children:[c.jsxs("div",{className:"space-y-4",children:[c.jsxs("button",{type:"button",onClick:()=>h("home"),className:"w-full flex items-center gap-2.5 pb-3 border-b border-white/10 text-left",children:[c.jsx("img",{src:"./icons/aura-icon.svg",alt:"Aura AI.com",className:"w-9 h-9 rounded-xl shadow-lg shrink-0"}),c.jsxs("div",{className:"min-w-0",children:[c.jsxs("div",{className:"font-black text-base tracking-tight leading-none truncate",children:["Aura AI",c.jsx("span",{className:"text-cyan-400",children:".com"})]}),c.jsx("div",{className:"text-[10px] text-white/45 font-bold uppercase tracking-widest mt-0.5",children:"Autonomous AI Core"})]})]}),c.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[c.jsxs("button",{type:"button",onClick:g,className:"px-2.5 py-2 rounded-xl bg-cyan-400/15 hover:bg-cyan-400/25 border border-cyan-400/35 text-cyan-200 text-[11px] font-black inline-flex items-center justify-center gap-1",children:[c.jsx(Ki,{size:12})," New Chat"]}),c.jsxs("button",{type:"button",onClick:v,className:"px-2.5 py-2 rounded-xl bg-violet-500/15 hover:bg-violet-500/25 border border-violet-400/35 text-violet-200 text-[11px] font-black inline-flex items-center justify-center gap-1",children:[c.jsx(Ki,{size:12})," New Video"]})]}),c.jsxs("div",{className:"rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden",children:[c.jsxs("button",{type:"button",onClick:()=>o(d=>!d),"aria-expanded":a,className:"w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-black uppercase tracking-wider text-cyan-300 hover:bg-white/5 transition-colors",children:[c.jsxs("span",{className:"inline-flex items-center gap-2",children:[a?c.jsx(ji,{size:15,className:"text-amber-400"}):c.jsx(cm,{size:15,className:"text-amber-400 fill-amber-400"}),"Aura Pages"]}),c.jsx("span",{className:"text-[10px] text-white/50",children:a?"Collapse":"Expand"})]}),c.jsxs("div",{className:`transition-all duration-300 ease-in-out overflow-hidden ${a?"max-h-[540px] opacity-100 pb-2 px-2 space-y-1":"max-h-0 opacity-0"}`,children:[m.map(d=>c.jsxs("button",{type:"button",onClick:()=>h(d.id),className:`w-full px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all text-left ${r.page===d.id?"bg-cyan-400 text-black shadow-lg":"text-white/75 hover:bg-white/10 hover:text-white"}`,children:[c.jsx(d.icon,{size:15}),c.jsx("span",{children:d.label})]},d.id)),n&&c.jsxs("button",{type:"button",onClick:()=>void i(),className:"w-full px-3 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 text-xs font-bold flex items-center gap-2.5 text-left",children:[c.jsx(Ya,{size:15})," Install Aura AI App"]})]})]})]}),c.jsx("div",{className:"pt-3 border-t border-white/10 space-y-2",children:t?c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs",children:[c.jsx("div",{className:"font-bold text-cyan-300 truncate",children:t.fullName}),c.jsx("div",{className:"text-[10px] text-white/50 uppercase font-mono",children:t.role})]}),c.jsxs("button",{type:"button",onClick:()=>{e(),h("home")},className:"w-full px-3 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-400/30 text-red-200 text-xs font-bold inline-flex items-center justify-center gap-1.5",children:[c.jsx(am,{size:13})," Sign Out"]})]}):c.jsxs("button",{type:"button",onClick:()=>h("auth"),className:"w-full px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center justify-center gap-1.5",children:[c.jsx(Rd,{size:14})," Owner / Admin Login"]})})]}),c.jsxs("div",{className:"flex-1 flex flex-col min-w-0",children:[c.jsxs("header",{className:"md:hidden sticky top-0 z-50 bg-[#060913]/95 backdrop-blur-xl border-b border-white/10 px-4 py-3 flex items-center justify-between gap-2",children:[c.jsxs("button",{type:"button",onClick:()=>h("home"),className:"flex items-center gap-2.5",children:[c.jsx("img",{src:"./icons/aura-icon.svg",alt:"Aura AI.com",className:"w-8 h-8 rounded-xl"}),c.jsxs("div",{className:"font-black text-base tracking-tight",children:["Aura AI",c.jsx("span",{className:"text-cyan-400",children:".com"})]})]}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsxs("button",{type:"button",onClick:g,className:"px-2.5 py-1.5 rounded-xl bg-cyan-400/20 text-cyan-200 text-[11px] font-bold inline-flex items-center gap-1",children:[c.jsx(Ki,{size:12})," New"]}),c.jsx("button",{type:"button",onClick:()=>u(d=>!d),"aria-label":"Toggle Aura AI menu",className:"p-2 rounded-xl bg-white/10 text-amber-400",children:l?c.jsx(ji,{size:18}):c.jsx(cm,{size:18,className:"fill-amber-400"})})]})]}),l&&c.jsxs("div",{className:"md:hidden bg-[#0b1020] border-b border-cyan-400/25 px-4 py-3 space-y-1.5 z-40",children:[m.map(d=>c.jsxs("button",{type:"button",onClick:()=>h(d.id),className:`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 ${r.page===d.id?"bg-cyan-400 text-black":"bg-white/5 text-white/80"}`,children:[c.jsx(d.icon,{size:15})," ",d.label]},d.id)),t?c.jsxs("button",{type:"button",onClick:()=>{e(),h("home")},className:"w-full px-3.5 py-2 rounded-xl bg-red-500/20 text-red-200 text-xs font-bold flex items-center gap-2",children:[c.jsx(am,{size:14})," Sign Out (",t.fullName,")"]}):c.jsxs("button",{type:"button",onClick:()=>h("auth"),className:"w-full px-3.5 py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold flex items-center gap-2",children:[c.jsx(Rd,{size:14})," Owner / Admin Login"]})]}),c.jsxs("main",{className:"flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5",children:[r.page==="home"&&c.jsx(dw,{onOpenInCreator:w,onOpenNewConversation:g}),r.page==="conversation"&&c.jsx(hw,{activePageId:r.subId||"conv_main",onSelectPage:d=>h("conversation",d),onCreateNewPage:d=>h("conversation",d),onOpenInCreator:w}),r.page==="creator"&&c.jsx(RA,{incomingVideo:f},r.subId||"default"),r.page==="media"&&c.jsx(PA,{}),r.page==="projects"&&c.jsx(LA,{onCreateNewVideoPage:v,onOpenProject:d=>{var y;p(((y=d==null?void 0:d.timelineState)==null?void 0:y.generatedVideo)||null),h("creator",d.id)}}),r.page==="wallet"&&c.jsx(kA,{}),r.page==="master"&&c.jsx(DA,{}),r.page==="subadmin"&&c.jsx(IA,{onNavigateTab:d=>h(d==="studio"?"creator":"home")}),r.page==="auth"&&c.jsx(UA,{onSuccess:d=>{d.role==="owner"?h("master"):d.role==="sub_admin"?h("subadmin"):h("home")}})]})]})]})}const FA="./".replace(/\/+$/,"");"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${FA}/sw.js`).catch(()=>{})});Iu.createRoot(document.getElementById("root")).render(c.jsx(fy.StrictMode,{children:c.jsx(aw,{children:c.jsx(OA,{})})}));
