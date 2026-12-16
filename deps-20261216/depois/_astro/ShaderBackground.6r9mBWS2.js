import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.CV8pkG9t.js";import{n,t as r}from"./jsx-runtime.JXLYCgal.js";import{r as i}from"./tone.BAao639z.js";import{a}from"./useMotionPref.CWz7zyCl.js";var o=e(t(),1),s=r(),c=`attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`,l=`precision mediump float;
uniform vec2 r; uniform float t; uniform vec3 a; uniform vec3 b;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
}
void main() { vec2 uv = gl_FragCoord.xy / r; `,u={aurora:`float n = noise(vec2(uv.x * 3.0 + t * 0.15, t * 0.1));
    float band = exp(-pow((uv.y - 0.55 - 0.3 * (n - 0.5)) * 4.0, 2.0));
    float streak = noise(vec2(uv.x * 14.0 - t * 0.2, uv.y * 1.5));
    vec3 c = mix(a, b, noise(vec2(uv.x * 2.0 - t * 0.1, 1.0)));
    float o = band * (0.35 + 0.65 * streak);`,waves:`float o = 0.0; vec3 c = a;
    for (int i = 0; i < 4; i++) {
      float k = float(i);
      float y = 0.25 + k * 0.17 + 0.07 * sin(uv.x * (4.0 + k) + t * (0.5 + k * 0.15) + k);
      float line = smoothstep(0.012, 0.0, abs(uv.y - y)) + 0.12 * smoothstep(0.12, 0.0, abs(uv.y - y));
      c = mix(c, mix(a, b, k / 3.0), clamp(line, 0.0, 1.0));
      o = max(o, line);
    }`,plasma:`vec2 p = uv * vec2(r.x / r.y, 1.0) * 2.0;
    float v = noise(p + t * 0.12) + 0.5 * noise(p * 2.0 - t * 0.17);
    vec3 c = mix(a, b, smoothstep(0.5, 1.0, v));
    float o = smoothstep(0.25, 1.2, v);`};function d(e){let t=document.createElement(`canvas`).getContext(`2d`);if(!t)return[.5,.5,.5];t.fillStyle=e,t.fillRect(0,0,1,1);let[n=0,r=0,i=0]=t.getImageData(0,0,1,1).data;return[n/255,r/255,i/255]}function f({variant:e=`aurora`,tones:t=[`accent`,`violet`],speed:r=1,className:f,...p}){let m=(0,o.useRef)(null),{animate:h}=a(),[g,_]=t;return(0,o.useEffect)(()=>{let t=m.current,n=t?.getContext(`webgl`,{premultipliedAlpha:!1});if(!t||!n)return;let a=n.createProgram();if(!a)return;for(let[t,r]of[[n.VERTEX_SHADER,c],[n.FRAGMENT_SHADER,`${l}${u[e]} gl_FragColor = vec4(c, o * 0.75); }`]]){let e=n.createShader(t);if(!e)return;n.shaderSource(e,r),n.compileShader(e),n.attachShader(a,e),n.deleteShader(e)}if(n.linkProgram(a),!n.getProgramParameter(a,n.LINK_STATUS))return;t.dataset.ready=``,n.useProgram(a);let o=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,o);let s=()=>delete t.dataset.ready;t.addEventListener(`webglcontextlost`,s),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let f=n.getAttribLocation(a,`p`);n.enableVertexAttribArray(f),n.vertexAttribPointer(f,2,n.FLOAT,!1,0,0);let p=e=>n.getUniformLocation(a,e),v=p(`t`),y=p(`r`),b=()=>{for(let[e,r]of[[`a`,g],[`b`,_]])t.style.color=i(r),n.uniform3fv(p(e),d(getComputedStyle(t).color))},x=0,S=!0,C=e=>{let i=Math.max(1,Math.round(t.clientWidth/2)),a=Math.max(1,Math.round(t.clientHeight/2));(t.width!==i||t.height!==a)&&(t.width=i,t.height=a,n.viewport(0,0,i,a)),n.uniform2f(y,i,a),n.uniform1f(v,h?e/1e3*r:8),n.drawArrays(n.TRIANGLES,0,3),x=h&&S&&!document.hidden?requestAnimationFrame(C):0},w=()=>{cancelAnimationFrame(x),x=requestAnimationFrame(C)};b(),w();let T=typeof IntersectionObserver>`u`?null:new IntersectionObserver(e=>{S=e.some(e=>e.isIntersecting),S&&w()});T?.observe(t);let E=new ResizeObserver(w);E.observe(t);let D=new MutationObserver(()=>{b(),w()});return D.observe(document.documentElement,{attributes:!0,subtree:!0,attributeFilter:[`data-theme`]}),document.addEventListener(`visibilitychange`,w),()=>{cancelAnimationFrame(x),T?.disconnect(),E.disconnect(),D.disconnect(),document.removeEventListener(`visibilitychange`,w),t.removeEventListener(`webglcontextlost`,s),n.deleteBuffer(o),n.deleteProgram(a)}},[e,g,_,r,h]),(0,s.jsx)(`div`,{"data-slot":`shader-background`,"aria-hidden":`true`,className:n(`sn-shader`,f),...p,children:(0,s.jsx)(`canvas`,{ref:m,className:`sn-shader__canvas`},e)})}export{f as t};