// Scrum na Biblioteca — Deck de Slides 16:9 (Foco Atividades 06 a 12)
// Alunos: Daniel Alves, Kaio Costa e Francisco Breno

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const slides = $$('.slide');
let currentIdx = 0;

function pad2(n) {
  return String(n).padStart(2, '0');
}

function syncCodeButton() {
  const btn = $('#btn-code');
  const pane = $('.demo-pane', slides[currentIdx]);
  if (!btn) return;
  if (!pane) {
    btn.disabled = true;
    btn.classList.remove('on');
  } else {
    btn.disabled = false;
    btn.classList.toggle('on', pane.classList.contains('show-code'));
  }
}

function setPaneView(pane, view) {
  if (!pane) return;
  const isCode = view === 'code';
  pane.classList.toggle('show-code', isCode);
  $$('.pane-tabs button', pane).forEach(b => b.classList.toggle('on', b.dataset.view === view));
  syncCodeButton();
}

function toggleSlideCode() {
  const pane = $('.demo-pane', slides[currentIdx]);
  if (!pane) return;
  setPaneView(pane, pane.classList.contains('show-code') ? 'demo' : 'code');
}

function showSlide(index, { syncHash = true } = {}) {
  const clamped = Math.max(0, Math.min(slides.length - 1, index));
  currentIdx = clamped;

  slides.forEach((s, i) => s.classList.toggle('active', i === currentIdx));

  $('#slide-counter').textContent = `${pad2(currentIdx + 1)} / ${pad2(slides.length)}`;
  $('#deck-progress').style.width = `${((currentIdx + 1) / slides.length) * 100}%`;

  $('#btn-prev').disabled = currentIdx === 0;
  $('#btn-next').disabled = currentIdx === slides.length - 1;

  $$('.ov-item').forEach((item, i) => item.classList.toggle('cur', i === currentIdx));
  syncCodeButton();

  if (syncHash) {
    try { history.replaceState(null, '', `#s${currentIdx + 1}`); } catch (_) {}
  }
}

function buildOverview() {
  const grid = $('#ov-grid');
  grid.innerHTML = slides.map((s, i) => `
    <button class="ov-item ${i === currentIdx ? 'cur' : ''}" data-go="${i}">
      <small>Slide ${pad2(i + 1)}</small>
      <strong>${s.dataset.title || s.id}</strong>
    </button>
  `).join('');

  $$('.ov-item', grid).forEach(btn => {
    btn.addEventListener('click', () => {
      showSlide(Number(btn.dataset.go));
      toggleGrid(false);
    });
  });
}

function toggleGrid(force) {
  const ov = $('#overview');
  const open = typeof force === 'boolean' ? force : !ov.classList.contains('open');
  ov.classList.toggle('open', open);
  $('#btn-grid').classList.toggle('on', open);
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

$$('.demo-pane').forEach(pane => {
  $$('.pane-tabs button', pane).forEach(btn => {
    btn.addEventListener('click', () => setPaneView(pane, btn.dataset.view));
  });
});

$('#btn-prev').addEventListener('click', () => showSlide(currentIdx - 1));
$('#btn-next').addEventListener('click', () => showSlide(currentIdx + 1));
$('#btn-code').addEventListener('click', toggleSlideCode);
$('#btn-grid').addEventListener('click', () => toggleGrid());
$('#ov-close').addEventListener('click', () => toggleGrid(false));
$('#btn-full').addEventListener('click', toggleFullscreen);
$('#btn-print').addEventListener('click', () => window.print());

document.addEventListener('keydown', e => {
  if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
  if (e.key === 'Escape') { toggleGrid(false); return; }
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && e.target.tagName !== 'BUTTON')) {
    e.preventDefault();
    showSlide(currentIdx + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
    e.preventDefault();
    showSlide(currentIdx - 1);
  } else if (e.key === 'Home') {
    e.preventDefault();
    showSlide(0);
  } else if (e.key === 'End') {
    e.preventDefault();
    showSlide(slides.length - 1);
  } else if (e.key.toLowerCase() === 'c') {
    toggleSlideCode();
  } else if (e.key.toLowerCase() === 'g') {
    toggleGrid();
  } else if (e.key.toLowerCase() === 'f') {
    toggleFullscreen();
  }
});

/* ======================= DEMO SLIDE 04 · v4 REAGENDAMENTO ======================= */
const s4 = { v: 'bug' };

function setMpOut(el, cls, html) {
  el.className = 'mp-out' + (cls ? ' ' + cls : '');
  el.innerHTML = html;
}

function resetS4() {
  $('#s4-ana').textContent = 'Ana: 10:00';
  $('#s4-10').className = 'tag no'; $('#s4-10').textContent = 'Ocupado (Ana)';
  $('#s4-11').className = 'tag ok'; $('#s4-11').textContent = 'Livre';
  $('#s4-14').className = 'tag no'; $('#s4-14').textContent = 'Ocupado (Bruno)';
  setMpOut($('#s4-out'), '', '4. Teste ao vivo: compare Antes e Depois');
}

$$('#s4-sw button').forEach(b => b.addEventListener('click', () => {
  s4.v = b.dataset.v;
  $$('#s4-sw button').forEach(x => x.classList.toggle('on', x === b));
  resetS4();
}));

$('#s4-go11').addEventListener('click', () => {
  resetS4();
  $('#s4-ana').textContent = 'Ana: 11:00';
  $('#s4-11').className = 'tag no'; $('#s4-11').textContent = 'Ocupado (Ana)';
  if (s4.v === 'bug') {
    setMpOut($('#s4-out'), 'no', 'FALHA (Quarta): Ana foi para 11h, mas 10:00 ficou Ocupada!');
  } else {
    $('#s4-10').className = 'tag ok'; $('#s4-10').textContent = 'Livre';
    setMpOut($('#s4-out'), 'ok', 'PASSOU: Ana em 11:00 e 10:00 liberada na consulta');
  }
});

$('#s4-go14').addEventListener('click', () => {
  resetS4();
  setMpOut($('#s4-out'), 'ok', 'PASSOU: 14:00 ocupado (Bruno) · Ana preservada às 10:00');
});

$('#s4-reset').addEventListener('click', resetS4);

/* ======================= DEMO SLIDE 05 · v5 PB-01 ======================= */
const s5 = { v: 'gen' };

$$('#s5-sw button').forEach(b => b.addEventListener('click', () => {
  s5.v = b.dataset.v;
  $$('#s5-sw button').forEach(x => x.classList.toggle('on', x === b));
  setMpOut($('#s5-out'), '', '4. Compare mensagem genérica vs. PB-01');
}));

$('#s5-go11').addEventListener('click', () => {
  if (s5.v === 'gen') {
    setMpOut($('#s5-out'), 'no', '"Reserva alterada" — genérica (sem sala, 10/11 ou 11:00)');
  } else {
    setMpOut($('#s5-out'), 'ok', 'PASSOU: Confirmação: Sala 1 · 10/11 · 11:00');
  }
});

$('#s5-go14').addEventListener('click', () => {
  if (s5.v === 'gen') {
    setMpOut($('#s5-out'), 'ok', 'Indisponível (14:00) · Reserva mantida às 10:00 (sem informar data)');
  } else {
    setMpOut($('#s5-out'), 'ok', 'Indisponível (14:00) · Mantida: Sala 1 · 10/11 · 10:00');
  }
});

/* ======================= DEMO SLIDE 06 · v6 PB-F ======================= */
const s6 = {
  date: '10/11',
  onlyFree: false,
  data: {
    '10/11': [
      { h: '10:00', livre: false },
      { h: '11:00', livre: true },
      { h: '14:00', livre: false }
    ],
    '12/11': [
      { h: '10:00', livre: false },
      { h: '11:00', livre: false },
      { h: '14:00', livre: false }
    ]
  }
};

function renderS6() {
  $('#s6-dlbl').textContent = s6.date;
  $('#s6-toggle').textContent = s6.onlyFree ? 'Ver lista completa' : 'Mostrar só livres';
  const items = s6.data[s6.date].filter(i => !s6.onlyFree || i.livre);
  const list = $('#s6-list');
  if (items.length === 0) {
    list.innerHTML = '';
    setMpOut($('#s6-out'), 'no', 'Nenhum horário livre nesta data');
    return;
  }
  list.innerHTML = items.map(i =>
    `<div class="mp-row"><span>${i.h}</span><span class="tag ${i.livre ? 'ok' : 'no'}">${i.livre ? 'Livre' : 'Ocupado'}</span></div>`
  ).join('');
  setMpOut($('#s6-out'), s6.onlyFree ? 'ok' : '', s6.onlyFree ? 'Filtro ativo: somente livres (11:00)' : 'Visualização completa (todos)');
}

$$('#s6-dsw button').forEach(b => b.addEventListener('click', () => {
  s6.date = b.dataset.d;
  $$('#s6-dsw button').forEach(x => x.classList.toggle('on', x === b));
  renderS6();
}));

$('#s6-toggle').addEventListener('click', () => {
  s6.onlyFree = !s6.onlyFree;
  renderS6();
});
renderS6();

/* ======================= DEMO SLIDE 10 · v7 PB-L ======================= */
const s10 = { v: 'bug' };

$$('#s10-sw button').forEach(b => b.addEventListener('click', () => {
  s10.v = b.dataset.v;
  $$('#s10-sw button').forEach(x => x.classList.toggle('on', x === b));
  setMpOut($('#s10-out'), '', 'Simule os 5 cenários (Antes e Depois)');
}));

function runS10(sc) {
  if (sc === 'base') {
    setMpOut($('#s10-out'), 'ok', 'CT-L01: 1 envio às 09:30 (Sala 1, 10/11, 10:00)');
  } else if (sc === 'reag') {
    if (s10.v === 'bug') {
      setMpOut($('#s10-out'), 'no', 'FALHA CT-L02: enviou às 09:30 (10h) E às 10:30 (11h)');
    } else {
      setMpOut($('#s10-out'), 'ok', 'CT-L02 OK: nada às 09:30 · 1 envio às 10:30 (11:00)');
    }
  } else if (sc === 'cancel') {
    if (s10.v === 'bug') {
      setMpOut($('#s10-out'), 'no', 'CT-L03: não executado na Etapa 4');
    } else {
      setMpOut($('#s10-out'), 'ok', 'CT-L03 OK: nenhuma notificação às 09:30');
    }
  } else if (sc === 'lim30') {
    if (s10.v === 'bug') {
      setMpOut($('#s10-out'), 'no', 'CT-L04 (=30 min): não executado na Etapa 4');
    } else {
      setMpOut($('#s10-out'), 'ok', 'CT-L04 (=30 min): 1 envio às 10:30 · nada às 11:30');
    }
  } else if (sc === 'lim29') {
    if (s10.v === 'bug') {
      setMpOut($('#s10-out'), 'no', 'CT-L05 (29 min): não executado na Etapa 4');
    } else {
      setMpOut($('#s10-out'), 'ok', 'CT-L05 (29 min): 1 envio imediato às 10:31 · nada às 11:30');
    }
  }
}

$('#s10-base').addEventListener('click', () => runS10('base'));
$('#s10-reag').addEventListener('click', () => runS10('reag'));
$('#s10-cancel').addEventListener('click', () => runS10('cancel'));
$('#s10-lim30').addEventListener('click', () => runS10('lim30'));
$('#s10-lim29').addEventListener('click', () => runS10('lim29'));

/* ======================= INICIALIZAÇÃO ======================= */
buildOverview();
const m = window.location.hash.match(/^#s(\d+)$/);
showSlide(m ? Number(m[1]) - 1 : 0, { syncHash: false });
