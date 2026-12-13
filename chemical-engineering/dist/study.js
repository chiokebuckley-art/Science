function profiles() {
  panel('Family profiles', db.names.map((n, i) => btn(esc(n) + ' · ' + db.people[i].xp + ' XP', 'db.current=' + i + ';save();location.reload()', 'practice', 'pick ' + (i === db.current ? 'on' : ''))).join('') + '<label>New learner</label><div class="row"><input id="newname" maxlength="24" placeholder="First name">' + btn('Create', 'addProfile()', '', 'primary') + '</div><p>Progress stays in this browser on this device. Export data before clearing site storage.</p>');
}
function addProfile() {
  let n = $('newname').value.trim();
  if (n && !db.names.includes(n)) {
    db.names.push(n);
    db.people.push(fresh());
    save();
    profiles();
  } else $('newname').placeholder = 'Choose a unique name';
}
function summary(t) {
  let [l, w, h, m, v, r] = values(t);
  return t.mat + ' · ' + t.d.map(fmt).join(' × ') + ' m · ' + fmt(m) + ' kg · ' + fmt(v) + ' m³ · ' + fmt(r) + ' kg/m³';
}
function record(note = '') {
  person.logs.unshift({
    time: new Date().toISOString(),
    s: structuredClone(s),
    note
  });
  save();
  bottom();
  toast('Trial saved to notebook');
}
function historyList() {
  return person.logs.map((o, i) => '<div class="box"><small>' + new Date(o.time).toLocaleString() + ' · ' + modeNames[o.s.mode] + '</small><p>' + summary(o.s) + '</p><p>' + esc(o.note) + '</p>' + btn('Restore', 'restore(' + i + ')') + '</div>').join('') || '<p>Save a trial to compare measurements here.</p>';
}
function restore(i) {
  s = person.s = structuredClone(person.logs[i].s);
  $('modal').close();
  setMode(s.mode);
}
function notebook() {
  panel('Scientific notebook · ' + esc(db.names[db.current]), '<p>' + summary(s) + '</p><textarea aria-label="Notebook" placeholder="Record observations, questions and conclusions…" oninput="person.notes=this.value;save()">' + esc(person.notes) + '</textarea><div class="row">' + btn('Save trial', 'record(person.notes);notebook()', 'note', 'primary') + btn('Export CSV', 'downloadData(true)') + btn('Export JSON', 'downloadData(false)') + '</div><h3>Trial history</h3>' + historyList());
}
function downloadData(csv) {
  let data = csv ? 'UTC,material,mode,length_m,width_m,height_m,mass_kg,volume_m3,density_kg_m3,notes\n' + person.logs.map(o => [o.time, o.s.mat, modeNames[o.s.mode], ...values(o.s), '"' + o.note.replace(/^[=+@-]/, "'$&").replaceAll('"', '""') + '"'].join(',')).join('\n') : JSON.stringify(person, null, 2);
  let a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], {
    type: csv ? 'text/csv' : 'application/json'
  }));
  a.download = 'lab-001.' + (csv ? 'csv' : 'json');
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
const trials = ['Double length only', 'Double all edges', 'Replace aluminum with gold', 'Convert meters to centimeters', 'Double both mass and volume'];
let testIndex = 0;
function experiment(i = 0) {
  testIndex = i;
  panel('Guided experiment', choose(trials, i, 'experiment(+this.value)', 'Experiment', 'wide') + '<p><b>Observation</b> · Begin with a meter cube of aluminum, mass 2,700 kg.</p><p><b>Question</b> · ' + trials[i] + '. What happens to ' + (i === 2 ? 'mass' : i === 3 ? 'physical size' : 'density') + '?</p><div class="box">Change (independent) · ' + ['length', 'edge size', 'material', 'unit', 'amount of material'][i] + '<br>Measure (dependent) · ' + ['density', 'density', 'mass', 'displayed number', 'mass and density'][i] + '<br>Control · ' + ['mass, width and height', 'mass', 'volume', 'physical dimensions', 'material density'][i] + '</div><label>Hypothesis · why?</label><textarea id="why"></textarea><label>Prediction</label>' + choose(['Skip prediction', 'Increases', 'Decreases', 'Stays the same'], 0, '', 'Prediction', 'wide') + btn('Run experiment', 'trial(testIndex)', 'lab', 'primary rule'));
}
function trial(i) {
  let why = $('why')?.value || '',
    pred = $('why')?.nextElementSibling.nextElementSibling.selectedOptions[0].text || 'Skip prediction';
  s = person.s = initial();
  if (i === 0) change(s, 0, 2);
  if (i === 1) {
    s.lock = true;
    change(s, 0, 2);
  }
  if (i === 2) {
    s.mode = 2;
    material(s, 'Gold');
  }
  if (i === 3) s.u[0] = 'cm';
  if (i === 4) {
    s.mode = 1;
    change(s, 4, 2);
  }
  setMode(s.mode);
  let explanation = ['Twice the volume shares the same mass. Density falls by 50%.', 'Eight times the volume leaves ⅛ of the original density, a drop of 87.5%.', 'Gold puts 19,300 kg in the same space, about 7.15 times as much mass.', 'Each edge now reads 100 cm. The cube stays the same size.', 'The ratio is unchanged. 5,400 ÷ 2 = 2,700.'][i];
  record(trials[i] + ' · ' + why + ' · ' + pred + ' · ' + explanation);
  panel('Results · ' + trials[i], '<p>Prediction · ' + pred + ' ' + (pred === 'Skip prediction' ? '' : pred === ['Decreases', 'Decreases', 'Increases', 'Stays the same', 'Stays the same'][i] ? '✓' : '· Compare with the result below') + '</p><p>' + esc(why) + '</p><div class="box">Before · 1 m³, 2,700 kg, 2,700 kg/m³<p>After · ' + summary(s) + '</p></div><h3>Analysis</h3>' + explanation + '<label>Conclusion · saved with the trial</label><textarea id="conclusion" oninput="person.logs[0].note=this.dataset.start+this.value;save();bottom()"></textarea>' + btn('Inspect in 3D', "$('modal').close()", 'cube', 'primary'));
  $('conclusion').dataset.start = person.logs[0].note + ' · ';
}
const skills = ['Volume', 'Density', 'Conversion', 'Rearrange', 'Dimensions', 'Identify', 'Predict', 'Find the mistake', 'Reasoning'];
let q,
  skill,
  review = false;
function practice(j) {
  let now = Date.now();
  let order = skills.map((_, i) => i).sort((a, b) => (person.skills[a]?.due || 0) - (person.skills[b]?.due || 0));
  skill = j ?? order[0];
  let [l, w, h, m, v, r] = values(s),
    n = 2 + Math.floor(Math.random() * (level + 2)),
    kid = level < 2;
  let qs = [[kid ? 'Stack ' + n + ' layers of two blocks. How many blocks?' : 'Find volume in m³. Edges are ' + s.d.map(fmt).join(', ') + ' meters.', kid ? n * 2 : v, 'Count one layer first, then multiply by the number of layers.'], [kid ? 'Share ' + 2 * n + ' kg evenly in two equal boxes. How many kg each?' : 'What is the average density in kg/m³ of the current sample?', kid ? n : r, 'Divide mass by volume. Multiplying counts all groups again.'], ['Convert ' + n + (level >= 3 ? ' m³ to cm³.' : ' meters to centimeters.'), n * (level >= 3 ? 1e6 : 100), level >= 3 ? 'Apply the factor 100 in all three directions.' : 'Each meter contains 100 centimeters.'], [kid ? 'How do you count all the cubes?' : 'Solve ρ = m/V for mass.', 0, 'Multiply both sides by volume to undo division.', kid ? ['Rows × columns × layers', 'Add edge lengths', 'Count one edge'] : ['m = ρV', 'm = ρ/V', 'm = V/ρ']], [kid ? 'What measures space inside a box?' : level === 4 ? 'Which expression has dimensions of mass?' : 'What remains after (m/s) × s?', 0, 'Cancel matching units above and below. A cube fills space.', kid ? ['Cubic meters', 'Meters', 'Seconds'] : level === 4 ? ['∫ ρ dV', 'ρ/V', 'dρ/dV'] : ['m', 'm/s²', 's']], ['Which edge is ' + ['red', 'blue', 'green'][n % 3] + ' on the model?', n % 3, 'Red follows length, blue follows width and green follows height.', names.slice(0, 3)], [kid ? 'Same stuff in twice the space. How much per box?' : 'Multiply volume by ' + n + ' at fixed mass. New density?', 0, 'Keep the numerator fixed and divide by the larger volume.', kid ? ['Half', 'Twice', 'Same'] : ['ρ / ' + n, 'ρ × ' + n, 'ρ']], ['Someone says doubling every edge doubles the volume. What went wrong?', 0, 'Each of the three directions gets a factor of two.', ['All three edges count', 'Only height counts', 'They are right']], ['Why does ' + (kid ? 'a big empty ship float?' : 'a sealed steel shell sometimes float?'), 0, 'The enclosed air adds volume with little mass. Water can support the weight before the hull goes under.', ['Its average density is low enough', 'Steel loses its mass', 'Water removes gravity']]];
  q = qs[skill];
  let choices = q[3]?.map((t, i) => [t, i]).sort(() => Math.random() - .5);
  panel('Practice · ' + person.xp + ' XP', '<small>' + esc(db.names[db.current]) + ' · ' + (person.xp >= 100 ? 'Lab specialist' : person.xp >= 30 ? 'Experimenter' : 'Explorer') + ' · ' + order.filter(i => person.skills[i]?.due <= now).length + ' due</small><p>' + choose(skills, skill, 'practice(+this.value)', 'Skill') + '</p><div class="box">' + (kid ? '' : summary(s)) + '<h3>' + q[0] + '</h3>' + (skill === 5 ? '<canvas id="identify"></canvas>' : '') + (skill === 8 ? '<textarea id="reason" placeholder="Explain in your own words, then pick the matching reason."></textarea>' : '') + '<div id="answer">' + (choices ? choices.map(([t, i]) => btn(t, 'check(' + i + ')', '', 'pick')).join('') : '<div class="row"><input id="ans" aria-label="Numerical answer" type="number" onkeydown="if(event.key===\'Enter\')check(this.value)">' + btn('Check', "check($('ans').value)", '', 'primary') + '</div>') + '</div></div><h3>Skill mastery</h3>' + skills.map((t, i) => {
    let a = person.skills[i],
      pct = a ? Math.round(100 * a.right / a.total) : 0;
    return '<div class="between">' + btn(t, 'practice(' + i + ')', '', 'plain') + '<small>' + (a ? pct + '% · ' + a.right + '/' + a.total : 'New') + '</small></div><progress value="' + pct + '" max="100"></progress>';
  }).join(''));
  if (skill === 5) {
    let el = $('identify');
    el.width = el.clientWidth * 2;
    el.height = 580;
    let g = el.getContext('2d');
    g.drawImage($('view'), 0, 0, el.width, 580);
  }
}
function check(x) {
  if (x === '' || !q) return;
  let correct = q[3] ? x === q[1] : Math.abs(+x - q[1]) <= Math.abs(q[1]) * .001;
  let a = person.skills[skill] ??= {
    right: 0,
    total: 0,
    streak: 0
  };
  a.total++;
  a.right += +correct;
  a.streak = correct ? a.streak + 1 : 0;
  a.due = Date.now() + (correct ? 86400000 * Math.min(30, 2 ** (a.streak - 1)) : 60000);
  if (correct) person.xp += 10;
  if ($('reason')) person.notes += '\n' + q[0] + ' ' + $('reason').value;
  save();
  $('answer').innerHTML = '<h3>' + (correct ? 'Correct · +10 XP' : 'Review · ' + (q[3] ? q[3][q[1]] : fmt(q[1]))) + '</h3>' + q[2] + '<p>Next review ' + new Date(a.due).toLocaleString() + '</p>' + btn('Next recommended question', 'practice()', '', 'primary');
  q = null;
}
