const units = [{
  m: 1,
  mm: .001,
  cm: .01,
  km: 1000,
  in: .0254,
  ft: .3048,
  yd: .9144,
  mi: 1609.344,
  furlong: 201.168
}, {
  kg: 1,
  mg: 1e-6,
  g: .001,
  t: 1000,
  oz: .028349523125,
  lb: .45359237
}, {
  'm³': 1,
  'mm³': 1e-9,
  'cm³': 1e-6,
  'in³': .0254 ** 3,
  'ft³': .3048 ** 3,
  mL: 1e-6,
  L: .001,
  'US gal': .003785411784
}, {
  'kg/m³': 1,
  'g/cm³': 1000,
  'g/mL': 1000,
  'kg/L': 1000,
  'lb/ft³': .45359237 / .3048 ** 3,
  'lb/in³': .45359237 / .0254 ** 3
}];
const materials = {
  Aluminum: [2700, '#b8c7d9', 'Al', 'Aircraft frames', 'Light atoms packed closely in a regular pattern.'],
  Air: [1.2, '#80d8ff', 'Mostly N₂ and O₂', 'Ventilation', 'Gas molecules have large gaps between them.', 'Gas at 20 °C'],
  Water: [1000, '#369bff', 'H₂O', 'Cooling', 'Water molecules can fit closer together than in ordinary ice.', 'Liquid near 4 °C'],
  Ice: [917, '#bcefff', 'H₂O', 'Cold storage', 'Bonds hold molecules in an open pattern.', 'Solid near 0 °C'],
  Cork: [240, '#c48a54', 'Suberin and cellulose', 'Stoppers', 'Tiny closed cells trap air.'],
  Pine: [500, '#f6cd88', 'Cellulose and lignin', 'Framing', 'Hollow cells leave room for air.'],
  Oak: [710, '#b57644', 'Cellulose and lignin', 'Furniture', 'Thick cell walls generally leave less air than pine.'],
  'Plastic · polypropylene': [900, '#559aff', '(C₃H₆)ₙ', 'Food containers', 'Chains of light atoms leave spaces between folds.'],
  'Natural rubber': [925, '#59677b', 'Polyisoprene', 'Elastic bands', 'Flexible chains of carbon and hydrogen coil loosely.'],
  Glass: [2500, '#94ebf2', 'Soda-lime silicate', 'Windows', 'A continuous network of bonded atoms with few large gaps.'],
  Concrete: [2400, '#939399', 'Stone, sand and hydrated cement', 'Foundations', 'Heavy stone fills most of the space. Air pockets reduce density.'],
  Iron: [7870, '#8997a8', 'Fe', 'Machinery', 'Heavier atoms than aluminum occupy a smaller volume per atom.'],
  Steel: [7850, '#869cb0', 'Iron with carbon', 'Bridges', 'Iron dominates. Alloying changes mass and spacing.'],
  Copper: [8960, '#f28f62', 'Cu', 'Wiring', 'Compact packing puts many fairly heavy atoms in each unit.'],
  Silver: [10490, '#e1e6ee', 'Ag', 'Contacts', 'Heavy atoms form close-packed layers.'],
  Lead: [11340, '#8086a1', 'Pb', 'Batteries', 'Very heavy atoms occupy relatively large sites.'],
  Gold: [19300, '#ffc445', 'Au', 'Connectors', 'Much heavier atoms than silver with similar spacing.'],
  Platinum: [21450, '#e4dfd7', 'Pt', 'Catalysts', 'Heavy atoms sit closer together than in gold.'],
  Osmium: [22590, '#93adc9', 'Os', 'Wear-resistant alloys', 'Very small space per heavy atom.'],
  'Loose feathers': [20, '#fff6de', 'Keratin and trapped air', 'Insulation', 'Illustrative bulk density only. Packing changes the air fraction.'],
  'Hollow steel': [785, '#819ab0', '10% steel by volume', 'Sealed floats', 'Ideal shell with negligible internal gas mass.'],
  Hypothetical: [null, '#9aa9da', 'Custom average', 'Thought experiments', 'This combination of mass and volume differs from the reference material.']
};
const initial = () => ({
  d: [1, 1, 1],
  m: 2700,
  mat: 'Aluminum',
  mode: 0,
  lock: false,
  u: ['m', 'kg', 'm³', 'kg/m³']
});
function values(s) {
  let v = s.d.reduce((a, b) => a * b);
  return [...s.d, s.m, v, s.m / v];
}
function valid(s) {
  return values(s).every(x => Number.isFinite(x) && x >= 1e-30 && x <= 1e30);
}
function change(s, i, x) {
  if (!(x > 0 && isFinite(x))) return false;
  let t = structuredClone(s),
    [l, w, h, m, v, r] = values(s);
  if (i < 3) {
    if (t.mode === 2) return false;
    t.lock ? t.d.fill(x) : t.d[i] = x;
  }
  if (i === 4 || i === 5 && t.mode === 0) {
    if (t.mode === 2) return false;
    t.d = t.d.map(a => a * Math.cbrt((i === 4 ? x : m / x) / v));
  }
  if (i === 3 || i === 5 && t.mode === 2) {
    if (t.mode === 1 || i === 3 && t.mode === 0) return false;
    t.m = i === 3 ? x : x * v;
  }
  if (i === 5 && t.mode === 1) return false;
  if (t.mode === 1) t.m = values(t)[4] * r;
  if (!valid(t)) return false;
  if (t.mat !== 'Hypothetical' && Math.abs(values(t)[5] / materials[t.mat][0] - 1) > 1e-10) t.mat = 'Hypothetical';
  Object.assign(s, t);
  return true;
}
function material(s, k) {
  let t = structuredClone(s),
    r = materials[k][0];
  if (!r) return false;
  if (s.mode === 0) t.d = s.d.map(a => a * Math.cbrt(values(s)[5] / r));else t.m = r * values(s)[4];
  if (!valid(t)) return false;
  Object.assign(s, t, {
    mat: k
  });
  return true;
}
const curves = [(x, r) => x * r, (x, r) => r / x, (x, r) => x / r, x => x ** 3, x => 6 * x * x];
const fmt = n => n === 0 ? '0' : Math.abs(n) < .0001 || Math.abs(n) >= 1e8 ? n.toExponential(4) : (+n.toPrecision(7)).toLocaleString('en-US', {
  maximumSignificantDigits: 7
});
const group = i => Math.max(0, i - 2);
const names = ['Length', 'Width', 'Height', 'Mass', 'Volume', 'Density'],
  sym = ['L', 'W', 'H', 'm', 'V', 'ρ'],
  colors = ['#ff787d', '#65aaff', '#4ce6a4', '#ffbf57', '#bc99ff', '#42dbed'];
