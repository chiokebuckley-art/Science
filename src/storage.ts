import { KINETIC_COVE_MISSIONS } from './content.ts';
import type { MissionProgress, SaveState, SimInputs } from './types.ts';

const STORAGE_KEY = 'science_pocket_islands_v1';

let memoryStore: string | null = null;

function readRaw(): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(STORAGE_KEY);
    }
  } catch {
    // Fallback to memory store in restricted contexts
  }
  return memoryStore;
}

function writeRaw(json: string): void {
  memoryStore = json;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, json);
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function createInitialMissionProgress(missionId: string): MissionProgress {
  return {
    missionId,
    predictionId: null,
    trials: [],
    fairTestsCompleted: 0,
    unfairAttempts: 0,
    targetReached: false,
    quizAnswers: [null, null, null],
    quizScore: 0,
    completed: false,
    buildingLevel: 0,
  };
}

export function createDefaultState(): SaveState {
  const today = new Date().toISOString().slice(0, 10);
  const missions: Record<string, MissionProgress> = {};
  for (const m of KINETIC_COVE_MISSIONS) {
    missions[m.id] = createInitialMissionProgress(m.id);
  }
  return {
    version: 1,
    explorerName: 'Captain Nova',
    xp: 0,
    sparks: 0,
    streakDays: 1,
    lastPlayedDate: today,
    dailyCompletedDate: null,
    soundEnabled: true,
    reducedMotion: false,
    unlockedBadges: [],
    freeLabExperimentsRun: 0,
    savedContraptions: [],
    missions,
  };
}

export function loadState(): SaveState {
  const raw = readRaw();
  const base = createDefaultState();
  if (!raw) return base;
  try {
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    const merged: SaveState = {
      ...base,
      ...parsed,
      missions: {
        ...base.missions,
        ...(parsed.missions ?? {}),
      },
    };
    for (const m of KINETIC_COVE_MISSIONS) {
      if (!merged.missions[m.id]) {
        merged.missions[m.id] = createInitialMissionProgress(m.id);
      }
    }
    return merged;
  } catch {
    return base;
  }
}

export function saveState(state: SaveState): void {
  writeRaw(JSON.stringify(state));
}

export function resetState(): SaveState {
  const fresh = createDefaultState();
  saveState(fresh);
  return fresh;
}

export function getLevelInfo(xp: number): {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPct: number;
} {
  const thresholds = [0, 100, 250, 450, 700, 1000];
  const titles = [
    'Deck Cadet',
    'Junior Tinkerer',
    'Fair-Test Scout',
    'Harbor Engineer',
    'Island Physicist',
    'Grand Science Captain',
  ];

  let level = 1;
  for (let i = 0; i < thresholds.length; i++) {
    if (xp >= thresholds[i]) {
      level = i + 1;
    }
  }
  const title = titles[Math.min(level - 1, titles.length - 1)];
  const low = thresholds[Math.min(level - 1, thresholds.length - 1)];
  const high = thresholds[Math.min(level, thresholds.length - 1)] || low + 300;
  const span = Math.max(1, high - low);
  const current = Math.max(0, xp - low);
  const progressPct = Math.min(100, Math.round((current / span) * 100));

  return {
    level,
    title,
    currentLevelXp: current,
    nextLevelXp: span,
    progressPct,
  };
}

export function unlockBadge(state: SaveState, badgeId: string): boolean {
  if (!state.unlockedBadges.includes(badgeId)) {
    state.unlockedBadges.push(badgeId);
    saveState(state);
    return true;
  }
  return false;
}

export function saveContraption(state: SaveState, name: string, inputs: SimInputs): void {
  state.savedContraptions.unshift({ name, inputs: { ...inputs } });
  if (state.savedContraptions.length > 6) {
    state.savedContraptions.length = 6;
  }
  saveState(state);
}

export function getParentSummary(state: SaveState): {
  completedCount: number;
  totalMissions: number;
  totalTrials: number;
  fairTests: number;
  unfairAttempts: number;
  fairTestAccuracyPct: number;
  quizAveragePct: number;
} {
  const list = Object.values(state.missions);
  const completedCount = list.filter((m) => m.completed).length;
  const totalMissions = KINETIC_COVE_MISSIONS.length;
  let totalTrials = 0;
  let fairTests = 0;
  let unfairAttempts = 0;
  let quizPoints = 0;
  let quizPossible = 0;

  for (const m of list) {
    totalTrials += m.trials.length;
    fairTests += m.fairTestsCompleted;
    unfairAttempts += m.unfairAttempts;
    if (m.completed) {
      quizPoints += m.quizScore;
      quizPossible += 3;
    }
  }

  const totalComparisons = fairTests + unfairAttempts;
  const fairTestAccuracyPct =
    totalComparisons > 0 ? Math.round((fairTests / totalComparisons) * 100) : 100;
  const quizAveragePct = quizPossible > 0 ? Math.round((quizPoints / quizPossible) * 100) : 0;

  return {
    completedCount,
    totalMissions,
    totalTrials,
    fairTests,
    unfairAttempts,
    fairTestAccuracyPct,
    quizAveragePct,
  };
}
