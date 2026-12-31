var sr=Object.create;var Ve=Object.defineProperty;var lr=Object.getOwnPropertyDescriptor;var cr=Object.getOwnPropertyNames;var dr=Object.getPrototypeOf,pr=Object.prototype.hasOwnProperty;var h=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var fr=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of cr(e))!pr.call(t,o)&&o!==r&&Ve(t,o,{get:()=>e[o],enumerable:!(n=lr(e,o))||n.enumerable});return t};var gr=(t,e,r)=>(r=t!=null?sr(dr(t)):{},fr(e||!t||!t.__esModule?Ve(r,"default",{value:t,enumerable:!0}):r,t));var Qe=h((vn,We)=>{We.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var R=h(_=>{var ye,ur=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];_.getSymbolSize=function(e){if(!e)throw new Error('"version" cannot be null or undefined');if(e<1||e>40)throw new Error('"version" should be in range from 1 to 40');return e*4+17};_.getSymbolTotalCodewords=function(e){return ur[e]};_.getBCHDigit=function(t){let e=0;for(;t!==0;)e++,t>>>=1;return e};_.setToSJISFunction=function(e){if(typeof e!="function")throw new Error('"toSJISFunc" is not a valid function.');ye=e};_.isKanjiModeEnabled=function(){return typeof ye<"u"};_.toSJIS=function(e){return ye(e)}});var oe=h(T=>{T.L={bit:1};T.M={bit:0};T.Q={bit:3};T.H={bit:2};function hr(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"l":case"low":return T.L;case"m":case"medium":return T.M;case"q":case"quartile":return T.Q;case"h":case"high":return T.H;default:throw new Error("Unknown EC Level: "+t)}}T.isValid=function(e){return e&&typeof e.bit<"u"&&e.bit>=0&&e.bit<4};T.from=function(e,r){if(T.isValid(e))return e;try{return hr(e)}catch{return r}}});var et=h((Cn,Ze)=>{function Xe(){this.buffer=[],this.length=0}Xe.prototype={get:function(t){let e=Math.floor(t/8);return(this.buffer[e]>>>7-t%8&1)===1},put:function(t,e){for(let r=0;r<e;r++)this.putBit((t>>>e-r-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){let e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),t&&(this.buffer[e]|=128>>>this.length%8),this.length++}};Ze.exports=Xe});var rt=h((Sn,tt)=>{function V(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}V.prototype.set=function(t,e,r,n){let o=t*this.size+e;this.data[o]=r,n&&(this.reservedBit[o]=!0)};V.prototype.get=function(t,e){return this.data[t*this.size+e]};V.prototype.xor=function(t,e,r){this.data[t*this.size+e]^=r};V.prototype.isReserved=function(t,e){return this.reservedBit[t*this.size+e]};tt.exports=V});var nt=h(ie=>{var mr=R().getSymbolSize;ie.getRowColCoords=function(e){if(e===1)return[];let r=Math.floor(e/7)+2,n=mr(e),o=n===145?26:Math.ceil((n-13)/(2*r-2))*2,i=[n-7];for(let a=1;a<r-1;a++)i[a]=i[a-1]-o;return i.push(6),i.reverse()};ie.getPositions=function(e){let r=[],n=ie.getRowColCoords(e),o=n.length;for(let i=0;i<o;i++)for(let a=0;a<o;a++)i===0&&a===0||i===0&&a===o-1||i===o-1&&a===0||r.push([n[i],n[a]]);return r}});var at=h(it=>{var br=R().getSymbolSize,ot=7;it.getPositions=function(e){let r=br(e);return[[0,0],[r-ot,0],[0,r-ot]]}});var st=h(m=>{m.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var U={N1:3,N2:3,N3:40,N4:10};m.isValid=function(e){return e!=null&&e!==""&&!isNaN(e)&&e>=0&&e<=7};m.from=function(e){return m.isValid(e)?parseInt(e,10):void 0};m.getPenaltyN1=function(e){let r=e.size,n=0,o=0,i=0,a=null,s=null;for(let l=0;l<r;l++){o=i=0,a=s=null;for(let c=0;c<r;c++){let d=e.get(l,c);d===a?o++:(o>=5&&(n+=U.N1+(o-5)),a=d,o=1),d=e.get(c,l),d===s?i++:(i>=5&&(n+=U.N1+(i-5)),s=d,i=1)}o>=5&&(n+=U.N1+(o-5)),i>=5&&(n+=U.N1+(i-5))}return n};m.getPenaltyN2=function(e){let r=e.size,n=0;for(let o=0;o<r-1;o++)for(let i=0;i<r-1;i++){let a=e.get(o,i)+e.get(o,i+1)+e.get(o+1,i)+e.get(o+1,i+1);(a===4||a===0)&&n++}return n*U.N2};m.getPenaltyN3=function(e){let r=e.size,n=0,o=0,i=0;for(let a=0;a<r;a++){o=i=0;for(let s=0;s<r;s++)o=o<<1&2047|e.get(a,s),s>=10&&(o===1488||o===93)&&n++,i=i<<1&2047|e.get(s,a),s>=10&&(i===1488||i===93)&&n++}return n*U.N3};m.getPenaltyN4=function(e){let r=0,n=e.data.length;for(let i=0;i<n;i++)r+=e.data[i];return Math.abs(Math.ceil(r*100/n/5)-10)*U.N4};function xr(t,e,r){switch(t){case m.Patterns.PATTERN000:return(e+r)%2===0;case m.Patterns.PATTERN001:return e%2===0;case m.Patterns.PATTERN010:return r%3===0;case m.Patterns.PATTERN011:return(e+r)%3===0;case m.Patterns.PATTERN100:return(Math.floor(e/2)+Math.floor(r/3))%2===0;case m.Patterns.PATTERN101:return e*r%2+e*r%3===0;case m.Patterns.PATTERN110:return(e*r%2+e*r%3)%2===0;case m.Patterns.PATTERN111:return(e*r%3+(e+r)%2)%2===0;default:throw new Error("bad maskPattern:"+t)}}m.applyMask=function(e,r){let n=r.size;for(let o=0;o<n;o++)for(let i=0;i<n;i++)r.isReserved(i,o)||r.xor(i,o,xr(e,i,o))};m.getBestMask=function(e,r){let n=Object.keys(m.Patterns).length,o=0,i=1/0;for(let a=0;a<n;a++){r(a),m.applyMask(a,e);let s=m.getPenaltyN1(e)+m.getPenaltyN2(e)+m.getPenaltyN3(e)+m.getPenaltyN4(e);m.applyMask(a,e),s<i&&(i=s,o=a)}return o}});var ve=h(we=>{var z=oe(),ae=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],se=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];we.getBlocksCount=function(e,r){switch(r){case z.L:return ae[(e-1)*4+0];case z.M:return ae[(e-1)*4+1];case z.Q:return ae[(e-1)*4+2];case z.H:return ae[(e-1)*4+3];default:return}};we.getTotalCodewordsCount=function(e,r){switch(r){case z.L:return se[(e-1)*4+0];case z.M:return se[(e-1)*4+1];case z.Q:return se[(e-1)*4+2];case z.H:return se[(e-1)*4+3];default:return}}});var lt=h(ce=>{var W=new Uint8Array(512),le=new Uint8Array(256);(function(){let e=1;for(let r=0;r<255;r++)W[r]=e,le[e]=r,e<<=1,e&256&&(e^=285);for(let r=255;r<512;r++)W[r]=W[r-255]})();ce.log=function(e){if(e<1)throw new Error("log("+e+")");return le[e]};ce.exp=function(e){return W[e]};ce.mul=function(e,r){return e===0||r===0?0:W[le[e]+le[r]]}});var ct=h(Q=>{var ke=lt();Q.mul=function(e,r){let n=new Uint8Array(e.length+r.length-1);for(let o=0;o<e.length;o++)for(let i=0;i<r.length;i++)n[o+i]^=ke.mul(e[o],r[i]);return n};Q.mod=function(e,r){let n=new Uint8Array(e);for(;n.length-r.length>=0;){let o=n[0];for(let a=0;a<r.length;a++)n[a]^=ke.mul(r[a],o);let i=0;for(;i<n.length&&n[i]===0;)i++;n=n.slice(i)}return n};Q.generateECPolynomial=function(e){let r=new Uint8Array([1]);for(let n=0;n<e;n++)r=Q.mul(r,new Uint8Array([1,ke.exp(n)]));return r}});var ft=h(($n,pt)=>{var dt=ct();function Ee(t){this.genPoly=void 0,this.degree=t,this.degree&&this.initialize(this.degree)}Ee.prototype.initialize=function(e){this.degree=e,this.genPoly=dt.generateECPolynomial(this.degree)};Ee.prototype.encode=function(e){if(!this.genPoly)throw new Error("Encoder not initialized");let r=new Uint8Array(e.length+this.degree);r.set(e);let n=dt.mod(r,this.genPoly),o=this.degree-n.length;if(o>0){let i=new Uint8Array(this.degree);return i.set(n,o),i}return n};pt.exports=Ee});var Ce=h(gt=>{gt.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}});var Se=h(P=>{var ut="[0-9]+",yr="[A-Z $%*+\\-./:]+",X="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";X=X.replace(/u/g,"\\u");var wr="(?:(?![A-Z0-9 $%*+\\-./:]|"+X+`)(?:.|[\r
]))+`;P.KANJI=new RegExp(X,"g");P.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");P.BYTE=new RegExp(wr,"g");P.NUMERIC=new RegExp(ut,"g");P.ALPHANUMERIC=new RegExp(yr,"g");var vr=new RegExp("^"+X+"$"),kr=new RegExp("^"+ut+"$"),Er=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");P.testKanji=function(e){return vr.test(e)};P.testNumeric=function(e){return kr.test(e)};P.testAlphanumeric=function(e){return Er.test(e)}});var L=h(x=>{var Cr=Ce(),Be=Se();x.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};x.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};x.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};x.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};x.MIXED={bit:-1};x.getCharCountIndicator=function(e,r){if(!e.ccBits)throw new Error("Invalid mode: "+e);if(!Cr.isValid(r))throw new Error("Invalid version: "+r);return r>=1&&r<10?e.ccBits[0]:r<27?e.ccBits[1]:e.ccBits[2]};x.getBestModeForData=function(e){return Be.testNumeric(e)?x.NUMERIC:Be.testAlphanumeric(e)?x.ALPHANUMERIC:Be.testKanji(e)?x.KANJI:x.BYTE};x.toString=function(e){if(e&&e.id)return e.id;throw new Error("Invalid mode")};x.isValid=function(e){return e&&e.bit&&e.ccBits};function Sr(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"numeric":return x.NUMERIC;case"alphanumeric":return x.ALPHANUMERIC;case"kanji":return x.KANJI;case"byte":return x.BYTE;default:throw new Error("Unknown mode: "+t)}}x.from=function(e,r){if(x.isValid(e))return e;try{return Sr(e)}catch{return r}}});var yt=h(D=>{var de=R(),Br=ve(),ht=oe(),M=L(),Te=Ce(),bt=7973,mt=de.getBCHDigit(bt);function Tr(t,e,r){for(let n=1;n<=40;n++)if(e<=D.getCapacity(n,r,t))return n}function xt(t,e){return M.getCharCountIndicator(t,e)+4}function Ir(t,e){let r=0;return t.forEach(function(n){let o=xt(n.mode,e);r+=o+n.getBitsLength()}),r}function Ar(t,e){for(let r=1;r<=40;r++)if(Ir(t,r)<=D.getCapacity(r,e,M.MIXED))return r}D.from=function(e,r){return Te.isValid(e)?parseInt(e,10):r};D.getCapacity=function(e,r,n){if(!Te.isValid(e))throw new Error("Invalid QR Code version");typeof n>"u"&&(n=M.BYTE);let o=de.getSymbolTotalCodewords(e),i=Br.getTotalCodewordsCount(e,r),a=(o-i)*8;if(n===M.MIXED)return a;let s=a-xt(n,e);switch(n){case M.NUMERIC:return Math.floor(s/10*3);case M.ALPHANUMERIC:return Math.floor(s/11*2);case M.KANJI:return Math.floor(s/13);case M.BYTE:default:return Math.floor(s/8)}};D.getBestVersionForData=function(e,r){let n,o=ht.from(r,ht.M);if(Array.isArray(e)){if(e.length>1)return Ar(e,o);if(e.length===0)return 1;n=e[0]}else n=e;return Tr(n.mode,n.getLength(),o)};D.getEncodedBits=function(e){if(!Te.isValid(e)||e<7)throw new Error("Invalid QR Code version");let r=e<<12;for(;de.getBCHDigit(r)-mt>=0;)r^=bt<<de.getBCHDigit(r)-mt;return e<<12|r}});var Et=h(kt=>{var Ie=R(),vt=1335,Nr=21522,wt=Ie.getBCHDigit(vt);kt.getEncodedBits=function(e,r){let n=e.bit<<3|r,o=n<<10;for(;Ie.getBCHDigit(o)-wt>=0;)o^=vt<<Ie.getBCHDigit(o)-wt;return(n<<10|o)^Nr}});var St=h((Un,Ct)=>{var Pr=L();function O(t){this.mode=Pr.NUMERIC,this.data=t.toString()}O.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)};O.prototype.getLength=function(){return this.data.length};O.prototype.getBitsLength=function(){return O.getBitsLength(this.data.length)};O.prototype.write=function(e){let r,n,o;for(r=0;r+3<=this.data.length;r+=3)n=this.data.substr(r,3),o=parseInt(n,10),e.put(o,10);let i=this.data.length-r;i>0&&(n=this.data.substr(r),o=parseInt(n,10),e.put(o,i*3+1))};Ct.exports=O});var Tt=h((Dn,Bt)=>{var $r=L(),Ae=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function F(t){this.mode=$r.ALPHANUMERIC,this.data=t}F.getBitsLength=function(e){return 11*Math.floor(e/2)+6*(e%2)};F.prototype.getLength=function(){return this.data.length};F.prototype.getBitsLength=function(){return F.getBitsLength(this.data.length)};F.prototype.write=function(e){let r;for(r=0;r+2<=this.data.length;r+=2){let n=Ae.indexOf(this.data[r])*45;n+=Ae.indexOf(this.data[r+1]),e.put(n,11)}this.data.length%2&&e.put(Ae.indexOf(this.data[r]),6)};Bt.exports=F});var At=h((qn,It)=>{var Rr=L();function H(t){this.mode=Rr.BYTE,typeof t=="string"?this.data=new TextEncoder().encode(t):this.data=new Uint8Array(t)}H.getBitsLength=function(e){return e*8};H.prototype.getLength=function(){return this.data.length};H.prototype.getBitsLength=function(){return H.getBitsLength(this.data.length)};H.prototype.write=function(t){for(let e=0,r=this.data.length;e<r;e++)t.put(this.data[e],8)};It.exports=H});var Pt=h((jn,Nt)=>{var zr=L(),Lr=R();function K(t){this.mode=zr.KANJI,this.data=t}K.getBitsLength=function(e){return e*13};K.prototype.getLength=function(){return this.data.length};K.prototype.getBitsLength=function(){return K.getBitsLength(this.data.length)};K.prototype.write=function(t){let e;for(e=0;e<this.data.length;e++){let r=Lr.toSJIS(this.data[e]);if(r>=33088&&r<=40956)r-=33088;else if(r>=57408&&r<=60351)r-=49472;else throw new Error("Invalid SJIS character: "+this.data[e]+`
Make sure your charset is UTF-8`);r=(r>>>8&255)*192+(r&255),t.put(r,13)}};Nt.exports=K});var $t=h((On,Ne)=>{"use strict";var Z={single_source_shortest_paths:function(t,e,r){var n={},o={};o[e]=0;var i=Z.PriorityQueue.make();i.push(e,0);for(var a,s,l,c,d,g,f,v,y;!i.empty();){a=i.pop(),s=a.value,c=a.cost,d=t[s]||{};for(l in d)d.hasOwnProperty(l)&&(g=d[l],f=c+g,v=o[l],y=typeof o[l]>"u",(y||v>f)&&(o[l]=f,i.push(l,f),n[l]=s))}if(typeof r<"u"&&typeof o[r]>"u"){var k=["Could not find a path from ",e," to ",r,"."].join("");throw new Error(k)}return n},extract_shortest_path_from_predecessor_list:function(t,e){for(var r=[],n=e,o;n;)r.push(n),o=t[n],n=t[n];return r.reverse(),r},find_path:function(t,e,r){var n=Z.single_source_shortest_paths(t,e,r);return Z.extract_shortest_path_from_predecessor_list(n,r)},PriorityQueue:{make:function(t){var e=Z.PriorityQueue,r={},n;t=t||{};for(n in e)e.hasOwnProperty(n)&&(r[n]=e[n]);return r.queue=[],r.sorter=t.sorter||e.default_sorter,r},default_sorter:function(t,e){return t.cost-e.cost},push:function(t,e){var r={value:t,cost:e};this.queue.push(r),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof Ne<"u"&&(Ne.exports=Z)});var qt=h(G=>{var u=L(),Lt=St(),Mt=Tt(),_t=At(),Ut=Pt(),ee=Se(),pe=R(),Mr=$t();function Rt(t){return unescape(encodeURIComponent(t)).length}function te(t,e,r){let n=[],o;for(;(o=t.exec(r))!==null;)n.push({data:o[0],index:o.index,mode:e,length:o[0].length});return n}function Dt(t){let e=te(ee.NUMERIC,u.NUMERIC,t),r=te(ee.ALPHANUMERIC,u.ALPHANUMERIC,t),n,o;return pe.isKanjiModeEnabled()?(n=te(ee.BYTE,u.BYTE,t),o=te(ee.KANJI,u.KANJI,t)):(n=te(ee.BYTE_KANJI,u.BYTE,t),o=[]),e.concat(r,n,o).sort(function(a,s){return a.index-s.index}).map(function(a){return{data:a.data,mode:a.mode,length:a.length}})}function Pe(t,e){switch(e){case u.NUMERIC:return Lt.getBitsLength(t);case u.ALPHANUMERIC:return Mt.getBitsLength(t);case u.KANJI:return Ut.getBitsLength(t);case u.BYTE:return _t.getBitsLength(t)}}function _r(t){return t.reduce(function(e,r){let n=e.length-1>=0?e[e.length-1]:null;return n&&n.mode===r.mode?(e[e.length-1].data+=r.data,e):(e.push(r),e)},[])}function Ur(t){let e=[];for(let r=0;r<t.length;r++){let n=t[r];switch(n.mode){case u.NUMERIC:e.push([n,{data:n.data,mode:u.ALPHANUMERIC,length:n.length},{data:n.data,mode:u.BYTE,length:n.length}]);break;case u.ALPHANUMERIC:e.push([n,{data:n.data,mode:u.BYTE,length:n.length}]);break;case u.KANJI:e.push([n,{data:n.data,mode:u.BYTE,length:Rt(n.data)}]);break;case u.BYTE:e.push([{data:n.data,mode:u.BYTE,length:Rt(n.data)}])}}return e}function Dr(t,e){let r={},n={start:{}},o=["start"];for(let i=0;i<t.length;i++){let a=t[i],s=[];for(let l=0;l<a.length;l++){let c=a[l],d=""+i+l;s.push(d),r[d]={node:c,lastCount:0},n[d]={};for(let g=0;g<o.length;g++){let f=o[g];r[f]&&r[f].node.mode===c.mode?(n[f][d]=Pe(r[f].lastCount+c.length,c.mode)-Pe(r[f].lastCount,c.mode),r[f].lastCount+=c.length):(r[f]&&(r[f].lastCount=c.length),n[f][d]=Pe(c.length,c.mode)+4+u.getCharCountIndicator(c.mode,e))}}o=s}for(let i=0;i<o.length;i++)n[o[i]].end=0;return{map:n,table:r}}function zt(t,e){let r,n=u.getBestModeForData(t);if(r=u.from(e,n),r!==u.BYTE&&r.bit<n.bit)throw new Error('"'+t+'" cannot be encoded with mode '+u.toString(r)+`.
 Suggested mode is: `+u.toString(n));switch(r===u.KANJI&&!pe.isKanjiModeEnabled()&&(r=u.BYTE),r){case u.NUMERIC:return new Lt(t);case u.ALPHANUMERIC:return new Mt(t);case u.KANJI:return new Ut(t);case u.BYTE:return new _t(t)}}G.fromArray=function(e){return e.reduce(function(r,n){return typeof n=="string"?r.push(zt(n,null)):n.data&&r.push(zt(n.data,n.mode)),r},[])};G.fromString=function(e,r){let n=Dt(e,pe.isKanjiModeEnabled()),o=Ur(n),i=Dr(o,r),a=Mr.find_path(i.map,"start","end"),s=[];for(let l=1;l<a.length-1;l++)s.push(i.table[a[l]].node);return G.fromArray(_r(s))};G.rawSplit=function(e){return G.fromArray(Dt(e,pe.isKanjiModeEnabled()))}});var Ot=h(jt=>{var ge=R(),$e=oe(),qr=et(),jr=rt(),Or=nt(),Fr=at(),Le=st(),Me=ve(),Hr=ft(),fe=yt(),Kr=Et(),Gr=L(),Re=qt();function Jr(t,e){let r=t.size,n=Fr.getPositions(e);for(let o=0;o<n.length;o++){let i=n[o][0],a=n[o][1];for(let s=-1;s<=7;s++)if(!(i+s<=-1||r<=i+s))for(let l=-1;l<=7;l++)a+l<=-1||r<=a+l||(s>=0&&s<=6&&(l===0||l===6)||l>=0&&l<=6&&(s===0||s===6)||s>=2&&s<=4&&l>=2&&l<=4?t.set(i+s,a+l,!0,!0):t.set(i+s,a+l,!1,!0))}}function Yr(t){let e=t.size;for(let r=8;r<e-8;r++){let n=r%2===0;t.set(r,6,n,!0),t.set(6,r,n,!0)}}function Vr(t,e){let r=Or.getPositions(e);for(let n=0;n<r.length;n++){let o=r[n][0],i=r[n][1];for(let a=-2;a<=2;a++)for(let s=-2;s<=2;s++)a===-2||a===2||s===-2||s===2||a===0&&s===0?t.set(o+a,i+s,!0,!0):t.set(o+a,i+s,!1,!0)}}function Wr(t,e){let r=t.size,n=fe.getEncodedBits(e),o,i,a;for(let s=0;s<18;s++)o=Math.floor(s/3),i=s%3+r-8-3,a=(n>>s&1)===1,t.set(o,i,a,!0),t.set(i,o,a,!0)}function ze(t,e,r){let n=t.size,o=Kr.getEncodedBits(e,r),i,a;for(i=0;i<15;i++)a=(o>>i&1)===1,i<6?t.set(i,8,a,!0):i<8?t.set(i+1,8,a,!0):t.set(n-15+i,8,a,!0),i<8?t.set(8,n-i-1,a,!0):i<9?t.set(8,15-i-1+1,a,!0):t.set(8,15-i-1,a,!0);t.set(n-8,8,1,!0)}function Qr(t,e){let r=t.size,n=-1,o=r-1,i=7,a=0;for(let s=r-1;s>0;s-=2)for(s===6&&s--;;){for(let l=0;l<2;l++)if(!t.isReserved(o,s-l)){let c=!1;a<e.length&&(c=(e[a]>>>i&1)===1),t.set(o,s-l,c),i--,i===-1&&(a++,i=7)}if(o+=n,o<0||r<=o){o-=n,n=-n;break}}}function Xr(t,e,r){let n=new qr;r.forEach(function(l){n.put(l.mode.bit,4),n.put(l.getLength(),Gr.getCharCountIndicator(l.mode,t)),l.write(n)});let o=ge.getSymbolTotalCodewords(t),i=Me.getTotalCodewordsCount(t,e),a=(o-i)*8;for(n.getLengthInBits()+4<=a&&n.put(0,4);n.getLengthInBits()%8!==0;)n.putBit(0);let s=(a-n.getLengthInBits())/8;for(let l=0;l<s;l++)n.put(l%2?17:236,8);return Zr(n,t,e)}function Zr(t,e,r){let n=ge.getSymbolTotalCodewords(e),o=Me.getTotalCodewordsCount(e,r),i=n-o,a=Me.getBlocksCount(e,r),s=n%a,l=a-s,c=Math.floor(n/a),d=Math.floor(i/a),g=d+1,f=c-d,v=new Hr(f),y=0,k=new Array(a),E=new Array(a),j=0,xe=new Uint8Array(t.buffer);for(let w=0;w<a;w++){let B=w<l?d:g;k[w]=xe.slice(y,y+B),E[w]=v.encode(k[w]),y+=B,j=Math.max(j,B)}let N=new Uint8Array(n),ne=0,C,S;for(C=0;C<j;C++)for(S=0;S<a;S++)C<k[S].length&&(N[ne++]=k[S][C]);for(C=0;C<f;C++)for(S=0;S<a;S++)N[ne++]=E[S][C];return N}function en(t,e,r,n){let o;if(Array.isArray(t))o=Re.fromArray(t);else if(typeof t=="string"){let c=e;if(!c){let d=Re.rawSplit(t);c=fe.getBestVersionForData(d,r)}o=Re.fromString(t,c||40)}else throw new Error("Invalid data");let i=fe.getBestVersionForData(o,r);if(!i)throw new Error("The amount of data is too big to be stored in a QR Code");if(!e)e=i;else if(e<i)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+i+`.
`);let a=Xr(e,r,o),s=ge.getSymbolSize(e),l=new jr(s);return Jr(l,e),Yr(l),Vr(l,e),ze(l,r,0),e>=7&&Wr(l,e),Qr(l,a),isNaN(n)&&(n=Le.getBestMask(l,ze.bind(null,l,r))),Le.applyMask(n,l),ze(l,r,n),{modules:l,version:e,errorCorrectionLevel:r,maskPattern:n,segments:o}}jt.create=function(e,r){if(typeof e>"u"||e==="")throw new Error("No input text");let n=$e.M,o,i;return typeof r<"u"&&(n=$e.from(r.errorCorrectionLevel,$e.M),o=fe.from(r.version),i=Le.from(r.maskPattern),r.toSJISFunc&&ge.setToSJISFunction(r.toSJISFunc)),en(e,o,n,i)}});var _e=h(q=>{function Ft(t){if(typeof t=="number"&&(t=t.toString()),typeof t!="string")throw new Error("Color should be defined as hex string");let e=t.slice().replace("#","").split("");if(e.length<3||e.length===5||e.length>8)throw new Error("Invalid hex color: "+t);(e.length===3||e.length===4)&&(e=Array.prototype.concat.apply([],e.map(function(n){return[n,n]}))),e.length===6&&e.push("F","F");let r=parseInt(e.join(""),16);return{r:r>>24&255,g:r>>16&255,b:r>>8&255,a:r&255,hex:"#"+e.slice(0,6).join("")}}q.getOptions=function(e){e||(e={}),e.color||(e.color={});let r=typeof e.margin>"u"||e.margin===null||e.margin<0?4:e.margin,n=e.width&&e.width>=21?e.width:void 0,o=e.scale||4;return{width:n,scale:n?4:o,margin:r,color:{dark:Ft(e.color.dark||"#000000ff"),light:Ft(e.color.light||"#ffffffff")},type:e.type,rendererOpts:e.rendererOpts||{}}};q.getScale=function(e,r){return r.width&&r.width>=e+r.margin*2?r.width/(e+r.margin*2):r.scale};q.getImageWidth=function(e,r){let n=q.getScale(e,r);return Math.floor((e+r.margin*2)*n)};q.qrToImageData=function(e,r,n){let o=r.modules.size,i=r.modules.data,a=q.getScale(o,n),s=Math.floor((o+n.margin*2)*a),l=n.margin*a,c=[n.color.light,n.color.dark];for(let d=0;d<s;d++)for(let g=0;g<s;g++){let f=(d*s+g)*4,v=n.color.light;if(d>=l&&g>=l&&d<s-l&&g<s-l){let y=Math.floor((d-l)/a),k=Math.floor((g-l)/a);v=c[i[y*o+k]?1:0]}e[f++]=v.r,e[f++]=v.g,e[f++]=v.b,e[f]=v.a}}});var Ht=h(ue=>{var Ue=_e();function tn(t,e,r){t.clearRect(0,0,e.width,e.height),e.style||(e.style={}),e.height=r,e.width=r,e.style.height=r+"px",e.style.width=r+"px"}function rn(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}ue.render=function(e,r,n){let o=n,i=r;typeof o>"u"&&(!r||!r.getContext)&&(o=r,r=void 0),r||(i=rn()),o=Ue.getOptions(o);let a=Ue.getImageWidth(e.modules.size,o),s=i.getContext("2d"),l=s.createImageData(a,a);return Ue.qrToImageData(l.data,e,o),tn(s,i,a),s.putImageData(l,0,0),i};ue.renderToDataURL=function(e,r,n){let o=n;typeof o>"u"&&(!r||!r.getContext)&&(o=r,r=void 0),o||(o={});let i=ue.render(e,r,o),a=o.type||"image/png",s=o.rendererOpts||{};return i.toDataURL(a,s.quality)}});var Jt=h(Gt=>{var nn=_e();function Kt(t,e){let r=t.a/255,n=e+'="'+t.hex+'"';return r<1?n+" "+e+'-opacity="'+r.toFixed(2).slice(1)+'"':n}function De(t,e,r){let n=t+e;return typeof r<"u"&&(n+=" "+r),n}function on(t,e,r){let n="",o=0,i=!1,a=0;for(let s=0;s<t.length;s++){let l=Math.floor(s%e),c=Math.floor(s/e);!l&&!i&&(i=!0),t[s]?(a++,s>0&&l>0&&t[s-1]||(n+=i?De("M",l+r,.5+c+r):De("m",o,0),o=0,i=!1),l+1<e&&t[s+1]||(n+=De("h",a),a=0)):o++}return n}Gt.render=function(e,r,n){let o=nn.getOptions(r),i=e.modules.size,a=e.modules.data,s=i+o.margin*2,l=o.color.light.a?"<path "+Kt(o.color.light,"fill")+' d="M0 0h'+s+"v"+s+'H0z"/>':"",c="<path "+Kt(o.color.dark,"stroke")+' d="'+on(a,i,o.margin)+'"/>',d='viewBox="0 0 '+s+" "+s+'"',f='<svg xmlns="http://www.w3.org/2000/svg" '+(o.width?'width="'+o.width+'" height="'+o.width+'" ':"")+d+' shape-rendering="crispEdges">'+l+c+`</svg>
`;return typeof n=="function"&&n(null,f),f}});var Vt=h(re=>{var an=Qe(),qe=Ot(),Yt=Ht(),sn=Jt();function je(t,e,r,n,o){let i=[].slice.call(arguments,1),a=i.length,s=typeof i[a-1]=="function";if(!s&&!an())throw new Error("Callback required as last argument");if(s){if(a<2)throw new Error("Too few arguments provided");a===2?(o=r,r=e,e=n=void 0):a===3&&(e.getContext&&typeof o>"u"?(o=n,n=void 0):(o=n,n=r,r=e,e=void 0))}else{if(a<1)throw new Error("Too few arguments provided");return a===1?(r=e,e=n=void 0):a===2&&!e.getContext&&(n=r,r=e,e=void 0),new Promise(function(l,c){try{let d=qe.create(r,n);l(t(d,e,n))}catch(d){c(d)}})}try{let l=qe.create(r,n);o(null,t(l,e,n))}catch(l){o(l)}}re.create=qe.create;re.toCanvas=je.bind(null,Yt.render);re.toDataURL=je.bind(null,Yt.renderToDataURL);re.toString=je.bind(null,function(t,e,r){return sn.render(t,r)})});var or=gr(Vt(),1);var b={brand:"\u0645\u0646\u0651\u064A \u0644\u064A\u0643",brandEn:"minnilek",tagline:"\u0647\u062F\u064A\u0629 \u0631\u0642\u0645\u064A\u0629 \u0639\u0644\u0649 \u0644\u064A\u0646\u0643\u060C \u0645\u062D\u0645\u064A\u0629 \u0628\u0628\u0627\u0633\u0648\u0631\u062F",ownerWhatsApp:"201113644612",ownerPhoneLabel:"0100 000 0000"},he=[{id:"basic",name:"\u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629",price:200,tag:"\u0644\u0644\u0628\u062F\u0627\u064A\u0629",items:["\u0642\u0627\u0644\u0628 \u062C\u0627\u0647\u0632 \u0645\u0646 \u0627\u062E\u062A\u064A\u0627\u0631\u0643","\u0638\u0631\u0641 \u062A\u0641\u0627\u0639\u0644\u064A + \u0631\u0633\u0627\u0644\u0629","\u0623\u0644\u0628\u0648\u0645 \u062D\u062A\u0649 5 \u0635\u0648\u0631","\u0639\u062F\u0651\u0627\u062F \u0630\u0643\u0631\u064A\u0627\u062A \u0644\u0627\u064A\u0641","\u0644\u064A\u0646\u0643 \u062E\u0627\u0635 \u0645\u062D\u0645\u064A \u0628\u0628\u0627\u0633\u0648\u0631\u062F"]},{id:"plus",name:"\u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u0645\u0645\u064A\u0632\u0629",price:350,tag:"\u0627\u0644\u0623\u0643\u062B\u0631 \u0637\u0644\u0628\u064B\u0627",featured:!0,items:["\u0643\u0644 \u062D\u0627\u062C\u0629 \u0641\u064A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629","\u0643\u0627\u0631\u062A \u062E\u062F\u0634 \u0644\u0644\u0645\u0641\u0627\u062C\u0623\u0629","\u0643\u0631\u0648\u062A \u0648\u0639\u0648\u062F \u0645\u0643\u062A\u0648\u0628\u0629 \u0628\u0627\u0633\u0645\u0643","\u0623\u063A\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0634\u063A\u0644","\u0643\u0648\u062F QR + \u0632\u0631\u0627\u0631 \u0645\u0634\u0627\u0631\u0643\u0629 \u0648\u0627\u062A\u0633\u0627\u0628","\u062D\u062A\u0649 10 \u0635\u0648\u0631"]},{id:"full",name:"\u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629",price:499,tag:"\u0645\u062E\u0635\u0648\u0635",items:["\u0643\u0644 \u062D\u0627\u062C\u0629 \u0641\u064A \u0627\u0644\u0645\u0645\u064A\u0632\u0629","\u062A\u062E\u0635\u064A\u0635 \u0643\u0627\u0645\u0644 \u0644\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u0627\u0644\u0643\u0644\u0627\u0645","\u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0645\u0641\u062A\u0648\u062D\u0629 \u0644\u062D\u062F \u0645\u0627 \u062A\u0639\u062C\u0628\u0643","\u062A\u0633\u0644\u064A\u0645 \u0633\u0631\u064A\u0639 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u064A\u0648\u0645","\u062F\u0639\u0645 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u0644\u062D\u062F \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629"]}],$=[{key:"love",name:"\u062D\u0628 \u0648\u0631\u0648\u0645\u0627\u0646\u0633\u064A\u0629",emoji:"\u2764\uFE0F",mood:"\u062F\u0641\u0621 \u0648\u0642\u0644\u0648\u0628",desc:"\u0623\u062D\u0645\u0631 \u062F\u0627\u0641\u0626 \u0648\u0642\u0644\u0648\u0628 \u0648\u0631\u0633\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0642\u0644\u0628\u060C \u0644\u0644\u0639\u064A\u062F \u0648\u0627\u0644\u0630\u0643\u0631\u0649 \u0648\u0623\u064A \u064A\u0648\u0645 \u0639\u0627\u064A\u0632 \u062A\u0642\u0648\u0644 \u0641\u064A\u0647 \u0628\u062D\u0628\u0643.",vars:{bg:"#1b0810",bg2:"#3d0f22",card:"#2a0c18",ink:"#fff3f6",muted:"#e6b9c7",accent:"#ff5c8a",accent2:"#ffd1dc",gold:"#f0c26b",env:"#8f1d3d",flap:"#6d142e"},display:"Lalezar",body:"Cairo",seal:"\u2764",surprise:"\u0642\u0644\u0628\u064A \u0628\u064A\u062A\u0643\u060C \u0648\u0643\u0644 \u064A\u0648\u0645 \u0645\u0639\u0627\u0643 \u0623\u062D\u0644\u0649 \u0645\u0646 \u0627\u0644\u0644\u064A \u0642\u0628\u0644\u0647 \u2764\uFE0F",promises:["\u0623\u0648\u0639\u062F\u0643 \u0623\u0643\u0648\u0646 \u0633\u0646\u062F\u0643 \u0641\u064A \u0643\u0644 \u062D\u0627\u062C\u0629","\u0623\u0648\u0639\u062F\u0643 \u0623\u0636\u062D\u0651\u0643\u0643 \u062D\u062A\u0649 \u0641\u064A \u0623\u0635\u0639\u0628 \u064A\u0648\u0645","\u0623\u0648\u0639\u062F\u0643 \u0623\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u0644\u064A \u0628\u064A\u0646\u0627"],sample:{from:"\u0645\u062D\u0645\u0648\u062F",to:"\u0646\u0648\u0631",start:"2021-02-14",message:"\u064A\u0627 \u0646\u0648\u0631\u060C \u0645\u0646 \u0623\u0648\u0644 \u064A\u0648\u0645 \u0634\u0641\u062A\u0643 \u0641\u064A\u0647 \u0648\u0623\u0646\u0627 \u062D\u0627\u0633\u0633 \u0625\u0646 \u0627\u0644\u062F\u0646\u064A\u0627 \u0628\u0642\u062A \u0623\u062D\u0644\u0649. \u0643\u0644 \u0633\u0646\u0629 \u0648\u0623\u0646\u062A\u0650 \u0623\u0642\u0631\u0628 \u0648\u0623\u062D\u0646\u060C \u0648\u0643\u0644 \u064A\u0648\u0645 \u0628\u0634\u0643\u0631 \u0631\u0628\u0646\u0627 \u0625\u0646\u0643 \u0641\u064A \u062D\u064A\u0627\u062A\u064A.",song:{type:"youtube",value:"EgmXTmj62ic"},art:[["\u{1F339}","#ff8fb1"],["\u{1F319}","#ff5c8a"],["\u2709","#f0c26b"]]}},{key:"birthday",name:"\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F",emoji:"\u{1F382}",mood:"\u0628\u0647\u062C\u0629 \u0648\u0623\u0644\u0648\u0627\u0646",desc:"\u0623\u0644\u0648\u0627\u0646 \u0645\u0628\u0647\u062C\u0629 \u0648\u0628\u0627\u0644\u0648\u0646\u0627\u062A \u0648\u0643\u0648\u0646\u0641\u064A\u062A\u064A\u060C \u0644\u064A\u0646\u0643 \u064A\u062A\u0628\u0639\u062A \u0644\u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u064A\u062F \u0648\u062A\u0641\u0636\u0644 \u0636\u062D\u0643\u062A\u0647 \u0639\u0644\u064A\u0647.",vars:{bg:"#0e1030",bg2:"#1c2260",card:"#161a44",ink:"#f4f6ff",muted:"#b9c2f2",accent:"#ffd166",accent2:"#7be0ff",gold:"#ffd166",env:"#3b46a8",flap:"#2a3384"},display:"Lalezar",body:"Cairo",seal:"\u{1F382}",surprise:"\u0643\u0644 \u0633\u0646\u0629 \u0648\u0623\u0646\u062A \u0623\u0633\u0639\u062F \u0648\u0627\u062D\u062F \u0641\u064A \u0627\u0644\u062F\u0646\u064A\u0627\u060C \u0648\u0627\u0644\u0639\u0642\u0628\u0627\u0644 \u0639\u0646\u062F \u0645\u064A\u0629 \u0633\u0646\u0629 \u{1F389}",promises:["\u0623\u0648\u0639\u062F\u0643 \u0646\u0639\u0645\u0644 \u064A\u0648\u0645 \u0645\u064A\u0644\u0627\u062F \u0645\u0627 \u064A\u062A\u0646\u0633\u064A\u0634","\u0623\u0648\u0639\u062F\u0643 \u0623\u0641\u0636\u0644 \u0635\u0627\u062D\u0628\u0643 \u0641\u064A \u0643\u0644 \u0633\u0646\u0629 \u062C\u0627\u064A\u0629","\u0623\u0648\u0639\u062F\u0643 \u0623\u062D\u0642\u0642 \u0645\u0639\u0627\u0643 \u062D\u0627\u062C\u0629 \u0645\u0646 \u0623\u062D\u0644\u0627\u0645\u0643"],sample:{from:"\u0623\u0635\u062D\u0627\u0628\u0643",to:"\u0643\u0631\u064A\u0645",start:"2020-03-21",message:"\u0643\u0644 \u0633\u0646\u0629 \u0648\u0623\u0646\u062A \u0637\u064A\u0628 \u064A\u0627 \u0643\u0631\u064A\u0645. \u0639\u0634\u0631\u0629 \u0627\u0644\u0633\u0646\u064A\u0646 \u0627\u0644\u0644\u064A \u0641\u0627\u062A\u0648\u0627 \u0643\u0627\u0646\u062A \u0623\u062D\u0644\u0649 \u0628\u0633\u0628\u0628\u0643\u060C \u0648\u0639\u0642\u0628\u0627\u0644 \u0645\u0627 \u0646\u0639\u062F\u0651 \u0633\u0648\u0627 \u0643\u062A\u064A\u0631 \u0623\u0648\u064A.",song:{type:"none",value:""},art:[["\u{1F388}","#ffd166"],["\u{1F381}","#7be0ff"],["\u{1F389}","#ff9f68"]]}},{key:"mom",name:"\u0639\u064A\u062F \u0627\u0644\u0623\u0645",emoji:"\u{1F337}",mood:"\u062D\u0646\u064A\u0646 \u0648\u0648\u0631\u062F",desc:"\u0648\u0631\u062F \u0648\u0643\u0644\u0627\u0645 \u062D\u0646\u064A\u0646 \u0648\u0623\u0644\u0648\u0627\u0646 \u0647\u0627\u062F\u064A\u0629\u060C \u0647\u062F\u064A\u0629 \u062A\u0642\u0648\u0644 \u0644\u0645\u0627\u0645\u062A\u0643 \u0627\u0644\u0644\u064A \u0645\u0634 \u0639\u0627\u0631\u0641 \u062A\u0642\u0648\u0644\u0647 \u0641\u064A \u0627\u0644\u062A\u0644\u064A\u0641\u0648\u0646.",vars:{bg:"#2a1520",bg2:"#4a2434",card:"#331a26",ink:"#fff5ef",muted:"#e8c8bd",accent:"#f28ca0",accent2:"#ffd9c9",gold:"#e9b872",env:"#a84f63",flap:"#8a3d50"},display:"Amiri",body:"Cairo",seal:"\u{1F337}",surprise:"\u0623\u0646\u062A\u0650 \u0623\u062D\u0644\u0649 \u062D\u0627\u062C\u0629 \u062D\u0635\u0644\u062A\u0644\u064A\u060C \u0648\u0623\u0646\u0627 \u0627\u0644\u0644\u064A \u0645\u062D\u062A\u0627\u062C \u0623\u062F\u0639\u064A \u0644\u0643 \u0645\u0634 \u0623\u0646\u062A\u0650 \u{1F337}",promises:["\u0623\u0648\u0639\u062F\u0643 \u0623\u0632\u0648\u0631\u0643 \u0643\u0644 \u0623\u0633\u0628\u0648\u0639","\u0623\u0648\u0639\u062F\u0643 \u0623\u0647\u062A\u0645 \u0628\u0635\u062D\u062A\u0643 \u0632\u064A \u0645\u0627 \u0647\u062A\u0645\u064A\u062A\u064A \u0628\u064A\u0627","\u0623\u0648\u0639\u062F\u0643 \u0623\u0628\u0642\u0649 \u0627\u0644\u0627\u0628\u0646 \u0627\u0644\u0644\u064A \u062A\u062A\u0645\u0646\u064A\u0647"],sample:{from:"\u0627\u0628\u0646\u0643 \u0647\u0634\u0627\u0645",to:"\u0623\u0645\u064A",start:"2004-07-13",message:"\u064A\u0627 \u0633\u062A \u0627\u0644\u0643\u0644\u060C \u0643\u0644 \u062D\u0627\u062C\u0629 \u062D\u0644\u0648\u0629 \u0641\u064A\u0627 \u0647\u064A \u0645\u0646\u0643. \u062A\u0639\u0628\u062A\u064A \u0643\u062A\u064A\u0631 \u0648\u0633\u0643\u062A\u0651\u064A \u0623\u0643\u062A\u0631\u060C \u0648\u0623\u0646\u0627 \u0634\u0627\u064A\u0644 \u0644\u0643 \u0641\u064A \u0642\u0644\u0628\u064A \u062F\u0639\u0648\u0629 \u0641\u064A \u0643\u0644 \u0635\u0644\u0627\u0629.",song:{type:"none",value:""},art:[["\u{1F337}","#f28ca0"],["\u2615","#ffd9c9"],["\u{1F54A}\uFE0F","#e9b872"]]}},{key:"ramadan",name:"\u0631\u0645\u0636\u0627\u0646 \u0648\u0627\u0644\u0639\u064A\u062F",emoji:"\u{1F319}",mood:"\u0646\u0648\u0631 \u0648\u0647\u062F\u0648\u0621",desc:"\u0623\u062E\u0636\u0631 \u063A\u0627\u0645\u0642 \u0648\u0630\u0647\u0628\u064A \u0648\u0641\u0648\u0627\u0646\u064A\u0633\u060C \u0647\u062F\u064A\u0629 \u0631\u0645\u0636\u0627\u0646 \u0623\u0648 \u0627\u0644\u0639\u064A\u062F \u0628\u0623\u062C\u0648\u0627\u0621 \u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0643\u0631\u064A\u0645.",vars:{bg:"#07130f",bg2:"#0f2a21",card:"#0c1f19",ink:"#f2fbf6",muted:"#a9c9b9",accent:"#e9c46a",accent2:"#8fd6b4",gold:"#e9c46a",env:"#12463a",flap:"#0d3329"},display:"Amiri",body:"Cairo",seal:"\u{1F319}",surprise:"\u0643\u0644 \u0639\u0627\u0645 \u0648\u0623\u0646\u062A \u0628\u062E\u064A\u0631\u060C \u0648\u0631\u0645\u0636\u0627\u0646\u0643 \u0646\u0648\u0631 \u0648\u0633\u0639\u0627\u062F\u0629 \u064A\u0627 \u063A\u0627\u0644\u064A \u{1F319}",promises:["\u0623\u0648\u0639\u062F\u0643 \u0646\u0641\u0637\u0631 \u0633\u0648\u0627 \u0643\u062A\u064A\u0631","\u0623\u0648\u0639\u062F\u0643 \u0623\u0643\u0648\u0646 \u0645\u0639\u0627\u0643 \u0641\u064A \u0627\u0644\u0639\u064A\u062F \u0645\u0646 \u0627\u0644\u0635\u0628\u062D","\u0623\u0648\u0639\u062F\u0643 \u0646\u062F\u0639\u064A \u0644\u0628\u0639\u0636 \u0643\u0644 \u064A\u0648\u0645"],sample:{from:"\u0623\u062E\u0648\u0643 \u0623\u062D\u0645\u062F",to:"\u064A\u0648\u0633\u0641",start:"2026-03-01",message:"\u0643\u0644 \u0631\u0645\u0636\u0627\u0646 \u0648\u0623\u0646\u062A \u0623\u0642\u0631\u0628 \u0644\u0644\u0647 \u0648\u0623\u0642\u0631\u0628 \u0644\u064A\u0651. \u0639\u0633\u0649 \u0627\u0644\u0634\u0647\u0631 \u064A\u062C\u064A\u0628 \u0644\u0643 \u0643\u0644 \u0627\u0644\u0644\u064A \u0646\u0641\u0633\u0643 \u0641\u064A\u0647\u060C \u0648\u062A\u0641\u0636\u0644 \u062F\u0627\u064A\u0645\u064B\u0627 \u0645\u0628\u0633\u0648\u0637.",song:{type:"none",value:""},art:[["\u{1F319}","#e9c46a"],["\u{1F3EE}","#8fd6b4"],["\u{1F54C}","#e9c46a"]]}},{key:"engagement",name:"\u062E\u0637\u0648\u0628\u0629 \u0648\u0632\u0648\u0627\u062C",emoji:"\u{1F48D}",mood:"\u0643\u0644\u0627\u0633\u064A\u0643 \u0648\u0630\u0647\u0628\u064A",desc:"\u0623\u0644\u0648\u0627\u0646 \u0634\u0645\u0628\u0627\u0646\u064A\u0627 \u0648\u0630\u0647\u0628\u064A \u0648\u062E\u0637 \u0639\u0631\u0628\u064A \u0623\u0646\u064A\u0642\u060C \u0644\u062E\u0637\u0648\u0628\u0629 \u0623\u0648 \u0643\u062A\u0628 \u0643\u062A\u0627\u0628 \u0623\u0648 \u0630\u0643\u0631\u0649 \u062C\u0648\u0627\u0632.",vars:{bg:"#1a1410",bg2:"#332619",card:"#241b13",ink:"#fff9ef",muted:"#dcc6a5",accent:"#e0b268",accent2:"#f7e7c8",gold:"#e0b268",env:"#6d5330",flap:"#54401f"},display:"Amiri",body:"Cairo",seal:"\u{1F48D}",surprise:"\u0645\u0646 \u0623\u0648\u0644 \u064A\u0648\u0645\u060C \u0648\u0623\u0646\u0627 \u0639\u0627\u0631\u0641 \u0625\u0646 \u0627\u0644\u0628\u064A\u062A \u0628\u064A\u062A\u064A \u0647\u0648 \u0627\u0644\u0644\u064A \u0641\u064A\u0647 \u0623\u0646\u062A \u{1F48D}",promises:["\u0623\u0648\u0639\u062F\u0643 \u0628\u064A\u062A \u0641\u064A\u0647 \u062D\u0646\u064A\u0629 \u0642\u0628\u0644 \u0623\u064A \u062D\u0627\u062C\u0629","\u0623\u0648\u0639\u062F\u0643 \u0646\u0643\u0628\u0631 \u0633\u0648\u0627 \u0648\u0646\u0641\u0636\u0644 \u0628\u0646\u0641\u0633 \u0627\u0644\u062D\u0628","\u0623\u0648\u0639\u062F\u0643 \u0623\u0643\u0648\u0646 \u0631\u0641\u064A\u0642\u0643 \u0645\u0634 \u0628\u0633 \u062C\u0648\u0632\u0643"],sample:{from:"\u0645\u0635\u0637\u0641\u0649",to:"\u0633\u0644\u0645\u0649",start:"2025-06-12",message:"\u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0629 \u0628\u062F\u0627\u064A\u0629 \u062D\u0643\u0627\u064A\u062A\u0646\u0627 \u0631\u0633\u0645\u064A\u064B\u0627. \u0634\u0643\u0631\u064B\u0627 \u0625\u0646\u0643 \u0648\u0627\u0641\u0642\u062A\u064A\u060C \u0648\u0634\u0643\u0631\u064B\u0627 \u0644\u0643\u0644 \u0627\u0644\u0644\u064A \u062C\u0627\u064A \u0628\u064A\u0646\u0627.",song:{type:"none",value:""},art:[["\u{1F48D}","#e0b268"],["\u{1F942}","#f7e7c8"],["\u{1F90D}","#e0b268"]]}},{key:"newyear",name:"\u0631\u0623\u0633 \u0627\u0644\u0633\u0646\u0629",emoji:"\u2728",mood:"\u0644\u064A\u0644 \u0648\u0646\u062C\u0648\u0645",desc:"\u0643\u062D\u0644\u064A \u063A\u0627\u0645\u0642 \u0648\u0630\u0647\u0628\u064A \u0648\u0646\u062C\u0648\u0645\u060C \u0644\u062A\u0642\u0648\u0644 \u0644\u062D\u062F \u0643\u0644 \u0633\u0646\u0629 \u0648\u0623\u0646\u062A \u0645\u0639\u0627\u064A\u0627 \u0641\u064A \u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629.",vars:{bg:"#070b1a",bg2:"#121c3d",card:"#0d1430",ink:"#f5f7ff",muted:"#b4bede",accent:"#ffd166",accent2:"#9db4ff",gold:"#ffd166",env:"#22305e",flap:"#182349"},display:"Lalezar",body:"Cairo",seal:"\u2728",surprise:"\u0643\u0644 \u0633\u0646\u0629 \u0648\u0623\u0646\u062A \u0623\u0648\u0644 \u062D\u062F \u0623\u0641\u0643\u0631 \u0641\u064A\u0647 \u0648\u0623\u0648\u0644 \u062D\u062F \u0628\u0634\u062A\u0627\u0642 \u0644\u0647 \u2728",promises:["\u0623\u0648\u0639\u062F\u0643 \u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u062C\u0627\u064A\u0629 \u0623\u062D\u0644\u0649","\u0623\u0648\u0639\u062F\u0643 \u0645\u0646\u0633\u064A\u0628\u0634 \u0628\u0639\u0636","\u0623\u0648\u0639\u062F\u0643 \u0646\u062D\u0642\u0642 \u062D\u0627\u062C\u0629 \u0643\u0646\u0627 \u062E\u0627\u064A\u0641\u064A\u0646 \u0645\u0646\u0647\u0627"],sample:{from:"\u0633\u0627\u0631\u0629",to:"\u0645\u0646\u0629",start:"2022-01-01",message:"\u0633\u0646\u0629 \u062C\u062F\u064A\u062F\u0629 \u0648\u0628\u062F\u0627\u064A\u0629 \u062C\u062F\u064A\u062F\u0629\u060C \u0648\u0623\u0646\u0627 \u0639\u0627\u064A\u0632\u0629 \u0627\u0644\u0633\u0646\u0629 \u062F\u064A \u062A\u0643\u0648\u0646 \u0644\u064A\u0643\u064A \u0641\u064A\u0647\u0627 \u062D\u0627\u062C\u0629 \u062D\u0644\u0648\u0629 \u0643\u0644 \u0634\u0647\u0631.",song:{type:"none",value:""},art:[["\u2728","#ffd166"],["\u{1F386}","#9db4ff"],["\u{1F31F}","#ffd166"]]}}],J=t=>$.find(e=>e.key===t)||$[0];var p=(t="")=>String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ln=`
:root{
  --ink:#2b1622; --ink-soft:#5d4150; --cream:#fff9f5; --paper:#fffdfb;
  --rose:#d6336c; --rose-deep:#a3214f; --plum:#3a1c30; --gold:#c9a227; --line:#efdfd7;
  --radius:20px; --shadow:0 18px 40px -24px rgba(58,28,48,.45);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--cream);color:var(--ink);font-family:Cairo,system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;line-height:1.75;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}
a{color:inherit;text-decoration:none}
h1,h2,h3{font-family:Lalezar,Cairo,system-ui,sans-serif;font-weight:400;line-height:1.3;margin:0 0 .4em}
h1{font-size:clamp(28px,7vw,46px)}
h2{font-size:clamp(22px,5.4vw,32px)}
h3{font-size:clamp(18px,4.4vw,22px)}
p{margin:0 0 1em}
.wrap{width:min(1080px,100% - 32px);margin-inline:auto}
.center{text-align:center}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;cursor:pointer;
  padding:14px 24px;border-radius:999px;font-family:inherit;font-size:16px;font-weight:700;
  background:var(--rose);color:#fff;box-shadow:0 12px 24px -14px rgba(214,51,108,.9);transition:transform .15s ease,filter .15s}
.btn:hover{filter:brightness(1.06)}
.btn:active{transform:translateY(1px)}
.btn.ghost{background:transparent;color:var(--plum);border:1.5px solid var(--line);box-shadow:none}
.btn.gold{background:linear-gradient(135deg,#e0b75a,#c9a227);color:#2b1a06}
.btn.block{width:100%}
.btn.sm{padding:10px 16px;font-size:14px}
.tag{display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid var(--line);
  color:var(--ink-soft);border-radius:999px;padding:6px 12px;font-size:13px;font-weight:600}
header.site{position:sticky;top:0;z-index:30;backdrop-filter:blur(12px);background:rgba(255,249,245,.86);border-bottom:1px solid var(--line)}
header.site .bar{display:flex;align-items:center;gap:12px;padding:12px 0}
.logo{display:flex;align-items:center;gap:10px;font-family:Lalezar,Cairo,sans-serif;font-size:22px;color:var(--plum)}
.logo .mark{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-size:19px;
  background:linear-gradient(140deg,var(--rose),#ff8fb1);color:#fff;box-shadow:var(--shadow)}
header.site nav{display:none;gap:20px;margin-inline-start:auto;font-size:15px;color:var(--ink-soft);font-weight:600}
header.site nav a:hover{color:var(--rose)}
header.site .cta{margin-inline-start:auto}
@media(min-width:820px){header.site nav{display:flex}header.site .cta{margin-inline-start:8px}}
section{padding:56px 0}
section.tight{padding:36px 0}
.hero{padding:44px 0 24px;position:relative;overflow:hidden}
.hero .grid{display:grid;gap:28px;align-items:center}
@media(min-width:900px){.hero .grid{grid-template-columns:1.05fr .95fr}}
.hero h1 span{color:var(--rose)}
.hero p.lead{font-size:clamp(15px,4vw,18px);color:var(--ink-soft);max-width:46ch}
.hero .actions{display:flex;flex-wrap:wrap;gap:12px;margin:22px 0 10px}
.hero .note{font-size:13px;color:#8a6b78}
.cards{display:grid;gap:16px}
@media(min-width:700px){.cards.g2{grid-template-columns:repeat(2,1fr)}.cards.g3{grid-template-columns:repeat(3,1fr)}}
.card{background:var(--paper);border:1px solid var(--line);border-radius:var(--radius);padding:22px;box-shadow:var(--shadow)}
.card .ico{font-size:26px;margin-bottom:6px}
.card h3{margin-bottom:.2em}
.card p{color:var(--ink-soft);font-size:15px;margin:0}
.steps{counter-reset:s;display:grid;gap:14px}
.step{display:flex;gap:14px;align-items:flex-start;background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:16px 18px}
.step .n{flex:0 0 34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:800;color:#fff;background:var(--rose)}
.step b{display:block;font-size:16px}
.step span{color:var(--ink-soft);font-size:14px}
.price{position:relative;background:var(--paper);border:1px solid var(--line);border-radius:24px;padding:24px;display:flex;flex-direction:column;gap:10px}
.price.featured{border-color:var(--rose);box-shadow:0 22px 44px -26px rgba(214,51,108,.8)}
.price .badge{position:absolute;top:-13px;inset-inline-start:24px;background:var(--rose);color:#fff;font-size:12px;font-weight:800;padding:5px 12px;border-radius:999px}
.price .amt{font-family:Lalezar,sans-serif;font-size:40px;color:var(--plum);line-height:1}
.price .amt small{font-size:16px;color:var(--ink-soft);font-family:Cairo,sans-serif}
.price ul{list-style:none;padding:0;margin:6px 0 14px;display:grid;gap:8px;font-size:14.5px;color:var(--ink-soft)}
.price li::before{content:'\u2713';color:var(--rose);font-weight:800;margin-inline-end:8px}
.price .btn{margin-top:auto}
.gallery{display:grid;gap:16px}
@media(min-width:640px){.gallery{grid-template-columns:repeat(2,1fr)}}
@media(min-width:980px){.gallery{grid-template-columns:repeat(3,1fr)}}
.tpl{border-radius:22px;overflow:hidden;border:1px solid var(--line);background:#fff;box-shadow:var(--shadow);transition:transform .2s ease}
.tpl:hover{transform:translateY(-3px)}
.tpl .art{aspect-ratio:4/3;display:grid;place-items:center;position:relative;overflow:hidden}
.tpl .art .em{font-size:54px;filter:drop-shadow(0 8px 16px rgba(0,0,0,.35))}
.tpl .art .dots{position:absolute;inset:0;opacity:.5;background-image:radial-gradient(circle at 20% 30%,rgba(255,255,255,.5) 0 2px,transparent 3px),radial-gradient(circle at 70% 60%,rgba(255,255,255,.4) 0 2px,transparent 3px),radial-gradient(circle at 45% 80%,rgba(255,255,255,.35) 0 2px,transparent 3px)}
.tpl .meta{padding:16px 18px 18px}
.tpl .meta h3{margin:0 0 2px}
.tpl .meta p{margin:0 0 12px;color:var(--ink-soft);font-size:14px}
footer.site{background:var(--plum);color:#f7e9ef;padding:40px 0 28px;margin-top:40px}
footer.site a{color:#ffd9e5}
footer.site .cols{display:grid;gap:24px}
@media(min-width:760px){footer.site .cols{grid-template-columns:2fr 1fr 1fr}}
footer.site .small{font-size:13px;color:#d3b6c2}
.faq details{background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:14px 18px;margin-bottom:10px}
.faq summary{cursor:pointer;font-weight:700}
.faq p{margin:10px 0 0;color:var(--ink-soft);font-size:15px}
.field{display:grid;gap:6px;margin-bottom:16px}
.field label{font-weight:700;font-size:14.5px}
.field .hint{font-size:12.5px;color:#8a6b78}
input,textarea,select{font-family:inherit;font-size:15px;color:var(--ink);background:#fff;border:1.5px solid var(--line);
  border-radius:14px;padding:12px 14px;width:100%;outline:none}
input:focus,textarea:focus,select:focus{border-color:var(--rose);box-shadow:0 0 0 4px rgba(214,51,108,.12)}
textarea{min-height:110px;resize:vertical}
.row{display:grid;gap:14px}
@media(min-width:700px){.row.two{grid-template-columns:1fr 1fr}}
.picker{display:grid;gap:10px;grid-template-columns:repeat(2,1fr)}
@media(min-width:760px){.picker{grid-template-columns:repeat(3,1fr)}}
.pick{border:2px solid var(--line);border-radius:16px;padding:10px;cursor:pointer;background:#fff;text-align:center;transition:.15s}
.pick input{position:absolute;opacity:0;pointer-events:none}
.pick .sw{height:52px;border-radius:10px;display:grid;place-items:center;font-size:24px;margin-bottom:8px}
.pick b{display:block;font-size:14px}
.pick small{color:#8a6b78;font-size:12px}
.pick:has(input:checked){border-color:var(--rose);box-shadow:0 12px 24px -18px rgba(214,51,108,.9)}
.thumbs{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}
.thumb{position:relative;width:78px;height:78px;border-radius:12px;overflow:hidden;border:1px solid var(--line)}
.thumb img{width:100%;height:100%;object-fit:cover}
.thumb button{position:absolute;top:3px;inset-inline-end:3px;border:0;background:rgba(0,0,0,.55);color:#fff;width:22px;height:22px;border-radius:50%;cursor:pointer;font-size:12px;line-height:1}
.alert{border-radius:14px;padding:12px 16px;font-size:14.5px;margin-bottom:14px}
.alert.err{background:#fdecef;color:#9b1236;border:1px solid #f6c9d4}
.alert.ok{background:#eaf7ef;color:#1c6b3f;border:1px solid #c5e8d3}
.hidden{display:none!important}
`;function Y({title:t,desc:e=b.tagline,body:r,head:n="",cls:o=""}){return`<!doctype html><html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p(t)}</title><meta name="description" content="${p(e)}">
<meta property="og:title" content="${p(t)}"><meta property="og:description" content="${p(e)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Lalezar&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>${ln}</style>${n}
</head><body class="${o}">
<header class="site"><div class="wrap bar">
  <a class="logo" href="/"><span class="mark">\u2709</span>${p(b.brand)}</a>
  <nav><a href="/demo">\u0627\u0644\u0642\u0648\u0627\u0644\u0628</a><a href="/#packages">\u0627\u0644\u0628\u0627\u0642\u0627\u062A</a><a href="/new">\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u0629</a><a href="/new-order">\u0627\u0637\u0644\u0628 \u0647\u062F\u064A\u0629</a></nav>
  <a class="btn sm cta" href="/new-order">\u0627\u0637\u0644\u0628 \u0647\u062F\u064A\u062A\u0643</a>
</div></header>
${r}
<footer class="site"><div class="wrap cols">
  <div><div class="logo" style="color:#fff"><span class="mark">\u2709</span>${p(b.brand)}</div>
    <p class="small" style="margin-top:10px">\u0647\u062F\u0627\u064A\u0627 \u0631\u0642\u0645\u064A\u0629 \u0639\u0644\u0649 \u0644\u064A\u0646\u0643 \u0645\u062D\u0645\u064A \u0628\u0628\u0627\u0633\u0648\u0631\u062F: \u0638\u0631\u0641\u060C \u0631\u0633\u0627\u0644\u0629\u060C \u0635\u0648\u0631\u060C \u0639\u062F\u0651\u0627\u062F \u0630\u0643\u0631\u064A\u0627\u062A\u060C \u0643\u0627\u0631\u062A \u062E\u062F\u0634 \u0648\u0648\u0639\u0648\u062F. \u062A\u0635\u0646\u0639\u0647\u0627 \u0641\u064A \u062F\u0642\u0627\u064A\u0642 \u0648\u062A\u0628\u0639\u062A \u0627\u0644\u0644\u064A\u0646\u0643.</p></div>
  <div><b>\u0631\u0648\u0627\u0628\u0637</b><p class="small"><a href="/demo">\u0645\u0639\u0631\u0636 \u0627\u0644\u0642\u0648\u0627\u0644\u0628</a><br><a href="/new">\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u0629</a><br><a href="/new-order">\u0627\u0637\u0644\u0628 \u0647\u062F\u064A\u0629</a></p></div>
  <div><b>\u062A\u0648\u0627\u0635\u0644</b><p class="small"><a href="https://wa.me/${b.ownerWhatsApp}" target="_blank" rel="noopener">\u0648\u0627\u062A\u0633\u0627\u0628</a><br>\u0627\u0644\u062F\u0641\u0639: \u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634 / \u0627\u0646\u0633\u062A\u0627\u0628\u0627\u064A</p></div>
</div><div class="wrap small" style="margin-top:22px;opacity:.75">\xA9 ${new Date().getFullYear()} ${p(b.brand)} \xB7 \u0643\u0644 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629</div></footer>
</body></html>`}function Wt(){let t=he.map(n=>`
    <div class="price${n.featured?" featured":""}">
      ${n.featured?`<span class="badge">${p(n.tag)}</span>`:`<span class="tag">${p(n.tag)}</span>`}
      <h3>${p(n.name)}</h3>
      <div class="amt">${n.price}<small> \u062C.\u0645</small></div>
      <ul>${n.items.map(o=>`<li>${p(o)}</li>`).join("")}</ul>
      <a class="btn${n.featured?"":" ghost"} block" href="/new-order?package=${n.id}">\u0627\u0637\u0644\u0628 ${p(n.name)}</a>
    </div>`).join(""),e=[["\u2709","\u0638\u0631\u0641 \u0628\u064A\u062A\u0641\u062A\u062D","\u062E\u062A\u0645 \u0634\u0645\u0639 \u0648\u062A\u0641\u0627\u0639\u0644 \u0628\u0633\u064A\u0637\u060C \u0623\u0648\u0644 \u0645\u0627 \u0627\u0644\u0645\u0633\u062A\u0644\u0645 \u064A\u0641\u062A\u062D \u0627\u0644\u0644\u064A\u0646\u0643 \u064A\u0634\u0648\u0641 \u0638\u0631\u0641 \u0645\u0642\u0641\u0648\u0644 \u0648\u0645\u0633\u062A\u0646\u064A."],["\u{1F512}","\u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0644\u0647\u062F\u064A\u0629","\u0627\u0644\u0644\u064A\u0646\u0643 \u0644\u0648\u062D\u062F\u0647 \u0645\u0634 \u0643\u0641\u0627\u064A\u0629. \u062A\u062D\u062F\u062F \u0628\u0627\u0633\u0648\u0631\u062F \u0648\u062A\u0642\u0648\u0644\u0647 \u0644\u0644\u0645\u0633\u062A\u0644\u0645\u060C \u0648\u0627\u0644\u0647\u062F\u064A\u0629 \u0645\u0634 \u0647\u062A\u0641\u062A\u062D \u0645\u0646 \u063A\u064A\u0631\u0647."],["\u{1F5BC}\uFE0F","\u0623\u0644\u0628\u0648\u0645 \u0634\u0631\u064A\u0637 \u0641\u064A\u0644\u0645","\u0635\u0648\u0631\u0643\u0645 \u0628\u062A\u0631\u062A\u064A\u0628\u0647\u0627 \u0641\u064A \u0634\u0631\u064A\u0637 \u0641\u064A\u0644\u0645 \u0628\u064A\u062A\u062D\u0631\u0643 \u0628\u0627\u0644\u0644\u0645\u0633\u060C \u0643\u0644 \u0635\u0648\u0631\u0629 \u0628\u062D\u0643\u0627\u064A\u062A\u0647\u0627."],["\u23F3","\u0639\u062F\u0651\u0627\u062F \u0630\u0643\u0631\u064A\u0627\u062A \u0644\u0627\u064A\u0641","\u0633\u0646\u064A\u0646 \u0648\u0634\u0647\u0648\u0631 \u0648\u0623\u064A\u0627\u0645 \u0648\u0633\u0627\u0639\u0627\u062A \u0648\u062F\u0642\u0627\u064A\u0642 \u0648\u062B\u0648\u0627\u0646\u064A \u0645\u0646 \u064A\u0648\u0645 \u0645\u0627 \u0628\u062F\u0623\u062A \u0627\u0644\u062D\u0643\u0627\u064A\u0629\u060C \u0628\u064A\u062A\u062D\u0631\u0643 \u0644\u062D\u0638\u0629 \u0628\u0644\u062D\u0638\u0629."],["\u{1F39F}\uFE0F","\u0643\u0627\u0631\u062A \u062E\u062F\u0634","\u0627\u0644\u0645\u0633\u062A\u0644\u0645 \u064A\u062E\u062F\u0634 \u0628\u0625\u0635\u0628\u0639\u0647 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0648\u064A\u0637\u0644\u0639 \u0644\u0647 \u0643\u0644\u0627\u0645 \u0645\u062E\u0641\u064A \u0643\u062A\u0628\u062A\u0647\u0648\u0644\u0647."],["\u{1F3B5}","\u0623\u063A\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0634\u063A\u0644","\u0644\u064A\u0646\u0643 \u064A\u0648\u062A\u064A\u0648\u0628 \u0623\u0648 \u0645\u0644\u0641 \u0635\u0648\u062A\u064A\u060C \u064A\u0634\u062A\u063A\u0644 \u062C\u0648\u0647 \u0627\u0644\u0647\u062F\u064A\u0629 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u064A\u0637\u0644\u0639 \u0645\u0646\u0647\u0627."]].map(([n,o,i])=>`<div class="card"><div class="ico">${n}</div><h3>${o}</h3><p>${i}</p></div>`).join(""),r=$.slice(0,3).map(n=>Qt(n)).join("");return Y({title:`${b.brand} \xB7 \u0647\u062F\u0627\u064A\u0627 \u0631\u0642\u0645\u064A\u0629 \u0639\u0644\u0649 \u0644\u064A\u0646\u0643`,desc:"\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u0629 \u0631\u0642\u0645\u064A\u0629 \u0639\u0644\u0649 \u0644\u064A\u0646\u0643 \u0645\u062D\u0645\u064A \u0628\u0628\u0627\u0633\u0648\u0631\u062F: \u0638\u0631\u0641 \u0648\u0631\u0633\u0627\u0644\u0629 \u0648\u0635\u0648\u0631 \u0648\u0639\u062F\u0651\u0627\u062F \u0630\u0643\u0631\u064A\u0627\u062A \u0648\u0643\u0627\u0631\u062A \u062E\u062F\u0634 \u0648\u0623\u063A\u0646\u064A\u0629. \u0642\u0648\u0627\u0644\u0628 \u0639\u0631\u0628\u064A\u0629 \u062C\u0627\u0647\u0632\u0629.",body:`
<section class="hero"><div class="wrap grid">
  <div>
    <span class="tag">\u{1F49D} \u0647\u062F\u064A\u0629 \u0631\u0642\u0645\u064A\u0629 \u062A\u0641\u0636\u0644 \u0645\u0639\u0627\u0647 \u0644\u0644\u0623\u0628\u062F</span>
    <h1 style="margin-top:14px">\u0627\u0628\u0639\u062A \u0647\u062F\u064A\u0629 \u0639\u0644\u0649 <span>\u0644\u064A\u0646\u0643</span>\u060C \u0645\u0634 \u0639\u0644\u0649 \u0648\u0631\u0642</h1>
    <p class="lead">\u0638\u0631\u0641 \u0628\u064A\u062A\u0641\u062A\u062D\u060C \u0631\u0633\u0627\u0644\u0629 \u0645\u0646 \u0642\u0644\u0628\u0643\u060C \u0623\u0644\u0628\u0648\u0645 \u0635\u0648\u0631\u060C \u0639\u062F\u0651\u0627\u062F \u0630\u0643\u0631\u064A\u0627\u062A \u0628\u064A\u0639\u062F\u0651 \u0644\u062D\u062F \u0627\u0644\u0644\u062D\u0638\u0629 \u062F\u064A\u060C \u0643\u0627\u0631\u062A \u062E\u062F\u0634 \u0628\u0643\u0644\u0627\u0645 \u0645\u062E\u0641\u064A\u060C \u0648\u0648\u0639\u0648\u062F. \u062A\u0628\u0639\u062A \u0627\u0644\u0644\u064A\u0646\u0643 \u0648\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0644\u0645\u0633\u062A\u0644\u0645\u060C \u0648\u064A\u0642\u0639\u062F \u064A\u0641\u062A\u062D \u0641\u064A\u0647 \u0643\u0644 \u0645\u0627 \u064A\u062D\u0628.</p>
    <div class="actions"><a class="btn" href="/new">\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u062A\u0643 \u062F\u0644\u0648\u0642\u062A\u064A</a><a class="btn ghost" href="/demo">\u0634\u0648\u0641 \u0627\u0644\u0642\u0648\u0627\u0644\u0628</a></div>
    <p class="note">\u0645\u062C\u0627\u0646\u064A \u062A\u062C\u0631\u0628 \u0648\u062A\u0634\u0648\u0641 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \xB7 \u0627\u0644\u0628\u0627\u0642\u0627\u062A \u0645\u0646 200 \u062C \xB7 \u0627\u0644\u062F\u0641\u0639 \u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634 \u0623\u0648 \u0627\u0646\u0633\u062A\u0627\u0628\u0627\u064A</p>
  </div>
  <div>${cn()}</div>
</div></section>

<section class="tight"><div class="wrap">
  <h2 class="center">\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u062C\u0648\u0647 \u0627\u0644\u0647\u062F\u064A\u0629\u061F</h2>
  <p class="center" style="color:var(--ink-soft);max-width:56ch;margin:0 auto 26px">\u0643\u0644 \u062D\u0627\u062C\u0629 \u062A\u062D\u062A \u062F\u064A \u0641\u064A \u0635\u0641\u062D\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u0628\u062A\u0641\u062A\u062D \u0628\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F\u060C \u0648\u0645\u0635\u0645\u0645\u0629 \u0644\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0642\u0628\u0644 \u0623\u064A \u062D\u0627\u062C\u0629.</p>
  <div class="cards g3">${e}</div>
</div></section>

<section><div class="wrap">
  <h2 class="center">\u062A\u0639\u0645\u0644\u0647\u0627 \u0641\u064A 3 \u062E\u0637\u0648\u0627\u062A</h2>
  <div class="steps" style="max-width:720px;margin:22px auto 0">
    <div class="step"><span class="n">1</span><div><b>\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0642\u0627\u0644\u0628 \u0648\u0627\u0643\u062A\u0628</b><span>\u0627\u0633\u0645\u0643 \u0648\u0627\u0633\u0645 \u0627\u0644\u0644\u064A \u0628\u062A\u062D\u0628\u0647\u060C \u0627\u0644\u0631\u0633\u0627\u0644\u0629\u060C \u0627\u0644\u0635\u0648\u0631\u060C \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u062F\u0627\u064A\u0629\u060C \u0648\u0627\u0644\u0623\u063A\u0646\u064A\u0629.</span></div></div>
    <div class="step"><span class="n">2</span><div><b>\u062D\u062F\u062F \u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0644\u0647\u062F\u064A\u0629</b><span>\u0627\u0644\u0647\u062F\u064A\u0629 \u0645\u0634 \u0647\u062A\u0641\u062A\u062D \u063A\u064A\u0631 \u0628\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F\u060C \u062D\u062A\u0649 \u0644\u0648 \u0627\u0644\u0644\u064A\u0646\u0643 \u0627\u062A\u0634\u0627\u0641.</span></div></div>
    <div class="step"><span class="n">3</span><div><b>\u0627\u0628\u0639\u062A \u0627\u0644\u0644\u064A\u0646\u0643 \u0648\u0627\u0644\u0643\u0648\u062F</b><span>\u0632\u0631\u0627\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u062C\u0627\u0647\u0632\u060C \u0648\u0643\u0648\u062F QR \u0644\u0648 \u0639\u0627\u064A\u0632 \u062A\u0637\u0628\u0639\u0647\u0627 \u0623\u0648 \u062A\u062D\u0637\u0647\u0627 \u0641\u064A \u0643\u0627\u0631\u062A.</span></div></div>
  </div>
</div></section>

<section id="packages"><div class="wrap">
  <h2 class="center">\u0627\u0644\u0628\u0627\u0642\u0627\u062A</h2>
  <p class="center" style="color:var(--ink-soft);margin:0 auto 26px">\u062A\u0642\u062F\u0631 \u062A\u0639\u0645\u0644 \u0647\u062F\u064A\u062A\u0643 \u0628\u0646\u0641\u0633\u0643 \u0645\u062C\u0627\u0646\u064B\u0627 \u0645\u0646 \u0627\u0644\u0645\u0648\u0642\u0639\u060C \u0648\u0627\u0644\u0628\u0627\u0642\u0627\u062A \u062F\u064A \u0644\u0648 \u0639\u0627\u064A\u0632\u0646\u0627 \u0646\u062C\u0647\u0632\u0647\u0627 \u0644\u0643 \u0628\u0627\u0644\u0643\u0627\u0645\u0644.</p>
  <div class="cards g3">${t}</div>
</div></section>

<section class="tight"><div class="wrap">
  <h2 class="center">\u0645\u0646 \u0627\u0644\u0642\u0648\u0627\u0644\u0628</h2>
  <div class="gallery" style="margin-top:22px">${r}</div>
  <p class="center" style="margin-top:20px"><a class="btn ghost" href="/demo">\u0634\u0648\u0641 \u0643\u0644 \u0627\u0644\u0642\u0648\u0627\u0644\u0628 \u0648\u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0627\u062A</a></p>
</div></section>

<section class="faq"><div class="wrap" style="max-width:760px">
  <h2 class="center">\u0623\u0633\u0626\u0644\u0629 \u0628\u062A\u062A\u0643\u0631\u0631</h2>
  <details><summary>\u0627\u0644\u0647\u062F\u064A\u0629 \u0628\u062A\u0641\u0636\u0644 \u0645\u0648\u062C\u0648\u062F\u0629\u061F</summary><p>\u0623\u064A\u0648\u0647\u060C \u0627\u0644\u0644\u064A\u0646\u0643 \u0628\u064A\u0641\u0636\u0644 \u0634\u063A\u0627\u0644 \u0648\u0645\u062D\u0641\u0648\u0638\u060C \u0648\u062A\u0642\u062F\u0631 \u062A\u0628\u0639\u062A\u0647 \u062A\u0627\u0646\u064A \u0641\u064A \u0623\u064A \u0648\u0642\u062A. \u0627\u0644\u0635\u0648\u0631 \u0628\u062A\u062A\u0636\u063A\u0637 \u062A\u0644\u0642\u0627\u0626\u064A \u0639\u0634\u0627\u0646 \u062A\u0641\u062A\u062D \u0628\u0633\u0631\u0639\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644.</p></details>
  <details><summary>\u0644\u0648 \u0627\u0644\u0645\u0633\u062A\u0644\u0645 \u0646\u0633\u064A \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F\u061F</summary><p>\u062A\u0642\u062F\u0631 \u062A\u0639\u0645\u0644 \u0647\u062F\u064A\u0629 \u062C\u062F\u064A\u062F\u0629 \u0628\u0628\u0627\u0633\u0648\u0631\u062F \u062C\u062F\u064A\u062F\u060C \u0623\u0648 \u062A\u0637\u0644\u0628 \u0645\u0646\u0646\u0627 \u0646\u0633\u0627\u0639\u062F\u0643. \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0645\u0634 \u0628\u064A\u062A\u062E\u0632\u0646 \u0646\u0635 \u0635\u0631\u064A\u062D\u060C \u0628\u064A\u062A\u062E\u0632\u0646 \u0645\u0634\u0641\u0651\u0631.</p></details>
  <details><summary>\u0623\u0642\u062F\u0631 \u0623\u062F\u0641\u0639 \u0625\u0632\u0627\u064A\u061F</summary><p>\u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634 \u0623\u0648 \u0627\u0646\u0633\u062A\u0627\u0628\u0627\u064A \u0639\u0644\u0649 \u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0645\u0648\u062C\u0648\u062F \u062A\u062D\u062A\u060C \u0648\u0627\u0644\u0637\u0644\u0628 \u0628\u064A\u062A\u0623\u0643\u062F \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.</p></details>
  <details><summary>\u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u0623\u063A\u0627\u0646\u064A\u061F</summary><p>\u062A\u0631\u0641\u0639 \u0635\u0648\u0631 \u0645\u0646 \u0645\u0648\u0628\u0627\u064A\u0644\u0643 (\u0628\u062A\u062A\u0636\u063A\u0637 \u062A\u0644\u0642\u0627\u0626\u064A)\u060C \u0648\u0627\u0644\u0623\u063A\u0646\u064A\u0629 \u0644\u064A\u0646\u0643 \u064A\u0648\u062A\u064A\u0648\u0628 \u0623\u0648 \u0645\u0644\u0641 \u0635\u0648\u062A\u064A \u0635\u063A\u064A\u0631.</p></details>
</div></section>

<section class="tight"><div class="wrap center">
  <h2>\u062C\u0627\u0647\u0632 \u062A\u0639\u0645\u0644 \u0647\u062F\u064A\u0629 \u062A\u0641\u0636\u0644 \u0645\u0639\u0627\u0647\u061F</h2>
  <p style="color:var(--ink-soft)">\u062F\u0642\u064A\u0642\u062A\u064A\u0646 \u0648\u062A\u0643\u0648\u0646 \u062C\u0627\u0647\u0632\u0629.</p>
  <a class="btn" href="/new">\u0627\u0628\u062F\u0623 \u0627\u0644\u0647\u062F\u064A\u0629</a>
</div></section>`})}function cn(){return`<div style="position:relative;background:linear-gradient(150deg,#3a1c30,#7a2447 60%,#d6336c);border-radius:28px;padding:26px;box-shadow:0 30px 60px -34px rgba(58,28,48,.9);overflow:hidden">
    <div style="position:absolute;inset:0;background-image:radial-gradient(circle at 80% 15%,rgba(255,255,255,.35) 0 2px,transparent 3px),radial-gradient(circle at 30% 70%,rgba(255,255,255,.25) 0 2px,transparent 3px)"></div>
    <div style="background:#fff9f5;border-radius:18px;padding:18px 18px 22px;position:relative;box-shadow:0 18px 30px -20px rgba(0,0,0,.5)">
      <div style="font-size:13px;color:#8a6b78;letter-spacing:.5px">\u0625\u0644\u0649 \u0646\u0648\u0631</div>
      <div style="font-family:Amiri,serif;font-size:20px;line-height:1.9;color:#3a1c30;margin-top:6px">\u0643\u0644 \u0633\u0646\u0629 \u0648\u0623\u0646\u062A\u0650 \u0623\u0642\u0631\u0628\u060C \u0648\u0643\u0644 \u064A\u0648\u0645 \u0628\u0634\u0643\u0631 \u0631\u0628\u0646\u0627 \u0625\u0646\u0643 \u0641\u064A \u062D\u064A\u0627\u062A\u064A \u2764\uFE0F</div>
      <div style="display:flex;gap:8px;margin-top:14px">
        <span style="height:54px;flex:1;border-radius:8px;background:linear-gradient(135deg,#ff8fb1,#ff5c8a)"></span>
        <span style="height:54px;flex:1;border-radius:8px;background:linear-gradient(135deg,#ffd1dc,#f0c26b)"></span>
        <span style="height:54px;flex:1;border-radius:8px;background:linear-gradient(135deg,#8f1d3d,#ff5c8a)"></span>
      </div>
      <div style="margin-top:14px;display:flex;align-items:center;gap:8px;font-size:13px;color:#8a6b78">\u23F3 5 \u0633\u0646\u064A\u0646 \xB7 4 \u0634\u0647\u0648\u0631 \xB7 12 \u064A\u0648\u0645</div>
    </div>
    <div style="position:absolute;top:14px;inset-inline-end:14px;width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,#e0b75a,#c9a227);display:grid;place-items:center;font-size:22px;box-shadow:0 10px 20px -10px rgba(0,0,0,.6)">\u2764</div>
  </div>`}function Qt(t){return`<a class="tpl" href="/demo/${t.key}">
    <div class="art" style="background:linear-gradient(150deg,${t.vars.bg},${t.vars.bg2} 60%,${t.vars.accent})">
      <div class="dots"></div><div class="em">${t.emoji}</div>
    </div>
    <div class="meta"><h3>${p(t.name)}</h3><p>${p(t.mood)} \xB7 ${p(t.desc.split("\u060C")[0])}</p>
    <span class="btn sm ghost">\u0634\u0648\u0641 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629</span></div></a>`}function Xt(){return Y({title:`\u0627\u0644\u0642\u0648\u0627\u0644\u0628 \xB7 ${b.brand}`,desc:"\u0642\u0648\u0627\u0644\u0628 \u0647\u062F\u0627\u064A\u0627 \u0631\u0642\u0645\u064A\u0629 \u062C\u0627\u0647\u0632\u0629: \u062D\u0628\u060C \u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F\u060C \u0639\u064A\u062F \u0627\u0644\u0623\u0645\u060C \u0631\u0645\u0636\u0627\u0646 \u0648\u0627\u0644\u0639\u064A\u062F\u060C \u062E\u0637\u0648\u0628\u0629\u060C \u0631\u0623\u0633 \u0627\u0644\u0633\u0646\u0629. \u0643\u0644 \u0642\u0627\u0644\u0628 \u0628\u0645\u0639\u0627\u064A\u0646\u0629 \u0643\u0627\u0645\u0644\u0629.",body:`<section class="tight"><div class="wrap">
      <h1 class="center">\u0645\u0639\u0631\u0636 \u0627\u0644\u0642\u0648\u0627\u0644\u0628</h1>
      <p class="center" style="color:var(--ink-soft);max-width:56ch;margin:0 auto 8px">\u0643\u0644 \u0642\u0627\u0644\u0628 \u0628\u064A\u0641\u062A\u062D \u0645\u0639\u0627\u064A\u0646\u0629 \u0643\u0627\u0645\u0644\u0629 \u0632\u064A \u0645\u0627 \u0627\u0644\u0645\u0633\u062A\u0644\u0645 \u0647\u064A\u0634\u0648\u0641\u0647\u0627 \u0628\u0627\u0644\u0638\u0628\u0637\u060C \u0645\u0646 \u063A\u064A\u0631 \u0628\u0627\u0633\u0648\u0631\u062F.</p>
      <div class="gallery" style="margin-top:26px">${$.map(Qt).join("")}</div>
      <p class="center" style="margin-top:26px"><a class="btn" href="/new">\u0627\u062E\u062A\u0627\u0631 \u0642\u0627\u0644\u0628 \u0648\u0627\u0628\u062F\u0623</a></p>
    </div></section>`})}function Zt(t="plus"){let e=he.map(n=>`<option value="${n.id}"${n.id===t?" selected":""}>${p(n.name)} \xB7 ${n.price} \u062C</option>`).join(""),r=$.map(n=>`<option value="${n.key}">${p(n.name)}</option>`).join("");return Y({title:`\u0627\u0637\u0644\u0628 \u0647\u062F\u064A\u0629 \xB7 ${b.brand}`,desc:"\u0627\u0637\u0644\u0628 \u0647\u062F\u064A\u062A\u0643 \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u062C\u0627\u0647\u0632\u0629: \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0628\u0627\u0642\u0629 \u0648\u0627\u0628\u0639\u062A \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644\u060C \u0648\u0647\u0646\u0631\u062F \u0639\u0644\u064A\u0643 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.",body:`<section class="tight"><div class="wrap" style="max-width:720px">
      <h1>\u0627\u0637\u0644\u0628 \u0647\u062F\u064A\u062A\u0643</h1>
      <p style="color:var(--ink-soft)">\u0627\u0645\u0644\u0627 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A\u060C \u0648\u0647\u0646\u062C\u0647\u0632 \u0644\u0643 \u0627\u0644\u0647\u062F\u064A\u0629 \u0643\u0627\u0645\u0644\u0629 \u0648\u0646\u0633\u0644\u0645\u0643 \u0627\u0644\u0644\u064A\u0646\u0643 \u0648\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F. \u0627\u0644\u062F\u0641\u0639 \u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634 \u0623\u0648 \u0627\u0646\u0633\u062A\u0627\u0628\u0627\u064A\u060C \u0648\u0627\u0644\u0637\u0644\u0628 \u0628\u064A\u062A\u0623\u0643\u062F \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.</p>
      <form id="order" class="card" style="margin-top:18px">
        <div class="row two">
          <div class="field"><label for="o-name">\u0627\u0633\u0645\u0643</label><input id="o-name" name="name" required placeholder="\u0645\u062B\u0627\u0644: \u0645\u062D\u0645\u0648\u062F"></div>
          <div class="field"><label for="o-phone">\u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628</label><input id="o-phone" name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
        </div>
        <div class="row two">
          <div class="field"><label for="o-package">\u0627\u0644\u0628\u0627\u0642\u0629</label><select id="o-package" name="package">${e}</select></div>
          <div class="field"><label for="o-template">\u0627\u0644\u0642\u0627\u0644\u0628</label><select id="o-template" name="template">${r}</select></div>
        </div>
        <div class="row two">
          <div class="field"><label for="o-to">\u0627\u0644\u0647\u062F\u064A\u0629 \u0644\u0645\u064A\u0646</label><input id="o-to" name="to" placeholder="\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u0644\u0645"></div>
          <div class="field"><label for="o-date">\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (\u0644\u0644\u0639\u062F\u0651\u0627\u062F)</label><input id="o-date" name="date" type="date"></div>
        </div>
        <div class="field"><label for="o-notes">\u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644</label><textarea id="o-notes" name="notes" placeholder="\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F\u060C \u0630\u0643\u0631\u0649 \u062C\u0648\u0627\u0632\u060C \u0643\u0644\u0627\u0645 \u0639\u0627\u064A\u0632 \u062A\u0642\u0648\u0644\u0647\u060C \u0635\u0648\u0631 \u0647\u062A\u0628\u0639\u062A\u0647\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628..."></textarea></div>
        <div class="alert ok" id="o-summary"></div>
        <button class="btn block" type="submit">\u0627\u0628\u0639\u062A \u0627\u0644\u0637\u0644\u0628 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628</button>
        <p class="hint center" style="margin-top:12px;color:#8a6b78">\u0647\u064A\u062A\u0641\u062A\u062D \u0648\u0627\u062A\u0633\u0627\u0628 \u0628\u0631\u0633\u0627\u0644\u0629 \u062C\u0627\u0647\u0632\u0629 \u0641\u064A\u0647\u0627 \u0643\u0644 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0648\u0627\u0644\u0633\u0639\u0631\u060C \u062A\u0628\u0639\u062A\u0647\u0627 \u0644\u0646\u0627 \u0628\u0636\u063A\u0637\u0629.</p>
      </form>
    </div></section><script>${dn()}<\/script>`})}function dn(){return`
const PKG=${JSON.stringify(he.map(t=>({id:t.id,name:t.name,price:t.price})))};
const OWNER=${JSON.stringify(b.ownerWhatsApp)};
const form=document.getElementById('order');
const sel=document.getElementById('o-package');
const sum=document.getElementById('o-summary');
function money(n){return n+' \u062C.\u0645'}
function refresh(){
  const p=PKG.find(x=>x.id===sel.value)||PKG[1];
  sum.innerHTML='<b>\u0627\u0644\u0645\u0644\u062E\u0635:</b> '+p.name+' \xB7 '+money(p.price)+'<br><span style="font-size:13px">\u0627\u0644\u062F\u0641\u0639: \u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634 \u0623\u0648 \u0627\u0646\u0633\u062A\u0627\u0628\u0627\u064A \u0639\u0644\u0649 \u0646\u0641\u0633 \u0627\u0644\u0631\u0642\u0645\u060C \u0648\u0627\u0644\u0637\u0644\u0628 \u0628\u064A\u062A\u0623\u0643\u062F \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.</span>';
}
sel.addEventListener('change',refresh);refresh();
form.addEventListener('submit',(e)=>{
  e.preventDefault();
  const p=PKG.find(x=>x.id===sel.value)||PKG[1];
  const g=(id)=>document.getElementById(id).value.trim();
  const tpl=(document.getElementById('o-template').selectedOptions[0]||{}).text||'';
  const lines=['\u0645\u0631\u062D\u0628\u064B\u0627 \u{1F44B} \u0639\u0627\u064A\u0632 \u0623\u0637\u0644\u0628 \u0647\u062F\u064A\u0629 \u0631\u0642\u0645\u064A\u0629 \u0645\u0646 \xAB'+${JSON.stringify(b.brand)}+'\xBB','',
    '\u0627\u0644\u0628\u0627\u0642\u0629: '+p.name+' ('+money(p.price)+')',
    '\u0627\u0644\u0642\u0627\u0644\u0628: '+tpl,
    '\u0627\u0633\u0645\u064A: '+g('o-name'),
    '\u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628: '+g('o-phone')];
  if(g('o-to')) lines.push('\u0627\u0644\u0647\u062F\u064A\u0629 \u0644\u0640: '+g('o-to'));
  if(g('o-date')) lines.push('\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u062F\u0627\u064A\u0629: '+g('o-date'));
  if(g('o-notes')) lines.push('\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644: '+g('o-notes'));
  lines.push('','\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A: '+money(p.price));
  const url='https://wa.me/'+OWNER+'?text='+encodeURIComponent(lines.join('\\n'));
  window.open(url,'_blank');
});`}function er(){let t=$.map((e,r)=>`<label class="pick">
      <input type="radio" name="template" value="${e.key}"${r===0?" checked":""}>
      <span class="sw" style="background:linear-gradient(150deg,${e.vars.bg},${e.vars.accent})">${e.emoji}</span>
      <b>${p(e.name)}</b><small>${p(e.mood)}</small></label>`).join("");return Y({title:`\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u062A\u0643 \xB7 ${b.brand}`,desc:"\u0627\u0635\u0646\u0639 \u0647\u062F\u064A\u0629 \u0631\u0642\u0645\u064A\u0629 \u0641\u064A \u062F\u0642\u0627\u064A\u0642: \u0627\u062E\u062A\u0627\u0631 \u0642\u0627\u0644\u0628\u060C \u0627\u0643\u062A\u0628 \u0627\u0644\u0631\u0633\u0627\u0644\u0629\u060C \u0627\u0631\u0641\u0639 \u0627\u0644\u0635\u0648\u0631\u060C \u062D\u062F\u062F \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u062F\u0627\u064A\u0629\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0628\u0627\u0633\u0648\u0631\u062F.",body:`<section class="tight"><div class="wrap" style="max-width:820px">
      <h1>\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u062A\u0643</h1>
      <p style="color:var(--ink-soft)">\u0643\u0644 \u062D\u0627\u062C\u0629 \u062A\u062D\u062A \u0628\u062A\u062A\u062D\u0641\u0638 \u0641\u064A \u0647\u062F\u064A\u062A\u0643 \u0639\u0644\u0649 \u0644\u064A\u0646\u0643 \u062E\u0627\u0635. \u0645\u0634 \u0644\u0627\u0632\u0645 \u062A\u062E\u0644\u0635\u0647\u0627 \u0641\u064A \u0645\u0631\u0629\u060C \u0628\u0633 \u0627\u0644\u0644\u064A\u0646\u0643 \u0628\u064A\u062A\u0639\u0645\u0644 \u0644\u0645\u0627 \u062A\u062F\u0648\u0633 \xAB\u062C\u0647\u0651\u0632 \u0627\u0644\u0647\u062F\u064A\u0629\xBB.</p>
      <form id="gift" class="card" style="margin-top:16px" novalidate>
        <h3>1) \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0642\u0627\u0644\u0628</h3>
        <div class="picker" id="picker">${t}</div>

        <h3 style="margin-top:26px">2) \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0648\u0627\u0644\u0631\u0633\u0627\u0644\u0629</h3>
        <div class="row two">
          <div class="field"><label for="g-from">\u0645\u0646 (\u0627\u0633\u0645\u0643)</label><input id="g-from" maxlength="40" placeholder="\u0645\u062B\u0627\u0644: \u0645\u062D\u0645\u0648\u062F"></div>
          <div class="field"><label for="g-to">\u0625\u0644\u0649 (\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u0644\u0645)</label><input id="g-to" maxlength="40" required placeholder="\u0645\u062B\u0627\u0644: \u0646\u0648\u0631"></div>
        </div>
        <div class="field"><label for="g-message">\u0627\u0644\u0631\u0633\u0627\u0644\u0629</label><textarea id="g-message" maxlength="1200" required placeholder="\u0627\u0643\u062A\u0628 \u0627\u0644\u0644\u064A \u0641\u064A \u0642\u0644\u0628\u0643..."></textarea><span class="hint">\u062A\u0638\u0647\u0631 \u062C\u0648\u0647 \u0627\u0644\u0638\u0631\u0641 \u0623\u0648\u0644 \u0645\u0627 \u0627\u0644\u0645\u0633\u062A\u0644\u0645 \u064A\u0641\u062A\u062D\u0647.</span></div>

        <h3 style="margin-top:20px">3) \u0627\u0644\u0635\u0648\u0631</h3>
        <div class="field"><label for="g-photos">\u0635\u0648\u0631 \u0627\u0644\u0623\u0644\u0628\u0648\u0645</label>
          <input id="g-photos" type="file" accept="image/*" multiple>
          <span class="hint">\u0644\u062D\u062F 10 \u0635\u0648\u0631. \u0628\u062A\u062A\u0636\u063A\u0637 \u062A\u0644\u0642\u0627\u0626\u064A \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0642\u0628\u0644 \u0627\u0644\u0631\u0641\u0639 \u0639\u0634\u0627\u0646 \u0627\u0644\u0647\u062F\u064A\u0629 \u062A\u0641\u062A\u062D \u0628\u0633\u0631\u0639\u0629.</span>
          <div class="thumbs" id="thumbs"></div>
        </div>

        <h3 style="margin-top:20px">4) \u0627\u0644\u0639\u062F\u0651\u0627\u062F \u0648\u0627\u0644\u0645\u0641\u0627\u062C\u0623\u0629 \u0648\u0627\u0644\u0648\u0639\u0648\u062F</h3>
        <div class="row two">
          <div class="field"><label for="g-start">\u062A\u0627\u0631\u064A\u062E \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u062D\u0643\u0627\u064A\u0629</label><input id="g-start" type="date" required></div>
          <div class="field"><label for="g-surprise">\u0643\u0644\u0627\u0645 \u0643\u0627\u0631\u062A \u0627\u0644\u062E\u062F\u0634</label><input id="g-surprise" maxlength="160" placeholder="\u0627\u0644\u0643\u0644\u0627\u0645 \u0627\u0644\u0645\u062E\u0641\u064A \u0627\u0644\u0644\u064A \u0647\u064A\u0637\u0644\u0639 \u0628\u0639\u062F \u0627\u0644\u062E\u062F\u0634"></div>
        </div>
        <div class="field"><label>\u0643\u0631\u0648\u062A \u0627\u0644\u0648\u0639\u0648\u062F (\u0643\u0644 \u0648\u0627\u062D\u062F \u0641\u064A \u0633\u0637\u0631)</label><textarea id="g-promises" maxlength="600" placeholder="\u0623\u0648\u0639\u062F\u0643 \u0623\u0643\u0648\u0646 \u0633\u0646\u062F\u0643&#10;\u0623\u0648\u0639\u062F\u0643 \u0623\u0636\u062D\u0651\u0643\u0643 \u0643\u0644 \u064A\u0648\u0645"></textarea></div>

        <h3 style="margin-top:20px">5) \u0627\u0644\u0623\u063A\u0646\u064A\u0629</h3>
        <div class="field"><label for="g-song">\u0644\u064A\u0646\u0643 \u064A\u0648\u062A\u064A\u0648\u0628 \u0623\u0648 \u0645\u0644\u0641 \u0635\u0648\u062A\u064A</label><input id="g-song" placeholder="https://youtu.be/... \u0623\u0648 https://.../song.mp3"><span class="hint">\u0633\u064A\u0628\u0647 \u0641\u0627\u0636\u064A \u0644\u0648 \u0645\u0634 \u0639\u0627\u064A\u0632 \u0623\u063A\u0646\u064A\u0629.</span></div>

        <h3 style="margin-top:20px">6) \u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u0647\u062F\u064A\u0629</h3>
        <div class="row two">
          <div class="field"><label for="g-pass">\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F</label><input id="g-pass" type="password" minlength="4" required placeholder="4 \u062D\u0631\u0648\u0641 \u0623\u0648 \u0623\u0631\u0642\u0627\u0645 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644"><span class="hint">\u0642\u0648\u0644 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0644\u0645\u0633\u062A\u0644\u0645 \u0645\u0639 \u0627\u0644\u0644\u064A\u0646\u0643.</span></div>
          <div class="field"><label for="g-pass2">\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F</label><input id="g-pass2" type="password" minlength="4" required></div>
        </div>

        <div class="alert err hidden" id="g-err"></div>
        <button class="btn block" type="submit" id="g-submit">\u062C\u0647\u0651\u0632 \u0627\u0644\u0647\u062F\u064A\u0629</button>
      </form>

      <div class="card hidden" id="result" style="margin-top:18px;text-align:center">
        <h3>\u0647\u062F\u064A\u062A\u0643 \u062C\u0627\u0647\u0632\u0629 \u{1F389}</h3>
        <p style="color:var(--ink-soft)">\u0627\u0628\u0639\u062A \u0627\u0644\u0644\u064A\u0646\u0643 \u062F\u0647 \u0644\u0644\u0645\u0633\u062A\u0644\u0645 \u0645\u0639 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u0644\u064A \u0627\u062E\u062A\u0631\u062A\u0647.</p>
        <p style="font-weight:700;word-break:break-all" id="r-link"></p>
        <div id="r-qr" style="display:flex;justify-content:center;margin:10px 0"></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
          <a class="btn gold" id="r-wa" target="_blank" rel="noopener">\u0627\u0628\u0639\u062A \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628</a>
          <button class="btn ghost" type="button" id="r-copy">\u0627\u0646\u0633\u062E \u0627\u0644\u0644\u064A\u0646\u0643</button>
          <a class="btn ghost" id="r-open" target="_blank" rel="noopener">\u0627\u0641\u062A\u062D \u0627\u0644\u0647\u062F\u064A\u0629</a>
        </div>
      </div>
    </div></section><script>${pn()}<\/script>`})}function pn(){return`
const photos=[];
const MAXP=10;
const thumbs=document.getElementById('thumbs');
const errBox=document.getElementById('g-err');
function showErr(m){errBox.textContent=m;errBox.classList.remove('hidden');}
function hideErr(){errBox.classList.add('hidden');}
function compress(file){
  return new Promise((res,rej)=>{
    const img=new Image();const url=URL.createObjectURL(file);
    img.onload=()=>{
      const max=1400;let w=img.width,h=img.height;
      if(Math.max(w,h)>max){const r=max/Math.max(w,h);w=Math.round(w*r);h=Math.round(h*r);}
      const c=document.createElement('canvas');c.width=w;c.height=h;
      c.getContext('2d').drawImage(img,0,0,w,h);
      URL.revokeObjectURL(url);
      res(c.toDataURL('image/jpeg',0.72));
    };
    img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('bad image'));};
    img.src=url;
  });
}
document.getElementById('g-photos').addEventListener('change',async(e)=>{
  hideErr();
  for(const f of [...e.target.files]){
    if(photos.length>=MAXP){showErr('\u0623\u0642\u0635\u0649 \u0639\u062F\u062F \u0635\u0648\u0631 '+MAXP+'.');break;}
    if(!/^image\\//.test(f.type))continue;
    try{photos.push(await compress(f));}catch(_){showErr('\u0641\u064A \u0635\u0648\u0631\u0629 \u0645\u0634 \u0639\u0627\u0631\u0641 \u0623\u0642\u0631\u0627\u0647\u0627\u060C \u062C\u0631\u0628 \u0635\u0648\u0631\u0629 \u062A\u0627\u0646\u064A\u0629.');}
  }
  e.target.value='';
  render();
});
function render(){
  thumbs.innerHTML=photos.map((p,i)=>'<div class="thumb"><img src="'+p+'" alt=""><button type="button" data-i="'+i+'">\u2715</button></div>').join('');
  thumbs.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{photos.splice(+b.dataset.i,1);render();}));
}
document.getElementById('gift').addEventListener('submit',async(e)=>{
  e.preventDefault();hideErr();
  const g=(id)=>document.getElementById(id).value.trim();
  const pass=g('g-pass'),pass2=g('g-pass2');
  if(!g('g-to'))return showErr('\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u0644\u0645.');
  if(g('g-message').length<4)return showErr('\u0627\u0643\u062A\u0628 \u0631\u0633\u0627\u0644\u0629 \u0623\u0637\u0648\u0644 \u0634\u0648\u064A\u0629.');
  if(!g('g-start'))return showErr('\u0627\u062E\u062A\u0627\u0631 \u062A\u0627\u0631\u064A\u062E \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u062D\u0643\u0627\u064A\u0629.');
  if(pass.length<4)return showErr('\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0627\u0632\u0645 4 \u062D\u0631\u0648\u0641 \u0623\u0648 \u0623\u0631\u0642\u0627\u0645 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.');
  if(pass!==pass2)return showErr('\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0648\u0627\u0644\u062A\u0623\u0643\u064A\u062F \u0645\u0634 \u0632\u064A \u0628\u0639\u0636.');
  const btn=document.getElementById('g-submit');btn.disabled=true;btn.textContent='\u0628\u0646\u062C\u0647\u0632...';
  const payload={
    template:document.querySelector('input[name=template]:checked').value,
    fromName:g('g-from'),toName:g('g-to'),message:g('g-message'),
    start:g('g-start'),surprise:g('g-surprise'),song:g('g-song'),
    promises:g('g-promises').split('\\n').map(s=>s.trim()).filter(Boolean).slice(0,8),
    photos,password:pass
  };
  try{
    const r=await fetch('/api/gift',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});
    const j=await r.json();
    if(!r.ok)throw new Error(j.error||'\u0645\u0634 \u0639\u0627\u0631\u0641 \u0623\u0639\u0645\u0644 \u0627\u0644\u0647\u062F\u064A\u0629 \u062F\u0644\u0648\u0642\u062A\u064A.');
    document.getElementById('gift').classList.add('hidden');
    const box=document.getElementById('result');box.classList.remove('hidden');
    document.getElementById('r-link').textContent=j.url;
    document.getElementById('r-open').href=j.url;
    document.getElementById('r-qr').innerHTML=j.qr||'';
    const msg='\u0647\u062F\u064A\u062A\u0643 \u062C\u0627\u0647\u0632\u0629 \u2709\\n'+j.url+'\\n\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F: '+(pass);
    document.getElementById('r-wa').href='https://wa.me/?text='+encodeURIComponent(msg);
    document.getElementById('r-copy').addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText(j.url);document.getElementById('r-copy').textContent='\u0627\u062A\u0646\u0633\u062E \u2713';}catch(_){}
    });
    box.scrollIntoView({behavior:'smooth',block:'center'});
  }catch(err){
    showErr(err.message||'\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629\u060C \u062C\u0631\u0628 \u062A\u0627\u0646\u064A.');
    btn.disabled=false;btn.textContent='\u062C\u0647\u0651\u0632 \u0627\u0644\u0647\u062F\u064A\u0629';
  }
});`}var tr=t=>`--bg:${t.vars.bg};--bg2:${t.vars.bg2};--card:${t.vars.card};--ink:${t.vars.ink};--muted:${t.vars.muted};--accent:${t.vars.accent};--accent2:${t.vars.accent2};--gold:${t.vars.gold};--env:${t.vars.env};--flap:${t.vars.flap};--display:${t.display};`,rr=`
body.gift-page{margin:0;background:var(--bg);color:var(--ink);font-family:Cairo,system-ui,sans-serif}
.gift-page .wrap{width:min(760px,100% - 28px);margin-inline:auto}
.gift-page .hero{padding:38px 0 8px;text-align:center}
.gift-page .hero .to{font-family:var(--display),Cairo,serif;font-size:clamp(26px,7vw,40px);margin:0}
.gift-page .hero .from{color:var(--muted);font-size:15px;margin:6px 0 0}
.gift-page .hero .kicker{letter-spacing:2px;font-size:12px;color:var(--muted);text-transform:uppercase}
.gift-page section{padding:26px 0}
.gift-page h2{font-family:var(--display),Cairo,serif;font-weight:400;font-size:clamp(20px,5vw,26px);margin:0 0 14px;text-align:center;color:var(--ink)}
.gift-page h2 span{color:var(--accent)}
.env-stage{display:grid;place-items:center;padding:10px 0 4px;perspective:1200px}
.env{position:relative;width:min(400px,88vw);aspect-ratio:3/2;cursor:pointer;transition:transform .8s ease,opacity .8s}
.env-front{position:absolute;inset:0;border-radius:16px;background:linear-gradient(160deg,var(--env),var(--flap));box-shadow:0 26px 50px -26px rgba(0,0,0,.85),inset 0 0 0 1px rgba(255,255,255,.12)}
.env-front::after{content:'';position:absolute;inset:0;border-radius:16px;background:linear-gradient(200deg,rgba(255,255,255,.14),transparent 45%)}
.flap{position:absolute;left:0;right:0;top:0;height:60%;background:linear-gradient(180deg,var(--flap),var(--env));clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top center;transition:transform .9s cubic-bezier(.3,.8,.2,1);z-index:3;border-radius:16px 16px 0 0;box-shadow:0 8px 18px -12px rgba(0,0,0,.7)}
.seal{position:absolute;top:44%;left:50%;transform:translate(-50%,-50%);z-index:5;width:70px;height:70px;border-radius:50%;border:0;cursor:pointer;
  background:radial-gradient(circle at 35% 30%,#ffe6a8,var(--gold) 55%,#8d6f14);color:#3a2600;font-size:26px;display:grid;place-items:center;
  box-shadow:0 14px 24px -12px rgba(0,0,0,.85),inset 0 0 0 3px rgba(255,255,255,.28);transition:opacity .4s,transform .4s}
.seal:active{transform:translate(-50%,-50%) scale(.96)}
.env.open .flap{transform:rotateX(180deg);z-index:1}
.env.open .seal{opacity:0;pointer-events:none;transform:translate(-50%,-50%) scale(.7)}
.env.open{transform:scale(.94)}
.env-hint{color:var(--muted);font-size:13.5px;text-align:center;margin:14px 0 0}
.msg-card{background:#fffaf3;color:#2b1622;border-radius:18px;padding:22px;box-shadow:0 30px 60px -34px rgba(0,0,0,.9);
  max-height:0;opacity:0;overflow:hidden;transition:max-height .8s ease,opacity .6s ease,margin .6s;margin-top:0}
.msg-card.show{max-height:900px;opacity:1;margin-top:22px}
.msg-card .from-line{font-size:13px;color:#8a6b78;margin-bottom:8px}
.msg-card .body{font-family:Amiri,serif;font-size:19px;line-height:2.1;white-space:pre-wrap}
.film{position:relative;overflow-x:auto;overflow-y:hidden;padding:22px 0;scrollbar-width:thin;-webkit-overflow-scrolling:touch;
  background:#100a0e;border-radius:16px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
.film::before,.film::after{content:'';position:absolute;left:0;right:0;height:12px;background-image:radial-gradient(circle,rgba(255,255,255,.55) 0 3px,transparent 3.5px);background-size:22px 12px;background-repeat:repeat-x;opacity:.55}
.film::before{top:4px}.film::after{bottom:4px}
.film .track{display:flex;gap:12px;padding:6px 16px;min-height:120px}
.film .frame{flex:0 0 auto;width:190px;border-radius:8px;overflow:hidden;background:#000;box-shadow:0 10px 22px -14px #000;position:relative}
.film .frame img{width:100%;height:130px;object-fit:cover}
.film .frame .cap{position:absolute;bottom:0;left:0;right:0;padding:6px 8px;font-size:11px;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.7))}
.counter{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:6px}
@media(min-width:620px){.counter{grid-template-columns:repeat(6,1fr)}}
.counter .cell{background:var(--card);border-radius:14px;padding:12px 6px;text-align:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07)}
.counter .num{font-family:var(--display),Cairo,serif;font-size:clamp(20px,6vw,30px);color:var(--accent);line-height:1.1}
.counter .lab{font-size:11.5px;color:var(--muted);margin-top:4px}
.scratch-wrap{position:relative;border-radius:18px;overflow:hidden;background:var(--card);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.scratch-wrap .prize{position:absolute;inset:0;display:grid;place-items:center;padding:24px;text-align:center;font-family:Amiri,serif;font-size:clamp(17px,4.6vw,22px);color:var(--ink)}
.scratch-wrap canvas{position:relative;display:block;width:100%;height:180px;touch-action:none;cursor:crosshair;transition:opacity .6s}
.scratch-note{text-align:center;color:var(--muted);font-size:13px;margin-top:10px}
.promises{display:grid;gap:12px}
@media(min-width:640px){.promises{grid-template-columns:repeat(3,1fr)}}
.promise{background:var(--card);border-radius:16px;padding:18px 16px;position:relative;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.promise .rib{position:absolute;top:-8px;inset-inline-start:14px;background:var(--gold);color:#3a2600;font-size:11px;font-weight:800;padding:3px 10px;border-radius:999px}
.promise p{margin:8px 0 0;font-size:15px;line-height:1.9}
.player{background:var(--card);border-radius:18px;padding:16px;display:flex;gap:14px;align-items:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.player .disc{width:52px;height:52px;border-radius:50%;flex:0 0 52px;display:grid;place-items:center;font-size:22px;background:conic-gradient(from 0deg,var(--accent),var(--gold),var(--accent));color:#241000;animation:spin 6s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.player .info{flex:1;min-width:0}
.player .info b{display:block;font-size:15px}
.player .info span{font-size:12.5px;color:var(--muted)}
.player .go{background:var(--accent);color:#241000;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer;font-family:inherit}
.player iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:12px;margin-top:12px}
.player audio{width:100%;margin-top:10px}
.sharebar .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;cursor:pointer;font-family:inherit;font-weight:700;background:var(--accent);color:#241000;text-decoration:none}
.sharebar .btn:hover{filter:brightness(1.06)}
.scratch-wrap{min-height:180px}
.sharebar{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;padding:10px 0 30px}
.sharebar .btn{border-radius:999px;padding:12px 18px;font-size:14px}
.qrbox{display:none;justify-content:center;padding:6px 0 24px}
.qrbox.show{display:flex}
.qrbox .inner{background:#fff;padding:12px;border-radius:16px}
.foot{color:var(--muted);text-align:center;font-size:12.5px;padding:10px 0 34px}
.gate{min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 50% 0%,var(--bg2),var(--bg) 60%)}
.gate .box{width:min(420px,100%);background:var(--card);border-radius:24px;padding:28px 24px;box-shadow:0 40px 70px -40px #000,inset 0 0 0 1px rgba(255,255,255,.09);text-align:center}
.gate .lock{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-size:26px;margin:0 auto 14px;background:radial-gradient(circle at 35% 30%,#ffe6a8,var(--gold) 60%,#8d6f14);color:#3a2600}
.gate h1{font-family:var(--display),Cairo,serif;font-weight:400;font-size:26px;margin:0 0 6px}
.gate p{color:var(--muted);font-size:14px;margin:0 0 18px}
.gate input{background:rgba(255,255,255,.06);border:1.5px solid rgba(255,255,255,.18);color:var(--ink);text-align:center;letter-spacing:3px;font-size:18px}
.gate input::placeholder{letter-spacing:0;color:var(--muted)}
.gate button{margin-top:12px;width:100%;background:var(--accent);color:#241000;border:0;border-radius:999px;padding:14px;font-weight:800;font-size:16px;cursor:pointer;font-family:inherit}
.gate .err{background:rgba(255,90,120,.14);color:#ffb3c1;border-radius:12px;padding:10px;font-size:13.5px;margin-bottom:12px}
.gate .brand{font-family:Lalezar,Cairo,sans-serif;font-size:14px;color:var(--muted);margin-top:18px}
`;function Oe({theme:t,toName:e,slug:r,error:n=""}){let o=J(t);return`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>\u0647\u062F\u064A\u0629 \u0645\u0642\u0641\u0648\u0644\u0629 \xB7 ${p(b.brand)}</title>
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Lalezar&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>${rr}</style></head>
<body class="gift-page" style="${tr(o)}">
<div class="gate"><form class="box" method="post" action="/g/${p(r)}/unlock">
  <div class="lock">\u{1F512}</div>
  <h1>\u0641\u064A \u0647\u062F\u064A\u0629 \u0645\u0633\u062A\u0646\u064A\u0627\u0643</h1>
  <p>${e?`\u0627\u0644\u0647\u062F\u064A\u0629 \u062F\u064A \u0627\u062A\u0639\u0645\u0644\u062A \u0645\u062E\u0635\u0648\u0635 \u0644\u0640 <b>${p(e)}</b>.<br>`:""}\u0627\u0643\u062A\u0628 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u0644\u064A \u0648\u0635\u0644\u0643 \u0639\u0634\u0627\u0646 \u062A\u0641\u062A\u062D\u0647\u0627.</p>
  ${n?`<div class="err">${p(n)}</div>`:""}
  <input type="password" name="password" placeholder="\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F" autocomplete="current-password" required autofocus>
  <button type="submit">\u0627\u0641\u062A\u062D \u0627\u0644\u0647\u062F\u064A\u0629</button>
  <div class="brand">\u2709 ${p(b.brand)}</div>
</form></div></body></html>`}function Fe({gift:t,url:e,qr:r="",demo:n=!1}){let o=J(t.template),i=(t.photos||[]).map(g=>`<div class="frame"><img src="${g}" alt="" loading="lazy"></div>`).join(""),a=(t.promises&&t.promises.length?t.promises:o.promises).map((g,f)=>`<div class="promise"><span class="rib">\u0648\u0639\u062F ${f+1}</span><p>${p(g)}</p></div>`).join(""),s=t.surprise||o.surprise,l=t.song||{type:"none",value:""},c=fn(l,o),d=n?`<div class="sharebar"><a class="btn" href="/new?template=${o.key}">\u0627\u0639\u0645\u0644 \u0647\u062F\u064A\u0629 \u0632\u064A \u062F\u064A</a></div>`:`<div class="sharebar">
        <a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`\u0647\u062F\u064A\u062A\u0643 \u062C\u0627\u0647\u0632\u0629 \u2709
`+e+`
\u0627\u0641\u062A\u062D\u0647\u0627 \u0628\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u0644\u064A \u0628\u0639\u062A\u0651\u0647\u0648\u0644\u0643`)}">\u0634\u0627\u0631\u0643 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628</a>
        <button class="btn ghost" type="button" id="qr-toggle" style="background:rgba(255,255,255,.08);color:var(--ink);border:0">\u0643\u0648\u062F QR</button>
        <button class="btn ghost" type="button" id="copy-link" style="background:rgba(255,255,255,.08);color:var(--ink);border:0">\u0627\u0646\u0633\u062E \u0627\u0644\u0644\u064A\u0646\u0643</button>
      </div>
      <div class="qrbox" id="qrbox"><div class="inner">${r}</div></div>`;return`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>\u0647\u062F\u064A\u0629 \u0644\u0640 ${p(t.toName||"")} \xB7 ${p(b.brand)}</title>
<meta name="robots" content="noindex">
<meta property="og:title" content="\u0647\u062F\u064A\u0629 \u0644\u0640 ${p(t.toName||"")}"><meta property="og:description" content="\u0641\u064A \u0647\u062F\u064A\u0629 \u0631\u0642\u0645\u064A\u0629 \u0645\u0633\u062A\u0646\u064A\u0627\u0643 \u0639\u0644\u0649 ${p(b.brand)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Lalezar&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>${rr}</style></head>
<body class="gift-page" style="${tr(o)}">
<div class="wrap">
  <div class="hero">
    <div class="kicker">${p(o.name)}</div>
    <p class="to">\u0625\u0644\u0649 ${p(t.toName||"\u0627\u0644\u063A\u0627\u0644\u064A")}</p>
    <p class="from">\u0645\u0646 ${p(t.fromName||"\u062D\u062F \u0628\u064A\u062D\u0628\u0643")}</p>
  </div>

  <div class="env-stage">
    <div class="env" id="env" role="button" tabindex="0" aria-label="\u0627\u0641\u062A\u062D \u0627\u0644\u0638\u0631\u0641">
      <div class="env-front"></div>
      <div class="flap"></div>
      <button class="seal" id="seal" type="button" aria-label="\u0627\u0641\u062A\u062D">${p(o.seal)}</button>
    </div>
  </div>
  <p class="env-hint" id="env-hint">\u062F\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u062E\u062A\u0645 \u062A\u0641\u062A\u062D \u0627\u0644\u0631\u0633\u0627\u0644\u0629</p>

  <div class="msg-card" id="msg">
    <div class="from-line">\u0631\u0633\u0627\u0644\u0629 \u0645\u0646 ${p(t.fromName||"\u062D\u062F \u0628\u064A\u062D\u0628\u0643")}</div>
    <div class="body">${p(t.message||"")}</div>
  </div>

  ${i?`<section><h2>\u0623\u0644\u0628\u0648\u0645 <span>\u0627\u0644\u0635\u0648\u0631</span></h2><div class="film"><div class="track">${i}</div></div></section>`:""}

  <section>
    <h2>\u0639\u062F\u0651\u0627\u062F <span>\u0627\u0644\u0630\u0643\u0631\u064A\u0627\u062A</span></h2>
    <div class="counter" id="counter">
      <div class="cell"><div class="num" data-k="y">0</div><div class="lab">\u0633\u0646\u0629</div></div>
      <div class="cell"><div class="num" data-k="m">0</div><div class="lab">\u0634\u0647\u0631</div></div>
      <div class="cell"><div class="num" data-k="d">0</div><div class="lab">\u064A\u0648\u0645</div></div>
      <div class="cell"><div class="num" data-k="h">0</div><div class="lab">\u0633\u0627\u0639\u0629</div></div>
      <div class="cell"><div class="num" data-k="i">0</div><div class="lab">\u062F\u0642\u064A\u0642\u0629</div></div>
      <div class="cell"><div class="num" data-k="s">0</div><div class="lab">\u062B\u0627\u0646\u064A\u0629</div></div>
    </div>
  </section>

  <section>
    <h2>\u0643\u0627\u0631\u062A <span>\u0627\u0644\u062E\u062F\u0634</span></h2>
    <div class="scratch-wrap" id="scratch-wrap">
      <div class="prize">${p(s)}</div>
      <canvas id="scratch" width="600" height="180"></canvas>
    </div>
    <p class="scratch-note">\u0627\u062E\u062F\u0634 \u0628\u0625\u0635\u0628\u0639\u0643 \u0639\u0644\u0649 \u0627\u0644\u0643\u0627\u0631\u062A \u{1F446}</p>
  </section>

  ${a?`<section><h2>\u0643\u0631\u0648\u062A <span>\u0648\u0639\u0648\u062F</span></h2><div class="promises">${a}</div></section>`:""}

  ${c?`<section><h2>\u0623\u063A\u0646\u064A\u0629 <span>\u0627\u0644\u0647\u062F\u064A\u0629</span></h2>${c}</section>`:""}

  ${d}
  <div class="foot">\u0627\u062A\u0639\u0645\u0644\u062A \u0628\u0640 \u2709 ${p(b.brand)} \xB7 ${p(b.tagline)}</div>
</div>
<script>${gn(t)}<\/script>
</body></html>`}function fn(t,e){return!t||t.type==="none"||!t.value?"":t.type==="youtube"?`<div class="player" id="player">
      <div class="disc">\u{1F3B5}</div>
      <div class="info"><b>\u0623\u063A\u0646\u064A\u0629 \u0627\u0644\u0647\u062F\u064A\u0629</b><span>\u062F\u0648\u0633 \u062A\u0634\u063A\u064A\u0644 \u062A\u0633\u0645\u0639\u0647\u0627</span></div>
      <button class="go" type="button" id="play">\u0634\u063A\u0651\u0644</button>
    </div>`:`<div class="player"><div class="disc">\u{1F3B5}</div>
    <div class="info"><b>\u0623\u063A\u0646\u064A\u0629 \u0627\u0644\u0647\u062F\u064A\u0629</b><span>\u062F\u0648\u0633 \u062A\u0634\u063A\u064A\u0644</span>
    <audio controls preload="none" src="${p(t.value)}"></audio></div></div>`}function gn(t){let e=JSON.stringify(t.start||"2024-01-01"),r=t.song&&t.song.type==="youtube"?JSON.stringify(t.song.value):"null";return`
const START=new Date(${e}+'T00:00:00');
const YT=${r};
const env=document.getElementById('env'),msg=document.getElementById('msg'),hint=document.getElementById('env-hint');
function openEnv(){
  if(env.classList.contains('open'))return;
  env.classList.add('open');
  setTimeout(()=>msg.classList.add('show'),260);
  if(hint)hint.textContent='\u0627\u062A\u0641\u0636\u0644\u060C \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u062A\u062D\u062A \u{1F447}';
}
env.addEventListener('click',openEnv);
env.addEventListener('keydown',(e)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openEnv();}});

function pad(n){return String(n).padStart(2,'0')}
function calc(){
  const now=new Date();
  let y=now.getFullYear()-START.getFullYear(),m=now.getMonth()-START.getMonth(),d=now.getDate()-START.getDate(),
      h=now.getHours()-START.getHours(),i=now.getMinutes()-START.getMinutes(),s=now.getSeconds()-START.getSeconds();
  if(s<0){s+=60;i--} if(i<0){i+=60;h--} if(h<0){h+=24;d--}
  if(d<0){const pm=new Date(now.getFullYear(),now.getMonth(),0).getDate();d+=pm;m--}
  if(m<0){m+=12;y--}
  return {y:y,m:m,d:d,h:h,i:i,s:s};
}
function tick(){
  const v=calc(),box=document.getElementById('counter');
  if(!box)return;
  Object.keys(v).forEach((k)=>{const el=box.querySelector('[data-k="'+k+'"]');if(el)el.textContent=(k==='y'||k==='m'||k==='d')?v[k]:pad(v[k]);});
}
tick();setInterval(tick,1000);

(function scratchInit(){
  const c=document.getElementById('scratch');if(!c)return;
  const ctx=c.getContext('2d');const W=c.width,H=c.height;
  function paint(){
    const g=ctx.createLinearGradient(0,0,W,H);
    g.addColorStop(0,'#cbb089');g.addColorStop(.35,'#f0e0c0');g.addColorStop(.6,'#b99a6d');g.addColorStop(1,'#e8d3ab');
    ctx.globalCompositeOperation='source-over';ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    ctx.fillStyle='rgba(255,255,255,.35)';
    for(let k=0;k<160;k++){ctx.fillRect(Math.random()*W,Math.random()*H,2,2);}
    ctx.fillStyle='rgba(60,36,10,.75)';ctx.font='bold 26px Cairo,sans-serif';ctx.textAlign='center';
    ctx.fillText('\u0627\u062E\u062F\u0634 \u0647\u0646\u0627 \u{1F446}',W/2,H/2+9);
  }
  paint();
  let drawing=false,moves=0,revealed=false;
  function pos(e){
    const r=c.getBoundingClientRect();
    const x=(e.clientX-r.left)*(W/r.width),y=(e.clientY-r.top)*(H/r.height);
    return {x:x,y:y};
  }
  function hole(p){
    ctx.globalCompositeOperation='destination-out';
    ctx.beginPath();ctx.arc(p.x,p.y,34,0,Math.PI*2);ctx.fill();
  }
  function progress(){
    try{
      const data=ctx.getImageData(0,0,W,H).data;let clear=0,total=0;
      for(let k=3;k<data.length;k+=4*24){total++;if(data[k]<40)clear++;}
      return clear/total;
    }catch(_){return 0}
  }
  function move(e){
    if(!drawing)return;e.preventDefault();
    hole(pos(e));moves++;
    if(moves%10===0&&!revealed&&progress()>0.42){
      revealed=true;c.style.opacity='0';setTimeout(()=>{c.style.visibility='hidden'},650);
    }
  }
  c.addEventListener('pointerdown',(e)=>{drawing=true;c.setPointerCapture(e.pointerId);hole(pos(e));});
  c.addEventListener('pointermove',move);
  c.addEventListener('pointerup',()=>{drawing=false});
  c.addEventListener('pointercancel',()=>{drawing=false});
  c.addEventListener('touchmove',(e)=>e.preventDefault(),{passive:false});
})();

const play=document.getElementById('play');
if(play&&YT){
  play.addEventListener('click',()=>{
    const box=document.getElementById('player');
    box.innerHTML='<div style="width:100%"><iframe src="https://www.youtube-nocookie.com/embed/'+YT+'?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="\u0623\u063A\u0646\u064A\u0629 \u0627\u0644\u0647\u062F\u064A\u0629"></iframe></div>';
  });
}

const qt=document.getElementById('qr-toggle');
if(qt){qt.addEventListener('click',()=>document.getElementById('qrbox').classList.toggle('show'));}
const cl=document.getElementById('copy-link');
if(cl){cl.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);cl.textContent='\u0627\u062A\u0646\u0633\u062E \u2713';}catch(_){}});}`}var be=new TextEncoder,Je=t=>btoa(String.fromCharCode(...new Uint8Array(t))),nr="abcdefghjkmnpqrstuvwxyz23456789";function un(t=7){return[...crypto.getRandomValues(new Uint8Array(t))].map(r=>nr[r%nr.length]).join("")}async function ir(t,e){let r=Uint8Array.from(atob(e),i=>i.charCodeAt(0)),n=await crypto.subtle.importKey("raw",be.encode(t),"PBKDF2",!1,["deriveBits"]),o=await crypto.subtle.deriveBits({name:"PBKDF2",salt:r,iterations:6e4,hash:"SHA-256"},n,256);return Je(o)}async function ar(t,e){let r=await crypto.subtle.importKey("raw",be.encode(t),{name:"HMAC",hash:"SHA-256"},!1,["sign"]),n=await crypto.subtle.sign("HMAC",r,be.encode(e));return Je(n).replace(/[+/=]/g,"")}async function hn(t,e){let r=Date.now()+6048e5,n=await ar(e,t+"."+r);return{name:"ml_"+t,value:r+"."+n,exp:r}}async function mn(t,e,r){if(!e)return!1;let n=e.match(new RegExp("(?:^|; )ml_"+t+"=([^;]+)"));if(!n)return!1;let[o,i]=decodeURIComponent(n[1]).split("."),a=Number(o);return!a||a<Date.now()||!i?!1:await ar(r,t+"."+a)===i}var He=null;async function Ke(t){if(t&&t.GIFTS)return{get:e=>t.GIFTS.get(e),put:(e,r,n)=>t.GIFTS.put(e,r,n)};if(t&&t.GITHUB_TOKEN&&t.GIFTS_REPO){let e=t.GIFTS_REPO,r={authorization:"token "+t.GITHUB_TOKEN,accept:"application/vnd.github+json"},n=a=>"https://api.github.com/repos/"+e+"/contents/"+encodeURIComponent(String(a).replace(/[^a-zA-Z0-9_-]/g,"_")+".json"),o=a=>{let s=be.encode(a),l="";for(let c=0;c<s.length;c+=8192)l+=String.fromCharCode.apply(null,s.subarray(c,c+8192));return btoa(l)},i=a=>{let s=atob(a.replace(/\s/g,"")),l=new Uint8Array(s.length);for(let c=0;c<s.length;c++)l[c]=s.charCodeAt(c);return new TextDecoder().decode(l)};return{get:async a=>{let s=await fetch(n(a),{headers:r});if(!s.ok)return null;let l=await s.json();return i(l.content||"")},put:async(a,s)=>{let l,c=await fetch(n(a),{headers:r});c.ok&&(l=(await c.json()).sha);let d={message:"update "+a,content:o(s)};l&&(d.sha=l);let g=await fetch(n(a),{method:"PUT",headers:{...r,"content-type":"application/json"},body:JSON.stringify(d)});if(!g.ok)throw new Error("github store failed "+g.status)}}}if(t&&t.HF_TOKEN&&t.HF_REPO){let e=t.HF_REPO,r=t.HF_TOKEN,n=i=>"kv_"+String(i).replace(/[^a-zA-Z0-9_-]/g,"_")+".json",o=(i,a,s)=>JSON.stringify({key:"header",value:{summary:s}})+`
`+JSON.stringify({key:"file",value:{path:n(i),content:a,encoding:"utf-8"}})+`
`;return{get:async i=>{let a=await fetch("https://huggingface.co/datasets/"+e+"/resolve/main/"+n(i),{headers:{authorization:"Bearer "+r}});return a.ok?await a.text():null},putAsync:(i,a)=>{fetch("https://huggingface.co/api/datasets/"+e+"/commit/main",{method:"POST",headers:{authorization:"Bearer "+r,"content-type":"application/x-ndjson"},body:o(i,a,"update "+n(i))}).catch(()=>{})},put:async(i,a)=>{let s=await fetch("https://huggingface.co/api/datasets/"+e+"/commit/main",{method:"POST",headers:{authorization:"Bearer "+r,"content-type":"application/x-ndjson"},body:o(i,a,"update "+n(i))});if(!s.ok)throw new Error("hf put failed "+s.status)}}}if(t&&t.NETLIFY_BLOBS)try{let{getStore:e}=await import("@netlify/blobs"),r=e("minnilek");return{get:async n=>{let o=await r.get(n,{type:"text"});if(!o)return null;try{let i=JSON.parse(o);if(i&&i.__ttl)return i.exp>Date.now()?i.v:null}catch{}return o},put:async(n,o,i)=>{i&&i.expirationTtl?await r.set(n,JSON.stringify({__ttl:1,exp:Date.now()+i.expirationTtl*1e3,v:o})):await r.set(n,o)}}}catch{return null}if(typeof Deno<"u"&&Deno.openKv){He=He||Deno.openKv();let e=await He;return{get:async r=>(await e.get([r])).value??null,put:async(r,n,o)=>{let i=o&&o.expirationTtl?{expireIn:o.expirationTtl*1e3}:void 0;await e.set([r],n,i)}}}return null}var A=(t,e=200,r={})=>new Response(JSON.stringify(t),{status:e,headers:{"content-type":"application/json; charset=utf-8",...r}}),I=(t,e=200,r={})=>new Response(t,{status:e,headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store",...r}});function bn(t,e,r){let n=`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="440" viewBox="0 0 600 440">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${e}"/><stop offset="1" stop-color="#1a0e14"/></linearGradient></defs>
  <rect width="600" height="440" fill="url(#g)"/>
  <circle cx="${120+r*90}" cy="${90+r*40}" r="70" fill="rgba(255,255,255,.14)"/>
  <circle cx="${470-r*40}" cy="${330-r*30}" r="110" fill="rgba(255,255,255,.08)"/>
  <text x="300" y="265" font-size="130" text-anchor="middle">${t}</text></svg>`;return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(n)}function xn(t){let e=J(t);return{template:e.key,fromName:e.sample.from,toName:e.sample.to,message:e.sample.message,start:e.sample.start,surprise:e.surprise,promises:e.promises,song:e.sample.song,photos:e.sample.art.map(([r,n],o)=>bn(r,n,o))}}async function Ge(t,e=190){try{return await or.default.toString(t,{type:"svg",margin:1,width:e,color:{dark:"#2b1622",light:"#ffffff"}})}catch{return""}}function me(){return Y({title:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F\u0629 \xB7 "+b.brand,body:`<section><div class="wrap center" style="padding:60px 0">
      <h1>\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0647\u0646\u0627</h1><p style="color:var(--ink-soft)">\u0627\u0644\u0644\u064A\u0646\u0643 \u0627\u0644\u0644\u064A \u0628\u062A\u062F\u0648\u0631 \u0639\u0644\u064A\u0647 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F \u0623\u0648 \u0627\u062A\u063A\u064A\u0631.</p>
      <a class="btn" href="/">\u0627\u0631\u062C\u0639 \u0644\u0644\u0631\u0626\u064A\u0633\u064A\u0629</a></div></section>`})}async function yn(t,e,r){let n;try{n=await t.json()}catch{return A({error:"\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0634 \u0645\u0638\u0628\u0648\u0637\u0629."},400)}let o=(w,B)=>String(w??"").trim().slice(0,B),i=J(o(n.template,20)).key,a=o(n.toName,40),s=o(n.fromName,40)||"\u062D\u062F \u0628\u064A\u062D\u0628\u0643",l=o(n.message,1500),c=/^\d{4}-\d{2}-\d{2}$/.test(String(n.start))?n.start:"",d=String(n.password||"");if(!a)return A({error:"\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u0644\u0645."},400);if(l.length<4)return A({error:"\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0642\u0635\u064A\u0631\u0629 \u062C\u062F\u064B\u0627."},400);if(!c)return A({error:"\u0627\u062E\u062A\u0627\u0631 \u062A\u0627\u0631\u064A\u062E \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u062D\u0643\u0627\u064A\u0629."},400);if(d.length<4)return A({error:"\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0627\u0632\u0645 4 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644."},400);let g=Array.isArray(n.photos)?n.photos:[],f=[],v=0;for(let w of g.slice(0,10)){let B=String(w||"");/^data:image\/(jpeg|png|webp);base64,/.test(B)&&(v+=B.length,f.push(B))}if(v>9*1024*1024)return A({error:"\u0627\u0644\u0635\u0648\u0631 \u0643\u0628\u064A\u0631\u0629 \u0623\u0648\u064A\u060C \u0642\u0644\u0644 \u0639\u062F\u062F \u0627\u0644\u0635\u0648\u0631 \u0648\u062C\u0631\u0628 \u062A\u0627\u0646\u064A."},413);let y=o(n.song,300),k={type:"none",value:""};if(y){let w=y.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);if(w)k={type:"youtube",value:w[1]};else if(/^https?:\/\//.test(y))k={type:"audio",value:y};else return A({error:"\u0644\u064A\u0646\u0643 \u0627\u0644\u0623\u063A\u0646\u064A\u0629 \u0645\u0634 \u0645\u0641\u0647\u0648\u0645. \u062D\u0637 \u0644\u064A\u0646\u0643 \u064A\u0648\u062A\u064A\u0648\u0628 \u0623\u0648 \u0645\u0644\u0641 \u0635\u0648\u062A\u064A."},400)}let E=await Ke(e);if(E){let B="rl:"+(t.headers.get("cf-connecting-ip")||t.headers.get("x-forwarded-for")||"x").split(",")[0]+":"+new Date().toISOString().slice(0,13),Ye=Number(await E.get(B)||0);if(Ye>25)return A({error:"\u062C\u0631\u0628\u062A \u062A\u0639\u0645\u0644 \u0647\u062F\u0627\u064A\u0627 \u0643\u062A\u064A\u0631 \u062F\u0644\u0648\u0642\u062A\u064A\u060C \u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629 \u0648\u062C\u0631\u0628 \u062A\u0627\u0646\u064A."},429);await E.put(B,String(Ye+1),{expirationTtl:3600})}let j=Je(crypto.getRandomValues(new Uint8Array(16))),xe=await ir(d,j),N=un(7),ne={slug:N,template:i,fromName:s,toName:a,message:l,start:c,surprise:o(n.surprise,160),promises:(Array.isArray(n.promises)?n.promises:[]).map(w=>o(w,120)).filter(Boolean).slice(0,8),song:k,photos:f,pass:{salt:j,hash:xe},createdAt:new Date().toISOString()};if(!E)return A({error:"\u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0645\u0634 \u0645\u062A\u0627\u062D \u062F\u0644\u0648\u0642\u062A\u064A."},503);let C=JSON.stringify(ne);E.putAsync?E.putAsync("gift:"+N,C):await E.put("gift:"+N,C);let S=r+"/g/"+N;return A({slug:N,url:S,qr:await Ge(S)})}var so={async fetch(t,e){let r=new URL(t.url),n=r.pathname.replace(/\/+$/,"")||"/",o=e.SESSION_SECRET||"minnilek-dev-secret",i=r.origin;try{if(t.method==="GET"&&n==="/")return I(Wt());if(t.method==="GET"&&n==="/demo")return I(Xt());if(t.method==="GET"&&n.startsWith("/demo/")){let c=n.slice(6);return $.some(d=>d.key===c)?I(Fe({gift:xn(c),url:i+"/demo/"+c,demo:!0})):I(me(),404)}if(t.method==="GET"&&n==="/new")return I(er());if(t.method==="GET"&&n==="/new-order"){let c=r.searchParams.get("package")||"plus";return I(Zt(["basic","plus","full"].includes(c)?c:"plus"))}if(t.method==="POST"&&n==="/api/gift")return await yn(t,e,i);let a=n.match(/^\/g\/([a-z0-9]{4,16})$/);if(a){let c=a[1],d=await Ke(e),g=d?await d.get("gift:"+c):null;if(!g)return I(me(),404);let f=JSON.parse(g);if(!await mn(c,t.headers.get("cookie"),o))return I(Oe({theme:f.template,toName:f.toName,slug:c}));let y=i+"/g/"+c;return I(Fe({gift:f,url:y,qr:await Ge(y,170)}))}let s=n.match(/^\/g\/([a-z0-9]{4,16})\/unlock$/);if(s&&t.method==="POST"){let c=s[1],d=await Ke(e),g=d?await d.get("gift:"+c):null;if(!g)return I(me(),404);let f=JSON.parse(g),v=new URLSearchParams(await t.text()),y=String(v.get("password")||"");if(await ir(y,f.pass.salt)!==f.pass.hash)return I(Oe({theme:f.template,toName:f.toName,slug:c,error:"\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0645\u0634 \u0635\u062D\u060C \u062C\u0631\u0628 \u062A\u0627\u0646\u064A."}),401);let E=await hn(c,o);return new Response(null,{status:303,headers:{location:"/g/"+c,"set-cookie":`${E.name}=${encodeURIComponent(E.value)}; Path=/g/${c}; Max-Age=604800; HttpOnly; Secure; SameSite=Lax`}})}let l=n.match(/^\/g\/([a-z0-9]{4,16})\/qr\.svg$/);if(l){let c=await Ge(i+"/g/"+l[1],240);return new Response(c,{headers:{"content-type":"image/svg+xml; charset=utf-8","cache-control":"public, max-age=3600"}})}return n==="/robots.txt"?new Response(`User-agent: *
Disallow: /g/
`,{headers:{"content-type":"text/plain; charset=utf-8"}}):n==="/healthz"?A({ok:!0,kind:e.GITHUB_TOKEN&&e.GIFTS_REPO?"github":e.GIFTS?"kv":e.HF_TOKEN?"hf":e.NETLIFY_BLOBS?"blobs":"none",gh:!!e.GITHUB_TOKEN,repo:!!e.GIFTS_REPO}):I(me(),404)}catch{return new Response("\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629 \u0645\u0624\u0642\u062A\u0629. \u062C\u0631\u0628 \u062A\u062D\u062F\u0651\u062B \u0627\u0644\u0635\u0641\u062D\u0629.",{status:500,headers:{"content-type":"text/plain; charset=utf-8"}})}}};export{so as default};
