                                                                         

export const ISLANDS           = [
  {
    id: 'kinetic-cove',
    number: 1,
    name: 'Kinetic Cove',
    subtitle: 'Forces & Motion Harbor',
    scienceDomain: 'Forces, Energy & Motion',
    icon: '⚓',
    themeColor: '#0ea5e9',
    accentColor: '#f59e0b',
    unlockedInV1: true,
    summary:
      'Turn a sleepy shipwreck cove into a bustling automated harbor powered by gravity ramps, momentum cranes, high-grip brakes, sky-drop parachutes, and coil launchers!',
    previewBuildings: [
      'Harbor Launch Ramp',
      'Dockside Bumper Crane',
      'Safe-Stop Cargo Pier',
      'Sky-Blimp Drop Tower',
      'Summit Spring Monorail',
    ],
  },
  {
    id: 'alchemy-atoll',
    number: 2,
    name: 'Alchemy Atoll',
    subtitle: 'Matter & Phase Lagoon',
    scienceDomain: 'States of Matter & Chemistry',
    icon: '⚗️',
    themeColor: '#8b5cf6',
    accentColor: '#ec4899',
    unlockedInV1: false,
    summary:
      'Harness volcanic vents and crystal pools to melt volcanic glass, desalinate seawater, float deep-sea submersibles, and balance conservation of mass.',
    previewBuildings: [
      'Magma Glassworks',
      'Solar Desalting Domes',
      'Buoyancy Submarine Dock',
      'Crystal Alloy Foundry',
    ],
  },
  {
    id: 'prism-peak',
    number: 3,
    name: 'Prism Peak',
    subtitle: 'Light & Sound Mountain',
    scienceDomain: 'Waves, Optics & Acoustics',
    icon: '🌈',
    themeColor: '#10b981',
    accentColor: '#f43f5e',
    unlockedInV1: false,
    summary:
      'Bounce sunbeams through foggy canyons with giant mirrors, bend rainbow lasers through crystal lenses, and tune wind-harps with pitch and amplitude.',
    previewBuildings: [
      'Sunbeam Mirror Array',
      'Refraction Lighthouse',
      'Echo Canyon Amphitheater',
      'Laser Signal Observatory',
    ],
  },
  {
    id: 'biodome-bay',
    number: 4,
    name: 'Bio-Dome Bay',
    subtitle: 'Living Ecosystems Sanctuary',
    scienceDomain: 'Life Science & Food Webs',
    icon: '🌿',
    themeColor: '#22c55e',
    accentColor: '#eab308',
    unlockedInV1: false,
    summary:
      'Balance coral reefs, pollinator greenhouses, and decomposer composters by testing light, water, and nutrient variables.',
    previewBuildings: ['Kelp Forest Nursery', 'Sunlit Greenhouse Dome', 'Reef Food-Web Station'],
  },
  {
    id: 'terra-crater',
    number: 5,
    name: 'Terra Crater',
    subtitle: 'Earth & Space Outpost',
    scienceDomain: 'Geology, Weather & Orbits',
    icon: '🪐',
    themeColor: '#f97316',
    accentColor: '#38bdf8',
    unlockedInV1: false,
    summary:
      'Track storm fronts, test erosion seawalls, and launch weather satellites into stable planetary orbits.',
    previewBuildings: ['Seismic Ridge Lab', 'Cloud-Catcher Weather Spire', 'Orbital Launch Pad'],
  },
  {
    id: 'volt-reef',
    number: 6,
    name: 'Volt Reef',
    subtitle: 'Electricity & Magnetism Bay',
    scienceDomain: 'Circuits, Magnets & Clean Power',
    icon: '⚡',
    themeColor: '#eab308',
    accentColor: '#06b6d4',
    unlockedInV1: false,
    summary:
      'Wire series and parallel island grids, spin tidal electromagnets, and store solar power for the night festival.',
    previewBuildings: ['Tidal Turbine Dam', 'Parallel Circuit Plaza', 'Electromagnet Scrap Crane'],
  },
];

export const KINETIC_COVE_MISSIONS            = [
  {
    id: 'm1_ramp_rescue',
    islandId: 'kinetic-cove',
    number: 1,
    title: 'Ramp Rescue',
    buildingName: 'Harbor Launch Ramp',
    buildingIcon: '🛞',
    scienceTopic: 'Gravity & Gravitational Potential Energy',
    ngssTag: '4-PS3-1 / MS-PS3-1',
    simType: 'ramp',
    mapX: 0.24,
    mapY: 0.64,
    shortHook: 'Launch the supply rover so it stops right inside the Lighthouse Bay (11–13.5 m)!',
    pipIntro:
      'Beep-boop! The Lighthouse crew needs fresh batteries! Our gravity ramp has no motor—only height gives the rover its starting energy.',
    pipPredictionAsk:
      'Before we launch: if we raise the ramp higher while keeping the rover mass and wood track the same, what will happen to how far the rover rolls?',
    pipFairTestNudge:
      'Hold on, Explorer! If we change both Ramp Height AND Rover Mass at the same time, we will not know which variable made the distance change. Keep Mass locked for a Fair Test!',
    pipSuccessNote:
      'Bzzzt-hooray! Higher ramps store more Gravitational Potential Energy, which turns into faster motion (Kinetic Energy) at the bottom!',
    predictionOptions: [
      { id: 'farther', text: 'A higher ramp will make the rover roll farther', icon: '📈' },
      { id: 'shorter', text: 'A higher ramp will make the rover stop sooner', icon: '📉' },
      { id: 'same', text: 'Height will not change how far it rolls', icon: '➖' },
    ],
    variables: [
      {
        key: 'rampHeightM',
        label: 'Ramp Height (Change Me)',
        unit: 'm',
        role: 'independent',
        defaultValue: 1,
        options: [
          { value: 1, label: '1 m (Low)' },
          { value: 2, label: '2 m (Medium)' },
          { value: 3, label: '3 m (High)' },
          { value: 4, label: '4 m (Super High)' },
        ],
      },
      {
        key: 'massKg',
        label: 'Rover Mass',
        unit: 'kg',
        role: 'controlled',
        defaultValue: 20,
        lockedReason: 'Keep mass at 20 kg so we test ONLY Ramp Height!',
        options: [
          { value: 10, label: '10 kg' },
          { value: 20, label: '20 kg' },
          { value: 40, label: '40 kg' },
        ],
      },
      {
        key: 'surface',
        label: 'Track Surface',
        unit: '',
        role: 'controlled',
        defaultValue: 'wood',
        lockedReason: 'Keep track set to Polished Wood so friction stays constant!',
        options: [
          { value: 'ice', label: 'Ice' },
          { value: 'wood', label: 'Wood' },
          { value: 'gravel', label: 'Gravel' },
        ],
      },
    ],
    target: {
      metricKey: 'distanceM',
      metricLabel: 'Roll Distance',
      unit: 'm',
      min: 11.0,
      max: 13.5,
      goalDescription: 'Stop inside Lighthouse Bay: 11.0 m – 13.5 m',
    },
    quiz: [
      {
        id: 'm1_q1',
        category: 'observation',
        prompt: 'In your trials, what happened each time you raised the Ramp Height by 1 meter?',
        options: [
          'The rover reached a higher bottom speed and rolled about 4 meters farther.',
          'The rover slowed down and stopped in half the distance.',
          'The rover rolled the exact same distance every time.',
        ],
        correctIndex: 0,
        explanation:
          'Each meter of height added stored gravitational potential energy, giving the rover more speed at the bottom and adding 4.0 m of rollout distance.',
      },
      {
        id: 'm1_q2',
        category: 'fair-test',
        prompt: 'Why did Pip lock the Rover Mass and Track Surface while we tested Ramp Height?',
        options: [
          'Because heavy rovers break the wood planks.',
          'So we could be 100% sure that Ramp Height alone caused the change in roll distance.',
          'To make the experiment take longer.',
        ],
        correctIndex: 1,
        explanation:
          'In a Fair Test, you change only ONE independent variable (Ramp Height) and keep all other variables controlled.',
      },
      {
        id: 'm1_q3',
        category: 'transfer',
        prompt: 'If a skateboarder wants to coast farther across a flat park without pedaling, where should they start on the hill?',
        options: [
          'Near the very bottom of the hill.',
          'Higher up the hill, so gravity gives them more energy as they roll down.',
          'Standing on flat ground.',
        ],
        correctIndex: 1,
        explanation:
          'Starting higher up the hill gives the skateboarder more gravitational potential energy to convert into kinetic energy!',
      },
    ],
    xpReward: 120,
    badgeId: 'badge_gravity_glider',
    cardTitle: 'Potential to Kinetic Energy',
    cardFact: 'Lifting an object higher stores Gravitational Potential Energy (PE = m·g·h). Rolling down turns that stored energy into motion (Kinetic Energy)!',
    upgradeDescription: [
      'Broken деревянный ramp covered in seaweed.',
      'Working Harbor Launch Ramp with cargo carts rolling to the lighthouse.',
      'Mastered Twin-Track Express Ramp with glowing telemetry beacons!',
    ],
  },
  {
    id: 'm2_heavy_haulers',
    islandId: 'kinetic-cove',
    number: 2,
    title: 'Heavy Haulers',
    buildingName: 'Dockside Bumper Crane',
    buildingIcon: '🏗️',
    scienceTopic: 'Mass, Momentum & Collisions',
    ngssTag: '4-PS3-3 / MS-PS2-1',
    simType: 'collision',
    mapX: 0.56,
    mapY: 0.72,
    shortHook: 'Bump a 25 kg supply crate so it slides onto the Crane Pad (7.5–9.5 m)!',
    pipIntro:
      'A heavy 25 kg supply crate is stuck on the dock! We can roll our bumper rover down the 3 m ramp to collide with it and push it onto the Crane Pad.',
    pipPredictionAsk:
      'Every rover starts from the SAME 3 m height and hits the crate at the SAME speed (7.2 m/s). How will adding more mass to the rover change how far the crate gets pushed?',
    pipFairTestNudge:
      'Careful! Keep Ramp Height locked at 3 m so every rover hits the crate at the exact same speed. Only change Rover Mass!',
    pipSuccessNote:
      'Ka-thunk! At the same speed, a heavier rover carries more Momentum and Kinetic Energy, transferring a bigger push to the crate!',
    predictionOptions: [
      { id: 'more_push', text: 'A heavier rover will push the crate farther', icon: '💪' },
      { id: 'less_push', text: 'A lighter rover will push the crate farther', icon: '🪶' },
      { id: 'same_push', text: 'Mass will not affect the collision push at all', icon: '⚖️' },
    ],
    variables: [
      {
        key: 'massKg',
        label: 'Rover Mass (Change Me)',
        unit: 'kg',
        role: 'independent',
        defaultValue: 10,
        options: [
          { value: 10, label: '10 kg (Light)' },
          { value: 25, label: '25 kg (Medium)' },
          { value: 40, label: '40 kg (Heavy)' },
          { value: 55, label: '55 kg (Mega Heavy)' },
        ],
      },
      {
        key: 'rampHeightM',
        label: 'Ramp Height',
        unit: 'm',
        role: 'controlled',
        defaultValue: 3,
        lockedReason: 'Keep height at 3 m so impact speed is always 7.2 m/s!',
        options: [
          { value: 2, label: '2 m' },
          { value: 3, label: '3 m' },
          { value: 4, label: '4 m' },
        ],
      },
      {
        key: 'surface',
        label: 'Dock Surface',
        unit: '',
        role: 'controlled',
        defaultValue: 'wood',
        lockedReason: 'Keep the dock surface constant for all collision runs!',
        options: [
          { value: 'wood', label: 'Wood' },
          { value: 'gravel', label: 'Gravel' },
        ],
      },
    ],
    target: {
      metricKey: 'pushDistanceM',
      metricLabel: 'Crate Push Distance',
      unit: 'm',
      min: 7.5,
      max: 9.5,
      goalDescription: 'Slide the crate onto the Crane Pad: 7.5 m – 9.5 m',
    },
    quiz: [
      {
        id: 'm2_q1',
        category: 'observation',
        prompt: 'Which rover mass pushed the 25 kg crate right into the 7.5–9.5 m Crane Pad?',
        options: [
          'The 10 kg rover (pushed 2.1 m)',
          'The 40 kg rover (pushed 8.5 m)',
          'All rovers pushed the crate the exact same distance',
        ],
        correctIndex: 1,
        explanation:
          'At 40 kg, the rover had just the right momentum to slide the crate 8.5 m onto the Crane Pad.',
      },
      {
        id: 'm2_q2',
        category: 'fair-test',
        prompt: 'Why was it critical to launch every rover from the SAME 3-meter ramp height?',
        options: [
          'So every rover reached the bottom at the same speed (7.2 m/s), letting us test the effect of mass alone.',
          'Because the crane only works when the ramp is 3 meters tall.',
          'To stop gravity from pulling on the crate.',
        ],
        correctIndex: 0,
        explanation:
          'Keeping height constant ensured impact speed stayed constant (7.2 m/s), isolating Rover Mass as the only variable.',
      },
      {
        id: 'm2_q3',
        category: 'transfer',
        prompt: 'A bowling ball and a foam ball roll down a lane at the exact same speed. Why does the bowling ball knock down all the pins while the foam ball bounces off?',
        options: [
          'The bowling ball is rounder.',
          'The bowling ball has much greater mass, so it carries much more momentum and kinetic energy at the same speed.',
          'Gravity does not pull on foam balls.',
        ],
        correctIndex: 1,
        explanation:
          'Kinetic energy and momentum both increase directly with mass when speed is the same!',
      },
    ],
    xpReward: 140,
    badgeId: 'badge_momentum_master',
    cardTitle: 'Momentum & Collisions',
    cardFact: 'Moving objects carry Momentum (mass × velocity). In a collision, a more massive object transfers a much stronger push!',
    upgradeDescription: [
      'Rusted crane arm with stalled crates blocking the pier.',
      'Active Dockside Bumper Crane lifting cargo onto waiting boats.',
      'Automated Golden Harbor Crane with synchronized tugboat fleet!',
    ],
  },
  {
    id: 'm3_brakes_on_bay',
    islandId: 'kinetic-cove',
    number: 3,
    title: 'Brakes on the Bay',
    buildingName: 'Safe-Stop Cargo Pier',
    buildingIcon: '🛑',
    scienceTopic: 'Friction & Thermal Energy',
    ngssTag: '3-PS2-2 / MS-PS2-2',
    simType: 'friction',
    mapX: 0.78,
    mapY: 0.52,
    shortHook: 'Choose the braking surface that stops the fast 8 m/s sled inside the Safe Zone (6.0–8.5 m)!',
    pipIntro:
      'Incoming! The fast cargo sled enters the pier at 8.0 m/s! If the pier is too slippery, it splashes into the sea; if it is too grippy, it stops short of the chute!',
    pipPredictionAsk:
      'As we switch the braking track from smooth Ice to rough Rubber, what will happen to the sled’s stopping distance?',
    pipFairTestNudge:
      'Keep Sled Mass locked at 25 kg! We only want to change the Braking Surface material so our comparison is fair.',
    pipSuccessNote:
      'Screeech-stop! Rougher surfaces create more Friction—a force that opposes motion and turns kinetic energy into warmth!',
    predictionOptions: [
      { id: 'shorter_stop', text: 'Rougher surfaces have more friction and stop the sled in a shorter distance', icon: '🛑' },
      { id: 'longer_stop', text: 'Rougher surfaces make the sled slide much farther', icon: '🧊' },
      { id: 'no_effect', text: 'Surface material does not change stopping distance', icon: '🤷' },
    ],
    variables: [
      {
        key: 'surface',
        label: 'Braking Surface (Change Me)',
        unit: '',
        role: 'independent',
        defaultValue: 'ice',
        options: [
          { value: 'ice', label: '🧊 Wet Ice (Very Smooth)' },
          { value: 'wood', label: '🪵 Polished Wood' },
          { value: 'gravel', label: '🪨 Harbor Gravel' },
          { value: 'rubber', label: '🛞 High-Grip Rubber' },
        ],
      },
      {
        key: 'massKg',
        label: 'Sled Mass',
        unit: 'kg',
        role: 'controlled',
        defaultValue: 25,
        lockedReason: 'Keep Sled Mass locked so only the surface material changes!',
        options: [
          { value: 15, label: '15 kg' },
          { value: 25, label: '25 kg' },
          { value: 45, label: '45 kg' },
        ],
      },
    ],
    target: {
      metricKey: 'stoppingDistanceM',
      metricLabel: 'Stopping Distance',
      unit: 'm',
      min: 6.0,
      max: 8.5,
      goalDescription: 'Stop inside the Safe Zone: 6.0 m – 8.5 m',
    },
    quiz: [
      {
        id: 'm3_q1',
        category: 'observation',
        prompt: 'How did the stopping distance on Wet Ice (20.4 m) compare to High-Grip Rubber (4.0 m)?',
        options: [
          'The sled slid more than 5 times farther on Wet Ice because ice has much less friction.',
          'The sled stopped faster on Wet Ice than on Rubber.',
          'Both surfaces stopped the sled at 7.0 m.',
        ],
        correctIndex: 0,
        explanation:
          'Wet Ice has very low friction (μ = 0.16), so the sled slid 20.4 m, while High-Grip Rubber (μ = 0.82) stopped it in just 4.0 m.',
      },
      {
        id: 'm3_q2',
        category: 'fair-test',
        prompt: 'Where did the sled’s motion energy (Kinetic Energy) go as friction slowed it to a stop?',
        options: [
          'It vanished into nothingness.',
          'Friction transformed the motion energy into Thermal Energy (heat) between the sled and the track.',
          'It turned into extra gravity.',
        ],
        correctIndex: 1,
        explanation:
          'Energy is never destroyed! Friction converts kinetic energy into thermal energy (heat), which is why rubbing your hands together warms them up.',
      },
      {
        id: 'm3_q3',
        category: 'transfer',
        prompt: 'Why do hiking boots have deep rubber treads instead of smooth plastic soles?',
        options: [
          'To increase friction with rocks and mud so your feet do not slip.',
          'To make hikers slide down hills like skis.',
          'To reduce air resistance.',
        ],
        correctIndex: 0,
        explanation:
          'Rubber treads increase friction against the ground, giving you grip and preventing slips.',
      },
    ],
    xpReward: 150,
    badgeId: 'badge_brake_boss',
    cardTitle: 'Friction & Thermal Energy',
    cardFact: 'Friction is a contact force that pushes against sliding motion. It converts Kinetic Energy into Thermal Energy (heat)!',
    upgradeDescription: [
      'Slick, unguarded wooden pier where carts overshoot into the bay.',
      'Engineered Safe-Stop Pier with gravel braking lanes and safety bumpers.',
      'High-Tech Harbor Pier with automatic friction pads and cargo ferry!',
    ],
  },
  {
    id: 'm4_sky_drop',
    islandId: 'kinetic-cove',
    number: 4,
    title: 'Sky Drop Supply',
    buildingName: 'Sky-Blimp Drop Tower',
    buildingIcon: '🪂',
    scienceTopic: 'Air Resistance & Terminal Velocity',
    ngssTag: '5-PS2-1 / MS-PS2-2',
    simType: 'parachute',
    mapX: 0.30,
    mapY: 0.28,
    shortHook: 'Drop fragile solar batteries from 40 m so they land softly at 4.2 m/s or slower!',
    pipIntro:
      'Our weather blimp is hovering 40 m above the cliff! Gravity pulls the 15 kg battery crate down, but air molecules push upward against the parachute.',
    pipPredictionAsk:
      'If we attach a wider parachute canopy (bigger surface area) to the same 15 kg crate, how will its landing speed change?',
    pipFairTestNudge:
      'Keep Crate Mass locked at 15 kg! Change only the Parachute Canopy Area so we measure how surface area affects air resistance.',
    pipSuccessNote:
      'Float-tastic! A larger canopy catches way more air molecules, increasing upward Air Resistance (drag) and lowering terminal velocity!',
    predictionOptions: [
      { id: 'slower_fall', text: 'A bigger canopy catches more air and makes the crate land slower', icon: '🪂' },
      { id: 'faster_fall', text: 'A bigger canopy makes the crate fall faster', icon: '🪨' },
      { id: 'same_fall', text: 'Canopy size does not change landing speed', icon: '⏱️' },
    ],
    variables: [
      {
        key: 'canopyAreaM2',
        label: 'Parachute Canopy Size (Change Me)',
        unit: 'm²',
        role: 'independent',
        defaultValue: 0,
        options: [
          { value: 0, label: '0 m² (No Parachute)' },
          { value: 3, label: '3 m² (Small Chute)' },
          { value: 8, label: '8 m² (Medium Chute)' },
          { value: 16, label: '16 m² (Giant Chute)' },
        ],
      },
      {
        key: 'massKg',
        label: 'Battery Crate Mass',
        unit: 'kg',
        role: 'controlled',
        defaultValue: 15,
        lockedReason: 'Keep Crate Mass at 15 kg so we only test Canopy Size!',
        options: [
          { value: 10, label: '10 kg' },
          { value: 15, label: '15 kg' },
          { value: 30, label: '30 kg' },
        ],
      },
    ],
    target: {
      metricKey: 'landingSpeedMs',
      metricLabel: 'Landing Speed',
      unit: 'm/s',
      min: 0.5,
      max: 4.2,
      goalDescription: 'Land softly at 4.2 m/s or slower (0.5 – 4.2 m/s)',
    },
    quiz: [
      {
        id: 'm4_q1',
        category: 'observation',
        prompt: 'What happened to the landing speed when you switched from No Parachute (0 m²) to the Giant Chute (16 m²)?',
        options: [
          'Landing speed dropped from a crashing 14.2 m/s down to a gentle 3.5 m/s.',
          'Landing speed stayed at 14.2 m/s.',
          'The crate floated upward into space.',
        ],
        correctIndex: 0,
        explanation:
          'Expanding canopy area to 16 m² increased air drag dramatically, reducing terminal landing speed from 14.2 m/s to a safe 3.5 m/s.',
      },
      {
        id: 'm4_q2',
        category: 'fair-test',
        prompt: 'What two forces balance each other when a parachute reaches a steady falling speed (terminal velocity)?',
        options: [
          'Downward Gravity and upward Air Resistance (Drag).',
          'Magnetism and Electricity.',
          'Water buoyancy and wheel friction.',
        ],
        correctIndex: 0,
        explanation:
          'Gravity pulls the crate downward while Air Resistance pushes upward. When they balance, the crate falls at a steady terminal velocity.',
      },
      {
        id: 'm4_q3',
        category: 'transfer',
        prompt: 'Why does a flat sheet of paper flutter slowly to the floor while a crumpled ball of the exact same paper drops fast?',
        options: [
          'Crumpling the paper makes it heavier.',
          'The flat sheet has much more surface area pushing against the air, creating greater air resistance.',
          'Gravity pulls harder on round shapes.',
        ],
        correctIndex: 1,
        explanation:
          'Both sheets have the exact same mass, but the flat sheet has a much larger surface area exposed to air resistance!',
      },
    ],
    xpReward: 160,
    badgeId: 'badge_sky_saver',
    cardTitle: 'Air Resistance & Drag',
    cardFact: 'Air Resistance (drag) is fluid friction caused by colliding with air molecules. Bigger surface area = stronger upward drag force!',
    upgradeDescription: [
      'Windy cliff pad with broken signal windsock.',
      'Sky-Blimp Mooring Tower with automated parachute supply drops.',
      'Weather Blimp Fleet & Atmospheric Sky Observatory!',
    ],
  },
  {
    id: 'm5_spring_shot',
    islandId: 'kinetic-cove',
    number: 5,
    title: 'Spring-Shot Express',
    buildingName: 'Summit Spring Monorail',
    buildingIcon: '🚝',
    scienceTopic: 'Elastic Potential Energy',
    ngssTag: '4-PS3-4 / MS-PS3-5',
    simType: 'spring',
    mapX: 0.68,
    mapY: 0.25,
    shortHook: 'Compress the giant launcher spring so the monorail pod reaches Summit Station (15.0–18.0 m high)!',
    pipIntro:
      'Final island build! To connect the harbor to the Summit Observatory, our coil launcher stores Elastic Potential Energy when compressed.',
    pipPredictionAsk:
      'When you squeeze a spring twice as far back, what happens to the stored energy and the height the pod reaches?',
    pipFairTestNudge:
      'Keep Pod Mass locked at 20 kg! Only change Spring Compression so we see the pure effect of elastic energy.',
    pipSuccessNote:
      'Boing-zoom! Compressing a spring stores Elastic Potential Energy that grows super fast (with the square of compression), launching the pod up the cliff!',
    predictionOptions: [
      { id: 'much_higher', text: 'More compression stores much more elastic energy and launches the pod higher', icon: '🚀' },
      { id: 'lower', text: 'More compression makes the spring tired so it goes lower', icon: '😴' },
      { id: 'same_height', text: 'Compression distance does not change launch height', icon: '📏' },
    ],
    variables: [
      {
        key: 'springCompressM',
        label: 'Spring Compression (Change Me)',
        unit: 'm',
        role: 'independent',
        defaultValue: 1.0,
        options: [
          { value: 1.0, label: '1.0 m (Light Squeeze)' },
          { value: 1.5, label: '1.5 m (Medium Squeeze)' },
          { value: 2.0, label: '2.0 m (Strong Squeeze)' },
          { value: 2.5, label: '2.5 m (Max Squeeze)' },
        ],
      },
      {
        key: 'massKg',
        label: 'Monorail Pod Mass',
        unit: 'kg',
        role: 'controlled',
        defaultValue: 20,
        lockedReason: 'Keep Pod Mass at 20 kg for a fair spring comparison!',
        options: [
          { value: 15, label: '15 kg' },
          { value: 20, label: '20 kg' },
          { value: 35, label: '35 kg' },
        ],
      },
    ],
    target: {
      metricKey: 'peakHeightM',
      metricLabel: 'Peak Altitude',
      unit: 'm',
      min: 15.0,
      max: 18.0,
      goalDescription: 'Reach Summit Station: 15.0 m – 18.0 m altitude',
    },
    quiz: [
      {
        id: 'm5_q1',
        category: 'observation',
        prompt: 'Look at your data: at 1.0 m compression the pod reached 4.1 m. What height did it reach when you doubled compression to 2.0 m?',
        options: [
          '16.5 m—four times as high!',
          '8.2 m—twice as high.',
          '2.0 m—half as high.',
        ],
        correctIndex: 0,
        explanation:
          'Doubling spring compression from 1.0 m to 2.0 m multiplied the stored elastic energy by 4 (2² = 4), sending the pod from 4.1 m to 16.5 m!',
      },
      {
        id: 'm5_q2',
        category: 'fair-test',
        prompt: 'Describe the chain of energy transformations from squeezing the spring to the pod stopping at the summit:',
        options: [
          'Elastic Potential Energy → Kinetic Energy (motion) → Gravitational Potential Energy (height).',
          'Sound Energy → Light Energy → Chemical Energy.',
          'Gravity → Magnetism → Ice.',
        ],
        correctIndex: 0,
        explanation:
          'The squeezed coil holds Elastic Potential Energy, releases it as Kinetic Energy, and trades speed for Gravitational Potential Energy as it climbs the cliff!',
      },
      {
        id: 'm5_q3',
        category: 'transfer',
        prompt: 'How is an archer pulling back a bowstring just like our Summit Spring Launcher?',
        options: [
          'Pulling the bowstring farther stores more Elastic Potential Energy, launching the arrow faster and farther.',
          'Bowstrings use parachutes to speed up arrows.',
          'Pulling the string changes the mass of the arrow.',
        ],
        correctIndex: 0,
        explanation:
          'Bows, trampolines, catapults, and coil springs all store Elastic Potential Energy when stretched or compressed!',
      },
    ],
    xpReward: 180,
    badgeId: 'badge_spring_engineer',
    cardTitle: 'Elastic Potential Energy',
    cardFact: 'Springs, bows, and trampolines store Elastic Potential Energy (E = ½·k·x²). Squeeze twice as far and you store FOUR times the energy!',
    upgradeDescription: [
      'Unfinished cliff track leading to the dark summit dome.',
      'Powered Summit Spring Monorail climbing to the Observatory.',
      'Grand Island Sky-Rail with celebratory lighthouse beams and fireworks!',
    ],
  },
];

export const BADGES          = [
  {
    id: 'badge_first_prediction',
    title: 'Curious Predictor',
    icon: '🔮',
    description: 'Made your very first scientific hypothesis with Pip before running a test.',
    scienceCardFact: 'Scientists always make a testable prediction (hypothesis) before pressing start so they can compare expectations with evidence.',
  },
  {
    id: 'badge_fair_detective',
    title: 'Fair-Test Detective',
    icon: '🔍',
    description: 'Ran 3 clean Fair Tests in a row by changing only one variable at a time.',
    scienceCardFact: 'A Fair Test changes only ONE independent variable while keeping all controlled variables constant.',
  },
  {
    id: 'badge_gravity_glider',
    title: 'Gravity Glider',
    icon: '🛞',
    description: 'Completed Ramp Rescue and restored the Harbor Launch Ramp.',
    scienceCardFact: 'Gravitational Potential Energy depends on height and mass (PE = m·g·h).',
  },
  {
    id: 'badge_momentum_master',
    title: 'Momentum Master',
    icon: '🏗️',
    description: 'Completed Heavy Haulers and activated the Dockside Bumper Crane.',
    scienceCardFact: 'Momentum (p = m·v) measures how hard it is to stop a moving object.',
  },
  {
    id: 'badge_brake_boss',
    title: 'Brake Boss',
    icon: '🛑',
    description: 'Completed Brakes on the Bay and engineered the Safe-Stop Cargo Pier.',
    scienceCardFact: 'Friction opposes sliding motion and converts kinetic energy into heat.',
  },
  {
    id: 'badge_sky_saver',
    title: 'Sky Saver',
    icon: '🪂',
    description: 'Completed Sky Drop Supply and launched the Sky-Blimp Drop Tower.',
    scienceCardFact: 'Larger parachute area increases air resistance and lowers terminal velocity.',
  },
  {
    id: 'badge_spring_engineer',
    title: 'Spring Engineer',
    icon: '🚝',
    description: 'Completed Spring-Shot Express and connected the Summit Observatory.',
    scienceCardFact: 'Doubling spring compression quadruples stored elastic potential energy!',
  },
  {
    id: 'badge_island_architect',
    title: 'Kinetic Cove Architect',
    icon: '🏝️',
    description: 'Upgraded all 5 structures on Kinetic Cove Island!',
    scienceCardFact: 'Engineers combine ramps, levers, friction pads, drag chutes, and springs to design safe real-world transport systems.',
  },
  {
    id: 'badge_free_tinkerer',
    title: 'Free Lab Inventor',
    icon: '🧪',
    description: 'Ran 5 custom experiments in the Free Lab Tinker Yard.',
    scienceCardFact: 'Open-ended tinkering lets you test extreme gravity (like the Moon or Jupiter) and multi-step energy combos!',
  },
  {
    id: 'badge_daily_challenger',
    title: 'Daily Spark Champion',
    icon: '⚡',
    description: 'Solved a Daily Target Challenge!',
    scienceCardFact: 'Practicing quick engineering calibrations sharpens your intuition for forces and energy.',
  },
];

const DAILY_PRESETS                                    = [
  {
    title: 'Moon Gravity Glide',
    description: 'On the Moon (g = 1.62 m/s²), adjust Ramp Height and Surface in the Free Lab so a 20 kg rover rolls between 10 m and 15 m!',
    gravity: 'moon',
    lockedMassKg: 20,
    targetMinM: 10.0,
    targetMaxM: 15.0,
    xpBonus: 100,
  },
  {
    title: 'Mars Rover Drop',
    description: 'On Mars (g = 3.71 m/s²), tune your Free Lab ramp and spring so a 30 kg rover rolls between 14 m and 19 m!',
    gravity: 'mars',
    lockedMassKg: 30,
    targetMinM: 14.0,
    targetMaxM: 19.0,
    xpBonus: 100,
  },
  {
    title: 'Jupiter Heavy Test',
    description: 'Under Jupiter’s crushing gravity (g = 24.8 m/s²), launch a 25 kg rover in the Free Lab so it travels between 8 m and 13 m!',
    gravity: 'jupiter',
    lockedMassKg: 25,
    targetMinM: 8.0,
    targetMaxM: 13.0,
    xpBonus: 120,
  },
  {
    title: 'Earth Precision Stop',
    description: 'On Earth (g = 9.81 m/s²), combine a ramp and braking surface in the Free Lab so a 40 kg rover stops between 11 m and 14 m!',
    gravity: 'earth',
    lockedMassKg: 40,
    targetMinM: 11.0,
    targetMaxM: 14.0,
    xpBonus: 100,
  },
];

export function getDailyChallenge(dateStr         )                 {
  const today = dateStr ?? new Date().toISOString().slice(0, 10);
  let hash = 0;
  for (let i = 0; i < today.length; i++) {
    hash = (hash * 31 + today.charCodeAt(i)) >>> 0;
  }
  const preset = DAILY_PRESETS[hash % DAILY_PRESETS.length];
  return {
    dateKey: today,
    ...preset,
  };
}


//# sourceURL=content.ts