(() => {
  const config = window.PORTFOLIO_CONFIG;
  if (!config) return;

  const UI_TEXT = {
    cs: {
      eyebrow: 'INDEX PRODUKTŮ',
      viewOrbit: 'Orbity',
      viewIndex: 'Katalog',
      motionOn: 'Pohyb',
      motionOff: 'Pozastaveno',
      prev: 'Předchozí',
      next: 'Další',
      hintOrbit: 'Klikni na projekt v seznamu nebo na planetu na oběžné dráze · Mezerník pozastaví oběh',
      hintIndex: 'Přehled všech produktů a projektů s přímými odkazy',
      detailBtn: 'Detail',
    },
    en: {
      eyebrow: 'PRODUCT INDEX',
      viewOrbit: 'Orbits',
      viewIndex: 'Catalog',
      motionOn: 'Motion',
      motionOff: 'Paused',
      prev: 'Previous',
      next: 'Next',
      hintOrbit: 'Select a project from the list or click any orbiting planet · Space pauses motion',
      hintIndex: 'Direct catalog of all products, applications, and repositories',
      detailBtn: 'Details',
    },
  };

  const state = {
    lang: config.defaultLang || 'cs',
    category: 'all',
    view: 'orbit', // 'orbit' | 'index'
    paused: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    hoveredId: null,
    hoverSource: null,
    selectedId: null,
    pointer: { x: 0, y: 0, nx: 0, ny: 0, active: false },
    smoothPointer: { nx: 0, ny: 0 },
    smoothCxRatio: 0.65,
  };

  // DOM reference
  const canvas = document.getElementById('cosmos');
  const ctx = canvas.getContext('2d');
  const labelsLayer = document.getElementById('planet-labels');
  const brandNameEl = document.getElementById('brand-name');
  const brandCodeEl = document.getElementById('brand-code');
  const brandTaglineEl = document.getElementById('brand-tagline');
  const eyebrowEl = document.getElementById('eyebrow');
  const filtersEl = document.getElementById('category-filters');
  const catalogEyebrowEl = document.getElementById('catalog-eyebrow');
  const catalogTaglineEl = document.getElementById('catalog-tagline');
  const catalogFiltersEl = document.getElementById('catalog-filters');
  const railEl = document.getElementById('project-rail');
  const catalogViewEl = document.getElementById('catalog-view');
  const catalogGridEl = document.getElementById('catalog-grid');
  const footerLinksEl = document.getElementById('footer-links');
  const hintEl = document.getElementById('orbit-hint');

  const viewOrbitBtn = document.getElementById('view-orbit-btn');
  const viewIndexBtn = document.getElementById('view-index-btn');
  const motionToggleBtn = document.getElementById('motion-toggle');
  const motionLabelEl = document.getElementById('motion-label');
  const langToggleBtn = document.getElementById('lang-toggle');
  const brandResetEl = document.getElementById('brand-reset');

  const drawerEl = document.getElementById('detail-drawer');
  const detailIndexEl = document.getElementById('detail-index');
  const detailStatusEl = document.getElementById('detail-status');
  const detailYearEl = document.getElementById('detail-year');
  const detailOrbEl = document.getElementById('detail-orb');
  const detailTitleEl = document.getElementById('detail-title');
  const detailSummaryEl = document.getElementById('detail-summary');
  const detailDescEl = document.getElementById('detail-desc');
  const detailTagsEl = document.getElementById('detail-tags');
  const detailLinksEl = document.getElementById('detail-links');
  const detailCloseBtn = document.getElementById('detail-close');
  const detailPrevBtn = document.getElementById('detail-prev');
  const detailNextBtn = document.getElementById('detail-next');

  // Stav planet pro plynulou simulaci
  const bodies = config.projects.map((project, idx) => ({
    project,
    angle: project.planet.angle,
    moonAngle: idx * 1.9,
    screenX: 0,
    screenY: 0,
    depth: 0,
    radius: project.planet.radius,
    emphasis: 0, // 0..1 plynulá interpolace pro zvýraznění
    labelEl: null,
  }));

  // Jemné hvězdné pole
  let stars = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let lastTime = performance.now();

  const t = (val) => {
    if (val && typeof val === 'object') {
      return val[state.lang] || val.cs || val.en || '';
    }
    return val || '';
  };

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const getFilteredProjects = () => {
    if (state.category === 'all') return config.projects;
    return config.projects.filter((p) => p.category === state.category);
  };

  const isVisibleCategory = (project) => {
    return state.category === 'all' || project.category === state.category;
  };

  // Inicializace popisků planet
  function initPlanetLabels() {
    labelsLayer.innerHTML = '';
    bodies.forEach((body) => {
      const tag = document.createElement('div');
      tag.className = 'planet-tag';
      tag.innerHTML = `<span class="planet-tag-index">${escapeHtml(body.project.index)}</span><span>${escapeHtml(body.project.name)}</span>`;
      labelsLayer.appendChild(tag);
      body.labelEl = tag;
    });
  }

  // Vykreslení statických i přepínatelných textů
  function renderChrome() {
    const ui = UI_TEXT[state.lang];
    document.documentElement.lang = state.lang;
    document.title = `${config.brand.name} — ${ui.eyebrow}`;
    brandNameEl.textContent = config.brand.name;
    brandCodeEl.textContent = config.brand.code;
    brandTaglineEl.textContent = t(config.brand.tagline);
    eyebrowEl.textContent = ui.eyebrow;
    if (catalogEyebrowEl) catalogEyebrowEl.textContent = ui.eyebrow;
    if (catalogTaglineEl) catalogTaglineEl.textContent = t(config.brand.tagline);

    viewOrbitBtn.querySelector('span').textContent = ui.viewOrbit;
    viewIndexBtn.querySelector('span').textContent = ui.viewIndex;
    motionLabelEl.textContent = state.paused ? ui.motionOff : ui.motionOn;
    motionToggleBtn.setAttribute('aria-pressed', String(state.paused));
    langToggleBtn.textContent = state.lang.toUpperCase();

    detailPrevBtn.querySelector('[data-i18n="prev"]').textContent = ui.prev;
    detailNextBtn.querySelector('[data-i18n="next"]').textContent = ui.next;
    hintEl.textContent = state.view === 'orbit' ? ui.hintOrbit : ui.hintIndex;

    footerLinksEl.innerHTML = '';
    (config.brand.links || []).forEach((item) => {
      const a = document.createElement('a');
      a.className = 'footer-link';
      a.href = item.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = `${item.label} ↗`;
      footerLinksEl.appendChild(a);
    });
  }

  function renderFiltersInto(container) {
    if (!container) return;
    container.innerHTML = '';
    config.categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill${state.category === cat.id ? ' is-active' : ''}`;
      btn.textContent = t(cat.label);
      btn.addEventListener('click', () => {
        state.category = cat.id;
        if (state.selectedId) {
          const current = config.projects.find((p) => p.id === state.selectedId);
          if (current && !isVisibleCategory(current)) {
            selectProject(null);
          }
        }
        renderFilters();
        renderRail();
        renderCatalog();
      });
      container.appendChild(btn);
    });
  }

  function renderFilters() {
    renderFiltersInto(filtersEl);
    renderFiltersInto(catalogFiltersEl);
  }

  function renderRail() {
    railEl.innerHTML = '';
    const list = getFilteredProjects();
    list.forEach((project) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rail-item';
      btn.dataset.id = project.id;
      if (state.selectedId === project.id) btn.classList.add('is-selected');
      if (state.hoveredId === project.id) btn.classList.add('is-hovered');

      btn.innerHTML = `
        <span class="rail-left">
          <span class="rail-planet-dot" style="background:${escapeHtml(project.planet.color)};"></span>
          <span class="rail-index">${escapeHtml(project.index)}</span>
          <span class="rail-text">
            <span class="rail-name">${escapeHtml(project.name)}</span>
            <span class="rail-summary">${escapeHtml(t(project.summary))}</span>
          </span>
        </span>
        <span class="rail-right">
          <span class="rail-cat">${escapeHtml(project.category)}</span>
          <span class="rail-arrow" aria-hidden="true">→</span>
        </span>
      `;

      btn.addEventListener('mouseenter', () => setHovered(project.id, 'rail'));
      btn.addEventListener('mouseleave', () => setHovered(null, 'rail'));
      btn.addEventListener('focus', () => setHovered(project.id, 'rail'));
      btn.addEventListener('blur', () => setHovered(null, 'rail'));
      btn.addEventListener('click', () => selectProject(project.id));

      li.appendChild(btn);
      railEl.appendChild(li);
    });
  }

  function renderCatalog() {
    catalogGridEl.innerHTML = '';
    const ui = UI_TEXT[state.lang];
    const list = getFilteredProjects();

    list.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'catalog-card';

      const linksHtml = (project.links || [])
        .map(
          (link) => `
          <a class="link-btn${link.primary ? ' is-primary' : ''}" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(t(link.label))}</span>
            <span aria-hidden="true">↗</span>
          </a>`
        )
        .join('');

      const tagsHtml = (project.tags || [])
        .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
        .join('');

      card.innerHTML = `
        <div>
          <div class="catalog-card-top">
            <div class="catalog-meta">
              <span class="rail-planet-dot" style="background:${escapeHtml(project.planet.color)};"></span>
              <span>${escapeHtml(project.index)}</span>
              <span>·</span>
              <span>${escapeHtml(t(project.status))}</span>
            </div>
            <span class="catalog-meta">${escapeHtml(project.year)}</span>
          </div>
          <h2 class="catalog-title">${escapeHtml(project.name)}</h2>
          <p class="catalog-summary">${escapeHtml(t(project.summary))}</p>
        </div>
        <div class="catalog-tags">${tagsHtml}</div>
        <div class="catalog-actions">
          ${linksHtml}
          <button type="button" class="link-btn" data-detail="${escapeHtml(project.id)}">${escapeHtml(ui.detailBtn)}</button>
        </div>
      `;

      card.querySelector('[data-detail]').addEventListener('click', () => {
        selectProject(project.id);
      });

      catalogGridEl.appendChild(card);
    });
  }

  function renderDrawer() {
    const project = config.projects.find((p) => p.id === state.selectedId);
    if (!project) {
      drawerEl.classList.remove('is-open');
      drawerEl.setAttribute('aria-hidden', 'true');
      return;
    }

    detailIndexEl.textContent = project.index;
    detailStatusEl.textContent = t(project.status);
    detailYearEl.textContent = project.year;
    detailOrbEl.style.background = `radial-gradient(circle at 32% 32%, #f1f4fa 0%, ${project.planet.color} 45%, #1c2230 100%)`;
    detailOrbEl.style.boxShadow = `0 0 20px ${project.planet.glow}`;
    detailTitleEl.textContent = project.name;
    detailSummaryEl.textContent = t(project.summary);
    detailDescEl.textContent = t(project.description);

    detailTagsEl.innerHTML = (project.tags || [])
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join('');

    detailLinksEl.innerHTML = (project.links || [])
      .map(
        (link) => `
        <a class="link-btn${link.primary ? ' is-primary' : ''}" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(t(link.label))}</span>
          <span aria-hidden="true">↗</span>
        </a>`
      )
      .join('');

    drawerEl.classList.add('is-open');
    drawerEl.setAttribute('aria-hidden', 'false');
  }

  function syncRailStates() {
    railEl.querySelectorAll('.rail-item').forEach((btn) => {
      const id = btn.dataset.id;
      btn.classList.toggle('is-selected', id === state.selectedId);
      btn.classList.toggle('is-hovered', id === state.hoveredId);
    });
  }

  function setHovered(id, source = 'canvas') {
    if (id === null && state.hoverSource !== source) return;
    if (state.hoveredId === id && state.hoverSource === (id ? source : null)) return;
    state.hoveredId = id;
    state.hoverSource = id ? source : null;
    syncRailStates();
  }

  function selectProject(id) {
    state.selectedId = id;
    syncRailStates();
    renderDrawer();
  }

  function stepProject(delta) {
    const list = getFilteredProjects();
    if (!list.length) return;
    const currentIndex = list.findIndex((p) => p.id === state.selectedId);
    const nextIndex = currentIndex === -1 ? 0 : (currentIndex + delta + list.length) % list.length;
    selectProject(list[nextIndex].id);
  }

  function setView(view) {
    state.view = view;
    const isOrbit = view === 'orbit';
    document.body.classList.toggle('orbit-mode', isOrbit);
    document.body.classList.toggle('index-mode', !isOrbit);

    viewOrbitBtn.classList.toggle('is-active', isOrbit);
    viewOrbitBtn.setAttribute('aria-selected', String(isOrbit));
    viewIndexBtn.classList.toggle('is-active', !isOrbit);
    viewIndexBtn.setAttribute('aria-selected', String(!isOrbit));

    catalogViewEl.hidden = isOrbit;
    renderChrome();
  }

  function toggleMotion() {
    state.paused = !state.paused;
    renderChrome();
  }

  function toggleLang() {
    state.lang = state.lang === 'cs' ? 'en' : 'cs';
    renderChrome();
    renderFilters();
    renderRail();
    renderCatalog();
    renderDrawer();
  }

  // ---- Plátno vesmíru (jemné, klidné, nerušivé) ----

  function generateStars() {
    const count = Math.min(140, Math.max(60, Math.floor((width * height) / 14000)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.15 + 0.3,
      baseAlpha: Math.random() * 0.28 + 0.06,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.0008 + 0.0002,
      depth: Math.random() * 0.8 + 0.2,
    }));
  }

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    generateStars();
  }

  function getOrbitGeometry() {
    const isNarrow = width < 960;
    const targetCxRatio = isNarrow ? 0.5 : (state.selectedId ? 0.53 : 0.65);
    state.smoothCxRatio += (targetCxRatio - state.smoothCxRatio) * 0.08;
    const cx = width * state.smoothCxRatio;
    const cy = isNarrow ? height * 0.27 : height * 0.51;
    const maxRadius = isNarrow
      ? Math.min(width * 0.44, height * 0.24)
      : Math.min(width * 0.31, height * 0.43);
    const tilt = 0.58; // jemné perspektivní naklonění elips
    const rotation = -0.14; // lehce pootočená rovina ekliptiky
    return { cx, cy, maxRadius, tilt, rotation };
  }

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
    };
  }

  function drawStarfield(now) {
    const px = state.smoothPointer.nx * 14;
    const py = state.smoothPointer.ny * 10;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = 0.72 + 0.28 * Math.sin(now * s.speed + s.phase);
      const sx = (s.x - px * s.depth + width) % width;
      const sy = (s.y - py * s.depth + height) % height;

      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(218, 226, 242, ${(s.baseAlpha * twinkle).toFixed(3)})`;
      ctx.fill();
    }
  }

  function drawCenterCore(cx, cy, now) {
    const pulse = 1 + 0.04 * Math.sin(now * 0.0011);

    // Velmi tlumená atmosférická záře centrální hvězdy
    const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, 86 * pulse);
    halo.addColorStop(0, 'rgba(220, 228, 244, 0.14)');
    halo.addColorStop(0.35, 'rgba(176, 192, 220, 0.045)');
    halo.addColorStop(1, 'rgba(120, 140, 180, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, 86 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Jemné jádro
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(236, 240, 248, 0.72)';
    ctx.fill();

    // Křehký soustředný kroužek
    ctx.beginPath();
    ctx.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(230, 236, 248, 0.12)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function drawOrbitEllipse(cx, cy, rx, ry, rotation, alpha, dashed) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(220, 228, 242, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 1;
    if (dashed) {
      ctx.setLineDash([2, 6]);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawPlanet(body, cx, cy) {
    const { project, screenX: x, screenY: y, emphasis, depth } = body;
    const visible = isVisibleCategory(project);
    const scale = 0.92 + depth * 0.12;
    const r = body.radius * scale * (1 + emphasis * 0.16);
    const rgb = hexToRgb(project.planet.color);

    // Klidná, tlumená viditelnost — planety záměrně nekřičí
    const baseOpacity = visible ? 0.54 + emphasis * 0.42 : 0.14;

    ctx.save();
    ctx.globalAlpha = baseOpacity;

    // Velmi jemná záře při výběru nebo najetí
    if (emphasis > 0.02 && visible) {
      const glowRadius = r * (2.6 + emphasis * 1.4);
      const glowGrad = ctx.createRadialGradient(x, y, r * 0.4, x, y, glowRadius);
      glowGrad.addColorStop(0, project.planet.glow);
      glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Zadní část prstence (pokud jej planeta má)
    if (project.planet.ring) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-0.32);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 2.05, r * 0.56, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${(0.28 + emphasis * 0.25).toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }

    // Směr světla od centrální hvězdy pro jemné prostorové stínování
    const dx = cx - x;
    const dy = cy - y;
    const dist = Math.hypot(dx, dy) || 1;
    const lx = x + (dx / dist) * r * 0.42;
    const ly = y + (dy / dist) * r * 0.42;

    const sphereGrad = ctx.createRadialGradient(lx, ly, r * 0.12, x, y, r * 1.15);
    sphereGrad.addColorStop(0, `rgba(${Math.min(255, rgb.r + 45)}, ${Math.min(255, rgb.g + 45)}, ${Math.min(255, rgb.b + 45)}, 0.95)`);
    sphereGrad.addColorStop(0.55, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.88)`);
    sphereGrad.addColorStop(1, 'rgba(12, 16, 25, 0.95)');

    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = sphereGrad;
    ctx.fill();

    // Jemný obrys planety
    ctx.strokeStyle = `rgba(235, 240, 250, ${(0.12 + emphasis * 0.34).toFixed(3)})`;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Přední část prstence
    if (project.planet.ring) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-0.32);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 2.05, r * 0.56, 0, 0, Math.PI);
      ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${(0.36 + emphasis * 0.3).toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.restore();
    }

    // Drobný obíhající měsíc
    if (project.planet.moon) {
      const mx = x + Math.cos(body.moonAngle) * (r * 1.9);
      const my = y + Math.sin(body.moonAngle) * (r * 0.95);
      ctx.beginPath();
      ctx.arc(mx, my, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(222, 228, 240, 0.65)';
      ctx.fill();
    }

    // Decentní zaměřovací prstenec při výběru nebo hoveru
    if (emphasis > 0.05 && visible) {
      ctx.beginPath();
      ctx.arc(x, y, r + 6 + (1 - emphasis) * 4, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(236, 241, 250, ${(emphasis * 0.38).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.restore();
  }

  function hitTestPlanet(px, py) {
    let best = null;
    let bestDist = Infinity;
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (!isVisibleCategory(b.project)) continue;
      const dist = Math.hypot(px - b.screenX, py - b.screenY);
      const hitRadius = Math.max(22, b.radius + 14);
      if (dist <= hitRadius && dist < bestDist) {
        best = b;
        bestDist = dist;
      }
    }
    return best;
  }

  function animate(now) {
    const dt = Math.min(40, now - lastTime);
    lastTime = now;

    // Plynulá paralaxa ukazatele
    state.smoothPointer.nx += (state.pointer.nx - state.smoothPointer.nx) * 0.04;
    state.smoothPointer.ny += (state.pointer.ny - state.smoothPointer.ny) * 0.04;

    ctx.clearRect(0, 0, width, height);
    drawStarfield(now);

    const { cx: baseCx, cy: baseCy, maxRadius, tilt, rotation } = getOrbitGeometry();
    const cx = baseCx - state.smoothPointer.nx * 10;
    const cy = baseCy - state.smoothPointer.ny * 8;
    const cosR = Math.cos(rotation);
    const sinR = Math.sin(rotation);

    // Zpomalení oběhu, pokud uživatel míří na planetu, aby se na ni snadno klikalo
    const slowdown = state.hoveredId ? 0.16 : 1;

    // 1. Vykreslení oběžných drah
    bodies.forEach((body, idx) => {
      const visible = isVisibleCategory(body.project);
      const isFocused = body.project.id === state.hoveredId || body.project.id === state.selectedId;
      const targetEmphasis = isFocused ? 1 : 0;
      body.emphasis += (targetEmphasis - body.emphasis) * 0.1;

      if (!state.paused) {
        body.angle += body.project.planet.speed * dt * slowdown;
        body.moonAngle += 0.0007 * dt;
      }

      const rx = maxRadius * body.project.planet.orbit;
      const ry = rx * tilt;

      const orbitAlpha = visible
        ? 0.05 + body.emphasis * 0.16
        : 0.02;

      drawOrbitEllipse(cx, cy, rx, ry, rotation, orbitAlpha, idx % 3 === 2);

      // Výpočet 2D souřadnic planety na nakloněné elipse
      const lx = Math.cos(body.angle) * rx;
      const ly = Math.sin(body.angle) * ry;
      body.screenX = cx + lx * cosR - ly * sinR;
      body.screenY = cy + lx * sinR + ly * cosR;
      body.depth = Math.sin(body.angle); // -1 vzadu, +1 vpředu
    });

    // 2. Seřazení planet podle hloubky vůči centrální hvězdě
    const backBodies = bodies.filter((b) => b.depth < 0).sort((a, b) => a.depth - b.depth);
    const frontBodies = bodies.filter((b) => b.depth >= 0).sort((a, b) => a.depth - b.depth);

    backBodies.forEach((b) => drawPlanet(b, cx, cy));
    drawCenterCore(cx, cy, now);
    frontBodies.forEach((b) => drawPlanet(b, cx, cy));

    // 3. Aktualizace diskrétních popisků planet
    const showLabels = state.view === 'orbit' && width >= 680;
    bodies.forEach((body) => {
      const el = body.labelEl;
      if (!el) return;
      if (!showLabels) {
        el.style.opacity = '0';
        return;
      }
      const visible = isVisibleCategory(body.project);
      const isActive = body.project.id === state.hoveredId || body.project.id === state.selectedId;
      el.style.opacity = '';
      el.style.left = `${body.screenX}px`;
      el.style.top = `${body.screenY}px`;
      el.classList.toggle('is-active', isActive && visible);
      el.classList.toggle('is-dimmed', !visible);
    });

    requestAnimationFrame(animate);
  }

  // ---- Interakce a klávesové zkratky ----

  window.addEventListener('resize', resizeCanvas);

  window.addEventListener('pointermove', (e) => {
    state.pointer.x = e.clientX;
    state.pointer.y = e.clientY;
    state.pointer.nx = (e.clientX / Math.max(1, width)) * 2 - 1;
    state.pointer.ny = (e.clientY / Math.max(1, height)) * 2 - 1;

    if (state.view !== 'orbit') return;
    // Pokud je kurzor nad UI panelem, zruš případný hover z plátna
    if (e.target !== canvas) {
      canvas.style.cursor = 'default';
      setHovered(null, 'canvas');
      return;
    }

    const hit = hitTestPlanet(e.clientX, e.clientY);
    canvas.style.cursor = hit ? 'pointer' : 'default';
    setHovered(hit ? hit.project.id : null, 'canvas');
  });

  document.addEventListener('click', (e) => {
    if (!state.selectedId) return;
    if (e.target === canvas) return;
    if (
      e.target.closest('.detail-card') ||
      e.target.closest('.rail-item') ||
      e.target.closest('[data-detail]')
    ) {
      return;
    }
    selectProject(null);
  });

  canvas.addEventListener('click', (e) => {
    if (state.view !== 'orbit') return;
    const hit = hitTestPlanet(e.clientX, e.clientY);
    if (hit) {
      selectProject(hit.project.id);
    } else if (state.selectedId) {
      selectProject(null);
    }
  });

  viewOrbitBtn.addEventListener('click', () => setView('orbit'));
  viewIndexBtn.addEventListener('click', () => setView('index'));
  motionToggleBtn.addEventListener('click', toggleMotion);
  langToggleBtn.addEventListener('click', toggleLang);
  detailCloseBtn.addEventListener('click', () => selectProject(null));
  detailPrevBtn.addEventListener('click', () => stepProject(-1));
  detailNextBtn.addEventListener('click', () => stepProject(1));
  brandResetEl.addEventListener('click', (e) => {
    e.preventDefault();
    state.category = 'all';
    selectProject(null);
    setView('orbit');
    renderFilters();
    renderRail();
    renderCatalog();
  });

  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'Escape' && state.selectedId) {
      selectProject(null);
    } else if (e.key === 'ArrowRight') {
      stepProject(1);
    } else if (e.key === 'ArrowLeft') {
      stepProject(-1);
    } else if (e.code === 'Space') {
      e.preventDefault();
      toggleMotion();
    } else if (e.key.toLowerCase() === 'g') {
      setView(state.view === 'orbit' ? 'index' : 'orbit');
    }
  });

  // Start
  initPlanetLabels();
  resizeCanvas();
  setView('orbit');
  renderChrome();
  renderFilters();
  renderRail();
  renderCatalog();
  requestAnimationFrame(animate);
})();
