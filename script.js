// ============================================================
// STRATEGY TIERS
// Three distinct sets based on stress level.
// ============================================================

const strategyTiers = {
  low: [
    {
      id: 'check-in-celebrate',
      name: 'Check In & Celebrate',
      time: '3 minutes · reflective · awareness first',
      icon: '◇',
      desc: 'Notice what you\'re actually feeling right now — then find one thing from today worth celebrating. Small counts.'
    },
    {
      id: 'micro-win',
      name: 'Micro Win Log',
      time: '2 minutes · positive · counters Victory Amnesia',
      icon: '◈',
      desc: 'Name one thing that went well today. Teachers remember every mistake and forget every win. This interrupts that pattern.'
    },
    {
      id: 'reflection',
      name: 'Guided Reflection',
      time: '3–5 minutes · introspective · builds self-awareness',
      icon: '◯',
      desc: 'One question to sit with. No right answer — just an honest look at what\'s actually going on for you today.'
    }
  ],
  neutral: [
    {
      id: 'micro-win',
      name: 'Micro Win Log',
      time: '2 minutes · energizing · lifts from flat',
      icon: '◈',
      desc: 'Neutral can mean fine. It can also mean running on fumes without noticing. Either way, naming one win creates forward momentum.'
    },
    {
      id: 'curiosity',
      name: 'Curiosity Prompt',
      time: '2 minutes · reflective · gentle poke',
      icon: '◇',
      desc: 'One question that asks you to look a little closer — an invitation to see what\'s actually underneath the neutral.'
    },
    {
      id: 'short-walk',
      name: 'Short Walk',
      time: '60 seconds · physical · change of scene',
      icon: '◯',
      desc: 'Change your environment for 60 seconds. Movement interrupts flatness better than thinking about it does.'
    }
  ],
  high: [
    {
      id: 'breathing',
      name: 'Box Breathing',
      time: '90 seconds · silent · works anywhere',
      icon: '◯',
      desc: 'Body first. Before you can do anything useful with this feeling, your nervous system needs to slow down. This is how.'
    },
    {
      id: 'tapping',
      name: 'Tapping',
      time: '3 minutes · somatic · releases the charge',
      icon: '◈',
      desc: 'Tap a sequence of acupressure points while naming what you\'re feeling. Addresses the emotional charge directly.'
    },
    {
      id: 'grounding',
      name: '5-4-3-2-1 Grounding',
      time: '3 minutes · sensory · stops the spiral',
      icon: '◇',
      desc: 'When your mind is running ahead of you, bring it back to the room. Use your senses to interrupt the loop.'
    }
  ]
};

// ============================================================
// HEADINGS PER TIER
// ============================================================

const strategyHeadings = {
  low:     { eyebrow: 'You\'re doing well',   title: 'Let\'s build\non that.',           sub: 'Pick what feels right.' },
  neutral: { eyebrow: 'You\'re at a neutral', title: 'Let\'s work\nwith that.',          sub: 'Pick one to try.' },
  high:    { eyebrow: 'Step one',             title: 'First — back\nto steady.',          sub: 'Body first. Pick one.' }
};

// ============================================================
// PIP MESSAGES
// What appears below the stress pips after selection.
// 1–2: warm, no trigger question
// 3: neutral acknowledgment, no trigger question
// 4–5: ask what set it off
// ============================================================

const pipMessages = {
  low:     'Good. You checked in. That\'s the whole first step.',
  neutral: 'Okay is okay. Let\'s do something useful with it.',
  high:    'Got it. Before anything else — what set this off?'
};

// ============================================================
// SCREEN 3 CONTENT
// low: affirmation + maintenance tips
// Trigger-specific guidance for 3(off) and 4–5
// ============================================================

const lowMaintenanceText = {
  1: 'You\'re calm and present. This is the state you do your best work in. The goal right now isn\'t to fix anything — it\'s to notice this, name it, and give yourself permission to stay here.',
  2: 'You\'re in a steady place. Not perfect, but steady — and steady is enough. The best thing you can do right now is protect it. One small thing that keeps you here is worth more than ten big interventions later.'
};

const maintenanceTips = [
  'Set one small intention for your next class or period.',
  'Name one person you\'re glad to work with today.',
  'Leave one thing on your to-do list for tomorrow — on purpose.'
];

const nextStepGuidance = {
  'classroom-behavior': {
    icon: '🏫',
    text: 'Before your next interaction with that student, try to identify the unmet need underneath the behavior — attention, power, escape, or belonging. Most classroom disruptions are communication, not defiance. One sentence you can use: "I noticed things got hard today — let\'s talk when you\'re ready."',
    classroomBranch: true,
    branchQuestion: 'What was the student trying to get or avoid in that moment?'
  },
  'parent-communication': {
    icon: '📧',
    text: 'Before you respond to that email or make that call, write one sentence describing what the parent is actually afraid of — not what they said, but the fear underneath it. Parents who come in hot are almost always scared. Starting from their fear, not their tone, changes the whole conversation.',
    classroomBranch: false
  },
  'admin-interaction': {
    icon: '📋',
    text: 'If this was feedback, write down the specific behavior mentioned — not the interpretation, just what was observed. Vague feedback ("your management needs work") is not a verdict. It\'s a signal to ask one follow-up question: "Can you show me an example?" You deserve specifics.',
    classroomBranch: false
  },
  'workload': {
    icon: '📚',
    text: 'Name the one thing on your list that only you can do today. Everything else can wait, be delegated, or be cut. Teachers in overload mode try to do everything at 60% — it\'s more effective to do one thing at 100% and let the rest breathe.',
    classroomBranch: false
  },
  'colleague-conflict': {
    icon: '🤝',
    text: 'Before your next interaction with this person, decide which of these is true: (a) this needs to be addressed directly, (b) this needs time, or (c) this is theirs, not yours. You don\'t have to solve it today. Choosing not to act right now is still a decision.',
    classroomBranch: false
  },
  'self-doubt': {
    icon: '💭',
    text: 'Find one thing you did well today — not perfectly, just well. New teachers remember every mistake and forget every win. That\'s called Victory Amnesia, and it\'s the most common distortion in year one. One win. It happened. It counts.',
    classroomBranch: false
  }
};

// ============================================================
// RESET SENTENCES
// ============================================================

const resetSentencesFull = {
  'frustrated':  'I\'m frustrated right now, and that\'s real. This feeling doesn\'t get to run the rest of my day.',
  'anxious':     'I\'m anxious, and my brain is trying to protect me. I can come back to what\'s actually in front of me.',
  'embarrassed': 'I feel embarrassed, and that means I care. Caring is not weakness — it\'s why I show up.',
  'angry':       'I\'m angry right now, and that\'s information. I can act from my values instead of my reaction.',
  'defeated':    'I feel defeated, and that\'s real. One hard moment is not the whole story.',
  'overwhelmed': 'I\'m overwhelmed right now. I can handle one thing at a time. One thing is enough.'
};

const resetSentencesLight = {
  'content':    'I\'m content right now, and I can let myself actually feel that — not just move past it.',
  'tired':      'I\'m tired, and that\'s honest. Rest is part of the work, not separate from it.',
  'curious':    'I\'m curious about something today, and that\'s worth following.',
  'relieved':   'I\'m relieved, and I can take a moment to actually register that something went okay.',
  'uncertain':  'I\'m uncertain, and that\'s a reasonable place to be. I don\'t have to have it figured out today.',
  'hopeful':    'I feel a little hopeful, and I\'m going to let that be real instead of talking myself out of it.'
};

const winAffirmations = [
  'That moment mattered. Write it down somewhere you\'ll see it again.',
  'That\'s exactly the kind of thing that gets forgotten by 4pm. You named it. It counts.',
  'One win is enough. Most days, one win is everything.',
  'Victory Amnesia is real. You just fought it.',
  'That\'s the work. Not the dramatic moments — the small ones that add up.'
];

const reflectionQuestions = {
  'classroom-behavior':   'What\'s one thing about this class that\'s getting better, even slowly?',
  'parent-communication': 'What would you want a parent to know about how hard you\'re working for their kid?',
  'admin-interaction':    'What do you know about your teaching that your admin doesn\'t see yet?',
  'workload':             'If you could hand one task to a version of yourself with unlimited time, what would it be?',
  'colleague-conflict':   'What would you want to be true about this relationship six months from now?',
  'self-doubt':           'What would you tell a first-year teacher who was feeling exactly what you\'re feeling right now?',
  'default':              'What\'s something about your teaching you know is true, even on the hard days?'
};

const curiosityQuestions = {
  'classroom-behavior':   'Neutral sometimes means you\'ve normalized something that\'s still costing you. What\'s one thing in your classroom you\'ve stopped noticing?',
  'parent-communication': 'Is there a parent relationship you\'ve been putting off that you already know needs attention?',
  'admin-interaction':    'What\'s something you\'ve been wanting to say to your admin that you haven\'t said yet?',
  'workload':             'What would "enough" look like today — not perfect, just enough?',
  'colleague-conflict':   'Neutral can mean the situation has moved, or it can mean you\'ve gone quiet. Which one is this?',
  'self-doubt':           'What\'s the difference between the teacher you are and the teacher you\'re afraid you\'re becoming?',
  'default':              'Neutral sometimes means okay. Sometimes it means numb. Which one is this for you today?'
};

const doneMessages = {
  low:     'You checked in when things were good. That\'s the habit that makes the hard days easier.',
  neutral: 'You paused and looked at what was actually going on. That takes more honesty than it sounds.',
  high:    'You were flooded, and you did something about it. That\'s the whole skill.'
};

// ============================================================
// STRATEGY GUIDE DATA
// ============================================================

const tappingSequence = [
  { point: 'Side of hand',   phrase: 'Even though I\'m feeling this right now, I\'m okay.' },
  { point: 'Top of head',    phrase: 'I\'m carrying a lot today.' },
  { point: 'Eyebrow',        phrase: 'This feeling is real.' },
  { point: 'Side of eye',    phrase: 'I can feel it without being controlled by it.' },
  { point: 'Under eye',      phrase: 'I\'m allowed to feel this.' },
  { point: 'Under nose',     phrase: 'I\'m releasing some of this now.' },
  { point: 'Collarbone',     phrase: 'I\'m still here. I\'m still capable.' }
];

const sighSequence = [
  { label: 'First inhale',  desc: 'Take a full breath in through your nose — as deep as you can.' },
  { label: 'Second inhale', desc: 'Without exhaling, sniff in a little more air to top off your lungs.' },
  { label: 'Long exhale',   desc: 'Exhale slowly and fully through your mouth. Let it all go.' },
  { label: 'Done',          desc: 'Notice the shift. Your heart rate just dropped. Do it again if you need to.' }
];

const groundingSteps = [
  { num: '5', sense: 'See',   prompt: 'Name 5 things you can see right now.' },
  { num: '4', sense: 'Touch', prompt: 'Notice 4 things you can physically feel — your feet on the floor, the temperature of the air, your hands.' },
  { num: '3', sense: 'Hear',  prompt: 'Find 3 sounds in the room — near or far.' },
  { num: '2', sense: 'Smell', prompt: 'Notice 2 smells, or think of 2 smells you like.' },
  { num: '1', sense: 'Taste', prompt: 'Notice 1 taste in your mouth right now.' }
];

// ============================================================
// APP STATE
// ============================================================

const state = {
  stressLevel:   null,
  stressTier:    null,   // 'low' | 'neutral' | 'high'
  trigger:       null,
  strategy:      null,
  startTime:     null,
  breathPhase:   0,
  breathCycles:  0,
  breathTimer:   null,
  groundingStep: 0,
  tappingStep:   0,
  sighStep:      0,
  walkInterval:  null
};

// ============================================================
// NAVIGATION
// ============================================================

function goTo(n) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('screen-' + n);
  if (target) target.classList.add('active');

  document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.remove('active', 'complete');
    if (i < n) dot.classList.add('complete');
    if (i === n) dot.classList.add('active');
  });

  document.getElementById('progressNav').style.display = (n === 4) ? 'none' : 'flex';

  if (n === 1) setupStrategyScreen();
  if (n === 2) setupStrategyGuide();
  if (n === 3) setupScreen3();
  if (n === 4) setupDoneScreen();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================
// SCREEN 0 — STRESS PIP SELECTION
// Sets tier, shows appropriate post-pip UI.
// ============================================================

document.querySelectorAll('.stress-pip').forEach(pip => {
  pip.addEventListener('click', () => {
    document.querySelectorAll('.stress-pip').forEach(p => p.classList.remove('selected'));
    pip.classList.add('selected');

    state.stressLevel = parseInt(pip.dataset.level);

    // Assign tier
    if (state.stressLevel <= 2)      state.stressTier = 'low';
    else if (state.stressLevel === 3) state.stressTier = 'neutral';
    else                              state.stressTier = 'high';

    // Show post-pip block
    const block = document.getElementById('postPipBlock');
    block.style.display = 'block';

    // Set message
    document.getElementById('pipMessage').textContent = pipMessages[state.stressTier];

    // Show trigger chips only for high stress
    const triggerBlock = document.getElementById('triggerBlock');
    if (state.stressTier === 'high') {
      triggerBlock.style.display = 'block';
      // CTA appears only after a trigger chip is selected
      document.getElementById('ctaBlock0').style.display = 'none';
    } else {
      triggerBlock.style.display = 'none';
      // CTA appears immediately for low and neutral
      document.getElementById('ctaBlock0').style.display = 'block';
      // Adjust CTA label by tier
      document.getElementById('ctaBtnLabel').textContent =
        state.stressTier === 'low' ? 'Let\'s build on that' : 'Let\'s work with it';
    }
  });
});

// Trigger chips — high stress only, on screen 0
document.querySelectorAll('#triggerBlock .trigger-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#triggerBlock .trigger-chip').forEach(c => c.classList.remove('selected'));
    chip.classList.add('selected');
    state.trigger = chip.dataset.trigger;
    document.getElementById('ctaBtnLabel').textContent = 'Let\'s work through it';
    document.getElementById('ctaBlock0').style.display = 'block';
  });
});

// ============================================================
// SCREEN 1 — STRATEGY CARDS
// Built from the correct tier.
// ============================================================

function setupStrategyScreen() {
  const tier      = state.stressTier;
  const strategies = strategyTiers[tier];
  const headings   = strategyHeadings[tier];
  const stack      = document.getElementById('strategyStack');

  // Update headings
  document.getElementById('strategyEyebrow').textContent = headings.eyebrow;
  document.getElementById('strategyTitle').innerHTML =
    headings.title.replace('\n', '<br>');
  document.getElementById('strategySub').textContent = headings.sub;

  // Build cards
  stack.innerHTML = '';
  strategies.forEach(s => {
    const btn = document.createElement('button');
    btn.className = 'strategy-card';
    btn.dataset.strategy = s.id;
    btn.onclick = function() { selectStrategy(this); };
    btn.innerHTML = `
      <div class="strategy-header">
        <span class="strategy-icon">${s.icon}</span>
        <div>
          <div class="strategy-name">${s.name}</div>
          <div class="strategy-time">${s.time}</div>
        </div>
      </div>
      <p class="strategy-desc">${s.desc}</p>
    `;
    stack.appendChild(btn);
  });
}

function selectStrategy(card) {
  document.querySelectorAll('.strategy-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
  state.strategy = card.dataset.strategy;
  state.startTime = new Date();
  setTimeout(() => goTo(2), 250);
}

// ============================================================
// SCREEN 2 — STRATEGY GUIDES
// ============================================================

function setupStrategyGuide() {
  document.querySelectorAll('.guide-panel').forEach(p => { p.style.display = 'none'; });
  const panel = document.getElementById('guide-' + state.strategy);
  if (panel) panel.style.display = 'flex';

  if (state.strategy === 'grounding')  buildGroundingSteps();
  if (state.strategy === 'tapping')    buildTappingSteps();
  if (state.strategy === 'phys-sigh')  buildSighSteps();
  if (state.strategy === 'reflection') setupReflection();
  if (state.strategy === 'curiosity')  setupCuriosity();
  if (state.strategy === 'micro-win')  setupMicroWin();
}

// Box Breathing
const breathPhases = [
  { label: 'Breathe in' },
  { label: 'Hold' },
  { label: 'Breathe out' },
  { label: 'Hold' }
];
const dotPositions = [
  { top: '8px',               left: '8px' },
  { top: '8px',               left: 'calc(100% - 32px)' },
  { top: 'calc(100% - 32px)', left: 'calc(100% - 32px)' },
  { top: 'calc(100% - 32px)', left: '8px' }
];

function startBoxBreath() {
  document.getElementById('startBreath').style.display = 'none';
  document.getElementById('skipBreath').style.display = 'inline-flex';
  state.breathPhase = 0;
  state.breathCycles = 0;
  runBreathPhase();
}

function runBreathPhase() {
  const phase       = breathPhases[state.breathPhase];
  const indicator   = document.getElementById('breathDot');
  const instruction = document.getElementById('breathInstruction');
  const countEl     = document.getElementById('breathCount');

  instruction.textContent = phase.label;

  const nextCorner = (state.breathPhase + 1) % 4;
  const pos = dotPositions[nextCorner];
  indicator.style.transition = 'top 4s linear, left 4s linear';
  indicator.style.top  = pos.top;
  indicator.style.left = pos.left;

  let count = 4;
  countEl.textContent = count;
  const ticker = setInterval(() => {
    count--;
    countEl.textContent = count > 0 ? count : '';
    if (count <= 0) clearInterval(ticker);
  }, 1000);

  state.breathTimer = setTimeout(() => {
    state.breathPhase = (state.breathPhase + 1) % 4;
    if (state.breathPhase === 0) state.breathCycles++;
    if (state.breathCycles >= 3) {
      instruction.textContent = 'Good. You\'re steadier now.';
      countEl.textContent = '';
      setTimeout(() => goTo(3), 1500);
    } else {
      runBreathPhase();
    }
  }, 4000);
}

// Tapping
function buildTappingSteps() {
  const container = document.getElementById('tappingSteps');
  container.innerHTML = '';
  state.tappingStep = 0;
  tappingSequence.forEach((step, i) => {
    const div = document.createElement('div');
    div.className = 'tapping-step' + (i === 0 ? ' active' : '');
    div.id = 't-step-' + i;
    div.innerHTML = `<div class="tapping-point">${step.point}</div>
      <p class="tapping-phrase">Tap 5–7 times: "${step.phrase}"</p>`;
    container.appendChild(div);
  });
  document.getElementById('tappingNext').innerHTML = 'Start <span class="btn-arrow">→</span>';
}

function nextTappingStep() {
  const current = document.getElementById('t-step-' + state.tappingStep);
  if (current) { current.classList.remove('active'); current.classList.add('done'); }
  state.tappingStep++;
  if (state.tappingStep < tappingSequence.length) {
    document.getElementById('t-step-' + state.tappingStep).classList.add('active');
    if (state.tappingStep === tappingSequence.length - 1)
      document.getElementById('tappingNext').innerHTML = 'Done <span class="btn-arrow">→</span>';
  } else { goTo(3); }
}

// Grounding
function buildGroundingSteps() {
  const container = document.getElementById('groundingSteps');
  container.innerHTML = '';
  state.groundingStep = 0;
  groundingSteps.forEach((step, i) => {
    const div = document.createElement('div');
    div.className = 'grounding-step' + (i === 0 ? ' active' : '');
    div.id = 'g-step-' + i;
    div.innerHTML = `<div class="grounding-num">${step.num}</div>
      <div class="grounding-sense">${step.sense}</div>
      <p class="grounding-prompt">${step.prompt}</p>`;
    container.appendChild(div);
  });
  document.getElementById('groundingNext').innerHTML = 'Start <span class="btn-arrow">→</span>';
}

function nextGroundingStep() {
  const current = document.getElementById('g-step-' + state.groundingStep);
  if (current) { current.classList.remove('active'); current.classList.add('done'); }
  state.groundingStep++;
  if (state.groundingStep < groundingSteps.length) {
    document.getElementById('g-step-' + state.groundingStep).classList.add('active');
    if (state.groundingStep === groundingSteps.length - 1)
      document.getElementById('groundingNext').innerHTML = 'Done <span class="btn-arrow">→</span>';
  } else { goTo(3); }
}

// Physiological sigh
function buildSighSteps() {
  const container = document.getElementById('sighSteps');
  container.innerHTML = '';
  state.sighStep = 0;
  sighSequence.forEach((step, i) => {
    const div = document.createElement('div');
    div.className = 'sigh-step' + (i === 0 ? ' active' : '');
    div.id = 's-step-' + i;
    div.innerHTML = `<div class="sigh-label">${step.label}</div>
      <p class="sigh-desc">${step.desc}</p>`;
    container.appendChild(div);
  });
  document.getElementById('sighNext').innerHTML = 'Start <span class="btn-arrow">→</span>';
}

function nextSighStep() {
  const current = document.getElementById('s-step-' + state.sighStep);
  if (current) { current.classList.remove('active'); current.classList.add('done'); }
  state.sighStep++;
  if (state.sighStep < sighSequence.length) {
    document.getElementById('s-step-' + state.sighStep).classList.add('active');
    if (state.sighStep === sighSequence.length - 1)
      document.getElementById('sighNext').innerHTML = 'Done <span class="btn-arrow">→</span>';
  } else { goTo(3); }
}

// Check In & Celebrate (light emotion chips)
function selectEmotion(chip, version) {
  chip.closest('.emotion-chips').querySelectorAll('.emotion-chip')
    .forEach(c => c.classList.remove('selected'));
  chip.classList.add('selected');
  const emotion = chip.textContent.trim();

  if (version === 'light') {
    const sentence = resetSentencesLight[emotion] || 'I can let myself notice how I\'m actually doing right now.';
    document.getElementById('resetSentenceLight').textContent = '"' + sentence + '"';
    const step2 = document.getElementById('cic-step-2');
    step2.style.display = 'flex';
    step2.style.marginTop = '1.5rem';
  }
}

// Micro Win Log
function setupMicroWin() {
  const input = document.getElementById('winInput');
  const charCount = document.getElementById('winCharCount');
  input.value = '';
  charCount.textContent = '0';
  document.getElementById('winAffirmation').style.display = 'none';
  const btn = document.getElementById('winLogBtn');
  btn.innerHTML = 'Log it <span class="btn-arrow">→</span>';
  btn.onclick = logWin;
  input.oninput = () => { charCount.textContent = input.value.length; };
}

function logWin() {
  const input = document.getElementById('winInput');
  if (!input.value.trim()) return;
  const affirmation = winAffirmations[Math.floor(Math.random() * winAffirmations.length)];
  document.getElementById('winAffirmText').textContent = '"' + affirmation + '"';
  document.getElementById('winAffirmation').style.display = 'block';
  const btn = document.getElementById('winLogBtn');
  btn.innerHTML = 'Logged ✓ <span class="btn-arrow">→</span>';
  btn.onclick = function() { goTo(3); };
}

// Guided Reflection
function setupReflection() {
  const q = reflectionQuestions[state.trigger] || reflectionQuestions['default'];
  document.getElementById('reflectionQuestion').textContent = '"' + q + '"';
  document.getElementById('reflectionInput').value = '';
}

// Curiosity Prompt
function setupCuriosity() {
  const q = curiosityQuestions[state.trigger] || curiosityQuestions['default'];
  document.getElementById('curiosityQuestion').textContent = '"' + q + '"';
}

// Short Walk Timer
function startWalkTimer() {
  document.getElementById('startWalk').style.display = 'none';
  document.getElementById('skipWalk').style.display = 'inline-flex';
  let seconds = 60;
  const countdownEl = document.getElementById('walkCountdown');
  const labelEl     = document.getElementById('walkLabel');
  labelEl.textContent = 'Walk. Come back when it hits zero.';
  state.walkInterval = setInterval(() => {
    seconds--;
    countdownEl.textContent = seconds;
    if (seconds <= 0) {
      clearInterval(state.walkInterval);
      countdownEl.textContent = '✓';
      labelEl.textContent = 'Good. You\'re back.';
      document.getElementById('skipWalk').textContent = 'Continue →';
    }
  }, 1000);
}

// ============================================================
// SCREEN 3 — SETUP
// Renders the correct panel based on stress tier.
// ============================================================

function setupScreen3() {
  // Hide all s3 panels
  ['s3-low','s3-neutral-okay','s3-neutral-confirmed',
   's3-trigger-select','s3-guidance','s3-continue'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });

  if (state.stressTier === 'low') {
    // Affirm + maintenance
    const text = lowMaintenanceText[state.stressLevel] || lowMaintenanceText[2];
    document.getElementById('s3LowText').textContent = text;

    const tipsEl = document.getElementById('maintenanceTips');
    tipsEl.innerHTML = '';
    maintenanceTips.forEach(tip => {
      const p = document.createElement('p');
      p.className = 'maintenance-tip';
      p.textContent = '→ ' + tip;
      tipsEl.appendChild(p);
    });

    document.getElementById('s3-low').style.display = 'block';
    document.getElementById('s3-continue').style.display = 'block';

  } else if (state.stressTier === 'neutral') {
    // Gate question — are you really okay?
    document.getElementById('s3-neutral-okay').style.display = 'block';

  } else {
    // high — trigger already set on screen 0, show guidance directly
    showTriggerGuidance(state.trigger);
  }
}

// Gate resolution for neutral tier
function resolveNeutralGate(answer) {
  document.getElementById('s3-neutral-okay').style.display = 'none';

  if (answer === 'okay') {
    // Genuinely fine — affirm and close
    document.getElementById('s3-neutral-confirmed').style.display = 'block';
    document.getElementById('s3-continue').style.display = 'block';
  } else {
    // Something is off — show trigger selector
    document.getElementById('s3-trigger-select').style.display = 'block';
  }
}

// Trigger chip selection on screen 3 (neutral-off path)
function selectS3Trigger(chip) {
  document.querySelectorAll('#s3TriggerGrid .trigger-chip')
    .forEach(c => c.classList.remove('selected'));
  chip.classList.add('selected');
  state.trigger = chip.dataset.trigger;

  setTimeout(() => {
    document.getElementById('s3-trigger-select').style.display = 'none';
    showTriggerGuidance(state.trigger);
  }, 200);
}

// Show trigger-specific guidance card
function showTriggerGuidance(trigger) {
  const guidance = nextStepGuidance[trigger] || {
    icon: '◎',
    text: 'You paused, you named it, and you did something about it. The next step is simply returning to it with a little more room.',
    classroomBranch: false
  };

  document.getElementById('nextStepIcon').textContent = guidance.icon;
  document.getElementById('nextStepText').textContent  = guidance.text;

  const branch = document.getElementById('classroomBranch');
  if (guidance.classroomBranch) {
    branch.style.display = 'block';
    document.getElementById('branchQuestion').textContent = guidance.branchQuestion;
  } else {
    branch.style.display = 'none';
  }

  document.getElementById('s3-guidance').style.display = 'block';
  document.getElementById('s3-continue').style.display = 'block';
}

// Save button
function showSaved(btn) {
  btn.classList.add('saved');
  btn.innerHTML = '<span class="save-icon">✓</span> Saved';
  btn.disabled = true;
}

// ============================================================
// SCREEN 4 — DONE
// ============================================================

function setupDoneScreen() {
  const message = doneMessages[state.stressTier] || 'You took a few minutes for yourself. That\'s enough for now.';
  document.getElementById('doneBody').textContent = message;
  if (state.startTime) {
    const elapsed = Math.round((new Date() - state.startTime) / 60000);
    document.getElementById('doneTime').textContent = elapsed < 1 ? '< 1 min' : elapsed + ' min';
  }
}

// ============================================================
// RESET
// ============================================================

function resetApp() {
  if (state.breathTimer)  clearTimeout(state.breathTimer);
  if (state.walkInterval) clearInterval(state.walkInterval);

  Object.assign(state, {
    stressLevel: null, stressTier: null, trigger: null, strategy: null,
    startTime: null, breathPhase: 0, breathCycles: 0, breathTimer: null,
    groundingStep: 0, tappingStep: 0, sighStep: 0, walkInterval: null
  });

  document.querySelectorAll('.stress-pip, .trigger-chip, .emotion-chip, .strategy-card')
    .forEach(el => el.classList.remove('selected'));

  document.getElementById('postPipBlock').style.display = 'none';
  document.getElementById('triggerBlock').style.display = 'none';
  document.getElementById('ctaBlock0').style.display    = 'none';

  document.getElementById('startBreath').style.display  = 'inline-flex';
  document.getElementById('skipBreath').style.display   = 'none';
  document.getElementById('breathInstruction').textContent = 'Press start when ready';
  document.getElementById('breathCount').textContent = '';

  document.getElementById('cic-step-2').style.display = 'none';
  document.getElementById('winAffirmation').style.display = 'none';

  document.getElementById('walkCountdown').textContent = '60';
  document.getElementById('walkLabel').textContent = 'Press start and walk somewhere — anywhere.';
  document.getElementById('startWalk').style.display = 'inline-flex';
  document.getElementById('skipWalk').style.display  = 'none';

  const saveBtn = document.querySelector('.btn-save');
  if (saveBtn) {
    saveBtn.classList.remove('saved');
    saveBtn.disabled = false;
    saveBtn.innerHTML = '<span class="save-icon">↓</span> Save this for later';
  }

  goTo(0);
}

// ============================================================
// INIT
// ============================================================
goTo(0);
