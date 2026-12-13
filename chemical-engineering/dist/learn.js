const guides = ['Build volume', 'Share mass', 'Unit cancellation', 'Motion', 'From first principles'];
let counters = [],
  step = 0,
  clock,
  kg = 100,
  vol = 10,
  uneven = false,
  micro = false,
  power = 3,
  division = 1,
  factors = [],
  dragIndex,
  choice = 0,
  method = 0;
function lessons(i = 0) {
  clearInterval(clock);
  panel('Interactive lessons', '<div class="row">' + guides.map((t, j) => btn(t, 'lessons(' + j + ')', '', i === j ? 'on' : '')).join('') + '</div><div id="lesson"></div>');
  [build, share, convert, motion, theoryBody][i]();
}
$('modal').addEventListener('close', () => clearInterval(clock));
function build() {
  let n = step - 1;
  $('lesson').innerHTML = '<h3>' + ['A line · 3 m', 'A surface · 3 m × 4 m = 12 m²'][step % 8] + '</h3><canvas id="construction"></canvas><div class="row rule">' + btn('Reverse', 'play(-1)') + btn('− Step', 'advance(-1)') + btn('Pause', 'clearInterval(clock)') + btn('+ Step', 'advance(1)') + btn('Play', 'play(1)') + '</div><input aria-label="Build timeline" type="range" min="0" max="6" value="' + step + '" oninput="step=+this.value;build()"><p>' + ['Lay three meter sticks end to end. Length measures how far you go in one direction.', 'Each row has 3 squares. Four rows make 12 squares. Each covers one meter by one meter.'][step % 8] + '</p><p>The raised number is an exponent. m² means m × m, two lengths multiplied. m³ means m × m × m, three directions. A meter alone measures one direction.</p>' + btn('Double a cube', 'eight()');
  if (step > 1) {
    $('lesson').querySelector('h3').textContent = '3 m × 4 m × ' + n + ' m = ' + 12 * n + ' m³';
    $('lesson').querySelector('p').textContent = n + ' layers of 12 cubes fill ' + 12 * n + ' cubic meters. Each cube has one-meter edges.';
  }
  if (level === 0) $('lesson').querySelector('p').textContent = step === 0 ? 'Count the three red steps. One step is a meter.' : step === 1 ? 'Three little squares in each row. Count four rows. That makes twelve!' : 'Each floor has 12 little boxes. Count ' + n + ' floors. That makes ' + 12 * n + ' boxes!';
  drawLesson();
}
function advance(n) {
  step = Math.min(6, Math.max(0, step + n));
  build();
}
function play(n) {
  clearInterval(clock);
  if (step === (n > 0 ? 6 : 0)) step = n > 0 ? 0 : 6;
  build();
  clock = setInterval(() => {
    if (!$('construction')) return clearInterval(clock);
    advance(n);
    if (step === (n > 0 ? 6 : 0)) clearInterval(clock);
  }, 1050);
}
function eight() {
  panel('Double every edge', '<canvas id="eight"></canvas><p>Two cubes along, two across and two high. Each layer holds four. Two layers hold eight.</p><h2>(2L)³ = 2³L³ = 8L³</h2><p>If you spread the original mass through all eight spaces, each gets one eighth. If you use the same material, you need eight times the mass.</p>' + btn('Try with fixed mass', 'trial(1)'));
  drawLesson();
}
function drawLesson() {
  if ($('construction')) {
    let {
      block,
      line
    } = space($('construction'), [5, 5, 5], home(), .64, .52);
    if (!step) {
      for (let j = -1.5; j < 1.5; j++) {
        line([j, 0, 0], [j + 1, 0, 0], '#ff7777', 5);
        for (let x of [j, j + 1]) line([x, 0, -.13], [x, 0, .13], 'white', 2);
      }
    } else for (let k = 0; k < Math.max(1, step - 1); k++) for (let i = -1; i <= 1; i++) for (let j = -1.5; j <= 1.5; j++) block([i, j, step === 1 ? 0 : (k - (step - 2) / 2) * 1.09], [.98, .98, step === 1 ? .025 : .98], ['#4398e5', '#41dec6', '#b49afa', '#ffbb65', '#fa727b'][k]);
  }
  if ($('eight')) {
    let {
      block
    } = space($('eight'), [2, 2, 2], home(), .51);
    for (let z of [-.56, .56]) for (let x of [-.56, .56]) for (let y of [-.56, .56]) block([x, y, z], [1, 1, 1], x + y + z > 1 ? '#ffaa44' : '#43cde2');
  }
  if ($('sub')) space($('sub'), [1, 1, 1], home(), .56).block([0, 0, 0], [1, 1, 1].map((v, i) => i < power ? 1 : .004), '#49cde4', 1, [division, division, division]);
  if ($('balances')) balanceDraw();
  if ($('container3d')) drawCounters();
}
function share() {
  let cells = Array(vol).fill(0);
  for (let i = 0; i < kg; i++) cells[uneven && i % 2 === 0 ? 0 : i % vol]++;
  counters = cells;
  $('lesson').innerHTML = '<h3>How much is in each box?</h3><canvas id="container3d" style="height:190px"></canvas><small>One row of equal cubic meters · counts below</small><div style="display:grid;grid-template-columns:repeat(' + Math.min(vol, 5) + ',1fr);gap:3px">' + cells.map(n => '<div style="text-align:center"><div class="marker" style="width:100%">' + '<i></i>'.repeat(n) + '</div><small>' + n + ' kg</small></div>').join('') + '</div><div class="formula rule">ρ = ' + frac(kg + ' kg', vol + ' m³') + ' ≈ ' + fmt(kg / vol) + ' kg/m³</div><p>One dot stands for 1 kg. Each box is a view into 1 m³. These counters are not atoms. ' + (uneven ? 'The first box gets extra dots. The whole average stays the same.' : 'Share as evenly as whole dots allow. The average can include part of a dot.') + '</p>' + ['Mass markers', 'Cubic meters'].map((n, i) => '<label>' + n + ' · ' + [kg, vol][i] + '</label><input type="range" min="1" max="' + [200, 20][i] + '" value="' + [kg, vol][i] + '" aria-label="' + n + '" oninput="' + (i ? 'vol' : 'kg') + '=+this.value;refreshShare(this)">').join('') + '<div class="row">' + btn('Double both', 'kg*=2;vol*=2;share()').replace('<button', '<button ' + (kg > 100 || vol > 10 ? 'disabled' : '')) + btn(uneven ? 'Share evenly' : 'Uneven spread', 'uneven=!uneven;share()') + btn('Reset', 'kg=100;vol=10;uneven=false;share()') + btn('Microscopic model', 'micro=!micro;share()') + '</div>' + (micro ? '<div class="box">Equal spaces at the same scale<h2>•　•　•　•　 vs.　••••••••</h2>Closer spacing can fit more particles into a volume. Keeping the count fixed and doubling each particle’s mass also doubles density. These sketches ignore bonds and motion.</div>' : '') + '<p>“Per” means for each. A unit is one agreed amount. Per unit volume asks how much mass for each equal space. Division shares a total among groups. The result is an average, even if some boxes hold more than others.</p>' + ['per', 'unit', 'per unit', 'per unit volume', 'ratio', 'division', 'average', 'density'].map(term).join(' · ');
  if (level === 0) $('lesson').querySelector('p').textContent = 'Think of every dot as one bag of rice. Each bag has a mass of one kilogram. Share them among the boxes. How many bags go in one box?';
  drawCounters();
}
function drawCounters() {
  let el = $('container3d'),
    c = {
      ...home(),
      a: .23,
      b: .34,
      ortho: true
    };
  let env = space(el, [vol, 1, 1], c, Math.min(el.clientWidth * .88, el.clientHeight * .6 * vol) / Math.min(el.clientWidth, el.clientHeight), .52);
  if (!env) return;
  let {
    g,
    p,
    block,
    scale
  } = env;
  for (let j = 0; j < vol; j++) {
    let x = j - (vol - 1) / 2,
      n = counters[j],
      cols = Math.max(2, Math.ceil(Math.cbrt(n)));
    block([x, 0, 0], [1, 1, 1], '#58c5ff', .17);
    for (let k = 0; k < n; k++) {
      let pos = [k % cols, Math.floor(k / cols) % cols, Math.floor(k / cols ** 2)].map(v => .84 * ((v + .5) / cols - .5));
      pos[0] += x;
      let [a, b] = p(pos);
      g.beginPath();
      g.arc(a, b, Math.max(.8, scale * .24 / cols), 0, 7);
      g.fillStyle = '#ffba4a';
      g.fill();
    }
  }
}
function refreshShare(el) {
  let parent = el.parentNode,
    idx = [...parent.children].indexOf(el);
  let temp = document.createElement('div');
  parent.id = 'sharing';
  temp.id = 'lesson';
  parent.after(temp);
  share();
  [...temp.children].forEach((node, i) => {
    if (i !== idx) parent.children[i].replaceWith(node);
  });
  temp.remove();
  parent.id = 'lesson';
  drawCounters();
}
function convert() {
  $('lesson').innerHTML = '<h3>Same space, smaller units</h3><div class="row">' + [1, 2, 3].map(i => btn(['Length', 'Area', 'Volume'][i - 1], 'power=' + i + ';convert()', '', power === i ? 'on' : '')).join('') + btn('Subdivide', 'subdivide()') + '</div><canvas id="sub"></canvas><h3 id="count"></h3><p>1 m = 100 cm. Multiply by 100 once for every direction. One square meter covers 10,000 cm². One cubic meter holds 1,000,000 cm³. Only the surface grid is drawn.</p><h2>Convert aluminum to g/cm³</h2><p>Drag or tap both fractions into the product. Tap an inserted factor to flip it. Drag to reorder.</p><div class="row factors" id="bank"></div><div id="drop" class="box row factors" ondragover="event.preventDefault()" ondrop="event.preventDefault();place(dragIndex)"></div><div id="feedback"></div><div class="row">' + btn('Reset', 'factors=[];convert()') + btn('Show solution', 'factors=[1,2];convert()') + '</div><details class="rule"><summary>Every step and significant figures</summary><ol><li>2.70 × 10³ = 2.70 × 1,000 = 2,700. The zero in 2.70 counts. It tells us the measurement has three significant figures.</li><li>1 kg = 1,000 g. Divide equal quantities to get a factor equal to one. Use 1,000 g / 1 kg so kg cancels above and below.</li><li>1 m = 100 cm. Cube the whole fraction (1 m / 100 cm)³ to put m³ on top. That is 1 m³ / 1,000,000 cm³.</li><li>2,700 × 1,000 ÷ 1,000,000 = 2,700,000 ÷ 1,000,000 = 2.7.</li><li>Exact conversions add no measurement error. Keep three significant figures and write 2.70 g/cm³. Each centimeter cube of this aluminum has 2.70 grams of mass.</li></ol></details><p>A dimension says what kind of quantity you measured. Units name the standard used to count it. M stands for mass and L stands for length. Both feet and meters measure L.</p><h2>[ρ] = M/L³ = ML⁻³</h2><p>The negative power puts the length cubed below the fraction bar. Here L means any length. On the sample it means one particular edge.</p>';
  drawSub();
  factorUI();
}
function drawSub() {
  if (!$('sub')) return;
  drawLesson();
  $('count').textContent = division + ' per direction · ' + fmt(division ** power) + ' pieces · ' + fmt(100 / division) + ' cm per edge';
}
function subdivide() {
  clearInterval(clock);
  division = 1;
  drawSub();
  clock = setInterval(() => {
    division = division === 1 ? 10 : 100;
    drawSub();
    if (division === 100) clearInterval(clock);
  }, 650);
}
function place(i) {
  let j = factors.findIndex(x => Math.abs(x) === i);
  factors.push(j < 0 ? i : factors.splice(j, 1)[0]);
  factorUI();
}
function factorUI() {
  let cancel = (str, i) => factors.includes(i) ? '<span class="cancel">' + str + '</span>' : str;
  function card(i, idx) {
    let a = Math.abs(i),
      pair = a === 1 ? ['1,000 g', '1 ' + cancel('kg', 1)] : ['1 ' + cancel('m³', 2), '1,000,000 cm³'];
    if (i < 0) pair.reverse();
    return btn(frac(...pair), idx < 0 ? 'place(' + a + ')' : 'factors[' + idx + ']*=-1;factorUI()').replace('<button', '<button draggable="true" ondragstart="dragIndex=' + a + '" ondragover="event.preventDefault()" ondrop="event.preventDefault();event.stopPropagation();place(dragIndex);if(dragIndex!==' + a + '&&factors.length===2){factors.reverse();factorUI()}"');
  }
  $('bank').innerHTML = [1, 2].filter(i => !factors.some(x => Math.abs(x) === i)).map(i => card(i, -1)).join('') || 'Both factors placed';
  $('drop').innerHTML = frac('2.70 × 10³ ' + cancel('kg', 1), cancel('m³', 2)) + factors.map((i, j) => ' × ' + card(i, j)).join('') + (factors.length < 2 ? ' × □' : '');
  $('feedback').innerHTML = '<p>' + (factors.includes(-1) ? 'kg appears twice on top, giving kg²/g. Flip the mass factor. ' : '') + (factors.includes(-2) ? 'm³ appears twice below, giving cm³/m⁶. Flip the volume factor. ' : '') + (factors.length < 2 ? 'Add the missing factor.' : factors.every(i => i > 0) ? '✓ 2,700 × 1,000 ÷ 100³ = 2.70 g/cm³. Only grams and cubic centimeters remain.' : 'A flipped factor is still one. Its units do not cancel the ones you need to remove.') + '</p>';
}
function motion() {
  $('lesson').innerHTML = '<h3>A car travels at a steady 72 km/h</h3><p>Speed compares distance with time. Time has dimension T. Multiplying by the right fractions of one converts 72 km/h × (1,000 m / 1 km) × (1 h / 3,600 s) to m/s.</p>' + [['Speed in m/s', 20, '72 × 1,000 ÷ 3,600 = 20 m/s. [v] = L/T.'], ['Distance after 5 s in meters', 100, 'd = vt. (20 m/s)(5 s) = 100 m. Seconds cancel.'], ['Time to travel 600 m in seconds', 30, 't = d/v. 600 m ÷ (20 m/s) = 30 s.'], ['From rest to 20 m/s in 4 s. Average acceleration in m/s²', 5, 'a = Δv/Δt. 20 m/s ÷ 4 s = 5 m/s². [a] = L/T².']].map(([q, a, t]) => '<div class="box">' + q + '<input class="wide" type="number" onkeydown="if(event.key===&quot;Enter&quot;)this.blur()" aria-label="' + q + '" onchange="this.nextElementSibling.textContent=(+this.value===' + a + '?\'Correct. \':\'Check the units. \')+\'' + t + '\'"><p></p></div>').join('') + '<p>Press Enter or leave a field to check it. A valid sum needs matching dimensions. In d = vt + ½at², both terms are lengths. Units alone cannot tell you whether the ½ is correct.</p>';
}
function theory() {
  lessons(4);
}
function theoryBody() {
  $('lesson').innerHTML = '<h3>Why measure matter?</h3>' + ['Push an empty cart and then a full cart. The full one is harder to get moving. It has more mass. Volume is the space it takes up. Imagine cutting a block into matching little boxes. How much stuff is in just one?', 'Use a balance to compare mass. Use a ruler to count how many cubes fit along an edge. Count across, back and up. Share the mass among all those cubes to find the average in one.', 'Mass measures resistance to changes in motion. Volume measures occupied space. Comparing mass per equal space lets us compare materials of different sizes. Measure an irregular solid by the rise in water volume when fully immersed, without trapped bubbles or dissolving.', 'Measure the mass with a calibrated balance and the three perpendicular lengths with a ruler. Multiplication counts the unit cubes, including partial ones. Dividing the total mass by that count gives the mean mass per unit volume. A hollow object has different bulk and wall densities.', 'Start with small regions. A region contributes approximately its density times its volume. Add those pieces, Σ ρᵢ ΔVᵢ, then refine the partition. In a continuous model ρ = dm/dV is local mass per tiny volume and m = ∫ᵥ ρ dV is the sum over the object. The mean m/V can hide large local differences. Below molecular scales the smooth model breaks down.<p>For independent, small measurement uncertainties the relative uncertainty in density is approximately √[(uₘ/m)² + (uL/L)² + (uW/W)² + (uH/H)²]. Four independent 1% uncertainties give about 2%. A repeated calibration bias can persist across trials. With one shared cube edge measurement the volume contribution is 3uL/L.</p><p>Dimensional homogeneity requires every added term to have the same dimensions. It is necessary but cannot verify dimensionless constants.</p>'][level] + '<p>Archimedes studied how fluids support objects. The water displaced by a submerged object gives another way to measure volume. Shared measurement standards let different workshops reproduce the same experiment.</p>' + math(1, true) + btn('Open dictionary', 'dictionary()', 'book');
}
let pairs = [['Same volume', 'Aluminum', 'Gold', 1, 1], ['Same mass', 'Gold', 'Aluminum', 1 / 19300, 1 / 2700], ['Feathers and iron', 'Loose feathers', 'Iron', .05, 1 / 7870], ['Ice and water', 'Ice', 'Water', 1, 1], ['Steel shells', 'Steel', 'Hollow steel', 1, 1], ['Same density', 'Copper', 'Copper', .125, 1]];
let pair = pairs[0].slice();
function compare(i) {
  if (i !== undefined) pair = pairs[choice = i].slice();
  let list = Object.keys(materials).slice(0, -1);
  panel('Comparison laboratory', '<div class="row">' + choose(pairs.map(p => p[0]), choice, 'compare(+this.value)', 'Preset') + btn('Balance', 'method=0;compare()', 'compare', !method ? 'on' : '') + btn('Water tank', 'method=1;compare()', '', method ? 'on' : '') + '</div><canvas id="balances"></canvas><div class="grid2">' + [1, 2].map(j => {
    let k = pair[j],
      v = pair[j + 2],
      r = materials[k][0],
      m = v * r,
      f = Math.min(1, r / 1000);
    return '<div class="box">' + choose(list, list.indexOf(k), 'pair[' + j + ']=Object.keys(materials)[this.value];compare()', 'Sample ' + j, 'wide') + '<label>Outer volume (m³)</label><input class="wide" type="number" step="any" value="' + v + '" onchange="if(this.value>0&&this.value<=1e9)pair[' + (j + 2) + ']=+this.value;compare()"><p>' + fmt(m) + ' kg · ' + fmt(r) + ' kg/m³</p>' + (method ? '<b>' + (r > 1000 ? 'Sinks' : r === 1000 ? 'Neutral' : 'Floats') + '</b> · ' + fmt(100 * f) + '% submerged<p>Displaces ' + fmt(v * f) + ' m³. Upward force ≈ ' + fmt(1000 * v * f * 9.80665) + ' N.</p>' : '') + '</div>';
  }).join('') + '</div><p>' + (method ? 'Water pushes up with the weight of the water pushed aside. A sealed ship has lots of empty space, so its average density can be below water’s. Solid steel sinks. The hollow model has 10% steel by volume. Assume sealed rigid cubes, massless containers, fresh water at 1,000 kg/m³, no leaks, and no drag.' : 'Equal arms compare mass in the same gravity. The heavier pan drops. Tilt is illustrative. Cube edges share one scale. Loose feathers use an assumed packing density of 20 kg/m³.') + '</p>');
  balanceDraw();
}
function balanceDraw() {
  let el = $('balances'),
    a = pair.slice(3).map(Math.cbrt),
    m = a.map((x, i) => materials[pair[i + 1]][0] * pair[i + 3]),
    tilt = Math.abs(m[0] - m[1]) < 1e-10 ? 0 : Math.sign(m[0] - m[1]) * 20;
  let {
    w,
    h,
    g,
    block,
    path
  } = space(el, [1, 1, 1], {
    ...home(),
    a: .29,
    b: method ? 0 : .18,
    ortho: true
  }, .3, .5);
  if (method) {
    g.fillStyle = '#1885c255';
    g.fillRect(0, 133, w, h - 133);
    path([[0, 133], [w, 133]], '#5bedff', 2);
  } else {
    path([[w / 2 - 24, 256], [w / 2, 221], [w / 2 + 24, 256]], null, 1, '#859cbb');
    path([[w * .24, 222 + tilt], [w * .76, 222 - tilt]], '#9baecd', 6);
  }
  for (let i = 0; i < 2; i++) {
    let k = pair[1 + i],
      r = materials[k][0],
      x = w * (i ? .76 : .24),
      size = a[i] / Math.max(...a),
      px = size * .3 * Math.min(w, h),
      y = method ? r > 1000 ? 279 - px / 2 : 133 + (r / 1000 - .5) * px : 215 + (i ? -tilt : tilt);
    g.save();
    g.translate(x - w * .485, y - h * .5 - (method ? 0 : px * .605));
    block([0, 0, 0], [size, size, size], materials[k][1], k === 'Hollow steel' ? .38 : 1);
    g.restore();
    if (!method) path([[x - w * .18, y], [x + w * .18, y]], '#5feaff', 5);
    g.fillStyle = 'white';
    g.font = 'bold 14px Arial';
    g.textAlign = 'center';
    g.fillText(fmt(m[i]) + ' kg', x, 30);
  }
}
function sources() {
  panel('Scientific references', '<p>Rounded teaching values at representative conditions. Materials vary by grade and preparation. Loose feathers and the sealed shell are explicit model assumptions.</p>' + [['OpenStax · Measurements and density', 'https://openstax.org/books/chemistry-atoms-first-2e/pages/1-4-measurements'], ['OpenStax · Physics reference tables', 'https://openstax.org/books/physics/pages/a-reference-tables'], ['OpenStax · Archimedes and buoyancy', 'https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy'], ['NIST · Unit conversion factors', 'https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors'], ['Matmake · Common materials', 'https://matmake.com/properties/density-of-common-materials.html'], ['Ansys · Engineering materials and polymers', 'https://www.ansys.com/content/dam/amp/2021/august/webpage-requests/education-resources-dam-upload-batch-2/material-property-data-for-eng-materials-BOKENGEN21.pdf'], ['Royal Society of Chemistry · Osmium', 'https://periodic-table.rsc.org/element/76/osmium']].map(([n, url]) => '<p><a href="' + url + '" target="_blank" rel="noopener">' + n + '</a></p>').join(''));
}
