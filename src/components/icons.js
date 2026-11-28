/* =====================================================================
   ICONS.JS — petites icônes SVG au trait fin
   Toutes décoratives : aria-hidden="true".
   ===================================================================== */

const svg = (paths, className = 'btn__icon') =>
  `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;

export const icons = {
  calendar: svg('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  download: svg('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
  phone: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
  flip: svg('<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>'),
  chevron: svg('<path d="M6 9l6 6 6-6"/>', 'icon-chevron'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 'icon-check'),
  bell: svg('<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/>', 'icon-bell'),
  search: svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', 'icon-search'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>', 'icon-close'),
};

// Icônes supplémentaires
icons.plus = svg('<path d="M12 5v14M5 12h14"/>', 'icon-plus');
icons.mail = svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>');
icons.linkedin = svg('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-7M12 13a3 3 0 0 1 6 0v4"/>');
icons.pen = svg('<path d="M4 20l4-1L19 8a2.1 2.1 0 0 0-3-3L5 16z"/><path d="M14 7l3 3"/>');
icons.arrow = svg('<path d="M5 12h14M13 6l6 6-6 6"/>');
icons.copy = svg('<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>');
icons.external = svg('<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>');
