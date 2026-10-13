import { KINETIC_COVE_MISSIONS } from './content.js';
             
          
                
          
            
            
            
          
                    

                             
                   
            
            
                 
 

function roundRectPath(
  ctx                          ,
  x        ,
  y        ,
  w        ,
  h        ,
  r        
)       {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function drawIslandMap(
  ctx                          ,
  w        ,
  h        ,
  state           ,
  timeSec        ,
  selectedMissionId               
)               {
  ctx.save();

  // 1. Sunlit tropical ocean gradient
  const seaGrad = ctx.createLinearGradient(0, 0, 0, h);
  seaGrad.addColorStop(0, '#0284c7');
  seaGrad.addColorStop(0.55, '#0ea5e9');
  seaGrad.addColorStop(1, '#0369a1');
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, 0, w, h);

  // Animated water wave ripples
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    const wy = ((i * 42 + timeSec * 12) % (h + 20)) - 10;
    const wx = ((i * 73) % (w - 60)) + 20;
    ctx.beginPath();
    ctx.arc(wx, wy, 14, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }

  // 2. Outer shallow turquoise lagoon & sandy beach
  const cx = w * 0.5;
  const cy = h * 0.52;
  const rx = Math.min(w * 0.44, 210);
  const ry = Math.min(h * 0.39, 195);

  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 6, rx * 1.08, ry * 1.08, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sandy shore
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, -0.04, 0, Math.PI * 2);
  ctx.fill();

  // Lush green main island body
  const landGrad = ctx.createLinearGradient(cx, cy - ry, cx, cy + ry);
  landGrad.addColorStop(0, '#16a34a');
  landGrad.addColorStop(0.6, '#22c55e');
  landGrad.addColorStop(1, '#15803d');
  ctx.fillStyle = landGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy - 8, rx * 0.9, ry * 0.88, -0.04, 0, Math.PI * 2);
  ctx.fill();

  // Upper volcanic/cliff terrace (top half of island)
  ctx.fillStyle = '#166534';
  ctx.beginPath();
  ctx.ellipse(cx + 12, cy - ry * 0.42, rx * 0.62, ry * 0.42, 0.08, 0, Math.PI * 2);
  ctx.fill();

  // Rocky summit plateau
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.ellipse(cx + rx * 0.25, cy - ry * 0.56, rx * 0.32, ry * 0.22, -0.05, 0, Math.PI * 2);
  ctx.fill();

  // Harbor Pier wooden deck extending right-bottom
  ctx.fillStyle = '#b45309';
  roundRectPath(ctx, cx + rx * 0.32, cy - 6, rx * 0.62, 26, 6);
  ctx.fill();
  ctx.fillStyle = '#92400e';
  roundRectPath(ctx, cx - rx * 0.05, cy + ry * 0.36, rx * 0.52, 22, 6);
  ctx.fill();

  // 3. Connecting SimCity roads/tracks between the 5 mission nodes
  const nodes               = KINETIC_COVE_MISSIONS.map((mission) => ({
    mission,
    x: Math.round(w * mission.mapX),
    y: Math.round(h * mission.mapY),
    radius: 34,
  }));

  ctx.save();
  ctx.strokeStyle = 'rgba(254, 243, 199, 0.78)';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  nodes.forEach((n, idx) => {
    if (idx === 0) ctx.moveTo(n.x, n.y);
    else ctx.lineTo(n.x, n.y);
  });
  ctx.stroke();
  ctx.restore();

  // 4. Dynamic SimCity Island Upgrades based on mission progress!
  const m1Level = state.missions['m1_ramp_rescue']?.buildingLevel ?? 0;
  const m2Level = state.missions['m2_heavy_haulers']?.buildingLevel ?? 0;
  const m3Level = state.missions['m3_brakes_on_bay']?.buildingLevel ?? 0;
  const m4Level = state.missions['m4_sky_drop']?.buildingLevel ?? 0;
  const m5Level = state.missions['m5_spring_shot']?.buildingLevel ?? 0;

  // Lighthouse on the West Point (lights up when Mission 1 is completed!)
  const lhX = w * 0.12;
  const lhY = h * 0.56;
  ctx.fillStyle = '#f8fafc';
  roundRectPath(ctx, lhX - 8, lhY - 26, 16, 28, 3);
  ctx.fill();
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(lhX - 8, lhY - 18, 16, 7);
  if (m1Level > 0) {
    // Rotating golden lighthouse beam!
    ctx.save();
    ctx.translate(lhX, lhY - 26);
    const beamAngle = Math.sin(timeSec * 2) * 0.45;
    ctx.rotate(beamAngle);
    const beamGrad = ctx.createLinearGradient(0, 0, 75, 0);
    beamGrad.addColorStop(0, 'rgba(253, 224, 71, 0.75)');
    beamGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(75, -18);
    ctx.lineTo(75, 18);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Harbor Cargo Ship (appears when Mission 2 or 3 is completed!)
  if (m2Level > 0 || m3Level > 0) {
    const boatX = w * 0.78 + Math.sin(timeSec * 1.4) * 10;
    const boatY = h * 0.79;
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(boatX - 24, boatY);
    ctx.lineTo(boatX + 24, boatY);
    ctx.lineTo(boatX + 16, boatY + 12);
    ctx.lineTo(boatX - 16, boatY + 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(boatX - 10, boatY - 10, 20, 10);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(boatX - 6, boatY - 16, 8, 6);
  }

  // Hovering Weather Blimp (appears when Mission 4 is completed!)
  if (m4Level > 0) {
    const blimpX = w * 0.28 + Math.sin(timeSec * 1.1) * 14;
    const blimpY = h * 0.13 + Math.cos(timeSec * 1.7) * 4;
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.ellipse(blimpX, blimpY, 28, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(blimpX - 18, blimpY - 3, 36, 5);
  }

  // Summit Observatory & Fireworks (appears when Mission 5 is completed!)
  if (m5Level > 0) {
    const obsX = w * 0.75;
    const obsY = h * 0.14;
    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.arc(obsX, obsY, 16, Math.PI, 0);
    ctx.fill();
    // Celebratory sparkles
    for (let s = 0; s < 5; s++) {
      const ang = timeSec * 2 + (s * Math.PI * 2) / 5;
      const sx = obsX + Math.cos(ang) * 26;
      const sy = obsY - 10 + Math.sin(ang) * 14;
      ctx.fillStyle = s % 2 === 0 ? '#fde047' : '#f472b6';
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Moving rover dot along connected roads for completed buildings
  if (m1Level > 0) {
    const segT = (timeSec * 0.45) % 1;
    const n0 = nodes[0];
    const n1 = nodes[1];
    const rxPos = n0.x + (n1.x - n0.x) * segT;
    const ryPos = n0.y + (n1.y - n0.y) * segT;
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(rxPos, ryPos, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. Draw each Building Node with tactile badge, level stars, and label
  const firstIncomplete = KINETIC_COVE_MISSIONS.find(
    (m) => !state.missions[m.id]?.completed
  )?.id;

  for (const node of nodes) {
    const { mission, x, y, radius } = node;
    const prog = state.missions[mission.id];
    const level = prog?.buildingLevel ?? 0;
    const isSelected = selectedMissionId === mission.id;
    const isNextRecommended = firstIncomplete === mission.id;

    // Pulsing outer ring for recommended or selected building
    if (isNextRecommended || isSelected) {
      const pulse = 1 + Math.sin(timeSec * 4.5) * 0.12;
      ctx.strokeStyle = isSelected ? '#fde047' : 'rgba(253, 224, 71, 0.85)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x, y, radius * pulse + 5, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Drop shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
    ctx.beginPath();
    ctx.arc(x, y + 4, radius, 0, Math.PI * 2);
    ctx.fill();

    // Circle base color by upgrade state
    ctx.fillStyle =
      level === 2 ? '#10b981' : level === 1 ? '#0ea5e9' : '#1e293b';
    ctx.strokeStyle = level > 0 ? '#fef08a' : '#94a3b8';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Building Emoji Icon
    ctx.font = '24px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(mission.buildingIcon, x, y - 3);

    // Stars indicator at bottom of node
    const stars = level === 2 ? '★★★' : level === 1 ? '★★☆' : '☆☆☆';
    ctx.font = 'bold 10px system-ui, sans-serif';
    ctx.fillStyle = level > 0 ? '#fef08a' : '#cbd5e1';
    ctx.fillText(stars, x, y + 18);

    // Label pill beneath node
    const labelText = `${mission.number}. ${mission.title}`;
    ctx.font = 'bold 11px system-ui, sans-serif';
    const textW = ctx.measureText(labelText).width + 16;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    roundRectPath(ctx, x - textW / 2, y + radius + 5, textW, 20, 10);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(labelText, x, y + radius + 15);
  }

  ctx.restore();
  return nodes;
}

export function drawExperimentCanvas(
  ctx                          ,
  w        ,
  h        ,
  simType         ,
  inputs           ,
  result           ,
  animProgress        , // 0..1
  target                           ,
  timeSec        
)       {
  ctx.save();

  // Sky background (tinted by gravity planet in Free Lab!)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  if (inputs.gravity === 'moon') {
    skyGrad.addColorStop(0, '#0f172a');
    skyGrad.addColorStop(1, '#334155');
  } else if (inputs.gravity === 'mars') {
    skyGrad.addColorStop(0, '#7c2d12');
    skyGrad.addColorStop(1, '#fdba74');
  } else if (inputs.gravity === 'jupiter') {
    skyGrad.addColorStop(0, '#581c87');
    skyGrad.addColorStop(1, '#c084fc');
  } else {
    skyGrad.addColorStop(0, '#38bdf8');
    skyGrad.addColorStop(1, '#e0f2fe');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  const groundY = Math.round(h * 0.76);

  // Ground / Harbor pier
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, groundY, w, h - groundY);

  // Surface track strip color
  const surfaceColors                         = {
    ice: '#bae6fd',
    wood: '#d97706',
    gravel: '#78716c',
    rubber: '#1e293b',
    boost: '#a855f7',
  };
  ctx.fillStyle = surfaceColors[inputs.surface] || '#d97706';
  ctx.fillRect(0, groundY - 8, w, 10);

  const easeOut = 1 - Math.pow(1 - Math.min(1, animProgress), 2.2);

  if (simType === 'parachute') {
    // Vertical cliff & blimp drop visualization
    const cliffW = w * 0.22;
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, h * 0.18, cliffW, groundY - h * 0.18);

    const dropX = w * 0.56;
    const startY = h * 0.18;
    const endY = groundY - 22;
    const curY = startY + (endY - startY) * Math.min(1, animProgress);

    // Blimp at top
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.ellipse(dropX, startY - 12, 36, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Parachute canopy if area > 0
    if (inputs.canopyAreaM2 > 0) {
      const canopyR = 14 + inputs.canopyAreaM2 * 1.9;
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dropX - canopyR * 0.8, curY - 22);
      ctx.lineTo(dropX - 8, curY);
      ctx.moveTo(dropX + canopyR * 0.8, curY - 22);
      ctx.lineTo(dropX + 8, curY);
      ctx.stroke();

      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.arc(dropX, curY - 20, canopyR, Math.PI, 0);
      ctx.fill();
    }

    // Battery crate
    ctx.fillStyle = result.safeLanding ? '#facc15' : '#ef4444';
    roundRectPath(ctx, dropX - 14, curY - 6, 28, 24, 4);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${inputs.massKg}kg`, dropX, curY + 8);

    // Speed gauge on right
    ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    roundRectPath(ctx, w - 135, 14, 122, 54, 10);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Speed: ${result.landingSpeedMs} m/s`, w - 125, 34);
    ctx.fillStyle = result.safeLanding ? '#4ade80' : '#f87171';
    ctx.fillText(result.safeLanding ? 'SAFE (≤ 4.2 m/s)' : 'TOO FAST!', w - 125, 54);
  } else if (simType === 'spring') {
    // Spring Launcher up inclined cliff track
    const startX = w * 0.14;
    const startY = groundY - 12;
    const endX = w * 0.86;
    const endY = h * 0.18;

    // Cliff incline support
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.moveTo(startX, groundY);
    ctx.lineTo(endX, endY);
    ctx.lineTo(endX, groundY);
    ctx.closePath();
    ctx.fill();

    // Target altitude zone (15-18m out of 28m scale)
    if (target) {
      const tMin = Math.min(1, target.min / 28);
      const tMax = Math.min(1, target.max / 28);
      const tx1 = startX + (endX - startX) * tMin;
      const ty1 = startY + (endY - startY) * tMin;
      const tx2 = startX + (endX - startX) * tMax;
      const ty2 = startY + (endY - startY) * tMax;
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(tx1, ty1);
      ctx.lineTo(tx2, ty2);
      ctx.stroke();
    }

    // Coil spring at base
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3;
    const coils = 6;
    const squeeze = animProgress < 0.1 ? 10 : 24;
    ctx.beginPath();
    for (let c = 0; c <= coils; c++) {
      const sx = startX - 24 + (c / coils) * squeeze;
      const sy = startY - (c % 2 === 0 ? 6 : -6);
      if (c === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // Pod position along cliff incline
    const normH = Math.min(1, (result.peakHeightM / 28) * easeOut);
    const podX = startX + (endX - startX) * normH;
    const podY = startY + (endY - startY) * normH;

    ctx.fillStyle = '#38bdf8';
    roundRectPath(ctx, podX - 16, podY - 18, 32, 18, 6);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${result.peakHeightM}m`, podX, podY - 6);
  } else {
    // Horizontal track simulations: ramp, collision, friction, freelab
    const trackStartX = w * 0.22;
    const trackEndX = w * 0.92;
    const maxMeters = 22;
    const pxPerMeter = (trackEndX - trackStartX) / maxMeters;

    // Draw Ramp on the left
    const rampTopY = groundY - 8 - inputs.rampHeightM * 22;
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.moveTo(w * 0.05, groundY - 8);
    ctx.lineTo(w * 0.05, rampTopY);
    ctx.lineTo(trackStartX, groundY - 8);
    ctx.closePath();
    ctx.fill();

    // Draw Target Zone highlight on the track
    if (target) {
      const tx = trackStartX + target.min * pxPerMeter;
      const tw = (target.max - target.min) * pxPerMeter;
      ctx.fillStyle = 'rgba(34, 197, 94, 0.35)';
      ctx.fillRect(tx, groundY - 34, tw, 30);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2;
      ctx.strokeRect(tx, groundY - 34, tw, 30);
      ctx.fillStyle = '#15803d';
      ctx.font = 'bold 10px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TARGET', tx + tw / 2, groundY - 38);
    }

    // Meter ruler ticks
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    for (let m = 0; m <= 20; m += 4) {
      const mx = trackStartX + m * pxPerMeter;
      ctx.fillRect(mx, groundY + 2, 1.5, 6);
      ctx.fillText(`${m}m`, mx, groundY + 18);
    }

    // Rover position
    const travelM =
      simType === 'collision'
        ? result.pushDistanceM
        : simType === 'friction'
        ? result.stoppingDistanceM
        : result.distanceM;
    const currentM = Math.min(maxMeters, travelM * easeOut);
    const roverX = trackStartX + currentM * pxPerMeter;
    const roverY = groundY - 22;

    // Rover body
    ctx.fillStyle = '#facc15';
    roundRectPath(ctx, roverX - 20, roverY - 12, 36, 18, 5);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 10px system-ui, sans-serif';
    ctx.fillText(`${inputs.massKg}kg`, roverX - 2, roverY);

    // Wheels
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(roverX - 11, groundY - 8, 5.5, 0, Math.PI * 2);
    ctx.arc(roverX + 9, groundY - 8, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // If collision or freelab with crates, draw the pushed cargo crate ahead of the rover!
    if (simType === 'collision' || (simType === 'freelab' && inputs.crateCount > 0)) {
      const crateX = roverX + 22;
      ctx.fillStyle = '#f97316';
      roundRectPath(ctx, crateX, roverY - 14, 22, 20, 3);
      ctx.fill();
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(crateX, roverY - 14, 22, 20);
    }
  }

  // Top-left Live Telemetry Pill
  ctx.fillStyle = 'rgba(15, 23, 42, 0.84)';
  roundRectPath(ctx, 10, 10, Math.min(w - 20, 255), 32, 8);
  ctx.fill();
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(result.summaryText, 18, 30);

  // Target hit confetti sparkles
  if (result.hitTarget && animProgress >= 0.95) {
    for (let i = 0; i < 10; i++) {
      const cx = (w * 0.25) + ((i * 37 + timeSec * 50) % (w * 0.6));
      const cy = 25 + ((i * 19 + timeSec * 40) % (h * 0.45));
      ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#4ade80';
      ctx.fillRect(cx, cy, 5, 5);
    }
  }

  ctx.restore();
}

export function drawPipAvatar(
  canvas                   ,
  mood         ,
  timeSec        
)       {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const bob = Math.sin(timeSec * 4) * 2.5;
  const cx = w / 2;
  const cy = h / 2 + bob;

  // Antenna
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 16);
  ctx.lineTo(cx, cy - 25);
  ctx.stroke();

  ctx.fillStyle = mood === 'nudge' ? '#f59e0b' : '#fde047';
  ctx.beginPath();
  ctx.arc(cx, cy - 26, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Bot Head / Body
  ctx.fillStyle = '#0ea5e9';
  ctx.strokeStyle = '#e0f2fe';
  ctx.lineWidth = 2.5;
  roundRectPath(ctx, cx - 18, cy - 16, 36, 30, 12);
  ctx.fill();
  ctx.stroke();

  // Visor screen
  ctx.fillStyle = '#0f172a';
  roundRectPath(ctx, cx - 13, cy - 10, 26, 16, 6);
  ctx.fill();

  // Expressive glowing eyes
  ctx.fillStyle = mood === 'nudge' ? '#fbbf24' : '#4ade80';
  if (mood === 'excited' || mood === 'proud') {
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★ ★', cx, cy + 2);
  } else {
    ctx.beginPath();
    ctx.arc(cx - 6, cy - 2, 3.2, 0, Math.PI * 2);
    ctx.arc(cx + 6, cy - 2, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
}


//# sourceURL=renderer.ts