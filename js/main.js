/* ==========================================================================
   MAIN APPLICATION ENTRY POINT // PHYSICS PASSION PROJECT (RW-2804)
   Coordinates navigation, Mermaid.js v10 Gantt rendering, interactive
   Research Mindmap, and Teacher Conferencing checkpoint persistence.
   ========================================================================== */

import { initNavigation } from './navigation.js';
import { ensureGanttRendered } from './gantt.js';
import { ensureMindmapVisible } from './mindmap.js';
import { initConferencing } from './conferencing.js';

function bootstrap() {
  initConferencing();
  initNavigation({
    onEnterPost3: () => ensureGanttRendered(),
    onEnterPost4: () => ensureMindmapVisible()
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
