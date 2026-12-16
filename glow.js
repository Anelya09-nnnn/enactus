/* Свет над первым экраном: складки тёплого света медленно текут, как шёлк, и тают книзу.
   При загрузке свет опускается сверху, потом чуть тянется за курсором. Без WebGL остаются мягкие пятна из CSS. */
document.querySelectorAll('.glow').forEach(function (box) {
  const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); if (!gl) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frag = `precision highp float;
uniform vec2 size; uniform float t, show, mx, night;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
void main() {
  vec2 uv = gl_FragCoord.xy / size; float y = 1. - uv.y, asp = clamp(size.x / size.y, .7, 2.6);
  vec2 p = vec2((uv.x - .5) * asp, y);
  // Ткань: координаты дважды сдвигаются шумом
  vec2 q = vec2(noise(p * 1.3 + vec2(t * .10, t * .04)), noise(p * 1.3 + vec2(5.2 - t * .07, 1.3 + t * .05)));
  vec2 w = p + (q - .5) * vec2(1.25, .7);
  float fold = .5 + .5 * sin(w.x * 4.2 + w.y * 5.4 + t * .22 + q.y * 3.);
  float fine = .5 + .5 * sin(w.x * 8.6 - w.y * 3.2 - t * .16 + q.x * 5.);
  float sheen = pow(fold, 5.) * .75 + pow(fine, 9.) * .3;
  // Нижний край света неровный и ярче у курсора
  float lean = exp(-pow((uv.x - mx) * 2.3, 2.));
  float edge = (.5 + .3 * noise(vec2(p.x * 1.5 + t * .07, t * .06)) + .12 * lean) * show;
  float a = pow(1. - smoothstep(0., max(edge, .001), y), 1.25);
  vec3 deep = vec3(1., .25, .04), orange = vec3(1., .46, .13), amber = vec3(1., .70, .30), light = vec3(1., .91, .78);
  vec3 c = mix(orange, amber, smoothstep(.25, .8, q.x + y * .35));
  c = mix(c, deep, smoothstep(.45, .95, 1. - fold) * .75 * (1. - y));
  c = mix(c, light, clamp(sheen, 0., .85));
  // Ночью тот же шёлк горит углями: темнее, без белых бликов
  c = mix(c, mix(vec3(.66, .13, .02), vec3(.93, .36, .10), clamp(sheen * 1.1 + .22 * fine, 0., 1.)), night);
  a *= .94 - .16 * sheen;
  a += (hash(gl_FragCoord.xy + fract(t)) - .5) / 160.; a = clamp(a, 0., 1.) * step(.004, a);
  gl_FragColor = vec4(c * a, a);
}`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, frag)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  const u = n => gl.getUniformLocation(pr, n), U = { size: u('size'), t: u('t'), show: u('show'), mx: u('mx'), night: u('night') };
  box.prepend(cv); box.classList.add('gl');

  let on = false, raf = 0, born = 0, last = 0, time = 40, mx = .5, to = .5;
  function draw(now) {
    raf = 0; born ||= now; time += Math.min(.05, (now - (last || now)) / 1000) * 1.5; last = now; mx += (to - mx) * .03;
    const k = reduce ? 1 : Math.min(1, (now - born) / 2200);
    gl.uniform2f(U.size, cv.width, cv.height); gl.uniform1f(U.t, time); gl.uniform1f(U.show, 1 - (1 - k) ** 4); gl.uniform1f(U.mx, mx); gl.uniform1f(U.night, document.documentElement.dataset.theme === 'dark' ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!reduce) wake();
  }
  const wake = () => { if (on && !document.hidden) raf ||= requestAnimationFrame(draw); };
  // Свет мягкий, поэтому хватает половины точек экрана
  new ResizeObserver(() => { cv.width = Math.max(2, box.clientWidth * .6); cv.height = Math.max(2, box.clientHeight * .6); gl.viewport(0, 0, cv.width, cv.height); if (reduce) requestAnimationFrame(draw); else wake(); }).observe(box);
  new IntersectionObserver(([e]) => { on = e.isIntersecting; last = 0; wake(); }).observe(box);
  addEventListener('themechange', () => { if (on) { cancelAnimationFrame(raf); draw(performance.now()); } });
  document.addEventListener('visibilitychange', () => { last = 0; wake(); });
  addEventListener('pointermove', e => { if (e.pointerType !== 'touch') to = e.clientX / innerWidth; }, { passive: true });
  cv.addEventListener('webglcontextlost', () => { on = false; cv.remove(); box.classList.remove('gl'); });
});
