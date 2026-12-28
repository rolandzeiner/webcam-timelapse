/*! Webcam Timelapse Card — bundled by Rolldown. Edit sources in src/, then `npm run build`. */
/**
* @license
* Copyright 2019 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=/* @__PURE__ */ new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:f,getOwnPropertySymbols:p,getPrototypeOf:m}=Object,h=globalThis,ee=h.trustedTypes,g=ee?ee.emptyScript:``,_=h.reactiveElementPolyfillSupport,v=(e,t)=>e,y={toAttribute(e,t){
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},b=(e,t)=>!l(e,t),x={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol(`metadata`),h.litPropertyMetadata??=/* @__PURE__ */ new WeakMap;var S=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=x){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??x}static _$Ei(){if(this.hasOwnProperty(v(`elementProperties`)))return;let e=m(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v(`properties`))){let e=this.properties,t=[...f(e),...p(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=/* @__PURE__ */ new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=/* @__PURE__ */ new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=/* @__PURE__ */ new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=/* @__PURE__ */ new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?y:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?y:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??b)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=/* @__PURE__ */ new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=/* @__PURE__ */ new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=/* @__PURE__ */ new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};S.elementStyles=[],S.shadowRootOptions={mode:`open`},S[v(`elementProperties`)]=/* @__PURE__ */ new Map,S[v(`finalized`)]=/* @__PURE__ */ new Map,_?.({ReactiveElement:S}),(h.reactiveElementVersions??=[]).push(`2.1.2`);
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var te=globalThis,ne=e=>e,C=te.trustedTypes,re=C?C.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ie=`$lit$`,w=`lit$${Math.random().toFixed(9).slice(2)}$`,ae=`?`+w,oe=`<${ae}>`,T=document,E=()=>T.createComment(``),D=e=>e===null||typeof e!=`object`&&typeof e!=`function`,se=Array.isArray,ce=e=>se(e)||typeof e?.[Symbol.iterator]==`function`,le=`[ 	
\f\r]`,ue=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,de=/-->/g,et=/>/g,O=RegExp(`>|${le}(?:([^\\s"'>=/]+)(${le}*=${le}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),tt=/'/g,nt=/"/g,rt=/^(?:script|style|textarea|title)$/i,it=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),k=it(1),at=it(2),A=Symbol.for(`lit-noChange`),j=Symbol.for(`lit-nothing`),ot=/* @__PURE__ */ new WeakMap,M=T.createTreeWalker(T,129);function st(e,t){if(!se(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return re===void 0?t:re.createHTML(t)}var ct=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=ue;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===ue?c[1]===`!--`?o=de:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=O):(rt.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=O):o=et:o===O?c[0]===`>`?(o=i??ue,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?O:c[3]===`"`?nt:tt):o===nt||o===tt?o=O:o===de||o===et?o=ue:(o=O,i=void 0);let d=o===O&&e[t+1].startsWith(`/>`)?` `:``;a+=o===ue?n+oe:l>=0?(r.push(s),n.slice(0,l)+ie+n.slice(l)+w+d):n+w+(l===-2?t:d)}return[st(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},lt=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ct(t,n);if(this.el=e.createElement(l,r),M.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=M.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ie)){let t=u[o++],n=i.getAttribute(e).split(w),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?tn:r[1]===`?`?nn:r[1]===`@`?rn:en}),i.removeAttribute(e)}else e.startsWith(w)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(rt.test(i.tagName)){let e=i.textContent.split(w),t=e.length-1;if(t>0){i.textContent=C?C.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],E()),M.nextNode(),c.push({type:2,index:++a});i.append(e[t],E())}}}else if(i.nodeType===8){if(i.data===ae)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(w,e+1))!==-1;)c.push({type:7,index:a}),e+=w.length-1}}a++}}static createElement(e,t){let n=T.createElement(`template`);return n.innerHTML=e,n}};function N(e,t,n=e,r){if(t===A)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=D(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=N(e,i._$AS(e,t.values),i,r)),t}var ut=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??T).importNode(t,!0);M.currentNode=r;let i=M.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new dt(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new an(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=M.nextNode(),a++)}return M.currentNode=T,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},dt=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=j,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=N(this,e,t),D(e)?e===j||e==null||e===``?(this._$AH!==j&&this._$AR(),this._$AH=j):e!==this._$AH&&e!==A&&this._(e):e._$litType$===void 0?e.nodeType===void 0?ce(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==j&&D(this._$AH)?this._$AA.nextSibling.data=e:this.T(T.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=lt.createElement(st(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ut(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ot.get(e.strings);return t===void 0&&ot.set(e.strings,t=new lt(e)),t}k(t){se(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(E()),this.O(E()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ne(e).nextSibling;ne(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},en=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=j,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(/* @__PURE__ */ new String),this.strings=n):this._$AH=j}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=N(this,e,t,0),(a=!D(e)||e!==this._$AH&&e!==A)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=N(this,r[n+o],t,o))===A&&(s=this._$AH[o]),a||=!D(s)||s!==this._$AH[o],s===j?e=j:e!==j&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===j?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},tn=class extends en{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===j?void 0:e}},nn=class extends en{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==j)}},rn=class extends en{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=N(this,e,t,0)??j)===A)return;let n=this._$AH,r=e===j&&n!==j||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==j&&(n===j||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},an=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){N(this,e)}};(0,te.litHtmlPolyfillSupport)?.(lt,dt),(te.litHtmlVersions??=[]).push(`3.3.3`);var on=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new dt(t.insertBefore(E(),e),e,void 0,n??{})}return i._$AI(e),i},sn=globalThis,P=class extends S{constructor(){
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=on(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}};P._$litElement$=!0,P.finalized=!0,sn.litElementHydrateSupport?.({LitElement:P}),(0,sn.litElementPolyfillSupport)?.({LitElement:P}),(sn.litElementVersions??=[]).push(`4.2.2`);
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var cn=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},ln={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:b},un=(e=ln,t,n)=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=/* @__PURE__ */ new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function dn(e){return(t,n)=>typeof n==`object`?un(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/function F(e){return dn({...e,state:!0,attribute:!1})}
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var er=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/function tr(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return er(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return er(n,r,{get(){return a(this)}})}}var nr=o`:host {
--wtl-accent: var(--primary-color, #03a9f4);
--wtl-surface: var(--card-background-color, #fff);
--wtl-text: var(--primary-text-color, #212121);
--wtl-muted: var(--secondary-text-color, #727272);
--wtl-divider: var(--divider-color, #e0e0e0);
--wtl-gap: var(--error-color, #db4437);
--wtl-radius: var(--ha-card-border-radius, 12px);
--wtl-aspect: 4 / 3;
display: block;
container-type: inline-size;
container-name: wtl-card;
}
:host([layout="grid"]),
:host([layout="panel"]) {
block-size: 100%;
}
:host([layout="grid"]) ha-card,
:host([layout="panel"]) ha-card {
block-size: 100%;
}
ha-card.fixed-height {
display: flex;
flex-direction: column;
}
ha-card.fixed-height .stage {
flex: 0 1 auto;
min-block-size: 96px;
}
ha-card.fixed-height .timeline,
ha-card.fixed-height .name,
ha-card.fixed-height .dayrow,
ha-card.fixed-height .timerow,
ha-card.fixed-height .warning {
flex-shrink: 0;
}
ha-card.fixed-height .export {
display: flex;
flex-direction: column;
flex: 0 4 auto;
min-block-size: 140px;
}
ha-card.fixed-height .export-panel {
flex: 1 1 auto;
min-block-size: 0;
overflow-y: auto;
scroll-padding-block: 6px;
}
ha-card {
overflow: hidden;
}
.stage {
position: relative;
width: 100%;
aspect-ratio: var(--wtl-aspect);
background: #000;
overflow: hidden;
container-type: size;
container-name: wtl-stage;
}
.crop-frame {
position: absolute;
inset: 0;
margin: auto;
width: min(100cqw, calc(100cqh * var(--wtl-frame-ratio)));
height: min(100cqh, calc(100cqw / var(--wtl-frame-ratio)));
overflow: hidden;
pointer-events: none;
}
.crop-window {
position: absolute;
box-sizing: border-box;
border: 2px solid var(--wtl-accent);
box-shadow: 0 0 0 100vmax rgba(0, 0, 0, 0.55);
pointer-events: auto;
touch-action: none;
}
.crop-window.x {
cursor: ew-resize;
}
.crop-window.y {
cursor: ns-resize;
}
.layers {
position: absolute;
inset: 0;
z-index: 0;
overflow: hidden;
cursor: pointer;
}
.layers:focus-visible {
outline: 2px solid var(--wtl-accent);
outline-offset: -2px;
}
.layer {
position: absolute;
inset: 0;
width: 100%;
height: 100%;
object-fit: contain;
opacity: 0;
filter: var(--wtl-frame-filter, none);
}
.compare {
position: absolute;
inset: 0;
cursor: ew-resize;
touch-action: pan-y;
user-select: none;
}
.half {
position: absolute;
inset: 0;
width: 100%;
height: 100%;
object-fit: contain;
pointer-events: none;
}
.half.empty {
background: #000;
color: #fff;
}
.half.left {
clip-path: inset(0 calc(100% - var(--wtl-split)) 0 0);
}
.half.right {
clip-path: inset(0 0 0 var(--wtl-split));
}
.compare input {
position: absolute;
inset: 0;
width: 100%;
height: 100%;
margin: 0;
opacity: 0;
pointer-events: none;
}
.divider {
position: absolute;
inset-block: 0;
left: var(--wtl-split);
display: grid;
place-content: center;
width: 2px;
margin-left: -1px;
background: #fff;
box-shadow: 0 0 4px rgba(0, 0, 0, 0.6);
pointer-events: none;
}
.divider ha-icon {
display: grid;
place-items: center;
width: 32px;
height: 32px;
border-radius: 50%;
background: #fff;
color: #212121;
--mdc-icon-size: 20px;
}
.compare input:focus-visible + .divider ha-icon {
outline: 2px solid var(--wtl-accent);
outline-offset: 2px;
}
.empty .detail {
font-size: var(--ha-font-size-s, 12px);
opacity: 0.75;
max-width: 34ch;
}
.empty {
position: absolute;
inset: 0;
display: grid;
place-content: center;
gap: 8px;
padding: 16px;
text-align: center;
color: var(--wtl-muted);
font-size: var(--ha-font-size-m, 14px);
}
.stamp,
.badge {
pointer-events: none;
position: absolute;
padding: 4px 8px;
border-radius: 6px;
background: rgba(0, 0, 0, 0.6);
color: #fff;
font-size: var(--ha-font-size-s, 12px);
font-variant-numeric: tabular-nums;
}
.stamp {
left: 8px;
top: 8px;
}
.side {
position: absolute;
top: 8px;
max-width: calc(50% - 12px);
padding: 4px 8px;
border: 0;
border-radius: 6px;
background: rgba(0, 0, 0, 0.6);
color: #fff;
font: inherit;
font-size: var(--ha-font-size-s, 12px);
font-variant-numeric: tabular-nums;
cursor: pointer;
}
.side::before {
content: "";
position: absolute;
inset: -8px;
}
.side.left {
left: 8px;
}
.side.right {
right: 8px;
}
.side[aria-pressed="true"] {
background: #fff;
color: #212121;
}
.side:focus-visible {
outline: 2px solid var(--wtl-accent);
outline-offset: 2px;
}
.badge {
right: 8px;
top: 8px;
letter-spacing: 0.06em;
font-weight: var(--ha-font-weight-medium, 500);
}
.badge.live {
background: var(--wtl-accent);
}
.badge.gap {
background: var(--wtl-gap);
}
.readouts {
display: contents;
}
.readout {
position: absolute;
right: 8px;
bottom: 8px;
display: grid;
gap: 2px;
padding: 8px 10px;
border-radius: 8px;
background: rgba(0, 0, 0, 0.6);
color: #fff;
font-variant-numeric: tabular-nums;
box-sizing: border-box;
max-block-size: calc(100% - 48px);
overflow-y: auto;
overscroll-behavior: contain;
scrollbar-width: thin;
scrollbar-color: rgba(255, 255, 255, 0.4) transparent;
}
.readout.left {
right: auto;
left: 8px;
}
.readout.folded {
padding: 2px;
overflow: visible;
}
.readout-head {
display: flex;
align-items: center;
justify-content: flex-end;
gap: 8px;
margin-bottom: 2px;
}
.readout-title {
font-size: var(--ha-font-size-s, 12px);
font-weight: var(--ha-font-weight-medium, 500);
color: rgba(255, 255, 255, 0.95);
flex: 1;
text-align: left;
}
.readout-fold {
flex: none;
color: rgba(255, 255, 255, 0.75);
--ha-icon-button-size: 24px;
--mdc-icon-button-size: 24px;
--ha-icon-button-padding-inline: 0;
--mdc-icon-size: 16px;
}
.readout-head .readout-fold {
margin-block: -4px;
margin-inline-end: -6px;
}
.readout-fold:hover,
.readout-fold:focus-within {
color: #fff;
}
.readout-row {
display: flex;
align-items: baseline;
gap: 8px;
cursor: pointer;
border-radius: 4px;
font-size: var(--ha-font-size-s, 12px);
line-height: 1.25;
scroll-margin-block: 4px;
}
.readout-icon {
display: block;
--mdc-icon-size: 1.05em;
width: 1.05em;
height: 1.05em;
flex: none;
align-self: center;
margin-bottom: 0.16em;
}
.readout-name {
color: rgba(255, 255, 255, 0.75);
}
.readout-value {
margin-left: auto;
font-weight: var(--ha-font-weight-medium, 500);
}
.readout-row.stale .readout-value {
opacity: 0.55;
}
.readout-row:focus-visible {
outline: 2px solid var(--wtl-accent);
outline-offset: 1px;
}
.readout-row:hover .readout-name {
color: #fff;
}
.spark-wrap {
margin: 2px 0 4px;
color: rgba(255, 255, 255, 0.7);
}
.spark {
display: block;
width: 100%;
height: 34px;
}
.spark-night {
fill: currentColor;
opacity: 0.12;
}
.spark-scale {
display: flex;
justify-content: space-between;
gap: 8px;
margin-top: 1px;
font-size: var(--ha-font-size-xs, 10px);
line-height: 1.2;
color: rgba(255, 255, 255, 0.6);
white-space: nowrap;
}
.readout-at {
font-size: var(--ha-font-size-xs, 10px);
color: rgba(255, 255, 255, 0.6);
}
.controls {
position: absolute;
left: 50%;
bottom: 8px;
transform: translateX(-50%);
display: flex;
align-items: center;
gap: 2px;
padding: 2px 6px;
border-radius: 999px;
background: rgba(0, 0, 0, 0.6);
color: #fff;
--ha-icon-button-size: 40px;
--mdc-icon-button-size: 40px;
--mdc-icon-size: 20px;
}
.controls .play {
--ha-icon-button-size: 46px;
--mdc-icon-button-size: 46px;
--mdc-icon-size: 26px;
}
.sep {
width: 1px;
height: 18px;
margin: 0 5px;
background: rgba(255, 255, 255, 0.28);
}
.speed {
min-width: 40px;
min-block-size: 36px;
padding: 6px 8px;
border: 0;
border-radius: 999px;
background: transparent;
color: inherit;
font: inherit;
font-variant-numeric: tabular-nums;
cursor: pointer;
}
.speed:hover {
background: rgba(255, 255, 255, 0.18);
}
.speed:focus-visible {
outline: 2px solid var(--wtl-accent);
outline-offset: 2px;
}
@container wtl-stage (inline-size < 430px) {
.controls {
gap: 0;
padding: 2px 4px;
--ha-icon-button-size: 36px;
--mdc-icon-button-size: 36px;
--mdc-icon-size: 18px;
}
.controls .sep {
margin: 0 2px;
}
.controls .play {
--ha-icon-button-size: 40px;
--mdc-icon-button-size: 40px;
--mdc-icon-size: 22px;
}
.speed {
min-width: 36px;
padding: 6px 4px;
}
}
@container wtl-stage (inline-size < 360px) {
.controls .step,
.controls .sep {
display: none;
}
}
.name {
padding: 6px 12px;
overflow: hidden;
color: var(--wtl-text);
font-weight: 500;
line-height: 1.3;
white-space: nowrap;
text-overflow: ellipsis;
}
.name.small {
font-size: var(--ha-font-size-m, 14px);
}
.name.medium {
font-size: var(--ha-font-size-l, 16px);
}
.name.large {
font-size: var(--ha-font-size-xl, 20px);
}
.dayrow,
.timerow {
display: flex;
align-items: center;
gap: 2px;
padding: 0 6px;
color: var(--wtl-text);
--ha-icon-button-size: 40px;
--mdc-icon-button-size: 40px;
--mdc-icon-size: 22px;
}
.dayrow {
flex-wrap: wrap;
padding-top: 6px;
--ha-icon-button-size: 36px;
--mdc-icon-button-size: 36px;
--mdc-icon-size: 20px;
}
.day-tools {
display: flex;
flex-wrap: wrap;
align-items: center;
justify-content: flex-end;
gap: 2px;
margin-inline-start: auto;
}
.day-picker {
block-size: 32px;
box-sizing: border-box;
padding: 0 6px;
border: 1px solid var(--wtl-divider);
border-radius: 8px;
background: var(--wtl-surface);
color: var(--wtl-text);
font: inherit;
font-size: var(--ha-font-size-m, 14px);
}
.day-picker:focus-visible,
.now:focus-visible {
outline: 2px solid var(--wtl-accent);
outline-offset: 2px;
}
.dayrow .speed {
min-block-size: 32px;
border: 1px solid var(--wtl-divider);
border-radius: 8px;
}
.dayrow .speed:hover {
background: var(--secondary-background-color, rgba(0, 0, 0, 0.06));
}
.now {
min-block-size: 32px;
padding: 0 10px;
border: 1px solid var(--wtl-divider);
border-radius: 8px;
background: transparent;
color: inherit;
font: inherit;
font-size: var(--ha-font-size-s, 12px);
font-weight: 500;
text-transform: uppercase;
cursor: pointer;
}
.loop.on,
.daily.on,
.compare-toggle.on {
color: var(--wtl-accent);
}
.now.on {
border-color: var(--wtl-accent);
background: var(--wtl-accent);
color: var(--text-primary-color, #fff);
}
.daily-row {
display: flex;
align-items: center;
justify-content: center;
gap: 8px;
padding: 0 12px 10px;
color: var(--wtl-text);
font-size: var(--ha-font-size-m, 14px);
}
.daily-empty {
margin: 0;
padding: 0 12px 10px;
color: var(--wtl-muted);
font-size: var(--ha-font-size-m, 14px);
text-align: center;
}
.timerow .play {
--ha-icon-button-size: 44px;
--mdc-icon-button-size: 44px;
--mdc-icon-size: 28px;
}
.timerow .timeline {
flex: 1;
min-inline-size: 0;
margin: 4px 6px;
}
.clock {
min-inline-size: 3em;
padding-inline-end: 6px;
text-align: end;
font-size: var(--ha-font-size-m, 14px);
font-variant-numeric: tabular-nums;
}
@container wtl-card (inline-size < 380px) {
.dayrow,
.timerow {
padding: 0 2px;
gap: 0;
}
.dayrow {
padding-top: 6px;
}
.day-picker {
padding: 0 2px;
font-size: var(--ha-font-size-s, 12px);
}
.now {
padding: 0 6px;
}
.dayrow .speed {
min-width: 34px;
padding: 0 4px;
}
}
@container wtl-card (inline-size < 300px) {
.timerow .step {
display: none;
}
}
.player {
position: absolute;
inset: 0;
background: #000;
}
.player video {
display: block;
width: 100%;
height: 100%;
object-fit: contain;
}
.player-close,
.fullscreen-close {
border-radius: 50%;
background: rgba(0, 0, 0, 0.6);
color: #fff;
}
.player-close {
position: absolute;
top: 8px;
right: 8px;
--ha-icon-button-size: 40px;
--mdc-icon-button-size: 40px;
--mdc-icon-size: 20px;
}
.fullscreen-close {
--ha-icon-button-size: 44px;
--mdc-icon-button-size: 44px;
--mdc-icon-size: 24px;
}
.timeline {
margin: 12px 12px 8px;
}
.band {
position: relative;
height: 12px;
}
.band.dates {
margin-bottom: 1px;
}
.band.times {
margin-top: 1px;
}
.track {
position: relative;
height: 40px;
}
.nights {
position: absolute;
inset: 0;
pointer-events: none;
}
.night {
position: absolute;
top: 0;
bottom: 0;
background: currentColor;
opacity: 0.07;
}
.export-band {
position: absolute;
top: 50%;
height: 20px;
min-width: 3px;
transform: translateY(-50%);
border-radius: 3px;
background: var(--wtl-accent);
opacity: 0.25;
pointer-events: none;
}
.export-handle {
position: absolute;
top: 50%;
width: 10px;
height: 24px;
transform: translate(-50%, -50%);
box-sizing: border-box;
border: 2px solid var(--wtl-surface);
border-radius: 4px;
background: var(--wtl-accent);
cursor: ew-resize;
touch-action: none;
}
.export-handle::before {
content: "";
position: absolute;
inset: -8px -7px;
}
.marks {
position: absolute;
inset: 0;
pointer-events: none;
}
.mark {
position: absolute;
top: 50%;
width: 1px;
height: 18px;
transform: translate(-50%, -50%);
background: var(--wtl-muted);
opacity: 0.5;
}
.mark.day {
height: 26px;
background: var(--wtl-text);
opacity: 0.85;
}
.mark.month {
height: 34px;
width: 2px;
background: var(--wtl-text);
opacity: 1;
}
.rail,
.fill,
.gap-run {
position: absolute;
top: 50%;
height: 6px;
transform: translateY(-50%);
border-radius: 3px;
pointer-events: none;
}
.rail {
left: 0;
right: 0;
background: var(--wtl-divider);
}
.fill {
left: 0;
background: var(--wtl-accent);
opacity: 0.65;
}
.gap-run {
background: repeating-linear-gradient(
45deg,
var(--wtl-gap) 0 3px,
transparent 3px 6px
);
opacity: 0.8;
}
input[type="range"] {
position: absolute;
inset: 0;
width: 100%;
height: 100%;
margin: 0;
background: transparent;
appearance: none;
cursor: pointer;
}
input[type="range"]:focus-visible {
outline: 2px solid var(--wtl-accent);
outline-offset: 2px;
border-radius: 4px;
}
input[type="range"]::-webkit-slider-thumb {
appearance: none;
width: 16px;
height: 16px;
border: 2px solid var(--wtl-surface);
border-radius: 50%;
background: var(--wtl-accent);
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
}
input[type="range"]::-moz-range-thumb {
width: 16px;
height: 16px;
border: 2px solid var(--wtl-surface);
border-radius: 50%;
background: var(--wtl-accent);
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
}
.lab {
position: absolute;
left: 0;
transform: translateX(-50%);
font-size: var(--ha-font-size-xs, 10px);
line-height: 1;
color: var(--wtl-muted);
white-space: nowrap;
pointer-events: none;
}
.lab.time {
top: 0;
font-variant-numeric: tabular-nums;
opacity: 0.7;
}
.lab.date {
bottom: 0;
font-weight: 500;
color: var(--wtl-text);
}
.export {
margin: 0 12px 10px;
font-size: var(--ha-font-size-s, 12px);
}
.warning {
padding: 12px 12px 0;
}
.warning:last-child {
padding-bottom: 12px;
}
.export button,
.export-download,
.export-watch {
font: inherit;
cursor: pointer;
}
.export button:focus-visible,
.export-download:focus-visible,
.export-watch:focus-visible,
.export-browse:focus-visible,
.export-check input:focus-visible {
outline: 2px solid var(--wtl-accent);
outline-offset: 2px;
}
.export-panel {
display: grid;
grid-template-columns: minmax(0, 1fr);
gap: 12px;
margin-top: 4px;
padding: 12px;
border: 1px solid var(--wtl-divider);
border-radius: 8px;
color: var(--wtl-text);
}
.export-ends {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
gap: 10px 16px;
}
.export-end {
display: grid;
gap: 4px;
justify-items: start;
}
.export-label {
color: var(--wtl-muted);
}
.export-stamp {
font-size: var(--ha-font-size-m, 14px);
font-weight: var(--ha-font-weight-medium, 500);
font-variant-numeric: tabular-nums;
}
.export-row {
display: flex;
flex-wrap: wrap;
align-items: center;
gap: 6px 8px;
}
.export-chip {
min-height: 28px;
padding: 4px 10px;
border: 1px solid var(--wtl-divider);
border-radius: 999px;
background: none;
color: inherit;
font-variant-numeric: tabular-nums;
}
.export-chip:hover {
border-color: var(--wtl-muted);
}
.export-chip[aria-pressed="true"] {
border-color: var(--wtl-accent);
border-width: 2px;
padding: 3px 9px;
font-weight: var(--ha-font-weight-medium, 500);
}
.export-check {
display: inline-flex;
align-items: center;
gap: 6px;
min-height: 28px;
cursor: pointer;
}
.export-check input {
width: 16px;
height: 16px;
margin: 0;
accent-color: var(--wtl-accent);
}
.export-summary {
color: var(--wtl-muted);
font-variant-numeric: tabular-nums;
}
.export-size {
display: inline-flex;
flex-wrap: wrap;
align-items: center;
gap: 8px;
margin-left: 8px;
}
.export-size input[type="range"] {
position: static;
inset: auto;
width: 140px;
height: auto;
margin: 0;
background: none;
appearance: auto;
accent-color: var(--wtl-accent);
}
.export-size-value {
min-width: 11ch;
color: var(--wtl-muted);
font-variant-numeric: tabular-nums;
}
.export-folder {
display: grid;
gap: 4px;
justify-items: start;
color: var(--wtl-muted);
overflow-wrap: anywhere;
}
.export-browse {
color: var(--wtl-accent);
white-space: nowrap;
}
.export-hint {
margin: -6px 0 0;
color: var(--wtl-muted);
line-height: 1.45;
}
.export-format {
display: grid;
gap: 8px;
}
.export-format .export-hint {
margin: 0;
}
.export-tiles {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));
gap: 8px;
}
.export-tile {
display: grid;
justify-items: center;
gap: 2px;
min-height: 64px;
padding: 8px 4px;
border: 1px solid var(--wtl-divider);
border-radius: 10px;
background: none;
color: inherit;
--mdc-icon-size: 22px;
}
.export-tile:hover {
border-color: var(--wtl-muted);
}
.export-tile[aria-pressed="true"] {
border: 2px solid var(--wtl-accent);
padding: 7px 3px;
font-weight: var(--ha-font-weight-medium, 500);
}
.export-tile:disabled {
opacity: 0.45;
cursor: default;
}
.export-ratio {
min-height: 1.2em;
color: var(--wtl-muted);
font-size: var(--ha-font-size-xs, 10px);
font-weight: normal;
font-variant-numeric: tabular-nums;
}
.export-crop {
display: grid;
grid-template-columns: auto minmax(100px, 1fr) auto;
align-items: center;
gap: 4px 10px;
}
.export-crop input[type="range"] {
position: static;
inset: auto;
width: 100%;
height: auto;
margin: 0;
background: none;
appearance: auto;
accent-color: var(--wtl-accent);
}
.export-crop-ends {
grid-column: 2;
display: flex;
justify-content: space-between;
color: var(--wtl-muted);
font-size: var(--ha-font-size-xs, 10px);
}
.export-note {
display: flex;
gap: 8px;
align-items: flex-start;
margin: 0;
padding: 8px 10px;
border: 1px solid var(--wtl-accent);
border-radius: 8px;
line-height: 1.45;
--mdc-icon-size: 18px;
}
.export-note ha-icon {
flex: none;
color: var(--wtl-accent);
}
.export-stats {
display: grid;
grid-template-columns: repeat(3, minmax(0, 1fr));
gap: 8px;
margin: 0;
}
.export-stats div {
display: grid;
gap: 2px;
}
.export-stats dt {
color: var(--wtl-muted);
}
.export-stats dd {
margin: 0;
font-size: var(--ha-font-size-m, 14px);
font-weight: var(--ha-font-weight-medium, 500);
font-variant-numeric: tabular-nums;
}
.export-warning {
margin: 0;
padding: 8px 10px;
border: 1px solid var(--wtl-gap);
border-radius: 8px;
color: var(--wtl-gap);
line-height: 1.45;
}
.export-links {
display: flex;
flex-wrap: wrap;
gap: 8px;
}
.export-watch {
display: inline-flex;
align-items: center;
gap: 6px;
min-height: 36px;
padding: 6px 18px;
border: 1px solid var(--wtl-accent);
border-radius: 999px;
background: none;
color: var(--wtl-accent);
font-weight: var(--ha-font-weight-medium, 500);
text-decoration: none;
--mdc-icon-size: 18px;
}
.export-go,
.export-download {
display: inline-flex;
align-items: center;
gap: 6px;
min-height: 36px;
padding: 6px 18px;
border: 0;
border-radius: 999px;
background: var(--wtl-accent);
color: var(--text-primary-color, #fff);
font-weight: var(--ha-font-weight-medium, 500);
text-decoration: none;
--mdc-icon-size: 18px;
}
.export-go:disabled,
.export-chip:disabled {
opacity: 0.45;
cursor: default;
}
.export-chip:disabled:hover {
border-color: var(--wtl-divider);
}
.export-status {
display: grid;
gap: 8px;
justify-items: start;
}
.export-status .detail {
color: var(--wtl-muted);
overflow-wrap: anywhere;
}
.export-error {
color: var(--wtl-gap);
}
.export-progress {
width: 100%;
height: 6px;
border-radius: 3px;
background: var(--wtl-divider);
overflow: hidden;
}
.export-progress span {
display: block;
height: 100%;
background: var(--wtl-accent);
}
.ed {
display: grid;
gap: 16px;
}
.ed-groups {
display: grid;
gap: 8px;
}
.ed-body {
display: grid;
gap: 12px;
padding: 4px 0 8px;
}
.ed-hint {
margin: 0;
color: var(--secondary-text-color);
font-size: var(--ha-font-size-s, 12px);
line-height: 1.45;
}
.ed-rows {
margin: 0;
padding: 0;
list-style: none;
border: 1px solid var(--divider-color);
border-radius: var(--ha-border-radius-md, 8px);
overflow: hidden;
}
.ed-row + .ed-row {
border-top: 1px solid var(--divider-color);
}
.ed-row-head {
display: flex;
align-items: center;
gap: 0;
padding-inline-end: 4px;
color: var(--secondary-text-color);
}
.ed-row-main {
display: flex;
flex: 1;
min-width: 0;
min-height: 56px;
align-items: center;
gap: 12px;
padding: 8px 8px 8px 12px;
border: 0;
background: none;
color: var(--primary-text-color);
font: inherit;
text-align: start;
cursor: pointer;
}
.ed-row-main:hover {
background: color-mix(in srgb, var(--primary-color) 6%, transparent);
}
.ed-row-main:focus-visible {
outline: 2px solid var(--primary-color);
outline-offset: -2px;
}
.ed-row-titles {
display: grid;
flex: 1;
min-width: 0;
}
.ed-row-name {
font-weight: var(--ha-font-weight-medium, 500);
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
}
.ed-row-summary {
color: var(--secondary-text-color);
font-size: var(--ha-font-size-s, 12px);
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
}
.ed-chevron {
flex: none;
color: var(--secondary-text-color);
}
.ed-row.open .ed-chevron {
transform: rotate(180deg);
}
.ed-row-body {
display: grid;
gap: 12px;
padding: 4px 12px 12px;
}
.ed-dot {
flex: none;
width: 14px;
height: 14px;
border-radius: 50%;
box-shadow: 0 0 0 1px var(--divider-color);
}
.ed-color {
display: flex;
flex-wrap: wrap;
align-items: center;
justify-content: space-between;
gap: 8px;
}
.swatch {
display: inline-flex;
align-items: center;
gap: 12px;
cursor: pointer;
}
.swatch input[type="color"] {
width: 44px;
height: 44px;
padding: 0;
border: 1px solid var(--divider-color);
border-radius: 50%;
background: none;
cursor: pointer;
}
.swatch input[type="color"]::-webkit-color-swatch-wrapper {
padding: 4px;
}
.swatch input[type="color"]::-webkit-color-swatch {
border: 0;
border-radius: 50%;
}
.swatch input[type="color"]::-moz-color-swatch {
border: 0;
border-radius: 50%;
}
.swatch input[type="color"]:focus-visible {
outline: 2px solid var(--primary-color);
outline-offset: 2px;
}
.ed-color-text {
display: grid;
gap: 2px;
}
.ed-fallback {
display: grid;
gap: 8px;
}
.ed-fallback h4 {
display: flex;
align-items: center;
gap: 8px;
margin: 0;
font-weight: var(--ha-font-weight-medium, 500);
}
@container wtl-card (620px < inline-size < 900px) {
.readouts.over-pill .readout {
bottom: 66px;
max-block-size: calc(100% - 106px);
}
}
@container wtl-card (max-width: 700px) {
.readouts.pair {
position: absolute;
top: 8px;
left: 8px;
right: 8px;
display: flex;
flex-direction: column;
align-items: center;
gap: 8px;
max-block-size: calc(100% - 74px);
overflow-y: auto;
overscroll-behavior: contain;
scrollbar-width: thin;
scrollbar-color: rgba(255, 255, 255, 0.4) transparent;
}
.readouts.pair .readout {
position: static;
transform: none;
max-width: 100%;
max-block-size: none;
overflow: visible;
}
.readouts.pair .readout.left {
order: 1;
}
}
@container wtl-card (max-width: 620px) {
.readout {
right: auto;
bottom: auto;
top: 8px;
left: 50%;
transform: translateX(-50%);
max-width: calc(100% - 16px);
max-block-size: calc(100% - 74px);
}
.readout.left {
left: 50%;
}
}
@container wtl-stage (inline-size < 480px) {
.readout,
.readouts.pair {
top: 40px;
max-block-size: calc(100% - 106px);
}
}
@media (forced-colors: active) {
.fill,
.gap-run,
.export-band,
.export-handle,
.crop-window,
.export-progress span {
forced-color-adjust: none;
}
}`,rr=[1,2,4,8,16,32,64],I={autoplay:!1,speed:32,show_dayticks:!0,show_graph:!0,show_sun:!1,show_timezone:!1,graph_hours:24,deflicker:50,show_export:!0,show_compare:!0,title_size:`small`,show_name:!0,day_timeline:!0,loop:!0,tap_fullscreen:!0,one_per_day:!1,daily_time:`12:00:00`},ir={decimals:1,show_icon:!1,graph:!1},ar=e=>e==null||e===``;function or(e,t){let n={};for(let[t,r]of Object.entries(e))ar(r)||(n[t]=r);for(let[e,r]of Object.entries(t))e in n||(n[e]=r);return n}function sr(e,t){let n={...t},r={};for(let[t,i]of Object.entries(e))ar(i)||t in n&&n[t]===i||(r[t]=i);return r}function L(e){return or(e,I)}function cr(e){let t=e.graph_hours??I.graph_hours,n=sr(e,I);for(let r of[`entities`,`entities_left`]){let i=e[r];i!==void 0&&(i.length===0?delete n[r]:n[r]=i.map(e=>ur(e,t)))}let{type:r,...i}=n;return{type:r,...i}}function lr(e,t){return or(e,{...ir,graph_hours:t})}function ur(e,t){let{entity:n,...r}=sr(e,{...ir,graph_hours:t});return{entity:e.entity??``,...r}}function dr(e,t){return e.graph_hours??t.graph_hours}var ei=/* @__PURE__ */ new Map;function ti(e,t){let n=`${e}|${JSON.stringify(t)}`,r=ei.get(n);return r===void 0&&(r=new Intl.DateTimeFormat(e,t),ei.set(n,r)),r}function ni(e,t){return ti(`en-CA`,{timeZone:t,year:`numeric`,month:`2-digit`,day:`2-digit`}).format(/* @__PURE__ */ new Date(e*1e3))}function R(e,t){let n=ti(`en-GB`,{timeZone:t,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hour12:!1}).formatToParts(/* @__PURE__ */ new Date(e*1e3)),r=0,i=0,a=0;for(let e of n)e.type===`hour`?r=Number(e.value):e.type===`minute`?i=Number(e.value):e.type===`second`&&(a=Number(e.value));return r===24&&(r=0),r*3600+i*60+a}var ri=21600;function ii(e,t,n,r){let i=[],a=n-1,o=n=>ni(e+n*t,r),s=Math.max(1,Math.floor(ri/t)),c=0,l=o(0);for(;c<a;){let n=Math.min(c+s,a),r=o(n);if(r!==l){let a=c,s=n,u=r;for(;s-a>1;){let e=Math.floor((a+s)/2),t=o(e);t===l?a=e:(s=e,u=t)}i.push({position:s,slot:e+s*t,date:u})}c=n,l=r}return i}function ai(e,t,n,r){if(e.t0===null||e.count===0)return[];let i=r>=560?`long`:r>=380?`short`:`date`,a=i===`long`?110:i===`short`?78:58,o=ii(e.t0,e.step,e.count,t),s=function(e,t,n){let r=Math.max(1,Math.floor(t/n));return Math.max(1,Math.ceil(e/r))}(o.length,r,a),c=Math.max(1,e.count-1);return o.map((e,r)=>{let a=e.date.endsWith(`-01`),o=a||r%s===0;return{position:e.position,left:e.position/c*100,label:o?function(e,t,n,r){let i={timeZone:t,day:`2-digit`,month:`2-digit`};return r===`long`&&(i.weekday=`long`),r===`short`&&(i.weekday=`short`),ti(n,i).format(/* @__PURE__ */ new Date(e*1e3))}(e.slot,t,n,i):``,isMonthStart:a}})}var oi=[600,900,1800,3600,7200,10800,21600,43200],si=[600,900,1800,3600,7200,10800,14400,21600,43200],ci=9,li=46;function ui(e,t,n){if(e<=0)return null;let r=e/Math.max(2,Math.floor(n/ci));for(let e of oi)if(e>=r&&e>=t)return e;return null}function di(e,t,n,r){if(e.t0===null||e.count===0)return[];let i=e.t0,a=Math.max(1,e.count-1),o=i+a*e.step,s=ui(o-i,e.step,r);if(s===null)return[];let c=r/(o-i),l=si.find(e=>e%s===0&&e*c>=li)??43200,u=[],d=R(i,t)%s,f=d===0?i:i+(s-d),p=-1/0;for(let c=0;f<=o&&c<4096;c++){let o=R(f,t),c=o%s;if(c===0){let s=Math.round((f-i)/e.step),c=s/a*100,d=c/100*r,m=``;o%l===0&&d-p>=li&&(m=ta(f,t,n),p=d),u.push({position:s,left:c,label:m})}f+=s-c}return u}function ea(e,t,n,r=!1){return ti(n,{timeZone:t,weekday:`short`,day:`2-digit`,month:`2-digit`,hour:`2-digit`,minute:`2-digit`,...r?{timeZoneName:`short`}:{}}).format(/* @__PURE__ */ new Date(e*1e3))}function ta(e,t,n){return ti(n,{timeZone:t,hour:`2-digit`,minute:`2-digit`}).format(/* @__PURE__ */ new Date(e*1e3))}function na(e,t,n){if(e.t0===null||e.count===0)return[];let r=e.t0,i=[{position:0,date:ni(r,n)},...ii(r,e.step,e.count,n)];return i.map((n,r)=>{let a=(i[r+1]?.position??e.count)-1,o=0;for(let e=n.position;e<=a;e++)o+=t[e]??0;return{date:n.date,from:n.position,to:a,frames:o}})}function z(e,t){let n=0,r=e.length-1;for(;n<=r;){let i=n+r>>1,a=e[i];if(t<a.from)r=i-1;else if(t>a.to)n=i+1;else return i}return-1}function B(e,t,n){for(let r=t;r>=0&&r<e.length;r+=n)if(e[r].frames>0)return r;return-1}function ra(e,t){let n=e.findIndex(e=>e.date>=t&&e.frames>0);return n>=0?n:B(e,e.length-1,-1)}function V(e,t,n,r){let i=r===1?t:n;for(let a=i;a>=t&&a<=n;a+=r)if(e[a])return a;return null}function ia(e,t,n){let r=V(e,t,n,1),i=V(e,t,n,-1);return r===null||i===null?null:{first:r,last:i}}function aa(e,t,n,r,i){let a=V(e,t+Math.max(1,n),r.to,1);if(a!==null)return a;let o=ia(e,r.from,r.to);return o===null?null:o.last>t?o.last:i?o.first:null}function H(e){if(typeof e==`number`)return H(U(e<1440?e*60:e));if(typeof e!=`string`)return null;let t=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(e.trim());if(t===null)return null;let[n=0,r=0,i=0]=t.slice(1).map(e=>Number(e??0));return n<24&&r<60&&i<60?n*3600+r*60+i:null}function U(e){let t=e=>String(e).padStart(2,`0`);return`${t(Math.floor(e/3600))}:${t(Math.floor(e%3600/60))}`}function oa(e,t,n){let r=e+t-R(e,n),i=t-R(r,n),a=r+i-Math.round(i/86400)*86400;return R(a,n)===t?a:r}var sa=7200;function ca(e,t,n,r,i){let a=new Uint8Array(t.length);if(e.t0===null)return a;let o=Math.max(sa,e.step)/e.step;for(let s of n){if(s.frames===0)continue;let n=(oa(e.t0+s.from*e.step,r,i)-e.t0)/e.step,c=V(t,s.from,Math.min(Math.floor(n),s.to),-1),l=V(t,Math.max(Math.ceil(n),s.from),s.to,1),u=c===null||l!==null&&l-n<n-c?l:c;u!==null&&Math.abs(u-n)<=o&&(a[u]=1)}return a}function la(e,t,n){let r=(n,r)=>{let i=V(e,n,Math.min(t,r),-1),a=V(e,Math.max(t,n),r,1);return i===null||a===null?i??a:a-t<t-i?a:i};return(n&&r(n.from,n.to))??r(0,e.length-1)}function ua(e,t,n,r,i){if(e.t0===null)return n.from;let a=R(e.t0+r*e.step,i),o=oa(e.t0+n.from*e.step,a,i),s=Math.min(Math.max(Math.round((o-e.t0)/e.step),n.from),n.to);return V(t,s,n.to,1)??V(t,n.from,s,-1)??n.from}function da(e,t,n){if(e.t0===null)return e;let r=[];for(let[i,a]of e.gaps){let e=Math.max(i,t),o=Math.min(i+a,n+1);o>e&&r.push([e-t,o-e])}return{...e,t0:e.t0+t*e.step,count:n-t+1,gaps:r}}var eo=[{name:`camera_entity`,required:!0,selector:{entity:{filter:{domain:`camera`,integration:`webcam_timelapse`}}}},{name:`title`,selector:{text:{}}},{name:`title_size`,selector:{select:{mode:`dropdown`,options:[`small`,`medium`,`large`].map(e=>({value:e,label:`editor.sizes.${e}`}))}}},{name:`show_name`,selector:{boolean:{}}}],to=[{id:`right`,icon:`mdi:dock-right`},{id:`left`,icon:`mdi:dock-left`},{id:`graphs`,icon:`mdi:chart-line`},{id:`timeline`,icon:`mdi:timeline-clock-outline`},{id:`playback`,icon:`mdi:play-circle-outline`}],no={graphs:[{name:`show_graph`,selector:{boolean:{}}},{name:`graph_hours`,selector:{number:{min:1,max:336,mode:`slider`,unit_of_measurement:`h`}},visible:e=>e.show_graph}],timeline:[{name:`day_timeline`,selector:{boolean:{}}},{name:`one_per_day`,selector:{boolean:{}}},{name:`daily_time`,selector:{time:{no_second:!0}}},{name:`show_dayticks`,selector:{boolean:{}}},{name:`show_sun`,selector:{boolean:{}}},{name:`show_timezone`,selector:{boolean:{}}}],playback:[{name:`speed`,selector:{select:{mode:`dropdown`,options:rr.map(e=>({value:e,label:`${e}x`}))}}},{name:`autoplay`,selector:{boolean:{}}},{name:`loop`,selector:{boolean:{}}},{name:`tap_fullscreen`,selector:{boolean:{}}},{name:`deflicker`,selector:{number:{min:0,max:100,step:5,mode:`slider`}}},{name:`show_compare`,selector:{boolean:{}}},{name:`show_export`,selector:{boolean:{}}}]},W={right:{rows:`entities`,title:`overlay_title`},left:{rows:`entities_left`,title:`overlay_title_left`}};function ro(e,t){return[{name:`entity`,required:!0,selector:{entity:{}}},{type:`grid`,schema:[{name:`name`,selector:{text:{}}},{name:`unit`,selector:{text:{}}}]},{name:`decimals`,selector:{number:{min:0,max:4,mode:`box`}}},{name:`show_icon`,selector:{boolean:{}}},{name:`graph`,selector:{boolean:{}}},...e.graph===!0&&t.show_graph?[{name:`graph_hours`,selector:{number:{min:1,max:8760,mode:`box`,unit_of_measurement:`h`}}}]:[]]}function io(e,t,n){let r=L(t);switch(e){case`right`:case`left`:{let t=W[e],i=(r[t.rows]??[]).filter(e=>e.entity),a=i.length===0?n(`editor.summary.values_none`):i.length===1?n(`editor.summary.values_one`):n(`editor.summary.values_many`,String(i.length)),o=r[t.title]?.trim();return i.length>0&&o?`${o} · ${a}`:a}case`graphs`:return r.show_graph?n(`editor.summary.graph_window`,String(r.graph_hours)):n(`editor.summary.hidden`);case`timeline`:{let e=[r.show_dayticks?n(`editor.summary.day_marks`):null,r.show_sun?n(`editor.summary.nights`):null].filter(e=>e!==null);return[r.one_per_day?n(`editor.summary.one_per_day`,U(H(r.daily_time)??0)):r.day_timeline?n(`editor.summary.one_day`):n(`editor.summary.whole_archive`),e.length>0?e.join(` · `):n(`editor.summary.no_marks`)].join(` · `)}case`playback`:return[`${r.speed}x`,r.autoplay?n(`editor.summary.autoplay`):null,r.loop?n(`editor.summary.loops`):null,r.show_export?n(`editor.summary.export_on`):n(`editor.summary.export_off`)].filter(e=>e!==null).join(` · `)}}var ao={en:{common:{entity_unavailable:`Entity not available: {entity}`},empty:{no_frames:`No frames archived yet.`,first_soon:`The first one appears at the next capture.`,frame_failed:`This frame could not be loaded.`,index_failed:`Could not load the timeline.`},badge:{live:`LIVE`,gap:`NO IMAGE`},controls:{play:`Play`,pause:`Pause`,previous:`Previous frame`,next:`Next frame`,speed:`Playback speed {v}x`,now:`Jump to now`,previous_day:`Previous day`,next_day:`Next day`,day:`Day`,fullscreen_close:`Close full screen`,loop_on:`Repeat the day`,loop_off:`Stop at the end of the day`,daily_on:`Show one picture per day`,daily_off:`Show all pictures`,daily_time:`Time of day`},daily:{label:`One picture per day at`,none:`No day has a picture within two hours of {v}. Choose another time.`},compare:{open:`Compare two dates`,close:`Stop comparing`,divider:`Divider between the two pictures`,sides:`Which picture the timeline moves`,left:`Left picture: {v}`,right:`Right picture: {v}`,pick:`Move this picture with the timeline`},track:{label:`Timeline position`},spark:{range:`Range {v}`,flat:`No change`},error:{no_camera:`You need to pick a camera in the card configuration.`},editor:{camera_entity:`Camera`,title:`Title`,show_dayticks:`Show day markers`,show_graph:`Show graphs`,show_sun:`Mark night`,show_timezone:`Show the timezone`,autoplay:`Play automatically`,speed:`Speed`,graph_hours:`Graph window`,overlay_right_hint:`Values shown over the image are read at the moment you scrub to, not the current ones.`,overlay_left_hint:`A second block on the other side of the picture. Leave it empty for one block on the right.`,add_entity:`Add entity`,entity:`Entity`,name:`Label`,unit:`Unit`,decimals:`Decimals`,color:`Colour`,graph:`Graph`,move_up:`Move up`,move_down:`Move down`,remove:`Remove`,helper:{camera_entity:`Only cameras created by this integration have an archive to scrub.`,graph_hours:`How much history the sparkline shows around the playhead.`,autoplay:`Ignored when your system asks for reduced motion.`,deflicker:`Evens out cloud-driven brightness jumps during playback. 0 turns it off.`,overlay_title:`Shown above the readings. Leave empty for no heading.`,overlay_title_left:`Shown above the readings. Leave empty for no heading.`,show_sun:`Shades the hours between sunset and sunrise on the timeline and the graphs, using your Home Assistant location.`,show_timezone:`Adds the timezone to the date and time, on the picture and in exported videos. The card shows Home Assistant's timezone, not your browser's.`,show_export:`Adds an export button to the player bar. The video is rendered by Home Assistant and saved to the media folder.`,show_compare:`Adds a button that puts two dates on one picture, with a divider to drag between them.`,day_timeline:`The scrubber covers the chosen day, with a date picker and day arrows. Off: one scrubber across the whole archive.`,one_per_day:`Starts with one picture per day, always from the same time of day. The calendar button on the card switches it on and off.`,daily_time:`Days without a picture within two hours of this time are skipped.`,loop:`At the end of the day (or the archive) playback starts again from its first frame.`,tap_fullscreen:`Off: a tap on the picture opens the camera's dialog.`,show_name:`Shown when no title is set.`},deflicker:`Smooth brightness`,show_icon:`Show icon`,overlay_title:`Heading`,overlay_title_left:`Heading`,show_export:`Offer video export`,show_compare:`Offer the before and after comparison`,groups:{right:`Readings on the right`,left:`Readings on the left`,graphs:`Graphs`,timeline:`Timeline`,playback:`Playback`},summary:{values_none:`No readings`,values_one:`1 reading`,values_many:`{v} readings`,graph_window:`{v} h of history`,hidden:`Hidden`,day_marks:`Day markers`,nights:`Nights shaded`,no_marks:`No markers`,autoplay:`Plays automatically`,export_on:`Video export`,export_off:`No video export`,one_day:`One day`,one_per_day:`One picture per day at {v}`,whole_archive:`Whole archive`,loops:`Loops`},new_entity:`New entity`,color_default:`Theme accent colour`,color_reset:`Use default colour`,row_helper:{show_icon:`Uses the entity's own icon from Home Assistant.`,graph_hours:`Follows the card's graph window unless you change it.`},day_timeline:`One day at a time`,one_per_day:`One picture per day`,daily_time:`Time for one picture per day`,loop:`Loop`,tap_fullscreen:`Tap for full screen`,title_size:`Title size`,show_name:`Show the camera name`,sizes:{small:`Small`,medium:`Medium`,large:`Large`}},actions:{show_camera:`Show camera details`,show_entity:`Show details for {v}`,hide_readings:`Hide readings`,show_readings:`Show readings`,show_fullscreen:`Show full screen`,close_fullscreen:`Close full screen`},export:{open:`Export video`,close:`Close export`,from:`From`,to:`To`,start_here:`Start at this frame`,end_here:`End at this frame`,preset_hours:`Last {v} h`,preset_days:`Last {v} d`,preset_all:`Everything`,fps:`Frames per second`,timestamp:`Date and time`,readings:`Sensor readings`,summary_empty:`No frames in this range.`,start:`Export`,cancel:`Cancel`,preparing:`Preparing…`,running:`Encoding frame {done} of {total}`,done:`Video ready`,saved:`Saved as {v}`,watch:`Watch`,download:`Download`,player:`Exported video`,close_video:`Close video`,cancelled:`Export cancelled.`,band:`Range selected for export`,error:{export_running:`An export is already running for this camera.`,export_no_frames:`There are no frames in that range.`,export_bad_range:`The end of the range is before its start.`,export_cancelled:`Export cancelled.`,export_low_disk:`There is not enough free space in the media folder.`,export_ffmpeg_missing:`ffmpeg was not found on this Home Assistant, so the video could not be encoded.`,export_ffmpeg_failed:`ffmpeg could not encode the video. The Home Assistant log has the details.`,export_failed:`The export failed. The Home Assistant log has the details.`,entry_not_loaded:`This camera is not loaded right now. Try again once it has started.`,unknown:`The export could not be started.`},size:`Size`,size_value:`{v} % of the width`,position:`Position`,block_left:`Left block`,block_right:`Right block`,positions:{left:`Left`,right:`Right`,top:`Top`,bottom:`Bottom`},folder:`Videos are saved in {v}`,browse:`Open in media browser`,every:`Frames used`,every_all:`All`,every_n:`1 in {v}`,every_hint:`The timelapse runs faster, the video gets shorter and the file smaller.`,daily:`One picture per day around {v}, as on the card.`,format:`Format`,aspects:{native:`As camera`,"16_9":`Landscape`,"9_16":`Portrait`,"1_1":`Square`},format_native:`The video keeps the camera's shape.`,format_same:`Matches the camera's shape, so nothing is cropped.`,format_crop:`Only the camera picture is cropped. The date and readings are laid out again in the new shape. Drag the frame in the picture to move the crop.`,crop:`Crop position`,crop_center:`Center`,crop_middle:`Middle`,soft_crop:`This crop is only {v} pixels and looks soft on a phone. For a sharper video, pick a larger width under “Resize to” in the camera's settings.`,sizes_hint:`This format keeps its own sizes, so the readings stay legible on a phone.`,frames:`Frames`,length:`Length`,file_size:`File size`,about:`about {v}`,size_estimate:`Estimated: between {low} and {high}. A lot of movement in the picture makes the file larger.`,low_disk:`Only {v} is free in the media folder. Choose a shorter range or fewer frames.`}},de:{common:{entity_unavailable:`Entität nicht verfügbar: {entity}`},empty:{no_frames:`Noch keine Bilder gespeichert.`,first_soon:`Das erste erscheint bei der nächsten Aufnahme.`,frame_failed:`Dieses Bild konnte nicht geladen werden.`,index_failed:`Die Zeitleiste konnte nicht geladen werden.`},badge:{live:`LIVE`,gap:`KEIN BILD`},controls:{play:`Abspielen`,pause:`Pause`,previous:`Vorheriges Bild`,next:`Nächstes Bild`,speed:`Wiedergabegeschwindigkeit {v}x`,now:`Zur Gegenwart springen`,previous_day:`Vorheriger Tag`,next_day:`Nächster Tag`,day:`Tag`,fullscreen_close:`Vollbild schließen`,loop_on:`Tag wiederholen`,loop_off:`Am Ende des Tages anhalten`,daily_on:`Ein Bild pro Tag zeigen`,daily_off:`Alle Bilder zeigen`,daily_time:`Uhrzeit`},daily:{label:`Ein Bild pro Tag um`,none:`Kein Tag hat ein Bild im Umkreis von zwei Stunden um {v}. Wähle eine andere Uhrzeit.`},compare:{open:`Zwei Zeitpunkte vergleichen`,close:`Vergleich beenden`,divider:`Trennlinie zwischen den beiden Bildern`,sides:`Welches Bild die Zeitleiste bewegt`,left:`Linkes Bild: {v}`,right:`Rechtes Bild: {v}`,pick:`Dieses Bild mit der Zeitleiste bewegen`},track:{label:`Position auf der Zeitleiste`},spark:{range:`Spanne {v}`,flat:`Unverändert`},error:{no_camera:`Bitte wähle in der Kartenkonfiguration eine Kamera aus.`},editor:{camera_entity:`Kamera`,title:`Titel`,show_dayticks:`Tagesmarkierungen anzeigen`,show_graph:`Diagramme anzeigen`,show_sun:`Nacht markieren`,show_timezone:`Zeitzone anzeigen`,autoplay:`Automatisch abspielen`,speed:`Geschwindigkeit`,graph_hours:`Diagramm-Zeitraum`,overlay_right_hint:`Die Werte über dem Bild gehören zu dem Zeitpunkt, zu dem du scrollst – nicht zur Gegenwart.`,overlay_left_hint:`Ein zweiter Block auf der anderen Seite des Bildes. Leer lassen, dann bleibt es bei einem Block rechts.`,add_entity:`Entität hinzufügen`,entity:`Entität`,name:`Bezeichnung`,unit:`Einheit`,decimals:`Nachkommastellen`,color:`Farbe`,graph:`Diagramm`,move_up:`Nach oben`,move_down:`Nach unten`,remove:`Entfernen`,helper:{camera_entity:`Nur Kameras dieser Integration haben ein Archiv zum Durchblättern.`,graph_hours:`Wie viel Verlauf die Sparkline rund um die Position zeigt.`,autoplay:`Wird ignoriert, wenn dein System reduzierte Bewegung anfordert.`,deflicker:`Gleicht wolkenbedingte Helligkeitssprünge bei der Wiedergabe aus. 0 schaltet es ab.`,overlay_title:`Wird über den Messwerten angezeigt. Leer lassen für keine Überschrift.`,overlay_title_left:`Wird über den Messwerten angezeigt. Leer lassen für keine Überschrift.`,show_sun:`Hinterlegt die Stunden zwischen Sonnenuntergang und Sonnenaufgang in der Zeitleiste und in den Diagrammen, nach dem Standort deines Home Assistant.`,show_timezone:`Ergänzt Datum und Uhrzeit um die Zeitzone, auf dem Bild und in exportierten Videos. Die Karte zeigt die Zeitzone von Home Assistant, nicht die deines Browsers.`,show_export:`Fügt der Wiedergabeleiste eine Export-Schaltfläche hinzu. Das Video wird von Home Assistant gerendert und im Medienordner gespeichert.`,show_compare:`Fügt eine Schaltfläche hinzu, die zwei Zeitpunkte in einem Bild zeigt, mit einer Trennlinie zum Verschieben.`,day_timeline:`Der Zeitregler umfasst den gewählten Tag, mit Datumsauswahl und Tagespfeilen. Aus: ein Zeitregler über das ganze Archiv.`,one_per_day:`Startet mit einem Bild pro Tag, immer zur gleichen Uhrzeit. Die Kalender-Schaltfläche auf der Karte schaltet es ein und aus.`,daily_time:`Tage ohne Bild im Umkreis von zwei Stunden um diese Uhrzeit werden übersprungen.`,loop:`Am Ende des Tages (oder des Archivs) beginnt die Wiedergabe wieder beim ersten Bild.`,tap_fullscreen:`Aus: Antippen des Bildes öffnet den Dialog der Kamera.`,show_name:`Wird gezeigt, wenn kein Titel gesetzt ist.`},deflicker:`Helligkeit glätten`,show_icon:`Symbol anzeigen`,overlay_title:`Überschrift`,overlay_title_left:`Überschrift`,show_export:`Videoexport anbieten`,show_compare:`Vorher-nachher-Vergleich anbieten`,groups:{right:`Messwerte rechts`,left:`Messwerte links`,graphs:`Diagramme`,timeline:`Zeitleiste`,playback:`Wiedergabe`},summary:{values_none:`Keine Werte`,values_one:`1 Wert`,values_many:`{v} Werte`,graph_window:`{v} h Verlauf`,hidden:`Ausgeblendet`,day_marks:`Tagesmarkierungen`,nights:`Nächte markiert`,no_marks:`Ohne Markierungen`,autoplay:`Startet automatisch`,export_on:`Videoexport`,export_off:`Ohne Videoexport`,one_day:`Ein Tag`,one_per_day:`Ein Bild pro Tag um {v}`,whole_archive:`Ganzes Archiv`,loops:`Endlos`},new_entity:`Neue Entität`,color_default:`Akzentfarbe des Designs`,color_reset:`Standardfarbe verwenden`,row_helper:{show_icon:`Verwendet das Symbol der Entität aus Home Assistant.`,graph_hours:`Folgt dem Diagramm-Zeitraum der Karte, solange du ihn hier nicht änderst.`},day_timeline:`Ein Tag auf einmal`,one_per_day:`Ein Bild pro Tag`,daily_time:`Uhrzeit für ein Bild pro Tag`,loop:`Endlos abspielen`,tap_fullscreen:`Antippen für Vollbild`,title_size:`Titelgröße`,show_name:`Kameranamen zeigen`,sizes:{small:`Klein`,medium:`Mittel`,large:`Groß`}},actions:{show_camera:`Kameradetails anzeigen`,show_entity:`Details für {v} anzeigen`,hide_readings:`Messwerte ausblenden`,show_readings:`Messwerte einblenden`,show_fullscreen:`Im Vollbild zeigen`,close_fullscreen:`Vollbild schließen`},export:{open:`Video exportieren`,close:`Export schließen`,from:`Von`,to:`Bis`,start_here:`Bei diesem Bild beginnen`,end_here:`Bei diesem Bild enden`,preset_hours:`Letzte {v} h`,preset_days:`Letzte {v} T`,preset_all:`Alles`,fps:`Bilder pro Sekunde`,timestamp:`Datum und Uhrzeit`,readings:`Sensorwerte`,summary_empty:`Keine Bilder in diesem Zeitraum.`,start:`Exportieren`,cancel:`Abbrechen`,preparing:`Wird vorbereitet…`,running:`Bild {done} von {total} wird kodiert`,done:`Video fertig`,saved:`Gespeichert als {v}`,watch:`Ansehen`,download:`Herunterladen`,player:`Exportiertes Video`,close_video:`Video schließen`,cancelled:`Export abgebrochen.`,band:`Für den Export gewählter Zeitraum`,error:{export_running:`Für diese Kamera läuft bereits ein Export.`,export_no_frames:`In diesem Zeitraum gibt es keine Bilder.`,export_bad_range:`Das Ende des Zeitraums liegt vor seinem Anfang.`,export_cancelled:`Export abgebrochen.`,export_low_disk:`Im Medienordner ist nicht genug Speicherplatz frei.`,export_ffmpeg_missing:`ffmpeg wurde auf diesem Home Assistant nicht gefunden, daher konnte das Video nicht kodiert werden.`,export_ffmpeg_failed:`ffmpeg konnte das Video nicht kodieren. Details stehen im Home-Assistant-Protokoll.`,export_failed:`Der Export ist fehlgeschlagen. Details stehen im Home-Assistant-Protokoll.`,entry_not_loaded:`Diese Kamera ist gerade nicht geladen. Versuche es erneut, sobald sie gestartet ist.`,unknown:`Der Export konnte nicht gestartet werden.`},size:`Größe`,size_value:`{v} % der Breite`,position:`Position`,block_left:`Linker Block`,block_right:`Rechter Block`,positions:{left:`Links`,right:`Rechts`,top:`Oben`,bottom:`Unten`},folder:`Videos werden gespeichert in {v}`,browse:`Im Medienbrowser öffnen`,every:`Verwendete Bilder`,every_all:`Alle`,every_n:`Jedes {v}.`,every_hint:`Der Zeitraffer läuft schneller, das Video wird kürzer und die Datei kleiner.`,daily:`Ein Bild pro Tag gegen {v}, wie auf der Karte.`,format:`Format`,aspects:{native:`Wie Kamera`,"16_9":`Querformat`,"9_16":`Hochformat`,"1_1":`Quadrat`},format_native:`Das Video behält das Format der Kamera.`,format_same:`Entspricht dem Format der Kamera, es wird nichts zugeschnitten.`,format_crop:`Nur das Kamerabild wird zugeschnitten. Datum und Sensorwerte ordnen sich im neuen Format neu an. Zieh den Rahmen im Bild, um den Ausschnitt zu verschieben.`,crop:`Bildausschnitt`,crop_center:`Zentrieren`,crop_middle:`Mitte`,soft_crop:`Dieser Ausschnitt hat nur {v} Pixel und wirkt am Handy unscharf. Für schärfere Videos wähle in den Einstellungen der Kamera unter „Verkleinern auf“ eine größere Breite.`,sizes_hint:`Dieses Format merkt sich eigene Größen, damit die Werte auch am Handy lesbar bleiben.`,frames:`Bilder`,length:`Länge`,file_size:`Dateigröße`,about:`etwa {v}`,size_estimate:`Geschätzt: zwischen {low} und {high}. Viel Bewegung im Bild macht die Datei größer.`,low_disk:`Im Medienordner sind nur {v} frei. Wähle einen kürzeren Zeitraum oder weniger Bilder.`}},nl:{common:{entity_unavailable:`Entiteit niet beschikbaar: {entity}`},empty:{no_frames:`Er zijn nog geen beelden opgeslagen.`,first_soon:`Het eerste beeld verschijnt bij de volgende opname.`,frame_failed:`Dit beeld kon niet worden geladen.`,index_failed:`De tijdlijn kon niet worden geladen.`},badge:{live:`LIVE`,gap:`GEEN BEELD`},controls:{play:`Afspelen`,pause:`Pauzeren`,previous:`Vorig beeld`,next:`Volgend beeld`,speed:`Afspeelsnelheid {v}×`,now:`Naar nu`,previous_day:`Vorige dag`,next_day:`Volgende dag`,day:`Dag`,fullscreen_close:`Volledig scherm sluiten`,loop_on:`Dag herhalen`,loop_off:`Stoppen aan het eind van de dag`,daily_on:`Eén beeld per dag tonen`,daily_off:`Alle beelden tonen`,daily_time:`Tijdstip`},daily:{label:`Eén beeld per dag om`,none:`Geen enkele dag heeft een beeld binnen twee uur van {v}. Kies een ander tijdstip.`},compare:{open:`Twee momenten vergelijken`,close:`Vergelijking sluiten`,divider:`Scheidingslijn tussen de twee beelden`,sides:`Welk beeld de tijdlijn verplaatst`,left:`Linkerbeeld: {v}`,right:`Rechterbeeld: {v}`,pick:`Dit beeld met de tijdlijn verplaatsen`},track:{label:`Positie op de tijdlijn`},spark:{range:`Bereik {v}`,flat:`Geen verandering`},error:{no_camera:`Kies een camera in de kaartinstellingen.`},editor:{camera_entity:`Camera`,title:`Titel`,show_dayticks:`Dagmarkeringen tonen`,show_graph:`Grafieken tonen`,show_sun:`Nacht markeren`,show_timezone:`Tijdzone tonen`,autoplay:`Automatisch afspelen`,speed:`Snelheid`,graph_hours:`Periode voor grafieken`,overlay_right_hint:`De metingen op het beeld horen bij het gekozen tijdstip op de tijdlijn.`,overlay_left_hint:`Plaats een tweede blok aan de linkerkant van het beeld. Laat dit leeg om alleen rechts een blok te tonen.`,add_entity:`Entiteit toevoegen`,entity:`Entiteit`,name:`Label`,unit:`Eenheid`,decimals:`Decimalen`,color:`Kleur`,graph:`Grafiek`,move_up:`Omhoog`,move_down:`Omlaag`,remove:`Verwijderen`,helper:{camera_entity:`Alleen camera’s die via deze integratie zijn toegevoegd, hebben een beeldarchief.`,graph_hours:`Hoeveel geschiedenis de grafiek rond het gekozen tijdstip toont.`,autoplay:`Automatisch afspelen is uitgeschakeld als je systeem om minder beweging vraagt.`,deflicker:`Verzacht plotselinge helderheidsverschillen door wolken tijdens het afspelen. Kies 0 om dit uit te schakelen.`,overlay_title:`Verschijnt boven de metingen. Laat leeg om de kop weg te laten.`,overlay_title_left:`Verschijnt boven de metingen. Laat leeg om de kop weg te laten.`,show_sun:`Markeert op de tijdlijn en in de grafieken de uren tussen zonsondergang en zonsopgang op je Home Assistant-locatie.`,show_timezone:`Voegt de tijdzone toe aan de datum en tijd, op het beeld en in geëxporteerde video's. De kaart toont de tijdzone van Home Assistant, niet die van je browser.`,show_export:`Voegt een exportknop toe aan de afspeelbalk. Home Assistant maakt de video en slaat deze op in de mediamap.`,show_compare:`Voegt een knop toe die twee momenten in één beeld toont, met een scheidingslijn die je kunt verslepen.`,day_timeline:`De tijdlijn toont de gekozen dag, met een datumkiezer en pijlen om van dag te wisselen. Schakel dit uit om het hele archief op één tijdlijn te tonen.`,one_per_day:`Begint met één beeld per dag, altijd rond hetzelfde tijdstip. De kalenderknop op de kaart zet dit aan en uit.`,daily_time:`Dagen zonder beeld binnen twee uur van dit tijdstip worden overgeslagen.`,loop:`Aan het eind van de dag of het archief begint het afspelen weer bij het eerste beeld.`,tap_fullscreen:`Als dit uitstaat, opent een tik op het beeld de cameradetails.`,show_name:`Wordt getoond als er geen titel is ingesteld.`},deflicker:`Helderheidsverschillen verzachten`,show_icon:`Pictogram tonen`,overlay_title:`Kop`,overlay_title_left:`Kop`,show_export:`Video-export aanbieden`,show_compare:`Voor-en-navergelijking aanbieden`,groups:{right:`Metingen rechts`,left:`Metingen links`,graphs:`Grafieken`,timeline:`Tijdlijn`,playback:`Afspelen`},summary:{values_none:`Geen metingen`,values_one:`1 meting`,values_many:`{v} metingen`,graph_window:`{v} uur geschiedenis`,hidden:`Verborgen`,day_marks:`Dagmarkeringen`,nights:`Nachten gemarkeerd`,no_marks:`Geen markeringen`,autoplay:`Speelt automatisch af`,export_on:`Video-export`,export_off:`Geen video-export`,one_day:`Eén dag`,one_per_day:`Eén beeld per dag om {v}`,whole_archive:`Hele archief`,loops:`Wordt herhaald`},new_entity:`Nieuwe entiteit`,color_default:`Accentkleur van thema`,color_reset:`Standaardkleur gebruiken`,row_helper:{show_icon:`Gebruikt het pictogram van de entiteit in Home Assistant.`,graph_hours:`Gebruikt de periode voor grafieken van de kaart, tenzij je die hier aanpast.`},day_timeline:`Eén dag tegelijk`,one_per_day:`Eén beeld per dag`,daily_time:`Tijdstip voor één beeld per dag`,loop:`Herhalen`,tap_fullscreen:`Tik voor volledig scherm`,title_size:`Titelgrootte`,show_name:`Cameranaam tonen`,sizes:{small:`Klein`,medium:`Normaal`,large:`Groot`}},actions:{show_camera:`Cameradetails tonen`,show_entity:`Details voor {v} tonen`,hide_readings:`Metingen verbergen`,show_readings:`Metingen tonen`,show_fullscreen:`Volledig scherm openen`,close_fullscreen:`Volledig scherm sluiten`},export:{open:`Video exporteren`,close:`Export sluiten`,from:`Van`,to:`Tot`,start_here:`Bij dit beeld beginnen`,end_here:`Bij dit beeld eindigen`,preset_hours:`Afgelopen {v} uur`,preset_days:`Afgelopen {v} dagen`,preset_all:`Alles`,fps:`Beelden per seconde`,timestamp:`Datum en tijd`,readings:`Sensormetingen`,summary_empty:`Geen beelden in deze periode.`,start:`Exporteren`,cancel:`Annuleren`,preparing:`Bezig met voorbereiden…`,running:`Beeld {done} van {total} wordt gecodeerd`,done:`Video klaar`,saved:`Opgeslagen als {v}`,watch:`Bekijken`,download:`Downloaden`,player:`Geëxporteerde video`,close_video:`Video sluiten`,cancelled:`Export geannuleerd.`,band:`Geselecteerde periode voor export`,error:{export_running:`Voor deze camera loopt al een export.`,export_no_frames:`Er zijn geen beelden in deze periode.`,export_bad_range:`De eindtijd ligt vóór de begintijd.`,export_cancelled:`Export geannuleerd.`,export_low_disk:`Er is onvoldoende vrije ruimte in de mediamap.`,export_ffmpeg_missing:`ffmpeg is niet gevonden op deze Home Assistant-installatie. De video kon daardoor niet worden gecodeerd.`,export_ffmpeg_failed:`ffmpeg kon de video niet coderen. Bekijk het Home Assistant-logboek voor details.`,export_failed:`De export is mislukt. Bekijk het Home Assistant-logboek voor details.`,entry_not_loaded:`Deze camera is momenteel niet geladen. Probeer het opnieuw zodra de camera is gestart.`,unknown:`De export kon niet worden gestart.`},size:`Grootte`,size_value:`{v}% van de breedte`,position:`Positie`,block_left:`Linkerblok`,block_right:`Rechterblok`,positions:{left:`Links`,right:`Rechts`,top:`Boven`,bottom:`Onder`},folder:`Video’s worden opgeslagen in {v}`,browse:`Openen in de mediabrowser`,every:`Gebruikte beelden`,every_all:`Alle`,every_n:`1 op de {v}`,every_hint:`De timelapse speelt sneller af, de video duurt korter en het bestand wordt kleiner.`,daily:`Eén beeld per dag rond {v}, zoals op de kaart.`,format:`Beeldverhouding`,aspects:{native:`Zoals camera`,"16_9":`Liggend`,"9_16":`Staand`,"1_1":`Vierkant`},format_native:`De video behoudt de oorspronkelijke beeldverhouding van de camera.`,format_same:`Deze beeldverhouding komt overeen met die van de camera. Het beeld blijft volledig zichtbaar.`,format_crop:`Het camerabeeld wordt bijgesneden. De datum en metingen krijgen een nieuwe plek in de uitsnede. Versleep het kader in het beeld om de uitsnede te verplaatsen.`,crop:`Positie van uitsnede`,crop_center:`Centreren`,crop_middle:`Midden`,soft_crop:`Deze uitsnede is maar {v} pixels breed en kan er onscherp uitzien op een telefoon. Kies voor een scherpere video een grotere breedte bij ‘Breedte aanpassen naar’ in de camera-instellingen.`,sizes_hint:`Deze beeldverhouding gebruikt eigen afmetingen, zodat de metingen leesbaar blijven op een telefoon.`,frames:`Beelden`,length:`Duur`,file_size:`Bestandsgrootte`,about:`ongeveer {v}`,size_estimate:`Geschat tussen {low} en {high}. Veel beweging in beeld maakt het bestand groter.`,low_disk:`Er is maar {v} vrij in de mediamap. Kies een kortere periode of gebruik minder beelden.`}}};function oo(e,t){let n=e.split(`.`).reduce((e,t)=>{if(e&&typeof e==`object`&&t in e)return e[t]},t);return typeof n==`string`?n:void 0}function G(e,t,n=``,r=``){let i=ao[(t??`en`).toLowerCase().split(/[-_]/)[0]??`en`]??ao.en??{},a=ao.en??{},o=oo(e,i);return o===void 0&&(o=oo(e,a)),o===void 0&&(o=e),n!==``&&r!==``&&(o=o.replace(n,r)),o}function K(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var so=e=>e===`right`||e===`left`,q=class extends P{constructor(...e){super(...e),this.open=/* @__PURE__ */ new Set,this.panels=customElements.get(`ha-expansion-panel`)!==void 0,this.accent=`#03a9f4`,this.t=(e,t)=>{let n=G(e,this.uiLanguage);return t===void 0?n:n.replace(`{v}`,t)},this.computeLabel=e=>{let t=this.hass?.localize?.(`ui.panel.lovelace.editor.card.generic.${e.name}`);if(t)return t;let n=this.t(`editor.${e.name}`);return n.startsWith(`editor.`)?e.name:n},this.helperFrom=e=>t=>{let n=`${e}.${t.name}`,r=this.t(n);return r===n?void 0:r},this.computeHelper=this.helperFrom(`editor.helper`),this.computeRowHelper=this.helperFrom(`editor.row_helper`)}static{this.styles=nr}setConfig(e){this.config=e}firstUpdated(){let e=getComputedStyle(this).getPropertyValue(`--primary-color`).trim();/^#[0-9a-f]{6}$/i.test(e)&&(this.accent=e)}connectedCallback(){super.connectedCallback(),this.panels||customElements.whenDefined(`ha-expansion-panel`).then(()=>{this.panels=!0})}get uiLanguage(){return this.hass?.locale?.language??this.hass?.language??`en`}emit(e){this.dispatchEvent(new CustomEvent(`config-changed`,{detail:{config:e},bubbles:!0,composed:!0}))}applyChanges(e){let t=cr({...this.config,...e});this.config=t,this.emit(t)}renderForm(e){let t=L(this.config),n=e.filter(e=>!e.visible||e.visible(t));if(n.length===0)return j;let r=Object.fromEntries(n.map(e=>[e.name,t[e.name]])),i=n.map(({name:e,selector:t,required:n})=>({name:e,selector:this.localiseSelector(t),required:n}));return k`<ha-form
      .hass=${this.hass}
      .data=${r}
      .schema=${i}
      .computeLabel=${this.computeLabel}
      .computeHelper=${this.computeHelper}
      @value-changed=${e=>{e.stopPropagation();let t=e.detail.value,i=Object.fromEntries(n.filter(e=>t[e.name]!==r[e.name]).map(e=>[e.name,t[e.name]]));Object.keys(i).length>0&&this.applyChanges(i)}}
    ></ha-form>`}localiseSelector(e){let t=e.select;return t?.options?{...e,select:{...t,options:t.options.map(e=>({...e,label:e.label.startsWith(`editor.`)?this.t(e.label):e.label}))}}:e}renderGroup(e){return k`<ha-expansion-panel
      outlined
      .header=${this.t(`editor.groups.${e.id}`)}
      .secondary=${io(e.id,this.config,this.t)}
      @expanded-will-change=${t=>{t.stopPropagation();let n=new Set(this.open);t.detail.expanded?n.add(e.id):n.delete(e.id),this.open=n}}
    >
      <ha-icon slot="leading-icon" icon=${e.icon}></ha-icon>
      ${this.open.has(e.id)?this.renderGroupBody(e.id):j}
    </ha-expansion-panel>`}renderGroupBody(e){return so(e)?this.renderReadings(e):k`<div class="ed-body">${this.renderForm(no[e])}</div>`}renderFallback(){let e=to.filter(e=>!so(e.id)),t=L(this.config);return k`
      ${[`right`,`left`].map(e=>k`<div class="ed-fallback">
          <h4>${this.t(`editor.groups.${e}`)}</h4>
          ${this.renderReadings(e)}
        </div>`)}
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${e.map(e=>({type:`expandable`,name:e.id,icon:e.icon,flatten:!0,schema:no[e.id].filter(e=>!e.visible||e.visible(t)).map(({name:e,selector:t})=>({name:e,selector:t}))}))}
        .computeLabel=${e=>to.some(t=>t.id===e.name)?this.t(`editor.groups.${e.name}`):this.computeLabel(e)}
        .computeHelper=${this.computeHelper}
        @value-changed=${e=>{e.stopPropagation(),this.applyChanges(e.detail.value)}}
      ></ha-form>
    `}rows(e){return this.config?.[W[e].rows]??[]}isFocused(e,t){return this.openRow?.side===e&&this.openRow.index===t}toggleFocus(e,t){this.openRow=this.isFocused(e,t)?void 0:{side:e,index:t}}saveRows(e,t){this.applyChanges({[W[e].rows]:t})}addRow(e){let t=this.rows(e);this.saveRows(e,[...t,{entity:``}]),this.openRow={side:e,index:t.length}}removeRow(e,t){this.saveRows(e,this.rows(e).filter((e,n)=>n!==t)),this.openRow?.side===e&&(this.openRow.index===t?this.openRow=void 0:this.openRow.index>t&&(this.openRow={side:e,index:this.openRow.index-1}))}moveRow(e,t,n){let r=[...this.rows(e)],i=t+n;i<0||i>=r.length||([r[t],r[i]]=[r[i],r[t]],this.saveRows(e,r),this.isFocused(e,t)?this.openRow={side:e,index:i}:this.isFocused(e,i)&&(this.openRow={side:e,index:t}))}patchRow(e,t,n){let r=this.rows(e).map((e,r)=>r===t?{...e,...n}:e);this.applyChanges({[W[e].rows]:r})}renderReadings(e){let t=this.rows(e);return k`<div class="ed-body">
      <p class="ed-hint">${this.t(`editor.overlay_${e}_hint`)}</p>
      ${this.renderForm([{name:W[e].title,selector:{text:{}}}])}
      ${t.length>0?k`<ul class="ed-rows">
            ${t.map((n,r)=>this.renderRow(e,n,r,t.length))}
          </ul>`:j}
      <div>
        <ha-button appearance="plain" @click=${()=>this.addRow(e)}>
          <ha-icon icon="mdi:plus" slot="icon" aria-hidden="true"></ha-icon>
          ${this.t(`editor.add_entity`)}
        </ha-button>
      </div>
    </div>`}rowTitle(e){let t=e.entity?this.hass?.states[e.entity]?.attributes.friendly_name:void 0;return e.name||t||e.entity||this.t(`editor.new_entity`)}rowSummary(e,t){let n=e.unit??(e.entity?this.hass?.states[e.entity]?.attributes.unit_of_measurement:void 0);return[e.entity&&e.entity!==t?e.entity:null,n||null,e.graph?this.t(`editor.graph`):null].filter(e=>e!==null).join(` · `)}renderRow(e,t,n,r){let i=this.rowTitle(t),a=this.rowSummary(t,i),o=this.isFocused(e,n);return k`<li class="ed-row ${o?`open`:``}">
      <div class="ed-row-head">
        <button
          class="ed-row-main"
          type="button"
          aria-expanded=${o?`true`:`false`}
          @click=${()=>this.toggleFocus(e,n)}
        >
          <span
            class="ed-dot"
            style="background:${t.color??`var(--primary-color)`}"
            aria-hidden="true"
          ></span>
          <span class="ed-row-titles">
            <span class="ed-row-name">${i}</span>
            ${a?k`<span class="ed-row-summary">${a}</span>`:j}
          </span>
          <ha-icon class="ed-chevron" icon="mdi:chevron-down" aria-hidden="true"></ha-icon>
        </button>
        <ha-icon-button
          .label=${this.t(`editor.move_up`)}
          .disabled=${n===0}
          @click=${()=>this.moveRow(e,n,-1)}
        >
          <ha-icon icon="mdi:arrow-up" aria-hidden="true"></ha-icon>
        </ha-icon-button>
        <ha-icon-button
          .label=${this.t(`editor.move_down`)}
          .disabled=${n===r-1}
          @click=${()=>this.moveRow(e,n,1)}
        >
          <ha-icon icon="mdi:arrow-down" aria-hidden="true"></ha-icon>
        </ha-icon-button>
        <ha-icon-button .label=${this.t(`editor.remove`)} @click=${()=>this.removeRow(e,n)}>
          <ha-icon icon="mdi:delete-outline" aria-hidden="true"></ha-icon>
        </ha-icon-button>
      </div>
      ${o?this.renderRowSettings(e,t,n):j}
    </li>`}renderRowSettings(e,t,n){let r=L(this.config),i={...lr(t,r.graph_hours)};return k`<div class="ed-row-body">
      <ha-form
        .hass=${this.hass}
        .data=${i}
        .schema=${ro(t,r)}
        .computeLabel=${this.computeLabel}
        .computeHelper=${this.computeRowHelper}
        @value-changed=${t=>{t.stopPropagation();let r=t.detail.value,a=Object.fromEntries(Object.keys(r).filter(e=>r[e]!==i[e]).map(e=>[e,r[e]]));Object.keys(a).length>0&&this.patchRow(e,n,a)}}
      ></ha-form>
      ${this.renderColor(e,t,n)}
    </div>`}renderColor(e,t,n){let r=t=>this.patchRow(e,n,{color:t.target.value}),i=t.color&&/^#[0-9a-f]{6}$/i.test(t.color)?t.color:this.accent;return k`<div class="ed-color">
      <label class="swatch">
        <input
          type="color"
          aria-label=${`${this.t(`editor.color`)}: ${this.rowTitle(t)}`}
          .value=${i}
          @input=${r}
          @change=${r}
        />
        <span class="ed-color-text">
          <span>${this.t(`editor.color`)}</span>
          <span class="ed-hint">${t.color?t.color:this.t(`editor.color_default`)}</span>
        </span>
      </label>
      ${t.color?k`<ha-button
            appearance="plain"
            @click=${()=>this.patchRow(e,n,{color:void 0})}
          >
            ${this.t(`editor.color_reset`)}
          </ha-button>`:j}
    </div>`}render(){return!this.hass||!this.config?k`${j}`:k`<div class="ed">
      ${this.renderForm(eo)}
      <div class="ed-groups">
        ${this.panels?to.map(e=>this.renderGroup(e)):this.renderFallback()}
      </div>
    </div>`}};K([dn({attribute:!1})],q.prototype,`hass`,void 0),K([F()],q.prototype,`config`,void 0),K([F()],q.prototype,`open`,void 0),K([F()],q.prototype,`openRow`,void 0),K([F()],q.prototype,`panels`,void 0),q=K([cn(`webcam-timelapse-card-editor`)],q);var co=class{constructor(e){this.task=e,this.running=!1,this.queued=!1,this.waiters=[]}request(){return new Promise(e=>{this.waiters.push(e),this.running?this.queued=!0:this.drain()})}get busy(){return this.running}async drain(){this.running=!0;try{do{this.queued=!1;let e=this.waiters;this.waiters=[];try{await this.task()}catch{}for(let t of e)t()}while(this.queued)}finally{this.running=!1}}},lo=[`left`,`right`];function uo(e,t){return t.width<=0?50:Math.round(Math.min(1,Math.max(0,(e-t.left)/t.width))*100)}function es(e,t){let n=B(e,0,1),r=B(e,e.length-1,-1);return n<0||n===r?null:e[z(e,t)<=n?r:n]}function ts(e,t){let n=ia(e,0,e.length-1);return n===null?null:t>n.first?n.first:n.last}var ns=`1.3.1`,rs=`webcam-timelapse-card`,is=`webcam_timelapse/index`,as=`webcam_timelapse/luma`,os=`webcam_timelapse/export/start`,ss=`webcam_timelapse/export/subscribe`,cs=`webcam_timelapse/export/cancel`,ls=`media_source/resolve_media`,us=3600,ds=2*us,ec={radius:6,maxGain:1.5};function tc(e,t=.15){if(e.length===0)return 0;let n=e.toSorted((e,t)=>e-t),r=Math.floor(n.length*t),i=n.length-2*r>=3?n.slice(r,n.length-r):n;return i.reduce((e,t)=>e+t,0)/i.length}function nc(e,t=ec){let n=new Float32Array(e.length).fill(1),{radius:r,maxGain:i}=t;if(r<1||e.length===0)return n;let a=1/i;for(let t=0;t<e.length;t++){let o=e[t];if(o==null||o<8)continue;let s=Math.max(0,t-r),c=Math.min(e.length-1,t+r),l=[];for(let t=s;t<=c;t++){let n=e[t];n!=null&&n>=8&&l.push(n)}if(l.length<3)continue;let u=tc(l);n[t]=Math.min(Math.max(u/o,a),i)}return n}function rc(e,t){let n=Math.min(Math.max(e,0),100);if(n===0||t>us&&t<24*us)return 0;let r=Math.max(1,Math.round(n/100*12));return t>us?r:Math.min(r,Math.floor(ds/t))}var ic={base:``,ext:`.webp`,step:600,t0:null,count:0,gaps:[],retention_days:0,online:!0,newest_slot:null};function J(e,t){return e.t0===null||t<0||t>=e.count?null:e.t0+t*e.step}function ac(e,t){if(e.t0===null)return 0;let n=Math.round((t-e.t0)/e.step);return Math.min(Math.max(n,0),Math.max(0,e.count-1))}function oc(e,t){let n=J(e,t);return n===null?null:`${e.base}${n}${e.ext}`}function sc(e){let t=new Uint8Array(e.count).fill(1);for(let[n,r]of e.gaps){let i=Math.max(0,n),a=Math.min(e.count,n+r);for(let e=i;e<a;e++)t[e]=0}return t}function cc(e,t,n=1){for(let r=t;r>=0&&r<e.length;r+=n)if(e[r])return r;return null}function lc(e){return e.t0!==null&&e.count>0}var uc=48,dc=class{constructor(e,t=uc){this.fetchFrame=e,this.capacity=t,this.entries=/* @__PURE__ */ new Map,this.arrived=/* @__PURE__ */ new Set}get(e){let t=this.entries.get(e);if(t)return this.entries.delete(e),this.entries.set(e,t),t;let n=this.load(e).then(t=>(this.entries.get(e)===n&&(t===null?this.entries.delete(e):this.arrived.add(e)),t));return this.entries.set(e,n),this.evict(),n}has(e){return this.arrived.has(e)}requested(e){return this.entries.has(e)}clear(){for(let e of this.entries.values())el(e);this.entries.clear(),this.arrived.clear()}async load(e){try{let t=await this.fetchFrame(e);if(t.ok)return URL.createObjectURL(await t.blob())}catch{}return null}evict(){for(let[e,t]of this.entries){if(this.entries.size<=this.capacity)return;this.entries.delete(e),this.arrived.delete(e),el(t)}}};function el(e){e.then(e=>{e&&URL.revokeObjectURL(e)})}var tl=class{constructor(e){this.size=e,this.cursor=0,this.slots=Array.from({length:e},()=>null)}prefetch(e){let t=new Image;t.decoding=`async`,t.fetchPriority=`low`,t.src=e,this.slots[this.cursor]=t,this.cursor=(this.cursor+1)%this.size}clear(){this.slots.fill(null),this.cursor=0}};function nl(e){return Math.min(Math.max(Math.round(4*e),4),16)}var rl=500,il=1e3/33;1e3/rl;function al(e){let t=Math.max(e,0)*2;if(t<=0)return{stride:1,frameDelay:rl};let n=Math.max(1,Math.round(t/il));return{stride:n,frameDelay:Math.max(1e3*n/t,33)}}function ol(e,t,n,r,i){let a=Math.max(1,r),o=i>t+n*a?t:Math.max(i,t),s=[];for(let r=1;r<=n;r++){let n=t+r*a;if(n<=o)continue;let i=cc(e,n);if(i===null)break;i>o&&(s.push(i),o=i)}return s}function sl(e){return e.currentSrc!==e.requested||!e.complete?`pending`:e.naturalWidth>0?`ready`:`failed`}function cl(e){return e.configured&&!e.reducedMotion&&!e.alreadyPlaying}function ll(e,t,n){return n.reducedMotion?0:n.playing?e>4?0:Math.min(120,Math.round(t/2)):120}function ul(e){return e?.trim()||void 0}function dl(e){let t=[],n=e?.entities_left??[];n.length>0&&t.push({side:`left`,title:ul(e?.overlay_title_left),entities:n});let r=e?.entities??[];return r.length>0&&t.push({side:`right`,title:ul(e?.overlay_title),entities:r}),t}function eu(e){return dl(e).flatMap(e=>e.entities)}var tu=[12,24,30,60],nu=[`left`,`right`,`top`,`bottom`],ru={min:10,max:80,step:5,default:30},iu={min:5,max:50,step:5,default:15},au=[`native`,`16:9`,`9:16`,`1:1`],ou={"16:9":16/9,"9:16":9/16,"1:1":1},su={native:`native`,"16:9":`landscape`,"9:16":`portrait`,"1:1":`square`},cu={native:`mdi:camera-outline`,"16:9":`mdi:crop-landscape`,"9:16":`mdi:crop-portrait`,"1:1":`mdi:crop-square`},lu={native:{timestamp:iu.default,readings:ru.default},"16:9":{timestamp:iu.default,readings:ru.default},"1:1":{timestamp:20,readings:40},"9:16":{timestamp:30,readings:55}},uu=[2,5,12,24],du=[1,2,5,10],Y=e=>Math.max(2,e-e%2);function ed(e,t,n){let[r,i]=e;if(t===`native`)return[0,0,r,i];let a=ou[t],o=Math.min(1,Math.max(0,n/100));if(r/i>a){let e=Math.min(Y(td(i*a)),Y(r)),t=td((r-e)*o);return[t,0,t+e,Y(i)]}let s=Math.min(Y(td(r/a)),Y(i)),c=td((i-s)*o);return[0,c,Y(r),c+s]}function td(e){let t=Math.floor(e),n=e-t;return n>.5?t+1:n<.5||t%2==0?t:t+1}function nd(e,t){let[n,r,i,a]=ed(e,t,50);return i-n<Y(e[0])?`x`:a-r<Y(e[1])?`y`:null}function rd(e,t,n){let[r,i,a,o]=ed(e,t,n),[s,c]=e;return{left:r/s*100,top:i/c*100,width:(a-r)/s*100,height:(o-i)/c*100}}function id(e,t,n){let[r,i,a,o]=ed(e,t,n);return[Y(a-r),Y(o-i)]}function ad(e,t){return e<=0?0:Math.ceil(e/Math.max(1,t))}var od=.1,sd={low:.7,high:1.3};function cd(e,t){let n=e*t[0]*t[1]*od/8;return{bytes:n,low:n*sd.low,high:n*sd.high}}var ld=[[`16:9`,16/9],[`4:3`,4/3],[`3:2`,1.5],[`5:4`,5/4],[`1:1`,1],[`21:9`,21/9],[`9:16`,9/16],[`3:4`,.75]];function ud(e){let t=e[0]/e[1],n=ld.find(([,e])=>Math.abs(t/e-1)<.01);return n?n[0]:`${t.toFixed(2)}:1`}var dd=[24,72,168];function ef(e){return e.t0===null||e.count===0?null:{start:0,end:e.count-1}}function tf(e,t){let n=Math.max(0,t-1),r=e=>Math.min(Math.max(Math.round(e),0),n),i=r(e.start),a=r(e.end);return i<=a?{start:i,end:a}:{start:a,end:i}}function nf(e,t,n){let r=tf({start:t,end:t},n).start;return{start:r,end:Math.max(e.end,r)}}function rf(e,t,n){let r=tf({start:t,end:t},n).end;return{start:Math.min(e.start,r),end:r}}function af(e,t){let n=ef(e);if(n===null)return null;let r=Math.round(t*3600/e.step);return{start:Math.max(0,n.end-r),end:n.end}}function of(e,t){return e.count*e.step>t*3600}function sf(e,t){let n=0,r=Math.min(t.end,e.length-1);for(let i=Math.max(0,t.start);i<=r;i++)e[i]&&n++;return n}function cf(e,t){let n=Math.max(1,t-1);return{left:e.start/n*100,width:(e.end-e.start)/n*100}}function lf(e){if(!Number.isFinite(e)||e<=0)return`0 s`;if(e<60)return e<10?`${(Math.round(e*10)/10).toString()} s`:`${Math.round(e)} s`;let t=Math.round(e),n=e=>String(e).padStart(2,`0`),r=Math.floor(t/60);return r<60?`${r}:${n(t%60)} min`:`${Math.floor(r/60)}:${n(r%60)}:${n(t%60)} h`}function uf(e){return`/media-browser/browser/${encodeURIComponent(`,${e}`)}`}function df(e){if(!Number.isFinite(e)||e<=0)return`0 MB`;let t=e/1e6;return t>=1e3?`${(t/1e3).toFixed(1)} GB`:t>=10?`${Math.round(t)} MB`:`${t.toFixed(1)} MB`}function ep(e){return!e||e.total<=0?0:Math.min(1,Math.max(0,e.done/e.total))}function tp(e){let t=/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/.exec(e.trim());return t?`#${t.slice(1,4).map(e=>Math.min(255,Number(e)).toString(16).padStart(2,`0`)).join(``)}`:e}function np(e,t){return Number.isFinite(e)?Math.min(t.max,Math.max(t.min,Math.round(e))):t.default}function rp(e,t){if(eu(e).length===0)return null;let n=L(e),r=e=>(e??[]).map(e=>e.color?{...e,color:tp(t(e.color))}:e);return{entities:r(e.entities),entities_left:r(e.entities_left),overlay_title:e.overlay_title??``,overlay_title_left:e.overlay_title_left??``,graph_hours:n.graph_hours,show_graph:n.show_graph,show_sun:n.show_sun,accent_color:tp(t(`var(--wtl-accent)`))}}function ip(e,t,n,r,i,a){let o=function(e,t){let n=J(e,t.start),r=J(e,t.end);return n===null||r===null?null:{start:n,end:r}}(t,n);return o===null?null:{entity_id:e.camera_entity,start:o.start,end:o.end,fps:r.fps,deflicker:Math.min(100,Math.max(0,Math.round(L(e).deflicker))),timestamp:r.timestamp,timestamp_size:np(r.timestampSize,iu),...L(e).show_timezone&&{timestamp_timezone:!0},overlay:r.readings?rp(e,a):null,readings_size:np(r.readingsSize,ru),readings_position:r.positions.right??null,readings_position_left:r.positions.left??null,aspect:su[r.aspect],crop_position:Math.min(100,Math.max(0,Math.round(r.cropPosition))),every:Math.min(60,Math.max(1,Math.round(r.every))),...r.dailyTime!==void 0&&{daily_time:r.dailyTime},language:i}}var ap=/* @__PURE__ */ new Set([`unknown`,`unavailable`,`none`,``]),op=/* @__PURE__ */ new Map,sp=/* @__PURE__ */ new Map;function cp(e){if(typeof e.lu==`number`)return Math.round(e.lu*1e3);let t=e.lu??e.last_updated??e.last_changed;return t?new Date(t).getTime():0}function lp(e,t){let n=(e.a??e.attributes)?.[t];if(typeof n!=`string`&&typeof n!=`number`)return null;let r=new Date(n).getTime();return Number.isFinite(r)&&r>0?r:null}async function up(e,t,n){let r=e?.callWS?.bind(e);if(!r||t.length===0)return/* @__PURE__ */ new Map;let i=n.timeAttributes??{},a=`${t.toSorted().join(`,`)}|${n.days}`,o=sp.get(a);if(o)return o;let s=/* @__PURE__ */ new Date,c=/* @__PURE__ */ new Date(s.getTime()-n.days*864e5),l=Object.keys(i).length>0,u=(async()=>{try{let e=await r({type:`history/history_during_period`,start_time:c.toISOString(),end_time:s.toISOString(),entity_ids:t,minimal_response:!l,no_attributes:!l,significant_changes_only:!0}),n=/* @__PURE__ */ new Map;for(let r of t){let t=i[r],a=(e?.[r]??[]).map(e=>{let n=String(e.s??e.state??``).trim(),r=ap.has(n.toLowerCase())?NaN:parseFloat(n);return{at:(t?lp(e,t):null)??cp(e),value:r}}).filter(e=>Number.isFinite(e.value)&&e.at>0).toSorted((e,t)=>e.at-t.at);n.set(r,a),op.set(r,a)}return n}catch{return new Map(t.map(e=>[e,op.get(e)??[]]))}finally{sp.delete(a)}})();return sp.set(a,u),u}function dp(e,t,n){if(e.length===0)return null;let r=0,i=e.length-1,a=-1;for(;r<=i;){let n=r+i>>1;e[n].at<=t?(a=n,r=n+1):i=n-1}if(a===-1)return null;let o=e[a];return{value:o.value,at:o.at,stale:t-o.at>n}}function em(e){if(!Number.isFinite(e)||e<=0)return 0;let t=e*(1+1e-9),n=10**Math.floor(Math.log10(t)),r=t/n;return(r>=5?5:r>=2?2:1)*n}var tm=/* @__PURE__ */ new WeakMap;function nm(e){let t=tm.get(e);if(t)return t;let n=[];for(let t=1;t<e.length;t++){let r=Math.abs(e[t].value-e[t-1].value);r>0&&n.push(r)}n.sort((e,t)=>e-t);let r=n[Math.floor(n.length*.1)],i={quantum:r===void 0?0:em(r),staleAfter:rm(e)};return tm.set(e,i),i}function rm(e,t=54e5){if(e.length<3)return t;let n=[];for(let t=1;t<e.length;t++)n.push(e[t].at-e[t-1].at);n.sort((e,t)=>e-t);let r=n[n.length>>1]??t;return Math.max(r*2,t)}function im(e,t,n){let r=n*36e5/2,i=t-r,a=t+r,o=e.filter(e=>e.at>=i&&e.at<=a),s;if(o[0]?.at===i)return o;for(let t of e){if(t.at>=i)break;s=t}return s?[{at:i,value:s.value},...o]:o}var am=240,om=44,sm=3;function cm(e){if(!Number.isFinite(e)||e<=0)return 1;let t=10**Math.floor(Math.log10(e)),n=e/t;return(n>5?10:n>2?5:n>1?2:1)*t}function lm(e){if(e.length===0)return 0;let t=1/0,n=-1/0;for(let r of e)r.value<t&&(t=r.value),r.value>n&&(n=r.value);return n-t}function um(e){let{points:t,at:n,hours:r,color:i,label:a,quantum:o=0,nights:s=[]}=e;if(t.length===0)return null;let c=r*36e5/2,l=n-c,u=n+c,d=u-l||1,f=1/0,p=-1/0;for(let e of t)e.value<f&&(f=e.value),e.value>p&&(p=e.value);let m=p-f,h=(f+p)/2,ee=Math.max(4*o,Math.abs(h)*1e-9),g=Math.max(m,ee)||1,_=h-g/2,v=h+g/2;if(m>0){let e=cm(g/4);_=Math.floor(_/e)*e,(v=Math.ceil(v/e)*e)>_||(_=h-g/2,v=h+g/2)}let y=v-_||1,b=e=>sm+(e-l)/d*234,x=e=>41-(e-_)/y*38,S=[];t.forEach((e,t)=>{let n=b(e.at),r=x(e.value);t===0?S.push(`M ${n.toFixed(1)} ${r.toFixed(1)}`):S.push(`H ${n.toFixed(1)}`,`V ${r.toFixed(1)}`)});let te=t[t.length-1];S.push(`H ${b(u).toFixed(1)}`);let ne=s.map(e=>({left:sm+e.left*234,width:e.width*234})),C=b(n),re=te;for(let e=t.length-1;e>=0;e--)if(t[e].at<=n){re=t[e];break}return at`
    <svg
      class="spark"
      viewBox="0 0 ${am} ${om}"
      preserveAspectRatio="none"
      role="img"
      aria-label=${a}
    >
      ${ne.map(e=>at`<rect
          class="spark-night"
          x=${e.left.toFixed(1)}
          y="0"
          width=${e.width.toFixed(1)}
          height=${om}
        />`)}
      <path
        d=${S.join(` `)}
        fill="none"
        stroke=${i}
        stroke-width="1.5"
        stroke-linejoin="round"
        vector-effect="non-scaling-stroke"
      />
      <line
        x1=${C.toFixed(1)}
        y1="0"
        x2=${C.toFixed(1)}
        y2=${om}
        stroke="currentColor"
        stroke-width="1"
        opacity="0.5"
        vector-effect="non-scaling-stroke"
      />
      <path
        d="M ${C.toFixed(1)} ${x(re.value).toFixed(1)} L ${C.toFixed(1)} ${x(re.value).toFixed(1)}"
        stroke=${i}
        stroke-width="5"
        stroke-linecap="round"
        vector-effect="non-scaling-stroke"
      />
    </svg>
  `}function dm(e){return e??1/0}function X(e,t){return t===null?e:`${e}?w=${t}`}function eh(e,t,n){let r=Math.ceil(Math.max(0,t)*Math.max(1,n));return e.find(e=>e>=r)??null}function th(e,t){return e.length===0?null:eh(e,t,1)??e[e.length-1]}var nh=1920;function rh(e,t=null){return t&&t<=nh?null:e[e.length-1]}function ih(e){let{sizes:t}=e;return t.length===0?null:e.scrubbing?th(t,e.cssPixels):e.playing?e.speed>4?th(t,e.cssPixels):eh(t,e.cssPixels,e.pixelRatio)??rh(t,e.storedWidth):e.fullscreen?null:eh(t,e.cssPixels,e.pixelRatio)}function ah(e,t,n,r=()=>!1){let i=e.filter(e=>e<=dm(t));t===null&&i.push(null);for(let e=i.length-1;e>=0;e--)if(n(i[e]))return i[e];return r(t)?t:e.length>0?e[0]:null}var oh=144;function sh(e,t,n,r,i=oh){let a=[],o=Math.min(Math.max(n,e),t);for(let n=0;a.length<i;n++){let s=o+n,c=o-n;if(s>t&&c<e)break;s<=t&&r(s)&&a.push(s),n>0&&c>=e&&r(c)&&a.length<i&&a.push(c)}return a}var ch=864e5,lh=2440587.5,uh=2451545,Z=Math.PI/180,dh=23.4397,eg=-.833;function tg(e,t,n){let r=2451545.0009-n/360+e,i=ng(r),a=(357.5291+.98560028*(r-uh))%360,o=(a+(1.9148*Math.sin(a*Z)+.02*Math.sin(2*a*Z)+3e-4*Math.sin(3*a*Z))+180+102.9372)%360,s=r+.0053*Math.sin(a*Z)-.0069*Math.sin(2*o*Z),c=Math.sin(o*Z)*Math.sin(dh*Z),l=Math.cos(Math.asin(c)),u=(Math.sin(eg*Z)-Math.sin(t*Z)*c)/(Math.cos(t*Z)*l);if(!Number.isFinite(u)||Math.abs(u)>1)return{noon:i,rise:null,set:null,polarNight:u>1};let d=Math.acos(u)/Z;return{noon:i,rise:ng(s-d/360),set:ng(s+d/360),polarNight:!1}}function ng(e){return(e-lh)*ch}function rg(e,t){return Math.round(e/ch+lh-uh-9e-4+t/360)}function ig(e,t,n,r){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=e||!Number.isFinite(n)||!Number.isFinite(r)||Math.abs(n)>90)return[];let i=rg(e,r)-1,a=rg(t,r)+1;if(a-i>800)return[];let o=[];for(let e=i;e<=a;e++){let t=tg(e,n,r);if(t.set===null){t.polarNight&&sg(o,t.noon-ch/2,t.noon+ch/2);continue}let i=tg(e+1,n,r);sg(o,t.set,i.rise??i.noon-ch/2)}return cg(o,e,t)}var ag=4/234;function og(e,t,n,r){let i=t-e;if(!(i>0))return[];let a=ig(e,t,n,r).map(t=>({left:(t.from-e)/i,width:(t.to-t.from)/i}));return a.reduce((e,t)=>Math.max(e,t.width),0)>=ag?a:[]}function sg(e,t,n){if(n<=t)return;let r=e[e.length-1];r&&t<=r.to?r.to=Math.max(r.to,n):e.push({from:t,to:n})}function cg(e,t,n){let r=[];for(let i of e){let e=Math.max(i.from,t),a=Math.min(i.to,n);a>e&&r.push({from:e,to:a})}return r}function lg(e){if(!e)return;let t=e.trim();if(t.startsWith(`/`)||t.startsWith(`https://`))return t}function ug(e){if(!Number.isFinite(e)||e<=0)return`0`;if(e>=100)return Math.round(e).toString();let t=e.toPrecision(2);return t.includes(`.`)?t.replace(/0+$/,``).replace(/\.$/,``):t}function dg(e){return!Number.isFinite(e)||e<=0?``:e<1?`${Math.round(e*60)} min`:e<48?`${Math.round(e)} h`:`${Math.round(e/24)} d`}function e_(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Q={scale:1,x:0,y:0},t_=2.5;function n_(e,t,n){let r=Math.min(Math.max(e.scale,1),8),i=(e,t)=>Math.min(0,Math.max(t-t*r,e));return{scale:r,x:i(e.x,t),y:i(e.y,n)}}function r_(e,t,n,r,i,a){let o=Math.min(Math.max(e.scale*t,1),8),s=o/e.scale;return n_({scale:o,x:n-(n-e.x)*s,y:r-(r-e.y)*s},i,a)}function i_(e,t,n,r,i){return n_({...e,x:e.x+t,y:e.y+n},r,i)}function a_(e,t){let n=t===1?e*40:e;return Math.exp(-n*.0015)}function o_(e){return e.scale===1?``:`translate(${e.x}px, ${e.y}px) scale(${e.scale})`}var s_=`rz-version-banner-r1`,c_={en:{update:(e,t)=>`${e} ${t} is installed. Reload the page to finish the update.`,reload:`Reload`,reloading:`Reloading…`,stuck:`The old card is still in the cache. Clear the site data for Home Assistant in your browser, or reset the frontend cache in the app settings.`,hide:`Hide`},de:{update:(e,t)=>`${e} ${t} ist installiert. Lade die Seite neu, um das Update abzuschließen.`,reload:`Neu laden`,reloading:`Wird neu geladen…`,stuck:`Die alte Karte liegt noch im Cache. Lösche im Browser die Websitedaten für Home Assistant oder setze in den App-Einstellungen den Frontend-Cache zurück.`,hide:`Ausblenden`}},l_=`M21,10.12H14.22L16.96,7.3C14.23,4.6 9.81,4.5 7.08,7.2C4.35,9.91 4.35,14.28 7.08,17C9.81,19.7 14.23,19.7 16.96,17C18.32,15.65 19,14.08 19,12.1H21C21,14.08 20.12,16.65 18.36,18.39C14.85,21.87 9.15,21.87 5.64,18.39C2.14,14.92 2.11,9.28 5.62,5.81C9.13,2.34 14.76,2.34 18.27,5.81L21,3V10.12M12.5,8V12.25L16,14.33L15.28,15.54L11,13V8H12.5Z`,u_=`M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z`,d_=/* @__PURE__ */ new Set,e1=/* @__PURE__ */ new WeakMap,t1=/* @__PURE__ */ new WeakMap,n1=/* @__PURE__ */ new WeakMap,r1=/* @__PURE__ */ new WeakSet,i1=/* @__PURE__ */ new Set,a1=/* @__PURE__ */ new Set,o1=/* @__PURE__ */ new Set,s1={},c1=`rz-version-banner:`;function l1(e){for(let t of d_)t(e)}function u1(e,t){let n=e.get(t);return n||(n=/* @__PURE__ */ new Map,e.set(t,n)),n}async function d1(e,t){let n=e.callWS;if(typeof n!=`function`)return null;try{let r=(await n.call(e,{type:t}))?.version;return typeof r==`string`&&r!==``?r:null}catch{return null}}function e0(e,t,n){let r=u1(t1,t),i=n1.get(t)??0;r.get(n)!==i&&(r.set(n,i),d1(e,n).then(e=>{(n1.get(t)??0)===i&&(r.delete(n),u1(e1,t).set(n,e),l1({kind:`answer`,key:t,type:n}))}))}function t0(e){if(r1.has(e))return;r1.add(e);let t=e.addEventListener;typeof t==`function`&&t.call(e,`ready`,()=>{n1.set(e,(n1.get(e)??0)+1),e1.get(e)?.clear(),l1({kind:`reconnect`,key:e})})}function n0(e,t){try{return window.sessionStorage.getItem(`${c1}${e}:${t}`)===`1`}catch{return!1}}function r0(e,t){try{window.sessionStorage.setItem(`${c1}${e}:${t}`,`1`)}catch{}}function i0(e){try{let t=window.sessionStorage;for(let n=t.length-1;n>=0;--n){let r=t.key(n);r?.startsWith(c1)&&r.includes(`:${e}@`)&&t.removeItem(r)}}catch{}}async function a0(){let e=(async()=>{let e=globalThis.caches;if(!e)return;let t=await e.keys();await Promise.all(t.map(t=>e.delete(t)))})().catch(()=>void 0);await Promise.race([e,new Promise(e=>setTimeout(e,2e3))]),window.location.reload()}function o0(e){return(e?.locale?.language??e?.language??``).toLowerCase().startsWith(`de`)?`de`:`en`}var s0=class extends P{static{this.properties={domain:{attribute:!1},version:{attribute:!1},name:{attribute:!1},_answer:{state:!0},_busy:{state:!0},_lang:{state:!0}}}constructor(){super(),this._type=``,this._stage=null,this._id=``,this._speaks=``,this._onSignal=e=>{e.kind===`hide`?e.type===this._type&&this.requestUpdate():e.key===this._key&&(e.kind===`reconnect`?this._hass&&e0(this._hass,e.key,this._type):e.type===this._type&&(this._answer=e1.get(e.key)?.get(e.type)??null))},this._onReload=()=>{!this._busy&&this._id&&(this._busy=!0,a1.add(this._id),r0(`reload`,this._id),a0())},this._onHide=()=>{this._id&&(o1.add(this._id),r0(`hide`,this._id),l1({kind:`hide`,type:this._type}))},this.domain=``,this.version=``,this.name=``,this._answer=null,this._busy=!1,this._lang=`en`}get hass(){return this._hass}set hass(e){this._hass=e;let t=o0(e);t!==this._lang&&(this._lang=t),this._sync()}connectedCallback(){super.connectedCallback(),d_.add(this._onSignal),this._sync()}disconnectedCallback(){super.disconnectedCallback(),d_.delete(this._onSignal),this._key=void 0}_sync(){let e=this._hass;if(!e||!this.domain||!this.isConnected)return;let t=e.connection,n=typeof t==`object`&&t?t:s1,r=`${this.domain}/card_version`;if(n===this._key&&r===this._type)return;this._key=n,this._type=r,t0(n);let i=e1.get(n)?.get(r);i===void 0?e0(e,n,r):this._answer=i}willUpdate(e){e.has(`domain`)&&this._sync();let t=this._answer;e.has(`_answer`)&&t===this.version&&i0(this._type),this._stage=this._computeStage(),this._id=this._stage&&t?`${this._type}@${t}`:``;let n=`${this._id}:${this._stage??``}`;this._id&&this._speaks!==n&&!i1.has(n)&&(i1.add(n),this._speaks=n),this.hidden=this._stage===null}_computeStage(){let e=this._answer;if(!e||!this._type||e===this.version)return null;let t=`${this._type}@${e}`;return o1.has(t)||n0(`hide`,t)?null:!a1.has(t)&&n0(`reload`,t)?`stuck`:`update`}render(){let e=this._answer;if(!this._stage||!e)return j;let t=c_[this._lang],n=this._stage===`stuck`,r=t.reload;n?r=t.hide:this._busy&&(r=t.reloading);let i=this._speaks===`${this._id}:${this._stage}`?`alert`:j;return k`<div class=${n?`banner stuck`:`banner`} lang=${this._lang}>
      <div class="body">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d=${n?u_:l_}></path>
        </svg>
        <p class="message" role=${i}>${n?t.stuck:t.update(this.name,e)}</p>
      </div>
      <button
        class="action"
        type="button"
        aria-disabled=${this._busy?`true`:j}
        @click=${n?this._onHide:this._onReload}
      >${r}</button>
    </div>`}static{this.styles=o`:host {
display: block;
container: rz-version-banner / inline-size;
}
:host([hidden]) {
display: none;
}
.banner {
--rz-vb-tint: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent);
--rz-vb-mark: color-mix(
in srgb,
var(--warning-color, #ffa600) 50%,
var(--primary-text-color, #212121)
);
display: grid;
grid-template-columns: var(--rz-vb-columns, minmax(0, 1fr) auto);
align-items: center;
gap: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
margin: var(--rz-vb-margin, var(--ha-space-2, 8px));
padding: var(--rz-vb-padding, var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-3, 12px));
border: 1px solid transparent;
border-radius: max(4px, calc(var(--ha-card-border-radius, 12px) - var(--ha-space-2, 8px)));
background-color: var(--card-background-color, #fff);
background-image: linear-gradient(var(--rz-vb-tint), var(--rz-vb-tint));
color: var(--primary-text-color, #212121);
font-size: var(--ha-font-size-m, 14px);
line-height: 1.43;
}
.body {
display: flex;
align-items: flex-start;
gap: var(--ha-space-3, 12px);
min-inline-size: 0;
}
.icon {
flex: none;
inline-size: 24px;
block-size: 24px;
margin-block: -2px;
display: var(--rz-vb-icon, block);
color: var(--rz-vb-mark);
fill: currentColor;
}
.message {
margin: 0;
min-inline-size: 0;
overflow-wrap: break-word;
hyphens: var(--rz-vb-hyphens, manual);
text-wrap: pretty;
}
.action {
justify-self: var(--rz-vb-action-align, end);
min-block-size: 40px;
margin-inline-start: var(--rz-vb-action-indent, 0);
padding: var(--rz-vb-action-padding, 0 var(--ha-space-4, 16px));
border: 1px solid currentColor;
border-radius: var(--ha-border-radius-pill, 9999px);
background: transparent;
color: inherit;
font: inherit;
font-weight: var(--ha-font-weight-medium, 500);
white-space: var(--rz-vb-action-wrap, nowrap);
cursor: pointer;
-webkit-tap-highlight-color: transparent;
}
.action:hover {
background: color-mix(in srgb, currentColor 8%, transparent);
}
.action:active {
background: color-mix(in srgb, currentColor 16%, transparent);
}
.action[aria-disabled="true"] {
cursor: progress;
}
.action:focus-visible {
outline: 2px solid currentColor;
outline-offset: 2px;
}
@container rz-version-banner (inline-size < 400px) {
.stuck {
--rz-vb-columns: minmax(0, 1fr);
--rz-vb-action-align: start;
--rz-vb-action-indent: calc(24px + var(--ha-space-3, 12px));
}
}
@container rz-version-banner (inline-size < 340px) {
.banner {
--rz-vb-columns: minmax(0, 1fr);
--rz-vb-action-align: start;
--rz-vb-action-indent: calc(24px + var(--ha-space-3, 12px));
}
}
@container rz-version-banner (inline-size < 180px) {
.banner {
--rz-vb-margin: var(--ha-space-1, 4px);
--rz-vb-padding: var(--ha-space-2, 8px);
--rz-vb-icon: none;
--rz-vb-hyphens: auto;
--rz-vb-action-align: stretch;
--rz-vb-action-indent: 0px;
--rz-vb-action-padding: 0 var(--ha-space-2, 8px);
--rz-vb-action-wrap: normal;
}
}
@media (forced-colors: active) {
.icon {
color: CanvasText;
}
}`}};customElements.get(s_)||customElements.define(s_,s0);function c0(e,t){return t.preview||!e?j:k`<rz-version-banner-r1
    .hass=${e}
    .domain=${t.domain}
    .version=${t.version}
    .name=${t.name}
  ></rz-version-banner-r1>`}var l0=I.speed,u0=4,d0=80,ev=1500,tv=10,nv=8,rv=300,iv=190,av=110,ov=24,sv=`webcam-timelapse:loop:`;function cv(e){try{let t=window.localStorage.getItem(sv+e);return t===null?void 0:t===`1`}catch{}}function lv(e,t){try{window.localStorage.setItem(sv+e,t?`1`:`0`)}catch{}}function uv(){return navigator.connection?.saveData===!0}var dv=`webcam-timelapse:aspect:`;function ey(e){try{let t=window.localStorage.getItem(dv+e);return t!==null&&/^[1-9]\d* \/ [1-9]\d*$/.test(t)?t:void 0}catch{}}function ty(e,t){try{window.localStorage.setItem(dv+e,t)}catch{}}function ny(e,t){let n=Math.round(e),r=Math.round(t);if(n<r)return`1 / 1`;if(n*9>r*21)return`21 / 9`;let i=(e,t)=>t===0?e:i(t,e%t),a=i(n,r)||1;return`${n/a} / ${r/a}`}var $=class extends P{constructor(...e){super(...e),this.preview=!1,this.index=ic,this.position=0,this.playing=!1,this.speed=1,this.looping=I.loop,this.daily=I.one_per_day,this.dailySeconds=0,this.speedBeforeDaily=l0,this.trackWidth=600,this.history=/* @__PURE__ */ new Map,this.folded=/* @__PURE__ */ new Set,this.split=50,this.exportOpen=!1,this.exportRange=null,this.exportFps=24,this.exportStamp=!0,this.exportReadings=!0,this.exportAspect=`native`,this.exportCrop=50,this.exportEvery=1,this.exportSizes={...lu},this.frameSize=null,this.exportPositions={},this.exportStatus=null,this.watching=!1,this.exportSubscription=0,this.fullscreenRowWidth=0,this.zoom=Q,this.pointers=/* @__PURE__ */ new Map,this.pointerMoved=!1,this.pointerTravel=0,this.present=/* @__PURE__ */ new Uint8Array,this.frames=new dc(e=>this.hass?.fetchWithAuth?.(e)??Promise.reject(/* @__PURE__ */ Error(`No hass`))),this.smallFrames=new dc(e=>this.hass?.fetchWithAuth?.(e)??Promise.reject(/* @__PURE__ */ Error(`No hass`)),320),this.stageAspect=[4,3],this.scrubbing=!1,this.warmToken=0,this.ring=new tl(nl(1)),this.prefetchedThrough=-1,this.useLayerA=!0,this.frameGeneration=0,this.swaps=new co(()=>this.performSwap()),this.gains=/* @__PURE__ */ new Float32Array,this.rulerCache=[],this.autoplayPending=!0,this.playCounter=0,this.lastScrubAt=0,this.visible=!0,this.onScreen=!0,this.onVisibilityChange=()=>{this.visible=document.visibilityState===`visible`,this.reconcilePlayback(),this.visible&&this.refreshIndex(),this.loadedPosition!==void 0&&this.warmWindow()},this.togglePlay=()=>{let{from:e,to:t}=this.window,n=ia(this.playable,e,t);!this.playing&&n!==null&&(this.atLive||this.position>=n.last)&&(this.position=n.first),this.playing=!this.playing,this.reconcilePlayback(),this.refineShown(),this.playing||this.warmWindow()},this.toggleLoop=()=>{this.looping=!this.looping,lv(this.config?.camera_entity??``,this.looping)},this.cycleSpeed=()=>{let e=rr[(rr.indexOf(this.speed)+1)%rr.length];this.setSpeed(e??1)},this.toggleDaily=()=>this.setDaily(!this.daily),this.onPickTime=e=>{let t=H(e.target.value);t===null?e.target.value=U(this.dailySeconds):(this.dailySeconds=t,this.resnap())},this.onScrub=e=>{let t=e.target;this.scrubTo(Number(t.value)),this.daily&&(t.value=String(this.position))},this.onScrubKey=e=>{if(!this.daily)return;let t=e.key===`ArrowLeft`||e.key===`ArrowDown`;(t||e.key===`ArrowRight`||e.key===`ArrowUp`)&&(e.preventDefault(),this.stepBy(t?-1:1))},this.onScrubCommit=e=>{this.scrubSettle&&window.clearTimeout(this.scrubSettle),this.scrubSettle=void 0,this.pendingPosition=this.snap(Number(e.target.value)),this.settleScrub()},this.jumpToNow=()=>{this.playing=!1,this.stopPlayback(),this.daily&&this.setDaily(!1),this.goTo(this.index.count-1)},this.toggleCompare=()=>{if(this.comparison){this.comparison=void 0,this.swapInFrame();return}this.exportOpen&&this.toggleExport(),this.split=50;let e=this.daily?null:es(this.days,this.position),t=e?ua(this.index,this.present,e,this.position,this.timeZone):ts(this.playable,this.position)??this.position,n=J(this.index,t);if(n===null)return;let r=t>this.position?`right`:`left`;this.comparison={active:r===`left`?`right`:`left`,held:{[r]:{slot:n}}},this.swapInFrame(),this.stillFrame(n).then(e=>{let t=this.comparison?.held[r];this.comparison&&t?.slot===n&&t.src===void 0&&(this.comparison={...this.comparison,held:{...this.comparison.held,[r]:{slot:n,src:e}}})})},this.onSplitDown=e=>{e.button===0&&(this.splitDrag={pointer:e.pointerId,before:this.split},e.currentTarget.setPointerCapture?.(e.pointerId))},this.onSplitMove=e=>{this.splitDrag?.pointer===e.pointerId&&(this.split=uo(e.clientX,e.currentTarget.getBoundingClientRect()))},this.onSplitUp=e=>{this.onSplitMove(e),this.splitDrag=void 0},this.onSplitCancel=e=>{this.splitDrag?.pointer===e.pointerId&&(this.split=this.splitDrag.before,this.splitDrag=void 0)},this.onHandleMove=e=>{let t=this.exportDrag,n=this.exportSelection;if(!t||t.kind===`crop`||n===null||t.track.width<=0)return;let{from:r,to:i}=this.window,a=Math.min(1,Math.max(0,(e.clientX-t.track.left)/t.track.width)),o=r+Math.round(a*(i-r));this.exportRange=t.kind===`start`?nf(n,o,this.index.count):rf(n,o,this.index.count),this.scrubTo(o)},this.onCropDown=e=>{let t=this.exportCropAxis,n=e.currentTarget.parentElement;if(!t||!n||!this.frameSize)return;e.preventDefault(),e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId);let r=n.getBoundingClientRect(),i=rd(this.frameSize,this.exportAspect,this.exportCrop),a=t===`x`?r.width*(1-i.width/100):r.height*(1-i.height/100);this.exportDrag={kind:`crop`,from:t===`x`?e.clientX:e.clientY,crop:this.exportCrop,travel:a,axis:t}},this.onCropMove=e=>{let t=this.exportDrag;if(!t||t.kind!==`crop`||t.travel<=0)return;let n=(t.axis===`x`?e.clientX:e.clientY)-t.from;this.exportCrop=Math.min(100,Math.max(0,Math.round(t.crop+n/t.travel*100)))},this.endExportDrag=e=>{let t=this.exportDrag;this.exportDrag=void 0,t&&(e.type===`pointercancel`&&(t.kind===`crop`?this.exportCrop=t.crop:(this.exportRange=t.before,this.scrubTo(t.position))),t.kind!==`crop`&&this.loadPendingPosition())},this.toggleExport=()=>{this.exportOpen=!this.exportOpen,this.exportError=void 0,this.watching=!1,this.exportOpen?(this.comparison=void 0,this.subscribeExport()):this.unsubscribeExport()},this.openPlayer=()=>{this.playing=!1,this.stopPlayback(),this.watching=!0,this.updateComplete.then(()=>this.renderRoot.querySelector(`.player-close`)?.focus())},this.closePlayer=()=>{this.watching=!1,this.updateComplete.then(()=>this.renderRoot.querySelector(`.export-watch`)?.focus())},this.onPlayerKey=e=>{e.key===`Escape`&&(e.stopPropagation(),this.closePlayer())},this.navigateInApp=e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.currentTarget.getAttribute(`href`);t&&(e.preventDefault(),history.pushState(null,``,t),window.dispatchEvent(new CustomEvent(`location-changed`,{detail:{replace:!1}})))},this.resolveColor=e=>{let t=document.createElement(`span`);t.style.display=`none`,t.style.color=e,this.renderRoot.appendChild(t);let n=getComputedStyle(t).color;return t.remove(),n||e},this.startExport=async()=>{let e=this.exportSelection;if(!this.hass?.callWS||!this.config||e===null)return;let t=ip(this.config,this.index,e,{fps:this.exportFps,timestamp:this.exportStamp,timestampSize:this.exportSize.timestamp,readings:this.exportReadings,readingsSize:this.exportSize.readings,positions:this.exportPositions,aspect:this.exportAspect,cropPosition:this.exportCrop,every:this.exportEvery,...this.daily&&{dailyTime:U(this.dailySeconds)}},this.language,this.resolveColor);if(t!==null){this.exportError=void 0;try{this.exportStatus=await this.hass.callWS({type:os,...t})}catch(e){this.exportError=this.exportErrorKey(e)}}},this.cancelExport=async()=>{if(this.hass?.callWS&&this.config)try{await this.hass.callWS({type:cs,entity_id:this.config.camera_entity})}catch(e){this.exportError=this.exportErrorKey(e)}},this.markExportStart=()=>{let e=this.exportSelection;e&&(this.exportRange=nf(e,this.position,this.index.count))},this.markExportEnd=()=>{let e=this.exportSelection;e&&(this.exportRange=rf(e,this.position,this.index.count))},this.onPickDate=e=>{let t=e.target.value;if(!t)return;let n=ra(this.days,t);n>=0&&this.moveToDay(this.days[n])},this.closeFullscreen=()=>{let e=this.fullscreenLayer;e&&(this.fullscreenLayer=void 0,this.fullscreenControls=void 0,this.fullscreenFrame=void 0,this.fullscreenResize?.disconnect(),this.fullscreenResize=void 0,this.fullscreenRowWidth=0,this.zoom=Q,this.pointers.clear(),this.tapTimer!==void 0&&window.clearTimeout(this.tapTimer),this.tapTimer=void 0,e.remove(),this.renderRoot.querySelector(`.layers`)?.focus())},this.onZoomWheel=e=>{e.preventDefault();let{px:t,py:n,w:r,h:i}=this.framePoint(e.clientX,e.clientY),a=e.ctrlKey?e.deltaY*nv:e.deltaY;this.setZoom(r_(this.zoom,a_(a,e.deltaMode),t,n,r,i))},this.onZoomPointerDown=e=>{this.pointers.size===0&&(this.pointerMoved=!1,this.pointerTravel=0),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),e.currentTarget.setPointerCapture?.(e.pointerId)},this.onZoomPointerMove=e=>{let t=this.pointers.get(e.pointerId);if(!t)return;let n={x:e.clientX,y:e.clientY};this.pointerTravel+=Math.hypot(n.x-t.x,n.y-t.y),this.pointerTravel>tv&&(this.pointerMoved=!0);let r=[...this.pointers].filter(([t])=>t!==e.pointerId);this.pointers.set(e.pointerId,n);let{w:i,h:a}=this.framePoint(0,0);if(r.length===0){this.zoom.scale>1&&this.setZoom(i_(this.zoom,n.x-t.x,n.y-t.y,i,a));return}let o=r[0][1],s=Math.hypot(t.x-o.x,t.y-o.y),c=Math.hypot(n.x-o.x,n.y-o.y);if(s===0)return;let l=this.framePoint((n.x+o.x)/2,(n.y+o.y)/2),u=r_(this.zoom,c/s,l.px,l.py,i,a);this.setZoom(i_(u,(n.x-t.x)/2,(n.y-t.y)/2,i,a))},this.onZoomPointerUp=e=>{this.pointers.delete(e.pointerId)},this.onZoomTap=e=>{if(e.stopPropagation(),!this.pointerMoved){if(this.tapTimer!==void 0){window.clearTimeout(this.tapTimer),this.tapTimer=void 0;let{px:t,py:n,w:r,h:i}=this.framePoint(e.clientX,e.clientY);this.setZoom(this.zoom.scale>1?Q:r_(Q,t_,t,n,r,i))}else this.tapTimer=window.setTimeout(()=>{this.tapTimer=void 0,this.zoom.scale===1&&this.closeFullscreen()},rv)}},this.onFullscreenKey=e=>{let t=e.composedPath()[0]!==this.fullscreenLayer;if(e.key===`Escape`||e.key===`Enter`&&!t)e.preventDefault(),this.closeFullscreen();else if((e.key===`+`||e.key===`=`||e.key===`-`)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();let{w:t,h:n}=this.framePoint(0,0);this.setZoom(r_(this.zoom,e.key===`-`?1/1.5:1.5,t/2,n/2,t,n))}else e.key===`0`&&!e.ctrlKey&&!e.metaKey?(e.preventDefault(),this.setZoom(Q)):e.key===` `&&!t?(e.preventDefault(),this.togglePlay()):(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&!t?(e.preventDefault(),this.stepBy(e.key===`ArrowLeft`?-1:1)):e.key===`Tab`&&this.trapTab(e)},this.onStageClick=e=>{let t=e.composedPath(),n=t.indexOf(e.currentTarget);(n===-1?t:t.slice(0,n)).some(e=>e instanceof HTMLElement&&(e.classList.contains(`controls`)||e.classList.contains(`player`)||e.classList.contains(`crop-window`)||e.classList.contains(`readout-row`)||e.classList.contains(`readout-fold`)))||this.activatePicture()}}static{this.styles=nr}setConfig(e){if(!e?.camera_entity)throw Error(G(`error.no_camera`,this.hass?.locale?.language));let t=this.config?.camera_entity;this.config=L({...e,entities:(e.entities??[]).filter(e=>e?.entity),entities_left:(e.entities_left??[]).filter(e=>e?.entity)}),this.speed=rr.includes(this.config.speed)?this.config.speed:l0,this.speedBeforeDaily=this.speed,this.dailySeconds=H(this.config.daily_time)??H(I.daily_time)??0,this.looping=cv(this.config.camera_entity)??this.config.loop,this.config.camera_entity!==t&&(this.frameSize=null,this.comparison=void 0,this.applyAspect(ey(this.config.camera_entity))),this.setDaily(this.config.one_per_day)}static getConfigElement(){return document.createElement(`webcam-timelapse-card-editor`)}static getStubConfig(e){return{camera_entity:Object.keys(e.states).find(t=>t.startsWith(`camera.`)&&e.entities?.[t]?.platform===`webcam_timelapse`)??``}}getCardSize(){let[e,t]=this.stageAspect;return Math.ceil((525*t/e+84)/50)+(this.config?.title||this.config?.show_name?1:0)}getGridOptions(){return{columns:`full`,rows:`auto`,min_columns:6,min_rows:6}}get _fixedHeight(){return this.layout===`grid`&&typeof(this.config?.grid_options?.rows??this.getGridOptions().rows)==`number`}connectedCallback(){super.connectedCallback(),document.addEventListener(`visibilitychange`,this.onVisibilityChange),this.intersectionObserver=new IntersectionObserver(e=>{this.onScreen=e.some(e=>e.isIntersecting),this.reconcilePlayback(),this.loadedPosition!==void 0&&this.warmWindow()}),this.intersectionObserver.observe(this),this.resizeObserver=new ResizeObserver(e=>{let t=e[0]?.contentRect.width;t&&(this.trackWidth=t-ov)}),this.resizeObserver.observe(this),this.exportOpen&&this.subscribeExport(),this.hasUpdated&&this.hass&&this.config&&this.refreshIndex()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`visibilitychange`,this.onVisibilityChange),this.intersectionObserver?.disconnect(),this.resizeObserver?.disconnect(),this.stopPlayback(),this.indexTimer&&window.clearTimeout(this.indexTimer),this.scrubSettle&&window.clearTimeout(this.scrubSettle),this.ring.clear(),this.scrubbing=!1,this.warmToken++,this.warmedWindow=void 0,this.frames.clear(),this.smallFrames.clear(),this.unsubscribeExport(),this.watching=!1,this.closeFullscreen()}willUpdate(e){e.has(`hass`)&&this.hass&&this.index===ic&&(this.refreshIndex(),this.refreshHistory())}reconcilePlayback(){this.playing&&this.visible&&this.onScreen?this.startPlayback():this.stopPlayback()}async refreshIndex(){if(this.hass?.callWS&&this.config){try{let e=await this.hass.callWS({type:is,entity_id:this.config.camera_entity}),t=this.position>=this.lastPosition,n=J(this.index,this.position),r=this.index;this.index=e,this.present=sc(e),this.position=t||n===null||e.t0===null?this.lastPosition:this.snap(ac(e,n)),this.moveExportRange(r,e),await this.updateComplete,this.startAutoplayIfRequested()||this.swapInFrame(),this.refreshLuma(),this.indexError=void 0}catch(e){this.indexError=e instanceof Error?e.message:`Could not load the timeline.`}this.isConnected&&this.scheduleIndexRefresh()}}async refreshLuma(){let e=rc(this.config?.deflicker??I.deflicker,this.index.step);if(!this.hass?.callWS||e===0||!this.config)this.gains=/* @__PURE__ */ new Float32Array;else{try{let t=await this.hass.callWS({type:as,entity_id:this.config.camera_entity});this.gains=nc(t.luma,{...ec,radius:e})}catch{this.gains=/* @__PURE__ */ new Float32Array}this.requestUpdate()}}async refreshHistory(){let e=eu(this.config);if(!this.hass||e.length===0)return;let t={};for(let n of e)n.time_attribute&&(t[n.entity]=n.time_attribute);let n=Math.max(this.config?.graph_hours??I.graph_hours,...e.map(e=>e.graph_hours??0)),r=this.index.retention_days>0?this.index.retention_days:this.index.t0===null?14:Math.ceil((Date.now()/1e3-this.index.t0)/86400);this.history=await up(this.hass,e.map(e=>e.entity),{days:r+1+Math.ceil(n/48),timeAttributes:t})}scheduleIndexRefresh(){this.indexTimer&&window.clearTimeout(this.indexTimer);let e=Math.min(this.index.step,600)*1e3+Math.random()*15e3;this.indexTimer=window.setTimeout(()=>void this.refreshIndex(),e)}get cadence(){let e=al(this.speed);return this.daily?{...e,stride:1}:e}get frameDelay(){return this.cadence.frameDelay}get fadeDuration(){return this.changingSide?0:ll(this.speed,this.frameDelay,{playing:this.playing,reducedMotion:e_()})}async runPlayback(e){let t=!1;for(;this.playToken===e&&this.playing;){if(t){let e=aa(this.playable,this.position,this.cadence.stride,this.window,this.looping);if(e===null){this.playing=!1;break}this.position=e}t=!0;let n=performance.now();if(await this.swapInFrame(),this.prefetchAhead(),this.playToken!==e)return;let r=this.frameDelay-(performance.now()-n);r>0&&await new Promise(e=>{window.setTimeout(e,r)})}}startPlayback(){if(this.playToken!==void 0)return;let e=++this.playCounter;this.playToken=e,this.runPlayback(e).finally(()=>{this.playToken===e&&(this.playToken=void 0)})}stopPlayback(){this.playToken=void 0}startAutoplayIfRequested(){return!this.autoplayPending||!lc(this.index)||(this.autoplayPending=!1,this.preview||!cl({configured:this.config?.autoplay??I.autoplay,reducedMotion:e_(),alreadyPlaying:this.playing}))?!1:(this.togglePlay(),!0)}renderLoopButton(){return k`<ha-icon-button
      class="loop ${this.looping?`on`:``}"
      .label=${this.t(this.looping?`controls.loop_off`:`controls.loop_on`)}
      aria-pressed=${this.looping?`true`:`false`}
      @click=${this.toggleLoop}
    >
      <ha-icon .icon=${this.looping?`mdi:repeat`:`mdi:repeat-off`}></ha-icon>
    </ha-icon-button>`}renderName(){let e=this.config;if(!e)return j;let t=e.show_name?this.hass?.states[e.camera_entity]?.attributes.friendly_name??e.camera_entity:void 0,n=e.title?.trim()||t;return n?k`<div class="name ${e.title_size}" title=${n}>${n}</div>`:j}setSpeed(e){this.speed=e,this.ring=new tl(nl(this.speed)),this.prefetchedThrough=-1}get playable(){if(!this.daily)return this.present;let{present:e,dailySeconds:t,timeZone:n}=this,r=this.dailyCache;if(r?.from===e&&r.seconds===t&&r.timeZone===n)return r.daily;let i=ca(this.index,e,this.days,t,n);return this.dailyCache={from:e,seconds:t,timeZone:n,daily:i},i}get lastPosition(){let e=Math.max(0,this.index.count-1);return this.daily?cc(this.playable,e,-1)??e:e}snap(e){if(!this.daily)return e;let t=this.days[z(this.days,e)];return la(this.playable,e,t)??e}setDaily(e){this.daily!==e&&(this.exportFps=e?5:24),this.daily=e,e&&(this.speedBeforeDaily=this.speed),this.setSpeed(e?Math.min(this.speed,u0):this.speedBeforeDaily),this.resnap()}resnap(){this.prefetchedThrough=-1,this.warmToken++,this.warmedWindow=void 0;let e=this.snap(this.position);e===this.position?this.loadedPosition!==void 0&&this.swapInFrame():this.goTo(e)}goTo(e){this.position=Math.min(Math.max(e,0),Math.max(0,this.index.count-1)),this.swapInFrame(),this.prefetchAhead()}swapInFrame(){return this.swaps.request()}async performSwap(){let e=this.position,t=this.frameSources(e);if(t.length===0)return;let n=++this.frameGeneration,r=this.useLayerA?this.layerB:this.layerA;if(!r)return;let i=!1;for(let a of t){let t=a.archived?await this.cacheFor(a.width).get(a.url):a.url;if(t===null)continue;let o=new URL(t,document.baseURI).href;r.src=t;try{await r.decode()}catch{}let s=sl({currentSrc:r.currentSrc,requested:o,complete:r.complete,naturalWidth:r.naturalWidth});if(s===`pending`&&!this.playing&&(await this.awaitLoad(r),s=sl({currentSrc:r.currentSrc,requested:o,complete:r.complete,naturalWidth:r.naturalWidth})),s===`failed`)continue;if(s===`pending`){i=!0;continue}if(n!==this.frameGeneration)return;this.revealFrame(r,this.useLayerA?this.layerA:this.layerB),this.useLayerA=!this.useLayerA,this.shownSrc=r.src,this.updateFullscreen();let c=this.index.frame_size;c?this.noteFrameSize(c[0],c[1]):a.width===null&&this.noteFrameSize(r.naturalWidth,r.naturalHeight),this.loadedPosition=e,this.shownWidth=a.width,this.frameError=void 0,this.requestUpdate(),this.refineShown(),this.warmWindow();return}n===this.frameGeneration&&(this.playing||i||(this.frameError=t[0]?.url,this.requestUpdate()))}awaitLoad(e){return new Promise(t=>{let n,r=()=>{n!==void 0&&window.clearTimeout(n),e.removeEventListener(`load`,r),e.removeEventListener(`error`,r),t()};e.addEventListener(`load`,r),e.addEventListener(`error`,r),n=window.setTimeout(r,ev)})}revealFrame(e,t){let n=this.fadeDuration;t&&(t.style.transition=`none`,t.style.opacity=`1`,t.style.zIndex=`1`),e.style.zIndex=`2`,n===0?(e.style.transition=`none`,e.style.opacity=`1`):(e.style.transition=`none`,e.style.opacity=`0`,e.getBoundingClientRect(),e.style.transition=`opacity ${n}ms linear`,e.style.opacity=`1`)}frameSources(e){let t=[],n=lg(this.hass?.states[this.config.camera_entity]?.attributes.entity_picture);this.endsLive&&e>=this.index.count-1&&n&&t.push({url:n,archived:!1,width:null});let r=oc(this.index,e);if(r){let e=ah(this.index.sizes??[],this.frameWidth,e=>this.cacheFor(e).has(X(r,e)),e=>this.cacheFor(e).requested(X(r,e)));t.push({url:X(r,e),archived:!0,width:e}),e!==null&&t.push({url:r,archived:!0,width:null})}return t}get frameWidth(){return this.widthWhile(this.playing,this.scrubbing)}widthWhile(e,t){return ih({sizes:this.index.sizes??[],cssPixels:this.pictureCssWidth,pixelRatio:window.devicePixelRatio||1,playing:e,speed:this.speed,fullscreen:this.showingFullscreen,scrubbing:t,storedWidth:this.index.frame_size?.[0]??null})}get pictureCssWidth(){if(!this.showingFullscreen)return this.trackWidth+ov;let[e,t]=this.frameSize??[16,9],n=this.fullscreenFrame?.getBoundingClientRect(),r=n?.width||window.innerWidth,i=n?.height||window.innerHeight;return Math.min(r,i*e/t)*this.zoom.scale}cacheFor(e){return e!==null&&e===this.warmWidth?this.smallFrames:this.frames}get warmWidth(){return this.index.sizes?.[0]??null}get showingFullscreen(){return this.fullscreenLayer!==void 0}refineShown(){let e=this.loadedPosition,t=this.frameWidth;e===void 0||this.playing||this.shownWidth===void 0||dm(this.shownWidth)>=dm(t)||this.refine(e,t)}async refine(e,t){let n=oc(this.index,e);if(!n)return;let r=await this.cacheFor(t).get(X(n,t));if(r===null||this.position!==e||this.playing)return;let i=new Image;i.src=r,await i.decode().catch(()=>void 0),this.position!==e||this.playing||this.swapInFrame()}warmWindow(){let e=this.warmWidth;if(e===null||this.playing||this.scrubbing||!this.visible||!this.onScreen||uv())return;let{from:t,to:n}=this.window,r=`${t}-${n}@${e}`,i=this.playable;if(this.warmedWindow===r)return;this.warmedWindow=r;let a=++this.warmToken,o=this.index,s=sh(t,n,this.position,e=>i[e]!==0),c=()=>a===this.warmToken&&this.index===o&&!this.playing&&!this.scrubbing&&this.visible&&this.onScreen,l=0,u=async()=>{for(;l<s.length&&c();){let t=oc(o,s[l++]);t&&await this.smallFrames.get(X(t,e))}};Promise.all([u(),u()]).then(()=>{l<s.length&&this.warmedWindow===r&&a===this.warmToken&&(this.warmedWindow=void 0)})}prefetchAhead(){let e=ol(this.playable,this.position,nl(this.speed),this.cadence.stride,this.prefetchedThrough),t=this.frameWidth;for(let n of e){let e=oc(this.index,n);e&&this.cacheFor(t).get(X(e,t)).then(e=>{e&&this.ring.prefetch(e)}),this.prefetchedThrough=n}}scrubTo(e){let t=this.snap(e);this.position=t,this.pendingPosition=t,this.scrubbing=!0;let n=performance.now();n-this.lastScrubAt>=d0&&(this.lastScrubAt=n,this.loadPendingPosition()),this.scrubSettle&&window.clearTimeout(this.scrubSettle),this.scrubSettle=window.setTimeout(()=>{this.scrubSettle=void 0,this.settleScrub()},d0)}loadPendingPosition(){let e=this.pendingPosition;e!==void 0&&e!==this.loadedPosition&&this.goTo(e)}settleScrub(){this.scrubbing=!1,this.loadPendingPosition(),this.refineShown()}stepBy(e){let t=cc(this.playable,this.position+e,e);t!==null&&this.goTo(t)}get changingSide(){let{left:e,right:t}=this.comparison?.held??{};return e!==void 0&&t!==void 0}async pickSide(e){let t=this.comparison?.active,n=J(this.index,this.position);if(t===void 0||t===e||n===null)return;this.playing=!1,this.stopPlayback();let r=await this.stillFrame(n),i=this.comparison,a=i?.held[e];if(!i||i.active!==t||!a||(this.comparison={active:e,held:{...i.held,[t]:{slot:n,src:r}}},this.position=this.snap(ac(this.index,a.slot)),await this.swapInFrame(),this.comparison?.active!==e))return;let{[e]:o,...s}=this.comparison.held;this.comparison={active:e,held:s}}async stillFrame(e){let t=oc(this.index,ac(this.index,e));if(t===null)return null;let n=this.widthWhile(!1,!1),r=await this.cacheFor(n).get(X(t,n))??await this.frames.get(t);if(r===null)return null;let i=new Image;return i.src=r,await i.decode().catch(()=>void 0),r}moveExportRange(e,t){if(this.exportRange===null||e.t0===null||t.t0===null)return;let{start:n,end:r}=this.exportRange,i=n=>Math.round((e.t0+n*e.step-t.t0)/t.step);this.exportRange=tf({start:i(n),end:i(r)},t.count)}get exportSelection(){let e=ef(this.index);return e===null?null:this.exportRange===null?e:tf(this.exportRange,this.index.count)}get exportRunning(){return this.exportStatus?.state===`running`}get exportSize(){return this.exportSizes[this.exportAspect]}setExportSize(e,t){this.exportSizes={...this.exportSizes,[this.exportAspect]:{...this.exportSize,[e]:t}}}noteFrameSize(e,t){if(e<=0||t<=0||this.frameSize?.[0]===e&&this.frameSize[1]===t)return;this.frameSize=[e,t];let n=ny(e,t);this.applyAspect(n),this.config&&ty(this.config.camera_entity,n)}applyAspect(e){e?this.style.setProperty(`--wtl-aspect`,e):this.style.removeProperty(`--wtl-aspect`);let[t,n]=(e??`4 / 3`).split(` / `).map(Number);this.stageAspect=[t||4,n||3]}get exportCropAxis(){return this.frameSize?nd(this.frameSize,this.exportAspect):null}onHandleDown(e,t){let n=e.currentTarget.parentElement;n&&!this.exportRunning&&(e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),this.exportDrag={kind:t,track:n.getBoundingClientRect(),before:this.exportRange,position:this.position})}async subscribeExport(){this.unsubscribeExport();let e=this.hass?.connection;if(!e||!this.config)return;let t=++this.exportSubscription;try{let n=await e.subscribeMessage(e=>{t===this.exportSubscription&&this.onExportStatus(e)},{type:ss,entity_id:this.config.camera_entity});if(t!==this.exportSubscription){n();return}this.exportUnsubscribe=n}catch(e){t===this.exportSubscription&&(this.exportError=this.exportErrorKey(e))}}unsubscribeExport(){this.exportSubscription++;let e=this.exportUnsubscribe;this.exportUnsubscribe=void 0,e&&Promise.resolve(e()).catch(()=>void 0)}onExportStatus(e){this.exportStatus=e,e.state!==`done`||!e.result?(this.exportUrl=void 0,this.exportUrlFor=void 0,this.watching=!1):this.resolveExportUrl(e.result.media_content_id)}async resolveExportUrl(e){if(this.exportUrlFor!==e&&this.hass?.callWS){this.exportUrlFor=e,this.exportUrl=void 0;try{let t=await this.hass.callWS({type:ls,media_content_id:e});if(this.exportUrlFor!==e)return;this.exportUrl=this.hass.hassUrl?.(t.url)??t.url}catch{}}}renderPlayer(){return!this.watching||!this.exportUrl?j:k`<div class="player" role="group" aria-label=${this.t(`export.player`)} @keydown=${this.onPlayerKey}>
      <video
        src=${this.exportUrl}
        controls
        autoplay
        playsinline
      ></video>
      <ha-icon-button
        class="player-close"
        .label=${this.t(`export.close_video`)}
        @click=${this.closePlayer}
      >
        <ha-icon icon="mdi:close"></ha-icon>
      </ha-icon-button>
    </div>`}exportErrorKey(e){return(typeof e==`object`&&e&&`code`in e?String(e.code):``)||`unknown`}presetExport(e){this.exportRange=e===null?null:af(this.index,e)}exportErrorText(e,t){let n=this.t(`export.error.${e}`);return n.startsWith(`export.error.`)?t||this.t(`export.error.unknown`):n}get timeZone(){return this.hass?.config?.time_zone??Intl.DateTimeFormat().resolvedOptions().timeZone}get language(){return this.hass?.locale?.language??this.hass?.language??`en`}t(e,t){return t===void 0?G(e,this.language):G(e,this.language,`{v}`,t)}get endsLive(){return!this.daily&&this.comparison===void 0}get atLive(){return this.endsLive&&this.position>=this.index.count-1}get days(){let e=[this.index.t0,this.index.count,this.index.step,JSON.stringify(this.index.gaps),this.timeZone].join(`|`);return this.daysCache?.key!==e&&(this.daysCache={key:e,days:na(this.index,this.present,this.timeZone)}),this.daysCache.days}get oneDay(){return this.config?.day_timeline===!0&&!this.daily&&this.index.step<43200}get window(){let e={from:0,to:Math.max(0,this.index.count-1)};if(!this.oneDay)return e;let t=this.days[z(this.days,this.position)];return t?{from:t.from,to:t.to}:e}shiftDay(e){if(this.daily){this.stepBy(e);return}let t=this.days,n=B(t,z(t,this.position)+e,e);n<0||this.moveToDay(t[n])}hasDay(e){if(this.daily)return cc(this.playable,this.position+e,e)!==null;let t=this.days;return B(t,z(t,this.position)+e,e)>=0}moveToDay(e){this.daily?this.goTo(this.snap(e.from)):this.goTo(ua(this.index,this.present,e,this.position,this.timeZone))}openFullscreen(){if(this.fullscreenLayer||!this.shownSrc)return;let e=document.createElement(`div`);e.setAttribute(`role`,`dialog`),e.setAttribute(`aria-modal`,`true`),e.setAttribute(`aria-label`,this.t(`actions.show_fullscreen`)),e.tabIndex=-1,Object.assign(e.style,{position:`fixed`,inset:`0`,zIndex:`9999`,display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,background:`rgba(0, 0, 0, 0.92)`,cursor:`zoom-out`,outline:`none`,height:`100dvh`,boxSizing:`border-box`,padding:`env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px)`});let t=document.createElement(`div`);Object.assign(t.style,{width:`100%`,flex:`1 1 0`,minHeight:`0`,overflow:`hidden`,touchAction:`none`,cursor:`zoom-in`});let n=document.createElement(`img`);n.alt=``,n.draggable=!1,Object.assign(n.style,{width:`100%`,height:`100%`,objectFit:`contain`,transformOrigin:`0 0`}),t.append(n),t.addEventListener(`wheel`,this.onZoomWheel,{passive:!1}),t.addEventListener(`pointerdown`,this.onZoomPointerDown),t.addEventListener(`pointermove`,this.onZoomPointerMove),t.addEventListener(`pointerup`,this.onZoomPointerUp),t.addEventListener(`pointercancel`,this.onZoomPointerUp),t.addEventListener(`click`,this.onZoomTap);let r=this.constructor.elementStyles,i=document.createElement(`div`);i.dataset.wtl=`close`,s(i.attachShadow({mode:`open`}),r),Object.assign(i.style,{position:`absolute`,top:`calc(var(--ha-space-2, 8px) + env(safe-area-inset-top, 0px))`,right:`calc(var(--ha-space-2, 8px) + env(safe-area-inset-right, 0px))`,width:`44px`,height:`44px`}),on(k`<ha-icon-button
        class="fullscreen-close"
        .label=${this.t(`actions.close_fullscreen`)}
        @click=${e=>{e.stopPropagation(),this.closeFullscreen()}}
      >
        <ha-icon icon="mdi:close"></ha-icon>
      </ha-icon-button>`,i.shadowRoot,{host:this});let a=document.createElement(`div`);a.dataset.wtl=`caption`,Object.assign(a.style,{flex:`none`,color:`#fff`,font:`var(--ha-font-size-m, 14px) var(--ha-font-family-body, sans-serif)`,fontVariantNumeric:`tabular-nums`,padding:`var(--ha-space-2, 8px)`});let o=document.createElement(`div`);o.dataset.wtl=`controls`,s(o.attachShadow({mode:`open`}),r),Object.assign(o.style,{width:`min(calc(100% - 16px), 960px)`,boxSizing:`border-box`,padding:`var(--ha-space-1, 4px) var(--ha-space-2, 8px)`,marginBottom:`var(--ha-space-2, 8px)`,flex:`none`,borderRadius:`var(--ha-card-border-radius, 12px)`,background:`var(--card-background-color, #fff)`,cursor:`default`}),o.addEventListener(`click`,e=>e.stopPropagation()),e.append(t,a,o,i),e.addEventListener(`click`,this.closeFullscreen),e.addEventListener(`keydown`,this.onFullscreenKey),e.addEventListener(`wheel`,e=>e.preventDefault(),{passive:!1}),document.body.append(e),this.fullscreenLayer=e,this.fullscreenControls=o,this.fullscreenFrame=t,this.zoom=Q,this.fullscreenResize=new ResizeObserver(e=>{let t=Math.round(e[0]?.contentRect.width??0);t!==this.fullscreenRowWidth&&(this.fullscreenRowWidth=t,this.renderFullscreenControls())}),this.fullscreenResize.observe(o),this.refineShown(),this.warmWindow(),this.updateFullscreen(),this.renderFullscreenControls(),e.focus()}updated(e){super.updated(e),this.renderFullscreenControls()}renderFullscreenControls(){let e=this.fullscreenControls;if(!e?.shadowRoot||!this.config)return;let t=J(this.index,this.position),n=this.fullscreenRowWidth,r=n>0?Math.max(80,n-(n<300?av:iv)):this.rulerWidth;on(this.renderTimeRow(t,r),e.shadowRoot,{host:this})}setZoom(e){this.zoom=e;let t=this.fullscreenFrame,n=t?.querySelector(`img`);t&&n&&(n.style.transform=o_(e),t.style.cursor=e.scale>1?`grab`:`zoom-in`)}framePoint(e,t){let n=this.fullscreenFrame.getBoundingClientRect();return{px:e-n.left,py:t-n.top,w:n.width,h:n.height}}trapTab(e){let t=[...this.fullscreenControls?.shadowRoot?.querySelectorAll(`ha-icon-button, input`)??[],...this.fullscreenLayer?.querySelector(`[data-wtl="close"]`)?.shadowRoot?.querySelectorAll(`ha-icon-button`)??[]],n=e.composedPath(),r=t.findIndex(e=>n.includes(e)),i=t.length-1,a=r<=0,o=r===-1||r===i;(e.shiftKey?!a:!o)||(e.preventDefault(),t[e.shiftKey?i:0]?.focus())}updateFullscreen(){let e=this.fullscreenLayer;if(!e||!this.shownSrc)return;let t=e.querySelector(`img`),n=e.querySelector(`[data-wtl="caption"]`);if(!t||!n)return;t.src!==this.shownSrc&&(t.src=this.shownSrc),t.style.filter=this.frameFilter;let r=J(this.index,this.position),i=this.config?.camera_entity??``;n.textContent=[this.config?.title??this.hass?.states[i]?.attributes.friendly_name,this.atLive?this.t(`badge.live`):r===null?``:ea(r,this.timeZone,this.language,this.config?.show_timezone)].filter(Boolean).join(` · `)}get onGap(){return this.present.length>0&&!this.present[this.position]}render(){if(!this.config||!this.hass)return k`<ha-card></ha-card>`;let e=this.index.t0===null?null:this.index.t0+this.position*this.index.step;return this.config.camera_entity in this.hass.states?k`
      <ha-card class=${this._fixedHeight?`fixed-height`:``}>
        ${c0(this.hass,{domain:`webcam_timelapse`,version:ns,name:`Webcam Timelapse`,preview:this.preview})}
        ${this.renderName()}
        ${this.renderStage(e)}
        ${this.renderMissingReadouts()}
        ${lc(this.index)?this.config.day_timeline?k`${this.renderDayRow()}${this.renderTimeRow(e)}`:k`${this.renderTimeline(e)}${this.daily?this.renderDailyRow():j}`:j}
        ${this.renderDailyEmpty()}
        ${lc(this.index)&&this.config.show_export&&this.exportOpen?this.renderExport():j}
      </ha-card>
    `:k`
        <ha-card>
          ${c0(this.hass,{domain:`webcam_timelapse`,version:ns,name:`Webcam Timelapse`,preview:this.preview})}
          ${this.renderName()}
          ${this.renderMissing([this.config.camera_entity])}
        </ha-card>
      `}renderMissing(e){return k`
      <div class="warning">
        <ha-alert alert-type="warning">${G(`common.entity_unavailable`,this.language,`{entity}`,e.join(`, `))}</ha-alert>
      </div>
    `}renderMissingReadouts(){if(!this.hass)return j;let e=this.hass.states,t=[...new Set(eu(this.config).map(e=>e.entity).filter(t=>!(t in e)))];return t.length===0?j:this.renderMissing(t)}get frameFilter(){return this.filterAt(this.position,this.onGap)}filterAt(e,t=!1){let n=this.gains[e]??1,r=[];return n!==1&&r.push(`brightness(${n.toFixed(3)})`),t&&r.push(`grayscale(0.5)`,`brightness(0.5)`),r.length>0?r.join(` `):`none`}renderStage(e){return lc(this.index)?k`
      <div
        class="stage"
        style="--wtl-frame-filter:${this.frameFilter}"
        @click=${this.onStageClick}
      >
        <div
          class="layers"
          role=${this.comparison?`presentation`:`button`}
          tabindex=${this.comparison?j:`0`}
          aria-label=${this.comparison?j:this.t(this.config?.tap_fullscreen?`actions.show_fullscreen`:`actions.show_camera`)}
          @keydown=${e=>this.onActivateKey(e,this.config.camera_entity)}
        >
          <img class="layer a" alt="" decoding="async" fetchpriority="high" />
          <img class="layer b" alt="" decoding="async" fetchpriority="high" />
        </div>
        ${this.renderCropMask()} ${this.renderComparison()}
        ${this.frameError?k`<div class="empty">
              <div>${this.t(`empty.frame_failed`)}</div>
              <div class="detail">${this.frameError}</div>
            </div>`:j}
        ${this.comparison?this.renderSides(this.comparison):this.renderLabels(e)}
        ${this.config?.day_timeline?j:this.renderControls()}
        ${this.renderPlayer()}
      </div>
    `:k`
        <div class="stage">
          <div class="empty">
            ${this.indexError?k`
                  <div>${this.t(`empty.index_failed`)}</div>
                  <div class="detail">${this.indexError}</div>
                `:k`
                  <div>${this.t(`empty.no_frames`)}</div>
                  <div>${this.t(`empty.first_soon`)}</div>
                `}
          </div>
        </div>
      `}renderComparison(){let e=this.comparison;return e?k`<div
      class="compare"
      style="--wtl-split:${this.split}%"
      @pointerdown=${this.onSplitDown}
      @pointermove=${this.onSplitMove}
      @pointerup=${this.onSplitUp}
      @pointercancel=${this.onSplitCancel}
    >
      ${lo.map(t=>{let n=e.held[t];return!n||n.src===void 0?j:n.src===null?k`<div class="half ${t} empty">${this.t(`empty.frame_failed`)}</div>`:k`<img
              class="half ${t}"
              alt=""
              draggable="false"
              style="filter:${this.filterAt(ac(this.index,n.slot))}"
              .src=${n.src}
            />`})}
      <input
        type="range"
        min="0"
        max="100"
        .value=${String(this.split)}
        aria-label=${this.t(`compare.divider`)}
        aria-valuetext="${this.split} %"
        @input=${e=>{this.split=Number(e.target.value)}}
      />
      <span class="divider" aria-hidden="true"
        ><ha-icon icon="mdi:arrow-split-vertical"></ha-icon
      ></span>
    </div>`:j}renderLabels(e){return k`
      ${e===null?j:k`<div class="stamp">
              <time datetime=${(/* @__PURE__ */ new Date(e*1e3)).toISOString()}>
                ${ea(e,this.timeZone,this.language,this.config?.show_timezone)}
              </time>
            </div>
            ${this.renderReadouts(e)}`}
      ${this.onGap?k`<div class="badge gap">${this.t(`badge.gap`)}</div>`:this.atLive?k`<div class="badge live">${this.t(`badge.live`)}</div>`:j}
    `}renderSides(e){return k`<div role="group" aria-label=${this.t(`compare.sides`)}>
      ${lo.map(t=>{let n=e.active===t,r=n?J(this.index,this.position):e.held[t]?.slot,i=r==null?`–`:ea(r,this.timeZone,this.language,this.config?.show_timezone);return k`<button
          class="side ${t}"
          aria-pressed=${n?`true`:`false`}
          aria-label=${this.t(`compare.${t}`,i)}
          title=${this.t(`compare.pick`)}
          @click=${()=>void this.pickSide(t)}
        >
          ${i}
        </button>`})}
    </div>`}renderReadouts(e){let t=dl(this.config);return t.length===0?j:k`<div class=${[`readouts`,...t.length>1?[`pair`]:[],...this.config?.day_timeline?[]:[`over-pill`]].join(` `)}>
      ${t.map(t=>this.renderReadout(e,t))}
    </div>`}renderReadout(e,t){let n=`readout ${t.side===`left`?`left`:``}`;if(this.folded.has(t.side))return k`<div class="${n} folded">
        ${this.renderFoldToggle(t.side,!0)}
      </div>`;let r=t.entities,i=e*1e3,a=r.map(e=>{let t=this.history.get(e.entity)??[],n=nm(t),r=dp(t,i,n.staleAfter),a=e.name??this.hass?.states[e.entity]?.attributes.friendly_name??e.entity,o=e.unit??this.hass?.states[e.entity]?.attributes.unit_of_measurement??``,s=e.color??`var(--wtl-accent)`,c=r===null?`—`:`${r.value.toFixed(e.decimals??1)}${o?` ${o}`:``}`,l=this.config?dr(e,this.config):I.graph_hours,u=e.graph===!0&&this.config?.show_graph===!0,d=u?im(t,i,l):[],f=u&&this.config?.show_sun===!0?this.nightsAround(i,l):[],p=u?um({points:d,at:i,hours:l,color:s,label:`${a} history`,quantum:n.quantum,nights:f}):null,m=p===null?0:lm(d),h=p===null?j:k`<div class="spark-scale">
            <span
              >${m===0?this.t(`spark.flat`):this.t(`spark.range`,`${ug(m)}${o?` ${o}`:``}`)}</span
            >
            <span>${dg(l)}</span>
          </div>`,ee=this.hass?.states[e.entity],g=e.show_icon&&ee?k`<ha-state-icon
              class="readout-icon"
              style="color:${s}"
              .hass=${this.hass}
              .stateObj=${ee}
            ></ha-state-icon>`:j;return k`
        <div
          class="readout-row ${r?.stale?`stale`:``}"
          role="button"
          tabindex="0"
          aria-label=${this.t(`actions.show_entity`,a)}
          @click=${()=>this.fireMoreInfo(e.entity)}
          @keydown=${t=>this.onActivateKey(t,e.entity)}
        >
          ${g}
          <span class="readout-name" style="color:${s}">${a}</span>
          <span class="readout-value">${c}</span>
          ${r===null?j:k`<span class="readout-at"
                >${ta(Math.round(r.at/1e3),this.timeZone,this.language)}</span
              >`}
        </div>
        ${p?k`<div class="spark-wrap">${p}${h}</div>`:j}
      `});return k`<div class=${n}>
      <div class="readout-head">
        ${t.title?k`<div class="readout-title">${t.title}</div>`:j}
        ${this.renderFoldToggle(t.side,!1)}
      </div>
      ${a}
    </div>`}nightsAround(e,t){let n=t*36e5/2;return this.nightsBetween(e-n,e+n)}nightsBetween(e,t){let n=this.hass?.config?.latitude,r=this.hass?.config?.longitude;if(n===void 0||r===void 0)return[];let i=`${e}|${t}|${n}|${r}`;return this.nightCache?.key!==i&&(this.nightCache={key:i,bands:og(e,t,n,r)}),this.nightCache.bands}renderFoldToggle(e,t){return k`<ha-icon-button
      class="readout-fold"
      .label=${this.t(t?`actions.show_readings`:`actions.hide_readings`)}
      aria-expanded=${t?`false`:`true`}
      @click=${()=>this.toggleFold(e)}
    >
      <ha-icon icon=${t?`mdi:eye-outline`:`mdi:eye-off-outline`}></ha-icon>
    </ha-icon-button>`}toggleFold(e){let t=new Set(this.folded);t.delete(e)||t.add(e),this.folded=t}fireMoreInfo(e){e&&this.dispatchEvent(new CustomEvent(`hass-more-info`,{detail:{entityId:e},bubbles:!0,composed:!0}))}onActivateKey(e,t){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t===this.config?.camera_entity?this.activatePicture():this.fireMoreInfo(t))}activatePicture(){this.config&&!this.comparison&&(this.config.tap_fullscreen?this.openFullscreen():this.fireMoreInfo(this.config.camera_entity))}renderTransport(e,t){return k`<ha-icon-button
        class="step"
        .label=${this.t(`controls.previous`)}
        @click=${()=>this.stepBy(-1)}
      >
        <ha-icon icon=${e}></ha-icon>
      </ha-icon-button>
      <ha-icon-button
        class="play"
        .label=${this.playing?this.t(`controls.pause`):this.t(`controls.play`)}
        @click=${this.togglePlay}
      >
        <ha-icon .icon=${this.playing?`mdi:pause`:`mdi:play`}></ha-icon>
      </ha-icon-button>
      <ha-icon-button class="step" .label=${this.t(`controls.next`)} @click=${()=>this.stepBy(1)}>
        <ha-icon icon=${t}></ha-icon>
      </ha-icon-button>`}renderControls(){return k`
      <div class="controls">
        ${this.renderTransport(`mdi:skip-previous`,`mdi:skip-next`)}

        <span class="sep" aria-hidden="true"></span>

        <button
          class="speed"
          @click=${this.cycleSpeed}
          aria-label=${this.t(`controls.speed`,String(this.speed))}
        >
          ${this.speed}×
        </button>
        ${this.renderLoopButton()}
        ${this.renderDailyButton()} ${this.renderCompareButton()}
        <ha-icon-button .label=${this.t(`controls.now`)} @click=${this.jumpToNow}>
          <ha-icon icon="mdi:update"></ha-icon>
        </ha-icon-button>
        ${this.config?.show_export===!0?k`<ha-icon-button
                .label=${this.t(this.exportOpen?`export.close`:`export.open`)}
                @click=${this.toggleExport}
              >
                <ha-icon .icon=${this.exportOpen?`mdi:close`:`mdi:movie-open-outline`}></ha-icon>
              </ha-icon-button>`:j}
      </div>
    `}renderDayRow(){let e=this.days,t=e[z(e,this.position)],n=e[B(e,0,1)],r=e[B(e,e.length-1,-1)];return k`
      <div class="dayrow">
        <ha-icon-button
          class="day-step"
          .label=${this.t(`controls.previous_day`)}
          .disabled=${!this.hasDay(-1)}
          @click=${()=>this.shiftDay(-1)}
        >
          <ha-icon icon="mdi:chevron-left"></ha-icon>
        </ha-icon-button>
        <input
          class="day-picker"
          type="date"
          aria-label=${this.t(`controls.day`)}
          .value=${t?.date??``}
          min=${n?.date??``}
          max=${r?.date??``}
          @change=${this.onPickDate}
        />
        <ha-icon-button
          class="day-step"
          .label=${this.t(`controls.next_day`)}
          .disabled=${!this.hasDay(1)}
          @click=${()=>this.shiftDay(1)}
        >
          <ha-icon icon="mdi:chevron-right"></ha-icon>
        </ha-icon-button>
        ${this.daily?this.renderTimePicker():j}
        <div class="day-tools">
          <button
            class="speed"
            @click=${this.cycleSpeed}
            aria-label=${this.t(`controls.speed`,String(this.speed))}
          >
            ${this.speed}×
          </button>
          ${this.renderLoopButton()} ${this.renderDailyButton()} ${this.renderCompareButton()}
          <button
            class="now ${this.atLive?`on`:``}"
            aria-pressed=${this.atLive?`true`:`false`}
            aria-label=${this.t(`controls.now`)}
            @click=${this.jumpToNow}
          >
            ${this.t(`badge.live`)}
          </button>
          ${this.config?.show_export===!0?k`<ha-icon-button
                  class="export-toggle"
                  .label=${this.t(this.exportOpen?`export.close`:`export.open`)}
                  @click=${this.toggleExport}
                >
                  <ha-icon .icon=${this.exportOpen?`mdi:close`:`mdi:movie-open-outline`}></ha-icon>
                </ha-icon-button>`:j}
        </div>
      </div>
    `}renderCompareButton(){if(this.config?.show_compare!==!0)return j;let e=this.comparison!==void 0;return k`<ha-icon-button
      class="compare-toggle ${e?`on`:``}"
      .label=${this.t(e?`compare.close`:`compare.open`)}
      aria-pressed=${e?`true`:`false`}
      @click=${this.toggleCompare}
    >
      <ha-icon icon="mdi:compare"></ha-icon>
    </ha-icon-button>`}renderDailyButton(){return k`<ha-icon-button
      class="daily ${this.daily?`on`:``}"
      .label=${this.t(this.daily?`controls.daily_off`:`controls.daily_on`)}
      aria-pressed=${this.daily?`true`:`false`}
      @click=${this.toggleDaily}
    >
      <ha-icon icon="mdi:calendar-clock"></ha-icon>
    </ha-icon-button>`}renderTimePicker(){return k`<input
      class="day-picker time-picker"
      type="time"
      aria-label=${this.t(`controls.daily_time`)}
      .value=${U(this.dailySeconds)}
      @change=${this.onPickTime}
    />`}renderDailyRow(){return k`<div class="daily-row">
      <span>${this.t(`daily.label`)}</span>${this.renderTimePicker()}
    </div>`}renderDailyEmpty(){return!this.daily||!lc(this.index)||this.playable.includes(1)?j:k`<p class="daily-empty" role="status">
      ${this.t(`daily.none`,U(this.dailySeconds))}
    </p>`}renderTimeRow(e,t=this.rulerWidth){return k`
      <div class="timerow">
        ${this.renderTransport(`mdi:chevron-left`,`mdi:chevron-right`)}
        ${this.renderTimeline(e,t)}
        <span class="clock">
          ${e===null?`–`:ta(e,this.timeZone,this.language)}
        </span>
      </div>
    `}renderTimeline(e,t=this.rulerWidth){let{from:n,to:r}=this.window,i=this.oneDay,a=i?da(this.index,n,r):this.index,o=Math.max(1,a.count-1),s=(this.position-n)/o*100,c=this.config?.show_dayticks===!0,{days:l,times:u}=c?this.rulerFor(a,t):{days:[],times:[]},d=this.config?.show_sun===!0&&this.index.t0!==null?this.nightsBetween((this.index.t0+n*this.index.step)*1e3,(this.index.t0+(n+o)*this.index.step)*1e3):[];return k`
      <div class="timeline">
        ${c&&!i?k`<div class="band dates" aria-hidden="true">
              ${l.map(e=>e.label?k`<span class="lab date" style="left:${e.left}%"
                      >${e.label}</span
                    >`:j)}
            </div>`:j}

        <div class="track">
          ${d.length>0?k`<div class="nights" aria-hidden="true">
                ${d.map(e=>k`<span
                      class="night"
                      style="left:${(e.left*100).toFixed(3)}%;width:${(e.width*100).toFixed(3)}%"
                    ></span>`)}
              </div>`:j}
          ${this.renderExportBand()}
          ${c?k`<div class="marks" aria-hidden="true">
                ${u.map(e=>k`<span class="mark" style="left:${e.left}%"></span>`)}
                ${l.map(e=>k`<span
                      class="mark ${e.isMonthStart?`month`:`day`}"
                      style="left:${e.left}%"
                    ></span>`)}
              </div>`:j}
          <div class="rail"></div>
        <div class="fill" style="width:${s}%"></div>
        ${a.gaps.map(([e,t])=>k`<div
            class="gap-run"
            style="left:${e/o*100}%;width:${t/o*100}%"
          ></div>`)}
        <input
          type="range"
          min=${n}
          max=${r}
          step="1"
          .value=${String(this.position)}
          aria-label=${this.t(`track.label`)}
          aria-valuetext=${e===null?``:ea(e,this.timeZone,this.language)}
          @keydown=${this.onScrubKey}
          @input=${this.onScrub}
          @change=${this.onScrubCommit}
          />
          ${this.renderExportHandles()}
        </div>

        ${c?k`<div class="band times" aria-hidden="true">
              ${u.map(e=>e.label?k`<span class="lab time" style="left:${e.left}%"
                      >${e.label}</span
                    >`:j)}
            </div>`:j}
      </div>
    `}renderExportBand(){let e=this.exportOpen?this.exportSelection:null;if(e===null)return j;let t=this.bandOnTrack(e);return t===null?j:k`<div
      class="export-band"
      role="img"
      aria-label=${this.t(`export.band`)}
      style="left:${t.left.toFixed(3)}%;width:${t.width.toFixed(3)}%"
    ></div>`}bandOnTrack(e){let{from:t,to:n}=this.window;return e.end<t||e.start>n?null:cf({start:Math.max(e.start,t)-t,end:Math.min(e.end,n)-t},n-t+1)}renderExport(){return k`<div class="export">${this.renderExportPanel()}</div>`}renderExportPanel(){let e=this.exportSelection;if(e===null)return j;let t=e=>ea(this.index.t0+e*this.index.step,this.timeZone,this.language),n=ad(sf(this.playable,e),this.exportEvery),r=this.exportRunning,i=eu(this.config).length>0,a=dd.filter(e=>of(this.index,e));return k`
      <div class="export-panel">
        <div class="export-ends">
          <div class="export-end">
            <span class="export-label">${this.t(`export.from`)}</span>
            <span class="export-stamp">${t(e.start)}</span>
            <button
              class="export-chip"
              ?disabled=${r}
              @click=${this.markExportStart}
            >
              ${this.t(`export.start_here`)}
            </button>
          </div>
          <div class="export-end">
            <span class="export-label">${this.t(`export.to`)}</span>
            <span class="export-stamp">${t(e.end)}</span>
            <button
              class="export-chip"
              ?disabled=${r}
              @click=${this.markExportEnd}
            >
              ${this.t(`export.end_here`)}
            </button>
          </div>
        </div>

        ${a.length>0?k`<div class="export-row">
              ${a.map(e=>k`<button
                    class="export-chip"
                    ?disabled=${r}
                    @click=${()=>this.presetExport(e)}
                  >
                    ${e<48?this.t(`export.preset_hours`,String(e)):this.t(`export.preset_days`,String(e/24))}
                  </button>`)}
              <button
                class="export-chip"
                ?disabled=${r}
                @click=${()=>this.presetExport(null)}
              >
                ${this.t(`export.preset_all`)}
              </button>
            </div>`:j}

        <div class="export-row" role="group" aria-label=${this.t(`export.fps`)}>
          <span class="export-label">${this.t(`export.fps`)}</span>
          ${(this.daily?uu:tu).map(e=>k`<button
                class="export-chip"
                aria-pressed=${this.exportFps===e?`true`:`false`}
                ?disabled=${r}
                @click=${()=>{this.exportFps=e}}
              >
                ${e}
              </button>`)}
        </div>

        <div class="export-row" role="group" aria-label=${this.t(`export.every`)}>
          <span class="export-label">${this.t(`export.every`)}</span>
          ${du.map(e=>k`<button
                class="export-chip"
                aria-pressed=${this.exportEvery===e?`true`:`false`}
                ?disabled=${r}
                @click=${()=>{this.exportEvery=e}}
              >
                ${e===1?this.t(`export.every_all`):this.t(`export.every_n`,String(e))}
              </button>`)}
        </div>
        ${this.exportEvery>1?k`<p class="export-hint">${this.t(`export.every_hint`)}</p>`:j}

        ${this.daily?k`<p class="export-hint">
                ${this.t(`export.daily`,U(this.dailySeconds))}
              </p>`:j}

        ${this.renderExportFormat(r)}

        ${this.exportAspect===`9:16`||this.exportAspect===`1:1`?k`<p class="export-hint">${this.t(`export.sizes_hint`)}</p>`:j}
        <div class="export-row">
          <label class="export-check">
            <input
              type="checkbox"
              .checked=${this.exportStamp}
              ?disabled=${r}
              @change=${e=>{this.exportStamp=e.target.checked}}
            />
            ${this.t(`export.timestamp`)}
          </label>
          ${this.exportStamp?this.renderExportSize(iu,this.exportSize.timestamp,r,e=>{this.setExportSize(`timestamp`,e)}):j}
        </div>
        ${i?k`<div class="export-row">
                <label class="export-check">
                  <input
                    type="checkbox"
                    .checked=${this.exportReadings}
                    ?disabled=${r}
                    @change=${e=>{this.exportReadings=e.target.checked}}
                  />
                  ${this.t(`export.readings`)}
                </label>
                ${this.exportReadings?this.renderExportSize(ru,this.exportSize.readings,r,e=>{this.setExportSize(`readings`,e)}):j}
              </div>
              ${this.exportReadings?this.renderExportPositions(r):j}`:j}

        ${this.renderExportSummary(n)}

        ${r?j:k`<div class="export-row">
              <button
                class="export-go"
                ?disabled=${n===0}
                @click=${this.startExport}
              >
                <ha-icon icon="mdi:movie-open-outline"></ha-icon>
                ${this.t(`export.start`)}
              </button>
            </div>`}
        ${this.renderExportStatus()}
        ${this.exportStatus?.folder?k`<div class="export-folder">
              <span>${this.t(`export.folder`,this.exportStatus.folder)}</span>
              ${this.exportStatus.folder_media_id?k`<a
                      class="export-browse"
                      href=${uf(this.exportStatus.folder_media_id)}
                      @click=${this.navigateInApp}
                      >${this.t(`export.browse`)}</a
                    >`:j}
            </div>`:j}
      </div>
    `}renderExportFormat(e){let t=this.frameSize,n=this.exportCropAxis,r=t?id(t,this.exportAspect,this.exportCrop):null,i=this.exportAspect===`native`?this.t(`export.format_native`):n===null?this.t(`export.format_same`):this.t(`export.format_crop`),a=n!==null&&r!==null&&Math.min(...r)<720,o=n===`y`?[`top`,`bottom`]:[`left`,`right`];return k`<div class="export-format">
      <span class="export-label" id="export-format-label">${this.t(`export.format`)}</span>
      <div class="export-tiles" role="group" aria-labelledby="export-format-label">
        ${au.map(n=>k`<button
              class="export-tile"
              aria-pressed=${this.exportAspect===n?`true`:`false`}
              ?disabled=${e}
              @click=${()=>{this.exportAspect=n,this.exportCrop=50}}
            >
              <ha-icon icon=${cu[n]} aria-hidden="true"></ha-icon>
              <span>${this.t(`export.aspects.${n===`native`?`native`:n.replace(`:`,`_`)}`)}</span>
              <span class="export-ratio">
                ${n===`native`?t?ud(t):``:n}
              </span>
            </button>`)}
      </div>
      <p class="export-hint">${i}</p>
      ${n===null?j:k`<div class="export-crop">
            <label class="export-label" for="export-crop">${this.t(`export.crop`)}</label>
            <input
              id="export-crop"
              type="range"
              min="0"
              max="100"
              step="1"
              .value=${String(this.exportCrop)}
              aria-valuetext=${this.exportCrop===50?this.t(`export.crop_middle`):`${this.t(`export.positions.${this.exportCrop<50?o[0]:o[1]}`)}, ${this.exportCrop} %`}
              ?disabled=${e}
              @input=${e=>{this.exportCrop=Number(e.target.value)}}
            />
            <button
              class="export-chip"
              ?disabled=${e||this.exportCrop===50}
              @click=${()=>{this.exportCrop=50}}
            >
              ${this.t(`export.crop_center`)}
            </button>
            <span class="export-crop-ends" aria-hidden="true">
              <span>${this.t(`export.positions.${o[0]}`)}</span>
              <span>${this.t(`export.positions.${o[1]}`)}</span>
            </span>
          </div>`}
      ${a&&r?k`<p class="export-note" role="status">
            <ha-icon icon="mdi:information-outline" aria-hidden="true"></ha-icon>
            <span>${this.t(`export.soft_crop`,`${r[0]} × ${r[1]}`)}</span>
          </p>`:j}
    </div>`}renderExportSummary(e){if(e===0)return k`<div class="export-summary">${this.t(`export.summary_empty`)}</div>`;let t=this.frameSize,n=t?cd(e,id(t,this.exportAspect,this.exportCrop)):null,r=this.exportStatus?.free_bytes,i=n!==null&&typeof r==`number`&&r-n.high<524288e3;return k`<dl class="export-stats">
        <div>
          <dt>${this.t(`export.frames`)}</dt>
          <dd>${e.toLocaleString(this.language)}</dd>
        </div>
        <div>
          <dt>${this.t(`export.length`)}</dt>
          <dd>${lf(e/this.exportFps)}</dd>
        </div>
        <div>
          <dt>${this.t(`export.file_size`)}</dt>
          <dd>${n?this.t(`export.about`,df(n.bytes)):`–`}</dd>
        </div>
      </dl>
      ${n?k`<p class="export-hint">
            ${this.t(`export.size_estimate`).replace(`{low}`,df(n.low)).replace(`{high}`,df(n.high))}
          </p>`:j}
      ${i&&typeof r==`number`?k`<p class="export-warning" role="status">
            ${this.t(`export.low_disk`,df(r))}
          </p>`:j}`}renderCropMask(){let e=this.frameSize;if(!this.exportOpen||!e||this.exportCropAxis===null)return j;let t=rd(e,this.exportAspect,this.exportCrop);return k`<div
      class="crop-frame"
      aria-hidden="true"
      style="--wtl-frame-ratio:${(e[0]/e[1]).toFixed(4)}"
    >
      <div
        class="crop-window ${this.exportCropAxis}"
        style="left:${t.left.toFixed(3)}%;top:${t.top.toFixed(3)}%;width:${t.width.toFixed(3)}%;height:${t.height.toFixed(3)}%"
        @pointerdown=${this.onCropDown}
        @pointermove=${this.onCropMove}
        @pointerup=${this.endExportDrag}
        @pointercancel=${this.endExportDrag}
        @click=${e=>e.stopPropagation()}
      ></div>
    </div>`}renderExportHandles(){let e=this.exportOpen?this.exportSelection:null;if(e===null||this.exportRunning)return j;let t=this.bandOnTrack(e);if(t===null)return j;let n=(e,t)=>k`<span
        class="export-handle ${e}"
        aria-hidden="true"
        style="left:${t.toFixed(3)}%"
        @pointerdown=${t=>this.onHandleDown(t,e)}
        @pointermove=${this.onHandleMove}
        @pointerup=${this.endExportDrag}
        @pointercancel=${this.endExportDrag}
      ></span>`;return k`${n(`start`,t.left)}${n(`end`,t.left+t.width)}`}renderExportSize(e,t,n,r){let i=this.t(`export.size_value`,String(t));return k`<label class="export-size">
      <span class="export-label">${this.t(`export.size`)}</span>
      <input
        type="range"
        min=${e.min}
        max=${e.max}
        step=${e.step}
        .value=${String(t)}
        aria-valuetext=${i}
        ?disabled=${n}
        @input=${e=>r(Number(e.target.value))}
      />
      <span class="export-size-value">${i}</span>
    </label>`}renderExportPositions(e){let t=dl(this.config);return t.map(n=>{let r=this.exportPositions[n.side]??n.side,i=t.length===1?this.t(`export.position`):n.title??this.t(n.side===`left`?`export.block_left`:`export.block_right`);return k`<div class="export-row" role="group" aria-label=${i}>
        <span class="export-label">${i}</span>
        ${nu.map(t=>k`<button
              class="export-chip"
              aria-pressed=${r===t?`true`:`false`}
              ?disabled=${e}
              @click=${()=>{this.exportPositions={...this.exportPositions,[n.side]:t}}}
            >
              ${this.t(`export.positions.${t}`)}
            </button>`)}
      </div>`})}renderExportStatus(){if(this.exportError)return k`<div class="export-status" role="alert">
        <span class="export-error">${this.exportErrorText(this.exportError)}</span>
      </div>`;let e=this.exportStatus;if(!e||e.state===`idle`)return j;if(e.state===`running`){let t=ep(e);return k`<div class="export-status" role="status">
        <span>
          ${e.total>0?this.t(`export.running`).replace(`{done}`,String(e.done)).replace(`{total}`,String(e.total)):this.t(`export.preparing`)}
        </span>
        <div
          class="export-progress"
          role="progressbar"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${Math.round(t*100)}
        >
          <span style="width:${(t*100).toFixed(1)}%"></span>
        </div>
        <button class="export-chip" @click=${this.cancelExport}>
          ${this.t(`export.cancel`)}
        </button>
      </div>`}if(e.state===`done`&&e.result){let t=e.result;return k`<div class="export-status" role="status">
        <span>
          ${this.t(`export.done`)} · ${lf(t.duration)} ·
          ${df(t.size_bytes)}
        </span>
        <span class="detail">${this.t(`export.saved`,t.path)}</span>
        ${this.exportUrl?k`<span class="export-links">
              <button class="export-watch" type="button" @click=${this.openPlayer}>
                <ha-icon icon="mdi:play-circle-outline"></ha-icon>
                ${this.t(`export.watch`)}
              </button>
              <a class="export-download" href=${this.exportUrl} download=${t.file_name}>
                <ha-icon icon="mdi:download"></ha-icon>
                ${this.t(`export.download`)}
              </a>
            </span>`:j}
      </div>`}return e.state===`cancelled`?k`<div class="export-status" role="status">
        <span class="detail">${this.t(`export.cancelled`)}</span>
      </div>`:k`<div class="export-status" role="alert">
      <span class="export-error"
        >${this.exportErrorText(e.error??`unknown`,e.message)}</span
      >
    </div>`}get rulerWidth(){if(!this.config?.day_timeline)return this.trackWidth;let e=this.trackWidth+ov<300?av:iv;return Math.max(80,this.trackWidth-e)}rulerFor(e,t){let n=[e.t0,e.count,e.step,Math.round(t),this.timeZone,this.language].join(`|`),r=this.rulerCache.find(e=>e.key===n);if(r)return r;let i={key:n,days:ai(e,this.timeZone,this.language,t),times:di(e,this.timeZone,this.language,t)};return this.rulerCache=[i,...this.rulerCache].slice(0,2),i}};K([dn({attribute:!1})],$.prototype,`hass`,void 0),K([dn({reflect:!0})],$.prototype,`layout`,void 0),K([dn({type:Boolean})],$.prototype,`preview`,void 0),K([F()],$.prototype,`config`,void 0),K([F()],$.prototype,`index`,void 0),K([F()],$.prototype,`position`,void 0),K([F()],$.prototype,`playing`,void 0),K([F()],$.prototype,`speed`,void 0),K([F()],$.prototype,`looping`,void 0),K([F()],$.prototype,`daily`,void 0),K([F()],$.prototype,`dailySeconds`,void 0),K([F()],$.prototype,`trackWidth`,void 0),K([F()],$.prototype,`indexError`,void 0),K([F()],$.prototype,`frameError`,void 0),K([F()],$.prototype,`history`,void 0),K([F()],$.prototype,`folded`,void 0),K([F()],$.prototype,`comparison`,void 0),K([F()],$.prototype,`split`,void 0),K([F()],$.prototype,`exportOpen`,void 0),K([F()],$.prototype,`exportRange`,void 0),K([F()],$.prototype,`exportFps`,void 0),K([F()],$.prototype,`exportStamp`,void 0),K([F()],$.prototype,`exportReadings`,void 0),K([F()],$.prototype,`exportAspect`,void 0),K([F()],$.prototype,`exportCrop`,void 0),K([F()],$.prototype,`exportEvery`,void 0),K([F()],$.prototype,`exportSizes`,void 0),K([F()],$.prototype,`frameSize`,void 0),K([F()],$.prototype,`exportPositions`,void 0),K([F()],$.prototype,`exportStatus`,void 0),K([F()],$.prototype,`exportError`,void 0),K([F()],$.prototype,`exportUrl`,void 0),K([F()],$.prototype,`watching`,void 0),K([tr(`img.layer.a`)],$.prototype,`layerA`,void 0),K([tr(`img.layer.b`)],$.prototype,`layerB`,void 0),$=K([cn(rs)],$);var ry=window;ry.customCards=ry.customCards??[],ry.customCards.push({type:rs,name:`Webcam Timelapse`,description:`Scrub and play back an archived still-image webcam.`,preview:!0,documentationURL:`https://github.com/rolandzeiner/webcam-timelapse`,getEntitySuggestion:(e,t)=>!t.startsWith(`camera.`)||e.entities?.[t]?.platform!==`webcam_timelapse`?null:{config:{type:`custom:${rs}`,camera_entity:t}}});export{$ as WebcamTimelapseCard,ny as aspectOf};