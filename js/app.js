// =========================================================================
// 1. INLINE SVG ICONS
// =========================================================================
const ICONS = {
  copy: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  mapPin: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  plane: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`,
  bus: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 11h18"/><path d="M7 20v-3"/><path d="M17 20v-3"/><circle cx="7.5" cy="14" r="1"/><circle cx="16.5" cy="14" r="1"/></svg>`,
  external: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  hotel: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v16"/><path d="M9 9h2"/><path d="M13 9h2"/><path d="M9 13h2"/><path d="M13 13h2"/><path d="M10 21v-4h4v4"/></svg>`,
  clock: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`,
  chevLeft: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
  chevRight: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  chevDown: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  check: `<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  alert: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  luggage: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="7" width="12" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="16"/><line x1="14" y1="11" x2="14" y2="16"/></svg>`,
  wifi: `<svg class="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
  refresh: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  trash: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  compass: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  zoomIn: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
  checklist: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 10l2 2 4-4"/><line x1="8" y1="16" x2="16" y2="16"/></svg>`,
  sun: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  moon: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  calc: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="10" y2="15"/><line x1="14" y1="15" x2="16" y2="15"/></svg>`,
  phone: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  taxi: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2h4"/><path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"/><path d="M7 14h.01"/><path d="M17 14h.01"/><rect width="18" height="8" x="3" y="10" rx="2"/><path d="M5 18v2"/><path d="M19 18v2"/></svg>`,
  wallet: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>`,
  printer: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
  note: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
  bookOpen: `<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  sparkle: `<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 10.7l-5 3.6L16.9 20 12 16.5 7.1 20 9 14.3l-5-3.6 6.1-1.9L12 3z"/></svg>`
};

// =========================================================================
// 7. STATE & PERSISTENCE (WITH WALLET, NOTES, RATES, DARK MODE)
// =========================================================================
const KEY_CHECKLIST = 'gn_ee_checklist_v7';
const KEY_FONT = 'gn_ee_font_v6';
const KEY_THEME = 'gn_ee_theme_v7';
const KEY_DAY = 'gn_ee_day_v6';
const KEY_MAP_ENGINE = 'gn_ee_map_engine_v6';
const KEY_WALLET = 'gn_ee_wallet_v7';
const KEY_NOTES = 'gn_ee_notes_v7';
const KEY_RATES = 'gn_ee_rates_v7';
const KEY_COLLAPSE = 'gn_ee_collapse_v8';
const KEY_PILGRIMAGE_READ = 'gn_ee_pilgrimage_read_v1';

const state = {
  activeTab: 'home',
  selectedDay: 2,
  mapEngine: 'svg',
  mapMode: 'focus',
  mapCollapsedMobile: false,
  checklistFilter: 'all',
  guideSection: 'pilgrimage', // 'pilgrimage' | 'hotels' | 'currency' | 'sos' | 'wallet' | 'baggage' | 'tips' | 'offline'
  phraseLang: 'de',
  fontSize: 'normal',
  theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  lastCheckedAt: null,
  checklist: [],
  wallet: { pnr: '', seat: '', room: '', leaderName: '', leaderPhone: '', busNo: '', insurance: '' },
  notes: {},
  collapsed: {},
  pilgrimageRead: {},
  expandedQuotes: {},
  currency: { code: 'EUR', amount: '20', dir: 'toKRW', addTip: false, rates: { EUR: 1520, HUF: 3.85, CZK: 60.5 }, updatedAt: '오프라인 기준 환율' },
  modalAttrId: null,
  modalSpeechId: null,
  speechTab: 'summary',
  noticeTab: 'must',
  lastFocusedEl: null,
  openOverlays: []
};

let leafletMap = null;
let mapRenderToken = 0;

function loadState() {
  try {
    const saved = localStorage.getItem(KEY_CHECKLIST) || localStorage.getItem('gn_ee_checklist_v6') || localStorage.getItem('gn_ee_checklist_v5');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length) {
        // Non-destructive migration: preserve checked status + custom items, sync updated built-in copy & add new built-in items
        const savedById = {};
        parsed.forEach(i => { savedById[i.id] = i; });
        const customItems = parsed.filter(i => i.category === 'custom');
        const syncedDefaults = CHECKLIST_DEFAULT.map(def => {
          const prev = savedById[def.id];
          return { ...def, checked: prev ? Boolean(prev.checked) : false };
        });
        state.checklist = [...syncedDefaults, ...customItems];
      } else {
        state.checklist = JSON.parse(JSON.stringify(CHECKLIST_DEFAULT));
      }
    } else {
      state.checklist = JSON.parse(JSON.stringify(CHECKLIST_DEFAULT));
    }
    const savedFont = localStorage.getItem(KEY_FONT) || localStorage.getItem('gn_ee_font_v5');
    if (['normal', 'large', 'xlarge'].includes(savedFont)) state.fontSize = savedFont;
    const savedEngine = localStorage.getItem(KEY_MAP_ENGINE);
    if (['svg', 'leaflet'].includes(savedEngine)) state.mapEngine = savedEngine;

    const savedWallet = localStorage.getItem(KEY_WALLET);
    if (savedWallet) state.wallet = { ...state.wallet, ...JSON.parse(savedWallet) };

    const savedNotes = localStorage.getItem(KEY_NOTES);
    if (savedNotes) state.notes = JSON.parse(savedNotes) || {};

    const savedRates = localStorage.getItem(KEY_RATES);
    if (savedRates) {
      const r = JSON.parse(savedRates);
      if (r && r.rates) state.currency.rates = { ...state.currency.rates, ...r.rates };
      if (r && r.updatedAt) state.currency.updatedAt = r.updatedAt;
    }

    const savedCollapse = localStorage.getItem(KEY_COLLAPSE);
    if (savedCollapse) state.collapsed = JSON.parse(savedCollapse) || {};

    const savedPilgrimageRead = localStorage.getItem(KEY_PILGRIMAGE_READ);
    if (savedPilgrimageRead) state.pilgrimageRead = JSON.parse(savedPilgrimageRead) || {};

    // Auto-select live European trip day if currently inside Jan 5–14, 2027
    const liveStatus = getTripStatus();
    if (liveStatus.inTrip && liveStatus.currentDay) {
      state.selectedDay = liveStatus.currentDay;
    } else {
      const savedDay = parseInt(localStorage.getItem(KEY_DAY) || localStorage.getItem('gn_ee_day_v5'), 10);
      if (savedDay >= 1 && savedDay <= 10) state.selectedDay = savedDay;
    }
  } catch (e) {
    state.checklist = JSON.parse(JSON.stringify(CHECKLIST_DEFAULT));
  }
}

function saveChecklist() {
  try { localStorage.setItem(KEY_CHECKLIST, JSON.stringify(state.checklist)); } catch (e) {}
}
function saveWallet() {
  try { localStorage.setItem(KEY_WALLET, JSON.stringify(state.wallet)); } catch (e) {}
}
function saveNotes() {
  try { localStorage.setItem(KEY_NOTES, JSON.stringify(state.notes)); } catch (e) {}
}
function saveRates() {
  try { localStorage.setItem(KEY_RATES, JSON.stringify({ rates: state.currency.rates, updatedAt: state.currency.updatedAt })); } catch (e) {}
}
function saveCollapse() {
  try { localStorage.setItem(KEY_COLLAPSE, JSON.stringify(state.collapsed)); } catch (e) {}
}
function savePilgrimageRead() {
  try { localStorage.setItem(KEY_PILGRIMAGE_READ, JSON.stringify(state.pilgrimageRead)); } catch (e) {}
}
function togglePilgrimageRead(storyId) {
  const next = !state.pilgrimageRead[storyId];
  state.pilgrimageRead[storyId] = next;
  savePilgrimageRead();
  render();
  showToast(next ? '성지순례 구간 묵상 완료로 기록했습니다.' : '묵상 완료 표시를 해제했습니다.');
}
function toggleTimelineQuote(tlId) {
  state.expandedQuotes[tlId] = !state.expandedQuotes[tlId];
  const el = document.getElementById(`tl-quote-wrap-${tlId}`);
  const t = PILGRIMAGE_TIMELINE.find(x => x.id === tlId);
  if (!el || !t || !t.quote) return;
  const expanded = Boolean(state.expandedQuotes[tlId]);
  el.innerHTML = renderTimelineQuoteInner(t, expanded);
}

function isSectionOpen(key, defaultOpen) {
  if (Object.prototype.hasOwnProperty.call(state.collapsed, key)) {
    return !state.collapsed[key];
  }
  return defaultOpen;
}

function toggleCollapsible(key) {
  const body = document.getElementById(`col-body-${key}`);
  const summary = document.getElementById(`col-sum-${key}`);
  const chev = document.getElementById(`col-chev-${key}`);
  const lbl = document.getElementById(`col-lbl-${key}`);
  const btn = document.getElementById(`col-btn-${key}`);
  if (!body) return;
  const nextOpen = body.classList.contains('hidden');
  state.collapsed[key] = !nextOpen;
  saveCollapse();
  body.classList.toggle('hidden', !nextOpen);
  if (summary) summary.classList.toggle('hidden', nextOpen);
  if (chev) chev.classList.toggle('rotate-180', nextOpen);
  if (lbl) lbl.textContent = nextOpen ? '접기' : '펼치기';
  if (btn) btn.setAttribute('aria-expanded', String(nextOpen));
}

function renderCollapsibleCard({ key, titleHtml, badgeHtml, summaryText, defaultOpen, bodyHtml, cardClass }) {
  const open = isSectionOpen(key, defaultOpen);
  return `
    <section class="${cardClass || 'bg-surface border border-border rounded-2xl shadow-card'} overflow-hidden">
      <button type="button" id="col-btn-${key}" onclick="toggleCollapsible('${key}')" aria-expanded="${open}"
        class="w-full text-left p-4 xs:p-5 flex items-start justify-between gap-2.5 hover:bg-bg/40 transition-colors focus:outline-none">
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex flex-wrap items-center gap-2">
            ${titleHtml}
            ${badgeHtml || ''}
          </div>
          <div id="col-sum-${key}" class="${open ? 'hidden' : 'block'} text-xs text-sub font-medium truncate">${escapeHtml(summaryText)}</div>
        </div>
        <span class="shrink-0 min-h-[30px] px-2.5 py-1 rounded-lg bg-bg border border-border text-[11px] font-bold text-sub inline-flex items-center gap-0.5 mt-0.5">
          <span id="col-lbl-${key}">${open ? '접기' : '펼치기'}</span>
          <span id="col-chev-${key}" class="transition-transform ${open ? 'rotate-180' : ''}">${ICONS.chevDown}</span>
        </span>
      </button>
      <div id="col-body-${key}" class="${open ? 'block' : 'hidden'} px-4 xs:px-5 pb-4 xs:pb-5 pt-0.5 space-y-3">
        ${bodyHtml}
      </div>
    </section>
  `;
}

// =========================================================================
// 8. EXACT TIMEZONE ENGINE (Intl Europe/Berlin & Asia/Seoul — DST SAFE!)
// =========================================================================
function getZonedParts(timeZone, dateObj) {
  const d = dateObj || new Date();
  try {
    const fmt = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
      hour12: false
    });
    const parts = {};
    fmt.formatToParts(d).forEach(p => { parts[p.type] = p.value; });
    const h = parts.hour === '24' ? '00' : parts.hour;
    return {
      isoDate: `${parts.year}-${parts.month}-${parts.day}`,
      date: `${parts.month}.${parts.day}`,
      time: `${h}:${parts.minute}:${parts.second}`,
      hm: `${h}:${parts.minute}`,
      minutes: parseInt(h, 10) * 60 + parseInt(parts.minute, 10)
    };
  } catch (e) {
    const offset = timeZone === 'Asia/Seoul' ? 9 : 1;
    const t = new Date(d.getTime() + (d.getTimezoneOffset() + offset * 60) * 60000);
    const y = t.getFullYear();
    const mo = String(t.getMonth() + 1).padStart(2, '0');
    const da = String(t.getDate()).padStart(2, '0');
    const hh = String(t.getHours()).padStart(2, '0');
    const mi = String(t.getMinutes()).padStart(2, '0');
    const ss = String(t.getSeconds()).padStart(2, '0');
    return { isoDate: `${y}-${mo}-${da}`, date: `${mo}.${da}`, time: `${hh}:${mi}:${ss}`, hm: `${hh}:${mi}`, minutes: t.getHours() * 60 + t.getMinutes() };
  }
}

function getTripStatus() {
  const eu = getZonedParts('Europe/Berlin');
  const kr = getZonedParts('Asia/Seoul');
  const matchDay = ITINERARY.find(d => d.isoDate === eu.isoDate);
  if (matchDay) {
    // Find active & next event by European local time
    let currentEv = null;
    let nextEv = null;
    for (let i = 0; i < matchDay.events.length; i++) {
      const ev = matchDay.events[i];
      const [eh, em] = ev.time.split(':').map(Number);
      const evMin = eh * 60 + em;
      if (evMin <= eu.minutes) currentEv = ev;
      else if (!nextEv) nextEv = { ...ev, diffMin: evMin - eu.minutes };
    }
    return {
      inTrip: true,
      currentDay: matchDay.day,
      dayData: matchDay,
      currentEv,
      nextEv,
      label: `DAY ${matchDay.day}`,
      desc: '현지 성지순례 진행 중 (CET 기준)'
    };
  }
  // Compare ISO dates cleanly
  const startMs = Date.UTC(2027, 0, 5);
  const [ky, km, kd] = kr.isoDate.split('-').map(Number);
  const krMs = Date.UTC(ky, km - 1, kd);
  const diff = Math.round((startMs - krMs) / 86400000);
  if (diff > 0) return { inTrip: false, currentDay: null, daysUntil: diff, label: `D-${diff}`, desc: '출발까지 남은 일수' };
  if (diff === 0) return { inTrip: true, currentDay: 1, daysUntil: 0, dayData: ITINERARY[0], currentEv: ITINERARY[0].events[0], nextEv: ITINERARY[0].events[1], label: 'D-DAY', desc: '오늘 인천공항 출발' };
  return { inTrip: false, currentDay: null, daysUntil: diff, label: '성지순례 완료', desc: '소중한 동유럽 성지순례 마무리' };
}

function updateClocks() {
  const kstEl = document.getElementById('clock-kst');
  const cetEl = document.getElementById('clock-cet');
  if (!kstEl || !cetEl) return;
  const k = getZonedParts('Asia/Seoul');
  const c = getZonedParts('Europe/Berlin');
  kstEl.innerHTML = `<span class="text-xs text-cap font-semibold mr-1.5">${k.date}</span><span class="font-bold text-sm xs:text-base text-ink tabular-nums">${k.time}</span>`;
  cetEl.innerHTML = `<span class="text-xs text-cobalt font-semibold mr-1.5">${c.date}</span><span class="font-bold text-sm xs:text-base text-ink tabular-nums">${c.time}</span>`;
}

// =========================================================================
// 9. THEME (DARK/LIGHT) + FONT SIZE + HISTORY API BACK BUTTON STACK
// =========================================================================
function syncThemeIcon() {
  const slot = document.getElementById('theme-icon-slot');
  if (!slot) return;
  slot.innerHTML = state.theme === 'dark' ? ICONS.sun : ICONS.moon;
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  if (state.theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  const mc = document.getElementById('meta-theme-color');
  if (mc) mc.setAttribute('content', state.theme === 'dark' ? '#0B1220' : '#1B365D');
  try { localStorage.setItem(KEY_THEME, state.theme); } catch (e) {}
  syncThemeIcon();
  showToast(state.theme === 'dark' ? '야간(다크) 모드로 전환했습니다.' : '주간(라이트) 모드로 전환했습니다.');
}

function applyFontSize(size) {
  state.fontSize = size;
  const scale = size === 'xlarge' ? 1.24 : size === 'large' ? 1.12 : 1;
  document.documentElement.style.setProperty('--font-scale', String(scale));
  try { localStorage.setItem(KEY_FONT, size); } catch (e) {}
  const label = document.getElementById('font-cycle-label');
  if (label) label.textContent = size === 'xlarge' ? '가 최대' : size === 'large' ? '가 크게' : '가 보통';
  const pLabel = document.getElementById('pilgrimage-font-helper-label');
  if (pLabel) pLabel.textContent = size === 'xlarge' ? '가 글자 최대' : size === 'large' ? '가 글자 크게' : '가 글자 키우기';
  const sLabel = document.getElementById('speech-font-label');
  if (sLabel) sLabel.textContent = size === 'xlarge' ? '가 최대' : size === 'large' ? '가 크게' : '가 보통';
}

function cycleFontSize() {
  const order = ['normal', 'large', 'xlarge'];
  const next = order[(order.indexOf(state.fontSize) + 1) % order.length];
  applyFontSize(next);
  showToast(next === 'xlarge' ? '글자 크기: 최대' : next === 'large' ? '글자 크기: 크게' : '글자 크기: 보통');
}

// History API Overlay Stack (Android/Browser Back Button Closes Modals Instead of Exiting App!)
const OVERLAY_IDS = {
  search: 'search-modal',
  taxi: 'taxi-modal',
  attraction: 'attraction-modal',
  speech: 'speech-modal',
  lightbox: 'lightbox-modal',
  offline: 'offline-action-modal',
  reset: 'reset-modal'
};

function openOverlay(name) {
  const id = OVERLAY_IDS[name];
  const el = document.getElementById(id);
  if (!el) return;
  if (state.openOverlays.length === 0 && typeof document.activeElement === 'object') {
    state.lastFocusedEl = document.activeElement;
  }
  el.classList.remove('hidden');
  el.classList.add('flex');
  document.body.style.overflow = 'hidden';
  if (!state.openOverlays.includes(name)) {
    state.openOverlays.push(name);
    try { history.pushState({ overlay: name }, ''); } catch (e) {}
  }
}

function hideOverlayDom(name) {
  const id = OVERLAY_IDS[name];
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('hidden');
    el.classList.remove('flex');
  }
  if (name === 'attraction') state.modalAttrId = null;
  if (name === 'speech') state.modalSpeechId = null;
  state.openOverlays = state.openOverlays.filter(x => x !== name);
  if (state.openOverlays.length === 0) {
    document.body.style.overflow = '';
    try {
      if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') state.lastFocusedEl.focus();
    } catch (e) {}
    state.lastFocusedEl = null;
  }
}

function closeOverlay(name, fromPopstate) {
  if (!state.openOverlays.includes(name)) {
    hideOverlayDom(name);
    return;
  }
  hideOverlayDom(name);
  if (!fromPopstate) {
    try {
      if (history.state && history.state.overlay === name) history.back();
    } catch (e) {}
  }
}

window.addEventListener('popstate', () => {
  if (state.openOverlays.length > 0) {
    const top = state.openOverlays[state.openOverlays.length - 1];
    hideOverlayDom(top);
  }
});

// =========================================================================
// 10. ZERO-FAILURE PHOTO ENGINE
// =========================================================================
function getPrimaryPhotoUrl(attrId) { return VERIFIED_PHOTOS[attrId] || ''; }

function getMirrorPhotoUrl(url) {
  if (!url) return '';
  if (url.startsWith('https://thumb.wikimedia.org/')) return url.replace('https://thumb.wikimedia.org/', 'https://upload.wikimedia.org/');
  if (url.startsWith('https://upload.wikimedia.org/')) return url.replace('https://upload.wikimedia.org/', 'https://thumb.wikimedia.org/');
  return '';
}

async function fetchWikiFallbackUrl(attr) {
  if (!attr || !state.isOnline) return '';
  const attempts = [];
  if (attr.wikiLang && attr.wikiTitleAlt) attempts.push([attr.wikiLang, attr.wikiTitleAlt]);
  if (attr.wikiLang && attr.wiki) attempts.push([attr.wikiLang, attr.wiki]);
  if (attr.wiki) attempts.push(['en', attr.wiki]);
  for (const [lang, title] of attempts) {
    try {
      const api = `https://${lang}.wikipedia.org/w/api.php?action=query&prop=pageimages&pithumbsize=960&format=json&origin=*&redirects=1&titles=${encodeURIComponent(title)}`;
      const res = await fetch(api, { mode: 'cors' });
      if (!res.ok) continue;
      const data = await res.json();
      const pages = data && data.query && data.query.pages;
      if (!pages) continue;
      for (const k of Object.keys(pages)) {
        const src = pages[k] && pages[k].thumbnail && pages[k].thumbnail.source;
        if (src) return src;
      }
    } catch (e) {}
  }
  return '';
}

function markPhotoLoaded(img) {
  img.classList.remove('opacity-0');
  img.classList.add('opacity-100');
  const wrap = img.closest('[data-photo-wrap]');
  if (wrap) {
    const sk = wrap.querySelector('[data-photo-skeleton]');
    if (sk) sk.classList.add('hidden');
  }
}

async function handlePhotoError(img) {
  const attrId = img.dataset.attrId;
  const step = parseInt(img.dataset.step || '0', 10);
  const attr = ATTRACTIONS[attrId];
  if (step === 0) {
    const mirror = getMirrorPhotoUrl(img.src);
    if (mirror && mirror !== img.src) {
      img.dataset.step = '1';
      img.src = mirror;
      return;
    }
  }
  if (step <= 1 && attr && state.isOnline) {
    img.dataset.step = '2';
    const fallback = await fetchWikiFallbackUrl(attr);
    if (fallback && fallback !== img.src) {
      img.src = fallback;
      return;
    }
  }
  const wrap = img.closest('[data-photo-wrap]');
  if (wrap) {
    const sk = wrap.querySelector('[data-photo-skeleton]');
    if (sk) sk.classList.add('hidden');
    const fb = wrap.querySelector('[data-photo-fallback]');
    if (fb) fb.classList.remove('hidden');
  }
  img.classList.add('hidden');
}

function retryPhotoLoad(event, attrId) {
  event.stopPropagation();
  const wrap = event.currentTarget.closest('[data-photo-wrap]');
  if (!wrap) return;
  const img = wrap.querySelector('img');
  const fb = wrap.querySelector('[data-photo-fallback]');
  const sk = wrap.querySelector('[data-photo-skeleton]');
  if (fb) fb.classList.add('hidden');
  if (sk) sk.classList.remove('hidden');
  if (img) {
    img.dataset.step = '0';
    img.classList.remove('hidden', 'opacity-100');
    img.classList.add('opacity-0');
    img.src = getPrimaryPhotoUrl(attrId);
  }
}

function renderPhotoSlotHtml(attr, aspectClass, showZoomHint) {
  const url = getPrimaryPhotoUrl(attr.id);
  const objPos = PORTRAIT_TOP_SET.has(attr.id) ? 'object-[50%_22%]' : 'object-center';
  return `
    <div class="relative ${aspectClass} w-full bg-bg overflow-hidden shrink-0" data-photo-wrap>
      <div data-photo-skeleton class="absolute inset-0 img-skeleton"></div>
      <img src="${url}" alt="${escapeHtml(attr.name)} (${escapeHtml(attr.en)})"
        data-attr-id="${attr.id}" data-step="0"
        loading="lazy" decoding="async" referrerpolicy="no-referrer"
        onload="markPhotoLoaded(this)" onerror="handlePhotoError(this)"
        class="w-full h-full object-cover ${objPos} opacity-0 transition-opacity duration-300" />
      <div data-photo-fallback class="hidden absolute inset-0 bg-gradient-to-br from-[#1B365D] via-[#26497A] to-[#132744] text-white p-4 flex flex-col justify-between">
        <span class="self-start text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15">${escapeHtml(attr.city)}</span>
        <div>
          <div class="text-sm sm:text-base font-extrabold leading-snug">${escapeHtml(attr.name)}</div>
          <div class="text-xs text-white/75 mt-0.5">${escapeHtml(attr.en)}</div>
          <button type="button" onclick="retryPhotoLoad(event, '${attr.id}')"
            class="mt-2 inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25">
            ${ICONS.refresh}<span>사진 다시 불러오기</span>
          </button>
        </div>
      </div>
      <span class="absolute top-2.5 left-2.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-black/60 text-white backdrop-blur-sm pointer-events-none">${escapeHtml(attr.city)}</span>
      ${showZoomHint ? `<span class="absolute bottom-2.5 right-2.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-black/60 text-white backdrop-blur-sm inline-flex items-center gap-1 pointer-events-none">${ICONS.zoomIn}<span>확대</span></span>` : ''}
    </div>
  `;
}

function syncLoadedPhotos() {
  document.querySelectorAll('img[data-attr-id]').forEach(img => {
    if (img.complete && img.naturalWidth > 0) markPhotoLoaded(img);
  });
  document.querySelectorAll('img[data-pilgrimage-img]').forEach(img => {
    if (img.complete && img.naturalWidth > 0) handlePilgrimagePhotoLoad(img);
    else if (img.complete && img.naturalWidth === 0) handlePilgrimagePhotoError(img);
  });
}

function handlePilgrimagePhotoLoad(img) {
  if (!img || !img.naturalWidth) { handlePilgrimagePhotoError(img); return; }
  const wrap = img.closest('[data-pilgrimage-photo]');
  if (wrap) {
    wrap.style.display = 'block';
    wrap.classList.add('is-loaded');
  }
}

function handlePilgrimagePhotoError(img) {
  if (!img) return;
  const wrap = img.closest('[data-pilgrimage-photo]');
  if (wrap) {
    wrap.classList.remove('is-loaded');
    wrap.style.display = 'none';
  }
}

function openPilgrimageLightbox(storyId) {
  const s = PILGRIMAGE_STORIES[storyId];
  if (!s || !s.photo_placeholder) return;
  document.getElementById('lightbox-img').src = s.photo_placeholder;
  document.getElementById('lightbox-caption').textContent = `${s.dayLabel} · ${s.title}`;
  openOverlay('lightbox');
}

// =========================================================================
// 11. DUAL-ENGINE ROUTE MAP (DARK-MODE AWARE SVG + ESRI/OSM LEAFLET)
// =========================================================================
function renderSvgRouteMap(dayData) {
  const activeSet = new Set(dayData.mapCities || []);
  const destId = dayData.mapCities && dayData.mapCities.length ? dayData.mapCities[dayData.mapCities.length - 1] : null;
  const fullPairs = [];
  for (let i = 0; i < MAP_CITIES.length - 1; i++) fullPairs.push([MAP_CITIES[i], MAP_CITIES[i + 1]]);

  const curvePath = (a, b, bend = 0) => {
    const mx = (a.sx + b.sx) / 2, my = (a.sy + b.sy) / 2;
    const dx = b.sx - a.sx, dy = b.sy - a.sy;
    return `M ${a.sx} ${a.sy} Q ${(mx - dy * bend).toFixed(1)} ${(my + dx * bend).toFixed(1)} ${b.sx} ${b.sy}`;
  };

  const baseRouteSvg = fullPairs.map(([a, b]) =>
    `<path d="${curvePath(a, b, 0.08)}" fill="none" stroke="var(--svg-route-base)" stroke-width="2.5" stroke-dasharray="5 5" stroke-linecap="round" opacity="0.85" />`
  ).join('');

  const activeRouteSvg = (dayData.mapSegments || []).map(([fromId, toId]) => {
    const a = CITY_BY_ID[fromId], b = CITY_BY_ID[toId];
    if (!a || !b) return '';
    const d = curvePath(a, b, 0.08);
    return `
      <path d="${d}" fill="none" stroke="#FCA5A5" stroke-width="8" stroke-linecap="round" opacity="0.45" />
      <path d="${d}" fill="none" stroke="#E85D3F" stroke-width="4" stroke-linecap="round" class="route-active-flow" marker-end="url(#arrow-coral)" />
    `;
  }).join('');

  let flightSvg = '';
  if (dayData.isFlightDay === 'outbound') {
    flightSvg = `
      <path d="M 590 36 Q 350 90 118 296" fill="none" stroke="#3B82F6" stroke-width="2.8" stroke-dasharray="6 4" marker-end="url(#arrow-blue)" />
      <g transform="translate(490, 32)">
        <rect x="-78" y="-14" width="156" height="26" rx="13" fill="#2563EB" />
        <text x="0" y="3" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">✈ 인천 → 헬싱키 → 뮌헨</text>
      </g>
    `;
  } else if (dayData.isFlightDay === 'inbound' || dayData.isFlightDay === 'arrival') {
    flightSvg = `
      <path d="M 232 78 Q 410 42 592 34" fill="none" stroke="#3B82F6" stroke-width="2.8" stroke-dasharray="6 4" marker-end="url(#arrow-blue)" />
      <g transform="translate(494, 34)">
        <rect x="-78" y="-14" width="156" height="26" rx="13" fill="#2563EB" />
        <text x="0" y="3" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">✈ 베를린 → 헬싱키 → 인천</text>
      </g>
    `;
  }

  const cityNodesSvg = MAP_CITIES.map(c => {
    const isDest = c.id === destId;
    const isActive = activeSet.has(c.id);
    const fill = isDest ? '#E85D3F' : isActive ? '#1B365D' : 'var(--svg-pill-bg)';
    const stroke = isDest ? '#FFFFFF' : isActive ? '#FFFFFF' : '#64748B';
    const textFill = isDest ? '#FFFFFF' : isActive ? '#FFFFFF' : 'var(--svg-pill-text)';
    const labelBg = isDest ? '#E85D3F' : isActive ? '#1B365D' : 'var(--svg-pill-bg)';
    const labelStroke = isDest ? '#E85D3F' : isActive ? '#3B82F6' : 'var(--svg-pill-stroke)';

    const labelText = `${c.dayBadge} ${c.name}`;
    const pillW = Math.max(66, labelText.length * 8.4 + 14);
    const tx = c.sx + c.lx, ty = c.sy + c.ly;
    let rx = tx - pillW / 2;
    if (c.anchor === 'start') rx = tx - 6;
    if (c.anchor === 'end') rx = tx - pillW + 6;
    const ry = ty - 11;
    const textX = rx + pillW / 2;

    const needsLeader = Math.abs(c.lx) >= 20 || Math.abs(c.ly) >= 24;
    const leaderLine = needsLeader
      ? `<line x1="${c.sx}" y1="${c.sy}" x2="${(rx + pillW / 2).toFixed(1)}" y2="${ty}" stroke="${isDest ? '#E85D3F' : isActive ? '#3B82F6' : 'var(--svg-pill-stroke)'}" stroke-width="1.2" opacity="0.75" />`
      : '';

    return `
      <g class="svg-city-node" onclick="selectDay(${c.day})" role="button" tabindex="0">
        <title>${c.flag} ${c.name} (${c.country} · ${c.stepDays})</title>
        ${leaderLine}
        ${isDest ? `<circle cx="${c.sx}" cy="${c.sy}" r="11" fill="#E85D3F" class="svg-pin-pulse" />` : ''}
        <circle cx="${c.sx}" cy="${c.sy}" r="${isDest ? 8 : isActive ? 7 : 5.5}" fill="${fill}" stroke="${stroke}" stroke-width="2.2" />
        <text x="${c.sx}" y="${c.sy + 3}" text-anchor="middle" fill="${isActive || isDest ? '#FFFFFF' : 'var(--svg-node-text)'}" font-size="8" font-weight="800">${c.order}</text>
        <rect class="svg-city-label-bg" x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${pillW.toFixed(1)}" height="21" rx="10.5"
          fill="${labelBg}" stroke="${labelStroke}" stroke-width="1.2" />
        <text x="${textX.toFixed(1)}" y="${(ry + 14).toFixed(1)}" text-anchor="middle" fill="${textFill}" font-size="10.5" font-weight="700">${labelText}</text>
      </g>
    `;
  }).join('');

  return `
    <div class="relative w-full rounded-xl overflow-hidden border border-border">
      <svg viewBox="0 0 640 410" class="w-full h-auto block" role="img" aria-label="동유럽 5개국 10개 도시 성지순례 동선 지도">
        <defs>
          <linearGradient id="map-bg-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style="stop-color:var(--svg-bg-1)"/>
            <stop offset="100%" style="stop-color:var(--svg-bg-2)"/>
          </linearGradient>
          <marker id="arrow-coral" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#E85D3F" />
          </marker>
          <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#3B82F6" />
          </marker>
        </defs>
        <rect width="640" height="410" fill="url(#map-bg-grad)" />
        <g stroke="var(--svg-grid)" stroke-width="0.8" opacity="0.65">
          <line x1="0" y1="100" x2="640" y2="100" />
          <line x1="0" y1="200" x2="640" y2="200" />
          <line x1="0" y1="300" x2="640" y2="300" />
          <line x1="160" y1="0" x2="160" y2="410" />
          <line x1="320" y1="0" x2="320" y2="410" />
          <line x1="480" y1="0" x2="480" y2="410" />
        </g>
        <path d="M 48 34 L 258 34 L 284 96 L 236 164 L 222 252 L 194 342 L 72 356 L 44 252 Z" fill="var(--svg-land-a)" stroke="var(--svg-land-stroke)" stroke-width="1.5" opacity="0.95" />
        <path d="M 236 164 L 318 122 L 424 166 L 414 246 L 320 278 L 222 252 Z" fill="var(--svg-land-b)" stroke="var(--svg-land-stroke)" stroke-width="1.5" opacity="0.95" />
        <path d="M 164 316 L 222 252 L 320 278 L 418 272 L 446 376 L 266 392 L 154 374 Z" fill="var(--svg-land-a)" stroke="var(--svg-land-stroke)" stroke-width="1.5" opacity="0.95" />
        <path d="M 418 272 L 424 198 L 578 214 L 584 282 L 466 300 Z" fill="var(--svg-land-b)" stroke="var(--svg-land-stroke)" stroke-width="1.5" opacity="0.95" />
        <path d="M 434 300 L 584 282 L 616 346 L 568 396 L 446 382 Z" fill="var(--svg-land-a)" stroke="var(--svg-land-stroke)" stroke-width="1.5" opacity="0.95" />
        <path d="M 98 304 Q 250 286 382 300 T 476 286 Q 535 292 556 348 L 552 396" fill="none" stroke="var(--svg-river)" stroke-width="5" stroke-linecap="round" opacity="0.65" />
        <text x="108" y="156" fill="var(--svg-country)" font-size="13" font-weight="800" letter-spacing="0.06em">🇩🇪 독일</text>
        <text x="366" y="196" fill="var(--svg-country)" font-size="12" font-weight="800" letter-spacing="0.05em">🇨🇿 체코</text>
        <text x="278" y="346" fill="var(--svg-country)" font-size="12" font-weight="800" letter-spacing="0.05em">🇦🇹 오스트리아</text>
        <text x="518" y="232" fill="var(--svg-country)" font-size="11" font-weight="800">🇸🇰 슬로바키아</text>
        <text x="516" y="318" fill="var(--svg-country)" font-size="11.5" font-weight="800">🇭🇺 헝가리</text>
        ${baseRouteSvg}
        ${activeRouteSvg}
        ${flightSvg}
        ${cityNodesSvg}
        <g transform="translate(12, 22)">
          <rect x="0" y="-12" width="236" height="22" rx="8" fill="var(--svg-legend-bg)" fill-opacity="0.94" stroke="var(--svg-pill-stroke)" stroke-width="1" />
          <circle cx="14" cy="-1" r="4.5" fill="#E85D3F" />
          <text x="23" y="3" fill="var(--svg-legend-text)" font-size="9.5" font-weight="700">당일 도착지</text>
          <line x1="82" y1="-1" x2="104" y2="-1" stroke="#E85D3F" stroke-width="3" />
          <text x="109" y="3" fill="var(--svg-legend-text)" font-size="9.5" font-weight="700">당일 이동</text>
          <line x1="160" y1="-1" x2="180" y2="-1" stroke="var(--svg-route-base)" stroke-width="2" stroke-dasharray="4 3" />
          <text x="185" y="3" fill="var(--svg-legend-sub)" font-size="9.5" font-weight="600">전체 동선</text>
        </g>
      </svg>
    </div>
  `;
}

function destroyLeafletMap() {
  if (leafletMap) {
    try { leafletMap.remove(); } catch (e) {}
    leafletMap = null;
  }
}

function initOrUpdateLeafletMap(dayData) {
  const mapEl = document.getElementById('leaflet-map');
  if (!mapEl) return;
  destroyLeafletMap();
  if (!state.isOnline || typeof L === 'undefined') {
    state.mapEngine = 'svg';
    render();
    return;
  }
  const token = ++mapRenderToken;
  leafletMap = L.map(mapEl, { zoomControl: false, attributionControl: false, scrollWheelZoom: false }).setView([49.2, 14.8], 5);
  L.control.zoom({ position: 'bottomright' }).addTo(leafletMap);

  const primaryTiles = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18 });
  let switchedToOsm = false, tileErrorCount = 0;
  primaryTiles.on('tileerror', () => {
    tileErrorCount++;
    if (!switchedToOsm && tileErrorCount >= 3 && leafletMap) {
      switchedToOsm = true;
      leafletMap.removeLayer(primaryTiles);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18 }).addTo(leafletMap);
    }
  });
  primaryTiles.addTo(leafletMap);

  L.polyline(MAP_CITIES.map(c => [c.lat, c.lng]), { color: '#64748B', weight: 2.5, dashArray: '6, 8', opacity: 0.8 }).addTo(leafletMap);

  const activeCoordsForBounds = [];
  (dayData.mapSegments || []).forEach(([fromId, toId]) => {
    const a = CITY_BY_ID[fromId], b = CITY_BY_ID[toId];
    if (!a || !b) return;
    L.polyline([[a.lat, a.lng], [b.lat, b.lng]], { color: '#E85D3F', weight: 5, opacity: 0.95, lineCap: 'round' }).addTo(leafletMap);
    activeCoordsForBounds.push([a.lat, a.lng], [b.lat, b.lng]);
  });

  const activeSet = new Set(dayData.mapCities || []);
  const destId = dayData.mapCities && dayData.mapCities.length ? dayData.mapCities[dayData.mapCities.length - 1] : null;
  MAP_CITIES.forEach(c => {
    const isActive = activeSet.has(c.id), isDest = c.id === destId;
    if (isActive) activeCoordsForBounds.push([c.lat, c.lng]);
    const belowClass = (c.id === 'ck' || c.id === 'parndorf' || c.id === 'salzburg') ? ' city-pill-below' : '';
    const html = (isActive || isDest)
      ? `<div class="city-pill ${isDest ? 'city-pill-highlight' : 'city-pill-active'}${belowClass}"><span class="city-pill-day">${c.dayBadge}</span><span>${c.name}</span></div>`
      : `<div class="city-dot-compact">${c.order}</div>`;
    const marker = L.marker([c.lat, c.lng], { icon: L.divIcon({ className: 'city-marker-wrapper', html, iconSize: [0, 0] }), zIndexOffset: isDest ? 1000 : isActive ? 600 : 100 }).addTo(leafletMap);
    if (!isActive && !isDest) marker.bindTooltip(`${c.flag} ${c.dayBadge} ${c.name}`, { direction: 'top', offset: [0, -10] });
    marker.on('click', () => selectDay(c.day));
  });

  setTimeout(() => {
    if (!leafletMap || token !== mapRenderToken) return;
    leafletMap.invalidateSize();
    if (state.mapMode === 'focus' && activeCoordsForBounds.length > 0) {
      if (activeCoordsForBounds.length === 1) leafletMap.setView(activeCoordsForBounds[0], 9, { animate: true });
      else leafletMap.fitBounds(activeCoordsForBounds, { padding: [52, 52], maxZoom: 9 });
    } else {
      leafletMap.fitBounds(MAP_CITIES.map(c => [c.lat, c.lng]), { padding: [36, 36] });
    }
  }, 100);
}

function setMapEngine(engine) {
  if (engine === 'leaflet' && (!state.isOnline || typeof L === 'undefined')) {
    showToast('오프라인 상태에서는 동선 지도(SVG)를 이용합니다.');
    return;
  }
  state.mapEngine = engine;
  state.mapCollapsedMobile = false;
  try { localStorage.setItem(KEY_MAP_ENGINE, engine); } catch (e) {}
  render();
}

function setMapMode(mode) {
  state.mapMode = mode;
  const dayData = ITINERARY.find(d => d.day === state.selectedDay) || ITINERARY[0];
  if (state.mapEngine === 'leaflet') initOrUpdateLeafletMap(dayData);
}

function toggleMobileMapCollapse() {
  state.mapCollapsedMobile = !state.mapCollapsedMobile;
  render();
}

// =========================================================================
// 12. SAFE HELPERS (NO APOSTROPHE CRASH, TAXI DRIVER CARD, CLIPBOARD)
// =========================================================================
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('opacity-0', 'pointer-events-none');
  el.classList.add('opacity-100');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add('opacity-0', 'pointer-events-none');
    el.classList.remove('opacity-100');
  }, 2400);
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function copyText(text, label) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(`${label} 복사 완료`)).catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showToast(`${label} 복사 완료`); }
  catch (e) { showToast('복사에 실패했습니다. 길게 눌러 복사해 주세요.'); }
  document.body.removeChild(ta);
}

function copyHotelAddress(hotelId) {
  const h = HOTELS[hotelId];
  if (h) copyText(`${h.name}, ${h.address}`, `${h.city} 호텔 주소`);
}
function openHotelMap(hotelId) {
  const h = HOTELS[hotelId];
  if (!h) return;
  openExternalSafely(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${h.name} ${h.address}`)}`, `${h.city} 호텔 구글맵`, 'copy-hotel', hotelId);
}
function copyAttractionEn(attrId) {
  const a = ATTRACTIONS[attrId];
  if (a) copyText(a.en, `${a.name} 영문명`);
}
function openAttractionMap(attrId) {
  const a = ATTRACTIONS[attrId];
  if (!a) return;
  openExternalSafely(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${a.en} ${a.city}`)}`, `${a.name} 구글맵`, 'copy-attr', attrId);
}

function openTaxiCard(hotelId) {
  const h = HOTELS[hotelId] || HOTELS.munich;
  document.getElementById('taxi-badge').textContent = `${h.date} · ${h.city} (${h.country})`;
  document.getElementById('taxi-local-phrase').textContent = h.taxiPhrase;
  document.getElementById('taxi-hotel-name').textContent = h.name;
  document.getElementById('taxi-hotel-address').textContent = h.address;
  document.getElementById('taxi-copy-btn').onclick = () => copyHotelAddress(h.id);
  document.getElementById('taxi-map-btn').onclick = () => openHotelMap(h.id);
  openOverlay('taxi');
}

function openTodayTaxiCard() {
  const dayData = ITINERARY.find(d => d.day === state.selectedDay);
  if (dayData && dayData.hotelId) { openTaxiCard(dayData.hotelId); return; }
  goToGuideSection('hotels');
}

function internetBadge(onPrimary) {
  if (onPrimary) {
    return `<span class="inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/20 text-white whitespace-nowrap">${ICONS.wifi}<span>인터넷</span></span>`;
  }
  return `<span class="inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-bg text-sub whitespace-nowrap">${ICONS.wifi}<span>인터넷</span></span>`;
}

// =========================================================================
// 13. CONNECTIVITY & OFFLINE SAFETY
// =========================================================================
function updateNetworkUI() {
  const banner = document.getElementById('offline-banner');
  const chip = document.getElementById('header-offline-chip');
  if (state.isOnline) {
    if (banner) banner.classList.add('hidden');
    if (chip) { chip.classList.add('hidden'); chip.classList.remove('flex'); }
  } else {
    if (banner) banner.classList.remove('hidden');
    if (chip) { chip.classList.remove('hidden'); chip.classList.add('flex'); }
  }
}

async function checkConnectivity(manual) {
  const k = getZonedParts('Asia/Seoul');
  state.lastCheckedAt = k.time;
  let online = navigator.onLine;
  if (online) {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 3000);
      await fetch('https://www.google.com/favicon.ico?_=' + Date.now(), { mode: 'no-cors', cache: 'no-store', signal: ctrl.signal });
      clearTimeout(t);
      online = true;
    } catch (e) { online = false; }
  }
  state.isOnline = online;
  updateNetworkUI();
  if (manual) showToast(online ? '인터넷에 정상 연결되어 있습니다.' : '오프라인 상태입니다. 내장 기능은 모두 정상 작동합니다.');
  if (state.activeTab === 'guide' && state.guideSection === 'offline') render();
}

function openExternalSafely(url, title, fallbackType, fallbackPayload) {
  if (state.isOnline) { window.open(url, '_blank', 'noopener,noreferrer'); return; }
  document.getElementById('offline-action-title').textContent = `${title} — 인터넷 연결 필요`;
  const btnWrap = document.getElementById('offline-action-buttons');
  let extraBtn = '';
  if (fallbackType === 'copy-hotel') {
    extraBtn = `
      <button type="button" onclick="closeOverlay('offline'); openTaxiCard('${fallbackPayload}')"
        class="w-full min-h-[46px] rounded-xl bg-navy text-white font-bold text-sm flex items-center justify-center gap-2">${ICONS.taxi}<span>기사님께 보여주기 (오프라인)</span></button>
      <button type="button" onclick="copyHotelAddress('${fallbackPayload}'); closeOverlay('offline')"
        class="w-full min-h-[46px] rounded-xl border border-border bg-surface text-ink font-semibold text-sm flex items-center justify-center gap-2">${ICONS.copy}<span>영문 주소 복사</span></button>`;
  } else if (fallbackType === 'copy-attr') {
    extraBtn = `<button type="button" onclick="copyAttractionEn('${fallbackPayload}'); closeOverlay('offline')"
      class="w-full min-h-[46px] rounded-xl bg-navy text-white font-semibold text-sm flex items-center justify-center gap-2">${ICONS.copy}<span>관광지 영문명 복사</span></button>`;
  } else if (fallbackType === 'copy-suwon') {
    extraBtn = `<button type="button" onclick="copyText('경기 수원시 팔달구 효원로 17', '수원대교회 주소'); closeOverlay('offline')"
      class="w-full min-h-[46px] rounded-xl bg-navy text-white font-semibold text-sm flex items-center justify-center gap-2">${ICONS.copy}<span>수원대교회 주소 복사</span></button>`;
  }
  btnWrap.innerHTML = `
    ${extraBtn}
    <button type="button" onclick="checkConnectivity(true)" class="w-full min-h-[46px] rounded-xl bg-bg text-ink font-semibold text-sm flex items-center justify-center gap-2">${ICONS.refresh}<span>연결 다시 확인</span></button>
    <button type="button" onclick="closeOverlay('offline')" class="w-full min-h-[44px] rounded-xl text-sub font-semibold text-sm">닫기</button>
  `;
  openOverlay('offline');
}

// =========================================================================
// 14. UNIFIED SEARCH ENGINE (10 DAYS + 34 ATTRACTIONS + 7 HOTELS + TIPS + PHRASES)
// =========================================================================
function openSearchModal() {
  openOverlay('search');
  const input = document.getElementById('global-search-input');
  if (input) {
    input.value = '';
    renderSearchResults('');
    setTimeout(() => input.focus(), 60);
  }
}

function renderSearchResults(rawQuery) {
  const body = document.getElementById('search-results-body');
  if (!body) return;
  const q = (rawQuery || '').trim().toLowerCase();
  if (!q) {
    body.innerHTML = `
      <div class="space-y-3">
        <div class="text-xs font-bold text-cap">자주 찾는 키워드</div>
        <div class="flex flex-wrap gap-1.5">
          ${['10만원', '캔 김치', '감기약', '수원대교회', '성지순례', '말씀', '벨베데레', '부다페스트', '프라하', '환전', '호텔'].map(kw => `
            <button type="button" onclick="document.getElementById('global-search-input').value='${kw}'; renderSearchResults('${kw}')"
              class="px-3 py-1.5 rounded-full bg-bg border border-border text-xs font-bold text-ink hover:border-cobalt">${kw}</button>
          `).join('')}
        </div>
        <div class="p-3.5 rounded-xl bg-bg text-xs text-sub leading-relaxed">
          10일 전체 일정, 성지순례 역사·말씀, 34개 관광지, 7개 호텔, 수하물·식사·환전 팁, 체크리스트, 5개국 회화를 한 번에 검색할 수 있습니다.
        </div>
      </div>
    `;
    return;
  }

  const hits = [];
  // Pilgrimage Full Speeches (Vienna 2015 & 2018)
  PILGRIMAGE_SPEECH_LIST.forEach(sp => {
    const hay = `말씀 전문 비엔나 빈 참부모님 참어머님 ${sp.title} ${sp.event} ${sp.date} ${(sp.keywords || []).join(' ')} ${(sp.takeaways || []).map(x => `${x.label} ${x.text}`).join(' ')} ${(sp.keyQuotes || []).join(' ')} ${(sp.paragraphs || []).join(' ')} ${sp.song ? sp.song.lines.join(' ') : ''}`.toLowerCase();
    if (hay.includes(q)) {
      hits.push({ type: '말씀 전문', badge: sp.badge, title: sp.title, sub: (sp.keyQuotes && sp.keyQuotes[0]) || sp.event, action: `closeOverlay('search'); openSpeechModal('${sp.id}')` });
    }
  });
  // Pilgrimage History & Words
  PILGRIMAGE_STORY_LIST.forEach(s => {
    const hay = `성지순례 역사 말씀 참부모님 ${s.dayLabel} ${s.region} ${s.title} ${(s.history || []).join(' ')} ${s.meditation || ''} ${(s.quotes || []).map(x => `${x.text} ${x.source}`).join(' ')}`.toLowerCase();
    if (hay.includes(q)) {
      hits.push({ type: '성지순례', badge: s.dayLabel, title: s.title, sub: s.region, action: `closeOverlay('search'); state.activeTab='itinerary'; selectDay(${s.days[0]})` });
    }
  });
  PILGRIMAGE_TIMELINE.forEach(t => {
    const hay = `성지순례 연표 역사 말씀 참부모님 섭리 ${t.period} ${t.region} ${t.title} ${t.summary} ${t.quote ? `${t.quote.text} ${t.quote.source || ''}` : ''}`.toLowerCase();
    if (hay.includes(q)) {
      hits.push({ type: '순례 연표', badge: t.period, title: t.title, sub: `${t.region} · ${t.summary}`, action: `closeOverlay('search'); goToGuideSection('pilgrimage')` });
    }
  });
  // Attractions
  Object.values(ATTRACTIONS).forEach(a => {
    if (`${a.name} ${a.en} ${a.city} ${a.summary} ${a.description}`.toLowerCase().includes(q)) {
      hits.push({ type: '관광지', badge: `DAY ${a.day}`, title: a.name, sub: `${a.city} · ${a.en}`, action: `closeOverlay('search'); openAttractionModal('${a.id}')` });
    }
  });
  // Hotels
  HOTEL_LIST.forEach(h => {
    if (`호텔 숙소 ${h.city} ${h.country} ${h.name} ${h.address}`.toLowerCase().includes(q)) {
      hits.push({ type: '호텔', badge: h.date, title: `${h.city} · ${h.name}`, sub: h.address, action: `closeOverlay('search'); openTaxiCard('${h.id}')` });
    }
  });
  // Itinerary
  ITINERARY.forEach(d => {
    d.events.forEach(ev => {
      if (`day ${d.day} ${d.day}일 ${d.routeTitle} ${ev.region} ${ev.title} ${ev.desc}`.toLowerCase().includes(q)) {
        hits.push({ type: '일정', badge: `DAY ${d.day} · ${ev.time}`, title: ev.title, sub: ev.desc, action: `closeOverlay('search'); state.activeTab='itinerary'; selectDay(${d.day})` });
      }
    });
  });
  // Checklist
  state.checklist.forEach(c => {
    if (`체크 준비물 ${c.title} ${c.desc}`.toLowerCase().includes(q)) {
      hits.push({ type: '준비물', badge: c.pack === 'carryon' ? '기내 가방' : '위탁 캐리어', title: c.title, sub: c.desc, action: `closeOverlay('search'); switchTab('checklist')` });
    }
  });
  // Survival phrases & SOS
  Object.entries(SURVIVAL_PHRASES).forEach(([lang, grp]) => {
    grp.items.forEach(p => {
      if (`회화 ${grp.label} ${p.ko} ${p.local} ${p.pron}`.toLowerCase().includes(q)) {
        hits.push({ type: '회화', badge: grp.label, title: `${p.ko} → ${p.local}`, sub: `발음: ${p.pron}`, action: `closeOverlay('search'); state.phraseLang='${lang}'; goToGuideSection('sos')` });
      }
    });
  });
  if ('112 긴급 경찰 구급 대사관 여권 분실 sos'.includes(q) || q.includes('긴급') || q.includes('112')) {
    hits.push({ type: '긴급', badge: 'SOS', title: '긴급 연락망 & 여권 분실 대처', sub: '유럽 통합 긴급번호 112 · 외교부 영사콜센터', action: `closeOverlay('search'); goToGuideSection('sos')` });
  }
  if ('환율 유로 포린트 코루나 계산기 팁 eur huf czk'.includes(q) || q.includes('환전') || q.includes('환율')) {
    hits.push({ type: '도구', badge: '오프라인', title: '동유럽 3개 통화 환율·팁 계산기', sub: 'EUR · HUF · CZK ↔ 원화 즉시 변환', action: `closeOverlay('search'); goToGuideSection('currency')` });
  }
  if ('10만원 십만원 이심 esim 헌금 뮌헨교회 버스비 교구장 이주화 문의'.includes(q) || q.includes('10만원') || q.includes('이주화') || q.includes('교구장') || q.includes('헌금') || q.includes('버스비')) {
    hits.push({ type: '필독 공지', badge: '교구장님 안내', title: '필수 준비비 10만원 · 여권 · 감기약 · 문의처', sub: 'eSIM + 뮌헨교회 헌금 + 공항 왕복 버스비(10만원 별도) · 문의: 교구장님·이주화 부장님', action: `closeOverlay('search'); switchTab('home')` });
  }
  if ('김치 캔김치 캔 김치 비닐 터짐 고추장 컵라면 된장국 미역국 텀블러 커피 크로스백 백팩 털모자 방수 신발 감기약 몸살약'.includes(q) || q.includes('김치') || q.includes('텀블러') || q.includes('감기') || q.includes('크로스백')) {
    hits.push({ type: '준비 팁', badge: '식사·수하물', title: '캔 김치(비닐 금지) · 텀블러 · 신발 2켤레 · 감기약 안내', sub: '비닐 김치는 기압차로 터짐 주의 · 개인 복용약/감기약 각자 지참 · 방수 신발 2켤레', action: `closeOverlay('search'); goToGuideSection('tips')` });
  }

  if (!hits.length) {
    body.innerHTML = `<div class="py-10 text-center text-sm text-cap">‘${escapeHtml(rawQuery)}’에 해당하는 검색 결과가 없습니다.</div>`;
    return;
  }
  body.innerHTML = `
    <div class="text-xs font-bold text-cap">검색 결과 ${hits.length}건</div>
    <div class="space-y-2">
      ${hits.slice(0, 24).map(h => `
        <button type="button" onclick="${h.action}"
          class="w-full text-left p-3 rounded-xl bg-bg hover:bg-navy-tint border border-border transition-colors space-y-0.5">
          <div class="flex items-center gap-1.5">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-navy text-white">${h.type}</span>
            <span class="text-[11px] font-bold text-cobalt">${escapeHtml(h.badge)}</span>
          </div>
          <div class="text-sm font-bold text-ink truncate">${escapeHtml(h.title)}</div>
          <div class="text-xs text-sub line-clamp-1">${escapeHtml(h.sub)}</div>
        </button>
      `).join('')}
    </div>
  `;
}

// =========================================================================
// 15. ATTRACTION DETAIL MODAL & LIGHTBOX
// =========================================================================
function openAttractionModal(attrId) {
  const a = ATTRACTIONS[attrId];
  if (!a) return;
  state.modalAttrId = attrId;
  const dayData = ITINERARY.find(d => d.day === a.day);
  const siblings = dayData ? (dayData.attractionIds || []) : [attrId];
  const idx = siblings.indexOf(attrId);
  const prevId = idx > 0 ? siblings[idx - 1] : null;
  const nextId = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;

  document.getElementById('attr-modal-badge').textContent = `DAY ${a.day} · ${a.city}${siblings.length > 1 ? ` (${idx + 1}/${siblings.length})` : ''}`;
  document.getElementById('attr-modal-title').textContent = a.name;

  document.getElementById('attr-modal-body').innerHTML = `
    <div onclick="openLightbox('${a.id}')" role="button" tabindex="0" class="rounded-2xl overflow-hidden cursor-zoom-in">
      ${renderPhotoSlotHtml(a, 'aspect-[16/10]', true)}
    </div>
    <div class="space-y-1.5">
      <div class="text-xs font-semibold text-cap">${escapeHtml(a.en)}</div>
      <p class="text-sm sm:text-base font-bold text-ink leading-snug">${escapeHtml(a.summary)}</p>
    </div>
    <div class="bg-bg rounded-xl p-4 text-sm text-sub leading-relaxed">${escapeHtml(a.description)}</div>
    <div class="space-y-2">
      <div class="text-xs font-bold text-navy uppercase tracking-wide">주요 포인트</div>
      <ul class="space-y-1.5">
        ${(a.highlights || []).map(h => `
          <li class="flex items-start gap-2 text-sm text-ink leading-snug">
            <span class="w-5 h-5 rounded-full bg-cobalt-tint text-cobalt flex items-center justify-center shrink-0 mt-0.5">${ICONS.check}</span>
            <span>${escapeHtml(h)}</span>
          </li>
        `).join('')}
      </ul>
    </div>
    ${siblings.length > 1 ? `
      <div class="grid grid-cols-2 gap-2 pt-2 border-t border-border">
        <button type="button" ${prevId ? `onclick="openAttractionModal('${prevId}')"` : 'disabled'}
          class="min-h-[42px] px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 ${prevId ? 'border-border bg-bg text-ink' : 'border-border bg-bg/50 text-cap cursor-not-allowed'}">
          ${ICONS.chevLeft}<span>이전 관광지</span>
        </button>
        <button type="button" ${nextId ? `onclick="openAttractionModal('${nextId}')"` : 'disabled'}
          class="min-h-[42px] px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 ${nextId ? 'border-border bg-bg text-ink' : 'border-border bg-bg/50 text-cap cursor-not-allowed'}">
          <span>다음 관광지</span>${ICONS.chevRight}
        </button>
      </div>
    ` : ''}
  `;

  document.getElementById('attr-modal-footer').innerHTML = `
    <div class="grid grid-cols-2 gap-2">
      <button type="button" onclick="copyAttractionEn('${a.id}')"
        class="min-h-[46px] rounded-xl border border-border bg-bg text-ink font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5">
        ${ICONS.copy}<span>영문명 복사</span>
      </button>
      <button type="button" onclick="openAttractionMap('${a.id}')"
        class="min-h-[46px] px-2.5 rounded-xl bg-cobalt hover:bg-cobalt-dark text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 flex-wrap">
        <span class="flex items-center gap-1">${ICONS.mapPin}<span>구글맵</span></span>
        ${internetBadge(true)}
      </button>
    </div>
  `;

  openOverlay('attraction');
  document.getElementById('attr-modal-body').scrollTop = 0;
  requestAnimationFrame(syncLoadedPhotos);
}

function openLightbox(attrId) {
  const a = ATTRACTIONS[attrId];
  if (!a) return;
  document.getElementById('lightbox-img').src = getPrimaryPhotoUrl(attrId);
  document.getElementById('lightbox-caption').textContent = `${a.name} · ${a.city}`;
  openOverlay('lightbox');
}

function copySpeechQuotes(speechId) {
  const sp = PILGRIMAGE_SPEECHES[speechId];
  if (!sp) return;
  const lines = [
    `[${sp.title}] (${sp.date} · ${sp.location})`,
    ...(sp.keyQuotes || []).map(q => `“${q}”`)
  ].join('\n\n');
  copyText(lines, '핵심 말씀');
}

function shareSpeechLink(speechId) {
  const sp = PILGRIMAGE_SPEECHES[speechId];
  if (!sp) return;
  const base = (location.origin && location.origin !== 'null')
    ? `${location.origin}${location.pathname}`
    : 'https://parsa1021.github.io/east-europe-2027/';
  copyText(`${base}#speech-${sp.id}`, `${sp.title} 바로가기 링크`);
}

function updateSpeechProgress() {
  const bodyEl = document.getElementById('speech-modal-body');
  const fillEl = document.getElementById('speech-progress-fill');
  if (!bodyEl || !fillEl) return;
  const maxScroll = Math.max(0, bodyEl.scrollHeight - bodyEl.clientHeight);
  const pct = maxScroll > 0 ? Math.min(100, Math.round((bodyEl.scrollTop / maxScroll) * 100)) : 100;
  fillEl.style.width = `${pct}%`;
}

function setSpeechTab(tab) {
  state.speechTab = tab === 'full' ? 'full' : 'summary';
  if (state.modalSpeechId) renderSpeechModalContent(state.modalSpeechId);
}

function renderSpeechModalContent(speechId) {
  const sp = PILGRIMAGE_SPEECHES[speechId];
  if (!sp) return;
  const otherId = speechId === 'vienna_2015' ? 'vienna_2018' : 'vienna_2015';
  const otherSp = PILGRIMAGE_SPEECHES[otherId];

  const badgeEl = document.getElementById('speech-modal-badge');
  const titleEl = document.getElementById('speech-modal-title');
  const fontEl = document.getElementById('speech-font-label');
  const tabSum = document.getElementById('speech-tab-summary');
  const tabFull = document.getElementById('speech-tab-full');
  const bodyEl = document.getElementById('speech-modal-body');
  const footerEl = document.getElementById('speech-modal-footer');
  if (!bodyEl || !footerEl) return;

  const isFull = state.speechTab === 'full';
  if (badgeEl) badgeEl.innerHTML = `${ICONS.bookOpen}<span>${escapeHtml(sp.badge)}</span>`;
  if (titleEl) titleEl.textContent = sp.title;
  if (fontEl) fontEl.textContent = state.fontSize === 'xlarge' ? '가 최대' : state.fontSize === 'large' ? '가 크게' : '가 보통';
  if (tabSum) {
    tabSum.classList.toggle('is-active', !isFull);
    tabSum.setAttribute('aria-selected', String(!isFull));
  }
  if (tabFull) {
    tabFull.classList.toggle('is-active', isFull);
    tabFull.setAttribute('aria-selected', String(isFull));
  }

  const takeawaysHtml = (sp.takeaways || []).map((t, i) => `
    <div class="speech-summary-item">
      <span class="speech-summary-num">${i + 1}</span>
      <div><strong class="text-ink">${escapeHtml(t.label)}:</strong> <span class="text-sub">${escapeHtml(t.text)}</span></div>
    </div>
  `).join('');

  const keyQuotesHtml = (sp.keyQuotes || []).map(q => `
    <blockquote class="pilgrimage-quote-box">
      <p class="pilgrimage-quote-text">“${escapeHtml(q)}”</p>
    </blockquote>
  `).join('');

  const paragraphsHtml = (sp.paragraphs || []).map(p =>
    `<p class="speech-para">${escapeHtml(p).replace(/\n/g, '<br/>')}</p>`
  ).join('');

  const songHtml = sp.song ? `
    <div class="speech-song-box">
      <div class="speech-song-title">${escapeHtml(sp.song.title)}</div>
      ${sp.song.lines.map(l => `<div class="speech-song-line">${escapeHtml(l)}</div>`).join('')}
    </div>
  ` : '';

  if (!isFull) {
    bodyEl.innerHTML = `
      <div class="speech-meta-card">
        <div><strong class="text-ink">행사명:</strong> ${escapeHtml(sp.event)}</div>
        <div><strong class="text-ink">일시 · 장소:</strong> ${escapeHtml(sp.date)} · ${escapeHtml(sp.location)}</div>
        <div><strong class="text-ink">말씀자 · 읽기 시간:</strong> ${escapeHtml(sp.speaker)} · ${escapeHtml(sp.readTime)} (오프라인 지원)</div>
      </div>

      <section class="speech-summary-card space-y-2.5">
        <div class="pilgrimage-section-label">${ICONS.sparkle}<span>30초 핵심 요약 (4가지 포인트)</span></div>
        <div class="space-y-2">${takeawaysHtml}</div>
      </section>

      <section class="space-y-2">
        <div class="pilgrimage-section-label">${ICONS.bookOpen}<span>핵심 말씀 하이라이트</span></div>
        <div class="space-y-2">${keyQuotesHtml}</div>
      </section>

      <button type="button" onclick="setSpeechTab('full')" class="pilgrimage-day-jump w-full min-h-[48px]">
        ${ICONS.bookOpen}<span>말씀 전문 전체 읽기 (${sp.readTime})</span>${ICONS.chevRight}
      </button>
    `;
  } else {
    bodyEl.innerHTML = `
      <div class="speech-meta-card">
        <div><strong class="text-ink">${escapeHtml(sp.event)}</strong></div>
        <div>${escapeHtml(sp.date)} · ${escapeHtml(sp.location)} · ${escapeHtml(sp.speaker)}</div>
      </div>

      <div class="speech-paper">
        ${paragraphsHtml}
        ${songHtml}
      </div>

      <button type="button" onclick="setSpeechTab('summary')" class="pilgrimage-footer-btn">
        ${ICONS.chevLeft}<span>30초 요약 · 핵심 말씀으로 돌아가기</span>
      </button>
    `;
  }

  footerEl.innerHTML = `
    <div class="speech-footer-grid">
      <button type="button" onclick="copySpeechQuotes('${sp.id}')"
        class="min-h-[44px] px-2.5 rounded-xl border border-border bg-bg text-ink font-bold text-xs flex items-center justify-center gap-1">
        ${ICONS.copy}<span>말씀 복사</span>
      </button>
      <button type="button" onclick="shareSpeechLink('${sp.id}')"
        class="min-h-[44px] px-2.5 rounded-xl border border-border bg-bg text-cobalt font-bold text-xs flex items-center justify-center gap-1">
        ${ICONS.external}<span>링크 공유</span>
      </button>
      ${otherSp ? `
        <button type="button" onclick="openSpeechModal('${otherSp.id}', '${state.speechTab}')"
          class="speech-footer-switch min-h-[44px] px-3 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-xs flex items-center justify-center gap-1">
          <span>${otherSp.id === 'vienna_2015' ? '2015년 말씀' : '2018년 말씀'}</span>${ICONS.chevRight}
        </button>
      ` : ''}
    </div>
  `;

  bodyEl.scrollTop = 0;
  requestAnimationFrame(updateSpeechProgress);
}

function openSpeechModal(speechId, initialTab) {
  const sp = PILGRIMAGE_SPEECHES[speechId];
  if (!sp) return;
  state.modalSpeechId = speechId;
  if (initialTab === 'full' || initialTab === 'summary') state.speechTab = initialTab;
  else state.speechTab = 'summary';
  renderSpeechModalContent(speechId);
  openOverlay('speech');
  const closeBtn = document.getElementById('speech-close-btn');
  if (closeBtn && typeof closeBtn.focus === 'function') setTimeout(() => closeBtn.focus(), 40);
}

// =========================================================================
// 16. TAB 1: HOME (PHOTO HERO + LIVE TODAY/NOW + 4-WAY UTILITY LAUNCHER)
// =========================================================================
function renderHomeNoticePanel(tab) {
  if (tab === 'tips') {
    return `
      <div class="notice-subtips-grid">
        <div class="notice-subtip-item">
          <strong class="text-ink block mb-0.5">❄️ 방한 의류 &amp; 신발 반드시 2켤레</strong>
          한국 1월처럼 춥습니다. 가장 따뜻한 패딩·장갑·목도리·털모자 필수! 비·눈에 젖고 미끄러울 수 있으니 <strong class="text-ink">따뜻하고 젖지 않는 편한 신발 2켤레</strong>를 꼭 챙기세요.
        </div>
        <div class="notice-subtip-item">
          <strong class="text-ink block mb-0.5">🍲 한식 반찬 &amp; 텀블러 커피 꿀팁</strong>
          캔 김치·고추장·김·참치캔·장조림·컵라면·즉석 된장국/미역국 추천(호텔 포트 활용·아침 조식 곁들임). <strong class="text-ink">텀블러</strong>를 챙기면 호텔 조식 커피를 담아 이동하며 마실 수 있습니다.
        </div>
        <div class="notice-subtip-item">
          <strong class="text-ink block mb-0.5">🧳 캐리어 20kg 패킹 &amp; 크로스백 추천</strong>
          최대 23kg이나 귀국 선물 무게를 고려해 <strong class="text-ink">출발 시 20kg 이하</strong> 권장. 현지 이동용 <strong class="text-ink">크로스백(여권·지갑·휴대폰)</strong>과 백팩(충전기·우산·자켓)이 유용합니다.
        </div>
        <div class="notice-subtip-item">
          <strong class="text-ink block mb-0.5">💶 개인 용돈 유로화 소액권 환전</strong>
          용돈은 한국에서 <strong class="text-ink">10·20·50유로 소액권</strong>으로 미리 환전하세요(100유로 지폐 사용 불편). 체코·헝가리 화폐는 현지 환전 및 카드 결제가 가능합니다.
        </div>
      </div>

      <div class="notice-contact-strip">
        <strong class="text-white">💬 준비 중 궁금한 점 문의:</strong>
        <span class="text-slate-200"> <strong>교구장님</strong> 또는 <strong>이주화 부장님</strong>(개인톡) / 모두가 함께 볼 수 있도록 <strong>단체 카톡방</strong>에 올려 주세요.</span>
      </div>
    `;
  }
  return `
    <div class="notice-urgent-grid">
      <div class="notice-urgent-box">
        <span class="notice-urgent-num">${ICONS.alert}<span>필수 ① · 여권 재확인</span></span>
        <div class="notice-urgent-title">1월 5일 수원대교회 올 때 여권 확인 또 확인!</div>
        <p class="notice-urgent-desc">출발 당일(1/5 화) 수원대교회로 오시기 전에 <strong class="text-ink">반드시 여권을 확인하고 또 확인</strong>해서 꼭 지참해 주세요.</p>
      </div>

      <div class="notice-urgent-box">
        <span class="notice-urgent-num">${ICONS.alert}<span>필수 ② · 준비비 10만원 (유로와 별도!)</span></span>
        <div class="notice-urgent-title">한국 원화 10만원을 별도로 준비해 오세요</div>
        <p class="notice-urgent-desc"><strong class="text-ink">① eSIM(이심칩) ② 현지 뮌헨교회 방문 헌금 ③ 출발·귀국일 공항 왕복 버스비</strong> 포함 금액입니다. (개인 용돈 유로화와 별도)</p>
      </div>

      <div class="notice-urgent-box">
        <span class="notice-urgent-num">${ICONS.alert}<span>★ 가장 중요 ③ · 개인약 &amp; 감기·몸살약</span></span>
        <div class="notice-urgent-title">개인 복용약 + 종합감기·몸살약 각자 필수 지참!</div>
        <p class="notice-urgent-desc">추운 날씨로 감기·몸살이 많아 <strong class="text-ink">작년·재작년에도 공용 상비약이 부족</strong>했습니다. 개인 처방약과 종합감기약을 각자 조금씩 꼭 챙겨 오세요.</p>
      </div>

      <div class="notice-urgent-box is-navy">
        <span class="notice-urgent-num">${ICONS.alert}<span>사고 주의 ④ · 김치는 ‘캔 김치’만!</span></span>
        <div class="notice-urgent-title">❌ 비닐 포장 김치 절대 금지 (기압차 폭발 주의)</div>
        <p class="notice-urgent-desc">비닐 김치는 비행기 기압차로 부풀어 올라 <strong class="text-ink">캐리어 안에서 터진 실제 사고</strong>가 있었습니다. 반드시 <strong class="text-ink">캔 김치</strong>로 준비하세요.</p>
      </div>
    </div>
  `;
}

function setHomeNoticeTab(tab) {
  state.noticeTab = tab === 'tips' ? 'tips' : 'must';
  const panel = document.getElementById('home-notice-panel');
  const bMust = document.getElementById('notice-tab-must');
  const bTips = document.getElementById('notice-tab-tips');
  if (panel) panel.innerHTML = renderHomeNoticePanel(state.noticeTab);
  if (bMust) {
    bMust.classList.toggle('is-active', state.noticeTab === 'must');
    bMust.setAttribute('aria-selected', String(state.noticeTab === 'must'));
  }
  if (bTips) {
    bTips.classList.toggle('is-active', state.noticeTab === 'tips');
    bTips.setAttribute('aria-selected', String(state.noticeTab === 'tips'));
  }
}

function focusLeaderNotice() {
  const key = 'homeLeaderNotice';
  const body = document.getElementById(`col-body-${key}`);
  if (body && body.classList.contains('hidden')) toggleCollapsible(key);
  const anchor = document.getElementById('home-leader-notice-anchor');
  if (anchor && typeof anchor.scrollIntoView === 'function') {
    anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderHome() {
  const trip = getTripStatus();
  const total = state.checklist.length;
  const done = state.checklist.filter(i => i.checked).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const liveCardHtml = trip.inTrip && trip.dayData ? `
    <section class="bg-surface border-2 border-coral/50 rounded-2xl shadow-card p-4 xs:p-5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-coral animate-pulse"></span>
          <span class="text-xs font-extrabold text-coral uppercase tracking-wide">지금 이 순간 · DAY ${trip.dayData.day} (${trip.dayData.date})</span>
        </div>
        <span class="text-xs font-bold text-sub">${escapeHtml(trip.dayData.chipCity)}</span>
      </div>
      <div class="grid grid-cols-1 fold:grid-cols-2 gap-2.5">
        <div class="bg-bg rounded-xl p-3">
          <div class="text-[11px] font-bold text-cap">현재 일정</div>
          <div class="text-sm font-bold text-ink mt-0.5">${trip.currentEv ? `${trip.currentEv.time} · ${escapeHtml(trip.currentEv.title)}` : '오늘 첫 일정 준비 중'}</div>
        </div>
        <div class="bg-bg rounded-xl p-3">
          <div class="text-[11px] font-bold text-cobalt">다음 일정</div>
          <div class="text-sm font-bold text-ink mt-0.5">${trip.nextEv ? `${trip.nextEv.time} · ${escapeHtml(trip.nextEv.title)} (${Math.floor(trip.nextEv.diffMin/60) > 0 ? Math.floor(trip.nextEv.diffMin/60)+'시간 ' : ''}${trip.nextEv.diffMin%60}분 후)` : '오늘 주요 일정 마무리'}</div>
        </div>
      </div>
      <div>
        <button type="button" onclick="state.activeTab='itinerary'; selectDay(${trip.dayData.day})"
          class="w-full min-h-[44px] rounded-xl bg-navy text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">${ICONS.compass}<span>오늘 일정 보기</span></button>
      </div>
    </section>
  ` : '';

  const highlightCards = HOME_HIGHLIGHTS.map(id => {
    const a = ATTRACTIONS[id];
    if (!a) return '';
    return `
      <article onclick="openAttractionModal('${a.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openAttractionModal('${a.id}')}"
        role="button" tabindex="0"
        class="shrink-0 w-[200px] xs:w-[224px] sm:w-[244px] bg-surface border border-border hover:border-cobalt/60 rounded-2xl shadow-card overflow-hidden cursor-pointer group transition-all snap-start">
        ${renderPhotoSlotHtml(a, 'aspect-[16/10]')}
        <div class="p-3">
          <div class="text-[11px] font-bold text-coral">DAY ${a.day}</div>
          <div class="text-sm font-bold text-ink truncate group-hover:text-cobalt transition-colors mt-0.5">${escapeHtml(a.name)}</div>
          <div class="text-xs text-cap truncate">${escapeHtml(a.en)}</div>
        </div>
      </article>
    `;
  }).join('');

  return `
    <div class="fade-in space-y-3.5 sm:space-y-5">
      <!-- Top Above-the-Fold Urgent Notice Bar (Immediately Visible on Every Mobile Screen) -->
      <button type="button" onclick="focusLeaderNotice()" class="home-notice-bar" aria-label="교구장님 출발 전 필독 공지 바로 보기">
        <div class="min-w-0 flex-1">
          <div class="text-xs xs:text-sm font-extrabold leading-snug">📢 교구장님 출발 전 필독 공지</div>
          <div class="text-[11px] text-white/90 font-semibold truncate">여권 재확인 · 현금 10만원 · 감기약 필수 · 캔 김치만!</div>
        </div>
        <span class="home-notice-bar-pill">바로 보기 ↓</span>
      </button>

      ${liveCardHtml}

      <!-- Visual Photo Hero Card (Executive Travel Aesthetic) -->
      <section class="bg-surface border border-border rounded-2xl shadow-card overflow-hidden">
        <div class="home-hero-media relative bg-[#132744] text-white p-4 xs:p-5 md:p-7 flex flex-col justify-between gap-3.5">
          <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Hungarian_Parliament_Building_from_across_the_Danube%2C_2025-01-11.jpg/960px-Hungarian_Parliament_Building_from_across_the_Danube%2C_2025-01-11.jpg" alt="동유럽 부다페스트 야경" referrerpolicy="no-referrer"
            onerror="this.style.display='none'"
            class="absolute inset-0 w-full h-full object-cover object-center opacity-50" />
          <div class="absolute inset-0 bg-gradient-to-tr from-[#0B162C]/92 via-[#132744]/75 to-[#1B365D]/45"></div>

          <div class="relative flex flex-wrap items-center justify-between gap-2">
            <div class="inline-flex items-center gap-1.5 text-[11px] xs:text-xs font-bold text-white bg-white/15 backdrop-blur-sm border border-white/20 px-2.5 py-1 rounded-lg">
              ${ICONS.plane}<span>핀에어(Finnair) · 5개국 성지순례</span>
            </div>
            <div class="bg-[#E85D3F] text-white px-3 py-1 rounded-xl flex items-center gap-2 shadow-sm">
              <span class="text-sm xs:text-base font-extrabold tracking-tight">${trip.label}</span>
              <span class="text-[11px] text-white/90 border-l border-white/30 pl-2">${trip.desc}</span>
            </div>
          </div>

          <div class="relative space-y-1">
            <h1 class="text-lg xs:text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-snug drop-shadow-sm">
              2027년 경기남부 동유럽 9박 10일 성지순례
            </h1>
            <p class="text-xs xs:text-sm text-slate-200 font-medium">
              2027.01.05(화) – 01.14(목) · 독일 · 오스트리아 · 헝가리 · 슬로바키아 · 체코
            </p>
          </div>
        </div>

        <!-- Quick Launcher + Live Clocks Inside Hero Base -->
        <div class="p-3.5 xs:p-5 space-y-3.5">
          <div class="grid grid-cols-2 gap-2 xs:gap-2.5">
            <button type="button" onclick="switchTab('itinerary')"
              class="min-h-[54px] p-2.5 xs:p-3 rounded-xl bg-navy text-white hover:bg-navy-dark text-left flex items-center gap-2.5 transition-colors">
              <span class="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">${ICONS.compass}</span>
              <span class="min-w-0">
                <span class="block text-xs xs:text-sm font-bold leading-tight truncate">동선·일정</span>
                <span class="block text-[10px] text-blue-200 truncate">10일 지도·성지순례</span>
              </span>
            </button>
            <button type="button" onclick="goToGuideSection('currency')"
              class="min-h-[54px] p-2.5 xs:p-3 rounded-xl bg-bg hover:bg-navy-tint border border-border text-left flex items-center gap-2.5 transition-colors">
              <span class="w-8 h-8 rounded-lg bg-surface text-cobalt flex items-center justify-center shrink-0 border border-border">${ICONS.calc}</span>
              <span class="min-w-0">
                <span class="block text-xs xs:text-sm font-bold text-ink leading-tight truncate">환율 계산기</span>
                <span class="block text-[10px] text-cap truncate">EUR·HUF·CZK</span>
              </span>
            </button>
          </div>

          <div class="grid grid-cols-1 fold:grid-cols-2 gap-2">
            <div class="bg-bg rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5 text-xs font-semibold text-sub">${ICONS.clock}<span>한국 시간 (KST)</span></div>
              <div id="clock-kst">--:--:--</div>
            </div>
            <div class="bg-bg rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5 text-xs font-semibold text-cobalt">${ICONS.clock}<span>유럽 현지 (베를린·프라하)</span></div>
              <div id="clock-cet">--:--:--</div>
            </div>
          </div>
          <p class="text-[11px] text-cap">※ 모든 항공·일정 시간은 <strong class="text-sub">현지 시간 기준</strong>이며, 여행 기간 중 현지 시각으로 자동 일차 안내가 작동합니다.</p>
        </div>
      </section>

      <!-- District Leader Priority Pre-Departure Notice Card (Mobile-First 2-Tab Design) -->
      <div id="home-leader-notice-anchor" class="notice-anchor">
      ${renderCollapsibleCard({
        key: 'homeLeaderNotice',
        cardClass: 'notice-priority-card',
        titleHtml: `<h2 class="text-base sm:text-lg font-extrabold text-ink inline-flex items-center gap-1.5">${ICONS.alert}<span>교구장님 출발 전 필독 공지</span></h2>`,
        badgeHtml: '<span class="text-[11px] font-extrabold px-2 py-0.5 bg-coral text-white rounded-lg">반드시 확인!</span>',
        summaryText: '여권 재확인 · 현금 10만원 별도(eSIM·헌금·버스비) · 개인약/감기약 필수 · 캔 김치만(비닐 금지)',
        defaultOpen: !trip.inTrip || trip.currentDay === 1,
        bodyHtml: `
          <div class="notice-tabs" role="tablist" aria-label="교구장님 공지 항목">
            <button type="button" id="notice-tab-must" role="tab" aria-selected="${state.noticeTab === 'must'}" onclick="setHomeNoticeTab('must')"
              class="notice-tab-btn ${state.noticeTab === 'must' ? 'is-active' : ''}">필수 4가지 (필독)</button>
            <button type="button" id="notice-tab-tips" role="tab" aria-selected="${state.noticeTab === 'tips'}" onclick="setHomeNoticeTab('tips')"
              class="notice-tab-btn ${state.noticeTab === 'tips' ? 'is-active' : ''}">방한·음식·가방·문의</button>
          </div>

          <div id="home-notice-panel" class="space-y-3">
            ${renderHomeNoticePanel(state.noticeTab)}
          </div>

          <div class="grid grid-cols-1 xs:grid-cols-2 gap-2 pt-1">
            <button type="button" onclick="switchTab('checklist')"
              class="min-h-[44px] px-3 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
              ${ICONS.checklist}<span>체크리스트에서 확인</span>${ICONS.chevRight}
            </button>
            <button type="button" onclick="goToGuideSection('tips')"
              class="min-h-[44px] px-3 rounded-xl border border-border bg-bg hover:bg-navy-tint text-ink font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
              <span>식사·방한·환전 상세</span>${ICONS.chevRight}
            </button>
          </div>
        `
      })}
      </div>

      <!-- Highlight Landmarks Photo Strip -->
      <section class="space-y-2.5">
        <div class="flex items-end justify-between gap-2 px-0.5">
          <div class="min-w-0">
            <h2 class="text-base sm:text-lg font-bold text-ink">동유럽 5개국 대표 순례지</h2>
            <p class="text-xs text-cap">옆으로 넘기거나 눌러서 큰 사진과 설명을 보세요</p>
          </div>
          <button type="button" onclick="switchTab('itinerary')"
            class="text-xs font-bold text-cobalt hover:underline inline-flex items-center gap-0.5 shrink-0 min-h-[34px]">
            <span>전체 일정</span>${ICONS.chevRight}
          </button>
        </div>
        <div class="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1" data-no-day-swipe="true">
          ${highlightCards}
        </div>
      </section>

      <!-- 2-Column Adaptive Grid (Smart Collapsible Cards with 1-Line Summaries) -->
      <div class="fold-hinge-grid grid grid-cols-1 fold:grid-cols-2 gap-4 sm:gap-5">
        <div class="space-y-4 sm:space-y-5">
          ${renderCollapsibleCard({
            key: 'homeMeeting',
            titleHtml: '<h2 class="text-base sm:text-lg font-bold text-ink">출국 미팅 안내</h2>',
            badgeHtml: '<span class="text-[11px] font-extrabold px-2 py-0.5 bg-coral text-white rounded-lg">1/5(화) 13:30 필수</span>',
            summaryText: '1/5(화) 13:30 경기남부 수원대교회 필수 집결 · 20:00 인천공항 T1',
            defaultOpen: !trip.inTrip || trip.currentDay === 1,
            bodyHtml: `
              <!-- 1차 필수 집결: 경기남부 수원대교회 -->
              <div class="bg-coral-tint border-2 border-coral/50 rounded-xl p-3.5 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <span class="inline-flex items-center gap-1 text-xs font-extrabold text-coral">
                    ${ICONS.alert}<span>1차 필수 집결 (반드시 여기로 오세요)</span>
                  </span>
                  <span class="text-xs font-extrabold text-ink bg-surface px-2 py-0.5 rounded-md border border-coral/30">오후 1시 30분까지</span>
                </div>
                <div class="space-y-0.5">
                  <p class="text-base sm:text-lg font-extrabold text-ink leading-snug">경기남부 수원대교회</p>
                  <p class="text-xs xs:text-sm font-bold text-sub">경기 수원시 팔달구 효원로 17</p>
                </div>
                <p class="text-xs text-ink font-semibold leading-relaxed bg-surface/80 rounded-lg px-2.5 py-2 border border-coral/20">
                  ※ <strong>1월 5일(화) 오후 1시 30분까지 무조건 경기남부 수원대교회</strong>로 먼저 집결해 주셔야 합니다.
                </p>
                <div class="grid grid-cols-2 gap-2">
                  <button type="button" onclick="copyText('경기 수원시 팔달구 효원로 17', '수원대교회 주소')"
                    class="min-h-[42px] rounded-xl bg-surface border border-coral/35 text-ink font-bold text-xs flex items-center justify-center gap-1.5">
                    ${ICONS.copy}<span>교회 주소 복사</span>
                  </button>
                  <button type="button" onclick="openExternalSafely('https://map.naver.com/p/search/' + encodeURIComponent('경기 수원시 팔달구 효원로 17'), '수원대교회 네이버지도', 'copy-suwon', '')"
                    class="min-h-[42px] rounded-xl bg-coral text-white font-bold text-xs flex items-center justify-center gap-1.5">
                    ${ICONS.mapPin}<span>네이버지도</span>
                  </button>
                </div>
              </div>

              <!-- 2차 인천공항 미팅 -->
              <div class="bg-bg rounded-xl p-3.5 space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-1">
                  <span class="text-xs font-bold text-cap">2차 인천공항 미팅</span>
                  <span class="text-xs font-bold text-cobalt">1월 5일(화) 20:00</span>
                </div>
                <p class="text-xs xs:text-sm font-bold text-ink leading-relaxed">인천공항 제1터미널(T1) 3층 출국장 J 카운터 야외 출구 쪽</p>
                <button type="button" onclick="copyText('인천공항 제1터미널(T1) 3층 출국장 J 카운터 야외 출구 쪽', '공항 미팅 장소')"
                  class="w-full min-h-[40px] rounded-xl border border-border bg-surface hover:bg-navy-tint text-ink font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors">
                  ${ICONS.copy}<span>공항 미팅 장소 복사</span>
                </button>
              </div>
            `
          })}

          ${renderCollapsibleCard({
            key: 'homeFlight',
            titleHtml: '<h2 class="text-base sm:text-lg font-bold text-ink">항공 스케줄</h2>',
            badgeHtml: `<span class="text-xs font-bold text-navy inline-flex items-center gap-1">${ICONS.plane}<span>핀에어</span></span>`,
            summaryText: '출국 AY042(1/5 23:00 인천) · 귀국 AY041(1/13 베를린→1/14 인천)',
            defaultOpen: !trip.inTrip || trip.currentDay === 1 || trip.currentDay === 2 || trip.currentDay >= 9,
            bodyHtml: `
              <div class="p-3.5 bg-bg rounded-xl space-y-1.5">
                <div class="flex flex-wrap items-center justify-between gap-1">
                  <span class="text-xs font-bold text-cobalt">출발편</span>
                  <span class="text-xs text-cap font-medium">01/05(화) – 01/06(수)</span>
                </div>
                <div class="text-xs xs:text-sm font-bold text-ink leading-relaxed">
                  <div>AY 042 · 23:00 인천 → 01/06 05:40 헬싱키</div>
                  <div>AY 1401 · 07:55 헬싱키 → 09:30 뮌헨 도착</div>
                </div>
              </div>
              <div class="p-3.5 bg-bg rounded-xl space-y-1.5">
                <div class="flex flex-wrap items-center justify-between gap-1">
                  <span class="text-xs font-bold text-coral">귀국편</span>
                  <span class="text-xs text-cap font-medium">01/13(수) – 01/14(목)</span>
                </div>
                <div class="text-xs xs:text-sm font-bold text-ink leading-relaxed">
                  <div>AY 1434 · 13:25 베를린 → 16:20 헬싱키</div>
                  <div>AY 041 · 17:35 헬싱키 → 01/14 12:25 인천 도착</div>
                </div>
              </div>
            `
          })}
        </div>

        <div class="space-y-4 sm:space-y-5">
          ${renderCollapsibleCard({
            key: 'homeCheckin',
            titleHtml: '<h2 class="text-base sm:text-lg font-bold text-ink">온라인 웹체크인 & 내 여행 지갑</h2>',
            summaryText: '출발 36시간 전 예약번호(6자리)로 좌석 선택 · 내 예약번호 저장',
            defaultOpen: (!trip.inTrip && typeof trip.daysUntil === 'number' && trip.daysUntil <= 2 && trip.daysUntil >= 0) || (trip.inTrip && (trip.currentDay === 1 || trip.currentDay === 8 || trip.currentDay === 9)),
            bodyHtml: `
              <p class="text-sm text-sub leading-relaxed">
                핀에어는 출발 <strong class="text-ink">36시간 전</strong>부터 <strong class="text-ink">예약번호(6자리)</strong>로 좌석 선택 및 체크인이 가능합니다.
              </p>
              <div class="grid grid-cols-1 xs:grid-cols-2 gap-2">
                <button type="button" onclick="openExternalSafely('https://www.finnair.com/kr-ko/check-in', '핀에어 웹체크인', 'checkin-info', '')"
                  class="min-h-[46px] px-3 rounded-xl bg-cobalt hover:bg-cobalt-dark text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 flex-wrap">
                  <span class="flex items-center gap-1">${ICONS.external}<span>웹체크인</span></span>
                  ${internetBadge(true)}
                </button>
                <button type="button" onclick="goToGuideSection('wallet')"
                  class="min-h-[46px] px-3 rounded-xl bg-navy-tint text-navy font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
                  ${ICONS.wallet}<span>내 예약·방번호</span>
                </button>
              </div>
            `
          })}

          <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-3">
            <div class="flex items-center justify-between">
              <h2 class="text-base sm:text-lg font-bold text-ink">내 준비물 현황</h2>
              <span class="text-sm font-extrabold text-cobalt">${done} / ${total} (${pct}%)</span>
            </div>
            <div class="w-full h-2.5 bg-bg rounded-full overflow-hidden">
              <div class="h-full bg-cobalt rounded-full transition-all duration-300" style="width: ${pct}%"></div>
            </div>
            <button type="button" onclick="switchTab('checklist')"
              class="w-full min-h-[46px] rounded-xl bg-navy-tint text-navy font-bold text-sm flex items-center justify-center gap-1.5 transition-colors">
              <span>기내·위탁 분류 체크리스트 열기</span>${ICONS.chevRight}
            </button>
          </section>

          <section class="bg-[#1B365D] text-white rounded-2xl p-4 xs:p-5 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="text-xs font-bold text-blue-200 uppercase tracking-wider">출발 전 당부 &amp; A4 출력</div>
              <button type="button" onclick="printSummary()"
                class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold inline-flex items-center gap-1">
                ${ICONS.printer}<span>A4 인쇄</span>
              </button>
            </div>
            <p class="text-sm text-slate-100 leading-relaxed">
              <strong class="text-white underline underline-offset-4">여권·현금 10만원·개인 복용약과 감기약</strong>을 출발 전날 다시 한 번 꼭 확인해 주세요. 문의는 교구장님·이주화 부장님 또는 단체 카톡방으로 편하게 남겨 주세요.
            </p>
          </section>
        </div>
      </div>
    </div>
  `;
}

// =========================================================================
// 17. TAB 2: ITINERARY (MEALS + TRANSIT TIME + TAXI CARD + PERSONAL DAY NOTE)
// =========================================================================
function renderStepRouteBar(dayData) {
  const activeSet = new Set(dayData.mapCities || []);
  return `
    <div class="bg-surface border border-border rounded-2xl shadow-card p-3 xs:p-3.5 space-y-2">
      <div class="flex items-center justify-between px-0.5">
        <span class="text-xs font-bold text-ink">10개 도시 여정 노선도</span>
        <span class="text-[11px] text-cap">도시 탭 시 이동</span>
      </div>
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5" data-no-day-swipe="true">
        ${MAP_CITIES.map((s, idx) => {
          const active = activeSet.has(s.id);
          return `
            <button type="button" onclick="selectDay(${s.day})" ${active ? 'data-active-city="true"' : ''}
              class="shrink-0 min-h-[38px] px-2.5 py-1 rounded-xl border text-xs font-bold flex items-center gap-1 transition-colors ${
                active ? 'bg-coral text-white border-coral' : 'bg-bg text-sub border-border hover:text-ink'
              }">
              <span>${s.flag}</span><span>${s.name}</span>
              <span class="text-[10px] font-semibold ${active ? 'text-white/85' : 'text-cap'}">(${s.stepDays})</span>
            </button>
            ${idx < MAP_CITIES.length - 1 ? `<span class="text-cap shrink-0 text-xs">→</span>` : ''}
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function updateDayNote(dayNum, value) {
  state.notes[String(dayNum)] = value;
  saveNotes();
  const status = document.getElementById('day-note-saved');
  if (status) status.textContent = '기기에 자동 저장됨';
}

function renderQuoteParagraphs(text) {
  const parts = String(text || '').split('\n').filter(Boolean);
  return parts.map((p, idx) => {
    const openQ = idx === 0 ? '“' : '';
    const closeQ = idx === parts.length - 1 ? '”' : '';
    return `<p class="pilgrimage-quote-text">${openQ}${escapeHtml(p)}${closeQ}</p>`;
  }).join('');
}

function scrollToPilgrimageChapter(chapterId) {
  const el = document.getElementById(`chapter-${chapterId}`);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderPilgrimageCard(dayData) {
  const story = dayData && dayData.pilgrimageId ? PILGRIMAGE_STORIES[dayData.pilgrimageId] : null;
  if (!story) return '';
  const key = `pilgrimage-day-${dayData.day}`;
  const open = isSectionOpen(key, true);
  const historyItems = (story.history || []).map(item => `
    <li class="pilgrimage-history-item">
      <span class="pilgrimage-dot" aria-hidden="true"></span>
      <span>${escapeHtml(item)}</span>
    </li>
  `).join('');

  const quotesHtml = (story.quotes && story.quotes.length) ? `
    <div>
      <div class="pilgrimage-section-label">${ICONS.sparkle}<span>주요 말씀</span></div>
      <div class="space-y-2.5">
        ${story.quotes.map(q => `
          <blockquote class="pilgrimage-quote-box">
            <div class="pilgrimage-quote-badge">${ICONS.sparkle}<span>참부모님 말씀</span></div>
            ${renderQuoteParagraphs(q.text)}
            <footer class="pilgrimage-quote-source">— ${escapeHtml(q.source)}</footer>
          </blockquote>
        `).join('')}
      </div>
    </div>
  ` : '';

  const meditationHtml = story.meditation ? `
    <div class="pilgrimage-meditation-box">
      <div class="pilgrimage-section-label">${ICONS.sparkle}<span>묵상 포인트</span></div>
      <p>${escapeHtml(story.meditation)}</p>
    </div>
  ` : '';

  const speechBtnsHtml = (story.speechIds && story.speechIds.length) ? `
    <div class="space-y-2">
      <div class="pilgrimage-section-label">${ICONS.bookOpen}<span>비엔나 참부모님 말씀 전문 읽기 (오프라인)</span></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${story.speechIds.map(sid => {
          const sp = PILGRIMAGE_SPEECHES[sid];
          if (!sp) return '';
          return `
            <button type="button" onclick="openSpeechModal('${sp.id}')" class="speech-trigger-btn">
              <span class="min-w-0">
                <span class="block leading-snug">${escapeHtml(sp.shortBtnTitle)}</span>
                <span class="speech-trigger-sub">${escapeHtml(sp.shortBtnSub)}</span>
              </span>
              <span class="shrink-0">${ICONS.chevRight}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  ` : '';

  const photoHtml = (story.hasPhoto && story.photo_placeholder) ? `
    <div class="pilgrimage-photo-wrap" data-pilgrimage-photo onclick="openPilgrimageLightbox('${story.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openPilgrimageLightbox('${story.id}')}" role="button" tabindex="0">
      <img src="${escapeHtml(story.photo_placeholder)}" alt="${escapeHtml(story.title)}"
        data-pilgrimage-img="${story.id}" decoding="async"
        onload="handlePilgrimagePhotoLoad(this)" onerror="handlePilgrimagePhotoError(this)"
        class="pilgrimage-photo-img" />
      <span class="absolute bottom-2.5 right-2.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-black/60 text-white backdrop-blur-sm inline-flex items-center gap-1 pointer-events-none">${ICONS.zoomIn}<span>확대</span></span>
    </div>
  ` : '';

  const isDone = Boolean(state.pilgrimageRead[story.id]);

  return `
    <section class="pilgrimage-card" aria-label="성지순례 역사 및 말씀">
      <button type="button" id="col-btn-${key}" onclick="toggleCollapsible('${key}')" aria-expanded="${open}"
        class="pilgrimage-card-btn focus:outline-none">
        <div class="min-w-0 flex-1 space-y-1.5">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="pilgrimage-eyebrow">${ICONS.bookOpen}<span>성지순례 역사 및 말씀</span></span>
            <span class="pilgrimage-region-tag">${escapeHtml(story.dayLabel)} · ${escapeHtml(story.region)}</span>
            ${isDone ? `<span class="pilgrimage-core-badge">${ICONS.check}<span>묵상 완료</span></span>` : ''}
          </div>
          <h3 class="text-sm xs:text-base sm:text-lg font-extrabold text-ink leading-snug">${escapeHtml(story.title)}</h3>
          <div id="col-sum-${key}" class="${open ? 'hidden' : 'block'} text-xs text-sub font-medium line-clamp-1">${escapeHtml((story.history && story.history[0]) || '')}</div>
        </div>
        <span class="pilgrimage-toggle-chip">
          <span id="col-lbl-${key}">${open ? '접기' : '펼치기'}</span>
          <span id="col-chev-${key}" class="transition-transform ${open ? 'rotate-180' : ''}">${ICONS.chevDown}</span>
        </span>
      </button>
      <div id="col-body-${key}" class="${open ? 'block' : 'hidden'} pilgrimage-card-body">
        <div class="pilgrimage-inner">
          ${photoHtml}
          <div>
            <div class="pilgrimage-section-label">${ICONS.bookOpen}<span>역사 배경</span></div>
            <ul class="pilgrimage-history-list">${historyItems}</ul>
          </div>
          ${quotesHtml}
          ${speechBtnsHtml}
          ${meditationHtml}
          <div class="pilgrimage-action-row">
            <button type="button" onclick="togglePilgrimageRead('${story.id}')" class="pilgrimage-stamp-btn ${isDone ? 'is-done' : ''}" aria-pressed="${isDone}">
              ${ICONS.check}<span>${isDone ? '이 구간 묵상 완료' : '이 구간 묵상 완료 표시'}</span>
            </button>
            <button type="button" onclick="goToGuideSection('pilgrimage')" class="pilgrimage-footer-btn">
              <span>유럽·동유럽 섭리 전체 연표 보기</span>${ICONS.chevRight}
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderItinerary() {
  const dayData = ITINERARY.find(d => d.day === state.selectedDay) || ITINERARY[0];
  const hotel = dayData.hotelId ? HOTELS[dayData.hotelId] : null;
  const dayAttractions = (dayData.attractionIds || []).map(id => ATTRACTIONS[id]).filter(Boolean);
  const dayNote = state.notes[String(dayData.day)] || '';
  const pilgrimageHtml = renderPilgrimageCard(dayData);

  const mobileStickyDayChips = ITINERARY.map(d => {
    const active = d.day === state.selectedDay;
    return `
      <button type="button" onclick="selectDay(${d.day})" id="mobile-day-chip-${d.day}"
        class="shrink-0 min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors whitespace-nowrap ${
          active ? 'bg-navy text-white border-navy shadow-xs' : 'bg-surface text-sub border-border hover:text-ink'
        }">
        D${d.day} · ${d.chipCity}
      </button>
    `;
  }).join('');

  const desktopDayChips = ITINERARY.map(d => {
    const active = d.day === state.selectedDay;
    return `
      <button type="button" onclick="selectDay(${d.day})" id="day-chip-${d.day}"
        class="shrink-0 min-h-[48px] px-3 py-2 rounded-xl border text-left transition-colors ${
          active ? 'bg-navy text-white border-navy' : 'bg-bg text-ink border-border hover:bg-navy-tint'
        }">
        <div class="text-[10px] font-semibold ${active ? 'text-blue-200' : 'text-cap'}">DAY ${d.day} · ${d.date}</div>
        <div class="text-xs sm:text-sm font-bold leading-tight mt-0.5 truncate">${d.chipCity}</div>
      </button>
    `;
  }).join('');

  const timelineHtml = dayData.events.map((ev, idx) => {
    const isLast = idx === dayData.events.length - 1;
    let badges = '';
    if (ev.transport) {
      const [type, label] = ev.transport.split(':');
      const icon = type === 'plane' ? ICONS.plane : ICONS.bus;
      badges += `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-lg bg-cobalt-tint text-cobalt">${icon}<span>${escapeHtml(label)}</span></span>`;
    }
    if (ev.duration) {
      badges += `<span class="inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-bg border border-border text-sub">${escapeHtml(ev.duration)}</span>`;
    }
    return `
      <div class="relative pl-5 xs:pl-6 ${isLast ? '' : 'pb-3'}">
        ${!isLast ? '<div class="absolute left-[5px] top-3.5 bottom-0 w-0.5 bg-border"></div>' : ''}
        <div class="absolute left-0 top-2.5 w-3 h-3 rounded-full bg-surface border-[2.5px] border-cobalt"></div>
        <div class="bg-surface border border-border rounded-2xl shadow-card p-3.5 xs:p-4">
          <div class="flex flex-wrap items-center justify-between gap-1.5 mb-1">
            <div class="flex items-center gap-1.5">
              <span class="text-sm xs:text-base font-extrabold text-navy tabular-nums">${ev.time}</span>
              <span class="text-xs font-semibold text-cap">· ${escapeHtml(ev.region)}</span>
            </div>
            ${badges ? `<div class="flex flex-wrap items-center gap-1">${badges}</div>` : ''}
          </div>
          <h4 class="text-sm xs:text-base font-bold text-ink leading-snug">${escapeHtml(ev.title)}</h4>
          <p class="text-xs xs:text-sm text-sub mt-1 leading-relaxed">${escapeHtml(ev.desc)}</p>
        </div>
      </div>
    `;
  }).join('');

  const attractionsHtml = dayAttractions.length ? `
    <section class="space-y-3 pt-1">
      <div>
        <h3 class="text-base sm:text-lg font-bold text-ink">주요 관광지 사진 및 안내 (${dayAttractions.length}곳)</h3>
        <p class="text-xs text-cap">카드를 누르면 상세 설명과 큰 사진을 보실 수 있습니다</p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
        ${dayAttractions.map(a => `
          <article onclick="openAttractionModal('${a.id}')"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openAttractionModal('${a.id}')}"
            role="button" tabindex="0"
            class="bg-surface border border-border hover:border-cobalt/60 rounded-2xl shadow-card overflow-hidden flex flex-col cursor-pointer transition-all group">
            ${renderPhotoSlotHtml(a, 'aspect-[16/10]')}
            <div class="p-3.5 xs:p-4 flex-1 flex flex-col justify-between gap-2.5">
              <div class="space-y-1">
                <div class="text-sm xs:text-base font-bold text-ink leading-snug group-hover:text-cobalt transition-colors">${escapeHtml(a.name)}</div>
                <div class="text-[11px] xs:text-xs text-cap font-medium truncate">${escapeHtml(a.en)}</div>
                <p class="text-xs xs:text-sm text-sub leading-relaxed pt-0.5 line-clamp-2">${escapeHtml(a.summary)}</p>
              </div>
              <div class="text-xs font-bold text-cobalt flex items-center gap-1 pt-2 border-t border-border">
                <span>자세히 보기</span>${ICONS.chevRight}
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </section>
  ` : '';

  const hotelHtml = hotel ? `
    <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 text-navy font-bold text-sm xs:text-base">${ICONS.hotel}<span>당일 숙소</span></div>
        <span class="text-xs font-bold px-2.5 py-0.5 bg-navy-tint text-navy rounded-lg">${hotel.grade}</span>
      </div>
      <div class="bg-bg rounded-xl p-3.5">
        <div class="text-sm xs:text-base font-bold text-ink">${escapeHtml(hotel.name)}</div>
        <div class="text-xs xs:text-sm text-sub mt-1 break-words">${escapeHtml(hotel.address)}</div>
      </div>
      <div class="grid grid-cols-1 xs:grid-cols-3 gap-2">
        <button type="button" onclick="openTaxiCard('${hotel.id}')"
          class="min-h-[44px] rounded-xl bg-navy text-white hover:bg-navy-dark font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
          ${ICONS.taxi}<span>택시 카드</span>
        </button>
        <button type="button" onclick="copyHotelAddress('${hotel.id}')"
          class="min-h-[44px] rounded-xl border border-border bg-bg text-ink font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5">
          ${ICONS.copy}<span>주소 복사</span>
        </button>
        <button type="button" onclick="openHotelMap('${hotel.id}')"
          class="min-h-[44px] px-2.5 rounded-xl bg-cobalt hover:bg-cobalt-dark text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1 flex-wrap">
          <span class="flex items-center gap-1">${ICONS.mapPin}<span>구글맵</span></span>
          ${internetBadge(true)}
        </button>
      </div>
    </section>
  ` : `
    <section class="bg-surface border border-border rounded-2xl shadow-card px-4 py-3.5 flex items-center justify-between">
      <span class="text-sm font-semibold text-sub flex items-center gap-2">${ICONS.hotel}<span>숙소 안내</span></span>
      <span class="text-sm font-bold text-ink">${dayData.stayText}</span>
    </section>
  `;

  const mapAreaHtml = state.mapEngine === 'svg'
    ? renderSvgRouteMap(dayData)
    : `
      <div class="space-y-2">
        <div class="flex justify-end">
          <div class="inline-flex items-center gap-1 bg-bg p-1 rounded-xl">
            <button type="button" onclick="setMapMode('all')" class="px-2.5 min-h-[30px] rounded-lg text-xs font-bold transition-colors ${state.mapMode === 'all' ? 'bg-surface text-navy shadow-sm' : 'text-sub'}">전체 5개국</button>
            <button type="button" onclick="setMapMode('focus')" class="px-2.5 min-h-[30px] rounded-lg text-xs font-bold transition-colors ${state.mapMode === 'focus' ? 'bg-surface text-coral shadow-sm' : 'text-sub'}">오늘 구간</button>
          </div>
        </div>
        <div id="leaflet-map" class="w-full h-[240px] sm:h-[290px] rounded-xl overflow-hidden border border-border"></div>
      </div>
    `;

  return `
    <div class="fade-in space-y-4">
      <div class="mobile-sticky-daybar bg-bg/95 backdrop-blur-md py-2 border-b border-border/80 -mt-2" data-no-day-swipe="true">
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar" id="mobile-day-chips-container">${mobileStickyDayChips}</div>
      </div>

      <div class="itinerary-adaptive-grid space-y-4 lg:space-y-0" id="itinerary-swipe-zone">
        <div class="itinerary-master-col space-y-3.5">
          <section class="bg-surface border border-border rounded-2xl shadow-card p-3 xs:p-3.5 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-1.5 px-0.5">
              <div class="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-ink">${ICONS.compass}<span>동유럽 5개국 동선</span></div>
              <div class="flex items-center gap-1">
                <div class="flex items-center gap-0.5 bg-bg p-0.5 rounded-xl">
                  <button type="button" onclick="setMapEngine('svg')" class="px-2 sm:px-2.5 min-h-[30px] rounded-lg text-[11px] sm:text-xs font-bold transition-colors ${state.mapEngine === 'svg' ? 'bg-navy text-white shadow-sm' : 'text-sub'}">동선 지도</button>
                  <button type="button" onclick="setMapEngine('leaflet')" class="px-2 sm:px-2.5 min-h-[30px] rounded-lg text-[11px] sm:text-xs font-bold transition-colors ${state.mapEngine === 'leaflet' ? 'bg-cobalt text-white shadow-sm' : 'text-sub'}">실시간</button>
                </div>
                <button type="button" onclick="toggleMobileMapCollapse()" aria-label="지도 접기 또는 펼치기"
                  class="mobile-map-collapse-btn min-h-[32px] px-2 rounded-lg bg-bg border border-border text-[11px] font-bold text-sub inline-flex items-center gap-0.5">
                  <span>${state.mapCollapsedMobile ? '펼치기' : '접기'}</span>
                  <span class="transition-transform ${state.mapCollapsedMobile ? '' : 'rotate-180'}">${ICONS.chevDown}</span>
                </button>
              </div>
            </div>
            <div class="map-body-wrap ${state.mapCollapsedMobile ? 'hidden' : 'block'} space-y-2.5">${mapAreaHtml}</div>
            <div class="bg-bg rounded-xl px-3 py-2 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-[11px] font-bold text-coral">제${dayData.day}일 이동 구간</div>
                <div class="text-xs xs:text-sm font-bold text-ink truncate">${escapeHtml(dayData.flightBadge || dayData.routeSummary)}</div>
              </div>
            </div>
          </section>

          ${renderStepRouteBar(dayData)}

          <div class="desktop-day-grid bg-surface border border-border rounded-2xl shadow-card p-3.5 space-y-2">
            <div class="text-xs font-bold text-sub px-0.5">일차 선택 (Day 1 – Day 10)</div>
            <div class="grid grid-cols-2 gap-2" id="day-chips-container">${desktopDayChips}</div>
          </div>
        </div>

        <div class="space-y-4 sm:space-y-5 min-w-0">
          <div class="bg-surface border border-border rounded-2xl shadow-card p-3.5 xs:p-5 space-y-3">
            <div class="flex items-center justify-between gap-2.5">
              <div class="min-w-0">
                <div class="text-xs font-bold text-coral">DAY ${dayData.day} · ${dayData.date}(${dayData.weekday})</div>
                <h2 class="text-base xs:text-xl sm:text-2xl font-extrabold text-ink mt-0.5 leading-snug">${escapeHtml(dayData.routeTitle)}</h2>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="selectDay(${Math.max(1, dayData.day - 1)})" ${dayData.day === 1 ? 'disabled' : ''} aria-label="이전 날"
                  class="w-8 h-8 xs:w-9 xs:h-9 rounded-xl border flex items-center justify-center ${dayData.day === 1 ? 'border-border text-cap bg-bg' : 'border-border text-ink hover:bg-bg'}">${ICONS.chevLeft}</button>
                <button type="button" onclick="selectDay(${Math.min(10, dayData.day + 1)})" ${dayData.day === 10 ? 'disabled' : ''} aria-label="다음 날"
                  class="w-8 h-8 xs:w-9 xs:h-9 rounded-xl flex items-center justify-center ${dayData.day === 10 ? 'border border-border text-cap bg-bg' : 'bg-navy text-white hover:bg-navy-dark'}">${ICONS.chevRight}</button>
              </div>
            </div>
            <!-- Meal Summary Strip -->
            <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border text-[11px] font-semibold text-sub">
              <span class="px-2 py-0.5 rounded-lg bg-bg border border-border">조식: <strong class="text-ink">${dayData.meals.b}</strong></span>
              <span class="px-2 py-0.5 rounded-lg bg-bg border border-border">중식: <strong class="text-ink">${dayData.meals.l}</strong></span>
              <span class="px-2 py-0.5 rounded-lg bg-bg border border-border">석식: <strong class="text-ink">${dayData.meals.d}</strong></span>
            </div>
          </div>

          <section>${timelineHtml}</section>

          ${pilgrimageHtml}

          ${attractionsHtml}

          ${hotelHtml}

          <!-- Personal Day Memo (Collapsible: Auto-Open when note exists, Collapsed when empty) -->
          ${renderCollapsibleCard({
            key: `dayNote-${dayData.day}`,
            titleHtml: `<span class="text-xs xs:text-sm font-bold text-ink inline-flex items-center gap-1.5">${ICONS.note}<span>DAY ${dayData.day} 내 메모</span></span>`,
            badgeHtml: `<span id="day-note-saved" class="text-[11px] font-semibold text-cap">${dayNote.trim() ? '작성됨' : '기기 전용'}</span>`,
            summaryText: dayNote.trim() ? dayNote.trim().slice(0, 48) : '버스 번호 · 집결 시간 · 순례 메모 남기기',
            defaultOpen: Boolean(dayNote.trim()),
            bodyHtml: `
              <textarea id="day-note-input" rows="3" oninput="updateDayNote(${dayData.day}, this.value)"
                placeholder="예: 2호차 버스, 17:30 광장 분수대 앞 집결, 기념품 메모..."
                class="w-full rounded-xl bg-bg border border-border px-3 py-2 text-xs xs:text-sm text-ink placeholder:text-cap focus:outline-none focus:border-cobalt resize-y">${escapeHtml(dayNote)}</textarea>
            `
          })}

          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <button type="button" onclick="selectDay(${Math.max(1, dayData.day - 1)})" ${dayData.day === 1 ? 'disabled' : ''}
              class="min-h-[48px] rounded-xl border font-bold text-sm flex items-center justify-center gap-1 transition-colors ${dayData.day === 1 ? 'border-border bg-bg text-cap cursor-not-allowed' : 'border-border bg-surface text-ink'}">
              ${ICONS.chevLeft}<span>이전 날</span>
            </button>
            <button type="button" onclick="selectDay(${Math.min(10, dayData.day + 1)})" ${dayData.day === 10 ? 'disabled' : ''}
              class="min-h-[48px] rounded-xl font-bold text-sm flex items-center justify-center gap-1 transition-colors ${dayData.day === 10 ? 'border border-border bg-bg text-cap cursor-not-allowed' : 'bg-navy text-white'}">
              <span>다음 날</span>${ICONS.chevRight}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// =========================================================================
// 18. TAB 3: PACKING-FLOW CHECKLIST (SURGICAL PARTIAL DOM UPDATES!)
// =========================================================================
function renderChecklistItemRow(item) {
  const packTag = item.pack === 'carryon'
    ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cobalt-tint text-cobalt shrink-0">기내</span>`
    : `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-navy-tint text-navy shrink-0">위탁</span>`;
  const reqTag = item.category === 'required'
    ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-coral-tint text-coral shrink-0">필수</span>` : '';

  return `
    <div id="chk-row-${item.id}" class="flex items-start gap-3 p-3.5 rounded-2xl border transition-colors ${
      item.checked ? 'bg-bg border-border opacity-75' : 'bg-surface border-border shadow-card'
    }">
      <button type="button" onclick="toggleChecklistItem('${item.id}')" aria-pressed="${item.checked}"
        class="flex items-start gap-3 flex-1 text-left min-w-0 min-h-[40px]">
        <span data-chk-box class="mt-0.5 w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
          item.checked ? 'bg-cobalt border-cobalt text-white' : 'border-cap/60 bg-surface text-transparent'
        }">${ICONS.check}</span>
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span data-chk-title class="text-sm sm:text-base font-bold leading-snug ${item.checked ? 'line-through text-cap' : 'text-ink'}">${escapeHtml(item.title)}</span>
            ${reqTag}${packTag}
          </div>
          ${item.desc ? `<div class="text-xs text-sub mt-0.5 leading-relaxed">${escapeHtml(item.desc)}</div>` : ''}
        </div>
      </button>
      ${item.category === 'custom' ? `
        <button type="button" onclick="deleteCustomItem('${item.id}')" aria-label="항목 삭제"
          class="w-9 h-9 rounded-xl bg-bg text-sub hover:text-coral flex items-center justify-center shrink-0">${ICONS.trash}</button>
      ` : ''}
    </div>
  `;
}

function renderChecklist() {
  const total = state.checklist.length;
  const done = state.checklist.filter(i => i.checked).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const filtered = state.checklist.filter(item => {
    if (state.checklistFilter === 'required') return item.category === 'required';
    if (state.checklistFilter === 'carryon') return item.pack === 'carryon';
    if (state.checklistFilter === 'checked') return item.pack === 'checked';
    if (state.checklistFilter === 'remaining') return !item.checked;
    return true;
  });

  const carryonItems = filtered.filter(i => i.pack === 'carryon');
  const checkedBagItems = filtered.filter(i => i.pack !== 'carryon');

  return `
    <div class="fade-in max-w-3xl mx-auto space-y-4 sm:space-y-5">
      <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 class="text-lg sm:text-xl font-extrabold text-ink">준비물 체크리스트</h1>
            <p class="text-xs text-cap mt-0.5">기내 가방 · 위탁 캐리어별 분류 (기기 자동 저장)</p>
          </div>
          <button type="button" onclick="openOverlay('reset')"
            class="min-h-[38px] px-3 rounded-xl bg-bg text-xs font-bold text-sub hover:text-coral">초기화</button>
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm font-bold">
            <span id="chk-progress-label" class="text-cobalt">전체 ${done} / ${total} 완료</span>
            <span id="chk-progress-pct" class="text-sub">${pct}%</span>
          </div>
          <div class="w-full h-2.5 bg-bg rounded-full overflow-hidden">
            <div id="chk-progress-bar" class="h-full bg-cobalt rounded-full transition-all duration-300" style="width: ${pct}%"></div>
          </div>
        </div>

        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          ${[
            { id: 'all', label: '전체' },
            { id: 'required', label: '필수' },
            { id: 'carryon', label: '기내 가방' },
            { id: 'checked', label: '위탁 캐리어' },
            { id: 'remaining', label: '미완료' }
          ].map(f => `
            <button type="button" onclick="setChecklistFilter('${f.id}')"
              class="shrink-0 min-h-[38px] px-3 rounded-xl text-xs font-bold transition-colors ${
                state.checklistFilter === f.id ? 'bg-navy text-white' : 'bg-bg text-sub hover:text-ink'
              }">${f.label}</button>
          `).join('')}
        </div>

        <form onsubmit="addCustomItem(event)" class="flex gap-2">
          <input id="custom-item-input" type="text" placeholder="개인 준비물 추가 (예: 장갑, 핫팩)" maxlength="60"
            class="flex-1 min-w-0 min-h-[46px] px-3.5 rounded-xl bg-bg border border-border text-sm text-ink placeholder:text-cap focus:outline-none focus:border-cobalt" />
          <select id="custom-item-pack" aria-label="보관 위치"
            class="min-h-[46px] px-2.5 rounded-xl bg-bg border border-border text-xs font-bold text-ink focus:outline-none">
            <option value="checked">위탁</option>
            <option value="carryon">기내</option>
          </select>
          <button type="submit" class="min-h-[46px] px-4 rounded-xl bg-cobalt hover:bg-cobalt-dark text-white font-bold text-sm shrink-0">추가</button>
        </form>
      </section>

      ${carryonItems.length ? `
        <section class="space-y-2.5">
          <div class="flex items-center justify-between px-1">
            <h2 class="text-sm sm:text-base font-bold text-ink">기내 가방 (반드시 휴대)</h2>
            <span class="text-xs font-semibold text-cobalt">여권·현금·보조배터리 · ${carryonItems.length}개</span>
          </div>
          <div class="space-y-2">${carryonItems.map(renderChecklistItemRow).join('')}</div>
        </section>
      ` : ''}

      ${checkedBagItems.length ? `
        <section class="space-y-2.5">
          <div class="flex items-center justify-between px-1">
            <h2 class="text-sm sm:text-base font-bold text-ink">위탁 캐리어 (23kg 이하)</h2>
            <span class="text-xs font-semibold text-cap">의류·액체 세면도구 · ${checkedBagItems.length}개</span>
          </div>
          <div class="space-y-2">${checkedBagItems.map(renderChecklistItemRow).join('')}</div>
        </section>
      ` : ''}

      ${!filtered.length ? `<div class="bg-surface border border-border rounded-2xl p-8 text-center text-sm text-cap">해당 조건의 항목이 없습니다.</div>` : ''}
    </div>
  `;
}

function toggleChecklistItem(id) {
  const item = state.checklist.find(i => i.id === id);
  if (!item) return;
  item.checked = !item.checked;
  saveChecklist();

  // Surgical Partial DOM Update (Zero Scroll Jump / Zero Full Re-render!)
  if (state.checklistFilter === 'remaining' && item.checked) {
    render();
  } else {
    const row = document.getElementById(`chk-row-${id}`);
    if (row) {
      row.className = `flex items-start gap-3 p-3.5 rounded-2xl border transition-colors ${item.checked ? 'bg-bg border-border opacity-75' : 'bg-surface border-border shadow-card'}`;
      const btn = row.querySelector('button[aria-pressed]');
      if (btn) btn.setAttribute('aria-pressed', String(item.checked));
      const box = row.querySelector('[data-chk-box]');
      if (box) box.className = `mt-0.5 w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${item.checked ? 'bg-cobalt border-cobalt text-white' : 'border-cap/60 bg-surface text-transparent'}`;
      const ttl = row.querySelector('[data-chk-title]');
      if (ttl) ttl.className = `text-sm sm:text-base font-bold leading-snug ${item.checked ? 'line-through text-cap' : 'text-ink'}`;
    }
    const total = state.checklist.length;
    const done = state.checklist.filter(i => i.checked).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const lbl = document.getElementById('chk-progress-label');
    const pEl = document.getElementById('chk-progress-pct');
    const bar = document.getElementById('chk-progress-bar');
    if (lbl) lbl.textContent = `전체 ${done} / ${total} 완료`;
    if (pEl) pEl.textContent = `${pct}%`;
    if (bar) bar.style.width = `${pct}%`;
  }
  showToast(item.checked ? `'${item.title}' 준비 완료` : `'${item.title}' 체크 해제`);
}

// =========================================================================
// 19. TAB 4: TOOLS & GUIDE (HOTELS + CURRENCY + SOS/PHRASES + WALLET + BAGGAGE + TIPS + OFFLINE/PRINT)
// =========================================================================
function updateCurrencyResultDom() {
  const c = CURRENCIES[state.currency.code];
  const rate = Number(state.currency.rates[state.currency.code]) || c.defaultRate;
  const raw = parseFloat(String(state.currency.amount).replace(/,/g, '')) || 0;
  const mult = state.currency.addTip ? 1.1 : 1;
  const outEl = document.getElementById('curr-result-main');
  const subEl = document.getElementById('curr-result-sub');
  if (!outEl || !subEl) return;

  if (state.currency.dir === 'toKRW') {
    const krw = Math.round(raw * rate * mult);
    outEl.textContent = `약 ${krw.toLocaleString('ko-KR')}원`;
    subEl.textContent = state.currency.addTip
      ? `원금 ${Math.round(raw * rate).toLocaleString('ko-KR')}원 + 10% 팁 ${Math.round(raw * rate * 0.1).toLocaleString('ko-KR')}원 (1 ${c.code} = ${rate}원)`
      : `기준 환율: 1 ${c.code} (${c.symbol}) = ${rate.toLocaleString('ko-KR')}원`;
  } else {
    const fx = rate > 0 ? (raw / rate) * mult : 0;
    const formatted = state.currency.code === 'HUF' ? Math.round(fx).toLocaleString('ko-KR') : fx.toFixed(2);
    outEl.textContent = `${formatted} ${c.symbol} (${c.code})`;
    subEl.textContent = `기준 환율: 1 ${c.code} = ${rate.toLocaleString('ko-KR')}원${state.currency.addTip ? ' (10% 팁 포함)' : ''}`;
  }
}

function setCurrencyCode(code) {
  state.currency.code = code;
  state.currency.amount = String(CURRENCIES[code].presets[1]);
  render();
}
function setCurrencyAmount(val) {
  state.currency.amount = String(val);
  const inp = document.getElementById('curr-amount-input');
  if (inp && inp.value !== String(val)) inp.value = String(val);
  updateCurrencyResultDom();
}
function toggleCurrencyDir() {
  state.currency.dir = state.currency.dir === 'toKRW' ? 'fromKRW' : 'toKRW';
  state.currency.amount = state.currency.dir === 'toKRW' ? String(CURRENCIES[state.currency.code].presets[1]) : '50000';
  render();
}
function toggleCurrencyTip() {
  state.currency.addTip = !state.currency.addTip;
  render();
}
function updateCustomRate(code, val) {
  const n = parseFloat(val);
  if (!isNaN(n) && n > 0) {
    state.currency.rates[code] = n;
    state.currency.updatedAt = '사용자 직접 설정';
    saveRates();
    updateCurrencyResultDom();
  }
}

async function refreshLiveRates() {
  if (!state.isOnline) { showToast('오프라인 상태에서는 저장된 기준 환율을 사용합니다.'); return; }
  try {
    const res = await fetch('https://api.frankfurter.app/latest?from=EUR&to=KRW,HUF,CZK');
    if (!res.ok) throw new Error('rate');
    const data = await res.json();
    const eurToKrw = data.rates.KRW;
    if (eurToKrw) {
      state.currency.rates.EUR = Math.round(eurToKrw * 10) / 10;
      if (data.rates.HUF) state.currency.rates.HUF = Math.round((eurToKrw / data.rates.HUF) * 100) / 100;
      if (data.rates.CZK) state.currency.rates.CZK = Math.round((eurToKrw / data.rates.CZK) * 10) / 10;
      state.currency.updatedAt = `실시간 동기화 (${data.date})`;
      saveRates();
      render();
      showToast('최신 환율로 업데이트되었습니다.');
    }
  } catch (e) {
    showToast('환율 서버 연결에 실패해 오프라인 기준 환율을 유지합니다.');
  }
}

function updateWalletField(key, val) {
  state.wallet[key] = val;
  saveWallet();
}

function renderTimelineQuoteInner(t, expanded) {
  const q = t.quote;
  const hasPreview = Boolean(q.preview);
  const body = (hasPreview && !expanded)
    ? `<p class="pilgrimage-quote-text">“${escapeHtml(q.preview)}”</p>`
    : renderQuoteParagraphs(q.text);
  const toggleBtn = hasPreview ? `
    <button type="button" onclick="toggleTimelineQuote('${t.id}')" class="pilgrimage-quote-expand-btn">
      <span>${expanded ? '요약으로 접기' : '나비작전 말씀 전문 펼쳐보기'}</span>
      <span class="transition-transform ${expanded ? 'rotate-180' : ''}">${ICONS.chevDown}</span>
    </button>
  ` : '';
  return `
    <div class="pilgrimage-quote-badge">${ICONS.sparkle}<span>참부모님 말씀</span></div>
    ${body}
    ${toggleBtn}
    <footer class="pilgrimage-quote-source">— ${escapeHtml(q.source)}</footer>
  `;
}

function renderGuide() {
  let bodyHtml = '';

  if (state.guideSection === 'pilgrimage') {
    const fontLabel = state.fontSize === 'xlarge' ? '글자 최대' : state.fontSize === 'large' ? '글자 크게' : '글자 키우기';
    const doneCount = PILGRIMAGE_STORY_LIST.filter(s => Boolean(state.pilgrimageRead[s.id])).length;
    const totalStages = PILGRIMAGE_STORY_LIST.length;
    const progressPct = Math.round((doneCount / totalStages) * 100);

    const stepperHtml = PILGRIMAGE_TIMELINE.map(t => `
      <button type="button" onclick="scrollToPilgrimageChapter('${t.id}')" class="pilgrimage-step-pill">
        <span class="pilgrimage-step-no">${t.stepNo} · ${escapeHtml(t.period.split(' ')[0])}</span>
        <span class="pilgrimage-step-name">${escapeHtml(t.shortTitle)}</span>
      </button>
    `).join('');

    const chapterCardsHtml = PILGRIMAGE_TIMELINE.map((t, idx) => {
      const isLast = idx === PILGRIMAGE_TIMELINE.length - 1;
      const jumpDay = t.relatedDays && t.relatedDays.length ? t.relatedDays[0] : null;
      const expanded = Boolean(state.expandedQuotes[t.id]);
      return `
        <article id="chapter-${t.id}" class="pilgrimage-chapter-card space-y-3">
          <div class="flex items-start gap-2.5">
            <span class="pilgrimage-chapter-num" aria-hidden="true">${t.stepNo}</span>
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="pilgrimage-eyebrow">${escapeHtml(t.period)}</span>
                <span class="pilgrimage-region-tag">${t.flags || ''} ${escapeHtml(t.region)}</span>
              </div>
              <h3 class="text-base sm:text-lg font-extrabold text-ink leading-snug">${escapeHtml(t.title)}</h3>
              ${t.corePoint ? `<span class="pilgrimage-core-badge">${escapeHtml(t.corePoint)}</span>` : ''}
            </div>
          </div>

          <p class="pilgrimage-prose">${escapeHtml(t.summary)}</p>

          ${t.quote ? `
            <blockquote id="tl-quote-wrap-${t.id}" class="pilgrimage-quote-box">
              ${renderTimelineQuoteInner(t, expanded)}
            </blockquote>
          ` : ''}

          ${(t.speechId || jumpDay) ? `
            <div class="pilgrimage-action-row">
              ${t.speechId && PILGRIMAGE_SPEECHES[t.speechId] ? `
                <button type="button" onclick="openSpeechModal('${t.speechId}')" class="pilgrimage-day-jump">
                  ${ICONS.bookOpen}<span>${escapeHtml(t.speechLabel || '말씀 전문 읽기')}</span>${ICONS.chevRight}
                </button>
              ` : ''}
              ${jumpDay ? `
                <button type="button" onclick="state.activeTab='itinerary'; selectDay(${jumpDay})"
                  class="${t.speechId ? 'pilgrimage-footer-btn' : 'pilgrimage-day-jump'}">
                  <span>${escapeHtml(t.jumpLabel || `Day ${jumpDay} 일정`)}</span>${ICONS.chevRight}
                </button>
              ` : ''}
            </div>
          ` : ''}
        </article>
        ${!isLast ? `
          <div class="pilgrimage-connector" aria-hidden="true">
            <span class="pilgrimage-connector-pill">${ICONS.chevDown}<span>${escapeHtml(t.nextFlowLabel || '다음 이야기')}</span></span>
          </div>
        ` : ''}
      `;
    }).join('');

    const storyIndexHtml = PILGRIMAGE_STORY_LIST.map(s => {
      const isDone = Boolean(state.pilgrimageRead[s.id]);
      const highlightText = s.meditation
        ? s.meditation
        : (s.quotes && s.quotes[0] ? `“${s.quotes[0].text}”` : '');
      const highlightTitle = s.meditation ? '이곳에서의 묵상 포인트' : '대표 말씀';
      const speechQuickLinks = (s.speechIds && s.speechIds.length) ? `
        <div class="flex flex-wrap gap-1.5 pt-1">
          ${s.speechIds.map(sid => {
            const sp = PILGRIMAGE_SPEECHES[sid];
            if (!sp) return '';
            return `
              <button type="button" onclick="openSpeechModal('${sp.id}')" class="pilgrimage-quote-expand-btn" style="margin-top:0">
                ${ICONS.bookOpen}<span>${sp.id === 'vienna_2015' ? '2015년 말씀 전문' : '2018년 축승회 전문'}</span>
              </button>
            `;
          }).join('')}
        </div>
      ` : '';

      return `
        <article class="pilgrimage-card p-4 xs:p-5 space-y-3 flex flex-col justify-between">
          <div class="space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-1.5">
              <span class="pilgrimage-eyebrow">${escapeHtml(s.stageNo || s.dayLabel)}</span>
              <button type="button" onclick="togglePilgrimageRead('${s.id}')" class="pilgrimage-stamp-btn ${isDone ? 'is-done' : ''}" aria-pressed="${isDone}">
                ${ICONS.check}<span>${isDone ? '묵상 완료' : '묵상 체크'}</span>
              </button>
            </div>
            <div class="text-xs font-bold text-sub">${s.flags || ''} ${escapeHtml(s.dayLabel)} · ${escapeHtml(s.region)}</div>
            <h4 class="text-base font-extrabold text-ink leading-snug">${escapeHtml(s.title)}</h4>
            <p class="text-xs xs:text-sm text-sub leading-relaxed">${escapeHtml((s.history && s.history[0]) || '')}</p>
            ${highlightText ? `
              <div class="pilgrimage-meditation-box">
                <div class="text-[11px] font-extrabold text-navy mb-0.5">${highlightTitle}</div>
                <p class="text-xs leading-relaxed">${escapeHtml(highlightText)}</p>
              </div>
            ` : ''}
            ${speechQuickLinks}
          </div>
          <button type="button" onclick="state.activeTab='itinerary'; selectDay(${s.days[0]})" class="pilgrimage-footer-btn">
            <span>${escapeHtml(s.dayLabel)} 일정 · 말씀 열기</span>${ICONS.chevRight}
          </button>
        </article>
      `;
    }).join('');

    const glossaryBodyHtml = `
      <div class="grid grid-cols-1 fold:grid-cols-2 gap-3">
        ${PILGRIMAGE_GLOSSARY.map(g => `
          <div class="pilgrimage-glossary-item space-y-1">
            <div class="text-sm font-extrabold text-ink">${escapeHtml(g.term)}</div>
            <p class="text-xs xs:text-sm text-sub leading-relaxed">${escapeHtml(g.desc)}</p>
          </div>
        `).join('')}
      </div>
    `;

    bodyHtml = `
      <div class="pilgrimage-page-wrap space-y-4 sm:space-y-5">
        <!-- Compact Hero Introduction + 4-Step Quick Flow -->
        <section class="pilgrimage-hero-banner space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="pilgrimage-hero-pill">${ICONS.bookOpen}<span>누구나 쉽게 읽는 성지순례 이야기</span></span>
            <button type="button" onclick="cycleFontSize()" class="pilgrimage-font-helper" aria-label="글자 크기 변경">
              <span id="pilgrimage-font-helper-label">가 ${fontLabel}</span>
            </button>
          </div>

          <div class="space-y-1">
            <h2 class="text-lg xs:text-xl sm:text-2xl font-extrabold text-white leading-snug">
              참부모님 유럽·동유럽 순회 역사 및 말씀
            </h2>
            <p class="text-xs xs:text-sm text-slate-200 leading-relaxed">
              1965년 첫 출발부터 냉전기 ‘나비작전’, 2015·2018년 비엔나 말씀까지 4가지 이야기를 따라가 보세요.
            </p>
          </div>

          <div class="pilgrimage-stepper-grid">${stepperHtml}</div>
        </section>

        <!-- STEP 1: Chronological Story Chapters -->
        <section class="space-y-3">
          <div class="pilgrimage-section-head">
            <span class="pilgrimage-step-kicker">${ICONS.bookOpen}<span>STEP 1 · 시간 순서로 읽는 이야기</span></span>
            <h3 class="text-base sm:text-lg font-extrabold text-ink">유럽·동유럽 섭리 4가지 핵심 장면</h3>
            <p class="text-xs xs:text-sm text-sub">위에서 아래로 천천히 읽어 내려가시면 이번 성지순례의 의미가 자연스럽게 이어집니다.</p>
          </div>
          <div class="space-y-2">${chapterCardsHtml}</div>
        </section>

        <!-- STEP 2: Connecting History to Our 5-Country Route + Reflection Progress -->
        <section class="space-y-3 pt-1">
          <div class="pilgrimage-section-head">
            <span class="pilgrimage-step-kicker">${ICONS.compass}<span>STEP 2 · 이번 여정과 연결하기</span></span>
            <h3 class="text-base sm:text-lg font-extrabold text-ink">우리가 걷는 5개국 성지순례 4구간</h3>
            <p class="text-xs xs:text-sm text-sub">각 구간을 읽고 묵상 완료를 체크하며 성지순례를 준비해 보세요.</p>
          </div>

          <div class="pilgrimage-progress-bar">
            <div class="flex items-center justify-between text-xs font-extrabold">
              <span class="text-ink">성지순례 묵상 진행 현황</span>
              <span class="text-cobalt">${doneCount} / ${totalStages} 구간 완료 (${progressPct}%)</span>
            </div>
            <div class="pilgrimage-progress-track">
              <div class="pilgrimage-progress-fill" style="width: ${progressPct}%"></div>
            </div>
          </div>

          <div class="grid grid-cols-1 fold:grid-cols-2 gap-3.5">${storyIndexHtml}</div>
        </section>

        <!-- STEP 3: Easy Glossary for All Ages -->
        <section class="pt-1">
          ${renderCollapsibleCard({
            key: 'guidePilgrimageGlossary',
            titleHtml: '<h3 class="text-sm xs:text-base font-extrabold text-ink">STEP 3 · 처음 접하는 용어 쉽게 알기</h3>',
            badgeHtml: '<span class="pilgrimage-region-tag">핵심 6가지</span>',
            summaryText: '성지 택정 · 나비작전 · CARP · 유엔 제5사무국 · 돌감람나무 · 종족 메시아',
            defaultOpen: true,
            bodyHtml: glossaryBodyHtml
          })}
        </section>

        <!-- Gentle Closing Transition CTA -->
        <section class="pilgrimage-closing-cta space-y-3">
          <div class="space-y-1">
            <div class="text-xs font-bold text-blue-200">성지순례 준비 완료 · 오프라인 100% 지원</div>
            <h3 class="text-base sm:text-lg font-extrabold text-white leading-snug">이제 실제 10일 동선과 일정을 함께 살펴볼까요?</h3>
            <p class="text-xs xs:text-sm text-slate-200 leading-relaxed">
              일정 탭의 Day 2~Day 8 상단에서도 이동 중에 언제든 성지순례 역사와 말씀 전문을 다시 펼쳐 보실 수 있습니다.
            </p>
          </div>
          <div class="grid grid-cols-1 xs:grid-cols-2 gap-2">
            <button type="button" onclick="state.activeTab='itinerary'; selectDay(2)"
              class="min-h-[46px] px-4 rounded-xl bg-white text-[#0F172A] hover:bg-slate-50 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors">
              <span>Day 2 첫 성지순례 일정 보기</span>${ICONS.chevRight}
            </button>
            <button type="button" onclick="printSummary()"
              class="min-h-[46px] px-4 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors">
              ${ICONS.printer}<span>A4 요약표 인쇄 / PDF</span>
            </button>
          </div>
        </section>
      </div>
    `;
  } else if (state.guideSection === 'hotels') {
    bodyHtml = `
      <div class="space-y-4 sm:space-y-5">
        <div class="grid grid-cols-1 fold:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          ${HOTEL_LIST.map(h => `
            <article class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 flex flex-col justify-between gap-3.5">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-bold text-coral">${h.date} · ${h.city}</span>
                  <span class="text-xs font-semibold text-cap">${h.grade}</span>
                </div>
                <h3 class="text-sm xs:text-base font-bold text-ink leading-snug">${escapeHtml(h.name)}</h3>
                <p class="text-xs xs:text-sm text-sub break-words">${escapeHtml(h.address)}</p>
              </div>
              <div class="space-y-2 pt-2 border-t border-border">
                <button type="button" onclick="openTaxiCard('${h.id}')"
                  class="w-full min-h-[42px] rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
                  ${ICONS.taxi}<span>기사님께 보여주기 (큰 글씨)</span>
                </button>
                <div class="grid grid-cols-2 gap-2">
                  <button type="button" onclick="copyHotelAddress('${h.id}')"
                    class="min-h-[40px] rounded-xl border border-border bg-bg text-ink font-semibold text-xs flex items-center justify-center gap-1">
                    ${ICONS.copy}<span>주소 복사</span>
                  </button>
                  <button type="button" onclick="openHotelMap('${h.id}')"
                    class="min-h-[40px] px-2 rounded-xl bg-cobalt hover:bg-cobalt-dark text-white font-semibold text-xs flex items-center justify-center gap-1">
                    ${ICONS.mapPin}<span>구글맵</span>
                  </button>
                </div>
              </div>
            </article>
          `).join('')}
        </div>

        ${renderCollapsibleCard({
          key: 'guideHotelTips',
          titleHtml: '<h3 class="text-base sm:text-lg font-bold text-ink">유럽 호텔 이용 안내 (7항목)</h3>',
          summaryText: '드라이기 · 조식 · 생수 · 건식화장실 · 실내온도 · 취사 등 7항목 보기',
          defaultOpen: false,
          bodyHtml: `
            <div class="grid grid-cols-1 fold:grid-cols-2 gap-3 text-xs xs:text-sm text-sub leading-relaxed">
              <div class="p-3.5 bg-bg rounded-xl"><strong class="text-ink block mb-1">편의시설</strong>수건·드라이기 구비(바람이 약하므로 개인 드라이기 지참 추천). 샴푸·바디워시는 한국에서 지참 권장.</div>
              <div class="p-3.5 bg-bg rounded-xl"><strong class="text-ink block mb-1">조식</strong>기본 포함. 유럽식(빵, 과일, 치즈, 계란, 소시지 등)으로 제공됩니다.</div>
              <div class="p-3.5 bg-bg rounded-xl"><strong class="text-ink block mb-1">물 (생수)</strong>객실 내 미구비인 경우가 많습니다. 현지 마트에서 개별 구매 안내 예정입니다.</div>
              <div class="p-3.5 bg-bg rounded-xl"><strong class="text-ink block mb-1">화장실</strong>대부분 건식 화장실입니다. 세면대 사용 시 바닥에 물이 튀지 않도록 주의해 주세요.</div>
              <div class="p-3.5 bg-bg rounded-xl"><strong class="text-ink block mb-1">실내 온도</strong>라디에이터 난방으로 한국보다 덜 따뜻합니다. 따뜻한 겨울용 잠옷 준비 권장.</div>
              <div class="p-3.5 bg-bg rounded-xl"><strong class="text-ink block mb-1">호텔 등급</strong>3-4성급 이용(엘리베이터가 작을 수 있어 28인치 이하 캐리어 권장).</div>
              <div class="p-3.5 bg-bg rounded-xl fold:col-span-2"><strong class="text-ink block mb-1">취사</strong>취사는 불가합니다. 컵라면 정도는 가능하므로 간단한 인스턴트 한식 준비를 추천합니다.</div>
            </div>
          `
        })}
      </div>
    `;
  } else if (state.guideSection === 'currency') {
    const cur = CURRENCIES[state.currency.code];
    const rate = state.currency.rates[state.currency.code];
    bodyHtml = `
      <div class="max-w-2xl mx-auto space-y-4">
        <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-base sm:text-lg font-extrabold text-ink">동유럽 3개 통화 오프라인 환율 계산기</h2>
              <p class="text-xs text-cap mt-0.5">${escapeHtml(state.currency.updatedAt)}</p>
            </div>
            <button type="button" onclick="refreshLiveRates()"
              class="min-h-[36px] px-3 rounded-xl bg-bg border border-border text-xs font-bold text-cobalt inline-flex items-center gap-1">
              ${ICONS.refresh}<span>환율 동기화</span>
            </button>
          </div>

          <!-- Currency Tabs -->
          <div class="grid grid-cols-3 gap-1.5 bg-bg p-1 rounded-xl">
            ${Object.values(CURRENCIES).map(c => `
              <button type="button" onclick="setCurrencyCode('${c.code}')"
                class="min-h-[44px] rounded-lg px-2 py-1.5 text-center transition-colors ${state.currency.code === c.code ? 'bg-navy text-white shadow-sm' : 'text-sub hover:text-ink'}">
                <div class="text-xs sm:text-sm font-extrabold">${c.symbol} ${c.code}</div>
                <div class="text-[10px] ${state.currency.code === c.code ? 'text-blue-200' : 'text-cap'} truncate">${c.name}</div>
              </button>
            `).join('')}
          </div>

          <!-- Input + Swap -->
          <div class="space-y-2">
            <div class="flex items-center justify-between text-xs font-bold text-sub">
              <span>${state.currency.dir === 'toKRW' ? `${cur.name} (${cur.symbol}) 입력` : '한국 원화 (KRW) 입력'}</span>
              <button type="button" onclick="toggleCurrencyDir()" class="text-cobalt hover:underline">⇄ 원화/현지화 전환</button>
            </div>
            <input id="curr-amount-input" type="number" inputmode="decimal" value="${escapeHtml(state.currency.amount)}"
              oninput="setCurrencyAmount(this.value)"
              class="w-full min-h-[54px] px-4 rounded-xl bg-bg border-2 border-border focus:border-cobalt text-xl sm:text-2xl font-extrabold text-ink tabular-nums focus:outline-none" />
          </div>

          <!-- Quick Presets -->
          <div class="flex flex-wrap items-center gap-1.5">
            ${(state.currency.dir === 'toKRW' ? cur.presets : [10000, 30000, 50000, 100000, 200000]).map(v => `
              <button type="button" onclick="setCurrencyAmount(${v})"
                class="min-h-[36px] px-3 rounded-xl bg-bg border border-border hover:border-cobalt text-xs font-bold text-ink tabular-nums">
                ${state.currency.dir === 'toKRW' ? `${v.toLocaleString()}${cur.symbol}` : `${(v/10000)}만원`}
              </button>
            `).join('')}
            <button type="button" onclick="toggleCurrencyTip()"
              class="min-h-[36px] px-3 rounded-xl border text-xs font-bold transition-colors ${state.currency.addTip ? 'bg-coral text-white border-coral' : 'bg-coral-tint text-coral border-coral/30'}">
              +10% 팁 ${state.currency.addTip ? '적용 중' : '추가'}
            </button>
          </div>

          <!-- Output Box -->
          <div class="bg-navy-tint border border-border rounded-2xl p-4 space-y-1">
            <div class="text-xs font-bold text-sub">계산 결과 (${cur.countries})</div>
            <div id="curr-result-main" class="text-2xl sm:text-3xl font-extrabold text-ink tabular-nums">-</div>
            <div id="curr-result-sub" class="text-xs text-sub"></div>
          </div>

          <!-- Editable Base Rates -->
          <div class="pt-2 border-t border-border space-y-2">
            <div class="text-xs font-bold text-cap">기준 환율 직접 수정 (1단위당 원화)</div>
            <div class="grid grid-cols-3 gap-2">
              ${Object.values(CURRENCIES).map(c => `
                <label class="bg-bg rounded-xl p-2 border border-border block">
                  <span class="block text-[10px] font-bold text-cap">1 ${c.code} (원)</span>
                  <input type="number" step="0.01" value="${state.currency.rates[c.code]}"
                    onchange="updateCustomRate('${c.code}', this.value)"
                    class="w-full bg-transparent text-xs sm:text-sm font-bold text-ink tabular-nums focus:outline-none mt-0.5" />
                </label>
              `).join('')}
            </div>
          </div>
        </section>
      </div>
    `;
  } else if (state.guideSection === 'sos') {
    const grp = SURVIVAL_PHRASES[state.phraseLang] || SURVIVAL_PHRASES.de;
    const leaderPhone = (state.wallet.leaderPhone || '').trim();
    bodyHtml = `
      <div class="grid grid-cols-1 fold:grid-cols-2 gap-4">
        <!-- Emergency SOS Calls -->
        <section class="bg-surface border border-coral/35 rounded-2xl shadow-card p-4 xs:p-5 space-y-3.5">
          <div class="flex items-center gap-2 text-coral font-extrabold text-base sm:text-lg">
            ${ICONS.phone}<span>긴급 연락망 (SOS)</span>
          </div>

          <div class="space-y-2">
            <a href="tel:112" class="w-full min-h-[54px] px-4 rounded-xl bg-coral text-white font-extrabold text-sm sm:text-base flex items-center justify-between shadow-sm">
              <span>유럽 통합 긴급신고 (경찰·구급·소방)</span>
              <span class="text-lg tabular-nums">112</span>
            </a>
            <a href="tel:+82232100404" class="w-full min-h-[50px] px-4 rounded-xl bg-navy text-white font-bold text-xs sm:text-sm flex items-center justify-between">
              <span>대한민국 외교부 영사콜센터 (24시)</span>
              <span class="tabular-nums">+82-2-3210-0404</span>
            </a>
            ${leaderPhone ? `
              <a href="tel:${escapeHtml(leaderPhone)}" class="w-full min-h-[50px] px-4 rounded-xl bg-cobalt text-white font-bold text-xs sm:text-sm flex items-center justify-between">
                <span>인솔자/가이드 (${escapeHtml(state.wallet.leaderName || '담당자')})</span>
                <span class="tabular-nums">${escapeHtml(leaderPhone)}</span>
              </a>
            ` : `
              <button type="button" onclick="goToGuideSection('wallet')"
                class="w-full min-h-[48px] px-4 rounded-xl bg-bg border border-dashed border-border text-xs sm:text-sm font-bold text-cobalt flex items-center justify-between">
                <span>인솔자·가이드 번호 등록하기 (내 지갑)</span>${ICONS.chevRight}
              </button>
            `}
          </div>

          ${renderCollapsibleCard({
            key: 'guidePassportLoss',
            cardClass: 'bg-bg border border-border rounded-xl',
            titleHtml: '<span class="text-xs sm:text-sm font-bold text-ink">여권 분실 시 3단계 대처 안내</span>',
            summaryText: '경찰 분실신고서 → 한국 대사관 긴급여권 → 카드 일시정지',
            defaultOpen: false,
            bodyHtml: `
              <div class="space-y-1.5 text-xs text-sub leading-relaxed">
                <div>1. 즉시 인솔자 연락 및 가까운 경찰서에서 <strong class="text-ink">분실신고서(Police Report)</strong> 발급</div>
                <div>2. 여권 사본(사진)·증명사진 지참 후 관할 한국 대사관에서 <strong class="text-ink">긴급여권</strong> 신청</div>
                <div>3. 카드 분실 시 즉시 카드사 앱에서 해외 결제 일시정지</div>
              </div>
            `
          })}
        </section>

        <!-- 5-Country Survival Phrasebook -->
        <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-3.5">
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-base sm:text-lg font-extrabold text-ink">현지 생존 회화 (큰 발음)</h3>
            <span class="text-[11px] text-cap">오프라인 지원</span>
          </div>
          <div class="grid grid-cols-3 gap-1.5 bg-bg p-1 rounded-xl">
            ${Object.entries(SURVIVAL_PHRASES).map(([k, v]) => `
              <button type="button" onclick="state.phraseLang='${k}'; render()"
                class="min-h-[38px] px-1.5 rounded-lg text-[11px] font-bold transition-colors ${state.phraseLang === k ? 'bg-navy text-white' : 'text-sub'}">${v.label}</button>
            `).join('')}
          </div>
          <div class="space-y-2">
            ${grp.items.map(p => `
              <div class="p-3 rounded-xl bg-bg border border-border flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-xs font-bold text-cap">${p.ko}</div>
                  <div class="text-sm sm:text-base font-extrabold text-ink mt-0.5">${p.pron}</div>
                  <div class="text-xs font-semibold text-cobalt">${p.local}</div>
                </div>
                <button type="button" onclick="copyText('${escapeHtml(p.local)}', '현지 표현')"
                  class="w-9 h-9 rounded-lg bg-surface border border-border text-sub hover:text-ink flex items-center justify-center shrink-0">${ICONS.copy}</button>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  } else if (state.guideSection === 'wallet') {
    const w = state.wallet;
    bodyHtml = `
      <div class="max-w-2xl mx-auto">
        <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-4">
          <div>
            <h2 class="text-base sm:text-lg font-extrabold text-ink flex items-center gap-2">${ICONS.wallet}<span>내 여행 지갑 (기기 로컬 전용)</span></h2>
            <p class="text-xs text-sub mt-1">입력하신 정보는 외부 서버로 전송되지 않고 <strong>본인 스마트폰에만 저장</strong>됩니다. 공항 체크인·호텔에서 바로 확인하세요.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${[
              { k: 'pnr', label: '핀에어 예약번호 (6자리)', ph: '예: ABC123' },
              { k: 'seat', label: '내 항공 좌석 번호', ph: '예: 24A / 31C' },
              { k: 'room', label: '오늘 호텔 방 번호', ph: '예: 405호' },
              { k: 'busNo', label: '전용 버스 번호 / 조', ph: '예: 1호차 / A조' },
              { k: 'leaderName', label: '인솔자 / 가이드 성함', ph: '예: 홍길동 인솔자' },
              { k: 'leaderPhone', label: '인솔자 / 가이드 전화번호', ph: '예: +82-10-0000-0000' }
            ].map(f => `
              <div class="bg-bg rounded-xl p-3 border border-border space-y-1">
                <div class="flex items-center justify-between">
                  <label class="text-[11px] font-bold text-cap">${f.label}</label>
                  ${w[f.k] ? `<button type="button" onclick="copyText('${escapeHtml(w[f.k])}', '${f.label}')" class="text-[11px] font-bold text-cobalt">복사</button>` : ''}
                </div>
                <input type="text" value="${escapeHtml(w[f.k] || '')}" placeholder="${f.ph}"
                  oninput="updateWalletField('${f.k}', this.value)"
                  class="w-full bg-transparent text-sm font-bold text-ink placeholder:text-cap/60 focus:outline-none" />
              </div>
            `).join('')}
            <div class="sm:col-span-2 bg-bg rounded-xl p-3 border border-border space-y-1">
              <label class="text-[11px] font-bold text-cap block">여행자보험 증권번호 · 긴급지원 메모</label>
              <textarea rows="2" placeholder="보험사 긴급전화, 증권번호, 알레르기·복용약 메모 등"
                oninput="updateWalletField('insurance', this.value)"
                class="w-full bg-transparent text-sm text-ink placeholder:text-cap/60 focus:outline-none resize-y">${escapeHtml(w.insurance || '')}</textarea>
            </div>
          </div>
          <div class="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 font-semibold">
            입력하는 즉시 기기에 자동 저장됩니다. 인솔자 번호를 입력하면 [긴급 SOS] 탭에서 바로 전화 걸기 버튼이 활성화됩니다.
          </div>
        </section>
      </div>
    `;
  } else if (state.guideSection === 'baggage') {
    bodyHtml = `
      <div class="grid grid-cols-1 fold:grid-cols-2 gap-4">
        <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-base sm:text-lg font-bold text-ink flex items-center gap-2">${ICONS.luggage}<span>위탁 수하물 (캐리어)</span></h3>
            <span class="text-xs font-bold text-cobalt bg-cobalt-tint px-2.5 py-1 rounded-lg">1개 · 최대 23kg (출발 20kg 권장)</span>
          </div>
          <ul class="text-xs xs:text-sm text-sub space-y-2 list-disc pl-5 leading-relaxed">
            <li><strong class="text-ink">출발 시 20kg 이하 패킹 권장:</strong> 귀국 시 기념품·선물로 무게가 늘어나므로 여유를 두고 싸 주세요.</li>
            <li>캐리어는 <strong class="text-ink">28인치 이하</strong> 권장 (유럽 호텔 엘리베이터가 작거나 없는 경우 대비).</li>
            <li><strong class="text-coral">❌ 비닐 포장 김치 절대 금지:</strong> 비행기 기압차로 부풀어 캐리어 안에서 터질 수 있으니 반드시 <strong class="text-ink">캔 김치</strong>로 준비하세요.</li>
          </ul>
        </section>
        <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-base sm:text-lg font-bold text-ink flex items-center gap-2">${ICONS.luggage}<span>기내 수하물 &amp; 현지 가방</span></h3>
            <span class="text-xs font-bold text-navy bg-navy-tint px-2.5 py-1 rounded-lg">휴대용 가방 1개</span>
          </div>
          <ul class="text-xs xs:text-sm text-sub space-y-2 list-disc pl-5 leading-relaxed">
            <li>기내 최대 규격: <strong class="text-ink">너비 56cm × 높이 36cm × 깊이 23cm</strong> 이하</li>
            <li><strong class="text-ink">크로스백 추천:</strong> 현지 도보 이동 시 <strong class="text-ink">여권·지갑·휴대폰</strong> 보관에 가장 안전하고 편리합니다.</li>
            <li><strong class="text-ink">백팩(선택 추천):</strong> 충전기 케이블, 우산, 얇은 자켓, 책 등을 넣어 다니기 좋습니다.</li>
          </ul>
        </section>
        <section class="bg-coral-tint border border-coral/30 rounded-2xl p-4 xs:p-5 space-y-2">
          <div class="flex items-center gap-2 text-coral font-bold text-sm xs:text-base">${ICONS.alert}<span>위탁 수하물 금지 (반드시 기내 휴대)</span></div>
          <p class="text-sm font-bold text-ink">여권, 현금(10만원·유로), 개인 처방약, 고가 전자기기, 보조배터리, 라이터</p>
          <p class="text-xs text-sub leading-relaxed">※ 절대 위탁 캐리어에 넣지 마시고 반드시 기내 가방(크로스백/백팩)에 챙겨 주세요.</p>
        </section>
        <section class="bg-surface border border-coral/35 rounded-2xl shadow-card p-4 xs:p-5 space-y-2">
          <div class="flex items-center gap-2 text-coral font-bold text-sm xs:text-base">${ICONS.alert}<span>기내 수하물 금지 (반드시 위탁)</span></div>
          <p class="text-sm font-bold text-ink">큰 액체 · 젤류 (화장품, 샴푸, 치약) 및 캔 김치·반찬류</p>
          <p class="text-xs text-sub leading-relaxed">※ 작은 핸드크림 등은 <strong class="text-ink">용기당 100ml 이하, 총합 1L 이하 투명 지퍼백</strong>만 기내 반입 가능.</p>
        </section>
      </div>
    `;
  } else if (state.guideSection === 'tips') {
    bodyHtml = `
      <div class="grid grid-cols-1 fold:grid-cols-2 gap-4">
        <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-base sm:text-lg font-bold text-ink">날씨 · 방한 · 신발 안내</h3>
            <span class="text-xs xs:text-sm font-extrabold text-cobalt bg-cobalt-tint px-3 py-1 rounded-lg">-3℃ ~ +5℃</span>
          </div>
          <ul class="text-xs xs:text-sm text-sub space-y-2 list-disc pl-5 leading-relaxed">
            <li>한국 1월과 비슷한 영하·눈 날씨입니다. <strong class="text-ink">가장 따뜻하고 두꺼운 패딩, 장갑, 목도리, 털모자</strong>를 꼭 준비해 주세요.</li>
            <li><strong class="text-coral">신발은 반드시 2켤레(여분 1켤레 포함):</strong> 비·눈에 젖을 수 있고 미끄러운 돌길이 많으므로 <strong class="text-ink">따뜻하고 편하며 젖지 않는 신발</strong>을 권장합니다.</li>
          </ul>
        </section>
        <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-3">
          <h3 class="text-base sm:text-lg font-bold text-ink">식사 · 한식 반찬 · 텀블러 꿀팁</h3>
          <ul class="text-xs xs:text-sm text-sub space-y-2 list-disc pl-5 leading-relaxed">
            <li><strong class="text-coral">❌ 비닐 포장 김치 절대 금지 → 반드시 ‘캔 김치’:</strong> 비행기 기압차로 비닐 김치가 캐리어 안에서 터진 실제 사례가 있습니다.</li>
            <li><strong class="text-ink">추천 반찬 &amp; 즉석국:</strong> 캔 김치·튜브형 고추장·김·참치캔·장조림은 매일 아침 호텔 조식과 곁들이기 좋고, <strong class="text-ink">컵라면·즉석 된장국·미역국</strong>은 호텔 전기포트로 끓여 드시면 아주 유용합니다.</li>
            <li><strong class="text-ink">텀블러 지참 추천:</strong> 매일 아침 호텔 조식 커피를 텀블러에 담아 이동하며 따뜻하게 드실 수 있습니다.</li>
            <li><strong class="text-ink">식당 이용:</strong> 유럽은 물·음료 추가금이 발생하며(식당 식수는 포함), 외부 음식은 식당 원칙상 반입 불가입니다.</li>
          </ul>
        </section>
        <section class="bg-surface border border-coral/35 rounded-2xl shadow-card p-4 xs:p-5 space-y-3 fold:col-span-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-base sm:text-lg font-bold text-ink">준비비 10만원 &amp; 개인 환전 구분 안내</h3>
            <button type="button" onclick="goToGuideSection('currency')" class="text-xs font-bold text-cobalt hover:underline">환율 계산기 열기 →</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs xs:text-sm text-sub leading-relaxed">
            <div class="p-3.5 bg-coral-tint border border-coral/30 rounded-xl">
              <strong class="text-coral block mb-1">① 필수 준비비 현금 10만원 (원화 · 별도!)</strong>
              개인 용돈과 별도로 <strong class="text-ink">한국 원화 10만원</strong>을 준비해 오세요. (<strong class="text-ink">eSIM 이심칩 + 현지 뮌헨교회 헌금 + 출발·귀국 공항 왕복 버스비</strong>)
            </div>
            <div class="p-3.5 bg-bg rounded-xl">
              <strong class="text-ink block mb-1">② 개인 용돈 유로화 사전 환전</strong>
              유로화는 한국에서 미리 준비해 주세요. <strong class="text-ink">100유로 지폐는 현지에서 사용하기에 단위가 크므로, 10유로·20유로·50유로 등 소액권 지폐로 준비하는 것을 권장합니다.</strong>
            </div>
            <div class="p-3.5 bg-bg rounded-xl">
              <strong class="text-ink block mb-1">③ 체코·헝가리 화폐 &amp; 카드 결제</strong>
              체코(CZK)·헝가리(HUF)는 현지 환전이 가능하며, 대부분 카드 결제가 됩니다. 해외 결제 가능한 <strong class="text-ink">비자·마스터 카드(트래블월렛·트래블로그)</strong>를 꼭 확인하세요.
            </div>
          </div>
        </section>
        <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-3 fold:col-span-2">
          <h3 class="text-base sm:text-lg font-bold text-ink flex items-center gap-1.5">${ICONS.alert}<span>개인 복용약·감기약 필수 지참 &amp; 문의처</span></h3>
          <div class="grid grid-cols-1 fold:grid-cols-2 gap-3 text-xs xs:text-sm text-sub leading-relaxed">
            <div class="p-3.5 bg-coral-tint border border-coral/30 rounded-xl">
              <strong class="text-coral block mb-1">★ 가장 중요: 개인약 &amp; 종합감기·몸살약</strong>
              개인 복용약은 반드시 본인이 기내 휴대하세요. 추운 날씨 탓에 감기·몸살이 잦아 <strong class="text-ink">작년·재작년에도 인솔측 상비약이 부족</strong>했습니다. <strong class="text-ink">종합감기약·몸살약을 각자 조금씩 꼭 준비</strong>해 오시기 바랍니다.
            </div>
            <div class="p-3.5 bg-navy-tint border border-border rounded-xl">
              <strong class="text-navy block mb-1">💬 출발 전 문의 및 소통 안내</strong>
              준비 중 궁금한 점이 있으시면 <strong class="text-ink">교구장님 또는 이주화 부장님(개인톡)</strong>으로 문의하시거나, 모두가 함께 보고 준비할 수 있도록 <strong class="text-ink">단체 카카오톡방</strong>에 올려 주세요.
            </div>
          </div>
        </section>
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="grid grid-cols-1 fold:grid-cols-2 gap-4">
        <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-4">
          <h3 class="text-base sm:text-lg font-bold text-ink">완전 오프라인 지원 & 연결 테스트</h3>
          <div class="p-3.5 rounded-xl border ${state.isOnline ? 'bg-emerald-50 border-emerald-200' : 'bg-coral-tint border-coral/30'} flex items-center gap-3">
            <span class="w-3 h-3 rounded-full ${state.isOnline ? 'bg-emerald-500' : 'bg-coral'} shrink-0"></span>
            <div>
              <div class="text-sm font-bold text-ink">${state.isOnline ? '인터넷에 정상 연결되어 있습니다' : '현재 오프라인 모드입니다'}</div>
              <div class="text-xs text-sub">${state.lastCheckedAt ? `마지막 확인: ${state.lastCheckedAt}` : '정적 CSS 내장 · 비행기 모드 완벽 지원'}</div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="checkConnectivity(true)"
              class="min-h-[46px] rounded-xl bg-cobalt text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">${ICONS.refresh}<span>연결 테스트</span></button>
            <button type="button" onclick="printSummary()"
              class="min-h-[46px] rounded-xl bg-navy text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">${ICONS.printer}<span>A4 인쇄/PDF</span></button>
          </div>
          <div class="overflow-hidden rounded-xl border border-border text-xs">
            <table class="w-full text-left border-collapse">
              <thead class="bg-bg text-ink font-bold">
                <tr><th class="p-2.5 border-b border-border">기능</th><th class="p-2.5 border-b border-border whitespace-nowrap">오프라인</th></tr>
              </thead>
              <tbody class="divide-y divide-border text-sub">
                <tr><td class="p-2.5">전체 UI · 다크 모드 · 5개국 SVG 동선 지도</td><td class="p-2.5 font-bold text-emerald-700 whitespace-nowrap">100% 가능</td></tr>
                <tr><td class="p-2.5">10일 일정 · 성지순례 역사·말씀 · 체크리스트 · 메모</td><td class="p-2.5 font-bold text-emerald-700 whitespace-nowrap">100% 가능</td></tr>
                <tr><td class="p-2.5">3개 통화 환율 계산기 · 택시 카드 · 회화 · 내 지갑</td><td class="p-2.5 font-bold text-emerald-700 whitespace-nowrap">100% 가능</td></tr>
                <tr><td class="p-2.5">구글맵 · 실시간 지도 타일 · 환율 자동 갱신</td><td class="p-2.5 font-bold text-coral whitespace-nowrap">인터넷 필요</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="bg-surface border border-border rounded-2xl shadow-card p-4 xs:p-5 space-y-3.5">
          <h3 class="text-base sm:text-lg font-bold text-ink">홈 화면에 추가하여 앱처럼 쓰기</h3>
          <div class="space-y-2.5 text-xs xs:text-sm text-sub leading-relaxed">
            <div class="p-3 bg-bg rounded-xl"><strong class="text-ink block mb-0.5">1. 카카오톡에서 열었을 때</strong>우측 <strong class="text-ink">[⋮] → [다른 브라우저로 열기]</strong>를 먼저 눌러 주세요.</div>
            <div class="p-3 bg-bg rounded-xl"><strong class="text-ink block mb-0.5">2. 아이폰 (Safari)</strong>하단 가운데 <strong class="text-ink">공유 버튼(↑)</strong> → <strong class="text-ink">[홈 화면에 추가]</strong></div>
            <div class="p-3 bg-bg rounded-xl"><strong class="text-ink block mb-0.5">3. 안드로이드 (Chrome / 삼성 인터넷)</strong>우측 상단 <strong class="text-ink">메뉴(⋮)</strong> → <strong class="text-ink">[홈 화면에 추가]</strong> 또는 <strong class="text-ink">[앱 설치]</strong></div>
          </div>
        </section>
      </div>
    `;
  }

  const subTabs = [
    { id: 'pilgrimage', label: '성지순례 역사' },
    { id: 'hotels', label: '호텔·택시' },
    { id: 'currency', label: '환율 계산기' },
    { id: 'sos', label: '긴급·회화' },
    { id: 'wallet', label: '내 지갑' },
    { id: 'baggage', label: '수하물' },
    { id: 'tips', label: '식사·날씨' },
    { id: 'offline', label: '오프라인·인쇄' }
  ];

  return `
    <div class="fade-in space-y-4 sm:space-y-5">
      <div class="guide-subtabs-wrap bg-surface border border-border rounded-2xl shadow-card p-1.5" data-no-day-swipe="true">
        <div id="guide-subtabs-rail" class="guide-subtabs-rail flex items-center gap-1 overflow-x-auto no-scrollbar">
          ${subTabs.map(t => `
            <button type="button" id="guide-subtab-${t.id}" onclick="setGuideSection('${t.id}')"
              class="shrink-0 min-h-[42px] px-3 sm:px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                state.guideSection === t.id ? 'bg-navy text-white' : 'text-sub hover:text-ink hover:bg-bg'
              }">${t.label}</button>
          `).join('')}
        </div>
      </div>
      ${bodyHtml}
    </div>
  `;
}

// =========================================================================
// 20. DEDICATED A4 PRINT SUMMARY GENERATOR
// =========================================================================
function buildPrintSummary() {
  const sheet = document.getElementById('print-summary-sheet');
  if (!sheet) return;
  sheet.innerHTML = `
    <div style="border-bottom:2px solid #1B365D;padding-bottom:8px;margin-bottom:12px;">
      <h1 style="margin:0;font-size:17pt;color:#1B365D;">2027년 경기남부 동유럽 9박 10일 성지순례 요약표</h1>
      <div style="font-size:9.5pt;color:#475569;margin-top:4px;">2027.01.05(화) – 01.14(목) · 독일·오스트리아·헝가리·슬로바키아·체코 · 핀에어(Finnair)</div>
    </div>
    <h2 style="font-size:11pt;margin:10px 0 4px;">1. 출국 미팅 · 항공 스케줄 · 긴급 연락처</h2>
    <table>
      <tr><th style="width:22%">1차 필수 집결</th><td><strong>2027.01.05(화) 13:30까지 (필수)</strong> · 경기남부 수원대교회 (경기 수원시 팔달구 효원로 17)</td></tr>
      <tr><th>2차 공항 미팅</th><td>2027.01.05(화) 20:00 · 인천공항 제1터미널(T1) 3층 출국장 J 카운터 야외 출구 쪽</td></tr>
      <tr><th>출발편 (핀에어)</th><td>AY 042 (01/05 23:00 인천 → 01/06 05:40 헬싱키) / AY 1401 (07:55 헬싱키 → 09:30 뮌헨)</td></tr>
      <tr><th>귀국편 (핀에어)</th><td>AY 1434 (01/13 13:25 베를린 → 16:20 헬싱키) / AY 041 (17:35 헬싱키 → 01/14 12:25 인천)</td></tr>
      <tr><th>긴급 연락처</th><td>유럽 통합 긴급신고: <strong>112</strong> · 외교부 영사콜센터: <strong>+82-2-3210-0404</strong>${state.wallet.leaderPhone ? ` · 인솔자(${escapeHtml(state.wallet.leaderName || '')}): <strong>${escapeHtml(state.wallet.leaderPhone)}</strong>` : ''}</td></tr>
      <tr><th>필수 준비비 (원화)</th><td><strong>현금 10만원 별도 준비</strong> (eSIM 이심칩 · 현지 뮌헨교회 헌금 · 공항 왕복 버스비 포함 / 개인 유로 용돈 별도)</td></tr>
      <tr><th>출발 전 핵심 주의</th><td>① 1/5 수원대교회 집결 시 <strong>여권 재확인</strong> ② <strong>개인 복용약·종합감기/몸살약 각자 필수 지참</strong> ③ <strong>캔 김치만 가능(비닐 김치 금지)</strong> ④ 방수·방한 신발 <strong>2켤레</strong> · 캐리어 <strong>20kg 이하</strong> · 텀블러/크로스백 추천 · 문의: 교구장님·이주화 부장님/단체 카톡방</td></tr>
    </table>
    <h2 style="font-size:11pt;margin:12px 0 4px;">2. 10일 전체 일정 요약</h2>
    <table>
      <thead><tr><th style="width:12%">일차/날짜</th><th style="width:24%">이동 구간</th><th>주요 일정 및 식사</th><th style="width:18%">숙박</th></tr></thead>
      <tbody>
        ${ITINERARY.map(d => {
          const h = d.hotelId ? HOTELS[d.hotelId] : null;
          return `<tr>
            <td><strong>DAY ${d.day}</strong><br/>${d.date}(${d.weekday})</td>
            <td><strong>${escapeHtml(d.routeTitle)}</strong></td>
            <td>${d.events.map(e => `${e.time} ${escapeHtml(e.title)}`).join(' / ')}<br/><span style="color:#475569">식사: 조(${d.meals.b}) 중(${d.meals.l}) 석(${d.meals.d})</span></td>
            <td>${h ? escapeHtml(h.city) : escapeHtml(d.stayText || '')}</td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>
    <div class="print-break-before"></div>
    <h2 style="font-size:11pt;margin:6px 0 4px;">3. 7개 호텔 영문 주소표 (택시 기사님 제시용)</h2>
    <table>
      <thead><tr><th style="width:16%">날짜 · 도시</th><th style="width:36%">호텔명</th><th>영문 주소</th></tr></thead>
      <tbody>
        ${HOTEL_LIST.map(h => `<tr><td>${h.date}<br/><strong>${h.city}</strong></td><td><strong>${escapeHtml(h.name)}</strong></td><td>${escapeHtml(h.address)}</td></tr>`).join('')}
      </tbody>
    </table>
    <h2 style="font-size:11pt;margin:12px 0 4px;">4. 참부모님 유럽·동유럽 순회 주요 연표 및 말씀</h2>
    <table>
      <thead><tr><th style="width:18%">시기 · 지역</th><th style="width:26%">주요 섭리</th><th>역사 및 말씀</th></tr></thead>
      <tbody>
        ${PILGRIMAGE_TIMELINE.map(t => `<tr><td><strong>${escapeHtml(t.period)}</strong><br/>${escapeHtml(t.region)}</td><td><strong>${escapeHtml(t.title)}</strong></td><td>${escapeHtml(t.summary)}${t.quote ? `<br/><em>“${escapeHtml(t.quote.text).replace(/\n/g, ' ')}”</em>` : ''}</td></tr>`).join('')}
      </tbody>
    </table>
  `;
}

function printSummary() {
  buildPrintSummary();
  window.print();
}

// =========================================================================
// 21. TOUCH GESTURES, NAVIGATION, RENDER ENGINE & PWA INIT
// =========================================================================
function attachItinerarySwipe() {
  const zone = document.getElementById('itinerary-swipe-zone');
  if (!zone) return;
  let startX = 0, startY = 0, blocked = false;
  zone.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    const target = e.target;
    blocked = !!(target.closest('[data-no-day-swipe="true"]') || target.closest('.leaflet-container') || target.closest('textarea') || target.closest('input'));
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  zone.addEventListener('touchend', e => {
    if (blocked || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 68 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx < 0 && state.selectedDay < 10) selectDay(state.selectedDay + 1);
      else if (dx > 0 && state.selectedDay > 1) selectDay(state.selectedDay - 1);
    }
  }, { passive: true });
}

function setupSheetSwipeDismiss() {
  const bindDrag = (elId, overlayName) => {
    const handle = document.getElementById(elId);
    if (!handle) return;
    let sy = 0;
    handle.addEventListener('touchstart', e => { sy = e.touches[0].clientY; }, { passive: true });
    handle.addEventListener('touchend', e => {
      if (e.changedTouches[0].clientY - sy > 55) closeOverlay(overlayName);
    }, { passive: true });
  };
  bindDrag('sheet-drag-handle', 'attraction');
  bindDrag('speech-drag-handle', 'speech');
}

function scrollPageToTop(smooth) {
  const doScroll = () => {
    try {
      if (smooth) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const htmlEl = document.documentElement;
        const prevBehavior = htmlEl.style.scrollBehavior;
        htmlEl.style.scrollBehavior = 'auto';
        window.scrollTo(0, 0);
        htmlEl.scrollTop = 0;
        document.body.scrollTop = 0;
        requestAnimationFrame(() => { htmlEl.style.scrollBehavior = prevBehavior; });
      }
    } catch (e) {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  };
  doScroll();
  requestAnimationFrame(doScroll);
}

function switchTab(tab) {
  if (state.activeTab === 'itinerary' && tab !== 'itinerary') destroyLeafletMap();
  state.activeTab = tab;
  render();
  scrollPageToTop(false);
}

function goToGuideSection(sec) {
  if (state.activeTab === 'itinerary') destroyLeafletMap();
  state.activeTab = 'guide';
  state.guideSection = sec;
  render();
  scrollPageToTop(false);
}

function setGuideSection(sec) {
  state.guideSection = sec;
  render();
  scrollPageToTop(false);
}

function scrollActiveChipsIntoView(dayNum, instant) {
  requestAnimationFrame(() => {
    const behavior = instant ? 'auto' : 'smooth';
    const mChip = document.getElementById(`mobile-day-chip-${dayNum}`);
    if (mChip && mChip.offsetParent !== null && mChip.parentElement) {
      const box = mChip.parentElement;
      box.scrollTo({ left: Math.max(0, mChip.offsetLeft - (box.clientWidth - mChip.clientWidth) / 2), behavior });
    }
    const activeCity = document.querySelector('[data-active-city="true"]');
    if (activeCity && activeCity.offsetParent !== null && activeCity.parentElement) {
      const rail = activeCity.parentElement;
      rail.scrollTo({ left: Math.max(0, activeCity.offsetLeft - (rail.clientWidth - activeCity.clientWidth) / 2), behavior });
    }
  });
}

function selectDay(dayNum) {
  state.selectedDay = dayNum;
  try { localStorage.setItem(KEY_DAY, String(dayNum)); } catch (e) {}
  render();
  scrollPageToTop(false);
  scrollActiveChipsIntoView(dayNum, false);
}

function setChecklistFilter(f) {
  state.checklistFilter = f;
  render();
  scrollPageToTop(false);
}

function addCustomItem(e) {
  e.preventDefault();
  const input = document.getElementById('custom-item-input');
  const packSel = document.getElementById('custom-item-pack');
  if (!input) return;
  const val = input.value.trim();
  if (!val) { showToast('추가할 준비물 이름을 입력해 주세요.'); return; }
  state.checklist.push({
    id: 'custom-' + Date.now(),
    category: 'custom',
    pack: packSel ? packSel.value : 'checked',
    title: val, desc: '', checked: false
  });
  saveChecklist();
  render();
  showToast(`'${val}' 항목이 추가되었습니다.`);
}

function deleteCustomItem(id) {
  state.checklist = state.checklist.filter(i => i.id !== id);
  saveChecklist();
  render();
  showToast('항목이 삭제되었습니다.');
}

function confirmResetChecklist() {
  state.checklist = JSON.parse(JSON.stringify(CHECKLIST_DEFAULT));
  saveChecklist();
  closeOverlay('reset');
  render();
  showToast('체크리스트가 초기화되었습니다.');
}

function dismissKakaoBanner() {
  const el = document.getElementById('kakao-banner');
  if (el) el.classList.add('hidden');
  try { sessionStorage.setItem('gn_ee_kakao_dismissed', '1'); } catch (e) {}
}

function syncNavigation() {
  document.querySelectorAll('.bottom-nav-btn').forEach(btn => {
    const active = btn.dataset.nav === state.activeTab;
    btn.className = `bottom-nav-btn min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors rounded-xl ${active ? 'text-cobalt' : 'text-cap'}`;
    const pill = btn.querySelector('.nav-ico-wrap');
    if (pill) pill.className = `nav-ico-wrap px-3 py-1 rounded-full transition-colors ${active ? 'bg-cobalt-tint text-cobalt' : ''}`;
  });
  document.querySelectorAll('.rail-btn').forEach(btn => {
    const active = btn.dataset.nav === state.activeTab;
    btn.className = `rail-btn w-12 min-h-[46px] rounded-xl flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${active ? 'bg-navy text-white' : 'text-sub hover:bg-bg hover:text-ink'}`;
  });
  document.querySelectorAll('.top-nav-btn').forEach(btn => {
    const active = btn.dataset.nav === state.activeTab;
    btn.className = `top-nav-btn min-h-[40px] px-3.5 md:px-4 rounded-xl text-sm font-bold transition-colors ${active ? 'bg-navy text-white' : 'text-sub hover:text-ink hover:bg-bg'}`;
  });
}

function scrollActiveGuideTabIntoView(secId) {
  requestAnimationFrame(() => {
    const btn = document.getElementById(`guide-subtab-${secId}`);
    const rail = document.getElementById('guide-subtabs-rail');
    if (btn && rail) {
      rail.scrollTo({ left: Math.max(0, btn.offsetLeft - (rail.clientWidth - btn.clientWidth) / 2), behavior: 'smooth' });
    }
  });
}

function render() {
  const main = document.getElementById('main-content');
  if (!main) return;
  if (state.activeTab === 'home') {
    destroyLeafletMap();
    main.innerHTML = renderHome();
    updateClocks();
    requestAnimationFrame(syncLoadedPhotos);
  } else if (state.activeTab === 'itinerary') {
    const dayData = ITINERARY.find(d => d.day === state.selectedDay) || ITINERARY[0];
    main.innerHTML = renderItinerary();
    attachItinerarySwipe();
    if (state.mapEngine === 'leaflet' && !state.mapCollapsedMobile) initOrUpdateLeafletMap(dayData);
    else destroyLeafletMap();
    requestAnimationFrame(syncLoadedPhotos);
    scrollActiveChipsIntoView(state.selectedDay, true);
  } else if (state.activeTab === 'checklist') {
    destroyLeafletMap();
    main.innerHTML = renderChecklist();
  } else if (state.activeTab === 'guide') {
    destroyLeafletMap();
    main.innerHTML = renderGuide();
    if (state.guideSection === 'currency') updateCurrencyResultDom();
    scrollActiveGuideTabIntoView(state.guideSection);
  }
  syncNavigation();
}

// Dynamic Inline PWA Manifest Fallback (for file://) + Real Service Worker Registration (for HTTPS)
function initPwaSupport() {
  if (location.protocol === 'file:') {
    try {
      const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="44" fill="#1B365D"/><circle cx="96" cy="96" r="58" fill="none" stroke="#FFFFFF" stroke-width="10"/><polygon points="124,68 106,106 68,124 86,86" fill="#E85D3F"/><circle cx="96" cy="96" r="7" fill="#FFFFFF"/></svg>`;
      const manifest = {
        name: '2027년 경기남부 동유럽 9박 10일 성지순례',
        short_name: '동유럽 성지순례',
        start_url: '.',
        display: 'standalone',
        background_color: '#F4F6F9',
        theme_color: '#1B365D',
        icons: [{ src: 'data:image/svg+xml;base64,' + btoa(iconSvg), sizes: '192x192', type: 'image/svg+xml', purpose: 'any maskable' }]
      };
      const blob = new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' });
      const existing = document.querySelector('link[rel="manifest"]');
      if (existing) existing.href = URL.createObjectURL(blob);
    } catch (e) {}
  } else if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
      try { reg.update(); } catch (e) {}
    }).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      try {
        if (!sessionStorage.getItem('gn_ee_sw_reloaded_v11')) {
          sessionStorage.setItem('gn_ee_sw_reloaded_v11', '1');
          window.location.reload();
        }
      } catch (e) {}
    });
  }
}

// Scroll back-to-top + Resize Leaflet Sync
window.addEventListener('scroll', () => {
  const btn = document.getElementById('back-to-top-btn');
  if (!btn) return;
  if (window.scrollY > 360) { btn.classList.remove('opacity-0', 'pointer-events-none'); btn.classList.add('opacity-100'); }
  else { btn.classList.add('opacity-0', 'pointer-events-none'); btn.classList.remove('opacity-100'); }
}, { passive: true });

let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { if (leafletMap) leafletMap.invalidateSize(); }, 180);
});

// Keyboard Escape & Backdrop Click Closing
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && state.openOverlays.length > 0) {
    closeOverlay(state.openOverlays[state.openOverlays.length - 1]);
  } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openSearchModal();
  }
});
Object.entries(OVERLAY_IDS).forEach(([name, id]) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', e => { if (e.target.id === id) closeOverlay(name); });
});

// Online / Offline Events
window.addEventListener('online', () => {
  state.isOnline = true;
  state.lastCheckedAt = getZonedParts('Asia/Seoul').time;
  updateNetworkUI();
  showToast('인터넷에 다시 연결되었습니다.');
});
window.addEventListener('offline', () => {
  state.isOnline = false;
  state.lastCheckedAt = getZonedParts('Asia/Seoul').time;
  updateNetworkUI();
  showToast('오프라인 모드로 전환되었습니다. 모든 내장 기능은 정상 작동합니다.');
});

window.addEventListener('DOMContentLoaded', () => {
  initPwaSupport();
  loadState();
  setupSheetSwipeDismiss();
  syncThemeIcon();

  if (/KAKAOTALK/i.test(navigator.userAgent || '')) {
    try {
      if (!sessionStorage.getItem('gn_ee_kakao_dismissed')) document.getElementById('kakao-banner')?.classList.remove('hidden');
    } catch (e) {}
  }

  // Deep-link hash support: #home, #itinerary-7-svg, #checklist, #guide-currency, #speech-vienna_2015, #dark-...
  let initialSpeechId = null;
  if (location.hash) {
    let h = location.hash.slice(1);
    if (h.startsWith('dark-')) {
      state.theme = 'dark';
      document.documentElement.setAttribute('data-theme', 'dark');
      syncThemeIcon();
      h = h.slice(5);
    }
    const sm = h.match(/^speech-([a-z0-9_]+)$/);
    if (sm && PILGRIMAGE_SPEECHES[sm[1]]) {
      state.activeTab = 'guide';
      state.guideSection = 'pilgrimage';
      initialSpeechId = sm[1];
    } else {
      const m = h.match(/^(home|itinerary|checklist|guide)(?:-([a-z0-9]+))?(?:-(svg|leaflet))?$/);
      if (m) {
        state.activeTab = m[1];
        if (m[1] === 'itinerary' && m[2]) state.selectedDay = Math.min(10, Math.max(1, parseInt(m[2], 10)));
        if (m[1] === 'guide' && m[2]) state.guideSection = m[2];
        if (m[3]) state.mapEngine = m[3];
      }
    }
  }

  applyFontSize(state.fontSize);
  updateNetworkUI();
  render();
  if (initialSpeechId) openSpeechModal(initialSpeechId, 'summary');
  setInterval(updateClocks, 1000);
});
