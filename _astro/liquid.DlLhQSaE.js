import{t as e}from"./gsap.Dm7UF3sG.js";var t=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),n=e=>(e=t(e),e*e*(3-2*e)),r=(e,t,n)=>e+(t-e)*n,i=`
attribute vec2 a_pos;
uniform vec4 u_region; // x, y, w, h in CSS px of the canvas
uniform vec2 u_size;   // canvas size in CSS px
uniform vec2 u_origin; // host origin inside the canvas, CSS px
varying vec2 v_p;      // point in host coordinates, CSS px
void main() {
  vec2 c = u_region.xy + a_pos * u_region.zw;
  v_p = c - u_origin;
  vec2 clip = c / u_size * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`,a=`
precision highp float;
varying vec2 v_p;
uniform vec4 u_rectA; uniform float u_radA;
uniform vec4 u_rectB; uniform float u_radB;
uniform vec4 u_mapA0; uniform vec4 u_mapA1; uniform float u_mixA;
uniform vec4 u_mapB0; uniform vec4 u_mapB1; uniform float u_mixB;
uniform sampler2D u_texA0; uniform sampler2D u_texA1;
uniform sampler2D u_texB0; uniform sampler2D u_texB1;
uniform float u_horiz;
uniform vec4 u_shape; // neck start, head centre (along the link), cross position, head radius
uniform vec3 u_soft;  // neck radius, k, antialias width (CSS px)
uniform vec2 u_op;    // opacity of plate a and plate b (a plate that waits dimmed)

float box(vec2 p, vec4 r, float rad) {
  vec2 q = abs(p - (r.xy + r.zw * 0.5)) - (r.zw * 0.5 - rad);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad;
}
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
vec3 tex(sampler2D t, vec4 map, vec4 r, vec2 p) {
  vec2 q = clamp(p - r.xy, vec2(0.0), r.zw);
  return texture2D(t, clamp((q - map.xy) / map.zw, 0.0, 1.0)).rgb;
}
vec3 plate(sampler2D t0, sampler2D t1, vec4 m0, vec4 m1, float o, vec4 r, vec2 p) {
  vec3 c = tex(t0, m0, r, p);
  return o > 0.001 ? mix(c, tex(t1, m1, r, p), o) : c;
}
void main() {
  vec2 p = v_p;
  // s: along the link, t: across it
  vec2 st = u_horiz > 0.5 ? p : p.yx;
  float k = u_soft.y;
  float dA = box(p, u_rectA, u_radA);
  float dB = box(p, u_rectB, u_radB);
  float n0 = u_shape.x, sh = u_shape.y, c = u_shape.z, r = u_shape.w;
  float lo = min(n0, sh), hi = max(n0, sh);
  float neck = length(vec2(st.x - clamp(st.x, lo, hi), st.y - c)) - u_soft.x;
  float head = length(vec2(st.x - sh, st.y - c)) - r;
  float dT = smin(neck, head, k * 0.6);
  float d = smin(smin(dA, dT, k), dB, k);
  float alpha = clamp(0.5 - d / u_soft.z, 0.0, 1.0);
  // Inside a plate: only the thin band along its edge, and only where the liquid joins it.
  float inside = min(dA, dB);
  if (inside < 0.0) {
    alpha *= smoothstep(-2.5, -1.5, inside) * (1.0 - smoothstep(k * 0.25, k * 0.7, max(dT, 0.0)));
  }
  if (alpha <= 0.0) discard;
  float a = max(dA, 0.0), b = max(dB, 0.0);
  float m = smoothstep(0.0, 1.0, a / (a + b + 0.001));
  vec3 ca = plate(u_texA0, u_texA1, u_mapA0, u_mapA1, u_mixA, u_rectA, p);
  vec3 cb = plate(u_texB0, u_texB1, u_mapB0, u_mapB1, u_mixB, u_rectB, p);
  vec3 col = mix(ca, cb, m);
  // A dimmed plate is see-through: the liquid next to it is as see-through, so it matches.
  alpha *= mix(u_op.x, u_op.y, m);
  gl_FragColor = vec4(col * alpha, alpha);
}`;function o(o,s={}){let c=s.paint??(e=>({base:e})),l=s.width??16,u=s.drop??20,d=s.k??24,f=s.margin??{top:40,bottom:40,side:12},p=[],m=document.createElement(`canvas`);m.setAttribute(`aria-hidden`,`true`),m.className=`liquid`,Object.assign(m.style,{position:`absolute`,left:`${-f.side}px`,top:`${-f.top}px`,width:`calc(100% + ${2*f.side}px)`,height:`calc(100% + ${f.top+f.bottom}px)`,zIndex:String(s.z??2),pointerEvents:`none`}),o.prepend(m);let h=m.getContext(`webgl`,{premultipliedAlpha:!0,alpha:!0,antialias:!1}),g=()=>{};if(!h)return m.remove(),{canvas:m,links:p,add:e=>(p.push(e),e),ready:()=>Promise.resolve(),update:g,draw:g,destroy:g};let _=(e,t)=>{let n=h.createShader(e);return h.shaderSource(n,t),h.compileShader(n),n},v=h.createProgram();h.attachShader(v,_(h.VERTEX_SHADER,i)),h.attachShader(v,_(h.FRAGMENT_SHADER,a)),h.linkProgram(v),h.useProgram(v);let y=h.createBuffer();h.bindBuffer(h.ARRAY_BUFFER,y),h.bufferData(h.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,0,1,1,0,1,1]),h.STATIC_DRAW);let b=h.getAttribLocation(v,`a_pos`);h.enableVertexAttribArray(b),h.vertexAttribPointer(b,2,h.FLOAT,!1,0,0),h.enable(h.BLEND),h.blendFunc(h.ONE,h.ONE_MINUS_SRC_ALPHA);let x=new Proxy({},{get:(e,t)=>t in e?e[t]:e[t]=h.getUniformLocation(v,t)});[`u_texA0`,`u_texA1`,`u_texB0`,`u_texB1`].forEach((e,t)=>h.uniform1i(x[e],t));let S=new Map,C=(e,t)=>{h.bindTexture(h.TEXTURE_2D,e),t instanceof Uint8Array?h.texImage2D(h.TEXTURE_2D,0,h.RGBA,1,1,0,h.RGBA,h.UNSIGNED_BYTE,t):h.texImage2D(h.TEXTURE_2D,0,h.RGBA,h.RGBA,h.UNSIGNED_BYTE,t),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,h.LINEAR),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MAG_FILTER,h.LINEAR),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_S,h.CLAMP_TO_EDGE),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_T,h.CLAMP_TO_EDGE)},w=new Map,T=e=>{if(S.has(e))return Promise.resolve();let t=getComputedStyle(e),n=t.backgroundColor.match(/[\d.]+/g)??[`0`,`0`,`0`],r=h.createTexture();C(r,new Uint8Array([+n[0],+n[1],+n[2],255]));let i=t.backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1]??``;return S.set(e,{tex:r,url:i}),i?new Promise(t=>{let n=new Image;n.onload=()=>{C(r,n),w.set(e,[n.naturalWidth,n.naturalHeight]),t()},n.onerror=()=>t(),n.src=i}):Promise.resolve()},E=(e,t)=>{let n=e.getBoundingClientRect(),r=parseFloat(getComputedStyle(e).borderTopLeftRadius)||0,i=e.offsetWidth?n.width/e.offsetWidth:1;return{x:n.left-t.left,y:n.top-t.top,w:n.width,h:n.height,rad:Math.min(r*i,n.width/2,n.height/2)}},D=(e,t)=>{let n=w.get(e);if(!n)return[0,0,t.w||1,t.h||1];let r=getComputedStyle(e),i=e.offsetWidth?t.w/e.offsetWidth:1,a=e.offsetWidth,o=e.offsetHeight,[s,c]=n,l=r.backgroundSize.split(` `),u,d;if(l[0]===`cover`||l[0]===`contain`){let e=(l[0]===`cover`?Math.max:Math.min)(a/s,o/c);u=s*e,d=c*e}else{let e=(e,t)=>!e||e===`auto`?NaN:e.endsWith(`%`)?parseFloat(e)/100*t:parseFloat(e);u=e(l[0],a),d=e(l[1],o),isNaN(u)&&isNaN(d)?[u,d]=[s,c]:isNaN(d)?d=u*c/s:isNaN(u)&&(u=d*s/c)}let f=r.backgroundPosition.split(` `),p=(e,t)=>e?e.endsWith(`%`)?parseFloat(e)/100*t:parseFloat(e):t/2;return[p(f[0],a-u)*i,p(f[1],o-d)*i,u*i,d*i]},O=1,k=1,A=1,j=()=>{O=Math.min(window.devicePixelRatio||1,2);let e=m.getBoundingClientRect();k=e.width,A=e.height,m.width=Math.max(1,Math.round(k*O)),m.height=Math.max(1,Math.round(A*O)),P=!0},M=(e,t,n,r)=>{let{base:i,over:a}=c(t),o=S.get(i),s=a?S.get(a):void 0;h.activeTexture(h.TEXTURE0+r),h.bindTexture(h.TEXTURE_2D,o?.tex??null),h.activeTexture(h.TEXTURE0+r+1),h.bindTexture(h.TEXTURE_2D,(s??o)?.tex??null),h.uniform4f(x[`u_rect${e}`],n.x,n.y,n.w,n.h),h.uniform1f(x[`u_rad${e}`],n.rad),h.uniform4fv(x[`u_map${e}0`],D(i,n)),h.uniform4fv(x[`u_map${e}1`],a?D(a,n):[0,0,1,1]),h.uniform1f(x[`u_mix${e}`],a&&parseFloat(getComputedStyle(a).opacity)||0)};function N(e,i){let a=t(e.p);if(a<=.001)return;let o=E(e.a,i),s=E(e.b,i),c=s.x-(o.x+o.w),p=s.y-(o.y+o.h),m=c>=p,g=m?c:p;if(g<1)return;let _,v,y,b=l;if(m){_=o.x+o.w,v=s.x;let n=Math.max(o.y+o.rad,s.y+s.rad)+b+d*.5,r=Math.min(o.y+o.h-o.rad,s.y+s.h-s.rad)-b-d*.5;if(r<n)return;y=e.cross===`b`?t(s.y+s.h/2,n,r):(n+r)/2}else{_=o.y+o.h,v=s.y;let n=Math.max(o.x,s.x),r=Math.min(o.x+o.w,s.x+s.w),i=Math.max(o.x+o.rad,s.x+s.rad)+b+d*.5,a=Math.min(o.x+o.w-o.rad,s.x+s.w-s.rad)-b-d*.5;if(a<i)return;y=t(n+(r-n)*(e.at??.5),i,a)}let S=Math.min(d,g*.45),C=Math.min(u,g*.5+4);b=Math.min(b,C*.95);let w=n(a/.85),T=_-C-S+(v-_+2*C+S)*w,D=b*r(.5,1,n((w-.55)/.45)),k=_-S-D,A=Math.max(C,D)+S+4,j=_-4,N=v+4,P=m?j:y-A,F=m?y-A:j,I=m?N-j:2*A,L=m?2*A:N-j;h.uniform4f(x.u_region,P+f.side,F+f.top,I,L),M(`A`,e.a,o,0),M(`B`,e.b,s,2),h.uniform1f(x.u_horiz,+!!m),h.uniform4f(x.u_shape,k,T,y,C),h.uniform3f(x.u_soft,D,S,.9/O+.35);let R=e=>{let t=parseFloat(getComputedStyle(e).opacity);return isNaN(t)?1:t};h.uniform2f(x.u_op,R(e.a),R(e.b)),h.drawArrays(h.TRIANGLES,0,6)}let P=!0,F=!1;function I(){let e=m.getBoundingClientRect();(Math.abs(e.width-k)>.5||Math.abs(e.height-A)>.5)&&j(),h.viewport(0,0,m.width,m.height),h.clearColor(0,0,0,0),h.clear(h.COLOR_BUFFER_BIT),h.uniform2f(x.u_size,k,A),h.uniform2f(x.u_origin,f.side,f.top);let t=o.getBoundingClientRect();p.forEach(e=>N(e,t)),P=!1}let L=()=>{(P||p.some(e=>e.p>.001))&&I()},R=new IntersectionObserver(([t])=>{let n=t.isIntersecting;n!==F&&(F=n,n?(P=!0,e.ticker.add(L)):e.ticker.remove(L))});return R.observe(m),{canvas:m,links:p,add(e){return p.push(e),e},ready(){let e=new Set;return p.forEach(t=>[t.a,t.b].forEach(t=>{let{base:n,over:r}=c(t);e.add(n),r&&e.add(r)})),j(),Promise.all([...e].map(T)).then(()=>{P=!0})},update(){P=!0},draw:I,destroy(){R.disconnect(),e.ticker.remove(L),m.remove(),h.getExtension(`WEBGL_lose_context`)?.loseContext()}}}export{o as t};