// World axes are length, width (towards viewer), height.
const home = () => ({
  a: .65,
  b: .39,
  z: 1,
  x: 0,
  y: 0,
  ortho: false
});
let cam = home(),
  flags = {
    Grid: true
  },
  hits = [],
  focusVar = -1,
  points = new Map(),
  dragged = false;
function space(canvas, d, c = home(), size = .45, cy = .48) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    D = Math.min(devicePixelRatio, 2);
  if (!w || !h) return;
  canvas.width = w * D;
  canvas.height = h * D;
  const g = canvas.getContext('2d');
  if (!g) return;
  g.scale(D, D);
  let A = Math.sin(c.a),
    B = Math.cos(c.a),
    C = Math.sin(c.b),
    E = Math.cos(c.b),
    scale = Math.min(w, h) * size * c.z / Math.max(...d);
  function p([x, y, z]) {
    let t = x * A + y * B,
      f = t * E + z * C,
      k = scale / (1 - (c.ortho ? 0 : f * Math.min(scale, Math.min(w, h) * .7 / Math.max(...d)) / (Math.max(w, h) * 4)));
    return [w * .485 + c.x + (x * B - y * A) * k, h * cy + c.y + (t * C - z * E) * k, f];
  }
  function path(ps, col, width = 1, fill = null) {
    g.beginPath();
    ps.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
    if (fill) {
      g.closePath();
      g.fillStyle = fill;
      g.fill();
    }
    if (col) {
      g.lineWidth = width;
      g.strokeStyle = col;
      g.stroke();
    }
  }
  function line(a, b, col, l) {
    path([p(a), p(b)], col, l);
  }
  let normal = [A * E, B * E, C];
  function block(center, d, color, alpha = 1, div = [1, 1, 1], metal = false, edge = '#e5f5ff99') {
    let corner = (i, j, k) => p(center.map((v, n) => v + d[n] * [i, j, k][n] / 2));
    let faces = [];
    for (let i = 0; i < 3; i++) for (let sign of [-1, 1]) {
      if (sign * normal[i] < 1e-7 && alpha >= .99) continue;
      let at = (x, y) => {
        let a = [0, 0, 0];
        a[i] = sign;
        a[(i + 1) % 3] = x;
        a[(i + 2) % 3] = y;
        return corner(...a);
      };
      let ps = [at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)];
      faces.push({
        i,
        sign,
        at,
        ps,
        depth: ps.reduce((s, v) => s + v[2], 0)
      });
    }
    for (let {
      i,
      sign,
      at,
      ps
    } of faces.sort((a, b) => a.depth - b.depth)) {
      g.save();
      g.globalAlpha = alpha;
      let rgb = color.slice(1).match(/../g).map(x => parseInt(x, 16)),
        brightness = i === 2 ? sign > 0 ? 1.12 : .48 : i === 0 ? .62 : .9;
      let xs = ps.map(v => v[0]),
        ys = ps.map(v => v[1]),
        l = Math.min(...xs),
        r = Math.max(...xs),
        u = Math.min(...ys),
        b = Math.max(...ys);
      let grad = g.createLinearGradient(l, u, r, b);
      [1.06, .93, 1.075, .98, .81].forEach((f, j) => grad.addColorStop(j / 4, 'rgb(' + rgb.map(x => Math.round(x * f * brightness)).join(',') + ')'));
      path(ps, edge, metal ? 1.65 : .85, grad);
      g.clip();
      if (metal) {
        let seed = 123;
        const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
        g.globalAlpha = alpha * .08;
        let [dx, dy] = [ps[1][0] - ps[0][0], ps[1][1] - ps[0][1]];
        if (i === 1) {
          dx = ps[3][0] - ps[0][0];
          dy = ps[3][1] - ps[0][1];
        }
        for (let j = 0; j < 2600; j++) {
          let x = l + rand() * (r - l),
            y = u + rand() * (b - u),
            f = rand() - .5;
          path([[x, y], [x + dx * f, y + dy * f]], rand() > .45 ? 'white' : '#000818', rand() * .85);
        }
        g.globalAlpha = alpha;
        path([...ps, ps[0]], '#fff9', 2.5);
      }
      for (let axis of [0, 1]) {
        let n = div[(i + 1 + axis) % 3];
        for (let j = 1; j < n && j < 101; j++) {
          let a = 2 * j / n - 1;
          path(axis ? [at(-1, a), at(1, a)] : [at(a, -1), at(a, 1)], '#0a325b99', n > 20 ? .48 : 1.2);
        }
      }
      g.restore();
    }
  }
  return {
    p,
    g,
    w,
    h,
    path,
    line,
    block,
    scale,
    normal
  };
}
function cellsFor(s) {
  let cell = units[0][s.u[0]],
    ratios = s.d.map(x => x / cell);
  if (ratios.every(x => x <= 1)) cell = Math.max(...s.d) / 2;
  cell = Math.max(cell, Math.max(...s.d) / 100);
  return s.d.map(x => Math.max(1, Math.ceil(x / cell - 1e-9)));
}
function gridStep(max) {
  return .2 * 2 ** Math.floor(Math.log2(max) + .25);
}
function draw() {
  const d = s.d,
    [L, W, H] = d,
    max = Math.max(...d),
    canvas = $('view'),
    small = canvas.clientWidth < 450;
  let env = space(canvas, d, cam, (small ? .345 : .408) * (flags.Layers ? .82 : 1) * Math.max(.59, Math.min(1.11, 1 + .135 * Math.log2(max))));
  if (!env) {
    if (!canvas.getContext('2d')) $('shape').textContent = 'Graphics unavailable · use the numerical controls';
    return;
  }
  const {
    p,
    g,
    w,
    h,
    path,
    line,
    block,
    scale,
    normal
  } = env;
  hits = [];
  const floor = -H / 2 - (flags.Layers ? .24 * H : 0),
    step = gridStep(max);
  if (flags.Grid) {
    for (let i = -18; i <= 18; i++) for (let k of [0, 1]) {
      let a = i * step,
        b = 18 * step;
      line(k ? [a, -b, floor] : [-b, a, floor], k ? [a, b, floor] : [b, a, floor], i % 5 ? '#769dcc28' : '#76a8e94d', .8);
    }
    let fade = g.createLinearGradient(0, 0, 0, h * .63);
    fade.addColorStop(0, '#0d192bf7');
    fade.addColorStop(.45, '#112038a0');
    fade.addColorStop(1, '#11203800');
    g.fillStyle = fade;
    g.fillRect(0, 0, w, h);
  }
  let [cx, cy] = p([0, 0, floor]);
  g.save();
  g.translate(cx, cy);
  g.scale(1, .41);
  let shadow = g.createRadialGradient(0, 0, 0, 0, 0, max * scale * 1.14);
  shadow.addColorStop(0, '#010718f0');
  shadow.addColorStop(.58, '#01091890');
  shadow.addColorStop(1, '#0c1c3000');
  g.fillStyle = shadow;
  g.fillRect(-2 * w, -2 * h, 4 * w, 4 * h);
  g.restore();
  let col = materials[s.mat][1],
    fluid = ['Air', 'Water', 'Glass'].includes(s.mat),
    transparent = flags['X-ray'] || fluid || s.mat === 'Hollow steel',
    n = flags.Layers ? 4 : 1;
  let div = flags.Units ? cellsFor(s) : [1, 1, 1];
  if (s.mat === 'Hollow steel') block([0, 0, 0], d.map(x => x * Math.cbrt(.9)), '#112233', .6);
  if (flags['X-ray'] || focusVar === 3 || focusVar === 5) {
    for (let i = 0; i < 125; i++) {
      let [x, y] = p(d.map((a, j) => a * (Math.floor(i / 5 ** j) % 5 - 2) / 5));
      g.fillStyle = focusVar === 3 ? colors[3] : colors[5];
      g.beginPath();
      g.arc(x, y, Math.min(5, max * scale / 48), 0, 7);
      g.fill();
    }
  }
  for (let j = 0; j < n; j++) {
    let i = normal[2] > 0 ? j : n - j - 1;
    block([0, 0, (i - (n - 1) / 2) * H / n * 1.6], [L, W, H / n], col, transparent ? .24 : focusVar >= 3 && focusVar !== 4 ? .22 : 1, [div[0], div[1], Math.ceil(div[2] / n)], n === 1 && !transparent, focusVar === 4 ? colors[4] : '#dfedffbb');
  }
  if (fluid) block([0, 0, 0], d.map(v => v * 1.02), '#7cdafa', .1);
  function label(text, x, y, color, i) {
    g.font = '600 ' + (small ? 12 : 14) + 'px Arial';
    let a = g.measureText(text).width / 2 + 9;
    x = Math.max(a + 3, Math.min(w - a - 4, x));
    y = Math.min(h - (small ? 111 : 89), Math.max(62, y));
    g.beginPath();
    g.roundRect(x - a, y - 13, a * 2, 26, 6);
    g.fillStyle = '#0a1526';
    g.fill();
    g.strokeStyle = color + '88';
    g.stroke();
    g.textAlign = 'center';
    g.fillStyle = color;
    g.fillText(text, x, y + 5);
    hits.push([x, y, a, i]);
  }
  let signs = normal.map(v => v >= 0 ? 1 : -1);
  let labels = [];
  for (let i = 0; i < 3; i++) {
    let a = d.map((v, j) => v / 2 * signs[j] * (i === 2 ? j === 0 ? -1 : 1 : j === 2 ? -1 : 1)),
      b = a.slice();
    a[i] = -d[i] / 2;
    b[i] = d[i] / 2;
    let A = p(a),
      B = p(b),
      dx = B[0] - A[0],
      dy = B[1] - A[1],
      len = Math.hypot(dx, dy);
    if (len < 4) continue;
    let nx = -dy / len,
      ny = dx / len,
      center = p([0, 0, 0]);
    if (nx * (A[0] - center[0]) + ny * (A[1] - center[1]) < 0) {
      nx *= -1;
      ny *= -1;
    }
    let shift = (q, n) => [q[0] + nx * n, q[1] + ny * n],
      gap = small ? 17 : 26,
      col = colors[i];
    if (i === focusVar) path([A, B], col, 5);
    for (let t of [A, B]) path([shift(t, 3), shift(t, gap + 6)], col, 1.15);
    path([shift(A, gap), shift(B, gap)], col, i === focusVar ? 3 : 1.45);
    for (let t of [A, B]) {
      g.beginPath();
      g.arc(...shift(t, gap), 2.4, 0, 7);
      g.fillStyle = col;
      g.fill();
    }
    labels.push([sym[i] + '  ' + fmt(d[i] / units[0][s.u[0]]) + ' ' + s.u[0], ...shift([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], gap), col, i]);
  }
  labels.forEach(args => label(...args));
  if (flags.Units || flags.Layers) {
    g.font = '12px Arial';
    g.fillStyle = '#e0efff';
    g.textAlign = 'center';
    g.fillText(flags.Layers ? '4 equal layers · gaps excluded' : div.join(' × ') + ' cells · edges ' + d.map((v, i) => fmt(v / div[i] / factor(0))).join(' × ') + ' ' + un(0), w / 2, small ? 55 : h - 76, w - 50);
  }
  let x = 41,
    y = h - 103;
  g.font = 'bold 11px Arial';
  for (let i = 0; i < 3; i++) {
    let a = [0, 0, 0];
    a[i] = max * .1;
    let o = p([0, 0, 0]),
      q = p(a),
      dx = (q[0] - o[0]) * 240 / (max * scale),
      dy = (q[1] - o[1]) * 240 / (max * scale);
    path([[x, y], [x + dx, y + dy]], colors[i], 2);
    g.fillStyle = colors[i];
    g.fillText(['X', 'Z', 'Y'][i], x + dx * 1.35, y + dy * 1.35 + 3);
  }
  if (flags.Ruler) {
    let len = 10 ** Math.floor(Math.log10(90 / scale)),
      a = len * scale;
    path([[16, 63], [16 + a, 63]], '#fff');
    for (let j = 0; j <= 10; j++) path([[16 + j * a / 10, 63], [16 + j * a / 10, 70]], '#fff');
    g.fillStyle = 'white';
    g.textAlign = 'left';
    g.fillText(fmt(len) + ' m at center', 16, 84);
    if (max >= .2 && max <= 20) {
      block([-L * .5 - max * .25, 0, floor + .12], [.085, .055, .24], '#ed9f38');
      g.fillText('24 cm carton', 16, 100);
    }
  }
}
function setCamera(v) {
  cam = home();
  cam.ortho = v !== 'Perspective';
  if (['Top', 'Bottom', 'Side', 'Front'].includes(v)) {
    cam.a = v === 'Side' ? Math.PI / 2 : 0;
    cam.b = v === 'Top' ? Math.PI / 2 : v === 'Bottom' ? -Math.PI / 2 : 0;
  }
  draw();
}
function zoom(f) {
  cam.z = Math.max(.15, Math.min(6, cam.z * f));
  draw();
}
function interact() {
  let el = $('view'),
    start;
  el.onpointerdown = e => {
    el.setPointerCapture(e.pointerId);
    points.set(e.pointerId, [e.clientX, e.clientY]);
    start = [e.clientX, e.clientY];
    dragged = points.size > 1;
  };
  el.onpointermove = e => {
    let a = points.get(e.pointerId);
    if (!a) return;
    let dx = e.clientX - a[0],
      dy = e.clientY - a[1];
    points.set(e.pointerId, [e.clientX, e.clientY]);
    if (Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 4) dragged = true;
    if (points.size > 1) {
      let b = [...points].find(v => v[0] !== e.pointerId)[1];
      cam.x += dx / 2;
      cam.y += dy / 2;
      zoom(Math.max(1, Math.hypot(e.clientX - b[0], e.clientY - b[1])) / Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1])));
      return;
    }
    if (flags.Pan || e.shiftKey || e.buttons === 2) {
      cam.x += dx;
      cam.y += dy;
    } else {
      cam.a += dx * .009;
      cam.b = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, cam.b + dy * .009));
      $('camera').value = cam.ortho ? 'Orthographic' : 'Perspective';
    }
    draw();
  };
  el.onpointerup = e => {
    points.delete(e.pointerId);
    if (!dragged) {
      let hit = hits.find(([x, y, a]) => Math.abs(x - e.offsetX) < a && Math.abs(y - e.offsetY) < 18);
      highlight(hit ? hit[3] : -1);
    }
  };
  el.onpointercancel = e => points.delete(e.pointerId);
  el.oncontextmenu = e => e.preventDefault();
  el.onwheel = e => {
    e.preventDefault();
    zoom(Math.exp(-e.deltaY * .001));
  };
  new ResizeObserver(draw).observe(el);
}
