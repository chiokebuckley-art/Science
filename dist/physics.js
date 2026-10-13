             
                
                
                
            
            
          
              
                    

export const GRAVITY_MS2                                = {
  moon: 1.62,
  mars: 3.71,
  earth: 9.81,
  jupiter: 24.79,
};

export const SURFACE_MU                              = {
  ice: 0.16,
  wood: 0.27,
  gravel: 0.47,
  rubber: 0.82,
  boost: 0.12,
};

export const SURFACE_LABELS                              = {
  ice: 'Wet Ice (Low Friction)',
  wood: 'Polished Wood',
  gravel: 'Harbor Gravel',
  rubber: 'High-Grip Rubber',
  boost: 'Mag-Lev Boost Track',
};

export function round1(val        )         {
  return Math.round(val * 10) / 10;
}

export function getDefaultInputs()            {
  return {
    rampHeightM: 2,
    massKg: 20,
    surface: 'wood',
    canopyAreaM2: 0,
    springCompressM: 1.0,
    gravity: 'earth',
    crateCount: 1,
  };
}

export function checkTargetHit(result           , target                )          {
  if (!target) return false;
  const val = result[target.metricKey];
  return val >= target.min && val <= target.max;
}

export function runSimulation(
  simType         ,
  rawInputs                    ,
  target                
)            {
  const inputs            = {
    ...getDefaultInputs(),
    ...rawInputs,
  };

  const g = GRAVITY_MS2[inputs.gravity] ?? 9.81;
  const mu = SURFACE_MU[inputs.surface] ?? 0.27;

  let entrySpeedMs = 0;
  let peakSpeedMs = 0;
  let distanceM = 0;
  let pushDistanceM = 0;
  let stoppingDistanceM = 0;
  let landingSpeedMs = 0;
  let peakHeightM = 0;
  let kineticEnergyJ = 0;
  let thermalEnergyJ = 0;
  let safeLanding = true;
  let summaryText = '';

  if (simType === 'ramp') {
    const efficiency = 0.88;
    peakSpeedMs = round1(Math.sqrt(2 * g * inputs.rampHeightM * efficiency));
    entrySpeedMs = peakSpeedMs;
    // On the harbor rollout track, distance depends on ramp height and surface friction
    const baseMu = 0.22 * (mu / 0.27);
    distanceM = round1((inputs.rampHeightM * efficiency) / baseMu);
    stoppingDistanceM = distanceM;
    kineticEnergyJ = Math.round(0.5 * inputs.massKg * peakSpeedMs * peakSpeedMs);
    thermalEnergyJ = kineticEnergyJ;
    summaryText = `Rolled ${distanceM} m (peak speed ${peakSpeedMs} m/s)`;
  } else if (simType === 'collision') {
    const efficiency = 0.88;
    entrySpeedMs = round1(Math.sqrt(2 * g * inputs.rampHeightM * efficiency));
    peakSpeedMs = entrySpeedMs;
    const crateMassKg = 25;
    // Momentum transfer to crate + rover system on dock
    const combinedSpeed = (inputs.massKg / (inputs.massKg + crateMassKg * 0.65)) * entrySpeedMs;
    const dockDecel = 1.54 * (mu / 0.27);
    pushDistanceM = round1((combinedSpeed * combinedSpeed) / (2 * dockDecel));
    distanceM = pushDistanceM;
    kineticEnergyJ = Math.round(0.5 * inputs.massKg * entrySpeedMs * entrySpeedMs);
    thermalEnergyJ = kineticEnergyJ;
    summaryText = `Pushed the 25 kg crate ${pushDistanceM} m across the dock`;
  } else if (simType === 'friction') {
    entrySpeedMs = 8.0;
    peakSpeedMs = entrySpeedMs;
    stoppingDistanceM = round1((entrySpeedMs * entrySpeedMs) / (2 * mu * g));
    distanceM = stoppingDistanceM;
    kineticEnergyJ = Math.round(0.5 * inputs.massKg * entrySpeedMs * entrySpeedMs);
    thermalEnergyJ = kineticEnergyJ;
    summaryText = `Braked to a stop in ${stoppingDistanceM} m on ${inputs.surface}`;
  } else if (simType === 'parachute') {
    const dropHeightM = 40;
    const airDensity = 1.225;
    const dragCoeff = 1.15;
    const effectiveArea = 1.05 + inputs.canopyAreaM2 * 0.92;
    const rawVt = Math.sqrt((2 * inputs.massKg * g) / (airDensity * dragCoeff * effectiveArea));
    landingSpeedMs = round1(rawVt);
    peakSpeedMs = landingSpeedMs;
    distanceM = dropHeightM;
    safeLanding = landingSpeedMs <= 4.2;
    kineticEnergyJ = Math.round(0.5 * inputs.massKg * landingSpeedMs * landingSpeedMs);
    thermalEnergyJ = Math.round(inputs.massKg * g * dropHeightM - kineticEnergyJ);
    summaryText = safeLanding
      ? `Soft landing at ${landingSpeedMs} m/s! Battery intact.`
      : `Hard impact at ${landingSpeedMs} m/s! Too fast (> 4.2 m/s).`;
  } else if (simType === 'spring') {
    const springK = 1800; // N/m
    const elasticEnergyJ = 0.5 * springK * inputs.springCompressM * inputs.springCompressM;
    const trackLossFactor = 0.90;
    peakHeightM = round1((elasticEnergyJ * trackLossFactor) / (inputs.massKg * g));
    peakSpeedMs = round1(Math.sqrt((2 * elasticEnergyJ * trackLossFactor) / inputs.massKg));
    entrySpeedMs = peakSpeedMs;
    distanceM = peakHeightM;
    kineticEnergyJ = Math.round(elasticEnergyJ);
    thermalEnergyJ = Math.round(elasticEnergyJ * (1 - trackLossFactor));
    summaryText = `Spring launched pod to ${peakHeightM} m altitude (launch ${peakSpeedMs} m/s)`;
  } else {
    // Free Lab sandbox: combines ramp + spring boost + gravity + surface + parachute + crates
    const springK = 1400;
    const gravPE = inputs.massKg * g * inputs.rampHeightM * 0.88;
    const springPE = 0.5 * springK * inputs.springCompressM * inputs.springCompressM;
    const boostFactor = inputs.surface === 'boost' ? 1.35 : 1.0;
    const totalEnergyJ = (gravPE + springPE) * boostFactor;
    peakSpeedMs = round1(Math.sqrt(Math.max(0.5, (2 * totalEnergyJ) / inputs.massKg)));
    entrySpeedMs = peakSpeedMs;

    const dragFactor = 1 + inputs.canopyAreaM2 * 0.08;
    const crateResistance = 1 + inputs.crateCount * (12 / Math.max(10, inputs.massKg));
    const effectiveDecel = Math.max(0.5, mu * g * dragFactor * crateResistance);

    distanceM = round1((peakSpeedMs * peakSpeedMs) / (2 * effectiveDecel));
    stoppingDistanceM = distanceM;
    pushDistanceM =
      inputs.crateCount > 0 ? round1(distanceM * (inputs.massKg / (inputs.massKg + inputs.crateCount * 15))) : 0;
    peakHeightM = round1((peakSpeedMs * peakSpeedMs) / (2 * g));
    landingSpeedMs = round1(peakSpeedMs / dragFactor);
    kineticEnergyJ = Math.round(totalEnergyJ);
    thermalEnergyJ = Math.round(totalEnergyJ);
    safeLanding = landingSpeedMs <= 5.0;
    summaryText = `Free Lab: ${distanceM} m roll | Peak ${peakSpeedMs} m/s | ${kineticEnergyJ} J energy`;
  }

  const result            = {
    simType,
    inputs,
    entrySpeedMs,
    peakSpeedMs,
    distanceM,
    pushDistanceM,
    stoppingDistanceM,
    landingSpeedMs,
    peakHeightM,
    thermalEnergyJ,
    kineticEnergyJ,
    safeLanding,
    hitTarget: false,
    summaryText,
  };

  result.hitTarget = checkTargetHit(result, target);
  return result;
}

/**
 * Compares two experiment configurations to verify if the player ran a Fair Test
 * (exactly ONE variable changed between the previous trial and the current trial).
 */
export function evaluateFairTest(
  prevInputs                  ,
  nextInputs           ,
  relevantKeys                     
)                {
  if (!prevInputs) {
    return {
      isFair: true,
      changedKeys: [],
      message: 'Baseline trial recorded! Now change just ONE variable to compare.',
    };
  }

  const changedKeys           = [];
  for (const key of relevantKeys) {
    if (prevInputs[key] !== nextInputs[key]) {
      changedKeys.push(key);
    }
  }

  if (changedKeys.length === 0) {
    return {
      isFair: true,
      changedKeys: [],
      message: 'Exact repeat trial! Repeating a test proves your measurement is reliable.',
    };
  }

  if (changedKeys.length === 1) {
    return {
      isFair: true,
      changedKeys,
      message: 'Fair Test! You changed only ONE variable, so we know for sure what caused the new result.',
    };
  }

  return {
    isFair: false,
    changedKeys,
    message: `Whoa! You changed ${changedKeys.length} variables at once. In a Fair Test, change only ONE variable at a time!`,
  };
}


//# sourceURL=physics.ts