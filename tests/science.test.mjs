import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateFairTest,
  getDefaultInputs,
  runSimulation,
} from '../dist/physics.js';
import {
  BADGES,
  getDailyChallenge,
  ISLANDS,
  KINETIC_COVE_MISSIONS,
} from '../dist/content.js';
import {
  createDefaultState,
  getLevelInfo,
  getParentSummary,
  unlockBadge,
} from '../dist/storage.js';

test('All 5 Kinetic Cove missions have valid targets and solvable fair-test configurations', () => {
  assert.equal(KINETIC_COVE_MISSIONS.length, 5);
  assert.equal(ISLANDS.length, 6);
  assert.ok(BADGES.length >= 10);

  for (const mission of KINETIC_COVE_MISSIONS) {
    assert.equal(mission.quiz.length, 3, `${mission.id} must have 3 quiz questions`);
    const indVar = mission.variables.find((v) => v.role === 'independent');
    assert.ok(indVar, `${mission.id} must have an independent variable`);

    // Verify at least one option of the independent variable hits the mission target
    // while controlled variables remain at their default values
    const baseInputs = getDefaultInputs();
    for (const v of mission.variables) {
      baseInputs[v.key] = v.defaultValue;
    }

    let hitCount = 0;
    for (const opt of indVar.options) {
      const trialInputs = { ...baseInputs, [indVar.key]: opt.value };
      const res = runSimulation(mission.simType, trialInputs, mission.target);
      if (res.hitTarget) hitCount += 1;
    }
    assert.ok(hitCount >= 1, `Mission ${mission.id} must have at least one target-hitting option`);
  }
});

test('Physics laws behave accurately (gravity, momentum, friction, drag, elastic energy)', () => {
  // 1. Ramp: higher ramp -> greater roll distance
  const r1 = runSimulation('ramp', { rampHeightM: 1, massKg: 20, surface: 'wood' });
  const r3 = runSimulation('ramp', { rampHeightM: 3, massKg: 20, surface: 'wood' });
  assert.ok(r3.distanceM > r1.distanceM);
  assert.ok(r3.peakSpeedMs > r1.peakSpeedMs);

  // 2. Collision: heavier mass at same height -> pushes crate farther
  const cLight = runSimulation('collision', { rampHeightM: 3, massKg: 10 });
  const cHeavy = runSimulation('collision', { rampHeightM: 3, massKg: 40 });
  assert.ok(cHeavy.pushDistanceM > cLight.pushDistanceM);

  // 3. Friction: rubber stops in shorter distance than ice
  const fIce = runSimulation('friction', { surface: 'ice', massKg: 25 });
  const fRubber = runSimulation('friction', { surface: 'rubber', massKg: 25 });
  assert.ok(fRubber.stoppingDistanceM < fIce.stoppingDistanceM);

  // 4. Parachute: larger canopy -> slower landing speed
  const pNone = runSimulation('parachute', { canopyAreaM2: 0, massKg: 15 });
  const pGiant = runSimulation('parachute', { canopyAreaM2: 16, massKg: 15 });
  assert.ok(pGiant.landingSpeedMs < pNone.landingSpeedMs);
  assert.equal(pNone.safeLanding, false);
  assert.equal(pGiant.safeLanding, true);

  // 5. Spring: doubling compression quadruples peak height (within 0.1m rounding)
  const s1 = runSimulation('spring', { springCompressM: 1.0, massKg: 20 });
  const s2 = runSimulation('spring', { springCompressM: 2.0, massKg: 20 });
  assert.ok(Math.abs(s2.peakHeightM - s1.peakHeightM * 4) <= 0.15);
});

test('Fair-Test evaluator detects single-variable vs multi-variable changes', () => {
  const trial1 = { ...getDefaultInputs(), rampHeightM: 1, massKg: 20, surface: 'wood' };
  const trial2Fair = { ...trial1, rampHeightM: 3 };
  const trial3Unfair = { ...trial1, rampHeightM: 3, massKg: 40 };

  const check1 = evaluateFairTest(trial1, trial2Fair, ['rampHeightM', 'massKg', 'surface']);
  assert.equal(check1.isFair, true);
  assert.deepEqual(check1.changedKeys, ['rampHeightM']);

  const check2 = evaluateFairTest(trial1, trial3Unfair, ['rampHeightM', 'massKg', 'surface']);
  assert.equal(check2.isFair, false);
  assert.equal(check2.changedKeys.length, 2);
});

test('Storage, XP leveling, badges, and Daily Challenge work deterministically', () => {
  const state = createDefaultState();
  assert.equal(getLevelInfo(0).level, 1);
  assert.equal(getLevelInfo(500).level, 4);

  const added = unlockBadge(state, 'badge_gravity_glider');
  assert.equal(added, true);
  const duplicate = unlockBadge(state, 'badge_gravity_glider');
  assert.equal(duplicate, false);

  const summary = getParentSummary(state);
  assert.equal(summary.totalMissions, 5);

  const d1 = getDailyChallenge('2026-10-13');
  const d2 = getDailyChallenge('2026-10-13');
  assert.deepEqual(d1, d2);
});
