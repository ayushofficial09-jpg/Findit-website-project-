/* ============================================================
   FindIt GU — Campus Recovery Network
   script.js — Complete Application Logic (Official Edition)
   ============================================================ */

'use strict';

const SUPPORT_EMAIL = 'findit.supportguni@gmail.com';

/* ============================================================
   DEMO DATA
============================================================ */
const DEMO_ITEMS = [
  { id: 'i001', type: 'lost', title: 'MacBook Pro 14"', category: 'electronics', location: 'Library, 3rd Floor', date: '2026-05-17', urgency: 'high', description: 'Silver MacBook Pro 14-inch with GU sticker on top. Lost during evening study session. Has a scratch on bottom left corner. Contains important project files due this week.', contact: 'contact via FindIt GU email', poster: 'Arjun R.', posterInitials: 'AR', posterColor: '#9e3422', views: 124, bookmarked: false, status: 'active', journey: 1, images: [] },
  { id: 'i002', type: 'found', title: 'Blue Backpack', category: 'bags', location: 'Library Entrance', date: '2026-05-17', urgency: 'medium', description: 'Found a dark blue Wildcraft backpack near the library entrance. Contains textbooks and a water bottle. Left at Security Office for safekeeping.', contact: 'contact via FindIt GU email', poster: 'Priya S.', posterInitials: 'PS', posterColor: '#2563eb', views: 87, bookmarked: false, status: 'active', journey: 2, images: [] },
  { id: 'i003', type: 'lost', title: 'Student ID Card', category: 'documents', location: 'Cafeteria, Block B', date: '2026-05-16', urgency: 'high', description: 'Lost my university ID card near the cafeteria. Name: Riya Sharma, Roll: GU2023456. Crucial for exam admissions next week. Please contact immediately.', contact: 'contact via FindIt GU email', poster: 'Riya S.', posterInitials: 'RS', posterColor: '#7c3aed', views: 203, bookmarked: true, status: 'active', journey: 1, images: [] },
  { id: 'i004', type: 'found', title: 'Black Leather Wallet', category: 'accessories', location: 'Main Gate, Near Security', date: '2026-05-16', urgency: 'high', description: 'Found a black leather wallet near the main gate. Contains cash, two cards, and what appears to be a driving licence. Please contact to claim with verification.', contact: 'contact via FindIt GU email', poster: 'Kabir M.', posterInitials: 'KM', posterColor: '#059669', views: 312, bookmarked: false, status: 'active', journey: 2, images: [] },
  { id: 'i005', type: 'lost', title: 'AirPods Pro (White Case)', category: 'electronics', location: 'Hostel C, Common Room', date: '2026-05-15', urgency: 'medium', description: 'Lost Apple AirPods Pro in white case somewhere around Hostel C. Serial number available upon request. Please contact if found.', contact: 'contact via FindIt GU email', poster: 'Ananya K.', posterInitials: 'AK', posterColor: '#d97706', views: 98, bookmarked: false, status: 'active', journey: 1, images: [] },
  { id: 'i006', type: 'found', title: 'Prescription Glasses', category: 'accessories', location: 'Seminar Hall, Block A', date: '2026-05-15', urgency: 'medium', description: 'Found spectacles in a brown case in Seminar Hall A after the afternoon lecture. Glasses with metal frame, -2.5 power approximately.', contact: 'contact via FindIt GU email', poster: 'Dev P.', posterInitials: 'DP', posterColor: '#9e3422', views: 45, bookmarked: false, status: 'active', journey: 2, images: [] },
  { id: 'i007', type: 'lost', title: 'Red Umbrella', category: 'other', location: 'Sports Complex', date: '2026-05-14', urgency: 'low', description: 'Lost a red collapsible umbrella with a black handle at the sports complex after the inter-college match. Has "GU" written in marker inside.', contact: 'contact via FindIt GU email', poster: 'Simran B.', posterInitials: 'SB', posterColor: '#7c3aed', views: 31, bookmarked: false, status: 'active', journey: 1, images: [] },
  { id: 'i008', type: 'found', title: 'Set of 4 Keys (Key Ring)', category: 'keys', location: 'Parking Lot, Block D', date: '2026-05-14', urgency: 'high', description: 'Found a key ring with 4 keys in the parking lot. One has a vehicle key fob (appears to be Honda). Submitted to Security Office.', contact: 'contact via FindIt GU email', poster: 'Rahul T.', posterInitials: 'RT', posterColor: '#059669', views: 189, bookmarked: false, status: 'active', journey: 2, images: [] },
  { id: 'i009', type: 'lost', title: 'Grey Hoodie (GU Logo)', category: 'clothing', location: 'Gym, First Floor', date: '2026-05-13', urgency: 'low', description: 'Left my GU grey hoodie (size M) in the gym changeroom. Has my name "Vivek" written with permanent marker inside the collar.', contact: 'contact via FindIt GU email', poster: 'Vivek N.', posterInitials: 'VN', posterColor: '#2563eb', views: 22, bookmarked: false, status: 'active', journey: 1, images: [] },
  { id: 'i010', type: 'found', title: 'iPhone 14 (Black)', category: 'electronics', location: 'Food Court', date: '2026-05-18', urgency: 'high', description: 'Found an iPhone 14 (black, no case) at the food court. Handed to the student affairs office. Owner can claim with phone password verification.', contact: 'contact via FindIt GU email', poster: 'Meera V.', posterInitials: 'MV', posterColor: '#d97706', views: 421, bookmarked: false, status: 'active', journey: 2, images: [] },
  { id: 'i011', type: 'lost', title: 'Scientific Calculator (Casio FX-991)', category: 'electronics', location: 'Exam Hall, Block C', date: '2026-05-12', urgency: 'high', description: 'Lost my Casio FX-991EX calculator before the maths exam. Has my roll number sticker on back. Really need it for upcoming exams.', contact: 'contact via FindIt GU email', poster: 'Tanvi R.', posterInitials: 'TR', posterColor: '#7c3aed', views: 76, bookmarked: false, status: 'active', journey: 1, images: [] },
  { id: 'i012', type: 'returned', title: 'Laptop Charger (Dell)', category: 'electronics', location: 'Computer Lab 2', date: '2026-05-10', urgency: 'low', description: 'Dell laptop charger (65W) was found and successfully returned to owner within 24 hours via FindIt GU. ✓ Resolved', contact: 'contact via FindIt GU email', poster: 'Aarav J.', posterInitials: 'AJ', posterColor: '#059669', views: 55, bookmarked: false, status: 'returned', journey: 4, images: [] },
];

const TESTIMONIALS = [
  { text: "I lost my ID card the day before exams and was panicking. FindIt GU connected me with the finder within 3 hours. Absolute lifesaver!", name: 'Priya Sharma', course: 'B.Tech CSE, 3rd Year', initials: 'PS', color: '#2563eb', stars: 5 },
  { text: "The AI match feature is genuinely impressive. It flagged my lost backpack match before I even refreshed the page. This platform is the real deal.", name: 'Rahul Mehta', course: 'BBA Finance, 2nd Year', initials: 'RM', color: '#9e3422', stars: 5 },
  { text: "Someone found my AirPods and posted them here. The claim process was smooth and trustworthy. Recovered everything in pristine condition!", name: 'Ananya Kapoor', course: 'M.Sc Physics, 1st Year', initials: 'AK', color: '#7c3aed', stars: 5 },
];

const LEADERBOARD = [
  { rank: 1, name: 'Kabir Mehta', course: 'B.Tech CSE', pts: 2840, badge: '🏆', recovered: 18, color: '#9e3422', initials: 'KM' },
  { rank: 2, name: 'Priya Singh', course: 'MBA', pts: 2210, badge: '🥈', recovered: 14, color: '#2563eb', initials: 'PS' },
  { rank: 3, name: 'Dev Patel', course: 'BCA', pts: 1890, badge: '🥉', recovered: 11, color: '#7c3aed', initials: 'DP' },
  { rank: 4, name: 'Riya Sharma', course: 'B.Com', pts: 1450, badge: '⭐', recovered: 9, color: '#059669', initials: 'RS' },
  { rank: 5, name: 'Arjun Rawat', course: 'B.Tech ECE', pts: 1230, badge: '⭐', recovered: 7, color: '#d97706', initials: 'AR' },
  { rank: 6, name: 'Tanvi Rao', course: 'B.Sc Maths', pts: 980, badge: '⭐', recovered: 6, color: '#9e3422', initials: 'TR' },
  { rank: 7, name: 'Vivek Nair', course: 'BBA', pts: 750, badge: '⭐', recovered: 4, color: '#2563eb', initials: 'VN' },
  { rank: 8, name: 'Simran Batra', course: 'M.Tech', pts: 620, badge: '⭐', recovered: 3, color: '#7c3aed', initials: 'SB' },
];

const TICKER_MSGS = [
  '🎒 Blue backpack reunited near Library',
  '💻 Laptop returned to owner — Hostel C',
  '🔑 Set of keys recovered at Parking Lot',
  '📱 iPhone found at Food Court',
  '🎓 Student ID card matched in 2 hrs',
  '👓 Spectacles found — Seminar Hall A',
  '📚 Lost notes returned — Block B Classroom',
  '🧣 Scarf recovered — Sports Complex',
  '💳 Debit card found near ATM — handed to Security',
  '🎧 Earphones claimed within 1 hour',
];

const NOTIFICATIONS = [
  { id: 'n1', type: 'AI Match', text: 'We found a possible match for your lost MacBook Pro! Check it out.', time: '2 min ago', unread: true },
  { id: 'n2', type: 'Claim Update', text: 'Your claim on the blue backpack has been accepted. A verification email has been sent to you.', time: '1 hr ago', unread: true },
  { id: 'n3', type: 'Recovery Alert', text: 'An item similar to your lost Student ID was reported found near Main Gate.', time: '3 hrs ago', unread: true },
  { id: 'n4', type: 'Announcement', text: 'New drop-point added: Student Affairs Office, Block A. Open 9am–5pm weekdays.', time: '1 day ago', unread: false },
  { id: 'n5', type: 'Trust Reward', text: 'You earned +50 Trust Points for returning a found item. Rank updated!', time: '2 days ago', unread: false },
];

/* ============================================================
   STATE
============================================================ */
let state = {
  items: [],
  filters: { status: 'all', cat: 'all', urgency: 'all', sort: 'newest' },
  search: '',
  bookmarks: new Set(),
  currentView: 'landing',
  darkMode: false,
  notifOpen: false,
  notifications: [...NOTIFICATIONS],
  dashPanel: 'overview',
  isLoggedIn: false,
  user: { name: 'Arjun Rawat', initials: 'AR', trustScore: 780, posts: [], saved: [] },
  postIdCounter: 100,
};

/* ============================================================
   INIT
============================================================ */
document.addEventListener('DOMContentLoaded', init);

function init() {
  loadFromStorage();
  animateLoader();
  buildTicker();
  buildNotifications();
  attachNavEvents();
  attachScrollEvents();
  initRevealObserver();
}

function loadFromStorage() {
  try {
    const stored = localStorage.getItem('finditgu_items');
    state.items = stored ? JSON.parse(stored) : [...DEMO_ITEMS];
    const bk = localStorage.getItem('finditgu_bookmarks');
    state.bookmarks = bk ? new Set(JSON.parse(bk)) : new Set(['i003']);
    const theme = localStorage.getItem('finditgu_theme');
    if (theme === 'dark') { state.darkMode = true; document.documentElement.setAttribute('data-theme','dark'); }
  } catch(e) {
    state.items = [...DEMO_ITEMS];
  }
}

function saveToStorage() {
  try {
    localStorage.setItem('finditgu_items', JSON.stringify(state.items));
    localStorage.setItem('finditgu_bookmarks', JSON.stringify([...state.bookmarks]));
  } catch(e) {}
}

/* ============================================================
   LOADER
============================================================ */
function animateLoader() {
  const bar = document.getElementById('loaderBar');
  const status = document.getElementById('loaderStatus');
  const steps = [
    [0,   'Initializing…'],
    [30,  'Loading campus data…'],
    [65,  'Connecting to AI engine…'],
    [90,  'Almost ready…'],
    [100, 'Welcome to FindIt GU'],
  ];

  let i = 0;
  const tick = () => {
    if (i >= steps.length) {
      setTimeout(() => {
        document.getElementById('loader').classList.add('fade-out');
        document.getElementById('site').classList.remove('hidden');
        setTimeout(onSiteReady, 300);
      }, 300);
      return;
    }
    const [pct, msg] = steps[i++];
    if (bar) bar.style.width = pct + '%';
    if (status) status.textContent = msg;
    setTimeout(tick, i === 1 ? 200 : 420);
  };
  tick();
}

function onSiteReady() {
  showView('landing');
  animateCounters();
}

/* ============================================================
   NAVIGATION
============================================================ */
function attachNavEvents() {
  document.querySelectorAll('[data-view]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const view = link.dataset.view;
      const filter = link.dataset.filter;
      showView(view, filter);
    });
  });

  document.querySelectorAll('.dash-nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dash-nav-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      switchDashPanel(btn.dataset.panel);
    });
  });
}

function showView(viewName, filterVal) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('view-' + viewName);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.view === viewName);
  });

  state.currentView = viewName;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (viewName === 'landing') renderLanding();
  else if (viewName === 'feed') { if (filterVal) { setFilterStatus(filterVal); } renderFeed(); }
  else if (viewName === 'dashboard') renderDashboard();
  else if (viewName === 'leaderboard') renderLeaderboard();
}

function setFilterStatus(val) {
  state.filters.status = val;
  document.querySelectorAll('[data-filter-type="status"]').forEach(p => {
    p.classList.toggle('active', p.dataset.val === val);
  });
}

function attachScrollEvents() {
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

function toggleMobileMenu() {
  const links = document.getElementById('navLinks');
  const ham = document.getElementById('hamburger');
  links.classList.toggle('mobile-open');
  ham.classList.toggle('active');
}

/* ============================================================
   LANDING
============================================================ */
function renderLanding() {
  renderFeaturedCards('featuredLostGrid', 'lost', 3);
  renderFeaturedCards('featuredFoundGrid', 'found', 3);
  renderTestimonials();
  setTimeout(animateCounters, 100);
  setTimeout(initRevealObserver, 100);
}

function renderFeaturedCards(containerId, type, limit) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const items = state.items.filter(i => i.type === type).slice(0, limit);
  container.innerHTML = items.map(item => buildItemCard(item)).join('');
  container.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', () => openItemModal(card.dataset.id));
  });
}

/* ============================================================
   TICKER
============================================================ */
function buildTicker() {
  const track = document.getElementById('tickerTrack');
  if (!track) return;
  const msgs = [...TICKER_MSGS, ...TICKER_MSGS];
  track.innerHTML = msgs.map(m =>
    `<span class="ticker-item"><span class="ticker-item-dot"></span>${m}</span>`
  ).join('');
}

/* ============================================================
   COUNTERS
============================================================ */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString();
      if (current >= target) clearInterval(timer);
    }, 20);
  });
}

/* ============================================================
   FEED
============================================================ */
function renderFeed() {
  showSkeletons('feedGrid', 6);
  setTimeout(() => {
    applyFilters();
  }, 500);
}

function showSkeletons(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = Array(count).fill('').map(() => `
    <div class="skel-card">
      <div class="skeleton skel-img"></div>
      <div class="skel-body">
        <div class="skeleton skel-line w40"></div>
        <div class="skeleton skel-line w80"></div>
        <div class="skeleton skel-line w60"></div>
      </div>
    </div>
  `).join('');
}

function applyFilters() {
  const search = (document.getElementById('feedSearch')?.value || '').toLowerCase();
  const sort = document.getElementById('sortSelect')?.value || 'newest';
  state.filters.sort = sort;
  state.search = search;

  document.querySelectorAll('[data-filter-type="status"]').forEach(p => {
    if (p.classList.contains('active')) state.filters.status = p.dataset.val;
  });
  document.querySelectorAll('[data-filter-type="cat"]').forEach(p => {
    if (p.classList.contains('active')) state.filters.cat = p.dataset.val;
  });
  document.querySelectorAll('[data-filter-type="urgency"]').forEach(p => {
    if (p.classList.contains('active')) state.filters.urgency = p.dataset.val;
  });

  let filtered = state.items.filter(item => {
    if (state.filters.status !== 'all' && item.type !== state.filters.status) return false;
    if (state.filters.cat !== 'all' && item.category !== state.filters.cat) return false;
    if (state.filters.urgency !== 'all' && item.urgency !== state.filters.urgency) return false;
    if (search && !(
      item.title.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search) ||
      item.location.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search)
    )) return false;
    return true;
  });

  if (sort === 'newest') filtered.sort((a,b) => b.date.localeCompare(a.date));
  else if (sort === 'oldest') filtered.sort((a,b) => a.date.localeCompare(b.date));
  else if (sort === 'urgency') {
    const uOrder = { high: 0, medium: 1, low: 2 };
    filtered.sort((a,b) => uOrder[a.urgency] - uOrder[b.urgency]);
  }

  const grid = document.getElementById('feedGrid');
  const empty = document.getElementById('feedEmpty');
  const countEl = document.getElementById('feedCount');

  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty?.classList.remove('hidden');
    if (countEl) countEl.textContent = 'No items found';
  } else {
    empty?.classList.add('hidden');
    if (countEl) countEl.textContent = `Showing ${filtered.length} item${filtered.length !== 1 ? 's' : ''}`;
    grid.innerHTML = filtered.map(item => buildItemCard(item)).join('');
    grid.querySelectorAll('.item-card').forEach(card => {
      card.addEventListener('click', () => openItemModal(card.dataset.id));
    });
  }

  document.querySelectorAll('[data-filter-type]').forEach(pill => {
    pill.addEventListener('click', function() {
      const type = this.dataset.filterType;
      document.querySelectorAll(`[data-filter-type="${type}"]`).forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      applyFilters();
    });
  });
}

function resetFilters() {
  state.filters = { status: 'all', cat: 'all', urgency: 'all', sort: 'newest' };
  document.querySelectorAll('.pill').forEach(p => {
    p.classList.toggle('active', p.dataset.val === 'all');
  });
  if (document.getElementById('feedSearch')) document.getElementById('feedSearch').value = '';
  if (document.getElementById('sortSelect')) document.getElementById('sortSelect').value = 'newest';
  applyFilters();
}

/* ============================================================
   CARD BUILDER
============================================================ */
function buildItemCard(item) {
  const isBookmarked = state.bookmarks.has(item.id);
  const typeLabel = item.type === 'returned' ? 'Returned' : item.type.charAt(0).toUpperCase() + item.type.slice(1);
  const badgeClass = `badge-${item.type}`;
  const urgencyClass = `urgency-${item.urgency}`;
  const date = formatDate(item.date);
  const catIcon = getCatIcon(item.category);

  return `
    <div class="item-card" data-id="${item.id}">
      <div class="card-img">
        <div class="card-img-placeholder">
          ${catIcon}
          <span>${item.category}</span>
        </div>
        <div class="card-status-badge ${badgeClass}">${typeLabel}</div>
        <div class="card-urgency ${urgencyClass}"></div>
      </div>
      <div class="card-body">
        <div class="card-cat">${item.category}</div>
        <div class="card-title">${item.title}</div>
        <div class="card-loc">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${item.location}
        </div>
      </div>
      <div class="card-footer">
        <div class="card-date">${date}</div>
        <div class="card-actions">
          <button class="card-action-btn card-views" onclick="event.stopPropagation()">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            ${item.views}
          </button>
          <button class="card-action-btn ${isBookmarked ? 'bookmarked' : ''}" onclick="event.stopPropagation(); toggleBookmark('${item.id}', this)">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          </button>
        </div>
      </div>
    </div>`;
}

function getCatIcon(cat) {
  const icons = {
    electronics: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    accessories: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>',
    documents: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    clothing: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z"/></svg>',
    bags: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    keys: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>',
    other: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  };
  return icons[cat] || icons.other;
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now - d) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return diff + ' days ago';
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

/* ============================================================
   ITEM MODAL
============================================================ */
function openItemModal(itemId) {
  const item = state.items.find(i => i.id === itemId);
  if (!item) return;

  item.views = (item.views || 0) + 1;
  saveToStorage();

  const modal = document.getElementById('itemModal');
  const content = document.getElementById('itemModalContent');

  const journeySteps = ['Lost', 'Reported', 'Matched', 'Claimed', 'Returned'];
  const journeyHTML = journeySteps.map((s, idx) => {
    const stepNum = idx + 1;
    const dotClass = stepNum < item.journey ? 'done' : stepNum === item.journey ? 'current' : '';
    const lineClass = stepNum < item.journey ? 'done' : '';
    const lineHTML = idx < journeySteps.length - 1 ? `<div class="jt-line ${lineClass}"></div>` : '';
    return `<div class="jt-step">
      <div class="jt-dot ${dotClass}">${stepNum < item.journey ? '✓' : stepNum}</div>
      <div class="jt-label">${s}</div>
    </div>${lineHTML}`;
  }).join('');

  const aiMatches = getAIMatches(item);
  const aiMatchHTML = aiMatches.length > 0 ? `
    <div class="ai-suggestions">
      <div class="ai-sug-title">✦ AI Match Suggestions</div>
      ${aiMatches.map(m => `
        <div class="ai-sug-card" onclick="openItemModal('${m.id}')">
          <div class="ai-sug-info">
            <div class="ai-sug-name">${m.title}</div>
            <div class="ai-sug-loc">📍 ${m.location} · ${formatDate(m.date)}</div>
          </div>
          <div class="ai-sug-pct">${m.confidence}% match</div>
        </div>`).join('')}
    </div>` : '';

  const emailSubject = encodeURIComponent(`[FindIt GU] Regarding: ${item.title}`);
  const emailBody = encodeURIComponent(`Hello,\n\nI am contacting you regarding the item posted on FindIt GU:\n\nItem: ${item.title}\nLocation: ${item.location}\nDate: ${item.date}\n\nPlease let me know how to proceed.\n\nThank you.`);

  content.innerHTML = `
    <div class="item-modal-img">
      <div class="card-img-placeholder" style="flex-direction:column;gap:0.75rem;color:var(--c-text3)">
        ${getCatIcon(item.category)}
        <span style="font-size:0.78rem;opacity:0.45">${item.category}</span>
      </div>
      <div class="card-status-badge ${`badge-${item.type}`}" style="position:absolute;top:1rem;left:1rem">
        ${item.type.charAt(0).toUpperCase() + item.type.slice(1)}
      </div>
    </div>
    <div class="item-modal-body">
      <div class="item-modal-badges">
        <span class="card-status-badge ${`badge-${item.type}`}">${item.type.toUpperCase()}</span>
        <span style="padding:.2rem .55rem;border-radius:5px;font-size:.67rem;font-weight:700;background:var(--c-accent-bg);color:var(--c-accent)">${item.category.toUpperCase()}</span>
        <span class="card-urgency" style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${item.urgency==='high'?'#e53e3e':item.urgency==='medium'?'var(--c-amber)':'var(--c-green)'}"></span>
        <span style="font-size:.7rem;color:var(--c-text3);font-weight:600">${item.urgency.charAt(0).toUpperCase()+item.urgency.slice(1)} Urgency</span>
      </div>
      <div class="item-modal-title">${item.title}</div>
      <div class="item-modal-desc">${item.description}</div>
      <div class="item-modal-meta">
        <div class="imm-row">
          <svg class="imm-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${item.location}
        </div>
        <div class="imm-row">
          <svg class="imm-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          ${formatDate(item.date)} · ${item.date}
        </div>
        <div class="imm-row">
          <svg class="imm-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          Posted by <strong style="margin-left:.3rem">${item.poster}</strong>
        </div>
        <div class="imm-row">
          <svg class="imm-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          ${item.views} views
        </div>
      </div>
      
      <div class="item-modal-actions">
        <button class="btn btn-primary" onclick="${state.isLoggedIn ? `openClaimModal('${item.id}')` : `openAuth('login')`}">
          ${item.type === 'found' ? '✓ This is Mine' : '📋 I Found This'}
        </button>
        <a href="mailto:${SUPPORT_EMAIL}?subject=${emailSubject}&body=${emailBody}" class="btn btn-outline">
          ✉ Contact via Email
        </a>
        <button class="btn btn-outline" onclick="toggleBookmark('${item.id}', this)">
          ${state.bookmarks.has(item.id) ? '🔖 Saved' : '🔖 Save'}
        </button>
        <button class="btn btn-outline" onclick="reportItem('${item.id}')">⚑ Report</button>
      </div>

      <div class="email-note">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        All contact is handled via official university email: ${SUPPORT_EMAIL}
      </div>

      <div style="border-top:1px solid var(--c-border);padding-top:1.35rem;margin-top:0.25rem;">
        <div style="font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--c-text3);margin-bottom:0.9rem;">Item Journey</div>
        <div class="journey-track">${journeyHTML}</div>
      </div>

      ${aiMatchHTML}
    </div>`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeItemModal(e) {
  if (e && e.target !== document.getElementById('itemModal') && !e.currentTarget.classList.contains('modal-close')) return;
  document.getElementById('itemModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   AI MATCHING
============================================================ */
function getAIMatches(item) {
  const oppositeType = item.type === 'lost' ? 'found' : 'lost';
  const candidates = state.items.filter(i => i.id !== item.id && i.type === oppositeType);

  return candidates.map(c => {
    let score = 0;
    if (c.category === item.category) score += 40;
    const titleWords = item.title.toLowerCase().split(' ');
    const cTitleWords = c.title.toLowerCase().split(' ');
    const commonWords = titleWords.filter(w => w.length > 2 && cTitleWords.includes(w));
    score += commonWords.length * 15;
    if (c.location.toLowerCase().includes(item.location.split(',')[0].toLowerCase())) score += 20;
    const daysDiff = Math.abs(new Date(item.date) - new Date(c.date)) / 86400000;
    if (daysDiff < 3) score += 15;
    else if (daysDiff < 7) score += 8;
    const descWords = item.description.toLowerCase().split(/\s+/).filter(w => w.length > 4);
    const cDescWords = c.description.toLowerCase();
    const descMatches = descWords.filter(w => cDescWords.includes(w));
    score += Math.min(descMatches.length * 3, 15);
    return { ...c, confidence: Math.min(score, 98) };
  }).filter(c => c.confidence >= 30).sort((a,b) => b.confidence - a.confidence).slice(0, 3);
}

/* ============================================================
   BOOKMARKS
============================================================ */
function toggleBookmark(itemId, btn) {
  if (state.bookmarks.has(itemId)) {
    state.bookmarks.delete(itemId);
    if (btn) btn.classList.remove('bookmarked');
    showToast('Removed from saved items', '🔖');
  } else {
    state.bookmarks.add(itemId);
    if (btn) btn.classList.add('bookmarked');
    showToast('Saved to bookmarks', '🔖');
  }
  saveToStorage();
}

/* ============================================================
   AUTH MODAL
============================================================ */
function openAuth(mode) {
  const modal = document.getElementById('authModal');
  const content = document.getElementById('authModalContent');
  const isLogin = mode === 'login';

  content.innerHTML = `
    <div class="auth-modal">
      <div class="auth-logo">
        <svg width="32" height="32" viewBox="0 0 52 52" fill="none"><circle cx="26" cy="26" r="24" stroke="var(--c-accent)" stroke-width="2"/><circle cx="26" cy="26" r="8" fill="var(--c-accent)"/><path d="M26 10 L26 18 M26 34 L26 42 M10 26 L18 26 M34 26 L42 26" stroke="var(--c-accent)" stroke-width="2" stroke-linecap="round"/></svg>
      </div>
      <div class="auth-title">${isLogin ? 'Welcome Back' : 'Join FindIt GU'}</div>
      <div class="auth-sub">${isLogin ? 'Sign in with your university credentials' : 'Create your campus account'}</div>
      ${!isLogin ? `<div class="form-group"><label class="form-label">Full Name</label><input class="form-input" type="text" placeholder="Your name" id="authName"/></div>` : ''}
      <div class="form-group"><label class="form-label">University Email</label><input class="form-input" type="email" placeholder="yourname@gu.edu.in" id="authEmail"/></div>
      ${!isLogin ? `<div class="form-group"><label class="form-label">Roll Number</label><input class="form-input" type="text" placeholder="GU2024XXX" id="authRoll"/></div>` : ''}
      <div class="form-group"><label class="form-label">Password</label><input class="form-input" type="password" placeholder="••••••••" id="authPass"/></div>
      <button class="btn btn-primary" style="width:100%;margin-top:0.5rem" onclick="handleAuth('${mode}')">
        ${isLogin ? 'Sign In' : 'Create Account'}
      </button>
      <div class="auth-switch">
        ${isLogin
          ? `New to FindIt GU? <a onclick="openAuth('signup')">Create account</a>`
          : `Already have an account? <a onclick="openAuth('login')">Sign in</a>`}
      </div>
    </div>`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function handleAuth(mode) {
  const email = document.getElementById('authEmail')?.value;
  if (!email) { showToast('Please enter your email', '⚠️'); return; }
  state.isLoggedIn = true;
  closeAuthModal();
  showToast(mode === 'login' ? 'Welcome back to FindIt GU!' : 'Account created successfully!', '✓');
  if (mode === 'signup') {
    setTimeout(() => showToast('Verification email sent to your university address', '✉️'), 800);
  }
}

function closeAuthModal(e) {
  if (e && e.target !== document.getElementById('authModal')) return;
  document.getElementById('authModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   POST MODAL
============================================================ */
function showPostModal() {
  const modal = document.getElementById('postModal');
  const content = document.getElementById('postModalContent');

  content.innerHTML = `
    <div class="post-modal">
      <div class="post-modal-title">Post an Item</div>
      <div class="post-modal-sub">Help reunite belongings with their owners</div>
      
      <div class="upload-zone" id="uploadZone" onclick="document.getElementById('fileInput').click()" ondragover="handleDragOver(event)" ondrop="handleDrop(event)">
        <input type="file" id="fileInput" accept="image/*" multiple style="display:none" onchange="handleFileSelect(event)"/>
        <div class="upload-icon">📷</div>
        <div class="upload-text">Click or drag photos here</div>
        <div class="upload-hint">PNG, JPG up to 5MB · Up to 5 images</div>
      </div>
      <div class="upload-preview" id="uploadPreview"></div>
      
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Item Status *</label>
          <select class="form-select" id="postType">
            <option value="lost">Lost Item</option>
            <option value="found">Found Item</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Category *</label>
          <select class="form-select" id="postCat">
            <option value="electronics">Electronics</option>
            <option value="accessories">Accessories</option>
            <option value="documents">Documents</option>
            <option value="clothing">Clothing</option>
            <option value="bags">Bags</option>
            <option value="keys">Keys</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      
      <div class="form-group">
        <label class="form-label">Item Title *</label>
        <input class="form-input" type="text" id="postTitle" placeholder="e.g., Blue Wildcraft Backpack"/>
      </div>
      <div class="form-group">
        <label class="form-label">Description *</label>
        <textarea class="form-textarea" id="postDesc" placeholder="Describe the item in detail — color, brand, distinguishing features, what it contains…"></textarea>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Location *</label>
          <input class="form-input" type="text" id="postLoc" placeholder="e.g., Library, 2nd Floor"/>
        </div>
        <div class="form-group">
          <label class="form-label">Urgency</label>
          <select class="form-select" id="postUrgency">
            <option value="high">High</option>
            <option value="medium" selected>Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>
      
      <div class="email-note" style="margin-bottom:1rem">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        Claim requests and updates will be sent to ${SUPPORT_EMAIL}
      </div>
      
      <div style="display:flex;gap:.7rem;margin-top:1.25rem">
        <button class="btn btn-primary" style="flex:1" onclick="submitPost()">Submit Post</button>
        <button class="btn btn-outline" onclick="closePostModal()">Cancel</button>
      </div>
    </div>`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function handleDragOver(e) {
  e.preventDefault();
  document.getElementById('uploadZone').classList.add('drag-over');
}
function handleDrop(e) {
  e.preventDefault();
  document.getElementById('uploadZone').classList.remove('drag-over');
  handleFiles(e.dataTransfer.files);
}
function handleFileSelect(e) { handleFiles(e.target.files); }
function handleFiles(files) {
  const preview = document.getElementById('uploadPreview');
  if (!preview) return;
  Array.from(files).slice(0,5).forEach(file => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.className = 'preview-img';
      preview.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
}

function submitPost() {
  const title = document.getElementById('postTitle')?.value?.trim();
  const desc = document.getElementById('postDesc')?.value?.trim();
  const loc = document.getElementById('postLoc')?.value?.trim();
  const type = document.getElementById('postType')?.value;
  const cat = document.getElementById('postCat')?.value;
  const urgency = document.getElementById('postUrgency')?.value;

  if (!title || !desc || !loc) { showToast('Please fill in all required fields', '⚠️'); return; }

  const newItem = {
    id: 'u' + (++state.postIdCounter),
    type, title, category: cat,
    location: loc, date: new Date().toISOString().split('T')[0],
    urgency, description: desc,
    contact: 'contact via FindIt GU email',
    poster: state.user.name,
    posterInitials: state.user.initials,
    posterColor: '#9e3422',
    views: 1, bookmarked: false, status: 'active', journey: 1, images: [],
  };

  state.items.unshift(newItem);
  saveToStorage();
  closePostModal();
  showToast('Your item has been posted successfully!', '✓');

  setTimeout(() => showToast('Verification email sent to support team', '✉️'), 700);

  const notif = { id: 'n' + Date.now(), type: 'Post Confirmed', text: `Your post "${title}" is now live. Support team has been notified at ${SUPPORT_EMAIL}.`, time: 'Just now', unread: true };
  state.notifications.unshift(notif);
  updateNotifBadge();
  buildNotifications();
}

function closePostModal(e) {
  if (e && e.target !== document.getElementById('postModal')) return;
  document.getElementById('postModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   CLAIM MODAL
============================================================ */
function openClaimModal(itemId) {
  const item = state.items.find(i => i.id === itemId);
  if (!item) return;
  const modal = document.getElementById('claimModal');
  const content = document.getElementById('claimModalContent');

  const questions = {
    electronics: ['What color/brand is this item?', 'Any unique markings or scratches?'],
    accessories: ['Describe any specific features of the item.', 'Are there any engravings or markings?'],
    documents: ['What name is on the document?', 'What is the document number?'],
    bags: ['What is inside the bag?', 'Describe any unique identifying feature.'],
    keys: ['How many keys are on the ring?', 'Any key fob or accessory attached?'],
    default: ['Describe one unique feature of this item.', 'When and where did you lose it?'],
  };

  const qs = questions[item.category] || questions.default;

  content.innerHTML = `
    <div class="claim-modal">
      <div class="claim-title">Submit Claim Request</div>
      <div class="claim-sub">Answer the verification questions to confirm ownership of "${item.title}". Your responses will be reviewed by our support team.</div>
      ${qs.map((q, i) => `
        <div class="form-group">
          <div class="claim-q">${i+1}. ${q}</div>
          <input class="form-input" type="text" id="claimQ${i}" placeholder="Your answer…"/>
        </div>`).join('')}
      <div class="claim-confidence">
        ✓ Your claim will be reviewed and a confirmation email sent to your registered address. False claims may reduce your Trust Score.
      </div>
      <div style="display:flex;gap:.7rem;margin-top:1.35rem">
        <button class="btn btn-primary" style="flex:1" onclick="submitClaim('${itemId}')">Submit Claim</button>
        <button class="btn btn-outline" onclick="closeClaimModal()">Cancel</button>
      </div>
    </div>`;

  document.getElementById('itemModal').classList.remove('open');
  modal.classList.add('open');
}

function submitClaim(itemId) {
  closeClaimModal();
  showToast('Claim request submitted successfully', '✓');
  setTimeout(() => showToast('Support team notified — expect an email within 2 hours', '✉️'), 700);

  const notif = { id: 'n' + Date.now(), type: 'Claim Submitted', text: 'Your claim request has been submitted. Our team will verify and send an email confirmation.', time: 'Just now', unread: true };
  state.notifications.unshift(notif);
  updateNotifBadge();
  buildNotifications();
}

function closeClaimModal(e) {
  if (e && e.target !== document.getElementById('claimModal')) return;
  document.getElementById('claimModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   NOTIFICATIONS
============================================================ */
function buildNotifications() {
  const list = document.getElementById('notifList');
  if (!list) return;
  list.innerHTML = state.notifications.map(n => `
    <div class="notif-item ${n.unread ? 'unread' : ''}" onclick="markRead('${n.id}')">
      <div class="notif-type">${n.type}</div>
      <div class="notif-text">${n.text}</div>
      <div class="notif-time">${n.time}</div>
    </div>`).join('');
}

function toggleNotifications() {
  const panel = document.getElementById('notifPanel');
  state.notifOpen = !state.notifOpen;
  panel.classList.toggle('open', state.notifOpen);
}

function markRead(id) {
  const n = state.notifications.find(n => n.id === id);
  if (n) { n.unread = false; buildNotifications(); updateNotifBadge(); }
}

function markAllRead() {
  state.notifications.forEach(n => n.unread = false);
  buildNotifications();
  updateNotifBadge();
}

function updateNotifBadge() {
  const badge = document.getElementById('notifBadge');
  const count = state.notifications.filter(n => n.unread).length;
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}

/* ============================================================
   TESTIMONIALS
============================================================ */
function renderTestimonials() {
  const grid = document.getElementById('testimonialsGrid');
  if (!grid) return;
  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testi-card">
      <div class="testi-stars">${'★'.repeat(t.stars)}</div>
      <div class="testi-quote">"${t.text}"</div>
      <div class="testi-author">
        <div class="testi-avatar" style="background:${t.color}">${t.initials}</div>
        <div>
          <div class="testi-name">${t.name}</div>
          <div class="testi-course">${t.course}</div>
        </div>
      </div>
    </div>`).join('');
}

/* ============================================================
   DASHBOARD
============================================================ */
function renderDashboard() {
  switchDashPanel('overview');
}

function switchDashPanel(panel) {
  state.dashPanel = panel;
  const main = document.getElementById('dashMain');
  if (!main) return;

  const myPosts = state.items.filter(i => i.poster === state.user.name);
  const savedItems = state.items.filter(i => state.bookmarks.has(i.id));

  let html = '';

  if (panel === 'overview') {
    html = `
      <div class="dash-panel">
        <h2 style="font-family:var(--font-display);font-size:1.65rem;margin-bottom:1.6rem">Good morning, ${state.user.name.split(' ')[0]} 👋</h2>
        <div class="dash-stat-grid">
          <div class="dash-stat-card">
            <div class="dsc-label">My Posts</div>
            <div class="dsc-val">${myPosts.length}</div>
            <div class="dsc-sub">↑ Active listings</div>
          </div>
          <div class="dash-stat-card">
            <div class="dsc-label">Items Saved</div>
            <div class="dsc-val">${savedItems.length}</div>
            <div class="dsc-sub">Watching closely</div>
          </div>
          <div class="dash-stat-card">
            <div class="dsc-label">Trust Score</div>
            <div class="dsc-val">${state.user.trustScore}</div>
            <div class="dsc-sub" style="color:var(--c-accent)">Gold Member</div>
          </div>
          <div class="dash-stat-card">
            <div class="dsc-label">Recoveries</div>
            <div class="dsc-val">7</div>
            <div class="dsc-sub">Items helped</div>
          </div>
        </div>
        <div class="dash-section-title">Recent Activity</div>
        <div style="display:flex;flex-direction:column;gap:.65rem;">
          ${state.notifications.slice(0,4).map(n => `
            <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--radius-md);padding:.9rem 1.1rem;box-shadow:var(--shadow-sm)">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span style="font-size:.65rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--c-accent)">${n.type}</span>
                <span style="font-size:.68rem;color:var(--c-text3)">${n.time}</span>
              </div>
              <div style="font-size:.81rem;margin-top:.22rem">${n.text}</div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  else if (panel === 'my-posts') {
    html = `
      <div class="dash-panel">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.6rem">
          <h2 style="font-family:var(--font-display);font-size:1.65rem">My Posts</h2>
          <button class="btn btn-primary btn-sm" onclick="showPostModal()">+ New Post</button>
        </div>
        ${myPosts.length === 0
          ? `<div class="feed-empty"><div class="empty-icon">📝</div><div class="empty-title">No posts yet</div><div class="empty-desc">Start by reporting a lost or found item</div><button class="btn btn-primary" onclick="showPostModal()">Post an Item</button></div>`
          : `<div class="feed-grid">${myPosts.map(i => buildItemCard(i)).join('')}</div>`}
      </div>`;
  }

  else if (panel === 'saved') {
    html = `
      <div class="dash-panel">
        <h2 style="font-family:var(--font-display);font-size:1.65rem;margin-bottom:1.6rem">Saved Items</h2>
        ${savedItems.length === 0
          ? `<div class="feed-empty"><div class="empty-icon">🔖</div><div class="empty-title">Nothing saved yet</div><div class="empty-desc">Bookmark items to keep track of them here</div><button class="btn btn-primary" onclick="showView('feed')">Browse Feed</button></div>`
          : `<div class="feed-grid">${savedItems.map(i => buildItemCard(i)).join('')}</div>`}
      </div>`;
  }

  else if (panel === 'trust') {
    const progress = Math.min((state.user.trustScore / 1000) * 100, 100);
    html = `
      <div class="dash-panel">
        <h2 style="font-family:var(--font-display);font-size:1.65rem;margin-bottom:1.6rem">Trust Score</h2>
        <div class="trust-card">
          <div class="trust-score-num">${state.user.trustScore}</div>
          <div class="trust-level">🥇 Gold Member</div>
          <div class="trust-bar-wrap"><div class="trust-bar-fill" style="width:${progress}%"></div></div>
          <div class="trust-bar-label">${state.user.trustScore} / 1000 — Next: Platinum</div>
        </div>
        <div class="dash-section-title">Achievements</div>
        <div class="achievements-grid">
          ${[
            { icon: '🏅', name: 'First Report', desc: 'Reported first item', locked: false },
            { icon: '🤝', name: 'Good Samaritan', desc: 'Returned 3 items', locked: false },
            { icon: '⚡', name: 'Quick Responder', desc: 'Claimed within 1hr', locked: false },
            { icon: '🔥', name: 'Streak Master', desc: 'Active 7 days', locked: false },
            { icon: '🌟', name: 'Star Finder', desc: 'Find 10 items', locked: true },
            { icon: '🏆', name: 'Campus Hero', desc: 'Top leaderboard', locked: true },
            { icon: '🎯', name: 'Precise Match', desc: '5 AI matches', locked: true },
            { icon: '💎', name: 'Platinum Guard', desc: '1000 trust pts', locked: true },
          ].map(a => `
            <div class="achv-card ${a.locked ? 'locked' : ''}">
              <div class="achv-icon">${a.icon}</div>
              <div class="achv-name">${a.name}</div>
              <div class="achv-desc">${a.desc}</div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  else if (panel === 'notifications') {
    html = `
      <div class="dash-panel">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.6rem">
          <h2 style="font-family:var(--font-display);font-size:1.65rem">Notifications</h2>
          <button class="btn btn-outline btn-sm" onclick="markAllRead()">Mark all read</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:.45rem">
          ${state.notifications.map(n => `
            <div class="notif-item" style="border:1px solid var(--c-border);border-radius:var(--radius-md)" onclick="markRead('${n.id}')">
              <div class="notif-type">${n.type}</div>
              <div class="notif-text">${n.text}</div>
              <div class="notif-time">${n.time}</div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  main.innerHTML = html;
  main.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', () => openItemModal(card.dataset.id));
  });
}

/* ============================================================
   LEADERBOARD
============================================================ */
function renderLeaderboard() {
  const container = document.getElementById('leaderboardContent');
  if (!container) return;

  const top3 = LEADERBOARD.slice(0, 3);
  const rest = LEADERBOARD.slice(3);

  const podiumOrder = [top3[1], top3[0], top3[2]];
  const podiumNums = ['🥈', '🏆', '🥉'];

  container.innerHTML = `
    <div class="lb-podium">
      ${podiumOrder.map((p, idx) => p ? `
        <div class="lb-podium-item ${idx === 1 ? 'first' : ''}">
          <div class="lb-rank-num">${podiumNums[idx]}</div>
          <div class="lb-avatar" style="background:${p.color}">${p.initials}</div>
          <div class="lb-name">${p.name}</div>
          <div class="lb-pts">${p.pts.toLocaleString()} pts · ${p.recovered} items</div>
        </div>` : '').join('')}
    </div>
    <div class="lb-list">
      ${rest.map(p => `
        <div class="lb-row">
          <div class="lb-row-rank">#${p.rank}</div>
          <div class="lb-row-avatar" style="background:${p.color}">${p.initials}</div>
          <div class="lb-row-info">
            <div class="lb-row-name">${p.name}</div>
            <div class="lb-row-course">${p.course}</div>
          </div>
          <div class="lb-row-pts">${p.pts.toLocaleString()}</div>
          <div class="lb-row-badge">${p.badge}</div>
        </div>`).join('')}
    </div>`;
}

/* ============================================================
   THEME
============================================================ */
function toggleTheme() {
  state.darkMode = !state.darkMode;
  document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
  localStorage.setItem('finditgu_theme', state.darkMode ? 'dark' : 'light');
  showToast(state.darkMode ? 'Dark mode enabled' : 'Light mode enabled', state.darkMode ? '🌙' : '☀️');
}

/* ============================================================
   TOAST
============================================================ */
function showToast(message, icon = '✓') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

/* ============================================================
   REPORT
============================================================ */
function reportItem(itemId) {
  showToast('Item reported to moderation team', '⚑');
  setTimeout(() => showToast(`Support notified at ${SUPPORT_EMAIL}`, '✉️'), 600);
}

/* ============================================================
   SCROLL REVEAL
============================================================ */
function initRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ============================================================
   CLOSE OVERLAYS ON ESCAPE
============================================================ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeItemModal();
    closeAuthModal();
    closePostModal();
    closeClaimModal();
    if (state.notifOpen) { state.notifOpen = false; document.getElementById('notifPanel').classList.remove('open'); }
  }
});

/* Close notif panel on outside click */
document.addEventListener('click', e => {
  if (state.notifOpen &&
      !document.getElementById('notifPanel').contains(e.target) &&
      !document.getElementById('notifBtn').contains(e.target)) {
    state.notifOpen = false;
    document.getElementById('notifPanel').classList.remove('open');
  }
});