import{t as e}from"./gsap.Dm7UF3sG.js";import{c as t,l as n,s as r}from"./Base.astro_astro_type_script_index_1_lang.BiZ3YeIm.js";var i=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
uniform vec2 uTexel;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
void main() {
  vUv = aPos * 0.5 + 0.5;
  vL = vUv - vec2(uTexel.x, 0.0);
  vR = vUv + vec2(uTexel.x, 0.0);
  vT = vUv + vec2(0.0, uTexel.y);
  vB = vUv - vec2(0.0, uTexel.y);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,a=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
`,o=`${a}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uVelTexel;
uniform float uDt;
uniform float uDissipation;
void main() {
  vec2 coord = vUv - uDt * texture(uVelocity, vUv).xy * uVelTexel;
  outColor = uDissipation * texture(uSource, coord);
}`,s=`${a}
uniform sampler2D uTarget;
uniform float uAspect;
uniform vec3 uColor;
uniform vec2 uPoint;
uniform float uRadius;
void main() {
  vec2 p = vUv - uPoint;
  p.x *= uAspect;
  vec3 splat = exp(-dot(p, p) / uRadius) * uColor;
  outColor = vec4(texture(uTarget, vUv).xyz + splat, 1.0);
}`,c=`${a}
uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).x;
  float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y;
  float B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) L = -C.x;
  if (vR.x > 1.0) R = -C.x;
  if (vT.y > 1.0) T = -C.y;
  if (vB.y < 0.0) B = -C.y;
  outColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,l=`${a}
uniform sampler2D uTexture;
uniform float uValue;
void main() {
  outColor = uValue * texture(uTexture, vUv);
}`,u=`${a}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  float div = texture(uDivergence, vUv).x;
  outColor = vec4((L + R + B + T - div) * 0.25, 0.0, 0.0, 1.0);
}`,d=`${a}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  vec2 vel = texture(uVelocity, vUv).xy - vec2(R - L, T - B);
  outColor = vec4(vel, 0.0, 1.0);
}`,f=`${a}
uniform sampler2D uDye;
uniform sampler2D uLayer;
uniform float uReveal;
uniform float uSoft;
uniform float uEdgeWidth;
void main() {
  float d = texture(uDye, vUv).r * uReveal;
  float reveal = smoothstep(uSoft, uSoft + uEdgeWidth, d);
  vec4 layer = texture(uLayer, vUv);
  float a = layer.a * (1.0 - reveal);
  outColor = vec4(layer.rgb * a, a);
}`,p=class extends Error{},m=class{canvas;cfg;gl;quad;p;velocity;dye;pressure;divergence;layer;owned=[];queue=[];constructor(e,t){this.canvas=e,this.cfg=t;let n=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:`high-performance`});if(!n)throw new p(`WebGL2 unavailable`);if(!n.getExtension(`EXT_color_buffer_float`))throw new p(`Float render targets unavailable`);this.gl=n;let r=this.compile(n.VERTEX_SHADER,i),a=e=>this.link(r,this.compile(n.FRAGMENT_SHADER,e));this.p={advect:a(o),splat:a(s),divergence:a(c),scale:a(l),pressure:a(u),gradient:a(d),display:a(f)};let m=n.createVertexArray(),h=n.createBuffer();if(!m||!h)throw new p(`Buffer allocation failed`);n.bindVertexArray(m),n.bindBuffer(n.ARRAY_BUFFER,h),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),this.quad=m;let g=n.createTexture();if(!g)throw new p(`Texture allocation failed`);this.layer=g,this.resize()}resize(){let e=this.gl;for(let t of this.owned)e.deleteTexture(t.tex),e.deleteFramebuffer(t.fbo);this.owned=[];let t=this.gridSize(this.cfg.simResolution),n=this.gridSize(this.cfg.dyeResolution);this.velocity=this.double(t.w,t.h,e.RG16F,e.RG),this.dye=this.double(n.w,n.h,e.R16F,e.RED),this.pressure=this.double(t.w,t.h,e.R16F,e.RED),this.divergence=this.target(t.w,t.h,e.R16F,e.RED)}setLayer(e){let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.layer),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,e),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}splat(e,t,n,r,i=1){this.queue.length<32&&this.queue.push({x:e,y:t,dx:n,dy:r,amount:i})}step(e,t=this.cfg.dyeDissipation){let n=this.gl,r=this.cfg,i=e*60;n.disable(n.BLEND),n.bindVertexArray(this.quad);for(let e of this.queue.splice(0)){let t=r.splatForce*e.amount;this.applySplat(this.velocity,e.x,e.y,[e.dx*t,e.dy*t,0]),this.applySplat(this.dye,e.x,e.y,[e.amount,0,0])}let a=[1/this.velocity.read.w,1/this.velocity.read.h];this.advect(this.velocity,i,r.velocityDissipation**i),this.advect(this.dye,i,t**i),this.bindPass(this.p.divergence,this.divergence,a),this.bindTex(this.p.divergence,`uVelocity`,this.velocity.read.tex,0),this.draw(this.divergence),this.bindPass(this.p.scale,this.pressure.write,a),this.bindTex(this.p.scale,`uTexture`,this.pressure.read.tex,0),n.uniform1f(this.p.scale.u.uValue??null,r.pressureDissipation),this.draw(this.pressure.write),this.pressure.swap(),this.bindPass(this.p.pressure,this.pressure.write,a),this.bindTex(this.p.pressure,`uDivergence`,this.divergence.tex,1);for(let e=0;e<r.pressureIterations;e++)this.bindPass(this.p.pressure,this.pressure.write,a),this.bindTex(this.p.pressure,`uPressure`,this.pressure.read.tex,0),this.bindTex(this.p.pressure,`uDivergence`,this.divergence.tex,1),this.draw(this.pressure.write),this.pressure.swap();this.bindPass(this.p.gradient,this.velocity.write,a),this.bindTex(this.p.gradient,`uPressure`,this.pressure.read.tex,0),this.bindTex(this.p.gradient,`uVelocity`,this.velocity.read.tex,1),this.draw(this.velocity.write),this.velocity.swap()}render(){let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT);let t=this.p.display;e.useProgram(t.prog),e.uniform2f(t.u.uTexel??null,1/e.drawingBufferWidth,1/e.drawingBufferHeight),this.bindTex(t,`uDye`,this.dye.read.tex,0),this.bindTex(t,`uLayer`,this.layer,1),e.uniform1f(t.u.uReveal??null,this.cfg.revealSize),e.uniform1f(t.u.uSoft??null,this.cfg.edgeSoftness),e.uniform1f(t.u.uEdgeWidth??null,this.cfg.edgeWidth),e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4)}get contextLost(){return this.gl.isContextLost()}dispose(){let e=this.gl;for(let t of this.owned)e.deleteTexture(t.tex),e.deleteFramebuffer(t.fbo);e.deleteTexture(this.layer);for(let t of Object.values(this.p))e.deleteProgram(t.prog);this.owned=[]}advect(e,t,n){let r=this.gl,i=this.p.advect,a=[1/e.read.w,1/e.read.h];this.bindPass(i,e.write,a),this.bindTex(i,`uVelocity`,this.velocity.read.tex,0),this.bindTex(i,`uSource`,e.read.tex,1),r.uniform2f(i.u.uVelTexel??null,a[0],a[1]),r.uniform1f(i.u.uDt??null,t),r.uniform1f(i.u.uDissipation??null,n),this.draw(e.write),e.swap()}applySplat(e,t,n,r){let i=this.gl,a=this.p.splat;this.bindPass(a,e.write,[1/e.read.w,1/e.read.h]),this.bindTex(a,`uTarget`,e.read.tex,0),i.uniform1f(a.u.uAspect??null,this.canvas.width/Math.max(1,this.canvas.height)),i.uniform2f(a.u.uPoint??null,t,n),i.uniform3f(a.u.uColor??null,r[0],r[1],r[2]),i.uniform1f(a.u.uRadius??null,this.cfg.splatRadius),this.draw(e.write),e.swap()}gridSize(e){let t=Math.round(e);return{w:t,h:t}}bindPass(e,t,n){let r=this.gl;r.useProgram(e.prog),r.uniform2f(e.u.uTexel??null,n[0],n[1]),r.bindFramebuffer(r.FRAMEBUFFER,t.fbo),r.viewport(0,0,t.w,t.h)}draw(e){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}bindTex(e,t,n,r){let i=this.gl;i.activeTexture(i.TEXTURE0+r),i.bindTexture(i.TEXTURE_2D,n),i.uniform1i(e.u[t]??null,r)}target(e,t,n,r){let i=this.gl,a=i.createTexture(),o=i.createFramebuffer();if(!a||!o)throw new p(`Render target allocation failed`);if(i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,a),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,n,e,t,0,r,i.HALF_FLOAT,null),i.bindFramebuffer(i.FRAMEBUFFER,o),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,a,0),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw new p(`Incomplete framebuffer`);i.viewport(0,0,e,t),i.clearColor(0,0,0,1),i.clear(i.COLOR_BUFFER_BIT);let s={tex:a,fbo:o,w:e,h:t};return this.owned.push(s),s}double(e,t,n,r){let i=this.target(e,t,n,r),a=this.target(e,t,n,r);return{get read(){return i},get write(){return a},swap(){[i,a]=[a,i]}}}compile(e,t){let n=this.gl,r=n.createShader(e);if(!r)throw new p(`Shader allocation failed`);if(n.shaderSource(r,t),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))throw new p(`Shader compile failed: ${n.getShaderInfoLog(r)??``}`);return r}link(e,t){let n=this.gl,r=n.createProgram();if(n.attachShader(r,e),n.attachShader(r,t),n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw new p(`Program link failed: ${n.getProgramInfoLog(r)??``}`);let i={},a=n.getProgramParameter(r,n.ACTIVE_UNIFORMS);for(let e=0;e<a;e++){let t=n.getActiveUniform(r,e);t&&(i[t.name]=n.getUniformLocation(r,t.name))}return{prog:r,u:i}}};function h(i){let a=i.querySelector(`[data-hero-layer]`),o=i.querySelector(`.hero__wordmark`);if(!a||!o)return null;let s=document.createElement(`canvas`);s.className=`hero__canvas`,s.setAttribute(`aria-hidden`,`true`),Object.assign(s.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`,zIndex:`1`,opacity:`0`,pointerEvents:`none`});let c;try{a.insertAdjacentElement(`afterend`,s),g(s,i),c=new m(s,t),c.setLayer(_(s,i,o)),c.step(1/60),c.render()}catch(e){return s.remove(),e instanceof p||console.warn(`[hero-fluid] disabled:`,e),null}let l={x:.5,y:.5},u=null,d=(e,t,n)=>{let r=s.getBoundingClientRect();r.width!==0&&r.height!==0&&(l.x=(e-r.left)/r.width,l.y=1-(t-r.top)/r.height,(n||!u)&&(u={x:l.x,y:l.y}))},f=e=>{e.pointerType!==`touch`&&d(e.clientX,e.clientY,!1)},h=e=>{let t=e.touches[0];t&&d(t.clientX,t.clientY,e.type===`touchstart`)},v=0,y=0,b=!0,x=!1,S=n=>{if(v=0,c.contextLost)return;let r=Math.min((n-(y||n))/1e3||1/60,1/30);y=n;let a=i.getBoundingClientRect(),o=e.utils.clamp(0,1,-a.top/Math.max(1,a.height)),s=o*o,d=1-s;if(u){let e=l.x-u.x,t=l.y-u.y;(e!==0||t!==0)&&d>.001&&c.splat(l.x,l.y,e,t,d),u.x=l.x,u.y=l.y}c.step(r,t.dyeDissipation+(t.dyeDissipationScrolled-t.dyeDissipation)*s),c.render(),C()},C=()=>{x&&!v&&b&&!document.hidden&&(v=requestAnimationFrame(S))},w=()=>{v&&cancelAnimationFrame(v),v=0,y=0},T=new IntersectionObserver(([e])=>{b=e?.isIntersecting??!1,b?C():w()},{rootMargin:`200px 0px`}),E=()=>document.hidden?w():C(),D=0,O=new ResizeObserver(()=>{window.clearTimeout(D),D=window.setTimeout(()=>{g(s,i)&&c.setLayer(_(s,i,o))},120)}),k=()=>{e.set(a,{autoAlpha:1}),s.style.opacity=`0`},A=e=>{e.preventDefault(),w(),x=!1,k()};s.addEventListener(`webglcontextlost`,A);let j=null,M=!1;return{takeover(){M||x||c.contextLost||(g(s,i),c.setLayer(_(s,i,o)),x=!0,window.addEventListener(`pointermove`,f,{passive:!0}),window.addEventListener(`touchstart`,h,{passive:!0}),window.addEventListener(`touchmove`,h,{passive:!0}),document.addEventListener(`visibilitychange`,E),T.observe(i),O.observe(i),C(),j=e.to(s,{opacity:1,duration:n.crossfade,ease:r.fadeIn,onComplete:()=>{e.set(a,{autoAlpha:0})}}))},destroy(){M=!0,x=!1,j?.kill(),w(),window.clearTimeout(D),T.disconnect(),O.disconnect(),document.removeEventListener(`visibilitychange`,E),window.removeEventListener(`pointermove`,f),window.removeEventListener(`touchstart`,h),window.removeEventListener(`touchmove`,h),s.removeEventListener(`webglcontextlost`,A),c.dispose(),s.remove(),e.set(a,{clearProps:`opacity,visibility`})}}}function g(e,n){let r=Math.min(window.devicePixelRatio||1,t.maxDpr),i=Math.max(1,Math.round(n.clientWidth*r)),a=Math.max(1,Math.round(n.clientHeight*r));return e.width===i&&e.height===a?!1:(e.width=i,e.height=a,!0)}function _(e,t,n){let r=document.createElement(`canvas`);r.width=e.width,r.height=e.height;let i=r.getContext(`2d`);if(!i)return r;let a=t.getBoundingClientRect(),o=n.getBoundingClientRect(),s=r.width/Math.max(1,a.width),c=getComputedStyle(n.closest(`[data-hero-layer]`)??t);i.fillStyle=c.backgroundColor||`#fff`,i.fillRect(0,0,r.width,r.height);let l=n.viewBox.baseVal,u=Math.min(o.width/l.width,o.height/l.height),d=o.left-a.left+(o.width-l.width*u)/2,f=o.top-a.top+(o.height-l.height*u)/2;i.save(),i.scale(s,s),i.translate(d,f),i.scale(u,u),i.translate(-l.x,-l.y),i.fillStyle=c.color||`#000`;for(let e of n.querySelectorAll(`path`)){let t=e.getAttribute(`d`);t&&i.fill(new Path2D(t))}return i.restore(),r}export{h as prepareHeroFluid};