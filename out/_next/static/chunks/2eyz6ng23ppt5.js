(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,105165,a=>{"use strict";let b,c,d,e;var f=a.i(843476),g=a.i(287645),h=a.i(271645),i=Object.create,j=Object.defineProperty,k=Object.getOwnPropertyDescriptor,l=Object.getOwnPropertyNames,m=Object.getPrototypeOf,n=Object.prototype.hasOwnProperty,o=(b=(b,c)=>{var d,e;let f;d=b,e=function(a){var b,c=void 0===Number.MAX_SAFE_INTEGER?0x1fffffffffffff:Number.MAX_SAFE_INTEGER,d=new WeakMap,e=(b=function(a,b){return d.set(a,b),b},function(a){var e=d.get(a),f=void 0===e?a.size:e<0x40000000?e+1:0;if(!a.has(f))return b(a,f);if(a.size<0x20000000){for(;a.has(f);)f=Math.floor(0x40000000*Math.random());return b(a,f)}if(a.size>c)throw Error("Congratulations, you created a collection of unique numbers which uses all available integers!");for(;a.has(f);)f=Math.floor(Math.random()*c);return b(a,f)});a.addUniqueNumber=function(a){var b=e(a);return a.add(b),b},a.generateUniqueNumber=e},"object"==typeof b&&"u">typeof c?e(b):"function"==typeof define&&define.amd?void 0!==(f=e(exports))&&a.v(f):e((d="u">typeof globalThis?globalThis:d||self).fastUniqueNumbers={})},()=>(c||b((c={exports:{}}).exports,c),c.exports));h.Component;e=null!=(d=o())?i(m(d)):{},((a,b,c)=>{if(b&&"object"==typeof b||"function"==typeof b)for(let d of l(b))n.call(a,d)||void 0===d||j(a,d,{get:()=>b[d],enumerable:!(c=k(b,d))||c.enumerable});return})(d&&d.__esModule?e:j(e,"default",{value:d,enumerable:!0}),d);var p=(typeof window>"u"?"undefined":typeof window)=="object",q={setTimeout:p?setTimeout.bind(window):setTimeout,clearTimeout:p?clearTimeout.bind(window):clearTimeout,setInterval:p?setInterval.bind(window):setInterval,clearInterval:p?clearInterval.bind(window):clearInterval},r={},s=class{name;closed=!1;mc=new MessageChannel;constructor(a){this.name=a,r[a]=r[a]||[],r[a].push(this),this.mc.port1.start(),this.mc.port2.start(),this.onStorage=this.onStorage.bind(this),window.addEventListener("storage",this.onStorage)}onStorage(a){if(a.storageArea!==window.localStorage||a.key.substring(0,this.name.length)!==this.name||null===a.newValue)return;let b=JSON.parse(a.newValue);this.mc.port2.postMessage(b)}postMessage(a){if(this.closed)throw Error("InvalidStateError");let b=JSON.stringify(a),c=`${this.name}:${String(Date.now())}${String(Math.random())}`;window.localStorage.setItem(c,b),q.setTimeout(()=>{window.localStorage.removeItem(c)},500),r[this.name].forEach(a=>{a!==this&&a.mc.port2.postMessage(JSON.parse(b))})}close(){if(this.closed)return;this.closed=!0,this.mc.port1.close(),this.mc.port2.close(),window.removeEventListener("storage",this.onStorage);let a=r[this.name].indexOf(this);r[this.name].splice(a,1)}get onmessage(){return this.mc.port1.onmessage}set onmessage(a){this.mc.port1.onmessage=a}get onmessageerror(){return this.mc.port1.onmessageerror}set onmessageerror(a){this.mc.port1.onmessageerror=a}addEventListener(a,b){return this.mc.port1.addEventListener(a,b)}removeEventListener(a,b){return this.mc.port1.removeEventListener(a,b)}dispatchEvent(a){return this.mc.port1.dispatchEvent(a)}},t=typeof window>"u"?void 0:"function"==typeof window.BroadcastChannel?window.BroadcastChannel:s;function u(){return Math.random().toString(36).substring(2)}var v=class{options;channel;token=u();isLeader=!1;isDead=!1;isApplying=!1;reApply=!1;intervals=[];listeners=[];deferred;constructor(a,b){this.channel=a,this.options=b,this.apply=this.apply.bind(this),this.awaitLeadership=this.awaitLeadership.bind(this),this.sendAction=this.sendAction.bind(this)}async apply(){if(this.isLeader||this.isDead)return!1;if(this.isApplying)return this.reApply=!0,!1;this.isApplying=!0;let a=!1,b=b=>{let{token:c,action:d}=b.data;c!==this.token&&(0===d&&c>this.token&&(a=!0),1===d&&(a=!0))};this.channel.addEventListener("message",b);try{return this.sendAction(0),await function(a=0){return new Promise(b=>q.setTimeout(b,a))}(this.options.responseTime),this.channel.removeEventListener("message",b),this.isApplying=!1,a?!!this.reApply&&this.apply():(this.assumeLead(),!0)}catch{return!1}}awaitLeadership(){if(this.isLeader)return Promise.resolve();let a=!1,b=null;return new Promise(c=>{let d=()=>{if(a)return;a=!0;try{q.clearInterval(b)}catch{}let d=this.intervals.indexOf(b);d>=0&&this.intervals.splice(d,1),this.channel.removeEventListener("message",e),c()};b=q.setInterval(()=>{this.apply().then(()=>{this.isLeader&&d()})},this.options.fallbackInterval),this.intervals.push(b);let e=a=>{let{action:b}=a.data;2===b&&this.apply().then(()=>{this.isLeader&&d()})};this.channel.addEventListener("message",e)})}sendAction(a){this.channel.postMessage({action:a,token:this.token})}assumeLead(){this.isLeader=!0;let a=a=>{let{action:b}=a.data;0===b&&this.sendAction(1)};return this.channel.addEventListener("message",a),this.listeners.push(a),this.sendAction(1)}waitForLeadership(){return this.deferred||(this.deferred=this.awaitLeadership()),this.deferred}close(){if(!this.isDead){this.isDead=!0,this.isLeader=!1,this.sendAction(2);try{this.listeners.forEach(a=>this.channel.removeEventListener("message",a)),this.intervals.forEach(a=>q.clearInterval(a))}catch{}}}},w=class{channel;options;elector;token=u();registry=new Map;allIdle=!1;isLastActive=!1;constructor(a){let{channelName:b}=a;this.options=a,this.channel=new t(b),this.registry.set(this.token,1),a.leaderElection&&(this.elector=new v(this.channel,{fallbackInterval:2e3,responseTime:100}),this.elector.waitForLeadership()),this.channel.addEventListener("message",a=>{let{action:b,token:c,data:d}=a.data;switch(b){case 3:this.registry.set(c,2);break;case 4:this.registry.delete(c);break;case 5:this.idle(c);break;case 6:this.active(c);break;case 7:this.prompt(c);break;case 8:this.start(c);break;case 9:this.reset(c);break;case 10:this.activate(c);break;case 11:this.pause(c);break;case 12:this.resume(c);break;case 13:this.options.onMessage(d)}}),this.send(3)}get isLeader(){if(!this.elector)throw Error('❌ Leader election is not enabled. To Enable it set the "leaderElection" property to true.');return this.elector.isLeader}prompt(a=this.token){this.registry.set(a,0);let b=[...this.registry.values()].every(a=>0===a);a===this.token&&this.send(7),b&&this.options.onPrompt()}idle(a=this.token){this.registry.set(a,2);let b=[...this.registry.values()].every(a=>2===a);a===this.token&&this.send(5),!this.allIdle&&b&&(this.allIdle=!0,this.options.onIdle())}active(a=this.token){this.allIdle=!1,this.registry.set(a,1);let b=[...this.registry.values()].some(a=>1===a);a===this.token&&this.send(6),b&&this.options.onActive(),this.isLastActive=a===this.token}start(a=this.token){this.allIdle=!1,this.registry.set(a,1),a===this.token?this.send(8):this.options.start(!0),this.isLastActive=a===this.token}reset(a=this.token){this.allIdle=!1,this.registry.set(a,1),a===this.token?this.send(9):this.options.reset(!0),this.isLastActive=a===this.token}activate(a=this.token){this.allIdle=!1,this.registry.set(a,1),a===this.token?this.send(10):this.options.activate(!0),this.isLastActive=a===this.token}pause(a=this.token){a===this.token?this.send(11):this.options.pause(!0)}resume(a=this.token){a===this.token?this.send(12):this.options.resume(!0)}message(a){try{this.channel.postMessage({action:13,token:this.token,data:a})}catch{}}send(a){try{this.channel.postMessage({action:a,token:this.token})}catch{}}close(){this.options.leaderElection&&this.elector.close(),this.send(4),this.channel.close()}},x=p?document:null,y=["mousemove","keydown","wheel","DOMMouseScroll","mousewheel","mousedown","touchstart","touchmove","MSPointerDown","MSPointerMove","visibilitychange","focus"];function z(a,b){let c=0;return function(...d){let e=new Date().getTime();if(!(e-c<b))return c=e,a(...d)}}(0,h.createContext)(null).Consumer;var A=a.i(207670);let B=a=>"number"==typeof a&&!isNaN(a),C=a=>"string"==typeof a||"function"==typeof a?a:null,D=a=>(0,h.isValidElement)(a)||"string"==typeof a||"function"==typeof a||B(a);function E({enter:a,exit:b,appendPosition:c=!1,collapse:d=!0,collapseDuration:e=300}){return function({children:f,position:g,preventExitTransition:i,done:j,nodeRef:k,isIn:l,playToast:m}){let n=c?`${a}--${g}`:a,o=c?`${b}--${g}`:b,p=(0,h.useRef)(0);return(0,h.useLayoutEffect)(()=>{let a=k.current,b=n.split(" "),c=d=>{d.target===k.current&&(m(),a.removeEventListener("animationend",c),a.removeEventListener("animationcancel",c),0===p.current&&"animationcancel"!==d.type&&a.classList.remove(...b))};a.classList.add(...b),a.addEventListener("animationend",c),a.addEventListener("animationcancel",c)},[]),(0,h.useEffect)(()=>{let a=k.current,b=()=>{a.removeEventListener("animationend",b),d?function(a,b,c=300){let{scrollHeight:d,style:e}=a;requestAnimationFrame(()=>{e.minHeight="initial",e.height=d+"px",e.transition=`all ${c}ms`,requestAnimationFrame(()=>{e.height="0",e.padding="0",e.margin="0",setTimeout(b,c)})})}(a,j,e):j()};l||(i?b():(p.current=1,a.className+=` ${o}`,a.addEventListener("animationend",b)))},[l]),h.default.createElement(h.default.Fragment,null,f)}}function F(a,b){return{content:G(a.content,a.props),containerId:a.props.containerId,id:a.props.toastId,theme:a.props.theme,type:a.props.type,data:a.props.data||{},isLoading:a.props.isLoading,icon:a.props.icon,reason:a.removalReason,status:b}}function G(a,b,c=!1){return(0,h.isValidElement)(a)&&"string"!=typeof a.type?(0,h.cloneElement)(a,{closeToast:b.closeToast,toastProps:b,data:b.data,isPaused:c}):"function"==typeof a?a({closeToast:b.closeToast,toastProps:b,data:b.data,isPaused:c}):a}function H({delay:a,isRunning:b,closeToast:c,type:d="default",hide:e,className:f,controlledProgress:g,progress:i,rtl:j,isIn:k,theme:l}){let m=e||g&&0===i,n={animationDuration:`${a}ms`,animationPlayState:b?"running":"paused"};g&&(n.transform=`scaleX(${i})`);let o=(0,A.U)("Toastify__progress-bar",g?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${l}`,`Toastify__progress-bar--${d}`,{"Toastify__progress-bar--rtl":j}),p="function"==typeof f?f({rtl:j,type:d,defaultClassName:o}):(0,A.U)(o,f);return h.default.createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":m},h.default.createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${l} Toastify__progress-bar--${d}`}),h.default.createElement("div",{role:"progressbar","aria-hidden":m?"true":"false","aria-label":"notification timer","aria-valuenow":g?Math.round(100*i):void 0,"aria-valuemin":0,"aria-valuemax":100,className:p,style:n,...{[g&&i>=1?"onTransitionEnd":"onAnimationEnd"]:g&&i<1?null:()=>{k&&c()}}}))}let I=1,J=()=>`${I++}`,K=new Map,L=[],M=new Set,N=a=>M.forEach(b=>b(a));function O(a,b){var c;if(b)return!!(null!=(c=K.get(b))&&c.isToastActive(a));let d=!1;return K.forEach(b=>{b.isToastActive(a)&&(d=!0)}),d}function P(a,b){D(a)&&(K.size>0||L.push({content:a,options:b}),K.forEach(c=>{c.buildToast(a,b)}))}function Q(a,b){K.forEach(c=>{null!=b&&null!=b&&b.containerId&&(null==b?void 0:b.containerId)!==c.id||c.toggle(a,null==b?void 0:b.id)})}function R(a,b){return P(a,b),b.toastId}function S(a,b){var c;return{...b,type:b&&b.type||a,toastId:(c=b)&&("string"==typeof c.toastId||B(c.toastId))?c.toastId:J()}}function T(a){return(b,c)=>R(b,S(a,c))}function U(a,b){return R(a,S("default",b))}U.loading=(a,b)=>R(a,S("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...b})),U.promise=function(a,{pending:b,error:c,success:d},e){let f;b&&(f="string"==typeof b?U.loading(b,e):U.loading(b.render,{...e,...b}));let g={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},h=(a,b,c)=>{if(null==b)return void U.dismiss(f);let d={type:a,...g,...e,data:c},h="string"==typeof b?{render:b}:b;return f?U.update(f,{...d,...h}):U(h.render,{...d,...h}),c},i="function"==typeof a?a():a;return i.then(a=>h("success",d,a)).catch(a=>h("error",c,a)),i},U.success=T("success"),U.info=T("info"),U.error=T("error"),U.warning=T("warning"),U.warn=U.warning,U.dark=(a,b)=>R(a,S("default",{theme:"dark",...b})),U.dismiss=function(a){if(K.size>0){let b;if(null==a||"string"==typeof(b=a)||B(b))K.forEach(b=>{b.removeToast(a)});else if(a&&("containerId"in a||"id"in a)){let b=K.get(a.containerId);b?b.removeToast(a.id):K.forEach(b=>{b.removeToast(a.id)})}}else L=L.filter(b=>null!=a&&b.options.toastId!==a)},U.clearWaitingQueue=(a={})=>{K.forEach(b=>{b.props.limit&&(!a.containerId||b.id===a.containerId)&&b.clearQueue()})},U.isActive=O,U.update=(a,b={})=>{let c=((a,{containerId:b})=>{var c;return null==(c=K.get(b||1))?void 0:c.toasts.get(a)})(a,b);if(c){let{props:d,content:e}=c,f={delay:100,...d,...b,toastId:b.toastId||a,updateId:J()};f.toastId!==a&&(f.staleId=a);let g=f.render||e;delete f.render,R(g,f)}},U.done=a=>{U.update(a,{progress:1})},U.onChange=function(a){return M.add(a),()=>{M.delete(a)}},U.play=a=>Q(!0,a),U.pause=a=>Q(!1,a);let V="u">typeof window?h.useLayoutEffect:h.useEffect,W=({theme:a,type:b,isLoading:c,...d})=>h.default.createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:"colored"===a?"currentColor":`var(--toastify-icon-color-${b})`,...d}),X={info:function(a){return h.default.createElement(W,a,h.default.createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))},warning:function(a){return h.default.createElement(W,a,h.default.createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))},success:function(a){return h.default.createElement(W,a,h.default.createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))},error:function(a){return h.default.createElement(W,a,h.default.createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))},spinner:function(){return h.default.createElement("div",{className:"Toastify__spinner"})}},Y=(a,b=!1)=>({enter:`Toastify--animate Toastify__${a}-enter`,exit:`Toastify--animate Toastify__${a}-exit`,appendPosition:b}),Z=({children:a,isIn:b,done:c,playToast:d})=>((0,h.useLayoutEffect)(()=>{d()},[]),(0,h.useEffect)(()=>{b||c()},[b]),h.default.createElement(h.default.Fragment,null,a)),$=E(Y("bounce",!0)),_=(E(Y("slide",!0)),E(Y("zoom")),E(Y("flip")),a=>{let{isRunning:b,preventExitTransition:c,toastRef:d,eventHandlers:e,playToast:f}=function(a){var b,c;let[d,e]=(0,h.useState)(!1),[f,g]=(0,h.useState)(!1),i=(0,h.useRef)(null),j=(0,h.useRef)({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:k,pauseOnHover:l,closeToast:m,onClick:n,closeOnClick:o}=a;function p(){e(!0)}function q(){e(!1)}function r(b){let c=i.current;if(j.canDrag&&c){j.didMove=!0,d&&q(),"x"===a.draggableDirection?j.delta=b.clientX-j.start:j.delta=b.clientY-j.start,j.start!==b.clientX&&(j.canCloseOnClick=!1);let e="x"===a.draggableDirection?`${j.delta}px, var(--y)`:`0, calc(${j.delta}px + var(--y))`;c.style.transform=`translate3d(${e},0)`,c.style.opacity=`${1-Math.abs(j.delta/j.removalDistance)}`}}function s(){document.removeEventListener("pointermove",r),document.removeEventListener("pointerup",s);let b=i.current;if(j.canDrag&&j.didMove&&b){if(j.canDrag=!1,Math.abs(j.delta)>j.removalDistance){g(!0),a.closeToast(!0),a.collapseAll();return}b.style.transition="transform 0.2s, opacity 0.2s",b.style.removeProperty("transform"),b.style.removeProperty("opacity")}}b={id:a.toastId,containerId:a.containerId,fn:e},null==(c=K.get(b.containerId||1))||c.setToggle(b.id,b.fn),(0,h.useEffect)(()=>{if(a.pauseOnFocusLoss)return document.hasFocus()||q(),window.addEventListener("focus",p),window.addEventListener("blur",q),()=>{window.removeEventListener("focus",p),window.removeEventListener("blur",q)}},[a.pauseOnFocusLoss]);let t={onPointerDown:function(b){if(!0===a.draggable||a.draggable===b.pointerType){j.didMove=!1,document.addEventListener("pointermove",r),document.addEventListener("pointerup",s);let c=i.current;j.canCloseOnClick=!0,j.canDrag=!0,c.style.transition="none","x"===a.draggableDirection?(j.start=b.clientX,j.removalDistance=c.offsetWidth*(a.draggablePercent/100)):(j.start=b.clientY,j.removalDistance=c.offsetHeight*(80===a.draggablePercent?1.5*a.draggablePercent:a.draggablePercent)/100)}},onPointerUp:function(b){let{top:c,bottom:d,left:e,right:f}=i.current.getBoundingClientRect();"mouse"===b.pointerType&&a.pauseOnHover&&b.clientX>=e&&b.clientX<=f&&b.clientY>=c&&b.clientY<=d?q():p()}};return k&&l&&(t.onMouseEnter=q,a.stacked||(t.onMouseLeave=p)),o&&(t.onClick=a=>{n&&n(a),j.canCloseOnClick&&m(!0)}),{playToast:p,pauseToast:q,isRunning:d,preventExitTransition:f,toastRef:i,eventHandlers:t}}(a),{closeButton:g,children:i,autoClose:j,onClick:k,type:l,hideProgressBar:m,closeToast:n,transition:o,position:p,className:q,style:r,progressClassName:s,updateId:t,role:u,progress:v,rtl:w,toastId:x,deleteToast:y,isIn:z,isLoading:B,closeOnClick:C,theme:D,ariaLabel:E}=a,F=(0,A.U)("Toastify__toast",`Toastify__toast-theme--${D}`,`Toastify__toast--${l}`,{"Toastify__toast--rtl":w},{"Toastify__toast--close-on-click":C}),I="function"==typeof q?q({rtl:w,position:p,type:l,defaultClassName:F}):(0,A.U)(F,q),J=function({theme:a,type:b,isLoading:c,icon:d}){let e=null,f={theme:a,type:b};return!1===d||("function"==typeof d?e=d({...f,isLoading:c}):(0,h.isValidElement)(d)?e=(0,h.cloneElement)(d,f):c?e=X.spinner():b in X&&(e=X[b](f))),e}(a),L=!!v||!j,M={closeToast:n,type:l,theme:D},N=null;return!1===g||(N="function"==typeof g?g(M):(0,h.isValidElement)(g)?(0,h.cloneElement)(g,M):function({closeToast:a,theme:b,ariaLabel:c="close"}){return h.default.createElement("button",{className:`Toastify__close-button Toastify__close-button--${b}`,type:"button",onClick:b=>{b.stopPropagation(),a(!0)},"aria-label":c},h.default.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},h.default.createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}(M)),h.default.createElement(o||Z,{isIn:z,done:y,position:p,preventExitTransition:c,nodeRef:d,playToast:f},h.default.createElement("div",{id:x,tabIndex:0,onClick:k,"data-in":z,className:I,...e,style:r,ref:d,...z&&{role:u,"aria-label":E}},null!=J&&h.default.createElement("div",{className:(0,A.U)("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!B})},J),G(i,a,!b),N,!a.customProgressBar&&h.default.createElement(H,{...t&&!L?{key:`p-${t}`}:{},rtl:w,theme:D,delay:j,isRunning:b,isIn:z,closeToast:n,hide:m,type:l,className:s,controlledProgress:L,progress:v||0})))}),aa={position:"top-right",transition:$,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:a=>a.altKey&&"KeyT"===a.code};function ab(a){let b={...aa,...a},c=a.stacked,[d,e]=(0,h.useState)(!0),f=(0,h.useRef)(null),{getToastToRender:g,isToastActive:i,count:j}=function(a){var b;let c,{subscribe:d,getSnapshot:e,setProps:f}=(0,h.useRef)((c=a.containerId||1,{subscribe(b){let d,e,f,g,h,i,j,k,l,m,n,o=(d=1,e=0,f=[],g=[],h=a,i=new Map,j=new Set,k=()=>{g=Array.from(i.values()),j.forEach(a=>a())},l=a=>{var b,c;a.isActive&&(null==(b=a.props)||null==(c=b.onClose)||c.call(b,a.removalReason),a.isActive=!1,N(F(a,"removed")))},m=a=>{if(null==a)i.forEach(l);else{let b=i.get(a);b&&l(b)}k()},n=a=>{var b,c;let{toastId:d,updateId:e}=a.props,f=null==e;a.staleId&&i.delete(a.staleId),a.isActive=!0,i.set(d,a),k(),N(F(a,f?"added":"updated")),f&&(null==(b=(c=a.props).onOpen)||b.call(c))},{id:c,props:h,observe:a=>(j.add(a),()=>j.delete(a)),toggle:(a,b)=>{i.forEach(c=>{var d;null!=b&&b!==c.props.toastId||null==(d=c.toggle)||d.call(c,a)})},removeToast:m,toasts:i,clearQueue:()=>{e-=f.length,f=[]},buildToast:(a,b)=>{let g,j;if((({containerId:a,toastId:b,updateId:d})=>{let e=i.has(b)&&null==d;return(a?a!==c:1!==c)||e})(b))return;let{toastId:l,updateId:o,data:p,staleId:q,delay:r}=b,s=null==o;s&&e++;let t={...h,style:h.toastStyle,key:d++,...Object.fromEntries(Object.entries(b).filter(([a,b])=>null!=b)),toastId:l,updateId:o,data:p,isIn:!1,className:C(b.className||h.toastClassName),progressClassName:C(b.progressClassName||h.progressClassName),autoClose:!b.isLoading&&(g=b.autoClose,j=h.autoClose,!1===g||B(g)&&g>0?g:j),closeToast(a){let b=i.get(l);b&&(b.removalReason=a,m(l))},deleteToast(){null!=i.get(l)&&(i.delete(l),--e<0&&(e=0),f.length>0?n(f.shift()):k())}};t.closeButton=h.closeButton,!1===b.closeButton||D(b.closeButton)?t.closeButton=b.closeButton:!0===b.closeButton&&(t.closeButton=!D(h.closeButton)||h.closeButton);let u={content:a,props:t,staleId:q};h.limit&&h.limit>0&&e>h.limit&&s?f.push(u):B(r)?setTimeout(()=>{n(u)},r):n(u)},setProps(a){h=a},setToggle:(a,b)=>{let c=i.get(a);c&&(c.toggle=b)},isToastActive:a=>{var b;return null==(b=i.get(a))?void 0:b.isActive},getSnapshot:()=>g});K.set(c,o);let p=o.observe(b);return L.forEach(a=>P(a.content,a.options)),L=[],()=>{p(),K.delete(c)}},setProps(a){var b;null==(b=K.get(c))||b.setProps(a)},getSnapshot(){var a;return null==(a=K.get(c))?void 0:a.getSnapshot()}})).current;f(a);let g=null==(b=(0,h.useSyncExternalStore)(d,e,e))?void 0:b.slice();return{getToastToRender:function(b){if(!g)return[];let c=new Map;return a.newestOnTop&&g.reverse(),g.forEach(a=>{let{position:b}=a.props;c.has(b)||c.set(b,[]),c.get(b).push(a)}),Array.from(c,a=>b(a[0],a[1]))},isToastActive:O,count:null==g?void 0:g.length}}(b),{className:k,style:l,rtl:m,containerId:n,hotKeys:o}=b;function p(){c&&(e(!0),U.play())}return V(()=>{if(c){var a;let c=f.current.querySelectorAll('[data-in="true"]'),e=null==(a=b.position)?void 0:a.includes("top"),g=0,h=0;Array.from(c).reverse().forEach((a,b)=>{a.classList.add("Toastify__toast--stacked"),b>0&&(a.dataset.collapsed=`${d}`),a.dataset.pos||(a.dataset.pos=e?"top":"bot");let c=g*(d?.2:1)+(d?0:12*b),f=Math.max(.5,1-(d?h:0));a.style.setProperty("--y",`${e?c:-1*c}px`),a.style.setProperty("--g","12"),a.style.setProperty("--s",`${f}`),g+=a.offsetHeight,h+=.025})}},[d,j,c]),(0,h.useEffect)(()=>{function a(a){let b=f.current;if(o(a)){var c;null==b||null==(c=b.querySelector('[tabIndex="0"]'))||c.focus(),e(!1),U.pause()}"Escape"===a.key&&(document.activeElement===b||null!=b&&b.contains(document.activeElement))&&(e(!0),U.play())}return document.addEventListener("keydown",a),()=>{document.removeEventListener("keydown",a)}},[o]),h.default.createElement("section",{ref:f,className:"Toastify",id:n,onMouseEnter:()=>{c&&(e(!1),U.pause())},onMouseLeave:p,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":b["aria-label"]},g((a,b)=>{var d;let e,f=b.length?{...l}:{...l,pointerEvents:"none"};return h.default.createElement("div",{tabIndex:-1,className:(d=a,e=(0,A.U)("Toastify__toast-container",`Toastify__toast-container--${d}`,{"Toastify__toast-container--rtl":m}),"function"==typeof k?k({position:d,rtl:m,defaultClassName:e}):(0,A.U)(e,C(k))),"data-stacked":c,style:f,key:`c-${a}`},b.map(({content:a,props:b})=>h.default.createElement(_,{...b,stacked:c,collapseAll:p,isIn:i(b.toastId,b.containerId),key:`t-${b.key}`},a)))}))}var ac=`:root {
  --toastify-color-light: #fff;
  --toastify-color-dark: #121212;
  --toastify-color-info: #3498db;
  --toastify-color-success: #07bc0c;
  --toastify-color-warning: #f1c40f;
  --toastify-color-error: hsl(6, 78%, 57%);
  --toastify-color-transparent: rgba(255, 255, 255, 0.7);

  --toastify-icon-color-info: var(--toastify-color-info);
  --toastify-icon-color-success: var(--toastify-color-success);
  --toastify-icon-color-warning: var(--toastify-color-warning);
  --toastify-icon-color-error: var(--toastify-color-error);

  --toastify-container-width: fit-content;
  --toastify-toast-width: 320px;
  --toastify-toast-offset: 16px;
  --toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));
  --toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));
  --toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));
  --toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));
  --toastify-toast-background: #fff;
  --toastify-toast-padding: 14px;
  --toastify-toast-min-height: 64px;
  --toastify-toast-max-height: 800px;
  --toastify-toast-bd-radius: 6px;
  --toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  --toastify-font-family: sans-serif;
  --toastify-z-index: 9999;
  --toastify-text-color-light: #757575;
  --toastify-text-color-dark: #fff;

  /* Used only for colored theme */
  --toastify-text-color-info: #fff;
  --toastify-text-color-success: #fff;
  --toastify-text-color-warning: #fff;
  --toastify-text-color-error: #fff;

  --toastify-spinner-color: #616161;
  --toastify-spinner-color-empty-area: #e0e0e0;
  --toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);
  --toastify-color-progress-dark: #bb86fc;
  --toastify-color-progress-info: var(--toastify-color-info);
  --toastify-color-progress-success: var(--toastify-color-success);
  --toastify-color-progress-warning: var(--toastify-color-warning);
  --toastify-color-progress-error: var(--toastify-color-error);
  /* used to control the opacity of the progress trail */
  --toastify-color-progress-bgo: 0.2;
}

.Toastify__toast-container {
  z-index: var(--toastify-z-index);
  -webkit-transform: translate3d(0, 0, var(--toastify-z-index));
  position: fixed;
  width: var(--toastify-container-width);
  box-sizing: border-box;
  color: #fff;
  display: flex;
  flex-direction: column;
}

.Toastify__toast-container--top-left {
  top: var(--toastify-toast-top);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--top-center {
  top: var(--toastify-toast-top);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--top-right {
  top: var(--toastify-toast-top);
  right: var(--toastify-toast-right);
  align-items: end;
}
.Toastify__toast-container--bottom-left {
  bottom: var(--toastify-toast-bottom);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--bottom-center {
  bottom: var(--toastify-toast-bottom);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--bottom-right {
  bottom: var(--toastify-toast-bottom);
  right: var(--toastify-toast-right);
  align-items: end;
}

.Toastify__toast {
  --y: 0px;
  position: relative;
  touch-action: none;
  width: var(--toastify-toast-width);
  min-height: var(--toastify-toast-min-height);
  box-sizing: border-box;
  margin-bottom: 1rem;
  padding: var(--toastify-toast-padding);
  border-radius: var(--toastify-toast-bd-radius);
  box-shadow: var(--toastify-toast-shadow);
  max-height: var(--toastify-toast-max-height);
  font-family: var(--toastify-font-family);
  /* webkit only issue #791 */
  z-index: 0;
  /* inner swag */
  display: flex;
  flex: 1 auto;
  align-items: center;
  word-break: break-word;
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container {
    width: 100vw;
    left: env(safe-area-inset-left);
    margin: 0;
  }
  .Toastify__toast-container--top-left,
  .Toastify__toast-container--top-center,
  .Toastify__toast-container--top-right {
    top: env(safe-area-inset-top);
    transform: translateX(0);
  }
  .Toastify__toast-container--bottom-left,
  .Toastify__toast-container--bottom-center,
  .Toastify__toast-container--bottom-right {
    bottom: env(safe-area-inset-bottom);
    transform: translateX(0);
  }
  .Toastify__toast-container--rtl {
    right: env(safe-area-inset-right);
    left: initial;
  }
  .Toastify__toast {
    --toastify-toast-width: 100%;
    margin-bottom: 0;
    border-radius: 0;
  }
}

.Toastify__toast-container[data-stacked='true'] {
  width: var(--toastify-toast-width);
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container[data-stacked='true'] {
    width: 100vw;
  }
}

.Toastify__toast--stacked {
  position: absolute;
  width: 100%;
  transform: translate3d(0, var(--y), 0) scale(var(--s));
  transition: transform 0.3s;
}

.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,
.Toastify__toast--stacked[data-collapsed] .Toastify__close-button {
  transition: opacity 0.1s;
}

.Toastify__toast--stacked[data-collapsed='false'] {
  overflow: visible;
}

.Toastify__toast--stacked[data-collapsed='true']:not(:last-child) > * {
  opacity: 0;
}

.Toastify__toast--stacked:after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: calc(var(--g) * 1px);
  bottom: 100%;
}

.Toastify__toast--stacked[data-pos='top'] {
  top: 0;
}

.Toastify__toast--stacked[data-pos='bot'] {
  bottom: 0;
}

.Toastify__toast--stacked[data-pos='bot'].Toastify__toast--stacked:before {
  transform-origin: top;
}

.Toastify__toast--stacked[data-pos='top'].Toastify__toast--stacked:before {
  transform-origin: bottom;
}

.Toastify__toast--stacked:before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 100%;
  transform: scaleY(3);
  z-index: -1;
}

.Toastify__toast--rtl {
  direction: rtl;
}

.Toastify__toast--close-on-click {
  cursor: pointer;
}

.Toastify__toast-icon {
  margin-inline-end: 10px;
  width: 22px;
  flex-shrink: 0;
  display: flex;
}

.Toastify--animate {
  animation-fill-mode: both;
  animation-duration: 0.5s;
}

.Toastify--animate-icon {
  animation-fill-mode: both;
  animation-duration: 0.3s;
}

.Toastify__toast-theme--dark {
  background: var(--toastify-color-dark);
  color: var(--toastify-text-color-dark);
}

.Toastify__toast-theme--light {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--auto {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--default {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--info {
  color: var(--toastify-text-color-info);
  background: var(--toastify-color-info);
}

.Toastify__toast-theme--colored.Toastify__toast--success {
  color: var(--toastify-text-color-success);
  background: var(--toastify-color-success);
}

.Toastify__toast-theme--colored.Toastify__toast--warning {
  color: var(--toastify-text-color-warning);
  background: var(--toastify-color-warning);
}

.Toastify__toast-theme--colored.Toastify__toast--error {
  color: var(--toastify-text-color-error);
  background: var(--toastify-color-error);
}

.Toastify__progress-bar-theme--light {
  background: var(--toastify-color-progress-light);
}

.Toastify__progress-bar-theme--dark {
  background: var(--toastify-color-progress-dark);
}

.Toastify__progress-bar-theme--auto {
  background: var(--toastify-color-progress-light);
}

.Toastify__progress-bar--info {
  background: var(--toastify-color-progress-info);
}

.Toastify__progress-bar--success {
  background: var(--toastify-color-progress-success);
}

.Toastify__progress-bar--warning {
  background: var(--toastify-color-progress-warning);
}

.Toastify__progress-bar--error {
  background: var(--toastify-color-progress-error);
}

.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error {
  background: var(--toastify-color-transparent);
}

.Toastify__close-button {
  color: #fff;
  position: absolute;
  top: 6px;
  right: 6px;
  background: transparent;
  outline: none;
  border: none;
  padding: 0;
  cursor: pointer;
  opacity: 0.7;
  transition: 0.3s ease;
  z-index: 1;
}

.Toastify__toast--rtl .Toastify__close-button {
  left: 6px;
  right: unset;
}

.Toastify__close-button--light {
  color: #000;
  opacity: 0.3;
}

.Toastify__close-button--auto {
  color: #000;
  opacity: 0.3;
}

@media (prefers-color-scheme: dark) {
  .Toastify__toast-theme--auto {
    background: var(--toastify-color-dark);
    color: var(--toastify-text-color-dark);
  }

  .Toastify__progress-bar-theme--auto {
    background: var(--toastify-color-progress-dark);
  }

  .Toastify__close-button--auto {
    color: #fff;
    opacity: 0.7;
  }
}

.Toastify__close-button > svg {
  fill: currentColor;
  height: 16px;
  width: 14px;
}

.Toastify__close-button:hover,
.Toastify__close-button:focus {
  opacity: 1;
}

@keyframes Toastify__trackProgress {
  0% {
    transform: scaleX(1);
  }
  100% {
    transform: scaleX(0);
  }
}

.Toastify__progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  opacity: 0.7;
  transform-origin: left;
}

.Toastify__progress-bar--animated {
  animation: Toastify__trackProgress linear 1 forwards;
}

.Toastify__progress-bar--controlled {
  transition: transform 0.2s;
}

.Toastify__progress-bar--rtl {
  right: 0;
  left: initial;
  transform-origin: right;
  border-bottom-left-radius: initial;
}

.Toastify__progress-bar--wrp {
  position: absolute;
  overflow: hidden;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 5px;
  border-bottom-left-radius: var(--toastify-toast-bd-radius);
  border-bottom-right-radius: var(--toastify-toast-bd-radius);
}

.Toastify__progress-bar--wrp[data-hidden='true'] {
  opacity: 0;
}

.Toastify__progress-bar--bg {
  opacity: var(--toastify-color-progress-bgo);
  width: 100%;
  height: 100%;
}

.Toastify__spinner {
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: var(--toastify-spinner-color-empty-area);
  border-right-color: var(--toastify-spinner-color);
  animation: Toastify__spin 0.65s linear infinite;
}

@keyframes Toastify__bounceInRight {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(-25px, 0, 0);
  }
  75% {
    transform: translate3d(10px, 0, 0);
  }
  90% {
    transform: translate3d(-5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutRight {
  20% {
    opacity: 1;
    transform: translate3d(-20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInLeft {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(-3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(25px, 0, 0);
  }
  75% {
    transform: translate3d(-10px, 0, 0);
  }
  90% {
    transform: translate3d(5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutLeft {
  20% {
    opacity: 1;
    transform: translate3d(20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(-2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInUp {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(0, 3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, -20px, 0);
  }
  75% {
    transform: translate3d(0, 10px, 0);
  }
  90% {
    transform: translate3d(0, -5px, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

@keyframes Toastify__bounceOutUp {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }
}

@keyframes Toastify__bounceInDown {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(0, -3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, 25px, 0);
  }
  75% {
    transform: translate3d(0, -10px, 0);
  }
  90% {
    transform: translate3d(0, 5px, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutDown {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }
}

.Toastify__bounce-enter--top-left,
.Toastify__bounce-enter--bottom-left {
  animation-name: Toastify__bounceInLeft;
}

.Toastify__bounce-enter--top-right,
.Toastify__bounce-enter--bottom-right {
  animation-name: Toastify__bounceInRight;
}

.Toastify__bounce-enter--top-center {
  animation-name: Toastify__bounceInDown;
}

.Toastify__bounce-enter--bottom-center {
  animation-name: Toastify__bounceInUp;
}

.Toastify__bounce-exit--top-left,
.Toastify__bounce-exit--bottom-left {
  animation-name: Toastify__bounceOutLeft;
}

.Toastify__bounce-exit--top-right,
.Toastify__bounce-exit--bottom-right {
  animation-name: Toastify__bounceOutRight;
}

.Toastify__bounce-exit--top-center {
  animation-name: Toastify__bounceOutUp;
}

.Toastify__bounce-exit--bottom-center {
  animation-name: Toastify__bounceOutDown;
}

@keyframes Toastify__zoomIn {
  from {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }
  50% {
    opacity: 1;
  }
}

@keyframes Toastify__zoomOut {
  from {
    opacity: 1;
  }
  50% {
    opacity: 0;
    transform: translate3d(0, var(--y), 0) scale3d(0.3, 0.3, 0.3);
  }
  to {
    opacity: 0;
  }
}

.Toastify__zoom-enter {
  animation-name: Toastify__zoomIn;
}

.Toastify__zoom-exit {
  animation-name: Toastify__zoomOut;
}

@keyframes Toastify__flipIn {
  from {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }
  40% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    animation-timing-function: ease-in;
  }
  60% {
    transform: perspective(400px) rotate3d(1, 0, 0, 10deg);
    opacity: 1;
  }
  80% {
    transform: perspective(400px) rotate3d(1, 0, 0, -5deg);
  }
  to {
    transform: perspective(400px);
  }
}

@keyframes Toastify__flipOut {
  from {
    transform: translate3d(0, var(--y), 0) perspective(400px);
  }
  30% {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, -20deg);
    opacity: 1;
  }
  to {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, 90deg);
    opacity: 0;
  }
}

.Toastify__flip-enter {
  animation-name: Toastify__flipIn;
}

.Toastify__flip-exit {
  animation-name: Toastify__flipOut;
}

@keyframes Toastify__slideInRight {
  from {
    transform: translate3d(110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInLeft {
  from {
    transform: translate3d(-110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInUp {
  from {
    transform: translate3d(0, 110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInDown {
  from {
    transform: translate3d(0, -110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideOutRight {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutLeft {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(-110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutDown {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, 500px, 0);
  }
}

@keyframes Toastify__slideOutUp {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, -500px, 0);
  }
}

.Toastify__slide-enter--top-left,
.Toastify__slide-enter--bottom-left {
  animation-name: Toastify__slideInLeft;
}

.Toastify__slide-enter--top-right,
.Toastify__slide-enter--bottom-right {
  animation-name: Toastify__slideInRight;
}

.Toastify__slide-enter--top-center {
  animation-name: Toastify__slideInDown;
}

.Toastify__slide-enter--bottom-center {
  animation-name: Toastify__slideInUp;
}

.Toastify__slide-exit--top-left,
.Toastify__slide-exit--bottom-left {
  animation-name: Toastify__slideOutLeft;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-right,
.Toastify__slide-exit--bottom-right {
  animation-name: Toastify__slideOutRight;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-center {
  animation-name: Toastify__slideOutUp;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--bottom-center {
  animation-name: Toastify__slideOutDown;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

@keyframes Toastify__spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
`;let ad=new Map;function ae(a){return((a,b,c=!1)=>{V(()=>{if(!a||typeof document>"u")return;let d=document,e=ad.get(d);if(e){b&&e.setAttribute("nonce",b);return}let f=d.createElement("style");f.textContent=a,b&&f.setAttribute("nonce",b),c?d.head.appendChild(f):d.head.prepend(f),ad.set(d,f)},[b])})(ac,a.nonce,a.appendStyleSheet),h.default.createElement(ab,a)}let af="idle-warning";a.s(["default",0,()=>{let[a,b]=(0,h.useState)("Active"),[c,d]=(0,h.useState)(5e3),{getRemainingTime:e}=function({timeout:a=12e5,promptTimeout:b=0,promptBeforeIdle:c=0,element:d=x,events:e=y,timers:f,immediateEvents:g=[],onPresenceChange:i=()=>{},onPrompt:j=()=>{},onIdle:k=()=>{},onActive:l=()=>{},onAction:m=()=>{},onMessage:n=()=>{},debounce:o=0,throttle:r=0,eventsThrottle:s=200,startOnMount:t=!0,startManually:u=!1,stopOnIdle:v=!1,crossTab:A=!1,name:B="idle-timer",syncTimers:C=0,leaderElection:D=!1,disabled:E=!1}={}){let F=(0,h.useRef)(Date.now()),G=(0,h.useRef)(Date.now()),H=(0,h.useRef)(null),I=(0,h.useRef)(null),J=(0,h.useRef)(0),K=(0,h.useRef)(0),L=(0,h.useRef)(0),M=(0,h.useRef)(0),N=(0,h.useRef)(!1),O=(0,h.useRef)(!1),P=(0,h.useRef)(!1),Q=(0,h.useRef)(!0),R=(0,h.useRef)(!1),S=(0,h.useRef)(null),T=(0,h.useRef)(null),U=(0,h.useRef)(a),V=(0,h.useRef)(0);(0,h.useEffect)(()=>{if(b&&console.warn("⚠️ IdleTimer -- The `promptTimeout` property has been deprecated in favor of `promptBeforeIdle`. It will be removed in the next major release."),c&&b)throw Error("❌ Both promptTimeout and promptBeforeIdle can not be set. The promptTimeout property will be deprecated in a future version.");if(a>=0x7fffffff)throw Error("❌ The value for the timeout property must fit in a 32 bit signed integer, 2147483647.");if(b>=0x7fffffff)throw Error("❌ The value for the promptTimeout property must fit in a 32 bit signed integer, 2147483647.");if(c>=0x7fffffff)throw Error("❌ The value for the promptBeforeIdle property must fit in a 32 bit signed integer, 2147483647.");if(c>=a)throw Error(`❌ The value for the promptBeforeIdle property must be less than the timeout property, ${a}.`);if(c?(U.current=a-c,V.current=c):(U.current=a,V.current=b),!Q.current){if(u||E)return;N.current&&(ac.current(null,aL),T.current&&T.current.active()),ar()}},[a,b,c,u,E]);let W=(0,h.useRef)(v);(0,h.useEffect)(()=>{W.current=v},[v]);let X=(0,h.useRef)(g),Y=(0,h.useRef)(d),Z=(0,h.useRef)([...new Set([...e,...g]).values()]),$=(0,h.useRef)(E);(0,h.useEffect)(()=>{$.current=E,!Q.current&&(E?au():u||ar())},[E]);let _=(0,h.useRef)(i);(0,h.useEffect)(()=>{_.current=i},[i]);let aa=(0,h.useRef)(j);(0,h.useEffect)(()=>{aa.current=j},[j]);let ab=(0,h.useRef)(k);(0,h.useEffect)(()=>{ab.current=k},[k]);let ac=(0,h.useRef)(l);(0,h.useEffect)(()=>{ac.current=l},[l]);let ad=(0,h.useRef)(m);(0,h.useEffect)(()=>{ad.current=m},[m]);let ae=(0,h.useRef)(n);(0,h.useEffect)(()=>{ae.current=n},[n]);let af=(0,h.useMemo)(()=>{let a=(a,b)=>ad.current(a,b);return o>0?function(a,b){let c;function d(...e){c&&clearTimeout(c),c=setTimeout(()=>{a(...e),c=null},b)}return d.cancel=function(){clearTimeout(c)},d}(a,o):r>0?z(a,r):a},[r,o]),ag=(0,h.useRef)();(0,h.useEffect)(()=>{A&&C&&(ag.current=z(()=>{T.current.active()},C))},[A,C]);let ah=()=>{null!==S.current&&(q.clearTimeout(S.current),S.current=null)},ai=(a,b=!0)=>{ah(),S.current=q.setTimeout(am,a||U.current),b&&(I.current=Date.now())},aj=a=>{O.current||N.current||(aa.current(a,aL),_.current({type:"active",prompted:!0},aL)),M.current=0,L.current=Date.now(),O.current=!0,ai(V.current,!1)},ak=()=>{ah(),N.current||(ab.current(null,aL),_.current({type:"idle"},aL)),N.current=!0,H.current=Date.now(),W.current?aq():O.current&&(L.current=0,O.current=!1)},al=a=>{ah(),(N.current||O.current)&&(ac.current(a,aL),_.current({type:"active",prompted:!1},aL)),O.current=!1,L.current=0,N.current=!1,J.current+=Date.now()-H.current,K.current+=Date.now()-H.current,ap(),ai()},am=a=>{if(!N.current){af.cancel&&af.cancel();let b=Date.now()-I.current;return U.current+V.current<b||!(V.current>0)||O.current?void(T.current?T.current.idle():ak()):void(T.current?T.current.prompt():aj(a))}T.current?T.current.active():al(a)},an=a=>{if(t||I.current||(I.current=Date.now(),ac.current(null,aL)),af(a,aL),O.current)return;if(ah(),!N.current&&X.current.includes(a.type))return void am(a);let b=Date.now()-I.current;N.current&&!v||!N.current&&b>=U.current?am(a):(P.current=!1,M.current=0,L.current=0,ai(),A&&C&&ag.current())},ao=(0,h.useRef)(an);(0,h.useEffect)(()=>{let a=R.current;a&&aq(),s>0?ao.current=z(an,s):ao.current=an,a&&ap()},[s,r,o,ad,A,C]);let ap=()=>{p&&Y.current&&(R.current||(Z.current.forEach(a=>{Y.current.addEventListener(a,ao.current,{capture:!0,passive:!0})}),R.current=!0))},aq=(a=!1)=>{p&&Y.current&&(R.current||a)&&(Z.current.forEach(a=>{Y.current.removeEventListener(a,ao.current,{capture:!0})}),R.current=!1)},ar=(0,h.useCallback)(a=>!$.current&&(ah(),ap(),N.current=!1,O.current=!1,P.current=!1,M.current=0,L.current=0,T.current&&!a&&T.current.start(),ai(),!0),[S,N,$,U,T]),as=(0,h.useCallback)(a=>!$.current&&(ah(),ap(),G.current=Date.now(),J.current+=Date.now()-H.current,K.current+=Date.now()-H.current,J.current=0,N.current=!1,O.current=!1,P.current=!1,M.current=0,L.current=0,T.current&&!a&&T.current.reset(),u||ai(),!0),[S,N,U,u,$,T]),at=(0,h.useCallback)(a=>!$.current&&(ah(),ap(),(N.current||O.current)&&al(),N.current=!1,O.current=!1,P.current=!1,M.current=0,L.current=0,G.current=Date.now(),T.current&&!a&&T.current.activate(),ai(),!0),[S,N,O,$,U,T]),au=(0,h.useCallback)((a=!1)=>!$.current&&!P.current&&(M.current=aC(),P.current=!0,aq(),ah(),T.current&&!a&&T.current.pause(),!0),[S,$,T]),av=(0,h.useCallback)((a=!1)=>!$.current&&!!P.current&&(P.current=!1,O.current||ap(),N.current||ai(M.current),L.current&&(L.current=Date.now()),T.current&&!a&&T.current.resume(),!0),[S,U,$,M,T]),aw=(0,h.useCallback)((a,b)=>(T.current?(b&&ae.current(a,aL),T.current.message(a)):b&&ae.current(a,aL),!0),[n]),ax=(0,h.useCallback)(()=>N.current,[N]),ay=(0,h.useCallback)(()=>O.current,[O]),az=(0,h.useCallback)(()=>T.current?T.current.isLeader:null,[T]),aA=(0,h.useCallback)(()=>T.current?T.current.isLastActive:null,[T]),aB=(0,h.useCallback)(()=>T.current?T.current.token:null,[T]),aC=(0,h.useCallback)(()=>{if(P.current)return M.current;let a=Math.floor((M.current?M.current:V.current+U.current)-(I.current?Date.now()-I.current:0));return a<0?0:Math.abs(a)},[U,V,O,M,I]),aD=(0,h.useCallback)(()=>Math.round(Date.now()-G.current),[G]),aE=(0,h.useCallback)(()=>Math.round(Date.now()-F.current),[F]),aF=(0,h.useCallback)(()=>H.current?new Date(H.current):null,[H]),aG=(0,h.useCallback)(()=>I.current?new Date(I.current):null,[I]),aH=(0,h.useCallback)(()=>N.current?Math.round(Date.now()-H.current+J.current):Math.round(J.current),[H,J]),aI=(0,h.useCallback)(()=>N.current?Math.round(Date.now()-H.current+K.current):Math.round(K.current),[H,K]),aJ=(0,h.useCallback)(()=>{let a=Math.round(aD()-aH());return a>=0?a:0},[H,J]),aK=(0,h.useCallback)(()=>{let a=Math.round(aE()-aI());return a>=0?a:0},[H,J]);(0,h.useEffect)(()=>{if(o>0&&r>0)throw Error("❌ onAction can either be throttled or debounced, not both.");f&&(q.setTimeout=f.setTimeout,q.clearTimeout=f.clearTimeout,q.setInterval=f.setInterval,q.clearInterval=f.clearInterval);let a=()=>{T.current&&T.current.close(),af.cancel&&af.cancel(),ah(),aq(!0)};return p&&window.addEventListener("beforeunload",a),()=>{p&&window.removeEventListener("beforeunload",a),T.current&&T.current.close(),af.cancel&&af.cancel(),ah(),aq(!0)}},[]),(0,h.useEffect)(()=>{T.current&&T.current.close(),A?T.current=new w({channelName:B,leaderElection:D,onPrompt:()=>{aj()},onIdle:()=>{ak()},onActive:()=>{al()},onMessage:a=>{ae.current(a,aL)},start:ar,reset:as,activate:at,pause:au,resume:av}):T.current=null},[A,B,D,aa,ab,ac,ae,ar,as,au,av]),(0,h.useEffect)(()=>{Q.current||(ah(),aq(!0)),u||E||(t?ar():ap())},[u,t,E,Q]),(0,h.useEffect)(()=>{if(!Q.current){let a=[...new Set([...e,...g]).values()];aq(),Z.current=a,Y.current=d,X.current=g,u||E||(t?ar():ap())}},[d,JSON.stringify(e),JSON.stringify(g),Q,E,u,t]),(0,h.useEffect)(()=>{Q.current&&(Q.current=!1)},[Q]);let aL={message:aw,start:ar,reset:as,activate:at,pause:au,resume:av,isIdle:ax,isPrompted:ay,isLeader:az,isLastActiveTab:aA,getTabId:aB,getRemainingTime:aC,getElapsedTime:aD,getTotalElapsedTime:aE,getLastIdleTime:aF,getLastActiveTime:aG,getIdleTime:aH,getTotalIdleTime:aI,getActiveTime:aJ,getTotalActiveTime:aK,setOnPresenceChange:a=>{i=a,_.current=a},setOnPrompt:a=>{j=a,aa.current=a},setOnIdle:a=>{k=a,ab.current=a},setOnActive:a=>{l=a,ac.current=a},setOnAction:a=>{m=a,ad.current=a},setOnMessage:a=>{n=a,ae.current=a}};return aL}({onIdle:()=>{b("Inactive")},onActive:()=>{b("Active")},onAction:()=>{b("Active")},timeout:5e3,throttle:500});return(0,h.useEffect)(()=>{let a=setInterval(()=>{d(Math.ceil(e()/1e3))},500);return()=>{clearInterval(a)}},[e]),(0,h.useEffect)(()=>{"Inactive"===a?U.isActive(af)||U.warning("You've been inactive for too long. Please interact with the page to continue.",{toastId:af,autoClose:!1,hideProgressBar:!0,theme:"colored"}):(U.dismiss(af),U.success("Welcome back!",{hideProgressBar:!0,autoClose:2e3,theme:"colored"}))},[a]),(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("div",{className:"card",children:[(0,f.jsx)("div",{className:"card-header",children:(0,f.jsx)("h4",{className:"card-title",children:"Idle Timer Plugin"})}),(0,f.jsxs)("div",{className:"card-body",children:["Inactive"===a&&(0,f.jsx)("div",{className:"bg-danger/15 text-danger idle-alert mb-4 rounded px-4 py-3",role:"alert",children:"Your session has expired. Please move your mouse to resume your activity."}),(0,f.jsx)("p",{className:"text-default-400",children:"The Idle Timer plugin allows you to monitor user activity on the page. Idle is defined as a lack of mouse movement, scrolling, or keyboard input."}),(0,f.jsxs)("div",{className:"p-6 text-center",children:[(0,f.jsx)(g.f,{icon:"fingerprint",className:"block mb-5 text-4xl mx-auto"}),(0,f.jsxs)("h3",{className:"mb-2 text-2xl italic",children:["Please stay idle for ",c," seconds"]})]}),(0,f.jsx)("p",{children:"You can instantiate the timer either statically or on a specific element. Element-bound timers will only track activity within that element, whereas global timers will monitor activity on the entire page."})]})]}),(0,f.jsx)(ae,{})]})}],105165)}]);