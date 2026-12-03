import{t as e}from"./gsap.Dm7UF3sG.js";var t=Object.defineProperty,n=((e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r})({hoverDrops:()=>s}),r=4,i=32,a=`
attribute vec2 a_pos;
uniform vec4 u_region;
uniform vec2 u_size;
varying vec2 v_p;
void main() {
  vec2 c = u_region.xy + a_pos * u_region.zw;
  v_p = c - vec2(${i}.0);
  vec2 clip = c / u_size * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`,o=`
precision highp float;
varying vec2 v_p;
uniform int u_n;
uniform vec3 u_drop; // centre x, y, radius
uniform vec2 u_k;    // join softness, antialias width
${[0,1,2,3].map(e=>`uniform vec4 u_r${e}; uniform float u_rad${e}; uniform vec4 u_m${e}; uniform vec4 u_mo${e}; uniform float u_o${e}; uniform sampler2D u_t${e}; uniform sampler2D u_to${e};`).join(`
`)}
float box(vec2 p, vec4 r, float rad) {
  vec2 q = abs(p - (r.xy + r.zw * 0.5)) - (r.zw * 0.5 - rad);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad;
}
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
vec3 tex(sampler2D t, vec4 m, vec4 r, vec2 p) {
  vec2 q = clamp(p - r.xy, vec2(0.0), r.zw);
  return texture2D(t, clamp((q - m.xy) / m.zw, 0.0, 1.0)).rgb;
}
void main() {
  vec2 p = v_p;
  float k = u_k.x;
  ${[0,1,2,3].map(e=>`float d${e} = ${e} < u_n ? box(p, u_r${e}, u_rad${e}) : 1e5;`).join(`
  `)}
  float inside = min(min(d0, d1), min(d2, d3));
  float dD = length(p - u_drop.xy) - u_drop.z;
  float d = dD;
  d = smin(d, d0, k); d = smin(d, d1, k); d = smin(d, d2, k); d = smin(d, d3, k);
  float alpha = clamp(0.5 - d / u_k.y, 0.0, 1.0);
  // Only where the drop changes the shape; a plate's own edge elsewhere is left alone.
  // Round 27: a hard (antialiased) cut, not a soft band, so a thin neck never looks blurred.
  alpha *= 1.0 - smoothstep(k - 1.0, k, dD - max(inside, 0.0));
  // Inside a plate: only the 2 px band along its edge (hides the 1 px outline at the join).
  if (inside < 0.0) alpha *= smoothstep(-2.5, -1.5, inside);
  if (alpha <= 0.0) discard;
  vec3 col = vec3(0.0);
  float wsum = 0.0;
  ${[0,1,2,3].map(e=>`if (${e} < u_n) { float w = 1.0 / pow(max(d${e}, 0.0) + 2.0, 3.0); col += w * mix(tex(u_t${e}, u_m${e}, u_r${e}, p), tex(u_to${e}, u_mo${e}, u_r${e}, p), u_o${e}); wsum += w; }`).join(`
  `)}
  col /= max(wsum, 1e-6);
  gl_FragColor = vec4(col * alpha, alpha);
}`;function s(t,n,s={}){if(!n.length||!matchMedia(`(hover: hover) and (pointer: fine)`).matches||matchMedia(`(prefers-reduced-motion: reduce)`).matches||navigator.connection?.saveData)return;let c=s.paint??(e=>({base:e})),l=s.radius??17,u=l+22,d=s=>{let d=document.createElement(`canvas`);d.setAttribute(`aria-hidden`,`true`),Object.assign(d.style,{position:`absolute`,left:`-32px`,top:`-32px`,width:`calc(100% + 64px)`,height:`calc(100% + 64px)`,zIndex:`2`,pointerEvents:`none`}),getComputedStyle(t).position===`static`&&(t.style.position=`relative`),t.prepend(d);let f=d.getContext(`webgl`,{premultipliedAlpha:!0,alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`,failIfMajorPerformanceCaveat:!0});if(!f){d.remove();return}let p=(e,t)=>{let n=f.createShader(e);return f.shaderSource(n,t),f.compileShader(n),n},m=f.createProgram();if(f.attachShader(m,p(f.VERTEX_SHADER,a)),f.attachShader(m,p(f.FRAGMENT_SHADER,o)),f.linkProgram(m),!f.getProgramParameter(m,f.LINK_STATUS)){d.remove();return}f.useProgram(m),f.bindBuffer(f.ARRAY_BUFFER,f.createBuffer()),f.bufferData(f.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,0,1,1,0,1,1]),f.STATIC_DRAW);let h=f.getAttribLocation(m,`a_pos`);f.enableVertexAttribArray(h),f.vertexAttribPointer(h,2,f.FLOAT,!1,0,0),f.enable(f.BLEND),f.blendFunc(f.ONE,f.ONE_MINUS_SRC_ALPHA),f.clearColor(0,0,0,0);let g={},_=e=>e in g?g[e]:g[e]=f.getUniformLocation(m,e);for(let e=0;e<r;e++)f.uniform1i(_(`u_t${e}`),e*2),f.uniform1i(_(`u_to${e}`),e*2+1);let v=new Map,y=(e,t)=>{f.bindTexture(f.TEXTURE_2D,e),t instanceof Uint8Array?f.texImage2D(f.TEXTURE_2D,0,f.RGBA,1,1,0,f.RGBA,f.UNSIGNED_BYTE,t):f.texImage2D(f.TEXTURE_2D,0,f.RGBA,f.RGBA,f.UNSIGNED_BYTE,t),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE)},b=e=>{let t=v.get(e);if(t)return t;let n=getComputedStyle(e),r=n.backgroundColor.match(/[\d.]+/g)??[`0`,`0`,`0`],i={tex:f.createTexture()};y(i.tex,new Uint8Array([+r[0],+r[1],+r[2],255])),v.set(e,i);let a=n.backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];if(a){let e=new Image;e.decoding=`async`,e.onload=()=>{y(i.tex,e),i.size=[e.naturalWidth,e.naturalHeight],C=!0,L()},e.src=a}return i},x=(e,t)=>{let n=e.offsetWidth||1,r=e.offsetHeight||1;if(!t)return[0,0,n,r];let i=getComputedStyle(e),[a,o]=t,s=i.backgroundSize.split(` `)[0],c=s===`contain`?Math.min(n/a,r/o):Math.max(n/a,r/o),l=s===`cover`||s===`contain`?a*c:n,u=s===`cover`||s===`contain`?o*c:r,d=i.backgroundPosition.split(` `),f=(e,t)=>e?e.endsWith(`%`)?parseFloat(e)/100*t:parseFloat(e):t/2;return[f(d[0],n-l),f(d[1],r-u),l,u]},S=[],C=!0,w=1,T=1,E=1,D=()=>{C=!1,E=Math.min(window.devicePixelRatio||1,2);let e=t.getBoundingClientRect();w=e.width+64,T=e.height+64;let r=Math.max(1,Math.round(w*E)),i=Math.max(1,Math.round(T*E));(d.width!==r||d.height!==i)&&(d.width=r,d.height=i,j=null);let a=n=>{let r=0,i=0,a=n;for(;a&&a!==t;)r+=a.offsetLeft,i+=a.offsetTop,a=a.offsetParent;if(a!==t){let t=n.getBoundingClientRect();return{left:t.left-e.left,top:t.top-e.top,width:t.width,height:t.height}}return{left:r,top:i,width:n.offsetWidth,height:n.offsetHeight}};S=n.map(e=>{let t=a(e),{base:n,over:r}=c(e),i=b(n),o=r?b(r):null,s=parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;return{el:e,base:n,over:r,x:t.left,y:t.top,w:t.width,h:t.height,rad:Math.min(s,t.width/2,t.height/2),map:x(n,i.size),mapO:r&&o?x(r,o.size):[0,0,1,1],tex:i.tex,texO:o?.tex??i.tex}})},O=(e,t,n)=>{let r=Math.abs(t-(e.x+e.w/2))-(e.w/2-e.rad),i=Math.abs(n-(e.y+e.h/2))-(e.h/2-e.rad);return Math.hypot(Math.max(r,0),Math.max(i,0))+Math.min(Math.max(r,i),0)-e.rad},k={x:0,y:0,tx:0,ty:0,s:0,want:0,r:l,tr:l},A=!1,j=null,M=!1,N=()=>{if(f.viewport(0,0,d.width,d.height),j?(f.enable(f.SCISSOR_TEST),f.scissor(...j),f.clear(f.COLOR_BUFFER_BIT),f.disable(f.SCISSOR_TEST)):f.clear(f.COLOR_BUFFER_BIT),j=null,k.s<.03)return;let e=S.map(e=>({pl:e,d:O(e,k.x,k.y)})).filter(e=>e.d<l*2+26).sort((e,t)=>e.d-t.d).slice(0,r),t=k.r*k.s,n=k.x,a=k.y,o=e[0];if(o&&o.d>t*.6&&k.s<1){let e=.5,r=O(o.pl,n+e,a)-O(o.pl,n-e,a),i=O(o.pl,n,a+e)-O(o.pl,n,a-e),s=Math.hypot(r,i)||1,c=(o.d-t*.6)*(1-k.s);n-=r/s*c,a-=i/s*c}let s=e.filter(e=>O(e.pl,n,a)<t+26);if(!s.length)return;f.uniform2f(_(`u_size`),w,T);let c=t+13+4,u=n-c+i,p=a-c+i;f.uniform4f(_(`u_region`),u,p,2*c,2*c),f.uniform1i(_(`u_n`),s.length),f.uniform3f(_(`u_drop`),n,a,t),f.uniform2f(_(`u_k`),13*(.35+.65*k.s),.9/E+.35),s.forEach(({pl:e},t)=>{f.uniform4f(_(`u_r${t}`),e.x,e.y,e.w,e.h),f.uniform1f(_(`u_rad${t}`),e.rad),f.uniform4fv(_(`u_m${t}`),e.map),f.uniform4fv(_(`u_mo${t}`),e.mapO),f.uniform1f(_(`u_o${t}`),e.over&&parseFloat(getComputedStyle(e.over).opacity)||0),f.activeTexture(f.TEXTURE0+t*2),f.bindTexture(f.TEXTURE_2D,e.tex),f.activeTexture(f.TEXTURE0+t*2+1),f.bindTexture(f.TEXTURE_2D,e.texO)}),f.drawArrays(f.TRIANGLES,0,6);let m=Math.max(0,Math.floor(u*E)-1),h=Math.min(d.width,Math.ceil((u+2*c)*E)+1),g=Math.max(0,Math.floor(p*E)-1),v=Math.min(d.height,Math.ceil((p+2*c)*E)+1);j=[m,d.height-v,h-m,v-g]},P=(e,t)=>{C&&D();let n=1-Math.exp(-t/55);k.x+=(k.tx-k.x)*n,k.y+=(k.ty-k.y)*n,k.tr=z(k.x,k.y),k.r+=(k.tr-k.r)*(1-Math.exp(-t/70));let r=1-Math.exp(-t/(k.want>k.s?60:75));k.s+=(k.want-k.s)*r,Math.abs(k.want-k.s)<.006&&(k.s=k.want),N();let i=Math.abs(k.tx-k.x)<.2&&Math.abs(k.ty-k.y)<.2&&Math.abs(k.tr-k.r)<.2;(!(k.s>0||k.want>0)||i&&k.s===k.want&&!I())&&R()},F=0,I=()=>performance.now()<F,L=()=>{M||(M=!0,e.ticker.add(P))},R=()=>{M=!1,e.ticker.remove(P)},z=(e,t)=>{let n=S.map(n=>O(n,e,t)).sort((e,t)=>e-t),i=l;for(let e=1;e<Math.min(n.length,r);e++){let t=1-B(n[e],l+8,l+24);i=Math.max(i,l+(Math.min(l*1.9,Math.max(l,n[e]+1.5))-l)*t)}return i},B=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},V=-1e5,H=-1e5,U=(e,n)=>{C&&D();let r=t.getBoundingClientRect(),i=e-r.left,a=n-r.top,o=1/0,s=1/0,c=null;for(let e of S){let t=O(e,i,a);t<o?(s=o,o=t,c=e):t<s&&(s=t)}k.want=(1-B(o,u-14,u))*B(o,-l*1.1,-l*.5);let d=i,f=a,p=l*.45,m=B(s-o,14,34);if(c&&o>p&&m>0){let e=.5,t=O(c,i+e,a)-O(c,i-e,a),n=O(c,i,a+e)-O(c,i,a-e),r=Math.hypot(t,n)||1;d=i-t/r*(o-p)*m,f=a-n/r*(o-p)*m}k.tx=d,k.ty=f,(!A||k.s<.05)&&(k.x=d,k.y=f,k.r=k.tr=z(d,f),A=!0),L()},W=()=>{k.want&&(k.want=0,L())},G=()=>{let e=t.getBoundingClientRect();V>e.left-i&&V<e.right+i&&H>e.top-i&&H<e.bottom+i?U(V,H):W()};document.addEventListener(`pointermove`,e=>{V=e.clientX,H=e.clientY,G()},{passive:!0}),addEventListener(`scroll`,()=>{V>-1e4&&G()},{passive:!0}),document.addEventListener(`pointerleave`,()=>{V=H=-1e5,W()}),n.forEach(e=>{let t=()=>{F=performance.now()+500,L()};e.addEventListener(`pointerenter`,t),e.addEventListener(`pointerleave`,t)}),new ResizeObserver(()=>C=!0).observe(t),V=s.clientX,H=s.clientY,G()};t.addEventListener(`pointerenter`,e=>d(e),{once:!0})}export{n,s as t};