const fs = require('node:fs'),
  assert = require('node:assert/strict');
const code = fs.readFileSync(__dirname + '/dist/engine.js', 'utf8');
const {
  initial,
  values,
  change,
  material,
  materials,
  units,
  curves
} = new Function(code + ';return {initial,values,change,material,materials,units,curves}')();
let count = 0;
function near(a, b) {
  assert.ok(Math.abs(a / b - 1) < 1e-10, a + ' vs ' + b);
  count++;
}
let s = initial();
near(values(s)[4], 1);
near(values({
  ...s,
  d: [2, 3, 4]
})[4], 24);
near(values({
  ...s,
  m: 100,
  d: [2, 5, 1]
})[5], 10);
near(values(s)[5], 2700);
near(1 / units[2].L, 1000);
near(1 / units[2]['cm³'], 1e6);
near(2700 / units[3]['g/cm³'], 2.7);
s.lock = true;
change(s, 0, 2);
near(values(s)[4], 8);
near(values(s)[5], 337.5);
assert.deepEqual(s.d, [2, 2, 2]);
assert.equal(s.mat, 'Hypothetical');
s = initial();
change(s, 0, 2);
near(values(s)[5], 1350);
s = initial();
s.mode = 2;
change(s, 3, 5400);
near(values(s)[5], 5400);
assert.equal(change(s, 0, 2), false);
material(s, 'Gold');
near(s.m, 19300);
near(values(s)[4], 1);
s = initial();
s.mode = 1;
change(s, 4, 2);
near(s.m, 5400);
near(values(s)[5], 2700);
for (const a of units) for (const u of Object.values(a)) for (const v of Object.values(a)) near(3.25 * u / v * v / u, 3.25);
for (let i of [1e-8, 1e8]) {
  s = initial();
  s.lock = true;
  s.mode = 1;
  assert.ok(change(s, 1, i));
  near(values(s)[4], i ** 3);
  near(values(s)[5], 2700);
}
for (let i of [NaN, 0, -3, Infinity, 1e50]) for (let j = 0; j < 6; j++) {
  s = initial();
  assert.equal(change(s, j, i), false);
  assert.deepEqual(s, initial());
}
for (let mode of [0, 1, 2]) for (let k in materials) if (materials[k][0]) {
  s = initial();
  s.mode = mode;
  assert.ok(material(s, k));
  near(values(s)[5], materials[k][0]);
  near(mode ? values(s)[4] : s.m, mode ? 1 : 2700);
}
for (let j = 0; j < 5; j++) near(curves[j](2, 10), [20, 5, .2, 8, 24][j]);
console.log(count + ' numeric checks passed, plus invalid inputs, locks and material invariants');
