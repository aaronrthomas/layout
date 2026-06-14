'use strict';

/* ── Scroll reveal ── */
(function () {
  const sections = document.querySelectorAll('.layout-section');
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    }),
    { threshold: 0.07 }
  );
  sections.forEach((s) => io.observe(s));
})();

/* ── Flexbox demo ── */
(function () {
  const container = document.getElementById('flex-container');
  const output    = document.getElementById('flex-code-display');
  const dir       = document.getElementById('flex-direction');
  const justify   = document.getElementById('justify-content');
  const align     = document.getElementById('align-items');
  const wrap      = document.getElementById('flex-wrap');
  if (!container) return;

  function update() {
    container.style.flexDirection   = dir.value;
    container.style.justifyContent  = justify.value;
    container.style.alignItems      = align.value;
    container.style.flexWrap        = wrap.value;
    output.textContent =
`.flex-container {
  display: flex;
  flex-direction:   ${dir.value};
  justify-content:  ${justify.value};
  align-items:      ${align.value};
  flex-wrap:        ${wrap.value};
  gap: 6px;
}`;
  }

  [dir, justify, align, wrap].forEach((s) => s.addEventListener('change', update));
  update();
})();

/* ── Grid demo ── */
(function () {
  const container = document.getElementById('grid-container');
  const output    = document.getElementById('grid-code-display');
  const cols      = document.getElementById('grid-cols');
  const gap       = document.getElementById('grid-gap');
  if (!container) return;

  function update() {
    container.style.gridTemplateColumns = cols.value;
    container.style.gap = gap.value;
    output.textContent =
`.grid-container {
  display: grid;
  grid-template-columns: ${cols.value};
  gap: ${gap.value};
}

/* header & footer span everything: */
.gi-header,
.gi-footer { grid-column: 1 / -1; }`;
  }

  [cols, gap].forEach((s) => s.addEventListener('change', update));
  update();
})();

/* ── Positioning demo ── */
(function () {
  const buttons  = document.querySelectorAll('.pos-btn');
  const target   = document.getElementById('pos-target');
  const desc     = document.getElementById('pos-description');
  if (!target) return;

  const info = {
    static:   '<strong>static</strong> — just normal flow. <code>top</code> / <code>left</code> / etc. have zero effect here.',
    relative: '<strong>relative</strong> — stays in the flow, but nudged <code>top: -12px; left: 20px</code> from where it would naturally sit. Siblings don\'t move.',
    absolute: '<strong>absolute</strong> — popped out of the flow, snapped to <code>top: 8px; right: 8px</code> of the dashed containing block (because that parent has <code>position: relative</code>).',
    sticky:   '<strong>sticky</strong> — acts normal until you scroll far enough, then it sticks. Try scrolling through a long page with a sticky header — that\'s this.',
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const pos = btn.dataset.pos;
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      // reset
      Object.assign(target.style, { position: '', top: '', left: '', right: '', bottom: '', zIndex: '' });

      if (pos === 'relative') {
        Object.assign(target.style, { position: 'relative', top: '-12px', left: '20px' });
      } else if (pos === 'absolute') {
        Object.assign(target.style, { position: 'absolute', top: '8px', right: '8px', zIndex: '2' });
      } else if (pos === 'sticky') {
        Object.assign(target.style, { position: 'sticky', top: '70px' });
      } else {
        target.style.position = 'static';
      }

      desc.innerHTML = info[pos];
    });
  });
})();

/* ── Floats demo ── */
(function () {
  const buttons = document.querySelectorAll('.float-btn');
  const img     = document.getElementById('float-target-img');
  if (!img) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.float;
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      img.style.float        = val;
      img.style.marginRight  = val === 'left'  ? '1rem' : '0';
      img.style.marginLeft   = val === 'right' ? '1rem' : '0';
      img.style.marginBottom = val !== 'none'  ? '0.4rem' : '0.75rem';
    });
  });
})();

/* ── Multi-column demo ── */
(function () {
  const container = document.getElementById('mcol-container');
  const output    = document.getElementById('mcol-code-display');
  const count     = document.getElementById('col-count');
  const gap       = document.getElementById('col-gap');
  const rule      = document.getElementById('col-rule');
  if (!container) return;

  function update() {
    container.style.columnCount = count.value;
    container.style.columnGap   = gap.value;
    container.style.columnRule  = rule.value;
    output.textContent =
`.article {
  column-count: ${count.value};
  column-gap:   ${gap.value};
  column-rule:  ${rule.value};
}

.article h3 {
  column-span: all;
}`;
  }

  [count, gap, rule].forEach((s) => s.addEventListener('change', update));
  update();
})();

/* ── Active nav link on scroll ── */
(function () {
  const links    = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => { a.removeAttribute('style'); });
        const match = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (match) {
          match.style.color      = 'var(--ink)';
          match.style.fontWeight = '700';
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  sections.forEach((s) => io.observe(s));
})();
