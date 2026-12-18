const words = {
  mass: ['How much inertia an object has.', 'A loaded cart resists a push more than an empty one.', 'm = ρV', 'density', 'Mass stays the same on the Moon. Weight changes.'],
  volume: ['The amount of space something occupies.', 'Fill a box with equal cubes and count them.', 'V = LWH', 'area', 'Surface area only measures the outside.'],
  density: ['How much mass fits in each unit of space on average.', 'Equal volumes of gold and aluminum have very different masses.', 'ρ = m/V', 'mass', 'A larger sample can have more mass at the same density.'],
  length: ['Distance measured along a direction.', 'Lay rulers end to end without gaps.', 'L', 'unit'],
  width: ['A second length across a base.', 'Measure across the short side of a book.', 'W', 'length'],
  height: ['A length measured from base to top, perpendicular to the base here.', 'Count the layers of a stack.', 'H', 'length'],
  area: ['How much surface is covered.', 'Count squares on a tiled floor.', 'A = LW', 'length'],
  cube: ['A solid with six equal square faces.', 'A die is nearly a cube.', 'V = L³', 'volume'],
  'rectangular prism': ['A box with six rectangular faces. A cuboid.', 'A cereal box has three edge lengths.', 'V = LWH', 'cube'],
  per: ['For each.', '60 miles per hour describes distance for one hour.', 'a / b', 'division'],
  unit: ['An agreed quantity used for counting.', 'A meter is a standard length.', '1 m', 'length'],
  'per unit': ['For one agreed amount.', 'Divide the cost of four apples by four.', 'total / count', 'unit'],
  'per unit volume': ['For each one unit of space.', 'Share 100 kg across ten cubic meters.', '100 kg / 10 m³', 'per unit'],
  ratio: ['One quantity divided by another to compare them.', 'Six wheels for three bikes gives two wheels per bike.', 'a / b', 'division'],
  division: ['Find the size of equal shares or how many shares fit.', 'Twelve counters in three groups gives four per group.', '12 ÷ 3 = 4', 'average'],
  average: ['A single value obtained by sharing a total equally here.', 'Two and four dots average three.', '(2 + 4) / 2', 'ratio', 'An average need not occur in any one region.'],
  'local density': ['Mass per volume near one point.', 'Foam has dense walls and light gas pockets.', 'ρ = dm/dV', 'density'],
  'uniform': ['The same throughout.', 'A single pure liquid at constant conditions can have nearly equal density throughout.', 'ρ = constant', 'density'],
  'nonuniform': ['Different from place to place.', 'A sandwich has distinct layers.', 'ρ(x,y,z)', 'local density'],
  'uncertainty': ['An estimate of how much doubt remains in a measurement.', 'A coarse ruler cannot resolve tiny length differences.', 'L ± u', 'length'],
  'error': ['Difference between a measured and reference value.', 'A balance reading 1 g high changes every result.', 'measured − reference', 'uncertainty'],
  dimension: ['The type of physical quantity.', 'Centimeters and miles both measure length.', '[V] = L³', 'unit'],
  'dimensional analysis': ['Track the kinds of quantities in an equation or conversion.', 'Travel time multiplied by speed gives distance.', '(L/T)T = L', 'dimension'],
  'conversion factor': ['A ratio of two measurements of the same amount.', 'One meter divided by 100 centimeters equals one.', '1 m / 100 cm', 'ratio'],
  'significant figures': ['Digits that communicate measurement precision.', '2.70 has three significant digits.', '2.70 × 10³', 'uncertainty'],
  'scientific notation': ['Write a number using a power of ten.', 'Move the decimal three places to form 2700.', '2.7 × 10³', 'exponent'],
  exponent: ['A raised number indicating a power.', 'For positive whole powers count repeated factors.', 'x³ = x × x × x', 'volume'],
  slope: ['Change in output divided by change in input.', 'On a mass versus volume line the slope is density.', 'Δy / Δx', 'ratio'],
  coordinates: ['An ordered set locating a point.', 'On a graph read across first, then up.', '(x, y)', 'slope'],
  'independent variable': ['What you choose to change.', 'Choose a volume at fixed density.', 'x', 'volume'],
  'dependent variable': ['What responds to your change.', 'Mass changes with volume at fixed density.', 'y = f(x)', 'independent variable'],
  'controlled variable': ['What you deliberately keep the same.', 'Keep mass fixed to isolate volume’s effect.', 'm = constant', 'independent variable'],
  'linear': ['A straight line with constant slope.', 'A fixed hourly rate plus a starting fee.', 'y = ax + b', 'slope'],
  'direct proportionality': ['The ratio stays constant.', 'Twice the volume of identical material has twice the mass.', 'y = kx', 'linear'],
  'inverse proportionality': ['The product stays constant.', 'At fixed mass twice the volume halves density.', 'y = k/x', 'ratio'],
  quadratic: ['A relationship with highest power two.', 'Doubling a square’s side quadruples its area.', 'A = L²', 'area'],
  cubic: ['A relationship with highest power three.', 'Doubling all edges multiplies cube volume by eight.', 'V = L³', 'cube'],
  'buoyancy': ['The upward force a fluid exerts on an object.', 'Pressure is greater at the bottom than the top.', 'F = ρfluid g Vdisplaced', 'displacement'],
  displacement: ['Here, fluid pushed aside by an immersed object.', 'A submerged pebble raises the water level.', 'V = Δwater volume', 'volume'],
  pressure: ['Force pressing on each unit of area.', 'The same push on a smaller area gives higher pressure.', 'P = F/A', 'area'],
  weight: ['Gravitational force on a mass.', 'A 1 kg mass weighs about 9.81 newtons near Earth.', 'F = mg', 'mass'],
  atom: ['A tiny unit of a chemical element.', 'Gold consists of gold atoms.', 'Au', 'mass'],
  molecule: ['Atoms bonded together as a unit.', 'Two hydrogen atoms and one oxygen form water.', 'H₂O', 'atom'],
  speed: ['Distance traveled per unit time.', 'A car travels 20 meters in one second.', 'v = d/t', 'per'],
  acceleration: ['Rate of change of velocity, including direction.', 'A turning car accelerates even at constant speed.', 'a = Δv/Δt', 'speed'],
  hypothesis: ['A testable proposed explanation.', 'If mass is spread through more space, each unit receives less.', 'ρ ∝ 1/V at fixed m', 'density'],
  'differential volume': ['A tiny part of space used to sum contributions.', 'Imagine refining a grid again and again.', 'dV = dx dy dz', 'volume'],
  integral: ['A sum built by taking a limit of increasingly fine pieces.', 'Add local density times tiny volume throughout a solid.', 'm = ∫ ρ dV', 'differential volume']
};
['=|Equal in value|2 + 2 = 4', '≡|Identical by definition or an identity here. Also used for congruence.|ρ ≡ m/V for mean density', '≈|Approximately equal|π ≈ 3.14', '∝|Proportional to|m ∝ V at fixed ρ', '×|Multiply|2 × 3 = 6', '÷|Divide|6 ÷ 2 = 3', 'ρ|Rho, a Greek letter for density here|ρ = m/V', 'Δ|Change, final minus initial|ΔV = V₂ − V₁', 'Σ|Sum a list of terms|Σmᵢ = total mass', '∫|Integrate, accumulate tiny contributions|m = ∫ρ dV', '√|Nonnegative square root|√9 = 3', 'x²|Square a number|x × x', 'x³|Cube a number|x × x × x', '10ⁿ|Ten raised to a power|10³ = 1,000'].forEach(x => {
  let [k, d, e] = x.split('|');
  words[k] = [d, e, e, k === '∫' ? 'integral' : 'ratio', 'Symbols depend on context. For example m can be a mass variable or the meter unit.'];
});
let trail = [];
function term(t) {
  return btn(esc(t), "defineTerm('" + t + "')", '', 'term');
}
function dictionary() {
  trail = [];
  panel('Scientific dictionary', '<input class="wide" placeholder="Find a word or symbol" oninput="for(let el of $(\'terms\').children)el.hidden=!el.textContent.toLowerCase().includes(this.value.toLowerCase())"><div id="terms" class="row rule">' + Object.keys(words).map(term).join('') + '</div>', 'gloss');
}
function defineTerm(t, back = false) {
  if (!$('gloss').open) trail = [];
  if (!back) trail.push(t);
  let [a, b, c, d, e] = words[t];
  if(!c)return panel(esc(t==='ph'?'pH':t),'<h3>'+esc(a)+'</h3><p>'+esc(b)+'</p><p>Related · '+term(d)+'</p><div class="row">'+btn('Index','dictionary()')+(trail.length>1?btn('Back','trail.pop();defineTerm(trail.at(-1),true)'):'')+'</div>', 'gloss');
  panel(esc(t), '<div class="row">' + btn('Index', 'dictionary()') + (trail.length > 1 ? btn('Back', 'trail.pop();defineTerm(trail.at(-1),true)') : '') + '</div><h3>' + a + '</h3><p>' + b + '</p><div class="box formula">' + c + '</div><p>Start with ' + term(d) + '. ' + words[d][0] + '</p><p>' + (e || 'Check what the symbols mean and which measurements stay fixed before applying this rule.') + '</p><details><summary>Explore further</summary>' + words[d][1] + '<p>Related · ' + Object.keys(words).filter(k => words[k][3] === t || words[k][3] === d && k !== t).slice(0, 5).map(term).join(' · ') + '</p></details>', 'gloss');
}
const expression = new RegExp('(?<![a-z])(' + Object.keys(words).filter(x => /^[a-z ]+$/.test(x)).sort((a, b) => b.length - a.length).join('|') + ')(?![a-z])', 'gi');
function linkWords(root) {
  let walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT),
    a = [];
  while (walker.nextNode()) {
    let n = walker.currentNode;
    if (!n.parentElement.closest('button,select,textarea,svg,a,label,summary,.formula,.dialoghead,.factors,canvas,script,style') && n.textContent.trim()) a.push(n);
  }
  for (let n of a) {
    let text = n.textContent,
      matches = [...text.matchAll(expression)];
    if (!matches.length) continue;
    let f = document.createDocumentFragment(),
      i = 0;
    for (let m of matches) {
      let el = document.createElement('button');
      el.className = 'term';
      el.textContent = m[0];
      el.onclick = () => defineTerm(m[0].toLowerCase());
      f.append(text.slice(i, m.index), el);
      i = m.index + m[0].length;
    }
    f.append(text.slice(i));
    n.replaceWith(f);
  }
}
new MutationObserver(ms => {
  for (let m of ms) for (let n of m.addedNodes) if (n.nodeType === 1 && !n.matches('button')) linkWords(n);
}).observe($('modal'), {
  childList: true,
  subtree: true
});
