// app.js — Periodic Table PWA Logic

let activeFilter = 'all';
let deferredInstallPrompt = null;

// ─── Build periodic table grid ───────────────────────────────────────────────
function buildGrid() {
  const grid = document.getElementById('periodicTable');
  const lantRow = document.getElementById('lanthanideRow');
  const actRow  = document.getElementById('actinideRow');
  grid.innerHTML = '';
  lantRow.innerHTML = '';
  actRow.innerHTML  = '';

  // 7 periods × 18 groups = 126 cells
  const cells = {};

  // Place main block elements
  ELEMENTS.forEach(el => {
    if (LANTHANIDES.includes(el.number) || ACTINIDES.includes(el.number)) return;
    const pos = GRID_POSITIONS[el.number];
    if (!pos) return;
    const [period, group] = pos;
    const key = `${period}-${group}`;
    cells[key] = el;
  });

  // Fill grid 7 rows × 18 cols
  for (let p = 1; p <= 7; p++) {
    for (let g = 1; g <= 18; g++) {
      const key = `${p}-${g}`;
      const el = cells[key];
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.style.gridRow = p;
      cell.style.gridColumn = g;

      if (el) {
        cell.classList.add('element');
        styleCell(cell, el);
        cell.addEventListener('click', () => openModal(el));
      } else if (p === 6 && g === 3) {
        // Lanthanide placeholder
        cell.classList.add('f-placeholder', 'lanthanide-ph');
        cell.innerHTML = '<span class="ph-text">57–71</span>';
      } else if (p === 7 && g === 3) {
        cell.classList.add('f-placeholder', 'actinide-ph');
        cell.innerHTML = '<span class="ph-text">89–103</span>';
      } else {
        cell.classList.add('empty');
      }
      grid.appendChild(cell);
    }
  }

  // F-block rows
  LANTHANIDES.forEach((n, i) => {
    const el = ELEMENTS.find(e => e.number === n);
    if (!el) { buildPlaceholder(lantRow, n); return; }
    const cell = document.createElement('div');
    cell.className = 'cell element f-block-cell';
    styleCell(cell, el);
    cell.addEventListener('click', () => openModal(el));
    lantRow.appendChild(cell);
  });

  ACTINIDES.forEach((n, i) => {
    const el = ELEMENTS.find(e => e.number === n);
    if (!el) { buildPlaceholder(actRow, n); return; }
    const cell = document.createElement('div');
    cell.className = 'cell element f-block-cell';
    styleCell(cell, el);
    cell.addEventListener('click', () => openModal(el));
    actRow.appendChild(cell);
  });
}

function buildPlaceholder(row, n) {
  const cell = document.createElement('div');
  cell.className = 'cell element f-block-cell ph-missing';
  cell.innerHTML = `<span class="el-num">${n}</span><span class="el-sym">?</span>`;
  const col = CATEGORY_COLORS['unknown'];
  cell.style.background = col.bg;
  cell.style.borderColor = col.border;
  row.appendChild(cell);
}

function styleCell(cell, el) {
  const col = CATEGORY_COLORS[el.category] || CATEGORY_COLORS['unknown'];
  cell.style.background = col.bg;
  cell.style.borderColor = col.border;
  cell.dataset.category = el.category;
  cell.dataset.number = el.number;
  cell.innerHTML = `
    <span class="el-num">${el.number}</span>
    <span class="el-sym" style="color:${col.border}">${el.symbol}</span>
    <span class="el-name">${el.nameTr}</span>
    <span class="el-mass">${el.mass.toFixed ? el.mass.toFixed(1) : el.mass}</span>
  `;
}

// ─── Filter ───────────────────────────────────────────────────────────────────
function applyFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('.cell.element').forEach(cell => {
    if (filter === 'all' || cell.dataset.category === filter) {
      cell.style.opacity = '1';
      cell.style.transform = 'scale(1)';
    } else {
      cell.style.opacity = '0.15';
      cell.style.transform = 'scale(0.92)';
    }
  });
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}

// ─── Search ───────────────────────────────────────────────────────────────────
function handleSearch(query) {
  const q = query.toLowerCase().trim();
  if (!q) { applyFilter(activeFilter); return; }

  document.querySelectorAll('.cell.element').forEach(cell => {
    const n = parseInt(cell.dataset.number);
    const el = ELEMENTS.find(e => e.number === n);
    if (!el) return;
    const match = el.nameTr.toLowerCase().includes(q) ||
                  el.symbol.toLowerCase().includes(q) ||
                  el.name.toLowerCase().includes(q) ||
                  String(el.number) === q;
    cell.style.opacity = match ? '1' : '0.1';
    cell.style.transform = match ? 'scale(1.05)' : 'scale(0.9)';
  });
}

// ─── Modal ───────────────────────────────────────────────────────────────────
function openModal(el) {
  const col = CATEGORY_COLORS[el.category] || CATEGORY_COLORS['unknown'];
  const stateLabel = { solid: '🪨 Katı', gas: '💨 Gaz', liquid: '💧 Sıvı' };
  const radioClass = el.number >= 84 ? '<span class="badge badge-radio">☢️ Radyoaktif</span>' : '';
  const yearStr = el.discovered < 0 ? `M.Ö. ${Math.abs(el.discovered)}` : `${el.discovered}`;

  const usesHTML = el.uses.map(u => `
    <div class="use-card">
      <div class="use-icon">${u.icon}</div>
      <div class="use-content">
        <div class="use-label">${u.label}</div>
        <div class="use-detail">${u.detail}</div>
      </div>
    </div>
  `).join('');

  const props = [
    { label: 'Atom Ağırlığı', value: el.mass + ' u' },
    { label: 'Periyot', value: el.period },
    { label: 'Grup', value: el.group || '—' },
    { label: 'Durum (25°C)', value: stateLabel[el.state] || el.state },
    { label: 'Erime Noktası', value: el.melt !== undefined ? el.melt + ' °C' : '—' },
    { label: 'Kaynama Noktası', value: el.boil !== undefined ? el.boil + ' °C' : '—' },
    { label: 'Yoğunluk', value: el.density !== undefined ? el.density + ' g/cm³' : '—' },
    { label: 'Elektron Dizilimi', value: el.electrons || '—' },
    { label: 'Keşif Yılı', value: yearStr },
    { label: 'Keşfeden', value: el.discoverer || '—' },
  ];

  const propsHTML = props.map(p => `
    <div class="prop-row">
      <span class="prop-label">${p.label}</span>
      <span class="prop-value">${p.value}</span>
    </div>
  `).join('');

  document.getElementById('modalBody').innerHTML = `
    <div class="modal-hero" style="border-bottom: 2px solid ${col.border}">
      <div class="modal-symbol-block">
        <div class="modal-num">${el.number}</div>
        <div class="modal-sym" style="color:${col.border}">${el.symbol}</div>
        <div class="modal-cat-badge" style="background:${col.bg}; border:1px solid ${col.border}; color:${col.border}">${col.label}</div>
      </div>
      <div class="modal-title-block">
        <h2 class="modal-name">${el.nameTr}</h2>
        <p class="modal-name-en">${el.name}</p>
        <p class="modal-desc">${el.desc}</p>
        ${radioClass}
      </div>
    </div>

    <div class="modal-section">
      <div class="section-title">⚗️ Fiziksel Özellikler</div>
      <div class="props-grid">${propsHTML}</div>
    </div>

    <div class="modal-section">
      <div class="section-title">🌍 Gerçek Hayatta Kullanım</div>
      <div class="uses-list">${usesHTML}</div>
    </div>
  `;

  document.getElementById('modalBackdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.remove('open');
  document.body.style.overflow = '';
}

// ─── Legend ───────────────────────────────────────────────────────────────────
function buildLegend() {
  const grid = document.getElementById('legendGrid');
  grid.innerHTML = Object.entries(CATEGORY_COLORS).map(([key, col]) => `
    <div class="legend-item">
      <div class="legend-swatch" style="background:${col.bg}; border:2px solid ${col.border}"></div>
      <span style="color:${col.text}">${col.label}</span>
    </div>
  `).join('');
}

// ─── PWA Install ─────────────────────────────────────────────────────────────
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  document.getElementById('installBanner').style.display = 'flex';
});

window.addEventListener('appinstalled', () => {
  document.getElementById('installBanner').style.display = 'none';
});

// ─── Event listeners ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildGrid();
  buildLegend();

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  // Search
  const searchEl = document.getElementById('searchInput');
  searchEl.addEventListener('input', (e) => handleSearch(e.target.value));
  searchEl.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { searchEl.value = ''; handleSearch(''); }
  });

  // Modal close
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalBackdrop').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modalBackdrop')) closeModal();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Legend
  document.getElementById('legendBtn').addEventListener('click', () => {
    document.getElementById('legendOverlay').classList.add('open');
  });
  document.getElementById('closeLegend').addEventListener('click', () => {
    document.getElementById('legendOverlay').classList.remove('open');
  });
  document.getElementById('legendOverlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('legendOverlay'))
      document.getElementById('legendOverlay').classList.remove('open');
  });

  // PWA install
  document.getElementById('installBtn').addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const result = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById('installBanner').style.display = 'none';
    }
  });
  document.getElementById('dismissInstall').addEventListener('click', () => {
    document.getElementById('installBanner').style.display = 'none';
  });
});

// ─── Service Worker ───────────────────────────────────────────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
