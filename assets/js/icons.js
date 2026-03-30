const STROKE = "stroke-linecap='round' stroke-linejoin='round' stroke-width='1.8'";

const ICONS = {
  food: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h14c0 4.2-2.7 7-7 7s-7-2.8-7-7Z" fill="none" stroke="currentColor" ${STROKE}/><path d="M8 8c.3-1.9 1.4-3 3.3-3.5" fill="none" stroke="currentColor" ${STROKE}/><path d="M12 7c.2-1.6 1.2-2.8 3-3.4" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
  housing: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5" fill="none" stroke="currentColor" ${STROKE}/><path d="M6.5 10.5V19h11v-8.5" fill="none" stroke="currentColor" ${STROKE}/><path d="M10 19v-5h4v5" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
  "mental-health": `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-6.8-3.9-6.8-9.2A3.8 3.8 0 0 1 9 7c1.4 0 2.4.7 3 1.8.6-1.1 1.6-1.8 3-1.8a3.8 3.8 0 0 1 3.8 3.8C18.8 16.1 12 20 12 20Z" fill="none" stroke="currentColor" ${STROKE}/><path d="M8.6 12.2h2.2l1.1-2.2 1.3 4 1-1.8h1.2" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
  health: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" ${STROKE}/><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
  employment: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="11" rx="2.5" fill="none" stroke="currentColor" ${STROKE}/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" fill="none" stroke="currentColor" ${STROKE}/><path d="M4 12h16" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
  family: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="2.2" fill="none" stroke="currentColor" ${STROKE}/><circle cx="16" cy="9" r="2.2" fill="none" stroke="currentColor" ${STROKE}/><path d="M4.8 18c.3-2.5 1.8-4.2 3.2-4.2s2.9 1.7 3.2 4.2" fill="none" stroke="currentColor" ${STROKE}/><path d="M12.8 18c.3-2.5 1.8-4.2 3.2-4.2s2.9 1.7 3.2 4.2" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
  transportation: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="6.5" width="14" height="8" rx="2" fill="none" stroke="currentColor" ${STROKE}/><path d="M7 14.5v2.2M17 14.5v2.2M5 10.5h14" fill="none" stroke="currentColor" ${STROKE}/><circle cx="8" cy="17.5" r="1.2" fill="currentColor"/><circle cx="16" cy="17.5" r="1.2" fill="currentColor"/></svg>`,
  education: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5 12 5l8 3.5-8 3.5L4 8.5Z" fill="none" stroke="currentColor" ${STROKE}/><path d="M7 10.5v4.2c0 1.5 2.2 2.8 5 2.8s5-1.3 5-2.8v-4.2" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
  seniors: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6.5a2 2 0 1 1 4 0 2 2 0 0 1-4 0ZM12 9v4.3l-2 2.7M12 13.3l2.8 4.7M11 17H8" fill="none" stroke="currentColor" ${STROKE}/><path d="M16 18.2c.3-3.2-.4-5.7-2.1-7.4-1.2-1.1-2.5-1.6-4.2-1.6" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
  safety: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 6 6.5v4.8c0 4.2 2.6 6.7 6 8.7 3.4-2 6-4.5 6-8.7V6.5L12 4Z" fill="none" stroke="currentColor" ${STROKE}/><path d="m9.6 12 1.5 1.5 3.3-3.6" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
  search: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="5.5" fill="none" stroke="currentColor" ${STROKE}/><path d="m16 16 3.5 3.5" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
  map: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s5-5.1 5-9a5 5 0 1 0-10 0c0 3.9 5 9 5 9Z" fill="none" stroke="currentColor" ${STROKE}/><circle cx="12" cy="11" r="1.8" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.4 5.8 10.5 8a1.8 1.8 0 0 1 .2 2.1l-1 1.6a13.3 13.3 0 0 0 2.6 2.6l1.6-1a1.8 1.8 0 0 1 2.1.2l2.2 2.1a1.8 1.8 0 0 1 .2 2.5 4 4 0 0 1-3.4 1.4c-6.7-.5-12-5.8-12.5-12.5A4 4 0 0 1 5.9 5.6a1.8 1.8 0 0 1 2.5.2Z" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
  link: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14 14 10" fill="none" stroke="currentColor" ${STROKE}/><path d="M9 17H7a4 4 0 1 1 0-8h2" fill="none" stroke="currentColor" ${STROKE}/><path d="M15 7h2a4 4 0 1 1 0 8h-2" fill="none" stroke="currentColor" ${STROKE}/></svg>`,
};

export function iconMarkup(name) {
  return ICONS[name] || ICONS.link;
}
