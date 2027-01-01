/* ==========================================================================
   MINDMAP MODULE // POST 4 INTERACTIVE RESEARCH MINDMAP
   Draggable VFD/Brass Nodes, Live SVG Connectors, Pan/Zoom & Jot-Note Dropdowns
   ========================================================================== */

const MINDMAP_NODES = [
  // CENTRAL ROOT
  {
    id: 'root',
    parentId: null,
    branch: 'core',
    tier: 'root',
    tag: 'DRIVING QUESTION',
    title: 'Reaction Wheel Physics & Broad Rotational Dynamics',
    badge: 'L = I·ω  |  τ_cube = −I·α',
    x: 820,
    y: 440,
    expanded: true,
    notes: [
      'Driving Question: "How do reaction wheels harness rotational physics to stabilize an unstable system like a self-balancing cube?"',
      'Core hook: A self-balancing cube stands upright on a corner or edge with zero external anchors by accelerating and braking internal rim-weighted flywheels.',
      'Broad scope: Connects moment of inertia (I), angular momentum (L), torque (τ = dL/dt), and rotational kinetic energy (K_rot) to spacecraft, flywheel energy storage, asteroid rovers, and CMGs.'
    ]
  },

  // BRANCH 1: CORE ROTATIONAL PHYSICS (Top-Left)
  {
    id: 'b-physics',
    parentId: 'root',
    branch: 'physics',
    tier: 'branch',
    tag: 'BRANCH 01',
    title: 'Core Rotational Physics & Equations',
    badge: 'I · ω · L · τ · K_rot',
    x: 420,
    y: 170,
    notes: [
      'Rotational twins of linear mass, velocity, momentum, force, impulse, and kinetic energy.',
      'Mass distribution (r²) is the design lever that governs stored angular momentum, energy density, and torque response.'
    ]
  },
  {
    id: 'p-inertia',
    parentId: 'b-physics',
    branch: 'physics',
    tier: 'leaf',
    tag: 'MASS DISTRIBUTION',
    title: 'Moment of Inertia (I)',
    badge: 'I = Σ m·r²',
    x: 70,
    y: 35,
    notes: [
      'Rotational version of mass: measures resistance to starting, stopping, or changing spin (solid disk: ½mr²; hollow ring: mr²).',
      'Why r² dominates: mass at 2× radius moves 2× faster AND sits at 2× the lever arm, resisting spin changes 4× as strongly.',
      'Engineering payoff: rim-weighting a 3D-printed reaction wheel boosts I without adding heavy bulk to the cube frame.'
    ]
  },
  {
    id: 'p-momentum',
    parentId: 'b-physics',
    branch: 'physics',
    tier: 'leaf',
    tag: 'VECTORS',
    title: 'Angular Velocity (ω) & Momentum (L)',
    badge: 'L = I·ω  |  α = dω/dt',
    x: 70,
    y: 170,
    notes: [
      'ω (rad/s) points along the spin axle via the right-hand rule; α = dω/dt measures how rapidly spin speed changes.',
      'L = I·ω measures "rotational stubbornness" (Britannica Editors, n.d.): higher I stores more L at identical RPM.',
      'Because L is a vector, it changes whenever its magnitude (reaction wheel speed) OR direction (gyroscopic tilt) changes.'
    ]
  },
  {
    id: 'p-torque',
    parentId: 'b-physics',
    branch: 'physics',
    tier: 'leaf',
    tag: 'IMPULSE & ENERGY',
    title: 'Torque (τ), Impulse (J) & Energy (K_rot)',
    badge: 'τ = dL/dt  |  K = ½Iω²',
    x: 70,
    y: 305,
    notes: [
      'τ = r × F = I·α = dL/dt; angular impulse J = τ·Δt = ΔL delivers a rapid momentum kick during a hard brake (Moebs et al., 2016).',
      'Rotational kinetic energy K_rot = ½Iω² (doubling ω quadruples stored energy); power P = τ·ω.',
      'Torque along the spin axis changes wheel speed (reaction wheels); perpendicular torque redirects L (precession).'
    ]
  },
  {
    id: 'p-conservation',
    parentId: 'b-physics',
    branch: 'physics',
    tier: 'leaf',
    tag: 'CONSERVATION',
    title: 'Conservation of L & Inverted Pendulum',
    badge: 'τ_g = m·g·l·sin(θ)',
    x: 420,
    y: 35,
    notes: [
      'With zero net external torque (Στ_ext = 0), L_initial = L_final (Moebs et al., 2016; Britannica Editors, n.d.).',
      'Internal Newton\'s 3rd law: motor torque +τ on flywheel exerts −τ on cube frame (+L in wheel ↔ −L on cube).',
      'Unstable inverted pendulum: at θ = 0, lever arm is 0; past a critical tilt angle, τ_g exceeds max motor torque and the cube falls (Zaborniak et al., 2024).'
    ]
  },

  // BRANCH 2: REACTION WHEEL PHYSICS (Top-Right)
  {
    id: 'b-reaction',
    parentId: 'root',
    branch: 'reaction',
    tier: 'branch',
    tag: 'BRANCH 02',
    title: 'Reaction Wheel Physics (Core Mechanism)',
    badge: 'FIXED-AXIS MOMENTUM EXCHANGE',
    x: 1220,
    y: 170,
    notes: [
      'A reaction wheel sits on a fixed axle bolted to the cube frame—generating internal torque by accelerating or braking along one axis.',
      'No external air, ground friction, or gimbal tilting is needed to exert corrective torque on the cube body.'
    ]
  },
  {
    id: 'rw-torque',
    parentId: 'b-reaction',
    branch: 'reaction',
    tier: 'leaf',
    tag: 'NEWTON 3RD LAW',
    title: 'Acceleration (α) vs. Speed (ω)',
    badge: 'τ_cube = −I·α',
    x: 1550,
    y: 60,
    notes: [
      'BLDC stator coils push rotor magnets; flywheel inertia pushes back on the cube with τ_cube = −I·α (Gajamohan et al., 2013).',
      'To catch a clockwise tip, accelerate the wheel clockwise so the counterclockwise reaction kick lifts the cube upright (Zaborniak et al., 2024).',
      'Torque requires acceleration (α), not constant speed: 0 RPM can deliver peak torque, while steady 4,000 RPM (α = 0) gives zero torque.'
    ]
  },
  {
    id: 'rw-saturation',
    parentId: 'b-reaction',
    branch: 'reaction',
    tier: 'leaf',
    tag: 'MODES & LIMITS',
    title: 'Continuous PID, Braking Jump & Saturation',
    badge: 'RIM MASS DELAYS SATURATION',
    x: 1550,
    y: 220,
    notes: [
      'Continuous balance: PID/LQR smoothly varies α to cancel τ_g; hard-brake jump-up dumps stored L = I·ω in milliseconds to flip the cube upright (Gajamohan et al., 2013).',
      'Wheel saturation: fighting a persistent lean accelerates the motor until max RPM (back-EMF limit); once α = 0, torque vanishes and the cube falls (Zaborniak et al., 2024).',
      'Rim-weighted wheels raise I, giving a stronger braking kick AND smaller α = τ/I per N·m—delaying saturation.'
    ]
  },

  // BRANCH 3: BROADER ROTATIONAL CONNECTIONS (Middle-Left)
  {
    id: 'b-broader',
    parentId: 'root',
    branch: 'broader',
    tier: 'branch',
    tag: 'BRANCH 03',
    title: 'Broader Connections in Rotational Physics',
    badge: 'PRECESSION · FESS · NATURE',
    x: 420,
    y: 440,
    notes: [
      'The same vector law τ = dL/dt unifies reaction wheels, gyroscopic precession, flywheel energy storage, and everyday conservation of L.'
    ]
  },
  {
    id: 'br-precession',
    parentId: 'b-broader',
    branch: 'broader',
    tier: 'leaf',
    tag: 'DIRECTION OF L',
    title: 'Gyroscopic Precession & CMGs',
    badge: 'Ω_p = τ / (I·ω)',
    x: 70,
    y: 440,
    notes: [
      'Perpendicular torque tilts the direction of L 90° sideways (precession) with damped nodding wobble (nutation) (Britannica Editors, 2026).',
      'Control Moment Gyroscopes (CMGs) tilt a constant-speed flywheel in a gimbal for huge torque amplification; counter-rotating pairs cancel cross-axis twist (Romtrairat et al., 2019).',
      'In a 3-axis cube, body rotation while wheels spin introduces secondary gyroscopic coupling alongside primary reaction torque (Gajamohan et al., 2013).'
    ]
  },
  {
    id: 'br-flywheel',
    parentId: 'b-broader',
    branch: 'broader',
    tier: 'leaf',
    tag: 'ENERGY & NATURE',
    title: 'Flywheel Storage & Everyday Conservation',
    badge: 'K_rot = ½Iω²  |  I_i·ω_i = I_f·ω_f',
    x: 70,
    y: 590,
    notes: [
      'Flywheel Energy Storage Systems (FESS) use carbon-fiber rim rotors in vacuum on magnetic bearings to store clean grid energy at high ω (Xu et al., 2023).',
      'Everyday conservation of L: figure skaters & divers tuck to lower I and spin faster (K_rot rises via internal work); pulsars spin rapidly as stars collapse (Moebs et al., 2016).'
    ]
  },

  // BRANCH 4: SELF-BALANCING CUBE DEMO (Bottom-Left)
  {
    id: 'b-demo',
    parentId: 'root',
    branch: 'demo',
    tier: 'branch',
    tag: 'BRANCH 04',
    title: 'Self-Balancing Cube Demo & Hook',
    badge: 'ESP32 · SIMPLEFOC · BLDC',
    x: 420,
    y: 720,
    notes: [
      'Physical demonstration translating abstract rotational equations into an inspectable 3D-printed electromechanical build.'
    ]
  },
  {
    id: 'd-hardware',
    parentId: 'b-demo',
    branch: 'demo',
    tier: 'leaf',
    tag: 'HARDWARE STACK',
    title: 'Rim-Weighted Wheel & FOC Drivetrain',
    badge: '220KV 2804 · MT6701 · ICM-20948',
    x: 70,
    y: 735,
    notes: [
      'Onshape 3D-printed cube & flywheel placing M3 stainless steel mass near the outer rim (r = 68mm vs 36mm, +93.1% inertia surge).',
      '220KV 2804 low-cogging BLDC motor + SimpleFOCmini delivers smooth bidirectional reaction torque τ_cube = −I·α.',
      'MT6701 14-bit magnetic encoder tracks rotor ω and saturation; ICM-20948 9-axis IMU feeds tilt θ and dθ/dt to the ESP32 at ~1 kHz.'
    ]
  },
  {
    id: 'd-telemetry',
    parentId: 'b-demo',
    branch: 'demo',
    tier: 'leaf',
    tag: 'LIVE WALKTHROUGH',
    title: 'Live Balance, Tap Recovery & Telemetry',
    badge: 'θ(t) & ω(t) SERIAL PLOTS',
    x: 420,
    y: 865,
    notes: [
      'Tap disturbance demo: nudging the cube shows instant motor acceleration in the fall direction, opposing reaction kick, and recovery to θ = 0.',
      'Saturation demo: holding a slight off-center bias forces steady RPM ramp until max speed—making α = 0 torque collapse visible.',
      'Real-time ESP32 plots of Tilt Angle θ(t) and Wheel RPM ω(t) visually pair body lean with acceleration spikes (Zaborniak et al., 2024).'
    ]
  },

  // BRANCH 5: REAL-WORLD APPLICATIONS (Middle-Right)
  {
    id: 'b-apps',
    parentId: 'root',
    branch: 'apps',
    tier: 'branch',
    tag: 'BRANCH 05',
    title: 'Real-World Applications & Impact',
    badge: 'SPACE · CLEAN GRID · ROVERS · HEALTH',
    x: 1220,
    y: 440,
    notes: [
      'Rotational momentum exchange and rim-weighted inertia solve fuel, grid-sustainability, exploration, and safety challenges worldwide.'
    ]
  },
  {
    id: 'a-space',
    parentId: 'b-apps',
    branch: 'apps',
    tier: 'leaf',
    tag: 'AEROSPACE',
    title: 'Space Telescopes & Climate Satellites',
    badge: 'HUBBLE & JWST',
    x: 1550,
    y: 380,
    notes: [
      'In space there is no air to push off and thruster propellant limits mission life; Hubble & JWST use solar-powered, rim-weighted reaction wheels to point fuel-free (NASA, n.d.; 2024).',
      'Hubble holds a laser steady on a human hair 1 mile away using 4 reaction wheel assemblies + 19,200 RPM gyros (NASA, n.d.).',
      'Earth-observing satellites track wildfires, storms, and climate change cleanly for years.'
    ]
  },
  {
    id: 'a-fess',
    parentId: 'b-apps',
    branch: 'apps',
    tier: 'leaf',
    tag: 'CLEAN ENERGY',
    title: 'Grid Flywheel Energy Storage (FESS)',
    badge: 'RENEWABLE SMOOTHING',
    x: 1550,
    y: 525,
    notes: [
      'Wind and solar fluctuate second-by-second; chemical batteries degrade quickly under high-frequency grid stabilization.',
      'Flywheel banks spin composite rotors on magnetic bearings to absorb and release K_rot = ½Iω² in milliseconds with multi-decade cycle life (Xu et al., 2023).'
    ]
  },
  {
    id: 'a-rovers',
    parentId: 'b-apps',
    branch: 'apps',
    tier: 'leaf',
    tag: 'ROBOTICS & HEALTH',
    title: 'Hedgehog Rovers & Fall-Assist Packs',
    badge: 'JPL HEDGEHOG · SCISSORED CMGs',
    x: 1550,
    y: 670,
    notes: [
      'NASA JPL / Stanford Hedgehog cube rover uses 3 internal reaction wheels to hop and tumble across low-gravity asteroids with no "wrong side up" (Hockman et al., 2017).',
      'Wearable elder-care backpacks use scissored-pair counter-rotating CMGs to catch stumbles without locking joints, relying on rim-weighted I to stay lightweight (Romtrairat et al., 2019).'
    ]
  },

  // BRANCH 6: REFERENCES (Bottom-Right)
  {
    id: 'b-refs',
    parentId: 'root',
    branch: 'refs',
    tier: 'branch',
    tag: 'BRANCH 06',
    title: 'Research References (10 Sources)',
    badge: '5 MAINSTREAM // 5 ACADEMIC',
    x: 1220,
    y: 720,
    notes: [
      'Balanced 50/50 bibliography pairing 5 mainstream/NASA/OpenStax references with 5 peer-reviewed academic engineering papers.'
    ]
  },
  {
    id: 'r-mainstream',
    parentId: 'b-refs',
    branch: 'refs',
    tier: 'leaf',
    tag: 'MAINSTREAM & NASA',
    title: 'Physics & Observatory Sources (5)',
    badge: 'BRITANNICA · OPENSTAX · NASA',
    x: 840,
    y: 865,
    notes: [
      'Britannica Editors (n.d.). Angular momentum; Britannica Editors (2026). Precession.',
      'Moebs, W., Ling, S. J., & Sanny, J. (2016). 11.3 Conservation of angular momentum. OpenStax University Physics Vol. 1.',
      'NASA (n.d.). Pointing control — Hubble Space Telescope; NASA (2024). Webb FAQs.'
    ]
  },
  {
    id: 'r-academic',
    parentId: 'b-refs',
    branch: 'refs',
    tier: 'leaf',
    tag: 'PEER-REVIEWED',
    title: 'Academic Engineering Papers (5)',
    badge: 'CUBLI · FESS · HEDGEHOG · CMG',
    x: 1220,
    y: 865,
    notes: [
      'Gajamohan et al. (2013). The Cubli: A reaction wheel based 3D inverted pendulum (ECC 2013).',
      'Zaborniak, Patan, & Witczak (2024). Wheel-based inverted pendulum (Electronics, 13(3), 514).',
      'Xu et al. (2023). Flywheel energy storage systems review (Energies); Hockman et al. (2017). Internally-actuated rovers (J. Field Robotics); Romtrairat et al. (2019). Wearable CMGs (J. Biomech.).'
    ]
  }
];

const BRANCH_COLORS = {
  core: '#d4a853',
  physics: '#00f0d0',
  reaction: '#ff9f1c',
  broader: '#2ee57d',
  demo: '#38bdf8',
  apps: '#a78bfa',
  refs: '#f59e0b'
};

let mindmapInitialized = false;
let nodePositions = new Map();
let nodeElements = new Map();
let edgeElements = new Map();
let activeFilter = 'all';
let topZIndex = 10;

// Pan & Zoom state
let viewScale = 1;
let panX = 0;
let panY = 0;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getStageElements() {
  return {
    stage: document.getElementById('mindmap-stage'),
    world: document.getElementById('mindmap-world'),
    edgesSvg: document.getElementById('mindmap-edges'),
    nodesLayer: document.getElementById('mindmap-nodes'),
    zoomReadout: document.getElementById('mm-zoom-readout')
  };
}

function applyWorldTransform() {
  const { world, zoomReadout } = getStageElements();
  if (!world) return;
  world.style.transform = `translate(${panX}px, ${panY}px) scale(${viewScale})`;
  if (zoomReadout) {
    zoomReadout.textContent = `${Math.round(viewScale * 100)}%`;
  }
}

function computeFitTransform() {
  const { stage } = getStageElements();
  if (!stage) return;
  const rect = stage.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;

  if (rect.width < 640) {
    // Center on the root node at a readable mobile zoom; user can pan/zoom freely
    viewScale = 0.68;
    const rootCenterX = 986;
    const rootCenterY = 530;
    panX = Math.round(rect.width / 2 - rootCenterX * viewScale);
    panY = Math.round(rect.height / 2 - rootCenterY * viewScale);
    applyWorldTransform();
    return;
  }

  // World bounding box across default node layout (~1920 x 1060)
  const worldW = 1900;
  const worldH = 1060;
  const pad = 28;
  const scaleX = (rect.width - pad * 2) / worldW;
  const scaleY = (rect.height - pad * 2) / worldH;
  viewScale = Math.max(0.28, Math.min(1.05, Math.min(scaleX, scaleY)));
  panX = Math.round((rect.width - worldW * viewScale) / 2);
  panY = Math.round((rect.height - worldH * viewScale) / 2);
  applyWorldTransform();
}

function getNodeCenter(id) {
  const pos = nodePositions.get(id);
  const el = nodeElements.get(id);
  if (!pos || !el) return { x: 0, y: 0 };
  const w = el.offsetWidth || 260;
  const h = el.offsetHeight || 96;
  return {
    x: pos.x + w / 2,
    y: pos.y + h / 2
  };
}

function updateEdges() {
  MINDMAP_NODES.forEach(node => {
    if (!node.parentId) return;
    const pathEl = edgeElements.get(node.id);
    if (!pathEl) return;

    const p1 = getNodeCenter(node.parentId);
    const p2 = getNodeCenter(node.id);
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const c1x = p1.x + dx * 0.45;
    const c1y = p1.y;
    const c2x = p2.x - dx * 0.45;
    const c2y = p2.y;

    pathEl.setAttribute('d', `M ${p1.x} ${p1.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`);
  });
}

function applyBranchFilter(branchKey) {
  activeFilter = branchKey || 'all';
  const filterBtns = document.querySelectorAll('.mm-branch-btn[data-branch-filter]');
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.branchFilter === activeFilter);
  });

  MINDMAP_NODES.forEach(node => {
    const el = nodeElements.get(node.id);
    const edgeEl = edgeElements.get(node.id);
    const isMatch =
      activeFilter === 'all' ||
      node.branch === 'core' ||
      node.branch === activeFilter;

    if (el) {
      el.classList.toggle('mm-dimmed', !isMatch);
    }
    if (edgeEl) {
      edgeEl.classList.toggle('mm-edge-dimmed', !isMatch);
    }
  });
}

function setAllDropdowns(open) {
  MINDMAP_NODES.forEach(node => {
    const el = nodeElements.get(node.id);
    if (!el) return;
    const toggleBtn = el.querySelector('.mm-toggle-btn');
    const dropdown = el.querySelector('.mm-dropdown');
    el.classList.toggle('is-open', open);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', String(open));
      const labelSpan = toggleBtn.querySelector('.mm-toggle-label');
      if (labelSpan) labelSpan.textContent = open ? 'HIDE NOTES' : `NOTES (${node.notes.length})`;
    }
    if (dropdown) {
      dropdown.hidden = !open;
    }
  });
  requestAnimationFrame(updateEdges);
}

function resetNodeLayout() {
  MINDMAP_NODES.forEach(node => {
    nodePositions.set(node.id, { x: node.x, y: node.y });
    const el = nodeElements.get(node.id);
    if (el) {
      el.style.left = `${node.x}px`;
      el.style.top = `${node.y}px`;
    }
  });
  computeFitTransform();
  requestAnimationFrame(updateEdges);
}

function createNodeElement(node) {
  const el = document.createElement('article');
  el.className = `mm-node mm-tier-${node.tier} mm-branch-${node.branch}${node.expanded ? ' is-open' : ''}`;
  el.dataset.nodeId = node.id;
  el.dataset.branch = node.branch;
  el.style.left = `${node.x}px`;
  el.style.top = `${node.y}px`;
  el.style.setProperty('--mm-accent', BRANCH_COLORS[node.branch] || '#d4a853');

  const notesHtml = node.notes
    .map(note => `<li>${escapeHtml(note)}</li>`)
    .join('');

  el.innerHTML = `
    <div class="mm-node-head" title="Drag to reposition node">
      <div class="mm-node-meta">
        <span class="mm-node-tag">${escapeHtml(node.tag)}</span>
        <span class="mm-drag-grip" aria-hidden="true">:: DRAG</span>
      </div>
      <h3 class="mm-node-title">${escapeHtml(node.title)}</h3>
      <div class="mm-node-footer-row">
        <span class="mm-node-badge">${escapeHtml(node.badge)}</span>
        <button type="button" class="mm-toggle-btn" aria-expanded="${node.expanded ? 'true' : 'false'}" aria-controls="mm-drop-${node.id}">
          <span class="mm-toggle-label">${node.expanded ? 'HIDE NOTES' : `NOTES (${node.notes.length})`}</span>
          <span class="mm-chevron" aria-hidden="true">&#9662;</span>
        </button>
      </div>
    </div>
    <div id="mm-drop-${node.id}" class="mm-dropdown" ${node.expanded ? '' : 'hidden'}>
      <ul class="mm-notes-list">
        ${notesHtml}
      </ul>
    </div>
  `;

  // Dropdown toggle handler
  const toggleBtn = el.querySelector('.mm-toggle-btn');
  const dropdown = el.querySelector('.mm-dropdown');
  toggleBtn.addEventListener('click', e => {
    e.stopPropagation();
    const isOpen = !el.classList.contains('is-open');
    el.classList.toggle('is-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    const labelSpan = toggleBtn.querySelector('.mm-toggle-label');
    if (labelSpan) labelSpan.textContent = isOpen ? 'HIDE NOTES' : `NOTES (${node.notes.length})`;
    dropdown.hidden = !isOpen;
    el.style.zIndex = String(++topZIndex);
    requestAnimationFrame(updateEdges);
  });

  // Draggable node via Pointer Events (supports mouse + touch)
  let dragging = false;
  let startClientX = 0;
  let startClientY = 0;
  let startNodeX = 0;
  let startNodeY = 0;

  el.addEventListener('pointerdown', e => {
    if (e.target.closest('.mm-toggle-btn') || e.target.closest('.mm-dropdown')) {
      return;
    }
    e.stopPropagation();
    dragging = true;
    startClientX = e.clientX;
    startClientY = e.clientY;
    const pos = nodePositions.get(node.id);
    startNodeX = pos.x;
    startNodeY = pos.y;
    el.classList.add('is-dragging');
    el.style.zIndex = String(++topZIndex);
    if (el.setPointerCapture) {
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture errors in synthetic test environments
      }
    }
  });

  el.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = (e.clientX - startClientX) / viewScale;
    const dy = (e.clientY - startClientY) / viewScale;
    const nextX = Math.round(startNodeX + dx);
    const nextY = Math.round(startNodeY + dy);
    nodePositions.set(node.id, { x: nextX, y: nextY });
    el.style.left = `${nextX}px`;
    el.style.top = `${nextY}px`;
    updateEdges();
  });

  const endDrag = e => {
    if (!dragging) return;
    dragging = false;
    el.classList.remove('is-dragging');
    if (el.releasePointerCapture && e.pointerId !== undefined) {
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }
  };

  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', endDrag);

  return el;
}

function bindCanvasPanAndZoom() {
  const { stage } = getStageElements();
  if (!stage) return;

  let panning = false;
  let startX = 0;
  let startY = 0;
  let startPanX = 0;
  let startPanY = 0;

  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('.mm-node')) return;
    panning = true;
    startX = e.clientX;
    startY = e.clientY;
    startPanX = panX;
    startPanY = panY;
    stage.classList.add('is-panning');
    if (stage.setPointerCapture) {
      try {
        stage.setPointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }
  });

  stage.addEventListener('pointermove', e => {
    if (!panning) return;
    panX = Math.round(startPanX + (e.clientX - startX));
    panY = Math.round(startPanY + (e.clientY - startY));
    applyWorldTransform();
  });

  const endPan = e => {
    if (!panning) return;
    panning = false;
    stage.classList.remove('is-panning');
    if (stage.releasePointerCapture && e.pointerId !== undefined) {
      try {
        stage.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }
  };

  stage.addEventListener('pointerup', endPan);
  stage.addEventListener('pointercancel', endPan);

  // Ctrl + Wheel or direct Wheel zoom on stage
  stage.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      const rect = stage.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const prevScale = viewScale;
      const factor = e.deltaY < 0 ? 1.1 : 0.91;
      viewScale = Math.max(0.25, Math.min(1.6, viewScale * factor));
      const ratio = viewScale / prevScale;
      panX = Math.round(mx - (mx - panX) * ratio);
      panY = Math.round(my - (my - panY) * ratio);
      applyWorldTransform();
    },
    { passive: false }
  );
}

function bindToolbarControls() {
  const filterBtns = document.querySelectorAll('.mm-branch-btn[data-branch-filter]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => applyBranchFilter(btn.dataset.branchFilter));
  });

  const expandBtn = document.getElementById('mm-expand-all-btn');
  const collapseBtn = document.getElementById('mm-collapse-all-btn');
  const resetBtn = document.getElementById('mm-reset-layout-btn');
  const zoomInBtn = document.getElementById('mm-zoom-in-btn');
  const zoomOutBtn = document.getElementById('mm-zoom-out-btn');

  if (expandBtn) expandBtn.addEventListener('click', () => setAllDropdowns(true));
  if (collapseBtn) collapseBtn.addEventListener('click', () => setAllDropdowns(false));
  if (resetBtn) resetBtn.addEventListener('click', () => resetNodeLayout());
  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', () => {
      viewScale = Math.min(1.6, +(viewScale + 0.12).toFixed(2));
      applyWorldTransform();
    });
  }
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', () => {
      viewScale = Math.max(0.25, +(viewScale - 0.12).toFixed(2));
      applyWorldTransform();
    });
  }
}

export function initMindmap() {
  if (mindmapInitialized) return;
  const { stage, edgesSvg, nodesLayer } = getStageElements();
  if (!stage || !edgesSvg || !nodesLayer) return;

  nodesLayer.innerHTML = '';
  edgesSvg.innerHTML = '';
  nodePositions.clear();
  nodeElements.clear();
  edgeElements.clear();

  // Build SVG connector edges
  MINDMAP_NODES.forEach(node => {
    nodePositions.set(node.id, { x: node.x, y: node.y });
    if (node.parentId) {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('class', `mm-edge mm-edge-${node.branch}`);
      path.setAttribute('stroke', BRANCH_COLORS[node.branch] || '#d4a853');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke-width', node.tier === 'branch' ? '2.5' : '1.7');
      edgesSvg.appendChild(path);
      edgeElements.set(node.id, path);
    }
  });

  // Build draggable HTML nodes
  MINDMAP_NODES.forEach(node => {
    const el = createNodeElement(node);
    nodesLayer.appendChild(el);
    nodeElements.set(node.id, el);
  });

  bindCanvasPanAndZoom();
  bindToolbarControls();
  applyBranchFilter('all');

  window.addEventListener('resize', () => {
    const post4 = document.getElementById('view-post4');
    if (post4 && post4.classList.contains('active')) {
      computeFitTransform();
      requestAnimationFrame(updateEdges);
    }
  });

  mindmapInitialized = true;
}

export function ensureMindmapVisible() {
  if (!mindmapInitialized) {
    initMindmap();
  }
  requestAnimationFrame(() => {
    computeFitTransform();
    updateEdges();
  });
}
