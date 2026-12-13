const $ = id => document.getElementById(id),
  esc = t => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const paths = {
  cube: 'M12 2 2 7v10l10 5 10-5V7L12 2M2 7l10 5 10-5M12 12v10',
  lab: 'M9 3h6M10 3v7L3 20q0 1 1 1h16q1 0 1-1l-7-10V3M7 15h10',
  book: 'M12 6Q7 3 2 5v14q6-2 10 1 4-3 10-1V5q-5-2-10 1v14',
  compare: 'M12 3v17M7 21h10M2 6h20M5 6 1 15q4 4 8 0L5 6M19 6l-4 9q4 4 8 0L19 6',
  practice: 'M1 9l11-5 11 5-11 5L1 9M5 11v6q7 5 14 0v-6M22 10v7',
  note: 'M6 3h14v18H6zM3 7h5M3 12h5M3 17h5M11 8h5M11 12h5',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  reset: 'M3 4v6h6M3 10a9 9 0 1 1 2 8',
  control: 'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 4h4v4H7zM13 10h4v4h-4zM7 16h4v4H7z',
  down: 'M6 9l6 6 6-6',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  unlock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16',
  pan: 'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
  full: 'M3 9V3h6M15 3h6v6M3 15v6h6M15 21h6v-6',
  Grid: 'M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18',
  Layers: 'M2 7l10-5 10 5-10 5L2 7M2 12l10 5 10-5M2 17l10 5 10-5',
  'X-ray': 'M1 12Q12-4 23 12 12 28 1 12M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  ruler: 'M2 16 16 2l6 6L8 22zM6 12l3 3M10 8l3 3M14 4l3 3',
  formula: 'M19 4h-3q-3 0-4 6l-2 7q-1 5-6 3M6 10h11M15 15l6 6M21 15l-6 6',
  bulb: 'M9 18h6q0-3 2-4a7 7 0 1 0-10 0q2 1 2 4M10 21h4',
  graph: 'M3 3v18h18M6 16l5-6 4 3 6-8',
  history: 'M3 5v5h5M3 10a9 9 0 1 1 2 8M12 7v6l4 2',
  close: 'M5 5l14 14M19 5 5 19',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6'
};
function icon(k) {
  return '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="' + (paths[k] || paths.cube) + '"/></svg>';
}
function btn(t, fn, k = '', cl = '', title = '') {
  return '<button class="' + cl + '" onclick="' + esc(fn) + '" ' + (title ? 'aria-label="' + esc(title) + '" title="' + esc(title) + '"' : '') + '>' + (k ? icon(k) : '') + t + '</button>';
}
function opts(a, v) {
  return a.map((x, i) => '<option value="' + i + '" ' + (i === v ? 'selected' : '') + '>' + esc(x) + '</option>').join('');
}
function choose(a, v, fn, label, cl = '') {
  return '<select class="' + cl + '" aria-label="' + label + '" onchange="' + fn + '">' + opts(a, v) + '</select>';
}
function panel(title, body, id = 'modal') {
  let m = $(id);
  m.innerHTML = '<div class="dialoghead between"><h2>' + title + '</h2>' + btn('', "$('" + id + "').close()", 'close', '', 'Close') + '</div><div class="content">' + body + '</div>';
  if (!m.open) m.showModal();
  m.scrollTop = 0;
}
let timer;
function toast(t) {
  $('toast').textContent = t;
  clearTimeout(timer);
  timer = setTimeout(() => $('toast').textContent = '', 3700);
}
const fresh = () => ({
  s: initial(),
  level: 3,
  logs: [],
  skills: {},
  xp: 0,
  notes: '',
  journal: []
});
let db = {
    current: 0,
    names: ['Explorer'],
    people: [fresh()]
  },
  person,
  s,
  level,
  tab = 0,
  graph = 1,
  domain,
  known,
  modeNames = ['Fixed mass', 'Fixed material density', 'Fixed volume'];
try {
  db = JSON.parse(localStorage.buckley001 || 'null') || db;
} catch {}
function save() {
  try {
    localStorage.buckley001 = JSON.stringify(db);
  } catch {
    toast('Storage unavailable. Export this session before leaving.');
  }
}
function showMobile(id) {
  document.body.dataset.pane = id;
  plot();
  for (let b of $('mobile').children) b.classList.toggle('on', b.dataset.target === id);
}
function boot() {
  person = db.people[db.current];
  s = person.s;
  graph = [1, 0, 2][s.mode];
  level = person.level;
  $('nav').innerHTML = [['Experiment', 'lab', 'experiment()'], ['Lessons', 'book', 'lessons()'], ['Compare', 'compare', 'compare()'], ['Practice', 'practice', 'practice()'], ['Notebook', 'note', 'notebook()']].map(a => btn(a[0], a[2], a[1])).join('');
  $('account').innerHTML = btn('', 'dictionary()', 'book', 'plain', 'Dictionary') + btn('', 'db.light=!db.light;document.body.classList.toggle("light");plot();save()', 'sun', 'plain', 'Change theme') + btn(esc(db.names[db.current].slice(0, 1).toUpperCase()), 'profiles()', '', 'avatar', 'Family profiles');
  document.body.classList.toggle('light', !!db.light);
  $('level').innerHTML = opts(['Level 1 · Ages 5–7', 'Level 2 · Ages 8–11', 'Level 3 · Middle school', 'Level 4 · Intro college', 'Level 5 · Engineering'], level);
  $('level').onchange = e => {
    level = person.level = +e.target.value;
    render();
  };
  showMobile('controls');
  $('reset').innerHTML = icon('reset') + 'Reset lab';
  interact();
  render();
}
function resetAll() {
  person.s = s = initial();
  flags = {
    Grid: true
  };
  focusVar = -1;
  cam = home();
  $('camera').value = 'Perspective';
  graph = 1;
  tab = 0;
  render();
}
function toolsUI() {
  $('tools').innerHTML = [['full', "$('scene').classList.toggle('full')", 'Full screen'], ['plus', 'zoom(1.2)', 'Zoom in'], ['minus', 'zoom(1/1.2)', 'Zoom out'], ['pan', "toggle('Pan')", 'Pan'], ['ruler', "toggle('Ruler')", 'Ruler and reference'], ['reset', "$('camera').value='Perspective';setCamera('Perspective')", 'Reset camera']].map(([k, f, t]) => btn('', f, k, flags[t] || k === 'ruler' && flags.Ruler ? 'on' : '', t)).join('');
  $('toggles').innerHTML = ['Grid', 'Units', 'Layers', 'X-ray'].map(k => btn(k, "toggle('" + k + "')", k, flags[k] ? 'on' : '')).join('');
}
function toggle(k) {
  flags[k] = !flags[k];
  toolsUI();
  draw();
  if (flags[k] && k === 'Units') toast('Equal subdivisions. See Observations for the size of each cell.');
  if (flags[k] && k === 'X-ray') toast('Illustrative sample points only. Each point represents an equal region.');
  bottom();
}
const un = i => s.u[group(i)],
  factor = i => units[group(i)][un(i)],
  measurementValue = i => values(s)[i] / factor(i),
  measure = i => fmt(measurementValue(i)) + ' ' + un(i);
function highlight(i) {
  if ($('modal').open) $('modal').close();
  focusVar = focusVar === i ? -1 : i;
  draw();
  equations();
}
function setMode(i) {
  s.mode = i;
  graph = [1, 0, 2][i];
  render();
}
function update(i, x, slide = false) {
  if (!change(s, i, x * factor(i))) {
    toast('Use a positive number. All SI quantities must stay between 10⁻³⁰ and 10³⁰.');
    render();
    return;
  }
  if (slide) {
    for (let j = 0; j < 6; j++) {
      let el = $('num' + j);
      if (el) el.value = +measurementValue(j).toPrecision(10);
      if (i !== j && $('range' + j)) syncRange(j);
    }
    $('mat').innerHTML = swatch(s.mat) + s.mat + icon('down');
    refresh();
  } else render();
}
function syncRange(i) {
  let el = $('range' + i);
  el.value = Math.log2(measurementValue(i) / el.dataset.base);
  el.style.setProperty('--fill', 50 + el.value * 12.5 + '%');
}
function field(i) {
  let lock = i === 3 ? s.mode !== 2 : i === 5 ? s.mode === 1 : s.mode === 2,
    disabled = lock ? 'disabled' : '',
    v = measurementValue(i);
  return '<div class="field" style="--c:' + colors[i] + '"><div class="between">' + btn('<span class="dot"></span>' + names[i], 'highlight(' + i + ')', '', 'var') + '<div class="step row"><button ' + disabled + ' aria-label="Decrease ' + names[i] + '" onclick="update(' + i + ',measurementValue(' + i + ')*.9)">−</button><input ' + disabled + ' aria-label="' + names[i] + '" inputmode="decimal" id="num' + i + '" value="' + +v.toPrecision(10) + '" onchange="update(' + i + ',Number(this.value))" onkeydown="if(event.key===\'Enter\')this.blur()"><small>' + un(i) + '</small><button ' + disabled + ' aria-label="Increase ' + names[i] + '" onclick="update(' + i + ',measurementValue(' + i + ')*1.1)">+</button></div></div>' + (lock ? '<small>' + (i === 3 && s.mode === 1 ? 'Calculated from ρ × V' : 'Locked') + '</small>' : '<input aria-label="Adjust ' + names[i] + '" type="range" min="-4" max="4" step=".01" value="0" data-base="' + v + '" id="range' + i + '" style="--fill:50%" oninput="syncFrom(this,' + i + ')" onchange="render()">') + '</div>';
}
function syncFrom(el, i) {
  el.style.setProperty('--fill', 50 + el.value * 12.5 + '%');
  update(i, el.dataset.base * 2 ** el.value, true);
}
function swatch(k) {
  return '<span class="swatch" style="background:linear-gradient(135deg,#fff9,transparent 48%,#0005),' + materials[k][1] + '"></span>';
}
function lockCube() {
  if (graph >= 3 && s.lock) graph = 0;
  if (!s.lock) s.d.fill(Math.cbrt(values(s)[4]));
  s.lock = !s.lock;
  render();
}
function render() {
  document.body.classList.toggle('young', level === 0);
  if (graph >= 3 && (!s.lock || s.mode !== 1)) graph = [1, 0, 2][s.mode];
  let open = $('extra')?.open;
  $('controls').innerHTML = '<div class="between"><h2>' + icon('control') + 'Controls</h2>' + btn('Units', 'unitPanel()', 'ruler', 'tiny') + '</div><label>Material</label><button class="pick" id="mat" onclick="library()">' + swatch(s.mat) + s.mat + icon('down') + '</button><label>Experiment mode</label>' + choose(modeNames, s.mode, 'setMode(+this.value)', 'Experiment mode', 'wide') + (level === 0 ? '<small>' + ['Keep the same stuff. Change the box.', 'Keep the same kind of stuff. Make a bigger or smaller box.', 'Keep the same box. Change how much is inside.'][s.mode] + '</small>' : '') + '<div class="rule between"><h2>Dimensions</h2>' + btn('Cube lock', 'lockCube()', s.lock ? 'lock' : 'unlock', 'tiny ' + (s.lock ? 'on' : '')) + '</div>' + [0, 1, 2].map(field).join('') + '<div class="rule">' + field(3) + '</div><details id="extra" ' + (open ? 'open' : '') + '><summary>Volume &amp; density controls</summary>' + field(4) + field(5) + '<p class="muted">Editing volume scales each edge equally in proportion. Editing density changes ' + (s.mode === 0 ? 'volume.' : 'mass at fixed volume.') + '</p></details>';
  toolsUI();
  domain = null;
  refresh();
}
function refresh() {
  $('quick').innerHTML = '<span style="color:' + colors[4] + '">V ' + measure(4) + '</span><span style="color:' + colors[5] + '">ρ ' + measure(5) + '</span>';
  let d = s.d;
  $('shape').innerHTML = icon('cube') + (Math.max(...d) / Math.min(...d) < 1 + 1e-10 ? 'Cube' : 'Rectangular prism');
  draw();
  equations();
  bottom();
  save();
}
function unitPanel() {
  panel('Measurement units', s.u.map((u, i) => '<label>' + ['All lengths', 'Mass', 'Volume', 'Density'][i] + '</label>' + choose(Object.keys(units[i]), Object.keys(units[i]).indexOf(u), 's.u[' + i + ']=Object.keys(units[' + i + '])[this.value];render();unitPanel()', 'Unit ' + i, 'wide')).join('') + '<p>' + names.map((n, i) => n + ' = ' + measure(i)).join(' · ') + '</p>Smaller units take more copies to cover the same quantity. A meter contains 100 centimeters. Changing units leaves the physical sample unchanged.<p>Calculations use SI internally. Worked steps show coherent SI units before conversion.</p>' + btn('Done', "$('modal').close()", '', 'primary wide'));
}
function library(k = s.mat) {
  let [r, c, formula, use, why, state] = materials[k];
  panel('Material library', '<div class="box"><h2>' + swatch(k) + k + ' · ' + fmt(r || values(s)[5]) + ' kg/m³</h2><p>' + formula + ' · ' + (state || 'Solid near 20 °C') + ' · ≈1 atm</p>' + use + '. ' + why + '<p class="muted">Reference values vary with temperature, pressure, composition and structure. Gas and liquid fill a rigid container of negligible mass. Each selection replaces the sample at reference conditions.</p>' + (r ? btn('Use ' + k + (s.mode === 0 ? ' · resize at fixed mass' : ' · recalculate mass'), "if(!material(s,'" + k + "'))alert('Result outside supported range');$('modal').close();render()", '', 'primary') : '') + '</div><input class="wide" placeholder="Search materials" aria-label="Search materials" oninput="for(let b of $(\'catalog\').children)b.hidden=!b.textContent.toLowerCase().includes(this.value.toLowerCase())"><div id="catalog">' + Object.keys(materials).slice(0, -1).map(n => btn(swatch(n) + n + '<small>' + fmt(materials[n][0]) + ' kg/m³</small>', "library('" + n + "')", '', 'pick')).join('') + '</div>' + btn('References', 'sources()'));
}
const frac = (a, b) => '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>',
  variable = i => btn(sym[i], 'highlight(' + i + ')', '', 'mathvar v' + i, names[i]).replace('<button', '<button style="--c:' + colors[i] + '"');
const eqs = [[4, 0, 1, 2], [5, 3, 4], [3, 5, 4], [4, 3, 5]];
function formula(i) {
  let [a, b, c, d] = eqs[i],
    v = variable;
  return '<div class="formula">' + v(a) + ' = ' + (i === 0 ? v(b) + ' × ' + v(c) + ' × ' + v(d) : i === 2 ? v(b) + ' × ' + v(c) : frac(v(b), v(c))) + '</div>';
}
const si = ['m', 'm', 'm', 'kg', 'm³', 'kg/m³'];
function math(i, full = false) {
  let [a, ...args] = eqs[i],
    v = values(s),
    op = i === 1 || i === 3 ? ' ÷ ' : ' × ',
    num = args.map(j => fmt(v[j])).join(op),
    dim = args.map(j => si[j].includes('/') ? '(' + si[j] + ')' : si[j]).join(op);
  let steps = [formula(i), args.map(j => fmt(v[j]) + ' ' + (j === 5 ? '(' + si[j] + ')' : si[j])).join(op), '(' + num + ') (' + dim + ')', fmt(v[a]) + ' ' + si[a] + (si[a] !== un(a) ? ' ≈ ' + measure(a) : ''), ['This space equals ' + fmt(v[4]) + ' one-meter cubes, counting partial cubes too.', 'One cubic meter would hold ' + fmt(v[5]) + ' kg at this average density.', 'Each cubic meter contributes ' + fmt(v[5]) + ' kg. The whole sample has ' + fmt(v[3]) + ' kg.', 'Count how many portions of ' + fmt(v[5]) + ' kg fit into the mass. Each accounts for 1 m³.'][i]];
  if (full) return '<div class="box">' + steps.map((t, j) => '<p><small>' + ['Formula', 'Substitute', 'Separate numbers and units', 'Simplify', 'Meaning'][j] + '</small><br>' + t + '</p>').join('') + '</div>';
  return '<div class="eqblock" style="--c:' + colors[a] + '"><div class="between"><b>' + names[a] + '</b>' + btn('Show steps', 'steps(' + i + ')', '', 'plain tiny') + '</div><div class="between">' + formula(i) + '<div class="result">' + measure(a) + '</div></div><div class="calc">' + steps[1] + '</div></div>';
}
function steps(i = 0) {
  panel('Worked equations · SI', eqs.map((_, j) => math((j + i) % 4, true)).join(''));
}
function insight() {
  let msg = [['Spread the same stuff into twice the space. Each little box gets half as much.', 'Twice the space means half as much mass in each equal box.', 'Density falls as the same mass fills more space. Double the volume and density halves.', 'Mass stays constant. Doubling the volume halves the average density.', 'At fixed m, ρ ∝ V⁻¹. A small fractional change in V gives approximately the opposite fractional change in ρ.'], ['Build two matching blocks. Together they have twice as much stuff.', 'Each new box gets the same mass. Twice the boxes means twice the mass.', 'Each unit of space adds the same mass. Double the volume and mass doubles.', 'Density stays constant. Mass increases in direct proportion to volume.', 'For uniform ρ, the slope dm/dV equals ρ as more material is added.'], ['Put more stuff in the same box. It gets heavier.', 'Keep the box the same. Twice the mass gives twice as much in each part.', 'Doubling mass in a fixed space doubles density.', 'Volume stays constant. Density increases in direct proportion to mass.', 'With V fixed, dρ/dm = 1/V. Shape changes alone cannot change the mean.']][s.mode][level];
  return (s.mat === 'Hypothetical' ? 'The density no longer matches the reference material. ' : '') + msg;
}
function equations() {
  let child = level === 0 ? '<div class="insight"><h4>Think in boxes</h4>Volume tells how much room there is. Density tells how much stuff goes in one bit of room.' + btn('Share the dots', 'lessons(1)', 'cube', 'wide rule') + '</div>' : '';
  $('equations').innerHTML = '<div class="between"><h2>' + icon('formula') + 'Live equations</h2>' + btn('', 'steps()', 'book', 'plain tiny', 'All four equations') + '</div>' + child + '<div class="eqs">' + math(0) + math(s.mode === 1 ? 2 : 1) + '</div>' + btn('All four equations', 'steps()', 'formula', 'wide rule') + '<div class="insight"><h4>' + icon('bulb') + (focusVar < 0 ? 'What’s happening?' : names[focusVar] + ' · ' + measure(focusVar)) + '</h4>' + (focusVar < 0 ? insight() : ['Red edge along the first direction.', 'Blue edge across the base.', 'Green edge between base and top.', 'Gold dots share the total mass equally.', 'The boundary encloses the measured space.', 'Each dot samples an equal volume. Density tells how much mass belongs to each unit.'][focusVar]) + '</div><div class="between rule">' + btn('Explain', 'theory()', 'book', 'plain tiny') + btn('Save trial', 'record()', 'note', 'tiny') + '</div>';
}
const graphs = ['Mass vs. volume', 'Density vs. volume', 'Density vs. mass', 'Cube volume vs. side', 'Cube surface area vs. side'];
function graphConfig() {
  let [l, w, h, m, v, r] = values(s);
  return [[v, r, 'V (m³)', 'm (kg)'], [v, m, 'V (m³)', 'ρ (kg/m³)'], [m, v, 'm (kg)', 'ρ (kg/m³)'], [Math.cbrt(v), 1, 'L (m)', 'V (m³)'], [Math.cbrt(v), 1, 'L (m)', 'Area (m²)']][graph];
}
function bottom() {
  $('tabs').innerHTML = ['Graphs', 'Observations', 'History'].map((t, i) => btn(t, 'tab=' + i + ';bottom()', ['graph', 'bulb', 'history'][i], i === tab ? 'on' : '')).join('');
  let r = $('readout');
  if (tab === 2) {
    r.innerHTML = btn('Save trial', 'record()', 'note') + historyList();
    return;
  }
  if (tab === 1) {
    let cells = cellsFor(s);
    r.innerHTML = '<h2>' + modeNames[s.mode] + '</h2><p>' + insight() + '</p><p>' + ['Choose the edges or volume. Mass is locked and density is calculated. You can also set a density target to solve for volume.', 'Choose the edges or volume. Density is locked and mass is calculated.', 'Choose mass. Volume and edges stay fixed. Density is calculated or can be set to solve for mass.'][s.mode] + '</p>Floor grid spacing = ' + fmt(gridStep(Math.max(...s.d))) + ' m. ' + (flags.Units ? 'Subdivision cell edges in meters ≈ ' + cells.map((x, i) => fmt(s.d[i] / x)).join(' × ') + '. Up to 100 divisions per axis. Layer view separates four sections.' : '') + '<p>Drag to rotate, pinch or scroll to zoom. Shift-drag or use the pan tool to move. The camera fits large samples automatically.</p>' + btn('Test a prediction', 'experiment()');
    return;
  }
  r.innerHTML = '<div class="graphrow"><div><div class="between wrap">' + choose(graphs, graph, 'selectGraph(+this.value)', 'Graph') + '<small>Tap the curve to set a value</small></div><canvas class="plot" id="plot"></canvas></div><div><h2>' + ['Direct proportionality', 'Inverse proportionality', 'Direct proportionality', 'Cubic growth', 'Quadratic growth'][graph] + '</h2><p>' + ['Each extra cubic meter adds the same mass. The slope, or rise divided by run, is density.', 'Double the space and each unit gets half the mass. The product ρV stays equal to m.', 'The line rises by 1/V for each kilogram you add.', 'Two copies fit in each direction. 2 × 2 × 2 = 8. Doubling the side multiplies volume by eight.', 'Six square faces give 6L². Doubling each side makes each face four times as large.'][graph] + '</p><p class="muted">Horizontal position is the independent input. Vertical position is the calculated output. Choosing a graph sets the matching constraints.</p>' + btn(graph >= 3 ? 'See eight cubes' : 'Guided experiment', graph >= 3 ? 'eight()' : 'experiment()', 'lab') + '</div></div>';
  plot();
}
function selectGraph(i) {
  graph = i;
  s.mode = [1, 0, 2, 1, 1][i];
  if (i >= 3) {
    s.d.fill(Math.cbrt(values(s)[4]));
    s.lock = true;
  }
  render();
}
function plot() {
  let el = $('plot');
  if (!el || !el.clientWidth) return;
  let [x, k, xn, yn] = graphConfig(),
    f = x => curves[graph](x, k),
    w = el.clientWidth,
    h = el.clientHeight;
  el.width = 2 * w;
  el.height = 2 * h;
  let g = el.getContext('2d');
  g.scale(2, 2);
  if (!domain || x > domain || x < domain / 8) domain = x * 2;
  let min = graph === 1 ? domain / 8 : 0,
    max = f(min || domain) * 1.08,
    X = t => 78 + (w - 99) * (t - min) / (domain - min),
    Y = t => h - 38 - (h - 65) * t / max;
  g.font = '12px Arial';
  g.fillStyle = db.light ? '#415677' : '#acbed5';
  g.strokeStyle = db.light ? '#ddd' : '#26384f';
  g.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    let y = i * max / 4;
    g.fillText(fmt(+y.toPrecision(3)), 72, Y(y) + 4);
    g.beginPath();
    g.moveTo(78, Y(y));
    g.lineTo(w - 20, Y(y));
    g.stroke();
  }
  g.textAlign = 'center';
  for (let i = 0; i <= 4; i++) {
    let t = min + i * (domain - min) / 4;
    g.fillText(fmt(+t.toPrecision(3)), X(t), h - 21);
  }
  g.fillText(xn, w / 2 + 28, h - 4);
  g.fillText(yn, 50, 14);
  g.beginPath();
  for (let i = 0; i <= 200; i++) {
    let t = min + i * (domain - min) / 200;
    g.lineTo(X(t), Y(f(t)));
  }
  g.strokeStyle = db.light ? '#007997' : '#48dbf6';
  g.lineWidth = 2.5;
  g.stroke();
  g.beginPath();
  g.arc(X(x), Y(f(x)), 5, 0, 7);
  g.fillStyle = g.strokeStyle;
  g.fill();
  g.fillText('(' + fmt(x) + ', ' + fmt(f(x)) + ')', Math.min(w - 65, Math.max(80, X(x))), Y(f(x)) - 12);
  el.onclick = e => {
    let t = min + (domain - min) * Math.min(1, Math.max(.005, (e.offsetX - 78) / (w - 99)));
    if (graph >= 3 && !s.lock) {
      s.lock = true;
      s.d.fill(Math.cbrt(values(s)[4]));
    }
    if (change(s, [4, 4, 3, 0, 0][graph], t)) {
      let old = domain;
      render();
      domain = old;
      plot();
    } else toast('Outside range');
  };
}
window.onresize = () => {
  plot();
  if ($('modal').open) drawLesson();
};
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') $('scene').classList.remove('full');
});
