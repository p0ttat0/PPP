/* ==========================================================================
   CONFERENCING MODULE // ADD, REMOVE, INLINE EDIT & LOCALSTORAGE PERSISTENCE
   ========================================================================== */

const STORAGE_KEY = 'ppp_conferencing_entries_v2';

const DEFAULT_CONFERENCES = [
  {
    id: 'conf-1',
    title: 'Checkpoint 1: Topic Pivot & Driving Question Alignment',
    date: 'Oct 2026',
    phase: 'Secondary Research',
    status: 'Completed',
    feedback:
      'Reviewed the 6 candidate topics in Post 2 and evaluated the driving question against the Focus, Motivation, Direction, and Depth guidelines. Shifted away from a narrow precession lab trial toward Reaction Wheel Physics and broader Rotational Dynamics, using the Self-Balancing Cube as the centerpiece physical demonstration and hook.',
    actions:
      '• Lock driving question: "How do reaction wheels harness rotational physics to stabilize an unstable system like a self-balancing cube?"\n• Begin secondary research on moment of inertia (I), angular momentum exchange (L = Iω), reaction torque (τ = −Iα), and ESP32 + SimpleFOCmini specs.'
  },
  {
    id: 'conf-2',
    title: 'Checkpoint 2: Rotational Physics Research & Cube BOM Review',
    date: 'Nov 10, 2026',
    phase: 'Secondary Research',
    status: 'In Progress',
    feedback:
      'Strong synthesis of reaction wheel mechanics, wheel saturation, and broader rotational physics connections (Hubble/JWST, flywheel energy storage, Hedgehog rovers, and CMGs). Ensure the 3D-printed reaction wheel concentrates stainless steel M3 mass near the outer rim to maximize I per gram.',
    actions:
      '• Finalize rim-weighted reaction wheel and cube frame CAD in Onshape.\n• Confirm 220KV 2804 brushless motor, SimpleFOCmini, ICM-20948 IMU, and MT6701 magnetic encoder delivery dates.'
  },
  {
    id: 'conf-3',
    title: 'Checkpoint 3: Cube Assembly, PID Tuning & Telemetry Check',
    date: 'Dec 4, 2026',
    phase: 'Primary Research',
    status: 'Scheduled',
    feedback:
      'Upcoming conference to inspect 3D-printed cube rigidity, closed-loop SimpleFOC torque response, and live ESP32 serial telemetry showing tilt angle θ(t) and wheel RPM ω(t) during disturbance recovery.',
    actions:
      '• Tune PID balance gains so the cube cleanly catches gentle taps without premature wheel saturation.\n• Capture clear demonstration clips connecting live cube behavior to τ_cube = −Iα and conservation of angular momentum.'
  },
  {
    id: 'conf-4',
    title: 'Checkpoint 4: Physics Breakdown & Trifold Presentation Review',
    date: 'Dec 22, 2026',
    phase: 'Deliverables',
    status: 'Scheduled',
    feedback:
      'Final review of the trifold layout, presentation script, and how the live self-balancing cube demo hooks the audience into broader rotational physics and real-world engineering impact.',
    actions:
      '• Pair live ESP32 telemetry graphs with clear visual explanations of I, L, τ, and wheel saturation.\n• Rehearse presentation script integrating the cube demonstration.'
  }
];

function getPhaseTagClass(phase) {
  if (phase === 'Secondary Research') return 'phase-sr';
  if (phase === 'Primary Research') return 'phase-pr';
  return 'phase-del';
}

function getStatusTagClass(status) {
  if (status === 'Completed') return 'phase-del';
  if (status === 'In Progress') return 'phase-sr';
  return 'phase-pr';
}

/**
 * HTML entity escaping utility to safely render text inside container.innerHTML
 * without breaking DOM hierarchy or exposing XSS vulnerabilities.
 */
function escapeHtml(str) {
  if (typeof str !== 'string') return String(str ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function initConferencing() {
  const container = document.getElementById('conf-cards-container');
  const newConfForm = document.getElementById('new-conf-form');
  const addConfBtn = document.getElementById('add-conf-btn');
  const cancelConfBtn = document.getElementById('cancel-conf-btn');
  const saveConfBtn = document.getElementById('save-conf-btn');
  const toggleEditBtn = document.getElementById('toggle-edit-conf-btn');
  const editBtnLabel = document.getElementById('edit-btn-label');

  if (!container) return;

  let confEntries = [];
  let isEditingInline = false;

  function loadConferences() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        confEntries = [...DEFAULT_CONFERENCES];
        return;
      }
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0 && parsed.every(entry => entry && typeof entry === 'object')) {
        confEntries = parsed.filter(Boolean);
      } else {
        confEntries = [...DEFAULT_CONFERENCES];
      }
    } catch {
      confEntries = [...DEFAULT_CONFERENCES];
    }
  }

  function saveConferences() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(confEntries));
    } catch (err) {
      console.warn('Could not persist to localStorage:', err);
    }
  }

  function renderConferences() {
    if (confEntries.length === 0) {
      container.innerHTML = `
        <div class="chassis-module" style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--ink-muted);">
          <p>No conference records logged. Press <strong>"+ Add Conference"</strong> above to create a checkpoint entry.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = confEntries
      .map(
        (entry, idx) => `
        <article class="chassis-module calibration-log-card ziggurat-bracket-frame" data-idx="${idx}">
          <svg class="zig-bracket zig-tl" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M0 0 H24 V4 H16 V10 H8 V18 H4 V24 H0 Z" fill="var(--brass-primary)" stroke="var(--brass-deep)" stroke-width="0.5"/>
          </svg>
          <svg class="zig-bracket zig-tr" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M24 0 H0 V4 H8 V10 H16 V18 H20 V24 H24 Z" fill="var(--brass-primary)" stroke="var(--brass-deep)" stroke-width="0.5"/>
          </svg>
          <svg class="zig-bracket zig-bl" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M0 24 H24 V20 H16 V14 H8 V6 H4 V0 H0 Z" fill="var(--brass-primary)" stroke="var(--brass-deep)" stroke-width="0.5"/>
          </svg>
          <svg class="zig-bracket zig-br" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M24 24 H0 V20 H8 V14 H16 V6 H20 V0 H24 Z" fill="var(--brass-primary)" stroke="var(--brass-deep)" stroke-width="0.5"/>
          </svg>

          <div class="module-header-strip">
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <span class="ms-code">REC-0${idx + 1}</span>
              <span class="phase-tag ${getPhaseTagClass(entry.phase)}">${escapeHtml(entry.phase)}</span>
              <span class="ms-dates" style="display: inline;" contenteditable="${isEditingInline}" data-field="date" data-idx="${idx}">${escapeHtml(entry.date)}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <span class="phase-tag ${getStatusTagClass(entry.status)}">${escapeHtml(entry.status)}</span>
              <button type="button" class="btn-remove-conf tactile-action-btn danger" data-delete-idx="${idx}" title="Remove this calibration record">
                <span>Remove</span>
              </button>
            </div>
          </div>

          <div class="conf-log-body">
            <div class="engraved-serial-plate" style="margin-bottom: 8px;">
              <div class="hex-screw"></div>
              <div class="plate-text-group">
                <span class="plate-title">INSPECTION CHECKPOINT // MODEL RW-2804</span>
                <span class="plate-serial">CAL-REC-0${idx + 1} // PHASE: ${escapeHtml(entry.phase).toUpperCase()} // STATUS: ${escapeHtml(entry.status).toUpperCase()}</span>
              </div>
              <div class="hex-screw"></div>
            </div>

            <h3 class="conf-log-title" contenteditable="${isEditingInline}" data-field="title" data-idx="${idx}">${escapeHtml(entry.title)}</h3>

            <div class="rule-double-brass thin with-diamond"></div>

            <div class="vfd-window conf-box">
              <div class="conf-box-label">
                <span>TEACHER FEEDBACK &amp; OBSERVATIONS</span>
                ${isEditingInline ? '<span class="glow-cyan">[INLINE EDIT ACTIVE]</span>' : ''}
              </div>
              <div class="conf-box-text" contenteditable="${isEditingInline}" data-field="feedback" data-idx="${idx}">${escapeHtml(entry.feedback)}</div>
            </div>

            <div class="vfd-window conf-box">
              <div class="conf-box-label">
                <span>STUDENT ACTION ITEMS &amp; NEXT STEPS</span>
                ${isEditingInline ? '<span class="glow-cyan">[INLINE EDIT ACTIVE]</span>' : ''}
              </div>
              <div class="conf-box-text" contenteditable="${isEditingInline}" data-field="actions" data-idx="${idx}">${escapeHtml(entry.actions)}</div>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    container.querySelectorAll('.btn-remove-conf').forEach(btn => {
      btn.addEventListener('click', () => {
        const removeIdx = Number(btn.dataset.deleteIdx);
        confEntries.splice(removeIdx, 1);
        saveConferences();
        renderConferences();
      });
    });

    container.querySelectorAll('[contenteditable="true"]').forEach(el => {
      el.addEventListener('blur', () => {
        const idx = Number(el.dataset.idx);
        const field = el.dataset.field;
        if (confEntries[idx] && field) {
          let val = el.innerText.trim();
          if (!val) {
            if (field === 'title') val = `Checkpoint ${idx + 1}: Calibration Review`;
            else if (field === 'date') val = 'Nov 2026';
            else if (field === 'feedback') val = '[No feedback recorded]';
            else if (field === 'actions') val = '[No action items logged]';
            el.innerText = val;
          }
          confEntries[idx][field] = val;
          saveConferences();
        }
      });
    });
  }

  if (addConfBtn && newConfForm) {
    addConfBtn.addEventListener('click', () => {
      newConfForm.classList.add('open');
      document.getElementById('conf-title-input')?.focus();
    });
  }

  if (cancelConfBtn && newConfForm) {
    cancelConfBtn.addEventListener('click', () => {
      newConfForm.classList.remove('open');
    });
  }

  if (saveConfBtn && newConfForm) {
    saveConfBtn.addEventListener('click', () => {
      const titleInput = document.getElementById('conf-title-input');
      const dateInput = document.getElementById('conf-date-input');
      const phaseInput = document.getElementById('conf-phase-input');
      const statusInput = document.getElementById('conf-status-input');
      const feedbackInput = document.getElementById('conf-feedback-input');
      const actionsInput = document.getElementById('conf-actions-input');

      const title = titleInput.value.trim() || `Checkpoint ${confEntries.length + 1}: Conference Review`;
      const date = dateInput.value.trim() || 'Nov 2026';
      const phase = phaseInput.value;
      const status = statusInput.value;
      const feedback = feedbackInput.value.trim() || 'No teacher feedback notes entered yet.';
      const actions = actionsInput.value.trim() || '• Review experimental milestones.';

      confEntries.push({
        id: 'conf-' + Date.now(),
        title,
        date,
        phase,
        status,
        feedback,
        actions
      });

      saveConferences();
      renderConferences();

      titleInput.value = '';
      dateInput.value = '';
      feedbackInput.value = '';
      actionsInput.value = '';
      newConfForm.classList.remove('open');
    });
  }

  if (toggleEditBtn && editBtnLabel) {
    toggleEditBtn.addEventListener('click', () => {
      isEditingInline = !isEditingInline;
      editBtnLabel.textContent = isEditingInline ? 'Lock Inline Notes' : 'Edit Inline Notes';
      toggleEditBtn.classList.toggle('is-latched', isEditingInline);
      renderConferences();
    });
  }

  loadConferences();
  renderConferences();
}
