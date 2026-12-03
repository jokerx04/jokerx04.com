(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,742033,a=>{"use strict";let b,c,d;var e=a.i(271645),f=Object.create,g=Object.defineProperty,h=Object.getOwnPropertyDescriptor,i=Object.getOwnPropertyNames,j=Object.getPrototypeOf,k=Object.prototype.hasOwnProperty,l=function(a,b){return function(){return a&&(b=a(a=0)),b}},m=function(a,b){return function(){return b||a((b={exports:{}}).exports,b),b.exports}};function n(a,b){return null!=b&&"u">typeof Symbol&&b[Symbol.hasInstance]?!!b[Symbol.hasInstance](a):n(a,b)}var o=l(function(){o()});function p(a){return a&&"u">typeof Symbol&&a.constructor===Symbol?"symbol":typeof a}var q=l(function(){}),r=m(function(a,b){var c=Array.prototype.slice;b.exports=function(a,b){for(("length"in a)||(a=[a]),a=c.call(a);a.length;){var d=a.shift(),e=b(d);if(e)return e;d.childNodes&&d.childNodes.length&&(a=c.call(d.childNodes).concat(a))}}}),s=m(function(a,b){function c(a,b){if(!n(this,c))return new c(a,b);this.data=a,this.nodeValue=a,this.length=a.length,this.ownerDocument=b||null}o(),b.exports=c,c.prototype.nodeType=8,c.prototype.nodeName="#comment",c.prototype.toString=function(){return"[object Comment]"}}),t=m(function(a,b){function c(a,b){if(!n(this,c))return new c(a);this.data=a||"",this.length=this.data.length,this.ownerDocument=b||null}o(),b.exports=c,c.prototype.type="DOMTextNode",c.prototype.nodeType=3,c.prototype.nodeName="#text",c.prototype.toString=function(){return this.data},c.prototype.replaceData=function(a,b,c){var d=this.data,e=d.substring(0,a),f=d.substring(a+b,d.length);this.data=e+c+f,this.length=this.data.length}}),u=m(function(a,b){b.exports=function(a){var b=this,c=a.type;a.target||(a.target=b),b.listeners||(b.listeners={});var d=b.listeners[c];if(d)return d.forEach(function(c){a.currentTarget=b,"function"==typeof c?c(a):c.handleEvent(a)});b.parentNode&&b.parentNode.dispatchEvent(a)}}),v=m(function(a,b){b.exports=function(a,b){this.listeners||(this.listeners={}),this.listeners[a]||(this.listeners[a]=[]),-1===this.listeners[a].indexOf(b)&&this.listeners[a].push(b)}}),w=m(function(a,b){b.exports=function(a,b){if(this.listeners&&this.listeners[a]){var c=this.listeners[a],d=c.indexOf(b);-1!==d&&c.splice(d,1)}}}),x=m(function(a,b){q(),b.exports=function a(b){switch(b.nodeType){case 3:return e(b.data);case 8:return"<!--"+b.data+"-->";default:var f,g,h;return g=[],h=(f=b).tagName,"http://www.w3.org/1999/xhtml"===f.namespaceURI&&(h=h.toLowerCase()),g.push("<"+h+function(a){var b=[];for(var c in a)(function(a,b){var c=p(a[b]);return"style"===b&&Object.keys(a.style).length>0||a.hasOwnProperty(b)&&("string"===c||"boolean"===c||"number"===c)&&"nodeName"!==b&&"className"!==b&&"tagName"!==b&&"textContent"!==b&&"innerText"!==b&&"namespaceURI"!==b&&"innerHTML"!==b})(a,c)&&b.push({name:c,value:a[c]});for(var e in a._attributes)for(var f in a._attributes[e]){var g=a._attributes[e][f],h=(g.prefix?g.prefix+":":"")+f;b.push({name:h,value:g.value})}return a.className&&b.push({name:"class",value:a.className}),b.length?d(b):""}(f)+function(a){var b=a.dataset,c=[];for(var e in b)c.push({name:"data-"+e,value:b[e]});return c.length?d(c):""}(f)),c.indexOf(h)>-1?g.push(" />"):(g.push(">"),f.childNodes.length?g.push.apply(g,f.childNodes.map(a)):f.textContent||f.innerText?g.push(e(f.textContent||f.innerText)):f.innerHTML&&g.push(f.innerHTML),g.push("</"+h+">")),g.join("")}};var c=["area","base","br","col","embed","hr","img","input","keygen","link","menuitem","meta","param","source","track","wbr"];function d(a){var b=[];return a.forEach(function(a){var c=a.name,d=a.value;"style"===c&&(d=function(a){if("string"==typeof a)return a;var b="";return Object.keys(a).forEach(function(c){var d=a[c];c=c.replace(/[A-Z]/g,function(a){return"-"+a.toLowerCase()}),b+=c+":"+d+";"}),b}(d)),b.push(c+'="'+e(d).replace(/"/g,"&quot;")+'"')}),b.length?" "+b.join(" "):""}function e(a){var b="";return"string"==typeof a?b=a:a&&(b=a.toString()),b.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}}),y=m(function(a,b){o();var c=r(),d=u(),e=v(),f=w(),g=x(),h="http://www.w3.org/1999/xhtml";function i(a,b,c){if(!n(this,i))return new i(a);var d=void 0===c?h:c||null;this.tagName=d===h?String(a).toUpperCase():a,this.nodeName=this.tagName,this.className="",this.dataset={},this.childNodes=[],this.parentNode=null,this.style={},this.ownerDocument=b||null,this.namespaceURI=d,this._attributes={},"INPUT"===this.tagName&&(this.type="text")}b.exports=i,i.prototype.type="DOMElement",i.prototype.nodeType=1,i.prototype.appendChild=function(a){return a.parentNode&&a.parentNode.removeChild(a),this.childNodes.push(a),a.parentNode=this,a},i.prototype.replaceChild=function(a,b){a.parentNode&&a.parentNode.removeChild(a);var c=this.childNodes.indexOf(b);return b.parentNode=null,this.childNodes[c]=a,a.parentNode=this,b},i.prototype.removeChild=function(a){var b=this.childNodes.indexOf(a);return this.childNodes.splice(b,1),a.parentNode=null,a},i.prototype.insertBefore=function(a,b){a.parentNode&&a.parentNode.removeChild(a);var c=null==b?-1:this.childNodes.indexOf(b);return c>-1?this.childNodes.splice(c,0,a):this.childNodes.push(a),a.parentNode=this,a},i.prototype.setAttributeNS=function(a,b,c){var d=null,e=b,f=b.indexOf(":");(f>-1&&(d=b.substr(0,f),e=b.substr(f+1)),"INPUT"===this.tagName&&"type"===b)?this.type=c:(this._attributes[a]||(this._attributes[a]={}))[e]={value:c,prefix:d}},i.prototype.getAttributeNS=function(a,b){var c=this._attributes[a],d=c&&c[b]&&c[b].value;return"INPUT"===this.tagName&&"type"===b?this.type:"string"!=typeof d?null:d},i.prototype.removeAttributeNS=function(a,b){var c=this._attributes[a];c&&delete c[b]},i.prototype.hasAttributeNS=function(a,b){var c=this._attributes[a];return!!c&&b in c},i.prototype.setAttribute=function(a,b){return this.setAttributeNS(null,a,b)},i.prototype.getAttribute=function(a){return this.getAttributeNS(null,a)},i.prototype.removeAttribute=function(a){return this.removeAttributeNS(null,a)},i.prototype.hasAttribute=function(a){return this.hasAttributeNS(null,a)},i.prototype.removeEventListener=f,i.prototype.addEventListener=e,i.prototype.dispatchEvent=d,i.prototype.focus=function(){},i.prototype.toString=function(){return g(this)},i.prototype.getElementsByClassName=function(a){var b=a.split(" "),d=[];return c(this,function(a){if(1===a.nodeType){var c=(a.className||"").split(" ");b.every(function(a){return -1!==c.indexOf(a)})&&d.push(a)}}),d},i.prototype.getElementsByTagName=function(a){a=a.toLowerCase();var b=[];return c(this.childNodes,function(c){1===c.nodeType&&("*"===a||c.tagName.toLowerCase()===a)&&b.push(c)}),b},i.prototype.contains=function(a){return c(this,function(b){return a===b})||!1}}),z=m(function(a,b){o();var c=y();function d(a){if(!n(this,d))return new d;this.childNodes=[],this.parentNode=null,this.ownerDocument=a||null}b.exports=d,d.prototype.type="DocumentFragment",d.prototype.nodeType=11,d.prototype.nodeName="#document-fragment",d.prototype.appendChild=c.prototype.appendChild,d.prototype.replaceChild=c.prototype.replaceChild,d.prototype.removeChild=c.prototype.removeChild,d.prototype.toString=function(){return this.childNodes.map(function(a){return String(a)}).join("")}}),A=m(function(a,b){function c(a){}b.exports=c,c.prototype.initEvent=function(a,b,c){this.type=a,this.bubbles=b,this.cancelable=c},c.prototype.preventDefault=function(){}}),B=m(function(a,b){o();var c=r(),d=s(),e=t(),f=y(),g=z(),h=A(),i=u(),j=v(),k=w();function l(){if(!n(this,l))return new l;this.head=this.createElement("head"),this.body=this.createElement("body"),this.documentElement=this.createElement("html"),this.documentElement.appendChild(this.head),this.documentElement.appendChild(this.body),this.childNodes=[this.documentElement],this.nodeType=9}b.exports=l;var m=l.prototype;m.createTextNode=function(a){return new e(a,this)},m.createElementNS=function(a,b){return new f(b,this,null===a?null:String(a))},m.createElement=function(a){return new f(a,this)},m.createDocumentFragment=function(){return new g(this)},m.createEvent=function(a){return new h(a)},m.createComment=function(a){return new d(a,this)},m.getElementById=function(a){return a=String(a),c(this.childNodes,function(b){if(String(b.id)===a)return b})||null},m.getElementsByClassName=f.prototype.getElementsByClassName,m.getElementsByTagName=f.prototype.getElementsByTagName,m.contains=f.prototype.contains,m.removeEventListener=k,m.addEventListener=j,m.dispatchEvent=i}),C=m(function(a,b){b.exports=new(B())}),D=m(function(b,c){var d,e=a.g,f=C();"u">typeof document?d=document:(d=e["__GLOBAL_DOCUMENT_CACHE@4"])||(d=e["__GLOBAL_DOCUMENT_CACHE@4"]=f),c.exports=d});function E(a,b){(null==b||b>a.length)&&(b=a.length);for(var c=0,d=Array(b);c<b;c++)d[c]=a[c];return d}function F(a,b){if(a){if("string"==typeof a)return E(a,b);var c=Object.prototype.toString.call(a).slice(8,-1);if("Object"===c&&a.constructor&&(c=a.constructor.name),"Map"===c||"Set"===c)return Array.from(c);if("Arguments"===c||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(c))return E(a,b)}}function G(a,b){return function(a){if(Array.isArray(a))return a}(a)||function(a,b){var c=null==a?null:"u">typeof Symbol&&a[Symbol.iterator]||a["@@iterator"];if(null!=c){var d,e,f=[],g=!0,h=!1;try{for(c=c.call(a);!(g=(d=c.next()).done)&&(f.push(d.value),!(b&&f.length===b));g=!0);}catch(a){h=!0,e=a}finally{try{g||null==c.return||c.return()}finally{if(h)throw e}}return f}}(a,b)||F(a,b)||function(){throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}var H="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof self?self:{},I=function(){var a=H.performance,b=a&&a.timing,c=b&&b.navigationStart;return Math.round("number"==typeof c&&"function"==typeof a.now?c+a.now():Date.now())},J=function(){if("function"==typeof(null==(a=H.crypto)?void 0:a.getRandomValues)){c=new Uint8Array(32),H.crypto.getRandomValues(c);for(var a,b,c,d=0;d<32;d++)c[d]=c[d]%16}else{c=[];for(var e=0;e<32;e++)c[e]=16*Math.random()|0}var f=0;b="xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(a){var b="x"===a?c[f]:3&c[f]|8;return f++,b.toString(16)});var g=I(),h=null==g?void 0:g.toString(16).substring(3);return h?b.substring(0,28)+h:b},K=function(){return("000000"+(0x81bf1000*Math.random()|0).toString(36)).slice(-6)},L=function(a){var b;if(a&&void 0!==a.nodeName)return a.muxId||(a.muxId=K()),a.muxId;try{b=document.querySelector(a)}catch(a){}return b&&!b.muxId&&(b.muxId=a),(null==b?void 0:b.muxId)||a},M=function(a){a&&void 0!==a.nodeName?a=L(b=a):b=document.querySelector(a);var b,c=b&&b.nodeName?b.nodeName.toLowerCase():"";return[b,a,c]};function N(a){return function(a){if(Array.isArray(a))return E(a)}(a)||function(a){if("u">typeof Symbol&&null!=a[Symbol.iterator]||null!=a["@@iterator"])return Array.from(a)}(a)||F(a)||function(){throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}var O=function(a){var b,c,d,e,f,g=arguments.length>1&&void 0!==arguments[1]?arguments[1]:3,h=a?[console,a]:[console],i=(b=console.trace).bind.apply(b,N(h)),j=(c=console.info).bind.apply(c,N(h)),k=(d=console.debug).bind.apply(d,N(h)),l=(e=console.warn).bind.apply(e,N(h)),m=(f=console.error).bind.apply(f,N(h)),n=g;return{trace:function(){for(var a=arguments.length,b=Array(a),c=0;c<a;c++)b[c]=arguments[c];if(!(n>0))return i.apply(void 0,N(b))},debug:function(){for(var a=arguments.length,b=Array(a),c=0;c<a;c++)b[c]=arguments[c];if(!(n>1))return k.apply(void 0,N(b))},info:function(){for(var a=arguments.length,b=Array(a),c=0;c<a;c++)b[c]=arguments[c];if(!(n>2))return j.apply(void 0,N(b))},warn:function(){for(var a=arguments.length,b=Array(a),c=0;c<a;c++)b[c]=arguments[c];if(!(n>3))return l.apply(void 0,N(b))},error:function(){for(var a=arguments.length,b=Array(a),c=0;c<a;c++)b[c]=arguments[c];if(!(n>4))return m.apply(void 0,N(b))},get level(){return n},set level(a){a!==this.level&&(n=null!=a?a:g)}}}("[mux]");function P(){return"1"===(H.doNotTrack||H.navigator&&H.navigator.doNotTrack)}function Q(a){if(void 0===a)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function R(a,b){if(!n(a,b))throw TypeError("Cannot call a class as a function")}function S(a,b){for(var c=0;c<b.length;c++){var d=b[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(a,d.key,d)}}function T(a,b,c){return b&&S(a.prototype,b),c&&S(a,c),a}function U(a,b,c){return b in a?Object.defineProperty(a,b,{value:c,enumerable:!0,configurable:!0,writable:!0}):a[b]=c,a}function V(a){return(V=Object.setPrototypeOf?Object.getPrototypeOf:function(a){return a.__proto__||Object.getPrototypeOf(a)})(a)}function W(a,b,c){return(W="u">typeof Reflect&&Reflect.get?Reflect.get:function(a,b,c){var d=function(a,b){for(;!Object.prototype.hasOwnProperty.call(a,b)&&null!==(a=V(a)););return a}(a,b);if(d){var e=Object.getOwnPropertyDescriptor(d,b);return e.get?e.get.call(c||a):e.value}})(a,b,c||a)}function X(a,b){return(X=Object.setPrototypeOf||function(a,b){return a.__proto__=b,a})(a,b)}function Y(a,b){if("function"!=typeof b&&null!==b)throw TypeError("Super expression must either be null or a function");a.prototype=Object.create(b&&b.prototype,{constructor:{value:a,writable:!0,configurable:!0}}),b&&X(a,b)}function Z(a){var b=function(){if("u"<typeof Reflect||!Reflect.construct||Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch(a){return!1}}();return function(){var c,d=V(a);return c=b?Reflect.construct(d,arguments,V(this).constructor):d.apply(this,arguments),c&&("object"===p(c)||"function"==typeof c)?c:Q(this)}}o(),q();var $=function(a){return _(a)[0]},_=function(a){if("string"!=typeof a||""===a)return["localhost"];var b,c=(a.match(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/)||[])[4];return c&&(b=(c.match(/[^\.]+\.[^\.]+$/)||[])[0]),[c,b]},aa=function(){var a=H.performance;return void 0!==(a&&a.timing)},ab=function(){var a=H.performance,b=a&&a.timing;return b&&b.domContentLoadedEventEnd},ac=function(){var a=H.performance,b=a&&a.timing;return b&&b.navigationStart};function ad(a,b,c){c=void 0===c?1:c,a[b]=a[b]||0,a[b]+=c}function ae(a){for(var b=1;b<arguments.length;b++){var c=null!=arguments[b]?arguments[b]:{},d=Object.keys(c);"function"==typeof Object.getOwnPropertySymbols&&(d=d.concat(Object.getOwnPropertySymbols(c).filter(function(a){return Object.getOwnPropertyDescriptor(c,a).enumerable}))),d.forEach(function(b){U(a,b,c[b])})}return a}function af(a,b){return b=null!=b?b:{},Object.getOwnPropertyDescriptors?Object.defineProperties(a,Object.getOwnPropertyDescriptors(b)):(function(a){var b=Object.keys(a);if(Object.getOwnPropertySymbols){var c=Object.getOwnPropertySymbols(a);b.push.apply(b,c)}return b})(Object(b)).forEach(function(c){Object.defineProperty(a,c,Object.getOwnPropertyDescriptor(b,c))}),a}var ag=["x-request-id","cf-ray","x-amz-cf-id","x-akamai-request-id"],ah=["x-cdn","content-type"].concat(ag);function ai(a){var b={};return(a=a||"").trim().split(/[\r\n]+/).forEach(function(a){if(a){var c=a.split(": "),d=c.shift();d&&(ah.indexOf(d.toLowerCase())>=0||0===d.toLowerCase().indexOf("x-litix-"))&&(b[d]=c.join(": "))}}),b}function aj(a){if(a){var b=ag.find(function(b){return void 0!==a[b]});return b?a[b]:void 0}}var ak=function(a){var b={};for(var c in a){var d=a[c];-1!==d["DATA-ID"].search("io.litix.data.")&&(b[d["DATA-ID"].replace("io.litix.data.","")]=d.VALUE)}return b},al=["addtrack","removetrack","change"],am=function(a,b){try{if(a&&b in a){var c,d=a[b];if(d&&"object"==typeof d&&"length"in d&&"number"==typeof d.length&&(c=d)&&"object"==typeof c&&"addEventListener"in c&&"function"==typeof c.addEventListener&&"removeEventListener"in c&&"function"==typeof c.removeEventListener)return d}}catch(a){O.warn("Unable to access `"+b+"` on the media element.",a)}},an=function(a,b,c){if(!(a.readyState<1))return Array.prototype.find.call(b,c)||null},ao=function(a,b,c,d){var e=am(a,b);if(e){var f,g=function(){try{var g=an(a,e,c);void 0!==g&&g!==f&&(f=g,d(f))}catch(a){O.warn("Exception while checking `"+b+"` for changes.",a)}},h=function(){try{a.removeEventListener("loadedmetadata",g),a.removeEventListener("emptied",g),al.forEach(function(a){return e.removeEventListener(a,g)})}catch(a){O.warn("Unable to stop monitoring `"+b+"`.",a)}};try{al.forEach(function(a){return e.addEventListener(a,g)}),a.addEventListener("loadedmetadata",g),a.addEventListener("emptied",g)}catch(a){O.warn("Unable to monitor `"+b+"`.",a),h();return}return{refresh:g,destroy:h}}},ap=function(a){switch(a){case 1:return"mono";case 2:return"stereo";case 6:return"5.1";case 8:return"7.1"}return String(a)},aq=function(a){if(!a)return{player_audio_track_enabled:!1};var b,c,d={player_audio_track_enabled:!0};return a.label&&(d.player_audio_track_name=a.label),a.language&&(d.player_audio_track_language=a.language),null!=(b=a.configuration)&&b.codec&&(d.player_audio_track_codec=a.configuration.codec),null!=(c=a.configuration)&&c.numberOfChannels&&(d.player_audio_track_channels=ap(a.configuration.numberOfChannels)),d},ar=function(a){return a.enabled},as=function(a){var b=am(a,"audioTracks");if(b){var c=an(a,b,ar);return void 0===c?void 0:aq(c)}if("mozHasAudio"in a&&"boolean"==typeof a.mozHasAudio)return{player_audio_track_enabled:a.mozHasAudio}},at=function(a){var b=a.mediaElement,c=a.onChange;return ao(b,"audioTracks",ar,function(a){return c(aq(a))})},au=function(a){switch(a){case"captions":return"cc";case"subtitles":case"forced":return"subtitles"}},av=function(a){return"showing"===a.mode&&void 0!==au(a.kind)},aw=function(a,b){if(Array.prototype.some.call(b.querySelectorAll("track"),function(b){return b.track===a}))return"webvtt"},ax=function(a,b){if(!a)return{player_text_track_enabled:!1};var c={player_text_track_enabled:!0},d=au(a.kind);d&&(c.player_text_track_type=d);var e=aw(a,b);return e&&(c.player_text_track_format=e),a.label&&(c.player_text_track_name=a.label),a.language&&(c.player_text_track_language=a.language),c},ay=function(a){var b=am(a,"textTracks");if(b){var c=an(a,b,av);if(void 0!==c)return ax(c,a)}},az=function(a){var b=a.mediaElement,c=a.onChange;return ao(b,"textTracks",av,function(a){return c(ax(a,b))})},aA=function(a,b){var c=Object.keys(a),d=Object.keys(b);return c.length===d.length&&c.every(function(c){return Object.prototype.hasOwnProperty.call(b,c)&&a[c]===b[c]})},aB=function(a){if(a){if((a=String(a)).endsWith("/JOC"))return"atmos";var b=parseInt(a,10);return String(b)===a?ap(b):a}},aC=function(a){if(a.length)return a[0].player_audio_track_enabled?a.reduce(function(a,b){return ae({},b,a)}):{player_audio_track_enabled:!1}},aD=function(a){var b,c={player_audio_track_enabled:!0};a.name&&(c.player_audio_track_name=a.name),a.lang&&(c.player_audio_track_language=a.lang),a.audioCodec&&(c.player_audio_track_codec=a.audioCodec);var d=a.channels||(null==(b=a.attrs)?void 0:b.CHANNELS),e=d&&aB(d);return e&&(c.player_audio_track_channels=e),c},aE=["mp4a","ac-3","ec-3","ac-4","opus","flac","alac"],aF=function(a){var b,c,d={player_audio_track_enabled:!0};if(a.codec){var e="audio"===a.id?a.codec:a.codec.split(",").map(function(a){return a.trim()}).find(function(a){return -1!==aE.indexOf(a.slice(0,4).toLowerCase())});e&&(d.player_audio_track_codec=e)}return null!=(c=a.metadata)&&c.channelCount&&(d.player_audio_track_channels=ap(null==(b=a.metadata)?void 0:b.channelCount)),d},aG=function(a){var b=a.find(function(a){return a.audio});if(b)return b.audio;var c=a.find(function(a){return a.audiovideo});return null==c?void 0:c.audiovideo},aH=function(a,b){var c=!1,d=!0,e=!1,f=void 0;try{for(var g,h=["player_audio_track_name","player_audio_track_language"][Symbol.iterator]();!(d=(g=h.next()).done);d=!0){var i=g.value,j=a[i],k=b[i];if(j&&k){if(j!==k)return!1;c=!0}}}catch(a){e=!0,f=a}finally{try{d||null==h.return||h.return()}finally{if(e)throw f}}return c},aI=function(){function a(b){var c=b.hls,d=b.Hls,e=b.onAudioTrackChange,f=this;R(this,a),U(this,"hls",void 0),U(this,"audioSwitchIsPlayheadBased",!1),U(this,"listeners",[]),U(this,"onAudioTrackChange",void 0),U(this,"previousEvent",void 0),U(this,"transition",void 0),this.onAudioTrackChange=e;var g=G(String(null==d?void 0:d.version).split("."),2),h=g[0],i=g[1];if("1"!==h)return void O.warn("Unsupported hls.js version "+(null==d?void 0:d.version)+" for audiotrackchange detection. Audio track changes are only reported from the media element.");var j=parseInt(i);isFinite(j)&&j>=7&&(this.audioSwitchIsPlayheadBased=!0);var k,l=d.Events||{},m=(U(k={},l.LEVEL_SWITCHING,this.onLevelSwitching),U(k,l.LEVEL_SWITCHED,this.onLevelSwitched),U(k,l.AUDIO_TRACK_SWITCHING,this.onAudioTrackSwitching),U(k,l.AUDIO_TRACK_SWITCHED,this.onAudioTrackSwitched),U(k,l.BUFFER_CODECS,this.onBufferCodecs),U(k,l.MANIFEST_LOADING,this.onManifestLoading),U(k,l.MEDIA_ATTACHED,this.onMediaAttached),U(k,l.MEDIA_DETACHING,this.onMediaDetaching),U(k,l.ERROR,this.onError),k);this.hls=c,this.addMediaElementMonitorOverride(),Object.keys(m).forEach(function(a){var b=m[a],d=function(a,c){try{b.call(f,a,c)}catch(b){O.warn("Exception in hls.js "+a+" handler for audiotrackchange.",b)}};f.listeners.push([a,d]),c.on(a,d)})}return T(a,[{key:"addMediaElementMonitorOverride",value:function(){var a,b,c=this;null!=(b=this.hls)&&null!=(a=b.media)&&a.mux&&(this.hls.media.mux.audioTrackChangeHandler=function(a){return c.onMediaElementMonitorEvent(a)})}},{key:"removeMediaElementMonitorOverride",value:function(){var a,b,c;null==(c=this.hls)||null==(b=c.media)||null==(a=b.mux)||delete a.audioTrackChangeHandler}},{key:"destroy",value:function(){var a=this.hls;a&&(this.removeMediaElementMonitorOverride(),this.hls=void 0,this.transition=void 0,this.listeners.forEach(function(b){var c=G(b,2),d=c[0],e=c[1];return a.off(d,e)}),this.listeners=[])}},{key:"onMediaElementMonitorEvent",value:function(a){this.transition&&(this.transition.mediaElementMonitorEvent=a)}},{key:"onManifestLoading",value:function(){this.transition=void 0}},{key:"onMediaAttached",value:function(){this.addMediaElementMonitorOverride()}},{key:"onMediaDetaching",value:function(){this.removeMediaElementMonitorOverride(),this.transition=void 0,this.previousEvent=void 0}},{key:"onError",value:function(a,b){null!=b&&b.fatal&&(this.transition=void 0)}},{key:"onLevelSwitching",value:function(a,b){this.transition=this.transition||{},this.transition.levelSwitching=ae({},b),this.transition.levelSwitched&&(this.transition.levelSwitched=void 0,this.transition.bufferCodecs=void 0)}},{key:"onLevelSwitched",value:function(a,b){this.transition&&(this.transition.levelSwitched=ae({},b),this.checkTransitionFinished())}},{key:"onBufferCodecs",value:function(a,b){this.transition&&(this.transition.bufferCodecs=this.transition.bufferCodecs||[],this.transition.bufferCodecs.push(ae({},b)))}},{key:"onAudioTrackSwitching",value:function(a,b){this.transition=this.transition||{},this.transition.audioTrackSwitching=ae({},b);var c,d,e,f="number"==typeof(null==b?void 0:b.id)?b.id:null==(c=this.hls)?void 0:c.audioTrack;this.transition.audioTrackObj=null==(e=this.hls)||null==(d=e.audioTracks)?void 0:d[f],this.transition.audioTrackSwitched&&(this.transition.audioTrackSwitched=void 0,this.transition.bufferCodecs=void 0)}},{key:"onAudioTrackSwitched",value:function(a,b){this.transition&&(this.transition.audioTrackSwitched=ae({},b),this.checkTransitionFinished())}},{key:"checkTransitionFinished",value:function(){var a,b,c,d=this.transition;if(d&&!(d.audioTrackSwitching&&!d.audioTrackSwitched)&&!(d.levelSwitching&&!d.levelSwitched)){this.transition=void 0;var e=d.audioTrackObj||(null==(b=this.hls)||null==(a=b.audioTracks)?void 0:a[this.hls.audioTrack]),f=(null==(c=d.bufferCodecs)?void 0:c.length)&&aG(d.bufferCodecs);if(!(e&&!d.audioTrackSwitched&&!f&&!d.mediaElementMonitorEvent)){var g=[],h=e&&aD(e);h&&g.push(h),f&&g.push(aF(f));var i=d.mediaElementMonitorEvent;if(!i){var j,k=null==(j=this.hls)?void 0:j.media;k&&(this.audioSwitchIsPlayheadBased||d.levelSwitched)&&(i=as(k))}i&&(!h||aH(i,h))&&g.push(i);var l=aC(g);if(l){var m=this.previousEvent;m&&!d.audioTrackSwitched&&aA(m,l)||(this.previousEvent=l,this.onAudioTrackChange(ae({},l)))}}}}}]),a}(),aJ=["public.accessibility.transcribes-spoken-dialog","public.accessibility.describes-music-and-sound"],aK=function(a){if(a){var b=a.split(",").map(function(a){return a.trim()});if(aJ.every(function(a){return -1!==b.indexOf(a)}))return"cc"}return"subtitles"},aL=function(a){if(a)return"wvtt"===a?"webvtt":0===a.indexOf("stpp")?"ttml":a},aM=function(a){var b,c={player_text_track_enabled:!0},d=aK(a.characteristics||(null==(b=a.attrs)?void 0:b.CHARACTERISTICS));d&&(c.player_text_track_type=d);var e=aL(a.textCodec);return e&&(c.player_text_track_format=e),a.name&&(c.player_text_track_name=a.name),a.lang&&(c.player_text_track_language=a.lang),c},aN=function(){function a(b){var c=b.hls,d=b.Hls,e=b.onTextTrackChange,f=this;if(R(this,a),U(this,"hls",void 0),U(this,"listeners",[]),U(this,"onTextTrackChange",void 0),U(this,"levelSwitched",!1),U(this,"previousEvent",void 0),this.onTextTrackChange=e,"1"!==G(String(null==d?void 0:d.version).split("."),1)[0])return void O.warn("Unsupported hls.js version "+(null==d?void 0:d.version)+" for texttrackchange detection. Text track changes are only reported from the media element.");var g=d.Events||{},h=[[g.LEVEL_SWITCHED,this.onLevelSwitched],[g.SUBTITLE_TRACKS_UPDATED,this.refresh],[g.SUBTITLE_TRACKS_CLEARED,this.refresh],[g.SUBTITLE_TRACK_SWITCH,this.refresh],[g.MEDIA_ATTACHED,this.onMediaAttached],[g.MEDIA_DETACHING,this.onMediaDetaching]];this.hls=c,this.addMediaElementMonitorOverride(),h.forEach(function(a){var b=G(a,2),d=b[0],e=b[1];if(d){var g=function(a){try{e.call(f)}catch(b){O.warn("Exception in hls.js "+a+" handler for texttrackchange.",b)}};f.listeners.push([d,g]),c.on(d,g)}}),this.refresh()}return T(a,[{key:"addMediaElementMonitorOverride",value:function(){var a,b,c=this;null!=(b=this.hls)&&null!=(a=b.media)&&a.mux&&(this.hls.media.mux.textTrackChangeHandler=function(a){return c.onMediaElementMonitorEvent(a)})}},{key:"removeMediaElementMonitorOverride",value:function(){var a,b,c;null==(c=this.hls)||null==(b=c.media)||null==(a=b.mux)||delete a.textTrackChangeHandler}},{key:"destroy",value:function(){var a=this.hls;a&&(this.removeMediaElementMonitorOverride(),this.hls=void 0,this.listeners.forEach(function(b){var c=G(b,2),d=c[0],e=c[1];return a.off(d,e)}),this.listeners=[])}},{key:"getSelectedSubtitleTrack",value:function(){var a,b=this.hls;if(!(!b||"number"!=typeof b.subtitleTrack||b.subtitleTrack<0))return null==(a=b.subtitleTracks)?void 0:a[b.subtitleTrack]}},{key:"onMediaElementMonitorEvent",value:function(a){try{if(this.getSelectedSubtitleTrack())return;this.emit(a)}catch(a){O.warn("Exception handling a media element text track change for hls.js.",a)}}},{key:"onLevelSwitched",value:function(){this.levelSwitched=!0,this.refresh()}},{key:"onMediaAttached",value:function(){this.addMediaElementMonitorOverride(),this.getSelectedSubtitleTrack()&&this.refresh()}},{key:"onMediaDetaching",value:function(){this.removeMediaElementMonitorOverride(),this.previousEvent=void 0}},{key:"isLevelSwitched",value:function(){var a,b=null==(a=this.hls)?void 0:a.currentLevel;return this.levelSwitched||"number"==typeof b&&b>=0}},{key:"refresh",value:function(){try{var a=this.hls;if(!a||!this.isLevelSwitched())return;var b=this.getSelectedSubtitleTrack();if(b)return void this.emit(aM(b));var c=a.media&&ay(a.media);c&&this.emit(c)}catch(a){O.warn("Exception while refreshing the hls.js text track state.",a)}}},{key:"emit",value:function(a){this.previousEvent&&aA(this.previousEvent,a)||(this.previousEvent=a,this.onTextTrackChange(ae({},a)))}}]),a}(),aO=function(a){if(!a)return{};var b=ac(),c=a.loading,d=c?c.start:a.trequest,e=c?c.first:a.tfirst,f=c?c.end:a.tload;return{bytesLoaded:a.total,requestStart:Math.round(b+d),responseStart:Math.round(b+e),responseEnd:Math.round(b+f)}},aP=function(a){if(!(!a||"function"!=typeof a.getAllResponseHeaders))return ai(a.getAllResponseHeaders())},aQ=function(a,b,c){arguments.length>3&&void 0!==arguments[3]&&arguments[3];var d=arguments.length>4?arguments[4]:void 0,e=a.log,f=a.utils.secondsToMs,g=function(a){var b,c=parseInt(d.version);return 1===c&&null!==a.programDateTime&&(b=a.programDateTime),0===c&&null!==a.pdt&&(b=a.pdt),b};if(!aa())return void e.warn("performance timing not supported. Not tracking HLS.js.");var h=function(c,d){return a.emit(b,c,d)},i=function(a,b){var c=b.levels,d=b.audioTracks,e=b.url,f=b.stats,g=b.networkDetails,i=b.sessionData,j={},k={};c.forEach(function(a,b){j[b]={width:a.width,height:a.height,bitrate:a.bitrate,attrs:a.attrs}}),d.forEach(function(a,b){k[b]={name:a.name,language:a.lang,bitrate:a.bitrate}});var l=aO(f),m=l.bytesLoaded,n=l.requestStart,o=l.responseStart,p=l.responseEnd;h("requestcompleted",af(ae({},ak(i)),{request_event_type:a,request_bytes_loaded:m,request_start:n,request_response_start:o,request_response_end:p,request_type:"manifest",request_hostname:$(e),request_response_headers:aP(g),request_rendition_lists:{media:j,audio:k,video:{}}}))};c.on(d.Events.MANIFEST_LOADED,i);var j=function(a,b){var c=b.details,d=b.level,e=b.networkDetails,i=aO(b.stats),j=i.bytesLoaded,k=i.requestStart,l=i.responseStart,m=i.responseEnd,n=c.fragments[c.fragments.length-1],o=g(n)+f(n.duration);h("requestcompleted",{request_event_type:a,request_bytes_loaded:j,request_start:k,request_response_start:l,request_response_end:m,request_current_level:d,request_type:"manifest",request_hostname:$(c.url),request_response_headers:aP(e),video_holdback:c.holdBack&&f(c.holdBack),video_part_holdback:c.partHoldBack&&f(c.partHoldBack),video_part_target_duration:c.partTarget&&f(c.partTarget),video_target_duration:c.targetduration&&f(c.targetduration),video_source_is_live:c.live,player_manifest_newest_program_time:isNaN(o)?void 0:o})};c.on(d.Events.LEVEL_LOADED,j);var k=function(a,b){var c=b.details,d=b.networkDetails,e=aO(b.stats);h("requestcompleted",{request_event_type:a,request_bytes_loaded:e.bytesLoaded,request_start:e.requestStart,request_response_start:e.responseStart,request_response_end:e.responseEnd,request_type:"manifest",request_hostname:$(c.url),request_response_headers:aP(d)})};c.on(d.Events.AUDIO_TRACK_LOADED,k);var l=function(a,b){var d=b.stats,e=b.networkDetails,f=b.frag,g=aO(d=d||f.stats),i=g.bytesLoaded,j=g.requestStart,k=g.responseStart,l=g.responseEnd,m=e?aP(e):void 0,n={request_event_type:a,request_bytes_loaded:i,request_start:j,request_response_start:k,request_response_end:l,request_hostname:e?$(e.responseURL):void 0,request_id:m?aj(m):void 0,request_response_headers:m,request_media_duration:f.duration,request_url:null==e?void 0:e.responseURL};"main"===f.type?(n.request_type="media",n.request_current_level=f.level,n.request_video_width=(c.levels[f.level]||{}).width,n.request_video_height=(c.levels[f.level]||{}).height,n.request_labeled_bitrate=(c.levels[f.level]||{}).bitrate):n.request_type=f.type,h("requestcompleted",n)};c.on(d.Events.FRAG_LOADED,l);var m=function(a,b){var c=b.frag,d=c.start;h("fragmentchange",{currentFragmentPDT:g(c),currentFragmentStart:f(d)})};c.on(d.Events.FRAG_CHANGED,m);var n=function(a,b){var c,e=b.type,f=b.details,g=b.response,i=b.fatal,j=b.frag,k=b.networkDetails,l=(null==j?void 0:j.url)||b.url||"",m=k?aP(k):void 0;(f===d.ErrorDetails.MANIFEST_LOAD_ERROR||f===d.ErrorDetails.MANIFEST_LOAD_TIMEOUT||f===d.ErrorDetails.FRAG_LOAD_ERROR||f===d.ErrorDetails.FRAG_LOAD_TIMEOUT||f===d.ErrorDetails.LEVEL_LOAD_ERROR||f===d.ErrorDetails.LEVEL_LOAD_TIMEOUT||f===d.ErrorDetails.AUDIO_TRACK_LOAD_ERROR||f===d.ErrorDetails.AUDIO_TRACK_LOAD_TIMEOUT||f===d.ErrorDetails.SUBTITLE_LOAD_ERROR||f===d.ErrorDetails.SUBTITLE_LOAD_TIMEOUT||f===d.ErrorDetails.KEY_LOAD_ERROR||f===d.ErrorDetails.KEY_LOAD_TIMEOUT)&&h("requestfailed",{request_error:f,request_url:l,request_hostname:$(l),request_id:m?aj(m):void 0,request_type:f===d.ErrorDetails.FRAG_LOAD_ERROR||f===d.ErrorDetails.FRAG_LOAD_TIMEOUT?"media":f===d.ErrorDetails.AUDIO_TRACK_LOAD_ERROR||f===d.ErrorDetails.AUDIO_TRACK_LOAD_TIMEOUT?"audio":f===d.ErrorDetails.SUBTITLE_LOAD_ERROR||f===d.ErrorDetails.SUBTITLE_LOAD_TIMEOUT?"subtitle":f===d.ErrorDetails.KEY_LOAD_ERROR||f===d.ErrorDetails.KEY_LOAD_TIMEOUT?"encryption":"manifest",request_error_code:null==g?void 0:g.code,request_error_text:null==g?void 0:g.text}),i&&h("error",{player_error_code:e,player_error_message:f,player_error_context:"".concat(l?"url: ".concat(l,"\n"):"")+"".concat(g&&(g.code||g.text)?"response: ".concat(g.code,", ").concat(g.text,"\n"):"")+"".concat(b.reason?"failure reason: ".concat(b.reason,"\n"):"")+"".concat(b.level?"level: ".concat(b.level,"\n"):"")+"".concat(b.parent?"parent stream controller: ".concat(b.parent,"\n"):"")+"".concat(b.buffer?"buffer length: ".concat(b.buffer,"\n"):"")+"".concat(b.error?"error: ".concat(b.error,"\n"):"")+"".concat(b.event?"event: ".concat(b.event,"\n"):"")+"".concat(b.err?"error message: ".concat(null==(c=b.err)?void 0:c.message,"\n"):"")})};c.on(d.Events.ERROR,n);var o=function(a,b){var c=b.frag,d=c&&c._url||"";h("requestcanceled",{request_event_type:a,request_url:d,request_type:"media",request_hostname:$(d)})};c.on(d.Events.FRAG_LOAD_EMERGENCY_ABORTED,o);var p=function(a,b){var d=b.level,f=c.levels[d];if(f&&f.attrs&&f.attrs.BANDWIDTH){var g,i=f.attrs.BANDWIDTH,j=parseFloat(f.attrs["FRAME-RATE"]);isNaN(j)||(g=j),i?h("renditionchange",{video_source_fps:g,video_source_bitrate:i,video_source_width:f.width,video_source_height:f.height,video_source_rendition_name:f.name,video_source_codec:null==f?void 0:f.videoCodec}):e.warn("missing BANDWIDTH from HLS manifest parsed by HLS.js")}};c.on(d.Events.LEVEL_SWITCHED,p);var q=new aI({hls:c,Hls:d,onAudioTrackChange:function(a){h("audiotrackchange",a)}}),r=new aN({hls:c,Hls:d,onTextTrackChange:function(a){h("texttrackchange",a)}});c._stopMuxMonitor=function(){c.off(d.Events.MANIFEST_LOADED,i),c.off(d.Events.LEVEL_LOADED,j),c.off(d.Events.AUDIO_TRACK_LOADED,k),c.off(d.Events.FRAG_LOADED,l),c.off(d.Events.FRAG_CHANGED,m),c.off(d.Events.ERROR,n),c.off(d.Events.FRAG_LOAD_EMERGENCY_ABORTED,o),c.off(d.Events.LEVEL_SWITCHED,p),c.off(d.Events.DESTROYING,c._stopMuxMonitor),q.destroy(),r.destroy(),delete c._stopMuxMonitor},c.on(d.Events.DESTROYING,c._stopMuxMonitor)},aR=function(a){a&&"function"==typeof a._stopMuxMonitor&&a._stopMuxMonitor()},aS=function(a,b){if(!a||!a.requestEndDate)return{};var c,d=$(a.url),e=a.url,f=a.bytesLoaded,g=new Date(a.requestStartDate).getTime(),h=new Date(a.firstByteDate).getTime(),i=new Date(a.requestEndDate).getTime(),j=isNaN(a.duration)?0:a.duration,k="function"==typeof b.getMetricsFor?b.getMetricsFor(a.mediaType).HttpList:b.getDashMetrics().getHttpRequests(a.mediaType);k.length>0&&(c=ai(k[k.length-1]._responseHeaders||""));var l=c?aj(c):void 0;return{requestStart:g,requestResponseStart:h,requestResponseEnd:i,requestBytesLoaded:f,requestResponseHeaders:c,requestMediaDuration:j,requestHostname:d,requestUrl:e,requestId:l}},aT=function(a,b){if("function"==typeof b.getCurrentRepresentationForType){var c=b.getCurrentRepresentationForType(a);return c?{currentLevel:c.absoluteIndex,renditionWidth:c.width||null,renditionHeight:c.height||null,renditionBitrate:c.bandwidth}:{}}var d=b.getQualityFor(a),e=b.getCurrentTrackFor(a).bitrateList;return e?{currentLevel:d,renditionWidth:e[d].width||null,renditionHeight:e[d].height||null,renditionBitrate:e[d].bandwidth}:{}},aU=function(a){var b;return null==(b=a.match(/.*codecs\*?="(.*)"/))?void 0:b[1]},aV=function(a){try{var b,c;return null==(c=a.getVersion)||null==(b=c.call(a))?void 0:b.split(".").map(function(a){return parseInt(a)})[0]}catch(a){return!1}},aW=function(a,b,c){arguments.length>3&&void 0!==arguments[3]&&arguments[3];var d=a.log;if(!c||!c.on)return void d.warn("Invalid dash.js player reference. Monitoring blocked.");var e=aV(c),f=function(c,d){return a.emit(b,c,d)},g=function(a){var b=a.type,c=(a.data||{}).url;f("requestcompleted",{request_event_type:b,request_start:0,request_response_start:0,request_response_end:0,request_bytes_loaded:-1,request_type:"manifest",request_hostname:$(c),request_url:c})};c.on("manifestLoaded",g);var h={},i=function(a){if("function"!=typeof a.getRequests)return null;var b=a.getRequests({state:"executed"});return 0===b.length?null:b[b.length-1]},j=function(a){var b=a.type,d=a.chunk,e=a.request,g=(d||{}).mediaInfo||{},i=g.type,j=g.bitrateList,k={};(j=j||[]).forEach(function(a,b){k[b]={},k[b].width=a.width,k[b].height=a.height,k[b].bitrate=a.bandwidth,k[b].attrs={}}),"video"===i?h.video=k:"audio"===i?h.audio=k:h.media=k;var l=aS(e,c),m=l.requestStart,n=l.requestResponseStart,o=l.requestResponseEnd,p=l.requestResponseHeaders,q=l.requestMediaDuration,r=l.requestHostname,s=l.requestUrl;f("requestcompleted",{request_event_type:b,request_start:m,request_response_start:n,request_response_end:o,request_bytes_loaded:-1,request_type:i+"_init",request_response_headers:p,request_hostname:r,request_id:l.requestId,request_url:s,request_media_duration:q,request_rendition_lists:h})};e>=4?c.on("initFragmentLoaded",j):c.on("initFragmentLoaded",function(a){var b=a.type,c=a.fragmentModel,d=a.chunk;j({type:b,request:i(c),chunk:d})});var k=function(a){var b=a.type,d=a.chunk,e=a.request,g=d||{},h=g.mediaInfo,i=g.start,j=(h||{}).type,k=aS(e,c),l=k.requestStart,m=k.requestResponseStart,n=k.requestResponseEnd,o=k.requestBytesLoaded,p=k.requestResponseHeaders,q=k.requestMediaDuration,r=k.requestHostname,s=k.requestUrl,t=k.requestId,u=aT(j,c),v=u.currentLevel,w=u.renditionWidth,x=u.renditionHeight;f("requestcompleted",{request_event_type:b,request_start:l,request_response_start:m,request_response_end:n,request_bytes_loaded:o,request_type:j,request_response_headers:p,request_hostname:r,request_id:t,request_url:s,request_media_start_time:i,request_media_duration:q,request_current_level:v,request_labeled_bitrate:u.renditionBitrate,request_video_width:w,request_video_height:x})};e>=4?c.on("mediaFragmentLoaded",k):c.on("mediaFragmentLoaded",function(a){var b=a.type,c=a.fragmentModel,d=a.chunk;k({type:b,request:i(c),chunk:d})});var l={video:void 0,audio:void 0,totalBitrate:void 0},m=function(){if(l.video&&"number"==typeof l.video.bitrate){if(!(l.video.width&&l.video.height))return void d.warn("have bitrate info for video but missing width/height");var a=l.video.bitrate;if(l.audio&&"number"==typeof l.audio.bitrate&&(a+=l.audio.bitrate),a!==l.totalBitrate)return l.totalBitrate=a,{video_source_bitrate:a,video_source_height:l.video.height,video_source_width:l.video.width,video_source_codec:aU(l.video.codec)}}},n=function(a,b,e){var g=a.mediaType;if("audio"===g||"video"===g){if("function"==typeof c.getRepresentationsByType)if(a.newRepresentation)h={bitrate:a.newRepresentation.bandwidth,width:a.newRepresentation.width,height:a.newRepresentation.height,qualityIndex:a.newRepresentation.absoluteIndex};else{var h,i=c.getRepresentationsByType(g);if(i&&"number"==typeof a.newQuality){var j=i.find(function(b){return b.absoluteIndex===a.newQuality||b.index===a.newQuality});j&&(h={bitrate:j.bandwidth,width:j.width,height:j.height,qualityIndex:a.newQuality})}}else{if("number"!=typeof a.newQuality)return void d.warn("missing evt.newQuality in qualityChangeRendered event",a);h=c.getBitrateInfoListFor(g).find(function(b){return b.qualityIndex===a.newQuality})}if(!(h&&"number"==typeof h.bitrate))return void d.warn("missing bitrate info for ".concat(g));l[g]=af(ae({},h),{codec:c.getCurrentTrackFor(g).codec});var k=m();k&&f("renditionchange",k)}};c.on("qualityChangeRendered",n);var o=function(a){var b=a.request,c=a.mediaType;f("requestcanceled",{request_event_type:(b=b||{}).type+"_"+b.action,request_url:b.url,request_type:c,request_hostname:$(b.url)})};c.on("fragmentLoadingAbandoned",o);var p=function(a){var b,c,d=a.error,e=(null==d||null==(b=d.data)?void 0:b.request)||{},g=(null==d||null==(c=d.data)?void 0:c.response)||{};(null==d?void 0:d.code)===27&&f("requestfailed",{request_error:e.type+"_"+e.action,request_url:e.url,request_hostname:$(e.url),request_type:e.mediaType,request_error_code:g.status,request_error_text:g.statusText});var h="".concat(null!=e&&e.url?"url: ".concat(e.url,"\n"):"")+"".concat(null!=g&&g.status||null!=g&&g.statusText?"response: ".concat(null==g?void 0:g.status,", ").concat(null==g?void 0:g.statusText,"\n"):"");f("error",{player_error_code:null==d?void 0:d.code,player_error_message:null==d?void 0:d.message,player_error_context:h})};c.on("error",p),c._stopMuxMonitor=function(){c.off("manifestLoaded",g),c.off("initFragmentLoaded",j),c.off("mediaFragmentLoaded",k),c.off("qualityChangeRendered",n),c.off("error",p),c.off("fragmentLoadingAbandoned",o),delete c._stopMuxMonitor}},aX=function(a){a&&"function"==typeof a._stopMuxMonitor&&a._stopMuxMonitor()},aY=0,aZ=function(){function a(){R(this,a),U(this,"_listeners",void 0)}return T(a,[{key:"on",value:function(a,b,c){return b._eventEmitterGuid=b._eventEmitterGuid||++aY,this._listeners=this._listeners||{},this._listeners[a]=this._listeners[a]||[],c&&(b=b.bind(c)),this._listeners[a].push(b),b}},{key:"off",value:function(a,b){var c=this._listeners&&this._listeners[a];c&&c.forEach(function(a,d){a._eventEmitterGuid===b._eventEmitterGuid&&c.splice(d,1)})}},{key:"one",value:function(a,b,c){var d=this;b._eventEmitterGuid=b._eventEmitterGuid||++aY;var e=function(){d.off(a,e),b.apply(c||this,arguments)};e._eventEmitterGuid=b._eventEmitterGuid,this.on(a,e)}},{key:"emit",value:function(a,b){var c=this;if(this._listeners){b=b||{};var d=this._listeners["before"+a]||[],e=this._listeners["before*"]||[],f=this._listeners[a]||[],g=this._listeners["after"+a]||[],h=function(b,d){(b=b.slice()).forEach(function(b){b.call(c,{type:a},d)})};h(d,b),h(e,b),h(f,b),h(g,b)}}}]),a}(),a$=function(){function a(b){var c=this;R(this,a),U(this,"_playbackHeartbeatInterval",void 0),U(this,"_playheadShouldBeProgressing",void 0),U(this,"pm",void 0),this.pm=b,this._playbackHeartbeatInterval=null,this._playheadShouldBeProgressing=!1,b.on("playing",function(){c._playheadShouldBeProgressing=!0}),b.on("play",this._startPlaybackHeartbeatInterval.bind(this)),b.on("playing",this._startPlaybackHeartbeatInterval.bind(this)),b.on("adbreakstart",this._startPlaybackHeartbeatInterval.bind(this)),b.on("adplay",this._startPlaybackHeartbeatInterval.bind(this)),b.on("adplaying",this._startPlaybackHeartbeatInterval.bind(this)),b.on("devicewake",this._startPlaybackHeartbeatInterval.bind(this)),b.on("viewstart",this._startPlaybackHeartbeatInterval.bind(this)),b.on("rebufferstart",this._startPlaybackHeartbeatInterval.bind(this)),b.on("pause",this._stopPlaybackHeartbeatInterval.bind(this)),b.on("ended",this._stopPlaybackHeartbeatInterval.bind(this)),b.on("viewend",this._stopPlaybackHeartbeatInterval.bind(this)),b.on("error",this._stopPlaybackHeartbeatInterval.bind(this)),b.on("aderror",this._stopPlaybackHeartbeatInterval.bind(this)),b.on("adpause",this._stopPlaybackHeartbeatInterval.bind(this)),b.on("adended",this._stopPlaybackHeartbeatInterval.bind(this)),b.on("adbreakend",this._stopPlaybackHeartbeatInterval.bind(this)),b.on("seeked",function(){b.data.player_is_paused?c._stopPlaybackHeartbeatInterval():c._startPlaybackHeartbeatInterval()}),b.on("timeupdate",function(){null!==c._playbackHeartbeatInterval&&b.emit("playbackheartbeat")}),b.on("devicesleep",function(a,d){null!==c._playbackHeartbeatInterval&&(H.clearInterval(c._playbackHeartbeatInterval),b.emit("playbackheartbeatend",{viewer_time:d.viewer_time}),c._playbackHeartbeatInterval=null)})}return T(a,[{key:"_startPlaybackHeartbeatInterval",value:function(){var a=this;null===this._playbackHeartbeatInterval&&(this.pm.emit("playbackheartbeat"),this._playbackHeartbeatInterval=H.setInterval(function(){a.pm.emit("playbackheartbeat")},this.pm.playbackHeartbeatTime))}},{key:"_stopPlaybackHeartbeatInterval",value:function(){this._playheadShouldBeProgressing=!1,null!==this._playbackHeartbeatInterval&&(H.clearInterval(this._playbackHeartbeatInterval),this.pm.emit("playbackheartbeatend"),this._playbackHeartbeatInterval=null)}}]),a}(),a_=function a(b){var c=this;R(this,a),U(this,"viewErrored",void 0),b.on("viewinit",function(){c.viewErrored=!1}),b.on("error",function(a,d){try{var e=b.errorTranslator({player_error_code:d.player_error_code,player_error_message:d.player_error_message,player_error_context:d.player_error_context,player_error_severity:d.player_error_severity,player_error_business_exception:d.player_error_business_exception});e&&(b.data.player_error_code=e.player_error_code||d.player_error_code,b.data.player_error_message=e.player_error_message||d.player_error_message,b.data.player_error_context=e.player_error_context||d.player_error_context,b.data.player_error_severity=e.player_error_severity||d.player_error_severity,b.data.player_error_business_exception=e.player_error_business_exception||d.player_error_business_exception,c.viewErrored=!0)}catch(a){b.mux.log.warn("Exception in error translator callback.",a),c.viewErrored=!0}}),b.on("aftererror",function(){var a,c,d,e,f;null==(a=b.data)||delete a.player_error_code,null==(c=b.data)||delete c.player_error_message,null==(d=b.data)||delete d.player_error_context,null==(e=b.data)||delete e.player_error_severity,null==(f=b.data)||delete f.player_error_business_exception})},a0=function(){function a(b){R(this,a),U(this,"_watchTimeTrackerLastCheckedTime",void 0),U(this,"pm",void 0),this.pm=b,this._watchTimeTrackerLastCheckedTime=null,b.on("playbackheartbeat",this._updateWatchTime.bind(this)),b.on("playbackheartbeatend",this._clearWatchTimeState.bind(this))}return T(a,[{key:"_updateWatchTime",value:function(a,b){var c=b.viewer_time;null===this._watchTimeTrackerLastCheckedTime&&(this._watchTimeTrackerLastCheckedTime=c),ad(this.pm.data,"view_watch_time",c-this._watchTimeTrackerLastCheckedTime),this._watchTimeTrackerLastCheckedTime=c}},{key:"_clearWatchTimeState",value:function(a,b){this._updateWatchTime(a,b),this._watchTimeTrackerLastCheckedTime=null}}]),a}(),a1=function(){function a(b){var c=this;R(this,a),U(this,"_playbackTimeTrackerLastPlayheadPosition",void 0),U(this,"_lastTime",void 0),U(this,"_isAdPlaying",void 0),U(this,"_callbackUpdatePlaybackTime",void 0),U(this,"pm",void 0),this.pm=b,this._playbackTimeTrackerLastPlayheadPosition=-1,this._lastTime=I(),this._isAdPlaying=!1,this._callbackUpdatePlaybackTime=null,b.on("viewinit",function(){c.pm.data.view_playing_time_ms_cumulative=0});var d=this._startPlaybackTimeTracking.bind(this);b.on("playing",d),b.on("adplaying",d);var e=function(){c.pm.data.player_is_paused||d()};b.on("seeked",e),b.on("rebufferend",e);var f=this._stopPlaybackTimeTracking.bind(this);b.on("playbackheartbeatend",f),b.on("seeking",f),b.on("rebufferstart",f),b.on("adplaying",function(){c._isAdPlaying=!0}),b.on("adended",function(){c._isAdPlaying=!1}),b.on("adpause",function(){c._isAdPlaying=!1}),b.on("adbreakstart",function(){c._isAdPlaying=!1}),b.on("adbreakend",function(){c._isAdPlaying=!1}),b.on("adplay",function(){c._isAdPlaying=!1}),b.on("viewinit",function(){c._playbackTimeTrackerLastPlayheadPosition=-1,c._lastTime=I(),c._isAdPlaying=!1,c._callbackUpdatePlaybackTime=null})}return T(a,[{key:"_startPlaybackTimeTracking",value:function(){null===this._callbackUpdatePlaybackTime&&(this._callbackUpdatePlaybackTime=this._updatePlaybackTime.bind(this),this._playbackTimeTrackerLastPlayheadPosition=this.pm.data.player_playhead_time,this._lastTime=I(),this.pm.on("playbackheartbeat",this._callbackUpdatePlaybackTime))}},{key:"_stopPlaybackTimeTracking",value:function(){this._callbackUpdatePlaybackTime&&(this._updatePlaybackTime(),this.pm.off("playbackheartbeat",this._callbackUpdatePlaybackTime),this._callbackUpdatePlaybackTime=null,this._playbackTimeTrackerLastPlayheadPosition=-1)}},{key:"_updatePlaybackTime",value:function(){var a=this.pm.data.player_playhead_time||0,b=I(),c=b-this._lastTime,d=-1;this._playbackTimeTrackerLastPlayheadPosition>=0&&a>this._playbackTimeTrackerLastPlayheadPosition?d=a-this._playbackTimeTrackerLastPlayheadPosition:this._isAdPlaying&&(d=c),d>0&&d<=1e3&&ad(this.pm.data,"view_content_playback_time",d),null!==this._callbackUpdatePlaybackTime&&c>0&&c<=1e3&&(this._isAdPlaying&&ad(this.pm.data,"ad_playing_time_ms_cumulative",c),ad(this.pm.data,"view_playing_time_ms_cumulative",c)),this._playbackTimeTrackerLastPlayheadPosition=a,this._lastTime=b}}]),a}(),a2=function(){function a(b){R(this,a),U(this,"pm",void 0),this.pm=b;var c=this._updatePlayheadTime.bind(this);b.on("playbackheartbeat",c),b.on("playbackheartbeatend",c),b.on("timeupdate",c),b.on("destroy",function(){b.off("timeupdate",c)})}return T(a,[{key:"_updateMaxPlayheadPosition",value:function(){this.pm.data.view_max_playhead_position=void 0===this.pm.data.view_max_playhead_position?this.pm.data.player_playhead_time:Math.max(this.pm.data.view_max_playhead_position,this.pm.data.player_playhead_time)}},{key:"_updatePlayheadTime",value:function(a,b){var c=this,d=function(){c.pm.currentFragmentPDT&&c.pm.currentFragmentStart&&(c.pm.data.player_program_time=c.pm.currentFragmentPDT+c.pm.data.player_playhead_time-c.pm.currentFragmentStart)};if(b&&b.player_playhead_time)this.pm.data.player_playhead_time=b.player_playhead_time,d(),this._updateMaxPlayheadPosition();else if(this.pm.getPlayheadTime){var e=this.pm.getPlayheadTime();void 0!==e&&(this.pm.data.player_playhead_time=e,d(),this._updateMaxPlayheadPosition())}}}]),a}(),a3=function a(b){if(R(this,a),!b.disableRebufferTracking){var c,d=function(a,b){e(b),c=void 0},e=function(a){if(c){var d=a.viewer_time-c;ad(b.data,"view_rebuffer_duration",d),c=a.viewer_time,b.data.view_rebuffer_duration>3e5&&(b.emit("viewend"),b.send("viewend"),b.mux.log.warn("Ending view after rebuffering for longer than ".concat(3e5,"ms, future events will be ignored unless a programchange or videochange occurs.")))}b.data.view_watch_time>=0&&b.data.view_rebuffer_count>0&&(b.data.view_rebuffer_frequency=b.data.view_rebuffer_count/b.data.view_watch_time,b.data.view_rebuffer_percentage=b.data.view_rebuffer_duration/b.data.view_watch_time)};b.on("playbackheartbeat",function(a,b){return e(b)}),b.on("rebufferstart",function(a,e){c||(ad(b.data,"view_rebuffer_count",1),c=e.viewer_time,b.one("rebufferend",d))}),b.on("viewinit",function(){c=void 0,b.off("rebufferend",d)})}},a4=function(){function a(b){var c=this;R(this,a),U(this,"_lastCheckedTime",void 0),U(this,"_lastPlayheadTime",void 0),U(this,"_lastPlayheadTimeUpdatedTime",void 0),U(this,"_rebuffering",void 0),U(this,"pm",void 0),this.pm=b,b.disableRebufferTracking||b.disablePlayheadRebufferTracking||(this._lastCheckedTime=null,this._lastPlayheadTime=null,this._lastPlayheadTimeUpdatedTime=null,b.on("playbackheartbeat",this._checkIfRebuffering.bind(this)),b.on("playbackheartbeatend",this._cleanupRebufferTracker.bind(this)),b.on("seeking",function(){c._cleanupRebufferTracker(null,{viewer_time:I()})}))}return T(a,[{key:"_checkIfRebuffering",value:function(a,b){if(this.pm.seekingTracker.isSeeking||this.pm.adTracker.isAdBreak||!this.pm.playbackHeartbeat._playheadShouldBeProgressing)return void this._cleanupRebufferTracker(a,b);if(null===this._lastCheckedTime)return void this._prepareRebufferTrackerState(b.viewer_time);if(this._lastPlayheadTime!==this.pm.data.player_playhead_time)return void this._cleanupRebufferTracker(a,b,!0);var c=b.viewer_time-this._lastPlayheadTimeUpdatedTime;"number"==typeof this.pm.sustainedRebufferThreshold&&c>=this.pm.sustainedRebufferThreshold&&(this._rebuffering||(this._rebuffering=!0,this.pm.emit("rebufferstart",{viewer_time:this._lastPlayheadTimeUpdatedTime}))),this._lastCheckedTime=b.viewer_time}},{key:"_clearRebufferTrackerState",value:function(){this._lastCheckedTime=null,this._lastPlayheadTime=null,this._lastPlayheadTimeUpdatedTime=null}},{key:"_prepareRebufferTrackerState",value:function(a){this._lastCheckedTime=a,this._lastPlayheadTime=this.pm.data.player_playhead_time,this._lastPlayheadTimeUpdatedTime=a}},{key:"_cleanupRebufferTracker",value:function(a,b){var c=arguments.length>2&&void 0!==arguments[2]&&arguments[2];if(this._rebuffering)this._rebuffering=!1,this.pm.emit("rebufferend",{viewer_time:b.viewer_time});else{if(null===this._lastCheckedTime)return;var d=this.pm.data.player_playhead_time-this._lastPlayheadTime,e=b.viewer_time-this._lastPlayheadTimeUpdatedTime;"number"==typeof this.pm.minimumRebufferDuration&&d>0&&e-d>this.pm.minimumRebufferDuration&&(this._lastCheckedTime=null,this.pm.emit("rebufferstart",{viewer_time:this._lastPlayheadTimeUpdatedTime}),this.pm.emit("rebufferend",{viewer_time:this._lastPlayheadTimeUpdatedTime+e-d}))}c?this._prepareRebufferTrackerState(b.viewer_time):this._clearRebufferTrackerState()}}]),a}(),a5=function(){function a(b){var c=this;R(this,a),U(this,"pm",void 0),this.pm=b,b.on("viewinit",function(){var a=b.data,d=a.view_id;if(!a.view_program_changed){var e=function(a,e){var f=e.viewer_time;"playing"===a.type&&void 0===b.data.view_time_to_first_frame?c.calculateTimeToFirstFrame(f||I(),d):"adplaying"===a.type&&(void 0===b.data.view_time_to_first_frame||c._inPrerollPosition())&&c.calculateTimeToFirstFrame(f||I(),d)};b.one("playing",e),b.one("adplaying",e),b.one("viewend",function(){b.off("playing",e),b.off("adplaying",e)})}})}return T(a,[{key:"_inPrerollPosition",value:function(){return void 0===this.pm.data.view_content_playback_time||this.pm.data.view_content_playback_time<=1e3}},{key:"calculateTimeToFirstFrame",value:function(a,b){b===this.pm.data.view_id&&(this.pm.watchTimeTracker._updateWatchTime(null,{viewer_time:a}),this.pm.data.view_time_to_first_frame=this.pm.data.view_watch_time,(this.pm.data.player_autoplay_on||this.pm.data.video_is_autoplay)&&this.pm.pageLoadInitTime&&(this.pm.data.view_aggregate_startup_time=this.pm.data.view_start+this.pm.data.view_watch_time-this.pm.pageLoadInitTime))}}]),a}(),a6=function a(b){var c=this;R(this,a),U(this,"_lastPlayerHeight",void 0),U(this,"_lastPlayerWidth",void 0),U(this,"_lastPlayheadPosition",void 0),U(this,"_lastSourceHeight",void 0),U(this,"_lastSourceWidth",void 0),b.on("viewinit",function(){c._lastPlayheadPosition=-1}),["pause","rebufferstart","seeking","error","adbreakstart","hb","renditionchange","orientationchange","viewend","playbackmodechange"].forEach(function(a){b.on(a,function(){if(c._lastPlayheadPosition>=0&&b.data.player_playhead_time>=0&&c._lastPlayerWidth>=0&&c._lastSourceWidth>0&&c._lastPlayerHeight>=0&&c._lastSourceHeight>0){var a=b.data.player_playhead_time-c._lastPlayheadPosition;if(a<0){c._lastPlayheadPosition=-1;return}var d=Math.min(c._lastPlayerWidth/c._lastSourceWidth,c._lastPlayerHeight/c._lastSourceHeight),e=Math.max(0,d-1),f=Math.max(0,1-d);b.data.view_max_upscale_percentage=Math.max(b.data.view_max_upscale_percentage||0,e),b.data.view_max_downscale_percentage=Math.max(b.data.view_max_downscale_percentage||0,f),ad(b.data,"view_total_content_playback_time",a),ad(b.data,"view_total_upscaling",e*a),ad(b.data,"view_total_downscaling",f*a)}c._lastPlayheadPosition=-1})}),["playing","hb","renditionchange","orientationchange","playbackmodechange"].forEach(function(a){b.on(a,function(){c._lastPlayheadPosition=b.data.player_playhead_time,c._lastPlayerWidth=b.data.player_width,c._lastPlayerHeight=b.data.player_height,c._lastSourceWidth=b.data.video_source_width,c._lastSourceHeight=b.data.video_source_height})})},a7=function a(b){var c=this;R(this,a),U(this,"isSeeking",void 0),this.isSeeking=!1;var d=-1,e=function(){var a=I(),e=(b.data.viewer_time||a)-(d||a);ad(b.data,"view_seek_duration",e),b.data.view_max_seek_time=Math.max(b.data.view_max_seek_time||0,e),c.isSeeking=!1,d=-1};b.on("seeking",function(a,f){if(Object.assign(b.data,f),c.isSeeking&&f.viewer_time-d<=2e3){d=f.viewer_time;return}c.isSeeking&&e(),c.isSeeking=!0,d=f.viewer_time,ad(b.data,"view_seek_count",1),b.send("seeking")}),b.on("seeked",function(){e()}),b.on("viewend",function(){c.isSeeking&&(e(),b.send("seeked")),c.isSeeking=!1,d=-1})},a8=function(a,b){a.push(b),a.sort(function(a,b){return a.viewer_time-b.viewer_time})},a9=["adbreakstart","adrequest","adresponse","adplay","adplaying","adpause","adended","adbreakend","aderror","adclicked","adskipped"],ba=function(){function a(b){var c=this;R(this,a),U(this,"_adHasPlayed",void 0),U(this,"_adRequests",void 0),U(this,"_adResponses",void 0),U(this,"_currentAdRequestNumber",void 0),U(this,"_currentAdResponseNumber",void 0),U(this,"_prerollPlayTime",void 0),U(this,"_wouldBeNewAdPlay",void 0),U(this,"isAdBreak",void 0),U(this,"pm",void 0),this.pm=b,b.on("viewinit",function(){c.isAdBreak=!1,c._currentAdRequestNumber=0,c._currentAdResponseNumber=0,c._adRequests=[],c._adResponses=[],c._adHasPlayed=!1,c._wouldBeNewAdPlay=!0,c._prerollPlayTime=void 0}),a9.forEach(function(a){return b.on(a,c._updateAdData.bind(c))});var d=function(){c.isAdBreak=!1};b.on("adbreakstart",function(){c.isAdBreak=!0}),b.on("play",d),b.on("playing",d),b.on("viewend",d),b.on("adrequest",function(a,d){d=Object.assign({ad_request_id:"generatedAdRequestId"+c._currentAdRequestNumber++},d),a8(c._adRequests,d),ad(b.data,"view_ad_request_count"),c.inPrerollPosition()&&(b.data.view_preroll_requested=!0,c._adHasPlayed||ad(b.data,"view_preroll_request_count"))}),b.on("adresponse",function(a,d){d=Object.assign({ad_request_id:"generatedAdRequestId"+c._currentAdResponseNumber++},d),a8(c._adResponses,d);var e=c.findAdRequest(d.ad_request_id);e&&ad(b.data,"view_ad_request_time",Math.max(0,d.viewer_time-e.viewer_time))}),b.on("adplay",function(a,d){c._adHasPlayed=!0,c._wouldBeNewAdPlay&&(c._wouldBeNewAdPlay=!1,ad(b.data,"view_ad_played_count")),c.inPrerollPosition()&&!b.data.view_preroll_played&&(b.data.view_preroll_played=!0,c._adRequests.length>0&&(b.data.view_preroll_request_time=Math.max(0,d.viewer_time-c._adRequests[0].viewer_time)),b.data.view_start&&(b.data.view_startup_preroll_request_time=Math.max(0,d.viewer_time-b.data.view_start)),c._prerollPlayTime=d.viewer_time)}),b.on("adplaying",function(a,d){c.inPrerollPosition()&&void 0===b.data.view_preroll_load_time&&void 0!==c._prerollPlayTime&&(b.data.view_preroll_load_time=d.viewer_time-c._prerollPlayTime,b.data.view_startup_preroll_load_time=d.viewer_time-c._prerollPlayTime)}),b.on("adclicked",function(a,d){c._wouldBeNewAdPlay||ad(b.data,"view_ad_clicked_count")}),b.on("adskipped",function(a,d){c._wouldBeNewAdPlay||ad(b.data,"view_ad_skipped_count")}),b.on("adended",function(){c._wouldBeNewAdPlay=!0}),b.on("aderror",function(){c._wouldBeNewAdPlay=!0})}return T(a,[{key:"inPrerollPosition",value:function(){return void 0===this.pm.data.view_content_playback_time||this.pm.data.view_content_playback_time<=1e3}},{key:"findAdRequest",value:function(a){for(var b=0;b<this._adRequests.length;b++)if(this._adRequests[b].ad_request_id===a)return this._adRequests[b]}},{key:"_updateAdData",value:function(a,b){if(this.inPrerollPosition()){if(!this.pm.data.view_preroll_ad_tag_hostname&&b.ad_tag_url){var c=G(_(b.ad_tag_url),2),d=c[0],e=c[1];this.pm.data.view_preroll_ad_tag_domain=e,this.pm.data.view_preroll_ad_tag_hostname=d}if(!this.pm.data.view_preroll_ad_asset_hostname&&b.ad_asset_url){var f=G(_(b.ad_asset_url),2),g=f[0],h=f[1];this.pm.data.view_preroll_ad_asset_domain=h,this.pm.data.view_preroll_ad_asset_hostname=g}this.pm.data.ad_type="preroll"}this.pm.data.ad_asset_url=null==b?void 0:b.ad_asset_url,this.pm.data.ad_tag_url=null==b?void 0:b.ad_tag_url,this.pm.data.ad_creative_id=null==b?void 0:b.ad_creative_id,this.pm.data.ad_id=null==b?void 0:b.ad_id,this.pm.data.ad_universal_id=null==b?void 0:b.ad_universal_id,null!=b&&b.ad_type&&(this.pm.data.ad_type=null==b?void 0:b.ad_type)}}]),a}(),bb=function a(b){var c=this;R(this,a),U(this,"lastWallClockTime",void 0);var d=function(){c.lastWallClockTime=I(),b.on("before*",e)},e=function(a){var d=I(),e=c.lastWallClockTime;c.lastWallClockTime=d,d-e>3e4&&(b.emit("devicesleep",{viewer_time:e}),Object.assign(b.data,{viewer_time:e}),b.send("devicesleep"),b.emit("devicewake",{viewer_time:d}),Object.assign(b.data,{viewer_time:d}),b.send("devicewake"))};b.one("playbackheartbeat",d),b.on("playbackheartbeatend",function(){b.off("before*",e),b.one("playbackheartbeat",d)})},bc=(cX=function(){for(var a=0,b={};a<arguments.length;a++){var c=arguments[a];for(var d in c)b[d]=c[d]}return b},function a(b){function c(a,d,e){var f;if("u">typeof document){if(arguments.length>1){if("number"==typeof(e=cX({path:"/"},c.defaults,e)).expires){var g=new Date;g.setMilliseconds(g.getMilliseconds()+864e5*e.expires),e.expires=g}try{f=JSON.stringify(d),/^[\{\[]/.test(f)&&(d=f)}catch(a){}return d=b.write?b.write(d,a):encodeURIComponent(String(d)).replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g,decodeURIComponent),a=(a=(a=encodeURIComponent(String(a))).replace(/%(23|24|26|2B|5E|60|7C)/g,decodeURIComponent)).replace(/[\(\)]/g,escape),document.cookie=[a,"=",d,e.expires?"; expires="+e.expires.toUTCString():"",e.path?"; path="+e.path:"",e.domain?"; domain="+e.domain:"",e.secure?"; secure":""].join("")}a||(f={});for(var h=document.cookie?document.cookie.split("; "):[],i=/(%[0-9A-Z]{2})+/g,j=0;j<h.length;j++){var k=h[j].split("="),l=k.slice(1).join("=");'"'===l.charAt(0)&&(l=l.slice(1,-1));try{var m=k[0].replace(i,decodeURIComponent);if(l=b.read?b.read(l,m):b(l,m)||l.replace(i,decodeURIComponent),this.json)try{l=JSON.parse(l)}catch(a){}if(a===m){f=l;break}a||(f[m]=l)}catch(a){}}return f}}return c.set=c,c.get=function(a){return c.call(c,a)},c.getJSON=function(){return c.apply({json:!0},[].slice.call(arguments))},c.defaults={},c.remove=function(a,b){c(a,"",cX(b,{expires:-1}))},c.withConverter=a,c}(function(){})),bd="muxData",be=function(){var a;try{a=(bc.get(bd)||"").split("&").reduce(function(a,b){var c=G(b.split("="),2),d=c[0],e=c[1],f=+e;return a[d]=e&&f==e?f:e,a},{})}catch(b){a={}}return a},bf=function(a){try{bc.set(bd,Object.entries(a).map(function(a){var b=G(a,2),c=b[0],d=b[1];return"".concat(c,"=").concat(d)}).join("&"),{expires:365})}catch(a){}},bg=function(){var a=be();return a.mux_viewer_id=a.mux_viewer_id||J(),a.msn=a.msn||Math.random(),bf(a),{mux_viewer_id:a.mux_viewer_id,mux_sample_number:a.msn}},bh=function(){var a=be(),b=I();return a.session_start&&(a.sst=a.session_start,delete a.session_start),a.session_id&&(a.sid=a.session_id,delete a.session_id),a.session_expires&&(a.sex=a.session_expires,delete a.session_expires),(!a.sex||a.sex<b)&&(a.sid=J(),a.sst=b),a.sex=b+15e5,bf(a),{session_id:a.sid,session_start:a.sst,session_expires:a.sex}},bi=bk({a:"env",b:"beacon",c:"custom",d:"ad",e:"event",f:"experiment",i:"internal",m:"mux",n:"response",p:"player",q:"request",r:"retry",s:"session",t:"timestamp",u:"viewer",v:"video",w:"page",x:"view",y:"sub"}),bj=bk({ad:"ad",af:"affiliate",ag:"aggregate",ap:"api",al:"application",ao:"audio",ar:"architecture",as:"asset",au:"autoplay",av:"average",bi:"bitrate",bn:"brand",br:"break",bw:"browser",by:"bytes",bz:"business",ca:"cached",cb:"cancel",cc:"codec",cd:"code",cg:"category",ch:"changed",ci:"client",cj:"channels",ck:"clicked",cl:"canceled",cm:"cmcd",cn:"config",co:"count",ce:"counter",cp:"complete",cq:"creator",cr:"creative",cs:"captions",ct:"content",cu:"current",cv:"cumulative",cx:"connection",cz:"context",da:"data",dg:"downscaling",dm:"domain",dn:"cdn",do:"downscale",dr:"drm",dp:"dropped",du:"duration",dv:"device",dy:"dynamic",eb:"enabled",ec:"encoding",ed:"edge",en:"end",eg:"engine",em:"embed",er:"error",ep:"experiments",es:"errorcode",et:"errortext",ee:"event",ev:"events",ex:"expires",ez:"exception",fa:"failed",fi:"first",fm:"family",ft:"format",fp:"fps",fq:"frequency",fr:"frame",fs:"fullscreen",ha:"has",hb:"holdback",he:"headers",ho:"host",hn:"hostname",ht:"height",id:"id",ii:"init",in:"instance",ip:"ip",is:"is",ke:"key",la:"language",lb:"labeled",le:"level",li:"live",ld:"loaded",lo:"load",lw:"low",ls:"lists",lt:"latency",ma:"max",md:"media",me:"message",mf:"manifest",mi:"mime",ml:"midroll",mm:"min",mn:"manufacturer",mo:"model",mp:"mode",ms:"ms",mx:"mux",ne:"newest",nm:"name",no:"number",on:"on",or:"origin",os:"os",pa:"paused",pb:"playback",pd:"producer",pe:"percentage",pf:"played",pg:"program",ph:"playhead",pi:"plugin",pl:"preroll",pn:"playing",po:"poster",pp:"pip",pr:"preload",ps:"position",pt:"part",pv:"previous",py:"property",px:"pop",pz:"plan",ra:"rate",rd:"requested",re:"rebuffer",rf:"rendition",rg:"range",rm:"remote",ro:"ratio",rp:"response",rq:"request",rs:"requests",sa:"sample",sd:"skipped",se:"session",sh:"shift",si:"sid",sk:"seek",sm:"stream",so:"source",sq:"sequence",sr:"series",ss:"status",st:"start",su:"startup",sv:"server",sw:"software",sy:"severity",ta:"tag",tc:"tech",te:"text",tg:"target",th:"throughput",ti:"time",tl:"total",to:"to",tr:"track",tt:"title",ty:"type",ug:"upscaling",un:"universal",up:"upscale",ur:"url",us:"user",va:"variant",vd:"viewed",vi:"video",ve:"version",vw:"view",vr:"viewer",wd:"width",wa:"watch",wt:"waiting"});function bk(a){var b={};for(var c in a)a.hasOwnProperty(c)&&(b[a[c]]=c);return b}function bl(a){var b={},c={};return Object.keys(a).forEach(function(d){var e=!1;if(a.hasOwnProperty(d)&&void 0!==a[d]){var f=d.split("_"),g=f[0],h=bi[g];h||(O.info("Data key word `"+f[0]+"` not expected in "+d),h=g+"_"),f.splice(1).forEach(function(a){"url"===a&&(e=!0),bj[a]?h+=bj[a]:Number.isInteger(Number(a))?h+=a:(O.info("Data key word `"+a+"` not expected in "+d),h+="_"+a+"_")}),e?c[h]=a[d]:b[h]=a[d]}}),Object.assign(b,c)}var bm=(cZ=null!=(cY=D())?f(j(cY)):{},function(a,b,c){if(b&&"object"==typeof b||"function"==typeof b)for(var d,e=i(b),f=0,j=e.length;f<j;f++)d=e[f],k.call(a,d)||void 0===d||g(a,d,{get:(function(a){return b[a]}).bind(null,d),enumerable:!(c=h(b,d))||c.enumerable});return a}(cY&&cY.__esModule?cZ:g(cZ,"default",{value:cY,enumerable:!0}),cY)),bn="u">typeof document?document:bm.default,bo={maxBeaconSize:300,maxQueueLength:3600,baseTimeBetweenBeacons:1e4,maxPayloadKBSize:500},bp=["hb","requestcompleted","requestfailed","requestcanceled"],bq=function(a){var b=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};this._beaconUrl=a||"https://img.litix.io",this._eventQueue=[],this._postInFlight=!1,this._resendAfterPost=!1,this._failureCount=0,this._sendTimeout=!1,this._options=Object.assign({},bo,b)};bq.prototype.queueEvent=function(a,b){var c=Object.assign({},b);return(this._eventQueue.length<=this._options.maxQueueLength||"eventrateexceeded"===a)&&(this._eventQueue.push(c),this._sendTimeout||this._startBeaconSending(),this._eventQueue.length<=this._options.maxQueueLength)},bq.prototype.flushEvents=function(){var a=arguments.length>0&&void 0!==arguments[0]&&arguments[0];a&&1===this._eventQueue.length?this._eventQueue.pop():(this._eventQueue.length&&this._sendBeaconQueue(),this._startBeaconSending())},bq.prototype.destroy=function(){var a=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.destroyed=!0,a?this._clearBeaconQueue():this.flushEvents(),H.clearTimeout(this._sendTimeout)},bq.prototype._clearBeaconQueue=function(){var a=this._eventQueue.length>this._options.maxBeaconSize?this._eventQueue.length-this._options.maxBeaconSize:0,b=this._eventQueue.slice(a);a>0&&Object.assign(b[b.length-1],bl({mux_view_message:"event queue truncated"}));var c=this._createPayload(b);bs(this._beaconUrl,c,!0,function(){})},bq.prototype._sendBeaconQueue=function(){var a=this;if(this._postInFlight){this._resendAfterPost=!0;return}var b=this._eventQueue.slice(0,this._options.maxBeaconSize);this._eventQueue=this._eventQueue.slice(this._options.maxBeaconSize),this._postInFlight=!0;var c=this._createPayload(b),d=I();bs(this._beaconUrl,c,!1,function(c,e){e?(a._eventQueue=b.concat(a._eventQueue),a._failureCount+=1,O.info("Error sending beacon: "+e)):a._failureCount=0,a._roundTripTime=I()-d,a._postInFlight=!1,a._resendAfterPost&&(a._resendAfterPost=!1,a._eventQueue.length>0&&a._sendBeaconQueue())})},bq.prototype._getNextBeaconTime=function(){if(!this._failureCount)return this._options.baseTimeBetweenBeacons;var a=Math.pow(2,this._failureCount-1);return(1+(a*=Math.random()))*this._options.baseTimeBetweenBeacons},bq.prototype._startBeaconSending=function(){var a=this;H.clearTimeout(this._sendTimeout),this.destroyed||(this._sendTimeout=H.setTimeout(function(){a._eventQueue.length&&a._sendBeaconQueue(),a._startBeaconSending()},this._getNextBeaconTime()))},bq.prototype._createPayload=function(a){var b=this,c={transmission_timestamp:Math.round(I())};this._roundTripTime&&(c.rtt_ms=Math.round(this._roundTripTime));var d,e,f,g=function(){f=(d=JSON.stringify({metadata:c,events:e||a})).length/1024},h=function(){return f<=b._options.maxPayloadKBSize};return g(),h()||(O.info("Payload size is too big ("+f+" kb). Removing unnecessary events."),e=a.filter(function(a){return -1===bp.indexOf(a.e)}),g()),h()||(O.info("Payload size still too big ("+f+" kb). Cropping fields.."),e.forEach(function(a){for(var b in a){var c=a[b];"string"==typeof c&&c.length>51200&&(a[b]=c.substring(0,51200))}}),g()),d};var br="function"==typeof bn.exitPictureInPicture?function(a){return a.length<=57344}:function(a){return!1},bs=function(a,b,c,d){if(c&&navigator&&navigator.sendBeacon&&navigator.sendBeacon(a,b))return void d();if(H.fetch)return void H.fetch(a,{method:"POST",body:b,headers:{"Content-Type":"text/plain"},keepalive:br(b)}).then(function(a){return d(null,a.ok?null:"Error")}).catch(function(a){return d(null,a)});if(H.XMLHttpRequest){var e=new H.XMLHttpRequest;e.onreadystatechange=function(){if(4===e.readyState)return d(null,200!==e.status?"error":void 0)},e.open("POST",a),e.setRequestHeader("Content-Type","text/plain"),e.send(b);return}d()},bt=["env_key","view_id","view_sequence_number","player_sequence_number","beacon_domain","player_playhead_time","viewer_time","mux_api_version","event","video_id","player_instance_id","player_error_code","player_error_message","player_error_context","player_error_severity","player_error_business_exception","view_playing_time_ms_cumulative","ad_playing_time_ms_cumulative"],bu=["adplay","adplaying","adpause","adfirstquartile","admidpoint","adthirdquartile","adended","adresponse","adrequest"],bv=["ad_id","ad_creative_id","ad_universal_id"],bw=["viewstart","error","ended","viewend"],bx=function(){function a(b,c){var d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};R(this,a),U(this,"mux",void 0),U(this,"envKey",void 0),U(this,"options",void 0),U(this,"eventQueue",void 0),U(this,"sampleRate",void 0),U(this,"disableCookies",void 0),U(this,"respectDoNotTrack",void 0),U(this,"previousBeaconData",void 0),U(this,"lastEventTime",void 0),U(this,"rateLimited",void 0),U(this,"pageLevelData",void 0),U(this,"viewerData",void 0),this.mux=b,this.envKey=c,this.options=w,this.previousBeaconData=null,this.lastEventTime=0,this.rateLimited=!1,this.eventQueue=new bq((d=this.envKey,f=(e=this.options).beaconCollectionDomain,g=e.beaconDomain,f?(/localhost(?::\d+)?$/.test(f)?"http://":"https://")+f:(d=d||"inferred").match(/^[a-z0-9]+$/)?"https://"+d+"."+(g||"litix.io"):"https://img.litix.io/a.gif")),this.sampleRate=null!=(t=this.options.sampleRate)?t:1,this.disableCookies=null!=(u=this.options.disableCookies)&&u,this.respectDoNotTrack=null!=(v=this.options.respectDoNotTrack)&&v,this.previousBeaconData=null,this.lastEventTime=0,this.rateLimited=!1,this.pageLevelData={mux_api_version:this.mux.API_VERSION,mux_embed:this.mux.NAME,mux_embed_version:this.mux.VERSION,viewer_application_name:null==(h=this.options.platform)?void 0:h.name,viewer_application_version:null==(i=this.options.platform)?void 0:i.version,viewer_application_engine:null==(j=this.options.platform)?void 0:j.layout,viewer_device_name:null==(k=this.options.platform)?void 0:k.product,viewer_device_category:"",viewer_device_manufacturer:null==(l=this.options.platform)?void 0:l.manufacturer,viewer_os_family:null==(n=this.options.platform)||null==(m=n.os)?void 0:m.family,viewer_os_architecture:null==(p=this.options.platform)||null==(o=p.os)?void 0:o.architecture,viewer_os_version:null==(r=this.options.platform)||null==(q=r.os)?void 0:q.version,page_url:null==H||null==(s=H.location)?void 0:s.href},this.viewerData=this.disableCookies?{}:bg()}return T(a,[{key:"send",value:function(a,b){if(!(!a||!(null!=b&&b.view_id))){if(this.respectDoNotTrack&&P())return O.info("Not sending `"+a+"` because Do Not Track is enabled");if(!b||"object"!=typeof b)return O.error("A data object was expected in send() but was not provided");var c=this.disableCookies?{}:bh(),d=af(ae({},this.pageLevelData,b,c,this.viewerData),{event:a,env_key:this.envKey});d.user_id&&(d.viewer_user_id=d.user_id,delete d.user_id);var e,f=(null!=(e=d.mux_sample_number)?e:0)>=this.sampleRate,g=bl(this._deduplicateBeaconData(a,d));if(this.lastEventTime=this.mux.utils.now(),f)return O.info("Not sending event due to sample rate restriction",a,d,g);if(this.envKey||O.info("Missing environment key (envKey) - beacons will be dropped if the video source is not a valid mux video URL",a,d,g),!this.rateLimited)if(O.info("Sending event",a,d,g),this.rateLimited=!this.eventQueue.queueEvent(a,g),this.mux.WINDOW_UNLOADING&&"viewend"===a)this.eventQueue.destroy(!0);else{if(this.mux.WINDOW_HIDDEN&&"hb"===a)this.eventQueue.flushEvents(!0);else if(bw.indexOf(a)>=0){if("error"===a&&"warning"===b.player_error_severity)return;this.eventQueue.flushEvents()}if(this.rateLimited)return d.event="eventrateexceeded",g=bl(d),this.eventQueue.queueEvent(d.event,g),O.error("Beaconing disabled due to rate limit.")}}}},{key:"destroy",value:function(){this.eventQueue.destroy(!1)}},{key:"_deduplicateBeaconData",value:function(a,b){var c=this,d={},e=b.view_id;if("-1"===e||"viewstart"===a||"viewend"===a||!this.previousBeaconData||this.mux.utils.now()-this.lastEventTime>=6e5)d=ae({},b),e&&(this.previousBeaconData=d),e&&"viewend"===a&&(this.previousBeaconData=null);else{var f=0===a.indexOf("request");Object.entries(b).forEach(function(b){var e=G(b,2),g=e[0],h=e[1];c.previousBeaconData&&(h!==c.previousBeaconData[g]||bt.indexOf(g)>-1||c.objectHasChanged(f,g,h,c.previousBeaconData[g])||c.eventRequiresKey(a,g))&&(d[g]=h,c.previousBeaconData[g]=h)})}return d}},{key:"objectHasChanged",value:function(a,b,c,d){return!!a&&0===b.indexOf("request_")&&("request_response_headers"===b||"object"!=typeof c||"object"!=typeof d||Object.keys(c||{}).length!==Object.keys(d||{}).length)}},{key:"eventRequiresKey",value:function(a,b){switch(a){case"audiotrackchange":if(b.startsWith("player_audio_track_"))return!0;break;case"playbackmodechange":if(b.startsWith("player_playback_mode"))return!0;break;case"renditionchange":if(b.startsWith("video_source_"))return!0;break;case"texttrackchange":if(b.startsWith("player_text_track_"))return!0}return!!(bv.includes(b)&&bu.includes(a))}}]),a}(),by=function a(b){R(this,a);var c=0,d=0,e=0,f=0,g=0,h=0,i=0;b.on("requestcompleted",function(a,h){var i,j,k=h.request_start,l=h.request_response_start,m=h.request_response_end,n=h.request_bytes_loaded;if(f++,l?(i=l-(null!=k?k:0),j=(null!=m?m:0)-l):j=(null!=m?m:0)-(null!=k?k:0),j>0&&n&&n>0){var o=n/j*8e3;g++,d+=n,e+=j,b.data.view_min_request_throughput=Math.min(b.data.view_min_request_throughput||1/0,o),b.data.view_average_request_throughput=d/e*8e3,b.data.view_request_count=f,i>0&&(c+=i,b.data.view_max_request_latency=Math.max(b.data.view_max_request_latency||0,i),b.data.view_average_request_latency=c/g)}}),b.on("requestfailed",function(a,c){f++,h++,b.data.view_request_count=f,b.data.view_request_failed_count=h}),b.on("requestcanceled",function(a,c){f++,i++,b.data.view_request_count=f,b.data.view_request_canceled_count=i})},bz=function a(b){var c=this;R(this,a),U(this,"_lastEventTime",void 0),b.on("before*",function(a,d){var e=d.viewer_time,f=I(),g=c._lastEventTime;if(c._lastEventTime=f,g&&f-g>36e5){var h=Object.keys(b.data).reduce(function(a,c){return 0===c.indexOf("video_")?Object.assign(a,U({},c,b.data[c])):a},{});b.mux.log.info("Received event after at least an hour inactivity, creating a new view");var i=b.playbackHeartbeat._playheadShouldBeProgressing;b._resetView(Object.assign({viewer_time:e},h)),b.playbackHeartbeat._playheadShouldBeProgressing=i,b.playbackHeartbeat._playheadShouldBeProgressing&&"play"!==a.type&&"adbreakstart"!==a.type&&(b.emit("play",{viewer_time:e}),"playing"!==a.type&&b.emit("playing",{viewer_time:e}))}})};function bA(a,b){return(null==a?void 0:a.toLowerCase())===(null==b?void 0:b.toLowerCase())}var bB=function a(b){R(this,a);var c=function(a){var c,d,e,h=null!=(c=a)&&c.request_type&&("media"===c.request_type||"video"===c.request_type)&&null!=(d=c.request_response_headers)&&d["x-cdn"]?c.request_response_headers["x-cdn"]:null!=c&&c.video_cdn?c.video_cdn:null,i=null!=(e=a)&&e.request_start?e.request_start:null!=e&&e.viewer_time?e.viewer_time:Date.now();null!=h&&!bA(h,f)&&g<=i&&(f=h,g=i,b.emit("cdnchange",{video_cdn:h}))},d=null,e=null,f=null,g=0;b.on("viewinit",function(){d=null,e=null,f=null,g=0}),b.on("beforecdnchange",function(a,b){var c=null==b?void 0:b.video_cdn;c&&(void 0===b.video_previous_cdn||null===b.video_previous_cdn)&&(bA(c,e)?b.video_previous_cdn=null!=d?d:void 0:(b.video_previous_cdn=null!=e?e:void 0,d=e,e=c))}),b.on("requestcompleted",function(a,b){c(b)})},bC=function(a){try{return JSON.parse(a),!0}catch(a){return!1}},bD=function a(b){var c=this;R(this,a),U(this,"_emittingAutomaticEvent",!1),U(this,"_hasInitialized",!1),U(this,"_currentMode","standard"),b.on("viewstart",function(){c._hasInitialized||(c._hasInitialized=!0,c._currentMode=b.data.player_playback_mode||"standard",c._emittingAutomaticEvent=!0,b.emit("playbackmodechange",{player_playback_mode:c._currentMode,player_playback_mode_data:"{}"}),c._emittingAutomaticEvent=!1)}),b.on("viewend",function(){c._hasInitialized=!1}),b.on("playbackmodechange",function(a,d){c._emittingAutomaticEvent||(d.player_playback_mode_data?bC(d.player_playback_mode_data)||(b.mux.log.warn("Invalid JSON string for player_playback_mode_data"),d.player_playback_mode_data="{}"):d.player_playback_mode_data="{}",b.data.player_playback_mode_data=d.player_playback_mode_data,b.data.player_playback_mode=d.player_playback_mode,c._currentMode=d.player_playback_mode)})},bE=function(){function a(b){R(this,a),U(this,"pm",void 0),U(this,"_currentRangeStart",void 0),U(this,"_lastPlayheadTime",void 0),this.pm=b,this._currentRangeStart=null,this._lastPlayheadTime=null,b.on("playbackheartbeat",this._updatePlaybackRange.bind(this)),b.on("playbackheartbeatend",this._endPlaybackRange.bind(this))}return T(a,[{key:"_updateLastRangeEnd",value:function(){var a=this.pm.data.video_playback_ranges;if(a&&a.length>0){var b=this.pm.data.player_playhead_time||0;a[a.length-1][1]=b}}},{key:"_updatePlaybackRange",value:function(){var a,b=this.pm.data.player_playhead_time||0;if(!(!this.pm.disableAdPlaybackRangeFiltering&&null!=(a=this.pm.adTracker)&&a.isAdBreak&&null!==this._lastPlayheadTime&&b<this._lastPlayheadTime)){if(null!==this._lastPlayheadTime&&null!==this._currentRangeStart&&Math.abs(b-this._lastPlayheadTime)>1e3){var c=this.pm.data.video_playback_ranges;c&&c.length>0&&(c[c.length-1][1]=this._lastPlayheadTime),this._currentRangeStart=null}if(null===this._currentRangeStart){var d=this.pm.data.video_playback_ranges||[];d.length>0&&d[d.length-1][1]===b?this._currentRangeStart=d[d.length-1][0]:(this._currentRangeStart=b,d.push([b,b])),this.pm.data.video_playback_ranges=d}else this._updateLastRangeEnd();this._lastPlayheadTime=b}}},{key:"_endPlaybackRange",value:function(){null!==this._currentRangeStart&&(this._updateLastRangeEnd(),this._currentRangeStart=null,this._lastPlayheadTime=null)}}]),a}();q();var bF=function a(b,c,d){var e=this;R(this,a),U(this,"_lastPayload",null),U(this,"_seenThisView",!1),U(this,"_emittingAutomaticEvent",!1);var f=function(a){var b={};return Object.keys(a).forEach(function(c){c.startsWith(d)&&(b[c]=a[c])}),b},g=function(){Object.keys(b.data).forEach(function(a){a.startsWith(d)&&delete b.data[a]})};b.on("viewinit",function(){e._seenThisView=!1,g()}),b.on("viewstart",function(){e._lastPayload&&!e._seenThisView&&(e._emittingAutomaticEvent=!0,b.emit(c,ae({},e._lastPayload)),e._emittingAutomaticEvent=!1)});var h=d+"enabled";b.on("before"+c,function(a,i){var j=i[h];if("boolean"!=typeof j){var k=Object.keys(i).some(function(a){return a!==h&&a.startsWith(d)&&void 0!==i[a]});i[h]=k,b.mux.log.warn("Expected a boolean for ".concat(h," on ").concat(c,", got ").concat(void 0===j?"undefined":p(j)," ")+"(".concat(String(j),"); inferred as ").concat(k," from the payload."))}e._emittingAutomaticEvent||(e._seenThisView=!0,e._lastPayload=f(i)),g()})},bG=function(a){Y(c,a);var b=Z(c);function c(a){return R(this,c),b.call(this,a,"texttrackchange","player_text_track_")}return c}(bF),bH=function(a){Y(c,a);var b=Z(c);function c(a){return R(this,c),b.call(this,a,"audiotrackchange","player_audio_track_")}return c}(bF),bI=Object.freeze({CELLULAR:"cellular",WIFI:"wifi",WIRED:"wired",OTHER:"other",NO_CONNECTION:"no_connection",UNKNOWN:"unknown"}),bJ=function(a){if(!a)return bI.UNKNOWN;switch(a){case"cellular":case"wimax":return bI.CELLULAR;case"wifi":return bI.WIFI;case"ethernet":return bI.WIRED;case"none":return bI.NO_CONNECTION;case"bluetooth":case"other":default:return bI.OTHER;case"unknown":return bI.UNKNOWN}},bK=function(){function a(b){var c=this;R(this,a),U(this,"pm",void 0),U(this,"lastType",void 0),U(this,"lastLowDataMode",void 0),this.pm=b,this.pm.one("viewinit",function(){var b,d=c.emit.bind(c);d(),H.addEventListener("online",d),H.addEventListener("offline",d),null==(b=a.connection)||b.addEventListener("change",d),c.pm.on("destroy",function(){var b;null==(b=a.connection)||b.removeEventListener("change",d),H.removeEventListener("online",d),H.removeEventListener("offline",d)})})}return T(a,[{key:"type",get:function(){var b,c;return(null==(b=H.navigator)?void 0:b.onLine)===!1?bI.NO_CONNECTION:null!=(c=a.connection)&&c.type?bJ(a.connection.type):bI.UNKNOWN}},{key:"lowDataMode",get:function(){var b;return null==(b=a.connection)?void 0:b.saveData}},{key:"emit",value:function(){var a=this.type,b=this.lowDataMode;a===this.lastType&&b===this.lastLowDataMode||(this.lastType=a,this.lastLowDataMode=b,this.pm.emit("networkchange",ae({viewer_connection_type:a},void 0!==b&&{viewer_connection_low_data_mode:b})))}}],[{key:"connection",get:function(){var a;return"object"==typeof(a=H.navigator)&&"connection"in a&&"object"==typeof a.connection?H.navigator.connection:null}}]),a}(),bL=["viewstart","ended","loadstart","pause","play","playing","ratechange","waiting","adplay","adpause","adended","aderror","adplaying","adrequest","adresponse","adbreakstart","adbreakend","adfirstquartile","admidpoint","adthirdquartile","rebufferstart","rebufferend","seeked","error","hb","requestcompleted","requestfailed","requestcanceled","renditionchange","networkchange","cdnchange","playbackmodechange","texttrackchange","audiotrackchange"],bM=new Set(["requestcompleted","requestfailed","requestcanceled"]),bN=function(a){Y(c,a);var b=Z(c);function c(a,d,e){R(this,c),U(Q(f=b.call(this)),"pageLoadEndTime",void 0),U(Q(f),"pageLoadInitTime",void 0),U(Q(f),"_destroyed",void 0),U(Q(f),"_heartBeatTimeout",void 0),U(Q(f),"adTracker",void 0),U(Q(f),"dashjs",void 0),U(Q(f),"data",void 0),U(Q(f),"disablePlayheadRebufferTracking",void 0),U(Q(f),"disableRebufferTracking",void 0),U(Q(f),"disableAdPlaybackRangeFiltering",void 0),U(Q(f),"errorTracker",void 0),U(Q(f),"errorTranslator",void 0),U(Q(f),"emitTranslator",void 0),U(Q(f),"getAdData",void 0),U(Q(f),"getPlayheadTime",void 0),U(Q(f),"getStateData",void 0),U(Q(f),"stateDataTranslator",void 0),U(Q(f),"hlsjs",void 0),U(Q(f),"id",void 0),U(Q(f),"longResumeTracker",void 0),U(Q(f),"minimumRebufferDuration",void 0),U(Q(f),"mux",void 0),U(Q(f),"playbackEventDispatcher",void 0),U(Q(f),"playbackHeartbeat",void 0),U(Q(f),"playbackHeartbeatTime",void 0),U(Q(f),"playheadTime",void 0),U(Q(f),"seekingTracker",void 0),U(Q(f),"sustainedRebufferThreshold",void 0),U(Q(f),"watchTimeTracker",void 0),U(Q(f),"currentFragmentPDT",void 0),U(Q(f),"currentFragmentStart",void 0),f.pageLoadInitTime=ac(),f.pageLoadEndTime=ab(),f.mux=a,f.id=d,null!=e&&e.beaconDomain&&f.mux.log.warn("The `beaconDomain` setting has been deprecated in favor of `beaconCollectionDomain`. Please change your integration to use `beaconCollectionDomain` instead of `beaconDomain`."),(e=Object.assign({debug:!1,minimumRebufferDuration:250,sustainedRebufferThreshold:1e3,playbackHeartbeatTime:25,beaconDomain:"litix.io",sampleRate:1,disableCookies:!1,respectDoNotTrack:!1,disableRebufferTracking:!1,disablePlayheadRebufferTracking:!1,disableAdPlaybackRangeFiltering:!1,errorTranslator:function(a){return a},emitTranslator:function(){for(var a=arguments.length,b=Array(a),c=0;c<a;c++)b[c]=arguments[c];return b},stateDataTranslator:function(a){return a}},e)).data=e.data||{},e.data.property_key&&(e.data.env_key=e.data.property_key,delete e.data.property_key),O.level=e.debug?1:3,f.getPlayheadTime=e.getPlayheadTime,f.getStateData=e.getStateData||function(){return{}},f.getAdData=e.getAdData||function(){},f.minimumRebufferDuration=e.minimumRebufferDuration,f.sustainedRebufferThreshold=e.sustainedRebufferThreshold,f.playbackHeartbeatTime=e.playbackHeartbeatTime,f.disableRebufferTracking=e.disableRebufferTracking,f.disableRebufferTracking&&f.mux.log.warn("Disabling rebuffer tracking. This should only be used in specific circumstances as a last resort when your player is known to unreliably track rebuffering."),f.disablePlayheadRebufferTracking=e.disablePlayheadRebufferTracking,f.disableAdPlaybackRangeFiltering=e.disableAdPlaybackRangeFiltering,f.errorTranslator=e.errorTranslator,f.emitTranslator=e.emitTranslator,f.stateDataTranslator=e.stateDataTranslator,f.playbackEventDispatcher=new bx(a,e.data.env_key,e),f.data={player_instance_id:J(),mux_sample_rate:e.sampleRate,beacon_domain:e.beaconCollectionDomain||e.beaconDomain},f.data.view_sequence_number=1,f.data.player_sequence_number=1;var f,g=(function(){void 0===this.data.view_start&&(this.data.view_start=this.mux.utils.now(),this.emit("viewstart"),this.emit("renditionchange"))}).bind(Q(f));if(f.on("viewinit",function(a,b){this._resetVideoData(),this._resetViewData(),this._resetErrorData(),this._updateStateData(),Object.assign(this.data,b),this._initializeViewData(),this.one("play",g),this.one("adbreakstart",g)}),f.on("videochange",function(a,b){this._resetView(b)}),f.on("programchange",function(a,b){this.data.player_is_paused&&this.mux.log.warn("The `programchange` event is intended to be used when the content changes mid playback without the video source changing, however the video is not currently playing. If the video source is changing please use the videochange event otherwise you will lose startup time information."),this._resetView(Object.assign(b,{view_program_changed:!0})),g(),this.emit("play"),this.emit("playing")}),f.on("fragmentchange",function(a,b){this.currentFragmentPDT=b.currentFragmentPDT,this.currentFragmentStart=b.currentFragmentStart}),f.on("destroy",f.destroy),"u">typeof window&&"function"==typeof window.addEventListener&&"function"==typeof window.removeEventListener){var h=function(){var a=void 0!==f.data.view_start;f.mux.WINDOW_HIDDEN="hidden"===document.visibilityState,a&&f.mux.WINDOW_HIDDEN&&(f.data.player_is_paused||f.emit("hb"))};window.addEventListener("visibilitychange",h,!1);var i=function(a){a.persisted||f.destroy()};window.addEventListener("pagehide",i,!1),f.on("destroy",function(){window.removeEventListener("visibilitychange",h),window.removeEventListener("pagehide",i)})}return f.on("playerready",function(a,b){Object.assign(this.data,b)}),bL.forEach(function(a){f.on(a,function(b,c){0!==a.indexOf("ad")&&this._updateStateData(),Object.assign(this.data,c),this._sanitizeData()}),f.on("after"+a,function(){("error"!==a||this.errorTracker.viewErrored)&&this.send(a)})}),f.on("viewend",function(a,b){Object.assign(f.data,b)}),f.one("playerready",function(a){var b=this.mux.utils.now();this.data.player_init_time&&(this.data.player_startup_time=b-this.data.player_init_time),this.pageLoadInitTime=this.data.page_load_init_time||this.pageLoadInitTime,this.pageLoadEndTime=this.data.page_load_end_time||this.pageLoadEndTime,!this.mux.PLAYER_TRACKED&&this.pageLoadInitTime&&(this.mux.PLAYER_TRACKED=!0,(this.data.player_init_time||this.pageLoadEndTime)&&(this.data.page_load_time=Math.min(this.data.player_init_time||1/0,this.pageLoadEndTime||1/0)-this.pageLoadInitTime)),this.send("playerready"),delete this.data.player_startup_time,delete this.data.page_load_time}),f.longResumeTracker=new bz(Q(f)),f.errorTracker=new a_(Q(f)),new bb(Q(f)),f.seekingTracker=new a7(Q(f)),f.playheadTime=new a2(Q(f)),f.playbackHeartbeat=new a$(Q(f)),new a6(Q(f)),f.watchTimeTracker=new a0(Q(f)),new a1(Q(f)),new bE(Q(f)),f.adTracker=new ba(Q(f)),new a4(Q(f)),new a3(Q(f)),new a5(Q(f)),new by(Q(f)),new bB(Q(f)),new bD(Q(f)),new bG(Q(f)),new bH(Q(f)),new bK(Q(f)),e.hlsjs&&f.addHLSJS(e),e.dashjs&&f.addDashJS(e),f.emit("viewinit",e.data),f}return T(c,[{key:"emit",value:function(a,b){var d,e=Object.assign({viewer_time:this.mux.utils.now()},b),f=[a,e];if(this.emitTranslator)try{f=this.emitTranslator(a,e)}catch(a){this.mux.log.warn("Exception in emit translator callback.",a)}null!=f&&f.length&&(d=W(V(c.prototype),"emit",this)).call.apply(d,[this].concat(N(f)))}},{key:"destroy",value:function(){this._destroyed||(this._destroyed=!0,void 0!==this.data.view_start&&(this.emit("viewend"),this.send("viewend")),this.playbackEventDispatcher.destroy(),this.removeHLSJS(),this.removeDashJS(),window.clearTimeout(this._heartBeatTimeout))}},{key:"send",value:function(a){if(this.data.view_id){var b=Object.assign({},this.data);if(void 0===b.video_source_is_live&&(1/0===b.player_source_duration||1/0===b.video_source_duration?b.video_source_is_live=!0:(b.player_source_duration>0||b.video_source_duration>0)&&(b.video_source_is_live=!1)),b.video_source_is_live||["player_program_time","player_manifest_newest_program_time","player_live_edge_program_time","player_program_time","video_holdback","video_part_holdback","video_target_duration","video_part_target_duration"].forEach(function(a){b[a]=void 0}),b.video_source_url=b.video_source_url||b.player_source_url,b.video_source_url){var c=G(_(b.video_source_url),2),d=c[0];b.video_source_domain=c[1],b.video_source_hostname=d}delete b.ad_request_id,b.video_playback_ranges&&(b.video_playback_range=JSON.stringify(b.video_playback_ranges.filter(function(a){return a[0]!==a[1]}).map(function(a){return"".concat(a[0],":").concat(a[1])})),delete b.video_playback_ranges),this.playbackEventDispatcher.send(a,b),this.data.view_sequence_number++,this.data.player_sequence_number++,bM.has(a)||this._restartHeartBeat(),"viewend"===a&&delete this.data.view_id}}},{key:"_resetView",value:function(a){this.emit("viewend"),this.send("viewend"),this.emit("viewinit",a)}},{key:"_updateStateData",value:function(){var a,b=this.getStateData();if("function"==typeof this.stateDataTranslator)try{b=this.stateDataTranslator(b)}catch(a){this.mux.log.warn("Exception in stateDataTranslator translator callback.",a)}null!=(a=this.data)&&a.video_cdn&&null!=b&&b.video_cdn&&(b.video_cdn,b=function(a,b){if(null==a)return{};var c,d,e=function(a,b){if(null==a)return{};var c,d,e={},f=Object.keys(a);for(d=0;d<f.length;d++)c=f[d],b.indexOf(c)>=0||(e[c]=a[c]);return e}(a,b);if(Object.getOwnPropertySymbols){var f=Object.getOwnPropertySymbols(a);for(d=0;d<f.length;d++)c=f[d],!(b.indexOf(c)>=0)&&Object.prototype.propertyIsEnumerable.call(a,c)&&(e[c]=a[c])}return e}(b,["video_cdn"])),Object.assign(this.data,b),this.playheadTime._updatePlayheadTime(),this._sanitizeData()}},{key:"_sanitizeData",value:function(){var a=this;["player_width","player_height","video_source_width","video_source_height","player_playhead_time","video_source_bitrate","player_audio_track_bitrate"].forEach(function(b){var c=parseInt(a.data[b],10);a.data[b]=isNaN(c)?void 0:c}),["player_source_url","video_source_url"].forEach(function(b){if(a.data[b]){var c=a.data[b].toLowerCase();(0===c.indexOf("data:")||0===c.indexOf("blob:"))&&(a.data[b]="MSE style URL")}})}},{key:"_resetVideoData",value:function(){var a=this;Object.keys(this.data).forEach(function(b){0===b.indexOf("video_")&&delete a.data[b]})}},{key:"_resetViewData",value:function(){var a=this;Object.keys(this.data).forEach(function(b){0===b.indexOf("view_")&&delete a.data[b]}),this.data.view_sequence_number=1}},{key:"_resetErrorData",value:function(){delete this.data.player_error_code,delete this.data.player_error_message,delete this.data.player_error_context,delete this.data.player_error_severity,delete this.data.player_error_business_exception}},{key:"_initializeViewData",value:function(){var a=this,b=this.data.view_id=J(),c=function(){b===a.data.view_id&&ad(a.data,"player_view_count",1)};this.data.player_is_paused?this.one("play",c):c()}},{key:"_restartHeartBeat",value:function(){var a=this;window.clearTimeout(this._heartBeatTimeout),this._heartBeatTimeout=window.setTimeout(function(){a.data.player_is_paused||a.emit("hb")},1e4)}},{key:"addHLSJS",value:function(a){a.hlsjs?this.hlsjs?this.mux.log.warn("An instance of HLS.js is already being monitored for this player."):(this.hlsjs=a.hlsjs,aQ(this.mux,this.id,a.hlsjs,{},a.Hls||window.Hls)):this.mux.log.warn("You must pass a valid hlsjs instance in order to track it.")}},{key:"removeHLSJS",value:function(){this.hlsjs&&(aR(this.hlsjs),this.hlsjs=void 0)}},{key:"addDashJS",value:function(a){a.dashjs?this.dashjs?this.mux.log.warn("An instance of Dash.js is already being monitored for this player."):(this.dashjs=a.dashjs,aW(this.mux,this.id,a.dashjs)):this.mux.log.warn("You must pass a valid dashjs instance in order to track it.")}},{key:"removeDashJS",value:function(){this.dashjs&&(aX(this.dashjs),this.dashjs=void 0)}}]),c}(aZ);function bO(){return bn&&!!(bn.fullscreenElement||bn.webkitFullscreenElement||bn.mozFullScreenElement||bn.msFullscreenElement)}var bP=["loadstart","pause","play","playing","seeking","seeked","timeupdate","ratechange","stalled","waiting","error","ended"],bQ={1:"MEDIA_ERR_ABORTED",2:"MEDIA_ERR_NETWORK",3:"MEDIA_ERR_DECODE",4:"MEDIA_ERR_SRC_NOT_SUPPORTED"};H&&H.WeakMap&&(c$=new WeakMap);var bR=function(a){return this.buffer="",this.manifest={segments:[],serverControl:{},sessionData:{}},this.currentUri={},this.process(a),this.manifest};bR.prototype.process=function(a){var b;for(this.buffer+=a,b=this.buffer.indexOf("\n");b>-1;b=this.buffer.indexOf("\n"))this.processLine(this.buffer.substring(0,b)),this.buffer=this.buffer.substring(b+1)},bR.prototype.processLine=function(a){var b=a.indexOf(":"),c=bY(a,b),d=c[0],e=2===c.length?bU(c[1]):void 0;if("#"!==d[0])this.currentUri.uri=d,this.manifest.segments.push(this.currentUri),!this.manifest.targetDuration||"duration"in this.currentUri||(this.currentUri.duration=this.manifest.targetDuration),this.currentUri={};else switch(d){case"#EXT-X-TARGETDURATION":if(!isFinite(e)||e<0)return;this.manifest.targetDuration=e,this.setHoldBack();break;case"#EXT-X-PART-INF":bS(this.manifest,c),this.manifest.partInf.partTarget&&(this.manifest.partTargetDuration=this.manifest.partInf.partTarget),this.setHoldBack();break;case"#EXT-X-SERVER-CONTROL":bS(this.manifest,c),this.setHoldBack();break;case"#EXTINF":0===e?this.currentUri.duration=.01:e>0&&(this.currentUri.duration=e);break;case"#EXT-X-PROGRAM-DATE-TIME":var f=new Date(e);this.manifest.dateTimeString||(this.manifest.dateTimeString=e,this.manifest.dateTimeObject=f),this.currentUri.dateTimeString=e,this.currentUri.dateTimeObject=f;break;case"#EXT-X-VERSION":bS(this.manifest,c);break;case"#EXT-X-SESSION-DATA":var g=ak(bZ(c[1]));Object.assign(this.manifest.sessionData,g)}},bR.prototype.setHoldBack=function(){var a=this.manifest,b=a.serverControl,c=a.targetDuration,d=a.partTargetDuration;if(b){var e="holdBack",f="partHoldBack",g=c&&3*c,h=d&&2*d;c&&!b.hasOwnProperty(e)&&(b[e]=g),g&&b[e]<g&&(b[e]=g),d&&!b.hasOwnProperty(f)&&(b[f]=3*d),d&&b[f]<h&&(b[f]=h)}};var bS=function(a,b){var c,d=bT(b[0].replace("#EXT-X-",""));bX(b[1])?(c={},c=Object.assign(bW(b[1]),c)):c=bU(b[1]),a[d]=c},bT=function(a){return a.toLowerCase().replace(/-(\w)/g,function(a){return a[1].toUpperCase()})},bU=function(a){if("yes"===a.toLowerCase()||"no"===a.toLowerCase())return"yes"===a.toLowerCase();var b=-1!==a.indexOf(":")?a:parseFloat(a);return isNaN(b)?a:b},bV=function(a){var b={},c=a.split("=");return c.length>1&&(b[bT(c[0])]=bU(c[1])),b},bW=function(a){for(var b=a.split(","),c={},d=0;b.length>d;d++)c=Object.assign(bV(b[d]),c);return c},bX=function(a){return a.indexOf("=")>-1},bY=function(a,b){return -1===b?[a]:[a.substring(0,b),a.substring(b+1)]},bZ=function(a){var b={};if(a){var c=a.search(",");return[a.slice(0,c),a.slice(c+1)].forEach(function(a,c){for(var d=a.replace(/['"]+/g,"").split("="),e=0;e<d.length;e++)"DATA-ID"===d[e]&&(b["DATA-ID"]=d[1-e]),"VALUE"===d[e]&&(b.VALUE=d[1-e])}),{data:b}}},b$={safeCall:function(a,b,c,d){var e=d;if(a&&"function"==typeof a[b])try{e=a[b].apply(a,c)}catch(a){O.info("safeCall error",a)}return e},safeIncrement:ad,getComputedStyle:function(a,b){var c;return a&&b&&H&&"function"==typeof H.getComputedStyle?(c$&&c$.has(a)&&(c=c$.get(a)),c||(c=H.getComputedStyle(a,null),c$&&c$.set(a,c)),c.getPropertyValue(b)):""},secondsToMs:function(a){return Math.floor(1e3*a)},assign:Object.assign,headersStringToObject:ai,cdnHeadersToRequestId:aj,extractHostnameAndDomain:_,extractHostname:$,manifestParser:bR,generateShortID:K,generateUUID:J,now:I,findMediaElement:M},b_={},b0=function(a){var b=arguments;"string"==typeof a?b0.hasOwnProperty(a)?H.setTimeout(function(){b=Array.prototype.splice.call(b,1),b0[a].apply(null,b)},0):O.warn("`"+a+"` is an unknown task"):"function"==typeof a?H.setTimeout(function(){a(b0)},0):O.warn("`"+a+"` is invalid.")},b1={loaded:I(),NAME:"mux-embed",VERSION:"5.19.0",API_VERSION:"2.1",PLAYER_TRACKED:!1,monitor:function(a,b){return function(a,b,c){var d=G(M(b),3),e=d[0],f=d[1],g=d[2],h=a.log,i=a.utils.getComputedStyle,j=a.utils.secondsToMs;if(!e)return h.error("No element was found with the `"+f+"` query selector.");if("video"!==g&&"audio"!==g)return h.error("The element of `"+f+"` was not a media element.");e.mux&&(e.mux.destroy(),delete e.mux,h.warn("Already monitoring this video element, replacing existing event listeners")),(c=Object.assign({automaticErrorTracking:!0},c,{getPlayheadTime:function(){return j(e.currentTime)},getStateData:function(){var a,b,c=(null==(a=this.getPlayheadTime)?void 0:a.call(this))||j(e.currentTime),d=this.hlsjs&&this.hlsjs.url,f=this.dashjs&&"function"==typeof this.dashjs.getSource&&this.dashjs.getSource(),g={player_is_paused:e.paused,player_width:parseInt(i(e,"width")),player_height:parseInt(i(e,"height")),player_autoplay_on:e.autoplay,player_preload_on:e.preload,player_language_code:e.lang,player_is_fullscreen:bO(),video_poster_url:e.poster,video_source_url:d||f||e.currentSrc,video_source_duration:j(e.duration),video_source_height:e.videoHeight,video_source_width:e.videoWidth,view_dropped_frame_count:null==e||null==(b=e.getVideoPlaybackQuality)?void 0:b.call(e).droppedVideoFrames};if(e.getStartDate&&c>0){var h=e.getStartDate();if(h&&"function"==typeof h.getTime&&h.getTime()){var k=h.getTime();g.player_program_time=k+c,e.seekable.length>0&&(g.player_live_edge_program_time=k+e.seekable.end(e.seekable.length-1))}}return g}})).data=Object.assign({player_software:"HTML5 Video Element",player_mux_plugin_name:"VideoElementMonitor",player_mux_plugin_version:a.VERSION},c.data),e.mux=e.mux||{},e.mux.deleted=!1,e.mux.emit=function(b,c){a.emit(f,b,c)},e.mux.updateData=function(a){e.mux.emit("hb",a)};var k,l,m=function(){k&&(k.destroy(),k=void 0),l&&(l.destroy(),l=void 0)},n=function(){m(),null==(k=at({mediaElement:e,onChange:function(b){var c;null!=(c=e.mux)&&c.audioTrackChangeHandler?e.mux.audioTrackChangeHandler(b):a.emit(f,"audiotrackchange",b)}}))||k.refresh(),null==(l=az({mediaElement:e,onChange:function(b){var c;null!=(c=e.mux)&&c.textTrackChangeHandler?e.mux.textTrackChangeHandler(b):a.emit(f,"texttrackchange",b)}}))||l.refresh()},o=function(){h.error("The monitor for this video element has already been destroyed.")};e.mux.destroy=function(){m(),Object.keys(e.mux.listeners).forEach(function(a){e.removeEventListener(a,e.mux.listeners[a],!1)}),delete e.mux.listeners,e.mux.fullscreenChangeListener&&(document.removeEventListener("fullscreenchange",e.mux.fullscreenChangeListener,!1),delete e.mux.fullscreenChangeListener),e.mux.destroy=o,e.mux.swapElement=o,e.mux.emit=o,e.mux.addHLSJS=o,e.mux.addDashJS=o,e.mux.removeHLSJS=o,e.mux.removeDashJS=o,e.mux.updateData=o,e.mux.setEmitTranslator=o,e.mux.setStateDataTranslator=o,e.mux.setGetPlayheadTime=o,e.mux.deleted=!0,a.emit(f,"destroy")},e.mux.swapElement=function(b){var c=G(M(b),3),d=c[0],f=c[1],g=c[2];return d?"video"!==g&&"audio"!==g?a.log.error("The element of `"+f+"` was not a media element."):void(d.muxId=e.muxId,delete e.muxId,d.mux=d.mux||{},d.mux.listeners=Object.assign({},e.mux.listeners),delete e.mux.listeners,Object.keys(d.mux.listeners).forEach(function(a){e.removeEventListener(a,d.mux.listeners[a],!1),d.addEventListener(a,d.mux.listeners[a],!1)}),d.mux.fullscreenChangeListener=e.mux.fullscreenChangeListener,delete e.mux.fullscreenChangeListener,d.mux.swapElement=e.mux.swapElement,d.mux.destroy=e.mux.destroy,delete e.mux,e=d,n()):a.log.error("No element was found with the `"+f+"` query selector.")},e.mux.addHLSJS=function(b){a.addHLSJS(f,b)},e.mux.addDashJS=function(b){a.addDashJS(f,b)},e.mux.removeHLSJS=function(){a.removeHLSJS(f)},e.mux.removeDashJS=function(){a.removeDashJS(f)},e.mux.setEmitTranslator=function(b){a.setEmitTranslator(f,b)},e.mux.setStateDataTranslator=function(b){a.setStateDataTranslator(f,b)},e.mux.setGetPlayheadTime=function(b){b||(b=c.getPlayheadTime),a.setGetPlayheadTime(f,b)},a.init(f,c),a.emit(f,"playerready"),n(),e.paused||(a.emit(f,"play"),e.readyState>2&&a.emit(f,"playing")),e.mux.listeners={},bP.forEach(function(b){("error"!==b||c.automaticErrorTracking)&&(e.mux.listeners[b]=function(){var c={};if("error"===b){if(!e.error||1===e.error.code)return;c.player_error_code=e.error.code,c.player_error_message=bQ[e.error.code]||e.error.message}a.emit(f,b,c)},e.addEventListener(b,e.mux.listeners[b],!1))}),e.mux.listeners.enterpictureinpicture=function(){a.emit(f,"playbackmodechange",{player_playback_mode:"pip",player_playback_mode_data:"{}"})},e.mux.listeners.leavepictureinpicture=function(){var b=bO()?"fullscreen":"standard";a.emit(f,"playbackmodechange",{player_playback_mode:b,player_playback_mode_data:"{}"})},e.addEventListener("enterpictureinpicture",e.mux.listeners.enterpictureinpicture,!1),e.addEventListener("leavepictureinpicture",e.mux.listeners.leavepictureinpicture,!1),e.mux.fullscreenChangeListener=function(){var b=bO(),c=document.fullscreenElement;if(b&&(c===e||null!=c&&c.contains(e)))a.emit(f,"playbackmodechange",{player_playback_mode:"fullscreen",player_playback_mode_data:"{}"});else if(!b){var d=document.pictureInPictureElement===e;a.emit(f,"playbackmodechange",{player_playback_mode:d?"pip":"standard",player_playback_mode_data:"{}"})}},document.addEventListener("fullscreenchange",e.mux.fullscreenChangeListener,!1)}(b0,a,b)},destroyMonitor:function(a){var b=G(M(a),1)[0];b&&b.mux&&"function"==typeof b.mux.destroy?b.mux.destroy():O.error("A video element monitor for `"+a+"` has not been initialized via `mux.monitor`.")},addHLSJS:function(a,b){var c=L(a);b_[c]?b_[c].addHLSJS(b):O.error("A monitor for `"+c+"` has not been initialized.")},addDashJS:function(a,b){var c=L(a);b_[c]?b_[c].addDashJS(b):O.error("A monitor for `"+c+"` has not been initialized.")},removeHLSJS:function(a){var b=L(a);b_[b]?b_[b].removeHLSJS():O.error("A monitor for `"+b+"` has not been initialized.")},removeDashJS:function(a){var b=L(a);b_[b]?b_[b].removeDashJS():O.error("A monitor for `"+b+"` has not been initialized.")},init:function(a,b){P()&&b&&b.respectDoNotTrack&&O.info("The browser's Do Not Track flag is enabled - Mux beaconing is disabled.");var c=L(a);b_[c]=new bN(b0,c,b)},emit:function(a,b,c){var d=L(a);b_[d]?(b_[d].emit(b,c),"destroy"===b&&delete b_[d]):O.error("A monitor for `"+d+"` has not been initialized.")},updateData:function(a,b){var c=L(a);b_[c]?b_[c].emit("hb",b):O.error("A monitor for `"+c+"` has not been initialized.")},setEmitTranslator:function(a,b){var c=L(a);b_[c]?b_[c].emitTranslator=b:O.error("A monitor for `"+c+"` has not been initialized.")},setStateDataTranslator:function(a,b){var c=L(a);b_[c]?b_[c].stateDataTranslator=b:O.error("A monitor for `"+c+"` has not been initialized.")},setGetPlayheadTime:function(a,b){var c=L(a);b_[c]?b_[c].getPlayheadTime=b:O.error("A monitor for `"+c+"` has not been initialized.")},checkDoNotTrack:P,log:O,utils:b$,events:{PLAYER_READY:"playerready",VIEW_INIT:"viewinit",VIDEO_CHANGE:"videochange",PLAY:"play",PAUSE:"pause",PLAYING:"playing",TIME_UPDATE:"timeupdate",SEEKING:"seeking",SEEKED:"seeked",REBUFFER_START:"rebufferstart",REBUFFER_END:"rebufferend",ERROR:"error",ENDED:"ended",RENDITION_CHANGE:"renditionchange",ORIENTATION_CHANGE:"orientationchange",PLAYBACK_MODE_CHANGE:"playbackmodechange",TEXT_TRACK_CHANGE:"texttrackchange",AUDIO_TRACK_CHANGE:"audiotrackchange",NETWORK_CHANGE:"networkchange",AD_REQUEST:"adrequest",AD_RESPONSE:"adresponse",AD_BREAK_START:"adbreakstart",AD_PLAY:"adplay",AD_PLAYING:"adplaying",AD_PAUSE:"adpause",AD_FIRST_QUARTILE:"adfirstquartile",AD_MID_POINT:"admidpoint",AD_THIRD_QUARTILE:"adthirdquartile",AD_ENDED:"adended",AD_BREAK_END:"adbreakend",AD_ERROR:"aderror",REQUEST_COMPLETED:"requestcompleted",REQUEST_FAILED:"requestfailed",REQUEST_CANCELLED:"requestcanceled",HEARTBEAT:"hb",DESTROY:"destroy"},WINDOW_HIDDEN:!1,WINDOW_UNLOADING:!1};Object.assign(b0,b1),void 0!==H&&"function"==typeof H.addEventListener&&H.addEventListener("pagehide",function(a){a.persisted||(b0.WINDOW_UNLOADING=!0)},!1);var b2=a.i(650471),b3=b2.U,b4="video",b5=a=>a===b4?"playback":a,b6=class a extends Error{constructor(b,c=a.MEDIA_ERR_CUSTOM,d,e){var f;super(b),this.name="MediaError",this.code=c,this.context=e,this.fatal=null!=d?d:c>=a.MEDIA_ERR_NETWORK&&c<=a.MEDIA_ERR_ENCRYPTED,this.message||(this.message=null!=(f=a.defaultMessages[this.code])?f:"")}};b6.MEDIA_ERR_ABORTED=1,b6.MEDIA_ERR_NETWORK=2,b6.MEDIA_ERR_DECODE=3,b6.MEDIA_ERR_SRC_NOT_SUPPORTED=4,b6.MEDIA_ERR_ENCRYPTED=5,b6.MEDIA_ERR_CUSTOM=100,b6.defaultMessages={1:"You aborted the media playback",2:"A network error caused the media download to fail.",3:"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.",4:"An unsupported error occurred. The server or network failed, or your browser does not support this format.",5:"The media is encrypted and there are no keys to decrypt it."};var b7=(a,b)=>null!=b&&a in b,b8={ANY:"any",MUTED:"muted"},b9="on-demand",ca="live",cb="unknown",cc="native",cd={HEADER:"header",QUERY:"query",NONE:"none"},ce=Object.values(cd),cf={M3U8:"application/vnd.apple.mpegurl",MP4:"video/mp4"},cg={HLS:cf.M3U8};Object.keys(cg),[...Object.values(cf)];var ch={code:"en"},ci=(a,b,c,d,e=a)=>{e.addEventListener(b,c,d),a.addEventListener("teardown",()=>{e.removeEventListener(b,c)},{once:!0})},cj=a=>{let b=a.indexOf("?");return b<0?[a]:[a.slice(0,b),a.slice(b)]},ck=a=>{let{type:b}=a;if(b){let a=b.toUpperCase();return b7(a,cg)?cg[a]:b}return cn(a)},cl=a=>"VOD"===a?b9:ca,cm=a=>"EVENT"===a?1/0:"VOD"===a?0/0:0,cn=a=>{let{src:b}=a;if(!b)return"";let c="";try{c=cp(b).pathname}catch{console.error("Invalid url when trying to infer mime type",b)}let d=c.lastIndexOf(".");if(d<0)return cr(a)?cf.M3U8:"";let e=c.slice(d+1).toUpperCase();return b7(e,cf)?cf[e]:""},co=a=>{try{return new URL(a),!1}catch{return!0}},cp=(a,b)=>{var c;if(!co(a))return new URL(a);let d=null==(c=null==window?void 0:window.location)?void 0:c.href,e=null!=b?b:d;return b&&co(b.toString())&&(e=new URL(b,d)),new URL(a,e)},cq="mux.com",cr=({src:a,customDomain:b=cq})=>{let c;try{c=new URL(`${a}`)}catch{return!1}let d="https:"===c.protocol,e=c.hostname===`stream.${b}`.toLowerCase(),f=c.pathname.split("/"),g=2===f.length,h=!(null!=f&&f[1].includes("."));return d&&e&&g&&h},cs=a=>{let b=(null!=a?a:"").split(".")[1];if(b)try{let a=b.replace(/-/g,"+").replace(/_/g,"/"),c=decodeURIComponent(atob(a).split("").map(function(a){return"%"+("00"+a.charCodeAt(0).toString(16)).slice(-2)}).join(""));return JSON.parse(c)}catch{return}};function ct(a,b=!0){var c;return new cu(b&&null!=(c=null==ch?void 0:ch[a])?c:a,b?ch.code:"en")}var cu=class{constructor(a,b=(a=>null!=(a=ch)?a:"en")()){this.message=a,this.locale=b}format(a){return this.message.replace(/\{(\w+)\}/g,(b,c)=>{var d;return null!=(d=a[c])?d:""})}toString(){return this.message}},cv=Object.values(b8),cw=a=>"boolean"==typeof a||"string"==typeof a&&cv.includes(a),cx=(a,b)=>{if(!b)return;let c=a.muted,d=()=>a.muted=c;switch(b){case b8.ANY:a.play().catch(()=>{a.muted=!0,a.play().catch(d)});break;case b8.MUTED:a.muted=!0,a.play().catch(d);break;default:a.play().catch(()=>{})}},cy=a=>a.split("-")[0],cz=({language:a})=>"string"==typeof a?a.toLowerCase():void 0,cA=Number.MAX_SAFE_INTEGER,cB=a=>"time"in a?a.time:a.startTime;function cC(a,b,c,d,e,f){let g=document.createElement("track");return g.kind=b,g.label=c,d&&(g.srclang=d),e&&(g.id=e),f&&(g.default=!0),g.track.mode=["subtitles","captions"].includes(b)?"disabled":"hidden",g.setAttribute("data-removeondestroy",""),a.append(g),g.track}function cD(a,b,c){var d;return null==(d=Array.from(a.querySelectorAll("track")).find(a=>a.track.label===b&&a.track.kind===c))?void 0:d.track}var cE=new WeakMap;async function cF(a,b,c){let d=cD(a,b,c);if(d){let a=cE.get(d);return a&&await a,d}let e=cC(a,c,b);e.mode="hidden";let f=new Promise(a=>setTimeout(a,0));return cE.set(e,f),await f,cE.delete(e),e}function cG(a,b,c,d){"hidden"!==b.mode&&(b.mode="hidden"),[...c].sort((a,b)=>cB(b)-cB(a)).forEach(c=>{var e,f;let g=c.value,h=cB(c);if("endTime"in c&&null!=c.endTime&&Number.isFinite(c.endTime))null==b||b.addCue(new VTTCue(h,c.endTime,"chapters"===d?g:JSON.stringify(null!=g?g:null)));else{let c=Array.prototype.findIndex.call(null==b?void 0:b.cues,a=>a.startTime>=h),i=null==(e=null==b?void 0:b.cues)?void 0:e[c],j=i?i.startTime:Number.isFinite(a.duration)&&a.duration>0?a.duration:cA,k=null==(f=null==b?void 0:b.cues)?void 0:f[c-1];k&&(k.endTime=h),null==b||b.addCue(new VTTCue(h,j,"chapters"===d?g:JSON.stringify(null!=g?g:null)))}}),a.textTracks.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}var cH="cuepoints",cI=Object.freeze({label:cH});async function cJ(a,b,c=cI){return async function(a,b,c,d){let e=await cF(a,c,d);return cG(a,e,b,d),e}(a,b,c.label,"metadata")}var cK=a=>({time:a.startTime,value:JSON.parse(a.text)});function cL(a,b={label:cH}){var c,d;let e=cD(a,b.label,"metadata");if(!(null!=(c=null==e?void 0:e.activeCues)&&c.length))return;if(1===e.activeCues.length)return cK(e.activeCues[0]);let{currentTime:f}=a;return cK(Array.prototype.find.call(null!=(d=e.activeCues)?d:[],({startTime:a,endTime:b})=>a<=f&&b>f)||e.activeCues[0])}var cM="chapters",cN=Object.freeze({label:cM}),cO=(a,b)=>{let{duration:c}=b,d=Number.isFinite(c)&&c>0?Math.min(a.endTime,c):a.endTime>=cA?1/0:a.endTime;return{startTime:a.startTime,endTime:d,value:a.text}},cP=new WeakSet;function cQ(a){var b;Array.from(null!=(b=a.cues)?b:[]).filter(a=>cP.has(a)).forEach(b=>a.removeCue(b))}async function cR(a,b,c=cN){let d=await cF(a,c.label,"chapters");return b.length&&cQ(d),cG(a,d,b,"chapters"),d}function cS(a,b={label:cM}){var c,d;let e=cD(a,b.label,"chapters");if(!(null!=(c=null==e?void 0:e.activeCues)&&c.length))return;if(1===e.activeCues.length)return cO(e.activeCues[0],a);let{currentTime:f}=a;return cO(Array.prototype.find.call(null!=(d=e.activeCues)?d:[],({startTime:a,endTime:b})=>a<=f&&b>f)||e.activeCues[0],a)}var cT=(a,b,c,d,e=!1,f=!(a=>null==(a=globalThis.navigator)?void 0:a.onLine)())=>{var g,h,i;let j,k;if(f){let c=ct("Your device appears to be offline",e),d=b6.MEDIA_ERR_NETWORK,f=new b6(c,d,!1,void 0);return f.errorCategory=b,f.muxCode=2000002,f.data=a,f}let l="status"in a?a.status:a.code,m=Date.now(),n=b6.MEDIA_ERR_NETWORK;if(200===l)return;let o=b5(b),p=(j=b5(b),k=`${j}Token`,null!=(h=c.tokens)&&h[j]?null==(i=c.tokens)?void 0:i[j]:b7(k,c)?c[k]:void 0),q=b===b4?"v":"drm"===b?"d":void 0,[r]=cj(null!=(g=c.playbackId)?g:"");if(!l||!r)return;let s=cs(p);if(p&&!s){let c=new b6(ct("The {tokenNamePrefix}-token provided is invalid or malformed.",e).format({tokenNamePrefix:o}),n,!0,ct("Compact JWT string: {token}",e).format({token:p}));return c.errorCategory=b,c.muxCode=2412202,c.data=a,c}if(l>=500){let a=new b6("",n,null==d||d);return a.errorCategory=b,a.muxCode=2e6,a}if(403===l)if(s){if((({exp:a},b=Date.now())=>!a||1e3*a<b)(s,m)){let c={timeStyle:"medium",dateStyle:"medium"},d=ct("The video’s secured {tokenNamePrefix}-token has expired.",e).format({tokenNamePrefix:o}),f=new Intl.DateTimeFormat("en",c).format(m),g=new b6(d,n,!0,s.exp?ct("Expired at: {expiredDate}. Current time: {currentDate}.",e).format({expiredDate:new Intl.DateTimeFormat("en",c).format(1e3*s.exp),currentDate:f}):ct("The {tokenNamePrefix}-token has no exp value. Current time: {currentDate}.",e).format({tokenNamePrefix:o,currentDate:f}));return g.errorCategory=b,g.muxCode=2403210,g.data=a,g}if((({sub:a},b)=>a!==b)(s,r)){let c=new b6(ct("The video’s playback ID does not match the one encoded in the {tokenNamePrefix}-token.",e).format({tokenNamePrefix:o}),n,!0,ct("Specified playback ID: {playbackId} and the playback ID encoded in the {tokenNamePrefix}-token: {tokenPlaybackId}",e).format({tokenNamePrefix:o,playbackId:r,tokenPlaybackId:s.sub}));return c.errorCategory=b,c.muxCode=2403232,c.data=a,c}if((({aud:a})=>!a)(s)){let c=new b6(ct("The {tokenNamePrefix}-token is formatted with incorrect information.",e).format({tokenNamePrefix:o}),n,!0,ct("The {tokenNamePrefix}-token has no aud value. aud value should be {expectedAud}.",e).format({tokenNamePrefix:o,expectedAud:q}));return c.errorCategory=b,c.muxCode=2403221,c.data=a,c}if((({aud:a},b)=>a!==b)(s,q)){let c=new b6(ct("The {tokenNamePrefix}-token is formatted with incorrect information.",e).format({tokenNamePrefix:o}),n,!0,ct("The {tokenNamePrefix}-token has an incorrect aud value: {aud}. aud value should be {expectedAud}.",e).format({tokenNamePrefix:o,expectedAud:q,aud:s.aud}));return c.errorCategory=b,c.muxCode=2403222,c.data=a,c}}else{let c=new b6(ct("Authorization error trying to access this {category} URL. If this is a signed URL, you might need to provide a {tokenNamePrefix}-token.",e).format({tokenNamePrefix:o,category:b}),n,null==d||d,ct("Specified playback ID: {playbackId}",e).format({playbackId:r}));return c.errorCategory=b,c.muxCode=2403201,c.data=a,c}if(412===l){let f=new b6(ct("This playback-id may belong to a live stream that is not currently active or an asset that is not ready.",e),n,null==d||d,ct("Specified playback ID: {playbackId}",e).format({playbackId:r}));return f.errorCategory=b,f.muxCode=2412e3,f.streamType=c.streamType===ca?"live":c.streamType===b9?"on-demand":"unknown",f.data=a,f}if(404===l){let c=new b6(ct("This URL or playback-id does not exist. You may have used an Asset ID or an ID from a different resource.",e),n,null==d||d,ct("Specified playback ID: {playbackId}",e).format({playbackId:r}));return c.errorCategory=b,c.muxCode=2404e3,c.data=a,c}if(400===l){let c=new b6(ct("The URL or playback-id was invalid. You may have used an invalid value as a playback-id."),n,null==d||d,ct("Specified playback ID: {playbackId}",e).format({playbackId:r}));return c.errorCategory=b,c.muxCode=24e5,c.data=a,c}let t=new b6("",n,null==d||d);return t.errorCategory=b,t.muxCode=2e6,t.data=a,t},cU=b3.DefaultConfig.capLevelController;cU||console.error("MinCapLevelController - hls.js DefaultConfig.capLevelController is unavailable");var cV={"720p":921600,"1080p":2073600,"1440p":4194304,"2160p":8294400},cW=class a extends cU{constructor(a){super(a)}static setMaxAutoResolution(b,c){c?a.maxAutoResolution.set(b,c):a.maxAutoResolution.delete(b)}getMaxAutoResolution(){var b;let c=this.hls;return null!=(b=a.maxAutoResolution.get(c))?b:void 0}get levels(){var a;return null!=(a=this.hls.levels)?a:[]}getValidLevels(a){return this.levels.filter((b,c)=>this.isLevelAllowed(b)&&c<=a)}getMaxLevelCapped(a){let b=this.getValidLevels(a),c=this.getMaxAutoResolution();if(!c)return super.getMaxLevel(a);let d=cV[c.toLowerCase().trim()];if(!d)return super.getMaxLevel(a);let e=b.filter(a=>a.width*a.height<=d),f=e.findIndex(a=>a.width*a.height===d);if(-1!==f){let a=e[f];return b.findIndex(b=>b===a)}if(0===e.length)return 0;let g=e[e.length-1];return b.findIndex(a=>a===g)}getMaxLevel(b){if(void 0!==this.getMaxAutoResolution())return this.getMaxLevelCapped(b);let c=super.getMaxLevel(b),d=this.getValidLevels(b);if(!d[c])return c;let e=Math.min(d[c].width,d[c].height),f=a.minMaxResolution;return e>=f?c:cU.getMaxLevelByMediaSize(d,16/9*f,f)}};cW.minMaxResolution=720,cW.maxAutoResolution=new WeakMap;var cX,cY,cZ,c$,c_,c0,c1,c2,c3,c4,c5=a=>new TextDecoder("utf-16le").decode(a).replace("skd://","").slice(1),c6="fairplay",c7=/([A-Z0-9-]+)="?(.*?)"?(?:,|$)/g,c8=(a,b)=>{var c;let d=(null==a?void 0:a.URI)||(null!=(c=null==a?void 0:a.VALUE)&&c.toLocaleLowerCase().startsWith("http")?a.VALUE:void 0);if(d)try{return cp(d,b).toString()}catch{return}},c9=a=>{let b=new AbortController;return a.addEventListener("teardown",()=>b.abort(),{once:!0}),b.signal},da=async(a,b)=>{try{let c=await fetch(a,{signal:b});if(!c.ok)throw Error(`Failed to fetch ${a}: ${c.status} ${c.statusText}`);let d=await c.json();return b.aborted?void 0:d}catch(a){b.aborted||console.error(a);return}},db=(a,b)=>{var c,d;if(!Array.isArray(null==(c=null==a?void 0:a[0])?void 0:c.metadata))return;let e={};for(let b of a[0].metadata)null!=b&&b.key&&null!=b&&b.value&&(e[b.key]=b.value);(null!=(d=dg.get(b))?d:{}).metadata=e;let f=new CustomEvent("muxmetadata");b.dispatchEvent(f)},dc=async(a,b,c=c9(b))=>{var d,e,f;let g,h=await da(a,c);void 0!==h&&(db(h,b),await async function(a,b,c,d=cN){var e,f;let g=await cF(a,d.label,"chapters");return null!=c&&c.aborted||Array.from(null!=(e=g.cues)?e:[]).some(a=>!cP.has(a))||(cQ(g),cG(a,g,b,"chapters"),Array.from(null!=(f=g.cues)?f:[]).forEach(a=>cP.add(a))),g}(b,function(a,b=[]){return Array.isArray(a)?a.filter(a=>"number"==typeof(null==a?void 0:a["start-time"])).map((a,c,d)=>{var e;let f=a["start-time"],g=null==(e=d[c+1])?void 0:e["start-time"],h="number"==typeof a.duration?f+a.duration:"number"==typeof g?g:void 0;return{startTime:f,...null!=h?{endTime:h}:{},value:function(a,b){var c;let d=(Array.isArray(a)?a:[]).filter(a=>"string"==typeof(null==a?void 0:a.title)&&""!==a.title);if(!d.length)return"";for(let a of b){let b=function(a,b){var c,d;let e=b.toLowerCase(),f=cy(e);return null!=(d=null!=(c=a.find(a=>cz(a)===e))?c:a.find(a=>cz(a)===f))?d:a.find(a=>{let b=cz(a);return void 0!==b&&cy(b)===f})}(d,a);if(b)return b.title}return(null!=(c=d.find(a=>"und"===cz(a)))?c:d[0]).title}(a.titles,b)}}).filter(a=>""!==a.value):[]}(h,(g=null!=(f=null==(d=globalThis.navigator)?void 0:d.languages)?f:[null==(e=globalThis.navigator)?void 0:e.language],[(a=>{let b=a;for(;b;){if(b.hasAttribute("lang"))return b.getAttribute("lang")||void 0;let a=b.getRootNode();b=a instanceof ShadowRoot?a.host:void 0}})(b),...g].filter(a=>!!a))),c))},dd=null!=(c0=null==(c_=null==globalThis?void 0:globalThis.navigator)?void 0:c_.userAgent)?c0:"",de=null!=(c3=null==(c2=null==(c1=null==globalThis?void 0:globalThis.navigator)?void 0:c1.userAgentData)?void 0:c2.platform)?c3:"",df=dd.toLowerCase().includes("android")||["x11","android"].some(a=>de.toLowerCase().includes(a)),dg=new WeakMap,dh="mux.com",di=null==(c4=b3.isSupported)?void 0:c4.call(b3),dj=()=>{if("u">typeof window)return b0.utils.now()},dk=b0.utils.generateUUID,dl=({playbackId:a,customDomain:b=dh,maxResolution:c,minResolution:d,renditionOrder:e,programStartTime:f,programEndTime:g,assetStartTime:h,assetEndTime:i,playbackToken:j,tokens:{playback:k=j}={},extraSourceParams:l={}}={})=>{if(!a)return;let[m,n=""]=cj(a),o=new URL(`https://stream.${b}/${m}.m3u8${n}`);return k||o.searchParams.has("token")?(o.searchParams.forEach((a,b)=>{"token"!=b&&o.searchParams.delete(b)}),k&&o.searchParams.set("token",k)):(c&&o.searchParams.set("max_resolution",c),d&&(o.searchParams.set("min_resolution",d),c&&+c.slice(0,-1)<+d.slice(0,-1)&&console.error("minResolution must be <= maxResolution","minResolution",d,"maxResolution",c)),e&&o.searchParams.set("rendition_order",e),f&&o.searchParams.set("program_start_time",`${f}`),g&&o.searchParams.set("program_end_time",`${g}`),h&&o.searchParams.set("asset_start_time",`${h}`),i&&o.searchParams.set("asset_end_time",`${i}`),Object.entries(l).forEach(([a,b])=>{null!=b&&o.searchParams.set(a,b)})),o.toString()},dm=a=>{if(!a)return;let[b]=a.split("?");return b||void 0},dn=a=>{if(!a||!a.startsWith("https://stream."))return;let[b]=new URL(a).pathname.slice(1).split(/\.m3u8|\//);return b||void 0},dp=a=>{var b;return null==(b=dg.get(a))?void 0:b.error},dq=a=>{var b,c;return null!=(c=null==(b=dg.get(a))?void 0:b.streamType)?c:cb},dr=a=>{var b,c;return null!=(c=null==(b=dg.get(a))?void 0:b.seekable)?c:a.seekable},ds=.034,dt=(a,b,c=ds)=>a>b||((a,b,c=ds)=>Math.abs(a-b)<=c)(a,b,c),du=(a,b)=>{var c,d,e;if(!b||!a.buffered.length)return;if(a.readyState>2)return!1;let f=b.currentLevel>=0?null==(d=null==(c=b.levels)?void 0:c[b.currentLevel])?void 0:d.details:null==(e=b.levels.find(a=>!!a.details))?void 0:e.details;if(!f||f.live)return;let{fragments:g}=f;if(!(null!=g&&g.length))return;if(a.currentTime<a.duration-(f.targetduration+.5))return!1;let h=g[g.length-1];if(a.currentTime<=h.start)return!1;let i=h.start+h.duration/2,j=a.buffered.start(a.buffered.length-1),k=a.buffered.end(a.buffered.length-1);return i>j&&i<k},dv=(a,b)=>a.ended||a.loop?a.ended:!!(b&&du(a,b))||((a,b=ds)=>a.paused&&dt(a.currentTime,a.duration,b))(a),dw=(a,b,c)=>{var d,e,f;dy(b,c,a);let{metadata:g={}}=a,{view_session_id:h=dk()}=g,i=null!=(d=null==a?void 0:a.metadata)&&d.video_id?a.metadata.video_id:dF(a)&&null!=(f=null!=(e=dm(a.playbackId))?e:dn(a.src))?f:a.src;g.view_session_id=h,g.video_id=i,a.metadata=g,a.drmTypeCb=a=>{var c;null==(c=b.mux)||c.emit("hb",{view_drm_type:a})},a.fallbackToWebkitFairplay=async()=>{var c;let d=!b.paused,e=b.currentTime;a.useWebkitFairplay=!0;let f=a.muxDataKeepSession;a.muxDataKeepSession=!0;let g=null==(c=dg.get(b))?void 0:c.coreReference;dw(a,b,g),a.muxDataKeepSession=f,a.useWebkitFairplay=!1,d&&await b.play().then(()=>{b.currentTime=e}).catch(()=>{}),b.currentTime=e},dg.set(b,{retryCount:0});let j=dA(a,b),k=(({preload:a,src:b},c,d)=>{let e=a=>{null!=a&&["","none","metadata","auto"].includes(a)?c.setAttribute("preload",a):c.removeAttribute("preload")};if(!d)return e(a),e;let f=!1,g=!1,h=d.config.maxBufferLength,i=d.config.maxBufferSize,j=a=>{e(a);let b=null!=a?a:c.preload;g||"none"===b||("metadata"===b?(d.config.maxBufferLength=1,d.config.maxBufferSize=1):(d.config.maxBufferLength=h,d.config.maxBufferSize=i),k())},k=()=>{!f&&b&&(f=!0,d.loadSource(b))};return ci(c,"play",()=>{g=!0,d.config.maxBufferLength=h,d.config.maxBufferSize=i,k()},{once:!0}),j(a),j})(a,b,j);null!=a&&a.muxDataKeepSession&&null!=b&&b.mux&&!b.mux.deleted?j&&b.mux.addHLSJS({hlsjs:j,Hls:j?b3:void 0}):dH(a,b,j),dI(a,b,j),async function(a,b=cI){return new Promise(c=>{ci(a,"loadstart",async()=>{let d=await cJ(a,[],b);ci(a,"cuechange",()=>{let b=cL(a);if(b){let c=new CustomEvent("cuepointchange",{composed:!0,bubbles:!0,detail:b});a.dispatchEvent(c)}},{},d),c(d)})})}(b),async function(a,b=cN){return new Promise(c=>{ci(a,"loadstart",async()=>{let d=await cR(a,[],b);ci(a,"cuechange",()=>{let b=cS(a);if(b){let c=new CustomEvent("chapterchange",{composed:!0,bubbles:!0,detail:b});a.dispatchEvent(c)}},{},d),c(d)})})}(b);let l=((a,b,c)=>{let{autoplay:d}=a,e=!1,f=!1,g=cw(d)?d:!!d,h=()=>{e||ci(b,"playing",()=>{e=!0},{once:!0})};if(h(),ci(b,"loadstart",()=>{e=!1,h(),cx(b,g)},{once:!0}),ci(b,"loadstart",()=>{c||(f=a.streamType&&a.streamType!==cb?a.streamType===ca:!Number.isFinite(b.duration)),cx(b,g)},{once:!0}),c&&c.once(b3.Events.LEVEL_LOADED,(b,c)=>{var d;f=a.streamType&&a.streamType!==cb?a.streamType===ca:null!=(d=c.details.live)&&d}),!g){let d=()=>{!f||Number.isFinite(a.startTime)||(null!=c&&c.liveSyncPosition?b.currentTime=c.liveSyncPosition:Number.isFinite(b.seekable.end(0))&&(b.currentTime=b.seekable.end(0)))};c&&ci(b,"play",()=>{"metadata"===b.preload?c.once(b3.Events.LEVEL_UPDATED,d):d()},{once:!0})}return a=>{e||cx(b,g=cw(a)?a:!!a)}})(a,b,j);((a,b,c)=>{let{minPreloadSegments:d}=a;if(null==d||d<=0||!c)return;let e=0,f=!1,g=b.playbackRate||1,h=()=>{0!==b.playbackRate&&(g=b.playbackRate,b.playbackRate=0)};b.playbackRate=0,ci(b,"ratechange",h);let i=(a,{frag:c})=>{f||"main"!==c.type||++e>=d&&(f=!0,b.removeEventListener("ratechange",h),b.playbackRate=g)};c.on(b3.Events.FRAG_BUFFERED,i),b.addEventListener("teardown",()=>{f||(f=!0,c.off(b3.Events.FRAG_BUFFERED,i),b.playbackRate=g)},{once:!0})})(a,b,j),((a,b)=>{let{initialEstimateSegments:c}=a;if(null==c||c<=0||!b)return;let d=0;b.on(b3.Events.FRAG_BUFFERED,(a,{frag:e})=>{"main"===e.type&&++d<c&&b.abrController.resetEstimator(b.config.abrEwmaDefaultEstimate)})})(a,j);let m={engine:j,setAutoplay:l,setPreload:k},n=dg.get(b);return n&&(n.coreReference=m),m},dx=new WeakMap,dy=(a,b,c)=>{let d=null==b?void 0:b.engine;null!=a&&a.mux&&!a.mux.deleted&&(null!=c&&c.muxDataKeepSession?d&&a.mux.removeHLSJS():(a.mux.destroy(),delete a.mux)),d&&(d.detachMedia(),d.destroy()),a&&(a.hasAttribute("src")&&(a.removeAttribute("src"),a.load()),a.removeEventListener("error",dK),a.removeEventListener("error",dM),a.removeEventListener("durationchange",dJ),dg.delete(a),a.dispatchEvent(new Event("teardown")))};function dz(a,b){var c;let d=ck(a);if(d!==cf.M3U8)return!0;let e=!d||null==(c=b.canPlayType(d))||c,{preferPlayback:f}=a,g=di&&("mse"===f||df||!(/^((?!chrome|android).)*safari/i.test(dd)&&b.canPlayType("application/vnd.apple.mpegurl")));return e&&(f===cc||!g)}var dA=(a,b)=>{let{debug:c,streamType:d,startTime:e=-1,metadata:f,preferCmcd:g,_hlsConfig:h={},maxAutoResolution:i,initialBandwidthEstimateKbps:j}=a,k=ck(a)===cf.M3U8,l=dz(a,b);if(k&&!l&&di){let k={backBufferLength:30,renderTextTracksNatively:!1,liveDurationInfinity:!0,capLevelOnFPSDrop:!0,...null!=j?{abrEwmaDefaultEstimate:1e3*j}:{}},l=dB(d),m=dC(a),n=[cd.QUERY,cd.HEADER].includes(g)?{useHeaders:g===cd.HEADER,sessionId:null==f?void 0:f.view_session_id,contentId:null==f?void 0:f.video_id}:void 0,o=dG(a,h),p=new b3({debug:c,startPosition:e,cmcd:n,xhrSetup:(a,b)=>{var c,d;if(g&&g!==cd.QUERY)return;let e=cp(b);if(!e.searchParams.has("CMCD"))return;let f=(null!=(d=null==(c=e.searchParams.get("CMCD"))?void 0:c.split(","))?d:[]).filter(a=>a.startsWith("sid")||a.startsWith("cid")).join(",");e.searchParams.set("CMCD",f),a.open("GET",e)},...k,...o,...l,...m,...h});return o.capLevelController===cW&&void 0!==i&&cW.setMaxAutoResolution(p,i),p.on(b3.Events.MANIFEST_LOADED,async function(a,c){var d;let e=c8(null==(d=c.sessionData)?void 0:d["com.apple.hls.chapters"],c.url);e&&dc(e,b)}),p}},dB=a=>a===ca?{backBufferLength:8}:{},dC=a=>{let{tokens:{drm:b}={},playbackId:c,drmTypeCb:d}=a,e=dm(c);return b&&e?{emeEnabled:!0,drmSystems:{"com.apple.fps":{licenseUrl:dD(a,"fairplay"),serverCertificateUrl:dE(a,"fairplay")},"com.widevine.alpha":{licenseUrl:dD(a,"widevine")},"com.microsoft.playready":{licenseUrl:dD(a,"playready")}},requestMediaKeySystemAccessFunc:(a,b)=>("com.widevine.alpha"===a&&(b=[...b.map(a=>{var b;let c=null==(b=a.videoCapabilities)?void 0:b.map(a=>({...a,robustness:"HW_SECURE_ALL"}));return{...a,videoCapabilities:c}}),...b]),navigator.requestMediaKeySystemAccess(a,b).then(b=>{let c=a.includes("fps")?c6:a.includes("playready")?"playready":a.includes("widevine")?"widevine":void 0;return null==d||d(c),b}))}:{}},dD=({playbackId:a,tokens:{drm:b}={},customDomain:c=dh},d)=>{let e=dm(a);return`https://license.${c.toLocaleLowerCase().endsWith(dh)?c:dh}/license/${d}/${e}?token=${b}`},dE=({playbackId:a,tokens:{drm:b}={},customDomain:c=dh},d)=>{let e=dm(a);return`https://license.${c.toLocaleLowerCase().endsWith(dh)?c:dh}/appcert/${d}/${e}?token=${b}`},dF=({playbackId:a,src:b,customDomain:c})=>{if(a)return!0;if("string"!=typeof b)return!1;let d=new URL(b,null==window?void 0:window.location.href).hostname.toLocaleLowerCase();return d.includes(dh)||!!c&&d.includes(c.toLocaleLowerCase())},dG=(a,b)=>{let c={};return c.capLevelToPlayerSize=a.capRenditionToPlayerSize,null==c.capLevelToPlayerSize?(c.capLevelController=cW,c.capLevelToPlayerSize=!0):c.capLevelController=b2.M,c},dH=(a,b,c)=>{var d;let{envKey:e,disableTracking:f,muxDataSDK:g=b0,muxDataSDKOptions:h={}}=a,i=dF(a),j=dg.get(b);if(j&&(j.muxDataDisableCookies=!!a.disableCookies),!f&&(e||i)){let{playerInitTime:f,playerSoftwareName:i,playerSoftwareVersion:j,beaconCollectionDomain:k,debug:l,disableCookies:m}=a,n={...a.metadata,video_title:(null==(d=null==a?void 0:a.metadata)?void 0:d.video_title)||void 0};g.monitor(b,{debug:l,beaconCollectionDomain:k,hlsjs:c,Hls:c?b3:void 0,automaticErrorTracking:!1,errorTranslator:b=>"string"!=typeof b.player_error_code&&("function"==typeof a.errorTranslator?a.errorTranslator(b):b),disableCookies:m,...h,data:{...e?{env_key:e}:{},player_software_name:i,player_software:i,player_software_version:j,player_init_time:f,...n}})}},dI=(a,b,c)=>{var d,e,f;let g=dz(a,b),{src:h,customDomain:i=dh}=a,j=()=>{b.ended||a.disablePseudoEnded||!dv(b,c)||(du(b,c)?b.currentTime=b.buffered.end(b.buffered.length-1):b.dispatchEvent(new Event("ended")))},k,l,m=()=>{let a=dr(b),c,d;a.length>0&&(c=a.start(0),d=a.end(0)),(l!==d||k!==c)&&b.dispatchEvent(new CustomEvent("seekablechange",{composed:!0})),k=c,l=d};if(ci(b,"durationchange",m),b&&g){let c=ck(a);if("string"==typeof h){if(h.endsWith(".mp4")&&h.includes(i)){let a=dn(h);(async(a,b,c=c9(b))=>{let d=await da(a,c);void 0!==d&&db(d,b)})(new URL(`https://stream.${i}/${a}/metadata.json`).toString(),b)}let f=async()=>{let d=c9(b);return(async(a,b,c=ck({src:a}),d=c9(b))=>{var e,f,g;let{streamType:h,targetLiveWindow:i,liveEdgeStartOffset:j,sessionData:k,playlistUrl:l}=await (async(a,b,c)=>{if(b===cf.MP4)return{streamType:b9,targetLiveWindow:0/0,liveEdgeStartOffset:void 0,sessionData:void 0,playlistUrl:void 0};if(b===cf.M3U8){let b=await fetch(a,{signal:c});if(!b.ok)return Promise.reject(b);let d=await b.text(),e=b.url||a,f=await ((a,b,c)=>{let d,e=a.split(`
`).find((a,b,c)=>b>0&&c[b-1].startsWith("#EXT-X-STREAM-INF"));if(!e)return Promise.reject(Error("No media playlist URL found in multivariant playlist"));if(co(e)&&!b)return Promise.reject(Error("masterPlaylistUrl is required to resolve relative media playlist URL"));try{d=cp(e,b)}catch(a){return Promise.reject(a)}return fetch(d,{signal:c}).then(a=>200!==a.status?Promise.reject(a):a.text())})(d,e,c);return{...(a=>{let b=a.split(`
`).filter(a=>a.startsWith("#EXT-X-SESSION-DATA"));if(!b.length)return{};let c={};for(let a of b){let b=Object.fromEntries([...a.matchAll(c7)].map(([,a,b])=>[a,b])),d=b["DATA-ID"];d&&(c[d]={...b})}return{sessionData:c}})(d),...(a=>{var b,c,d;let e=a.split(`
`),f=null==(c=(null!=(b=e.find(a=>a.startsWith("#EXT-X-PLAYLIST-TYPE")))?b:"").split(":")[1])?void 0:c.trim(),g=cl(f),h=cm(f),i;if(g===ca){let a=e.find(a=>a.startsWith("#EXT-X-PART-INF"));if(a)i=2*a.split(":")[1].split("=")[1];else{let a=e.find(a=>a.startsWith("#EXT-X-TARGETDURATION")),b=null==(d=null==a?void 0:a.split(":"))?void 0:d[1];i=(null!=b?b:6)*3}}return{streamType:g,targetLiveWindow:h,liveEdgeStartOffset:i}})(f),playlistUrl:e}}return console.error(`Media type ${b} is an unrecognized or unsupported type for src ${a}.`),{streamType:void 0,targetLiveWindow:void 0,liveEdgeStartOffset:void 0,sessionData:void 0,playlistUrl:void 0}})(a,c,d);if(d.aborted)return;let m=c8(null==k?void 0:k["com.apple.hls.chapters"],null!=l?l:a);m&&dc(m,b,d),(null!=(e=dg.get(b))?e:{}).liveEdgeStartOffset=j,(null!=(f=dg.get(b))?f:{}).targetLiveWindow=i,b.dispatchEvent(new CustomEvent("targetlivewindowchange",{composed:!0,bubbles:!0})),(null!=(g=dg.get(b))?g:{}).streamType=h,b.dispatchEvent(new CustomEvent("streamtypechange",{composed:!0,bubbles:!0}))})(h,b,c,d).then(()=>{d.aborted||(()=>{if(dq(b)!==ca||Number.isFinite(b.duration))return;let a=setInterval(m,1e3);b.addEventListener("teardown",()=>{clearInterval(a)},{once:!0}),ci(b,"durationchange",()=>{Number.isFinite(b.duration)&&clearInterval(a)})})()}).catch(c=>{if(c instanceof Response){let d=cT(c,b4,a);if(d)return void dL(b,d)}})};if("none"===b.preload){let a=()=>{f(),b.removeEventListener("loadedmetadata",c)},c=()=>{f(),b.removeEventListener("play",a)};ci(b,"play",a,{once:!0}),ci(b,"loadedmetadata",c,{once:!0})}else f();null!=(d=a.tokens)&&d.drm?((a,b)=>{let c={mediaEl:b,getAppCertificate:()=>(async a=>{let b=await fetch(a);return 200!==b.status?Promise.reject(b):await b.arrayBuffer()})(dE(a,"fairplay")).catch(b=>{if(b instanceof Response){let c=cT(b,"drm",a);return console.error("mediaError",null==c?void 0:c.message,null==c?void 0:c.context),c?Promise.reject(c):Promise.reject(Error("Unexpected error in app cert request"))}return Promise.reject(b)}),getLicenseKey:b=>(async(a,b)=>{let c=await fetch(b,{method:"POST",headers:{"Content-type":"application/octet-stream"},body:a});return 200!==c.status?Promise.reject(c):new Uint8Array(await c.arrayBuffer())})(b,dD(a,"fairplay")).catch(b=>{if(b instanceof Response){let c=cT(b,"drm",a);return console.error("mediaError",null==c?void 0:c.message,null==c?void 0:c.context),c?Promise.reject(c):Promise.reject(Error("Unexpected error in license key request"))}return Promise.reject(b)}),saveAndDispatchError:dL,drmTypeCb:()=>{var b;null==(b=a.drmTypeCb)||b.call(a,c6)}};if(a.useWebkitFairplay)(({mediaEl:a,getAppCertificate:b,getLicenseKey:c,saveAndDispatchError:d,drmTypeCb:e})=>{if(!window.WebKitMediaKeys||!("onwebkitneedkey"in a)){console.error("No WebKitMediaKeys. FairPlay may not be supported");let b=new b6(ct("Cannot play DRM-protected content with current security configuration on this browser. Try playing in another browser."),b6.MEDIA_ERR_ENCRYPTED,!0);return b.errorCategory="drm",b.muxCode=5000005,d(a,b),()=>{}}let f=b(),g=null,h=b=>{(async()=>{try{var c,e;let d,g,h,k,l,m,n,o;a.webkitKeys||i();let p=await f;if(null===b.initData||null==p)return;let q=(c=b.initData,e=p,d=function(a){let b=new ArrayBuffer(2*a.length),c=new DataView(b);for(let b=0;b<a.length;b++)c.setUint16(2*b,a.charCodeAt(b),!0);return b}(c5(c)),g=new Uint8Array(c),h=new Uint8Array(d),k=new Uint8Array(e),l=new Uint8Array(g.byteLength+4+k.byteLength+4+h.byteLength),m=0,n=a=>{l.set(a,m),m+=a.byteLength},o=a=>{let b=new DataView(l.buffer),c=a.byteLength;b.setUint32(m,c,!0),m+=4,n(a)},n(g),o(h),o(k),l);j(q)}catch(b){console.error("Could not start encrypted playback due to exception",b),d(a,b)}})()},i=()=>{try{let b=new WebKitMediaKeys("com.apple.fps.1_0");a.webkitSetMediaKeys(b),e()}catch{let a=new b6("Cannot play DRM-protected content with current security configuration on this browser. Try playing in another browser.",b6.MEDIA_ERR_ENCRYPTED,!0);throw a.errorCategory="drm",a.muxCode=5000001,a}},j=b=>{let e=a.webkitKeys.createSession("application/vnd.apple.mpegurl",b),f=async b=>{try{let a=b.message,d=await c(a);e.update(d)}catch(b){console.error("Error on FairPlay session message",b),d(a,b)}},h=b=>{let c=b.target.error;if(!c)return;console.error(`Internal Webkit Key Session Error - sysCode: ${c.systemCode} code: ${c.code}`);let e=new b6(ct("The DRM Content Decryption Module system had an internal failure. Try reloading the page, updating your browser, or playing in another browser."),b6.MEDIA_ERR_ENCRYPTED,!0);e.errorCategory="drm",e.muxCode=5000005,d(a,e)},i=()=>{e.removeEventListener("webkitkeymessage",f),e.removeEventListener("webkitkeyerror",h),a.removeEventListener("teardown",i),"webkitCurrentPlaybackTargetIsWireless"in a&&a.removeEventListener("webkitcurrentplaybacktargetiswirelesschanged",i),g=null;try{e.close()}catch{}};"webkitCurrentPlaybackTargetIsWireless"in a&&a.addEventListener("webkitcurrentplaybacktargetiswirelesschanged",i,{once:!0}),e.addEventListener("webkitkeymessage",f),e.addEventListener("webkitkeyerror",h),a.addEventListener("teardown",i),g=i},k=()=>{a.removeEventListener("webkitneedkey",h),a.removeEventListener("teardown",k),null==g||g();try{a.webkitSetMediaKeys(null)}catch{}};return a.addEventListener("webkitneedkey",h),a.addEventListener("teardown",k,{once:!0})})(c);else{let b=(({mediaEl:a,getAppCertificate:b,getLicenseKey:c,saveAndDispatchError:d,drmTypeCb:e,fallbackToWebkitFairplay:f})=>{let g=null,h=async b=>{try{let c=b.initDataType;if("skd"!==c)return void console.error(`Received unexpected initialization data type "${c}"`);a.mediaKeys||await i(c);let d=b.initData;if(null==d)return void console.error(`Could not start encrypted playback due to missing initData in ${b.type} event`);await j(c,d)}catch(b){d(a,b);return}},i=async c=>{let f=await navigator.requestMediaKeySystemAccess("com.apple.fps",[{initDataTypes:[c],videoCapabilities:[{contentType:"application/vnd.apple.mpegurl",robustness:""}],distinctiveIdentifier:"not-allowed",persistentState:"not-allowed",sessionTypes:["temporary"]}]).then(a=>(e(),a)).catch(()=>{let b=new b6(ct("Cannot play DRM-protected content with current security configuration on this browser. Try playing in another browser."),b6.MEDIA_ERR_ENCRYPTED,!0);b.errorCategory="drm",b.muxCode=5000001,d(a,b)});if(!f)return;let g=await f.createMediaKeys();try{let a=await b();await g.setServerCertificate(a).catch(()=>{let a=ct("Your server certificate failed when attempting to set it. This may be an issue with a no longer valid certificate."),b=new b6(a,b6.MEDIA_ERR_ENCRYPTED,!0);return b.errorCategory="drm",b.muxCode=5000004,Promise.reject(b)})}catch(b){d(a,b);return}await a.setMediaKeys(g)},j=async(b,e)=>{let h=a.mediaKeys.createSession(),i=async b=>{let e=b.message,f=await c(e);try{await h.update(f)}catch{let b=new b6(ct("Failed to update DRM license. This may be an issue with the player or your protected content."),b6.MEDIA_ERR_ENCRYPTED,!0);b.errorCategory="drm",b.muxCode=5000003,d(a,b)}},j=()=>{h.keyStatuses.forEach(b=>{let c;"internal-error"===b?((c=new b6(ct("The DRM Content Decryption Module system had an internal failure. Try reloading the page, updating your browser, or playing in another browser."),b6.MEDIA_ERR_ENCRYPTED,!0)).errorCategory="drm",c.muxCode=5000005):("output-restricted"===b||"output-downscaled"===b)&&((c=new b6(ct("DRM playback is being attempted in an environment that is not sufficiently secure. User may see black screen."),b6.MEDIA_ERR_ENCRYPTED,!1)).errorCategory="drm",c.muxCode=5000006),c&&d(a,c)})};h.addEventListener("keystatuseschange",j),h.addEventListener("message",i);let k=async()=>{h.removeEventListener("keystatuseschange",j),h.removeEventListener("message",i),"webkitCurrentPlaybackTargetIsWireless"in a&&a.removeEventListener("webkitcurrentplaybacktargetiswirelesschanged",k),a.removeEventListener("teardown",k),await h.close().catch(a=>{console.warn("There was an error when closing EME session",a)}),g=null};"webkitCurrentPlaybackTargetIsWireless"in a&&a.addEventListener("webkitcurrentplaybacktargetiswirelesschanged",k,{once:!0}),a.addEventListener("teardown",k,{once:!0}),g=k,await h.generateRequest(b,e).catch(async b=>{if("NotSupportedError"===b.name&&"webkitCurrentPlaybackTargetIsWireless"in a&&a.webkitCurrentPlaybackTargetIsWireless)console.warn("Failed to generate a DRM license request. Attempting to fallback to Webkit DRM"),null==f||f();else{let a=new b6(ct("Failed to generate a DRM license request. This may be an issue with the player or your protected content."),b6.MEDIA_ERR_ENCRYPTED,!0);return a.errorCategory="drm",a.muxCode=5000002,console.error("Failed to generate license request",b),Promise.reject(a)}})},k=async()=>{a.removeEventListener("encrypted",h),a.removeEventListener("teardown",k),g&&await g(),await a.setMediaKeys(null).catch(()=>{})};return a.addEventListener("encrypted",h),a.addEventListener("teardown",k,{once:!0}),k})({fallbackToWebkitFairplay:async()=>{var c;await b(),null==(c=a.fallbackToWebkitFairplay)||c.call(a)},...c})}})(a,b):ci(b,"encrypted",()=>{let a=new b6(ct("Attempting to play DRM-protected content without providing a DRM token."),b6.MEDIA_ERR_ENCRYPTED,!0);a.errorCategory="drm",a.muxCode=5000002,dL(b,a)},{once:!0}),b.setAttribute("src",h),a.startTime&&((null!=(e=dg.get(b))?e:{}).startTime=a.startTime,b.addEventListener("durationchange",dJ,{once:!0}))}else b.removeAttribute("src");b.addEventListener("error",dK),b.addEventListener("error",dM),b.addEventListener("emptied",()=>{b.querySelectorAll("track[data-removeondestroy]").forEach(a=>{a.remove()})},{once:!0}),ci(b,"pause",j),ci(b,"seeked",j),ci(b,"play",()=>{b.ended||dt(b.currentTime,b.duration)&&(b.currentTime=b.seekable.length?b.seekable.start(0):0)})}else if(c&&h){let d,e;c.once(b3.Events.LEVEL_LOADED,(a,d)=>{((a,b,c)=>{var d,e,f,g,h,i,j,k,l;let m,n,o,p,q,{streamType:r,targetLiveWindow:s,liveEdgeStartOffset:t,lowLatency:u}=(n=cl(m=a.type),o=cm(m),q=!!(null!=(l=a.partList)&&l.length),n===ca&&(p=q?2*a.partTarget:3*a.targetduration),{streamType:n,targetLiveWindow:o,liveEdgeStartOffset:p,lowLatency:q});if(r===ca){u?(c.config.backBufferLength=null!=(d=c.userConfig.backBufferLength)?d:4,c.config.maxFragLookUpTolerance=null!=(e=c.userConfig.maxFragLookUpTolerance)?e:.001,c.config.abrBandWidthUpFactor=null!=(f=c.userConfig.abrBandWidthUpFactor)?f:c.config.abrBandWidthFactor):c.config.backBufferLength=null!=(g=c.userConfig.backBufferLength)?g:8;let a=Object.freeze({get length(){return b.seekable.length},start:a=>b.seekable.start(a),end(a){var d;return a>this.length||a<0||Number.isFinite(b.duration)?b.seekable.end(a):null!=(d=c.liveSyncPosition)?d:b.seekable.end(a)}});(null!=(h=dg.get(b))?h:{}).seekable=a}(null!=(i=dg.get(b))?i:{}).liveEdgeStartOffset=t,(null!=(j=dg.get(b))?j:{}).targetLiveWindow=s,b.dispatchEvent(new CustomEvent("targetlivewindowchange",{composed:!0,bubbles:!0})),(null!=(k=dg.get(b))?k:{}).streamType=r,b.dispatchEvent(new CustomEvent("streamtypechange",{composed:!0,bubbles:!0}))})(d.details,b,c),m(),dq(b)!==ca||Number.isFinite(b.duration)||(c.on(b3.Events.LEVEL_UPDATED,m),ci(b,"durationchange",()=>{Number.isFinite(b.duration)&&c.off(b3.Events.LEVELS_UPDATED,m)}))});let g=null!=(f=a.maxReconnectRetries)?f:0,i=g>0?(({hls:a,mediaEl:b,src:c,muxMediaState:d,saveAndDispatchError:e,maxRetries:f})=>{var g;let h,i=0,j=!1,k=!1,l=!1,m=()=>{null!=h&&(clearTimeout(h),h=void 0)},n=a=>(null==a?void 0:a.muxCode)===2000003,o=()=>{!l&&c?a.loadSource(c):a.startLoad(b.currentTime)},p=()=>{let a=d.get(b);!(null!=a&&a.networkError)||k||!b.paused&&b.readyState<HTMLMediaElement.HAVE_FUTURE_DATA&&((()=>{let a=d.get(b);if(n(null==a?void 0:a.error))return;let c=new b6(ct("Attempting to reconnect..."),b6.MEDIA_ERR_NETWORK,!1);c.errorCategory=b4,c.muxCode=2000003,a&&(a.error=c),b.dispatchEvent(new CustomEvent("error",{detail:c}))})(),(()=>{if(null==h&&!j){if(i>=f){let a;return j=!1,k=!0,m(),(a=new b6(ct("Network error, try reloading."),b6.MEDIA_ERR_NETWORK,!0)).errorCategory=b4,a.reload=!0,e(b,a)}j=!0,h=setTimeout(()=>{h=void 0,i+=1,o()},Math.min(1e3*2**i,3e4))}})())},q=()=>{let a=d.get(b);null!=a&&a.networkError&&(i=0,k=!1,m(),j=!0,o())};return null==(g=globalThis.addEventListener)||g.call(globalThis,"online",q),a.on(b3.Events.FRAG_BUFFERED,()=>{let a=d.get(b);a&&(a.networkError||n(a.error))&&(a.networkError=!1,j=!1,i=0,k=!1,m(),a.error&&(a.error=null,b.dispatchEvent(new Event("emptied"))))}),ci(b,"playing",()=>{let a=d.get(b);null!=a&&a.networkError&&(j=!1,i=0,k=!1,m(),a.error&&(a.error=null))}),ci(b,"waiting",p),b.addEventListener("teardown",()=>{var a;null==(a=globalThis.removeEventListener)||a.call(globalThis,"online",q),m()},{once:!0}),{handleHlsError:(a,c)=>{var e,f;let g;if(a.type!==b3.ErrorTypes.NETWORK_ERROR)return!1;let h=null!=(f=null==(e=a.response)?void 0:e.code)?f:0;return(2000002===c.muxCode||0===h||h>=500)&&!!a.fatal&&((g=d.get(b))&&(g.networkError=!0),j=!1,p(),!0)},onManifestLoaded:()=>{l=!0,j=!1,m()}}})({hls:c,mediaEl:b,src:h,muxMediaState:dg,saveAndDispatchError:dL,maxRetries:g}):void 0;c.on(b3.Events.ERROR,(d,e)=>{var f,g;let h=d_(e,a);if(2412e3===h.muxCode){let a=null!=(f=dg.get(b))?f:{},d=null!=(g=a.retryCount)?g:0;if(d<6){let f=0===d?5e3:6e4,g=new b6(`Retrying in ${f/1e3} seconds...`,h.code,h.fatal);Object.assign(g,h),dL(b,g);let i=setTimeout(()=>{a.retryCount=d+1,"manifestLoadError"===e.details&&e.url&&c.loadSource(e.url)},f);b.addEventListener("teardown",()=>clearTimeout(i),{once:!0});return}{a.retryCount=0;let c=new b6("Network error, try reloading.",h.code,h.fatal);Object.assign(c,h),c.reload=!0,dL(b,c);return}}null!=i&&i.handleHlsError(e,h)||dL(b,h)}),c.on(b3.Events.MANIFEST_LOADED,()=>{null==i||i.onManifestLoaded();let a=dg.get(b);null!=a&&a.networkError||a&&a.error&&(a.error=null,a.retryCount=0,b.dispatchEvent(new Event("emptied")),b.dispatchEvent(new Event("loadstart")))}),b.addEventListener("error",dM),ci(b,"waiting",j),function(a,b){var c;if(!("videoTracks"in a))return;let d=new WeakMap;b.on(b3.Events.MANIFEST_PARSED,function(b,c){h();let e=a.addVideoTrack("main");for(let[a,b]of(e.selected=!0,c.levels.entries())){let c=e.addRendition(b.url[0],b.width,b.height,b.videoCodec,b.bitrate);d.set(b,`${a}`),c.id=`${a}`}}),b.on(b3.Events.AUDIO_TRACKS_UPDATED,function(b,c){for(let b of(g(),c.audioTracks)){let c=b.default?"main":"alternative",d=a.addAudioTrack(c,b.name,b.lang);d.id=`${b.id}`,b.default&&(d.enabled=!0)}});let e=()=>{var c;let d=+(null==(c=[...a.audioTracks].find(a=>a.enabled))?void 0:c.id),e=b.audioTracks.map(a=>a.id);d!=b.audioTrack&&e.includes(d)&&(b.audioTrack=d)};a.audioTracks.addEventListener("change",e),b.on(b3.Events.LEVELS_UPDATED,function(b,c){var e;let f=a.videoTracks[null!=(e=a.videoTracks.selectedIndex)?e:0];if(!f)return;let g=c.levels.map(a=>d.get(a));for(let b of a.videoRenditions)b.id&&!g.includes(b.id)&&f.removeRendition(b)});let f=a=>{let c=a.target.selectedIndex;c!=b.nextLevel&&(b.nextLevel=c)};null==(c=a.videoRenditions)||c.addEventListener("change",f);let g=()=>{for(let b of a.audioTracks)a.removeAudioTrack(b)},h=()=>{(()=>{for(let b of a.videoTracks)a.removeVideoTrack(b)})(),g()};b.once(b3.Events.DESTROYING,()=>{var b,c;h(),null==(b=a.audioTracks)||b.removeEventListener("change",e),null==(c=a.videoRenditions)||c.removeEventListener("change",f)})}(a,c),c.on(b3.Events.NON_NATIVE_TEXT_TRACKS_FOUND,(a,{tracks:d})=>{d.forEach(a=>{var d,e;let f=null!=(d=a.subtitleTrack)?d:a.closedCaptions,g=c.subtitleTracks.findIndex(({lang:b,name:c,type:d})=>b==(null==f?void 0:f.lang)&&c===a.label&&d.toLowerCase()===a.kind),h=(null!=(e=a._id)?e:a.default)?"default":`${a.kind}${g}`;cC(b,a.kind,a.label,null==f?void 0:f.lang,h,a.default)})}),d=()=>{if(!c.subtitleTracks.length)return;let a=Array.from(b.textTracks).find(a=>a.id&&"showing"===a.mode&&["subtitles","captions"].includes(a.kind));if(!a)return;let d=c.subtitleTracks[c.subtitleTrack],e=d?d.default?"default":`${c.subtitleTracks[c.subtitleTrack].type.toLowerCase()}${c.subtitleTrack}`:void 0;if(c.subtitleTrack<0||(null==a?void 0:a.id)!==e){let b=c.subtitleTracks.findIndex(({lang:b,name:c,type:d,default:e})=>"default"===a.id&&e||b==a.language&&c===a.label&&d.toLowerCase()===a.kind);c.subtitleTrack=b}(null==a?void 0:a.id)===e&&a.cues&&Array.from(a.cues).forEach(b=>{a.addCue(b)})},b.textTracks.addEventListener("change",d),c.on(b3.Events.CUES_PARSED,(a,{track:c,cues:d})=>{let e=b.textTracks.getTrackById(c);if(!e)return;let f="disabled"===e.mode;f&&(e.mode="hidden"),d.forEach(a=>{var b;null!=(b=e.cues)&&b.getCueById(a.id)||e.addCue(a)}),f&&(e.mode="disabled")}),c.once(b3.Events.DESTROYING,()=>{b.textTracks.removeEventListener("change",d),b.querySelectorAll("track[data-removeondestroy]").forEach(a=>{a.remove()})}),e=()=>{Array.from(b.textTracks).forEach(a=>{var c;if(!["subtitles","caption"].includes(a.kind)&&("thumbnails"===a.label||"chapters"===a.kind)){if(!(null!=(c=a.cues)&&c.length)){let c="track";a.kind&&(c+=`[kind="${a.kind}"]`),a.label&&(c+=`[label="${a.label}"]`);let d=b.querySelector(c),e=null==d?void 0:d.getAttribute("src");d&&e&&(d.removeAttribute("src"),setTimeout(()=>{d.setAttribute("src",e)},0))}"hidden"!==a.mode&&(a.mode="hidden")}})},c.once(b3.Events.MANIFEST_LOADED,e),c.once(b3.Events.MEDIA_ATTACHED,e),c.attachMedia(b)}else console.error("It looks like the video you're trying to play will not work on this system! If possible, try upgrading to the newest versions of your browser or software.")};function dJ(a){var b;let c=a.target,d=null==(b=dg.get(c))?void 0:b.startTime;if(d&&function(a,b,c){b&&c>b&&(c=b);for(let b=0;b<a.length;b++)if(a.start(b)<=c&&a.end(b)>=c)return!0;return!1}(c.seekable,c.duration,d)){let a="auto"===c.preload;a&&(c.preload="none"),c.currentTime=d,a&&(c.preload="auto")}}async function dK(a){if(!a.isTrusted)return;a.stopImmediatePropagation();let b=a.target;if(!(null!=b&&b.error))return;let{message:c,code:d}=b.error,e=new b6(c,d);if(b.src&&d===b6.MEDIA_ERR_SRC_NOT_SUPPORTED&&b.readyState===HTMLMediaElement.HAVE_NOTHING)return void setTimeout(()=>{var a;let c=null!=(a=dp(b))?a:b.error;(null==c?void 0:c.code)===b6.MEDIA_ERR_SRC_NOT_SUPPORTED&&dL(b,e)},500);if(b.src&&(d!==b6.MEDIA_ERR_DECODE||void 0!==d))try{let{status:a}=await fetch(b.src);e.data={response:{code:a}}}catch{}dL(b,e)}function dL(a,b){var c;b.fatal&&((null!=(c=dg.get(a))?c:{}).error=b,a.dispatchEvent(new CustomEvent("error",{detail:b})))}function dM(a){var b,c;if(!(a instanceof CustomEvent)||!(a.detail instanceof b6))return;let d=a.target,e=a.detail;e&&e.fatal&&((null!=(b=dg.get(d))?b:{}).error=e,null==(c=d.mux)||c.emit("error",{player_error_code:e.code,player_error_message:e.message,player_error_context:e.context}))}var dN,dO,dP,dQ,dR,dS,dT,dU,dV,dW,dX,dY,dZ,d$,d_=(a,b)=>{var c,d,e;a.fatal?console.error("getErrorFromHlsErrorData()",a):b.debug&&console.warn("getErrorFromHlsErrorData() (non-fatal)",a);let f={[b3.ErrorTypes.NETWORK_ERROR]:b6.MEDIA_ERR_NETWORK,[b3.ErrorTypes.MEDIA_ERROR]:b6.MEDIA_ERR_DECODE,[b3.ErrorTypes.KEY_SYSTEM_ERROR]:b6.MEDIA_ERR_ENCRYPTED},g,h=[b3.ErrorDetails.KEY_SYSTEM_LICENSE_REQUEST_FAILED,b3.ErrorDetails.KEY_SYSTEM_SERVER_CERTIFICATE_REQUEST_FAILED].includes(a.details)?b6.MEDIA_ERR_NETWORK:f[a.type];if(h===b6.MEDIA_ERR_NETWORK&&a.response){let e=null!=(c=a.type===b3.ErrorTypes.KEY_SYSTEM_ERROR?"drm":a.type===b3.ErrorTypes.NETWORK_ERROR?b4:void 0)?c:b4;g=null!=(d=cT(a.response,e,b,a.fatal))?d:new b6("",h,a.fatal)}else h===b6.MEDIA_ERR_ENCRYPTED?a.details===b3.ErrorDetails.KEY_SYSTEM_NO_CONFIGURED_LICENSE?((g=new b6(ct("Attempting to play DRM-protected content without providing a DRM token."),b6.MEDIA_ERR_ENCRYPTED,a.fatal)).errorCategory="drm",g.muxCode=5000002):a.details===b3.ErrorDetails.KEY_SYSTEM_NO_ACCESS?((g=new b6(ct("Cannot play DRM-protected content with current security configuration on this browser. Try playing in another browser."),b6.MEDIA_ERR_ENCRYPTED,a.fatal)).errorCategory="drm",g.muxCode=5000001):a.details===b3.ErrorDetails.KEY_SYSTEM_NO_SESSION?((g=new b6(ct("Failed to generate a DRM license request. This may be an issue with the player or your protected content."),b6.MEDIA_ERR_ENCRYPTED,!0)).errorCategory="drm",g.muxCode=5000002):a.details===b3.ErrorDetails.KEY_SYSTEM_SESSION_UPDATE_FAILED?((g=new b6(ct("Failed to update DRM license. This may be an issue with the player or your protected content."),b6.MEDIA_ERR_ENCRYPTED,a.fatal)).errorCategory="drm",g.muxCode=5000003):a.details===b3.ErrorDetails.KEY_SYSTEM_SERVER_CERTIFICATE_UPDATE_FAILED?((g=new b6(ct("Your server certificate failed when attempting to set it. This may be an issue with a no longer valid certificate."),b6.MEDIA_ERR_ENCRYPTED,a.fatal)).errorCategory="drm",g.muxCode=5000004):a.details===b3.ErrorDetails.KEY_SYSTEM_STATUS_INTERNAL_ERROR?((g=new b6(ct("The DRM Content Decryption Module system had an internal failure. Try reloading the page, updating your browser, or playing in another browser."),b6.MEDIA_ERR_ENCRYPTED,a.fatal)).errorCategory="drm",g.muxCode=5000005):a.details===b3.ErrorDetails.KEY_SYSTEM_STATUS_OUTPUT_RESTRICTED?((g=new b6(ct("DRM playback is being attempted in an environment that is not sufficiently secure. User may see black screen."),b6.MEDIA_ERR_ENCRYPTED,!1)).errorCategory="drm",g.muxCode=5000006):((g=new b6(a.error.message,b6.MEDIA_ERR_ENCRYPTED,a.fatal)).errorCategory="drm",g.muxCode=5e6):g=new b6("",h,a.fatal);return g.context||(g.context=`${a.url?`url: ${a.url}
`:""}${a.response&&(a.response.code||a.response.text)?`response: ${a.response.code}, ${a.response.text}
`:""}${a.reason?`failure reason: ${a.reason}
`:""}${a.level?`level: ${a.level}
`:""}${a.parent?`parent stream controller: ${a.parent}
`:""}${a.buffer?`buffer length: ${a.buffer}
`:""}${a.error?`error: ${a.error}
`:""}${a.event?`event: ${a.event}
`:""}${a.err?`error message: ${null==(e=a.err)?void 0:e.message}
`:""}`),g.data=a,g},d0=a.i(502709),d1=a=>{throw TypeError(a)},d2=(a,b,c)=>b.has(a)||d1("Cannot "+c),d3=(a,b,c)=>(d2(a,b,"read from private field"),c?c.call(a):b.get(a)),d4=(a,b,c)=>b.has(a)?d1("Cannot add the same private member more than once"):b instanceof WeakSet?b.add(a):b.set(a,c),d5=(a,b,c,d)=>(d2(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),d6=(a,b,c)=>(d2(a,b,"access private method"),c),d7=(()=>{try{return"0.31.6"}catch{}return"UNKNOWN"})(),d8=`
<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" part="logo" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2" viewBox="0 0 1600 500"><g fill="#fff"><path d="M994.287 93.486c-17.121 0-31-13.879-31-31 0-17.121 13.879-31 31-31 17.121 0 31 13.879 31 31 0 17.121-13.879 31-31 31m0-93.486c-34.509 0-62.484 27.976-62.484 62.486v187.511c0 68.943-56.09 125.033-125.032 125.033s-125.03-56.09-125.03-125.033V62.486C681.741 27.976 653.765 0 619.256 0s-62.484 27.976-62.484 62.486v187.511C556.772 387.85 668.921 500 806.771 500c137.851 0 250.001-112.15 250.001-250.003V62.486c0-34.51-27.976-62.486-62.485-62.486M1537.51 468.511c-17.121 0-31-13.879-31-31 0-17.121 13.879-31 31-31 17.121 0 31 13.879 31 31 0 17.121-13.879 31-31 31m-275.883-218.509-143.33 143.329c-24.402 24.402-24.402 63.966 0 88.368 24.402 24.402 63.967 24.402 88.369 0l143.33-143.329 143.328 143.329c24.402 24.4 63.967 24.402 88.369 0 24.403-24.402 24.403-63.966.001-88.368l-143.33-143.329.001-.004 143.329-143.329c24.402-24.402 24.402-63.965 0-88.367s-63.967-24.402-88.369 0L1349.996 161.63 1206.667 18.302c-24.402-24.401-63.967-24.402-88.369 0s-24.402 63.965 0 88.367l143.329 143.329v.004ZM437.511 468.521c-17.121 0-31-13.879-31-31 0-17.121 13.879-31 31-31 17.121 0 31 13.879 31 31 0 17.121-13.879 31-31 31M461.426 4.759C438.078-4.913 411.2.432 393.33 18.303L249.999 161.632 106.669 18.303C88.798.432 61.922-4.913 38.573 4.759 15.224 14.43-.001 37.214-.001 62.488v375.026c0 34.51 27.977 62.486 62.487 62.486 34.51 0 62.486-27.976 62.486-62.486V213.341l80.843 80.844c24.404 24.402 63.965 24.402 88.369 0l80.843-80.844v224.173c0 34.51 27.976 62.486 62.486 62.486s62.486-27.976 62.486-62.486V62.488c0-25.274-15.224-48.058-38.573-57.729" style="fill-rule:nonzero"/></g></svg>`,d9={BEACON_COLLECTION_DOMAIN:"beacon-collection-domain",CUSTOM_DOMAIN:"custom-domain",DEBUG:"debug",DISABLE_TRACKING:"disable-tracking",DISABLE_COOKIES:"disable-cookies",DISABLE_PSEUDO_ENDED:"disable-pseudo-ended",MAX_RECONNECT_RETRIES:"max-reconnect-retries",DRM_TOKEN:"drm-token",PLAYBACK_TOKEN:"playback-token",ENV_KEY:"env-key",MAX_RESOLUTION:"max-resolution",MIN_RESOLUTION:"min-resolution",MAX_AUTO_RESOLUTION:"max-auto-resolution",RENDITION_ORDER:"rendition-order",PROGRAM_START_TIME:"program-start-time",PROGRAM_END_TIME:"program-end-time",ASSET_START_TIME:"asset-start-time",ASSET_END_TIME:"asset-end-time",METADATA_URL:"metadata-url",PLAYBACK_ID:"playback-id",PLAYER_SOFTWARE_NAME:"player-software-name",PLAYER_SOFTWARE_VERSION:"player-software-version",PLAYER_INIT_TIME:"player-init-time",PREFER_CMCD:"prefer-cmcd",PREFER_PLAYBACK:"prefer-playback",START_TIME:"start-time",STREAM_TYPE:"stream-type",TARGET_LIVE_WINDOW:"target-live-window",LIVE_EDGE_OFFSET:"live-edge-offset",TYPE:"type",LOGO:"logo",CAP_RENDITION_TO_PLAYER_SIZE:"cap-rendition-to-player-size",INITIAL_BANDWIDTH_ESTIMATE_KBPS:"initial-bandwidth-estimate-kbps",INITIAL_ESTIMATE_SEGMENTS:"initial-estimate-segments",MIN_PRELOAD_SEGMENTS:"min-preload-segments"},ea=Object.values(d9),eb="mux-video",ec=class extends d0.a{constructor(){super(),d4(this,dX),d4(this,dN),d4(this,dO),d4(this,dP,{}),d4(this,dQ,{}),d4(this,dR),d4(this,dS),d4(this,dT),d4(this,dU),d4(this,dV,""),d4(this,dW,a=>{var b,c,d;let e=(c=this.nativeEl,null==(d=dg.get(c))?void 0:d.metadata),f=null!=(b=this.metadata)?b:{};this.metadata={...e,...f},(null==e?void 0:e["com.mux.video.branding"])==="mux-free-plan"&&(d5(this,dV,"default"),this.updateLogo())}),d4(this,dZ),d5(this,dO,dj())}static get NAME(){return eb}static get VERSION(){return d7}static get observedAttributes(){var a;return[...ea,...null!=(a=d0.a.observedAttributes)?a:[]]}static getLogoHTML(a){return a&&"false"!==a?"default"===a?d8:`<img part="logo" src="${a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}" />`:""}static getTemplateHTML(a={}){var b;return`
      ${d0.a.getTemplateHTML(a)}
      <style>
        :host {
          position: relative;
        }
        slot[name="logo"] {
          display: flex;
          justify-content: end;
          position: absolute;
          top: 1rem;
          right: 1rem;
          opacity: 0;
          transition: opacity 0.25s ease-in-out;
          z-index: 1;
        }
        slot[name="logo"]:has([part="logo"]) {
          opacity: 1;
        }
        slot[name="logo"] [part="logo"] {
          width: 5rem;
          pointer-events: none;
          user-select: none;
        }
      </style>
      <slot name="logo">
        ${this.getLogoHTML(null!=(b=a[d9.LOGO])?b:"")}
      </slot>
    `}get preferCmcd(){var a;return null!=(a=this.getAttribute(d9.PREFER_CMCD))?a:void 0}set preferCmcd(a){a!==this.preferCmcd&&(a?ce.includes(a)?this.setAttribute(d9.PREFER_CMCD,a):console.warn(`Invalid value for preferCmcd. Must be one of ${ce.join()}`):this.removeAttribute(d9.PREFER_CMCD))}get playerInitTime(){return this.hasAttribute(d9.PLAYER_INIT_TIME)?+this.getAttribute(d9.PLAYER_INIT_TIME):d3(this,dO)}set playerInitTime(a){a!=this.playerInitTime&&(null==a?this.removeAttribute(d9.PLAYER_INIT_TIME):this.setAttribute(d9.PLAYER_INIT_TIME,`${+a}`))}get playerSoftwareName(){var a;return null!=(a=d3(this,dT))?a:eb}set playerSoftwareName(a){d5(this,dT,a)}get playerSoftwareVersion(){var a;return null!=(a=d3(this,dS))?a:d7}set playerSoftwareVersion(a){d5(this,dS,a)}get _hls(){var a;return null==(a=d3(this,dX,dY))?void 0:a.engine}get mux(){var a;return null==(a=this.nativeEl)?void 0:a.mux}get error(){var a;return null!=(a=dp(this.nativeEl))?a:null}get errorTranslator(){return d3(this,dU)}set errorTranslator(a){d5(this,dU,a)}get src(){return this.getAttribute("src")}set src(a){a!==this.src&&(null==a?this.removeAttribute("src"):this.setAttribute("src",a))}get type(){var a;return null!=(a=this.getAttribute(d9.TYPE))?a:void 0}set type(a){a!==this.type&&(a?this.setAttribute(d9.TYPE,a):this.removeAttribute(d9.TYPE))}get preload(){let a=this.getAttribute("preload");return""===a?"auto":["none","metadata","auto"].includes(a)?a:super.preload}set preload(a){a!=this.getAttribute("preload")&&(["","none","metadata","auto"].includes(a)?this.setAttribute("preload",a):this.removeAttribute("preload"))}get debug(){return null!=this.getAttribute(d9.DEBUG)}set debug(a){a!==this.debug&&(a?this.setAttribute(d9.DEBUG,""):this.removeAttribute(d9.DEBUG))}get disableTracking(){return this.hasAttribute(d9.DISABLE_TRACKING)}set disableTracking(a){a!==this.disableTracking&&this.toggleAttribute(d9.DISABLE_TRACKING,!!a)}get disableCookies(){return this.hasAttribute(d9.DISABLE_COOKIES)}set disableCookies(a){a!==this.disableCookies&&(a?this.setAttribute(d9.DISABLE_COOKIES,""):this.removeAttribute(d9.DISABLE_COOKIES))}get disablePseudoEnded(){return this.hasAttribute(d9.DISABLE_PSEUDO_ENDED)}set disablePseudoEnded(a){a!==this.disablePseudoEnded&&(a?this.setAttribute(d9.DISABLE_PSEUDO_ENDED,""):this.removeAttribute(d9.DISABLE_PSEUDO_ENDED))}get maxReconnectRetries(){let a=this.getAttribute(d9.MAX_RECONNECT_RETRIES);if(null==a)return;let b=+a;return Number.isNaN(b)?void 0:b}set maxReconnectRetries(a){a!==this.maxReconnectRetries&&(null==a?this.removeAttribute(d9.MAX_RECONNECT_RETRIES):this.setAttribute(d9.MAX_RECONNECT_RETRIES,`${a}`))}get startTime(){let a=this.getAttribute(d9.START_TIME);if(null==a)return;let b=+a;return Number.isNaN(b)?void 0:b}set startTime(a){a!==this.startTime&&(null==a?this.removeAttribute(d9.START_TIME):this.setAttribute(d9.START_TIME,`${a}`))}get initialBandwidthEstimateKbps(){let a=this.getAttribute(d9.INITIAL_BANDWIDTH_ESTIMATE_KBPS);if(null==a)return;let b=+a;return Number.isNaN(b)?void 0:b}set initialBandwidthEstimateKbps(a){a!==this.initialBandwidthEstimateKbps&&(null==a?this.removeAttribute(d9.INITIAL_BANDWIDTH_ESTIMATE_KBPS):this.setAttribute(d9.INITIAL_BANDWIDTH_ESTIMATE_KBPS,`${a}`))}get initialEstimateSegments(){let a=this.getAttribute(d9.INITIAL_ESTIMATE_SEGMENTS);if(null==a)return;let b=+a;return Number.isNaN(b)?void 0:b}set initialEstimateSegments(a){a!==this.initialEstimateSegments&&(null==a?this.removeAttribute(d9.INITIAL_ESTIMATE_SEGMENTS):this.setAttribute(d9.INITIAL_ESTIMATE_SEGMENTS,`${a}`))}get minPreloadSegments(){let a=this.getAttribute(d9.MIN_PRELOAD_SEGMENTS);if(null==a)return;let b=+a;return Number.isNaN(b)?void 0:b}set minPreloadSegments(a){a!==this.minPreloadSegments&&(null==a?this.removeAttribute(d9.MIN_PRELOAD_SEGMENTS):this.setAttribute(d9.MIN_PRELOAD_SEGMENTS,`${a}`))}get playbackId(){var a;return this.hasAttribute(d9.PLAYBACK_ID)?this.getAttribute(d9.PLAYBACK_ID):null!=(a=dn(this.src))?a:void 0}set playbackId(a){a!==this.playbackId&&(a?this.setAttribute(d9.PLAYBACK_ID,a):this.removeAttribute(d9.PLAYBACK_ID))}get maxResolution(){var a;return null!=(a=this.getAttribute(d9.MAX_RESOLUTION))?a:void 0}set maxResolution(a){a!==this.maxResolution&&(a?this.setAttribute(d9.MAX_RESOLUTION,a):this.removeAttribute(d9.MAX_RESOLUTION))}get minResolution(){var a;return null!=(a=this.getAttribute(d9.MIN_RESOLUTION))?a:void 0}set minResolution(a){a!==this.minResolution&&(a?this.setAttribute(d9.MIN_RESOLUTION,a):this.removeAttribute(d9.MIN_RESOLUTION))}get maxAutoResolution(){var a;return null!=(a=this.getAttribute(d9.MAX_AUTO_RESOLUTION))?a:void 0}set maxAutoResolution(a){null==a?this.removeAttribute(d9.MAX_AUTO_RESOLUTION):this.setAttribute(d9.MAX_AUTO_RESOLUTION,a)}get renditionOrder(){var a;return null!=(a=this.getAttribute(d9.RENDITION_ORDER))?a:void 0}set renditionOrder(a){a!==this.renditionOrder&&(a?this.setAttribute(d9.RENDITION_ORDER,a):this.removeAttribute(d9.RENDITION_ORDER))}get programStartTime(){let a=this.getAttribute(d9.PROGRAM_START_TIME);if(null==a)return;let b=+a;return Number.isNaN(b)?void 0:b}set programStartTime(a){null==a?this.removeAttribute(d9.PROGRAM_START_TIME):this.setAttribute(d9.PROGRAM_START_TIME,`${a}`)}get programEndTime(){let a=this.getAttribute(d9.PROGRAM_END_TIME);if(null==a)return;let b=+a;return Number.isNaN(b)?void 0:b}set programEndTime(a){null==a?this.removeAttribute(d9.PROGRAM_END_TIME):this.setAttribute(d9.PROGRAM_END_TIME,`${a}`)}get assetStartTime(){let a=this.getAttribute(d9.ASSET_START_TIME);if(null==a)return;let b=+a;return Number.isNaN(b)?void 0:b}set assetStartTime(a){null==a?this.removeAttribute(d9.ASSET_START_TIME):this.setAttribute(d9.ASSET_START_TIME,`${a}`)}get assetEndTime(){let a=this.getAttribute(d9.ASSET_END_TIME);if(null==a)return;let b=+a;return Number.isNaN(b)?void 0:b}set assetEndTime(a){null==a?this.removeAttribute(d9.ASSET_END_TIME):this.setAttribute(d9.ASSET_END_TIME,`${a}`)}get customDomain(){var a;return null!=(a=this.getAttribute(d9.CUSTOM_DOMAIN))?a:void 0}set customDomain(a){a!==this.customDomain&&(a?this.setAttribute(d9.CUSTOM_DOMAIN,a):this.removeAttribute(d9.CUSTOM_DOMAIN))}get capRenditionToPlayerSize(){var a;return(null==(a=this._hlsConfig)?void 0:a.capLevelToPlayerSize)!=null?this._hlsConfig.capLevelToPlayerSize:d3(this,dZ)}set capRenditionToPlayerSize(a){d5(this,dZ,a)}get drmToken(){var a;return null!=(a=this.getAttribute(d9.DRM_TOKEN))?a:void 0}set drmToken(a){a!==this.drmToken&&(a?this.setAttribute(d9.DRM_TOKEN,a):this.removeAttribute(d9.DRM_TOKEN))}get playbackToken(){var a,b,c,d;if(this.hasAttribute(d9.PLAYBACK_TOKEN))return null!=(a=this.getAttribute(d9.PLAYBACK_TOKEN))?a:void 0;if(this.hasAttribute(d9.PLAYBACK_ID)){let[,a]=cj(null!=(b=this.playbackId)?b:"");return null!=(c=new URLSearchParams(a).get("token"))?c:void 0}if(this.src)return null!=(d=new URLSearchParams(this.src).get("token"))?d:void 0}set playbackToken(a){a!==this.playbackToken&&(a?this.setAttribute(d9.PLAYBACK_TOKEN,a):this.removeAttribute(d9.PLAYBACK_TOKEN))}get tokens(){let a=this.getAttribute(d9.PLAYBACK_TOKEN),b=this.getAttribute(d9.DRM_TOKEN);return{...d3(this,dQ),...null!=a?{playback:a}:{},...null!=b?{drm:b}:{}}}set tokens(a){d5(this,dQ,null!=a?a:{})}get ended(){return dv(this.nativeEl,this._hls)}get envKey(){var a;return null!=(a=this.getAttribute(d9.ENV_KEY))?a:void 0}set envKey(a){a!==this.envKey&&(a?this.setAttribute(d9.ENV_KEY,a):this.removeAttribute(d9.ENV_KEY))}get beaconCollectionDomain(){var a;return null!=(a=this.getAttribute(d9.BEACON_COLLECTION_DOMAIN))?a:void 0}set beaconCollectionDomain(a){a!==this.beaconCollectionDomain&&(a?this.setAttribute(d9.BEACON_COLLECTION_DOMAIN,a):this.removeAttribute(d9.BEACON_COLLECTION_DOMAIN))}get streamType(){var a;return null!=(a=this.getAttribute(d9.STREAM_TYPE))?a:dq(this.nativeEl)}set streamType(a){a!==this.streamType&&(a?this.setAttribute(d9.STREAM_TYPE,a):this.removeAttribute(d9.STREAM_TYPE))}get targetLiveWindow(){var a,b,c;return this.hasAttribute(d9.TARGET_LIVE_WINDOW)?+this.getAttribute(d9.TARGET_LIVE_WINDOW):(a=this.nativeEl,null!=(c=null==(b=dg.get(a))?void 0:b.targetLiveWindow)?c:0/0)}set targetLiveWindow(a){a!=this.targetLiveWindow&&(null==a?this.removeAttribute(d9.TARGET_LIVE_WINDOW):this.setAttribute(d9.TARGET_LIVE_WINDOW,`${+a}`))}get liveEdgeStart(){var a,b;if(this.hasAttribute(d9.LIVE_EDGE_OFFSET)){let{liveEdgeOffset:c}=this,d=null!=(a=this.nativeEl.seekable.end(0))?a:0;return Math.max(null!=(b=this.nativeEl.seekable.start(0))?b:0,d-c)}return(a=>{var b;let c=null==(b=dg.get(a))?void 0:b.liveEdgeStartOffset;if("number"!=typeof c)return 0/0;let d=dr(a);return d.length?d.end(d.length-1)-c:0/0})(this.nativeEl)}get liveEdgeOffset(){if(this.hasAttribute(d9.LIVE_EDGE_OFFSET))return+this.getAttribute(d9.LIVE_EDGE_OFFSET)}set liveEdgeOffset(a){a!=this.liveEdgeOffset&&(null==a?this.removeAttribute(d9.LIVE_EDGE_OFFSET):this.setAttribute(d9.LIVE_EDGE_OFFSET,`${+a}`))}get seekable(){return dr(this.nativeEl)}async addCuePoints(a){return this.nativeEl.currentSrc||console.warn("addCuePoints() was called before the media element has loaded. Wait for the loadstart event before calling addCuePoints()."),cJ(this.nativeEl,a)}get activeCuePoint(){return cL(this.nativeEl)}get cuePoints(){return function(a,b={label:cH}){let c=cD(a,b.label,"metadata");return null!=c&&c.cues?Array.from(c.cues,a=>cK(a)):[]}(this.nativeEl)}async addChapters(a){return this.nativeEl.currentSrc||console.warn("addChapters() was called before the media element has loaded. Wait for the loadstart event before calling addChapters()."),cR(this.nativeEl,a)}get activeChapter(){return cS(this.nativeEl)}get chapters(){return function(a,b={label:cM}){var c;let d=cD(a,b.label,"chapters");return null!=(c=null==d?void 0:d.cues)&&c.length?Array.from(d.cues,b=>cO(b,a)):[]}(this.nativeEl)}getStartDate(){return function(a,b){if(b){let c=b.playingDate;if(null!=c)return new Date(c.getTime()-1e3*a.currentTime)}return"function"==typeof a.getStartDate?a.getStartDate():new Date(0/0)}(this.nativeEl,this._hls)}get currentPdt(){var a,b;return a=this.nativeEl,(b=this._hls)&&b.playingDate?b.playingDate:new Date("function"==typeof a.getStartDate?a.getStartDate().getTime()+1e3*a.currentTime:0/0)}get preferPlayback(){let a=this.getAttribute(d9.PREFER_PLAYBACK);if("mse"===a||a===cc)return a}set preferPlayback(a){a!==this.preferPlayback&&("mse"===a||a===cc?this.setAttribute(d9.PREFER_PLAYBACK,a):this.removeAttribute(d9.PREFER_PLAYBACK))}get metadata(){return{...this.getAttributeNames().filter(a=>a.startsWith("metadata-")&&![d9.METADATA_URL].includes(a)).reduce((a,b)=>{let c=this.getAttribute(b);return null!=c&&(a[b.replace(/^metadata-/,"").replace(/-/g,"_")]=c),a},{}),...d3(this,dP)}}set metadata(a){d5(this,dP,null!=a?a:{}),this.mux&&this.mux.emit("hb",d3(this,dP))}get _hlsConfig(){return d3(this,dR)}set _hlsConfig(a){d5(this,dR,a)}get logo(){var a;return null!=(a=this.getAttribute(d9.LOGO))?a:d3(this,dV)}set logo(a){a?this.setAttribute(d9.LOGO,a):this.removeAttribute(d9.LOGO)}load(){dw(this,this.nativeEl,d3(this,dX,dY))}unload(){dy(this.nativeEl,d3(this,dX,dY),this)}attributeChangedCallback(a,b,c){var d,e;switch(d0.a.observedAttributes.includes(a)&&!["src","autoplay","preload"].includes(a)&&super.attributeChangedCallback(a,b,c),a){case d9.PLAYER_SOFTWARE_NAME:this.playerSoftwareName=null!=c?c:void 0;break;case d9.PLAYER_SOFTWARE_VERSION:this.playerSoftwareVersion=null!=c?c:void 0;break;case"src":{let a=!!b,d=!!c;!a&&d?d6(this,dX,d$).call(this):a&&!d?this.unload():a&&d&&(this.unload(),d6(this,dX,d$).call(this));break}case"autoplay":if(c===b)break;null==(d=d3(this,dX,dY))||d.setAutoplay(this.autoplay);break;case"preload":if(c===b)break;null==(e=d3(this,dX,dY))||e.setPreload(c);break;case d9.PLAYBACK_ID:case d9.CUSTOM_DOMAIN:case d9.MAX_RESOLUTION:case d9.MIN_RESOLUTION:case d9.RENDITION_ORDER:case d9.PROGRAM_START_TIME:case d9.PROGRAM_END_TIME:case d9.ASSET_START_TIME:case d9.ASSET_END_TIME:case d9.PLAYBACK_TOKEN:this.hasAttribute(d9.PLAYBACK_ID)&&(this.src=dl(this));break;case d9.DEBUG:{let a=this.debug;this.mux&&console.info("Cannot toggle debug mode of mux data after initialization. Make sure you set all metadata to override before setting the src."),this._hls&&(this._hls.config.debug=a);break}case d9.METADATA_URL:c&&fetch(c).then(a=>a.json()).then(a=>this.metadata=a).catch(()=>console.error(`Unable to load or parse metadata JSON from metadata-url ${c}!`));break;case d9.STREAM_TYPE:(null==c||c!==b)&&this.dispatchEvent(new CustomEvent("streamtypechange",{composed:!0,bubbles:!0}));break;case d9.TARGET_LIVE_WINDOW:(null==c||c!==b)&&this.dispatchEvent(new CustomEvent("targetlivewindowchange",{composed:!0,bubbles:!0,detail:this.targetLiveWindow}));break;case d9.LOGO:(null==c||c!==b)&&this.updateLogo();break;case d9.DISABLE_TRACKING:if(null==c||c!==b){let a=this.currentTime,b=this.paused;this.unload(),d6(this,dX,d$).call(this).then(()=>{this.currentTime=a,b||this.play()})}break;case d9.DISABLE_COOKIES:(null==c||c!==b)&&((a,b,c)=>{if(!b)return;let d=!!a.disableCookies,e=dg.get(b);!e||e.muxDataDisableCookies===d||(b&&(b.mux&&(b.mux.deleted||b.mux.destroy(),delete b.mux),dx.has(b)||dx.set(b,Promise.resolve().then(()=>{var d,e;dx.delete(b);let f=dg.get(b);f&&(!b.mux||b.mux.deleted)&&dH(a,b,null==(e=null!=(d=f.coreReference)?d:c)?void 0:e.engine)}))),d&&Promise.resolve().then(()=>{let b,c;a.disableCookies&&(b=new Date(0).toUTCString(),c=new Set(["muxData"]),document.cookie.split(";").forEach(a=>{let b=a.split("=")[0].trim();b.startsWith("muxData")&&c.add(b)}),c.forEach(a=>{document.cookie=`${a}=;expires=${b};path=/`}))}))})(this,this.nativeEl,d3(this,dX,dY));break;case d9.CAP_RENDITION_TO_PLAYER_SIZE:(null==c||c!==b)&&(this.capRenditionToPlayerSize=null!=c||void 0)}}updateLogo(){if(!this.shadowRoot)return;let a=this.shadowRoot.querySelector('slot[name="logo"]');a&&(a.innerHTML=this.constructor.getLogoHTML(d3(this,dV)||this.logo))}connectedCallback(){var a,b;null==(a=super.connectedCallback)||a.call(this),null==(b=this.nativeEl)||b.addEventListener("muxmetadata",d3(this,dW)),this.nativeEl&&this.src&&!d3(this,dX,dY)&&d6(this,dX,d$).call(this)}disconnectedCallback(){var a,b;null==(a=this.nativeEl)||a.removeEventListener("muxmetadata",d3(this,dW)),this.unload(),null==(b=super.disconnectedCallback)||b.call(this)}handleEvent(a){a.target===this.nativeEl&&this.dispatchEvent(new CustomEvent(a.type,{composed:!0,detail:a.detail}))}};dN=new WeakMap,dO=new WeakMap,dP=new WeakMap,dQ=new WeakMap,dR=new WeakMap,dS=new WeakMap,dT=new WeakMap,dU=new WeakMap,dV=new WeakMap,dW=new WeakMap,dX=new WeakSet,dY=function(){var a,b;return a=this.nativeEl,null==(b=dg.get(a))?void 0:b.coreReference},dZ=new WeakMap,d$=async function(){d3(this,dN)||(await d5(this,dN,Promise.resolve()),d5(this,dN,null),this.load())};let ed=new WeakMap;class ee extends Error{}class ef extends Error{}let eg=["application/x-mpegURL","application/vnd.apple.mpegurl","audio/mpegurl"];function eh(){return globalThis.cast?.framework?.CastContext.getInstance()}function ei(){return eh()?.getCurrentSession()}function ej(){return ei()?.getSessionObj().media[0]}function ek(a){return eh().setOptions({...el(),...a})}function el(){return{receiverApplicationId:"CC1AD845",autoJoinPolicy:"origin_scoped",androidReceiverCompatible:!1,language:"en-US",resumeSavedSession:!0}}function em(a){if(!a)return;let b=a.match(/\.([a-zA-Z0-9]+)(?:\?.*)?$/);return b?b[1]:null}function en(a){let b=a.split("\n").find(a=>!a.trim().startsWith("#")&&""!==a.trim());return b?.trim()}let eo=new(globalThis.WeakRef?class extends Set{add(a){super.add(new WeakRef(a))}forEach(a){super.forEach(b=>{let c=b.deref();c&&a(c)})}}:Set),ep=new WeakSet;eA=()=>{globalThis.chrome?.cast?.isAvailable?b||(b=cast.framework,eh().addEventListener(b.CastContextEventType.CAST_STATE_CHANGED,a=>{eo.forEach(b=>ed.get(b).onCastStateChanged?.(a))}),eh().addEventListener(b.CastContextEventType.SESSION_STATE_CHANGED,a=>{eo.forEach(b=>ed.get(b).onSessionStateChanged?.(a))}),eo.forEach(a=>ed.get(a).init?.())):console.debug("chrome.cast.isAvailable",globalThis.chrome?.cast?.isAvailable)},globalThis.chrome?.cast?.isAvailable?globalThis.cast?.framework?eA():customElements.whenDefined("google-cast-button").then(eA):globalThis.__onGCastApiAvailable=()=>{customElements.whenDefined("google-cast-button").then(eA)};let eq=0;class er extends EventTarget{#a;#b;#c;#d;#e="disconnected";#f=!1;#g=new Set;#h=new WeakMap;#i=()=>this.#j();constructor(a){super(),this.#a=a,eo.add(this),ed.set(this,{init:()=>this.#k(),onCastStateChanged:()=>this.#l(),onSessionStateChanged:()=>this.#m(),getCastPlayer:()=>this.#n}),this.#k()}destroy(){this.#a?.textTracks?.removeEventListener("change",this.#i),this.#d&&this.#c?.controller&&Object.entries(this.#d).forEach(([a,b])=>{this.#c.controller.removeEventListener(a,b)}),this.#a&&ep.delete(this.#a),this.#b=!1}get #n(){if(ep.has(this.#a))return this.#c}get state(){return this.#e}async watchAvailability(a){if(this.#a.disableRemotePlayback)throw new ee("disableRemotePlayback attribute is present.");return this.#h.set(a,++eq),this.#g.add(a),queueMicrotask(()=>a(this.#o())),eq}async cancelWatchAvailability(a){if(this.#a.disableRemotePlayback)throw new ee("disableRemotePlayback attribute is present.");a?this.#g.delete(a):this.#g.clear()}async prompt(){if(this.#a.disableRemotePlayback)throw new ee("disableRemotePlayback attribute is present.");if(!globalThis.chrome?.cast?.isAvailable)throw new ef("The RemotePlayback API is disabled on this platform.");let a=ep.has(this.#a);ep.add(this.#a),ek(this.#a.castOptions),Object.entries(this.#d).forEach(([a,b])=>{this.#c.controller.addEventListener(a,b)});try{await eh().requestSession()}catch(b){if(a||ep.delete(this.#a),"cancel"===b)return;throw Error(b)}ed.get(this.#a)?.loadOnPrompt?.()}#p(){ep.has(this.#a)&&(Object.entries(this.#d).forEach(([a,b])=>{this.#c.controller.removeEventListener(a,b)}),ep.delete(this.#a),this.#a.muted=this.#c.isMuted,this.#a.currentTime=this.#c.savedPlayerState.currentTime,!1===this.#c.savedPlayerState.isPaused&&this.#a.play())}#o(){let a=eh()?.getCastState();return a&&"NO_DEVICES_AVAILABLE"!==a}#l(){let a=eh().getCastState();if(ep.has(this.#a)&&"CONNECTING"===a&&(this.#e="connecting",this.dispatchEvent(new Event("connecting"))),!this.#f&&a?.includes("CONNECT"))for(let a of(this.#f=!0,this.#g))a(!0);else if(this.#f&&(!a||"NO_DEVICES_AVAILABLE"===a))for(let a of(this.#f=!1,this.#g))a(!1)}async #m(){let{SESSION_RESUMED:a}=b.SessionState;if(eh().getSessionState()===a&&this.#a.castSrc===ej()?.media.contentId){ep.add(this.#a),Object.entries(this.#d).forEach(([a,b])=>{this.#c.controller.addEventListener(a,b)});try{var c;await (c=new chrome.cast.media.GetStatusRequest,new Promise((a,b)=>{ej().getStatus(c,a,b)}))}catch(a){console.error(a)}this.#d[b.RemotePlayerEventType.IS_PAUSED_CHANGED](),this.#d[b.RemotePlayerEventType.PLAYER_STATE_CHANGED]()}}#k(){b&&!this.#b&&(this.#b=!0,ek(this.#a.castOptions),this.#a.textTracks.addEventListener("change",this.#i),this.#l(),this.#c=new b.RemotePlayer,new b.RemotePlayerController(this.#c),this.#d={[b.RemotePlayerEventType.IS_CONNECTED_CHANGED]:({value:a})=>{!0===a?(this.#e="connected",this.dispatchEvent(new Event("connect"))):(this.#p(),this.#e="disconnected",this.dispatchEvent(new Event("disconnect")))},[b.RemotePlayerEventType.DURATION_CHANGED]:()=>{this.#a.dispatchEvent(new Event("durationchange"))},[b.RemotePlayerEventType.VOLUME_LEVEL_CHANGED]:()=>{this.#a.dispatchEvent(new Event("volumechange"))},[b.RemotePlayerEventType.IS_MUTED_CHANGED]:()=>{this.#a.dispatchEvent(new Event("volumechange"))},[b.RemotePlayerEventType.CURRENT_TIME_CHANGED]:()=>{this.#n?.isMediaLoaded&&this.#a.dispatchEvent(new Event("timeupdate"))},[b.RemotePlayerEventType.VIDEO_INFO_CHANGED]:()=>{this.#a.dispatchEvent(new Event("resize"))},[b.RemotePlayerEventType.IS_PAUSED_CHANGED]:()=>{this.#a.dispatchEvent(new Event(this.paused?"pause":"play"))},[b.RemotePlayerEventType.PLAYER_STATE_CHANGED]:()=>{this.#n?.playerState!==chrome.cast.media.PlayerState.PAUSED&&this.#a.dispatchEvent(new Event({[chrome.cast.media.PlayerState.PLAYING]:"playing",[chrome.cast.media.PlayerState.BUFFERING]:"waiting",[chrome.cast.media.PlayerState.IDLE]:"emptied"}[this.#n?.playerState]))},[b.RemotePlayerEventType.IS_MEDIA_LOADED_CHANGED]:async()=>{this.#n?.isMediaLoaded&&(await Promise.resolve(),this.#q())}})}#q(){this.#j()}async #j(){let a;if(!this.#n)return;let b=(this.#c.mediaInfo?.tracks??[]).filter(({type:a})=>a===chrome.cast.media.TrackType.TEXT),c=[...this.#a.textTracks].filter(({kind:a})=>"subtitles"===a||"captions"===a),d=b.map(({language:a,name:b,trackId:d})=>{let{mode:e}=c.find(c=>c.language===a&&c.label===b)??{};return!!e&&{mode:e,trackId:d}}).filter(Boolean),e=d.filter(({mode:a})=>"showing"!==a).map(({trackId:a})=>a),f=d.find(({mode:a})=>"showing"===a),g=ei()?.getSessionObj().media[0]?.activeTrackIds??[],h=g;if(g.length&&(h=h.filter(a=>!e.includes(a))),f?.trackId&&(h=[...h,f.trackId]),a=h=[...new Set(h)],!(g.length===a.length&&g.every(b=>a.includes(b))))try{let a=new chrome.cast.media.EditTracksInfoRequest(h);await new Promise((b,c)=>{ej().editTracksInfo(a,b,c)})}catch(a){console.error(a)}}}let es=a=>class extends a{static observedAttributes=[...a.observedAttributes??[],"cast-src","cast-content-type","cast-stream-type","cast-receiver"];#r={paused:!1};#s=el();#t;#u;get remote(){if(this.#u)return this.#u;if(globalThis.chrome){if(!this.isConnected)return;return this.disableRemotePlayback||function(){let a="https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1";if(globalThis.chrome?.cast||document.querySelector(`script[src="${a}"]`))return;let b=document.createElement("script");b.src=a,document.head.append(b)}(),ed.set(this,{loadOnPrompt:()=>this.#v()}),this.#u=new er(this)}return super.remote}get #n(){return ed.get(this.#u)?.getCastPlayer?.()}disconnectedCallback(){this.#u?.destroy(),this.#u=null,ed.delete(this),super.disconnectedCallback?.()}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),"cast-receiver"===a&&c){this.#s.receiverApplicationId=c;return}if(this.#n)switch(a){case"cast-stream-type":case"cast-src":this.load()}}async #v(){this.#r.paused=super.paused,super.pause(),this.muted=super.muted;try{await this.load()}catch(a){console.error(a)}}async load(){if(!this.#n)return super.load();let a=new chrome.cast.media.MediaInfo(this.castSrc,this.castContentType);a.customData=this.castCustomData;let b=[...this.querySelectorAll("track")].filter(({kind:a,src:b})=>b&&("subtitles"===a||"captions"===a)),c=[],d=0;if(b.length&&(a.tracks=b.map(a=>{let b=++d;0===c.length&&"showing"===a.track.mode&&c.push(b);let e=new chrome.cast.media.Track(b,chrome.cast.media.TrackType.TEXT);return e.trackContentId=a.src,e.trackContentType="text/vtt",e.subtype="captions"===a.kind?chrome.cast.media.TextTrackType.CAPTIONS:chrome.cast.media.TextTrackType.SUBTITLES,e.name=a.label,e.language=a.srclang,e})),"live"===this.castStreamType?a.streamType=chrome.cast.media.StreamType.LIVE:a.streamType=chrome.cast.media.StreamType.BUFFERED,a.metadata=new chrome.cast.media.GenericMediaMetadata,a.metadata.title=this.title,a.metadata.images=[{url:this.poster}],await async function(a){if(!a)return!1;if(/\.m3u8?(\?.*)?$/i.test(a))return!0;if(a.startsWith("blob:"))return!1;try{let b=(await fetch(a,{method:"HEAD"})).headers.get("Content-Type");return eg.some(a=>b===a)}catch(a){return console.error("Error while trying to get the Content-Type of the manifest",a),!1}}(this.castSrc)){a.contentType||(a.contentType="application/x-mpegURL");let{videoFormat:b,audioFormat:c}=await async function(a){if(!a||a.startsWith("blob:"))return{videoFormat:void 0,audioFormat:void 0};try{let b=await (await fetch(a)).text(),c=b,d=function(a){let b=a.split("\n"),c=[];for(let a=0;a<b.length;a++)if(b[a].trim().startsWith("#EXT-X-STREAM-INF")){let d=b[a+1]?b[a+1].trim():"";d&&!d.startsWith("#")&&c.push(d)}return c}(b);if(d.length>0){let b=new URL(d[0],a).toString();c=await (await fetch(b)).text()}let e=en(c),f=em(e),g=function(a){for(let b of a.split("\n")){let a=b.trim();if(a.startsWith("#EXT-X-MEDIA")&&/TYPE=AUDIO/i.test(a)){let b=a.match(/URI="([^"]+)"/i);if(b)return b[1]}}}(b),h=f;if(g)try{let b=new URL(g,a).toString(),c=await (await fetch(b)).text(),d=en(c);h=em(d)??f}catch(a){console.error("Error while trying to parse the audio rendition playlist",a)}return{videoFormat:f,audioFormat:h}}catch(a){return console.error("Error while trying to parse the manifest playlist",a),{videoFormat:void 0,audioFormat:void 0}}}(this.castSrc);b?.includes("m4s")||b?.includes("mp4")||b?.includes("m4a")?(a.hlsSegmentFormat=chrome.cast.media.HlsSegmentFormat.FMP4,a.hlsVideoSegmentFormat=chrome.cast.media.HlsVideoSegmentFormat.FMP4):c?.includes("aac")?(a.hlsSegmentFormat=chrome.cast.media.HlsSegmentFormat.AAC,a.hlsVideoSegmentFormat=chrome.cast.media.HlsVideoSegmentFormat.MPEG2_TS):(b?.includes("ts")||c?.includes("ts"))&&(a.hlsSegmentFormat=chrome.cast.media.HlsSegmentFormat.TS,a.hlsVideoSegmentFormat=chrome.cast.media.HlsVideoSegmentFormat.MPEG2_TS)}let e=new chrome.cast.media.LoadRequest(a);e.currentTime=super.currentTime??0,e.autoplay=!this.#r.paused,e.activeTrackIds=c,await ei()?.loadMedia(e),this.dispatchEvent(new Event("volumechange"))}play(){if(this.#n){this.#n.isPaused&&this.#n.controller?.playOrPause();return}return super.play()}pause(){if(this.#n){this.#n.isPaused||this.#n.controller?.playOrPause();return}super.pause()}get castOptions(){return this.#s}get castReceiver(){return this.getAttribute("cast-receiver")??void 0}set castReceiver(a){this.castReceiver!=a&&this.setAttribute("cast-receiver",`${a}`)}get castSrc(){let a=this.currentSrc,b=a?.startsWith("blob:")?void 0:a;return this.getAttribute("cast-src")??this.querySelector("source")?.src??b??this.getAttribute("src")??void 0}set castSrc(a){this.castSrc!=a&&this.setAttribute("cast-src",`${a}`)}get castContentType(){return this.getAttribute("cast-content-type")??void 0}set castContentType(a){this.setAttribute("cast-content-type",`${a}`)}get castStreamType(){return this.getAttribute("cast-stream-type")??this.streamType??void 0}set castStreamType(a){this.setAttribute("cast-stream-type",`${a}`)}get castCustomData(){return this.#t}set castCustomData(a){let b=typeof a;["object","undefined"].includes(b)?this.#t=a:console.error(`castCustomData must be nullish or an object but value was of type ${b}`)}get readyState(){if(this.#n)switch(this.#n.playerState){case chrome.cast.media.PlayerState.IDLE:return 0;case chrome.cast.media.PlayerState.BUFFERING:return 2;default:return 3}return super.readyState}get paused(){return this.#n?this.#n.isPaused:super.paused}get muted(){return this.#n?this.#n?.isMuted:super.muted}set muted(a){if(this.#n){(a&&!this.#n.isMuted||!a&&this.#n.isMuted)&&this.#n.controller?.muteOrUnmute();return}super.muted=a}get volume(){return this.#n?this.#n?.volumeLevel??1:super.volume}set volume(a){if(this.#n){this.#n.volumeLevel=+a,this.#n.controller?.setVolumeLevel();return}super.volume=a}get duration(){return this.#n&&this.#n?.isMediaLoaded?this.#n?.duration??0/0:super.duration}get currentTime(){return this.#n&&this.#n?.isMediaLoaded?this.#n?.currentTime??0:super.currentTime}set currentTime(a){if(this.#n){this.#n.currentTime=a,this.#n.controller?.seek();return}super.currentTime=a}};a.i(791205);var et=a.i(7180),eu=a=>{throw TypeError(a)},ev=(a,b,c)=>b.has(a)||eu("Cannot "+c),ew=(a,b,c)=>(ev(a,b,"read from private field"),c?c.call(a):b.get(a)),ex=(a,b,c)=>b.has(a)?eu("Cannot add the same private member more than once"):b instanceof WeakSet?b.add(a):b.set(a,c),ey=(a,b,c,d)=>(ev(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),ez=class{addEventListener(){}removeEventListener(){}dispatchEvent(a){return!0}};"u"<typeof DocumentFragment&&(globalThis.DocumentFragment=class extends ez{});var eA,eB,eC=class extends ez{},eD=class{constructor(a,b={}){ex(this,eB),ey(this,eB,null==b?void 0:b.detail)}get detail(){return ew(this,eB)}initCustomEvent(){}};eB=new WeakMap;var eE={document:{createElement:function(a,b){return new eC}},DocumentFragment,customElements:{get(a){},define(a,b,c){},getName:a=>null,upgrade(a){},whenDefined:a=>Promise.resolve(eC)},CustomEvent:eD,EventTarget:ez,HTMLElement:eC,HTMLVideoElement:class extends ez{}},eF="u"<typeof window||void 0===globalThis.customElements,eG=eF?eE:globalThis;eF&&eE.document;var eH,eI=class extends es((0,et.f)(ec)){constructor(){super(...arguments),ex(this,eH)}get autoplay(){let a=this.getAttribute("autoplay");return null!==a&&(""===a||a)}set autoplay(a){a!==this.autoplay&&(a?this.setAttribute("autoplay","string"==typeof a?a:""):this.removeAttribute("autoplay"))}get muxCastCustomData(){return{mux:{playbackId:this.playbackId,minResolution:this.minResolution,maxResolution:this.maxResolution,renditionOrder:this.renditionOrder,customDomain:this.customDomain,tokens:{drm:this.drmToken},envKey:this.envKey,metadata:this.metadata,disableCookies:this.disableCookies,disableTracking:this.disableTracking,beaconCollectionDomain:this.beaconCollectionDomain,startTime:this.startTime,preferCmcd:this.preferCmcd}}}get castCustomData(){var a;return null!=(a=ew(this,eH))?a:this.muxCastCustomData}set castCustomData(a){ey(this,eH,a)}};eH=new WeakMap,eG.customElements.get("mux-video")||(eG.customElements.define("mux-video",eI),eG.MuxVideoElement=eI);let eJ={MEDIA_PLAY_REQUEST:"mediaplayrequest",MEDIA_PAUSE_REQUEST:"mediapauserequest",MEDIA_MUTE_REQUEST:"mediamuterequest",MEDIA_UNMUTE_REQUEST:"mediaunmuterequest",MEDIA_LOOP_REQUEST:"medialooprequest",MEDIA_VOLUME_REQUEST:"mediavolumerequest",MEDIA_SEEK_REQUEST:"mediaseekrequest",MEDIA_AIRPLAY_REQUEST:"mediaairplayrequest",MEDIA_ENTER_FULLSCREEN_REQUEST:"mediaenterfullscreenrequest",MEDIA_EXIT_FULLSCREEN_REQUEST:"mediaexitfullscreenrequest",MEDIA_PREVIEW_REQUEST:"mediapreviewrequest",MEDIA_ENTER_PIP_REQUEST:"mediaenterpiprequest",MEDIA_EXIT_PIP_REQUEST:"mediaexitpiprequest",MEDIA_ENTER_CAST_REQUEST:"mediaentercastrequest",MEDIA_EXIT_CAST_REQUEST:"mediaexitcastrequest",MEDIA_SHOW_TEXT_TRACKS_REQUEST:"mediashowtexttracksrequest",MEDIA_HIDE_TEXT_TRACKS_REQUEST:"mediahidetexttracksrequest",MEDIA_SHOW_SUBTITLES_REQUEST:"mediashowsubtitlesrequest",MEDIA_DISABLE_SUBTITLES_REQUEST:"mediadisablesubtitlesrequest",MEDIA_TOGGLE_SUBTITLES_REQUEST:"mediatogglesubtitlesrequest",MEDIA_PLAYBACK_RATE_REQUEST:"mediaplaybackraterequest",MEDIA_RENDITION_REQUEST:"mediarenditionrequest",MEDIA_AUDIO_TRACK_REQUEST:"mediaaudiotrackrequest",MEDIA_SEEK_TO_LIVE_REQUEST:"mediaseektoliverequest",REGISTER_MEDIA_STATE_RECEIVER:"registermediastatereceiver",UNREGISTER_MEDIA_STATE_RECEIVER:"unregistermediastatereceiver"},eK={MEDIA_CHROME_ATTRIBUTES:"mediachromeattributes",MEDIA_CONTROLLER:"mediacontroller"},eL={MEDIA_AIRPLAY_UNAVAILABLE:"mediaAirplayUnavailable",MEDIA_AUDIO_TRACK_ENABLED:"mediaAudioTrackEnabled",MEDIA_AUDIO_TRACK_LIST:"mediaAudioTrackList",MEDIA_AUDIO_TRACK_UNAVAILABLE:"mediaAudioTrackUnavailable",MEDIA_BUFFERED:"mediaBuffered",MEDIA_CAST_UNAVAILABLE:"mediaCastUnavailable",MEDIA_CHAPTERS_CUES:"mediaChaptersCues",MEDIA_CURRENT_TIME:"mediaCurrentTime",MEDIA_DURATION:"mediaDuration",MEDIA_ENDED:"mediaEnded",MEDIA_ERROR:"mediaError",MEDIA_ERROR_CODE:"mediaErrorCode",MEDIA_ERROR_MESSAGE:"mediaErrorMessage",MEDIA_FULLSCREEN_UNAVAILABLE:"mediaFullscreenUnavailable",MEDIA_HAS_PLAYED:"mediaHasPlayed",MEDIA_HAS_SEEKED:"mediaHasSeeked",MEDIA_HEIGHT:"mediaHeight",MEDIA_IS_AIRPLAYING:"mediaIsAirplaying",MEDIA_IS_CASTING:"mediaIsCasting",MEDIA_IS_FULLSCREEN:"mediaIsFullscreen",MEDIA_IS_PIP:"mediaIsPip",MEDIA_LOADING:"mediaLoading",MEDIA_MUTED:"mediaMuted",MEDIA_LOOP:"mediaLoop",MEDIA_PAUSED:"mediaPaused",MEDIA_PIP_UNAVAILABLE:"mediaPipUnavailable",MEDIA_PLAYBACK_RATE:"mediaPlaybackRate",MEDIA_PREVIEW_CHAPTER:"mediaPreviewChapter",MEDIA_PREVIEW_COORDS:"mediaPreviewCoords",MEDIA_PREVIEW_IMAGE:"mediaPreviewImage",MEDIA_PREVIEW_TIME:"mediaPreviewTime",MEDIA_RENDITION_LIST:"mediaRenditionList",MEDIA_RENDITION_SELECTED:"mediaRenditionSelected",MEDIA_RENDITION_UNAVAILABLE:"mediaRenditionUnavailable",MEDIA_SEEKABLE:"mediaSeekable",MEDIA_STREAM_TYPE:"mediaStreamType",MEDIA_SUBTITLES_LIST:"mediaSubtitlesList",MEDIA_SUBTITLES_SHOWING:"mediaSubtitlesShowing",MEDIA_TARGET_LIVE_WINDOW:"mediaTargetLiveWindow",MEDIA_TIME_IS_LIVE:"mediaTimeIsLive",MEDIA_VOLUME:"mediaVolume",MEDIA_VOLUME_LEVEL:"mediaVolumeLevel",MEDIA_VOLUME_UNAVAILABLE:"mediaVolumeUnavailable",MEDIA_LANG:"mediaLang",MEDIA_WIDTH:"mediaWidth"},eM=Object.entries(eL),eN=eM.reduce((a,[b,c])=>(a[b]=c.toLowerCase(),a),{}),eO=eM.reduce((a,[b,c])=>(a[b]=c.toLowerCase(),a),{USER_INACTIVE_CHANGE:"userinactivechange",BREAKPOINTS_CHANGE:"breakpointchange",BREAKPOINTS_COMPUTED:"breakpointscomputed"}),eP=Object.entries(eO).reduce((a,[b,c])=>{let d=eN[b];return d&&(a[c]=d),a},{userinactivechange:"userinactive"}),eQ=Object.entries(eN).reduce((a,[b,c])=>{let d=eO[b];return d&&(a[c]=d),a},{userinactive:"userinactivechange"}),eR={SUBTITLES:"subtitles",CAPTIONS:"captions",DESCRIPTIONS:"descriptions",CHAPTERS:"chapters",METADATA:"metadata"},eS={DISABLED:"disabled",HIDDEN:"hidden",SHOWING:"showing"},eT={MOUSE:"mouse",PEN:"pen",TOUCH:"touch"},eU={UNAVAILABLE:"unavailable",UNSUPPORTED:"unsupported"},eV={LIVE:"live",ON_DEMAND:"on-demand",UNKNOWN:"unknown"},eW={INLINE:"inline",FULLSCREEN:"fullscreen",PICTURE_IN_PICTURE:"picture-in-picture"};function eX(a){if(a){let{id:b,width:c,height:d}=a;return[b,c,d].filter(a=>null!=a).join(":")}}function eY(a){if(a){let[b,c,d]=a.split(":");return{id:b,width:+c,height:+d}}}function eZ(a){if(a){let{id:b,kind:c,language:d,label:e}=a;return[b,c,d,e].filter(a=>null!=a).join(":")}}function e$(a){if(a){let[b,c,d,e]=a.split(":");return{id:b,kind:c,language:d,label:e}}}function e_(a){return"number"==typeof a&&!Number.isNaN(a)&&Number.isFinite(a)}function e0(a){return"string"==typeof a&&!isNaN(a)&&!isNaN(parseFloat(a))}a.s(["AttributeToStateChangeEventMap",0,eQ,"AvailabilityStates",0,eU,"MediaStateChangeEvents",0,eO,"MediaStateReceiverAttributes",0,eK,"MediaUIAttributes",0,eN,"MediaUIEvents",0,eJ,"MediaUIProps",0,eL,"PointerTypes",0,eT,"ReadyStates",0,{HAVE_NOTHING:0,HAVE_METADATA:1,HAVE_CURRENT_DATA:2,HAVE_FUTURE_DATA:3,HAVE_ENOUGH_DATA:4},"StateChangeEventToAttributeMap",0,eP,"StreamTypes",0,eV,"TextTrackKinds",0,eR,"TextTrackModes",0,eS,"VolumeLevels",0,{HIGH:"high",MEDIUM:"medium",LOW:"low",OFF:"off"},"WebkitPresentationModes",0,eW],992617),a.i(992617);let e1=a=>new Promise(b=>setTimeout(b,a)),e2={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function e3(a){return String(a).replace(/[&<>"']/g,a=>e2[a])}let e4={en:{"Start airplay":"Start airplay","Stop airplay":"Stop airplay",Audio:"Audio",Captions:"Captions","Enable captions":"Enable captions","Disable captions":"Disable captions","Start casting":"Start casting","Stop casting":"Stop casting","Enter fullscreen mode":"Enter fullscreen mode","Exit fullscreen mode":"Exit fullscreen mode",Mute:"Mute",Unmute:"Unmute",Loop:"Loop","Enter picture in picture mode":"Enter picture in picture mode","Exit picture in picture mode":"Exit picture in picture mode",Play:"Play",Pause:"Pause","Playback rate":"Playback rate","Playback rate {playbackRate}":"Playback rate {playbackRate}",Quality:"Quality","Seek backward":"Seek backward","Seek forward":"Seek forward",Settings:"Settings",Auto:"Auto","audio player":"audio player","video player":"video player",volume:"volume",seek:"seek","closed captions":"closed captions","current playback rate":"current playback rate","playback time":"playback time","media loading":"media loading",settings:"settings","audio tracks":"audio tracks",quality:"quality",play:"play",pause:"pause",mute:"mute",unmute:"unmute","chapter: {chapterName}":"chapter: {chapterName}",live:"live",Off:"Off","start airplay":"start airplay","stop airplay":"stop airplay","start casting":"start casting","stop casting":"stop casting","enter fullscreen mode":"enter fullscreen mode","exit fullscreen mode":"exit fullscreen mode","enter picture in picture mode":"enter picture in picture mode","exit picture in picture mode":"exit picture in picture mode","seek to live":"seek to live","playing live":"playing live","seek back {seekOffset} seconds":"seek back {seekOffset} seconds","seek forward {seekOffset} seconds":"seek forward {seekOffset} seconds","Network Error":"Network Error","Decode Error":"Decode Error","Source Not Supported":"Source Not Supported","Encryption Error":"Encryption Error","A network error caused the media download to fail.":"A network error caused the media download to fail.","A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.","An unsupported error occurred. The server or network failed, or your browser does not support this format.":"An unsupported error occurred. The server or network failed, or your browser does not support this format.","The media is encrypted and there are no keys to decrypt it.":"The media is encrypted and there are no keys to decrypt it.",hour:"hour",hours:"hours",minute:"minute",minutes:"minutes",second:"second",seconds:"seconds","{time} remaining":"{time} remaining","{currentTime} of {totalTime}":"{currentTime} of {totalTime}","video not loaded, unknown time.":"video not loaded, unknown time."}},e5=(null==(k4=globalThis.navigator)?void 0:k4.language)||"en",e6=(a,b={})=>(a=>{var b,c,d;let[e]=e5.split("-");return(null==(b=e4[e5])?void 0:b[a])||(null==(c=e4[e])?void 0:c[a])||(null==(d=e4.en)?void 0:d[a])||a})(a).replace(/\{(\w+)\}/g,(a,c)=>c in b?String(b[c]):`{${c}}`),e7=[{singular:"hour",plural:"hours"},{singular:"minute",plural:"minutes"},{singular:"second",plural:"seconds"}],e8=(a,b)=>{let c=1===a?e6(e7[b].singular):e6(e7[b].plural);return`${a} ${c}`},e9=a=>{if(!e_(a))return"";let b=Math.abs(a),c=b!==a,d=[Math.floor(b/3600),Math.floor(b/60%60),Math.floor(b%60)].map((a,b)=>a&&e8(a,b)).filter(a=>a).join(", ")||e8(0,2);return c?e6("{time} remaining",{time:d}):d};function fa(a,b){let c=!1;a<0&&(c=!0,a=0-a);let d=Math.floor((a=a<0?0:a)%60),e=Math.floor(a/60%60),f=Math.floor(a/3600),g=Math.floor(b/60%60),h=Math.floor(b/3600);return(isNaN(a)||1/0===a)&&(f=e=d="0"),e=(((f=f>0||h>0?f+":":"")||g>=10)&&e<10?"0"+e:e)+":",(c?"-":"")+f+e+(d=d<10?"0"+d:d)}let fb=Object.freeze({length:0,start(a){let b=a>>>0;if(b>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${b}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(a){let b=a>>>0;if(b>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${b}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});a.s(["emptyTimeRanges",0,fb,"formatAsTimePhrase",0,e9,"formatTime",0,fa,"serializeTimeRanges",0,function(a=fb){return Array.from(a).map((b,c)=>[Number(a.start(c).toFixed(3)),Number(a.end(c).toFixed(3))].join(":")).join(" ")}],538333),a.i(538333);class fc{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}}class fd extends fc{}class fe extends fd{constructor(){super(...arguments),this.role=null}}let ff={createElement:function(){return new fg.HTMLElement},createElementNS:function(){return new fg.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent:a=>!1},fg={ResizeObserver:class{observe(){}unobserve(){}disconnect(){}},document:ff,Node:fd,Element:fe,HTMLElement:class extends fe{constructor(){super(...arguments),this.innerHTML=""}get content(){return new fg.DocumentFragment}},DocumentFragment:class extends fc{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem:a=>null,setItem(a,b){},removeItem(a){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return""}},matchMedia:a=>({matches:!1,media:a}),DOMParser:class{parseFromString(a,b){return{body:{textContent:a}}}}},fh="global"in globalThis&&(null==globalThis?void 0:globalThis.global)===globalThis||"u"<typeof window||void 0===window.customElements,fi=Object.keys(fg).every(a=>a in globalThis),fj=fh&&!fi?fg:globalThis,fk=fh&&!fi?ff:globalThis.document,fl=new WeakMap,fm=a=>{let b=fl.get(a);return b||fl.set(a,b=new Set),b},fn=new fj.ResizeObserver(a=>{for(let b of a)for(let a of fm(b.target))a(b)});function fo(a,b){fm(a).add(b),fn.observe(a)}function fp(a,b){let c=fm(a);c.delete(b),c.size||fn.unobserve(a)}function fq(a){let b={};for(let c of a)b[c.name]=c.value;return b}function fr(a){var b;return null!=(b=fs(a))?b:fw(a,"media-controller")}function fs(a){var b;let{MEDIA_CONTROLLER:c}=eK,d=a.getAttribute(c);if(d)return null==(b=fy(a))?void 0:b.getElementById(d)}let ft=(a,b,c=".value")=>{let d=a.querySelector(c);d&&(d.textContent=b)},fu=(a,b)=>{let c,d;return(c=`slot[name="${b}"]`,!(d=a.shadowRoot.querySelector(c))?[]:d.children)[0]},fv=(a,b)=>!!a&&!!b&&(null!=a&&!!a.contains(b)||fv(a,b.getRootNode().host)),fw=(a,b)=>{if(!a)return null;let c=a.closest(b);return c||fw(a.getRootNode().host,b)};function fx(a=document){var b;let c=null==a?void 0:a.activeElement;return c?null!=(b=fx(c.shadowRoot))?b:c:null}function fy(a){var b;let c=null==(b=null==a?void 0:a.getRootNode)?void 0:b.call(a);return c instanceof ShadowRoot||c instanceof Document?c:null}function fz(a,{depth:b=3,checkOpacity:c=!0,checkVisibilityCSS:d=!0}={}){if(a.checkVisibility)return a.checkVisibility({checkOpacity:c,checkVisibilityCSS:d});let e=a;for(;e&&b>0;){let a=getComputedStyle(e);if(c&&"0"===a.opacity||d&&"hidden"===a.visibility||"none"===a.display)return!1;e=e.parentElement,b--}return!0}function fA(a,b){let c=function(a,b){var c,d;let e;for(e of null!=(c=a.querySelectorAll("style:not([media])"))?c:[]){let a;try{a=null==(d=e.sheet)?void 0:d.cssRules}catch{continue}for(let c of null!=a?a:[])if(b(c.selectorText))return c}}(a,a=>a===b);return c||fB(a,b)}function fB(a,b){var c,d;let e=null!=(c=a.querySelectorAll("style:not([media])"))?c:[],f=null==e?void 0:e[e.length-1];if(!(null==f?void 0:f.sheet))return console.warn("Media Chrome: No style sheet found on style tag of",a),{style:{setProperty:()=>{},removeProperty:()=>"",getPropertyValue:()=>""}};let g=null==f?void 0:f.sheet.insertRule(`${b}{}`,f.sheet.cssRules.length);return null==(d=f.sheet.cssRules)?void 0:d[g]}function fC(a,b,c=0/0){let d=a.getAttribute(b);return null!=d?+d:c}function fD(a,b,c){let d=+c;if(null==c||Number.isNaN(d)){a.hasAttribute(b)&&a.removeAttribute(b);return}fC(a,b,void 0)!==d&&a.setAttribute(b,`${d}`)}function fE(a,b){return a.hasAttribute(b)}function fF(a,b,c){if(null==c){a.hasAttribute(b)&&a.removeAttribute(b);return}fE(a,b)!=c&&a.toggleAttribute(b,c)}function fG(a,b,c=null){var d;return null!=(d=a.getAttribute(b))?d:c}function fH(a,b,c){if(null==c){a.hasAttribute(b)&&a.removeAttribute(b);return}let d=`${c}`;fG(a,b,void 0)!==d&&a.setAttribute(b,d)}var fI=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},fJ=(a,b,c)=>(fI(a,b,"read from private field"),c?c.call(a):b.get(a)),fK=(a,b,c,d)=>(fI(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c);class fL extends fj.HTMLElement{constructor(){super();var a=k5;if(a.has(this))throw TypeError("Cannot add the same private member more than once");if(a instanceof WeakSet?a.add(this):a.set(this,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}}static get observedAttributes(){return[eK.MEDIA_CONTROLLER,eN.MEDIA_PAUSED]}attributeChangedCallback(a,b,c){var d,e,f,g,h;a===eK.MEDIA_CONTROLLER&&(b&&(null==(e=null==(d=fJ(this,k5))?void 0:d.unassociateElement)||e.call(d,this),fK(this,k5,null)),c&&this.isConnected&&(fK(this,k5,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=fJ(this,k5))?void 0:g.associateElement)||h.call(g,this)))}connectedCallback(){var a,b,c,d;let e;this.tabIndex=-1,this.setAttribute("aria-hidden","true"),fK(this,k5,(c=this,(e=c.getAttribute(eK.MEDIA_CONTROLLER))?null==(d=c.getRootNode())?void 0:d.getElementById(e):fw(c,"media-controller"))),this.getAttribute(eK.MEDIA_CONTROLLER)&&(null==(b=null==(a=fJ(this,k5))?void 0:a.associateElement)||b.call(a,this)),fJ(this,k5)&&(fJ(this,k5).addEventListener("pointerdown",this),fJ(this,k5).addEventListener("click",this),fJ(this,k5).hasAttribute("tabindex")||(fJ(this,k5).tabIndex=0))}disconnectedCallback(){var a,b,c,d;this.getAttribute(eK.MEDIA_CONTROLLER)&&(null==(b=null==(a=fJ(this,k5))?void 0:a.unassociateElement)||b.call(a,this)),null==(c=fJ(this,k5))||c.removeEventListener("pointerdown",this),null==(d=fJ(this,k5))||d.removeEventListener("click",this),fK(this,k5,null)}handleEvent(a){var b;let c=null==(b=a.composedPath())?void 0:b[0];if(["video","media-controller"].includes(null==c?void 0:c.localName)){if("pointerdown"===a.type)this._pointerType=a.pointerType;else if("click"===a.type){let{clientX:b,clientY:c}=a,{left:d,top:e,width:f,height:g}=this.getBoundingClientRect(),h=b-d,i=c-e;if(h<0||i<0||h>f||i>g||0===f&&0===g)return;let j=this._pointerType||"mouse";if(this._pointerType=void 0,j===eT.TOUCH)return void this.handleTap(a);if(j===eT.MOUSE||j===eT.PEN)return void this.handleMouseClick(a)}}}get mediaPaused(){return fE(this,eN.MEDIA_PAUSED)}set mediaPaused(a){fF(this,eN.MEDIA_PAUSED,a)}handleTap(a){}handleMouseClick(a){let b=this.mediaPaused?eJ.MEDIA_PLAY_REQUEST:eJ.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new fj.CustomEvent(b,{composed:!0,bubbles:!0}))}}k5=new WeakMap,fL.shadowRootOptions={mode:"open"},fL.getTemplateHTML=function(a){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `},fj.customElements.get("media-gesture-receiver")||fj.customElements.define("media-gesture-receiver",fL);var fM=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},fN=(a,b,c)=>(fM(a,b,"read from private field"),c?c.call(a):b.get(a)),fO=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},fP=(a,b,c,d)=>(fM(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),fQ=(a,b,c)=>(fM(a,b,"access private method"),c);let fR="audio",fS="autohide",fT="breakpoints",fU="gesturesdisabled",fV="keyboardcontrol",fW="noautohide",fX="userinactive",fY="autohideovercontrols",fZ=Object.values(eN);function f$(a,b){var c,d,e;if(!a.isConnected)return;let f=Object.fromEntries((null!=(c=a.getAttribute(fT))?c:"sm:384 md:576 lg:768 xl:960").split(/\s+/).map(a=>a.split(":"))),g=(d=f,e=b,Object.keys(d).filter(a=>e>=parseInt(d[a]))),h=!1;if(Object.keys(f).forEach(b=>{if(g.includes(b)){a.hasAttribute(`breakpoint${b}`)||(a.setAttribute(`breakpoint${b}`,""),h=!0);return}a.hasAttribute(`breakpoint${b}`)&&(a.removeAttribute(`breakpoint${b}`),h=!0)}),h){let b=new CustomEvent(eO.BREAKPOINTS_CHANGE,{detail:g});a.dispatchEvent(b)}a.breakpointsComputed||(a.breakpointsComputed=!0,a.dispatchEvent(new CustomEvent(eO.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}class f_ extends fj.HTMLElement{constructor(){if(super(),fO(this,le),fO(this,lg),fO(this,li),fO(this,lk),fO(this,lm),fO(this,k6,void 0),fO(this,k7,0),fO(this,k8,null),fO(this,k9,null),fO(this,la,void 0),this.breakpointsComputed=!1,fO(this,lb,a=>{let b=this.media;for(let c of a)if("childList"===c.type){for(let a of c.removedNodes){if("media"!=a.slot||c.target!=this)continue;let d=c.previousSibling&&c.previousSibling.previousElementSibling;if(d&&b){let b="media"!==d.slot;for(;null!==(d=d.previousSibling);)"media"==d.slot&&(b=!1);b&&this.mediaUnsetCallback(a)}else this.mediaUnsetCallback(a)}if(b)for(let a of c.addedNodes)a===b&&this.handleMediaUpdated(b)}}),fO(this,lc,!1),fO(this,ld,a=>{fN(this,lc)||(setTimeout(()=>{f$(a.target,a.contentRect.width),fP(this,lc,!1)},0),fP(this,lc,!0))}),fO(this,lo,void 0),fO(this,lp,()=>{if(!fN(this,lo).assignedElements({flatten:!0}).length){fN(this,k8)&&this.mediaUnsetCallback(fN(this,k8));return}this.handleMediaUpdated(this.media)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes),b=this.constructor.getTemplateHTML(a);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(b):this.shadowRoot.innerHTML=b}fP(this,k6,new MutationObserver(fN(this,lb)))}static get observedAttributes(){return[fS,fU].concat(fZ).filter(a=>![eN.MEDIA_RENDITION_LIST,eN.MEDIA_AUDIO_TRACK_LIST,eN.MEDIA_CHAPTERS_CUES,eN.MEDIA_WIDTH,eN.MEDIA_HEIGHT,eN.MEDIA_ERROR,eN.MEDIA_ERROR_MESSAGE].includes(a))}attributeChangedCallback(a,b,c){a.toLowerCase()==fS&&(this.autohide=c)}get media(){let a=this.querySelector(":scope > [slot=media]");return(null==a?void 0:a.nodeName)=="SLOT"&&(a=a.assignedElements({flatten:!0})[0]),a}async handleMediaUpdated(a){a&&(fP(this,k8,a),a.localName.includes("-")&&await fj.customElements.whenDefined(a.localName),this.mediaSetCallback(a))}connectedCallback(){var a;fN(this,k6).observe(this,{childList:!0,subtree:!0}),fo(this,fN(this,ld));let b=null!=this.getAttribute(fR)?e6("audio player"):e6("video player");this.setAttribute("role","region"),this.setAttribute("aria-label",b),this.handleMediaUpdated(this.media),this.setAttribute(fX,""),f$(this,this.getBoundingClientRect().width);let c=this.querySelector(":scope > slot[slot=media]");c&&(fP(this,lo,c),fN(this,lo).addEventListener("slotchange",fN(this,lp))),this.addEventListener("pointerdown",this),this.addEventListener("pointermove",this),this.addEventListener("pointerup",this),this.addEventListener("mouseleave",this),this.addEventListener("keyup",this),null==(a=fj.window)||a.addEventListener("mouseup",this)}disconnectedCallback(){var a;fp(this,fN(this,ld)),clearTimeout(fN(this,k9)),fN(this,k6).disconnect(),this.media&&this.mediaUnsetCallback(this.media),null==(a=fj.window)||a.removeEventListener("mouseup",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointermove",this),this.removeEventListener("pointerup",this),this.removeEventListener("mouseleave",this),this.removeEventListener("keyup",this),fN(this,lo)&&(fN(this,lo).removeEventListener("slotchange",fN(this,lp)),fP(this,lo,null)),fP(this,lc,!1)}mediaSetCallback(a){}mediaUnsetCallback(a){fP(this,k8,null)}handleEvent(a){switch(a.type){case"pointerdown":fP(this,k7,a.timeStamp);break;case"pointermove":fQ(this,le,lf).call(this,a);break;case"pointerup":fQ(this,lg,lh).call(this,a);break;case"mouseleave":fQ(this,li,lj).call(this);break;case"mouseup":this.removeAttribute(fV);break;case"keyup":fQ(this,lm,ln).call(this),this.setAttribute(fV,"")}}set autohide(a){let b=Number(a);fP(this,la,isNaN(b)?0:b)}get autohide(){return(void 0===fN(this,la)?2:fN(this,la)).toString()}get breakpoints(){return fG(this,fT)}set breakpoints(a){fH(this,fT,a)}get audio(){return fE(this,fR)}set audio(a){fF(this,fR,a)}get gesturesDisabled(){return fE(this,fU)}set gesturesDisabled(a){fF(this,fU,a)}get keyboardControl(){return fE(this,fV)}set keyboardControl(a){fF(this,fV,a)}get noAutohide(){return fE(this,fW)}set noAutohide(a){fF(this,fW,a)}get autohideOverControls(){return fE(this,fY)}set autohideOverControls(a){fF(this,fY,a)}get userInteractive(){return fE(this,fX)}set userInteractive(a){fF(this,fX,a)}}k6=new WeakMap,k7=new WeakMap,k8=new WeakMap,k9=new WeakMap,la=new WeakMap,lb=new WeakMap,lc=new WeakMap,ld=new WeakMap,le=new WeakSet,lf=function(a){if("mouse"!==a.pointerType&&a.timeStamp-fN(this,k7)<250)return;fQ(this,lk,ll).call(this),clearTimeout(fN(this,k9));let b=this.hasAttribute(fY);([this,this.media].includes(a.target)||b)&&fQ(this,lm,ln).call(this)},lg=new WeakSet,lh=function(a){if("touch"===a.pointerType){let b=!this.hasAttribute(fX);[this,this.media].includes(a.target)&&b?fQ(this,li,lj).call(this):fQ(this,lm,ln).call(this)}else a.composedPath().some(a=>["media-play-button","media-fullscreen-button"].includes(null==a?void 0:a.localName))&&fQ(this,lm,ln).call(this)},li=new WeakSet,lj=function(){if(0>fN(this,la)||this.hasAttribute(fX))return;this.setAttribute(fX,"");let a=new fj.CustomEvent(eO.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(a)},lk=new WeakSet,ll=function(){if(!this.hasAttribute(fX))return;this.removeAttribute(fX);let a=new fj.CustomEvent(eO.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(a)},lm=new WeakSet,ln=function(){fQ(this,lk,ll).call(this),clearTimeout(fN(this,k9));let a=parseInt(this.autohide);a<0||fP(this,k9,setTimeout(()=>{fQ(this,li,lj).call(this)},1e3*a))},lo=new WeakMap,lp=new WeakMap,f_.shadowRootOptions={mode:"open"},f_.getTemplateHTML=function(a){return`
    <style>
      
      :host([${eN.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${fR}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${fR}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${fR}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${fR}])[${fU}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${fR}])[${fU}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${fR}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${fR}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${fR}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${fR}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${fW}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${fX}]:not([${eN.MEDIA_PAUSED}]):not([${eN.MEDIA_IS_AIRPLAYING}]):not([${eN.MEDIA_IS_CASTING}]):not([${fR}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${fW}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${fX}]:not([${fW}]):not([${eN.MEDIA_PAUSED}]):not([${eN.MEDIA_IS_CASTING}]):not([${fR}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${fX}][${fY}]:not([${fW}]):not([${eN.MEDIA_PAUSED}]):not([${eN.MEDIA_IS_CASTING}]):not([${fR}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      
      :host(:not([${fR}])[${eN.MEDIA_HAS_PLAYED}]) slot[name=poster],
      :host(:not([${fR}])[${eN.MEDIA_STREAM_TYPE}="${eV.ON_DEMAND}"][${eN.MEDIA_HAS_SEEKED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${fL.shadowRootOptions.mode}">
          ${fL.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `},fj.customElements.get("media-container")||fj.customElements.define("media-container",f_);var f0=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},f1=(a,b,c)=>(f0(a,b,"read from private field"),c?c.call(a):b.get(a)),f2=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},f3=(a,b,c,d)=>(f0(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),f4=(a,b,c)=>(f0(a,b,"access private method"),c);let f5="open";class f6 extends fj.HTMLElement{constructor(){super(),f2(this,lt),f2(this,lv),f2(this,lx),f2(this,lz),f2(this,lB),f2(this,lD),f2(this,lq,!1),f2(this,lr,null),f2(this,ls,null)}static get observedAttributes(){return[f5,"anchor"]}get open(){return fE(this,f5)}set open(a){fF(this,f5,a)}handleEvent(a){switch(a.type){case"invoke":f4(this,lz,lA).call(this,a);break;case"focusout":f4(this,lB,lC).call(this,a);break;case"keydown":f4(this,lD,lE).call(this,a)}}connectedCallback(){f4(this,lt,lu).call(this),this.role||(this.role="dialog"),this.addEventListener("invoke",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this)}disconnectedCallback(){this.removeEventListener("invoke",this),this.removeEventListener("focusout",this),this.removeEventListener("keydown",this)}attributeChangedCallback(a,b,c){f4(this,lt,lu).call(this),a===f5&&c!==b&&(this.open?f4(this,lv,lw).call(this):f4(this,lx,ly).call(this))}focus(){f3(this,lr,fx());let a=!this.dispatchEvent(new Event("focus",{composed:!0,cancelable:!0})),b=!this.dispatchEvent(new Event("focusin",{composed:!0,bubbles:!0,cancelable:!0}));if(a||b)return;let c=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');null==c||c.focus()}get keysUsed(){return["Escape","Tab"]}}lq=new WeakMap,lr=new WeakMap,ls=new WeakMap,lt=new WeakSet,lu=function(){if(!f1(this,lq)&&(f3(this,lq,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a),queueMicrotask(()=>{let{style:a}=fA(this.shadowRoot,":host");a.setProperty("transition","display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in")})}},lv=new WeakSet,lw=function(){var a;null==(a=f1(this,ls))||a.setAttribute("aria-expanded","true"),this.dispatchEvent(new Event("open",{composed:!0,bubbles:!0})),this.addEventListener("transitionend",()=>this.focus(),{once:!0})},lx=new WeakSet,ly=function(){var a;null==(a=f1(this,ls))||a.setAttribute("aria-expanded","false"),this.dispatchEvent(new Event("close",{composed:!0,bubbles:!0}))},lz=new WeakSet,lA=function(a){f3(this,ls,a.relatedTarget),fv(this,a.relatedTarget)||(this.open=!this.open)},lB=new WeakSet,lC=function(a){var b;!fv(this,a.relatedTarget)&&(null==(b=f1(this,lr))||b.focus(),f1(this,ls)&&f1(this,ls)!==a.relatedTarget&&this.open&&(this.open=!1))},lD=new WeakSet,lE=function(a){var b,c,d,e,f;let{key:g,ctrlKey:h,altKey:i,metaKey:j}=a;h||i||j||this.keysUsed.includes(g)&&(a.preventDefault(),a.stopPropagation(),"Tab"===g?(a.shiftKey?null==(c=null==(b=this.previousElementSibling)?void 0:b.focus)||c.call(b):null==(e=null==(d=this.nextElementSibling)?void 0:d.focus)||e.call(d),this.blur()):"Escape"===g&&(null==(f=f1(this,lr))||f.focus(),this.open=!1))},f6.shadowRootOptions={mode:"open"},f6.getTemplateHTML=function(a){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(a)}
  `},f6.getSlotTemplateHTML=function(a){return`
    <slot id="content"></slot>
  `},fj.customElements.get("media-chrome-dialog")||fj.customElements.define("media-chrome-dialog",f6);var f7=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot read from private field");return c?c.call(a):b.get(a)},f8=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)};let f9="hotkeys",ga=[{keys:[{key:" ",label:"Space"},{key:"k"}],description:"Toggle Playback"},{keys:[{key:"m"}],description:"Toggle mute"},{keys:[{key:"f"}],description:"Toggle fullscreen"},{keys:[{key:"c"}],description:"Toggle captions or subtitles, if available"},{keys:[{key:"p"}],description:"Toggle Picture in Picture"},{keys:[{key:"ArrowLeft",label:"←"},{key:"j"}],description:"Seek back 10s"},{keys:[{key:"ArrowRight",label:"→"},{key:"l"}],description:"Seek forward 10s"},{keys:[{key:"ArrowUp",label:"↑"}],description:"Turn volume up"},{keys:[{key:"ArrowDown",label:"↓"}],description:"Turn volume down"},{keys:[{key:"<",label:"< (SHIFT+,)"}],description:"Decrease playback rate"},{keys:[{key:">",label:"> (SHIFT+.)"}],description:"Increase playback rate"},{keys:[{key:"shift+/",label:"SHIFT+/"}],description:"Show keyboard shortcuts"}];function gb(a){return" "===a?"nospace":`no${a.toLowerCase()}`}function gc(a){let b,c=(b=new Set(null==a?void 0:a.split(/\s+/)),ga.map(({keys:a,description:c})=>({keys:a.filter(({key:a})=>!b.has(gb(a))),description:c})).filter(({keys:a})=>a.length)).map(({keys:a,description:b})=>{let c=a.map(({key:a,label:b=a},c)=>c>0?`<span class="key-separator">or</span><span class="key">${b}</span>`:`<span class="key">${b}</span>`).join("");return`
        <tr>
          <td>
            <div class="key-combo">${c}</div>
          </td>
          <td class="description">${b}</td>
        </tr>
      `}).join("");return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${c}</table>
  `}class gd extends f6{constructor(){super(...arguments),f8(this,lF,a=>{var b;if(!this.open)return;let c=null==(b=this.shadowRoot)?void 0:b.querySelector("#content");if(!c)return;let d=a.composedPath(),e=d[0]===this||d.includes(this),f=d.includes(c);e&&!f&&(this.open=!1)}),f8(this,lG,a=>{if(!this.open)return;let b=a.shiftKey&&("/"===a.key||"?"===a.key);"Escape"!==a.key&&!b||a.ctrlKey||a.altKey||a.metaKey||(this.open=!1,a.preventDefault(),a.stopPropagation())})}static get observedAttributes(){return[...super.observedAttributes,f9]}get hotkeys(){var a;return null!=(a=fG(this,f9))?a:void 0}set hotkeys(a){fH(this,f9,a)}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener("click",f7(this,lF)),document.addEventListener("keydown",f7(this,lG)))}disconnectedCallback(){this.removeEventListener("click",f7(this,lF)),document.removeEventListener("keydown",f7(this,lG))}attributeChangedCallback(a,b,c){var d;if(super.attributeChangedCallback(a,b,c),"open"===a)this.open?(this.addEventListener("click",f7(this,lF)),document.addEventListener("keydown",f7(this,lG))):(this.removeEventListener("click",f7(this,lF)),document.removeEventListener("keydown",f7(this,lG)));else if(a===f9&&c!==b){let a=null==(d=this.shadowRoot)?void 0:d.querySelector("#content");a&&(a.innerHTML=gc(c))}}}lF=new WeakMap,lG=new WeakMap,gd.getSlotTemplateHTML=function(a){return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${gc(a[f9])}
    </slot>
  `},fj.customElements.get("media-keyboard-shortcuts-dialog")||fj.customElements.define("media-keyboard-shortcuts-dialog",gd);var ge=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},gf=(a,b,c)=>(ge(a,b,"read from private field"),c?c.call(a):b.get(a)),gg=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},gh=(a,b,c,d)=>(ge(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c);class gi{constructor(a,b,{defaultValue:c}={defaultValue:void 0}){gg(this,lL),gg(this,lH,void 0),gg(this,lI,void 0),gg(this,lJ,void 0),gg(this,lK,new Set),gh(this,lH,a),gh(this,lI,b),gh(this,lJ,new Set(c))}[Symbol.iterator](){return gf(this,lL,lM).values()}get length(){return gf(this,lL,lM).size}get value(){var a;return null!=(a=[...gf(this,lL,lM)].join(" "))?a:""}set value(a){var b;a!==this.value&&(gh(this,lK,new Set),this.add(...null!=(b=null==a?void 0:a.split(" "))?b:[]))}toString(){return this.value}item(a){return[...gf(this,lL,lM)][a]}values(){return gf(this,lL,lM).values()}forEach(a,b){gf(this,lL,lM).forEach(a,b)}add(...a){var b,c;a.forEach(a=>gf(this,lK).add(a)),(""!==this.value||(null==(b=gf(this,lH))?void 0:b.hasAttribute(`${gf(this,lI)}`)))&&(null==(c=gf(this,lH))||c.setAttribute(`${gf(this,lI)}`,`${this.value}`))}remove(...a){var b;a.forEach(a=>gf(this,lK).delete(a)),null==(b=gf(this,lH))||b.setAttribute(`${gf(this,lI)}`,`${this.value}`)}contains(a){return gf(this,lL,lM).has(a)}toggle(a,b){if(void 0!==b)if(b)return this.add(a),!0;else return this.remove(a),!1;return this.contains(a)?(this.remove(a),!1):(this.add(a),!0)}replace(a,b){return this.remove(a),this.add(b),a===b}}lH=new WeakMap,lI=new WeakMap,lJ=new WeakMap,lK=new WeakMap,lL=new WeakSet,lM=function(){return gf(this,lK).size?gf(this,lK):gf(this,lJ)};let gj=(a="")=>{let[b,c,d]=a.split(":"),e=void 0!==d?decodeURIComponent(d):void 0;return{kind:"cc"===b?eR.CAPTIONS:eR.SUBTITLES,language:c,label:e}},gk=(a="",b={})=>((a="")=>a.split(/\s+/))(a).map(a=>{let c=gj(a);return{...b,...c}}),gl=a=>a?Array.isArray(a)?a.map(a=>"string"==typeof a?gj(a):a):"string"==typeof a?gk(a):[a]:[],gm=({kind:a,label:b,language:c}={kind:"subtitles"})=>`${"captions"===a?"cc":"sb"}:${c}:${encodeURIComponent(null!=b?b:"")}`,gn=(a=[])=>Array.prototype.map.call(a,gm).join(" "),go=a=>{let b=Object.entries(a).map(([a,b])=>c=>c[a]===b);return a=>b.every(b=>b(a))},gp=(a,b=[],c=[])=>{let d=gl(c).map(go);Array.from(b).filter(a=>d.some(b=>b(a))).forEach(b=>{b.mode=a})},gq=(a,b=()=>!0)=>{if(!(null==a?void 0:a.textTracks))return[];let c="function"==typeof b?b:go(b);return Array.from(a.textTracks).filter(c)},gr=a=>{var b;return!!(null==(b=a.mediaSubtitlesShowing)?void 0:b.length)||a.hasAttribute(eN.MEDIA_SUBTITLES_SHOWING)},gs="exitFullscreen"in fk?"exitFullscreen":"webkitExitFullscreen"in fk?"webkitExitFullscreen":"webkitCancelFullScreen"in fk?"webkitCancelFullScreen":void 0,gt="fullscreenElement"in fk?"fullscreenElement":"webkitFullscreenElement"in fk?"webkitFullscreenElement":void 0,gu="fullscreenEnabled"in fk?"fullscreenEnabled":"webkitFullscreenEnabled"in fk?"webkitFullscreenEnabled":void 0,gv=()=>{var a;return c||(c=null==(a=null==fk?void 0:fk.createElement)?void 0:a.call(fk,"video"))},gw=/.*Version\/.*Safari\/.*/.test(fj.navigator.userAgent),gx=(a=gv())=>(!fj.matchMedia("(display-mode: standalone)").matches||!gw)&&"function"==typeof(null==a?void 0:a.requestPictureInPicture),gy=(a=gv())=>(a=>{let{documentElement:b,media:c}=a;return!!(null==b?void 0:b[gu])||c&&"webkitSupportsFullscreen"in c})({documentElement:fk,media:a}),gz=gy(),gA=gx(),gB=!!fj.WebKitPlaybackTargetAvailabilityEvent,gC=!!fj.chrome,gD=a=>gq(a.media,a=>[eR.SUBTITLES,eR.CAPTIONS].includes(a.kind)).sort((a,b)=>a.kind>=b.kind?1:-1),gE=a=>gq(a.media,a=>a.mode===eS.SHOWING&&[eR.SUBTITLES,eR.CAPTIONS].includes(a.kind)),gF=(a,b)=>{let c=gD(a),d=gE(a),e=!!d.length;if(c.length){if(!1===b||e&&!0!==b)gp(eS.DISABLED,c,d);else if(!0===b||!e&&!1!==b){let b=c[0],{options:e}=a;if(!(null==e?void 0:e.noSubtitlesLangPref)){let a=fj.localStorage.getItem("media-chrome-pref-subtitles-lang"),d=a?[a,...fj.navigator.languages]:fj.navigator.languages,e=c.filter(a=>d.some(b=>a.language.toLowerCase().startsWith(b.split("-")[0]))).sort((a,b)=>d.findIndex(b=>a.language.toLowerCase().startsWith(b.split("-")[0]))-d.findIndex(a=>b.language.toLowerCase().startsWith(a.split("-")[0])));e[0]&&(b=e[0])}let{language:f,label:g,kind:h}=b;gp(eS.DISABLED,c,d),gp(eS.SHOWING,c,[{language:f,label:g,kind:h}])}}},gG=(a,b)=>a===b||null!=a&&null!=b&&typeof a==typeof b&&(!!("number"==typeof a&&Number.isNaN(a)&&Number.isNaN(b))||"object"==typeof a&&(Array.isArray(a)?gH(a,b):Object.entries(a).every(([a,c])=>a in b&&gG(c,b[a])))),gH=(a,b)=>{let c=Array.isArray(a),d=Array.isArray(b);return c===d&&(!c&&!d||a.length===b.length&&a.every((a,c)=>gG(a,b[c])))},gI=Object.values(eV),gJ=(async(a=gv())=>{let b,c;if(!a)return!1;let d=a.volume;a.volume=d/2+.1;let e=new AbortController,f=await Promise.race([(b=a,c=e.signal,new Promise(a=>{b.addEventListener("volumechange",()=>a(!0),{signal:c})})),(async(a,b)=>{for(let c=0;c<10;c++){if(a.volume===b)return!1;await e1(10)}return a.volume!==b})(a,d)]);return e.abort(),f})().then(a=>d=a),gK=new fj.DOMParser,gL={mediaError:{get(a,b){let{media:c}=a;if((null==b?void 0:b.type)!=="playing")return null==c?void 0:c.error},mediaEvents:["emptied","error","playing"]},mediaErrorCode:{get(a,b){var c;let{media:d}=a;if((null==b?void 0:b.type)!=="playing")return null==(c=null==d?void 0:d.error)?void 0:c.code},mediaEvents:["emptied","error","playing"]},mediaErrorMessage:{get(a,b){var c,d;let{media:e}=a;if((null==b?void 0:b.type)!=="playing")return null!=(d=null==(c=null==e?void 0:e.error)?void 0:c.message)?d:""},mediaEvents:["emptied","error","playing"]},mediaWidth:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.videoWidth)?b:0},mediaEvents:["resize"]},mediaHeight:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.videoHeight)?b:0},mediaEvents:["resize"]},mediaPaused:{get(a){var b;let{media:c}=a;return null==(b=null==c?void 0:c.paused)||b},set(a,b){var c;let{media:d}=b;d&&(a?d.pause():null==(c=d.play())||c.catch(()=>{}))},mediaEvents:["play","playing","pause","emptied"]},mediaHasPlayed:{get(a,b){let{media:c}=a;return!!c&&(b?"playing"===b.type:!c.paused)},mediaEvents:["playing","emptied"]},mediaHasSeeked:{get(a,b){let{media:c}=a;return!!c&&(b?"seeking"===b.type:!!c.seeking)},mediaEvents:["seeking","emptied"]},mediaEnded:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.ended)&&b},mediaEvents:["seeked","ended","emptied"]},mediaPlaybackRate:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.playbackRate)?b:1},set(a,b){let{media:c}=b;!c||Number.isFinite(+a)&&(c.playbackRate=+a)},mediaEvents:["ratechange","loadstart"]},mediaMuted:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.muted)&&b},set(a,b){let{media:c,options:{noMutedPref:d}={}}=b;if(c){c.muted=a;try{let b=null!==fj.localStorage.getItem("media-chrome-pref-muted"),e=c.hasAttribute("muted");if(d){b&&fj.localStorage.removeItem("media-chrome-pref-muted");return}if(e&&!b)return;fj.localStorage.setItem("media-chrome-pref-muted",a?"true":"false")}catch(a){console.debug("Error setting muted pref",a)}}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(a,b)=>{let{options:{noMutedPref:c}}=b,{media:d}=b;if(d&&!d.muted&&!c)try{let c="true"===fj.localStorage.getItem("media-chrome-pref-muted");gL.mediaMuted.set(c,b),a(c)}catch(a){console.debug("Error getting muted pref",a)}}]},mediaLoop:{get(a){let{media:b}=a;return null==b?void 0:b.loop},set(a,b){let{media:c}=b;c&&(c.loop=a)},mediaEvents:["medialooprequest"]},mediaVolume:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.volume)?b:1},set(a,b){let{media:c,options:{noVolumePref:d}={}}=b;if(c){try{null==a?fj.localStorage.removeItem("media-chrome-pref-volume"):c.hasAttribute("muted")||d||fj.localStorage.setItem("media-chrome-pref-volume",a.toString())}catch(a){console.debug("Error setting volume pref",a)}Number.isFinite(+a)&&(c.volume=+a)}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(a,b)=>{let{options:{noVolumePref:c}}=b;if(!c)try{let{media:c}=b;if(!c)return;let d=fj.localStorage.getItem("media-chrome-pref-volume");if(null==d)return;gL.mediaVolume.set(+d,b),a(+d)}catch(a){console.debug("Error getting volume pref",a)}}]},mediaVolumeLevel:{get(a){let{media:b}=a;return void 0===(null==b?void 0:b.volume)?"high":b.muted||0===b.volume?"off":b.volume<.5?"low":b.volume<.75?"medium":"high"},mediaEvents:["volumechange"]},mediaCurrentTime:{get(a){var b;let{media:c}=a;return null!=(b=null==c?void 0:c.currentTime)?b:0},set(a,b){let{media:c}=b;c&&e_(a)&&(c.currentTime=a)},mediaEvents:["timeupdate","loadedmetadata","seeking"]},mediaDuration:{get(a){let{media:b,options:{defaultDuration:c}={}}=a;return c&&(!b||!b.duration||Number.isNaN(b.duration)||!Number.isFinite(b.duration))?c:Number.isFinite(null==b?void 0:b.duration)?b.duration:0/0},mediaEvents:["durationchange","loadedmetadata","emptied"]},mediaLoading:{get(a){let{media:b}=a;return(null==b?void 0:b.readyState)<3},mediaEvents:["waiting","playing","emptied"]},mediaSeekable:{get(a){var b;let{media:c}=a;if(!(null==(b=null==c?void 0:c.seekable)?void 0:b.length))return;let d=c.seekable.start(0),e=c.seekable.end(c.seekable.length-1);if(d||e)return[Number(d.toFixed(3)),Number(e.toFixed(3))]},mediaEvents:["loadedmetadata","emptied","progress","seekablechange"]},mediaBuffered:{get(a){var b;let{media:c}=a,d=null!=(b=null==c?void 0:c.buffered)?b:[];return Array.from(d).map((a,b)=>[Number(d.start(b).toFixed(3)),Number(d.end(b).toFixed(3))])},mediaEvents:["progress","emptied"]},mediaStreamType:{get(a){let{media:b,options:{defaultStreamType:c}={}}=a,d=[eV.LIVE,eV.ON_DEMAND].includes(c)?c:void 0;if(!b)return d;let{streamType:e}=b;if(gI.includes(e))return e===eV.UNKNOWN?d:e;let f=b.duration;return 1/0===f?eV.LIVE:Number.isFinite(f)?eV.ON_DEMAND:d},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange"]},mediaTargetLiveWindow:{get(a){let{media:b}=a;if(!b)return 0/0;let{targetLiveWindow:c}=b,d=gL.mediaStreamType.get(a);return(null==c||Number.isNaN(c))&&d===eV.LIVE?0:c},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange","targetlivewindowchange"]},mediaTimeIsLive:{get(a){let{media:b,options:{liveEdgeOffset:c=10}={}}=a;if(!b)return!1;if("number"==typeof b.liveEdgeStart)return!Number.isNaN(b.liveEdgeStart)&&b.currentTime>=b.liveEdgeStart;if(gL.mediaStreamType.get(a)!==eV.LIVE)return!1;let d=b.seekable;if(!d)return!0;if(!d.length)return!1;let e=d.end(d.length-1)-c;return b.currentTime>=e},mediaEvents:["playing","timeupdate","progress","waiting","emptied"]},mediaSubtitlesList:{get:a=>gD(a).map(({kind:a,label:b,language:c})=>({kind:a,label:b,language:c})),mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack"]},mediaSubtitlesShowing:{get:a=>gE(a).map(({kind:a,label:b,language:c})=>({kind:a,label:b,language:c})),mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(a,b)=>{var c,d;let{media:e,options:f}=b;if(!e)return;let g=a=>{var c;f.defaultSubtitles&&(a&&![eR.CAPTIONS,eR.SUBTITLES].includes(null==(c=null==a?void 0:a.track)?void 0:c.kind)||gF(b,!0))};return e.addEventListener("loadstart",g),null==(c=e.textTracks)||c.addEventListener("addtrack",g),null==(d=e.textTracks)||d.addEventListener("removetrack",g),()=>{var a,b;e.removeEventListener("loadstart",g),null==(a=e.textTracks)||a.removeEventListener("addtrack",g),null==(b=e.textTracks)||b.removeEventListener("removetrack",g)}}]},mediaChaptersCues:{get(a){var b;let{media:c}=a;if(!c)return[];let[d]=gq(c,{kind:eR.CHAPTERS});return Array.from(null!=(b=null==d?void 0:d.cues)?b:[]).map(({text:a,startTime:b,endTime:c})=>({text:a&&gK.parseFromString(a,"text/html").body.textContent||a,startTime:b,endTime:c}))},mediaEvents:["loadstart","loadedmetadata"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(a,b)=>{var c;let{media:d}=b;if(!d)return;let e=d.querySelector('track[kind="chapters"][default][src]'),f=null==(c=d.shadowRoot)?void 0:c.querySelector(':is(video,audio) > track[kind="chapters"][default][src]');return null==e||e.addEventListener("load",a),null==f||f.addEventListener("load",a),()=>{null==e||e.removeEventListener("load",a),null==f||f.removeEventListener("load",a)}}]},mediaIsPip:{get(a){var b,c;let{media:d,documentElement:e}=a;if(!d||!e||!e.pictureInPictureElement)return!1;if(e.pictureInPictureElement===d)return!0;if(e.pictureInPictureElement instanceof HTMLMediaElement)return!!(null==(b=d.localName)?void 0:b.includes("-"))&&fv(d,e.pictureInPictureElement);if(e.pictureInPictureElement.localName.includes("-")){let a=e.pictureInPictureElement.shadowRoot;for(;null==a?void 0:a.pictureInPictureElement;){if(a.pictureInPictureElement===d)return!0;a=null==(c=a.pictureInPictureElement)?void 0:c.shadowRoot}}return!1},set(a,b){let{media:c}=b;if(c)if(a){if(!fk.pictureInPictureEnabled)return void console.warn("MediaChrome: Picture-in-picture is not enabled");if(!c.requestPictureInPicture)return void console.warn("MediaChrome: The current media does not support picture-in-picture");let a=()=>{console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.")};c.requestPictureInPicture().catch(b=>{if(11===b.code){if(!c.src)return void console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a src set.");if(0===c.readyState&&"none"===c.preload){let b=()=>{c.removeEventListener("loadedmetadata",d),c.preload="none"},d=()=>{c.requestPictureInPicture().catch(a),b()};c.addEventListener("loadedmetadata",d),c.preload="metadata",setTimeout(()=>{0===c.readyState&&a(),b()},1e3)}else throw b}else throw b})}else fk.pictureInPictureElement&&fk.exitPictureInPicture()},mediaEvents:["enterpictureinpicture","leavepictureinpicture"]},mediaRenditionList:{get(a){var b;let{media:c}=a;return[...null!=(b=null==c?void 0:c.videoRenditions)?b:[]].map(a=>({...a}))},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaRenditionSelected:{get(a){var b,c,d;let{media:e}=a;return null==(d=null==(c=null==e?void 0:e.videoRenditions)?void 0:c[null==(b=e.videoRenditions)?void 0:b.selectedIndex])?void 0:d.id},set(a,b){let{media:c}=b;if(!(null==c?void 0:c.videoRenditions))return void console.warn("MediaController: Rendition selection not supported by this media.");let d=Array.prototype.findIndex.call(c.videoRenditions,b=>b.id==a);c.videoRenditions.selectedIndex!=d&&(c.videoRenditions.selectedIndex=d)},mediaEvents:["emptied"],videoRenditionsEvents:["addrendition","removerendition","change"]},mediaAudioTrackList:{get(a){var b;let{media:c}=a;return[...null!=(b=null==c?void 0:c.audioTracks)?b:[]]},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaAudioTrackEnabled:{get(a){var b,c;let{media:d}=a;return null==(c=[...null!=(b=null==d?void 0:d.audioTracks)?b:[]].find(a=>a.enabled))?void 0:c.id},set(a,b){let{media:c}=b;if(!(null==c?void 0:c.audioTracks))return void console.warn("MediaChrome: Audio track selection not supported by this media.");for(let b of c.audioTracks)b.enabled=a==b.id},mediaEvents:["emptied"],audioTracksEvents:["addtrack","removetrack","change"]},mediaIsFullscreen:{get:a=>(a=>{var b;let{media:c,documentElement:d,fullscreenElement:e=c}=a;if(!c||!d)return!1;let f=(a=>{let{documentElement:b,media:c}=a,d=null==b?void 0:b[gt];return!d&&"webkitDisplayingFullscreen"in c&&"webkitPresentationMode"in c&&c.webkitDisplayingFullscreen&&c.webkitPresentationMode===eW.FULLSCREEN?c:d})(a);if(!f)return!1;if(f===e||f===c)return!0;if(f.localName.includes("-")){let a=f.shadowRoot;if(!(gt in a))return fv(f,e);for(;null==a?void 0:a[gt];){if(a[gt]===e)return!0;a=null==(b=a[gt])?void 0:b.shadowRoot}}return!1})(a),set(a,b,c){var d,e;a?((a=>{var b;let{media:c,fullscreenElement:d}=a;try{let a=d&&"requestFullscreen"in d?"requestFullscreen":d&&"webkitRequestFullScreen"in d?"webkitRequestFullScreen":void 0;if(a){let c=null==(b=d[a])?void 0:b.call(d);if(c instanceof Promise)return c.catch(()=>{})}else(null==c?void 0:c.webkitEnterFullscreen)?c.webkitEnterFullscreen():(null==c?void 0:c.requestFullscreen)&&c.requestFullscreen()}catch(a){console.error(a)}})(b),!c.detail||(null==(d=b.media)?void 0:d.inert)||null==(e=b.media)||e.focus()):(a=>{var b;let{documentElement:c}=a;if(gs){let a=null==(b=null==c?void 0:c[gs])?void 0:b.call(c);if(a instanceof Promise)return a.catch(()=>{})}})(b)},rootEvents:["fullscreenchange","webkitfullscreenchange"],mediaEvents:["webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"]},mediaIsCasting:{get(a){var b;let{media:c}=a;return!!(null==c?void 0:c.remote)&&(null==(b=c.remote)?void 0:b.state)!=="disconnected"&&"connected"===c.remote.state},set(a,b){var c,d;let{media:e}=b;if(e&&(!a||(null==(c=e.remote)?void 0:c.state)==="disconnected")&&(a||(null==(d=e.remote)?void 0:d.state)==="connected")){if("function"!=typeof e.remote.prompt)return void console.warn("MediaChrome: Casting is not supported in this environment");e.remote.prompt().catch(()=>{})}},remoteEvents:["connect","connecting","disconnect"]},mediaIsAirplaying:{get:()=>!1,set(a,b){let{media:c}=b;if(c){if(!(c.webkitShowPlaybackTargetPicker&&fj.WebKitPlaybackTargetAvailabilityEvent))return void console.error("MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment");c.webkitShowPlaybackTargetPicker()}},mediaEvents:["webkitcurrentplaybacktargetiswirelesschanged"]},mediaFullscreenUnavailable:{get(a){let{media:b}=a;if(!gz||!gy(b))return eU.UNSUPPORTED}},mediaPipUnavailable:{get(a){let{media:b}=a;return gA&&gx(b)?(null==b?void 0:b.disablePictureInPicture)?eU.UNAVAILABLE:void 0:eU.UNSUPPORTED}},mediaVolumeUnavailable:{get(a){let{media:b}=a;if(!1===d||(null==b?void 0:b.volume)==void 0)return eU.UNSUPPORTED},stateOwnersUpdateHandlers:[a=>{null==d&&gJ.then(b=>a(b?void 0:eU.UNSUPPORTED))}]},mediaCastUnavailable:{get(a,{availability:b="not-available"}={}){var c;let{media:d}=a;return gC&&(null==(c=null==d?void 0:d.remote)?void 0:c.state)?null!=b&&"available"!==b?eU.UNAVAILABLE:void 0:eU.UNSUPPORTED},stateOwnersUpdateHandlers:[(a,b)=>{var c;let{media:d}=b;if(d)return d.disableRemotePlayback||d.hasAttribute("disableremoteplayback")||null==(c=null==d?void 0:d.remote)||c.watchAvailability(b=>{a({availability:b?"available":"not-available"})}).catch(b=>{"NotSupportedError"===b.name?a({availability:null}):a({availability:"not-available"})}),()=>{var a;null==(a=null==d?void 0:d.remote)||a.cancelWatchAvailability().catch(()=>{})}}]},mediaAirplayUnavailable:{get:(a,b)=>gB?(null==b?void 0:b.availability)==="not-available"?eU.UNAVAILABLE:void 0:eU.UNSUPPORTED,mediaEvents:["webkitplaybacktargetavailabilitychanged"],stateOwnersUpdateHandlers:[(a,b)=>{var c;let{media:d}=b;if(d)return d.disableRemotePlayback||d.hasAttribute("disableremoteplayback")||null==(c=null==d?void 0:d.remote)||c.watchAvailability(b=>{a({availability:b?"available":"not-available"})}).catch(b=>{"NotSupportedError"===b.name?a({availability:null}):a({availability:"not-available"})}),()=>{var a;null==(a=null==d?void 0:d.remote)||a.cancelWatchAvailability().catch(()=>{})}}]},mediaRenditionUnavailable:{get(a){var b;let{media:c}=a;return(null==c?void 0:c.videoRenditions)?(null==(b=c.videoRenditions)?void 0:b.length)?void 0:eU.UNAVAILABLE:eU.UNSUPPORTED},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaAudioTrackUnavailable:{get(a){var b,c;let{media:d}=a;return(null==d?void 0:d.audioTracks)?(null!=(c=null==(b=d.audioTracks)?void 0:b.length)?c:0)<=1?eU.UNAVAILABLE:void 0:eU.UNSUPPORTED},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaLang:{get(a){let{options:{mediaLang:b}={}}=a;return null!=b?b:"en"}}},gM={[eJ.MEDIA_PREVIEW_REQUEST](a,b,{detail:c}){var d,e,f;let g,h,{media:i}=b,j=null!=c?c:void 0;if(i&&null!=j){let[a]=gq(i,{kind:eR.METADATA,label:"thumbnails"}),b=Array.prototype.find.call(null!=(d=null==a?void 0:a.cues)?d:[],(a,b,c)=>0===b?a.endTime>j:b===c.length-1?a.startTime<=j:a.startTime<=j&&a.endTime>j);if(b){let a=/'^(?:[a-z]+:)?\/\//i.test(b.text)||null==(e=null==i?void 0:i.querySelector('track[label="thumbnails"]'))?void 0:e.src,c=new URL(b.text,a);h=new URLSearchParams(c.hash).get("#xywh").split(",").map(a=>+a),g=c.href}}let k=a.mediaDuration.get(b),l=null==(f=a.mediaChaptersCues.get(b).find((a,b,c)=>b===c.length-1&&k===a.endTime?a.startTime<=j&&a.endTime>=j:a.startTime<=j&&a.endTime>j))?void 0:f.text;return null!=c&&null==l&&(l=""),{mediaPreviewTime:j,mediaPreviewImage:g,mediaPreviewCoords:h,mediaPreviewChapter:l}},[eJ.MEDIA_PAUSE_REQUEST](a,b){a.mediaPaused.set(!0,b)},[eJ.MEDIA_PLAY_REQUEST](a,b){var c,d,e,f;let g=a.mediaStreamType.get(b)===eV.LIVE,h=!(null==(c=b.options)?void 0:c.noAutoSeekToLive),i=a.mediaTargetLiveWindow.get(b)>0;if(g&&h&&!i){let c=null==(d=a.mediaSeekable.get(b))?void 0:d[1];if(c){let d=null!=(f=null==(e=b.options)?void 0:e.seekToLiveOffset)?f:0;a.mediaCurrentTime.set(c-d,b)}}a.mediaPaused.set(!1,b)},[eJ.MEDIA_PLAYBACK_RATE_REQUEST](a,b,{detail:c}){a.mediaPlaybackRate.set(c,b)},[eJ.MEDIA_MUTE_REQUEST](a,b){a.mediaMuted.set(!0,b)},[eJ.MEDIA_UNMUTE_REQUEST](a,b){a.mediaVolume.get(b)||a.mediaVolume.set(.25,b),a.mediaMuted.set(!1,b)},[eJ.MEDIA_LOOP_REQUEST](a,b,{detail:c}){let d=!!c;return a.mediaLoop.set(d,b),{mediaLoop:d}},[eJ.MEDIA_VOLUME_REQUEST](a,b,{detail:c}){c&&a.mediaMuted.get(b)&&a.mediaMuted.set(!1,b),a.mediaVolume.set(c,b)},[eJ.MEDIA_SEEK_REQUEST](a,b,{detail:c}){a.mediaCurrentTime.set(c,b)},[eJ.MEDIA_SEEK_TO_LIVE_REQUEST](a,b){var c,d,e;let f=null==(c=a.mediaSeekable.get(b))?void 0:c[1];if(Number.isNaN(Number(f)))return;let g=null!=(e=null==(d=b.options)?void 0:d.seekToLiveOffset)?e:0;a.mediaCurrentTime.set(f-g,b)},[eJ.MEDIA_SHOW_SUBTITLES_REQUEST](a,b,{detail:c}){var d;let{options:e}=b,f=gD(b),g=gl(c),h=null==(d=g[0])?void 0:d.language;h&&!e.noSubtitlesLangPref&&fj.localStorage.setItem("media-chrome-pref-subtitles-lang",h),gp(eS.SHOWING,f,g)},[eJ.MEDIA_DISABLE_SUBTITLES_REQUEST](a,b,{detail:c}){let d=gD(b);gp(eS.DISABLED,d,null!=c?c:[])},[eJ.MEDIA_TOGGLE_SUBTITLES_REQUEST](a,b,{detail:c}){gF(b,c)},[eJ.MEDIA_RENDITION_REQUEST](a,b,{detail:c}){a.mediaRenditionSelected.set(c,b)},[eJ.MEDIA_AUDIO_TRACK_REQUEST](a,b,{detail:c}){a.mediaAudioTrackEnabled.set(c,b)},[eJ.MEDIA_ENTER_PIP_REQUEST](a,b){a.mediaIsFullscreen.get(b)&&a.mediaIsFullscreen.set(!1,b),a.mediaIsPip.set(!0,b)},[eJ.MEDIA_EXIT_PIP_REQUEST](a,b){a.mediaIsPip.set(!1,b)},[eJ.MEDIA_ENTER_FULLSCREEN_REQUEST](a,b,c){a.mediaIsPip.get(b)&&a.mediaIsPip.set(!1,b),a.mediaIsFullscreen.set(!0,b,c)},[eJ.MEDIA_EXIT_FULLSCREEN_REQUEST](a,b){a.mediaIsFullscreen.set(!1,b)},[eJ.MEDIA_ENTER_CAST_REQUEST](a,b){a.mediaIsFullscreen.get(b)&&a.mediaIsFullscreen.set(!1,b),a.mediaIsCasting.set(!0,b)},[eJ.MEDIA_EXIT_CAST_REQUEST](a,b){a.mediaIsCasting.set(!1,b)},[eJ.MEDIA_AIRPLAY_REQUEST](a,b){a.mediaIsAirplaying.set(!0,b)}};var gN=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},gO=(a,b,c)=>(gN(a,b,"read from private field"),c?c.call(a):b.get(a)),gP=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},gQ=(a,b,c,d)=>(gN(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),gR=(a,b,c)=>(gN(a,b,"access private method"),c);let gS=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," ","f","m","k","c","l","j",">","<","p"],gT="defaultsubtitles",gU="defaultstreamtype",gV="defaultduration",gW="fullscreenelement",gX="hotkeys",gY="keyboardbackwardseekoffset",gZ="keyboardforwardseekoffset",g$="keyboarddownvolumestep",g_="keyboardupvolumestep",g0="keysused",g1="lang",g2="loop",g3="liveedgeoffset",g4="noautoseektolive",g5="nodefaultstore",g6="nohotkeys",g7="nomutedpref",g8="nosubtitleslangpref",g9="novolumepref",ha="seektoliveoffset";class hb extends f_{constructor(){super(),gP(this,lV),gP(this,lY),gP(this,l$),gP(this,l0),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,gP(this,lN,new gi(this,gX)),gP(this,lO,void 0),gP(this,lP,void 0),gP(this,lQ,null),gP(this,lR,void 0),gP(this,lS,void 0),gP(this,lT,a=>{var b;null==(b=gO(this,lP))||b.dispatch(a)}),gP(this,lU,void 0),gP(this,lX,a=>{let{key:b,shiftKey:c}=a;c&&("/"===b||"?"===b)||gS.includes(b)?this.keyboardShortcutHandler(a):this.removeEventListener("keyup",gO(this,lX))}),this.associateElement(this);let a={};gQ(this,lR,b=>{Object.entries(b).forEach(([b,c])=>{if(b in a&&a[b]===c)return;this.propagateMediaState(b,c);let d=b.toLowerCase(),e=new fj.CustomEvent(eQ[d],{composed:!0,detail:c});this.dispatchEvent(e)}),a=b})}static get observedAttributes(){return super.observedAttributes.concat(g6,gX,gU,gT,gV,g7,g9,g1,g2,g3,ha,g4)}get mediaStore(){return gO(this,lP)}set mediaStore(a){var b,c;(gO(this,lP)&&(null==(b=gO(this,lS))||b.call(this),gQ(this,lS,void 0)),gQ(this,lP,a),gO(this,lP)||this.hasAttribute(g5))?gQ(this,lS,null==(c=gO(this,lP))?void 0:c.subscribe(gO(this,lR))):gR(this,lV,lW).call(this)}get fullscreenElement(){var a;return null!=(a=gO(this,lO))?a:this}set fullscreenElement(a){var b;this.hasAttribute(gW)&&this.removeAttribute(gW),gQ(this,lO,a),null==(b=gO(this,lP))||b.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}get defaultSubtitles(){return fE(this,gT)}set defaultSubtitles(a){fF(this,gT,a)}get defaultStreamType(){return fG(this,gU)}set defaultStreamType(a){fH(this,gU,a)}get defaultDuration(){return fC(this,gV)}set defaultDuration(a){fD(this,gV,a)}get noHotkeys(){return fE(this,g6)}set noHotkeys(a){fF(this,g6,a)}get keysUsed(){return fG(this,g0)}set keysUsed(a){fH(this,g0,a)}get liveEdgeOffset(){return fC(this,g3)}set liveEdgeOffset(a){fD(this,g3,a)}get noAutoSeekToLive(){return fE(this,g4)}set noAutoSeekToLive(a){fF(this,g4,a)}get noVolumePref(){return fE(this,g9)}set noVolumePref(a){fF(this,g9,a)}get noMutedPref(){return fE(this,g7)}set noMutedPref(a){fF(this,g7,a)}get noSubtitlesLangPref(){return fE(this,g8)}set noSubtitlesLangPref(a){fF(this,g8,a)}get noDefaultStore(){return fE(this,g5)}set noDefaultStore(a){fF(this,g5,a)}get resolvedLang(){return(()=>{let[a]=e5.split("-");return e4[e5]?e5:e4[a]?a:"en"})()}attributeChangedCallback(a,b,c){var d,e,f,g,h,i,j,k,l,m,n,o;if(super.attributeChangedCallback(a,b,c),a===g6)c!==b&&""===c?(this.hasAttribute(gX)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):c!==b&&null===c&&this.enableHotkeys(),gR(this,l$,l_).call(this);else if(a===gX)gO(this,lN).value=c,gR(this,l$,l_).call(this);else if(a===gT&&c!==b)null==(d=gO(this,lP))||d.dispatch({type:"optionschangerequest",detail:{defaultSubtitles:this.hasAttribute(gT)}});else if(a===gU)null==(f=gO(this,lP))||f.dispatch({type:"optionschangerequest",detail:{defaultStreamType:null!=(e=this.getAttribute(gU))?e:void 0}});else if(a===g3&&c!==b)null==(g=gO(this,lP))||g.dispatch({type:"optionschangerequest",detail:{liveEdgeOffset:this.hasAttribute(g3)?+this.getAttribute(g3):void 0,seekToLiveOffset:this.hasAttribute(ha)?+this.getAttribute(ha):this.hasAttribute(g3)?+this.getAttribute(g3):void 0}});else if(a===ha&&c!==b)null==(h=gO(this,lP))||h.dispatch({type:"optionschangerequest",detail:{seekToLiveOffset:this.hasAttribute(ha)?+this.getAttribute(ha):this.hasAttribute(g3)?+this.getAttribute(g3):void 0}});else if(a===g4)null==(i=gO(this,lP))||i.dispatch({type:"optionschangerequest",detail:{noAutoSeekToLive:this.hasAttribute(g4)}});else if(a===gW){let a=c?null==(j=this.getRootNode())?void 0:j.getElementById(c):void 0;gQ(this,lO,a),null==(k=gO(this,lP))||k.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}else a===g1&&c!==b?(e5=c,null==(l=gO(this,lP))||l.dispatch({type:"optionschangerequest",detail:{mediaLang:c}})):a===g2&&c!==b?null==(m=gO(this,lP))||m.dispatch({type:eJ.MEDIA_LOOP_REQUEST,detail:null!=c}):a===g9&&c!==b?null==(n=gO(this,lP))||n.dispatch({type:"optionschangerequest",detail:{noVolumePref:this.hasAttribute(g9)}}):a===g7&&c!==b&&(null==(o=gO(this,lP))||o.dispatch({type:"optionschangerequest",detail:{noMutedPref:this.hasAttribute(g7)}}))}connectedCallback(){var a,b,c;this.associateElement(this),gO(this,lP)||this.hasAttribute(g5)||gR(this,lV,lW).call(this),null==(a=gO(this,lP))||a.dispatch({type:"documentelementchangerequest",detail:fk}),null==(b=gO(this,lP))||b.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement}),super.connectedCallback(),gO(this,lP)&&!gO(this,lS)&&gQ(this,lS,null==(c=gO(this,lP))?void 0:c.subscribe(gO(this,lR))),void 0!==gO(this,lU)&&gO(this,lP)&&this.media&&setTimeout(()=>{var a,b,c;(null==(b=null==(a=this.media)?void 0:a.textTracks)?void 0:b.length)&&(null==(c=gO(this,lP))||c.dispatch({type:eJ.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:gO(this,lU)}))},0),this.hasAttribute(g6)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var a,b,c,d,e,f;if(null==(a=super.disconnectedCallback)||a.call(this),this.disableHotkeys(),gO(this,lP)){let a=gO(this,lP).getState();gQ(this,lU,!!(null==(b=a.mediaSubtitlesShowing)?void 0:b.length)),null==(c=gO(this,lP))||c.dispatch({type:"fullscreenelementchangerequest",detail:void 0}),null==(d=gO(this,lP))||d.dispatch({type:"documentelementchangerequest",detail:void 0}),null==(e=gO(this,lP))||e.dispatch({type:eJ.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}gO(this,lS)&&(null==(f=gO(this,lS))||f.call(this),gQ(this,lS,void 0)),this.unassociateElement(this),gO(this,lQ)&&(gO(this,lQ).remove(),gQ(this,lQ,null))}mediaSetCallback(a){var b;super.mediaSetCallback(a),null==(b=gO(this,lP))||b.dispatch({type:"mediaelementchangerequest",detail:a}),a.hasAttribute("tabindex")||(a.tabIndex=-1)}mediaUnsetCallback(a){var b;super.mediaUnsetCallback(a),null==(b=gO(this,lP))||b.dispatch({type:"mediaelementchangerequest",detail:void 0})}propagateMediaState(a,b){hj(this.mediaStateReceivers,a,b)}associateElement(a){if(!a)return;let{associatedElementSubscriptions:b}=this;if(b.has(a))return;let c=hk(a,this.registerMediaStateReceiver.bind(this),this.unregisterMediaStateReceiver.bind(this));Object.values(eJ).forEach(b=>{a.addEventListener(b,gO(this,lT))}),b.set(a,c)}unassociateElement(a){if(!a)return;let{associatedElementSubscriptions:b}=this;b.has(a)&&(b.get(a)(),b.delete(a),Object.values(eJ).forEach(b=>{a.removeEventListener(b,gO(this,lT))}))}registerMediaStateReceiver(a){if(!a)return;let b=this.mediaStateReceivers;!(b.indexOf(a)>-1)&&(b.push(a),gO(this,lP)&&Object.entries(gO(this,lP).getState()).forEach(([b,c])=>{hj([a],b,c)}))}unregisterMediaStateReceiver(a){let b=this.mediaStateReceivers,c=b.indexOf(a);c<0||b.splice(c,1)}enableHotkeys(){this.addEventListener("keydown",gR(this,lY,lZ))}disableHotkeys(){this.removeEventListener("keydown",gR(this,lY,lZ)),this.removeEventListener("keyup",gO(this,lX))}get hotkeys(){return gO(this,lN)}set hotkeys(a){fH(this,gX,a)}keyboardShortcutHandler(a){var b,c,d,e,f,g,h,i,j;let k,l,m,n=a.target;if(!((null!=(d=null!=(c=null==(b=n.getAttribute(g0))?void 0:b.split(" "))?c:null==n?void 0:n.keysUsed)?d:[]).map(a=>"Space"===a?" ":a).filter(Boolean).includes(a.key)||gO(this,lN).contains(gb(a.key)))&&!(a.shiftKey&&("/"===a.key||"?"===a.key)&&gO(this,lN).contains("noshift+/")))switch(a.key){case" ":case"k":k=gO(this,lP).getState().mediaPaused?eJ.MEDIA_PLAY_REQUEST:eJ.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new fj.CustomEvent(k,{composed:!0,bubbles:!0}));break;case"m":k="off"===this.mediaStore.getState().mediaVolumeLevel?eJ.MEDIA_UNMUTE_REQUEST:eJ.MEDIA_MUTE_REQUEST,this.dispatchEvent(new fj.CustomEvent(k,{composed:!0,bubbles:!0}));break;case"f":k=this.mediaStore.getState().mediaIsFullscreen?eJ.MEDIA_EXIT_FULLSCREEN_REQUEST:eJ.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new fj.CustomEvent(k,{composed:!0,bubbles:!0}));break;case"c":this.dispatchEvent(new fj.CustomEvent(eJ.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case"ArrowLeft":case"j":{let a=this.hasAttribute(gY)?+this.getAttribute(gY):10;l=Math.max((null!=(e=this.mediaStore.getState().mediaCurrentTime)?e:0)-a,0),m=new fj.CustomEvent(eJ.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:l}),this.dispatchEvent(m);break}case"ArrowRight":case"l":{let a=this.hasAttribute(gZ)?+this.getAttribute(gZ):10;l=Math.max((null!=(f=this.mediaStore.getState().mediaCurrentTime)?f:0)+a,0),m=new fj.CustomEvent(eJ.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:l}),this.dispatchEvent(m);break}case"ArrowUp":{let a=this.hasAttribute(g_)?+this.getAttribute(g_):.025;l=Math.min((null!=(g=this.mediaStore.getState().mediaVolume)?g:1)+a,1),m=new fj.CustomEvent(eJ.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:l}),this.dispatchEvent(m);break}case"ArrowDown":{let a=this.hasAttribute(g$)?+this.getAttribute(g$):.025;l=Math.max((null!=(h=this.mediaStore.getState().mediaVolume)?h:1)-a,0),m=new fj.CustomEvent(eJ.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:l}),this.dispatchEvent(m);break}case"<":l=Math.max((null!=(i=this.mediaStore.getState().mediaPlaybackRate)?i:1)-.25,.25).toFixed(2),m=new fj.CustomEvent(eJ.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:l}),this.dispatchEvent(m);break;case">":l=Math.min((null!=(j=this.mediaStore.getState().mediaPlaybackRate)?j:1)+.25,2).toFixed(2),m=new fj.CustomEvent(eJ.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:l}),this.dispatchEvent(m);break;case"/":case"?":a.shiftKey&&gR(this,l0,l1).call(this);break;case"p":k=this.mediaStore.getState().mediaIsPip?eJ.MEDIA_EXIT_PIP_REQUEST:eJ.MEDIA_ENTER_PIP_REQUEST,m=new fj.CustomEvent(k,{composed:!0,bubbles:!0}),this.dispatchEvent(m)}}}lN=new WeakMap,lO=new WeakMap,lP=new WeakMap,lQ=new WeakMap,lR=new WeakMap,lS=new WeakMap,lT=new WeakMap,lU=new WeakMap,lV=new WeakSet,lW=function(){var a;this.mediaStore=(({media:a,fullscreenElement:b,documentElement:c,stateMediator:d=gL,requestMap:e=gM,options:f={},monitorStateOwnersOnlyWithSubscriptions:g=!0})=>{let h,i=[],j={options:{...f}},k=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),l=a=>{void 0==a||gG(a,k)||(k=Object.freeze({...k,...a}),i.forEach(a=>a(k)))},m=()=>{l(Object.entries(d).reduce((a,[b,{get:c}])=>(a[b]=c(j),a),{}))},n={},o=async(a,b)=>{var c,e,f,k,o,p,q,r,s,t,u,v,w,x,y,z;let A=!!h;if(h={...j,...null!=h?h:{},...a},A)return;await (async(...a)=>{await Promise.all(a.filter(a=>a).map(async a=>{if(!("localName"in a&&a instanceof fj.HTMLElement))return;let b=a.localName;if(!b.includes("-"))return;let c=fj.customElements.get(b);c&&a instanceof c||(await fj.customElements.whenDefined(b),fj.customElements.upgrade(a))}))})(...Object.values(a));let B=i.length>0&&0===b&&g,C=j.media!==h.media,D=(null==(c=j.media)?void 0:c.textTracks)!==(null==(e=h.media)?void 0:e.textTracks),E=(null==(f=j.media)?void 0:f.videoRenditions)!==(null==(k=h.media)?void 0:k.videoRenditions),F=(null==(o=j.media)?void 0:o.audioTracks)!==(null==(p=h.media)?void 0:p.audioTracks),G=(null==(q=j.media)?void 0:q.remote)!==(null==(r=h.media)?void 0:r.remote),H=j.documentElement!==h.documentElement,I=!!j.media&&(C||B),J=!!(null==(s=j.media)?void 0:s.textTracks)&&(D||B),K=!!(null==(t=j.media)?void 0:t.videoRenditions)&&(E||B),L=!!(null==(u=j.media)?void 0:u.audioTracks)&&(F||B),M=!!(null==(v=j.media)?void 0:v.remote)&&(G||B),N=!!j.documentElement&&(H||B),O=I||J||K||L||M||N,P=0===i.length&&1===b&&g,Q=!!h.media&&(C||P),R=!!(null==(w=h.media)?void 0:w.textTracks)&&(D||P),S=!!(null==(x=h.media)?void 0:x.videoRenditions)&&(E||P),T=!!(null==(y=h.media)?void 0:y.audioTracks)&&(F||P),U=!!(null==(z=h.media)?void 0:z.remote)&&(G||P),V=!!h.documentElement&&(H||P),W=Q||R||S||T||U||V;if(!(O||W)){Object.entries(h).forEach(([a,b])=>{j[a]=b}),m(),h=void 0;return}Object.entries(d).forEach(([a,{get:b,mediaEvents:c=[],textTracksEvents:d=[],videoRenditionsEvents:e=[],audioTracksEvents:f=[],remoteEvents:g=[],rootEvents:i=[],stateOwnersUpdateHandlers:k=[]}])=>{let m;n[a]||(n[a]={});let o=c=>{l({[a]:b(j,c)})};m=n[a].mediaEvents,c.forEach(b=>{m&&I&&(j.media.removeEventListener(b,m),n[a].mediaEvents=void 0),Q&&(h.media.addEventListener(b,o),n[a].mediaEvents=o)}),m=n[a].textTracksEvents,d.forEach(b=>{var c,d;m&&J&&(null==(c=j.media.textTracks)||c.removeEventListener(b,m),n[a].textTracksEvents=void 0),R&&(null==(d=h.media.textTracks)||d.addEventListener(b,o),n[a].textTracksEvents=o)}),m=n[a].videoRenditionsEvents,e.forEach(b=>{var c,d;m&&K&&(null==(c=j.media.videoRenditions)||c.removeEventListener(b,m),n[a].videoRenditionsEvents=void 0),S&&(null==(d=h.media.videoRenditions)||d.addEventListener(b,o),n[a].videoRenditionsEvents=o)}),m=n[a].audioTracksEvents,f.forEach(b=>{var c,d;m&&L&&(null==(c=j.media.audioTracks)||c.removeEventListener(b,m),n[a].audioTracksEvents=void 0),T&&(null==(d=h.media.audioTracks)||d.addEventListener(b,o),n[a].audioTracksEvents=o)}),m=n[a].remoteEvents,g.forEach(b=>{var c,d;m&&M&&(null==(c=j.media.remote)||c.removeEventListener(b,m),n[a].remoteEvents=void 0),U&&(null==(d=h.media.remote)||d.addEventListener(b,o),n[a].remoteEvents=o)}),m=n[a].rootEvents,i.forEach(b=>{m&&N&&(j.documentElement.removeEventListener(b,m),n[a].rootEvents=void 0),V&&(h.documentElement.addEventListener(b,o),n[a].rootEvents=o)});let p=n[a].stateOwnersUpdateHandlers;if(p&&O&&(Array.isArray(p)?p:[p]).forEach(a=>{"function"==typeof a&&a()}),W){let b=k.map(a=>a(o,h)).filter(a=>"function"==typeof a);n[a].stateOwnersUpdateHandlers=1===b.length?b[0]:b}else O&&(n[a].stateOwnersUpdateHandlers=void 0)}),Object.entries(h).forEach(([a,b])=>{j[a]=b}),m(),h=void 0};return o({media:a,fullscreenElement:b,documentElement:c,options:f}),{dispatch(a){let{type:b,detail:c}=a;e[b]&&null==k.mediaErrorCode?l(e[b](d,j,a)):"mediaelementchangerequest"===b?o({media:c}):"fullscreenelementchangerequest"===b?o({fullscreenElement:c}):"documentelementchangerequest"===b?o({documentElement:c}):"optionschangerequest"===b&&(Object.entries(null!=c?c:{}).forEach(([a,b])=>{j.options[a]=b}),m())},getState:()=>k,subscribe:a=>(o({},i.length+1),i.push(a),a(k),()=>{let b=i.indexOf(a);b>=0&&(o({},i.length-1),i.splice(b,1))})}})({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(gT),defaultDuration:this.hasAttribute(gV)?+this.getAttribute(gV):void 0,defaultStreamType:null!=(a=this.getAttribute(gU))?a:void 0,liveEdgeOffset:this.hasAttribute(g3)?+this.getAttribute(g3):void 0,seekToLiveOffset:this.hasAttribute(ha)?+this.getAttribute(ha):this.hasAttribute(g3)?+this.getAttribute(g3):void 0,noAutoSeekToLive:this.hasAttribute(g4),noVolumePref:this.hasAttribute(g9),noMutedPref:this.hasAttribute(g7),noSubtitlesLangPref:this.hasAttribute(g8)}})},lX=new WeakMap,lY=new WeakSet,lZ=function(a){var b;let{metaKey:c,altKey:d,ctrlKey:e,key:f,shiftKey:g}=a,h=g&&("/"===f||"?"===f);if(h&&(null==(b=gO(this,lQ))?void 0:b.open)||c||d||e||!h&&!gS.includes(f))return void this.removeEventListener("keyup",gO(this,lX));let i=a.target,j=i instanceof HTMLElement&&("media-volume-range"===i.tagName.toLowerCase()||"media-time-range"===i.tagName.toLowerCase());![" ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(f)||gO(this,lN).contains(gb(f))||j||a.preventDefault(),this.addEventListener("keyup",gO(this,lX),{once:!0})},l$=new WeakSet,l_=function(){gO(this,lQ)&&(gO(this,lQ).hotkeys=gO(this,lN).value||void 0,(this.noHotkeys||gO(this,lN).contains("noshift+/"))&&(gO(this,lQ).open=!1))},l0=new WeakSet,l1=function(){gO(this,lQ)||(gQ(this,lQ,fk.createElement("media-keyboard-shortcuts-dialog")),gR(this,l$,l_).call(this),this.appendChild(gO(this,lQ))),gO(this,lQ).open=!0};let hc=Object.values(eN),hd=Object.values(eL),he=a=>{var b,c,d,e;let{observedAttributes:f}=a.constructor;!f&&(null==(b=a.nodeName)?void 0:b.includes("-"))&&(fj.customElements.upgrade(a),{observedAttributes:f}=a.constructor);let g=null==(e=null==(d=null==(c=null==a?void 0:a.getAttribute)?void 0:c.call(a,eK.MEDIA_CHROME_ATTRIBUTES))?void 0:d.split)?void 0:e.call(d,/\s+/);return Array.isArray(f||g)?(f||g).filter(a=>hc.includes(a)):[]},hf=a=>{var b,c;return(null==(b=a.nodeName)?void 0:b.includes("-"))&&fj.customElements.get(null==(c=a.nodeName)?void 0:c.toLowerCase())&&!(a instanceof fj.customElements.get(a.nodeName.toLowerCase()))&&fj.customElements.upgrade(a),hd.some(b=>b in a)||!!he(a).length},hg=a=>{var b;return null==(b=null==a?void 0:a.join)?void 0:b.call(a,":")},hh={[eN.MEDIA_SUBTITLES_LIST]:gn,[eN.MEDIA_SUBTITLES_SHOWING]:gn,[eN.MEDIA_SEEKABLE]:hg,[eN.MEDIA_BUFFERED]:a=>null==a?void 0:a.map(hg).join(" "),[eN.MEDIA_PREVIEW_COORDS]:a=>null==a?void 0:a.join(" "),[eN.MEDIA_RENDITION_LIST]:function(a){return null==a?void 0:a.map(eX).join(" ")},[eN.MEDIA_AUDIO_TRACK_LIST]:function(a){return null==a?void 0:a.map(eZ).join(" ")}},hi=(a,b)=>{var c;if(null==(c=a.closest)?void 0:c.call(a,'*[slot="media"]'))return;let d=(a,b)=>{var c,d;hf(a)&&b(a);let{children:e=[]}=null!=a?a:{},f=null!=(d=null==(c=null==a?void 0:a.shadowRoot)?void 0:c.children)?d:[];[...e,...f].forEach(a=>hi(a,b))},e=null==a?void 0:a.nodeName.toLowerCase();e.includes("-")&&!hf(a)?fj.customElements.whenDefined(e).then(()=>{d(a,b)}):d(a,b)},hj=(a,b,c)=>{a.forEach(a=>{if(b in a){a[b]=c;return}let d=he(a),e=b.toLowerCase();d.includes(e)&&(async(a,b,c)=>{var d,e;if(a.isConnected||await e1(0),"boolean"==typeof c||null==c)return fF(a,b,c);if("number"==typeof c)return fD(a,b,c);if("string"==typeof c)return fH(a,b,c);if(Array.isArray(c)&&!c.length)return a.removeAttribute(b);let f=null!=(e=null==(d=hh[b])?void 0:d.call(hh,c))?e:c;return a.setAttribute(b,f)})(a,e,c)})},hk=(a,b,c)=>{hi(a,b);let d=a=>{var c;b(null!=(c=null==a?void 0:a.composedPath()[0])?c:a.target)},e=a=>{var b;c(null!=(b=null==a?void 0:a.composedPath()[0])?b:a.target)};a.addEventListener(eJ.REGISTER_MEDIA_STATE_RECEIVER,d),a.addEventListener(eJ.UNREGISTER_MEDIA_STATE_RECEIVER,e);let f=[],g=a=>{let d=a.target;"media"!==d.name&&(f.forEach(a=>hi(a,c)),(f=[...d.assignedElements({flatten:!0})]).forEach(a=>hi(a,b)))};a.addEventListener("slotchange",g);let h=new MutationObserver(a=>{a.forEach(a=>{let{addedNodes:d=[],removedNodes:e=[],type:f,target:g,attributeName:h}=a;"childList"===f?(Array.prototype.forEach.call(d,a=>hi(a,b)),Array.prototype.forEach.call(e,a=>hi(a,c))):"attributes"===f&&h===eK.MEDIA_CHROME_ATTRIBUTES&&(hf(g)?b(g):c(g))})});return h.observe(a,{childList:!0,attributes:!0,subtree:!0}),()=>{hi(a,c),a.removeEventListener("slotchange",g),h.disconnect(),a.removeEventListener(eJ.REGISTER_MEDIA_STATE_RECEIVER,d),a.removeEventListener(eJ.UNREGISTER_MEDIA_STATE_RECEIVER,e)}};fj.customElements.get("media-controller")||fj.customElements.define("media-controller",hb);let hl="placement",hm="bounds";class hn extends fj.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{var a;if(!fz(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let b=this.placement;if("left"===b||"right"===b)return void this.style.removeProperty("--media-tooltip-offset-x");let c=getComputedStyle(this),d=null!=(a=fw(this,"#"+this.bounds))?a:fr(this);if(!d)return;let{x:e,width:f}=d.getBoundingClientRect(),{x:g,width:h}=this.getBoundingClientRect(),i=c.getPropertyValue("--media-tooltip-offset-x"),j=i?parseFloat(i.replace("px","")):0,k=c.getPropertyValue("--media-tooltip-container-margin"),l=k?parseFloat(k.replace("px","")):0,m=g-e+j-l,n=g+h-(e+f)+j+l;m<0?this.style.setProperty("--media-tooltip-offset-x",`${m}px`):n>0?this.style.setProperty("--media-tooltip-offset-x",`${n}px`):this.style.removeProperty("--media-tooltip-offset-x")},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}if(this.arrowEl=this.shadowRoot.querySelector("#arrow"),Object.prototype.hasOwnProperty.call(this,"placement")){let a=this.placement;delete this.placement,this.placement=a}}static get observedAttributes(){return[hl,hm]}get placement(){return fG(this,hl)}set placement(a){fH(this,hl,a)}get bounds(){return fG(this,hm)}set bounds(a){fH(this,hm,a)}}hn.shadowRootOptions={mode:"open"},hn.getTemplateHTML=function(a){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `},fj.customElements.get("media-tooltip")||fj.customElements.define("media-tooltip",hn);var ho=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},hp=(a,b,c)=>(ho(a,b,"read from private field"),c?c.call(a):b.get(a)),hq=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},hr=(a,b,c,d)=>(ho(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),hs=(a,b,c)=>(ho(a,b,"access private method"),c);let ht="tooltipplacement",hu="disabled",hv="notooltip";class hw extends fj.HTMLElement{constructor(){if(super(),hq(this,l4),hq(this,l9),hq(this,l2,void 0),this.preventClick=!1,this.tooltipEl=null,hq(this,l3,a=>{this.preventClick||this.handleClick(a),setTimeout(hp(this,l6),0)}),hq(this,l6,()=>{var a,b;null==(b=null==(a=this.tooltipEl)?void 0:a.updateXOffset)||b.call(a)}),hq(this,l7,a=>{let{key:b}=a;this.keysUsed.includes(b)?this.preventClick||this.handleClick(a):this.removeEventListener("keyup",hp(this,l7))}),hq(this,l8,a=>{let{metaKey:b,altKey:c,key:d}=a;b||c||!this.keysUsed.includes(d)?this.removeEventListener("keyup",hp(this,l7)):this.addEventListener("keyup",hp(this,l7),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes),b=this.constructor.getTemplateHTML(a);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(b):this.shadowRoot.innerHTML=b}this.tooltipEl=this.shadowRoot.querySelector("media-tooltip")}static get observedAttributes(){return["disabled",ht,eK.MEDIA_CONTROLLER,eN.MEDIA_LANG]}enable(){this.addEventListener("click",hp(this,l3)),this.addEventListener("keydown",hp(this,l8)),this.tabIndex=0}disable(){this.removeEventListener("click",hp(this,l3)),this.removeEventListener("keydown",hp(this,l8)),this.removeEventListener("keyup",hp(this,l7)),this.tabIndex=-1}attributeChangedCallback(a,b,c){var d,e,f,g,h;a===eK.MEDIA_CONTROLLER?(b&&(null==(e=null==(d=hp(this,l2))?void 0:d.unassociateElement)||e.call(d,this),hr(this,l2,null)),c&&this.isConnected&&(hr(this,l2,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=hp(this,l2))?void 0:g.associateElement)||h.call(g,this))):"disabled"===a&&c!==b?null==c?this.enable():this.disable():a===ht&&this.tooltipEl&&c!==b?this.tooltipEl.placement=c:a===eN.MEDIA_LANG&&(this.shadowRoot.querySelector('slot[name="tooltip-content"]').innerHTML=this.constructor.getTooltipContentHTML()),hs(this,l4,l5).call(this)&&hp(this,l6).call(this)}connectedCallback(){var a,b,c;let{style:d}=fA(this.shadowRoot,":host");d.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute("disabled")?this.disable():this.enable(),this.setAttribute("role","button");let e=this.getAttribute(eK.MEDIA_CONTROLLER);e&&(hr(this,l2,null==(a=this.getRootNode())?void 0:a.getElementById(e)),null==(c=null==(b=hp(this,l2))?void 0:b.associateElement)||c.call(b,this)),fj.customElements.whenDefined("media-tooltip").then(()=>hs(this,l9,ma).call(this))}disconnectedCallback(){var a,b;this.disable(),null==(b=null==(a=hp(this,l2))?void 0:a.unassociateElement)||b.call(a,this),hr(this,l2,null),this.removeEventListener("mouseenter",hp(this,l6)),this.removeEventListener("focus",hp(this,l6)),this.removeEventListener("click",hp(this,l3))}get keysUsed(){return["Enter"," "]}get tooltipPlacement(){return fG(this,ht)}set tooltipPlacement(a){fH(this,ht,a)}get mediaController(){return fG(this,eK.MEDIA_CONTROLLER)}set mediaController(a){fH(this,eK.MEDIA_CONTROLLER,a)}get disabled(){return fE(this,hu)}set disabled(a){fF(this,hu,a)}get noTooltip(){return fE(this,hv)}set noTooltip(a){fF(this,hv,a)}handleClick(a){}}l2=new WeakMap,l3=new WeakMap,l4=new WeakSet,l5=function(){try{return this.matches(":hover, :focus-visible")}catch{return this.matches(":hover, :focus")}},l6=new WeakMap,l7=new WeakMap,l8=new WeakMap,l9=new WeakSet,ma=function(){this.addEventListener("mouseenter",hp(this,l6)),this.addEventListener("focus",hp(this,l6)),this.addEventListener("click",hp(this,l3));let a=this.tooltipPlacement;a&&this.tooltipEl&&(this.tooltipEl.placement=a)},hw.shadowRootOptions={mode:"open"},hw.getTemplateHTML=function(a,b={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      slot[name="icon"] {
        display: inline-flex;
        align-items: center;
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(a,b)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${hn.shadowRootOptions.mode}">
          ${hn.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(a)}
        </slot>
      </media-tooltip>
    </slot>
  `},hw.getSlotTemplateHTML=function(a,b){return`
    <slot></slot>
  `},hw.getTooltipContentHTML=function(){return""},fj.customElements.get("media-chrome-button")||fj.customElements.define("media-chrome-button",hw);let hx=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`,hy=a=>{let b=a.mediaIsAirplaying?e6("stop airplay"):e6("start airplay");a.setAttribute("aria-label",b)};class hz extends hw{static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_IS_AIRPLAYING,eN.MEDIA_AIRPLAY_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),hy(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===eN.MEDIA_IS_AIRPLAYING&&hy(this)}get mediaIsAirplaying(){return fE(this,eN.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(a){fF(this,eN.MEDIA_IS_AIRPLAYING,a)}get mediaAirplayUnavailable(){return fG(this,eN.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(a){fH(this,eN.MEDIA_AIRPLAY_UNAVAILABLE,a)}handleClick(){let a=new fj.CustomEvent(eJ.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(a)}}hz.getSlotTemplateHTML=function(a){return`
    <style>
      :host([${eN.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${eN.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${eN.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
      :host(:not([${eN.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${hx}</slot>
      <slot name="exit">${hx}</slot>
    </slot>
  `},hz.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${e6("start airplay")}</slot>
    <slot name="tooltip-exit">${e6("stop airplay")}</slot>
  `},fj.customElements.get("media-airplay-button")||fj.customElements.define("media-airplay-button",hz);let hA=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,hB=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,hC=a=>{a.setAttribute("aria-checked",gr(a).toString())};class hD extends hw{static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_SUBTITLES_LIST,eN.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute("role","switch"),this.setAttribute("aria-label",e6("closed captions")),hC(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===eN.MEDIA_SUBTITLES_SHOWING&&hC(this)}get mediaSubtitlesList(){return hE(this,eN.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(a){hF(this,eN.MEDIA_SUBTITLES_LIST,a)}get mediaSubtitlesShowing(){return hE(this,eN.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(a){hF(this,eN.MEDIA_SUBTITLES_SHOWING,a)}handleClick(){this.dispatchEvent(new fj.CustomEvent(eJ.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}}hD.getSlotTemplateHTML=function(a){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-checked="true"]) slot[name=tooltip-enable],
      :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${hA}</slot>
      <slot name="off">${hB}</slot>
    </slot>
  `},hD.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enable">${e6("Enable captions")}</slot>
    <slot name="tooltip-disable">${e6("Disable captions")}</slot>
  `};let hE=(a,b)=>{let c=a.getAttribute(b);return c?gk(c):[]},hF=(a,b,c)=>{if(!(null==c?void 0:c.length))return void a.removeAttribute(b);let d=gn(c);a.getAttribute(b)!==d&&a.setAttribute(b,d)};fj.customElements.get("media-captions-button")||fj.customElements.define("media-captions-button",hD);let hG=a=>{let b=a.mediaIsCasting?e6("stop casting"):e6("start casting");a.setAttribute("aria-label",b)};class hH extends hw{static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_IS_CASTING,eN.MEDIA_CAST_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),hG(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===eN.MEDIA_IS_CASTING&&hG(this)}get mediaIsCasting(){return fE(this,eN.MEDIA_IS_CASTING)}set mediaIsCasting(a){fF(this,eN.MEDIA_IS_CASTING,a)}get mediaCastUnavailable(){return fG(this,eN.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(a){fH(this,eN.MEDIA_CAST_UNAVAILABLE,a)}handleClick(){let a=this.mediaIsCasting?eJ.MEDIA_EXIT_CAST_REQUEST:eJ.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new fj.CustomEvent(a,{composed:!0,bubbles:!0}))}}hH.getSlotTemplateHTML=function(a){return`
    <style>
      :host([${eN.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${eN.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${eN.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
      :host(:not([${eN.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg></slot>
      <slot name="exit"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg></slot>
    </slot>
  `},hH.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${e6("Start casting")}</slot>
    <slot name="tooltip-exit">${e6("Stop casting")}</slot>
  `},fj.customElements.get("media-cast-button")||fj.customElements.define("media-cast-button",hH);var hI=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},hJ=(a,b,c)=>(hI(a,b,"read from private field"),c?c.call(a):b.get(a)),hK=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},hL=(a,b,c,d)=>(hI(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),hM=(a,b,c)=>(hI(a,b,"access private method"),c);class hN extends fj.HTMLElement{constructor(){if(super(),hK(this,mk),hK(this,mm),hK(this,mo),hK(this,mq),hK(this,ms),hK(this,mu),hK(this,mw),hK(this,my),hK(this,mb,void 0),hK(this,mc,void 0),hK(this,md,void 0),hK(this,me,void 0),hK(this,mf,{}),hK(this,mg,[]),hK(this,mh,()=>{if(this.range.matches(":focus-visible")){let{style:a}=fA(this.shadowRoot,":host");a.setProperty("--_focus-visible-box-shadow","var(--_focus-box-shadow)")}}),hK(this,mi,()=>{let{style:a}=fA(this.shadowRoot,":host");a.removeProperty("--_focus-visible-box-shadow")}),hK(this,mj,()=>{let a=this.shadowRoot.querySelector("#segments-clipping");a&&a.parentNode.append(a)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes),b=this.constructor.getTemplateHTML(a);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(b):this.shadowRoot.innerHTML=b}this.container=this.shadowRoot.querySelector("#container"),hL(this,md,this.shadowRoot.querySelector("#startpoint")),hL(this,me,this.shadowRoot.querySelector("#endpoint")),this.range=this.shadowRoot.querySelector("#range"),this.appearance=this.shadowRoot.querySelector("#appearance")}static get observedAttributes(){return["disabled","aria-disabled",eK.MEDIA_CONTROLLER]}attributeChangedCallback(a,b,c){var d,e,f,g,h;a===eK.MEDIA_CONTROLLER?(b&&(null==(e=null==(d=hJ(this,mb))?void 0:d.unassociateElement)||e.call(d,this),hL(this,mb,null)),c&&this.isConnected&&(hL(this,mb,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=hJ(this,mb))?void 0:g.associateElement)||h.call(g,this))):("disabled"===a||"aria-disabled"===a&&b!==c)&&(null==c?(this.range.removeAttribute(a),hM(this,mm,mn).call(this)):(this.range.setAttribute(a,c),hM(this,mo,mp).call(this)))}connectedCallback(){var a,b,c;let{style:d}=fA(this.shadowRoot,":host");d.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),hJ(this,mf).pointer=fA(this.shadowRoot,"#pointer"),hJ(this,mf).progress=fA(this.shadowRoot,"#progress"),hJ(this,mf).thumb=fA(this.shadowRoot,'#thumb, ::slotted([slot="thumb"])'),hJ(this,mf).activeSegment=fA(this.shadowRoot,"#segments-clipping rect:nth-child(0)");let e=this.getAttribute(eK.MEDIA_CONTROLLER);e&&(hL(this,mb,null==(a=this.getRootNode())?void 0:a.getElementById(e)),null==(c=null==(b=hJ(this,mb))?void 0:b.associateElement)||c.call(b,this)),this.updateBar(),this.shadowRoot.addEventListener("focusin",hJ(this,mh)),this.shadowRoot.addEventListener("focusout",hJ(this,mi)),hM(this,mm,mn).call(this),fo(this.container,hJ(this,mj))}disconnectedCallback(){var a,b;hM(this,mo,mp).call(this),null==(b=null==(a=hJ(this,mb))?void 0:a.unassociateElement)||b.call(a,this),hL(this,mb,null),this.shadowRoot.removeEventListener("focusin",hJ(this,mh)),this.shadowRoot.removeEventListener("focusout",hJ(this,mi)),fp(this.container,hJ(this,mj))}updatePointerBar(a){var b;null==(b=hJ(this,mf).pointer)||b.style.setProperty("width",`${100*this.getPointerRatio(a)}%`)}updateBar(){var a,b;let c=100*this.range.valueAsNumber;null==(a=hJ(this,mf).progress)||a.style.setProperty("width",`${c}%`),null==(b=hJ(this,mf).thumb)||b.style.setProperty("left",`${c}%`)}updateSegments(a){let b=this.shadowRoot.querySelector("#segments-clipping");if(b.textContent="",this.container.classList.toggle("segments",!!(null==a?void 0:a.length)),!(null==a?void 0:a.length))return;let c=[...new Set([+this.range.min,...a.flatMap(a=>[a.start,a.end]),+this.range.max])];hL(this,mg,[...c]);let d=c.pop();for(let[a,e]of c.entries()){let[f,g]=[0===a,a===c.length-1],h=f?"calc(var(--segments-gap) / -1)":`${100*e}%`,i=g?d:c[a+1],j=`calc(${(i-e)*100}%${f||g?"":" - var(--segments-gap)"})`,k=fk.createElementNS("http://www.w3.org/2000/svg","rect"),l=fB(this.shadowRoot,`#segments-clipping rect:nth-child(${a+1})`);l.style.setProperty("x",h),l.style.setProperty("width",j),b.append(k)}}getPointerRatio(a){var b,c,d,e;let f,g,h;return b=a.clientX,c=a.clientY,d=hJ(this,md).getBoundingClientRect(),f=(e=hJ(this,me).getBoundingClientRect()).x-d.x,0==(h=f*f+(g=e.y-d.y)*g)?0:Math.max(0,Math.min(1,((b-d.x)*f+(c-d.y)*g)/h))}get dragging(){return this.hasAttribute("dragging")}handleEvent(a){switch(a.type){case"pointermove":hM(this,my,mz).call(this,a);break;case"input":this.updateBar();break;case"pointerenter":hM(this,ms,mt).call(this,a);break;case"pointerdown":hM(this,mq,mr).call(this,a);break;case"pointerup":hM(this,mu,mv).call(this);break;case"pointerleave":hM(this,mw,mx).call(this)}}get keysUsed(){return["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"]}}mb=new WeakMap,mc=new WeakMap,md=new WeakMap,me=new WeakMap,mf=new WeakMap,mg=new WeakMap,mh=new WeakMap,mi=new WeakMap,mj=new WeakMap,mk=new WeakSet,ml=function(a){let b=hJ(this,mf).activeSegment;if(!b)return;let c=this.getPointerRatio(a),d=hJ(this,mg).findIndex((a,b,d)=>{let e=d[b+1];return null!=e&&c>=a&&c<=e}),e=`#segments-clipping rect:nth-child(${d+1})`;b.selectorText==e&&b.style.transform||(b.selectorText=e,b.style.setProperty("transform","var(--media-range-segment-hover-transform, scaleY(2))"))},mm=new WeakSet,mn=function(){!this.hasAttribute("disabled")&&this.isConnected&&(this.addEventListener("input",this),this.addEventListener("pointerdown",this),this.addEventListener("pointerenter",this))},mo=new WeakSet,mp=function(){var a,b;this.removeEventListener("input",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointerenter",this),this.removeEventListener("pointerleave",this),null==(a=fj.window)||a.removeEventListener("pointerup",this),null==(b=fj.window)||b.removeEventListener("pointermove",this)},mq=new WeakSet,mr=function(a){var b;hL(this,mc,a.composedPath().includes(this.range)),null==(b=fj.window)||b.addEventListener("pointerup",this,{once:!0})},ms=new WeakSet,mt=function(a){var b;"mouse"!==a.pointerType&&hM(this,mq,mr).call(this,a),this.addEventListener("pointerleave",this,{once:!0}),null==(b=fj.window)||b.addEventListener("pointermove",this)},mu=new WeakSet,mv=function(){var a;null==(a=fj.window)||a.removeEventListener("pointerup",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled")},mw=new WeakSet,mx=function(){var a,b;this.removeEventListener("pointerleave",this),null==(a=fj.window)||a.removeEventListener("pointermove",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled"),null==(b=hJ(this,mf).activeSegment)||b.style.removeProperty("transform")},my=new WeakSet,mz=function(a){("pen"!==a.pointerType||0!==a.buttons)&&(this.toggleAttribute("dragging",1===a.buttons||"mouse"!==a.pointerType),this.updatePointerBar(a),hM(this,mk,ml).call(this,a),this.dragging&&("mouse"!==a.pointerType||!hJ(this,mc))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(a),this.range.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))))},hN.shadowRootOptions={mode:"open"},hN.getTemplateHTML=function(a){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, 0);
        height: var(--media-time-range-hover-height, max(100% , 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, 0);
          height: var(--media-time-range-hover-height, max(100%, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(a)}
    </div>
    <div id="rightgap"></div>
  `},hN.getContainerTemplateHTML=function(a){return""},fj.customElements.get("media-chrome-range")||fj.customElements.define("media-chrome-range",hN);var hO=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},hP=(a,b,c)=>(hO(a,b,"read from private field"),c?c.call(a):b.get(a)),hQ=(a,b,c,d)=>(hO(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c);class hR extends fj.HTMLElement{constructor(){super();var a=mA;if(a.has(this))throw TypeError("Cannot add the same private member more than once");if(a instanceof WeakSet?a.add(this):a.set(this,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}}static get observedAttributes(){return[eK.MEDIA_CONTROLLER]}attributeChangedCallback(a,b,c){var d,e,f,g,h;a===eK.MEDIA_CONTROLLER&&(b&&(null==(e=null==(d=hP(this,mA))?void 0:d.unassociateElement)||e.call(d,this),hQ(this,mA,null)),c&&this.isConnected&&(hQ(this,mA,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=hP(this,mA))?void 0:g.associateElement)||h.call(g,this)))}connectedCallback(){var a,b,c;let d=this.getAttribute(eK.MEDIA_CONTROLLER);d&&(hQ(this,mA,null==(a=this.getRootNode())?void 0:a.getElementById(d)),null==(c=null==(b=hP(this,mA))?void 0:b.associateElement)||c.call(b,this))}disconnectedCallback(){var a,b;null==(b=null==(a=hP(this,mA))?void 0:a.unassociateElement)||b.call(a,this),hQ(this,mA,null)}}mA=new WeakMap,hR.shadowRootOptions={mode:"open"},hR.getTemplateHTML=function(a){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `},fj.customElements.get("media-control-bar")||fj.customElements.define("media-control-bar",hR);var hS=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},hT=(a,b,c)=>(hS(a,b,"read from private field"),c?c.call(a):b.get(a)),hU=(a,b,c,d)=>(hS(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c);class hV extends fj.HTMLElement{constructor(){super();var a=mB;if(a.has(this))throw TypeError("Cannot add the same private member more than once");if(a instanceof WeakSet?a.add(this):a.set(this,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}}static get observedAttributes(){return[eK.MEDIA_CONTROLLER]}attributeChangedCallback(a,b,c){var d,e,f,g,h;a===eK.MEDIA_CONTROLLER&&(b&&(null==(e=null==(d=hT(this,mB))?void 0:d.unassociateElement)||e.call(d,this),hU(this,mB,null)),c&&this.isConnected&&(hU(this,mB,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=hT(this,mB))?void 0:g.associateElement)||h.call(g,this)))}connectedCallback(){var a,b,c;let{style:d}=fA(this.shadowRoot,":host");d.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let e=this.getAttribute(eK.MEDIA_CONTROLLER);e&&(hU(this,mB,null==(a=this.getRootNode())?void 0:a.getElementById(e)),null==(c=null==(b=hT(this,mB))?void 0:b.associateElement)||c.call(b,this))}disconnectedCallback(){var a,b;null==(b=null==(a=hT(this,mB))?void 0:a.unassociateElement)||b.call(a,this),hU(this,mB,null)}}mB=new WeakMap,hV.shadowRootOptions={mode:"open"},hV.getTemplateHTML=function(a,b={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(a,b)}
  `},hV.getSlotTemplateHTML=function(a,b){return`
    <slot></slot>
  `},fj.customElements.get("media-text-display")||fj.customElements.define("media-text-display",hV);var hW=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},hX=(a,b,c)=>(hW(a,b,"read from private field"),c?c.call(a):b.get(a));class hY extends hV{constructor(){super();var a,b,c,d=mC;if(d.has(this))throw TypeError("Cannot add the same private member more than once");d instanceof WeakSet?d.add(this):d.set(this,void 0),b=mC,c=this.shadowRoot.querySelector("slot"),hW(this,b,"write to private field"),b.set(this,c),hX(this,mC).textContent=fa(null!=(a=this.mediaDuration)?a:0)}static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_DURATION]}attributeChangedCallback(a,b,c){a===eN.MEDIA_DURATION&&(hX(this,mC).textContent=fa(+c)),super.attributeChangedCallback(a,b,c)}get mediaDuration(){return fC(this,eN.MEDIA_DURATION)}set mediaDuration(a){fD(this,eN.MEDIA_DURATION,a)}}mC=new WeakMap,hY.getSlotTemplateHTML=function(a,b){return`
    <slot>${fa(b.mediaDuration)}</slot>
  `},fj.customElements.get("media-duration-display")||fj.customElements.define("media-duration-display",hY);let hZ={2:e6("Network Error"),3:e6("Decode Error"),4:e6("Source Not Supported"),5:e6("Encryption Error")},h$={2:e6("A network error caused the media download to fail."),3:e6("A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format."),4:e6("An unsupported error occurred. The server or network failed, or your browser does not support this format."),5:e6("The media is encrypted and there are no keys to decrypt it.")},h_=a=>{var b,c;return 1===a.code?null:{title:null!=(b=hZ[a.code])?b:`Error ${a.code}`,message:null!=(c=h$[a.code])?c:a.message}};var h0=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)};function h1(a){var b;let{title:c,message:d}=null!=(b=h_(a))?b:{},e=e3(a.code),f="";return c&&(f+=`<slot name="error-${e}-title"><h3>${e3(c)}</h3></slot>`),d&&(f+=`<slot name="error-${e}-message"><p>${e3(d)}</p></slot>`),f}let h2=[eN.MEDIA_ERROR_CODE,eN.MEDIA_ERROR_MESSAGE];class h3 extends f6{constructor(){super(...arguments);var a=mD;if(a.has(this))throw TypeError("Cannot add the same private member more than once");a instanceof WeakSet?a.add(this):a.set(this,null)}static get observedAttributes(){return[...super.observedAttributes,...h2]}formatErrorMessage(a){return this.constructor.formatErrorMessage(a)}attributeChangedCallback(a,b,c){var d;if(super.attributeChangedCallback(a,b,c),!h2.includes(a))return;let e=null!=(d=this.mediaError)?d:{code:this.mediaErrorCode,message:this.mediaErrorMessage};if(this.open=e.code&&null!==h_(e),this.open&&(this.shadowRoot.querySelector("slot").name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector("#content").innerHTML=this.formatErrorMessage(e),!this.hasAttribute("aria-label"))){let{title:a}=h_(e);a&&this.setAttribute("aria-label",a)}}get mediaError(){var a;return h0(this,a=mD,"read from private field"),a.get(this)}set mediaError(a){var b;h0(this,b=mD,"write to private field"),b.set(this,a)}get mediaErrorCode(){return fC(this,"mediaerrorcode")}set mediaErrorCode(a){fD(this,"mediaerrorcode",a)}get mediaErrorMessage(){return fG(this,"mediaerrormessage")}set mediaErrorMessage(a){fH(this,"mediaerrormessage",a)}}mD=new WeakMap,h3.getSlotTemplateHTML=function(a){let b=+a.mediaerrorcode;return`
    <style>
      :host {
        background: rgb(20 20 30 / .8);
      }

      #content {
        display: block;
        padding: 1.2em 1.5em;
      }

      h3,
      p {
        margin-block: 0 .3em;
      }
    </style>
    <slot name="error-${b}" id="content">
      ${h1({code:b,message:a.mediaerrormessage})}
    </slot>
  `},h3.formatErrorMessage=h1,fj.customElements.get("media-error-dialog")||fj.customElements.define("media-error-dialog",h3);var h4=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)};let h5=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,h6=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`,h7=a=>{let b=a.mediaIsFullscreen?e6("exit fullscreen mode"):e6("enter fullscreen mode");a.setAttribute("aria-label",b)};class h8 extends hw{constructor(){super(...arguments);var a=mE;if(a.has(this))throw TypeError("Cannot add the same private member more than once");a instanceof WeakSet?a.add(this):a.set(this,null)}static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_IS_FULLSCREEN,eN.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),h7(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===eN.MEDIA_IS_FULLSCREEN&&h7(this)}get mediaFullscreenUnavailable(){return fG(this,eN.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(a){fH(this,eN.MEDIA_FULLSCREEN_UNAVAILABLE,a)}get mediaIsFullscreen(){return fE(this,eN.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(a){fF(this,eN.MEDIA_IS_FULLSCREEN,a)}handleClick(a){var b,c;h4(this,b=mE,"write to private field"),b.set(this,a);let d=(h4(this,c=mE,"read from private field"),c.get(this)instanceof PointerEvent),e=this.mediaIsFullscreen?new fj.CustomEvent(eJ.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new fj.CustomEvent(eJ.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:d});this.dispatchEvent(e)}}mE=new WeakMap,h8.getSlotTemplateHTML=function(a){return`
    <style>
      :host([${eN.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${eN.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${eN.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${eN.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${h5}</slot>
      <slot name="exit">${h6}</slot>
    </slot>
  `},h8.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${e6("Enter fullscreen mode")}</slot>
    <slot name="tooltip-exit">${e6("Exit fullscreen mode")}</slot>
  `},fj.customElements.get("media-fullscreen-button")||fj.customElements.define("media-fullscreen-button",h8);let{MEDIA_TIME_IS_LIVE:h9,MEDIA_PAUSED:ia}=eN,{MEDIA_SEEK_TO_LIVE_REQUEST:ib,MEDIA_PLAY_REQUEST:ic}=eJ,id=a=>{var b;let c=a.mediaPaused||!a.mediaTimeIsLive,d=c?e6("seek to live"):e6("playing live");a.setAttribute("aria-label",d);let e=null==(b=a.shadowRoot)?void 0:b.querySelector('slot[name="text"]');e&&(e.textContent=e6("live")),c?a.removeAttribute("aria-disabled"):a.setAttribute("aria-disabled","true")};class ie extends hw{static get observedAttributes(){return[...super.observedAttributes,h9,ia]}connectedCallback(){super.connectedCallback(),id(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),id(this)}get mediaPaused(){return fE(this,eN.MEDIA_PAUSED)}set mediaPaused(a){fF(this,eN.MEDIA_PAUSED,a)}get mediaTimeIsLive(){return fE(this,eN.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(a){fF(this,eN.MEDIA_TIME_IS_LIVE,a)}handleClick(){(this.mediaPaused||!this.mediaTimeIsLive)&&(this.dispatchEvent(new fj.CustomEvent(ib,{composed:!0,bubbles:!0})),this.hasAttribute(ia)&&this.dispatchEvent(new fj.CustomEvent(ic,{composed:!0,bubbles:!0})))}}ie.getSlotTemplateHTML=function(a){return`
    <style>
      :host { --media-tooltip-display: none; }
      
      slot[name=indicator] > *,
      :host ::slotted([slot=indicator]) {
        
        min-width: auto;
        fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
        color: var(--media-live-button-icon-color, rgb(140, 140, 140));
      }

      :host([${h9}]:not([${ia}])) slot[name=indicator] > *,
      :host([${h9}]:not([${ia}])) ::slotted([slot=indicator]) {
        fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
        color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
      }

      :host([${h9}]:not([${ia}])) {
        cursor: var(--media-cursor, not-allowed);
      }

      slot[name=text]{
        text-transform: uppercase;
      }

    </style>

    <slot name="indicator"><svg viewBox="0 0 6 12" aria-hidden="true"><circle cx="3" cy="6" r="2"></circle></svg></slot>
    
    <slot name="spacer">&nbsp;</slot><slot name="text">${e6("live")}</slot>
  `},fj.customElements.get("media-live-button")||fj.customElements.define("media-live-button",ie);var ig=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},ih=(a,b,c)=>(ig(a,b,"read from private field"),c?c.call(a):b.get(a)),ii=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},ij=(a,b,c,d)=>(ig(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c);let ik="loadingdelay",il="noautohide",im=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`;class io extends fj.HTMLElement{constructor(){if(super(),ii(this,mF,void 0),ii(this,mG,500),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}}static get observedAttributes(){return[eK.MEDIA_CONTROLLER,eN.MEDIA_PAUSED,eN.MEDIA_LOADING,ik]}attributeChangedCallback(a,b,c){var d,e,f,g,h;a===ik&&b!==c?this.loadingDelay=Number(c):a===eK.MEDIA_CONTROLLER&&(b&&(null==(e=null==(d=ih(this,mF))?void 0:d.unassociateElement)||e.call(d,this),ij(this,mF,null)),c&&this.isConnected&&(ij(this,mF,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=ih(this,mF))?void 0:g.associateElement)||h.call(g,this)))}connectedCallback(){var a,b,c;let d=this.getAttribute(eK.MEDIA_CONTROLLER);d&&(ij(this,mF,null==(a=this.getRootNode())?void 0:a.getElementById(d)),null==(c=null==(b=ih(this,mF))?void 0:b.associateElement)||c.call(b,this))}disconnectedCallback(){var a,b;null==(b=null==(a=ih(this,mF))?void 0:a.unassociateElement)||b.call(a,this),ij(this,mF,null)}get loadingDelay(){return ih(this,mG)}set loadingDelay(a){ij(this,mG,a);let{style:b}=fA(this.shadowRoot,":host");b.setProperty("--_loading-indicator-delay",`var(--media-loading-indicator-transition-delay, ${a}ms)`)}get mediaPaused(){return fE(this,eN.MEDIA_PAUSED)}set mediaPaused(a){fF(this,eN.MEDIA_PAUSED,a)}get mediaLoading(){return fE(this,eN.MEDIA_LOADING)}set mediaLoading(a){fF(this,eN.MEDIA_LOADING,a)}get mediaController(){return fG(this,eK.MEDIA_CONTROLLER)}set mediaController(a){fH(this,eK.MEDIA_CONTROLLER,a)}get noAutohide(){return fE(this,il)}set noAutohide(a){fF(this,il,a)}}mF=new WeakMap,mG=new WeakMap,io.shadowRootOptions={mode:"open"},io.getTemplateHTML=function(a){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, 500ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${eN.MEDIA_LOADING}]:not([${eN.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${eN.MEDIA_LOADING}]:not([${eN.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${eN.MEDIA_LOADING}]:not([${eN.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">${im}</slot>
    <div id="status" role="status" aria-live="polite">${e6("media loading")}</div>
  `},fj.customElements.get("media-loading-indicator")||fj.customElements.define("media-loading-indicator",io);let ip=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,iq=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,ir=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`,is=a=>{let b="off"===a.mediaVolumeLevel?e6("unmute"):e6("mute");a.setAttribute("aria-label",b)};class it extends hw{static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),is(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===eN.MEDIA_VOLUME_LEVEL&&is(this)}get mediaVolumeLevel(){return fG(this,eN.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(a){fH(this,eN.MEDIA_VOLUME_LEVEL,a)}handleClick(){let a="off"===this.mediaVolumeLevel?eJ.MEDIA_UNMUTE_REQUEST:eJ.MEDIA_MUTE_REQUEST;this.dispatchEvent(new fj.CustomEvent(a,{composed:!0,bubbles:!0}))}}it.getSlotTemplateHTML=function(a){return`
    <style>
      :host(:not([${eN.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${eN.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${eN.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${eN.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${eN.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${eN.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${eN.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${ip}</slot>
      <slot name="low">${iq}</slot>
      <slot name="medium">${iq}</slot>
      <slot name="high">${ir}</slot>
    </slot>
  `},it.getTooltipContentHTML=function(){return`
    <slot name="tooltip-mute">${e6("Mute")}</slot>
    <slot name="tooltip-unmute">${e6("Unmute")}</slot>
  `},fj.customElements.get("media-mute-button")||fj.customElements.define("media-mute-button",it);let iu=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`,iv=a=>{let b=a.mediaIsPip?e6("exit picture in picture mode"):e6("enter picture in picture mode");a.setAttribute("aria-label",b)};class iw extends hw{static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_IS_PIP,eN.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),iv(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===eN.MEDIA_IS_PIP&&iv(this)}get mediaPipUnavailable(){return fG(this,eN.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(a){fH(this,eN.MEDIA_PIP_UNAVAILABLE,a)}get mediaIsPip(){return fE(this,eN.MEDIA_IS_PIP)}set mediaIsPip(a){fF(this,eN.MEDIA_IS_PIP,a)}handleClick(){let a=this.mediaIsPip?eJ.MEDIA_EXIT_PIP_REQUEST:eJ.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new fj.CustomEvent(a,{composed:!0,bubbles:!0}))}}iw.getSlotTemplateHTML=function(a){return`
    <style>
      :host([${eN.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${eN.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${eN.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${eN.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${iu}</slot>
      <slot name="exit">${iu}</slot>
    </slot>
  `},iw.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${e6("Enter picture in picture mode")}</slot>
    <slot name="tooltip-exit">${e6("Exit picture in picture mode")}</slot>
  `},fj.customElements.get("media-pip-button")||fj.customElements.define("media-pip-button",iw);var ix=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot read from private field");return c?c.call(a):b.get(a)};let iy="rates",iz=[1,1.2,1.5,1.7,2];function iA(a){return Math.round(100*a)/100}class iB extends hw{constructor(){super();var a,b=mH,c=new gi(this,iy,{defaultValue:iz});if(b.has(this))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(this):b.set(this,c),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML=`${iA(null!=(a=this.mediaPlaybackRate)?a:1)}x`}static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_PLAYBACK_RATE,iy]}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),a===iy&&(ix(this,mH).value=c),a===eN.MEDIA_PLAYBACK_RATE){let a=c?+c:0/0,b=iA(Number.isNaN(a)?1:a);this.container.innerHTML=`${b}x`,this.setAttribute("aria-label",e6("Playback rate {playbackRate}",{playbackRate:b}))}}get rates(){return ix(this,mH)}set rates(a){a?Array.isArray(a)?ix(this,mH).value=a.join(" "):"string"==typeof a&&(ix(this,mH).value=a):ix(this,mH).value=""}get mediaPlaybackRate(){return fC(this,eN.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(a){fD(this,eN.MEDIA_PLAYBACK_RATE,a)}handleClick(){var a,b;let c=Array.from(ix(this,mH).values(),a=>+a).sort((a,b)=>a-b),d=null!=(b=null!=(a=c.find(a=>a>this.mediaPlaybackRate))?a:c[0])?b:1,e=new fj.CustomEvent(eJ.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:d});this.dispatchEvent(e)}}mH=new WeakMap,iB.getSlotTemplateHTML=function(a){let b=a.mediaplaybackrate?iA(+a.mediaplaybackrate):1;return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
    </style>
    <slot name="icon">${b}x</slot>
  `},iB.getTooltipContentHTML=function(){return e6("Playback rate")},fj.customElements.get("media-playback-rate-button")||fj.customElements.define("media-playback-rate-button",iB);let iC=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,iD=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`,iE=a=>{let b=a.mediaPaused?e6("play"):e6("pause");a.setAttribute("aria-label",b)};class iF extends hw{static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_PAUSED,eN.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),iE(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),(a===eN.MEDIA_PAUSED||a===eN.MEDIA_LANG)&&iE(this)}get mediaPaused(){return fE(this,eN.MEDIA_PAUSED)}set mediaPaused(a){fF(this,eN.MEDIA_PAUSED,a)}handleClick(){let a=this.mediaPaused?eJ.MEDIA_PLAY_REQUEST:eJ.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new fj.CustomEvent(a,{composed:!0,bubbles:!0}))}}iF.getSlotTemplateHTML=function(a){return`
    <style>
      :host([${eN.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${eN.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${eN.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${eN.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${iC}</slot>
      <slot name="pause">${iD}</slot>
    </slot>
  `},iF.getTooltipContentHTML=function(){return`
    <slot name="tooltip-play">${e6("Play")}</slot>
    <slot name="tooltip-pause">${e6("Pause")}</slot>
  `},fj.customElements.get("media-play-button")||fj.customElements.define("media-play-button",iF);let iG="placeholdersrc";class iH extends fj.HTMLElement{static get observedAttributes(){return[iG,"src"]}constructor(){if(super(),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}this.image=this.shadowRoot.querySelector("#image")}attributeChangedCallback(a,b,c){if("src"===a&&(null==c?this.image.removeAttribute("src"):this.image.setAttribute("src",c)),a===iG)if(null==c)this.image.style.removeProperty("background-image");else{var d;d=this.image,d.style["background-image"]=`url('${c}')`}}get placeholderSrc(){return fG(this,iG)}set placeholderSrc(a){fH(this,"src",a)}get src(){return fG(this,"src")}set src(a){fH(this,"src",a)}}iH.shadowRootOptions={mode:"open"},iH.getTemplateHTML=function(a){return`
    <style>
      :host {
        pointer-events: none;
        display: var(--media-poster-image-display, inline-block);
        box-sizing: border-box;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
        min-height: 100%;
        background-repeat: no-repeat;
        background-position: var(--media-poster-image-background-position, var(--media-object-position, center));
        background-size: var(--media-poster-image-background-size, var(--media-object-fit, contain));
        object-fit: var(--media-object-fit, contain);
        object-position: var(--media-object-position, center);
      }
    </style>

    <img part="poster img" aria-hidden="true" id="image"/>
  `},fj.customElements.get("media-poster-image")||fj.customElements.define("media-poster-image",iH);var iI=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)};mI=new WeakMap,fj.customElements.get("media-preview-chapter-display")||fj.customElements.define("media-preview-chapter-display",class extends hV{constructor(){var a;if(super(),mI.has(this))throw TypeError("Cannot add the same private member more than once");mI instanceof WeakSet?mI.add(this):mI.set(this,void 0),a=this.shadowRoot.querySelector("slot"),iI(this,mI,"write to private field"),mI.set(this,a)}static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_PREVIEW_CHAPTER,eN.MEDIA_LANG]}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),(a===eN.MEDIA_PREVIEW_CHAPTER||a===eN.MEDIA_LANG)&&c!==b&&null!=c)if((iI(this,mI,"read from private field"),mI.get(this)).textContent=c,""!==c){let a=e6("chapter: {chapterName}",{chapterName:c});this.setAttribute("aria-valuetext",a)}else this.removeAttribute("aria-valuetext")}get mediaPreviewChapter(){return fG(this,eN.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(a){fH(this,eN.MEDIA_PREVIEW_CHAPTER,a)}});var iJ=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},iK=(a,b,c)=>(iJ(a,b,"read from private field"),c?c.call(a):b.get(a)),iL=(a,b,c,d)=>(iJ(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c);class iM extends fj.HTMLElement{constructor(){super();var a=mJ;if(a.has(this))throw TypeError("Cannot add the same private member more than once");if(a instanceof WeakSet?a.add(this):a.set(this,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}}static get observedAttributes(){return[eK.MEDIA_CONTROLLER,eN.MEDIA_PREVIEW_IMAGE,eN.MEDIA_PREVIEW_COORDS]}connectedCallback(){var a,b,c;let d=this.getAttribute(eK.MEDIA_CONTROLLER);d&&(iL(this,mJ,null==(a=this.getRootNode())?void 0:a.getElementById(d)),null==(c=null==(b=iK(this,mJ))?void 0:b.associateElement)||c.call(b,this))}disconnectedCallback(){var a,b;null==(b=null==(a=iK(this,mJ))?void 0:a.unassociateElement)||b.call(a,this),iL(this,mJ,null)}attributeChangedCallback(a,b,c){var d,e,f,g,h;[eN.MEDIA_PREVIEW_IMAGE,eN.MEDIA_PREVIEW_COORDS].includes(a)&&this.update(),a===eK.MEDIA_CONTROLLER&&(b&&(null==(e=null==(d=iK(this,mJ))?void 0:d.unassociateElement)||e.call(d,this),iL(this,mJ,null)),c&&this.isConnected&&(iL(this,mJ,null==(f=this.getRootNode())?void 0:f.getElementById(c)),null==(h=null==(g=iK(this,mJ))?void 0:g.associateElement)||h.call(g,this)))}get mediaPreviewImage(){return fG(this,eN.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(a){fH(this,eN.MEDIA_PREVIEW_IMAGE,a)}get mediaPreviewCoords(){let a=this.getAttribute(eN.MEDIA_PREVIEW_COORDS);if(a)return a.split(/\s+/).map(a=>+a)}set mediaPreviewCoords(a){a?this.setAttribute(eN.MEDIA_PREVIEW_COORDS,a.join(" ")):this.removeAttribute(eN.MEDIA_PREVIEW_COORDS)}update(){let a,b,c=this.mediaPreviewCoords,d=this.mediaPreviewImage;if(!(c&&d))return;let[e,f,g,h]=c,i=d.split("#")[0],j=getComputedStyle(this),{maxWidth:k,maxHeight:l,minWidth:m,minHeight:n}=j;if("fill"===(j.getPropertyValue("--media-preview-thumbnail-object-fit").trim()||"contain")){let c=parseInt(k)/g,d=parseInt(l)/h,e=parseInt(m)/g,f=parseInt(n)/h;a=c<1?c:Math.max(c,e),b=d<1?d:Math.max(d,f)}else{let c=Math.min(parseInt(k)/g,parseInt(l)/h),d=Math.max(parseInt(m)/g,parseInt(n)/h),e=c<1?c:d>1?d:1;a=e,b=e}let{style:o}=fA(this.shadowRoot,":host"),p=fA(this.shadowRoot,"img").style,q=this.shadowRoot.querySelector("img"),r=1>Math.min(a,b)?"min":"max";o.setProperty(`${r}-width`,"initial","important"),o.setProperty(`${r}-height`,"initial","important"),o.width=`${g*a}px`,o.height=`${h*b}px`;let s=()=>{p.width=`${this.imgWidth*a}px`,p.height=`${this.imgHeight*b}px`,p.display="block"};q.src!==i&&(q.onload=()=>{this.imgWidth=q.naturalWidth,this.imgHeight=q.naturalHeight,s(),q.onload=null},q.src=i,s()),s(),p.transform=`translate(-${e*a}px, -${f*b}px)`}}mJ=new WeakMap,iM.shadowRootOptions={mode:"open"},iM.getTemplateHTML=function(a){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `},fj.customElements.get("media-preview-thumbnail")||fj.customElements.define("media-preview-thumbnail",iM);var iN=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},iO=(a,b,c)=>(iN(a,b,"read from private field"),c?c.call(a):b.get(a));mK=new WeakMap,fj.customElements.get("media-preview-time-display")||fj.customElements.define("media-preview-time-display",class extends hV{constructor(){var a;if(super(),mK.has(this))throw TypeError("Cannot add the same private member more than once");mK instanceof WeakSet?mK.add(this):mK.set(this,void 0),a=this.shadowRoot.querySelector("slot"),iN(this,mK,"write to private field"),mK.set(this,a),iO(this,mK).textContent=fa(0)}static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_PREVIEW_TIME]}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===eN.MEDIA_PREVIEW_TIME&&null!=c&&(iO(this,mK).textContent=fa(parseFloat(c)))}get mediaPreviewTime(){return fC(this,eN.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(a){fD(this,eN.MEDIA_PREVIEW_TIME,a)}});let iP="seekoffset";class iQ extends hw{static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_CURRENT_TIME,iP]}connectedCallback(){super.connectedCallback(),this.seekOffset=fC(this,iP,30)}attributeChangedCallback(a,b,c){var d;super.attributeChangedCallback(a,b,c),d=this.seekOffset,this.setAttribute("aria-label",e6("seek back {seekOffset} seconds",{seekOffset:d})),a===iP&&(this.seekOffset=fC(this,iP,30))}get seekOffset(){return fC(this,iP,30)}set seekOffset(a){fD(this,iP,a),this.setAttribute("aria-label",e6("seek back {seekOffset} seconds",{seekOffset:this.seekOffset})),ft(fu(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return fC(this,eN.MEDIA_CURRENT_TIME,0)}set mediaCurrentTime(a){fD(this,eN.MEDIA_CURRENT_TIME,a)}handleClick(){let a=Math.max(this.mediaCurrentTime-this.seekOffset,0),b=new fj.CustomEvent(eJ.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:a});this.dispatchEvent(b)}}iQ.getSlotTemplateHTML=function(a,b){let c;return`
    <slot name="icon">${c=b.seekOffset,`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(2.18 19.87)">${c}</text>
    <path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/>
  </svg>`}</slot>
  `},iQ.getTooltipContentHTML=function(){return e6("Seek backward")},fj.customElements.get("media-seek-backward-button")||fj.customElements.define("media-seek-backward-button",iQ);let iR="seekoffset";class iS extends hw{static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_CURRENT_TIME,iR]}connectedCallback(){super.connectedCallback(),this.seekOffset=fC(this,iR,30)}attributeChangedCallback(a,b,c){var d;super.attributeChangedCallback(a,b,c),d=this.seekOffset,this.setAttribute("aria-label",e6("seek forward {seekOffset} seconds",{seekOffset:d})),a===iR&&(this.seekOffset=fC(this,iR,30))}get seekOffset(){return fC(this,iR,30)}set seekOffset(a){fD(this,iR,a),this.setAttribute("aria-label",e6("seek forward {seekOffset} seconds",{seekOffset:this.seekOffset})),ft(fu(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return fC(this,eN.MEDIA_CURRENT_TIME,0)}set mediaCurrentTime(a){fD(this,eN.MEDIA_CURRENT_TIME,a)}handleClick(){let a=this.mediaCurrentTime+this.seekOffset,b=new fj.CustomEvent(eJ.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:a});this.dispatchEvent(b)}}iS.getSlotTemplateHTML=function(a,b){let c;return`
    <slot name="icon">${c=b.seekOffset,`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(8.9 19.87)">${c}</text>
    <path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/>
  </svg>`}</slot>
  `},iS.getTooltipContentHTML=function(){return e6("Seek forward")},fj.customElements.get("media-seek-forward-button")||fj.customElements.define("media-seek-forward-button",iS);var iT=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},iU=(a,b,c)=>(iT(a,b,"read from private field"),c?c.call(a):b.get(a)),iV=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},iW=(a,b,c,d)=>(iT(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),iX=(a,b,c)=>(iT(a,b,"access private method"),c);let iY={REMAINING:"remaining",SHOW_DURATION:"showduration",NO_TOGGLE:"notoggle"},iZ=[...Object.values(iY),eN.MEDIA_CURRENT_TIME,eN.MEDIA_DURATION,eN.MEDIA_SEEKABLE],i$=["Enter"," "],i_="&nbsp;/&nbsp;",i0=(a,{timesSep:b=i_}={})=>{var c,d;let e=null!=(c=a.mediaCurrentTime)?c:0,[,f]=null!=(d=a.mediaSeekable)?d:[],g=0;Number.isFinite(a.mediaDuration)?g=a.mediaDuration:Number.isFinite(f)&&(g=f);let h=a.remaining?fa(0-(g-e)):fa(e);return a.showDuration?`${h}${b}${fa(g)}`:h};class i1 extends hV{constructor(){super(),iV(this,mO),iV(this,mQ),iV(this,mS),iV(this,mU),iV(this,mL,void 0),iV(this,mM,null),iV(this,mN,a=>{let{metaKey:b,altKey:c,key:d}=a;b||c||!i$.includes(d)?this.removeEventListener("keyup",iU(this,mM)):this.addEventListener("keyup",iU(this,mM))}),iW(this,mL,this.shadowRoot.querySelector("slot")),iU(this,mL).innerHTML=`${i0(this)}`}static get observedAttributes(){return[...super.observedAttributes,...iZ,"disabled"]}connectedCallback(){let{style:a}=fA(this.shadowRoot,":host(:hover:not([notoggle]))");a.setProperty("cursor","var(--media-cursor, pointer)"),a.setProperty("background","var(--media-control-hover-background, rgba(50 50 70 / .7))"),this.setAttribute("aria-label",e6("playback time")),iX(this,mS,mT).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute("remaining")?this.removeAttribute("remaining"):this.setAttribute("remaining",""))}disconnectedCallback(){this.disable(),iX(this,mQ,mR).call(this),super.disconnectedCallback()}attributeChangedCallback(a,b,c){this.setAttribute("aria-label",e6("playback time")),iZ.includes(a)?this.update():"disabled"===a&&c!==b?null==c?iX(this,mS,mT).call(this):iX(this,mU,mV).call(this):a===iY.NO_TOGGLE&&c!==b&&(this.noToggle?iX(this,mU,mV).call(this):iX(this,mS,mT).call(this)),super.attributeChangedCallback(a,b,c)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return fE(this,iY.REMAINING)}set remaining(a){fF(this,iY.REMAINING,a)}get showDuration(){return fE(this,iY.SHOW_DURATION)}set showDuration(a){fF(this,iY.SHOW_DURATION,a)}get noToggle(){return fE(this,iY.NO_TOGGLE)}set noToggle(a){fF(this,iY.NO_TOGGLE,a)}get mediaDuration(){return fC(this,eN.MEDIA_DURATION)}set mediaDuration(a){fD(this,eN.MEDIA_DURATION,a)}get mediaCurrentTime(){return fC(this,eN.MEDIA_CURRENT_TIME)}set mediaCurrentTime(a){fD(this,eN.MEDIA_CURRENT_TIME,a)}get mediaSeekable(){let a=this.getAttribute(eN.MEDIA_SEEKABLE);if(a)return a.split(":").map(a=>+a)}set mediaSeekable(a){null==a?this.removeAttribute(eN.MEDIA_SEEKABLE):this.setAttribute(eN.MEDIA_SEEKABLE,a.join(":"))}update(){let a=i0(this);(a=>{var b;let c=a.mediaCurrentTime,[,d]=null!=(b=a.mediaSeekable)?b:[],e=null;if(Number.isFinite(a.mediaDuration)?e=a.mediaDuration:Number.isFinite(d)&&(e=d),null==c||null===e)return a.setAttribute("aria-description",e6("video not loaded, unknown time."));let f=a.remaining?e9(0-(e-c)):e9(c);if(!a.showDuration)return a.setAttribute("aria-description",f);let g=e6("{currentTime} of {totalTime}",{currentTime:f,totalTime:e9(e)});a.setAttribute("aria-description",g)})(this),a!==iU(this,mL).innerHTML&&(iU(this,mL).innerHTML=a)}}mL=new WeakMap,mM=new WeakMap,mN=new WeakMap,mO=new WeakSet,mP=function(){iU(this,mM)||(iW(this,mM,a=>{let{key:b}=a;i$.includes(b)?this.toggleTimeDisplay():this.removeEventListener("keyup",iU(this,mM))}),this.addEventListener("keydown",iU(this,mN)),this.addEventListener("click",this.toggleTimeDisplay))},mQ=new WeakSet,mR=function(){iU(this,mM)&&(this.removeEventListener("keyup",iU(this,mM)),this.removeEventListener("keydown",iU(this,mN)),this.removeEventListener("click",this.toggleTimeDisplay),iW(this,mM,null))},mS=new WeakSet,mT=function(){this.noToggle||this.hasAttribute("disabled")||(this.setAttribute("role","button"),this.enable(),iX(this,mO,mP).call(this))},mU=new WeakSet,mV=function(){this.removeAttribute("role"),this.disable(),iX(this,mQ,mR).call(this)},i1.getSlotTemplateHTML=function(a,b){return`
    <slot>${i0(b)}</slot>
  `},fj.customElements.get("media-time-display")||fj.customElements.define("media-time-display",i1);var i2=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},i3=(a,b,c)=>(i2(a,b,"read from private field"),c?c.call(a):b.get(a)),i4=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},i5=(a,b,c,d)=>(i2(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c);class i6{constructor(a,b,c){i4(this,mW,void 0),i4(this,mX,void 0),i4(this,mY,void 0),i4(this,mZ,void 0),i4(this,m$,void 0),i4(this,m_,void 0),i4(this,m0,void 0),i4(this,m1,void 0),i4(this,m2,0),i4(this,m3,(a=performance.now())=>{i5(this,m2,requestAnimationFrame(i3(this,m3))),i5(this,mZ,performance.now()-i3(this,mY));let b=1e3/this.fps;if(i3(this,mZ)>b){let c,d;i5(this,mY,a-i3(this,mZ)%b);let e=1e3/((a-i3(this,mX))/++(c=this,d=m$,{set _(a){i5(c,d,a,void 0)},get _(){return i3(c,d,void 0)}})._),f=(a-i3(this,m_))/1e3/this.duration,g=i3(this,m0)+f*this.playbackRate;g-i3(this,mW).valueAsNumber>0?i5(this,m1,this.playbackRate/this.duration/e):(i5(this,m1,.995*i3(this,m1)),g=i3(this,mW).valueAsNumber+i3(this,m1)),this.callback(g)}}),i5(this,mW,a),this.callback=b,this.fps=c}start(){0===i3(this,m2)&&(i5(this,mY,performance.now()),i5(this,mX,i3(this,mY)),i5(this,m$,0),i3(this,m3).call(this))}stop(){0!==i3(this,m2)&&(cancelAnimationFrame(i3(this,m2)),i5(this,m2,0))}update({start:a,duration:b,playbackRate:c}){let d=a-i3(this,mW).valueAsNumber,e=Math.abs(b-this.duration);(d>0||d<-.5/b||e>=.5)&&this.callback(a),i5(this,m0,a),i5(this,m_,performance.now()),this.duration=b,this.playbackRate=c}}mW=new WeakMap,mX=new WeakMap,mY=new WeakMap,mZ=new WeakMap,m$=new WeakMap,m_=new WeakMap,m0=new WeakMap,m1=new WeakMap,m2=new WeakMap,m3=new WeakMap;var i7=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},i8=(a,b,c)=>(i7(a,b,"read from private field"),c?c.call(a):b.get(a)),i9=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},ja=(a,b,c,d)=>(i7(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),jb=(a,b,c)=>(i7(a,b,"access private method"),c);let jc=(a,b=a.mediaCurrentTime)=>{let c=Number.isFinite(a.mediaSeekableStart)?a.mediaSeekableStart:0,d=Number.isFinite(a.mediaDuration)?a.mediaDuration:a.mediaSeekableEnd;return Number.isNaN(d)?0:Math.max(0,Math.min((b-c)/(d-c),1))},jd=(a,b=a.range.valueAsNumber)=>{let c=Number.isFinite(a.mediaSeekableStart)?a.mediaSeekableStart:0,d=Number.isFinite(a.mediaDuration)?a.mediaDuration:a.mediaSeekableEnd;return Number.isNaN(d)?0:b*(d-c)+c};class je extends hN{constructor(){super(),i9(this,nf),i9(this,ni),i9(this,nk),i9(this,nm),i9(this,no),i9(this,nq),i9(this,ns),i9(this,m4,null),i9(this,m5,void 0),i9(this,m6,void 0),i9(this,m7,void 0),i9(this,m8,void 0),i9(this,m9,void 0),i9(this,na,void 0),i9(this,nb,void 0),i9(this,nc,void 0),i9(this,nd,void 0),i9(this,ne,()=>{jb(this,nf,ng).call(this)?i8(this,m5).start():i8(this,m5).stop()}),i9(this,nh,a=>{!this.dragging&&(e_(a)&&(this.range.valueAsNumber=a),i8(this,nd)||this.updateBar())}),this.shadowRoot.querySelector("#track").insertAdjacentHTML("afterbegin",'<div id="buffered" part="buffered"></div>'),ja(this,m6,this.shadowRoot.querySelectorAll('[part~="box"]')),ja(this,m8,this.shadowRoot.querySelector('[part~="preview-box"]')),ja(this,m9,this.shadowRoot.querySelector('[part~="current-box"]'));let a=getComputedStyle(this);ja(this,na,parseInt(a.getPropertyValue("--media-box-padding-left"))),ja(this,nb,parseInt(a.getPropertyValue("--media-box-padding-right"))),ja(this,m5,new i6(this.range,i8(this,nh),60))}static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_PAUSED,eN.MEDIA_DURATION,eN.MEDIA_SEEKABLE,eN.MEDIA_CURRENT_TIME,eN.MEDIA_PREVIEW_IMAGE,eN.MEDIA_PREVIEW_TIME,eN.MEDIA_PREVIEW_CHAPTER,eN.MEDIA_BUFFERED,eN.MEDIA_PLAYBACK_RATE,eN.MEDIA_LOADING,eN.MEDIA_ENDED]}connectedCallback(){var a;super.connectedCallback(),this.range.setAttribute("aria-label",e6("seek")),i8(this,ne).call(this),ja(this,m4,this.getRootNode()),null==(a=i8(this,m4))||a.addEventListener("transitionstart",this)}disconnectedCallback(){var a;super.disconnectedCallback(),i8(this,m5).stop(),null==(a=i8(this,m4))||a.removeEventListener("transitionstart",this),ja(this,m4,null)}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),b!=c){if(a===eN.MEDIA_CURRENT_TIME||a===eN.MEDIA_PAUSED||a===eN.MEDIA_ENDED||a===eN.MEDIA_LOADING||a===eN.MEDIA_DURATION||a===eN.MEDIA_SEEKABLE){let a,b,c,d;i8(this,m5).update({start:jc(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),i8(this,ne).call(this),a=this.range,b=e9(+jd(this)),c=e9(+this.mediaSeekableEnd),d=b&&c?e6("{currentTime} of {totalTime}",{currentTime:b,totalTime:c}):e6("video not loaded, unknown time."),a.setAttribute("aria-valuetext",d)}else a===eN.MEDIA_BUFFERED&&this.updateBufferedBar();(a===eN.MEDIA_DURATION||a===eN.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=i8(this,nc),this.updateBar())}}get mediaChaptersCues(){return i8(this,nc)}set mediaChaptersCues(a){var b;ja(this,nc,a),this.updateSegments(null==(b=i8(this,nc))?void 0:b.map(a=>({start:jc(this,a.startTime),end:jc(this,a.endTime)})))}get mediaPaused(){return fE(this,eN.MEDIA_PAUSED)}set mediaPaused(a){fF(this,eN.MEDIA_PAUSED,a)}get mediaLoading(){return fE(this,eN.MEDIA_LOADING)}set mediaLoading(a){fF(this,eN.MEDIA_LOADING,a)}get mediaDuration(){return fC(this,eN.MEDIA_DURATION)}set mediaDuration(a){fD(this,eN.MEDIA_DURATION,a)}get mediaCurrentTime(){return fC(this,eN.MEDIA_CURRENT_TIME)}set mediaCurrentTime(a){fD(this,eN.MEDIA_CURRENT_TIME,a)}get mediaPlaybackRate(){return fC(this,eN.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(a){fD(this,eN.MEDIA_PLAYBACK_RATE,a)}get mediaBuffered(){let a=this.getAttribute(eN.MEDIA_BUFFERED);return a?a.split(" ").map(a=>a.split(":").map(a=>+a)):[]}set mediaBuffered(a){if(!a)return void this.removeAttribute(eN.MEDIA_BUFFERED);let b=a.map(a=>a.join(":")).join(" ");this.setAttribute(eN.MEDIA_BUFFERED,b)}get mediaSeekable(){let a=this.getAttribute(eN.MEDIA_SEEKABLE);if(a)return a.split(":").map(a=>+a)}set mediaSeekable(a){null==a?this.removeAttribute(eN.MEDIA_SEEKABLE):this.setAttribute(eN.MEDIA_SEEKABLE,a.join(":"))}get mediaSeekableEnd(){var a;let[,b=this.mediaDuration]=null!=(a=this.mediaSeekable)?a:[];return b}get mediaSeekableStart(){var a;let[b=0]=null!=(a=this.mediaSeekable)?a:[];return b}get mediaPreviewImage(){return fG(this,eN.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(a){fH(this,eN.MEDIA_PREVIEW_IMAGE,a)}get mediaPreviewTime(){return fC(this,eN.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(a){fD(this,eN.MEDIA_PREVIEW_TIME,a)}get mediaEnded(){return fE(this,eN.MEDIA_ENDED)}set mediaEnded(a){fF(this,eN.MEDIA_ENDED,a)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){var a;let b,c=this.mediaBuffered;if(!c.length)return;if(this.mediaEnded)b=1;else{let d=this.mediaCurrentTime,[,e=this.mediaSeekableStart]=null!=(a=c.find(([a,b])=>a<=d&&d<=b))?a:[];b=jc(this,e)}let{style:d}=fA(this.shadowRoot,"#buffered");d.setProperty("width",`${100*b}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector('slot[name="current"]').assignedElements().length)return;let a=fA(this.shadowRoot,"#current-rail"),b=fA(this.shadowRoot,'[part~="current-box"]'),c=jb(this,ni,nj).call(this,i8(this,m9)),d=jb(this,nk,nl).call(this,c,this.range.valueAsNumber),e=jb(this,nm,nn).call(this,c,this.range.valueAsNumber);a.style.transform=`translateX(${d})`,a.style.setProperty("--_range-width",`${c.range.width}`),b.style.setProperty("--_box-shift",`${e}`),b.style.setProperty("--_box-width",`${c.box.width}px`),b.style.setProperty("visibility","initial")}handleEvent(a){switch(super.handleEvent(a),a.type){case"input":jb(this,ns,nt).call(this);break;case"pointermove":jb(this,no,np).call(this,a);break;case"pointerup":i8(this,nd)&&ja(this,nd,!1);break;case"pointerdown":ja(this,nd,!0);break;case"pointerleave":jb(this,nq,nr).call(this,null);break;case"transitionstart":fv(a.target,this)&&setTimeout(()=>i8(this,ne).call(this),0)}}}m4=new WeakMap,m5=new WeakMap,m6=new WeakMap,m7=new WeakMap,m8=new WeakMap,m9=new WeakMap,na=new WeakMap,nb=new WeakMap,nc=new WeakMap,nd=new WeakMap,ne=new WeakMap,nf=new WeakSet,ng=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&fz(this)},nh=new WeakMap,ni=new WeakSet,nj=function(a){var b;let c=(null!=(b=this.getAttribute("bounds")?fw(this,`#${this.getAttribute("bounds")}`):this.parentElement)?b:this).getBoundingClientRect(),d=this.range.getBoundingClientRect(),e=a.offsetWidth,f=-(d.left-c.left-e/2),g=c.right-d.left-e/2;return{box:{width:e,min:f,max:g},bounds:c,range:d}},nk=new WeakSet,nl=function(a,b){let c=`${100*b}%`,{width:d,min:e,max:f}=a.box;if(!d)return c;if(!Number.isNaN(e)){let a=`calc(1 / var(--_range-width) * 100 * ${e}% + var(--media-box-padding-left))`;c=`max(${a}, ${c})`}if(!Number.isNaN(f)){let a=`calc(1 / var(--_range-width) * 100 * ${f}% - var(--media-box-padding-right))`;c=`min(${c}, ${a})`}return c},nm=new WeakSet,nn=function(a,b){let{width:c,min:d,max:e}=a.box,f=b*a.range.width;if(f<d+i8(this,na)){let b=a.range.left-a.bounds.left-i8(this,na);return`${f-c/2+b}px`}if(f>e-i8(this,nb)){let b=a.bounds.right-a.range.right-i8(this,nb);return`${f+c/2-b-a.range.width}px`}return 0},no=new WeakSet,np=function(a){let b=[...i8(this,m6)].some(b=>a.composedPath().includes(b));if(!this.dragging&&(b||!a.composedPath().includes(this)))return void jb(this,nq,nr).call(this,null);let c=this.mediaSeekableEnd;if(!c)return;let d=fA(this.shadowRoot,"#preview-rail"),e=fA(this.shadowRoot,'[part~="preview-box"]'),f=jb(this,ni,nj).call(this,i8(this,m8)),g=(a.clientX-f.range.left)/f.range.width;g=Math.max(0,Math.min(1,g));let h=jb(this,nk,nl).call(this,f,g),i=jb(this,nm,nn).call(this,f,g);d.style.transform=`translateX(${h})`,d.style.setProperty("--_range-width",`${f.range.width}`),e.style.setProperty("--_box-shift",`${i}`),e.style.setProperty("--_box-width",`${f.box.width}px`),1>Math.abs(Math.round(i8(this,m7))-Math.round(g*c))&&g>.01&&g<.99||(ja(this,m7,g*c),jb(this,nq,nr).call(this,i8(this,m7)))},nq=new WeakSet,nr=function(a){this.dispatchEvent(new fj.CustomEvent(eJ.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:a}))},ns=new WeakSet,nt=function(){i8(this,m5).stop();let a=jd(this);this.dispatchEvent(new fj.CustomEvent(eJ.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:a}))},je.shadowRootOptions={mode:"open"},je.getContainerTemplateHTML=function(a){return`
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${eN.MEDIA_PREVIEW_IMAGE}], [${eN.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${eN.MEDIA_PREVIEW_IMAGE}], [${eN.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${eN.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${eN.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${eN.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${eN.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${eN.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${eN.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${eN.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${eN.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${eN.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${eN.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${eN.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${eN.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${iM.shadowRootOptions.mode}">
            ${iM.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `},fj.customElements.get("media-time-range")||fj.customElements.define("media-time-range",je);var jf=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot read from private field");return c?c.call(a):b.get(a)};nu=new WeakMap,fj.customElements.get("media-volume-range")||fj.customElements.define("media-volume-range",class extends hN{constructor(){super(...arguments);var a=()=>{let a=this.range.value,b=new fj.CustomEvent(eJ.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:a});this.dispatchEvent(b)};if(nu.has(this))throw TypeError("Cannot add the same private member more than once");nu instanceof WeakSet?nu.add(this):nu.set(this,a)}static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_VOLUME,eN.MEDIA_MUTED,eN.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute("aria-label",e6("volume")),this.range.addEventListener("input",jf(this,nu))}disconnectedCallback(){this.range.removeEventListener("input",jf(this,nu)),super.disconnectedCallback()}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),a===eN.MEDIA_VOLUME||a===eN.MEDIA_MUTED){let a;this.range.valueAsNumber=this.mediaMuted?0:this.mediaVolume,this.range.setAttribute("aria-valuetext",(a=this.range.valueAsNumber,`${Math.round(100*a)}%`)),this.updateBar()}}get mediaVolume(){return fC(this,eN.MEDIA_VOLUME,1)}set mediaVolume(a){fD(this,eN.MEDIA_VOLUME,a)}get mediaMuted(){return fE(this,eN.MEDIA_MUTED)}set mediaMuted(a){fF(this,eN.MEDIA_MUTED,a)}get mediaVolumeUnavailable(){return fG(this,eN.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(a){fH(this,eN.MEDIA_VOLUME_UNAVAILABLE,a)}});class jg extends hw{constructor(){super(...arguments),this.container=null}static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_LOOP]}connectedCallback(){var a;super.connectedCallback(),this.setAttribute("role","switch"),this.container=(null==(a=this.shadowRoot)?void 0:a.querySelector("#icon"))||null,this.container&&(this.container.textContent=e6("Loop"))}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===eN.MEDIA_LOOP&&this.container&&this.setAttribute("aria-checked",this.mediaLoop?"true":"false")}get mediaLoop(){return fE(this,eN.MEDIA_LOOP)}set mediaLoop(a){fF(this,eN.MEDIA_LOOP,a)}handleClick(){let a=!this.mediaLoop,b=new fj.CustomEvent(eJ.MEDIA_LOOP_REQUEST,{composed:!0,bubbles:!0,detail:a});this.dispatchEvent(b)}}jg.getSlotTemplateHTML=function(a){return`
      <style>
        :host {
          min-width: 4ch;
          padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1rem;
          font-weight: var(--media-button-font-weight, normal);
        }

        #checked-indicator {
          display: none;
        }

        :host([${eN.MEDIA_LOOP}]) #checked-indicator {
          display: block;
        }
      </style>
      
      <span id="icon">
     </span>

      <div id="checked-indicator">
        <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
          <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
        </svg>
      </div>
    `},jg.getTooltipContentHTML=function(){return e6("Loop")},fj.customElements.get("media-loop-button")||fj.customElements.define("media-loop-button",jg);var jh=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},ji=(a,b,c)=>(jh(a,b,"read from private field"),c?c.call(a):b.get(a)),jj=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},jk=(a,b,c,d)=>(jh(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c);let jl={processCallback(a,b,c){if(c){for(let[a,d]of b)if(a in c){let b=c[a];"boolean"==typeof b&&d instanceof jt&&"boolean"==typeof d.element[d.attributeName]?d.booleanValue=b:"function"==typeof b&&d instanceof jt?d.element[d.attributeName]=b:d.value=b}}}};class jm extends fj.DocumentFragment{constructor(a,b,c=jl){var d;super(),jj(this,nv,void 0),jj(this,nw,void 0),this.append(a.content.cloneNode(!0)),jk(this,nv,jn(this)),jk(this,nw,c),null==(d=c.createCallback)||d.call(c,this,ji(this,nv),b),c.processCallback(this,ji(this,nv),b)}update(a){ji(this,nw).processCallback(this,ji(this,nv),a)}}nv=new WeakMap,nw=new WeakMap;let jn=(a,b=[])=>{let c,d;for(let e of a.attributes||[])if(e.value.includes("{{")){let f=new js;for([c,d]of jp(e.value))if(c){let c=new jt(a,e.name,e.namespaceURI);f.append(c),b.push([d,c])}else f.append(d);e.value=f.toString()}for(let e of a.childNodes)if(1!==e.nodeType||e instanceof HTMLTemplateElement){let f=e.data;if(1===e.nodeType||f.includes("{{")){let g=[];if(f)for([c,d]of jp(f))if(c){let c=new ju(a);g.push(c),b.push([d,c])}else g.push(new Text(d));else if(e instanceof HTMLTemplateElement){let c=new jv(a,e);g.push(c),b.push([c.expression,c])}e.replaceWith(...g.flatMap(a=>a.replacementNodes||[a]))}}else jn(e,b);return b},jo={},jp=a=>{let b="",c=0,d=jo[a],e=0,f;if(d)return d;for(d=[];f=a[e];e++)"{"===f&&"{"===a[e+1]&&"\\"!==a[e-1]&&a[e+2]&&1==++c?(b&&d.push([0,b]),b="",e++):"}"!==f||"}"!==a[e+1]||"\\"===a[e-1]||--c?b+=f||"":(d.push([1,b.trim()]),b="",e++);return b&&d.push([0,(c>0?"{{":"")+b]),jo[a]=d};class jq{get value(){return""}set value(a){}toString(){return this.value}}let jr=new WeakMap;class js{constructor(){jj(this,nx,[])}[Symbol.iterator](){return ji(this,nx).values()}get length(){return ji(this,nx).length}item(a){return ji(this,nx)[a]}append(...a){for(let b of a)b instanceof jt&&jr.set(b,this),ji(this,nx).push(b)}toString(){return ji(this,nx).join("")}}nx=new WeakMap;class jt extends jq{constructor(a,b,c){super(),jj(this,nC),jj(this,ny,""),jj(this,nz,void 0),jj(this,nA,void 0),jj(this,nB,void 0),jk(this,nz,a),jk(this,nA,b),jk(this,nB,c)}get attributeName(){return ji(this,nA)}get attributeNamespace(){return ji(this,nB)}get element(){return ji(this,nz)}get value(){return ji(this,ny)}set value(a){ji(this,ny)!==a&&(jk(this,ny,a),ji(this,nC,nD)&&1!==ji(this,nC,nD).length?ji(this,nz).setAttributeNS(ji(this,nB),ji(this,nA),ji(this,nC,nD).toString()):null==a?ji(this,nz).removeAttributeNS(ji(this,nB),ji(this,nA)):ji(this,nz).setAttributeNS(ji(this,nB),ji(this,nA),a))}get booleanValue(){return ji(this,nz).hasAttributeNS(ji(this,nB),ji(this,nA))}set booleanValue(a){if(ji(this,nC,nD)&&1!==ji(this,nC,nD).length)throw new DOMException("Value is not fully templatized");this.value=a?"":null}}ny=new WeakMap,nz=new WeakMap,nA=new WeakMap,nB=new WeakMap,nC=new WeakSet,nD=function(){return jr.get(this)};class ju extends jq{constructor(a,b){super(),jj(this,nE,void 0),jj(this,nF,void 0),jk(this,nE,a),jk(this,nF,b?[...b]:[new Text])}get replacementNodes(){return ji(this,nF)}get parentNode(){return ji(this,nE)}get nextSibling(){return ji(this,nF)[ji(this,nF).length-1].nextSibling}get previousSibling(){return ji(this,nF)[0].previousSibling}get value(){return ji(this,nF).map(a=>a.textContent).join("")}set value(a){this.replace(a)}replace(...a){let b=a.flat().flatMap(a=>null==a?[new Text]:a.forEach?[...a]:11===a.nodeType?[...a.childNodes]:a.nodeType?[a]:[new Text(a)]);b.length||b.push(new Text),jk(this,nF,function(a,b,c,d=null){let e=0,f,g,h,i=c.length,j=b.length;for(;e<i&&e<j&&b[e]==c[e];)e++;for(;e<i&&e<j&&c[i-1]==b[j-1];)d=c[--j,--i];if(e==j)for(;e<i;)a.insertBefore(c[e++],d);if(e==i)for(;e<j;)a.removeChild(b[e++]);else{for(f=b[e];e<i;)h=c[e++],g=f?f.nextSibling:d,f==h?f=g:e<i&&c[e]==g?(a.replaceChild(h,f),f=g):a.insertBefore(h,f);for(;f!=d;)g=f.nextSibling,a.removeChild(f),f=g}return c}(ji(this,nF)[0].parentNode,ji(this,nF),b,this.nextSibling))}}nE=new WeakMap,nF=new WeakMap;class jv extends ju{constructor(a,b){let c=b.getAttribute("directive")||b.getAttribute("type"),d=b.getAttribute("expression")||b.getAttribute(c)||"";d.startsWith("{{")&&(d=d.trim().slice(2,-2).trim()),super(a),this.expression=d,this.template=b,this.directive=c}}let jw={string:a=>String(a)};class jx{constructor(a){this.template=a,this.state=void 0}}let jy=new WeakMap,jz=new WeakMap,jA={partial:(a,b)=>{b[a.expression]=new jx(a.template)},if:(a,b)=>{var c;if(jE(a.expression,b))if(jy.get(a)!==a.template){jy.set(a,a.template);let c=new jm(a.template,b,jC);a.replace(c),jz.set(a,c)}else null==(c=jz.get(a))||c.update(b);else a.replace(""),jy.delete(a),jz.delete(a)}},jB=Object.keys(jA),jC={processCallback(a,b,c){var d,e;if(c)for(let[a,f]of b){if(f instanceof jv){if(!f.directive){let a=jB.find(a=>f.template.hasAttribute(a));a&&(f.directive=a,f.expression=f.template.getAttribute(a))}null==(d=jA[f.directive])||d.call(jA,f,c);continue}let b=jE(a,c);if(b instanceof jx){jy.get(f)!==b.template?(jy.set(f,b.template),f.value=b=new jm(b.template,b.state,jC),jz.set(f,b)):null==(e=jz.get(f))||e.update(b.state);continue}b?(f instanceof jt&&f.attributeName.startsWith("aria-")&&(b=String(b)),f instanceof jt?"boolean"==typeof b?f.booleanValue=b:"function"==typeof b?f.element[f.attributeName]=b:f.value=b:(f.value=b,jy.delete(f),jz.delete(f))):f instanceof jt?f.value=void 0:(f.value=void 0,jy.delete(f),jz.delete(f))}}},jD={"!":a=>!a,"!!":a=>!!a,"==":(a,b)=>a==b,"!=":(a,b)=>a!=b,">":(a,b)=>a>b,">=":(a,b)=>a>=b,"<":(a,b)=>a<b,"<=":(a,b)=>a<=b,"??":(a,b)=>null!=a?a:b,"|":(a,b)=>{var c;return null==(c=jw[b])?void 0:c.call(jw,a)}};function jE(a,b={}){var c,d,e,f,g,h,i;let j=(function(a,b){let c,d,e,f=[];for(;a;){for(let f in e=null,c=a.length,b)(d=b[f].exec(a))&&d.index<c&&(e={token:d[0],type:f,matches:d.slice(1)},c=d.index);c&&f.push({token:a.substr(0,c),type:void 0}),e&&f.push(e),a=a.substr(c+(e?e.token.length:0))}return f})(a,{boolean:/true|false/,number:/-?\d+\.?\d*/,string:/(["'])((?:\\.|[^\\])*?)\1/,operator:/[!=><][=!]?|\?\?|\|/,ws:/\s+/,param:/[$a-z_][$\w]*/i}).filter(({type:a})=>"ws"!==a);if(0===j.length||j.some(({type:a})=>!a))return jF(a);if((null==(c=j[0])?void 0:c.token)===">"){let c=b[null==(d=j[1])?void 0:d.token];if(!c)return jF(a);let h={...b};c.state=h;let i=j.slice(2);for(let a=0;a<i.length;a+=3){let c=null==(e=i[a])?void 0:e.token,d=null==(f=i[a+1])?void 0:f.token,j=null==(g=i[a+2])?void 0:g.token;c&&"="===d&&(h[c]=jH(j,b))}return c}if(1===j.length)return jG(j[0])?jH(j[0].token,b):jF(a);if(2===j.length){let c=jD[null==(h=j[0])?void 0:h.token];return c&&jG(j[1])?c(jH(j[1].token,b)):jF(a)}if(3===j.length){let c=null==(i=j[1])?void 0:i.token,d=jD[c];if(!d||!jG(j[0])||!jG(j[2]))return jF(a);let e=jH(j[0].token,b);return d(e,"|"===c?j[2].token:jH(j[2].token,b))}}function jF(a){return console.warn(`Warning: invalid expression \`${a}\``),!1}function jG({type:a}){return["number","boolean","string","param"].includes(a)}function jH(a,b){let c=a[0],d=a.slice(-1);return"true"===a||"false"===a?"true"===a:c===d&&["'",'"'].includes(c)?a.slice(1,-1):e0(a)?parseFloat(a):b[a]}var jI=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},jJ=(a,b,c)=>(jI(a,b,"read from private field"),c?c.call(a):b.get(a)),jK=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},jL=(a,b,c,d)=>(jI(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),jM=(a,b,c)=>(jI(a,b,"access private method"),c);let jN={mediatargetlivewindow:"targetlivewindow",mediastreamtype:"streamtype"},jO=fk.createElement("template");jO.innerHTML=`
  <style>
    :host {
      display: inline-block;
      line-height: 0;
    }

    media-controller {
      width: 100%;
      height: 100%;
    }

    media-captions-button:not([mediasubtitleslist]),
    media-captions-menu:not([mediasubtitleslist]),
    media-captions-menu-button:not([mediasubtitleslist]),
    media-audio-track-menu[mediaaudiotrackunavailable],
    media-audio-track-menu-button[mediaaudiotrackunavailable],
    media-rendition-menu[mediarenditionunavailable],
    media-rendition-menu-button[mediarenditionunavailable],
    media-volume-range[mediavolumeunavailable],
    media-airplay-button[mediaairplayunavailable],
    media-fullscreen-button[mediafullscreenunavailable],
    media-cast-button[mediacastunavailable],
    media-pip-button[mediapipunavailable] {
      display: none;
    }
  </style>
`;class jP extends fj.HTMLElement{constructor(){super(),jK(this,nK),jK(this,nM),jK(this,nG,void 0),jK(this,nH,void 0),jK(this,nI,void 0),jK(this,nJ,void 0),jK(this,nO,void 0),this.shadowRoot?this.renderRoot=this.shadowRoot:(this.renderRoot=this.attachShadow({mode:"open"}),this.createRenderer()),jL(this,nJ,new MutationObserver(a=>{var b;(!this.mediaController||(null==(b=this.mediaController)?void 0:b.breakpointsComputed))&&a.some(a=>{let b=a.target;return b===this||"media-controller"===b.localName&&!!(jN[a.attributeName]||a.attributeName.startsWith("breakpoint"))})&&this.render()})),jL(this,nO,this.render.bind(this)),jM(this,nK,nL).call(this,"template")}get mediaController(){return this.renderRoot.querySelector("media-controller")}get template(){var a;return null!=(a=jJ(this,nG))?a:this.constructor.template}set template(a){null===a?this.removeAttribute("template"):"string"==typeof a?this.setAttribute("template",a):a instanceof HTMLTemplateElement&&(jL(this,nG,a),jL(this,nI,null),this.createRenderer())}get props(){var a,b,c;let d=[...Array.from(null!=(b=null==(a=this.mediaController)?void 0:a.attributes)?b:[]).filter(({name:a})=>jN[a]||a.startsWith("breakpoint")),...Array.from(this.attributes)],e={};for(let a of d){let b=null!=(c=jN[a.name])?c:a.name.replace(/[-_]([a-z])/g,(a,b)=>b.toUpperCase()),{value:d}=a;null!=d?(e0(d)&&(d=parseFloat(d)),e[b]=""===d||d):e[b]=!1}return e}attributeChangedCallback(a,b,c){"template"===a&&b!=c&&jM(this,nM,nN).call(this)}connectedCallback(){this.addEventListener(eO.BREAKPOINTS_COMPUTED,jJ(this,nO)),jJ(this,nJ).observe(this,{attributes:!0}),jJ(this,nJ).observe(this.renderRoot,{attributes:!0,subtree:!0}),jM(this,nM,nN).call(this)}disconnectedCallback(){this.removeEventListener(eO.BREAKPOINTS_COMPUTED,jJ(this,nO)),jJ(this,nJ).disconnect()}createRenderer(){this.template instanceof HTMLTemplateElement&&this.template!==jJ(this,nH)&&(jL(this,nH,this.template),this.renderer=new jm(this.template,this.props,this.constructor.processor),this.renderRoot.textContent="",this.renderRoot.append(jO.content.cloneNode(!0),this.renderer))}render(){var a;null==(a=this.renderer)||a.update(this.props)}}function jQ(a){return a.split("-")[0]}nG=new WeakMap,nH=new WeakMap,nI=new WeakMap,nJ=new WeakMap,nK=new WeakSet,nL=function(a){if(Object.prototype.hasOwnProperty.call(this,a)){let b=this[a];delete this[a],this[a]=b}},nM=new WeakSet,nN=function(){var a;let b=this.getAttribute("template");if(!b||b===jJ(this,nI))return;let c=this.getRootNode(),d=null==(a=null==c?void 0:c.getElementById)?void 0:a.call(c,b);if(d){jL(this,nI,b),jL(this,nG,d),this.createRenderer();return}(function(a){if(!/^(\/|\.\/|https?:\/\/)/.test(a))return!1;let b=/^https?:\/\//.test(a)?void 0:location.origin;try{new URL(a,b)}catch(a){return!1}return!0})(b)&&(jL(this,nI,b),(async function(a){let b=await fetch(a);if(200!==b.status)throw Error(`Failed to load resource: the server responded with a status of ${b.status}`);return b.text()})(b).then(a=>{let b=fk.createElement("template");b.innerHTML=a,jL(this,nG,b),this.createRenderer()}).catch(console.error))},nO=new WeakMap,jP.observedAttributes=["template"],jP.processor=jC,fj.customElements.get("media-theme")||fj.customElements.define("media-theme",jP);class jR extends Event{constructor({action:a="auto",relatedTarget:b,...c}){super("invoke",c),this.action=a,this.relatedTarget=b}}class jS extends Event{constructor({newState:a,oldState:b,...c}){super("toggle",c),this.newState=a,this.oldState=b}}var jT=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},jU=(a,b,c)=>(jT(a,b,"read from private field"),c?c.call(a):b.get(a)),jV=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},jW=(a,b,c,d)=>(jT(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),jX=(a,b,c)=>(jT(a,b,"access private method"),c);function jY({type:a,text:b,value:c,checked:d}){let e=fk.createElement("media-chrome-menu-item");e.type=null!=a?a:"",e.part.add("menu-item"),a&&e.part.add(a),e.value=c,e.checked=d;let f=fk.createElement("span");return f.textContent=b,e.append(f),e}function jZ(a,b){let c=a.querySelector(`:scope > [slot="${b}"]`);if((null==c?void 0:c.nodeName)=="SLOT"&&(c=c.assignedElements({flatten:!0})[0]),c)return c.cloneNode(!0);let d=a.shadowRoot.querySelector(`[name="${b}"] > svg`);return d?d.cloneNode(!0):""}let j$="style",j_="hidden",j0="disabled";class j1 extends fj.HTMLElement{constructor(){if(super(),jV(this,nX),jV(this,nZ),jV(this,n0),jV(this,n2),jV(this,n4),jV(this,n6),jV(this,n8),jV(this,oa),jV(this,oe),jV(this,og),jV(this,oi),jV(this,ok),jV(this,om),jV(this,oo),jV(this,oq),jV(this,os),jV(this,ou),jV(this,ow),jV(this,oy),jV(this,oA),jV(this,nP,null),jV(this,nQ,null),jV(this,nR,null),jV(this,nS,new Set),jV(this,nT,void 0),jV(this,nU,!1),jV(this,nV,null),jV(this,nW,null),jV(this,n_,()=>{let a=jU(this,nS),b=new Set(this.items);for(let c of a)b.has(c)||this.dispatchEvent(new CustomEvent("removemenuitem",{detail:c}));for(let c of b)a.has(c)||this.dispatchEvent(new CustomEvent("addmenuitem",{detail:c}));jW(this,nS,b)}),jV(this,oc,()=>{jX(this,oe,of).call(this),jX(this,og,oh).call(this,!1)}),jV(this,od,()=>{jX(this,oe,of).call(this)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}this.container=this.shadowRoot.querySelector("#container"),this.defaultSlot=this.shadowRoot.querySelector("slot:not([name])"),jW(this,nT,new MutationObserver(jU(this,n_)))}static get observedAttributes(){return[j0,j_,j$,"anchor",eK.MEDIA_CONTROLLER]}static formatMenuItemText(a,b){return a}enable(){this.addEventListener("click",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this),this.addEventListener("invoke",this),this.addEventListener("toggle",this)}disable(){this.removeEventListener("click",this),this.removeEventListener("focusout",this),this.removeEventListener("keyup",this),this.removeEventListener("invoke",this),this.removeEventListener("toggle",this)}handleEvent(a){switch(a.type){case"slotchange":jX(this,nX,nY).call(this,a);break;case"invoke":jX(this,n2,n3).call(this,a);break;case"click":jX(this,oi,oj).call(this,a);break;case"toggle":jX(this,om,on).call(this,a);break;case"focusout":jX(this,oq,or).call(this,a);break;case"keydown":jX(this,os,ot).call(this,a)}}connectedCallback(){var a,b;jU(this,nT).observe(this.defaultSlot,{childList:!0}),jW(this,nV,fB(this.shadowRoot,":host")),jX(this,n0,n1).call(this),this.hasAttribute("disabled")||this.enable(),this.role||(this.role="menu"),jW(this,nP,fs(this)),null==(b=null==(a=jU(this,nP))?void 0:a.associateElement)||b.call(a,this),this.hidden||jX(this,n8,n9).call(this),jX(this,nZ,n$).call(this),this.shadowRoot.addEventListener("slotchange",this)}disconnectedCallback(){var a,b;jU(this,nT).disconnect(),jX(this,oa,ob).call(this),this.disable(),null==(b=null==(a=jU(this,nP))?void 0:a.unassociateElement)||b.call(a,this),jW(this,nP,null),jW(this,nQ,null),jW(this,nR,null),this.shadowRoot.removeEventListener("slotchange",this)}attributeChangedCallback(a,b,c){var d,e,f,g;a===j_&&c!==b?(jU(this,nU)||jW(this,nU,!0),this.hidden?jX(this,n6,n7).call(this):jX(this,n4,n5).call(this),this.dispatchEvent(new jS({oldState:this.hidden?"open":"closed",newState:this.hidden?"closed":"open",bubbles:!0}))):a===eK.MEDIA_CONTROLLER?(b&&(null==(e=null==(d=jU(this,nP))?void 0:d.unassociateElement)||e.call(d,this),jW(this,nP,null)),c&&this.isConnected&&(jW(this,nP,fs(this)),null==(g=null==(f=jU(this,nP))?void 0:f.associateElement)||g.call(f,this))):a===j0&&c!==b?null==c?this.enable():this.disable():a===j$&&c!==b&&jX(this,n0,n1).call(this)}formatMenuItemText(a,b){return this.constructor.formatMenuItemText(a,b)}get anchor(){return this.getAttribute("anchor")}set anchor(a){this.setAttribute("anchor",`${a}`)}get anchorElement(){var a;return this.anchor?null==(a=fy(this))?void 0:a.querySelector(`#${this.anchor}`):null}get items(){return this.defaultSlot.assignedElements({flatten:!0}).filter(j2)}get radioGroupItems(){return this.items.filter(a=>"menuitemradio"===a.role)}get checkedItems(){return this.items.filter(a=>a.checked)}get value(){var a,b;return null!=(b=null==(a=this.checkedItems[0])?void 0:a.value)?b:""}set value(a){let b=this.items.find(b=>b.value===a);b&&jX(this,oA,oB).call(this,b)}focus(){if(jW(this,nQ,fx()),this.items.length){jX(this,oy,oz).call(this,this.items[0]),this.items[0].focus();return}let a=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');null==a||a.focus()}handleSelect(a){var b;let c=jX(this,ou,ov).call(this,a);c&&(jX(this,oA,oB).call(this,c,"checkbox"===c.type),jU(this,nR)&&!this.hidden&&(null==(b=jU(this,nQ))||b.focus(),this.hidden=!0))}get keysUsed(){return["Enter","Escape","Tab"," ","ArrowDown","ArrowUp","Home","End"]}handleMove(a){var b,c;let{key:d}=a,e=this.items,f=null!=(c=null!=(b=jX(this,ou,ov).call(this,a))?b:jX(this,ow,ox).call(this))?c:e[0],g=Math.max(0,e.indexOf(f));"ArrowDown"===d?g++:"ArrowUp"===d?g--:"Home"===a.key?g=0:"End"===a.key&&(g=e.length-1),g<0&&(g=e.length-1),g>e.length-1&&(g=0),jX(this,oy,oz).call(this,e[g]),e[g].focus()}}function j2(a){return["menuitem","menuitemradio","menuitemcheckbox"].includes(null==a?void 0:a.role)}function j3(a){var b;return null!=(b=a.getAttribute("bounds")?fw(a,`#${a.getAttribute("bounds")}`):fr(a)||a.parentElement)?b:a}nP=new WeakMap,nQ=new WeakMap,nR=new WeakMap,nS=new WeakMap,nT=new WeakMap,nU=new WeakMap,nV=new WeakMap,nW=new WeakMap,nX=new WeakSet,nY=function(a){let b=a.target;for(let a of b.assignedNodes({flatten:!0}))3===a.nodeType&&""===a.textContent.trim()&&a.remove();["header","title"].includes(b.name)&&jX(this,nZ,n$).call(this),b.name||jU(this,n_).call(this)},nZ=new WeakSet,n$=function(){let a=this.shadowRoot.querySelector('slot[name="header"]');a.hidden=0===this.shadowRoot.querySelector('slot[name="title"]').assignedNodes().length&&0===a.assignedNodes().length},n_=new WeakMap,n0=new WeakSet,n1=function(){var a;let b=this.shadowRoot.querySelector("#layout-row"),c=null==(a=getComputedStyle(this).getPropertyValue("--media-menu-layout"))?void 0:a.trim();b.setAttribute("media","row"===c?"":"width:0")},n2=new WeakSet,n3=function(a){jW(this,nR,a.relatedTarget),fv(this,a.relatedTarget)||(this.hidden=!this.hidden)},n4=new WeakSet,n5=function(){var a;null==(a=jU(this,nR))||a.setAttribute("aria-expanded","true"),this.addEventListener("transitionend",()=>this.focus(),{once:!0}),jX(this,n8,n9).call(this)},n6=new WeakSet,n7=function(){var a;null==(a=jU(this,nR))||a.setAttribute("aria-expanded","false"),jX(this,oa,ob).call(this)},n8=new WeakSet,n9=function(){jX(this,oa,ob).call(this),jW(this,nW,j3(this)),fo(jU(this,nW),jU(this,oc)),fo(this,jU(this,od))},oa=new WeakSet,ob=function(){jU(this,nW)&&(fp(jU(this,nW),jU(this,oc)),jW(this,nW,null)),fp(this,jU(this,od))},oc=new WeakMap,od=new WeakMap,oe=new WeakSet,of=function(a){if(this.hasAttribute("mediacontroller")&&!this.anchor||this.hidden||!this.anchorElement)return;let{x:b,y:c}=function({anchor:a,floating:b,placement:c}){let{x:d,y:e}=function({anchor:a,floating:b},c){let d,e="x"==(["top","bottom"].includes(jQ(c))?"y":"x")?"y":"x",f="y"===e?"height":"width",g=jQ(c),h=a.x+a.width/2-b.width/2,i=a.y+a.height/2-b.height/2,j=a[f]/2-b[f]/2;switch(g){case"top":d={x:h,y:a.y-b.height};break;case"bottom":d={x:h,y:a.y+a.height};break;case"right":d={x:a.x+a.width,y:i};break;case"left":d={x:a.x-b.width,y:i};break;default:d={x:a.x,y:a.y}}switch(c.split("-")[1]){case"start":d[e]-=j;break;case"end":d[e]+=j}return d}(function({anchor:a,floating:b}){var c,d,e;let f,g;return{anchor:(c=a,d=b.offsetParent,f=c.getBoundingClientRect(),g=null!=(e=null==d?void 0:d.getBoundingClientRect())?e:{x:0,y:0},{x:f.x-g.x,y:f.y-g.y,width:f.width,height:f.height}),floating:{x:0,y:0,width:b.offsetWidth,height:b.offsetHeight}}}({anchor:a,floating:b}),c);return{x:d,y:e}}({anchor:this.anchorElement,floating:this,placement:"top-start"});null!=a||(a=this.offsetWidth);let d=j3(this).getBoundingClientRect(),e=d.width-b-a,f=d.height-c-this.offsetHeight,{style:g}=jU(this,nV);g.setProperty("position","absolute"),g.setProperty("right",`${Math.max(0,e)}px`),g.setProperty("--_menu-bottom",`${f}px`);let h=getComputedStyle(this),i=g.getPropertyValue("--_menu-bottom")===h.bottom?f:parseFloat(h.bottom),j=d.height-i-parseFloat(h.marginBottom);this.style.setProperty("--_menu-max-height",`${j}px`)},og=new WeakSet,oh=function(a){let b=this.querySelector('[role="menuitem"][aria-haspopup][aria-expanded="true"]'),c=null==b?void 0:b.querySelector('[role="menu"]'),{style:d}=jU(this,nV);if(a||d.setProperty("--media-menu-transition-in","none"),c){let a=c.offsetHeight,d=Math.max(c.offsetWidth,b.offsetWidth);this.style.setProperty("min-width",`${d}px`),this.style.setProperty("min-height",`${a}px`),jX(this,oe,of).call(this,d)}else this.style.removeProperty("min-width"),this.style.removeProperty("min-height"),jX(this,oe,of).call(this);d.removeProperty("--media-menu-transition-in")},oi=new WeakSet,oj=function(a){var b;if(a.stopPropagation(),a.composedPath().includes(jU(this,ok,ol))){null==(b=jU(this,nQ))||b.focus(),this.hidden=!0;return}let c=jX(this,ou,ov).call(this,a);!c||c.hasAttribute("disabled")||(jX(this,oy,oz).call(this,c),this.handleSelect(a))},ok=new WeakSet,ol=function(){var a;return null==(a=this.shadowRoot.querySelector('slot[name="header"]').assignedElements({flatten:!0}))?void 0:a.find(a=>a.matches('button[part~="back"]'))},om=new WeakSet,on=function(a){if(a.target===this)return;jX(this,oo,op).call(this);let b=Array.from(this.querySelectorAll('[role="menuitem"][aria-haspopup]'));for(let c of b)c.invokeTargetElement!=a.target&&("open"!=a.newState||"true"!=c.getAttribute("aria-expanded")||c.invokeTargetElement.hidden||c.invokeTargetElement.dispatchEvent(new jR({relatedTarget:c})));for(let a of b)a.setAttribute("aria-expanded",`${!a.submenuElement.hidden}`);jX(this,og,oh).call(this,!0)},oo=new WeakSet,op=function(){let a=this.querySelector('[role="menuitem"] > [role="menu"]:not([hidden])');this.container.classList.toggle("has-expanded",!!a)},oq=new WeakSet,or=function(a){var b;fv(this,a.relatedTarget)||(jU(this,nU)&&(null==(b=jU(this,nQ))||b.focus()),jU(this,nR)&&jU(this,nR)!==a.relatedTarget&&!this.hidden&&(this.hidden=!0))},os=new WeakSet,ot=function(a){var b,c,d,e,f;let{key:g,ctrlKey:h,altKey:i,metaKey:j}=a;if(!h&&!i&&!j&&this.keysUsed.includes(g))if(a.preventDefault(),a.stopPropagation(),"Tab"===g){if(jU(this,nU)){this.hidden=!0;return}a.shiftKey?null==(c=null==(b=this.previousElementSibling)?void 0:b.focus)||c.call(b):null==(e=null==(d=this.nextElementSibling)?void 0:d.focus)||e.call(d),this.blur()}else"Escape"===g?(null==(f=jU(this,nQ))||f.focus(),jU(this,nU)&&(this.hidden=!0)):"Enter"===g||" "===g?this.handleSelect(a):this.handleMove(a)},ou=new WeakSet,ov=function(a){return a.composedPath().find(a=>["menuitemradio","menuitemcheckbox"].includes(a.role))},ow=new WeakSet,ox=function(){return this.items.find(a=>0===a.tabIndex)},oy=new WeakSet,oz=function(a){for(let b of this.items)b.tabIndex=b===a?0:-1},oA=new WeakSet,oB=function(a,b){let c=[...this.checkedItems];"radio"===a.type&&this.radioGroupItems.forEach(a=>a.checked=!1),b?a.checked=!a.checked:a.checked=!0,this.checkedItems.some((a,b)=>a!=c[b])&&this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))},j1.shadowRootOptions={mode:"open"},j1.getTemplateHTML=function(a){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --_menu-bg: rgb(20 20 30 / .8);
        background: var(--media-menu-background, var(--media-control-background, var(--media-secondary-color, var(--_menu-bg))));
        border-radius: var(--media-menu-border-radius);
        border: var(--media-menu-border, none);
        display: var(--media-menu-display, inline-flex) !important;
        
        transition: var(--media-menu-transition-in,
          visibility 0s,
          opacity .2s ease-out,
          transform .15s ease-out,
          left .2s ease-in-out,
          min-width .2s ease-in-out,
          min-height .2s ease-in-out
        ) !important;
        
        visibility: var(--media-menu-visibility, visible);
        opacity: var(--media-menu-opacity, 1);
        max-height: var(--media-menu-max-height, var(--_menu-max-height, 300px));
        transform: var(--media-menu-transform-in, translateY(0) scale(1));
        flex-direction: column;
        
        min-height: 0;
        position: relative;
        bottom: var(--_menu-bottom);
        box-sizing: border-box;
      } 

      @-moz-document url-prefix() {
        :host{
          --_menu-bg: rgb(20 20 30);
        }
      }

      :host([hidden]) {
        transition: var(--media-menu-transition-out,
          visibility .15s ease-in,
          opacity .15s ease-in,
          transform .15s ease-in
        ) !important;
        visibility: var(--media-menu-hidden-visibility, hidden);
        opacity: var(--media-menu-hidden-opacity, 0);
        max-height: var(--media-menu-hidden-max-height,
          var(--media-menu-max-height, var(--_menu-max-height, 300px)));
        transform: var(--media-menu-transform-out, translateY(2px) scale(.99));
        pointer-events: none;
      }

      :host([slot="submenu"]) {
        background: none;
        width: 100%;
        min-height: 100%;
        position: absolute;
        bottom: 0;
        right: -100%;
      }

      #container {
        display: flex;
        flex-direction: column;
        min-height: 0;
        transition: transform .2s ease-out;
        transform: translate(0, 0);
      }

      #container.has-expanded {
        transition: transform .2s ease-in;
        transform: translate(-100%, 0);
      }

      button {
        background: none;
        color: inherit;
        border: none;
        padding: 0;
        font: inherit;
        outline: inherit;
        display: inline-flex;
        align-items: center;
      }

      slot[name="header"][hidden] {
        display: none;
      }

      slot[name="header"] > *,
      slot[name="header"]::slotted(*) {
        padding: .4em .7em;
        border-bottom: 1px solid rgb(255 255 255 / .25);
        cursor: var(--media-cursor, default);
      }

      slot[name="header"] > button[part~="back"],
      slot[name="header"]::slotted(button[part~="back"]) {
        cursor: var(--media-cursor, pointer);
      }

      svg[part~="back"] {
        height: var(--media-menu-icon-height, var(--media-control-height, 24px));
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        display: block;
        margin-right: .5ch;
      }

      slot:not([name]) {
        gap: var(--media-menu-gap);
        flex-direction: var(--media-menu-flex-direction, column);
        overflow: var(--media-menu-overflow, hidden auto);
        display: flex;
        min-height: 0;
      }

      :host([role="menu"]) slot:not([name]) {
        padding-block: .4em;
      }

      slot:not([name])::slotted([role="menu"]) {
        background: none;
      }

      media-chrome-menu-item > span {
        margin-right: .5ch;
        max-width: var(--media-menu-item-max-width);
        text-overflow: ellipsis;
        overflow: hidden;
      }
    </style>
    <style id="layout-row" media="width:0">

      slot[name="header"] > *,
      slot[name="header"]::slotted(*) {
        padding: .4em .5em;
      }

      slot:not([name]) {
        gap: var(--media-menu-gap, .25em);
        flex-direction: var(--media-menu-flex-direction, row);
        padding-inline: .5em;
      }

      media-chrome-menu-item {
        padding: .3em .5em;
      }

      media-chrome-menu-item[aria-checked="true"] {
        background: var(--media-menu-item-checked-background, rgb(255 255 255 / .2));
      }

      
      media-chrome-menu-item::part(checked-indicator) {
        display: var(--media-menu-item-checked-indicator-display, none);
      }
    </style>
    <div id="container" part="container">
      <slot name="header" hidden>
        <button part="back button" aria-label="Back to previous menu">
          <slot name="back-icon">
            <svg aria-hidden="true" viewBox="0 0 20 24" part="back indicator">
              <path d="m11.88 17.585.742-.669-4.2-4.665 4.2-4.666-.743-.669-4.803 5.335 4.803 5.334Z"/>
            </svg>
          </slot>
          <slot name="title"></slot>
        </button>
      </slot>
      <slot></slot>
    </div>
    <slot name="checked-indicator" hidden></slot>
  `},fj.customElements.get("media-chrome-menu")||fj.customElements.define("media-chrome-menu",j1);var j4=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},j5=(a,b,c)=>(j4(a,b,"read from private field"),c?c.call(a):b.get(a)),j6=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},j7=(a,b,c,d)=>(j4(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),j8=(a,b,c)=>(j4(a,b,"access private method"),c);let j9="type",ka="value",kb="checked",kc="disabled";class kd extends fj.HTMLElement{constructor(){if(super(),j6(this,oE),j6(this,oG),j6(this,oI),j6(this,oN),j6(this,oC,!1),j6(this,oD,void 0),j6(this,oK,()=>{var a,b;this.submenuElement.items&&this.setAttribute("submenusize",`${this.submenuElement.items.length}`);let c=this.shadowRoot.querySelector('slot[name="description"]'),d=null==(a=this.submenuElement.checkedItems)?void 0:a[0],e=null!=(b=null==d?void 0:d.dataset.description)?b:null==d?void 0:d.text,f=fk.createElement("span");f.textContent=null!=e?e:"",c.replaceChildren(f)}),j6(this,oL,a=>{let{key:b}=a;this.keysUsed.includes(b)?this.handleClick(a):this.removeEventListener("keyup",j5(this,oL))}),j6(this,oM,a=>{let{metaKey:b,altKey:c,key:d}=a;b||c||!this.keysUsed.includes(d)?this.removeEventListener("keyup",j5(this,oL)):this.addEventListener("keyup",j5(this,oL),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let a=fq(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(a)}}static get observedAttributes(){return[j9,kc,kb,ka]}enable(){this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1"),ke(this)&&!this.hasAttribute("aria-checked")&&this.setAttribute("aria-checked","false"),this.addEventListener("click",this),this.addEventListener("keydown",this)}disable(){this.removeAttribute("tabindex"),this.removeEventListener("click",this),this.removeEventListener("keydown",this),this.removeEventListener("keyup",this)}handleEvent(a){switch(a.type){case"slotchange":j8(this,oE,oF).call(this,a);break;case"click":this.handleClick(a);break;case"keydown":j5(this,oM).call(this,a);break;case"keyup":j5(this,oL).call(this,a)}}attributeChangedCallback(a,b,c){a===kb&&ke(this)&&!j5(this,oC)?this.setAttribute("aria-checked",null!=c?"true":"false"):a===j9&&c!==b?this.role="menuitem"+c:a===kc&&c!==b&&(null==c?this.enable():this.disable())}connectedCallback(){this.hasAttribute(kc)||this.enable(),this.role="menuitem"+this.type,j7(this,oD,function a(b,c){if(!b)return null;let{host:d}=b.getRootNode();return!c&&d?a(b,d):(null==c?void 0:c.items)?c:a(c,null==c?void 0:c.parentNode)}(this,this.parentNode)),j8(this,oN,oO).call(this),this.submenuElement&&j8(this,oG,oH).call(this),this.shadowRoot.addEventListener("slotchange",this)}disconnectedCallback(){this.disable(),j8(this,oN,oO).call(this),j7(this,oD,null),this.shadowRoot.removeEventListener("slotchange",this)}get invokeTarget(){return this.getAttribute("invoketarget")}set invokeTarget(a){this.setAttribute("invoketarget",`${a}`)}get invokeTargetElement(){var a;return this.invokeTarget?null==(a=fy(this))?void 0:a.querySelector(`#${this.invokeTarget}`):this.submenuElement}get submenuElement(){return this.shadowRoot.querySelector('slot[name="submenu"]').assignedElements({flatten:!0})[0]}get type(){var a;return null!=(a=this.getAttribute(j9))?a:""}set type(a){this.setAttribute(j9,`${a}`)}get value(){var a;return null!=(a=this.getAttribute(ka))?a:this.text}set value(a){this.setAttribute(ka,a)}get text(){var a;return(null!=(a=this.textContent)?a:"").trim()}get checked(){if(ke(this))return"true"===this.getAttribute("aria-checked")}set checked(a){ke(this)&&(j7(this,oC,!0),this.setAttribute("aria-checked",a?"true":"false"),a?this.part.add("checked"):this.part.remove("checked"))}handleClick(a){!ke(this)&&this.invokeTargetElement&&fv(this,a.target)&&this.invokeTargetElement.dispatchEvent(new jR({relatedTarget:this}))}get keysUsed(){return["Enter"," "]}}function ke(a){return"radio"===a.type||"checkbox"===a.type}oC=new WeakMap,oD=new WeakMap,oE=new WeakSet,oF=function(a){let b=a.target;if(!(null==b?void 0:b.name))for(let a of b.assignedNodes({flatten:!0}))a instanceof Text&&""===a.textContent.trim()&&a.remove();"submenu"===b.name&&(this.submenuElement?j8(this,oG,oH).call(this):j8(this,oI,oJ).call(this))},oG=new WeakSet,oH=async function(){this.setAttribute("aria-haspopup","menu"),this.setAttribute("aria-expanded",`${!this.submenuElement.hidden}`),this.submenuElement.addEventListener("change",j5(this,oK)),this.submenuElement.addEventListener("addmenuitem",j5(this,oK)),this.submenuElement.addEventListener("removemenuitem",j5(this,oK)),j5(this,oK).call(this)},oI=new WeakSet,oJ=function(){this.removeAttribute("aria-haspopup"),this.removeAttribute("aria-expanded"),this.submenuElement.removeEventListener("change",j5(this,oK)),this.submenuElement.removeEventListener("addmenuitem",j5(this,oK)),this.submenuElement.removeEventListener("removemenuitem",j5(this,oK)),j5(this,oK).call(this)},oK=new WeakMap,oL=new WeakMap,oM=new WeakMap,oN=new WeakSet,oO=function(){var a;let b=null==(a=j5(this,oD))?void 0:a.radioGroupItems;if(!b)return;let c=b.filter(a=>"true"===a.getAttribute("aria-checked")).pop();for(let a of(c||(c=b[0]),b))a.setAttribute("aria-checked","false");null==c||c.setAttribute("aria-checked","true")},kd.shadowRootOptions={mode:"open"},kd.getTemplateHTML=function(a){return`
    <style>
      :host {
        transition: var(--media-menu-item-transition,
          background .15s linear,
          opacity .2s ease-in-out
        );
        outline: var(--media-menu-item-outline, 0);
        outline-offset: var(--media-menu-item-outline-offset, -1px);
        cursor: var(--media-cursor, pointer);
        display: flex;
        align-items: center;
        align-self: stretch;
        justify-self: stretch;
        white-space: nowrap;
        white-space-collapse: collapse;
        text-wrap: nowrap;
        padding: .4em .8em .4em 1em;
      }

      :host(:focus-visible) {
        box-shadow: var(--media-menu-item-focus-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: var(--media-menu-item-hover-outline, 0);
        outline-offset: var(--media-menu-item-hover-outline-offset,  var(--media-menu-item-outline-offset, -1px));
      }

      :host(:hover) {
        cursor: var(--media-cursor, pointer);
        background: var(--media-menu-item-hover-background, rgb(92 92 102 / .5));
        outline: var(--media-menu-item-hover-outline);
        outline-offset: var(--media-menu-item-hover-outline-offset,  var(--media-menu-item-outline-offset, -1px));
      }

      :host([aria-checked="true"]) {
        background: var(--media-menu-item-checked-background);
      }

      :host([hidden]) {
        display: none;
      }

      :host([disabled]) {
        pointer-events: none;
        color: rgba(255, 255, 255, .3);
      }

      slot:not([name]) {
        width: 100%;
      }

      slot:not([name="submenu"]) {
        display: inline-flex;
        align-items: center;
        transition: inherit;
        opacity: var(--media-menu-item-opacity, 1);
      }

      slot[name="description"] {
        justify-content: end;
      }

      slot[name="description"] > span {
        display: inline-block;
        margin-inline: 1em .2em;
        max-width: var(--media-menu-item-description-max-width, 100px);
        text-overflow: ellipsis;
        overflow: hidden;
        font-size: .8em;
        font-weight: 400;
        text-align: right;
        position: relative;
        top: .04em;
      }

      slot[name="checked-indicator"] {
        display: none;
      }

      :host(:is([role="menuitemradio"],[role="menuitemcheckbox"])) slot[name="checked-indicator"] {
        display: var(--media-menu-item-checked-indicator-display, inline-block);
      }

      
      svg, img, ::slotted(svg), ::slotted(img) {
        height: var(--media-menu-item-icon-height, var(--media-control-height, 24px));
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        display: block;
      }

      
      [part~="indicator"],
      ::slotted([part~="indicator"]) {
        fill: var(--media-menu-item-indicator-fill,
          var(--media-icon-color, var(--media-primary-color, rgb(238 238 238))));
        height: var(--media-menu-item-indicator-height, 1.25em);
        margin-right: .5ch;
      }

      [part~="checked-indicator"] {
        visibility: hidden;
      }

      :host([aria-checked="true"]) [part~="checked-indicator"] {
        visibility: visible;
      }
    </style>
    <slot name="checked-indicator">
      <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
        <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
      </svg>
    </slot>
    <slot name="prefix"></slot>
    <slot></slot>
    <slot name="description"></slot>
    <slot name="suffix">
      ${this.getSuffixSlotInnerHTML(a)}
    </slot>
    <slot name="submenu"></slot>
  `},kd.getSuffixSlotInnerHTML=function(a){return""},fj.customElements.get("media-chrome-menu-item")||fj.customElements.define("media-chrome-menu-item",kd);class kf extends j1{get anchorElement(){return"auto"!==this.anchor?super.anchorElement:fr(this).querySelector("media-settings-menu-button")}}kf.getTemplateHTML=function(a){return`
    ${j1.getTemplateHTML(a)}
    <style>
      :host {
        --_menu-bg: rgb(20 20 30 / .8);
        background: var(--media-settings-menu-background,
            var(--media-menu-background,
              var(--media-control-background,
                var(--media-secondary-color, var(--_menu-bg)))));
        min-width: var(--media-settings-menu-min-width, 170px);
        border-radius: 2px 2px 0 0;
        overflow: hidden;
      }

      @-moz-document url-prefix() {
        :host{
          --_menu-bg: rgb(20 20 30);
        }
      }

      :host([role="menu"]) {
        
        justify-content: end;
      }

      slot:not([name]) {
        justify-content: var(--media-settings-menu-justify-content);
        flex-direction: var(--media-settings-menu-flex-direction, column);
        overflow: visible;
      }

      #container.has-expanded {
        --media-settings-menu-item-opacity: 0;
      }
    </style>
  `},fj.customElements.get("media-settings-menu")||fj.customElements.define("media-settings-menu",kf);class kg extends kd{}kg.shadowRootOptions={mode:"open"},kg.getTemplateHTML=function(a){return`
    ${kd.getTemplateHTML.call(this,a)}
    <style>
      slot:not([name="submenu"]) {
        opacity: var(--media-settings-menu-item-opacity, var(--media-menu-item-opacity));
      }

      :host([aria-expanded="true"]:hover) {
        background: transparent;
      }
    </style>
  `},kg.getSuffixSlotInnerHTML=function(a){return`
    <svg aria-hidden="true" viewBox="0 0 20 24">
      <path d="m8.12 17.585-.742-.669 4.2-4.665-4.2-4.666.743-.669 4.803 5.335-4.803 5.334Z"/>
    </svg>
  `},fj.customElements.get("media-settings-menu-item")||fj.customElements.define("media-settings-menu-item",kg);class kh extends hw{connectedCallback(){super.connectedCallback(),this.invokeTargetElement&&this.setAttribute("aria-haspopup","menu")}get invokeTarget(){return this.getAttribute("invoketarget")}set invokeTarget(a){this.setAttribute("invoketarget",`${a}`)}get invokeTargetElement(){var a;return this.invokeTarget?null==(a=fy(this))?void 0:a.querySelector(`#${this.invokeTarget}`):null}handleClick(){var a;null==(a=this.invokeTargetElement)||a.dispatchEvent(new jR({relatedTarget:this}))}}fj.customElements.get("media-chrome-menu-button")||fj.customElements.define("media-chrome-menu-button",kh);class ki extends kh{static get observedAttributes(){return[...super.observedAttributes,"target"]}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",e6("settings"))}get invokeTargetElement(){return void 0!=this.invokeTarget?super.invokeTargetElement:fr(this).querySelector("media-settings-menu")}}ki.getSlotTemplateHTML=function(){return`
    <style>
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4.5 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm7.5 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm7.5 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/>
      </svg>
    </slot>
  `},ki.getTooltipContentHTML=function(){return e6("Settings")},fj.customElements.get("media-settings-menu-button")||fj.customElements.define("media-settings-menu-button",ki);var kj=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},kk=(a,b,c)=>(kj(a,b,"read from private field"),c?c.call(a):b.get(a)),kl=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},km=(a,b,c,d)=>(kj(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),kn=(a,b,c)=>(kj(a,b,"access private method"),c);oP=new WeakMap,oQ=new WeakMap,oR=new WeakSet,oS=function(){if(kk(this,oQ)===JSON.stringify(this.mediaAudioTrackList))return;km(this,oQ,JSON.stringify(this.mediaAudioTrackList));let a=this.mediaAudioTrackList;for(let b of(this.defaultSlot.textContent="",a.sort((a,b)=>a.id.localeCompare(b.id,void 0,{numeric:!0})),a)){let a=jY({type:"radio",text:this.formatMenuItemText(b.label?b.label:b.language?b.language:b.kind?b.kind:e6("Audio"),b),value:`${b.id}`,checked:b.enabled});a.prepend(jZ(this,"checked-indicator")),this.defaultSlot.append(a)}},oT=new WeakSet,oU=function(){if(null==this.value)return;let a=new fj.CustomEvent(eJ.MEDIA_AUDIO_TRACK_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(a)},fj.customElements.get("media-audio-track-menu")||fj.customElements.define("media-audio-track-menu",class extends j1{constructor(){super(...arguments),kl(this,oR),kl(this,oT),kl(this,oP,[]),kl(this,oQ,void 0)}static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_AUDIO_TRACK_LIST,eN.MEDIA_AUDIO_TRACK_ENABLED,eN.MEDIA_AUDIO_TRACK_UNAVAILABLE]}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),a===eN.MEDIA_AUDIO_TRACK_ENABLED&&b!==c)this.value=c;else if(a===eN.MEDIA_AUDIO_TRACK_LIST&&b!==c){var d;km(this,oP,null==(d=null!=c?c:"")?void 0:d.split(/\s+/).map(e$)),kn(this,oR,oS).call(this)}}connectedCallback(){super.connectedCallback(),this.addEventListener("change",kn(this,oT,oU))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",kn(this,oT,oU))}get anchorElement(){var a;return"auto"!==this.anchor?super.anchorElement:null==(a=fr(this))?void 0:a.querySelector("media-audio-track-menu-button")}get mediaAudioTrackList(){return kk(this,oP)}set mediaAudioTrackList(a){km(this,oP,a),kn(this,oR,oS).call(this)}get mediaAudioTrackEnabled(){var a;return null!=(a=fG(this,eN.MEDIA_AUDIO_TRACK_ENABLED))?a:""}set mediaAudioTrackEnabled(a){fH(this,eN.MEDIA_AUDIO_TRACK_ENABLED,a)}});let ko=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M11 17H9.5V7H11v10Zm-3-3H6.5v-4H8v4Zm6-5h-1.5v6H14V9Zm3 7h-1.5V8H17v8Z"/>
  <path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Zm-2 0a8 8 0 1 0-16 0 8 8 0 0 0 16 0Z"/>
</svg>`,kp=a=>{let b=e6("Audio");a.setAttribute("aria-label",b)};class kq extends kh{static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_AUDIO_TRACK_ENABLED,eN.MEDIA_AUDIO_TRACK_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),kp(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===eN.MEDIA_LANG&&kp(this)}get invokeTargetElement(){var a;return void 0!=this.invokeTarget?super.invokeTargetElement:null==(a=fr(this))?void 0:a.querySelector("media-audio-track-menu")}get mediaAudioTrackEnabled(){var a;return null!=(a=fG(this,eN.MEDIA_AUDIO_TRACK_ENABLED))?a:""}set mediaAudioTrackEnabled(a){fH(this,eN.MEDIA_AUDIO_TRACK_ENABLED,a)}}kq.getSlotTemplateHTML=function(){return`
    <style>
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">${ko}</slot>
  `},kq.getTooltipContentHTML=function(){return e6("Audio")},fj.customElements.get("media-audio-track-menu-button")||fj.customElements.define("media-audio-track-menu-button",kq);var kr=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},ks=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},kt=(a,b,c)=>(kr(a,b,"access private method"),c);let ku=`
  <svg aria-hidden="true" viewBox="0 0 26 24" part="captions-indicator indicator">
    <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
  </svg>`;class kv extends j1{constructor(){super(...arguments),ks(this,oW),ks(this,oY),ks(this,oV,void 0)}static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_SUBTITLES_LIST,eN.MEDIA_SUBTITLES_SHOWING]}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===eN.MEDIA_SUBTITLES_LIST&&b!==c?kt(this,oW,oX).call(this):a===eN.MEDIA_SUBTITLES_SHOWING&&b!==c&&(this.value=c||"",kt(this,oW,oX).call(this))}connectedCallback(){super.connectedCallback(),this.addEventListener("change",kt(this,oY,oZ))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",kt(this,oY,oZ))}get anchorElement(){return"auto"!==this.anchor?super.anchorElement:fr(this).querySelector("media-captions-menu-button")}get mediaSubtitlesList(){return kw(this,eN.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(a){kx(this,eN.MEDIA_SUBTITLES_LIST,a)}get mediaSubtitlesShowing(){return kw(this,eN.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(a){kx(this,eN.MEDIA_SUBTITLES_SHOWING,a)}}oV=new WeakMap,oW=new WeakSet,oX=function(){var a,b,c,d;let e=(kr(this,b=oV,"read from private field"),b.get(this)!==JSON.stringify(this.mediaSubtitlesList)),f=this.value!==this.getAttribute(eN.MEDIA_SUBTITLES_SHOWING);if(!e&&!f)return;c=oV,d=JSON.stringify(this.mediaSubtitlesList),kr(this,c,"write to private field"),c.set(this,d),this.defaultSlot.textContent="";let g=!this.value,h=jY({type:"radio",text:this.formatMenuItemText(e6("Off")),value:"off",checked:g});for(let b of(h.prepend(jZ(this,"checked-indicator")),this.defaultSlot.append(h),this.mediaSubtitlesList)){let c=jY({type:"radio",text:this.formatMenuItemText(b.label?b.label:b.language?b.language:e6("Captions"),b),value:gm(b),checked:this.value==gm(b)});c.prepend(jZ(this,"checked-indicator")),"captions"===(null!=(a=b.kind)?a:"subs")&&c.append(jZ(this,"captions-indicator")),this.defaultSlot.append(c)}},oY=new WeakSet,oZ=function(){let a=this.mediaSubtitlesShowing,b=this.getAttribute(eN.MEDIA_SUBTITLES_SHOWING),c=this.value!==b;if((null==a?void 0:a.length)&&c&&this.dispatchEvent(new fj.CustomEvent(eJ.MEDIA_DISABLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0,detail:a})),!this.value||!c)return;let d=new fj.CustomEvent(eJ.MEDIA_SHOW_SUBTITLES_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(d)},kv.getTemplateHTML=function(a){return`
    ${j1.getTemplateHTML(a)}
    <slot name="captions-indicator" hidden>${ku}</slot>
  `};let kw=(a,b)=>{let c=a.getAttribute(b);return c?gk(c):[]},kx=(a,b,c)=>{if(!(null==c?void 0:c.length))return void a.removeAttribute(b);let d=gn(c);a.getAttribute(b)!==d&&a.setAttribute(b,d)};fj.customElements.get("media-captions-menu")||fj.customElements.define("media-captions-menu",kv);let ky=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,kz=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,kA=a=>{a.setAttribute("data-captions-enabled",gr(a).toString())},kB=a=>{a.setAttribute("aria-label",e6("closed captions"))};class kC extends kh{static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_SUBTITLES_LIST,eN.MEDIA_SUBTITLES_SHOWING,eN.MEDIA_LANG]}connectedCallback(){super.connectedCallback(),kB(this),kA(this)}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===eN.MEDIA_SUBTITLES_SHOWING?kA(this):a===eN.MEDIA_LANG&&kB(this)}get invokeTargetElement(){var a;return void 0!=this.invokeTarget?super.invokeTargetElement:null==(a=fr(this))?void 0:a.querySelector("media-captions-menu")}get mediaSubtitlesList(){return kD(this,eN.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(a){kE(this,eN.MEDIA_SUBTITLES_LIST,a)}get mediaSubtitlesShowing(){return kD(this,eN.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(a){kE(this,eN.MEDIA_SUBTITLES_SHOWING,a)}}kC.getSlotTemplateHTML=function(){return`
    <style>
      :host([data-captions-enabled="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([data-captions-enabled="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${ky}</slot>
      <slot name="off">${kz}</slot>
    </slot>
  `},kC.getTooltipContentHTML=function(){return e6("Captions")};let kD=(a,b)=>{let c=a.getAttribute(b);return c?gk(c):[]},kE=(a,b,c)=>{if(!(null==c?void 0:c.length))return void a.removeAttribute(b);let d=gn(c);a.getAttribute(b)!==d&&a.setAttribute(b,d)};fj.customElements.get("media-captions-menu-button")||fj.customElements.define("media-captions-menu-button",kC);var kF=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},kG=(a,b,c)=>(kF(a,b,"read from private field"),c?c.call(a):b.get(a)),kH=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},kI=(a,b,c)=>(kF(a,b,"access private method"),c);let kJ="rates";o$=new WeakMap,o_=new WeakSet,o0=function(){this.defaultSlot.textContent="";let a=iA(this.mediaPlaybackRate),b=new Set(Array.from(kG(this,o$)).map(a=>iA(Number(a))));for(let c of(a>0&&!b.has(a)&&b.add(a),Array.from(b).sort((a,b)=>a-b))){let b=jY({type:"radio",text:this.formatMenuItemText(`${c}x`,c),value:c.toString(),checked:a===c});b.prepend(jZ(this,"checked-indicator")),this.defaultSlot.append(b)}},o1=new WeakSet,o2=function(){if(!this.value)return;let a=new fj.CustomEvent(eJ.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(a)},fj.customElements.get("media-playback-rate-menu")||fj.customElements.define("media-playback-rate-menu",class extends j1{constructor(){super(),kH(this,o_),kH(this,o1),kH(this,o$,new gi(this,kJ,{defaultValue:iz})),kI(this,o_,o0).call(this)}static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_PLAYBACK_RATE,kJ]}attributeChangedCallback(a,b,c){super.attributeChangedCallback(a,b,c),a===eN.MEDIA_PLAYBACK_RATE&&b!=c?(this.value=c,kI(this,o_,o0).call(this)):a===kJ&&b!=c&&(kG(this,o$).value=c,kI(this,o_,o0).call(this))}connectedCallback(){super.connectedCallback(),this.addEventListener("change",kI(this,o1,o2))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",kI(this,o1,o2))}get anchorElement(){return"auto"!==this.anchor?super.anchorElement:fr(this).querySelector("media-playback-rate-menu-button")}get rates(){return kG(this,o$)}set rates(a){a?Array.isArray(a)?kG(this,o$).value=a.join(" "):"string"==typeof a&&(kG(this,o$).value=a):kG(this,o$).value="",kI(this,o_,o0).call(this)}get mediaPlaybackRate(){return fC(this,eN.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(a){fD(this,eN.MEDIA_PLAYBACK_RATE,a)}});class kK extends kh{static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_PLAYBACK_RATE]}constructor(){var a;super(),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML=`${iA(null!=(a=this.mediaPlaybackRate)?a:1)}x`}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),a===eN.MEDIA_PLAYBACK_RATE){let a=c?+c:0/0,b=iA(Number.isNaN(a)?1:a);this.container.innerHTML=`${b}x`,this.setAttribute("aria-label",e6("Playback rate {playbackRate}",{playbackRate:b}))}}get invokeTargetElement(){return void 0!=this.invokeTarget?super.invokeTargetElement:fr(this).querySelector("media-playback-rate-menu")}get mediaPlaybackRate(){return fC(this,eN.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(a){fD(this,eN.MEDIA_PLAYBACK_RATE,a)}}kK.getSlotTemplateHTML=function(a){let b=a.mediaplaybackrate?iA(+a.mediaplaybackrate):1;return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }

      :host([aria-expanded="true"]) slot {
        display: block;
      }

      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">${b}x</slot>
  `},kK.getTooltipContentHTML=function(){return e6("Playback rate")},fj.customElements.get("media-playback-rate-menu-button")||fj.customElements.define("media-playback-rate-menu-button",kK);var kL=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},kM=(a,b,c)=>(kL(a,b,"read from private field"),c?c.call(a):b.get(a)),kN=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},kO=(a,b,c,d)=>(kL(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),kP=(a,b,c)=>(kL(a,b,"access private method"),c);o3=new WeakMap,o4=new WeakMap,o5=new WeakSet,o6=function(){let a,b=!this.mediaRenditionSelected;if(kM(this,o4).mediaRenditionList===JSON.stringify(this.mediaRenditionList)&&kM(this,o4).mediaHeight===this.mediaHeight&&kM(this,o4).mediaWidth===this.mediaWidth&&kM(this,o4).isAuto===b)return;kM(this,o4).mediaRenditionList=JSON.stringify(this.mediaRenditionList),kM(this,o4).mediaHeight=this.mediaHeight,kM(this,o4).mediaWidth=this.mediaWidth,kM(this,o4).isAuto=b;let c=this.mediaRenditionList.sort(this.compareRendition.bind(this)),d=c.find(a=>a.id===this.mediaRenditionSelected);for(let a of c)a.selected=a===d;for(let a of(this.defaultSlot.textContent="",c)){let c=jY({type:"radio",text:this.formatRendition(a,{showBitrate:this.showRenditionBitrate(a)}),value:`${a.id}`,checked:a.selected&&!b});c.prepend(jZ(this,"checked-indicator")),this.defaultSlot.append(c)}let e=d&&this.showRenditionBitrate(d);b&&(d?a=this.formatMenuItemText(`${e6("Auto")} • ${this.formatRendition(d,{showBitrate:e})}`,d):this.mediaHeight>0&&this.mediaWidth>0&&(a=this.formatMenuItemText(`${e6("Auto")} (${Math.min(this.mediaWidth,this.mediaHeight)}p)`))),a||(a=this.formatMenuItemText(e6("Auto")));let f=jY({type:"radio",text:a,value:"auto",checked:b});f.dataset.description=a,f.prepend(jZ(this,"checked-indicator")),this.defaultSlot.append(f)},o7=new WeakSet,o8=function(){if(null==this.value)return;let a=new fj.CustomEvent(eJ.MEDIA_RENDITION_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(a)},fj.customElements.get("media-rendition-menu")||fj.customElements.define("media-rendition-menu",class extends j1{constructor(){super(...arguments),kN(this,o5),kN(this,o7),kN(this,o3,[]),kN(this,o4,{})}static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_RENDITION_LIST,eN.MEDIA_RENDITION_SELECTED,eN.MEDIA_RENDITION_UNAVAILABLE,eN.MEDIA_HEIGHT,eN.MEDIA_WIDTH]}static formatMenuItemText(a,b){return super.formatMenuItemText(a,b)}static formatRendition(a,{showBitrate:b=!1}={}){let c=`${Math.min(a.width,a.height)}p`;if(b&&a.bitrate){let b=a.bitrate/1e6,d=`${b.toFixed(+(b<1))} Mbps`;return`${c} (${d})`}return this.formatMenuItemText(c,a)}static compareRendition(a,b){var c,d;return b.height===a.height?(null!=(c=b.bitrate)?c:0)-(null!=(d=a.bitrate)?d:0):b.height-a.height}attributeChangedCallback(a,b,c){if(super.attributeChangedCallback(a,b,c),b!==c)switch(a){case eN.MEDIA_RENDITION_SELECTED:this.value=null!=c?c:"auto",kP(this,o5,o6).call(this);break;case eN.MEDIA_RENDITION_LIST:kO(this,o3,null==c?void 0:c.split(/\s+/).map(eY)),kP(this,o5,o6).call(this);break;case eN.MEDIA_HEIGHT:case eN.MEDIA_WIDTH:kP(this,o5,o6).call(this)}}connectedCallback(){super.connectedCallback(),this.addEventListener("change",kP(this,o7,o8))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",kP(this,o7,o8))}get anchorElement(){return"auto"!==this.anchor?super.anchorElement:fr(this).querySelector("media-rendition-menu-button")}get mediaRenditionList(){return kM(this,o3)}set mediaRenditionList(a){kO(this,o3,a),kP(this,o5,o6).call(this)}get mediaRenditionSelected(){return fG(this,eN.MEDIA_RENDITION_SELECTED)}set mediaRenditionSelected(a){fH(this,eN.MEDIA_RENDITION_SELECTED,a)}get mediaHeight(){return fC(this,eN.MEDIA_HEIGHT)}set mediaHeight(a){fD(this,eN.MEDIA_HEIGHT,a)}get mediaWidth(){return fC(this,eN.MEDIA_WIDTH)}set mediaWidth(a){fD(this,eN.MEDIA_WIDTH,a)}compareRendition(a,b){return this.constructor.compareRendition(a,b)}formatMenuItemText(a,b){return this.constructor.formatMenuItemText(a,b)}formatRendition(a,b){return this.constructor.formatRendition(a,b)}showRenditionBitrate(a){return this.mediaRenditionList.some(b=>b!==a&&b.height===a.height&&b.bitrate!==a.bitrate)}});let kQ=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M13.5 2.5h2v6h-2v-2h-11v-2h11v-2Zm4 2h4v2h-4v-2Zm-12 4h2v6h-2v-2h-3v-2h3v-2Zm4 2h12v2h-12v-2Zm1 4h2v6h-2v-2h-8v-2h8v-2Zm4 2h7v2h-7v-2Z" />
</svg>`;class kR extends kh{static get observedAttributes(){return[...super.observedAttributes,eN.MEDIA_RENDITION_SELECTED,eN.MEDIA_RENDITION_UNAVAILABLE,eN.MEDIA_HEIGHT]}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",e6("quality"))}get invokeTargetElement(){return void 0!=this.invokeTarget?super.invokeTargetElement:fr(this).querySelector("media-rendition-menu")}get mediaRenditionSelected(){return fG(this,eN.MEDIA_RENDITION_SELECTED)}set mediaRenditionSelected(a){fH(this,eN.MEDIA_RENDITION_SELECTED,a)}get mediaHeight(){return fC(this,eN.MEDIA_HEIGHT)}set mediaHeight(a){fD(this,eN.MEDIA_HEIGHT,a)}}kR.getSlotTemplateHTML=function(){return`
    <style>
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">${kQ}</slot>
  `},kR.getTooltipContentHTML=function(){return e6("Quality")},fj.customElements.get("media-rendition-menu-button")||fj.customElements.define("media-rendition-menu-button",kR);var kS=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},kT=(a,b,c)=>(kS(a,b,"read from private field"),c?c.call(a):b.get(a)),kU=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},kV=(a,b,c,d)=>(kS(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),kW=(a,b,c)=>(kS(a,b,"access private method"),c);class kX extends j1{constructor(){super(),kU(this,pa),kU(this,pc),kU(this,pe),kU(this,pg),kU(this,pj),kU(this,o9,!1),kU(this,pi,a=>{let b=a.target,c=(null==b?void 0:b.nodeName)==="VIDEO",d=kW(this,pg,ph).call(this,b);(c||d)&&(kT(this,o9)?kW(this,pc,pd).call(this):kW(this,pj,pk).call(this,a))}),kU(this,pl,a=>{let b=a.target,c=this.contains(b),d=2===a.button,e=(null==b?void 0:b.nodeName)==="VIDEO",f=kW(this,pg,ph).call(this,b);c||d&&(e||f)||kW(this,pc,pd).call(this)}),kU(this,pm,a=>{"Escape"===a.key&&kW(this,pc,pd).call(this)}),kU(this,pn,a=>{var b,c;let d=a.target;if(null==(b=d.matches)?void 0:b.call(d,'button[invoke="copy"]')){let a=null==(c=d.closest("media-context-menu-item"))?void 0:c.querySelector('input[slot="copy"]');a&&navigator.clipboard.writeText(a.value)}kW(this,pc,pd).call(this)}),this.setAttribute("noautohide",""),kW(this,pa,pb).call(this)}connectedCallback(){super.connectedCallback(),fr(this).addEventListener("contextmenu",kT(this,pi)),this.addEventListener("click",kT(this,pn))}disconnectedCallback(){super.disconnectedCallback(),fr(this).removeEventListener("contextmenu",kT(this,pi)),this.removeEventListener("click",kT(this,pn)),document.removeEventListener("mousedown",kT(this,pl)),document.removeEventListener("keydown",kT(this,pm))}}o9=new WeakMap,pa=new WeakSet,pb=function(){this.hidden=!kT(this,o9)},pc=new WeakSet,pd=function(){kV(this,o9,!1),kW(this,pa,pb).call(this)},pe=new WeakSet,pf=function(){document.querySelectorAll("media-context-menu").forEach(a=>{a!==this&&kW(a,pc,pd).call(a)})},pg=new WeakSet,ph=function(a){return!!a&&(!!a.hasAttribute("slot")&&"media"===a.getAttribute("slot")||!!(a.nodeName.includes("-")&&a.tagName.includes("-"))&&(a.hasAttribute("src")||a.hasAttribute("poster")||a.hasAttribute("preload")||a.hasAttribute("playsinline")))},pi=new WeakMap,pj=new WeakSet,pk=function(a){a.preventDefault(),kW(this,pe,pf).call(this),kV(this,o9,!0),this.style.position="fixed",this.style.left=`${a.clientX}px`,this.style.top=`${a.clientY}px`,kW(this,pa,pb).call(this),document.addEventListener("mousedown",kT(this,pl),{once:!0}),document.addEventListener("keydown",kT(this,pm),{once:!0})},pl=new WeakMap,pm=new WeakMap,pn=new WeakMap,kX.getTemplateHTML=function(a){return`
      ${j1.getTemplateHTML(a)}
      <style>
        :host {
          --_menu-bg: rgb(20 20 30 / .8);
          background: var(--media-settings-menu-background,
            var(--media-menu-background,
              var(--media-control-background,
                var(--media-secondary-color, var(--_menu-bg)))));
          min-width: var(--media-settings-menu-min-width, 170px);
          border-radius: 2px;
          overflow: hidden;
        }
      </style>
    `},fj.customElements.get("media-context-menu")||fj.customElements.define("media-context-menu",kX);class kY extends kd{}kY.shadowRootOptions={mode:"open"},kY.getTemplateHTML=function(a){return`
    ${kd.getTemplateHTML.call(this,a)}
    <style>
        ::slotted(*) {
            color: var(--media-text-color, white);
            text-decoration: none;
            border: none;
            background: none;
            cursor: pointer;
            padding: 0;
            min-height: var(--media-control-height, 24px);
        }
    </style>
  `},fj.customElements.get("media-context-menu-item")||fj.customElements.define("media-context-menu-item",kY);var kZ=a=>{throw TypeError(a)},k$=(a,b,c)=>b.has(a)||kZ("Cannot "+c),k_=(a,b,c)=>(k$(a,b,"read from private field"),c?c.call(a):b.get(a)),k0=(a,b,c)=>b.has(a)?kZ("Cannot add the same private member more than once"):b instanceof WeakSet?b.add(a):b.set(a,c),k1=(a,b,c,d)=>(k$(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c),k2=(a,b,c)=>(k$(a,b,"access private method"),c),k3=class{addEventListener(){}removeEventListener(){}dispatchEvent(a){return!0}};"u"<typeof DocumentFragment&&(globalThis.DocumentFragment=class extends k3{});var k4,k5,k6,k7,k8,k9,la,lb,lc,ld,le,lf,lg,lh,li,lj,lk,ll,lm,ln,lo,lp,lq,lr,ls,lt,lu,lv,lw,lx,ly,lz,lA,lB,lC,lD,lE,lF,lG,lH,lI,lJ,lK,lL,lM,lN,lO,lP,lQ,lR,lS,lT,lU,lV,lW,lX,lY,lZ,l$,l_,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,ma,mb,mc,md,me,mf,mg,mh,mi,mj,mk,ml,mm,mn,mo,mp,mq,mr,ms,mt,mu,mv,mw,mx,my,mz,mA,mB,mC,mD,mE,mF,mG,mH,mI,mJ,mK,mL,mM,mN,mO,mP,mQ,mR,mS,mT,mU,mV,mW,mX,mY,mZ,m$,m_,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,na,nb,nc,nd,ne,nf,ng,nh,ni,nj,nk,nl,nm,nn,no,np,nq,nr,ns,nt,nu,nv,nw,nx,ny,nz,nA,nB,nC,nD,nE,nF,nG,nH,nI,nJ,nK,nL,nM,nN,nO,nP,nQ,nR,nS,nT,nU,nV,nW,nX,nY,nZ,n$,n_,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,oa,ob,oc,od,oe,of,og,oh,oi,oj,ok,ol,om,on,oo,op,oq,or,os,ot,ou,ov,ow,ox,oy,oz,oA,oB,oC,oD,oE,oF,oG,oH,oI,oJ,oK,oL,oM,oN,oO,oP,oQ,oR,oS,oT,oU,oV,oW,oX,oY,oZ,o$,o_,o0,o1,o2,o3,o4,o5,o6,o7,o8,o9,pa,pb,pc,pd,pe,pf,pg,ph,pi,pj,pk,pl,pm,pn,po,pp=class extends k3{},pq=class{constructor(a,b={}){k0(this,po),k1(this,po,null==b?void 0:b.detail)}get detail(){return k_(this,po)}initCustomEvent(){}};po=new WeakMap;var pr={document:{createElement:function(a,b){return new pp}},DocumentFragment,customElements:{get(a){},define(a,b,c){},getName:a=>null,upgrade(a){},whenDefined:a=>Promise.resolve(pp)},CustomEvent:pq,EventTarget:k3,HTMLElement:pp,HTMLVideoElement:class extends k3{}},ps="u"<typeof window||void 0===globalThis.customElements,pt=ps?pr:globalThis,pu=ps?pr.document:globalThis.document;function pv(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function pw(a){return a.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function px(a){return a.replace(/[-_]([a-z])/g,(a,b)=>b.toUpperCase())}function py(a){if(null==a)return;let b=+a;return Number.isNaN(b)?void 0:b}function pz(a){let b=(function(a){let b={};for(let c in a)null!=a[c]&&(b[c]=a[c]);return new URLSearchParams(b)})(a).toString();return b?"?"+b:""}var pA,pB,pC,pD=(a,b)=>!!a&&!!b&&(!!a.contains(b)||pD(a,b.getRootNode().host)),pE="mux.com",pF=(()=>{try{return"3.14.1"}catch{}return"UNKNOWN"})(),pG=a=>{if(a){if([ca,b9].includes(a))return a;if(null!=a&&a.includes("live"))return ca}},pH={crossorigin:"crossOrigin",playsinline:"playsInline"},pI=class{constructor(a,b){k0(this,pA),k0(this,pB),k0(this,pC,[]),k1(this,pA,a),k1(this,pB,b)}[Symbol.iterator](){return k_(this,pC).values()}get length(){return k_(this,pC).length}get value(){var a;return null!=(a=k_(this,pC).join(" "))?a:""}set value(a){var b;a!==this.value&&(k1(this,pC,[]),this.add(...null!=(b=null==a?void 0:a.split(" "))?b:[]))}toString(){return this.value}item(a){return k_(this,pC)[a]}values(){return k_(this,pC).values()}keys(){return k_(this,pC).keys()}forEach(a){k_(this,pC).forEach(a)}add(...a){var b,c;a.forEach(a=>{this.contains(a)||k_(this,pC).push(a)}),(""!==this.value||null!=(b=k_(this,pA))&&b.hasAttribute(`${k_(this,pB)}`))&&null!=(c=k_(this,pA))&&c.setAttribute(`${k_(this,pB)}`,`${this.value}`)}remove(...a){var b;a.forEach(a=>{k_(this,pC).splice(k_(this,pC).indexOf(a),1)}),null==(b=k_(this,pA))||b.setAttribute(`${k_(this,pB)}`,`${this.value}`)}contains(a){return k_(this,pC).includes(a)}toggle(a,b){return void 0!==b?b?(this.add(a),!0):(this.remove(a),!1):this.contains(a)?(this.remove(a),!1):(this.add(a),!0)}replace(a,b){this.remove(a),this.add(b)}};pA=new WeakMap,pB=new WeakMap,pC=new WeakMap;var pJ=`[mux-player ${pF}]`;function pK(...a){console.warn(pJ,...a)}function pL(...a){console.error(pJ,...a)}function pM(a){var b;let c=null!=(b=a.message)?b:"";a.context&&(c+=` ${a.context}`),a.file&&(c+=` ${ct("Read more: ")}
https://github.com/muxinc/elements/blob/main/errors/${a.file}`),pK(c)}var pN={AUTOPLAY:"autoplay",CROSSORIGIN:"crossorigin",LOOP:"loop",MUTED:"muted",PLAYSINLINE:"playsinline",PRELOAD:"preload"},pO={VOLUME:"volume",PLAYBACKRATE:"playbackrate",MUTED:"muted"},pP=Object.freeze({length:0,start(a){let b=a>>>0;if(b>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${b}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(a){let b=a>>>0;if(b>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${b}) is greater than or equal to the maximum bound (${this.length}).`);return 0}}),pQ=Object.values(pN).filter(a=>pN.PLAYSINLINE!==a),pR=Object.values(pO),pS=[...pQ,...pR];function pT(a,b){return a.media?a.media.getAttribute(b):a.getAttribute(b)}var pU=class extends pt.HTMLElement{static get observedAttributes(){return pS}constructor(){super()}attributeChangedCallback(a,b,c){var d,e;switch(a){case pO.MUTED:this.media&&(this.media.muted=null!=c,this.media.defaultMuted=null!=c);return;case pO.VOLUME:{let a=null!=(d=py(c))?d:1;this.media&&(this.media.volume=a);return}case pO.PLAYBACKRATE:{let a=null!=(e=py(c))?e:1;this.media&&(this.media.playbackRate=a,this.media.defaultPlaybackRate=a);return}}}play(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.play())?b:Promise.reject()}pause(){var a;null==(a=this.media)||a.pause()}load(){var a;null==(a=this.media)||a.load()}get media(){var a;return null==(a=this.shadowRoot)?void 0:a.querySelector("mux-video")}get audioTracks(){return this.media.audioTracks}get videoTracks(){return this.media.videoTracks}get audioRenditions(){return this.media.audioRenditions}get videoRenditions(){return this.media.videoRenditions}get paused(){var a,b;return null==(b=null==(a=this.media)?void 0:a.paused)||b}get duration(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.duration)?b:0/0}get ended(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.ended)&&b}get buffered(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.buffered)?b:pP}get seekable(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.seekable)?b:pP}get readyState(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.readyState)?b:0}get videoWidth(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.videoWidth)?b:0}get videoHeight(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.videoHeight)?b:0}get currentSrc(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.currentSrc)?b:""}get currentTime(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.currentTime)?b:0}set currentTime(a){this.media&&(this.media.currentTime=Number(a))}get volume(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.volume)?b:1}set volume(a){this.media&&(this.media.volume=Number(a))}get playbackRate(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.playbackRate)?b:1}set playbackRate(a){this.media&&(this.media.playbackRate=Number(a))}get defaultPlaybackRate(){var a;return null!=(a=py(this.getAttribute(pO.PLAYBACKRATE)))?a:1}set defaultPlaybackRate(a){null!=a?this.setAttribute(pO.PLAYBACKRATE,`${a}`):this.removeAttribute(pO.PLAYBACKRATE)}get crossOrigin(){return pT(this,pN.CROSSORIGIN)}set crossOrigin(a){this.setAttribute(pN.CROSSORIGIN,`${a}`)}get autoplay(){return null!=pT(this,pN.AUTOPLAY)}set autoplay(a){a?this.setAttribute(pN.AUTOPLAY,"string"==typeof a?a:""):this.removeAttribute(pN.AUTOPLAY)}get loop(){return null!=pT(this,pN.LOOP)}set loop(a){a?this.setAttribute(pN.LOOP,""):this.removeAttribute(pN.LOOP)}get muted(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.muted)&&b}set muted(a){this.media&&(this.media.muted=!!a)}get defaultMuted(){return null!=pT(this,pN.MUTED)}set defaultMuted(a){a?this.setAttribute(pN.MUTED,""):this.removeAttribute(pN.MUTED)}get playsInline(){return null!=pT(this,pN.PLAYSINLINE)}set playsInline(a){pL("playsInline is set to true by default and is not currently supported as a setter.")}get preload(){return this.media?this.media.preload:this.getAttribute("preload")}set preload(a){["","none","metadata","auto"].includes(a)?this.setAttribute(pN.PRELOAD,a):this.removeAttribute(pN.PRELOAD)}},pV=`:host {
  --media-control-display: var(--controls);
  --media-loading-indicator-display: var(--loading-indicator);
  --media-dialog-display: var(--dialog);
  --media-play-button-display: var(--play-button);
  --media-live-button-display: var(--live-button);
  --media-seek-backward-button-display: var(--seek-backward-button);
  --media-seek-forward-button-display: var(--seek-forward-button);
  --media-mute-button-display: var(--mute-button);
  --media-captions-button-display: var(--captions-button);
  --media-captions-menu-button-display: var(--captions-menu-button, var(--media-captions-button-display));
  --media-rendition-menu-button-display: var(--rendition-menu-button);
  --media-audio-track-menu-button-display: var(--audio-track-menu-button);
  --media-airplay-button-display: var(--airplay-button);
  --media-pip-button-display: var(--pip-button);
  --media-fullscreen-button-display: var(--fullscreen-button);
  --media-cast-button-display: var(--cast-button, var(--_cast-button-drm-display));
  --media-playback-rate-button-display: var(--playback-rate-button);
  --media-playback-rate-menu-button-display: var(--playback-rate-menu-button);
  --media-volume-range-display: var(--volume-range);
  --media-time-range-display: var(--time-range);
  --media-time-display-display: var(--time-display);
  --media-duration-display-display: var(--duration-display);
  --media-title-display-display: var(--title-display);

  display: inline-block;
  line-height: 0;
  width: 100%;
}

a {
  color: #fff;
  font-size: 0.9em;
  text-decoration: underline;
}

media-theme {
  display: inline-block;
  line-height: 0;
  width: 100%;
  height: 100%;
  direction: ltr;
}

media-poster-image {
  display: inline-block;
  line-height: 0;
  width: 100%;
  height: 100%;
}

media-poster-image:not([src]):not([placeholdersrc]) {
  display: none;
}

::part(top),
[part~='top'] {
  --media-control-display: var(--controls, var(--top-controls));
  --media-play-button-display: var(--play-button, var(--top-play-button));
  --media-live-button-display: var(--live-button, var(--top-live-button));
  --media-seek-backward-button-display: var(--seek-backward-button, var(--top-seek-backward-button));
  --media-seek-forward-button-display: var(--seek-forward-button, var(--top-seek-forward-button));
  --media-mute-button-display: var(--mute-button, var(--top-mute-button));
  --media-captions-button-display: var(--captions-button, var(--top-captions-button));
  --media-captions-menu-button-display: var(
    --captions-menu-button,
    var(--media-captions-button-display, var(--top-captions-menu-button))
  );
  --media-rendition-menu-button-display: var(--rendition-menu-button, var(--top-rendition-menu-button));
  --media-audio-track-menu-button-display: var(--audio-track-menu-button, var(--top-audio-track-menu-button));
  --media-airplay-button-display: var(--airplay-button, var(--top-airplay-button));
  --media-pip-button-display: var(--pip-button, var(--top-pip-button));
  --media-fullscreen-button-display: var(--fullscreen-button, var(--top-fullscreen-button));
  --media-cast-button-display: var(--cast-button, var(--top-cast-button, var(--_cast-button-drm-display)));
  --media-playback-rate-button-display: var(--playback-rate-button, var(--top-playback-rate-button));
  --media-playback-rate-menu-button-display: var(
    --captions-menu-button,
    var(--media-playback-rate-button-display, var(--top-playback-rate-menu-button))
  );
  --media-volume-range-display: var(--volume-range, var(--top-volume-range));
  --media-time-range-display: var(--time-range, var(--top-time-range));
  --media-time-display-display: var(--time-display, var(--top-time-display));
  --media-duration-display-display: var(--duration-display, var(--top-duration-display));
  --media-title-display-display: var(--title-display, var(--top-title-display));
}

::part(center),
[part~='center'] {
  --media-control-display: var(--controls, var(--center-controls));
  --media-play-button-display: var(--play-button, var(--center-play-button));
  --media-live-button-display: var(--live-button, var(--center-live-button));
  --media-seek-backward-button-display: var(--seek-backward-button, var(--center-seek-backward-button));
  --media-seek-forward-button-display: var(--seek-forward-button, var(--center-seek-forward-button));
  --media-mute-button-display: var(--mute-button, var(--center-mute-button));
  --media-captions-button-display: var(--captions-button, var(--center-captions-button));
  --media-captions-menu-button-display: var(
    --captions-menu-button,
    var(--media-captions-button-display, var(--center-captions-menu-button))
  );
  --media-rendition-menu-button-display: var(--rendition-menu-button, var(--center-rendition-menu-button));
  --media-audio-track-menu-button-display: var(--audio-track-menu-button, var(--center-audio-track-menu-button));
  --media-airplay-button-display: var(--airplay-button, var(--center-airplay-button));
  --media-pip-button-display: var(--pip-button, var(--center-pip-button));
  --media-fullscreen-button-display: var(--fullscreen-button, var(--center-fullscreen-button));
  --media-cast-button-display: var(--cast-button, var(--center-cast-button, var(--_cast-button-drm-display)));
  --media-playback-rate-button-display: var(--playback-rate-button, var(--center-playback-rate-button));
  --media-playback-rate-menu-button-display: var(
    --playback-rate-menu-button,
    var(--media-playback-rate-button-display, var(--center-playback-rate-menu-button))
  );
  --media-volume-range-display: var(--volume-range, var(--center-volume-range));
  --media-time-range-display: var(--time-range, var(--center-time-range));
  --media-time-display-display: var(--time-display, var(--center-time-display));
  --media-duration-display-display: var(--duration-display, var(--center-duration-display));
}

::part(bottom),
[part~='bottom'] {
  --media-control-display: var(--controls, var(--bottom-controls));
  --media-play-button-display: var(--play-button, var(--bottom-play-button));
  --media-live-button-display: var(--live-button, var(--bottom-live-button));
  --media-seek-backward-button-display: var(--seek-backward-button, var(--bottom-seek-backward-button));
  --media-seek-forward-button-display: var(--seek-forward-button, var(--bottom-seek-forward-button));
  --media-mute-button-display: var(--mute-button, var(--bottom-mute-button));
  --media-captions-button-display: var(--captions-button, var(--bottom-captions-button));
  --media-captions-menu-button-display: var(
    --captions-menu-button,
    var(--media-captions-button-display, var(--bottom-captions-menu-button))
  );
  --media-rendition-menu-button-display: var(--rendition-menu-button, var(--bottom-rendition-menu-button));
  --media-audio-track-menu-button-display: var(--audio-track-menu-button, var(--bottom-audio-track-menu-button));
  --media-airplay-button-display: var(--airplay-button, var(--bottom-airplay-button));
  --media-pip-button-display: var(--pip-button, var(--bottom-pip-button));
  --media-fullscreen-button-display: var(--fullscreen-button, var(--bottom-fullscreen-button));
  --media-cast-button-display: var(--cast-button, var(--bottom-cast-button, var(--_cast-button-drm-display)));
  --media-playback-rate-button-display: var(--playback-rate-button, var(--bottom-playback-rate-button));
  --media-playback-rate-menu-button-display: var(
    --playback-rate-menu-button,
    var(--media-playback-rate-button-display, var(--bottom-playback-rate-menu-button))
  );
  --media-volume-range-display: var(--volume-range, var(--bottom-volume-range));
  --media-time-range-display: var(--time-range, var(--bottom-time-range));
  --media-time-display-display: var(--time-display, var(--bottom-time-display));
  --media-duration-display-display: var(--duration-display, var(--bottom-duration-display));
  --media-title-display-display: var(--title-display, var(--bottom-title-display));
}

:host([no-tooltips]) {
  --media-tooltip-display: none;
}
`,pW=new WeakMap,pX=class a{constructor(a,b){this.element=a,this.type=b,this.element.addEventListener(this.type,this);let c=pW.get(this.element);c&&c.set(this.type,this)}set(a){if("function"==typeof a)this.handleEvent=a.bind(this.element);else if("object"==typeof a&&"function"==typeof a.handleEvent)this.handleEvent=a.handleEvent.bind(a);else{this.element.removeEventListener(this.type,this);let a=pW.get(this.element);a&&a.delete(this.type)}}static for(b){pW.has(b.element)||pW.set(b.element,new Map);let c=b.attributeName.slice(2),d=pW.get(b.element);return d&&d.has(c)?d.get(c):new a(b.element,c)}},pY=new Map,pZ=new WeakMap,p$=new WeakMap,p_=class{constructor(a,b,c){this.strings=a,this.values=b,this.processor=c,this.stringsKey=this.strings.join("\x01")}get template(){if(pY.has(this.stringsKey))return pY.get(this.stringsKey);{let a=pu.createElement("template"),b=this.strings.length-1;return a.innerHTML=this.strings.reduce((a,c,d)=>a+c+(d<b?`{{ ${d} }}`:""),""),pY.set(this.stringsKey,a),a}}renderInto(a){var b;let c=this.template;if(pZ.get(a)!==c){pZ.set(a,c);let b=new jm(c,this.values,this.processor);p$.set(a,b),a instanceof ju?a.replace(...b.children):a.appendChild(b);return}let d=p$.get(a);null==(b=null==d?void 0:d.update)||b.call(d,this.values)}},p0={processCallback(a,b,c){var d;if(c)for(let[a,e]of b)a in c&&function(a,b){(function(a,b){if(a instanceof jt&&b instanceof Element){let c=a.element;return c[a.attributeName]!==b&&(a.element.removeAttributeNS(a.attributeNamespace,a.attributeName),c[a.attributeName]=b),!0}return!1})(a,b)||function(a,b){if("boolean"==typeof b&&a instanceof jt){let c=a.attributeNamespace;return b!==a.element.hasAttributeNS(c,a.attributeName)&&(a.booleanValue=b),!0}return!1}(a,b)||a instanceof jt&&a.attributeName.startsWith("on")&&(pX.for(a).set(b),a.element.removeAttributeNS(a.attributeNamespace,a.attributeName),1)||!1===b&&a instanceof ju&&(a.replace(""),1)||b instanceof p_&&a instanceof ju&&(b.renderInto(a),1)||b instanceof DocumentFragment&&a instanceof ju&&(b.childNodes.length&&a.replace(...b.childNodes),1)||function(a,b){if(a instanceof jt){let c=a.attributeNamespace,d=a.element.getAttributeNS(c,a.attributeName);return String(b)!==d&&(a.value=String(b))}a.value=String(b)}(a,b)}(e,null!=(d=c[a])?d:"")}};function p1(a,...b){return new p_(a,b,p0)}var p2=Object.values({TOP:"top",CENTER:"center",BOTTOM:"bottom",LAYER:"layer",MEDIA_LAYER:"media-layer",POSTER_LAYER:"poster-layer",VERTICAL_LAYER:"vertical-layer",CENTERED_LAYER:"centered-layer",GESTURE_LAYER:"gesture-layer",CONTROLLER_LAYER:"controller",BUTTON:"button",RANGE:"range",THUMB:"thumb",DISPLAY:"display",CONTROL_BAR:"control-bar",MENU_BUTTON:"menu-button",MENU:"menu",MENU_ITEM:"menu-item",OPTION:"option",POSTER:"poster",LIVE:"live",PLAY:"play",PRE_PLAY:"pre-play",SEEK_BACKWARD:"seek-backward",SEEK_FORWARD:"seek-forward",MUTE:"mute",CAPTIONS:"captions",AIRPLAY:"airplay",PIP:"pip",FULLSCREEN:"fullscreen",CAST:"cast",PLAYBACK_RATE:"playback-rate",VOLUME:"volume",TIME:"time",TITLE:"title",AUDIO_TRACK:"audio-track",RENDITION:"rendition"}).join(", "),p3=a=>a.charAt(0).toUpperCase()+a.slice(1),p4=(a,b)=>{let c=(a=>{if(a.muxCode){if(2403210===a.muxCode)return"403-expired-token.md";if(2412202===a.muxCode)return"403-malformatted-token.md";if([2403222,2403221].includes(a.muxCode))return"403-incorrect-aud-value.md";if(2403232===a.muxCode)return"403-playback-id-mismatch.md";if(2403201===a.muxCode)return"missing-signed-tokens.md";if(2404e3===a.muxCode)return"404-not-found.md";if(2412e3===a.muxCode)return"412-not-playable.md"}if(a.code){if(a.code===b6.MEDIA_ERR_NETWORK)return"";if(a.code===b6.MEDIA_ERR_DECODE)return"media-decode-error.md";if(a.code===b6.MEDIA_ERR_SRC_NOT_SUPPORTED)return"media-src-not-supported.md"}return""})(a);return{message:a.message,context:a.context,file:c}},p5=`<template id="media-theme-gerwig">
  <style>
    @keyframes pre-play-hide {
      0% {
        transform: scale(1);
        opacity: 1;
      }

      30% {
        transform: scale(0.7);
      }

      100% {
        transform: scale(1.5);
        opacity: 0;
      }
    }

    :host {
      --_primary-color: var(--media-primary-color, #fff);
      --_secondary-color: var(--media-secondary-color, transparent);
      --_accent-color: var(--media-accent-color, #fa50b5);
      --_text-color: var(--media-text-color, #000);

      --media-icon-color: var(--_primary-color);
      --media-control-background: var(--_secondary-color);
      --media-control-hover-background: var(--_accent-color);
      --media-time-buffered-color: rgba(255, 255, 255, 0.4);
      --media-preview-time-text-shadow: none;
      --media-control-height: 14px;
      --media-control-padding: 6px;
      --media-tooltip-container-margin: 6px;
      --media-tooltip-distance: 18px;

      color: var(--_primary-color);
      display: inline-block;
      width: 100%;
      height: 100%;
    }

    :host([audio]) {
      --_secondary-color: var(--media-secondary-color, black);
      --media-preview-time-text-shadow: none;
    }

    :host([audio]) ::slotted([slot='media']) {
      height: 0px;
    }

    :host([audio]) media-loading-indicator {
      display: none;
    }

    :host([audio]) media-controller {
      background: transparent;
    }

    :host([audio]) media-controller::part(vertical-layer) {
      background: transparent;
    }

    :host([audio]) media-control-bar {
      width: 100%;
      background-color: var(--media-control-background);
    }

    /*
     * 0.433s is the transition duration for VTT Regions.
     * Borrowed here, so the captions don't move too fast.
     */
    media-controller {
      --media-webkit-text-track-transform: translateY(0) scale(0.98);
      --media-webkit-text-track-transition: transform 0.433s ease-out 0.3s;
    }
    media-controller:is([mediapaused], :not([userinactive])) {
      --media-webkit-text-track-transform: translateY(-50px) scale(0.98);
      --media-webkit-text-track-transition: transform 0.15s ease;
    }

    /*
     * CSS specific to iOS devices.
     * See: https://stackoverflow.com/questions/30102792/css-media-query-to-target-only-ios-devices/60220757#60220757
     */
    @supports (-webkit-touch-callout: none) {
      /* Disable subtitle adjusting for iOS Safari */
      media-controller[mediaisfullscreen] {
        --media-webkit-text-track-transform: unset;
        --media-webkit-text-track-transition: unset;
      }
    }

    media-time-range {
      --media-box-padding-left: 6px;
      --media-box-padding-right: 6px;
      --media-range-bar-color: var(--_accent-color);
      --media-time-range-buffered-color: var(--_primary-color);
      --media-range-track-color: transparent;
      --media-range-track-background: rgba(255, 255, 255, 0.4);
      --media-range-thumb-background: radial-gradient(
        circle,
        #000 0%,
        #000 25%,
        var(--_accent-color) 25%,
        var(--_accent-color)
      );
      --media-range-thumb-width: 12px;
      --media-range-thumb-height: 12px;
      --media-range-thumb-transform: scale(0);
      --media-range-thumb-transition: transform 0.3s;
      --media-range-thumb-opacity: 1;
      --media-preview-background: var(--_primary-color);
      --media-box-arrow-background: var(--_primary-color);
      --media-preview-thumbnail-border: 5px solid var(--_primary-color);
      --media-preview-border-radius: 5px;
      --media-text-color: var(--_text-color);
      --media-control-hover-background: transparent;
      --media-preview-chapter-text-shadow: none;
      color: var(--_accent-color);
      padding: 0 6px;
    }

    :host([audio]) media-time-range {
      --media-preview-time-padding: 1.5px 6px;
      --media-preview-box-margin: 0 0 -5px;
    }

    media-time-range:hover {
      --media-range-thumb-transform: scale(1);
    }

    media-preview-thumbnail {
      border-bottom-width: 0;
    }

    [part~='menu'] {
      border-radius: 2px;
      border: 1px solid rgba(0, 0, 0, 0.1);
      bottom: 50px;
      padding: 2.5px 10px;
    }

    [part~='menu']::part(indicator) {
      fill: var(--_accent-color);
    }

    [part~='menu']::part(menu-item) {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      padding: 6px 10px;
      min-height: 34px;
    }

    [part~='menu']::part(checked) {
      font-weight: 700;
    }

    media-captions-menu,
    media-rendition-menu,
    media-audio-track-menu,
    media-playback-rate-menu {
      position: absolute; /* ensure they don't take up space in DOM on load */
      --media-menu-background: var(--_primary-color);
      --media-menu-item-checked-background: transparent;
      --media-text-color: var(--_text-color);
      --media-menu-item-hover-background: transparent;
      --media-menu-item-hover-outline: var(--_accent-color) solid 1px;
    }

    media-rendition-menu {
      min-width: 140px;
    }

    /* The icon is a circle so make it 16px high instead of 14px for more balance. */
    media-audio-track-menu-button {
      --media-control-padding: 5px;
      --media-control-height: 16px;
    }

    media-playback-rate-menu-button {
      --media-control-padding: 6px 3px;
      min-width: 4.4ch;
    }

    media-playback-rate-menu {
      --media-menu-flex-direction: row;
      --media-menu-item-checked-background: var(--_accent-color);
      --media-menu-item-checked-indicator-display: none;
      margin-right: 6px;
      padding: 0;
      --media-menu-gap: 0.25em;
    }

    media-playback-rate-menu[part~='menu']::part(menu-item) {
      padding: 6px 6px 6px 8px;
    }

    media-playback-rate-menu[part~='menu']::part(checked) {
      color: #fff;
    }

    :host(:not([audio])) media-time-range {
      /* Adding px is required here for calc() */
      --media-range-padding: 0px;
      background: transparent;
      z-index: 10;
      height: 10px;
      bottom: -3px;
      width: 100%;
    }

    media-control-bar :is([role='button'], [role='switch'], button) {
      line-height: 0;
    }

    media-control-bar :is([part*='button'], [part*='range'], [part*='display']) {
      border-radius: 3px;
    }

    .spacer {
      flex-grow: 1;
      background-color: var(--media-control-background, rgba(20, 20, 30, 0.7));
    }

    media-control-bar[slot~='top-chrome'] {
      min-height: 42px;
      pointer-events: none;
    }

    media-control-bar {
      --gradient-steps:
        hsl(0 0% 0% / 0) 0%, hsl(0 0% 0% / 0.013) 8.1%, hsl(0 0% 0% / 0.049) 15.5%, hsl(0 0% 0% / 0.104) 22.5%,
        hsl(0 0% 0% / 0.175) 29%, hsl(0 0% 0% / 0.259) 35.3%, hsl(0 0% 0% / 0.352) 41.2%, hsl(0 0% 0% / 0.45) 47.1%,
        hsl(0 0% 0% / 0.55) 52.9%, hsl(0 0% 0% / 0.648) 58.8%, hsl(0 0% 0% / 0.741) 64.7%, hsl(0 0% 0% / 0.825) 71%,
        hsl(0 0% 0% / 0.896) 77.5%, hsl(0 0% 0% / 0.951) 84.5%, hsl(0 0% 0% / 0.987) 91.9%, hsl(0 0% 0%) 100%;
    }

    :host([title]) media-control-bar[slot='top-chrome']::before,
    :host([videotitle]) media-control-bar[slot='top-chrome']::before {
      content: '';
      position: absolute;
      width: 100%;
      padding-bottom: min(100px, 25%);
      background: linear-gradient(to top, var(--gradient-steps));
      opacity: 0.8;
      pointer-events: none;
    }

    :host(:not([audio])) media-control-bar[part~='bottom']::before {
      content: '';
      position: absolute;
      width: 100%;
      bottom: 0;
      left: 0;
      padding-bottom: min(100px, 25%);
      background: linear-gradient(to bottom, var(--gradient-steps));
      opacity: 0.8;
      z-index: 1;
      pointer-events: none;
    }

    media-control-bar[part~='bottom'] > * {
      z-index: 20;
    }

    media-control-bar[part~='bottom'] {
      padding: 6px 6px;
    }

    media-control-bar[slot~='top-chrome'] > * {
      --media-control-background: transparent;
      --media-control-hover-background: transparent;
      position: relative;
    }

    media-controller::part(vertical-layer) {
      transition: background-color 1s;
    }

    media-controller:is([mediapaused], :not([userinactive]))::part(vertical-layer) {
      background-color: var(--controls-backdrop-color, var(--controls, transparent));
      transition: background-color 0.25s;
    }

    .center-controls {
      --media-button-icon-width: 100%;
      --media-button-icon-height: auto;
      --media-tooltip-display: none;
      pointer-events: none;
      width: 100%;
      display: flex;
      flex-flow: row;
      align-items: center;
      justify-content: center;
      paint-order: stroke;
      stroke: rgba(102, 102, 102, 1);
      stroke-width: 0.3px;
      text-shadow:
        0 0 2px rgb(0 0 0 / 0.25),
        0 0 6px rgb(0 0 0 / 0.25);
      filter: drop-shadow(0 0 2px rgb(0 0 0 / 0.25)) drop-shadow(0 0 6px rgb(0 0 0 / 0.25));
    }

    .center-controls media-play-button {
      --media-control-background: transparent;
      --media-control-hover-background: transparent;
      --media-control-padding: 0;
      width: 40px;
    }

    [breakpointsm] .center-controls media-play-button {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      transition: background 0.4s;
      padding: 24px;
      --media-control-background: #000;
      --media-control-hover-background: var(--_accent-color);
    }

    .center-controls media-seek-backward-button,
    .center-controls media-seek-forward-button {
      --media-control-background: transparent;
      --media-control-hover-background: transparent;
      padding: 0;
      margin: 0 20px;
      width: max(33px, min(8%, 40px));
      text-shadow:
        0 0 2px rgb(0 0 0 / 0.25),
        0 0 6px rgb(0 0 0 / 0.25);
    }

    [breakpointsm]:not([audio]) .center-controls.pre-playback {
      display: grid;
      align-items: initial;
      justify-content: initial;
      height: 100%;
      overflow: hidden;
    }

    [breakpointsm]:not([audio]) .center-controls.pre-playback media-play-button {
      place-self: var(--_pre-playback-place, center);
      grid-area: 1 / 1;
      margin: 16px;
    }

    /* Show and hide controls or pre-playback state */

    [breakpointsm]:is([mediahasplayed], :not([mediapaused])):not([audio])
      .center-controls.pre-playback
      media-play-button {
      /* Using \`forwards\` would lead to a laggy UI after the animation got in the end state */
      animation: 0.3s linear pre-play-hide;
      opacity: 0;
      pointer-events: none;
    }

    .autoplay-unmute {
      --media-control-hover-background: transparent;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      filter: drop-shadow(0 0 2px rgb(0 0 0 / 0.25)) drop-shadow(0 0 6px rgb(0 0 0 / 0.25));
    }

    .autoplay-unmute-btn {
      --media-control-height: 16px;
      border-radius: 8px;
      background: #000;
      color: var(--_primary-color);
      display: flex;
      align-items: center;
      padding: 8px 16px;
      font-size: 18px;
      font-weight: 500;
      cursor: pointer;
    }

    .autoplay-unmute-btn:hover {
      background: var(--_accent-color);
    }

    [breakpointsm] .autoplay-unmute-btn {
      --media-control-height: 30px;
      padding: 14px 24px;
      font-size: 26px;
    }

    .autoplay-unmute-btn svg {
      margin: 0 6px 0 0;
    }

    [breakpointsm] .autoplay-unmute-btn svg {
      margin: 0 10px 0 0;
    }

    media-controller:not([audio]):not([mediahasplayed]) *:is(media-control-bar, media-time-range) {
      display: none;
    }

    media-error-dialog:not([mediaerrorcode]) {
      opacity: 0;
    }

    media-loading-indicator {
      --media-loading-icon-width: 100%;
      --media-button-icon-height: auto;
      display: var(--media-control-display, var(--media-loading-indicator-display, flex));
      pointer-events: none;
      position: absolute;
      width: min(15%, 150px);
      flex-flow: row;
      align-items: center;
      justify-content: center;
    }

    /* Intentionally don't target the div for transition but the children
     of the div. Prevents messing with media-chrome's autohide feature. */
    media-loading-indicator + div * {
      transition: opacity 0.15s;
      opacity: 1;
    }

    media-loading-indicator[medialoading]:not([mediapaused]) ~ div > * {
      opacity: 0;
      transition-delay: 400ms;
    }

    media-volume-range {
      width: min(100%, 100px);
      --media-range-padding-left: 10px;
      --media-range-padding-right: 10px;
      --media-range-thumb-width: 12px;
      --media-range-thumb-height: 12px;
      --media-range-thumb-background: radial-gradient(
        circle,
        #000 0%,
        #000 25%,
        var(--_primary-color) 25%,
        var(--_primary-color)
      );
      --media-control-hover-background: none;
    }

    media-time-display {
      white-space: nowrap;
    }

    /* Generic style for explicitly disabled controls */
    media-control-bar[part~='bottom'] [disabled],
    media-control-bar[part~='bottom'] [aria-disabled='true'] {
      opacity: 60%;
      cursor: not-allowed;
    }

    media-text-display {
      --media-font-size: 16px;
      --media-control-padding: 14px;
      font-weight: 500;
    }

    media-play-button.animated *:is(g, path) {
      transition: all 0.3s;
    }

    media-play-button.animated[mediapaused] .pause-icon-pt1 {
      opacity: 0;
    }

    media-play-button.animated[mediapaused] .pause-icon-pt2 {
      transform-origin: center center;
      transform: scaleY(0);
    }

    media-play-button.animated[mediapaused] .play-icon {
      clip-path: inset(0 0 0 0);
    }

    media-play-button.animated:not([mediapaused]) .play-icon {
      clip-path: inset(0 0 0 100%);
    }

    media-seek-forward-button,
    media-seek-backward-button {
      --media-font-weight: 400;
    }

    .mute-icon {
      display: inline-block;
    }

    .mute-icon :is(path, g) {
      transition: opacity 0.5s;
    }

    .muted {
      opacity: 0;
    }

    media-mute-button[mediavolumelevel='low'] :is(.volume-medium, .volume-high),
    media-mute-button[mediavolumelevel='medium'] :is(.volume-high) {
      opacity: 0;
    }

    media-mute-button[mediavolumelevel='off'] .unmuted {
      opacity: 0;
    }

    media-mute-button[mediavolumelevel='off'] .muted {
      opacity: 1;
    }

    /**
     * Our defaults for these buttons are to hide them at small sizes
     * users can override this with CSS
     */
    media-controller:not([breakpointsm]):not([audio]) {
      --bottom-play-button: none;
      --bottom-seek-backward-button: none;
      --bottom-seek-forward-button: none;
      --bottom-time-display: none;
      --bottom-playback-rate-menu-button: none;
      --bottom-pip-button: none;
    }

    [part='mux-badge'] {
      position: absolute;
      bottom: 10px;
      right: 10px;
      z-index: 2;
      opacity: 0.6;
      transition:
        opacity 0.2s ease-in-out,
        bottom 0.2s ease-in-out;
    }

    [part='mux-badge']:hover {
      opacity: 1;
    }

    [part='mux-badge'] a {
      font-size: 14px;
      font-family: var(--_font-family);
      color: var(--_primary-color);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    [part='mux-badge'] .mux-badge-text {
      transition: opacity 0.5s ease-in-out;
      opacity: 0;
    }

    [part='mux-badge'] .mux-badge-logo {
      width: 40px;
      height: auto;
      display: inline-block;
    }

    [part='mux-badge'] .mux-badge-logo svg {
      width: 100%;
      height: 100%;
      fill: white;
    }

    media-controller:not([userinactive]):not([mediahasplayed]) [part='mux-badge'],
    media-controller:not([userinactive]) [part='mux-badge'],
    media-controller[mediahasplayed][mediapaused] [part='mux-badge'] {
      transition: bottom 0.1s ease-in-out;
    }

    media-controller[userinactive]:not([mediapaused]) [part='mux-badge'] {
      transition: bottom 0.2s ease-in-out 0.62s;
    }

    media-controller:not([userinactive]) [part='mux-badge'] .mux-badge-text,
    media-controller[mediahasplayed][mediapaused] [part='mux-badge'] .mux-badge-text {
      opacity: 1;
    }

    media-controller[userinactive]:not([mediapaused]) [part='mux-badge'] .mux-badge-text {
      opacity: 0;
    }

    media-controller[userinactive]:not([mediapaused]) [part='mux-badge'] {
      bottom: 10px;
    }

    media-controller:not([userinactive]):not([mediahasplayed]) [part='mux-badge'] {
      bottom: 10px;
    }

    media-controller:not([userinactive])[mediahasplayed] [part='mux-badge'],
    media-controller[mediahasplayed][mediapaused] [part='mux-badge'] {
      bottom: calc(28px + var(--media-control-height, 0px) + var(--media-control-padding, 0px) * 2);
    }
  </style>

  <template partial="TitleDisplay">
    <template if="videotitle">
      <template if="videotitle != true">
        <media-text-display part="top title display" class="title-display">{{videotitle}}</media-text-display>
      </template>
    </template>
    <template if="!videotitle">
      <template if="title">
        <media-text-display part="top title display" class="title-display">{{title}}</media-text-display>
      </template>
    </template>
  </template>

  <template partial="PlayButton">
    <media-play-button
      part="{{section ?? 'bottom'}} play button"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
      class="animated"
    >
      <svg aria-hidden="true" viewBox="0 0 18 14" slot="icon">
        <g class="play-icon">
          <path
            d="M15.5987 6.2911L3.45577 0.110898C2.83667 -0.204202 2.06287 0.189698 2.06287 0.819798V13.1802C2.06287 13.8103 2.83667 14.2042 3.45577 13.8891L15.5987 7.7089C16.2178 7.3938 16.2178 6.6061 15.5987 6.2911Z"
          />
        </g>
        <g class="pause-icon">
          <path
            class="pause-icon-pt1"
            d="M5.90709 0H2.96889C2.46857 0 2.06299 0.405585 2.06299 0.9059V13.0941C2.06299 13.5944 2.46857 14 2.96889 14H5.90709C6.4074 14 6.81299 13.5944 6.81299 13.0941V0.9059C6.81299 0.405585 6.4074 0 5.90709 0Z"
          />
          <path
            class="pause-icon-pt2"
            d="M15.1571 0H12.2189C11.7186 0 11.313 0.405585 11.313 0.9059V13.0941C11.313 13.5944 11.7186 14 12.2189 14H15.1571C15.6574 14 16.063 13.5944 16.063 13.0941V0.9059C16.063 0.405585 15.6574 0 15.1571 0Z"
          />
        </g>
      </svg>
    </media-play-button>
  </template>

  <template partial="PrePlayButton">
    <media-play-button
      part="{{section ?? 'center'}} play button pre-play"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    >
      <svg aria-hidden="true" viewBox="0 0 18 14" slot="icon" style="transform: translate(3px, 0)">
        <path
          d="M15.5987 6.2911L3.45577 0.110898C2.83667 -0.204202 2.06287 0.189698 2.06287 0.819798V13.1802C2.06287 13.8103 2.83667 14.2042 3.45577 13.8891L15.5987 7.7089C16.2178 7.3938 16.2178 6.6061 15.5987 6.2911Z"
        />
      </svg>
    </media-play-button>
  </template>

  <template partial="SeekBackwardButton">
    <media-seek-backward-button
      seekoffset="{{backwardseekoffset}}"
      part="{{section ?? 'bottom'}} seek-backward button"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    >
      <svg viewBox="0 0 22 14" aria-hidden="true" slot="icon">
        <path
          d="M3.65 2.07888L0.0864 6.7279C-0.0288 6.87812 -0.0288 7.12188 0.0864 7.2721L3.65 11.9211C3.7792 12.0896 4 11.9703 4 11.7321V2.26787C4 2.02968 3.7792 1.9104 3.65 2.07888Z"
        />
        <text transform="translate(6 12)" style="font-size: 14px; font-family: 'ArialMT', 'Arial'">
          {{backwardseekoffset}}
        </text>
      </svg>
    </media-seek-backward-button>
  </template>

  <template partial="SeekForwardButton">
    <media-seek-forward-button
      seekoffset="{{forwardseekoffset}}"
      part="{{section ?? 'bottom'}} seek-forward button"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    >
      <svg viewBox="0 0 22 14" aria-hidden="true" slot="icon">
        <g>
          <text transform="translate(-1 12)" style="font-size: 14px; font-family: 'ArialMT', 'Arial'">
            {{forwardseekoffset}}
          </text>
          <path
            d="M18.35 11.9211L21.9136 7.2721C22.0288 7.12188 22.0288 6.87812 21.9136 6.7279L18.35 2.07888C18.2208 1.91041 18 2.02968 18 2.26787V11.7321C18 11.9703 18.2208 12.0896 18.35 11.9211Z"
          />
        </g>
      </svg>
    </media-seek-forward-button>
  </template>

  <template partial="MuteButton">
    <media-mute-button part="bottom mute button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <svg viewBox="0 0 18 14" slot="icon" class="mute-icon" aria-hidden="true">
        <g class="unmuted">
          <path
            d="M6.76786 1.21233L3.98606 3.98924H1.19937C0.593146 3.98924 0.101743 4.51375 0.101743 5.1607V6.96412L0 6.99998L0.101743 7.03583V8.83926C0.101743 9.48633 0.593146 10.0108 1.19937 10.0108H3.98606L6.76773 12.7877C7.23561 13.2547 8 12.9007 8 12.2171V1.78301C8 1.09925 7.23574 0.745258 6.76786 1.21233Z"
          />
          <path
            class="volume-low"
            d="M10 3.54781C10.7452 4.55141 11.1393 5.74511 11.1393 6.99991C11.1393 8.25471 10.7453 9.44791 10 10.4515L10.7988 11.0496C11.6734 9.87201 12.1356 8.47161 12.1356 6.99991C12.1356 5.52821 11.6735 4.12731 10.7988 2.94971L10 3.54781Z"
          />
          <path
            class="volume-medium"
            d="M12.3778 2.40086C13.2709 3.76756 13.7428 5.35806 13.7428 7.00026C13.7428 8.64246 13.2709 10.233 12.3778 11.5992L13.2106 12.1484C14.2107 10.6185 14.739 8.83796 14.739 7.00016C14.739 5.16236 14.2107 3.38236 13.2106 1.85156L12.3778 2.40086Z"
          />
          <path
            class="volume-high"
            d="M15.5981 0.75L14.7478 1.2719C15.7937 2.9919 16.3468 4.9723 16.3468 7C16.3468 9.0277 15.7937 11.0082 14.7478 12.7281L15.5981 13.25C16.7398 11.3722 17.343 9.211 17.343 7C17.343 4.789 16.7398 2.6268 15.5981 0.75Z"
          />
        </g>
        <g class="muted">
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M4.39976 4.98924H1.19937C1.19429 4.98924 1.17777 4.98961 1.15296 5.01609C1.1271 5.04369 1.10174 5.09245 1.10174 5.1607V8.83926C1.10174 8.90761 1.12714 8.95641 1.15299 8.984C1.17779 9.01047 1.1943 9.01084 1.19937 9.01084H4.39977L7 11.6066V2.39357L4.39976 4.98924ZM7.47434 1.92006C7.4743 1.9201 7.47439 1.92002 7.47434 1.92006V1.92006ZM6.76773 12.7877L3.98606 10.0108H1.19937C0.593146 10.0108 0.101743 9.48633 0.101743 8.83926V7.03583L0 6.99998L0.101743 6.96412V5.1607C0.101743 4.51375 0.593146 3.98924 1.19937 3.98924H3.98606L6.76786 1.21233C7.23574 0.745258 8 1.09925 8 1.78301V12.2171C8 12.9007 7.23561 13.2547 6.76773 12.7877Z"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M15.2677 9.30323C15.463 9.49849 15.7796 9.49849 15.9749 9.30323C16.1701 9.10796 16.1701 8.79138 15.9749 8.59612L14.2071 6.82841L15.9749 5.06066C16.1702 4.8654 16.1702 4.54882 15.9749 4.35355C15.7796 4.15829 15.4631 4.15829 15.2678 4.35355L13.5 6.1213L11.7322 4.35348C11.537 4.15822 11.2204 4.15822 11.0251 4.35348C10.8298 4.54874 10.8298 4.86532 11.0251 5.06058L12.7929 6.82841L11.0251 8.59619C10.8299 8.79146 10.8299 9.10804 11.0251 9.3033C11.2204 9.49856 11.537 9.49856 11.7323 9.3033L13.5 7.53552L15.2677 9.30323Z"
          />
        </g>
      </svg>
    </media-mute-button>
  </template>

  <template partial="PipButton">
    <media-pip-button part="bottom pip button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <svg viewBox="0 0 18 14" aria-hidden="true" slot="icon">
        <path
          d="M15.9891 0H2.011C0.9004 0 0 0.9003 0 2.0109V11.989C0 13.0996 0.9004 14 2.011 14H15.9891C17.0997 14 18 13.0997 18 11.9891V2.0109C18 0.9003 17.0997 0 15.9891 0ZM17 11.9891C17 12.5465 16.5465 13 15.9891 13H2.011C1.4536 13 1.0001 12.5465 1.0001 11.9891V2.0109C1.0001 1.4535 1.4536 0.9999 2.011 0.9999H15.9891C16.5465 0.9999 17 1.4535 17 2.0109V11.9891Z"
        />
        <path
          d="M15.356 5.67822H8.19523C8.03253 5.67822 7.90063 5.81012 7.90063 5.97282V11.3836C7.90063 11.5463 8.03253 11.6782 8.19523 11.6782H15.356C15.5187 11.6782 15.6506 11.5463 15.6506 11.3836V5.97282C15.6506 5.81012 15.5187 5.67822 15.356 5.67822Z"
        />
      </svg>
    </media-pip-button>
  </template>

  <template partial="CaptionsMenu">
    <media-captions-menu-button part="bottom captions button">
      <svg aria-hidden="true" viewBox="0 0 18 14" slot="on">
        <path
          d="M15.989 0H2.011C0.9004 0 0 0.9003 0 2.0109V11.9891C0 13.0997 0.9004 14 2.011 14H15.989C17.0997 14 18 13.0997 18 11.9891V2.0109C18 0.9003 17.0997 0 15.989 0ZM4.2292 8.7639C4.5954 9.1902 5.0935 9.4031 5.7233 9.4031C6.1852 9.4031 6.5544 9.301 6.8302 9.0969C7.1061 8.8933 7.2863 8.614 7.3702 8.26H8.4322C8.3062 8.884 8.0093 9.3733 7.5411 9.7273C7.0733 10.0813 6.4703 10.2581 5.732 10.2581C5.108 10.2581 4.5699 10.1219 4.1168 9.8489C3.6637 9.5759 3.3141 9.1946 3.0685 8.7058C2.8224 8.2165 2.6994 7.6511 2.6994 7.009C2.6994 6.3611 2.8224 5.7927 3.0685 5.3034C3.3141 4.8146 3.6637 4.4323 4.1168 4.1559C4.5699 3.88 5.108 3.7418 5.732 3.7418C6.4703 3.7418 7.0733 3.922 7.5411 4.2818C8.0094 4.6422 8.3062 5.1461 8.4322 5.794H7.3702C7.2862 5.4283 7.106 5.1368 6.8302 4.921C6.5544 4.7052 6.1852 4.5968 5.7233 4.5968C5.0934 4.5968 4.5954 4.8116 4.2292 5.2404C3.8635 5.6696 3.6804 6.259 3.6804 7.009C3.6804 7.7531 3.8635 8.3381 4.2292 8.7639ZM11.0974 8.7639C11.4636 9.1902 11.9617 9.4031 12.5915 9.4031C13.0534 9.4031 13.4226 9.301 13.6984 9.0969C13.9743 8.8933 14.1545 8.614 14.2384 8.26H15.3004C15.1744 8.884 14.8775 9.3733 14.4093 9.7273C13.9415 10.0813 13.3385 10.2581 12.6002 10.2581C11.9762 10.2581 11.4381 10.1219 10.985 9.8489C10.5319 9.5759 10.1823 9.1946 9.9367 8.7058C9.6906 8.2165 9.5676 7.6511 9.5676 7.009C9.5676 6.3611 9.6906 5.7927 9.9367 5.3034C10.1823 4.8146 10.5319 4.4323 10.985 4.1559C11.4381 3.88 11.9762 3.7418 12.6002 3.7418C13.3385 3.7418 13.9415 3.922 14.4093 4.2818C14.8776 4.6422 15.1744 5.1461 15.3004 5.794H14.2384C14.1544 5.4283 13.9742 5.1368 13.6984 4.921C13.4226 4.7052 13.0534 4.5968 12.5915 4.5968C11.9616 4.5968 11.4636 4.8116 11.0974 5.2404C10.7317 5.6696 10.5486 6.259 10.5486 7.009C10.5486 7.7531 10.7317 8.3381 11.0974 8.7639Z"
        />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 18 14" slot="off">
        <path
          d="M5.73219 10.258C5.10819 10.258 4.57009 10.1218 4.11699 9.8488C3.66389 9.5758 3.31429 9.1945 3.06869 8.7057C2.82259 8.2164 2.69958 7.651 2.69958 7.0089C2.69958 6.361 2.82259 5.7926 3.06869 5.3033C3.31429 4.8145 3.66389 4.4322 4.11699 4.1558C4.57009 3.8799 5.10819 3.7417 5.73219 3.7417C6.47049 3.7417 7.07348 3.9219 7.54128 4.2817C8.00958 4.6421 8.30638 5.146 8.43238 5.7939H7.37039C7.28639 5.4282 7.10618 5.1367 6.83039 4.9209C6.55459 4.7051 6.18538 4.5967 5.72348 4.5967C5.09358 4.5967 4.59559 4.8115 4.22939 5.2403C3.86369 5.6695 3.68058 6.2589 3.68058 7.0089C3.68058 7.753 3.86369 8.338 4.22939 8.7638C4.59559 9.1901 5.09368 9.403 5.72348 9.403C6.18538 9.403 6.55459 9.3009 6.83039 9.0968C7.10629 8.8932 7.28649 8.6139 7.37039 8.2599H8.43238C8.30638 8.8839 8.00948 9.3732 7.54128 9.7272C7.07348 10.0812 6.47049 10.258 5.73219 10.258Z"
        />
        <path
          d="M12.6003 10.258C11.9763 10.258 11.4382 10.1218 10.9851 9.8488C10.532 9.5758 10.1824 9.1945 9.93685 8.7057C9.69075 8.2164 9.56775 7.651 9.56775 7.0089C9.56775 6.361 9.69075 5.7926 9.93685 5.3033C10.1824 4.8145 10.532 4.4322 10.9851 4.1558C11.4382 3.8799 11.9763 3.7417 12.6003 3.7417C13.3386 3.7417 13.9416 3.9219 14.4094 4.2817C14.8777 4.6421 15.1745 5.146 15.3005 5.7939H14.2385C14.1545 5.4282 13.9743 5.1367 13.6985 4.9209C13.4227 4.7051 13.0535 4.5967 12.5916 4.5967C11.9617 4.5967 11.4637 4.8115 11.0975 5.2403C10.7318 5.6695 10.5487 6.2589 10.5487 7.0089C10.5487 7.753 10.7318 8.338 11.0975 8.7638C11.4637 9.1901 11.9618 9.403 12.5916 9.403C13.0535 9.403 13.4227 9.3009 13.6985 9.0968C13.9744 8.8932 14.1546 8.6139 14.2385 8.2599H15.3005C15.1745 8.8839 14.8776 9.3732 14.4094 9.7272C13.9416 10.0812 13.3386 10.258 12.6003 10.258Z"
        />
        <path
          d="M15.9891 1C16.5465 1 17 1.4535 17 2.011V11.9891C17 12.5465 16.5465 13 15.9891 13H2.0109C1.4535 13 1 12.5465 1 11.9891V2.0109C1 1.4535 1.4535 0.9999 2.0109 0.9999L15.9891 1ZM15.9891 0H2.0109C0.9003 0 0 0.9003 0 2.0109V11.9891C0 13.0997 0.9003 14 2.0109 14H15.9891C17.0997 14 18 13.0997 18 11.9891V2.0109C18 0.9003 17.0997 0 15.9891 0Z"
        />
      </svg>
    </media-captions-menu-button>
    <media-captions-menu
      hidden
      anchor="auto"
      part="bottom captions menu"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
      exportparts="menu-item"
    >
      <div slot="checked-indicator">
        <style>
          .indicator {
            position: relative;
            top: 1px;
            width: 0.9em;
            height: auto;
            fill: var(--_accent-color);
            margin-right: 5px;
          }

          [aria-checked='false'] .indicator {
            display: none;
          }
        </style>
        <svg viewBox="0 0 14 18" class="indicator">
          <path
            d="M12.252 3.48c-.115.033-.301.161-.425.291-.059.063-1.407 1.815-2.995 3.894s-2.897 3.79-2.908 3.802c-.013.014-.661-.616-1.672-1.624-.908-.905-1.702-1.681-1.765-1.723-.401-.27-.783-.211-1.176.183a1.285 1.285 0 0 0-.261.342.582.582 0 0 0-.082.35c0 .165.01.205.08.35.075.153.213.296 2.182 2.271 1.156 1.159 2.17 2.159 2.253 2.222.189.143.338.196.539.194.203-.003.412-.104.618-.299.205-.193 6.7-8.693 6.804-8.903a.716.716 0 0 0 .085-.345c.01-.179.005-.203-.062-.339-.124-.252-.45-.531-.746-.639a.784.784 0 0 0-.469-.027"
            fill-rule="evenodd"
          />
        </svg></div
    ></media-captions-menu>
  </template>

  <template partial="AirplayButton">
    <media-airplay-button part="bottom airplay button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <svg viewBox="0 0 18 14" aria-hidden="true" slot="icon">
        <path
          d="M16.1383 0H1.8618C0.8335 0 0 0.8335 0 1.8617V10.1382C0 11.1664 0.8335 12 1.8618 12H3.076C3.1204 11.9433 3.1503 11.8785 3.2012 11.826L4.004 11H1.8618C1.3866 11 1 10.6134 1 10.1382V1.8617C1 1.3865 1.3866 0.9999 1.8618 0.9999H16.1383C16.6135 0.9999 17.0001 1.3865 17.0001 1.8617V10.1382C17.0001 10.6134 16.6135 11 16.1383 11H13.9961L14.7989 11.826C14.8499 11.8785 14.8798 11.9432 14.9241 12H16.1383C17.1665 12 18.0001 11.1664 18.0001 10.1382V1.8617C18 0.8335 17.1665 0 16.1383 0Z"
        />
        <path
          d="M9.55061 8.21903C9.39981 8.06383 9.20001 7.98633 9.00011 7.98633C8.80021 7.98633 8.60031 8.06383 8.44951 8.21903L4.09771 12.697C3.62471 13.1838 3.96961 13.9998 4.64831 13.9998H13.3518C14.0304 13.9998 14.3754 13.1838 13.9023 12.697L9.55061 8.21903Z"
        />
      </svg>
    </media-airplay-button>
  </template>

  <template partial="FullscreenButton">
    <media-fullscreen-button part="bottom fullscreen button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <svg viewBox="0 0 18 14" aria-hidden="true" slot="enter">
        <path
          d="M1.00745 4.39539L1.01445 1.98789C1.01605 1.43049 1.47085 0.978289 2.02835 0.979989L6.39375 0.992589L6.39665 -0.007411L2.03125 -0.020011C0.920646 -0.023211 0.0176463 0.874489 0.0144463 1.98509L0.00744629 4.39539H1.00745Z"
        />
        <path
          d="M17.0144 2.03431L17.0076 4.39541H18.0076L18.0144 2.03721C18.0176 0.926712 17.1199 0.0237125 16.0093 0.0205125L11.6439 0.0078125L11.641 1.00781L16.0064 1.02041C16.5638 1.02201 17.016 1.47681 17.0144 2.03431Z"
        />
        <path
          d="M16.9925 9.60498L16.9855 12.0124C16.9839 12.5698 16.5291 13.022 15.9717 13.0204L11.6063 13.0078L11.6034 14.0078L15.9688 14.0204C17.0794 14.0236 17.9823 13.1259 17.9855 12.0153L17.9925 9.60498H16.9925Z"
        />
        <path
          d="M0.985626 11.9661L0.992426 9.60498H-0.0074737L-0.0142737 11.9632C-0.0174737 13.0738 0.880226 13.9767 1.99083 13.98L6.35623 13.9926L6.35913 12.9926L1.99373 12.98C1.43633 12.9784 0.983926 12.5236 0.985626 11.9661Z"
        />
      </svg>
      <svg viewBox="0 0 18 14" aria-hidden="true" slot="exit">
        <path
          d="M5.39655 -0.0200195L5.38955 2.38748C5.38795 2.94488 4.93315 3.39708 4.37565 3.39538L0.0103463 3.38278L0.00744629 4.38278L4.37285 4.39538C5.48345 4.39858 6.38635 3.50088 6.38965 2.39028L6.39665 -0.0200195H5.39655Z"
        />
        <path
          d="M12.6411 2.36891L12.6479 0.0078125H11.6479L11.6411 2.36601C11.6379 3.47651 12.5356 4.37951 13.6462 4.38271L18.0116 4.39531L18.0145 3.39531L13.6491 3.38271C13.0917 3.38111 12.6395 2.92641 12.6411 2.36891Z"
        />
        <path
          d="M12.6034 14.0204L12.6104 11.613C12.612 11.0556 13.0668 10.6034 13.6242 10.605L17.9896 10.6176L17.9925 9.61759L13.6271 9.60499C12.5165 9.60179 11.6136 10.4995 11.6104 11.6101L11.6034 14.0204H12.6034Z"
        />
        <path
          d="M5.359 11.6315L5.3522 13.9926H6.3522L6.359 11.6344C6.3622 10.5238 5.4645 9.62088 4.3539 9.61758L-0.0115043 9.60498L-0.0144043 10.605L4.351 10.6176C4.9084 10.6192 5.3607 11.074 5.359 11.6315Z"
        />
      </svg>
    </media-fullscreen-button>
  </template>

  <template partial="CastButton">
    <media-cast-button part="bottom cast button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <svg viewBox="0 0 18 14" aria-hidden="true" slot="enter">
        <path
          d="M16.0072 0H2.0291C0.9185 0 0.0181 0.9003 0.0181 2.011V5.5009C0.357 5.5016 0.6895 5.5275 1.0181 5.5669V2.011C1.0181 1.4536 1.4716 1 2.029 1H16.0072C16.5646 1 17.0181 1.4536 17.0181 2.011V11.9891C17.0181 12.5465 16.5646 13 16.0072 13H8.4358C8.4746 13.3286 8.4999 13.6611 8.4999 13.9999H16.0071C17.1177 13.9999 18.018 13.0996 18.018 11.989V2.011C18.0181 0.9003 17.1178 0 16.0072 0ZM0 6.4999V7.4999C3.584 7.4999 6.5 10.4159 6.5 13.9999H7.5C7.5 9.8642 4.1357 6.4999 0 6.4999ZM0 8.7499V9.7499C2.3433 9.7499 4.25 11.6566 4.25 13.9999H5.25C5.25 11.1049 2.895 8.7499 0 8.7499ZM0.0181 11V14H3.0181C3.0181 12.3431 1.675 11 0.0181 11Z"
        />
      </svg>
      <svg viewBox="0 0 18 14" aria-hidden="true" slot="exit">
        <path
          d="M15.9891 0H2.01103C0.900434 0 3.35947e-05 0.9003 3.35947e-05 2.011V5.5009C0.338934 5.5016 0.671434 5.5275 1.00003 5.5669V2.011C1.00003 1.4536 1.45353 1 2.01093 1H15.9891C16.5465 1 17 1.4536 17 2.011V11.9891C17 12.5465 16.5465 13 15.9891 13H8.41773C8.45653 13.3286 8.48183 13.6611 8.48183 13.9999H15.989C17.0996 13.9999 17.9999 13.0996 17.9999 11.989V2.011C18 0.9003 17.0997 0 15.9891 0ZM-0.0180664 6.4999V7.4999C3.56593 7.4999 6.48193 10.4159 6.48193 13.9999H7.48193C7.48193 9.8642 4.11763 6.4999 -0.0180664 6.4999ZM-0.0180664 8.7499V9.7499C2.32523 9.7499 4.23193 11.6566 4.23193 13.9999H5.23193C5.23193 11.1049 2.87693 8.7499 -0.0180664 8.7499ZM3.35947e-05 11V14H3.00003C3.00003 12.3431 1.65693 11 3.35947e-05 11Z"
        />
        <path d="M2.15002 5.634C5.18352 6.4207 7.57252 8.8151 8.35282 11.8499H15.8501V2.1499H2.15002V5.634Z" />
      </svg>
    </media-cast-button>
  </template>

  <template partial="LiveButton">
    <media-live-button part="{{section ?? 'top'}} live button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <span slot="text">Live</span>
    </media-live-button>
  </template>

  <template partial="PlaybackRateMenu">
    <media-playback-rate-menu-button part="bottom playback-rate button"></media-playback-rate-menu-button>
    <media-playback-rate-menu
      hidden
      anchor="auto"
      rates="{{playbackrates}}"
      exportparts="menu-item"
      part="bottom playback-rate menu"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    ></media-playback-rate-menu>
  </template>

  <template partial="VolumeRange">
    <media-volume-range
      part="bottom volume range"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    ></media-volume-range>
  </template>

  <template partial="TimeDisplay">
    <media-time-display
      remaining="{{defaultshowremainingtime}}"
      showduration="{{!hideduration}}"
      part="bottom time display"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    ></media-time-display>
  </template>

  <template partial="TimeRange">
    <media-time-range part="bottom time range" disabled="{{disabled}}" aria-disabled="{{disabled}}" exportparts="thumb">
      <media-preview-thumbnail slot="preview"></media-preview-thumbnail>
      <media-preview-chapter-display slot="preview"></media-preview-chapter-display>
      <media-preview-time-display slot="preview"></media-preview-time-display>
      <div slot="preview" part="arrow"></div>
    </media-time-range>
  </template>

  <template partial="AudioTrackMenu">
    <media-audio-track-menu-button part="bottom audio-track button">
      <svg aria-hidden="true" slot="icon" viewBox="0 0 18 16">
        <path d="M9 15A7 7 0 1 1 9 1a7 7 0 0 1 0 14Zm0 1A8 8 0 1 0 9 0a8 8 0 0 0 0 16Z" />
        <path
          d="M5.2 6.3a.5.5 0 0 1 .5.5v2.4a.5.5 0 1 1-1 0V6.8a.5.5 0 0 1 .5-.5Zm2.4-2.4a.5.5 0 0 1 .5.5v7.2a.5.5 0 0 1-1 0V4.4a.5.5 0 0 1 .5-.5ZM10 5.5a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm2.4-.8a.5.5 0 0 1 .5.5v5.6a.5.5 0 0 1-1 0V5.2a.5.5 0 0 1 .5-.5Z"
        />
      </svg>
    </media-audio-track-menu-button>
    <media-audio-track-menu
      hidden
      anchor="auto"
      part="bottom audio-track menu"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
      exportparts="menu-item"
    >
      <div slot="checked-indicator">
        <style>
          .indicator {
            position: relative;
            top: 1px;
            width: 0.9em;
            height: auto;
            fill: var(--_accent-color);
            margin-right: 5px;
          }

          [aria-checked='false'] .indicator {
            display: none;
          }
        </style>
        <svg viewBox="0 0 14 18" class="indicator">
          <path
            d="M12.252 3.48c-.115.033-.301.161-.425.291-.059.063-1.407 1.815-2.995 3.894s-2.897 3.79-2.908 3.802c-.013.014-.661-.616-1.672-1.624-.908-.905-1.702-1.681-1.765-1.723-.401-.27-.783-.211-1.176.183a1.285 1.285 0 0 0-.261.342.582.582 0 0 0-.082.35c0 .165.01.205.08.35.075.153.213.296 2.182 2.271 1.156 1.159 2.17 2.159 2.253 2.222.189.143.338.196.539.194.203-.003.412-.104.618-.299.205-.193 6.7-8.693 6.804-8.903a.716.716 0 0 0 .085-.345c.01-.179.005-.203-.062-.339-.124-.252-.45-.531-.746-.639a.784.784 0 0 0-.469-.027"
            fill-rule="evenodd"
          />
        </svg>
      </div>
    </media-audio-track-menu>
  </template>

  <template partial="RenditionMenu">
    <media-rendition-menu-button part="bottom rendition button">
      <svg aria-hidden="true" slot="icon" viewBox="0 0 18 14">
        <path
          d="M2.25 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM9 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm6.75 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
        />
      </svg>
    </media-rendition-menu-button>
    <media-rendition-menu
      hidden
      anchor="auto"
      part="bottom rendition menu"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    >
      <div slot="checked-indicator">
        <style>
          .indicator {
            position: relative;
            top: 1px;
            width: 0.9em;
            height: auto;
            fill: var(--_accent-color);
            margin-right: 5px;
          }

          [aria-checked='false'] .indicator {
            opacity: 0;
          }
        </style>
        <svg viewBox="0 0 14 18" class="indicator">
          <path
            d="M12.252 3.48c-.115.033-.301.161-.425.291-.059.063-1.407 1.815-2.995 3.894s-2.897 3.79-2.908 3.802c-.013.014-.661-.616-1.672-1.624-.908-.905-1.702-1.681-1.765-1.723-.401-.27-.783-.211-1.176.183a1.285 1.285 0 0 0-.261.342.582.582 0 0 0-.082.35c0 .165.01.205.08.35.075.153.213.296 2.182 2.271 1.156 1.159 2.17 2.159 2.253 2.222.189.143.338.196.539.194.203-.003.412-.104.618-.299.205-.193 6.7-8.693 6.804-8.903a.716.716 0 0 0 .085-.345c.01-.179.005-.203-.062-.339-.124-.252-.45-.531-.746-.639a.784.784 0 0 0-.469-.027"
            fill-rule="evenodd"
          />
        </svg>
      </div>
    </media-rendition-menu>
  </template>

  <template partial="MuxBadge">
    <div part="mux-badge">
      <a href="https://www.mux.com/player" target="_blank">
        <span class="mux-badge-text">Powered by</span>
        <div class="mux-badge-logo">
          <svg
            viewBox="0 0 1600 500"
            style="fill-rule: evenodd; clip-rule: evenodd; stroke-linejoin: round; stroke-miterlimit: 2"
          >
            <g>
              <path
                d="M994.287,93.486c-17.121,-0 -31,-13.879 -31,-31c0,-17.121 13.879,-31 31,-31c17.121,-0 31,13.879 31,31c0,17.121 -13.879,31 -31,31m0,-93.486c-34.509,-0 -62.484,27.976 -62.484,62.486l0,187.511c0,68.943 -56.09,125.033 -125.032,125.033c-68.942,-0 -125.03,-56.09 -125.03,-125.033l0,-187.511c0,-34.51 -27.976,-62.486 -62.485,-62.486c-34.509,-0 -62.484,27.976 -62.484,62.486l0,187.511c0,137.853 112.149,250.003 249.999,250.003c137.851,-0 250.001,-112.15 250.001,-250.003l0,-187.511c0,-34.51 -27.976,-62.486 -62.485,-62.486"
                style="fill-rule: nonzero"
              ></path>
              <path
                d="M1537.51,468.511c-17.121,-0 -31,-13.879 -31,-31c0,-17.121 13.879,-31 31,-31c17.121,-0 31,13.879 31,31c0,17.121 -13.879,31 -31,31m-275.883,-218.509l-143.33,143.329c-24.402,24.402 -24.402,63.966 0,88.368c24.402,24.402 63.967,24.402 88.369,-0l143.33,-143.329l143.328,143.329c24.402,24.4 63.967,24.402 88.369,-0c24.403,-24.402 24.403,-63.966 0.001,-88.368l-143.33,-143.329l0.001,-0.004l143.329,-143.329c24.402,-24.402 24.402,-63.965 0,-88.367c-24.402,-24.402 -63.967,-24.402 -88.369,-0l-143.329,143.328l-143.329,-143.328c-24.402,-24.401 -63.967,-24.402 -88.369,-0c-24.402,24.402 -24.402,63.965 0,88.367l143.329,143.329l0,0.004Z"
                style="fill-rule: nonzero"
              ></path>
              <path
                d="M437.511,468.521c-17.121,-0 -31,-13.879 -31,-31c0,-17.121 13.879,-31 31,-31c17.121,-0 31,13.879 31,31c0,17.121 -13.879,31 -31,31m23.915,-463.762c-23.348,-9.672 -50.226,-4.327 -68.096,13.544l-143.331,143.329l-143.33,-143.329c-17.871,-17.871 -44.747,-23.216 -68.096,-13.544c-23.349,9.671 -38.574,32.455 -38.574,57.729l0,375.026c0,34.51 27.977,62.486 62.487,62.486c34.51,-0 62.486,-27.976 62.486,-62.486l0,-224.173l80.843,80.844c24.404,24.402 63.965,24.402 88.369,-0l80.843,-80.844l0,224.173c0,34.51 27.976,62.486 62.486,62.486c34.51,-0 62.486,-27.976 62.486,-62.486l0,-375.026c0,-25.274 -15.224,-48.058 -38.573,-57.729"
                style="fill-rule: nonzero"
              ></path>
            </g>
          </svg>
        </div>
      </a>
    </div>
  </template>

  <media-controller
    part="controller"
    defaultstreamtype="{{defaultstreamtype ?? 'on-demand'}}"
    breakpoints="sm:470"
    gesturesdisabled="{{disabled}}"
    hotkeys="{{hotkeys}}"
    nohotkeys="{{nohotkeys}}"
    novolumepref="{{novolumepref}}"
    audio="{{audio}}"
    noautoseektolive="{{noautoseektolive}}"
    defaultsubtitles="{{defaultsubtitles}}"
    defaultduration="{{defaultduration ?? false}}"
    keyboardforwardseekoffset="{{forwardseekoffset}}"
    keyboardbackwardseekoffset="{{backwardseekoffset}}"
    exportparts="layer, media-layer, poster-layer, vertical-layer, centered-layer, gesture-layer"
    style="--_pre-playback-place:{{preplaybackplace ?? 'center'}}"
  >
    <slot name="media" slot="media"></slot>
    <slot name="poster" slot="poster"></slot>

    <media-loading-indicator slot="centered-chrome" noautohide></media-loading-indicator>

    <template if="!audio">
      <media-error-dialog slot="dialog" noautohide></media-error-dialog>
      <!-- Pre-playback UI -->
      <!-- same for both on-demand and live -->
      <div slot="centered-chrome" class="center-controls pre-playback">
        <template if="!breakpointsm">{{>PlayButton section="center"}}</template>
        <template if="breakpointsm">{{>PrePlayButton section="center"}}</template>
      </div>

      <!-- Mux Badge -->
      <template if="proudlydisplaymuxbadge"> {{>MuxBadge}} </template>

      <!-- Autoplay centered unmute button -->
      <!--
        todo: figure out how show this with available state variables
        needs to show when:
        - autoplay is enabled
        - playback has been successful
        - audio is muted
        - in place / instead of the pre-plaback play button
        - not to show again after user has interacted with this button
          - OR user has interacted with the mute button in the control bar
      -->
      <!--
        There should be a >MuteButton to the left of the "Unmute" text, but a templating bug
        makes it appear even if commented out in the markup, add it back when code is un-commented
      -->
      <!-- <div slot="centered-chrome" class="autoplay-unmute">
        <div role="button" class="autoplay-unmute-btn">Unmute</div>
      </div> -->

      <template if="streamtype == 'on-demand'">
        <template if="breakpointsm">
          <media-control-bar part="control-bar top" slot="top-chrome">{{>TitleDisplay}} </media-control-bar>
        </template>
        {{>TimeRange}}
        <media-control-bar part="control-bar bottom">
          {{>PlayButton}} {{>SeekBackwardButton}} {{>SeekForwardButton}} {{>TimeDisplay}} {{>MuteButton}}
          {{>VolumeRange}}
          <div class="spacer"></div>
          {{>RenditionMenu}} {{>PlaybackRateMenu}} {{>AudioTrackMenu}} {{>CaptionsMenu}} {{>AirplayButton}}
          {{>CastButton}} {{>PipButton}} {{>FullscreenButton}}
        </media-control-bar>
      </template>

      <template if="streamtype == 'live'">
        <media-control-bar part="control-bar top" slot="top-chrome">
          {{>LiveButton}}
          <template if="breakpointsm"> {{>TitleDisplay}} </template>
        </media-control-bar>
        <template if="targetlivewindow > 0">{{>TimeRange}}</template>
        <media-control-bar part="control-bar bottom">
          {{>PlayButton}}
          <template if="targetlivewindow > 0">{{>SeekBackwardButton}} {{>SeekForwardButton}}</template>
          {{>MuteButton}} {{>VolumeRange}}
          <div class="spacer"></div>
          {{>RenditionMenu}} {{>AudioTrackMenu}} {{>CaptionsMenu}} {{>AirplayButton}} {{>CastButton}} {{>PipButton}}
          {{>FullscreenButton}}
        </media-control-bar>
      </template>
    </template>

    <template if="audio">
      <template if="streamtype == 'on-demand'">
        <template if="title">
          <media-control-bar part="control-bar top">{{>TitleDisplay}}</media-control-bar>
        </template>
        <media-control-bar part="control-bar bottom">
          {{>PlayButton}}
          <template if="breakpointsm"> {{>SeekBackwardButton}} {{>SeekForwardButton}} </template>
          {{>MuteButton}}
          <template if="breakpointsm">{{>VolumeRange}}</template>
          {{>TimeDisplay}} {{>TimeRange}}
          <template if="breakpointsm">{{>PlaybackRateMenu}}</template>
          {{>AirplayButton}} {{>CastButton}}
        </media-control-bar>
      </template>

      <template if="streamtype == 'live'">
        <template if="title">
          <media-control-bar part="control-bar top">{{>TitleDisplay}}</media-control-bar>
        </template>
        <media-control-bar part="control-bar bottom">
          {{>PlayButton}} {{>LiveButton section="bottom"}} {{>MuteButton}}
          <template if="breakpointsm">
            {{>VolumeRange}}
            <template if="targetlivewindow > 0"> {{>SeekBackwardButton}} {{>SeekForwardButton}} </template>
          </template>
          <template if="targetlivewindow > 0"> {{>TimeDisplay}} {{>TimeRange}} </template>
          <template if="!targetlivewindow"><div class="spacer"></div></template>
          {{>AirplayButton}} {{>CastButton}}
        </media-control-bar>
      </template>
    </template>

    <slot></slot>
  </media-controller>
</template>
`,p6=pu.createElement("template");"innerHTML"in p6&&(p6.innerHTML=p5);var p7,p8,p9=class extends jP{};p9.template=null==(p8=null==(p7=p6.content)?void 0:p7.children)?void 0:p8[0],pt.customElements.get("media-theme-gerwig")||pt.customElements.define("media-theme-gerwig",p9);var qa={SRC:"src",POSTER:"poster"},qb={STYLE:"style",DEFAULT_HIDDEN_CAPTIONS:"default-hidden-captions",PRIMARY_COLOR:"primary-color",SECONDARY_COLOR:"secondary-color",ACCENT_COLOR:"accent-color",FORWARD_SEEK_OFFSET:"forward-seek-offset",BACKWARD_SEEK_OFFSET:"backward-seek-offset",PLAYBACK_TOKEN:"playback-token",THUMBNAIL_TOKEN:"thumbnail-token",STORYBOARD_TOKEN:"storyboard-token",FULLSCREEN_ELEMENT:"fullscreen-element",DRM_TOKEN:"drm-token",STORYBOARD_SRC:"storyboard-src",THUMBNAIL_TIME:"thumbnail-time",AUDIO:"audio",NOHOTKEYS:"nohotkeys",HOTKEYS:"hotkeys",PLAYBACK_RATES:"playbackrates",DEFAULT_SHOW_REMAINING_TIME:"default-show-remaining-time",DEFAULT_DURATION:"default-duration",TITLE:"title",VIDEO_TITLE:"video-title",PLACEHOLDER:"placeholder",THEME:"theme",DEFAULT_STREAM_TYPE:"default-stream-type",TARGET_LIVE_WINDOW:"target-live-window",EXTRA_SOURCE_PARAMS:"extra-source-params",NO_VOLUME_PREF:"no-volume-pref",NO_MUTED_PREF:"no-muted-pref",CAST_RECEIVER:"cast-receiver",NO_TOOLTIPS:"no-tooltips",PROUDLY_DISPLAY_MUX_BADGE:"proudly-display-mux-badge",DISABLE_PSEUDO_ENDED:"disable-pseudo-ended"},qc=["audio","backwardseekoffset","defaultduration","defaultshowremainingtime","defaultsubtitles","noautoseektolive","disabled","exportparts","forwardseekoffset","hideduration","hotkeys","nohotkeys","playbackrates","defaultstreamtype","streamtype","style","targetlivewindow","template","title","videotitle","novolumepref","nomutedpref","proudlydisplaymuxbadge"],qd=h3.formatErrorMessage;function qe(a){let b=a.videoTitle?{video_title:a.videoTitle}:{};return a.getAttributeNames().filter(a=>a.startsWith("metadata-")).reduce((b,c)=>{let d=a.getAttribute(c);return null!==d&&(b[c.replace(/^metadata-/,"").replace(/-/g,"_")]=d),b},b)}h3.formatErrorMessage=a=>{var b,c,d;if(a instanceof b6){let e=((a,b=!1)=>({title:((a,b=!1)=>{var c,d;if(a.muxCode){let e=p3(null!=(c=a.errorCategory)?c:"video"),f=b5(null!=(d=a.errorCategory)?d:b4);if(2000002===a.muxCode)return ct("Your device appears to be offline",b);if(2000003===a.muxCode)return ct("Reconnecting...",b);if(2403210===a.muxCode)return ct("{category} URL has expired",b).format({category:e});if([2403232,2403222,2403221,2412202].includes(a.muxCode))return ct("{category} URL is formatted incorrectly",b).format({category:e});if(2403201===a.muxCode)return ct("Invalid {categoryName} URL",b).format({categoryName:f});if(2404e3===a.muxCode)return ct("{category} does not exist",b).format({category:e});if(2412e3===a.muxCode){let c="live"===a.streamType?"Live stream":"Video";return ct("{mediaType} is not currently available",b).format({mediaType:c})}}if(a.code){if(a.code===b6.MEDIA_ERR_NETWORK)return ct("Network Error",b);if(a.code===b6.MEDIA_ERR_DECODE)return ct("Media Error",b);if(a.code===b6.MEDIA_ERR_SRC_NOT_SUPPORTED)return ct("Source Not Supported",b)}return ct("Error",b)})(a,b).toString(),message:((a,b=!1)=>{var c,d;if(a.reload)return"";if(a.muxCode){let e=p3(null!=(c=a.errorCategory)?c:"video"),f=b5(null!=(d=a.errorCategory)?d:b4);return 2000002===a.muxCode?ct("Check your internet connection and try reloading this video.",b):2000003===a.muxCode?ct("Your connection was interrupted. Attempting to resume playback...",b):2403210===a.muxCode?ct("The video’s secured {tokenNamePrefix}-token has expired.",b).format({tokenNamePrefix:f}):2403232===a.muxCode?ct("The video’s playback ID does not match the one encoded in the {tokenNamePrefix}-token.",b).format({tokenNamePrefix:f}):2412202===a.muxCode?ct("{category} URL is formatted incorrectly",b).format({category:e}):[2403222,2403221].includes(a.muxCode)?ct("The {tokenNamePrefix}-token is formatted with incorrect information.",b).format({tokenNamePrefix:f}):[2403201,24e5].includes(a.muxCode)?ct("The video URL or {tokenNamePrefix}-token are formatted with incorrect or incomplete information.",b).format({tokenNamePrefix:f}):2404e3===a.muxCode?"":a.message}return a.code&&(a.code===b6.MEDIA_ERR_NETWORK||a.code===b6.MEDIA_ERR_DECODE||a.code===b6.MEDIA_ERR_SRC_NOT_SUPPORTED),a.message})(a,b).toString(),reload:!!a.reload}))(a,!1);return null!=e&&e.reload?`
      ${null!=e&&e.title?`<h3>${pv(e.title)}</h3>`:""}
      <p>Try again later or <a href="#" data-mux-reload style="color: #4a90e2;">click here to retry</a></p>
    `:`
      ${null!=e&&e.title?`<h3>${pv(e.title)}</h3>`:""}
      ${null!=e&&e.message||null!=e&&e.linkUrl?`<p>
        ${pv(null!=(b=null==e?void 0:e.message)?b:"")}
        ${null!=e&&e.linkUrl?`<a
              href="${pv(e.linkUrl)}"
              target="_blank"
              rel="external noopener"
              aria-label="${pv(null!=(c=e.linkText)?c:"")} ${ct("(opens in a new window)")}"
              >${pv(null!=(d=e.linkText)?d:e.linkUrl)}</a
            >`:""}
      </p>`:""}
    `}return qd(a)};var qf,qg,qh,qi,qj,qk,ql,qm,qn,qo,qp,qq,qr,qs,qt,qu,qv,qw,qx,qy,qz,qA,qB,qC,qD=Object.values(d9),qE=Object.values(qa),qF=Object.values(qb),qG="mux-player",qH={isDialogOpen:!1},qI={redundant_streams:!0},qJ=class extends pU{constructor(){super(),k0(this,qu),k0(this,qf),k0(this,qg,!1),k0(this,qh,{}),k0(this,qi,!0),k0(this,qj,new pI(this,"hotkeys")),k0(this,qk),k0(this,ql,()=>k2(this,qu,qy).call(this)),k0(this,qm,()=>k2(this,qu,qy).call(this)),k0(this,qn,()=>k2(this,qu,qy).call(this)),k0(this,qo,a=>{a.composedPath().find(a=>{var b;return null==(b=null==a?void 0:a.hasAttribute)?void 0:b.call(a,"data-mux-reload")})&&(a.preventDefault(),window.location.reload())}),k0(this,qp,a=>{var b;(null==(b=a.composedPath()[0])?void 0:b.localName)==="media-error-dialog"&&k2(this,qu,qx).call(this,{isDialogOpen:!1})}),k0(this,qq,a=>{var b;(null==(b=a.composedPath()[0])?void 0:b.localName)==="media-error-dialog"&&(pD(this,pu.activeElement)||a.preventDefault())}),k0(this,qr),k0(this,qs,{...qH}),k0(this,qt,a=>{var b;let c=null==(b=this.media)?void 0:b.error;if(!(c instanceof b6)){let{message:a,code:b}=null!=c?c:{};c=new b6(a,b)}if(!(null!=c&&c.fatal)){pK(c),c.data&&pK(`${c.name} data:`,c.data);return}let d=p4(c,!1);d.message&&pM(d),pL(c),c.data&&pL(`${c.name} data:`,c.data),k2(this,qu,qx).call(this,{isDialogOpen:!0})}),k1(this,qf,dj()),this.attachShadow({mode:"open"}),k2(this,qu,qw).call(this),this.isConnected&&k2(this,qu,qv).call(this)}static get NAME(){return qG}static get VERSION(){return pF}static get observedAttributes(){var a;return[...null!=(a=pU.observedAttributes)?a:[],...qE,...qD,...qF]}setAttribute(a,b){super.setAttribute(a,b),a.startsWith("metadata-")&&this.media&&(this.media.metadata=qe(this))}removeAttribute(a){super.removeAttribute(a),a.startsWith("metadata-")&&this.media&&(this.media.metadata=qe(this))}get mediaTheme(){var a;return null==(a=this.shadowRoot)?void 0:a.querySelector("media-theme")}get mediaController(){var a,b;return null==(b=null==(a=this.mediaTheme)?void 0:a.shadowRoot)?void 0:b.querySelector("media-controller")}connectedCallback(){k2(this,qu,qv).call(this);let a=this.media;a&&(a.metadata=qe(this))}disconnectedCallback(){var a,b,c,d,e,f,g,h,i,j;null==(a=k_(this,qk))||a.disconnect(),null==(b=this.media)||b.removeEventListener("streamtypechange",k_(this,ql)),null==(c=this.media)||c.removeEventListener("loadstart",k_(this,qm)),this.removeEventListener("error",k_(this,qt)),this.removeEventListener("click",k_(this,qo)),null==(d=this.mediaTheme)||d.removeEventListener("close",k_(this,qp)),null==(e=this.mediaTheme)||e.removeEventListener("focusin",k_(this,qq)),this.media&&(this.media.errorTranslator=void 0),null==(g=null==(f=this.media)?void 0:f.textTracks)||g.removeEventListener("addtrack",k_(this,qn)),null==(i=null==(h=this.media)?void 0:h.textTracks)||i.removeEventListener("removetrack",k_(this,qn)),null==(j=k_(this,qr))||j.call(this),k1(this,qr,void 0),k1(this,qg,!1)}attributeChangedCallback(a,b,c){var d;switch(k2(this,qu,qv).call(this),super.attributeChangedCallback(a,b,c),a){case qb.HOTKEYS:k_(this,qj).value=c;break;case qb.THUMBNAIL_TIME:null!=c&&this.tokens.thumbnail&&pK(ct("Use of thumbnail-time with thumbnail-token is currently unsupported. Ignore thumbnail-time.").toString());break;case qb.THUMBNAIL_TOKEN:if(c){let a=cs(c);if(a){let{aud:b}=a;"t"!==b&&pK(ct("The {tokenNamePrefix}-token has an incorrect aud value: {aud}. aud value should be {expectedAud}.").format({aud:b,expectedAud:"t",tokenNamePrefix:"thumbnail"}))}}break;case qb.STORYBOARD_TOKEN:if(c){let a=cs(c);if(a){let{aud:b}=a;"s"!==b&&pK(ct("The {tokenNamePrefix}-token has an incorrect aud value: {aud}. aud value should be {expectedAud}.").format({aud:b,expectedAud:"s",tokenNamePrefix:"storyboard"}))}}break;case qb.DRM_TOKEN:if(c){let a=cs(c);if(a){let{aud:b}=a;"d"!==b&&pK(ct("The {tokenNamePrefix}-token has an incorrect aud value: {aud}. aud value should be {expectedAud}.").format({aud:b,expectedAud:"d",tokenNamePrefix:"drm"}))}}break;case d9.PLAYBACK_ID:null!=c&&c.includes("?token")&&pL(ct("The specificed playback ID {playbackId} contains a token which must be provided via the playback-token attribute.").format({playbackId:c}));break;case d9.STREAM_TYPE:c&&![ca,b9,cb].includes(c)?["ll-live","live:dvr","ll-live:dvr"].includes(this.streamType)?this.targetLiveWindow=c.includes("dvr")?1/0:0:pM({file:"invalid-stream-type.md",message:ct("Invalid stream-type value supplied: `{streamType}`. Please provide stream-type as either: `on-demand` or `live`").format({streamType:this.streamType})}):c===ca?null==this.getAttribute(qb.TARGET_LIVE_WINDOW)&&(this.targetLiveWindow=0):this.targetLiveWindow=0/0;break;case qb.FULLSCREEN_ELEMENT:if(null!=c||c!==b){let a=pu.getElementById(c),b=null==a?void 0:a.querySelector("mux-player");this.mediaController&&a&&b&&(this.mediaController.fullscreenElement=a)}break;case d9.CAP_RENDITION_TO_PLAYER_SIZE:(null==c||c!==b)&&(this.capRenditionToPlayerSize=null!=c||void 0);break;case d9.MAX_RECONNECT_RETRIES:(null==c||c!==b)&&(this.maxReconnectRetries=Number(c))}[d9.PLAYBACK_ID,qa.SRC,qb.PLAYBACK_TOKEN].includes(a)&&b!==c&&k1(this,qs,{...k_(this,qs),...qH}),k2(this,qu,qy).call(this,{[null!=(d=pH[a])?d:px(a)]:c})}async requestFullscreen(a){var b;if(!(!this.mediaController||this.mediaController.hasAttribute(eN.MEDIA_IS_FULLSCREEN)))return null==(b=this.mediaController)||b.dispatchEvent(new pt.CustomEvent(eJ.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0})),new Promise((a,b)=>{var c;null==(c=this.mediaController)||c.addEventListener(eO.MEDIA_IS_FULLSCREEN,()=>a(),{once:!0})})}async exitFullscreen(){var a;if(!(!this.mediaController||!this.mediaController.hasAttribute(eN.MEDIA_IS_FULLSCREEN)))return null==(a=this.mediaController)||a.dispatchEvent(new pt.CustomEvent(eJ.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0})),new Promise((a,b)=>{var c;null==(c=this.mediaController)||c.addEventListener(eO.MEDIA_IS_FULLSCREEN,()=>a(),{once:!0})})}get preferCmcd(){var a;return null!=(a=this.getAttribute(d9.PREFER_CMCD))?a:void 0}set preferCmcd(a){a!==this.preferCmcd&&(a?ce.includes(a)?this.setAttribute(d9.PREFER_CMCD,a):pK(`Invalid value for preferCmcd. Must be one of ${ce.join()}`):this.removeAttribute(d9.PREFER_CMCD))}get hasPlayed(){var a,b;return null!=(b=null==(a=this.mediaController)?void 0:a.hasAttribute(eN.MEDIA_HAS_PLAYED))&&b}get inLiveWindow(){var a;return null==(a=this.mediaController)?void 0:a.hasAttribute(eN.MEDIA_TIME_IS_LIVE)}get _hls(){var a;return null==(a=this.media)?void 0:a._hls}get mux(){var a;return null==(a=this.media)?void 0:a.mux}get theme(){var a;return null!=(a=this.getAttribute(qb.THEME))?a:"gerwig"}set theme(a){this.setAttribute(qb.THEME,`${a}`)}get themeProps(){let a=this.mediaTheme;if(!a)return;let b={};for(let c of a.getAttributeNames()){if(qc.includes(c))continue;let d=a.getAttribute(c);b[px(c)]=""===d||d}return b}set themeProps(a){var b,c;k2(this,qu,qv).call(this);let d={...this.themeProps,...a};for(let e in d){if(qc.includes(e))continue;let d=null==a?void 0:a[e];"boolean"==typeof d||null==d?null==(b=this.mediaTheme)||b.toggleAttribute(pw(e),!!d):null==(c=this.mediaTheme)||c.setAttribute(pw(e),d)}}get playbackId(){var a;return null!=(a=this.getAttribute(d9.PLAYBACK_ID))?a:void 0}set playbackId(a){a?this.setAttribute(d9.PLAYBACK_ID,a):this.removeAttribute(d9.PLAYBACK_ID)}get src(){var a,b;return this.playbackId?null!=(a=qK(this,qa.SRC))?a:void 0:null!=(b=this.getAttribute(qa.SRC))?b:void 0}set src(a){a?this.setAttribute(qa.SRC,a):this.removeAttribute(qa.SRC)}get poster(){var a;let b=this.getAttribute(qa.POSTER);if(null!=b)return b;let{tokens:c}=this;return c.playback&&!c.thumbnail?void pK("Missing expected thumbnail token. No poster image will be shown"):this.playbackId&&!this.audio?((a,{token:b,customDomain:c=pE,thumbnailTime:d,programTime:e}={})=>{var f;let g=null==b?d:void 0,{aud:h}=null!=(f=cs(b))?f:{};if(!(b&&"t"!==h))return`https://image.${c}/${a}/thumbnail.webp${pz({token:b,time:g,program_time:e})}`})(this.playbackId,{customDomain:this.customDomain,thumbnailTime:null!=(a=this.thumbnailTime)?a:this.startTime,programTime:this.programStartTime,token:c.thumbnail}):void 0}set poster(a){a||""===a?this.setAttribute(qa.POSTER,a):this.removeAttribute(qa.POSTER)}get storyboardSrc(){var a;return null!=(a=this.getAttribute(qb.STORYBOARD_SRC))?a:void 0}set storyboardSrc(a){a?this.setAttribute(qb.STORYBOARD_SRC,a):this.removeAttribute(qb.STORYBOARD_SRC)}get storyboard(){let{tokens:a}=this;return this.storyboardSrc&&!a.storyboard?this.storyboardSrc:this.audio||!this.playbackId||!this.streamType||[ca,cb].includes(this.streamType)||a.playback&&!a.storyboard?void 0:((a,{token:b,customDomain:c=pE,programStartTime:d,programEndTime:e}={})=>{var f;let{aud:g}=null!=(f=cs(b))?f:{};if(!(b&&"s"!==g))return`https://image.${c}/${a}/storyboard.vtt${pz({token:b,format:"webp",program_start_time:d,program_end_time:e})}`})(this.playbackId,{customDomain:this.customDomain,token:a.storyboard,programStartTime:this.programStartTime,programEndTime:this.programEndTime})}get audio(){return this.hasAttribute(qb.AUDIO)}set audio(a){a?this.setAttribute(qb.AUDIO,""):this.removeAttribute(qb.AUDIO)}get hotkeys(){return k_(this,qj)}get nohotkeys(){return this.hasAttribute(qb.NOHOTKEYS)}set nohotkeys(a){a?this.setAttribute(qb.NOHOTKEYS,""):this.removeAttribute(qb.NOHOTKEYS)}get thumbnailTime(){return py(this.getAttribute(qb.THUMBNAIL_TIME))}set thumbnailTime(a){this.setAttribute(qb.THUMBNAIL_TIME,`${a}`)}get videoTitle(){var a,b;return null!=(b=null!=(a=this.getAttribute(qb.VIDEO_TITLE))?a:this.getAttribute(qb.TITLE))?b:""}set videoTitle(a){a!==this.videoTitle&&(a?this.setAttribute(qb.VIDEO_TITLE,a):this.removeAttribute(qb.VIDEO_TITLE))}get placeholder(){var a;return null!=(a=qK(this,qb.PLACEHOLDER))?a:""}set placeholder(a){this.setAttribute(qb.PLACEHOLDER,`${a}`)}get primaryColor(){var a,b;let c=this.getAttribute(qb.PRIMARY_COLOR);if(null!=c||this.mediaTheme&&(c=null==(b=null==(a=pt.getComputedStyle(this.mediaTheme))?void 0:a.getPropertyValue("--_primary-color"))?void 0:b.trim()))return c}set primaryColor(a){this.setAttribute(qb.PRIMARY_COLOR,`${a}`)}get secondaryColor(){var a,b;let c=this.getAttribute(qb.SECONDARY_COLOR);if(null!=c||this.mediaTheme&&(c=null==(b=null==(a=pt.getComputedStyle(this.mediaTheme))?void 0:a.getPropertyValue("--_secondary-color"))?void 0:b.trim()))return c}set secondaryColor(a){this.setAttribute(qb.SECONDARY_COLOR,`${a}`)}get accentColor(){var a,b;let c=this.getAttribute(qb.ACCENT_COLOR);if(null!=c||this.mediaTheme&&(c=null==(b=null==(a=pt.getComputedStyle(this.mediaTheme))?void 0:a.getPropertyValue("--_accent-color"))?void 0:b.trim()))return c}set accentColor(a){this.setAttribute(qb.ACCENT_COLOR,`${a}`)}get defaultShowRemainingTime(){return this.hasAttribute(qb.DEFAULT_SHOW_REMAINING_TIME)}set defaultShowRemainingTime(a){a?this.setAttribute(qb.DEFAULT_SHOW_REMAINING_TIME,""):this.removeAttribute(qb.DEFAULT_SHOW_REMAINING_TIME)}get playbackRates(){if(this.hasAttribute(qb.PLAYBACK_RATES))return this.getAttribute(qb.PLAYBACK_RATES).trim().split(/\s*,?\s+/).map(a=>Number(a)).filter(a=>!Number.isNaN(a)).sort((a,b)=>a-b)}set playbackRates(a){a?this.setAttribute(qb.PLAYBACK_RATES,a.join(" ")):this.removeAttribute(qb.PLAYBACK_RATES)}get forwardSeekOffset(){var a;return null!=(a=py(this.getAttribute(qb.FORWARD_SEEK_OFFSET)))?a:10}set forwardSeekOffset(a){this.setAttribute(qb.FORWARD_SEEK_OFFSET,`${a}`)}get backwardSeekOffset(){var a;return null!=(a=py(this.getAttribute(qb.BACKWARD_SEEK_OFFSET)))?a:10}set backwardSeekOffset(a){this.setAttribute(qb.BACKWARD_SEEK_OFFSET,`${a}`)}get defaultHiddenCaptions(){return this.hasAttribute(qb.DEFAULT_HIDDEN_CAPTIONS)}set defaultHiddenCaptions(a){a?this.setAttribute(qb.DEFAULT_HIDDEN_CAPTIONS,""):this.removeAttribute(qb.DEFAULT_HIDDEN_CAPTIONS)}get defaultDuration(){return py(this.getAttribute(qb.DEFAULT_DURATION))}set defaultDuration(a){null==a?this.removeAttribute(qb.DEFAULT_DURATION):this.setAttribute(qb.DEFAULT_DURATION,`${a}`)}get playerInitTime(){return this.hasAttribute(d9.PLAYER_INIT_TIME)?py(this.getAttribute(d9.PLAYER_INIT_TIME)):k_(this,qf)}set playerInitTime(a){a!=this.playerInitTime&&(null==a?this.removeAttribute(d9.PLAYER_INIT_TIME):this.setAttribute(d9.PLAYER_INIT_TIME,`${+a}`))}get playerSoftwareName(){var a;return null!=(a=this.getAttribute(d9.PLAYER_SOFTWARE_NAME))?a:qG}get playerSoftwareVersion(){var a;return null!=(a=this.getAttribute(d9.PLAYER_SOFTWARE_VERSION))?a:pF}get beaconCollectionDomain(){var a;return null!=(a=this.getAttribute(d9.BEACON_COLLECTION_DOMAIN))?a:void 0}set beaconCollectionDomain(a){a!==this.beaconCollectionDomain&&(a?this.setAttribute(d9.BEACON_COLLECTION_DOMAIN,a):this.removeAttribute(d9.BEACON_COLLECTION_DOMAIN))}get maxResolution(){var a;return null!=(a=this.getAttribute(d9.MAX_RESOLUTION))?a:void 0}set maxResolution(a){a!==this.maxResolution&&(a?this.setAttribute(d9.MAX_RESOLUTION,a):this.removeAttribute(d9.MAX_RESOLUTION))}get minResolution(){var a;return null!=(a=this.getAttribute(d9.MIN_RESOLUTION))?a:void 0}set minResolution(a){a!==this.minResolution&&(a?this.setAttribute(d9.MIN_RESOLUTION,a):this.removeAttribute(d9.MIN_RESOLUTION))}get maxAutoResolution(){var a;return null!=(a=this.getAttribute(d9.MAX_AUTO_RESOLUTION))?a:void 0}set maxAutoResolution(a){null==a?this.removeAttribute(d9.MAX_AUTO_RESOLUTION):this.setAttribute(d9.MAX_AUTO_RESOLUTION,a)}get renditionOrder(){var a;return null!=(a=this.getAttribute(d9.RENDITION_ORDER))?a:void 0}set renditionOrder(a){a!==this.renditionOrder&&(a?this.setAttribute(d9.RENDITION_ORDER,a):this.removeAttribute(d9.RENDITION_ORDER))}get programStartTime(){return py(this.getAttribute(d9.PROGRAM_START_TIME))}set programStartTime(a){null==a?this.removeAttribute(d9.PROGRAM_START_TIME):this.setAttribute(d9.PROGRAM_START_TIME,`${a}`)}get programEndTime(){return py(this.getAttribute(d9.PROGRAM_END_TIME))}set programEndTime(a){null==a?this.removeAttribute(d9.PROGRAM_END_TIME):this.setAttribute(d9.PROGRAM_END_TIME,`${a}`)}get assetStartTime(){return py(this.getAttribute(d9.ASSET_START_TIME))}set assetStartTime(a){null==a?this.removeAttribute(d9.ASSET_START_TIME):this.setAttribute(d9.ASSET_START_TIME,`${a}`)}get assetEndTime(){return py(this.getAttribute(d9.ASSET_END_TIME))}set assetEndTime(a){null==a?this.removeAttribute(d9.ASSET_END_TIME):this.setAttribute(d9.ASSET_END_TIME,`${a}`)}get extraSourceParams(){return this.hasAttribute(qb.EXTRA_SOURCE_PARAMS)?[...new URLSearchParams(this.getAttribute(qb.EXTRA_SOURCE_PARAMS)).entries()].reduce((a,[b,c])=>(a[b]=c,a),{}):qI}set extraSourceParams(a){null==a?this.removeAttribute(qb.EXTRA_SOURCE_PARAMS):this.setAttribute(qb.EXTRA_SOURCE_PARAMS,new URLSearchParams(a).toString())}get customDomain(){var a;return null!=(a=this.getAttribute(d9.CUSTOM_DOMAIN))?a:void 0}set customDomain(a){a!==this.customDomain&&(a?this.setAttribute(d9.CUSTOM_DOMAIN,a):this.removeAttribute(d9.CUSTOM_DOMAIN))}get envKey(){var a;return null!=(a=qK(this,d9.ENV_KEY))?a:void 0}set envKey(a){this.setAttribute(d9.ENV_KEY,`${a}`)}get noVolumePref(){return this.hasAttribute(qb.NO_VOLUME_PREF)}set noVolumePref(a){a?this.setAttribute(qb.NO_VOLUME_PREF,""):this.removeAttribute(qb.NO_VOLUME_PREF)}get noMutedPref(){return this.hasAttribute(qb.NO_MUTED_PREF)}set noMutedPref(a){a?this.setAttribute(qb.NO_MUTED_PREF,""):this.removeAttribute(qb.NO_MUTED_PREF)}get debug(){return null!=qK(this,d9.DEBUG)}set debug(a){a?this.setAttribute(d9.DEBUG,""):this.removeAttribute(d9.DEBUG)}get disableTracking(){return null!=qK(this,d9.DISABLE_TRACKING)}set disableTracking(a){this.toggleAttribute(d9.DISABLE_TRACKING,!!a)}get disableCookies(){return null!=qK(this,d9.DISABLE_COOKIES)}set disableCookies(a){a?this.setAttribute(d9.DISABLE_COOKIES,""):this.removeAttribute(d9.DISABLE_COOKIES)}get streamType(){var a,b,c;return null!=(c=null!=(b=this.getAttribute(d9.STREAM_TYPE))?b:null==(a=this.media)?void 0:a.streamType)?c:cb}set streamType(a){this.setAttribute(d9.STREAM_TYPE,`${a}`)}get defaultStreamType(){var a,b,c;return null!=(c=null!=(b=this.getAttribute(qb.DEFAULT_STREAM_TYPE))?b:null==(a=this.mediaController)?void 0:a.getAttribute(qb.DEFAULT_STREAM_TYPE))?c:b9}set defaultStreamType(a){a?this.setAttribute(qb.DEFAULT_STREAM_TYPE,a):this.removeAttribute(qb.DEFAULT_STREAM_TYPE)}get targetLiveWindow(){var a,b;return this.hasAttribute(qb.TARGET_LIVE_WINDOW)?+this.getAttribute(qb.TARGET_LIVE_WINDOW):null!=(b=null==(a=this.media)?void 0:a.targetLiveWindow)?b:0/0}set targetLiveWindow(a){a==this.targetLiveWindow||Number.isNaN(a)&&Number.isNaN(this.targetLiveWindow)||(null==a?this.removeAttribute(qb.TARGET_LIVE_WINDOW):this.setAttribute(qb.TARGET_LIVE_WINDOW,`${+a}`))}get liveEdgeStart(){var a;return null==(a=this.media)?void 0:a.liveEdgeStart}get startTime(){return py(qK(this,d9.START_TIME))}set startTime(a){this.setAttribute(d9.START_TIME,`${a}`)}get initialBandwidthEstimateKbps(){return py(qK(this,d9.INITIAL_BANDWIDTH_ESTIMATE_KBPS))}set initialBandwidthEstimateKbps(a){null==a?this.removeAttribute(d9.INITIAL_BANDWIDTH_ESTIMATE_KBPS):this.setAttribute(d9.INITIAL_BANDWIDTH_ESTIMATE_KBPS,`${a}`)}get initialEstimateSegments(){return py(qK(this,d9.INITIAL_ESTIMATE_SEGMENTS))}set initialEstimateSegments(a){null==a?this.removeAttribute(d9.INITIAL_ESTIMATE_SEGMENTS):this.setAttribute(d9.INITIAL_ESTIMATE_SEGMENTS,`${a}`)}get minPreloadSegments(){return py(qK(this,d9.MIN_PRELOAD_SEGMENTS))}set minPreloadSegments(a){null==a?this.removeAttribute(d9.MIN_PRELOAD_SEGMENTS):this.setAttribute(d9.MIN_PRELOAD_SEGMENTS,`${a}`)}get preferPlayback(){let a=this.getAttribute(d9.PREFER_PLAYBACK);if("mse"===a||a===cc)return a}set preferPlayback(a){a!==this.preferPlayback&&("mse"===a||a===cc?this.setAttribute(d9.PREFER_PLAYBACK,a):this.removeAttribute(d9.PREFER_PLAYBACK))}get metadata(){var a;return null==(a=this.media)?void 0:a.metadata}set metadata(a){(k2(this,qu,qv).call(this),this.media)?this.media.metadata={...qe(this),...a}:pL("underlying media element missing when trying to set metadata. metadata will not be set.")}get _hlsConfig(){var a;return null==(a=this.media)?void 0:a._hlsConfig}set _hlsConfig(a){(k2(this,qu,qv).call(this),this.media)?this.media._hlsConfig=a:pL("underlying media element missing when trying to set _hlsConfig. _hlsConfig will not be set.")}async addCuePoints(a){var b;return(k2(this,qu,qv).call(this),this.media)?null==(b=this.media)?void 0:b.addCuePoints(a):void pL("underlying media element missing when trying to addCuePoints. cuePoints will not be added.")}get activeCuePoint(){var a;return null==(a=this.media)?void 0:a.activeCuePoint}get cuePoints(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.cuePoints)?b:[]}addChapters(a){var b;return(k2(this,qu,qv).call(this),this.media)?null==(b=this.media)?void 0:b.addChapters(a):void pL("underlying media element missing when trying to addChapters. chapters will not be added.")}get activeChapter(){var a;return null==(a=this.media)?void 0:a.activeChapter}get chapters(){var a,b;return null!=(b=null==(a=this.media)?void 0:a.chapters)?b:[]}getStartDate(){var a;return null==(a=this.media)?void 0:a.getStartDate()}get currentPdt(){var a;return null==(a=this.media)?void 0:a.currentPdt}get tokens(){let a=this.getAttribute(qb.PLAYBACK_TOKEN),b=this.getAttribute(qb.DRM_TOKEN),c=this.getAttribute(qb.THUMBNAIL_TOKEN),d=this.getAttribute(qb.STORYBOARD_TOKEN);return{...k_(this,qh),...null!=a?{playback:a}:{},...null!=b?{drm:b}:{},...null!=c?{thumbnail:c}:{},...null!=d?{storyboard:d}:{}}}set tokens(a){k1(this,qh,null!=a?a:{})}get playbackToken(){var a;return null!=(a=this.getAttribute(qb.PLAYBACK_TOKEN))?a:void 0}set playbackToken(a){this.setAttribute(qb.PLAYBACK_TOKEN,`${a}`)}get drmToken(){var a;return null!=(a=this.getAttribute(qb.DRM_TOKEN))?a:void 0}set drmToken(a){this.setAttribute(qb.DRM_TOKEN,`${a}`)}get thumbnailToken(){var a;return null!=(a=this.getAttribute(qb.THUMBNAIL_TOKEN))?a:void 0}set thumbnailToken(a){this.setAttribute(qb.THUMBNAIL_TOKEN,`${a}`)}get storyboardToken(){var a;return null!=(a=this.getAttribute(qb.STORYBOARD_TOKEN))?a:void 0}set storyboardToken(a){this.setAttribute(qb.STORYBOARD_TOKEN,`${a}`)}addTextTrack(a,b,c,d){var e;let f=null==(e=this.media)?void 0:e.nativeEl;if(f)return cC(f,a,b,c,d)}removeTextTrack(a){var b;let c=null==(b=this.media)?void 0:b.nativeEl;if(c){let b;return void(null==(b=Array.prototype.find.call(c.querySelectorAll("track"),b=>b.track===a))||b.remove())}}get textTracks(){var a;return null==(a=this.media)?void 0:a.textTracks}get castReceiver(){var a;return null!=(a=this.getAttribute(qb.CAST_RECEIVER))?a:void 0}set castReceiver(a){a!==this.castReceiver&&(a?this.setAttribute(qb.CAST_RECEIVER,a):this.removeAttribute(qb.CAST_RECEIVER))}get castCustomData(){var a;return null==(a=this.media)?void 0:a.castCustomData}set castCustomData(a){this.media?this.media.castCustomData=a:pL("underlying media element missing when trying to set castCustomData. castCustomData will not be set.")}get noTooltips(){return this.hasAttribute(qb.NO_TOOLTIPS)}set noTooltips(a){a?this.setAttribute(qb.NO_TOOLTIPS,""):this.removeAttribute(qb.NO_TOOLTIPS)}get proudlyDisplayMuxBadge(){return this.hasAttribute(qb.PROUDLY_DISPLAY_MUX_BADGE)}set proudlyDisplayMuxBadge(a){a?this.setAttribute(qb.PROUDLY_DISPLAY_MUX_BADGE,""):this.removeAttribute(qb.PROUDLY_DISPLAY_MUX_BADGE)}get capRenditionToPlayerSize(){var a;return null==(a=this.media)?void 0:a.capRenditionToPlayerSize}set capRenditionToPlayerSize(a){this.media?this.media.capRenditionToPlayerSize=a:pL("underlying media element missing when trying to set capRenditionToPlayerSize")}get maxReconnectRetries(){var a;return null==(a=this.media)?void 0:a.maxReconnectRetries}set maxReconnectRetries(a){this.media?this.media.maxReconnectRetries=a:pL("underlying media element missing when trying to set maxReconnectRetries")}};function qK(a,b){return a.media?a.media.getAttribute(b):a.getAttribute(b)}qf=new WeakMap,qg=new WeakMap,qh=new WeakMap,qi=new WeakMap,qj=new WeakMap,qk=new WeakMap,ql=new WeakMap,qm=new WeakMap,qn=new WeakMap,qo=new WeakMap,qp=new WeakMap,qq=new WeakMap,qr=new WeakMap,qs=new WeakMap,qt=new WeakMap,qu=new WeakSet,qv=function(){var a,b,c,d;if(!k_(this,qg)){k1(this,qg,!0),k2(this,qu,qy).call(this);try{if(customElements.upgrade(this.mediaTheme),!(this.mediaTheme instanceof pt.HTMLElement))throw""}catch{pL("<media-theme> failed to upgrade!")}try{customElements.upgrade(this.media)}catch{pL("underlying media element failed to upgrade!")}try{if(customElements.upgrade(this.mediaController),!(this.mediaController instanceof hb))throw""}catch{pL("<media-controller> failed to upgrade!")}k2(this,qu,qz).call(this),k2(this,qu,qA).call(this),k2(this,qu,qB).call(this),k1(this,qi,null==(b=null==(a=this.mediaController)?void 0:a.hasAttribute(fX))||b),k2(this,qu,qC).call(this),null==(c=this.media)||c.addEventListener("streamtypechange",k_(this,ql)),null==(d=this.media)||d.addEventListener("loadstart",k_(this,qm)),this.media&&(this.media.metadata=qe(this))}},qw=function(){var a,b;try{null==(a=null==window?void 0:window.CSS)||a.registerProperty({name:"--media-primary-color",syntax:"<color>",inherits:!0}),null==(b=null==window?void 0:window.CSS)||b.registerProperty({name:"--media-secondary-color",syntax:"<color>",inherits:!0})}catch{}},qx=function(a){Object.assign(k_(this,qs),a),k2(this,qu,qy).call(this)},qy=function(a={}){var b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z;let $,_,aa,ab;b={...k_(this,qs),...a},$={src:!this.playbackId&&this.src,playbackId:this.playbackId,hasSrc:!!this.playbackId||!!this.src||!!this.currentSrc,poster:this.poster,storyboard:(null==(c=this.media)?void 0:c.currentSrc)&&this.storyboard,storyboardSrc:this.getAttribute(qb.STORYBOARD_SRC),fullscreenElement:this.getAttribute(qb.FULLSCREEN_ELEMENT),placeholder:this.getAttribute("placeholder"),themeTemplate:function(a){var b,c;let d=a.theme;if(d){let e=null==(c=null==(b=a.getRootNode())?void 0:b.getElementById)?void 0:c.call(b,d);if(e&&e instanceof HTMLTemplateElement)return e;d.startsWith("media-theme-")||(d=`media-theme-${d}`);let f=pt.customElements.get(d);if(null!=f&&f.template)return f.template}}(this),thumbnailTime:!this.tokens.thumbnail&&this.thumbnailTime,autoplay:this.autoplay,crossOrigin:this.crossOrigin,loop:this.loop,noHotKeys:this.hasAttribute(qb.NOHOTKEYS),hotKeys:this.getAttribute(qb.HOTKEYS),muted:this.muted,paused:this.paused,preload:this.preload,envKey:this.envKey,preferCmcd:this.preferCmcd,debug:this.debug,disableTracking:this.disableTracking,disableCookies:this.disableCookies,tokens:this.tokens,beaconCollectionDomain:this.beaconCollectionDomain,maxResolution:this.maxResolution,minResolution:this.minResolution,maxAutoResolution:this.maxAutoResolution,programStartTime:this.programStartTime,programEndTime:this.programEndTime,assetStartTime:this.assetStartTime,assetEndTime:this.assetEndTime,renditionOrder:this.renditionOrder,metadata:this.metadata,playerInitTime:this.playerInitTime,playerSoftwareName:this.playerSoftwareName,playerSoftwareVersion:this.playerSoftwareVersion,startTime:this.startTime,initialBandwidthEstimateKbps:this.initialBandwidthEstimateKbps,initialEstimateSegments:this.initialEstimateSegments,minPreloadSegments:this.minPreloadSegments,preferPlayback:this.preferPlayback,audio:this.audio,defaultStreamType:this.defaultStreamType,targetLiveWindow:this.getAttribute(d9.TARGET_LIVE_WINDOW),streamType:pG(this.getAttribute(d9.STREAM_TYPE)),primaryColor:this.getAttribute(qb.PRIMARY_COLOR),secondaryColor:this.getAttribute(qb.SECONDARY_COLOR),accentColor:this.getAttribute(qb.ACCENT_COLOR),forwardSeekOffset:this.forwardSeekOffset,backwardSeekOffset:this.backwardSeekOffset,defaultHiddenCaptions:this.defaultHiddenCaptions,defaultDuration:this.defaultDuration,defaultShowRemainingTime:this.defaultShowRemainingTime,hideDuration:(_=null==(f=this.mediaController)?void 0:f.querySelector("media-time-display"))&&"none"===getComputedStyle(_).getPropertyValue("--media-duration-display-display").trim(),playbackRates:this.getAttribute(qb.PLAYBACK_RATES),customDomain:null!=(d=this.getAttribute(d9.CUSTOM_DOMAIN))?d:void 0,title:this.getAttribute(qb.TITLE),videoTitle:null!=(e=this.getAttribute(qb.VIDEO_TITLE))?e:this.getAttribute(qb.TITLE),novolumepref:this.hasAttribute(qb.NO_VOLUME_PREF),nomutedpref:this.hasAttribute(qb.NO_MUTED_PREF),proudlyDisplayMuxBadge:this.hasAttribute(qb.PROUDLY_DISPLAY_MUX_BADGE),castReceiver:this.castReceiver,disablePseudoEnded:this.hasAttribute(qb.DISABLE_PSEUDO_ENDED),maxReconnectRetries:this.maxReconnectRetries,capRenditionToPlayerSize:this.capRenditionToPlayerSize,...b,extraSourceParams:this.extraSourceParams},g=p1`
  <style>
    ${(a=>{let{tokens:b}=a;return b.drm?":host(:not([cast-receiver])) { --_cast-button-drm-display: none; }":""})($)}
    ${pV}
  </style>
  ${i=$,p1`
  <media-theme
    template="${i.themeTemplate||!1}"
    defaultstreamtype="${null!=(j=i.defaultStreamType)&&j}"
    hotkeys="${aa=i.hotKeys?`${i.hotKeys}`:"","live"===pG(i.streamType)&&(aa+=" noarrowleft noarrowright"),aa||!1}"
    nohotkeys="${i.noHotKeys||!i.hasSrc||!1}"
    noautoseektolive="${!!(null!=(k=i.streamType)&&k.includes(ca))&&0!==i.targetLiveWindow}"
    novolumepref="${i.novolumepref||!1}"
    nomutedpref="${i.nomutedpref||!1}"
    disabled="${!i.hasSrc||i.isDialogOpen}"
    audio="${null!=(l=i.audio)&&l}"
    style="${null!=(Z={"--media-primary-color":i.primaryColor,"--media-secondary-color":i.secondaryColor,"--media-accent-color":i.accentColor},ab="",Object.entries(Z).forEach(([a,b])=>{null!=b&&(ab+=`${pw(a)}: ${b}; `)}),m=ab?ab.trim():void 0)&&m}"
    defaultsubtitles="${!i.defaultHiddenCaptions}"
    forwardseekoffset="${null!=(n=i.forwardSeekOffset)&&n}"
    backwardseekoffset="${null!=(o=i.backwardSeekOffset)&&o}"
    playbackrates="${null!=(p=i.playbackRates)&&p}"
    defaultshowremainingtime="${null!=(q=i.defaultShowRemainingTime)&&q}"
    defaultduration="${null!=(r=i.defaultDuration)&&r}"
    hideduration="${null!=(s=i.hideDuration)&&s}"
    title="${null!=(t=i.title)&&t}"
    videotitle="${null!=(u=i.videoTitle)&&u}"
    proudlydisplaymuxbadge="${null!=(v=i.proudlyDisplayMuxBadge)&&v}"
    exportparts="${p2}"
  >
    <mux-video
      slot="media"
      inert="${null!=(w=i.noHotKeys)&&w}"
      target-live-window="${null!=(x=i.targetLiveWindow)&&x}"
      stream-type="${null!=(y=pG(i.streamType))&&y}"
      crossorigin="${null!=(z=i.crossOrigin)?z:""}"
      playsinline
      autoplay="${null!=(A=i.autoplay)&&A}"
      muted="${null!=(B=i.muted)&&B}"
      loop="${null!=(C=i.loop)&&C}"
      preload="${null!=(D=i.preload)&&D}"
      debug="${null!=(E=i.debug)&&E}"
      prefer-cmcd="${null!=(F=i.preferCmcd)&&F}"
      disable-tracking="${null!=(G=i.disableTracking)&&G}"
      disable-cookies="${null!=(H=i.disableCookies)&&H}"
      prefer-playback="${null!=(I=i.preferPlayback)&&I}"
      start-time="${null!=i.startTime&&i.startTime}"
      initial-bandwidth-estimate-kbps="${null!=i.initialBandwidthEstimateKbps&&i.initialBandwidthEstimateKbps}"
      initial-estimate-segments="${null!=i.initialEstimateSegments&&i.initialEstimateSegments}"
      min-preload-segments="${null!=i.minPreloadSegments&&i.minPreloadSegments}"
      beacon-collection-domain="${null!=(J=i.beaconCollectionDomain)&&J}"
      player-init-time="${null!=(K=i.playerInitTime)&&K}"
      player-software-name="${null!=(L=i.playerSoftwareName)&&L}"
      player-software-version="${null!=(M=i.playerSoftwareVersion)&&M}"
      env-key="${null!=(N=i.envKey)&&N}"
      custom-domain="${null!=(O=i.customDomain)&&O}"
      src="${i.src?i.src:!!i.playbackId&&dl(i)}"
      cast-src="${i.src?i.src:!!i.playbackId&&dl(i)}"
      cast-receiver="${null!=(P=i.castReceiver)&&P}"
      drm-token="${null!=(R=null==(Q=i.tokens)?void 0:Q.drm)&&R}"
      playback-token="${null!=(T=null==(S=i.tokens)?void 0:S.playback)&&T}"
      exportparts="video"
      disable-pseudo-ended="${null!=(U=i.disablePseudoEnded)&&U}"
      max-reconnect-retries="${null!=(V=i.maxReconnectRetries)&&V}"
      max-auto-resolution="${null!=(W=i.maxAutoResolution)&&W}"
      cap-rendition-to-player-size="${null!=(X=i.capRenditionToPlayerSize)&&X}"
    >
      ${i.storyboard?p1`<track label="thumbnails" default kind="metadata" src="${i.storyboard}" />`:p1``}
      <slot></slot>
    </mux-video>
    <slot name="poster" slot="poster">
      <media-poster-image
        part="poster"
        exportparts="poster, img"
        src="${!!i.poster&&i.poster}"
        placeholdersrc="${null!=(Y=i.placeholder)&&Y}"
      ></media-poster-image>
    </slot>
  </media-theme>
`}
`,h=this.shadowRoot,g.renderInto(h)},qz=function(){let a=a=>{var b,c;if(!(null!=a&&a.startsWith("theme-")))return;let d=a.replace(/^theme-/,"");if(qc.includes(d))return;let e=this.getAttribute(a);null!=e?null==(b=this.mediaTheme)||b.setAttribute(d,e):null==(c=this.mediaTheme)||c.removeAttribute(d)};k1(this,qk,new MutationObserver(b=>{for(let{attributeName:c}of b)a(c)})),k_(this,qk).observe(this,{attributes:!0}),this.getAttributeNames().forEach(a)},qA=function(){var a,b;this.addEventListener("error",k_(this,qt)),this.addEventListener("click",k_(this,qo)),null==(a=this.mediaTheme)||a.addEventListener("close",k_(this,qp)),null==(b=this.mediaTheme)||b.addEventListener("focusin",k_(this,qq)),this.media&&(this.media.errorTranslator=(a={})=>{var b,c,d;if(!((null==(b=this.media)?void 0:b.error)instanceof b6))return a;let e=p4(null==(c=this.media)?void 0:c.error,!1);return{player_error_code:null==(d=this.media)?void 0:d.error.code,player_error_message:e.message?String(e.message):a.player_error_message,player_error_context:e.context?String(e.context):a.player_error_context}})},qB=function(){var a,b,c,d;null==(b=null==(a=this.media)?void 0:a.textTracks)||b.addEventListener("addtrack",k_(this,qn)),null==(d=null==(c=this.media)?void 0:c.textTracks)||d.addEventListener("removetrack",k_(this,qn))},qC=function(){var a,b;if(!/Firefox/i.test(navigator.userAgent))return;let c,d=new WeakMap,e=()=>this.streamType===ca&&!this.secondaryColor&&this.offsetWidth>=800,f=(a,b,c=!1)=>{e()||Array.from(a&&a.activeCues||[]).forEach(a=>{if(!(!a.snapToLines||a.line<-5||a.line>=0&&a.line<10))if(!b||this.paused){let b=a.text.split(`
`).length,e=-3;this.streamType===ca&&(e=-2);let f=e-b;if(a.line===f&&!c)return;d.has(a)||d.set(a,a.line),a.line=f}else setTimeout(()=>{a.line=d.get(a)||"auto"},500)})},g=()=>{var a,b;f(c,null!=(b=null==(a=this.mediaController)?void 0:a.hasAttribute(fX))&&b)},h=()=>{var a,b;let d=Array.from((null==(b=null==(a=this.mediaController)?void 0:a.media)?void 0:b.textTracks)||[]).filter(a=>["subtitles","captions"].includes(a.kind)&&"showing"===a.mode)[0];d!==c&&(null==c||c.removeEventListener("cuechange",g)),null==(c=d)||c.addEventListener("cuechange",g),f(c,k_(this,qi))};h(),null==(a=this.textTracks)||a.addEventListener("change",h),null==(b=this.textTracks)||b.addEventListener("addtrack",h);let i=()=>{var a,b;let d=null==(b=null==(a=this.mediaController)?void 0:a.hasAttribute(fX))||b;k_(this,qi)!==d&&(k1(this,qi,d),f(c,k_(this,qi)))};this.addEventListener("userinactivechange",i),k1(this,qr,()=>{var a,b;null==c||c.removeEventListener("cuechange",g),null==(a=this.textTracks)||a.removeEventListener("change",h),null==(b=this.textTracks)||b.removeEventListener("addtrack",h),this.removeEventListener("userinactivechange",i)})};var qL=a=>{throw TypeError(a)},qM=(a,b,c)=>b.has(a)||qL("Cannot "+c),qN=class{addEventListener(){}removeEventListener(){}dispatchEvent(a){return!0}};"u"<typeof DocumentFragment&&(globalThis.DocumentFragment=class extends qN{});var qO,qP=class extends qN{},qQ=class{constructor(a,b={}){let c,d,e;(c=qO).has(this)?qL("Cannot add the same private member more than once"):c instanceof WeakSet?c.add(this):c.set(this,void 0),d=qO,e=null==b?void 0:b.detail,qM(this,d,"write to private field"),d.set(this,e)}get detail(){let a;return qM(this,a=qO,"read from private field"),a.get(this)}initCustomEvent(){}};qO=new WeakMap;var qR={document:{createElement:function(a,b){return new qP}},DocumentFragment,customElements:{get(a){},define(a,b,c){},getName:a=>null,upgrade(a){},whenDefined:a=>Promise.resolve(qP)},CustomEvent:qQ,EventTarget:qN,HTMLElement:qP,HTMLVideoElement:class extends qN{}},qS="u"<typeof window||void 0===globalThis.customElements,qT=qS?qR:globalThis;qS&&qR.document,qT.customElements.get("mux-player")||(qT.customElements.define("mux-player",qJ),qT.MuxPlayerElement=qJ);var qU=parseInt(e.default.version)>=19,qV={className:"class",classname:"class",htmlFor:"for",crossOrigin:"crossorigin",viewBox:"viewBox",playsInline:"playsinline",autoPlay:"autoplay",playbackRate:"playbackrate"};function qW(a,b){if("function"==typeof a)return a(b);null!=a&&(a.current=b)}var qX=Object.prototype.hasOwnProperty,qY=(a,b,c)=>!((a,b)=>{if(Object.is(a,b))return!0;if("object"!=typeof a||null===a||"object"!=typeof b||null===b)return!1;if(Array.isArray(a))return!!Array.isArray(b)&&a.length===b.length&&a.some((a,c)=>b[c]===a);let c=Object.keys(a),d=Object.keys(b);if(c.length!==d.length)return!1;for(let d=0;d<c.length;d++)if(!qX.call(b,c[d])||!Object.is(a[c[d]],b[c[d]]))return!1;return!0})(b,a[c]),qZ=(a,b,c)=>{a[c]=b},q$=(a,b,c,d=qZ,f=qY)=>(0,e.useEffect)(()=>{let e=null==c?void 0:c.current;e&&f(e,b,a)&&d(e,b,a)},[null==c?void 0:c.current,b]),q_=(()=>{try{return"3.14.1"}catch{}return"UNKNOWN"})(),q0=(a,b,c)=>(0,e.useEffect)(()=>{let d=null==b?void 0:b.current;if(d&&c)return d.addEventListener(a,c),()=>{d.removeEventListener(a,c)}},[null==b?void 0:b.current,c,a]),q1=e.default.forwardRef(({children:a,...b},c)=>e.default.createElement("mux-player",{suppressHydrationWarning:!0,...((a={})=>{let{ref:b,...c}=a;return Object.entries(c).reduce((a,[b,c])=>{let d=((a,b)=>{if(!(!qU&&"boolean"==typeof b&&!b)){let c,d;if(c=a,null!=(d=qV)&&c in d)return qV[a];if(void 0!==b)return/[A-Z]/.test(a)?a.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`):a}})(b,c);if(!d)return a;let e=qU||"boolean"!=typeof c?c:"";return a[d]=e,a},{})})(b),ref:c},a)),q2="mux-player-react",q3=e.default.forwardRef((a,b)=>{var c;let d=(0,e.useRef)(null),f=function(...a){return e.useCallback(function(...a){return b=>{let c=!1,d=a.map(a=>{let d=qW(a,b);return c||"function"!=typeof d||(c=!0),d});if(c)return()=>{for(let b=0;b<d.length;b++){let c=d[b];"function"==typeof c?c():qW(a[b],null)}}}}(...a),a)}(d,b),[g]=((a,b)=>{var c;let{onAbort:d,onCanPlay:e,onCanPlayThrough:f,onEmptied:g,onLoadStart:h,onLoadedData:i,onLoadedMetadata:j,onProgress:k,onDurationChange:l,onVolumeChange:m,onRateChange:n,onResize:o,onWaiting:p,onPlay:q,onPlaying:r,onTimeUpdate:s,onPause:t,onSeeking:u,onSeeked:v,onStalled:w,onSuspend:x,onEnded:y,onError:z,onCuePointChange:A,onChapterChange:B,metadata:C,tokens:D,paused:E,playbackId:F,playbackRates:G,currentTime:H,themeProps:I,extraSourceParams:J,castCustomData:K,_hlsConfig:L,...M}=b;return q$("tokens",D,a),q$("playbackId",F,a),q$("playbackRates",G,a),q$("metadata",C,a),q$("disableCookies",null!=(c=b.disableCookies)&&c,a),q$("extraSourceParams",J,a),q$("_hlsConfig",L,a),q$("themeProps",I,a),q$("castCustomData",K,a),q$("paused",E,a,(a,b)=>{null!=b&&(b?a.pause():a.play())},(a,b,c)=>(!a.hasAttribute("autoplay")||!!a.hasPlayed)&&qY(a,b,c)),q$("currentTime",H,a,(a,b)=>{null!=b&&(a.currentTime=b)}),q0("abort",a,d),q0("canplay",a,e),q0("canplaythrough",a,f),q0("emptied",a,g),q0("loadstart",a,h),q0("loadeddata",a,i),q0("loadedmetadata",a,j),q0("progress",a,k),q0("durationchange",a,l),q0("volumechange",a,m),q0("ratechange",a,n),q0("resize",a,o),q0("waiting",a,p),q0("play",a,q),q0("playing",a,r),q0("timeupdate",a,s),q0("pause",a,t),q0("seeking",a,u),q0("seeked",a,v),q0("stalled",a,w),q0("suspend",a,x),q0("ended",a,y),q0("error",a,z),q0("cuepointchange",a,A),q0("chapterchange",a,B),[M]})(d,a),[h]=(0,e.useState)(null!=(c=a.playerInitTime)?c:dj());return e.default.createElement(q1,{ref:f,defaultHiddenCaptions:a.defaultHiddenCaptions,playerSoftwareName:q2,playerSoftwareVersion:q_,playerInitTime:h,...g})});a.s(["MaxResolution",0,{upTo720p:"720p",upTo1080p:"1080p",upTo1440p:"1440p",upTo2160p:"2160p"},"MediaError",0,b6,"MinResolution",0,{noLessThan480p:"480p",noLessThan540p:"540p",noLessThan720p:"720p",noLessThan1080p:"1080p",noLessThan1440p:"1440p",noLessThan2160p:"2160p"},"RenditionOrder",0,{DESCENDING:"desc"},"default",0,q3,"generatePlayerInitTime",0,dj,"playerSoftwareName",0,q2,"playerSoftwareVersion",0,q_],742033)}]);