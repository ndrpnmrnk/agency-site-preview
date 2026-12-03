import{t as e}from"./gsap.Dm7UF3sG.js";var t=4,n=32,r=`
attribute vec2 a_pos;
uniform vec4 u_region;
uniform vec2 u_size;
varying vec2 v_p;
void main() {
  vec2 c = u_region.xy + a_pos * u_region.zw;
  v_p = c - vec2(${n}.0);
  vec2 clip = c / u_size * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`,i=`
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
  alpha *= 1.0 - smoothstep(0.6 * k, k, dD - max(inside, 0.0));
  // Inside a plate: only the 2 px band along its edge (hides the 1 px outline at the join).
  if (inside < 0.0) alpha *= smoothstep(-2.5, -1.5, inside);
  if (alpha <= 0.0) discard;
  vec3 col = vec3(0.0);
  float wsum = 0.0;
  ${[0,1,2,3].map(e=>`if (${e} < u_n) { float w = 1.0 / pow(max(d${e}, 0.0) + 2.0, 3.0); col += w * mix(tex(u_t${e}, u_m${e}, u_r${e}, p), tex(u_to${e}, u_mo${e}, u_r${e}, p), u_o${e}); wsum += w; }`).join(`
  `)}
  col /= max(wsum, 1e-6);
  gl_FragColor = vec4(col * alpha, alpha);
}`;function a(a,o,s={}){if(!o.length||!matchMedia(`(hover: hover) and (pointer: fine)`).matches||matchMedia(`(prefers-reduced-motion: reduce)`).matches||navigator.connection?.saveData)return;let c=s.paint??(e=>({base:e})),l=s.radius??17,u=l+22;a.addEventListener(`pointerenter`,()=>{let s=document.createElement(`canvas`);s.setAttribute(`aria-hidden`,`true`),Object.assign(s.style,{position:`absolute`,left:`-32px`,top:`-32px`,width:`calc(100% + 64px)`,height:`calc(100% + 64px)`,zIndex:`2`,pointerEvents:`none`}),getComputedStyle(a).position===`static`&&(a.style.position=`relative`),a.prepend(s);let d=s.getContext(`webgl`,{premultipliedAlpha:!0,alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`,failIfMajorPerformanceCaveat:!0});if(!d){s.remove();return}let f=(e,t)=>{let n=d.createShader(e);return d.shaderSource(n,t),d.compileShader(n),n},p=d.createProgram();if(d.attachShader(p,f(d.VERTEX_SHADER,r)),d.attachShader(p,f(d.FRAGMENT_SHADER,i)),d.linkProgram(p),!d.getProgramParameter(p,d.LINK_STATUS)){s.remove();return}d.useProgram(p),d.bindBuffer(d.ARRAY_BUFFER,d.createBuffer()),d.bufferData(d.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,0,1,1,0,1,1]),d.STATIC_DRAW);let m=d.getAttribLocation(p,`a_pos`);d.enableVertexAttribArray(m),d.vertexAttribPointer(m,2,d.FLOAT,!1,0,0),d.enable(d.BLEND),d.blendFunc(d.ONE,d.ONE_MINUS_SRC_ALPHA),d.clearColor(0,0,0,0);let h={},g=e=>e in h?h[e]:h[e]=d.getUniformLocation(p,e);for(let e=0;e<t;e++)d.uniform1i(g(`u_t${e}`),e*2),d.uniform1i(g(`u_to${e}`),e*2+1);let _=new Map,v=(e,t)=>{d.bindTexture(d.TEXTURE_2D,e),t instanceof Uint8Array?d.texImage2D(d.TEXTURE_2D,0,d.RGBA,1,1,0,d.RGBA,d.UNSIGNED_BYTE,t):d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,t),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE)},y=e=>{let t=_.get(e);if(t)return t;let n=getComputedStyle(e),r=n.backgroundColor.match(/[\d.]+/g)??[`0`,`0`,`0`],i={tex:d.createTexture()};v(i.tex,new Uint8Array([+r[0],+r[1],+r[2],255])),_.set(e,i);let a=n.backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];if(a){let e=new Image;e.decoding=`async`,e.onload=()=>{v(i.tex,e),i.size=[e.naturalWidth,e.naturalHeight],S=!0,I()},e.src=a}return i},b=(e,t)=>{let n=e.offsetWidth||1,r=e.offsetHeight||1;if(!t)return[0,0,n,r];let i=getComputedStyle(e),[a,o]=t,s=i.backgroundSize.split(` `)[0],c=s===`contain`?Math.min(n/a,r/o):Math.max(n/a,r/o),l=s===`cover`||s===`contain`?a*c:n,u=s===`cover`||s===`contain`?o*c:r,d=i.backgroundPosition.split(` `),f=(e,t)=>e?e.endsWith(`%`)?parseFloat(e)/100*t:parseFloat(e):t/2;return[f(d[0],n-l),f(d[1],r-u),l,u]},x=[],S=!0,C=1,w=1,T=1,E=()=>{S=!1,T=Math.min(window.devicePixelRatio||1,2);let e=a.getBoundingClientRect();C=e.width+64,w=e.height+64;let t=Math.max(1,Math.round(C*T)),n=Math.max(1,Math.round(w*T));(s.width!==t||s.height!==n)&&(s.width=t,s.height=n,A=null);let r=t=>{let n=0,r=0,i=t;for(;i&&i!==a;)n+=i.offsetLeft,r+=i.offsetTop,i=i.offsetParent;if(i!==a){let n=t.getBoundingClientRect();return{left:n.left-e.left,top:n.top-e.top,width:n.width,height:n.height}}return{left:n,top:r,width:t.offsetWidth,height:t.offsetHeight}};x=o.map(e=>{let t=r(e),{base:n,over:i}=c(e),a=y(n),o=i?y(i):null,s=parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;return{el:e,base:n,over:i,x:t.left,y:t.top,w:t.width,h:t.height,rad:Math.min(s,t.width/2,t.height/2),map:b(n,a.size),mapO:i&&o?b(i,o.size):[0,0,1,1],tex:a.tex,texO:o?.tex??a.tex}})},D=(e,t,n)=>{let r=Math.abs(t-(e.x+e.w/2))-(e.w/2-e.rad),i=Math.abs(n-(e.y+e.h/2))-(e.h/2-e.rad);return Math.hypot(Math.max(r,0),Math.max(i,0))+Math.min(Math.max(r,i),0)-e.rad},O={x:0,y:0,tx:0,ty:0,s:0,want:0},k=!1,A=null,j=!1,M=()=>{if(d.viewport(0,0,s.width,s.height),A?(d.enable(d.SCISSOR_TEST),d.scissor(...A),d.clear(d.COLOR_BUFFER_BIT),d.disable(d.SCISSOR_TEST)):d.clear(d.COLOR_BUFFER_BIT),A=null,O.s<.03)return;let e=x.map(e=>({pl:e,d:D(e,O.x,O.y)})).filter(e=>e.d<l*2+13).sort((e,t)=>e.d-t.d).slice(0,t),r=e.filter(e=>e.d<l+16),i=(r.length>1?Math.min(l*1.9,Math.max(l,r[r.length-1].d+1.5)):l)*O.s,a=e.filter(e=>e.d<i+13+2);if(!a.length)return;d.uniform2f(g(`u_size`),C,w);let o=i+13+4,c=O.x-o+n,u=O.y-o+n;d.uniform4f(g(`u_region`),c,u,2*o,2*o),d.uniform1i(g(`u_n`),a.length),d.uniform3f(g(`u_drop`),O.x,O.y,i),d.uniform2f(g(`u_k`),13*Math.min(1,O.s*1.4),.9/T+.35),a.forEach(({pl:e},t)=>{d.uniform4f(g(`u_r${t}`),e.x,e.y,e.w,e.h),d.uniform1f(g(`u_rad${t}`),e.rad),d.uniform4fv(g(`u_m${t}`),e.map),d.uniform4fv(g(`u_mo${t}`),e.mapO),d.uniform1f(g(`u_o${t}`),e.over&&parseFloat(getComputedStyle(e.over).opacity)||0),d.activeTexture(d.TEXTURE0+t*2),d.bindTexture(d.TEXTURE_2D,e.tex),d.activeTexture(d.TEXTURE0+t*2+1),d.bindTexture(d.TEXTURE_2D,e.texO)}),d.drawArrays(d.TRIANGLES,0,6);let f=Math.max(0,Math.floor(c*T)-1),p=Math.min(s.width,Math.ceil((c+2*o)*T)+1),m=Math.max(0,Math.floor(u*T)-1),h=Math.min(s.height,Math.ceil((u+2*o)*T)+1);A=[f,s.height-h,p-f,h-m]},N=(e,t)=>{S&&E();let n=1-Math.exp(-t/55);O.x+=(O.tx-O.x)*n,O.y+=(O.ty-O.y)*n;let r=O.want>O.s?1-Math.exp(-t/60):1-Math.exp(-t/40);O.s+=(O.want-O.s)*r,Math.abs(O.want-O.s)<.01&&(O.s=O.want),M();let i=Math.abs(O.tx-O.x)<.2&&Math.abs(O.ty-O.y)<.2;(!(O.s>0||O.want>0)||i&&O.s===O.want&&!F())&&L()},P=0,F=()=>performance.now()<P,I=()=>{j||(j=!0,e.ticker.add(N))},L=()=>{j=!1,e.ticker.remove(N)},R=e=>{S&&E();let t=a.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top,i=1/0,o=1/0,s=null;for(let e of x){let t=D(e,n,r);t<i?(o=i,i=t,s=e):t<o&&(o=t)}O.want=+(i<u&&i>-l*.9);let c=n,d=r,f=l*.45;if(s&&i>f&&o>i+24){let e=.5,t=D(s,n+e,r)-D(s,n-e,r),a=D(s,n,r+e)-D(s,n,r-e),o=Math.hypot(t,a)||1;c=n-t/o*(i-f),d=r-a/o*(i-f)}O.tx=c,O.ty=d,(!k||O.s<.05)&&(O.x=c,O.y=d,k=!0),I()};document.addEventListener(`pointermove`,e=>{let t=a.getBoundingClientRect();e.clientX>t.left-n&&e.clientX<t.right+n&&e.clientY>t.top-n&&e.clientY<t.bottom+n?R(e):O.want&&(O.want=0,I())},{passive:!0}),document.addEventListener(`pointerleave`,()=>{O.want=0,I()}),o.forEach(e=>{let t=()=>{P=performance.now()+500,I()};e.addEventListener(`pointerenter`,t),e.addEventListener(`pointerleave`,t)}),new ResizeObserver(()=>S=!0).observe(a)},{once:!0})}export{a as t};