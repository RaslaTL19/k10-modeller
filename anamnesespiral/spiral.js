// Anamnesespiralen – motor (WebGL1 + 2D-overlay, ingen afhængigheder, ingen netværkskald).
(function () {
"use strict";
var KUGLE_DATA = window.K10_SPIRAL_DATA;
function kugleStart(root             , opts                                                                                       )           {
  let DEAD = false; let RAFK = 0;
  const closeBtn = root.querySelector("#kgclose")                            ;
  if (closeBtn) closeBtn.onclick = () => { if (opts.onClose) opts.onClose(); };
  let onKeyK      = null; let RESZ      = null; const API      = {};
  try {

var D      = KUGLE_DATA, REG      = D.regions, RIDX      = {};
REG.forEach(function (r      , i      )      { RIDX[r[0]] = i; });
var SP      = D.spirals, NS      = SP.length;
var LATS      = [63, 45, 27, 9, -9, -27, -45, -63];          // stak-pladser (ikke kildebelagt bredde/tid, se note)
var HOLE      = 0.17, RW      = (1 - HOLE) / 8, TH      = 0.05;
var $      = function (id      )      { return root.querySelector("#" + id); };
var Q      = new URLSearchParams((opts.hash || "").replace(/^#/, ""));
var STILL      = Q.get("still") === "1";
var reduce      = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ------------------------------------------------------------------ state (én tilstand for 2D og 3D)
var S      = {
  active: 0, landscape: 0, order: "std", mode: "3d", illus: true, sound: false, expanded: false,
  runs: {},            // spiralId -> {asked:[{id,ans,t}], closed:false}
  sel: null,           // valgt item-id
  pins: [], score: [], spredt: 0, spredtGiven: false,
  clock: 210, started: false, ended: false, travelMsg: "",
  pending: null,       // skift-forespørgsel
  focus: null          // {type:'slice',i} | {type:'node',id} — assisterende, ikke låst
};
SP.forEach(function (s      )      { S.runs[s.id] = { asked: [], closed: false }; });
function run(sp      )      { return S.runs[(sp || SP[S.active]).id]; }
function item(sp      , id      )      { for (var i      = 0; i < sp.items.length; i++) if (sp.items[i].id === id) return sp.items[i]; return null; }
function asked(sp      , id      )      { var a      = S.runs[sp.id].asked; for (var i      = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }

// ------------------------------------------------------------------ Bayes-motor (samme som livestream: prior × LR ved «ja», renormalisér; populationsskift)
function odds(p      )      { p = Math.min(Math.max(p, 1e-9), 100 - 1e-9); return p / (100 - p); }
function posterior(sp      , list      )      {
  var base      = {}, tot      = 0; sp.dx.forEach(function (d      )      { base[d[0]] = d[2]; tot += d[2]; });
  sp.dx.forEach(function (d      )      { base[d[0]] = base[d[0]] * 100 / tot; });
  var prior0      = JSON.parse(JSON.stringify(base));
  list.forEach(function (a      )      { var it      = item(sp, a.id); if (a.ans === "ja" && it.sw) {
    var rest      = 0; for (var k in base) if (k !== it.sw.dx) rest += base[k];
    for (var k2 in base) base[k2] = (k2 === it.sw.dx) ? it.sw.prior : base[k2] * (100 - it.sw.prior) / rest; } });
  // klynge-regel: korrelerede fund tæller kun det stærkeste (max |log LR|) pr. diagnose
  var best      = {};
  list.forEach(function (a      )      { var it      = item(sp, a.id); if (a.ans !== "ja" || !it.lr) return;
    it.lr.forEach(function (l      )      { var key      = (it.cl || it.id) + "|" + l.dx; var cur      = best[key];
      if (!cur || Math.abs(Math.log(l.v)) > Math.abs(Math.log(cur.v))) best[key] = { v: l.v, dx: l.dx, id: it.id }; }); });
  var p      = JSON.parse(JSON.stringify(base)), used      = {};
  for (var key in best) { p[best[key].dx] *= best[key].v; used[best[key].id] = true; }
  var s      = 0; for (var k3 in p) s += p[k3]; for (var k4 in p) p[k4] = p[k4] * 100 / s;
  var E      = {}; for (var k5 in p) E[k5] = Math.log10(odds(p[k5]) / odds(prior0[k5]));
  return { p: p, E: E, used: used, prior: prior0 };
}
function engine(sp      )      {
  var list      = run(sp).asked.filter(function (a      )      { return a.ans; });
  var steps      = [], prev      = posterior(sp, []);
  for (var i      = 0; i < list.length; i++) {
    var cur      = posterior(sp, list.slice(0, i + 1)), it      = item(sp, list[i].id), targets      = [];
    if (list[i].ans === "ja") {
      if (it.sw) targets.push(it.sw.dx);
      if (it.lr) it.lr.forEach(function (l      )      { if (targets.indexOf(l.dx) < 0) targets.push(l.dx); });
    }
    targets.forEach(function (dx      )      { steps.push({ id: it.id, dx: dx, dE: cur.E[dx] - prev.E[dx] }); });
    prev = cur;
  }
  // uafhængige kildebelagte hits pr. diagnose (klynger tæller én gang)
  var hits      = {}, seen      = {};
  list.forEach(function (a      )      { var it      = item(sp, a.id); if (a.ans !== "ja") return;
    var tg      = []; if (it.sw) tg.push(it.sw.dx); if (it.lr) it.lr.forEach(function (l      )      { if (l.v > 1) tg.push(l.dx); });
    tg.forEach(function (dx      )      { var k      = (it.cl || it.id) + "|" + dx; if (!seen[k]) { seen[k] = 1; hits[dx] = (hits[dx] || 0) + 1; } }); });
  prev.steps = steps; prev.hits = hits; return prev;
}
function trin(E      )      { return E >= 1.3 ? 3 : E >= 0.7 ? 2 : E >= 0.3 ? 1 : 0; }
function weather(sp      , R      )      {
  // Motiv pr. diagnose KUN hvis kildelagt/valgt (sp.weather). Umappet førende dx → roligt landskab (neutral). Ingen fallback-motiv.
  if (!sp.real || !sp.dx.length) return { kind: "neutral" };
  var arr      = sp.dx.map(function (d      )      { return [d[0], R.E[d[0]]]; }).sort(function (a      , b      )      { return b[1] - a[1]; });
  var e1      = arr[0], e2      = arr[1];
  if (e1[1] < 0.3) return { kind: "neutral" };
  var typ      = function (dx      )      { return (sp.weather && sp.weather[dx]) || null; };
  var col      = function (dx      )      { var d      = sp.dx.filter(function (x      )      { return x[0] === dx; })[0]; return d && d[3] ? REG[RIDX[d[3]]][2] : "#868e96"; };
  if (e1[1] - e2[1] < 0.4) {
    var ta      = typ(e1[0]), tb      = typ(e2[0]); if (!ta && !tb) return { kind: "neutral" };
    return { kind: "blandet", a: { t: ta, lv: Math.min(1, trin(e1[1])), c: col(e1[0]) }, b: { t: tb, lv: Math.min(1, trin(e2[1])), c: col(e2[0]) } };
  }
  var t1      = typ(e1[0]); if (!t1) return { kind: "neutral" };
  var lv      = trin(e1[1]); if (lv === 3 && (R.hits[e1[0]] || 0) < 2) lv = 2;
  return { kind: "klar", a: { t: t1, lv: lv, c: col(e1[0]) } };
}

// ------------------------------------------------------------------ geometri (ring-ID fast; radial orden = visning)
function ord()      { return D.orders[S.order]; }
function dispRing(it      )      {
  if (S.order === "std") return it.ring;
  if (it.almen) return "almen";
  return D.orders.evid.map[it.ring] || it.ring;
}
function ringIdx(it      )      { return ord().rings.indexOf(dispRing(it)); }
function absLon(reg      )      { return reg ? RIDX[reg] * 360 / 14 : null; }
var ICE_LON      = 205;
function nodeLayout(sp      )      {
  var groups      = {}, out      = {};
  sp.items.forEach(function (it      )      {
    var thread      = S.order === "evid" && it.ice;
    var k      = thread ? "ice" : ringIdx(it) + "|" + (it.reg || "x"); (groups[k] = groups[k] || []).push(it);
  });
  var home      = absLon(sp.home);
  Object.keys(groups).forEach(function (k      )      {
    var g      = groups[k];
    g.forEach(function (it      , j      )      {
      var thread      = k === "ice", ri      = thread ? 3.5 : ringIdx(it), r      = HOLE + (ri + 0.5) * RW;
      var lon      = it.reg ? absLon(it.reg) - home : 180;
      if (thread) lon = ICE_LON;
      var step      = Math.min(40, 9 / r);
      out[it.id] = { r: r, lon: lon + (j - (g.length - 1) / 2) * step, ri: ri, thread: thread };
    });
  });
  return out;
}

// ------------------------------------------------------------------ mat4
function persp(f      , a      , n      , fa      )      { var t      = 1 / Math.tan(f / 2); return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0]; }
function mul(a      , b      )      { var o      = new Array(16); for (var i      = 0; i < 4; i++) for (var j      = 0; j < 4; j++) { var s      = 0; for (var k      = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
function look(e      , t      , u      )      {
  var z      = norm([e[0] - t[0], e[1] - t[1], e[2] - t[2]]), x      = norm(cross(u, z)), y      = cross(z, x);
  return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1];
}
function norm(v      )      { var l      = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
function cross(a      , b      )      { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function dot(a      , b      )      { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function model(ty      , sc      , rotDeg      )      { var c      = Math.cos(rotDeg * Math.PI / 180), s      = Math.sin(rotDeg * Math.PI / 180); return [c * sc, 0, -s * sc, 0, 0, 1, 0, 0, s * sc, 0, c * sc, 0, 0, ty, 0, 1]; }

// ------------------------------------------------------------------ WebGL-motor (AKS-mønster: normaler, Blinn-Phong, orbit/pan/zoom, klik-fokus)
var cam      = { yaw: 0.0, pitch: 0.62, dist: 3.6, tx: 0, ty: 0, tz: 0 }, camT      = { yaw: 0, pitch: 0.62, dist: 3.6, tx: 0, ty: 0, tz: 0 };
var CAM3D      = { yaw: 0.0, pitch: 0.62, dist: 3.6 };
var anim      = { two: 0, rot: 0, rotT: 0 };     // two: 0 = 3D, 1 = 2D (taget ud)
var gl     , prog     , U      = {}, BUF      = {}, VERTS      = 0, TRIS      = 0, glOk      = false, EYE      = [0, 0, 3.6];
var cv      = $("gl"), ov      = $("ov"), bg      = $("bg"), oc      = ov.getContext("2d"), bc      = bg.getContext("2d");
var W      = 0, H      = 0, dpr      = 1;

var VS_SRC      = "attribute vec3 aP,aN;uniform mat4 M,VP;uniform mat3 uN;varying vec3 vN,vW;void main(){vec4 w=M*vec4(aP,1.0);vW=w.xyz;vN=normalize(uN*aN);gl_Position=VP*w;}";
var FS_SRC      = "precision mediump float;uniform vec4 C;uniform vec3 uCam;uniform float uEmis;varying vec3 vN,vW;void main(){"
  + "vec3 n=normalize(vN);vec3 V=normalize(uCam-vW);"
  + "vec3 L=normalize(vec3(0.40,0.82,0.48));vec3 L2=normalize(vec3(-0.65,0.25,0.35));vec3 Lr=normalize(vec3(-0.15,0.20,-0.85));"
  + "vec3 H=normalize(L+V);float ndl=max(dot(n,L),0.0);float wrap=max(dot(n,L)*0.55+0.45,0.0);"
  + "float fill=0.22*max(dot(n,L2),0.0);float hemi=0.82+0.18*n.y;"
  + "float crevice=0.76+0.24*pow(max(dot(n,normalize(vec3(0.1,1.0,0.2))),0.0),0.55);"
  + "float ao=hemi*crevice*(0.88+0.12*wrap);float diff=(0.22+0.72*ndl+fill)*ao;"
  + "float spec=pow(max(dot(n,H),0.0),42.0)*0.28+pow(max(dot(n,H),0.0),12.0)*0.06;"
  + "float rim=pow(1.0-max(dot(n,V),0.0),2.0)*0.22;float back=pow(max(dot(n,Lr),0.0),1.4)*0.10;"
  + "vec3 col=C.rgb*diff+vec3(1.0,0.96,0.90)*spec+C.rgb*rim+vec3(0.08,0.10,0.13)*back;"
  + "col=mix(col,C.rgb,uEmis);gl_FragColor=vec4(col,C.a);}";

function initGL()      {
  try { gl = cv.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true, depth: true, preserveDrawingBuffer: true }); } catch (e     ) { gl = null; }
  if (!gl) { try { gl = cv.getContext("experimental-webgl", { alpha: true, antialias: false }); } catch (e2     ) { gl = null; } }
  if (!gl) return false;
  function sh(t      , src      )      { var s      = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS_SRC)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS_SRC)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
  gl.useProgram(prog);
  U.M = gl.getUniformLocation(prog, "M"); U.VP = gl.getUniformLocation(prog, "VP"); U.N = gl.getUniformLocation(prog, "uN");
  U.C = gl.getUniformLocation(prog, "C"); U.Cam = gl.getUniformLocation(prog, "uCam"); U.Emis = gl.getUniformLocation(prog, "uEmis");
  U.aP = gl.getAttribLocation(prog, "aP"); U.aN = gl.getAttribLocation(prog, "aN");
  var N      = 96, PI2      = Math.PI * 2;
  function push(arr      , p      , n      )      { arr.push(p[0], p[1], p[2], n[0], n[1], n[2]); }
  function annulus(a      , b      , y      , ny      , dash      )      {
    var v      = [], nrm      = [0, ny, 0], i     ;
    for (i = 0; i < N; i++) {
      if (dash && i % 2) continue;
      var t0      = i / N * PI2, t1      = (i + 1) / N * PI2;
      var p00      = [a * Math.sin(t0), y, a * Math.cos(t0)], p10      = [b * Math.sin(t0), y, b * Math.cos(t0)];
      var p01      = [a * Math.sin(t1), y, a * Math.cos(t1)], p11      = [b * Math.sin(t1), y, b * Math.cos(t1)];
      if (ny >= 0) { push(v, p00, nrm); push(v, p10, nrm); push(v, p11, nrm); push(v, p00, nrm); push(v, p11, nrm); push(v, p01, nrm); }
      else { push(v, p00, nrm); push(v, p11, nrm); push(v, p10, nrm); push(v, p00, nrm); push(v, p01, nrm); push(v, p11, nrm); }
    }
    return v;
  }
  function wallAt(r      , y0      , y1      , out      )      {
    var v      = [], i     ;
    for (i = 0; i < N; i++) {
      var t0      = i / N * PI2, t1      = (i + 1) / N * PI2;
      var s0      = Math.sin(t0), c0      = Math.cos(t0), s1      = Math.sin(t1), c1      = Math.cos(t1);
      var n0      = [out * s0, 0, out * c0], n1      = [out * s1, 0, out * c1];
      var a      = [r * s0, y0, r * c0], b      = [r * s0, y1, r * c0], c      = [r * s1, y1, r * c1], d      = [r * s1, y0, r * c1];
      if (out > 0) { push(v, a, n0); push(v, b, n0); push(v, c, n1); push(v, a, n0); push(v, c, n1); push(v, d, n1); }
      else { push(v, a, n0); push(v, c, n1); push(v, b, n0); push(v, a, n0); push(v, d, n1); push(v, c, n1); }
    }
    return v;
  }
  function bevel(r0      , r1      , y0      , y1      )      {
    var v      = [], i     ;
    for (i = 0; i < N; i++) {
      var t0      = i / N * PI2, t1      = (i + 1) / N * PI2;
      var s0      = Math.sin(t0), c0      = Math.cos(t0), s1      = Math.sin(t1), c1      = Math.cos(t1);
      var nx      = r1 - r0, ny      = y0 - y1, nrm0      = norm([s0 * (y0 - y1 + 0.02), 0.35, c0 * (y0 - y1 + 0.02)]);
      var nrm1      = norm([s1 * (y0 - y1 + 0.02), 0.35, c1 * (y0 - y1 + 0.02)]);
      var a      = [r0 * s0, y0, r0 * c0], b      = [r1 * s0, y1, r1 * c0], c      = [r1 * s1, y1, r1 * c1], d      = [r0 * s1, y0, r0 * c1];
      push(v, a, nrm0); push(v, b, nrm0); push(v, c, nrm1); push(v, a, nrm0); push(v, c, nrm1); push(v, d, nrm1);
    }
    return v;
  }
  for (var k      = 0; k < 8; k++) {
    var a      = HOLE + k * RW + 0.002, b      = HOLE + (k + 1) * RW - 0.002;
    mk("ring" + k, annulus(a, b, 0, 1, false).concat(annulus(a, b, -TH, -1, false)), gl.TRIANGLES);
  }
  mk("ringD", annulus(HOLE + 7 * RW + 0.002, 1.0, 0, 1, true).concat(annulus(HOLE + 7 * RW + 0.002, 1.0, -TH, -1, true)), gl.TRIANGLES);
  mk("hole", annulus(0, HOLE, 0, 1, false).concat(annulus(0, HOLE, -TH, -1, false)), gl.TRIANGLES);
  mk("base", annulus(0, 1.0, 0, 1, false).concat(annulus(0, 1.0, -TH, -1, false)), gl.TRIANGLES);
  mk("wall", wallAt(1.0, 0, -TH, 1).concat(bevel(1.0, 1.018, 0, -0.012)), gl.TRIANGLES);
  mk("wallIn", wallAt(HOLE, 0, -TH, -1), gl.TRIANGLES);
  var tk      = [];
  for (var r      = 0; r < 14; r++) {
    var ta      = (r * 360 / 14 - 360 / 28) * Math.PI / 180, up      = [0, 1, 0];
    push(tk, [HOLE * Math.sin(ta), 0.003, HOLE * Math.cos(ta)], up);
    push(tk, [Math.sin(ta), 0.003, Math.cos(ta)], up);
  }
  mk("ticks", tk, gl.LINES);
  var sw      = [], up1      = [0, 1, 0];
  [-60, -30, 30, 60].forEach(function (lat      )      {
    var y      = Math.sin(lat * Math.PI / 180), rr      = Math.cos(lat * Math.PI / 180);
    for (var i      = 0; i < 96; i++) {
      var t0      = i / 96 * PI2, t1      = (i + 1) / 96 * PI2;
      push(sw, [rr * Math.sin(t0), y, rr * Math.cos(t0)], up1);
      push(sw, [rr * Math.sin(t1), y, rr * Math.cos(t1)], up1);
    }
  });
  for (var m      = 0; m < 14; m++) {
    var la      = (m * 360 / 14 - 360 / 28) * Math.PI / 180;
    for (var j      = 0; j < 48; j++) {
      var b0      = -Math.PI / 2 + j / 48 * Math.PI, b1      = -Math.PI / 2 + (j + 1) / 48 * Math.PI;
      var p0      = [Math.cos(b0) * Math.sin(la), Math.sin(b0), Math.cos(b0) * Math.cos(la)];
      var p1      = [Math.cos(b1) * Math.sin(la), Math.sin(b1), Math.cos(b1) * Math.cos(la)];
      push(sw, p0, p0); push(sw, p1, p1);
    }
  }
  mk("wire", sw, gl.LINES);
  var eq      = []; BUF.eqR = [];
  for (var g      = 0; g < 14; g++) {
    var st      = eq.length / 6;
    for (var q      = 0; q < 10; q++) {
      var a0      = ((g - 0.5) * 360 / 14 + q * 360 / 140) * Math.PI / 180, a1      = ((g - 0.5) * 360 / 14 + (q + 1) * 360 / 140) * Math.PI / 180, R      = 1.012, h      = 0.03;
      var n0      = [Math.sin(a0), 0, Math.cos(a0)], n1      = [Math.sin(a1), 0, Math.cos(a1)];
      var A      = [R * n0[0], -h, R * n0[2]], B      = [R * n0[0], h, R * n0[2]], C      = [R * n1[0], h, R * n1[2]], D      = [R * n1[0], -h, R * n1[2]];
      push(eq, A, n0); push(eq, B, n0); push(eq, C, n1); push(eq, A, n0); push(eq, C, n1); push(eq, D, n1);
    }
    BUF.eqR.push([st, eq.length / 6 - st]);
  }
  mk("eq", eq, gl.TRIANGLES);
  // let skal af enhedskugle (glaskappe)
  var shv      = [], NLAT      = 20, NLON      = 40;
  for (var il      = 0; il < NLAT; il++) {
    var la0      = -Math.PI / 2 + il / NLAT * Math.PI, la1      = -Math.PI / 2 + (il + 1) / NLAT * Math.PI;
    var y0      = Math.sin(la0), y1      = Math.sin(la1), r0      = Math.cos(la0), r1      = Math.cos(la1);
    for (var io      = 0; io < NLON; io++) {
      var o0      = io / NLON * PI2, o1      = (io + 1) / NLON * PI2;
      var p00      = [r0 * Math.sin(o0), y0, r0 * Math.cos(o0)], p10      = [r0 * Math.sin(o1), y0, r0 * Math.cos(o1)];
      var p01      = [r1 * Math.sin(o0), y1, r1 * Math.cos(o0)], p11      = [r1 * Math.sin(o1), y1, r1 * Math.cos(o1)];
      push(shv, p00, p00); push(shv, p01, p01); push(shv, p11, p11); push(shv, p00, p00); push(shv, p11, p11); push(shv, p10, p10);
    }
  }
  mk("shell", shv, gl.TRIANGLES);
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  return true;
}
function mk(name      , arr      , mode      )      {
  var b      = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW);
  BUF[name] = { b: b, n: arr.length / 6, mode: mode };
  VERTS += arr.length / 6; if (mode === gl.TRIANGLES) TRIS += arr.length / 18;
}
function nmat(M      )      {
  var inv      = 1 / (Math.hypot(M[0], M[1], M[2]) || 1);
  return [M[0] * inv * inv, M[1] * inv * inv, M[2] * inv * inv, M[4], M[5], M[6], M[8] * inv * inv, M[9] * inv * inv, M[10] * inv * inv];
}
function draw(name      , M      , col      , a      , emis      , first      , count      )      {
  var o      = BUF[name]; gl.bindBuffer(gl.ARRAY_BUFFER, o.b);
  gl.enableVertexAttribArray(U.aP); gl.vertexAttribPointer(U.aP, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(U.aN); gl.vertexAttribPointer(U.aN, 3, gl.FLOAT, false, 24, 12);
  gl.uniformMatrix4fv(U.M, false, M); gl.uniformMatrix3fv(U.N, false, nmat(M));
  gl.uniform4f(U.C, col[0], col[1], col[2], a); gl.uniform1f(U.Emis, emis || 0);
  gl.drawArrays(o.mode, first || 0, count || o.n);
}
function hex(h      , mixW      )      { var c      = [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; mixW = mixW || 0; return c.map(function (v      )      { return v + (1 - v) * mixW; }); }

// slice-transform (fælles for GL og overlay)
function sliceT(i      )      {
  var lat      = LATS[i] * Math.PI / 180, y      = Math.sin(lat), rho      = Math.cos(lat), t      = anim.two;
  if (i === S.active) return { y: y * (1 - t), sc: rho + (1 - rho) * t, a: 1 };
  return { y: y, sc: rho, a: 1 - t };
}
var VP      = null;
function eyeOf()      {
  var p      = cam.pitch, cp      = Math.cos(p), dd      = distUsed();
  return [cam.tx + Math.sin(cam.yaw) * cp * dd, cam.ty + Math.sin(p) * dd, cam.tz + Math.cos(cam.yaw) * cp * dd];
}
function distUsed()      {
  var aspect      = Math.max(0.3, W / Math.max(1, H)), fov      = 38 * Math.PI / 180;
  var dd      = cam.dist * Math.max(1, 1.1 / aspect) * 1.22;
  if (!S.focus) {
    var need      = 1.48 / Math.tan(fov / 2);
    need = Math.max(need, 1.48 / (Math.tan(fov / 2) * aspect));
    if (dd < need) dd = need;
  }
  return dd;
}
function camVP()      {
  var aspect      = Math.max(0.3, W / Math.max(1, H)), fov      = 38 * Math.PI / 180;
  EYE = eyeOf();
  var up      = [-Math.sin(cam.pitch) * Math.sin(cam.yaw), Math.cos(cam.pitch), -Math.sin(cam.pitch) * Math.cos(cam.yaw)];
  return mul(persp(fov, aspect, 0.08, 30), look(EYE, [cam.tx, cam.ty, cam.tz], up));
}
function proj(x      , y      , z      )      {
  var m      = VP, cx      = m[0] * x + m[4] * y + m[8] * z + m[12], cy      = m[1] * x + m[5] * y + m[9] * z + m[13], cw      = m[3] * x + m[7] * y + m[11] * z + m[15];
  return [(cx / cw * 0.5 + 0.5) * W, (1 - (cy / cw * 0.5 + 0.5)) * H, cw];
}
function wpos(i      , r      , lonDeg      , lift      )      { var T      = sliceT(i), a      = lonDeg * Math.PI / 180; return [r * T.sc * Math.sin(a), T.y + (lift || 0.004), r * T.sc * Math.cos(a)]; }

function renderGL()      {
  if (!glOk) return;
  gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix4fv(U.VP, false, VP);
  gl.uniform3f(U.Cam, EYE[0], EYE[1], EYE[2]);
  var rot      = -anim.rot, t      = anim.two, O      = ord().rings;
  var list      = []; for (var i      = 0; i < NS; i++) list.push(i);
  list.sort(function (a      , b      )      { return (a === S.active ? 1 : 0) - (b === S.active ? 1 : 0); });
  var foc      = S.focus && S.focus.type === "slice" ? S.focus.i : (S.focus && S.focus.type === "node" ? S.active : -1);
  list.forEach(function (i      )      {
    var sp      = SP[i], T      = sliceT(i); if (T.a < 0.02) return;
    var act      = i === S.active, ghost      = !sp.real, M      = model(T.y, T.sc, rot);
    var dim      = act ? 0 : (foc === i ? 0.15 : 0.42), a      = (ghost ? 0.28 : act ? 1 : (foc === i ? 0.9 : 0.78)) * T.a;
    gl.depthMask(a > 0.95); gl.disable(gl.CULL_FACE);
    if (act || foc === i) { var Mh      = model(T.y, T.sc * 1.04, rot); draw("base", Mh, hex("#fcc419"), act ? 0.55 : 0.35, 0.2); draw("wall", Mh, hex("#fcc419"), 1, 0.15); }
    if (!ghost) { draw("wall", M, hex(act ? "#2c2c30" : "#1d1d1f", act ? 0 : 0.25), a, 0); draw("wallIn", M, hex("#d8d0c4"), a * 0.9, 0); }
    for (var k      = 0; k < 8; k++) { var col      = hex(D.rings[O[k]][2], ghost ? 0.55 : dim); if (k === 7) draw("ringD", M, col, a * 0.9, 0); else draw("ring" + k, M, col, a, 0); }
    draw("hole", M, hex("#fffdf6"), a, 0);
    if (act) { gl.depthMask(false); draw("ticks", model(T.y + 0.002, T.sc, rot), hex("#ffffff"), 0.9, 1); }
  });
  gl.depthMask(false);
  var ga      = 1 - t;
  if (ga > 0.02) {
    draw("wire", model(0, 1, rot), hex("#d8dee8"), 0.28 * ga, 0.55);
    for (var g      = 0; g < 14; g++) draw("eq", model(0, 1, rot), hex(REG[g][2]), 0.92 * ga, 0, BUF.eqR[g][0], BUF.eqR[g][1]);
    draw("shell", model(0, 1.002, rot), hex("#c8d4ee"), 0.07 * ga, 0.2);
  }
  gl.depthMask(true);
}

// ------------------------------------------------------------------ overlay (vektorer, noder, labels – som AKS' HTML-label-lag)
var NODEPOS      = [];
function arrow(x0      , y0      , x1      , y1      , col      , w      , dash      )      {
  var a      = Math.atan2(y1 - y0, x1 - x0), h      = 8 + w * 1.5;
  oc.strokeStyle = col; oc.fillStyle = col; oc.lineWidth = w; oc.setLineDash(dash || []); oc.lineCap = "round";
  oc.beginPath(); oc.moveTo(x0, y0); oc.lineTo(x1 - h * 0.7 * Math.cos(a), y1 - h * 0.7 * Math.sin(a)); oc.stroke(); oc.setLineDash([]);
  oc.beginPath(); oc.moveTo(x1, y1); oc.lineTo(x1 - h * Math.cos(a) + h * 0.55 * Math.sin(a), y1 - h * Math.sin(a) - h * 0.55 * Math.cos(a));
  oc.lineTo(x1 - h * Math.cos(a) - h * 0.55 * Math.sin(a), y1 - h * Math.sin(a) + h * 0.55 * Math.cos(a)); oc.closePath(); oc.fill();
}
function label(t      , x      , y      , col      , size      , align      , bgc      )      {
  oc.font = "800 " + (size || 12) + "px Nunito, system-ui, sans-serif"; oc.textAlign = align || "left"; oc.textBaseline = "middle";
  var tw      = oc.measureText(t).width, al      = align || "left", x0      = al === "left" ? x : al === "right" ? x - tw : x - tw / 2;
  if (x0 < 4) x += 4 - x0; else if (x0 + tw > W - 4) x -= x0 + tw - (W - 4);
  if (y < 10) y = 10; else if (y > H - 10) y = H - 10;
  oc.lineWidth = 4; oc.strokeStyle = bgc || "rgba(255,255,255,.92)"; oc.lineJoin = "round"; oc.strokeText(t, x, y); oc.fillStyle = col || "#1d1d1f"; oc.fillText(t, x, y);
}
function renderOverlay(R      )      {
  oc.setTransform(dpr, 0, 0, dpr, 0, 0); oc.clearRect(0, 0, W, H);
  var sp      = SP[S.active], t      = anim.two, rot      = anim.rot, O      = ord().rings;
  var L      = nodeLayout(sp), A      = S.active, OFF      = absLon(sp.home) - rot;
  // 3D-ramme: N/S, ækvator-regioner, snit-labels, 🧪-illustration
  if (t < 0.98) {
    var ga      = 1 - t; oc.globalAlpha = ga;
    var n      = proj(0, 1.08, 0), s      = proj(0, -1.1, 0);
    label("▲ N · tidskritisk (rød ⏱)", n[0] - 14, n[1] - 10, "#c92a2a", 12, "right");
    label("▽ S · ikke tidskritisk", s[0] + 18, s[1] + 14, "#1c7ed6", 12, "left");
    REG.forEach(function (r      , g      )      { var lo      = (g * 360 / 14 - rot) * Math.PI / 180, p      = proj(1.12 * Math.sin(lo), 0, 1.12 * Math.cos(lo)); if (Math.cos(lo - cam.yaw) < -0.2) return;
      oc.font = "15px 'Noto Color Emoji', sans-serif"; oc.textAlign = "center"; oc.textBaseline = "middle"; oc.fillText(r[1], p[0], p[1]); });
    for (var i      = 0; i < NS; i++) { var T      = sliceT(i), spi      = SP[i], left      = null;
      for (var a      = 0; a < 24; a++) { var ang      = a / 24 * 2 * Math.PI, q      = proj(T.sc * Math.sin(ang), T.y, T.sc * Math.cos(ang)); if (!left || q[0] < left[0]) left = q; }
      label((spi.real ? "" : "👻 ") + spi.label + (i === A ? " ◀" : ""), left[0] - 8, left[1], i === A ? "#1d1d1f" : (spi.real ? "#495057" : "#868e96"), i === A ? 13 : 11.5, "right"); }
    var ac0      = proj.apply(null, wpos(A, 0, 0)), ac1      = proj.apply(null, wpos(A, 1, 0)), actR      = Math.hypot(ac1[0] - ac0[0], ac1[1] - ac0[1]) || 40;
    if (S.illus) D.illus.forEach(function (d      )      { var la      = d.lat * Math.PI / 180, lo      = d.lon * Math.PI / 180, p      = proj(Math.cos(la) * Math.sin(lo) * 1.18, Math.sin(la), Math.cos(la) * Math.cos(lo));
      oc.strokeStyle = d.col; oc.lineWidth = 3; oc.setLineDash([4, 3]); oc.fillStyle = "#fff"; oc.beginPath(); oc.moveTo(p[0], p[1] - 10); oc.lineTo(p[0] + 8, p[1]); oc.lineTo(p[0], p[1] + 10); oc.lineTo(p[0] - 8, p[1]); oc.closePath(); oc.fill(); oc.stroke(); oc.setLineDash([]);
      if (Math.hypot(p[0] - ac0[0], p[1] - ac0[1]) > actR + 16) {
        var ilx      = p[0] + 12, ily      = p[1], ial      = "left";
        if (d.lat < -40) { ilx = p[0] - 14; ily = p[1] + 2; ial = "right"; }
        label(d.txt, ilx, ily, d.col, 11.5, ial);
      } });
    oc.globalAlpha = 1;
  }
  // 2D: ringetiketter + regioner om randen
  if (t > 0.5) {
    oc.globalAlpha = Math.min(1, (t - 0.5) * 2);
    // Ringnavne sidder på journal-radiusen (drawJournalRadius), ikke som en lodret stak her.
    REG.forEach(function (rr      , g      )      { var lo      = g * 360 / 14 - rot, p3      = proj.apply(null, wpos(A, 1.09, lo, 0.004)); oc.fillStyle = rr[2]; oc.beginPath(); oc.arc(p3[0], p3[1], 12, 0, 7); oc.fill();
      oc.font = "13px 'Noto Color Emoji', sans-serif"; oc.textAlign = "center"; oc.textBaseline = "middle"; oc.fillText(rr[1], p3[0], p3[1] + 1); });
    oc.globalAlpha = 1;
  }
  if (S.order === "evid" && sp.items.some(function (x      )      { return x.ice; })) { var a0      = proj.apply(null, wpos(A, HOLE, ICE_LON + OFF)), a1      = proj.apply(null, wpos(A, 1, ICE_LON + OFF));
    oc.strokeStyle = "#1d1d1f"; oc.lineWidth = 2.5; oc.setLineDash([2, 6]); oc.beginPath(); oc.moveTo(a0[0], a0[1]); oc.lineTo(a1[0], a1[1]); oc.stroke(); oc.setLineDash([]);
    label("💬 ICE-tråd", a1[0], a1[1] - 10, "#1d1d1f", 11, "center"); }
  if (!sp.real) { var c      = proj.apply(null, wpos(A, 0, 0)); label("👻 spøgelsesetage · ingen kildebelagte spørgsmål/LR 🔍", c[0], c[1], "#495057", 13, "center"); }
  // diagnose-markører (retning efter A1 🧠 · bredde/tid ikke placeret)
  var mk      = {};
  sp.dx.forEach(function (d      )      { if (!d[3]) return; var tgt      = sp.items.some(function (it      )      { return (it.sw && it.sw.dx === d[0]) || (it.lr && it.lr.some(function (l      )      { return l.dx === d[0]; })); }); if (!tgt) return;
    var same      = sp.dx.filter(function (x      )      { return x[3] === d[3] && x[0] !== d[0] && sp.items.some(function (it      )      { return it.lr && it.lr.some(function (l      )      { return l.dx === x[0]; }); }); });
    var off      = same.length ? (sp.dx.indexOf(d) > sp.dx.indexOf(same[0]) ? 9 : -9) : 0;
    var lo      = absLon(d[3]) - absLon(sp.home) + off + OFF, p      = proj.apply(null, wpos(A, t > 0.5 ? 1.0 : 1.12, lo, 0.006)); mk[d[0]] = { p: p, lo: lo };
    var col      = REG[RIDX[d[3]]][2]; oc.strokeStyle = col; oc.lineWidth = 3; oc.fillStyle = "#fff"; oc.beginPath(); oc.moveTo(p[0], p[1] - 9); oc.lineTo(p[0] + 7, p[1]); oc.lineTo(p[0], p[1] + 9); oc.lineTo(p[0] - 7, p[1]); oc.closePath(); oc.fill(); oc.stroke();
    if (t > 0.5) label("◇ " + d[1].replace(/ \(.*\)/, ""), p[0] + 10, p[1] + 14, col, 11);
  });
  // tendensvektorer (kun kildebelagt LR/populationsskift; længde ∝ ΔE)
  var Lp      = {}; sp.items.forEach(function (it      )      { var q      = L[it.id]; Lp[it.id] = proj.apply(null, wpos(A, q.r, q.lon + OFF)); });
  var nE      = 0;
  R.steps.forEach(function (st      )      {
    var a      = Lp[st.id], m      = mk[st.dx]; if (!a || !m || Math.abs(st.dE) < 0.01) return;
    var dx      = m.p[0] - a[0], dy      = m.p[1] - a[1], len      = Math.hypot(dx, dy) || 1, sc      = Math.min(1, (0.25 + 0.55 * Math.abs(st.dE)));
    var col      = st.dE > 0 ? "#c92a2a" : "#1c7ed6", w      = 2.5 + 2.8 * Math.min(1.6, Math.abs(st.dE));
    oc.globalAlpha = 0.5; oc.strokeStyle = col; oc.lineWidth = 1.2; oc.setLineDash([2, 5]); oc.beginPath(); oc.moveTo(a[0], a[1]); oc.lineTo(m.p[0], m.p[1]); oc.stroke(); oc.setLineDash([]); oc.globalAlpha = 1;
    if (st.dE > 0) arrow(a[0], a[1], a[0] + dx * sc, a[1] + dy * sc, col, w); else arrow(a[0], a[1], a[0] - dx / len * 40 * sc, a[1] - dy / len * 40 * sc, col, w, [5, 4]);
    if (t > 0.5 && (S.sel === st.id || true)) { label("E " + fmt(st.dE), a[0] + dx * sc * 0.55 + (nE % 2 ? -10 : 10), a[1] + dy * sc * 0.55 - 6, col, 11, nE % 2 ? "right" : "left"); nE++; }
  });
  // broer (🏮 langs randen mod anden længdegrad, ingen E)
  run(sp).asked.forEach(function (a      )      { var it      = item(sp, a.id); if (!it.bridge || a.ans !== "ja") return;
    var l0      = L[it.id].lon + OFF, l1      = absLon(it.bridge.reg) - absLon(sp.home) + OFF; if (Math.abs(l1 - l0) < 1) l1 += 30;
    oc.strokeStyle = "#fcc419"; oc.lineWidth = 5; oc.setLineDash([3, 8]); oc.lineCap = "round"; oc.beginPath();
    for (var q      = 0; q <= 24; q++) { var lo      = l0 + (l1 - l0) * q / 24, pp      = proj.apply(null, wpos(A, 1.03, lo, 0.01)); if (q) oc.lineTo(pp[0], pp[1]); else oc.moveTo(pp[0], pp[1]); }
    oc.stroke(); oc.setLineDash([]); var e      = proj.apply(null, wpos(A, 1.03, l1, 0.01));
    oc.font = "20px 'Noto Color Emoji', sans-serif"; oc.textAlign = "center"; oc.textBaseline = "middle"; oc.fillText("🏮", e[0], e[1]);
    var ti      = SP.map(function (x      )      { return x.id; }).indexOf(it.bridge.to);
    if (ti >= 0 && t < 0.5) { var T2      = sliceT(ti), pe      = proj(-T2.sc * 0.2, T2.y, T2.sc * 0.9); oc.strokeStyle = "#fcc419"; oc.lineWidth = 2; oc.setLineDash([2, 6]); oc.beginPath(); oc.moveTo(e[0], e[1]); oc.lineTo(pe[0], pe[1]); oc.stroke(); oc.setLineDash([]); }
  });
  // spor (spillerens rækkefølge) og bedste sti på slutskærm
  var trace      = run(sp).asked.map(function (a      )      { return Lp[a.id]; });
  if (trace.length > 1) { oc.strokeStyle = "rgba(29,29,31,.75)"; oc.lineWidth = 2; oc.setLineDash([3, 6]); oc.beginPath(); trace.forEach(function (p      , i      )      { if (i) oc.lineTo(p[0], p[1]); else oc.moveTo(p[0], p[1]); }); oc.stroke(); oc.setLineDash([]); }
  if (S.ended && sp.real) { var best      = bestPath(sp).map(function (it      )      { return Lp[it.id]; }); oc.strokeStyle = "#e8a400"; oc.lineWidth = 3; oc.beginPath(); best.forEach(function (p      , i      )      { if (i) oc.lineTo(p[0], p[1]); else oc.moveTo(p[0], p[1]); }); oc.stroke(); }

var J_LON      = 90;
var J_NAME      = { kerne: "Kerne", moenster: "Mønster", organ: "Øvrige organsystemer", disp: "Dispositioner", medicin: "Medicinliste", kram: "KRAM", psyke: "Psyke + ICE", pre: "Før du går ind", almen: "Almen & alarm", baggrund: "Baggrund", livsstil: "KRAM + funktion", psyke_e: "Psyke · socialt" };
function drawPencil(x      , y      , ang      , sc      )      {
  oc.save(); oc.translate(x, y); oc.rotate(ang); oc.scale(sc, sc);
  oc.lineJoin = "round"; oc.lineCap = "round";
  oc.strokeStyle = "rgba(255,255,255,.95)"; oc.lineWidth = 3.6;
  oc.beginPath(); oc.moveTo(-8, -2.3); oc.lineTo(5, -2.3); oc.lineTo(9.2, 0); oc.lineTo(5, 2.3); oc.lineTo(-8, 2.3); oc.closePath(); oc.stroke();
  oc.fillStyle = "#f4d35e"; oc.strokeStyle = "#3d2b1f"; oc.lineWidth = 1.15;
  oc.beginPath(); oc.moveTo(-7.2, -2); oc.lineTo(4.2, -2); oc.lineTo(4.2, 2); oc.lineTo(-7.2, 2); oc.closePath(); oc.fill(); oc.stroke();
  oc.fillStyle = "#e8c39e"; oc.beginPath(); oc.moveTo(4.2, -2); oc.lineTo(8.5, 0); oc.lineTo(4.2, 2); oc.closePath(); oc.fill(); oc.stroke();
  oc.fillStyle = "#2b2118"; oc.beginPath(); oc.moveTo(6.7, -0.7); oc.lineTo(8.5, 0); oc.lineTo(6.7, 0.7); oc.closePath(); oc.fill();
  oc.fillStyle = "#d9480f"; oc.beginPath(); oc.rect(-8.3, -2, 1.7, 4); oc.fill(); oc.stroke();
  oc.fillStyle = "#ced4da"; oc.beginPath(); oc.rect(-6.6, -2, 1.15, 4); oc.fill(); oc.stroke();
  oc.restore();
}
function pickJournalLon()      {
  var A      = S.active, best      = 0, bestScore      = -1e9, lo     ;
  for (lo = 0; lo < 360; lo += 5) {
    var a      = proj.apply(null, wpos(A, 0.02, lo, 0.012)), b      = proj.apply(null, wpos(A, 1.05, lo, 0.012));
    var dx      = b[0] - a[0], dy      = b[1] - a[1], len      = Math.hypot(dx, dy); if (len < 28) continue;
    var midX      = (a[0] + b[0]) / 2, midY      = (a[1] + b[1]) / 2;
    if (midX < 40 || midX > W - 40) continue;
    var room      = Math.min(a[1], b[1], H - a[1], H - b[1], a[0], b[0], W - a[0], W - b[0]);
    var score      = Math.abs(dy) * 2.2 + len * 0.45 + Math.max(0, room) * 0.4;
    if (score > bestScore) { bestScore = score; best = lo; }
  }
  return best;
}
function jLabel(t      , x      , y      , align      , ink      , halo      , fsz      )      {
  oc.font = "800 " + fsz + "px Nunito, system-ui, sans-serif"; oc.textAlign = align; oc.textBaseline = "middle";
  oc.lineWidth = 5; oc.strokeStyle = halo; oc.lineJoin = "round"; oc.strokeText(t, x, y); oc.fillStyle = ink; oc.fillText(t, x, y);
}
function drawJournalRadius()      {
  var O      = ord().rings, A      = S.active, t      = anim.two, three      = t < 0.5;
  var lo      = pickJournalLon();
  var p0      = proj.apply(null, wpos(A, 0, lo, 0.012)), p1      = proj.apply(null, wpos(A, 1.05, lo, 0.012));
  var dx      = p1[0] - p0[0], dy      = p1[1] - p0[1], len      = Math.hypot(dx, dy); if (len < 8) return;
  var ang      = Math.atan2(dy, dx), ux      = dx / len, uy      = dy / len, px      = -uy, py      = ux;
  // etiketterne til den side med mest plads (vandret tekst, ét navn pr. ring)
  var midX      = (p0[0] + p1[0]) / 2, test      = 36;
  if (midX + px * test < 8 || midX + px * test > W - 8) { px = -px; py = -py; }
  // I 3D: hold etiketterne til højre for skiven, væk fra etage-navnene til venstre.
  if (three && px < 0 && midX - px * 48 < W - 16) { px = -px; py = -py; }
  oc.save(); oc.lineCap = "butt"; oc.lineJoin = "miter"; oc.setLineDash([]);
  oc.strokeStyle = three ? "rgba(255,243,191,.96)" : "rgba(255,255,255,.96)"; oc.lineWidth = three ? 7.6 : 6.2;
  oc.beginPath(); oc.moveTo(p0[0], p0[1]); oc.lineTo(p1[0], p1[1]); oc.stroke();
  oc.strokeStyle = "#3d2b1f"; oc.lineWidth = three ? 3.3 : 2.5;
  oc.beginPath(); oc.moveTo(p0[0], p0[1]); oc.lineTo(p1[0], p1[1]); oc.stroke();
  oc.strokeStyle = "#f8f1d0"; oc.lineWidth = 0.9;
  oc.beginPath(); oc.moveTo(p0[0], p0[1]); oc.lineTo(p1[0], p1[1]); oc.stroke();
  var sc      = three ? 1.45 : 1.25, fsz      = three ? 13.5 : 12, off      = three ? 16 : 32;
  var ink      = three ? "#fff8e1" : "#3d2b1f", halo      = three ? "rgba(20,16,40,.92)" : "rgba(255,255,255,.95)";
  var al      = three ? "right" : (px > 0.15 ? "left" : px < -0.15 ? "right" : "center");
  var minGap      = fsz + 6, i     , ySign      = uy >= 0 ? 1 : -1;
  var pts      = [];
  for (i = 0; i < O.length; i++) {
    var rr      = HOLE + (i + 0.5) * RW, pk      = proj.apply(null, wpos(A, rr, lo, 0.016));
    pts.push({ p: pk, name: J_NAME[O[i]] || (D.rings[O[i]] ? D.rings[O[i]][1] : O[i]) });
  }
  var labs      = pts.map(function (s      )      { return { x: s.p[0] + px * off, y: s.p[1] + py * off, name: s.name, p: s.p }; });
  for (i = 1; i < labs.length; i++) {
    var vy      = (labs[i].y - labs[i - 1].y) * ySign;
    if (vy < minGap) labs[i].y += ySign * (minGap - vy);
  }
  function blocked(x      , y      )      {
    var j     , q     , it     ;
    for (j = 0; j < sp.items.length; j++) { it = sp.items[j]; q = Lp[it.id]; if (q && Math.hypot(q[0] - x, q[1] - y) < 22) return true; }
    return false;
  }
  for (i = 0; i < labs.length; i++) {
    var step      = 0;
    while (step < 6 && blocked(labs[i].x, labs[i].y)) { labs[i].x += px * 8; labs[i].y += py * 8; step++; }
  }
  for (i = 0; i < pts.length; i++) {
    drawPencil(pts[i].p[0], pts[i].p[1], ang, sc);
    var L      = labs[i], gap      = Math.hypot(L.x - pts[i].p[0], L.y - pts[i].p[1]);
    if (gap > off + 6) {
      oc.strokeStyle = three ? "rgba(255,243,191,.85)" : "rgba(61,43,31,.55)"; oc.lineWidth = 1;
      oc.beginPath(); oc.moveTo(pts[i].p[0] + px * 8, pts[i].p[1] + py * 8); oc.lineTo(L.x, L.y); oc.stroke();
    }
    jLabel(L.name, L.x, L.y, al, ink, halo, fsz);
  }
  var pe      = labs[labs.length - 1];
  jLabel("journalstruktur", pe.x + ux * (fsz + 8), pe.y + uy * (fsz + 8), al, ink, halo, three ? 11.5 : 10.5);
  oc.restore();
}
  drawJournalRadius();
  // noder (3D: skjul hvis aktivt snit er for lille på skærmen, så de ikke bunker)
  NODEPOS = [];
  var showNodes      = t > 0.5 || (function ()      {
    var minX      = 1e9, maxX      = -1e9, minY      = 1e9, maxY      = -1e9, a     ;
    for (a = 0; a < 24; a++) { var q      = proj.apply(null, wpos(A, 1, a * 15, 0)); if (q[0] < minX) minX = q[0]; if (q[0] > maxX) maxX = q[0]; if (q[1] < minY) minY = q[1]; if (q[1] > maxY) maxY = q[1]; }
    var minor      = Math.min(maxX - minX, maxY - minY), close      = 0, ids      = sp.items, i     , j     ;
    for (i = 0; i < ids.length; i++) for (j = i + 1; j < ids.length; j++) { var a      = Lp[ids[i].id], b      = Lp[ids[j].id]; if (a && b && Math.hypot(a[0] - b[0], a[1] - b[1]) < 16) close++; }
    return minor > 88 && close < 3;
  })();
  sp.items.forEach(function (it      )      {
    var p      = Lp[it.id], a      = asked(sp, it.id), r      = t > 0.5 ? 11 : 7;
    if (!showNodes) { NODEPOS.push({ id: it.id, x: p[0], y: p[1] }); return; }
    var fill      = !a ? "#ffffff" : it.low ? "#adb5bd" : a.ans === "nej" ? "#74c0fc" : a.ans === "ja" ? "#2b8a3e" : "#ffe066";
    if (S.sel === it.id) { oc.strokeStyle = "#fcc419"; oc.lineWidth = 4; oc.setLineDash([4, 3]); oc.beginPath(); oc.arc(p[0], p[1], r + 7, 0, 7); oc.stroke(); oc.setLineDash([]); }
    oc.fillStyle = fill; oc.strokeStyle = (!a && it.ring === "kerne" && it.t === "r") ? "#c92a2a" : "#1d1d1f"; oc.lineWidth = (!a && it.ring === "kerne" && it.t === "r") ? 3.2 : 2.2;
    oc.beginPath(); oc.arc(p[0], p[1], r, 0, 7); oc.fill(); oc.stroke();
    if (a && t > 0.5) { var n      = run(sp).asked.indexOf(a) + 1; oc.fillStyle = a.ans === "ja" ? "#fff" : "#1d1d1f"; oc.font = "900 11px Nunito, sans-serif"; oc.textAlign = "center"; oc.textBaseline = "middle"; oc.fillText(n, p[0], p[1] + 0.5); }
    if (it.pull && t > 0.5) label("↙", p[0] - r - 6, p[1] - r, "#1d1d1f", 12, "center");
    NODEPOS.push({ id: it.id, x: p[0], y: p[1] });
  });
  // 3D-stak: kun det aktive snits noder (ikke-aktive skjules for at undgå bunke)
}

function roundRect(x      , y      , w      , h      , r      )      { oc.beginPath(); oc.moveTo(x + r, y); oc.arcTo(x + w, y, x + w, y + h, r); oc.arcTo(x + w, y + h, x, y + h, r); oc.arcTo(x, y + h, x, y, r); oc.arcTo(x, y, x + w, y, r); oc.closePath(); }
function shortName(id      )      { return ({ kerne: "Kerne", moenster: "Mønster", organ: "Organsystemer", disp: "Dispositioner", medicin: "Medicinliste", kram: "KRAM", psyke: "Psyke + ICE", pre: "Før du går ind", almen: "Almen & alarm", baggrund: "Baggrund", livsstil: "KRAM + funktion", psyke_e: "Psyke · socialt" }       )[id]; }
function fmt(v      )      { return (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(2).replace(".", ","); }

// ------------------------------------------------------------------ landskab + vejr (Canvas2D, procedurelt, ingen billeder, ingen tekst/tal)
var wxT      = 0, bolts      = [], lastBolt      = 0, wxNow      = { kind: "neutral" };
function rnd(s      )      { var x      = Math.sin(s * 9301 + 49297) * 233280; return x - Math.floor(x); }
var WXL      = [], darkCur      = 0, DARKV      = [0, 0.15, 0.5, 0.78];
function renderBG(dt      )      {
  var bw      = bg.width / dpr, bh      = bg.height / dpr; bc.setTransform(dpr, 0, 0, dpr, 0, 0);
  var home      = SP[S.landscape].home, base      = REG[RIDX[home]][2], w      = wxNow;
  // mål-lag: følger førende E; fade ind/ud når evidensen skifter (ingen låsning)
  var tg      = []; if (w.kind === "klar" && w.a && w.a.t) tg.push({ t: w.a.t, side: 0, lv: w.a.lv });
  else if (w.kind === "blandet") { if (w.a && w.a.t) tg.push({ t: w.a.t, side: 1, lv: w.a.lv }); if (w.b && w.b.t) tg.push({ t: w.b.t, side: 2, lv: w.b.lv }); }
  var kS      = STILL ? 1 : 1 - Math.pow(0.04, dt);
  WXL.forEach(function (l      )      { l.tgt = 0; });
  tg.forEach(function (x      )      { var l      = WXL.filter(function (q      )      { return q.t === x.t && q.side === x.side; })[0]; if (!l) { l = { t: x.t, side: x.side, cur: 0, tgt: 0 }; WXL.push(l); } l.tgt = x.lv; });
  WXL.forEach(function (l      )      { l.cur += (l.tgt - l.cur) * kS; if (Math.abs(l.tgt - l.cur) < 0.01) l.cur = l.tgt; });
  WXL = WXL.filter(function (l      )      { return l.tgt > 0 || l.cur > 0.02; });
  // stormmørkning KUN fra lyn-motivet
  var dkT      = 0; WXL.forEach(function (l      )      { if (l.t !== "lyn") return; var c      = Math.min(3, l.cur), i      = Math.floor(c), f      = c - i; dkT = Math.max(dkT, DARKV[i] + (DARKV[Math.min(3, i + 1)] - DARKV[i]) * f); });
  darkCur += (dkT - darkCur) * kS; var dark      = darkCur;
  var g      = bc.createLinearGradient(0, 0, 0, bh); g.addColorStop(0, mixc("#1b1340", base, 0.35 - dark * 0.25)); g.addColorStop(0.6, mixc(base, "#2b2150", 0.25 + dark * 0.5)); g.addColorStop(1, mixc("#ffd8a8", "#3b3060", dark));
  bc.fillStyle = g; bc.fillRect(0, 0, bw, bh);
  for (var l      = 0; l < 3; l++) { bc.fillStyle = mixc(base, "#120d2b", 0.45 + l * 0.18 + dark * 0.1); bc.beginPath(); bc.moveTo(0, bh);
    for (var x      = 0; x <= bw; x += 12) bc.lineTo(x, bh * (0.62 + l * 0.11) - Math.sin(x / (90 + l * 40) + l * 2) * 22 - Math.sin(x / 37 + l) * 6); bc.lineTo(bw, bh); bc.fill(); }
  // ildfluer (ikke signal)
  for (var f      = 0; f < 18; f++) { var fx      = (rnd(f) * bw + Math.sin(wxT * 0.4 + f) * 18), fy      = bh * (0.55 + rnd(f + 40) * 0.4) + Math.cos(wxT * 0.5 + f) * 10; bc.fillStyle = "rgba(255,243,191," + (0.35 + 0.35 * Math.sin(wxT * 2 + f)) + ")"; bc.beginPath(); bc.arc(fx, fy, 1.8, 0, 7); bc.fill(); }
  // roligt standardlandskab: lette neutrale skyer (ingen regn/lyn/mørkning); fader ud når et motiv bærer
  var mx      = 0; WXL.forEach(function (q      )      { mx = Math.max(mx, q.cur); });
  var na      = Math.max(0, 1 - Math.min(1, mx * 1.5)); if (na > 0.02) { bc.fillStyle = "rgba(255,255,255," + (0.16 * na) + ")"; for (var h      = 0; h < 5; h++) { bc.beginPath(); bc.ellipse((h * 0.27 * bw + wxT * 8) % (bw + 200) - 100, bh * (0.45 + h * 0.08), 180, 26, 0, 0, 7); bc.fill(); } }
  WXL.forEach(function (q      )      { var x0      = q.side === 2 ? bw / 2 : 0, x1      = q.side === 1 ? bw / 2 : bw; bc.save(); bc.globalAlpha = Math.min(1, q.cur * 2.5);
    layer({ t: q.t, lv: Math.min(3, Math.max(1, Math.round(q.cur))) }, x0, x1, bw, bh, dt); bc.restore(); });
}
function layer(o      , x0      , x1      , bw      , bh      , dt      )      {
  if (!o || o.lv <= 0) return; var lv      = o.lv, span      = x1 - x0;
  bc.save(); bc.beginPath(); bc.rect(x0, 0, span, bh); bc.clip();
  if (o.t === "bakterie") { drawBlood(lv, x0, x1, bh); }
  else if (o.t === "lyn") {
    for (var c      = 0; c < 4 + lv * 2; c++) { bc.fillStyle = "rgba(20,16,40," + (0.25 + lv * 0.15) + ")"; bc.beginPath(); bc.ellipse(x0 + (c * 97 + wxT * (6 + lv * 3)) % (span + 160) - 80, 40 + (c % 3) * 26, 120, 34, 0, 0, 7); bc.fill(); }
    if (o.t === "lyn" && lv >= 2) {
      var period      = lv === 3 ? 1.4 : 3.2; if (wxT - lastBolt > period || STILL) { lastBolt = wxT; bolts = [mkBolt(x0 + span * (0.3 + rnd(Math.floor(wxT)) * 0.4), lv === 3 ? bh * 0.7 : bh * 0.42)]; if (S.sound && !STILL) thunder(lv); }
      var age      = wxT - lastBolt, alpha      = STILL ? 1 : Math.max(0, 1 - age / 0.5);
      if (alpha > 0) bolts.forEach(function (b      )      {
        var stroke      = function (col      , w      )      { bc.strokeStyle = col; bc.lineWidth = w; bc.lineCap = "round"; bc.lineJoin = "round"; bc.beginPath(); b.forEach(function (p      , i      )      { if (i) bc.lineTo(p[0], p[1]); else bc.moveTo(p[0], p[1]); }); bc.stroke(); };
        stroke("rgba(180,170,255," + (alpha * 0.35) + ")", lv === 3 ? 16 : 10);
        stroke("rgba(220,214,255," + (alpha * 0.7) + ")", lv === 3 ? 5.5 : 3.4);
        stroke("rgba(255,255,255," + alpha + ")", lv === 3 ? 1.8 : 1.15);
      });
      if (lv === 3 && age < 0.12 && !STILL && !reduce) { bc.fillStyle = "rgba(255,255,255,.18)"; bc.fillRect(x0, 0, span, bh); }
    } else if (o.t === "lyn" && lv === 1) { bc.fillStyle = "rgba(208,191,255," + (0.1 + 0.08 * Math.sin(wxT * 3)) + ")"; bc.beginPath(); bc.ellipse(x0 + span * 0.5, 60, 90, 30, 0, 0, 7); bc.fill(); }
    if (lv >= 2) {
      for (var ly      = 0; ly < 2; ly++) {
        bc.strokeStyle = "rgba(210,220,255," + (0.22 + ly * 0.18) + ")"; bc.lineWidth = ly ? 1.15 : 0.7; bc.lineCap = "round";
        var nR      = 50 * lv, spd      = 260 + ly * 90, len      = 11 + ly * 8;
        for (var r      = 0; r < nR; r++) { var rx      = x0 + rnd(r + ly * 90) * span, ry      = (rnd(r + 7 + ly) * bh + wxT * spd) % (bh + 20) - 10; bc.beginPath(); bc.moveTo(rx, ry); bc.lineTo(rx - 3 - ly * 2, ry + len); bc.stroke(); }
      }
    }
  } else if (o.t === "aura") {
    for (var z      = 0; z < lv + 1; z++) { bc.strokeStyle = "hsla(" + ((wxT * 60 + z * 70) % 360) + ",90%,75%," + (0.25 + 0.1 * lv) + ")"; bc.lineWidth = 3; bc.beginPath();
      for (var q      = 0; q <= 30; q++) { var an      = Math.PI * (0.9 + q / 30 * 0.9), rr      = 70 + z * 26 + (q % 2) * 10; var px      = x0 + span * 0.55 + Math.cos(an) * rr, py      = bh * 0.32 + Math.sin(an) * rr; if (q) bc.lineTo(px, py); else bc.moveTo(px, py); } bc.stroke(); }
  } else if (o.t === "frost") {
    bc.fillStyle = "rgba(220,240,255," + (0.12 * lv) + ")"; bc.fillRect(x0, 0, span, bh);
    for (var sn      = 0; sn < 30 * lv; sn++) { var sx      = x0 + rnd(sn + 3) * span, sy      = (rnd(sn + 11) * bh + wxT * 30) % bh; bc.fillStyle = "rgba(255,255,255,.8)"; bc.beginPath(); bc.arc(sx, sy, 1.6, 0, 7); bc.fill(); }
  }
  bc.restore();
}
// 🧪 metafor 🧠 (ikke klinisk tegn): bakterier i strømmende blodbane. Procedurel Canvas2D, ingen tekst/tal.
function drawBlood(lv      , x0      , x1      , bh      )      {
  var span      = x1 - x0, T      = STILL ? 2.4 : wxT, k      = [0, 0.7, 1, 1.3][lv];
  var cy      = function (x      )      { return bh * 0.47 + Math.sin(x / 150 + 0.8) * bh * 0.055 + Math.sin(x / 61) * bh * 0.012; }, hw      = bh * (0.14 + 0.012 * lv);
  function poly(sc      , fill      )      { bc.fillStyle = fill; bc.beginPath(); var x     ; for (x = x0; x <= x1 + 8; x += 8) { var y      = cy(x) - hw * sc; if (x === x0) bc.moveTo(x, y); else bc.lineTo(x, y); } for (x = x1 + 8; x >= x0 - 1; x -= 8) bc.lineTo(x, cy(x) + hw * sc); bc.closePath(); bc.fill(); }
  poly(1.0, "rgba(110,16,34," + (0.34 + 0.07 * lv) + ")"); poly(0.72, "rgba(176,38,58,0.22)");
  bc.strokeStyle = "rgba(255,150,160,.30)"; bc.lineWidth = 1.6; [-1, 1].forEach(function (sd      )      { bc.beginPath(); for (var x      = x0; x <= x1 + 8; x += 8) { var y      = cy(x) + sd * hw; if (x === x0) bc.moveTo(x, y); else bc.lineTo(x, y); } bc.stroke(); });
  bc.lineCap = "round"; bc.strokeStyle = "rgba(255,185,190,.17)"; bc.lineWidth = 1.2;
  for (var i      = 0; i < 26; i++) { var fx      = x0 + (rnd(i * 3 + 1) * span + T * (70 + rnd(i) * 80)) % span, fy      = cy(fx) + (rnd(i + 50) * 2 - 1) * hw * 0.85, fl      = 28 + rnd(i + 9) * 50; bc.beginPath(); bc.moveTo(fx, fy); bc.lineTo(fx - fl, fy + (cy(fx - fl) - cy(fx))); bc.stroke(); }
  var nr      = 24 + lv * 14, j     ;
  for (j = 0; j < nr; j++) { var rx      = x0 + (rnd(j * 7 + 2) * span + T * (40 + rnd(j + 9) * 60 + lv * 14)) % span, ry      = cy(rx) + (rnd(j + 3) * 2 - 1) * hw * 0.82 + Math.sin(T * 1.7 + j) * 3, ra      = Math.sin(T * 1.1 + j) * 0.9;
    bc.fillStyle = "rgba(214,48,62,.88)"; bc.beginPath(); bc.ellipse(rx, ry, 7, 4.4, ra, 0, 7); bc.fill();
    bc.fillStyle = "rgba(118,14,30,.75)"; bc.beginPath(); bc.ellipse(rx, ry, 3.2, 1.8, ra, 0, 7); bc.fill(); }
  var nb      = [0, 9, 18, 32][lv];
  for (j = 0; j < nb; j++) { var bx      = x0 + (rnd(j * 11 + 5) * span + T * (46 + rnd(j + 21) * 50 + lv * 12)) % span, by      = cy(bx) + (rnd(j + 31) * 2 - 1) * hw * 0.72 + Math.sin(T * 1.3 + j * 2) * 4, an      = Math.sin(T * 0.9 + j * 1.3) * 0.7;
    if (j % 4 === 0) { [[0, 0], [6, 2], [3, -5]].forEach(function (o      )      { bc.fillStyle = "#3d5a0e"; bc.beginPath(); bc.arc(bx + o[0], by + o[1], 4.2, 0, 7); bc.fill(); bc.fillStyle = "#b4e34a"; bc.beginPath(); bc.arc(bx + o[0] - 0.4, by + o[1] - 0.4, 3, 0, 7); bc.fill(); }); }
    else { var dx      = Math.cos(an) * 7.5, dy      = Math.sin(an) * 7.5;
      bc.strokeStyle = "#3d5a0e"; bc.lineWidth = 7; bc.beginPath(); bc.moveTo(bx - dx, by - dy); bc.lineTo(bx + dx, by + dy); bc.stroke();
      bc.strokeStyle = "#b4e34a"; bc.lineWidth = 4.6; bc.beginPath(); bc.moveTo(bx - dx, by - dy); bc.lineTo(bx + dx, by + dy); bc.stroke();
      bc.strokeStyle = "rgba(240,255,190,.85)"; bc.lineWidth = 1.3; bc.beginPath(); bc.moveTo(bx - dx * 0.6, by - dy * 0.6 - 1.2); bc.lineTo(bx + dx * 0.6, by + dy * 0.6 - 1.2); bc.stroke();
      if (j % 3 === 1) { bc.strokeStyle = "rgba(180,227,74,.7)"; bc.lineWidth = 1; bc.beginPath(); bc.moveTo(bx - dx, by - dy); bc.quadraticCurveTo(bx - dx * 2.2, by - dy * 2.2 + 5 * Math.sin(T * 6 + j), bx - dx * 3, by - dy * 3); bc.stroke(); } } }
}
function mkBolt(x      , y1      )      { var p      = [[x, 20]], cx      = x, cy      = 20; while (cy < y1) { cy += 22 + rnd(cy + x) * 16; cx += (rnd(cy * 3 + x) - 0.5) * 44; p.push([cx, cy]); } return p; }
function mixc(a      , b      , t      )      { t = Math.max(0, Math.min(1, t)); var A      = [1, 3, 5].map(function (i      )      { return parseInt(a.substr(i, 2), 16); }), B      = [1, 3, 5].map(function (i      )      { return parseInt(b.substr(i, 2), 16); }); return "rgb(" + A.map(function (v      , i      )      { return Math.round(v + (B[i] - v) * t); }).join(",") + ")"; }
var AC      = null; function thunder(lv      )      { try { AC = AC || new ((window       ).AudioContext || (window       ).webkitAudioContext)(); var n      = AC.sampleRate * 1.2, b      = AC.createBuffer(1, n, AC.sampleRate), d      = b.getChannelData(0);
  for (var i      = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.5); var s      = AC.createBufferSource(), f      = AC.createBiquadFilter(), g      = AC.createGain(); f.type = "lowpass"; f.frequency.value = 220; g.gain.value = 0.15 * lv; s.buffer = b; s.connect(f); f.connect(g); g.connect(AC.destination); s.start(AC.currentTime + 0.8); } catch (e     ) {} }

// ------------------------------------------------------------------ spil: spørg, svar, point, skift, broer, notesbog
var PTS      = { kerne: 6, moenster: 4, pull: 4, other: 2, low: 0, pre: -2, rep: -2 };
function log(p      , why      )      { S.score.push({ p: p, why: why, t: 210 - S.clock }); }
function ask(id      , viaText      )      {
  var sp      = SP[S.active]; if (!sp.real || S.ended) return; var it      = item(sp, id); if (!it) return;
  if (!S.started) { S.started = true; }
  var a      = asked(sp, id); if (a) { log(PTS.rep, "Gentaget: " + it.q); S.sel = id; refresh(); return; }
  run(sp).asked.push({ id: id, ans: null, t: 210 - S.clock }); if (!S.path) S.path = []; S.path.push({ sp: sp.id, id: id });
  var p      = it.pre ? PTS.pre : it.low ? PTS.low : it.ring === "kerne" ? PTS.kerne : it.ring === "moenster" ? PTS.moenster : it.pull ? PTS.pull : PTS.other;
  log(p, (it.pre ? "Står i 📋 (forside): " : "") + it.q);
  // 📌 indløst?
  S.pins.forEach(function (pn      )      { if (!pn.done && pn.to === sp.id && it.ring === "kerne") { pn.done = true; log(4, "📌 indløst: " + pn.txt); } });
  S.sel = id; checkClosed(sp); refresh(); scrollRow(id);
}
function answer(id      , ans      )      {
  var sp      = SP[S.active], a      = asked(sp, id); if (!a || S.ended) return; var it      = item(sp, id);
  if (ans === "ja" && it.ex) { var clash      = run(sp).asked.filter(function (b      )      { var o      = item(sp, b.id); return b.id !== id && o.ex === it.ex && b.ans === "ja"; }); if (clash.length) { flash("«" + item(sp, clash[0].id).q + "» er allerede ja – de to udelukker hinanden."); return; } }
  a.ans = a.ans === ans ? null : ans; refresh();
}
function kerneLeft(sp      )      { return sp.items.filter(function (it      )      { return it.ring === "kerne" && !asked(sp, it.id); }); }
function checkClosed(sp      )      { var r      = run(sp); if (r.closed) return; var m      = sp.items.filter(function (it      )      { return it.ring === "moenster"; }), mA      = m.filter(function (it      )      { return asked(sp, it.id); });
  if (!kerneLeft(sp).length && (!m.length || mA.length / m.length >= 0.6)) { r.closed = true; log(10, "Spiral lukket: " + sp.label); } }
function litBridgeTo(targetId      )      { var sp      = SP[S.active]; return run(sp).asked.some(function (a      )      { var it      = item(sp, a.id); return a.ans === "ja" && it.bridge && it.bridge.to === targetId; }); }
function requestSwitch(i      )      {
  if (i === S.active && S.mode === "2d") { setMode("3d"); return; }
  selectEtage(i);
}
function doSwitch(i      , mode      )      {
  var P      = S.pending; S.pending = null; var sp      = SP[S.active];
  if (mode === "pin") { if (S.pins.length >= 6) { flash("📌 Notesbogen er fuld (6)."); refresh(); return; } S.pins.push({ from: sp.id, to: SP[i].id, txt: sp.label + " → " + SP[i].label, done: false }); log(0, "📌 noteret: " + SP[i].label); refresh(); return; }
  if (P && P.started && sp.real && P.left) { log(-P.pen, "Skift før kernen var færdig (" + P.left + " uspurgte)"); S.spredt++; if (S.spredt >= 2 && !S.spredtGiven) { S.spredtGiven = true; log(-10, "«Spredt anamnese» (≥ 2 skift før kerne)"); } }
  var sec      = P && P.lit ? 8 : 15; if (P && P.started) { S.clock = Math.max(0, S.clock - sec); S.travelMsg = (P.lit ? "🏮 Over tændt bro: −8 s" : "Skift uden tændt bro: −15 s"); }
  S.active = i; S.landscape = i; S.sel = null; anim.rotT = absLon(SP[i].home); refresh();
}
function end()      { S.cov = !S.cov; refresh(); }
function bestPath(sp      )      { var order      = ["kerne", "moenster", "pre", "organ", "disp", "medicin", "kram", "psyke"]; var pulls      = sp.items.filter(function (it      )      { return it.pull; });
  var k      = sp.items.filter(function (it      )      { return it.ring === "kerne"; }); var m      = sp.items.filter(function (it      )      { return it.ring === "moenster"; });
  var rest      = sp.items.filter(function (it      )      { return it.ring !== "kerne" && it.ring !== "moenster" && !it.pull && !it.pre && !it.low; }); return k.concat(m, pulls, rest); }
function exportJSON()      {
  var out      = { app: "anamnesespiral", version: D.version, exported: new Date().toISOString(), order: S.order, note: "Lokal eksport.", runs: {} };
  SP.forEach(function (sp      )      { if (!S.runs[sp.id].asked.length) return; var R      = engine(sp);
    out.runs[sp.id] = { asked: S.runs[sp.id].asked, closed: S.runs[sp.id].closed, kerne_missing: kerneLeft(sp).map(function (x      )      { return x.id; }),
      vectors: R.steps.map(function (s      )      { var it      = item(sp, s.id); return { item: s.id, ring_id: it.ring, region: it.reg, dx: s.dx, dE: +s.dE.toFixed(3) }; }),
      leitner: kerneLeft(sp).map(function (x      )      { return "spiral_" + sp.id + "_" + x.id; }) }; });
  out.score = S.score; out.pins = S.pins; out.total = S.score.reduce(function (a      , b      )      { return a + b.p; }, 0);
  var blob      = new Blob([JSON.stringify(out, null, 2)], { type: "application/json" }), a      = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "anamnesespiral_" + Date.now() + ".json"; a.click();
  return out;
}

// ------------------------------------------------------------------ fritekst (klinisk kerne, ikke ordlyd)
function normT(s      )      { return " " + s.toLowerCase().replace(/[.,!?;:«»"()]/g, " ").replace(/\s+/g, " ") + " "; }
function match(txt      )      {
  var sp      = SP[S.active], t      = normT(txt), sc      = sp.items.map(function (it      )      { var s      = 0; it.syn.forEach(function (w      )      { if (t.indexOf(w.toLowerCase()) >= 0) s += w.length; }); return [it, s]; }).sort(function (a      , b      )      { return b[1] - a[1]; });
  if (sc[0][1] > 0 && (sc.length < 2 || sc[1][1] === 0 || sc[0][1] >= sc[1][1] * 1.6)) return { hit: sc[0][0] };
  if (sc[0][1] > 0) return { maybe: sc.filter(function (x      )      { return x[1] > 0; }).slice(0, 3).map(function (x      )      { return x[0]; }) };
  var tri      = function (s      )      { var o      = {}; s = normT(s); for (var i      = 0; i < s.length - 2; i++) o[s.substr(i, 3)] = 1; return o; }, T      = tri(txt);
  var sim      = sp.items.map(function (it      )      { var I      = tri(it.q + " " + it.syn.join(" ")), n      = 0, m      = 0; for (var k in T) { m++; if (I[k]) n++; } return [it, n / (m || 1)]; }).sort(function (a      , b      )      { return b[1] - a[1]; });
  return { maybe: sim.slice(0, 3).map(function (x      )      { return x[0]; }), none: true };
}

// ------------------------------------------------------------------ UI
// DOM-bygger i stedet for HTML-strenge (canvas tillader ikke markup-strenge): tekst bliver altid tekstnoder.
var DATA_KEYS      = { "data-i": "i", "data-id": "id", "data-a": "a", "data-ask": "ask", "data-pin": "pin", "data-sw": "sw", "data-ring": "ring", "data-pick": "pick", "data-go": "go", "data-cov": "cov" };
function h(tag      , a      , ...kids       )      { var el      = document.createElement(tag), k     , i     ;
  if (a) for (k in a) { var v      = a[k]; if (v === null || v === undefined || v === false) continue;
    if (k === "class") el.className = String(v);
    else if (k === "id") el.id = String(v);
    else if (k === "st") { if (v.background) el.style.background = v.background; if (v.borderColor) el.style.borderColor = v.borderColor; if (v.borderStyle) el.style.borderStyle = v.borderStyle; }
    else if (DATA_KEYS[k]) el.dataset[DATA_KEYS[k]] = String(v); }
  for (i = 0; i < kids.length; i++) addKids(el, kids[i]); return el; }
function addKids(el      , c      )      { if (c === null || c === undefined || c === false || c === "") return; if (Array.isArray(c)) { c.forEach(function (x      )      { addKids(el, x); }); return; } if (typeof c === "string" || typeof c === "number") el.appendChild(document.createTextNode(String(c))); else el.appendChild(c); }
function put(el      , ...kids       )      { while (el.firstChild) el.removeChild(el.firstChild); for (var i      = 0; i < kids.length; i++) addKids(el, kids[i]); }
function sp_(s      )      { return " " + s; }
function ringChip(it      )      { var r      = D.rings[dispRing(it)]; return h("span", { class: "chip", st: { background: r[2] } }, r[0] + " " + shortName(dispRing(it)) + (S.order === "evid" && it.ice ? " · tråd" : "")); }
function nwText(q      )      { // «sit» / «sit maksimum» må ikke brydes
  var out      = [], re      = /\bsit maksimum\b|\bsit\b/g, last      = 0, m     ; q = String(q);
  while ((m = re.exec(q))) { if (m.index > last) out.push(q.slice(last, m.index)); out.push(h("span", { class: "nw" }, m[0])); last = m.index + m[0].length; }
  if (last < q.length) out.push(q.slice(last)); return out; }
function refresh()      {
  if (!S.path) { S.path = []; S.ringSel = null; S.regime = null; S.cov = false; S.multi = {}; }
  if ($("unfocus")) { $("unfocus").disabled = !S.focus; $("unfocus").style.opacity = S.focus ? "1" : "0.5"; $("unfocus").textContent = "◎ Slip fokus"; }
  var sp      = SP[S.active], R      = sp.real ? engine(sp) : { p: {}, E: {}, steps: [], hits: {} };
  wxNow = S.wxForce || weather(sp, R); (window       ).__R = R;
  put($("snit"), SP.map(function (s      , i      )      { return h("button", { class: "snit" + (i === S.active ? " on" : "") + (s.real ? "" : " ghost"), "data-i": i }, (s.real ? "" : "👻 ") + s.label); }));
  $("tg2").className = S.mode === "2d" ? "on" : ""; $("tg3").className = S.mode === "3d" ? "on" : "";
  $("oh").className = S.order === "std" ? "on" : ""; $("oe").className = S.order === "evid" ? "on" : "";
  $("illus").textContent = S.illus ? "🧪 illustration: til" : "🧪 illustration: fra"; $("snd").textContent = S.sound ? "🔊 Lyd: til" : "🔇 Lyd: fra";
  var rr      = run(sp), tk      = sp.items.filter(function (it      )      { return it.ring === "kerne" && it.t === "r"; }), tkA      = tk.filter(function (it      )      { return asked(sp, it.id); });
  var covRings      = ord().rings; $("net").textContent = sp.real ? "Dækning pr. ring (spurgt/i alt): " + covRings.map(function (r      )      { var its      = sp.items.filter(function (it      )      { return dispRing(it) === r; }); if (!its.length) return ""; var a      = its.filter(function (it      )      { return asked(sp, it.id); }).length; return D.rings[r][0] + " " + a + "/" + its.length; }).filter(Boolean).join(" · ") : "Spøgelsesetage 🔍";
  var tot      = S.score.reduce(function (a      , b      )      { return a + b.p; }, 0); $("pts").textContent = "⭐ " + tot + " p";
  put($("who"), sp.real ? ["🧭 Udforsker · " + sp.label + " ", h("span", { class: "sub" }, "(ingen patient i v1 – du vælger svaret)")] : "👻 " + sp.label);
  var rows      = rr.asked.map(function (a      , n      )      { var it      = item(sp, a.id), stp      = R.steps.filter(function (s      )      { return s.id === a.id; });
    var e      = stp.length ? stp.map(function (s      )      { return "E " + fmt(s.dE) + " → " + dxName(sp, s.dx); }).join(" · ") : (a.ans ? (it.lr || it.sw ? "klynge: tæller ikke (kun stærkeste)" : "ingen LR → ingen vektor") : "vælg svar");
    var pin      = it.bridge && a.ans === "ja" ? [" ", h("button", { class: "mini", "data-pin": it.bridge.to }, "📌 notér " + spLabel(it.bridge.to))] : null;
    var src      = S.sel === a.id ? h("div", { class: "src" }, "Kilde: " + it.src + (it.lr ? " · LR: " + it.lr.map(function (l      )      { return dxName(sp, l.dx) + " " + String(l.v).replace(".", ",") + " (" + l.st + "; " + l.src + ")"; }).join(" · ") : "") + (it.sw ? " · " + it.sw.src : "")) : null;
    return h("div", { class: "row" + (S.sel === a.id ? " sel" : ""), id: "row_" + a.id, "data-id": a.id }, h("span", { class: "num" }, n + 1),
      h("div", { class: "rb" }, h("b", null, it.q), " ", ringChip(it), it.pull ? " ↙" : "",
        h("div", { class: "ans" }, h("button", { class: "yn" + (a.ans === "ja" ? " y" : ""), "data-a": "ja", "data-id": a.id }, "ja"), h("button", { class: "yn" + (a.ans === "nej" ? " n" : ""), "data-a": "nej", "data-id": a.id }, "nej"), " ", h("span", { class: "e" }, e), pin),
        src)); });
  var miss      = sp.real ? kerneLeft(sp).map(function (it      )      { return h("div", { class: "row miss", "data-ask": it.id }, h("span", { class: "num" }, "–"), h("div", { class: "rb" }, h("b", null, it.q), " ", ringChip(it), " ", it.t === "r" ? h("span", { class: "red" }, "⏱ mangler") : h("span", { class: "sub" }, "mangler"))); }) : [];
  var progK      = sp.real ? rows.concat(S.cov ? miss : []) : [h("div", { class: "ghostnote" }, sp.ghost)];
  put($("prog"), progK.length ? progK : h("div", { class: "sub" }, "Skriv et spørgsmål eller klik en node i spiralen."));
  put($("pins"), "📌 Notesbog " + S.pins.length + "/6 ", S.pins.map(function (p      )      { return [h("span", { class: "chip" + (p.done ? " done" : "") }, p.txt + (p.done ? " ✓" : "")), " "]; }));
  // sti (hop er synlige)
  var pth      = S.path.slice(-14).map(function (x      )      { if (x.jump) return h("span", { class: "chip" }, "↪ " + spLabel(x.to)); var s2      = SP.filter(function (q      )      { return q.id === x.sp; })[0], it2      = s2 ? item(s2, x.id) : null; if (!it2) return null; var rg2      = D.rings[dispRing(it2)]; return h("span", { class: "chip", st: { background: rg2[2] } }, rg2[0] + " " + it2.q.replace(/^↙ /, "").slice(0, 22) + (it2.q.length > 22 ? "…" : "")); });
  put($("path"), S.path.length ? [h("b", null, "Din sti: "), pth.map(function (c      )      { return [c, " "]; })] : h("span", { class: "sub" }, "Din sti vises her. Du kan hoppe frit mellem ringe og etager."));
  // ring-/regime-panel (klik centrum/ring, legende eller søg KRAM/ICE/…)
  if (S.ringSel && sp.real) {
    var rs      = S.ringSel, rx      = S.regime;
    var its3      = sp.items.filter(function (it      )      { if (rx && rx.filt) return rx.filt.test(it.q + " " + (it.syn || []).join(" ") + " " + (it.src || "")); return dispRing(it) === rs || it.ring === rs || (rs === "kerne" && it.pull); });
    var nSel      = Object.keys(S.multi).filter(function (k      )      { return S.multi[k]; }).length;
    var ttl      = rx ? "🔎 «" + rx.key + "» indlejret ved " + (D.rings[rs] ? D.rings[rs][0] + " " + D.rings[rs][1] : "") : rs === "kerne" ? "🎯 Kernespørgsmål (centrum) + ↙ hører tidligt" : (D.rings[rs] ? D.rings[rs][0] + " " + D.rings[rs][1] : rs);
    put($("ringq"), h("div", { class: "ringbox" }, h("div", { class: "top" }, h("b", null, ttl), h("button", { class: "mini", "data-ring": "__close" }, "Luk")),
      its3.length ? its3.map(function (it      )      { var ak      = asked(sp, it.id); return h("button", { class: "qopt" + (S.multi[it.id] ? " on" : "") + (ak ? " asked" : ""), "data-pick": it.id }, (ak ? "✓ " : S.multi[it.id] ? "☑ " : "☐ ") + it.q + " ", ringChip(it)); })
        : h("div", { class: "sub" }, rx && rx.none ? rx.none : "Ingen spørgsmål med kilde i data på denne ring for " + sp.label + " 🔍"),
      its3.length ? h("div", { class: "ctl" }, h("button", { class: "mini", "data-go": "1" }, "Spørg valgte (" + nSel + ")")) : null));
  } else put($("ringq"));
  var P      = S.pending;
  put($("skift"), P ? h("div", { class: "skiftbar" }, "Skift til ", h("b", null, SP[P.to].label), "? ", P.pen ? [h("span", { class: "red" }, "−" + P.pen + " p (" + P.left + " uspurgte kerne)"), " · "] : null, P.started ? (P.lit ? "🏮 tændt bro: −8 s" : "ingen tændt bro: −15 s") : "gratis (ikke startet)",
    " ", h("button", { class: "mini", "data-sw": "go" }, "Skift"), " ", h("button", { class: "mini", "data-sw": "pin" }, "📌 Notér og bliv"), " ", h("button", { class: "mini", "data-sw": "no" }, "Bliv")) : (S.travelMsg ? h("div", { class: "sub" }, S.travelMsg) : null));
  if (sp.real) {
    var arr      = sp.dx.map(function (d      )      { return [d, R.p[d[0]], R.E[d[0]]]; }).sort(function (a      , b      )      { return b[1] - a[1]; }).slice(0, 6);
    put($("bars"), arr.map(function (x      )      { var c      = x[0][3] ? REG[RIDX[x[0][3]]][2] : "#adb5bd"; return h("div", { class: "bar", st: { borderColor: c, background: "linear-gradient(90deg," + c + "33 " + Math.min(100, x[1]) + "%,transparent " + Math.min(100, x[1]) + "%)" } }, h("b", null, x[0][1]), " " + x[1].toFixed(1).replace(".", ",") + " % ", h("span", { class: "e" }, "E " + fmt(x[2]))); }),
      h("div", { class: "note" }, "Population: " + sp.pop), sp.warn.map(function (w      )      { return h("div", { class: "warn" }, w); }));
  } else put($("bars"), h("div", { class: "ghostnote" }, "Ingen søjler: ingen kildebelagt baserate i livestream-data."));
  if (S.cov && sp.real) {
    $("endscr").style.display = "block"; $("endbg").style.display = "block";
    put($("endscr"), h("div", { class: "top" }, h("h3", null, "🧭 Dækket vs. udækket · " + sp.label), h("button", { class: "mini", "data-cov": "0" }, "Luk")), h("div", { class: "endg" },
      ord().rings.map(function (r      )      { var its      = sp.items.filter(function (it      )      { return dispRing(it) === r; }); if (!its.length) return null;
        var ak      = its.filter(function (it      )      { return asked(sp, it.id); }), un      = its.filter(function (it      )      { return !asked(sp, it.id); });
        return h("div", null, h("b", null, D.rings[r][0] + " " + D.rings[r][1] + " · " + ak.length + "/" + its.length), h("ul", { class: "lg" }, ak.map(function (it      )      { var a2      = asked(sp, it.id); return h("li", null, "✓ ", nwText(it.q), a2 && a2.ans ? " (" + a2.ans + ")" : ""); }), un.map(function (it      )      { return h("li", { class: "un" }, "○ ", nwText(it.q)); }))); })),
      h("div", { class: "note" }, "Vektorer kun ved kildebelagt LR eller populationsskift. Udækket = ikke spurgt endnu (ingen dom)."));
  } else { $("endscr").style.display = "none"; $("endbg").style.display = "none"; }
  put($("leg"), legend());
  if (opts.onState) { var ja      = sp.real ? run(sp).asked.filter(function (a      )      { return a.ans === "ja"; }).map(function (a      )      { return a.id; }) : []; var sig      = sp.id + ":" + ja.join(","); if (sig !== S.lastSig) { S.lastSig = sig; opts.onState(sp.id, ja); } }
}
var REGIMES      = [
  { re: /\bkram\b/i, key: "KRAM", ring: "kram" },
  { re: /\bice\b/i, key: "ICE", ring: "psyke" },
  { re: /organsystem/i, key: "organsystemer", ring: "organ" },
  { re: /\bcave\b|allergi/i, key: "CAVE", ring: "disp", filt: /allerg|cave/i, none: "Ingen CAVE/allergi-spørgsmål med kilde i data for denne etage 🔍" },
  { re: /\bfmk\b|medicinliste/i, key: "FMK", ring: "medicin" },
  { re: /ottawa/i, key: "Ottawa", ring: "kerne", filt: /ottawa/i, none: "Ottawa findes kun som kilde på hovedpine-etagen 🔍" }
];
function regimeOf(v      )      { for (var i      = 0; i < REGIMES.length; i++) if (REGIMES[i].re.test(v)) return REGIMES[i]; return null; }
function selectEtage(i      )      {
  var from      = SP[S.active]; if (!S.path) S.path = []; if (i !== S.active) S.path.push({ jump: true, from: from.id, to: SP[i].id });
  S.pending = null; S.active = i; S.landscape = i; S.sel = null; S.ringSel = null; S.regime = null; S.multi = {}; anim.rotT = absLon(SP[i].home);
  if (S.mode === "2d") { S.mode = "3d"; }
  flyToSlice(i); refresh();
  if (STILL) setMode("2d"); else { if (S.animT) clearTimeout(S.animT); S.animT = setTimeout(function ()      { if (!DEAD && S.active === i) setMode("2d"); }, 1100); }
}
function pickRing(x      , y      )      {
  var c      = proj.apply(null, wpos(S.active, 0, 0, 0)), e1      = proj.apply(null, wpos(S.active, 1, 90, 0)), e2      = proj.apply(null, wpos(S.active, 1, 0, 0));
  var RR      = Math.max(Math.hypot(e1[0] - c[0], e1[1] - c[1]), Math.hypot(e2[0] - c[0], e2[1] - c[1])); if (RR < 5) return;
  var r      = Math.hypot(x - c[0], y - c[1]) / RR; if (r > 1.02) return;
  var O      = ord().rings; S.ringSel = r < HOLE ? "kerne" : O[Math.min(7, Math.floor((r - HOLE) / RW))]; S.regime = null; refresh();
}
function resetSpiral()      {
  SP.forEach(function (s      )      { S.runs[s.id].asked = []; S.runs[s.id].closed = false; });
  S.path = []; S.score = []; S.pins = []; S.ringSel = null; S.regime = null; S.multi = {}; S.cov = false; S.sel = null; S.pending = null; S.travelMsg = ""; S.started = false; S.clock = 210; S.lastSig = "";
  put($("dym")); refresh();
}
function dxName(sp      , id      )      { var d      = sp.dx.filter(function (x      )      { return x[0] === id; })[0]; return d ? d[1] : id; }
function spLabel(id      )      { var s      = SP.filter(function (x      )      { return x.id === id; })[0]; return s ? s.label : id; }
function legend()      { var O      = ord().rings; return O.map(function (r      , k      )      { return [h("span", { class: "chip", "data-ring": r, st: { background: D.rings[r][2], borderStyle: r === "pre" ? "dashed" : "" } }, (k < 7 ? k + 1 : "ydre") + " " + D.rings[r][0] + " " + shortName(r)), " "]; }).concat(
  S.order === "evid" ? [h("span", { class: "chip" }, "💬 ICE = tråd"), h("div", { class: "note" }, D.orders.evid.note)] : []); }
function scrollRow(id      )      { var el      = $("row_" + id); if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" }); }
function flash(m      )      { S.travelMsg = m; }
function setMode(m      )      { S.mode = m; if (m === "2d") { S.focus = null; userCam = false; camT.tx = camT.ty = camT.tz = 0; } refresh(); }

// ------------------------------------------------------------------ input (AKS-mønster: pointer capture, drag yaw/pitch, pinch/wheel dist, tap-pick)
var pts      = {}, dragging      = false, moved      = 0, lastX      = 0, lastY      = 0, pinch0      = 0, dist0      = 3.6;
function pos(e      )      { var r      = ov.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
ov.addEventListener("pointerdown", function (e      )      { ov.setPointerCapture(e.pointerId); var p      = pos(e); pts[e.pointerId] = p; var ids      = Object.keys(pts);
  if (ids.length === 1) { dragging = true; moved = 0; lastX = p.x; lastY = p.y; } if (ids.length === 2) { var pr      = ids.map(function (k      )      { return pts[k]; }); pinch0 = Math.hypot(pr[0].x - pr[1].x, pr[0].y - pr[1].y); dist0 = cam.dist; } e.preventDefault(); });
ov.addEventListener("contextmenu", function (e      )      { e.preventDefault(); });
ov.addEventListener("pointermove", function (e      )      { if (!(e.pointerId in pts)) return; var p      = pos(e); pts[e.pointerId] = p; var ids      = Object.keys(pts);
  if (ids.length >= 2) { var pr      = ids.map(function (k      )      { return pts[k]; }), d      = Math.hypot(pr[0].x - pr[1].x, pr[0].y - pr[1].y); if (pinch0 > 0) cam.dist = camT.dist = Math.min(7.5, Math.max(1.4, dist0 * (pinch0 / d))); return; }
  if (!dragging) return; var dx      = p.x - lastX, dy      = p.y - lastY; moved += Math.hypot(dx, dy); lastX = p.x; lastY = p.y;
  var panning      = e.shiftKey || e.altKey || (e.buttons & 2);
  if (panning && S.mode !== "2d") {
    var sc      = cam.dist * 0.0028, e3      = eyeOf(), tgt      = [cam.tx, cam.ty, cam.tz];
    var fw      = norm([e3[0] - tgt[0], e3[1] - tgt[1], e3[2] - tgt[2]]);
    var rt      = norm(cross([0, 1, 0], fw)), upv      = cross(fw, rt);
    cam.tx = camT.tx = cam.tx - rt[0] * dx * sc + upv[0] * dy * sc;
    cam.ty = camT.ty = cam.ty - rt[1] * dx * sc + upv[1] * dy * sc;
    cam.tz = camT.tz = cam.tz - rt[2] * dx * sc + upv[2] * dy * sc;
  } else {
    cam.yaw += dx * 0.008; cam.pitch = Math.max(-0.35, Math.min(Math.PI / 2 - 0.001, cam.pitch + dy * 0.008)); camT.yaw = cam.yaw; camT.pitch = cam.pitch;
  }
  userCam = true;
});
function up(e      )      { var p      = pts[e.pointerId]; delete pts[e.pointerId]; if (!Object.keys(pts).length) dragging = false; if (p && moved < 6) pick(p.x, p.y); }
ov.addEventListener("pointerup", up); ov.addEventListener("pointercancel", up);
ov.addEventListener("wheel", function (e      )      { e.preventDefault(); cam.dist = camT.dist = Math.min(7.5, Math.max(1.4, cam.dist * (e.deltaY > 0 ? 1.08 : 0.92))); userCam = true; }, { passive: false });
var userCam      = false;
function flyToSlice(i      )      {
  if (S.mode === "2d") return;
  var T      = sliceT(i);
  S.focus = { type: "slice", i: i };
  camT.tx = 0; camT.ty = T.y; camT.tz = 0;
  camT.pitch = 0.82; camT.dist = Math.max(1.85, 2.15 * Math.max(0.5, T.sc) + 0.55);
  userCam = true;
  if (STILL) { cam.tx = camT.tx; cam.ty = camT.ty; cam.tz = camT.tz; cam.pitch = camT.pitch; cam.dist = camT.dist; }
}
function flyToNode(id      )      {
  if (S.mode === "2d") return;
  var sp      = SP[S.active], L      = nodeLayout(sp), q      = L[id]; if (!q) return;
  var p      = wpos(S.active, q.r, q.lon + absLon(sp.home) - anim.rot, 0.01);
  S.focus = { type: "node", id: id };
  camT.tx = p[0]; camT.ty = p[1]; camT.tz = p[2];
  camT.pitch = 0.95; camT.dist = 1.7;
  userCam = true;
  if (STILL) { cam.tx = camT.tx; cam.ty = camT.ty; cam.tz = camT.tz; cam.pitch = camT.pitch; cam.dist = camT.dist; }
}
function slipFocus()      {
  S.focus = null; userCam = false;
  camT.tx = 0; camT.ty = 0; camT.tz = 0;
  if (S.mode === "2d") { camT.pitch = Math.PI / 2 - 0.001; camT.yaw = 0; camT.dist = 2.9; }
  else { camT.yaw = CAM3D.yaw; camT.pitch = CAM3D.pitch; camT.dist = CAM3D.dist; }
  if (STILL) { cam.yaw = camT.yaw; cam.pitch = camT.pitch; cam.dist = camT.dist; cam.tx = cam.ty = cam.tz = 0; }
}
function pick(x      , y      )      {
  var best      = null, bd      = 16; NODEPOS.forEach(function (n      )      { var d      = Math.hypot(n.x - x, n.y - y); if (d < bd) { bd = d; best = n; } });
  if (best) { var sp      = SP[S.active]; if (asked(sp, best.id)) { S.sel = S.sel === best.id ? null : best.id; refresh(); scrollRow(best.id); } else ask(best.id); flyToNode(best.id); return; }
  if (anim.two > 0.5) { pickRing(x, y); return; }
  var inv      = invert(VP), a      = unproj(inv, x, y, -1), b      = unproj(inv, x, y, 1), hit      = -1, ht      = 1e9;
  for (var i      = 0; i < NS; i++) { var T      = sliceT(i), dy      = b[1] - a[1]; if (Math.abs(dy) < 1e-6) continue; var tt      = (T.y - a[1]) / dy; if (tt < 0) continue;
    var px      = a[0] + (b[0] - a[0]) * tt, pz      = a[2] + (b[2] - a[2]) * tt; if (Math.hypot(px, pz) <= T.sc && tt < ht) { ht = tt; hit = i; } }
  if (hit >= 0) { flyToSlice(hit); if (hit !== S.active) requestSwitch(hit); else refresh(); }
}
function unproj(inv      , x      , y      , z      )      { var nx      = x / W * 2 - 1, ny      = 1 - y / H * 2, v      = [nx, ny, z, 1], o      = [0, 0, 0, 0]; for (var i      = 0; i < 4; i++) o[i] = inv[i] * v[0] + inv[4 + i] * v[1] + inv[8 + i] * v[2] + inv[12 + i] * v[3]; return [o[0] / o[3], o[1] / o[3], o[2] / o[3]]; }
function invert(m      )      { var inv      = new Array(16), i     ;
  inv[0] = m[5] * m[10] * m[15] - m[5] * m[11] * m[14] - m[9] * m[6] * m[15] + m[9] * m[7] * m[14] + m[13] * m[6] * m[11] - m[13] * m[7] * m[10];
  inv[4] = -m[4] * m[10] * m[15] + m[4] * m[11] * m[14] + m[8] * m[6] * m[15] - m[8] * m[7] * m[14] - m[12] * m[6] * m[11] + m[12] * m[7] * m[10];
  inv[8] = m[4] * m[9] * m[15] - m[4] * m[11] * m[13] - m[8] * m[5] * m[15] + m[8] * m[7] * m[13] + m[12] * m[5] * m[11] - m[12] * m[7] * m[9];
  inv[12] = -m[4] * m[9] * m[14] + m[4] * m[10] * m[13] + m[8] * m[5] * m[14] - m[8] * m[6] * m[13] - m[12] * m[5] * m[10] + m[12] * m[6] * m[9];
  inv[1] = -m[1] * m[10] * m[15] + m[1] * m[11] * m[14] + m[9] * m[2] * m[15] - m[9] * m[3] * m[14] - m[13] * m[2] * m[11] + m[13] * m[3] * m[10];
  inv[5] = m[0] * m[10] * m[15] - m[0] * m[11] * m[14] - m[8] * m[2] * m[15] + m[8] * m[3] * m[14] + m[12] * m[2] * m[11] - m[12] * m[3] * m[10];
  inv[9] = -m[0] * m[9] * m[15] + m[0] * m[11] * m[13] + m[8] * m[1] * m[15] - m[8] * m[3] * m[13] - m[12] * m[1] * m[11] + m[12] * m[3] * m[9];
  inv[13] = m[0] * m[9] * m[14] - m[0] * m[10] * m[13] - m[8] * m[1] * m[14] + m[8] * m[2] * m[13] + m[12] * m[1] * m[10] - m[12] * m[2] * m[9];
  inv[2] = m[1] * m[6] * m[15] - m[1] * m[7] * m[14] - m[5] * m[2] * m[15] + m[5] * m[3] * m[14] + m[13] * m[2] * m[7] - m[13] * m[3] * m[6];
  inv[6] = -m[0] * m[6] * m[15] + m[0] * m[7] * m[14] + m[4] * m[2] * m[15] - m[4] * m[3] * m[14] - m[12] * m[2] * m[7] + m[12] * m[3] * m[6];
  inv[10] = m[0] * m[5] * m[15] - m[0] * m[7] * m[13] - m[4] * m[1] * m[15] + m[4] * m[3] * m[13] + m[12] * m[1] * m[7] - m[12] * m[3] * m[5];
  inv[14] = -m[0] * m[5] * m[14] + m[0] * m[6] * m[13] + m[4] * m[1] * m[14] - m[4] * m[2] * m[13] - m[12] * m[1] * m[6] + m[12] * m[2] * m[5];
  inv[3] = -m[1] * m[6] * m[11] + m[1] * m[7] * m[10] + m[5] * m[2] * m[11] - m[5] * m[3] * m[10] - m[9] * m[2] * m[7] + m[9] * m[3] * m[6];
  inv[7] = m[0] * m[6] * m[11] - m[0] * m[7] * m[10] - m[4] * m[2] * m[11] + m[4] * m[3] * m[10] + m[8] * m[2] * m[7] - m[8] * m[3] * m[6];
  inv[11] = -m[0] * m[5] * m[11] + m[0] * m[7] * m[9] + m[4] * m[1] * m[11] - m[4] * m[3] * m[9] - m[8] * m[1] * m[7] + m[8] * m[3] * m[5];
  inv[15] = m[0] * m[5] * m[10] - m[0] * m[6] * m[9] - m[4] * m[1] * m[10] + m[4] * m[2] * m[9] + m[8] * m[1] * m[6] - m[8] * m[2] * m[5];
  var det      = m[0] * inv[0] + m[1] * inv[4] + m[2] * inv[8] + m[3] * inv[12]; det = 1 / det; for (i = 0; i < 16; i++) inv[i] *= det; return inv; }
function resetView()      { slipFocus(); }

// ------------------------------------------------------------------ DOM-events
root.addEventListener("click", function (e      )      {
  if (e.target && e.target.id === "endbg") { S.cov = false; refresh(); return; }
  var t      = e.target.closest ? e.target.closest("[data-i],[data-a],[data-ask],[data-pin],[data-sw],[data-ring],[data-pick],[data-go],[data-cov],.row") : null; if (!t) return;
  if (t.dataset.ring) { if (t.dataset.ring === "__close") { S.ringSel = null; S.regime = null; } else { S.ringSel = t.dataset.ring; S.regime = null; } refresh(); return; }
  if (t.dataset.pick) { var sp0      = SP[S.active]; if (asked(sp0, t.dataset.pick)) { S.sel = t.dataset.pick; refresh(); scrollRow(t.dataset.pick); } else { S.multi[t.dataset.pick] = !S.multi[t.dataset.pick]; refresh(); } return; }
  if (t.dataset.go) { Object.keys(S.multi).filter(function (k      )      { return S.multi[k]; }).forEach(function (k      )      { ask(k); }); S.multi = {}; refresh(); return; }
  if (t.dataset.cov) { S.cov = t.dataset.cov === "1"; refresh(); return; }
  if (t.dataset.i !== undefined && t.classList.contains("snit")) { requestSwitch(+t.dataset.i); return; }
  if (t.dataset.a) { answer(t.dataset.id, t.dataset.a); e.stopPropagation(); return; }
  if (t.dataset.ask) { ask(t.dataset.ask); return; }
  if (t.dataset.pin) { var to      = SP.map(function (x      )      { return x.id; }).indexOf(t.dataset.pin); if (S.pins.length < 6 && !S.pins.some(function (p      )      { return p.to === t.dataset.pin && !p.done; })) { S.pins.push({ from: SP[S.active].id, to: t.dataset.pin, txt: SP[S.active].label + " → " + spLabel(t.dataset.pin), done: false }); log(0, "📌 noteret"); } refresh(); return; }
  if (t.dataset.sw) { if (t.dataset.sw === "no") { S.pending = null; refresh(); } else doSwitch(S.pending.to, t.dataset.sw); return; }
  if (t.classList.contains("row") && t.dataset.id) { S.sel = S.sel === t.dataset.id ? null : t.dataset.id; refresh(); }
});
$("tg2").onclick = function ()      { setMode("2d"); }; $("tg3").onclick = function ()      { setMode("3d"); };
$("oh").onclick = function ()      { S.order = "std"; refresh(); }; $("oe").onclick = function ()      { S.order = "evid"; refresh(); };
$("illus").onclick = function ()      { S.illus = !S.illus; refresh(); }; $("snd").onclick = function ()      { S.sound = !S.sound; refresh(); };
$("reset").onclick = resetView; if ($("unfocus")) $("unfocus").onclick = function ()      { slipFocus(); refresh(); }; $("exp").onclick = function ()      { S.expanded = !S.expanded; root.classList.toggle("expanded", S.expanded); $("exp").textContent = S.expanded ? "✕ Luk udvidet" : "⤢ Udvid"; resize(); };
$("fs").onclick = function ()      { var el      = $("stagebox"); if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(function ()      { el.classList.toggle("maxi"); resize(); }); else { el.classList.toggle("maxi"); resize(); } };
onKeyK = function (e      )      { if (e.key === "Escape") { $("stagebox").classList.remove("maxi"); if (S.expanded) $("exp").click(); } }; window.addEventListener("keydown", onKeyK);
$("json").onclick = exportJSON; $("done").onclick = end;
var onAsk      = function (e      )      { if (e && e.preventDefault) e.preventDefault(); var v      = $("q").value.trim(); if (!v) return; var rg      = regimeOf(v); if (rg) { $("q").value = ""; S.ringSel = rg.ring; S.regime = rg; S.multi = {}; put($("dym")); refresh(); return; } var m      = match(v); $("q").value = "";
  if (m.hit) { ask(m.hit.id, true); put($("dym")); }
  else put($("dym"), (m.none ? "Ikke genkendt. " : "") + "Mente du … ", m.maybe.map(function (it      )      { return [h("button", { class: "mini", "data-ask": it.id }, it.q), " "]; }));
};
$("askbtn").onclick = onAsk; $("q").onkeydown = function (e      )      { if (e.key === "Enter") onAsk(e); };
RESZ = resize; window.addEventListener("resize", resize);
API.reset = resetSpiral; API.select = function (id      )      { var ix      = SP.map(function (x      )      { return x.id; }).indexOf(id); if (ix >= 0 && ix !== S.active) selectEtage(ix); };

// ------------------------------------------------------------------ loop
function resize()      { var r      = $("stage").getBoundingClientRect(); W = Math.max(200, r.width); H = Math.max(200, r.height); dpr = Math.min(window.devicePixelRatio || 1, 2);
  [cv, ov, bg].forEach(function (c      )      { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); c.style.width = W + "px"; c.style.height = H + "px"; }); }
var last      = performance.now(), clockAcc      = 0;
// kun verifikation (#still=1): headless-screenshot fanger ikke canvas-lag → flad dem til ét <img>
function snapshot()      { var c      = document.createElement("canvas"); c.width = bg.width; c.height = bg.height; var x      = c.getContext("2d"); x.drawImage(bg, 0, 0); if (glOk) x.drawImage(cv, 0, 0); x.drawImage(ov, 0, 0);
  var im      = $("snapimg"); if (!im) { im = document.createElement("img"); im.id = "snapimg"; im.style.position = "absolute"; im.style.left = "0"; im.style.top = "0"; im.style.pointerEvents = "none"; $("stage").appendChild(im); } im.style.width = W + "px"; im.style.height = H + "px"; im.src = c.toDataURL("image/png"); }
function frame(now      )      {
  var dt      = Math.min(0.1, (now - last) / 1000); last = now; if (!STILL) wxT += dt;
  var k      = STILL ? 1 : 1 - Math.pow(0.001, dt);
  var two      = S.mode === "2d" ? 1 : 0; anim.two += (two - anim.two) * k; if (Math.abs(anim.two - two) < 0.002) anim.two = two;
  var dr      = ((anim.rotT - anim.rot + 540) % 360) - 180; anim.rot += dr * k;
  if (S.mode === "2d") { camT.pitch = Math.PI / 2 - 0.001; camT.yaw = 0; camT.dist = 2.9; camT.tx = camT.ty = camT.tz = 0; }
  else if (!userCam) { camT.yaw = CAM3D.yaw; camT.pitch = CAM3D.pitch; camT.dist = CAM3D.dist; camT.tx = camT.ty = camT.tz = 0; }
  cam.yaw += (camT.yaw - cam.yaw) * k; cam.pitch += (camT.pitch - cam.pitch) * k; cam.dist += (camT.dist - cam.dist) * k;
  cam.tx += (camT.tx - cam.tx) * k; cam.ty += (camT.ty - cam.ty) * k; cam.tz += (camT.tz - cam.tz) * k;
  if (S.started && !S.ended && !STILL) { clockAcc += dt; if (clockAcc >= 1) { clockAcc -= 1; S.clock = Math.max(0, S.clock - 1); if (!S.clock) end(); } }
  $("clock").textContent = "⏱️ " + Math.floor(S.clock / 60) + ":" + ("0" + S.clock % 60).slice(-2);
  try { VP = camVP(); renderBG(dt); renderGL(); renderOverlay((window       ).__R || { steps: [] }); if (STILL) snapshot(); } catch (err     ) { $("stat").textContent += " ⚠️ " + err.message + " " + (err.stack || "").split("\n")[1]; (window       ).__still_done = true; return; }
  if (!STILL || !(window       ).__still_done) { (window       ).__still_done = STILL; RAFK = DEAD ? 0 : requestAnimationFrame(frame); }
}
glOk = initGL();
$("stat").textContent = (glOk ? "WebGL1 ✓" : "⚠️ Ingen WebGL – kun overlay (fallback, ikke hovedsti)") + " · " + VERTS + " verts · " + Math.round(TRIS) + " tris · dpr ≤ 2 · " + D.version;
resize(); anim.rotT = anim.rot = absLon(SP[S.active].home);

// ------------------------------------------------------------------ demo-tilstande (kun til PNG-verifikation; #demo=… & still=1)
(window       ).KUGLE = { S: S, ask: ask, answer: answer, setMode: setMode, resetView: resetView, slipFocus: slipFocus, flyToSlice: flyToSlice, flyToNode: flyToNode, cam: cam, camT: camT, engine: engine, exportJSON: exportJSON, refresh: refresh, end: end, requestSwitch: requestSwitch, doSwitch: doSwitch };
var demo      = Q.get("demo");
if (demo) {
  var hp      = function ()      { ask("k1"); answer("k1", "ja"); };
  if (/moment|modal|slice|evid|vec/.test(demo)) { hp(); ask("k2"); answer("k2", "ja"); ask("k3"); answer("k3", "ja"); ask("k4"); answer("k4", "nej"); ask("m1"); ask("me1"); answer("me1", "ja"); S.sel = "k2"; }
  if (demo === "side") { hp(); }
  if (/slice|moment2d|evid|modal/.test(demo)) S.mode = "2d";
  if (/evidB/.test(demo)) S.order = "evid";
  if (demo === "modal") { S.expanded = true; root.classList.add("expanded"); $("exp").textContent = "✕ Luk udvidet"; }
  if (demo === "rot") { userCam = true; cam.yaw = camT.yaw = 2.3; cam.pitch = camT.pitch = -0.25; cam.dist = camT.dist = 5.2; }
  if (demo === "reset") { userCam = true; cam.yaw = 2.3; cam.pitch = -0.25; cam.dist = 5.2; resetView(); }
  if (demo === "end") { hp(); ask("k2"); answer("k2", "ja"); ask("m1"); ask("kr2"); S.mode = "2d"; end(); }
  if (demo === "bs") { S.active = 1; S.landscape = 1; anim.rotT = anim.rot = absLon("hjerte-kar"); ask("b1"); answer("b1", "ja"); ask("b3"); answer("b3", "ja"); ask("b5"); answer("b5", "ja"); ask("b10"); answer("b10", "ja"); S.mode = "2d"; }
  if (demo === "small") { hp(); ask("k2"); answer("k2", "ja"); }
  if (demo === "focus") { hp(); ask("k2"); answer("k2", "ja"); S.mode = "3d"; flyToSlice(0); }
  if (demo === "surf") { hp(); userCam = true; S.focus = null; cam.yaw = camT.yaw = 1.15; cam.pitch = camT.pitch = 0.18; cam.dist = camT.dist = 4.4; cam.tx = camT.tx = 0.62; cam.ty = camT.ty = -0.12; cam.tz = camT.tz = 0.25; }
  if (/^sepsis[12]?$/.test(demo)) { S.mode = "3d"; S.wxForce = { kind: "klar", a: { t: "bakterie", lv: demo === "sepsis2" ? 3 : demo === "sepsis1" ? 1 : 2, c: "#c92a2a" } }; $("wxdemo").style.display = "block"; }
  if (demo === "aura") { S.active = 5; S.landscape = 5; anim.rotT = anim.rot = absLon(SP[5].home); ask("r4"); answer("r4", "ja"); }
  if (demo === "default") { }
  S.started = false; resize();
}
refresh(); if (STILL) { try { var R0      = (window       ).__R, w0      = wxNow, sp0      = SP[S.active]; $("stat").textContent += " · [still] vejr=" + w0.kind + (w0.a ? "/" + w0.a.t + "/lv" + w0.a.lv : "") + (w0.b ? " + " + w0.b.t + "/lv" + w0.b.lv : "") + (S.wxForce ? " (🧪 tvunget)" : "") + (R0 && R0.E ? " · E: " + sp0.dx.slice(0, 8).map(function (d      )      { return d[0] + " " + (R0.E[d[0]] >= 0 ? "+" : "") + R0.E[d[0]].toFixed(2) + " (" + R0.p[d[0]].toFixed(1) + "%)"; }).join(", ") : ""); } catch (e9     ) {} anim.two = S.mode === "2d" ? 1 : 0; if (!userCam && !S.focus) resetView(); window.scrollTo(0, 0); (window       ).__still_done = true; frame(performance.now()); setTimeout(function ()      { window.scrollTo(0, 0); frame(performance.now()); }, 300); }
else RAFK = DEAD ? 0 : requestAnimationFrame(frame);

  } catch (err     ) {
    const st = root.querySelector("#stat"); if (st) st.textContent = "⚠️ Spiralen kunne ikke starte: " + String(err);
  }
  const stop = () => { DEAD = true; if (RAFK) cancelAnimationFrame(RAFK); if (RESZ) window.removeEventListener("resize", RESZ); if (onKeyK) window.removeEventListener("keydown", onKeyK); root.classList.remove("expanded"); };
  return { stop, reset: () => { if (API.reset) API.reset(); }, select: (id        ) => { if (API.select) API.select(id); } };
}
var el = document.getElementById("spiral");
if (el && KUGLE_DATA) kugleStart(el, { hash: window.location.hash });
})();
