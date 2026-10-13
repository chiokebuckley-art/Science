export type SimType = 'ramp' | 'collision' | 'friction' | 'parachute' | 'spring' | 'freelab';

export type PipMood = 'happy' | 'curious' | 'excited' | 'nudge' | 'proud';

export type SurfaceType = 'ice' | 'wood' | 'gravel' | 'rubber' | 'boost';

export type GravityPreset = 'moon' | 'mars' | 'earth' | 'jupiter';

export interface VariableOption {
  value: number | string;
  label: string;
  unit?: string;
}

export interface VariableSpec {
  key: string;
  label: string;
  unit: string;
  role: 'independent' | 'controlled';
  options: VariableOption[];
  defaultValue: number | string;
  lockedReason?: string;
}

export interface PredictionOption {
  id: string;
  text: string;
  icon: string;
}

export interface QuizQuestion {
  id: string;
  category: 'observation' | 'fair-test' | 'transfer';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MissionTarget {
  metricKey: 'distanceM' | 'pushDistanceM' | 'stoppingDistanceM' | 'landingSpeedMs' | 'peakHeightM';
  metricLabel: string;
  unit: string;
  min: number;
  max: number;
  goalDescription: string;
}

export interface Mission {
  id: string;
  islandId: string;
  number: number;
  title: string;
  buildingName: string;
  buildingIcon: string;
  scienceTopic: string;
  ngssTag: string;
  simType: SimType;
  mapX: number; // 0..1 normalized coordinates on island canvas
  mapY: number;
  shortHook: string;
  pipIntro: string;
  pipPredictionAsk: string;
  pipFairTestNudge: string;
  pipSuccessNote: string;
  predictionOptions: PredictionOption[];
  variables: VariableSpec[];
  target: MissionTarget;
  quiz: [QuizQuestion, QuizQuestion, QuizQuestion];
  xpReward: number;
  badgeId: string;
  cardTitle: string;
  cardFact: string;
  upgradeDescription: [string, string, string]; // Level 0 (broken), Level 1 (working), Level 2 (mastered)
}

export interface Island {
  id: string;
  number: number;
  name: string;
  subtitle: string;
  scienceDomain: string;
  icon: string;
  themeColor: string;
  accentColor: string;
  unlockedInV1: boolean;
  summary: string;
  previewBuildings: string[];
}

export interface SimInputs {
  rampHeightM: number;
  massKg: number;
  surface: SurfaceType;
  canopyAreaM2: number;
  springCompressM: number;
  gravity: GravityPreset;
  crateCount: number;
}

export interface SimResult {
  simType: SimType;
  inputs: SimInputs;
  entrySpeedMs: number;
  peakSpeedMs: number;
  distanceM: number;
  pushDistanceM: number;
  stoppingDistanceM: number;
  landingSpeedMs: number;
  peakHeightM: number;
  thermalEnergyJ: number;
  kineticEnergyJ: number;
  safeLanding: boolean;
  hitTarget: boolean;
  summaryText: string;
}

export interface TrialRecord {
  id: string;
  missionId: string;
  trialNumber: number;
  inputs: SimInputs;
  result: SimResult;
  timestamp: number;
}

export interface FairTestCheck {
  isFair: boolean;
  changedKeys: string[];
  message: string;
}

export interface Badge {
  id: string;
  title: string;
  icon: string;
  description: string;
  scienceCardFact: string;
}

export interface DailyChallenge {
  dateKey: string;
  title: string;
  description: string;
  gravity: GravityPreset;
  lockedMassKg: number;
  targetMinM: number;
  targetMaxM: number;
  xpBonus: number;
}

export interface MissionProgress {
  missionId: string;
  predictionId: string | null;
  trials: TrialRecord[];
  fairTestsCompleted: number;
  unfairAttempts: number;
  targetReached: boolean;
  quizAnswers: (number | null)[];
  quizScore: number;
  completed: boolean;
  buildingLevel: 0 | 1 | 2;
}

export interface SaveState {
  version: number;
  explorerName: string;
  xp: number;
  sparks: number;
  streakDays: number;
  lastPlayedDate: string;
  dailyCompletedDate: string | null;
  soundEnabled: boolean;
  reducedMotion: boolean;
  unlockedBadges: string[];
  freeLabExperimentsRun: number;
  savedContraptions: { name: string; inputs: SimInputs }[];
  missions: Record<string, MissionProgress>;
}
