/* Manajemen Konten — Studio 12.12 · @nofiati.ayu */
(() => {
  const LS_KEY = 'mk-nofiati-v1';
  const STATUS = {
    antre: { label: 'Antre', cls: '' },
    generated: { label: 'Selesai di-Flow', cls: 'st-generated' },
    posted: { label: 'Sudah posting', cls: 'st-posted' },
  };
  const PRODUCT_LABEL = { tv: 'TV Samsung', mc: 'Mesin Cuci', kasur: 'Kasur Busa' };

  let DATA = null;
  let state = loadState();
  let filterProduct = 'all';
  let filterStatus = 'all';

  function loadState() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { statuses: {}, tracker: {} };
  }
  function saveState() {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
    renderChips();
  }
  function statusOf(id) { return state.statuses[id] || 'antre'; }
  function setStatus(id, st) {
    state.statuses[id] = st;
    if (st !== 'posted' && state.tracker[id]) delete state.tracker[id];
    saveState();
    renderStudio(); renderJadwal();
  }

  /* ---------- util ---------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const fmtRp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  const fmtNum = (n) => Number(n || 0).toLocaleString('id-ID');

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 1800);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    toast('✅ ' + (label || 'Tersalin!'));
  }

  function fullCaption(item) {
    return item.caption + '\n' + item.hashtags;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---------- chips ---------- */
  function renderChips() {
    const posted = Object.values(state.statuses).filter((s) => s === 'posted').length;
    const komisi = Object.values(state.tracker).reduce((a, t) => a + (Number(t.komisi) || 0), 0);
    $('#chip-posted').textContent = `Posting ${posted}/30`;
    $('#chip-komisi').textContent = fmtRp(komisi);
  }

  /* ---------- STUDIO ---------- */
  const PROMPT_LABELS = {
    fokus: '🎯 Fokus',
    visual: '🎬 Petunjuk Visual',
    voiceover: '🎙️ Voice Over (per segmen)',
    talent: '🧑 Talent',
    produk: '📦 Produk & Spesifikasi',
    displayText: '✏️ Display Text',
    negative: '🚫 Negative Prompt',
  };

  // Urutan tempel ke Flow persis contoh terbukti: fokus → visual → VO → talent → produk
  const FLOW_ORDER = ['fokus', 'visual', 'voiceover', 'talent', 'produk'];

  function fullPrompt(p) {
    return FLOW_ORDER.map((k) => p[k]).join('\n\n');
  }

  function fullPromptWithNegative(p) {
    return fullPrompt(p) + '\n\n' + p.negative;
  }

  function promptDetails(item, key, title) {
    const p = item[key];
    const fields = Object.entries(PROMPT_LABELS).map(([k, label]) => `
      <div class="pfield">
        <div class="pfield-head">
          <span>${label}</span>
          <button class="btn copy mini" data-copy="field" data-id="${item.id}" data-key="${key}" data-field="${k}">📋 Salin</button>
        </div>
        <div class="pfield-body">${escapeHtml(p[k]).replace(/\n/g, '<br>')}</div>
      </div>`).join('');
    return `
      <details class="prompt-box">
        <summary>${title}</summary>
        <div class="pfields">${fields}</div>
        <button class="btn copy" data-copy="${key}full" data-id="${item.id}">📋 Salin semua (siap tempel ke Flow)</button>
      </details>`;
  }

  function itemCard(item) {
    const st = statusOf(item.id);
    const stInfo = STATUS[st];
    return `
      <div class="card" data-id="${item.id}">
        <div class="card-head">
          <span class="badge ${item.product}">${PRODUCT_LABEL[item.product]}</span>
          <span class="card-id">#${String(item.id).padStart(2, '0')}</span>
          <span class="angle">${escapeHtml(item.angle)}</span>
          <span class="slot">📅 ${item.day} · ${item.time}</span>
          <select class="status-select ${stInfo.cls}" data-id="${item.id}">
            ${Object.entries(STATUS).map(([k, v]) =>
              `<option value="${k}" ${k === st ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>
        </div>
        <div class="caption-box">
          ${escapeHtml(item.caption)}
          <span class="tags">${escapeHtml(item.hashtags)}</span>
        </div>
        <div class="btn-row">
          <button class="btn copy" data-copy="caption" data-id="${item.id}">📋 Salin Caption</button>
        </div>
        ${promptDetails(item, 'prompt10', '🤖 Prompt 10 Detik — format terbukti Flow')}
        ${promptDetails(item, 'prompt15', '🤖 Prompt 15 Detik — format terbukti Flow')}
      </div>`;
  }

  function renderStudio() {
    const list = DATA.items.filter((i) => {
      if (filterProduct !== 'all' && i.product !== filterProduct) return false;
      if (filterStatus !== 'all' && statusOf(i.id) !== filterStatus) return false;
      return true;
    });
    $('#studio-list').innerHTML = list.map(itemCard).join('') ||
      '<p class="hint">Tidak ada konten untuk filter ini.</p>';
  }

  /* ---------- JADWAL ---------- */
  function renderJadwal() {
    const days = DATA.schedule.days;
    const times = DATA.schedule.times;
    let html = '';
    days.forEach((day) => {
      const items = DATA.items.filter((i) => i.day === day);
      const posted = items.filter((i) => statusOf(i.id) === 'posted').length;
      html += `<div class="day-block">
        <div class="day-title">📆 ${day} <span class="count">${posted}/${items.length} posting</span></div>`;
      items.forEach((item, idx) => {
        const st = statusOf(item.id);
        html += `
          <div class="slot-row">
            <span class="slot-time">${times[idx] || item.time}</span>
            <span class="slot-dot ${STATUS[st].cls}"></span>
            <div class="slot-info">
              <span class="angle">${escapeHtml(item.angle)}</span>
              <div class="slot">${PRODUCT_LABEL[item.product]} · #${String(item.id).padStart(2, '0')}</div>
            </div>
            <button class="btn copy" data-copy="caption" data-id="${item.id}">📋</button>
            <button class="btn copy" data-copy="p10" data-id="${item.id}">🤖10</button>
            <button class="btn copy" data-copy="p15" data-id="${item.id}">🤖15</button>
          </div>`;
      });
      html += `</div>`;
    });
    $('#jadwal-list').innerHTML = html;
  }

  /* ---------- TRACKER ---------- */
  function renderTracker() {
    const postedItems = DATA.items.filter((i) => statusOf(i.id) === 'posted');
    const body = $('#tracker-body');

    if (!postedItems.length) {
      body.innerHTML = '<tr><td colspan="4" class="empty-row">Belum ada video yang berstatus "Sudah posting" — ubah status dulu di tab Studio.</td></tr>';
    } else {
      body.innerHTML = postedItems.map((item) => {
        const t = state.tracker[item.id] || {};
        return `
          <tr data-id="${item.id}">
            <td>
              <div class="t-angle">#${String(item.id).padStart(2, '0')} ${escapeHtml(item.angle)}</div>
              <div class="t-product">${PRODUCT_LABEL[item.product]}</div>
            </td>
            <td>
              <select class="t-select tr-field" data-field="tanggal">
                ${DATA.schedule.days.concat(['12 Des']).map((d) =>
                  `<option ${((t.tanggal || item.day) === d) ? 'selected' : ''}>${d}</option>`).join('')}
              </select>
            </td>
            <td><input class="t-input tr-field" data-field="views" type="number" min="0" placeholder="0" value="${t.views ?? ''}"></td>
            <td><input class="t-input tr-field" data-field="komisi" type="number" min="0" placeholder="0" value="${t.komisi ?? ''}"></td>
          </tr>`;
      }).join('');
    }
    renderSummary();
  }

  function renderSummary() {
    const entries = Object.entries(state.tracker);
    const totalKomisi = entries.reduce((a, [, t]) => a + (Number(t.komisi) || 0), 0);
    const totalViews = entries.reduce((a, [, t]) => a + (Number(t.views) || 0), 0);
    const byDay = {};
    entries.forEach(([, t]) => {
      const d = t.tanggal || '-';
      byDay[d] = (byDay[d] || 0) + (Number(t.komisi) || 0);
    });
    const daysWithData = Object.keys(byDay).length;
    const rata = daysWithData ? Math.round(totalKomisi / daysWithData) : 0;
    const best = Math.max(0, ...Object.values(byDay));
    const pct = Math.min(100, Math.round((rata / 500000) * 100));

    $('#tracker-summary').innerHTML = `
      <div class="sum-card"><div class="label">Total Komisi</div><div class="value gold">${fmtRp(totalKomisi)}</div></div>
      <div class="sum-card"><div class="label">Total Views</div><div class="value">${fmtNum(totalViews)}</div></div>
      <div class="sum-card"><div class="label">Rata2 / hari aktif</div><div class="value green">${fmtRp(rata)}</div></div>
      <div class="sum-card"><div class="label">Target Rp500rb/hari</div>
        <div class="value">${pct}%</div>
        <div class="meter"><div style="width:${pct}%"></div></div>
      </div>
      <div class="sum-card"><div class="label">Hari terbaik</div><div class="value gold">${fmtRp(best)}</div></div>`;
  }

  /* ---------- PRODUK ---------- */
  function renderProduk() {
    $('#produk-list').innerHTML = DATA.products.map((p) => `
      <div class="card prod-card">
        <div class="prod-name">${p.id === 'tv' ? '📺 ' : p.id === 'mc' ? '🧺 ' : '🛏️ '}${escapeHtml(p.name)} <span class="score">· TOP PICK</span></div>
        <div class="prod-specs">${escapeHtml(p.specs)}</div>
        <div class="prod-note">💰 ${escapeHtml(p.commissionNote)}</div>
      </div>`).join('');
  }

  /* ---------- events ---------- */
  function bindEvents() {
    // tabs
    $('#tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('.tab');
      if (!btn) return;
      $$('.tab').forEach((t) => t.classList.remove('active'));
      $$('.panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      $('#panel-' + btn.dataset.tab).classList.add('active');
      if (btn.dataset.tab === 'tracker') renderTracker();
    });

    // filters
    $('#filter-product').addEventListener('click', (e) => {
      const btn = e.target.closest('.fbtn');
      if (!btn) return;
      $$('#filter-product .fbtn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      filterProduct = btn.dataset.p;
      renderStudio();
    });
    $('#filter-status').addEventListener('click', (e) => {
      const btn = e.target.closest('.fbtn');
      if (!btn) return;
      $$('#filter-status .fbtn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      filterStatus = btn.dataset.s;
      renderStudio();
    });

    // copy + status (delegated across panels)
    document.body.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy]');
      if (!btn) return;
      const item = DATA.items.find((i) => i.id === Number(btn.dataset.id));
      if (!item) return;
      const kind = btn.dataset.copy;
      if (kind === 'caption') copyText(fullCaption(item), 'Caption #' + item.id + ' tersalin!');
      if (kind === 'p10' || kind === 'prompt10full') copyText(fullPromptWithNegative(item.prompt10), 'Prompt 10 detik #' + item.id + ' (format Flow + negative) tersalin!');
      if (kind === 'p15' || kind === 'prompt15full') copyText(fullPromptWithNegative(item.prompt15), 'Prompt 15 detik #' + item.id + ' (format Flow + negative) tersalin!');
      if (kind === 'field') {
        const p = item[btn.dataset.key];
        copyText(p[btn.dataset.field], PROMPT_LABELS[btn.dataset.field].replace(/^\S+\s/, '') + ' #' + item.id + ' tersalin!');
      }
    });

    document.body.addEventListener('change', (e) => {
      if (e.target.classList.contains('status-select')) {
        setStatus(Number(e.target.dataset.id), e.target.value);
        toast('Status diperbarui → ' + STATUS[e.target.value].label);
      }
      if (e.target.classList.contains('tr-field')) {
        const row = e.target.closest('tr');
        const id = Number(row.dataset.id);
        const field = e.target.dataset.field;
        state.tracker[id] = state.tracker[id] || { tanggal: DATA.items.find(i => i.id === id).day, views: '', komisi: '' };
        state.tracker[id][field] = e.target.value;
        saveState();
        renderSummary();
      }
    });

    document.body.addEventListener('input', (e) => {
      if (e.target.classList.contains('tr-field') && e.target.type === 'number') {
        const row = e.target.closest('tr');
        const id = Number(row.dataset.id);
        const field = e.target.dataset.field;
        state.tracker[id] = state.tracker[id] || { tanggal: DATA.items.find(i => i.id === id).day, views: '', komisi: '' };
        state.tracker[id][field] = e.target.value;
        saveState();
        renderSummary();
      }
    });

    // export / backup / restore
    $('#btn-export-csv').addEventListener('click', exportCsv);
    $('#btn-backup').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      downloadBlob(blob, 'backup-manajemen-konten.json');
      toast('Backup diunduh');
    });
    $('#btn-restore').addEventListener('click', () => $('#file-restore').click());
    $('#file-restore').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state = JSON.parse(reader.result);
          saveState();
          renderStudio(); renderJadwal(); renderTracker();
          toast('Restore berhasil ✅');
        } catch (err) {
          toast('File tidak valid ❌');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
  }

  function exportCsv() {
    const rows = [['id', 'produk', 'angle', 'tanggal', 'views', 'komisi', 'status']];
    DATA.items.forEach((i) => {
      const t = state.tracker[i.id] || {};
      rows.push([i.id, PRODUCT_LABEL[i.product], i.angle, t.tanggal || i.day, t.views || 0, t.komisi || 0, statusOf(i.id)]);
    });
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    downloadBlob(new Blob([csv], { type: 'text/csv' }), 'tracker-konten-1212.csv');
    toast('CSV diunduh');
  }

  function downloadBlob(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  /* ---------- init ---------- */
  async function init() {
    const res = await fetch('data/content-1212.json');
    DATA = await res.json();
    renderChips();
    renderStudio();
    renderJadwal();
    renderProduk();
    bindEvents();
  }

  init().catch((err) => {
    document.body.innerHTML = '<p style="padding:30px;color:#ff8a3d">Gagal memuat data: ' + err.message + '</p>';
  });
})();
