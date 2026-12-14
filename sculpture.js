// Acoustic sculpture renderer (WebGL2, no dependencies, file:// safe).
// Rebuilds the portfolio's navy/silver acoustic sculpture as real geometry: navy lacquer and
// frosted-glass arc ribs, silver spokes, and a machined silver core with four blue beads
// (a 4-channel microphone array). A single scroll value `u` (chapter units) drives the story:
//   0      assembled sculpture
//   1      layers released into space
//   2      ribs become wavefronts leaving a speaker: direction of voice (DOV, speaker frame)
//   3      the core lies down as the mic array; a needle shows direction of arrival (DOA, array frame)
//   4      both at once, then the stage recedes
// Lighting: key light with a PCF shadow map, studio environment reflections, GGX specular,
// clearcoat on lacquer, translucency on frosted ribs, film grain and vignette.
(function () {
  "use strict";

  // ---------- small math ----------
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const v3 = (x, y, z) => [x, y, z];
  const vadd = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const vsub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const vscale = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const vlerp = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  const vdot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const vcross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const vnorm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const D2R = Math.PI / 180;

  function mat() { const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; }
  function mul(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
  }
  function perspective(fovy, aspect, near, far, sx, sy) {
    const f = 1 / Math.tan(fovy / 2), m = new Float32Array(16);
    m[0] = f / aspect; m[5] = f; m[8] = -sx; m[9] = -sy;
    m[10] = (far + near) / (near - far); m[11] = -1; m[14] = (2 * far * near) / (near - far);
    return m;
  }
  function ortho(l, r, b, t, n, f) {
    const m = mat();
    m[0] = 2 / (r - l); m[5] = 2 / (t - b); m[10] = -2 / (f - n);
    m[12] = -(r + l) / (r - l); m[13] = -(t + b) / (t - b); m[14] = -(f + n) / (f - n);
    return m;
  }
  function lookAt(eye, target, up) {
    const z = vnorm(vsub(eye, target)), x = vnorm(vcross(up, z)), y = vcross(z, x), m = mat();
    m[0] = x[0]; m[4] = x[1]; m[8] = x[2];
    m[1] = y[0]; m[5] = y[1]; m[9] = y[2];
    m[2] = z[0]; m[6] = z[1]; m[10] = z[2];
    m[12] = -vdot(x, eye); m[13] = -vdot(y, eye); m[14] = -vdot(z, eye);
    return m;
  }
  // Rigid transform: translate * Ry(yaw) * Rx(pitch) * Rz(roll)
  function trs(t, yaw, pitch, roll) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch), cz = Math.cos(roll), sz = Math.sin(roll);
    const ry = [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1];
    const rx = [1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, 0, 0, 0, 1];
    const rz = [cz, sz, 0, 0, -sz, cz, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    const m = mul(mul(Float32Array.from(ry), Float32Array.from(rx)), Float32Array.from(rz));
    m[12] = t[0]; m[13] = t[1]; m[14] = t[2];
    return m;
  }
  // Rigid transform whose local +z points along `dir`, origin at `p`.
  function alongZ(p, dir) {
    const z = vnorm(dir);
    const up = Math.abs(z[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0];
    const x = vnorm(vcross(up, z)), y = vcross(z, x), m = mat();
    m[0] = x[0]; m[1] = x[1]; m[2] = x[2];
    m[4] = y[0]; m[5] = y[1]; m[6] = y[2];
    m[8] = z[0]; m[9] = z[1]; m[10] = z[2];
    m[12] = p[0]; m[13] = p[1]; m[14] = p[2];
    return m;
  }
  const xform = (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]];

  const srgb = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  };
  const lin = (hex) => srgb(hex).map((c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));

  // ---------- geometry builders ----------
  // Rounded rectangle profile loop: points (u, v) with outward normals (nu, nv).
  function roundedRect(u0, u1, v0, v1, rad, seg) {
    const pts = [];
    const corners = [[u1 - rad, v1 - rad, 0], [u0 + rad, v1 - rad, 90], [u0 + rad, v0 + rad, 180], [u1 - rad, v0 + rad, 270]];
    corners.forEach(([cu, cv, a0]) => {
      for (let i = 0; i <= seg; i++) {
        const a = (a0 + (90 * i) / seg) * D2R;
        pts.push([cu + Math.cos(a) * rad, cv + Math.sin(a) * rad, Math.cos(a), Math.sin(a)]);
      }
    });
    return pts;
  }

  // Arc rib: attributes aP = (t, u, v), aN = (radial, axial, tangent)
  function buildArc(prof, segs) {
    const P = prof.length, verts = [], idx = [];
    for (let j = 0; j <= segs; j++) {
      const t = j / segs;
      prof.forEach(([u, v, nu, nv]) => verts.push(t, u, v, nu, nv, 0));
    }
    for (let j = 0; j < segs; j++) for (let k = 0; k < P; k++) {
      const a = j * P + k, b = j * P + ((k + 1) % P), c = a + P, d = b + P;
      idx.push(a, c, b, b, c, d);
    }
    [0, 1].forEach((t) => {
      const base = verts.length / 6;
      verts.push(t, 0.5 * (prof[0][0] + prof[P / 2 | 0][0]), 0.5 * (prof[0][1] + prof[P / 2 | 0][1]), 0, 0, t ? 1 : -1);
      prof.forEach(([u, v]) => verts.push(t, u, v, 0, 0, t ? 1 : -1));
      for (let k = 0; k < P; k++) idx.push(base, base + 1 + k, base + 1 + ((k + 1) % P));
    });
    return { verts, idx };
  }

  // Lathe around local z: polylines of points (r, z, nr, nz)
  function buildLathe(lines, segs) {
    const verts = [], idx = [];
    lines.forEach((line) => {
      const base = verts.length / 6, P = line.length;
      for (let s = 0; s <= segs; s++) {
        const a = (s / segs) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
        line.forEach(([r, z, nr, nz]) => verts.push(r * c, r * sn, z, nr * c, nr * sn, nz));
      }
      for (let s = 0; s < segs; s++) for (let k = 0; k < P - 1; k++) {
        const a = base + s * P + k, b = a + 1, c2 = a + P, d = c2 + 1;
        idx.push(a, c2, b, b, c2, d);
      }
    });
    return { verts, idx };
  }
  const ringLines = (r0, r1, z0, z1, rad) => [roundedRect(r0, r1, z0, z1, rad, 4).concat([roundedRect(r0, r1, z0, z1, rad, 4)[0]])];
  function sphereLines(r, n) {
    const line = [];
    for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + (Math.PI * i) / n; line.push([Math.cos(a) * r, Math.sin(a) * r, Math.cos(a), Math.sin(a)]); }
    return [line];
  }
  const cylinderLines = () => [[[0, 0, 0, -1], [1, 0, 0, -1]], [[1, 0, 1, 0], [1, 1, 1, 0]], [[1, 1, 0, 1], [0, 1, 0, 1]]];
  const coneLines = () => { const s = Math.hypot(1, 1); return [[[0, 0, 0, -1], [1, 0, 0, -1]], [[1, 0, 1 / s, 0.45], [0.0, 1, 1 / s, 0.45]]]; };
  // Capsule standing on local z: radius r, bottom at z0, top at z1 (hemispherical ends)
  function capsuleLines(r, z0, z1) {
    const line = [];
    for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + (Math.PI / 2) * (i / 10); line.push([Math.cos(a) * r, z0 + r + Math.sin(a) * r, Math.cos(a), Math.sin(a)]); }
    for (let i = 0; i <= 10; i++) { const a = (Math.PI / 2) * (i / 10); line.push([Math.cos(a) * r, z1 - r + Math.sin(a) * r, Math.cos(a), Math.sin(a)]); }
    return [line];
  }

  // ---------- shaders ----------
  const VS = `#version 300 es
  precision highp float;
  layout(location=0) in vec3 aP;
  layout(location=1) in vec3 aN;
  uniform mat4 uModel, uVP;
  uniform vec3 uScale;
  uniform int uArc;
  uniform vec3 uArcP;   // radius, a0, a1
  uniform vec2 uProf;   // profile scale (radial, axial)
  out vec3 vW; out vec3 vN; out vec3 vL;
  void main() {
    vec3 p; vec3 n;
    if (uArc == 1) {
      float th = mix(uArcP.y, uArcP.z, aP.x);
      vec2 d = vec2(cos(th), sin(th));
      vec2 tg = vec2(-d.y, d.x) * sign(uArcP.z - uArcP.y + 1e-5);
      p = vec3(d * (uArcP.x + aP.y * uProf.x), aP.z * uProf.y);
      n = vec3(d * aN.x + tg * aN.z, aN.y);
      vL = vec3(th, aP.y, aP.z);
    } else {
      p = aP * uScale; n = aN / max(uScale, vec3(1e-4)); vL = aP;
    }
    vec4 w = uModel * vec4(p, 1.0);
    vW = w.xyz; vN = mat3(uModel) * n;
    gl_Position = uVP * w;
  }`;

  const FS_DEPTH = `#version 300 es
  precision mediump float; out vec4 o; void main(){ o = vec4(1.0); }`;

  const FS = `#version 300 es
  precision highp float;
  precision highp sampler2DShadow;
  in vec3 vW; in vec3 vN; in vec3 vL;
  uniform vec3 uCam, uBase, uLdir, uLcol, uSky, uBounce, uBgS, uRim, uDov, uDoa, uInk, uShade;
  uniform float uMetal, uRough, uAlpha, uClear, uTrans, uEmit, uTime, uField, uGrain, uDark, uPat, uFade, uVig;
  uniform int uMode;          // 0 object, 1 ground, 2 backdrop
  uniform vec4 uSpk;          // speaker x, z, facing (rad), field visibility
  uniform vec4 uArr;          // array x, z, doa (rad), doa visibility
  uniform vec2 uRes;
  uniform mat4 uLVP;
  uniform sampler2DShadow uShadow;
  uniform float uShTexel;
  out vec4 o;

  float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  const vec2 PD[12] = vec2[](vec2(-0.326,-0.406),vec2(-0.840,-0.074),vec2(-0.696,0.457),vec2(-0.203,0.621),
    vec2(0.962,-0.195),vec2(0.473,-0.480),vec2(0.519,0.767),vec2(0.185,-0.893),vec2(0.507,0.064),
    vec2(0.896,0.412),vec2(-0.322,-0.933),vec2(-0.792,-0.598));
  float shadowAt(vec3 w, vec3 n, float rad) {
    vec4 l = uLVP * vec4(w + n * 0.02, 1.0);
    vec3 s = l.xyz / l.w * 0.5 + 0.5;
    if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
    float ang = hash(gl_FragCoord.xy) * 6.2831;
    mat2 R = mat2(cos(ang), sin(ang), -sin(ang), cos(ang));
    float acc = 0.0;
    for (int i = 0; i < 12; i++) acc += texture(uShadow, vec3(s.xy + R * PD[i] * uShTexel * rad, s.z - 0.0009));
    return acc / 12.0;
  }
  vec3 env(vec3 r, float ro) {
    vec3 c = mix(uBounce, uSky, smoothstep(-0.35, 0.55, r.y));
    float kw = 0.02 + ro * 0.45;
    c += uLcol * 1.6 * smoothstep(1.0 - kw * 1.8 - 0.03, 1.0 - kw * 0.15, dot(r, normalize(-uLdir)));
    c += vec3(1.0) * 1.1 * smoothstep(1.0 - (0.06 + ro * 0.4), 1.0, dot(r, normalize(vec3(0.85, 0.35, -0.55))));
    c += vec3(0.95) * 0.7 * smoothstep(0.78 - ro * 0.35, 0.99, r.y);
    c += uRim * smoothstep(1.0 - (0.1 + ro * 0.4), 1.0, dot(r, normalize(vec3(-0.6, 0.3, -0.75))));
    return c;
  }
  vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
  vec3 toS(vec3 c){ return pow(c, vec3(1.0/2.2)); }
  float grain(){ return (hash(gl_FragCoord.xy + fract(uTime * 7.31) * 113.0) - 0.5) * uGrain; }
  float vignette(){ vec2 q = gl_FragCoord.xy / uRes - 0.5; return 1.0 - dot(q, q) * uVig; }

  void main() {
    if (uMode == 2) { o = vec4(uBgS * vignette() + grain(), 1.0); return; }
    if (uMode == 1) {
      vec2 g = vW.xz;
      float sh = shadowAt(vW, vec3(0.0, 1.0, 0.0), 7.0);
      float far = smoothstep(7.0, 16.0, length(g - vec2(0.6, 0.2)));
      vec3 col = uBgS * mix(mix(uShade, vec3(1.0), sh), vec3(1.0), far);   // cool silver contact shadow
      // DOV: directional pressure field from the speaker, drawn as a dot matrix
      if (uSpk.w > 0.001) {
        float cs = 0.105;
        vec2 cell = floor(g / cs); vec2 c = (cell + 0.5) * cs; vec2 f = g - c;
        vec2 rel = c - uSpk.xy; float d = length(rel);
        float a = atan(rel.y, rel.x); float df = abs(atan(sin(a - uSpk.z), cos(a - uSpk.z)));
        float dir = 1.0 - smoothstep(0.45, 1.05, df);
        float wave = 0.5 + 0.5 * cos((d - 0.32) * 15.708 - uTime * 4.81);
        float fall = smoothstep(0.3, 0.7, d) * (1.0 - smoothstep(3.2, 5.6, d));
        float amp = dir * fall * mix(0.25, 1.0, wave) * uSpk.w;
        float rr = cs * 0.34 * amp, dd = length(f), aa = fwidth(dd) * 0.9;
        col = mix(col, uDov, (1.0 - smoothstep(rr - aa, rr + aa, dd)) * smoothstep(0.02, 0.12, amp) * 0.9 * (1.0 - far));
        // facing line (speaker frame)
        vec2 fd = vec2(cos(uSpk.z), sin(uSpk.z));
        vec2 q = g - uSpk.xy; float s = dot(q, fd); float pp = abs(q.x * fd.y - q.y * fd.x);
        float ln = (1.0 - smoothstep(0.008, 0.016, pp)) * step(0.45, s) * step(s, 1.55);
        col = mix(col, uDov, ln * uSpk.w);
      }
      // DOA: azimuth arc around the array (array frame) and the ray toward the source
      if (uArr.w > 0.001) {
        vec2 q = g - uArr.xy; float r = length(q); float a = atan(q.y, q.x);
        float th = uArr.z;
        float inside = th >= 0.0 ? step(0.0, a) * step(a, th) : step(a, 0.0) * step(th, a);
        float band = 1.0 - smoothstep(0.012, 0.022, abs(r - 0.82));
        col = mix(col, uDoa, band * inside * uArr.w);
        float axis = (1.0 - smoothstep(0.006, 0.012, abs(q.y))) * step(0.62, q.x) * step(q.x, 1.25) * step(0.5, fract(q.x * 9.0));
        col = mix(col, uInk, axis * 0.45 * uArr.w);
        vec2 sd = normalize(uSpk.xy - uArr.xy); float s2 = dot(q, sd); float p2 = abs(q.x * sd.y - q.y * sd.x);
        float ray = (1.0 - smoothstep(0.006, 0.013, p2)) * step(1.3, s2) * step(s2, length(uSpk.xy - uArr.xy) - 0.45) * step(0.45, fract(s2 * 6.0));
        col = mix(col, uDoa, ray * 0.85 * uArr.w);
      }
      o = vec4(col * vignette() + grain(), 1.0);
      return;
    }
    vec3 N = normalize(vN);
    vec3 V = normalize(uCam - vW);
    if (dot(N, V) < 0.0) N = -N;
    float rough = uRough;
    if (uPat > 0.5 && uPat < 1.5) rough = clamp(rough + 0.07 * sin(length(vL.xy) * 520.0), 0.05, 1.0);   // machined rings
    if (uPat > 1.5) N = normalize(N + 0.018 * vec3(hash(floor(vW.xy * 90.0)) - 0.5, hash(floor(vW.yz * 90.0)) - 0.5, hash(floor(vW.zx * 90.0)) - 0.5)); // lacquer peel
    vec3 L = normalize(-uLdir), H = normalize(L + V);
    float NdL = max(dot(N, L), 0.0), NdV = max(dot(N, V), 1e-3), NdH = max(dot(N, H), 0.0), VdH = max(dot(V, H), 0.0);
    float a = rough * rough, a2 = a * a;
    float D = a2 / (3.14159 * pow(NdH * NdH * (a2 - 1.0) + 1.0, 2.0));
    float k = (rough + 1.0) * (rough + 1.0) / 8.0;
    float G = (NdL / (NdL * (1.0 - k) + k)) * (NdV / (NdV * (1.0 - k) + k));
    vec3 F0 = mix(vec3(0.04), uBase, uMetal);
    vec3 F = F0 + (1.0 - F0) * pow(1.0 - VdH, 5.0);
    float sh = shadowAt(vW, N, 1.6);
    vec3 spec = D * G * F / max(4.0 * NdL * NdV, 1e-3) * NdL;
    vec3 diff = (1.0 - uMetal) * (1.0 - F) * uBase * NdL;
    vec3 col = (diff + spec) * uLcol * sh;
    vec3 hemi = mix(uBounce, uSky, N.y * 0.5 + 0.5);
    col += (1.0 - uMetal) * uBase * hemi * 0.55;
    vec3 R = reflect(-V, N);
    vec3 Fr = F0 + (max(vec3(1.0 - rough), F0) - F0) * pow(1.0 - NdV, 5.0);
    col += env(R, rough) * Fr * mix(0.55, 1.0, sh);
    col += uClear * (0.04 + 0.96 * pow(1.0 - NdV, 5.0)) * env(R, 0.06);
    col += uTrans * uBase * (max(dot(-N, L), 0.0) * 0.8 + 0.35) * uLcol * 0.6;
    col += uRim * pow(1.0 - NdV, 3.0) * (uDark * 0.9 + 0.15);
    col += uBase * uEmit;
    float alpha = uAlpha;
    if (uAlpha < 0.99) alpha = mix(uAlpha, 0.95, pow(1.0 - NdV, 2.0));
    vec3 outc = toS(aces(col * 1.05));
    outc = mix(outc, uBgS, uFade);
    o = vec4(outc * vignette() + grain(), alpha);
  }`;

  // ---------- renderer ----------
  function create(canvas, opts) {
    opts = opts || {};
    let gl = null;
    try { gl = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: false }); } catch (_) { gl = null; }
    if (!gl) return null;

    const compile = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const program = (fs) => {
      const p = gl.createProgram();
      gl.attachShader(p, compile(gl.VERTEX_SHADER, VS)); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      const u = new Proxy({}, { get: (o, k) => (k in o ? o[k] : null) }); const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); u[info.name.replace(/\[0\]$/, "")] = gl.getUniformLocation(p, info.name); }
      return { p, u };
    };
    let P, PD;
    try { P = program(FS); PD = program(FS_DEPTH); } catch (e) { console.warn("sculpture: shader", e); return null; }

    const mesh = ({ verts, idx }) => {
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
      const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      const big = verts.length / 6 > 65535;
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, big ? new Uint32Array(idx) : new Uint16Array(idx), gl.STATIC_DRAW);
      gl.bindVertexArray(null);
      return { vao, count: idx.length, type: big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT };
    };

    const M = {
      ribNavy: mesh(buildArc(roundedRect(-0.5, 0.5, -0.5, 0.5, 0.16, 4), 160)),
      ribGlass: mesh(buildArc(roundedRect(-0.5, 0.5, -0.5, 0.5, 0.22, 4), 160)),
      cyl: mesh(buildLathe(cylinderLines(), 20)),
      cone: mesh(buildLathe(coneLines(), 24)),
      sphere: mesh(buildLathe(sphereLines(1, 16), 24)),
      outer: mesh(buildLathe(ringLines(0.43, 0.56, -0.06, 0.06, 0.018), 96)),
      mid: mesh(buildLathe(ringLines(0.27, 0.37, -0.03, 0.11, 0.014), 96)),
      hub: mesh(buildLathe(ringLines(0.08, 0.2, -0.08, 0.16, 0.016), 72)),
      lens: mesh(buildLathe(sphereLines(1, 12), 48)),
      back: mesh(buildLathe(ringLines(0.0, 0.5, -0.1, -0.06, 0.01), 96)),
      capsule: mesh(buildLathe(capsuleLines(0.15, 0.06, 0.72), 40)),
      mouth: mesh(buildLathe(ringLines(0.0, 0.11, -0.03, 0.03, 0.012), 48)),
      quad: mesh({ verts: [-60, 0, -60, 0, 1, 0, 60, 0, -60, 0, 1, 0, 60, 0, 60, 0, 1, 0, -60, 0, 60, 0, 1, 0], idx: [0, 2, 1, 0, 3, 2] }),
      screen: mesh({ verts: [-1, -1, 0, 0, 0, 1, 1, -1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, -1, 1, 0, 0, 0, 1], idx: [0, 1, 2, 0, 2, 3] })
    };

    // Shadow map
    const mobile = Boolean(opts.mobile);
    const SH = mobile ? 1024 : 2048;
    const shTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, shTex);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SH, SH);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    const shFbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, shFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shTex, 0);
    gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    // ---------- materials ----------
    const MAT = {
      navy: { base: lin("#0C1834"), metal: 0, rough: 0.26, clear: 1, trans: 0, alpha: 1, emit: 0, pat: 2 },
      glass: { base: lin("#8FB0EC"), metal: 0, rough: 0.38, clear: 0.8, trans: 0.9, alpha: 0.58, emit: 0.06, pat: 0 },
      silver: { base: lin("#D4D8DF"), metal: 1, rough: 0.24, clear: 0, trans: 0, alpha: 1, emit: 0, pat: 1 },
      steel: { base: lin("#B8BDC6"), metal: 1, rough: 0.3, clear: 0, trans: 0, alpha: 1, emit: 0, pat: 0 },
      lens: { base: lin("#0B1326"), metal: 0, rough: 0.08, clear: 1, trans: 0, alpha: 1, emit: 0, pat: 0 },
      bead: { base: lin("#2F5BE0"), metal: 0.2, rough: 0.12, clear: 1, trans: 0, alpha: 1, emit: 0.25, pat: 0 },
      orange: { base: lin("#D8632C"), metal: 0.65, rough: 0.28, clear: 0.5, trans: 0, alpha: 1, emit: 0.05, pat: 0 }
    };

    const THEMES = {
      light: { bgS: srgb("#F7F8FA"), sky: lin("#FFFFFF"), bounce: lin("#B4BCC9"), rim: lin("#FFFFFF"), dark: 0, dov: srgb("#0F766E"), doa: srgb("#C2410C"), ink: srgb("#0E1726"), key: 2.7, shade: [0.72, 0.75, 0.81], vig: 0.1, grain: 0.012 },
      dark: { bgS: srgb("#070C18"), sky: lin("#1A2440"), bounce: lin("#05080F"), rim: lin("#8FB2FF"), dark: 1, dov: srgb("#2DD4BF"), doa: srgb("#FB923C"), ink: srgb("#C9D3E6"), key: 2.4, shade: [0.62, 0.64, 0.7], vig: 0.3, grain: 0.03 }
    };

    const st = { u: 0, t: 0, px: 0, py: 0, ppx: 0, ppy: 0, theme: opts.theme === "dark" ? "dark" : "light", layout: "desktop", w: 1, h: 1, scale: 1, safe: 0, reduced: Boolean(opts.reduced) };

    // ---------- scene description ----------
    const N_RIB = 9;
    const C0 = v3(1.45, 0.64, 0);           // sculpture core (assembled)
    const A = v3(1.55, 0, 0.15);            // array on the floor
    const R_ARR = 3.0;                      // speaker distance
    const RIB_R = (i) => 0.98 + i * 0.335;
    const ribA1 = (i) => Math.PI + Math.asin(Math.min(0.98, (C0[1] - 0.01) / RIB_R(i)));
    const RODS = []; for (let a = 36; a <= 184; a += 13.5) RODS.push(a * D2R);

    function scene() {
      const u = st.u, t = st.t;
      const rel = sm(0.15, 1.0, u);
      const flat = sm(1.15, 1.95, u);
      const turn = sm(1.9, 2.5, u);
      const doa = sm(2.45, 2.9, u);
      const walk = sm(2.95, 3.55, u);
      const both = sm(3.6, 4.0, u);
      const recede = sm(4.15, 4.7, u);

      const theta = (200 - 42 * walk) * D2R;            // speaker azimuth seen from the array (world xz)
      const phi = (10 + 38 * turn) * D2R;               // speaker facing (world xz)
      const S = vadd(A, v3(Math.cos(theta) * R_ARR, 0, Math.sin(theta) * R_ARR));
      const mouth = vadd(S, v3(Math.cos(phi) * 0.24, 0.6, Math.sin(phi) * 0.24));
      const items = [];
      const float = st.reduced ? 0 : 1;

      // Ribs
      for (let i = 0; i < N_RIB; i++) {
        const glass = i % 2 === 1;
        // assembled
        const R0 = RIB_R(i), a0 = (24 + i * 0.8) * D2R, a1 = ribA1(i);
        const c0 = vadd(C0, v3(0, 0, glass ? -0.24 : 0.06));
        // released: layers spread in depth, tilt and drift
        const k = i - 4;
        const c1 = vadd(C0, v3(0.12 * k, 0.32 + 0.22 * Math.sin(i * 1.7) + 0.05 * Math.sin(t * 0.7 + i) * float, -0.62 * k));
        const e1 = [0.08 * k, 0.16 * Math.sin(i * 2.1), 0.28 * Math.cos(i * 1.3)];
        // flat: traveling wavefronts from the speaker's mouth
        const life = ((i / N_RIB + (st.reduced ? 0 : t * 0.085)) % 1 + 1) % 1;
        const R2 = 0.32 + life * 3.6;
        const env = sm(0.0, 0.1, life) * (1 - sm(0.72, 1.0, life));
        const half = 0.92 - life * 0.12;
        const c2 = v3(mouth[0], mouth[1] + (glass ? 0.02 : 0), mouth[2]);
        // blend
        const k1 = rel, k2 = flat;
        let c = vlerp(c0, c1, k1); c = vlerp(c, c2, k2);
        const yaw = lerp(lerp(0, e1[0], k1), 0, k2);
        const pitch = lerp(lerp(0, e1[1], k1), -Math.PI / 2, k2);
        const roll = lerp(lerp(0, e1[2], k1), 0, k2);
        const R = lerp(R0, R2, k2);
        const mid0 = (a0 + a1) / 2, hw0 = (a1 - a0) / 2;
        let mid2 = -phi; while (mid2 - mid0 > Math.PI) mid2 -= Math.PI * 2; while (mid0 - mid2 > Math.PI) mid2 += Math.PI * 2;
        const mid = lerp(mid0, mid2, k2), hw = lerp(hw0, half, k2);
        const profR = glass ? lerp(0.15, 0.1, k2) : lerp(0.105, 0.06, k2);
        const profA = glass ? lerp(0.05, 0.03, k2) : lerp(0.2, 0.085, k2);
        const fade = lerp(1, env, k2);
        if (fade < 0.02) continue;
        items.push({ mesh: glass ? M.ribGlass : M.ribNavy, mat: glass ? MAT.glass : MAT.navy, model: trs(c, yaw, pitch, roll), arc: [R, mid - hw, mid + hw], prof: [profR * fade, profA * fade] });
      }

      // Spokes (assembled only)
      const spoke = 1 - sm(0.05, 0.55, u);
      if (spoke > 0.01) {
        RODS.forEach((a, j) => {
          const d = v3(Math.cos(a), Math.sin(a), 0);
          const r0 = 0.6, r1 = (RIB_R(N_RIB - 1) + 0.12 - (j % 3) * 0.67) * (0.4 + 0.6 * spoke);
          const p0 = vadd(C0, vadd(vscale(d, r0), v3(0, 0, (j % 2 ? -0.07 : 0.05))));
          items.push({ mesh: M.cyl, mat: MAT.steel, model: alongZ(p0, d), scale: [0.009 * spoke, 0.009 * spoke, r1 - r0] });
        });
      }

      // Core = microphone array
      const coreA = vadd(C0, v3(0, 0, 0.06));
      const coreB = vadd(C0, v3(0.4, 0.55 + 0.04 * Math.sin(t * 0.6) * float, 0.9));
      const coreC = vadd(A, v3(0, 0.1, 0));
      let cp = vlerp(coreA, coreB, rel); cp = vlerp(cp, coreC, flat);
      const cyaw = lerp(lerp(0, 0.55, rel), 0, flat);
      const cpitch = lerp(lerp(0, -0.25, rel), -Math.PI / 2, flat);
      const croll = (st.reduced ? 0 : t * 0.05) * (1 - flat) + lerp(0, 0.4, flat);
      const cs = lerp(1, 0.82, flat);
      const core = trs(cp, cyaw, cpitch, croll);
      const part = (mesh, mat, local, scale) => items.push({ mesh, mat, model: mul(core, local), scale: scale.map((x) => x * cs) });
      const L0 = trs(v3(0, 0, 0), 0, 0, 0);
      const scaleLocal = (m) => { const o = Float32Array.from(m); o[12] *= cs; o[13] *= cs; o[14] *= cs; return o; };
      part(M.outer, MAT.silver, L0, [1, 1, 1]);
      part(M.mid, MAT.silver, L0, [1, 1, 1]);
      part(M.hub, MAT.silver, L0, [1, 1, 1]);
      part(M.back, MAT.steel, L0, [1, 1, 1]);
      part(M.lens, MAT.lens, scaleLocal(trs(v3(0, 0, 0.02), 0, 0, 0)), [0.095, 0.095, 0.06]);
      for (let b = 0; b < 4; b++) {
        const a = (45 + b * 90) * D2R;
        part(M.sphere, MAT.bead, scaleLocal(trs(v3(Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0.075), 0, 0, 0)), [0.028, 0.028, 0.028]);
      }
      for (let s = 0; s < 8; s++) {
        const a = (s * 45 + 22.5) * D2R, d = v3(Math.cos(a), Math.sin(a), 0);
        part(M.cyl, MAT.steel, scaleLocal(alongZ(vscale(d, 0.2), d)), [0.006, 0.006, 0.24]);
      }

      // Speaker: an abstract figure (navy body, lacquer head, silver face disc showing the facing)
      const spkIn = sm(1.35, 1.9, u);
      if (spkIn > 0.01) {
        const s = spkIn;
        const fd = v3(Math.cos(phi), 0, Math.sin(phi));
        items.push({ mesh: M.capsule, mat: MAT.navy, model: trs(v3(S[0], 0, S[2]), 0, -Math.PI / 2, 0), scale: [s, s, s] });
        items.push({ mesh: M.sphere, mat: MAT.navy, model: trs(v3(S[0], 0.98 * s, S[2]), 0, 0, 0), scale: [0.17 * s, 0.17 * s, 0.17 * s] });
        items.push({ mesh: M.mouth, mat: MAT.silver, model: alongZ(vadd(v3(S[0], 0.98 * s, S[2]), vscale(fd, 0.165 * s)), fd), scale: [s, s, s] });
      }

      // DOA needle from the array toward the speaker
      if (doa > 0.01) {
        const d = vnorm(v3(S[0] - A[0], 0, S[2] - A[2]));
        const p0 = v3(A[0], 0.2, A[2]);
        const len = 1.05 * doa;
        items.push({ mesh: M.cyl, mat: MAT.orange, model: alongZ(p0, d), scale: [0.02, 0.02, len] });
        items.push({ mesh: M.cone, mat: MAT.orange, model: alongZ(vadd(p0, vscale(d, len)), d), scale: [0.055 * doa, 0.055 * doa, 0.17 * doa] });
      }

      // Camera
      const K = [
        { e: v3(7.4, 1.15, 8.9), t: v3(0.95, 1.8, -0.1) },
        { e: v3(6.4, 3.3, 8.2), t: v3(0.9, 1.35, -0.3) },
        { e: v3(-0.8, 7.9, 8.6), t: v3(0.3, 0.3, 0.1) },
        { e: v3(2.6, 8.4, 7.6), t: v3(0.3, 0.2, 0.4) },
        { e: v3(0.9, 9.4, 8.3), t: v3(0.25, 0.15, 0.3) },
        { e: v3(0.6, 14.0, 10.5), t: v3(0.3, 0.0, 0.0) }
      ];
      let eye = vlerp(K[0].e, K[1].e, rel), tgt = vlerp(K[0].t, K[1].t, rel);
      eye = vlerp(eye, K[2].e, flat); tgt = vlerp(tgt, K[2].t, flat);
      eye = vlerp(eye, K[3].e, doa); tgt = vlerp(tgt, K[3].t, doa);
      eye = vlerp(eye, K[4].e, both); tgt = vlerp(tgt, K[4].t, both);
      eye = vlerp(eye, K[5].e, recede); tgt = vlerp(tgt, K[5].t, recede);
      // idle drift and pointer parallax (rotate eye around target)
      const drift = st.reduced ? 0 : Math.sin(t * 0.21) * 0.035;
      const yaw = drift + st.ppx * 0.07, pitch = st.ppy * 0.045;
      const off = vsub(eye, tgt);
      const cyw = Math.cos(yaw), syw = Math.sin(yaw);
      let o2 = v3(off[0] * cyw + off[2] * syw, off[1], -off[0] * syw + off[2] * cyw);
      const horiz = Math.hypot(o2[0], o2[2]);
      const el = Math.atan2(o2[1], horiz) + pitch, rad = Math.hypot(horiz, o2[1]);
      o2 = v3((o2[0] / horiz) * Math.cos(el) * rad, Math.sin(el) * rad, (o2[2] / horiz) * Math.cos(el) * rad);
      eye = vadd(tgt, o2);

      return { items, eye, tgt, S, A, mouth, phi, theta, field: flat * (1 - recede * 0.7), doaVis: doa * (1 - recede * 0.7), fade: recede * 0.55 };
    }

    // ---------- drawing ----------
    let raf = 0, last = 0, dirty = true, running = true, visible = true, lost = false;
    const ftimes = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 2 : 1.75);
      const cw = canvas.clientWidth || 1, ch = canvas.clientHeight || 1;
      const w = Math.max(1, Math.round(cw * dpr * st.scale)), h = Math.max(1, Math.round(ch * dpr * st.scale));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      st.w = cw; st.h = ch;
      st.layout = cw < 768 ? "mobile" : cw < 1100 ? "tablet" : "desktop";
      dirty = true;
    }

    function setMat(u, m, fade) {
      gl.uniform3fv(u.uBase, m.base); gl.uniform1f(u.uMetal, m.metal); gl.uniform1f(u.uRough, m.rough);
      gl.uniform1f(u.uClear, m.clear); gl.uniform1f(u.uTrans, m.trans); gl.uniform1f(u.uAlpha, m.alpha);
      gl.uniform1f(u.uEmit, m.emit); gl.uniform1f(u.uPat, m.pat); gl.uniform1f(u.uFade, fade);
    }
    function drawItem(u, it) {
      gl.uniformMatrix4fv(u.uModel, false, it.model);
      if (it.arc) {
        gl.uniform1i(u.uArc, 1); gl.uniform3fv(u.uArcP, it.arc); gl.uniform2fv(u.uProf, it.prof);
      } else {
        gl.uniform1i(u.uArc, 0); gl.uniform3fv(u.uScale, it.scale || [1, 1, 1]);
      }
      gl.bindVertexArray(it.mesh.vao);
      gl.drawElements(gl.TRIANGLES, it.mesh.count, it.mesh.type, 0);
    }

    function render() {
      if (lost) return;
      const T = THEMES[st.theme];
      const sc = scene();
      const W = canvas.width, H = canvas.height, aspect = W / H;

      // light
      const Ldir = vnorm(v3(0.5, -1.0, -0.42));
      const lc = vscale([1.0, 0.97, 0.92], T.key);
      const ctr = v3(0.6, 0.8, 0.2);
      const lightV = lookAt(vsub(ctr, vscale(Ldir, 14)), ctr, [0, 1, 0]);
      const LVP = mul(ortho(-7.5, 7.5, -7.5, 7.5, 1, 30), lightV);

      // shadow pass
      gl.bindFramebuffer(gl.FRAMEBUFFER, shFbo);
      gl.viewport(0, 0, SH, SH);
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(PD.p);
      gl.uniformMatrix4fv(PD.u.uVP, false, LVP);
      sc.items.forEach((it) => drawItem(PD.u, it));
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);

      // main pass
      gl.viewport(0, 0, W, H);
      gl.clearColor(T.bgS[0], T.bgS[1], T.bgS[2], 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const mob = st.layout === "mobile";
      let fov = (mob ? lerp(44, 58, sm(1, 2, st.u)) : st.layout === "tablet" ? 33 : 28) * D2R;
      let shiftX = mob ? 0 : st.layout === "tablet" ? 0.26 : 0.36;
      // Opening frame: keep the assembled sculpture (incl. shadow, drift and pointer parallax) right of the
      // hero text column. Its left edge sits SPAN·H left of the lens centre at a 28° lens (measured), scaling with 1/tan(fov/2).
      if (!mob && st.safe > 0) {
        const open = 1 - sm(0.3, 0.95, st.u);
        const SPAN = 0.47 * Math.tan(14 * D2R), MAXS = 0.66;
        let need = (st.safe + (SPAN / Math.tan(fov / 2)) * st.h - st.w / 2) / (st.w / 2);
        if (need > MAXS) {   // too narrow for this lens: widen it so the sculpture shrinks into the free area
          const span = Math.max(0.12, (st.w / 2 * (1 + MAXS) - st.safe) / st.h);
          fov = lerp(fov, Math.max(fov, 2 * Math.atan(SPAN / span)), open);
          need = MAXS;
        }
        shiftX = lerp(shiftX, Math.max(shiftX, need), open);
      }
      const shiftY = mob ? lerp(0.5, 0.56, sm(1, 2, st.u)) : lerp(-0.06, 0.02, sm(0, 1, st.u));
      const proj = perspective(fov, aspect, 0.1, 80, shiftX, shiftY);
      const VP = mul(proj, lookAt(sc.eye, sc.tgt, [0, 1, 0]));
      const u = P.u;
      gl.useProgram(P.p);
      gl.uniformMatrix4fv(u.uVP, false, VP);
      gl.uniformMatrix4fv(u.uLVP, false, LVP);
      gl.uniform3fv(u.uCam, sc.eye); gl.uniform3fv(u.uLdir, Ldir); gl.uniform3fv(u.uLcol, lc);
      gl.uniform3fv(u.uSky, T.sky); gl.uniform3fv(u.uBounce, T.bounce); gl.uniform3fv(u.uBgS, T.bgS); gl.uniform3fv(u.uRim, vscale(T.rim, T.dark ? 0.9 : 0.35));
      gl.uniform3fv(u.uDov, T.dov); gl.uniform3fv(u.uDoa, T.doa); gl.uniform3fv(u.uInk, T.ink);
      gl.uniform1f(u.uTime, st.t); gl.uniform1f(u.uGrain, T.grain); gl.uniform1f(u.uVig, T.vig); gl.uniform3fv(u.uShade, T.shade); gl.uniform1f(u.uDark, T.dark);
      gl.uniform2f(u.uRes, W, H); gl.uniform1f(u.uShTexel, 1 / SH);
      gl.uniform4f(u.uSpk, sc.mouth[0], sc.mouth[2], sc.phi, sc.field);
      gl.uniform4f(u.uArr, sc.A[0], sc.A[2], Math.atan2(Math.sin(sc.theta), Math.cos(sc.theta)), sc.doaVis);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shTex); gl.uniform1i(u.uShadow, 0);

      // backdrop
      gl.depthMask(false); gl.disable(gl.DEPTH_TEST);
      gl.uniform1i(u.uMode, 2);
      gl.uniformMatrix4fv(u.uModel, false, mat());
      gl.uniformMatrix4fv(u.uVP, false, mat());
      gl.uniform1i(u.uArc, 0); gl.uniform3fv(u.uScale, [1, 1, 1]);
      gl.bindVertexArray(M.screen.vao); gl.drawElements(gl.TRIANGLES, M.screen.count, M.screen.type, 0);
      gl.uniformMatrix4fv(u.uVP, false, VP);
      // ground
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
      gl.uniform1i(u.uMode, 1);
      drawItem(u, { mesh: M.quad, model: mat() });
      // opaque
      gl.uniform1i(u.uMode, 0);
      const trans = [];
      sc.items.forEach((it) => { if (it.mat.alpha < 1) trans.push(it); else { setMat(u, it.mat, sc.fade); drawItem(u, it); } });
      // translucent, back to front
      if (trans.length) {
        trans.forEach((it) => { const p = [it.model[12], it.model[13], it.model[14]]; it.dist = vdot(vsub(p, sc.eye), vsub(p, sc.eye)); });
        trans.sort((a, b) => b.dist - a.dist);
        gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
        trans.forEach((it) => { setMat(u, it.mat, sc.fade); drawItem(u, it); });
        gl.depthMask(true); gl.disable(gl.BLEND);
      }
      gl.bindVertexArray(null);
      dirty = false;
    }

    const animating = () => !st.reduced && running && visible && !document.hidden;
    function frame(now) {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!st.reduced) st.t += dt;
      // ease pointer
      st.ppx += (st.px - st.ppx) * Math.min(1, dt * 4);
      st.ppy += (st.py - st.ppy) * Math.min(1, dt * 4);
      render();
      // adaptive resolution
      if (dt) {
        ftimes.push(dt); if (ftimes.length > 40) ftimes.shift();
        if (ftimes.length === 40) {
          const avg = ftimes.reduce((a, b) => a + b, 0) / 40;
          if (avg > 0.026 && st.scale > 0.55) { st.scale = Math.max(0.55, st.scale * 0.85); ftimes.length = 0; resize(); }
        }
      }
      if (animating()) raf = requestAnimationFrame(frame);
    }
    function kick() {
      if (lost) return;
      if (animating()) { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
      else if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); });
    }

    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; if (raf) cancelAnimationFrame(raf); raf = 0; opts.onLost && opts.onLost(); });

    resize();
    render();

    return {
      setProgress(u) { if (Math.abs(u - st.u) > 1e-4) { st.u = u; dirty = true; kick(); } },
      setSafeLeft(px) { const v = Math.max(0, +px || 0); if (Math.abs(v - st.safe) > 0.5) { st.safe = v; kick(); } },
      setPointer(x, y) { st.px = clamp(x, -1, 1); st.py = clamp(y, -1, 1); kick(); },
      setTheme(t) { st.theme = t === "dark" ? "dark" : "light"; kick(); },
      setReduced(r) { st.reduced = Boolean(r); if (r) { st.ppx = st.px = 0; st.ppy = st.py = 0; } kick(); },
      setVisible(v) { visible = Boolean(v); if (!visible && raf) { cancelAnimationFrame(raf); raf = 0; } else kick(); },
      resize() { resize(); kick(); },
      wake() { kick(); },
      debug() { return { u: st.u, t: st.t, scale: st.scale, layout: st.layout, w: canvas.width, h: canvas.height }; },
      destroy() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
    };
  }

  window.SoundSculpture = { create };
})();
