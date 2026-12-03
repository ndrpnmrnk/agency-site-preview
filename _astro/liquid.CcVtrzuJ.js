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
  // Only where the drop changes the shape: elsewhere the plate's own edge is left alone (drawing it
  // again would thicken it and leave a line where the drawing stops).
  float inside = min(dA, dB);
  alpha *= 1.0 - smoothstep(0.6 * k, k, dT - max(inside, 0.0));
  // Inside a plate: only the 2 px band along its edge, which hides its 1 px outline at the join.
  if (inside < 0.0) alpha *= smoothstep(-2.5, -1.5, inside);
  if (alpha <= 0.0) discard;
  float a = max(dA, 0.0), b = max(dB, 0.0);
  float m = smoothstep(0.0, 1.0, a / (a + b + 0.001));
  vec3 ca = plate(u_texA0, u_texA1, u_mapA0, u_mapA1, u_mixA, u_rectA, p);
  vec3 cb = plate(u_texB0, u_texB1, u_mapB0, u_mapB1, u_mixB, u_rectB, p);
  vec3 col = mix(ca, cb, m);
  // A dimmed plate is see-through: the liquid next to it is as see-through, so it matches.
  alpha *= mix(u_op.x, u_op.y, m);
  gl_FragColor = vec4(col * alpha, alpha);
}`;function o(o,s={}){let c=s.paint??(e=>({base:e})),l=s.width??16,u=s.drop??20,d=s.k??24,f=s.margin??{top:40,bottom:40,side:12},p=[],m=e=>(p.push(e),e);if(navigator.connection?.saveData)return{links:p,add:m,ready:()=>{},update:()=>{},destroy:()=>{}};let h=null,g=null,_={},v=!1,y=!0,b=!1,x=!1,S=1,C=1,w=1,T=new Map,E=new Map,D=new Map,O=[],k=e=>{let t=getComputedStyle(e),n=e.offsetWidth||1,r=e.offsetHeight||1,i=D.get(e),a=[0,0,n,r];if(i){let[e,o]=i,s=t.backgroundSize.split(` `),c,l;if(s[0]===`cover`||s[0]===`contain`){let t=(s[0]===`cover`?Math.max:Math.min)(n/e,r/o);c=e*t,l=o*t}else{let t=(e,t)=>!e||e===`auto`?NaN:e.endsWith(`%`)?parseFloat(e)/100*t:parseFloat(e);c=t(s[0],n),l=t(s[1],r),isNaN(c)&&isNaN(l)?[c,l]=[e,o]:isNaN(l)?l=c*o/e:isNaN(c)&&(c=l*e/o)}let u=t.backgroundPosition.split(` `),d=(e,t)=>e?e.endsWith(`%`)?parseFloat(e)/100*t:parseFloat(e):t/2;a=[d(u[0],n-c),d(u[1],r-l),c,l]}let o=parseFloat(t.opacity);return{lw:n,rad:parseFloat(t.borderTopLeftRadius)||0,map:a,op:isNaN(o)?1:o}},A=()=>{let e=new Set;return p.forEach(t=>[t.a,t.b].forEach(t=>{let{base:n,over:r}=c(t);e.add(t),e.add(n),r&&e.add(r)})),[...e]},j=()=>{if(!h)return;S=Math.min(window.devicePixelRatio||1,2);let e=h.getBoundingClientRect();C=e.width,w=e.height,h.width=Math.max(1,Math.round(C*S)),h.height=Math.max(1,Math.round(w*S)),O=[],A().forEach(e=>T.set(e,k(e))),y=!0},M=(e,t)=>{let n=g;n.bindTexture(n.TEXTURE_2D,e),t instanceof Uint8Array?n.texImage2D(n.TEXTURE_2D,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,t):n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)},N=e=>{if(E.has(e))return;let t=getComputedStyle(e),n=t.backgroundColor.match(/[\d.]+/g)??[`0`,`0`,`0`],r=g.createTexture();M(r,new Uint8Array([+n[0],+n[1],+n[2],255])),E.set(e,r);let i=t.backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];if(!i)return;let a=new Image;a.decoding=`async`,a.onload=()=>{g&&(M(r,a),D.set(e,[a.naturalWidth,a.naturalHeight]),T.set(e,k(e)),y=!0)},a.src=i},P=()=>{if(h=document.createElement(`canvas`),h.setAttribute(`aria-hidden`,`true`),h.className=`liquid`,Object.assign(h.style,{position:`absolute`,left:`${-f.side}px`,top:`${-f.top}px`,width:`calc(100% + ${2*f.side}px)`,height:`calc(100% + ${f.top+f.bottom}px)`,zIndex:String(s.z??2),pointerEvents:`none`}),o.prepend(h),g=h.getContext(`webgl`,{premultipliedAlpha:!0,alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`,failIfMajorPerformanceCaveat:!0}),!g){h.remove(),h=null,v=!0;return}let e=g,t=(t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},n=e.createProgram();if(e.attachShader(n,t(e.VERTEX_SHADER,i)),e.attachShader(n,t(e.FRAGMENT_SHADER,a)),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS)){U(),v=!0;return}e.useProgram(n),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,0,1,1,0,1,1]),e.STATIC_DRAW);let r=e.getAttribLocation(n,`a_pos`);e.enableVertexAttribArray(r),e.vertexAttribPointer(r,2,e.FLOAT,!1,0,0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.clearColor(0,0,0,0),_=new Proxy({},{get:(t,r)=>r in t?t[r]:t[r]=e.getUniformLocation(n,r)}),[`u_texA0`,`u_texA1`,`u_texB0`,`u_texB1`].forEach((t,n)=>e.uniform1i(_[t],n)),e.viewport(0,0,1,1),A().forEach(e=>{let{base:t,over:n}=c(e);N(t),n&&N(n)}),V.observe(o),j()},F=(e,t)=>{let n=e.getBoundingClientRect(),r=T.get(e),i=r?n.width/r.lw:1,a=(r?.rad??0)*i;return{x:n.left-t.left,y:n.top-t.top,w:n.width,h:n.height,rad:Math.min(a,n.width/2,n.height/2)}},I=e=>{let t=e.style.opacity;return t===``?s.live?parseFloat(getComputedStyle(e).opacity)||0:T.get(e)?.op??1:parseFloat(t)},L=(e,t,n,r)=>{let i=g,{base:a,over:o}=c(t),s=E.get(a)??null;i.activeTexture(i.TEXTURE0+r),i.bindTexture(i.TEXTURE_2D,s),i.activeTexture(i.TEXTURE0+r+1),i.bindTexture(i.TEXTURE_2D,o&&E.get(o)||s);let l=n.w/(T.get(t)?.lw??n.w),u=e=>(T.get(e)?.map??[0,0,n.w,n.h]).map(e=>e*l);i.uniform4f(_[`u_rect${e}`],n.x,n.y,n.w,n.h),i.uniform1f(_[`u_rad${e}`],n.rad),i.uniform4fv(_[`u_map${e}0`],u(a)),i.uniform4fv(_[`u_map${e}1`],o?u(o):[0,0,1,1]),i.uniform1f(_[`u_mix${e}`],o?I(o):0)};function R(e,i){let a=g,o=t(e.p);if(o<=.001)return null;let s=F(e.a,i),c=F(e.b,i),p=c.x-(s.x+s.w),m=c.y-(s.y+s.h),v=p>=m,y=v?p:m;if(y<1)return null;let b,x,T,E=l;if(v){b=s.x+s.w,x=c.x;let n=Math.max(s.y+s.rad,c.y+c.rad)+E+d*.5,r=Math.min(s.y+s.h-s.rad,c.y+c.h-c.rad)-E-d*.5;if(e.free)T=c.y+c.h/2;else if(r<n)return null;else T=e.pos===void 0?e.cross===`b`?t(c.y+c.h/2,n,r):(n+r)/2:t(e.pos,n,r)}else{b=s.y+s.h,x=c.y;let n=Math.max(s.x,c.x),r=Math.min(s.x+s.w,c.x+c.w),i=Math.max(s.x+s.rad,c.x+c.rad)+E+d*.5,a=Math.min(s.x+s.w-s.rad,c.x+c.w-c.rad)-E-d*.5;if(e.free)T=c.x+c.w/2;else if(a<i)return null;else T=t(e.pos??n+(r-n)*(e.at??.5),i,a)}let D=Math.min(d,y*.45),O=Math.min(u,y*.5+4);E=Math.min(E,O*.95);let k=n(o/.85),A=E*r(.5,1,n((k-.55)/.45)),j=e.flip?x+O+D-(x-b+2*O+D)*k:b-O-D+(x-b+2*O+D)*k,M=e.flip?x+D+A:b-D-A,N=Math.max(O,A)+D+4,P=b-4,R=x+4,z=(v?P:T-N)+f.side,B=(v?T-N:P)+f.top,V=v?R-P:2*N,H=v?2*N:R-P;if(z+V<0||B+H<0||z>C||B>w)return null;a.uniform4f(_.u_region,z,B,V,H),L(`A`,e.a,s,0),L(`B`,e.b,c,2),a.uniform1f(_.u_horiz,+!!v),a.uniform4f(_.u_shape,M,j,T,O),a.uniform3f(_.u_soft,A,D,.9/S+.35),a.uniform2f(_.u_op,e.solid?1:I(e.a),e.solid?1:I(e.b)),a.drawArrays(a.TRIANGLES,0,6);let U=Math.max(0,Math.floor(z*S)-1),W=Math.min(h.height,Math.ceil((B+H)*S)+1),G=Math.min(h.width,Math.ceil((z+V)*S)+1),K=Math.max(0,Math.floor(B*S)-1);return[U,h.height-W,G-U,W-K]}function z(){let e=g;y=!1,e.viewport(0,0,h.width,h.height),e.enable(e.SCISSOR_TEST),O.forEach(([t,n,r,i])=>{r>0&&i>0&&(e.scissor(t,n,r,i),e.clear(e.COLOR_BUFFER_BIT))}),e.disable(e.SCISSOR_TEST),O.length||e.clear(e.COLOR_BUFFER_BIT),e.uniform2f(_.u_size,C,w),e.uniform2f(_.u_origin,f.side,f.top);let t=o.getBoundingClientRect();O=p.map(e=>R(e,t)).filter(e=>!!e),O.length||(O=[[0,0,0,0]])}let B=()=>{y&&g&&z()},V=new ResizeObserver(()=>j()),H=new IntersectionObserver(([t])=>{t.isIntersecting!==b&&(b=t.isIntersecting,b&&x&&!g&&!v&&P(),b&&g?(y=!0,e.ticker.add(B)):e.ticker.remove(B))},{rootMargin:`50% 0px`});function U(){H.disconnect(),V.disconnect(),e.ticker.remove(B),g?.getExtension(`WEBGL_lose_context`)?.loseContext(),g=null,h?.remove(),h=null}return{links:p,add:m,ready(){x=!0,H.observe(o)},update(){y=!0},destroy:U}}export{o as t};