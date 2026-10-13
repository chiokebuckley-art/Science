import { sound } from './audio.js';
import {
  BADGES,
  getDailyChallenge,
  ISLANDS,
  KINETIC_COVE_MISSIONS,
} from './content.js';
import {
  evaluateFairTest,
  getDefaultInputs,
  runSimulation,
} from './physics.js';
import {
  drawExperimentCanvas,
  drawIslandMap,
  drawPipAvatar,
                  
} from './renderer.js';
import {
  getLevelInfo,
  getParentSummary,
  loadState,
  resetState,
  saveContraption,
  saveState,
  unlockBadge,
} from './storage.js';
             
                
          
          
            
            
            
              
              
                    

                                                                   
                                                                   

export class PocketIslandsApp {
          state           ;
          activeTab        = 'island';
          activeMissionId         = KINETIC_COVE_MISSIONS[0].id;
          missionStage               = 'predict';

  // Mission simulation state
          simInputs            = getDefaultInputs();
          unlockedControlledKeys              = new Set();
          lastResult           ;
          animStartMs = 0;
          animProgress = 1;

  // Free Lab state
          freeInputs            = {
    rampHeightM: 2,
    massKg: 20,
    surface: 'wood',
    canopyAreaM2: 0,
    springCompressM: 1.0,
    gravity: 'earth',
    crateCount: 1,
  };
          freeResult           ;

  // Pip state
          pipMood          = 'happy';
          pipMessage =
    'Welcome to Kinetic Cove! Tap any building on the island map to start building and experimenting!';

  // Canvas & loop
          mapNodes               = [];
          parentModalOpen = false;
          parentUnlocked = false;
          consecutiveFairTests = 0;

  constructor() {
    this.state = loadState();
    sound.enabled = this.state.soundEnabled;
    this.lastResult = runSimulation('ramp', this.simInputs, KINETIC_COVE_MISSIONS[0].target);
    this.freeResult = runSimulation('freelab', this.freeInputs);
  }

         init()       {
    this.selectMission(this.activeMissionId, false);
    this.renderShell();
    this.startAnimationLoop();
  }

          get activeMission()          {
    return (
      KINETIC_COVE_MISSIONS.find((m) => m.id === this.activeMissionId) ||
      KINETIC_COVE_MISSIONS[0]
    );
  }

          setPip(mood         , message        , chirp = true)       {
    this.pipMood = mood;
    this.pipMessage = message;
    if (chirp) {
      sound.playPipChirp(
        mood === 'nudge' ? 'nudge' : mood === 'excited' || mood === 'proud' ? 'excited' : 'happy'
      );
    }
    const msgEl = document.getElementById('pip-speech-text');
    if (msgEl) msgEl.textContent = message;
  }

          selectMission(missionId        , openMissionTab = true)       {
    this.activeMissionId = missionId;
    const mission = this.activeMission;
    const prog = this.state.missions[mission.id];

    // Reset inputs to mission defaults
    const defaults = getDefaultInputs();
    for (const v of mission.variables) {
      (defaults                           )[v.key] = v.defaultValue;
    }
    this.simInputs = defaults;
    this.unlockedControlledKeys.clear();
    this.lastResult = runSimulation(mission.simType, this.simInputs, mission.target);
    this.animProgress = 1;

    if (!prog.predictionId) {
      this.missionStage = 'predict';
      this.setPip('curious', `${mission.pipIntro} ${mission.pipPredictionAsk}`, false);
    } else if (prog.completed) {
      this.missionStage = 'experiment';
      this.setPip('proud', `You already upgraded the ${mission.buildingName}! Run more trials or retake the quiz anytime.`, false);
    } else {
      this.missionStage = 'experiment';
      this.setPip('happy', `Goal: ${mission.target.goalDescription}. Change ONLY the independent variable for a Fair Test!`, false);
    }

    if (openMissionTab) {
      this.activeTab = 'mission';
      sound.playTap();
      this.renderShell();
    }
  }

          askPipHint()       {
    const mission = this.activeMission;
    const prog = this.state.missions[mission.id];

    if (this.activeTab === 'island') {
      const nextM = KINETIC_COVE_MISSIONS.find((m) => !this.state.missions[m.id]?.completed);
      if (nextM) {
        this.setPip(
          'excited',
          `Try tapping #${nextM.number} ${nextM.buildingName} (${nextM.buildingIcon})! ${nextM.shortHook}`
        );
      } else {
        this.setPip(
          'proud',
          'All 5 structures on Kinetic Cove are built! Try the Daily Challenge in the Free Lab!'
        );
      }
      return;
    }

    if (this.activeTab === 'freelab') {
      const daily = getDailyChallenge();
      this.setPip(
        'curious',
        `Free Lab Tip: Today's Daily Challenge is "${daily.title}" (${daily.targetMinM}–${daily.targetMaxM} m with a ${daily.lockedMassKg} kg rover on ${daily.gravity.toUpperCase()})!`
      );
      return;
    }

    if (this.missionStage === 'predict') {
      this.setPip(
        'curious',
        'A scientist makes a prediction first—even if you are not 100% sure! Pick what you think will happen when we change the variable.'
      );
    } else if (this.missionStage === 'experiment') {
      if (prog.trials.length === 0) {
        this.setPip(
          'happy',
          'Tap "LAUNCH TEST" to record Trial #1 as your baseline measurement!'
        );
      } else if (!prog.targetReached) {
        this.setPip(
          'curious',
          `Look at your last result (${this.lastResult[mission.target.metricKey]} ${mission.target.unit}) vs the Target (${mission.target.min}–${mission.target.max} ${mission.target.unit}). Should you increase or decrease the independent variable?`
        );
      } else {
        this.setPip(
          'excited',
          'You hit the Target Zone and ran a Fair Test! Tap "3-Question Check" below to upgrade this island building!'
        );
      }
    } else if (this.missionStage === 'quiz') {
      this.setPip(
        'curious',
        'Check your Trial Data Table! Question 1 asks what you observed, Question 2 checks why our test was fair, and Question 3 applies your discovery.'
      );
    }
  }

          runMissionTrial()       {
    const mission = this.activeMission;
    const prog = this.state.missions[mission.id];
    const prevTrial = prog.trials.length > 0 ? prog.trials[prog.trials.length - 1] : null;
    const relevantKeys = mission.variables.map((v) => v.key                   );

    const fairCheck = evaluateFairTest(
      prevTrial ? prevTrial.inputs : null,
      this.simInputs,
      relevantKeys
    );

    const result = runSimulation(mission.simType, this.simInputs, mission.target);
    this.lastResult = result;
    this.animStartMs = performance.now();
    this.animProgress = 0;
    sound.playLaunch(mission.simType);

    const trial              = {
      id: `${mission.id}_t${prog.trials.length + 1}`,
      missionId: mission.id,
      trialNumber: prog.trials.length + 1,
      inputs: { ...this.simInputs },
      result,
      timestamp: Date.now(),
    };
    prog.trials.push(trial);

    if (prevTrial) {
      if (fairCheck.isFair && fairCheck.changedKeys.length === 1) {
        prog.fairTestsCompleted += 1;
        this.consecutiveFairTests += 1;
        if (this.consecutiveFairTests >= 3) {
          unlockBadge(this.state, 'badge_fair_detective');
        }
      } else if (!fairCheck.isFair) {
        prog.unfairAttempts += 1;
        this.consecutiveFairTests = 0;
      }
    }

    if (result.hitTarget && fairCheck.isFair) {
      prog.targetReached = true;
      sound.playSuccess();
      this.setPip(
        'excited',
        `TARGET HIT (${result[mission.target.metricKey]} ${mission.target.unit})! ${fairCheck.message} Ready for the 3-Question Check!`
      );
    } else if (!fairCheck.isFair) {
      this.setPip('nudge', `${fairCheck.message} ${mission.pipFairTestNudge}`);
    } else {
      this.setPip(
        'happy',
        `Trial #${trial.trialNumber}: ${result.summaryText}. ${fairCheck.message}`
      );
    }

    saveState(this.state);
    this.renderMainContent();
  }

          runFreeLabTrial()       {
    this.freeResult = runSimulation('freelab', this.freeInputs);
    this.animStartMs = performance.now();
    this.animProgress = 0;
    sound.playLaunch('freelab');

    this.state.freeLabExperimentsRun += 1;
    this.state.xp += 10;
    if (this.state.freeLabExperimentsRun >= 5) {
      unlockBadge(this.state, 'badge_free_tinkerer');
    }

    // Check Daily Challenge match
    const daily = getDailyChallenge();
    const matchesDaily =
      this.freeInputs.gravity === daily.gravity &&
      this.freeInputs.massKg === daily.lockedMassKg &&
      this.freeResult.distanceM >= daily.targetMinM &&
      this.freeResult.distanceM <= daily.targetMaxM;

    if (matchesDaily && this.state.dailyCompletedDate !== daily.dateKey) {
      this.state.dailyCompletedDate = daily.dateKey;
      this.state.xp += daily.xpBonus;
      this.state.sparks += 25;
      unlockBadge(this.state, 'badge_daily_challenger');
      sound.playSuccess();
      this.setPip(
        'excited',
        `DAILY CHALLENGE SOLVED! ${this.freeResult.distanceM} m on ${daily.gravity.toUpperCase()}! +${daily.xpBonus} Bonus XP!`
      );
    } else {
      this.setPip(
        'happy',
        `${this.freeResult.summaryText}. Try switching planets or adding bumper crates!`
      );
    }

    saveState(this.state);
    this.renderHeader();
    this.renderMainContent();
  }

          submitQuizAnswer(qIdx        , optionIdx        )       {
    const mission = this.activeMission;
    const prog = this.state.missions[mission.id];
    prog.quizAnswers[qIdx] = optionIdx;
    sound.playTap();

    const q = mission.quiz[qIdx];
    if (optionIdx === q.correctIndex) {
      this.setPip('excited', `Spot on! ${q.explanation}`);
    } else {
      this.setPip('nudge', `Almost! Hint: ${q.explanation}`);
    }

    // Check if all 3 questions are answered
    if (prog.quizAnswers.every((a) => a !== null)) {
      let score = 0;
      mission.quiz.forEach((question, i) => {
        if (prog.quizAnswers[i] === question.correctIndex) score += 1;
      });
      prog.quizScore = Math.max(prog.quizScore, score);

      if (!prog.completed) {
        prog.completed = true;
        this.state.xp += mission.xpReward;
        this.state.sparks += 20;
      }
      prog.buildingLevel = score === 3 && prog.targetReached ? 2 : 1;
      unlockBadge(this.state, mission.badgeId);

      // Check if all 5 Kinetic Cove buildings are upgraded
      const allDone = KINETIC_COVE_MISSIONS.every((m) => this.state.missions[m.id]?.completed);
      if (allDone) {
        unlockBadge(this.state, 'badge_island_architect');
      }
    }

    saveState(this.state);
    this.renderHeader();
    this.renderMainContent();
  }

          renderHeader()       {
    const headerEl = document.getElementById('hud-header');
    if (!headerEl) return;
    const lvl = getLevelInfo(this.state.xp);
    const completedCount = KINETIC_COVE_MISSIONS.filter(
      (m) => this.state.missions[m.id]?.completed
    ).length;

    headerEl.innerHTML = `
      <div class="hud-left">
        <div class="level-pill" title="${lvl.title}">
          <span class="level-badge">Lv.${lvl.level}</span>
          <div class="xp-bar-wrap">
            <div class="xp-label">${lvl.title} · ${this.state.xp} XP</div>
            <div class="xp-track"><div class="xp-fill" style="width:${lvl.progressPct}%"></div></div>
          </div>
        </div>
      </div>
      <div class="hud-right">
        <span class="stat-chip" title="Island Buildings Upgraded">🏝️ ${completedCount}/5</span>
        <span class="stat-chip" title="Island Sparks">⚡ ${this.state.sparks}</span>
        <button id="btn-sound-toggle" class="icon-btn" aria-label="Toggle Sound" title="Sound Effects">
          ${this.state.soundEnabled ? '🔊' : '🔇'}
        </button>
        <button id="btn-parent-gate" class="icon-btn" aria-label="Parent Area" title="Parent Dashboard">
          🔒
        </button>
      </div>
    `;

    document.getElementById('btn-sound-toggle')?.addEventListener('click', () => {
      this.state.soundEnabled = !this.state.soundEnabled;
      sound.enabled = this.state.soundEnabled;
      if (this.state.soundEnabled) sound.playTap();
      saveState(this.state);
      this.renderHeader();
    });

    document.getElementById('btn-parent-gate')?.addEventListener('click', () => {
      this.parentModalOpen = true;
      this.parentUnlocked = false;
      this.renderParentModal();
    });
  }

         renderShell()       {
    const app = document.getElementById('app');
    if (!app) return;

    app.innerHTML = `
      <header id="hud-header" class="hud-header"></header>

      <section class="pip-banner" aria-live="polite">
        <canvas id="pip-avatar-canvas" width="54" height="54" aria-hidden="true"></canvas>
        <div class="pip-bubble">
          <div class="pip-name-row">
            <strong>Pip · Lab Companion</strong>
            <button id="btn-pip-hint" class="pip-hint-btn">💡 Hint</button>
          </div>
          <p id="pip-speech-text">${this.pipMessage}</p>
        </div>
      </section>

      <main id="main-content" class="main-content"></main>

      <nav class="bottom-dock" aria-label="Game Sections">
        <button class="dock-btn ${this.activeTab === 'island' ? 'active' : ''}" data-tab="island">
          <span class="dock-icon">🏝️</span>
          <span class="dock-label">Island</span>
        </button>
        <button class="dock-btn ${this.activeTab === 'mission' ? 'active' : ''}" data-tab="mission">
          <span class="dock-icon">🔬</span>
          <span class="dock-label">Mission</span>
        </button>
        <button class="dock-btn ${this.activeTab === 'freelab' ? 'active' : ''}" data-tab="freelab">
          <span class="dock-icon">🧪</span>
          <span class="dock-label">Free Lab</span>
        </button>
        <button class="dock-btn ${this.activeTab === 'world' ? 'active' : ''}" data-tab="world">
          <span class="dock-icon">🗺️</span>
          <span class="dock-label">Islands</span>
        </button>
        <button class="dock-btn ${this.activeTab === 'badges' ? 'active' : ''}" data-tab="badges">
          <span class="dock-icon">🏅</span>
          <span class="dock-label">Badges</span>
        </button>
      </nav>

      <div id="parent-modal-root"></div>
    `;

    this.renderHeader();
    this.renderMainContent();

    document.getElementById('btn-pip-hint')?.addEventListener('click', () => {
      this.askPipHint();
    });

    document.querySelectorAll('.dock-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = (btn               ).dataset.tab         ;
        if (tab) {
          this.activeTab = tab;
          sound.playTap();
          this.renderShell();
        }
      });
    });
  }

          renderMainContent()       {
    const main = document.getElementById('main-content');
    if (!main) return;

    if (this.activeTab === 'island') {
      this.renderIslandTab(main);
    } else if (this.activeTab === 'mission') {
      this.renderMissionTab(main);
    } else if (this.activeTab === 'freelab') {
      this.renderFreeLabTab(main);
    } else if (this.activeTab === 'world') {
      this.renderWorldTab(main);
    } else if (this.activeTab === 'badges') {
      this.renderBadgesTab(main);
    }
  }

          renderIslandTab(container             )       {
    const completedCount = KINETIC_COVE_MISSIONS.filter(
      (m) => this.state.missions[m.id]?.completed
    ).length;

    container.innerHTML = `
      <div class="card island-map-card">
        <div class="island-title-bar">
          <div>
            <h2>🏝️ Island 1: Kinetic Cove</h2>
            <p class="subtitle">Tap any structure on the map to build & run experiments!</p>
          </div>
          <span class="tag-pill">${completedCount}/5 Built</span>
        </div>
        <div class="canvas-wrap map-canvas-wrap">
          <canvas id="island-map-canvas" width="420" height="310"></canvas>
        </div>
      </div>

      <div class="building-grid">
        ${KINETIC_COVE_MISSIONS.map((m) => {
          const prog = this.state.missions[m.id];
          const lvl = prog?.buildingLevel ?? 0;
          const statusLabel =
            lvl === 2 ? '★★★ Mastered' : lvl === 1 ? '★★☆ Built' : '☆☆☆ Needs Repair';
          return `
            <button class="building-card ${lvl > 0 ? 'upgraded' : ''}" data-mission="${m.id}">
              <div class="b-icon">${m.buildingIcon}</div>
              <div class="b-info">
                <div class="b-top">
                  <strong>${m.number}. ${m.buildingName}</strong>
                  <span class="b-stars">${statusLabel}</span>
                </div>
                <p class="b-topic">${m.title} · ${m.scienceTopic}</p>
                <p class="b-desc">${m.upgradeDescription[lvl]}</p>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;

    const mapCanvas = document.getElementById('island-map-canvas')                            ;
    if (mapCanvas) {
      mapCanvas.addEventListener('pointerdown', (e) => {
        const rect = mapCanvas.getBoundingClientRect();
        const scaleX = mapCanvas.width / rect.width;
        const scaleY = mapCanvas.height / rect.height;
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;
        for (const node of this.mapNodes) {
          const dist = Math.hypot(x - node.x, y - node.y);
          if (dist <= node.radius + 14) {
            this.selectMission(node.mission.id, true);
            break;
          }
        }
      });
    }

    container.querySelectorAll('.building-card').forEach((card) => {
      card.addEventListener('click', () => {
        const mId = (card               ).dataset.mission;
        if (mId) this.selectMission(mId, true);
      });
    });
  }

          renderMissionTab(container             )       {
    const mission = this.activeMission;
    const prog = this.state.missions[mission.id];
    const canTakeQuiz =
      prog.trials.length >= 2 && (prog.targetReached || prog.fairTestsCompleted >= 1);

    container.innerHTML = `
      <div class="mission-selector-strip">
        ${KINETIC_COVE_MISSIONS.map((m) => {
          const p = this.state.missions[m.id];
          return `
            <button class="mission-chip ${m.id === mission.id ? 'active' : ''} ${
            p?.completed ? 'done' : ''
          }" data-select-mission="${m.id}">
              ${m.buildingIcon} #${m.number} ${m.title} ${p?.completed ? '✓' : ''}
            </button>
          `;
        }).join('')}
      </div>

      <div class="card mission-header-card">
        <div class="mh-top">
          <span class="tag-pill">${mission.scienceTopic}</span>
          <span class="xp-tag">+${mission.xpReward} XP</span>
        </div>
        <h2>${mission.buildingIcon} ${mission.title}: ${mission.buildingName}</h2>
        <p class="mission-goal-banner">🎯 <strong>Goal:</strong> ${mission.target.goalDescription}</p>

        <div class="stage-stepper">
          <button class="step-tab ${this.missionStage === 'predict' ? 'active' : ''} ${
      prog.predictionId ? 'done' : ''
    }" data-stage="predict">
            1. Predict ${prog.predictionId ? '✓' : ''}
          </button>
          <button class="step-tab ${this.missionStage === 'experiment' ? 'active' : ''} ${
      canTakeQuiz ? 'done' : ''
    }" data-stage="experiment" ${!prog.predictionId ? 'disabled' : ''}>
            2. Fair Test (${prog.trials.length})
          </button>
          <button class="step-tab ${this.missionStage === 'quiz' ? 'active' : ''} ${
      prog.completed ? 'done' : ''
    }" data-stage="quiz" ${!canTakeQuiz && !prog.completed ? 'disabled' : ''}>
            3. Check (${prog.quizScore}/3)
          </button>
        </div>
      </div>

      <div id="mission-stage-body"></div>
    `;

    container.querySelectorAll('[data-select-mission]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = (btn               ).dataset.selectMission;
        if (id) this.selectMission(id, true);
      });
    });

    container.querySelectorAll('[data-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const st = (btn               ).dataset.stage                ;
        if (st) {
          this.missionStage = st;
          sound.playTap();
          this.renderMainContent();
        }
      });
    });

    const stageBody = document.getElementById('mission-stage-body');
    if (!stageBody) return;

    if (this.missionStage === 'predict') {
      this.renderPredictStage(stageBody, mission);
    } else if (this.missionStage === 'experiment') {
      this.renderExperimentStage(stageBody, mission, canTakeQuiz);
    } else {
      this.renderQuizStage(stageBody, mission);
    }
  }

          renderPredictStage(stageBody             , mission         )       {
    const prog = this.state.missions[mission.id];
    stageBody.innerHTML = `
      <div class="card predict-card">
        <h3>🔮 Step 1: Make Your Prediction</h3>
        <p class="predict-prompt">${mission.pipPredictionAsk}</p>
        <div class="prediction-options">
          ${mission.predictionOptions
            .map(
              (opt) => `
            <button class="prediction-btn ${prog.predictionId === opt.id ? 'selected' : ''}" data-pred="${
                opt.id
              }">
              <span class="pred-icon">${opt.icon}</span>
              <span class="pred-text">${opt.text}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    stageBody.querySelectorAll('[data-pred]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const predId = (btn               ).dataset.pred;
        if (!predId) return;
        prog.predictionId = predId;
        unlockBadge(this.state, 'badge_first_prediction');
        saveState(this.state);
        this.missionStage = 'experiment';
        this.setPip(
          'excited',
          'Prediction locked in! Now let’s test it in the lab—remember to change only ONE variable at a time!'
        );
        this.renderMainContent();
      });
    });
  }

          renderExperimentStage(
    stageBody             ,
    mission         ,
    canTakeQuiz         
  )       {
    const prog = this.state.missions[mission.id];

    stageBody.innerHTML = `
      <div class="card sim-card">
        <div class="canvas-wrap">
          <canvas id="experiment-canvas" width="420" height="210"></canvas>
        </div>

        <div class="launch-row">
          <button id="btn-run-trial" class="primary-launch-btn">
            🚀 LAUNCH TEST (Trial #${prog.trials.length + 1})
          </button>
          ${
            canTakeQuiz
              ? `<button id="btn-go-quiz" class="quiz-cta-btn">🎯 3-Question Check →</button>`
              : ''
          }
        </div>

        <div class="variables-panel">
          ${mission.variables
            .map((v) => {
              const isControlled = v.role === 'controlled';
              const isLocked = isControlled && !this.unlockedControlledKeys.has(v.key);
              const curVal = (this.simInputs                           )[v.key];
              return `
                <div class="var-group ${isControlled ? 'controlled-var' : 'independent-var'}">
                  <div class="var-header">
                    <div>
                      <span class="role-badge ${v.role}">
                        ${v.role === 'independent' ? '⚡ CHANGE ME (Independent)' : '🔒 KEEP SAME (Controlled)'}
                      </span>
                      <strong>${v.label}</strong>
                    </div>
                    ${
                      isControlled
                        ? `<button class="lock-toggle-btn" data-toggle-lock="${v.key}">
                            ${isLocked ? '🔒 Locked (Fair)' : '🔓 Unlocked!'}
                          </button>`
                        : ''
                    }
                  </div>
                  ${
                    isControlled && isLocked
                      ? `<p class="locked-note">${v.lockedReason}</p>`
                      : ''
                  }
                  <div class="var-options">
                    ${v.options
                      .map(
                        (opt) => `
                        <button class="var-opt-btn ${
                          String(curVal) === String(opt.value) ? 'selected' : ''
                        }" data-var-key="${v.key}" data-var-val="${opt.value}" ${
                          isLocked ? 'disabled' : ''
                        }>
                          ${opt.label}
                        </button>
                      `
                      )
                      .join('')}
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>

      <div class="card trials-card">
        <div class="trials-header">
          <h3>📊 Trial Data Log (${prog.trials.length} Runs)</h3>
          <span class="fair-counter">Fair Comparisons: ${prog.fairTestsCompleted}</span>
        </div>
        ${
          prog.trials.length === 0
            ? `<p class="empty-trials">No trials run yet. Tap <strong>🚀 LAUNCH TEST</strong> above to record Trial #1!</p>`
            : `<div class="table-scroll">
                <table class="trials-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>${mission.variables[0].label.replace(' (Change Me)', '')}</th>
                      <th>${mission.target.metricLabel}</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${prog.trials
                      .slice()
                      .reverse()
                      .slice(0, 6)
                      .map((t) => {
                        const indVal = (t.inputs                           )[
                          mission.variables[0].key
                        ];
                        const metricVal = t.result[mission.target.metricKey];
                        return `
                          <tr class="${t.result.hitTarget ? 'hit-row' : ''}">
                            <td>#${t.trialNumber}</td>
                            <td><strong>${indVal} ${mission.variables[0].unit}</strong></td>
                            <td><strong>${metricVal} ${mission.target.unit}</strong></td>
                            <td>${t.result.hitTarget ? '✅ TARGET HIT!' : 'Keep tuning'}</td>
                          </tr>
                        `;
                      })
                      .join('')}
                  </tbody>
                </table>
              </div>`
        }
      </div>
    `;

    document.getElementById('btn-run-trial')?.addEventListener('click', () => {
      this.runMissionTrial();
    });

    document.getElementById('btn-go-quiz')?.addEventListener('click', () => {
      this.missionStage = 'quiz';
      sound.playTap();
      this.setPip(
        'excited',
        'Time for your 3-Question Check! Use what you discovered in your Trial Data Log.'
      );
      this.renderMainContent();
    });

    stageBody.querySelectorAll('[data-toggle-lock]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = (btn               ).dataset.toggleLock;
        if (!key) return;
        if (this.unlockedControlledKeys.has(key)) {
          this.unlockedControlledKeys.delete(key);
          this.setPip('happy', 'Smart move! Locking controlled variables keeps your test fair.');
        } else {
          this.unlockedControlledKeys.add(key);
          this.setPip(
            'nudge',
            mission.pipFairTestNudge
          );
        }
        this.renderMainContent();
      });
    });

    stageBody.querySelectorAll('[data-var-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const el = btn               ;
        const key = el.dataset.varKey ;
        const rawVal = el.dataset.varVal ;
        const numVal = Number(rawVal);
        (this.simInputs                           )[key] = Number.isNaN(numVal)
          ? rawVal
          : numVal;
        this.lastResult = runSimulation(mission.simType, this.simInputs, mission.target);
        sound.playTap();
        this.renderMainContent();
      });
    });
  }

          renderQuizStage(stageBody             , mission         )       {
    const prog = this.state.missions[mission.id];

    stageBody.innerHTML = `
      <div class="card quiz-card">
        <h3>🎯 Step 3: Quick 3-Question Science Check</h3>
        <p class="subtitle">Answer all 3 questions to upgrade the <strong>${mission.buildingName}</strong> on your island!</p>

        ${mission.quiz
          .map((q, qIdx) => {
            const chosen = prog.quizAnswers[qIdx];
            return `
              <div class="quiz-item">
                <div class="q-badge">Question ${qIdx + 1} · ${q.category.toUpperCase()}</div>
                <p class="q-prompt"><strong>${q.prompt}</strong></p>
                <div class="q-options">
                  ${q.options
                    .map((optText, oIdx) => {
                      let cls = 'q-opt-btn';
                      if (chosen !== null) {
                        if (oIdx === q.correctIndex) cls += ' correct';
                        else if (oIdx === chosen) cls += ' wrong';
                      }
                      return `
                        <button class="${cls}" data-q-idx="${qIdx}" data-o-idx="${oIdx}">
                          ${optText}
                        </button>
                      `;
                    })
                    .join('')}
                </div>
                ${
                  chosen !== null
                    ? `<div class="q-feedback ${
                        chosen === q.correctIndex ? 'ok' : 'retry'
                      }">
                        ${chosen === q.correctIndex ? '✅ Correct!' : '💡 Science Note:'} ${
                        q.explanation
                      }
                      </div>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}

        ${
          prog.completed
            ? `
              <div class="mission-reward-banner">
                <h4>🎉 ${mission.buildingName} Upgraded to Level ${prog.buildingLevel}!</h4>
                <p>${mission.pipSuccessNote}</p>
                <div class="science-card-preview">
                  <strong>🃏 Collectible Card Unlocked: ${mission.cardTitle}</strong>
                  <p>${mission.cardFact}</p>
                </div>
                <button id="btn-return-island" class="primary-launch-btn">
                  🏝️ See Upgraded Island Map
                </button>
              </div>
            `
            : ''
        }
      </div>
    `;

    stageBody.querySelectorAll('[data-q-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const el = btn               ;
        const qIdx = Number(el.dataset.qIdx);
        const oIdx = Number(el.dataset.oIdx);
        this.submitQuizAnswer(qIdx, oIdx);
      });
    });

    document.getElementById('btn-return-island')?.addEventListener('click', () => {
      this.activeTab = 'island';
      sound.playSuccess();
      this.renderShell();
    });
  }

          renderFreeLabTab(container             )       {
    const daily = getDailyChallenge();
    const dailyDone = this.state.dailyCompletedDate === daily.dateKey;

    container.innerHTML = `
      <div class="card daily-challenge-card ${dailyDone ? 'daily-done' : ''}">
        <div class="dc-header">
          <strong>⚡ Daily Challenge: ${daily.title}</strong>
          <span class="xp-tag">${dailyDone ? '✅ Completed!' : `+${daily.xpBonus} XP`}</span>
        </div>
        <p>${daily.description}</p>
      </div>

      <div class="card sim-card">
        <h3>🧪 Kinetic Tinker Yard (Free Lab Sandbox)</h3>
        <div class="canvas-wrap">
          <canvas id="experiment-canvas" width="420" height="210"></canvas>
        </div>

        <div class="launch-row">
          <button id="btn-free-launch" class="primary-launch-btn">
            🚀 TEST CONTRAPTION
          </button>
          <button id="btn-save-contraption" class="secondary-btn">
            💾 Save Blueprint
          </button>
        </div>

        <div class="freelab-controls">
          <div class="var-group">
            <strong>🪐 Planet Gravity</strong>
            <div class="var-options">
              ${(['moon', 'mars', 'earth', 'jupiter']                   )
                .map(
                  (g) => `
                  <button class="var-opt-btn ${
                    this.freeInputs.gravity === g ? 'selected' : ''
                  }" data-free-key="gravity" data-free-val="${g}">
                    ${g.toUpperCase()}
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="var-group">
            <strong>📐 Ramp Height (${this.freeInputs.rampHeightM} m)</strong>
            <div class="var-options">
              ${[1, 2, 3, 4, 5]
                .map(
                  (h) => `
                  <button class="var-opt-btn ${
                    this.freeInputs.rampHeightM === h ? 'selected' : ''
                  }" data-free-key="rampHeightM" data-free-val="${h}">
                    ${h} m
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="var-group">
            <strong>⚖️ Rover Mass (${this.freeInputs.massKg} kg)</strong>
            <div class="var-options">
              ${[10, 20, 25, 30, 40, 55]
                .map(
                  (m) => `
                  <button class="var-opt-btn ${
                    this.freeInputs.massKg === m ? 'selected' : ''
                  }" data-free-key="massKg" data-free-val="${m}">
                    ${m} kg
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="var-group">
            <strong>🛤️ Track Surface</strong>
            <div class="var-options">
              ${(['ice', 'wood', 'gravel', 'rubber', 'boost']                 )
                .map(
                  (s) => `
                  <button class="var-opt-btn ${
                    this.freeInputs.surface === s ? 'selected' : ''
                  }" data-free-key="surface" data-free-val="${s}">
                    ${s.toUpperCase()}
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="var-group">
            <strong>🌀 Spring Booster (${this.freeInputs.springCompressM} m)</strong>
            <div class="var-options">
              ${[0, 1.0, 1.5, 2.0, 2.5]
                .map(
                  (sp) => `
                  <button class="var-opt-btn ${
                    this.freeInputs.springCompressM === sp ? 'selected' : ''
                  }" data-free-key="springCompressM" data-free-val="${sp}">
                    ${sp} m
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="var-group">
            <strong>📦 Target Bumper Crates (${this.freeInputs.crateCount})</strong>
            <div class="var-options">
              ${[0, 1, 2, 3]
                .map(
                  (c) => `
                  <button class="var-opt-btn ${
                    this.freeInputs.crateCount === c ? 'selected' : ''
                  }" data-free-key="crateCount" data-free-val="${c}">
                    ${c} Crates
                  </button>
                `
                )
                .join('')}
            </div>
          </div>
        </div>

        ${
          this.state.savedContraptions.length > 0
            ? `
              <div class="saved-blueprints">
                <h4>📐 Saved Blueprints</h4>
                <div class="var-options">
                  ${this.state.savedContraptions
                    .map(
                      (b, idx) => `
                      <button class="var-opt-btn" data-load-blueprint="${idx}">
                        🔧 ${b.name}
                      </button>
                    `
                    )
                    .join('')}
                </div>
              </div>
            `
            : ''
        }
      </div>
    `;

    document.getElementById('btn-free-launch')?.addEventListener('click', () => {
      this.runFreeLabTrial();
    });

    document.getElementById('btn-save-contraption')?.addEventListener('click', () => {
      const name = `${this.freeInputs.gravity.toUpperCase()} ${this.freeInputs.massKg}kg (${this.freeResult.distanceM}m)`;
      saveContraption(this.state, name, this.freeInputs);
      sound.playSuccess();
      this.setPip('excited', `Saved blueprint "${name}" to your Free Lab notebook!`);
      this.renderMainContent();
    });

    container.querySelectorAll('[data-free-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const el = btn               ;
        const key = el.dataset.freeKey ;
        const raw = el.dataset.freeVal ;
        const num = Number(raw);
        (this.freeInputs                           )[key] = Number.isNaN(num) ? raw : num;
        this.freeResult = runSimulation('freelab', this.freeInputs);
        sound.playTap();
        this.renderMainContent();
      });
    });

    container.querySelectorAll('[data-load-blueprint]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number((btn               ).dataset.loadBlueprint);
        const found = this.state.savedContraptions[idx];
        if (found) {
          this.freeInputs = { ...found.inputs };
          this.freeResult = runSimulation('freelab', this.freeInputs);
          sound.playTap();
          this.renderMainContent();
        }
      });
    });
  }

          renderWorldTab(container             )       {
    container.innerHTML = `
      <div class="card">
        <h2>🗺️ Science Archipelago (6 Islands)</h2>
        <p class="subtitle">Complete Kinetic Cove to chart new science islands across the sea!</p>
      </div>
      <div class="islands-list">
        ${ISLANDS.map(
          (isl) => `
          <div class="card island-overview-card ${isl.unlockedInV1 ? 'unlocked' : 'locked'}">
            <div class="io-top">
              <span class="io-icon">${isl.icon}</span>
              <div>
                <h3>Island ${isl.number}: ${isl.name}</h3>
                <span class="tag-pill">${isl.scienceDomain}</span>
              </div>
              <span class="status-badge">${
                isl.unlockedInV1 ? '🟢 Playable Now' : '🔒 Coming Soon'
              }</span>
            </div>
            <p>${isl.summary}</p>
            <div class="preview-buildings">
              ${isl.previewBuildings.map((b) => `<span class="mini-chip">🏗️ ${b}</span>`).join('')}
            </div>
            ${
              isl.unlockedInV1
                ? `<button class="primary-launch-btn" id="btn-enter-kinetic">⚓ Explore Kinetic Cove</button>`
                : ''
            }
          </div>
        `
        ).join('')}
      </div>
    `;

    document.getElementById('btn-enter-kinetic')?.addEventListener('click', () => {
      this.activeTab = 'island';
      sound.playTap();
      this.renderShell();
    });
  }

          renderBadgesTab(container             )       {
    container.innerHTML = `
      <div class="card">
        <h2>🏅 Badges & Science Cards (${this.state.unlockedBadges.length}/${BADGES.length})</h2>
        <p class="subtitle">Run fair tests, master island missions, and tinker in the Free Lab to collect them all!</p>
      </div>
      <div class="badges-grid">
        ${BADGES.map((b) => {
          const unlocked = this.state.unlockedBadges.includes(b.id);
          return `
            <div class="card badge-card ${unlocked ? 'unlocked' : 'locked'}">
              <div class="badge-icon">${unlocked ? b.icon : '🔒'}</div>
              <div class="badge-body">
                <h4>${b.title}</h4>
                <p class="badge-desc">${b.description}</p>
                ${
                  unlocked
                    ? `<div class="science-fact-box"><strong>🔬 Science Fact:</strong> ${b.scienceCardFact}</div>`
                    : `<div class="science-fact-locked">Unlock this badge to reveal its Science Fact Card!</div>`
                }
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

          renderParentModal()       {
    const root = document.getElementById('parent-modal-root');
    if (!root) return;
    if (!this.parentModalOpen) {
      root.innerHTML = '';
      return;
    }

    const stats = getParentSummary(this.state);

    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-header">
            <h3>🔒 Parent & Educator Area</h3>
            <button id="btn-close-parent" class="icon-btn">✕</button>
          </div>
          ${
            !this.parentUnlocked
              ? `
                <p>Kid-Safe Gate: Please solve this quick math check to open parent settings.</p>
                <p class="math-prompt"><strong>What is 6 × 7 + 5 ?</strong></p>
                <div class="parent-gate-row">
                  <input id="parent-math-input" type="number" inputmode="numeric" placeholder="Answer" class="gate-input" />
                  <button id="btn-verify-parent" class="primary-launch-btn">Unlock</button>
                </div>
              `
              : `
                <div class="parent-stats-grid">
                  <div class="p-stat"><strong>${stats.completedCount}/${stats.totalMissions}</strong><span>Missions Built</span></div>
                  <div class="p-stat"><strong>${stats.totalTrials}</strong><span>Experiments Run</span></div>
                  <div class="p-stat"><strong>${stats.fairTestAccuracyPct}%</strong><span>Fair-Test Rate</span></div>
                  <div class="p-stat"><strong>${stats.quizAveragePct}%</strong><span>3-Q Check Score</span></div>
                </div>
                <p class="privacy-note">🛡️ <strong>100% Kid-Safe & Offline:</strong> No ads, no external tracking, and no personal data ever leaves this device.</p>
                <div class="parent-actions">
                  <button id="btn-reset-save" class="danger-btn">🗑️ Reset Local Progress</button>
                </div>
              `
          }
        </div>
      </div>
    `;

    document.getElementById('btn-close-parent')?.addEventListener('click', () => {
      this.parentModalOpen = false;
      this.renderParentModal();
    });

    document.getElementById('btn-verify-parent')?.addEventListener('click', () => {
      const inp = document.getElementById('parent-math-input')                           ;
      if (inp && Number(inp.value) === 47) {
        this.parentUnlocked = true;
        this.renderParentModal();
      } else if (inp) {
        inp.value = '';
        inp.placeholder = 'Try again (47)';
      }
    });

    document.getElementById('btn-reset-save')?.addEventListener('click', () => {
      this.state = resetState();
      this.parentModalOpen = false;
      this.selectMission(KINETIC_COVE_MISSIONS[0].id, false);
      this.renderShell();
    });
  }

          startAnimationLoop()       {
    const tick = (nowMs        ) => {
      const timeSec = nowMs / 1000;

      if (this.animProgress < 1) {
        const elapsed = (nowMs - this.animStartMs) / 950;
        this.animProgress = Math.min(1, Math.max(0, elapsed));
      }

      const pipCanvas = document.getElementById('pip-avatar-canvas')                            ;
      if (pipCanvas) {
        drawPipAvatar(pipCanvas, this.pipMood, timeSec);
      }

      if (this.activeTab === 'island') {
        const mapCanvas = document.getElementById('island-map-canvas')                            ;
        if (mapCanvas) {
          const ctx = mapCanvas.getContext('2d');
          if (ctx) {
            this.mapNodes = drawIslandMap(
              ctx,
              mapCanvas.width,
              mapCanvas.height,
              this.state,
              timeSec,
              this.activeMissionId
            );
          }
        }
      } else if (
        (this.activeTab === 'mission' && this.missionStage === 'experiment') ||
        this.activeTab === 'freelab'
      ) {
        const expCanvas = document.getElementById('experiment-canvas')                            ;
        if (expCanvas) {
          const ctx = expCanvas.getContext('2d');
          if (ctx) {
            if (this.activeTab === 'freelab') {
              drawExperimentCanvas(
                ctx,
                expCanvas.width,
                expCanvas.height,
                'freelab',
                this.freeInputs,
                this.freeResult,
                this.animProgress,
                undefined,
                timeSec
              );
            } else {
              const mission = this.activeMission;
              drawExperimentCanvas(
                ctx,
                expCanvas.width,
                expCanvas.height,
                mission.simType,
                this.simInputs,
                this.lastResult,
                this.animProgress,
                mission.target,
                timeSec
              );
            }
          }
        }
      }

      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    const app = new PocketIslandsApp();
    app.init();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  });
}


//# sourceURL=app.ts