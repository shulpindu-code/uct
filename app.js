// ============================================================
// ДАННЫЕ И КОНСТАНТЫ
// ============================================================

const UNIFIED_STAGES = [
  { id: "prep",     name: "Подготовительный",      targetDays: 0.5 },
  { id: "research", name: "Проработка",            targetDays: 4   },
  { id: "build",    name: "Реализация",            targetDays: 10  },
  { id: "docs",     name: "Подготовка артефактов", targetDays: 15  },
  { id: "finish",   name: "Завершение",            targetDays: 1   },
];

const DIRECTIONS = {
  pbot: {
    id: "pbot",
    title: "Мобильные сервисы ПБиОТ",
    source: "Ускорение разработки → Общая схема (ЗНИ ПБиОТ)",
    unit: "нед.",
    steps: [
      { name: "Построить/Скорректировать Vision продукта", stage: "prep", duration: 3.0, optDuration: 0.0, importance: "Опциональный", parallel: true, speedup: "Можно не делать в случае маленьких/понятных разработок." },
      { name: "Сформировать драфт бэклога и дорожной карты. Оценка", stage: "prep", duration: 1.0, optDuration: 0.1, importance: "Опциональный", parallel: false, speedup: "Автоматизировать построение дорожной карты. Шаблон с типовыми шагами." },
      { name: "Выделение ресурсов", stage: "prep", duration: 4.0, optDuration: 1.0, importance: "Обязательный", parallel: false, speedup: "Шаблон дорожной карты с типовыми шагами." },
      
      { name: "Сформировать бизнес требования", stage: "research", duration: 3.0, optDuration: 1.5, importance: "Обязательный", parallel: false, speedup: "Внутренний шаблон БТ. Проработка по ПБиОТ — 2 встречи." },
      { name: "Согласовать инициативу с архитектурой", stage: "research", duration: 5.0, optDuration: 1.0, importance: "Обязательный", parallel: true, speedup: "Деревья принятия решений по типовым запросам." },
      { name: "Определить критичность данных. Согласовать лист ИКИА", stage: "research", duration: 3.0, optDuration: 0.5, importance: "Обязательный", parallel: true, speedup: "Деревья принятия решений совместно с ИБ." },
      { name: "Получить требования со стороны ИБ", stage: "research", duration: 2.0, optDuration: 1.0, importance: "Обязательный", parallel: true, speedup: "Типовой опросный лист ИКИА." },
      { name: "Проработка выделения инфраструктуры", stage: "research", duration: 12.0, optDuration: 10.0, importance: "Опциональный", parallel: false, speedup: "Подготовка дев-среды и автоматизация пайплайнов." },
      
      { name: "Создать ЗНИ на команду СЛ исполнителя", stage: "build", duration: 1.0, optDuration: 1.0, importance: "Обязательный", parallel: true, speedup: "Стандартизировать список артефактов и формат ЗНИ." },
      { name: "Разработка макетов, UI/UX тестирование", stage: "build", duration: 2.5, optDuration: 1.0, importance: "Опциональный", parallel: false, speedup: "Автоматически формировать дизайн и прототип от БТ." },
      { name: "Разработка/настройка функционала", stage: "build", duration: 8.0, optDuration: 4.0, importance: "Обязательный", parallel: false, speedup: "Генерировать фронт и бэк на основании макетов и БТ." },
      { name: "Внутреннее тестирование", stage: "build", duration: 2.0, optDuration: 2.0, importance: "Обязательный", parallel: false, speedup: "AI QA Tower: агенты и инструкции." },
      
      { name: "Разработка ПР по ИБ", stage: "docs", duration: 6.0, optDuration: 2.0, importance: "Обязательный", parallel: true, speedup: "Библиотека согласованных компонентов ИБ." },
      { name: "Разработка ПР по интеграции", stage: "docs", duration: 6.0, optDuration: 6.0, importance: "Опциональный", parallel: true, speedup: "Скилл для подготовки ПРИ." },
      { name: "Спецификация на разработку", stage: "docs", duration: 1.0, optDuration: 1.0, importance: "Обязательный", parallel: true, speedup: "Генерировать на основании проекта." },
      { name: "Разработка/обновление экспл. документации", stage: "docs", duration: 3.0, optDuration: 1.0, importance: "Обязательный", parallel: true, speedup: "Типовой документ." },
      
      { name: "Внутреннее тестирование (финальное)", stage: "finish", duration: 2.0, optDuration: 2.0, importance: "Обязательный", parallel: false, speedup: "Единый шаблон паспорта проекта." },
      { name: "ПСИ ИБ (подготовка)", stage: "finish", duration: 3.0, optDuration: 0.0, importance: "Обязательный", parallel: false, speedup: "Переиспользование компонентов ИБ." },
      { name: "ПСИ ИБ (проведение)", stage: "finish", duration: 1.0, optDuration: 1.0, importance: "Обязательный", parallel: true, speedup: "Заранее согласовывать подтверждения." },
      { name: "ПСИ с бизнесом", stage: "finish", duration: 1.0, optDuration: 1.0, importance: "Обязательный", parallel: true, speedup: "AI-пайплайн для бизнес-сценариев." },
      { name: "Перенос в продуктив", stage: "finish", duration: 1.0, optDuration: 1.0, importance: "Обязательный", parallel: true, speedup: "—" },
      { name: "Закрытие", stage: "finish", duration: 1.0, optDuration: 1.0, importance: "Обязательный", parallel: true, speedup: "—" },
    ],
  },

  siz: {
    id: "siz",
    title: "АС СИЗ",
    source: "Ускорение разработки → ЗНИ Склемин",
    unit: "нед.",
    steps: [
      { name: "Построить/Скорректировать Vision продукта", stage: "prep", duration: 3.0, optDuration: 0.0, importance: "Опциональный", parallel: true, speedup: "Можно не делать для маленьких разработок." },
      { name: "Сформировать драфт бэклога и дорожной карты", stage: "prep", duration: 1.0, optDuration: 0.1, importance: "Обязательный", parallel: false, speedup: "Шаблон дорожной карты." },
      
      { name: "Согласовать инициативу с архитектурой", stage: "research", duration: 1.0, optDuration: 0.5, importance: "Обязательный", parallel: true, speedup: "Проверка пересечений по реестру." },
      { name: "Выделение менеджера Прототипа (РП)", stage: "research", duration: 0.5, optDuration: 0.25, importance: "Обязательный", parallel: true, speedup: "Определение сотрудника на роль." },
      { name: "Уточнение бэклога, критерии приёмки", stage: "research", duration: 1.0, optDuration: 0.5, importance: "Обязательный", parallel: true, speedup: "Шаблон критериев приёмки." },
      { name: "Подписание Заказа на разработку", stage: "research", duration: 1.0, optDuration: 0.5, importance: "Обязательный", parallel: false, speedup: "Шаблонизировать договор." },
      
      { name: "Kick-off проектной команды", stage: "build", duration: 0.5, optDuration: 0.25, importance: "Обязательный", parallel: false, speedup: "Шаблон Kick-off." },
      { name: "Декомпозиция бэклога на таски", stage: "build", duration: 1.0, optDuration: 0.5, importance: "Обязательный", parallel: true, speedup: "Автоматизировать декомпозицию." },
      { name: "Итерационное создание продукта", stage: "build", duration: 8.0, optDuration: 4.0, importance: "Обязательный", parallel: true, speedup: "Генерировать фронт и бэк; автоматизация пайплайнов." },
      { name: "Формирование тех. документации (ТЗ-ФТТ)", stage: "build", duration: 6.0, optDuration: 2.0, importance: "Обязательный", parallel: true, speedup: "Предзаполнять ПР по ИБ автоматически." },
      { name: "Тестирование продукта", stage: "build", duration: 4.0, optDuration: 2.0, importance: "Обязательный", parallel: true, speedup: "Автоматизация тестирования." },
      
      { name: "Оценка результатов, Карточка", stage: "finish", duration: 1.0, optDuration: 0.5, importance: "Обязательный", parallel: false, speedup: "Шаблон Карточки результатов." },
      { name: "Командная ретроспектива", stage: "finish", duration: 0.5, optDuration: 0.25, importance: "Обязательный", parallel: true, speedup: "Шаблон ретроспективы." },
      { name: "Сбор обратной связи", stage: "finish", duration: 0.5, optDuration: 0.25, importance: "Обязательный", parallel: true, speedup: "Автоматизация сбора ОС." },
    ],
  },

  hr: {
    id: "hr",
    title: "HR Аналитика",
    source: "hr-analitika-slide.html",
    unit: "дн.",
    steps: [
      { name: "Старт и аналитика: макеты, КСИП", stage: "research", duration: 11, optDuration: 5, importance: "Обязательный", parallel: false, speedup: "Готовые прототипы + шаблон БТ." },
      { name: "Роли и учётные записи: ЗИ, УЗ, репликация", stage: "research", duration: 23, optDuration: 5, importance: "Обязательный", parallel: true, speedup: "Автоматизация ЗИ на роли." },
      { name: "Разработка ПРИ и загрузка в SM1", stage: "docs", duration: 28, optDuration: 15, importance: "Обязательный", parallel: true, speedup: "Скилл для ПРИ, транскрибация встреч." },
      { name: "ИБ: ПР по ИБ, согласование ПРИ", stage: "docs", duration: 26, optDuration: 25, importance: "Обязательный", parallel: true, speedup: "Библиотека согласованных компонентов." },
      { name: "Тестирование фокус-группой", stage: "finish", duration: 9, optDuration: 3, importance: "Обязательный", parallel: false, speedup: "AI QA Tower, чек-листы." },
      { name: "Пауза: задач в плане нет", stage: "finish", duration: 17, optDuration: 0, importance: "Опциональный", parallel: false, speedup: "Убрать паузу за счёт параллелизации." },
    ],
  },
};

const TARGET_SCHEME = {
  pbot: [
    { title: "Подготовительный", time: "0,5 р/д", sub: [ { name: "Проработать оценку и выделение ресурсов", time: "0,5 р/д" }, { name: "Заключить договор", time: "0 р/д" } ] },
    { title: "Проработка", time: "4 р/д", sub: [ { name: "Сформировать и согласовать бизнес требования", time: "3 р/д" }, { name: "Разработать макеты (UI/UX)", time: "1 р/д" }, { name: "Согласовать Лист ИКИА, получить требования ИБ", time: "1 р/д" }, { name: "Согласовать инициативу с архитектурой", time: "1 р/д" }, { name: "Заполнить и согласовать карточку прототипа", time: "1 р/д" }, { name: "Проработать инфраструктуры", time: "? р/д", dashed: true } ] },
    { title: "Реализация", time: "10 р/д", sub: [ { name: "Разработка", time: "10 р/д" }, { name: "Тестирование", time: "10 р/д" } ] },
    { title: "Подготовка артефактов", time: "15 р/д", isAccent: true, sub: [ { name: "Разработка и согласование ПР по ИБ", time: "15 р/д" }, { name: "Разработка и согласование ПР по интеграции", time: "15 р/д" }, { name: "Разработка/обновление экспл. документации", time: "1 р/д" } ] },
    { title: "Завершение", time: "1 р/д", sub: [ { name: "ПСИ", time: "1 р/д" }, { name: "Оценка результатов прототипирования", time: "—" } ] }
  ]
};

const state = {
  currentDirection: "pbot",
  showOptional: true,
  sortMode: "stage",
  collapsed: new Set(),
  currentChartSlide: 0,
};

const fmt = (n) => (n == null ? "—" : Number(n).toFixed(1).replace(/\.0$/, ""));

function stepDuration(step, mode) {
  if (mode === "optimized") return step.optDuration != null ? step.optDuration : step.duration;
  return step.duration;
}
function isMandatory(step) { return step.importance === "Обязательный"; }

function byUnifiedStage(steps) {
  const map = new Map(UNIFIED_STAGES.map(s => [s.id, []]));
  for (const s of steps) if (map.has(s.stage)) map.get(s.stage).push(s);
  return map;
}

function stageDuration(steps, mode = "base") {
  const valid = steps.filter(isMandatory).map(s => ({ ...s, _d: stepDuration(s, mode) })).filter(s => s._d != null);
  if (!valid.length) return 0;
  const parallel = valid.filter(s => s.parallel);
  const sequential = valid.filter(s => !s.parallel);
  if (parallel.length && !sequential.length) return Math.max(...parallel.map(s => s._d));
  return sequential.reduce((a, s) => a + s._d, 0);
}

function stageDurationEffort(steps, mode = "base") {
  return steps.filter(isMandatory).map(s => stepDuration(s, mode)).filter(d => d != null).reduce((a, d) => a + d, 0);
}

// ============================================================
// РЕНДЕР ИНТЕРФЕЙСА
// ============================================================
function renderDirectionSwitch() {
  const el = document.getElementById("directionSwitch");
  el.innerHTML = Object.keys(DIRECTIONS).map((key, i) => {
    const d = DIRECTIONS[key];
    const active = key === state.currentDirection ? " active" : "";
    return `<button class="direction-switch__btn${active}" data-dir="${key}"><span class="direction-switch__num">0${i + 1}</span><span class="direction-switch__name">${d.title}</span></button>`;
  }).join("");
}

function renderHero() {
  const d = DIRECTIONS[state.currentDirection];
  document.getElementById("heroTitle").textContent = d.title;
  document.getElementById("heroSource").textContent = d.source;
}

function renderSummary() {
  const d = DIRECTIONS[state.currentDirection];
  const map = byUnifiedStage(d.steps);
  let totalBase = 0, totalOpt = 0;
  for (const [, steps] of map) {
    totalBase += stageDuration(steps, "base");
    totalOpt += stageDuration(steps, "optimized");
  }
  const mandatory = d.steps.filter(s => isMandatory(s) && s.duration != null);
  const saving = totalBase - totalOpt;
  const savingPct = totalBase > 0 ? (saving / totalBase) * 100 : 0;

  document.getElementById("summary").innerHTML = `
    <div class="summary-card"><div class="label">Суммарная длительность</div><div class="value">${fmt(totalBase)} <small>${d.unit}</small></div></div>
    <div class="summary-card"><div class="label">Целевая длительность</div><div class="value">${fmt(totalOpt)} <small>${d.unit}</small></div></div>
    <div class="summary-card is-accent"><div class="label">Экономия</div><div class="value">${fmt(saving)} <small>${d.unit} (−${savingPct.toFixed(0)}%)</small></div></div>
    <div class="summary-card"><div class="label">Обязательных шагов</div><div class="value">${mandatory.length} <small>(${mandatory.filter(s => s.parallel).length} паралл.)</small></div></div>
  `;
}

function renderGanttCharts() {
  const d = DIRECTIONS[state.currentDirection];
  const map = byUnifiedStage(d.steps);
  const stages = UNIFIED_STAGES.filter(s => map.get(s.id).length > 0);

  const overviewRows = stages.map(stage => {
    const steps = map.get(stage.id);
    return { id: stage.id, name: stage.name, steps, durBase: stageDuration(steps, "base"), durOpt: stageDuration(steps, "optimized"), hasParallel: steps.filter(isMandatory).some(s => s.parallel), hasOnlyOptional: !steps.some(isMandatory) };
  });

  const effortRows = stages.map(stage => {
    const steps = map.get(stage.id);
    return { id: stage.id, name: stage.name, steps, durBase: stageDurationEffort(steps, "base"), durOpt: stageDurationEffort(steps, "optimized") };
  });

  const buildChartHTML = (rows, totalBase, totalOpt, isEffort) => {
    const totalSafe = totalBase || 1;
    let cumulative = 0;
    const bars = rows.map(r => {
      const leftPct = (cumulative / totalSafe) * 100;
      const widthPct = (r.durBase / totalSafe) * 100;
      cumulative += r.durBase;
      return { ...r, leftPct, widthPct };
    });
    const ticks = Array.from({ length: 11 }, (_, i) => (totalBase / 10 * i).toFixed(1).replace(/\.0$/, ""));

    return `
      <div class="gantt-scale">
        <div class="gantt-scale-label">Этап / ${d.unit}</div>
        <div class="gantt-scale-ticks">${ticks.map(t => `<span>${t}</span>`).join("")}</div>
      </div>
      ${bars.map(b => `
        <div class="gantt-chart-row">
          <div class="gantt-chart-row-label"><span>${b.name}</span><small>${fmt(b.durBase)} ${d.unit}${Math.abs(b.durBase - b.durOpt) > 0.001 ? ` → ${fmt(b.durOpt)} (цель)` : ""}</small></div>
          <div class="gantt-chart-row-track">
            <div class="gantt-chart-bar ${isEffort ? 'effort' : (b.hasParallel ? 'parallel' : '')} ${b.hasOnlyOptional ? 'optional' : ''}" style="left:${b.leftPct}%; width:${Math.max(b.widthPct, 0.5)}%;">
              ${b.widthPct > 6 ? `<span class="gantt-chart-bar-label">${fmt(b.durBase)}</span>` : ""}
            </div>
          </div>
        </div>
      `).join("")}
      <div class="gantt-chart-total"><span>Итого по всем этапам</span><span class="gantt-chart-total-value">${fmt(totalBase)} ${d.unit}${Math.abs(totalBase - totalOpt) > 0.001 ? ` (цель ${fmt(totalOpt)})` : ""}</span></div>
    `;
  };

  const sumOverviewBase = overviewRows.reduce((a, r) => a + r.durBase, 0);
  const sumOverviewOpt = overviewRows.reduce((a, r) => a + r.durOpt, 0);
  const sumEffortBase = effortRows.reduce((a, r) => a + r.durBase, 0);
  const sumEffortOpt = effortRows.reduce((a, r) => a + r.durOpt, 0);

  document.getElementById("ganttChartOverview").innerHTML = buildChartHTML(overviewRows, sumOverviewBase, sumOverviewOpt, false);
  document.getElementById("ganttChartEffort").innerHTML = buildChartHTML(effortRows, sumEffortBase, sumEffortOpt, true);

  initCarousel();
}

function initCarousel() {
  const slider = document.getElementById("chartSlider");
  const prevBtn = document.getElementById("chartPrev");
  const nextBtn = document.getElementById("chartNext");
  const dotsContainer = document.getElementById("chartDots");
  if (!slider || !dotsContainer) return;

  const slides = slider.querySelectorAll(".gantt-chart-slide");
  dotsContainer.innerHTML = "";
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "gantt-chart-dot" + (i === state.currentChartSlide ? " active" : "");
    dot.addEventListener("click", () => slider.scrollTo({ left: slider.clientWidth * i, behavior: "smooth" }));
    dotsContainer.appendChild(dot);
  });

  const updateNav = () => {
    const slideWidth = slider.clientWidth;
    if (!slideWidth) return;
    const index = Math.round(slider.scrollLeft / slideWidth);
    state.currentChartSlide = index;
    dotsContainer.querySelectorAll(".gantt-chart-dot").forEach((dot, i) => dot.classList.toggle("active", i === index));
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === slides.length - 1;
  };

  slider.addEventListener("scroll", updateNav, { passive: true });
  if (prevBtn) prevBtn.onclick = () => slider.scrollTo({ left: slider.clientWidth * Math.max(0, state.currentChartSlide - 1), behavior: "smooth" });
  if (nextBtn) nextBtn.onclick = () => slider.scrollTo({ left: slider.clientWidth * Math.min(slides.length - 1, state.currentChartSlide + 1), behavior: "smooth" });
  setTimeout(updateNav, 100);
}

function renderGantt() {
  const el = document.getElementById("gantt");
  el.innerHTML = "";
  hideTooltip();

  const d = DIRECTIONS[state.currentDirection];
  const map = byUnifiedStage(d.steps);
  let stages = UNIFIED_STAGES.filter(s => map.get(s.id).length > 0);
  
  if (!state.showOptional) stages = stages.filter(s => map.get(s.id).some(isMandatory));
  if (state.sortMode === "duration") stages.sort((a, b) => stageDuration(map.get(b.id), "base") - stageDuration(map.get(a.id), "base"));

  const maxScale = Math.max(...stages.map(s => stageDuration(map.get(s.id), "base")), 0.1);

  for (const stage of stages) {
    const steps = map.get(stage.id).filter(s => state.showOptional || isMandatory(s));
    if (state.sortMode === "duration") steps.sort((a, b) => (b.duration ?? 0) - (a.duration ?? 0));

    const durBase = stageDuration(steps, "base");
    const collapsed = state.collapsed.has(stage.id);

    const block = document.createElement("div");
    block.className = "stage-block" + (collapsed ? " collapsed" : "");

    const header = document.createElement("div");
    header.className = "stage-header";
    header.innerHTML = `
      <span class="stage-title">${collapsed ? "▶" : "▼"} ${stage.name} <small>${steps.filter(isMandatory).length} обяз. из ${steps.length}</small></span>
      <span class="stage-total">${fmt(durBase)} <small>${d.unit}</small></span>
    `;
    header.addEventListener("click", () => {
      if (state.collapsed.has(stage.id)) state.collapsed.delete(stage.id);
      else state.collapsed.add(stage.id);
      renderGantt();
    });
    block.appendChild(header);

    const body = document.createElement("div");
    body.className = "stage-body";

    for (const r of steps) {
      const row = document.createElement("div");
      row.className = "step-row";
      row.tabIndex = 0;
      if (r.speedup && r.speedup.trim()) row.classList.add("has-speedup");

      const barClass = r.parallel ? "parallel" : (r.importance === "Опциональный" ? "optional" : "");
      const pct = ((r.duration ?? 0) / maxScale) * 100;

      row.innerHTML = `
        <div class="step-name">
          <span>${r.name}</span>
          ${r.importance === "Опциональный" ? `<span class="badge optional">опц.</span>` : ""}
          ${r.parallel ? `<span class="badge parallel">∥</span>` : ""}
          ${r.speedup && r.speedup.trim() ? `<span class="speedup-icon">⚡</span>` : ""}
        </div>
        <div class="bar-container">
          <div class="bar ${barClass}" style="width:${pct}%">
            ${pct > 15 ? `<span class="bar-label">${fmt(r.duration)}</span>` : ""}
          </div>
        </div>
        <div class="step-duration">${fmt(r.duration)} <small>${d.unit}</small></div>
      `;
      attachTooltip(row, r);
      body.appendChild(row);
    }
    block.appendChild(body);
    el.appendChild(block);
  }
}

function renderTargetScheme() {
  const container = document.getElementById("targetFlow");
  let scheme = TARGET_SCHEME[state.currentDirection] || [];

  if (!scheme.length) {
    container.innerHTML = `<div style="padding:40px;color:var(--gray);text-align:center;font-weight:bold;">Целевая схема для этого направления в разработке.</div>`;
    return;
  }

  const html = scheme.map((node, index) => {
    const isLast = index === scheme.length - 1;
    const subSteps = node.sub && node.sub.length ? `
      <div class="flow-sub-steps">
        ${node.sub.map(s => `
          <div class="flow-sub-step">
            <div class="flow-sub-step-box" style="${s.dashed ? 'border-style: dashed; color: var(--gray);' : ''}">${s.name}</div>
            <span class="flow-sub-step-time">${s.time}</span>
          </div>
        `).join('')}
      </div>
    ` : '';

    return `
      <div class="flow-node">
        <div class="flow-node-header ${node.isAccent ? 'is-accent' : ''}">
          <h4>${node.title}</h4><span>${node.time}</span>
        </div>
        ${subSteps}
      </div>
      ${!isLast ? '<div class="flow-arrow">→</div>' : ''}
    `;
  }).join('');

  container.innerHTML = `
    <div class="flow-container">${html}</div>
    <div class="flow-caption">
      <strong>Цель этапа:</strong> получение индикативной оценки, выделение ресурсов. <br>
      <strong>Ускорение:</strong> за счёт библиотеки типовых кейсов, self-service калькулятора ресурсного плана, предзаполнения документов и ИИ-агентов для генерации кода и тестов.
    </div>
  `;
}

// ============================================================
// ТУЛТИП
// ============================================================
let tooltipEl = null;
function ensureTooltip() {
  if (tooltipEl) return tooltipEl;
  tooltipEl = document.createElement("div");
  tooltipEl.className = "tooltip";
  document.body.appendChild(tooltipEl);
  return tooltipEl;
}
function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function showTooltip(target, data) {
  const el = ensureTooltip();
  const d = DIRECTIONS[state.currentDirection];
  el.innerHTML = `
    <div class="tooltip-title">${escapeHtml(data.name)}</div>
    <div class="tooltip-meta">
      <span>Длительность: <b>${fmt(data.duration)} ${d.unit}</b></span>
      <span>Целевая: <b>${data.optDuration != null ? fmt(data.optDuration) : "—"} ${d.unit}</b></span>
      <span>Важность: <b>${data.importance}</b></span>
      <span>Параллельно: <b>${data.parallel ? "да" : "нет"}</b></span>
    </div>
    ${data.speedup && data.speedup.trim()
      ? `<div class="tooltip-section"><div class="tooltip-section-title">⚡ Как ускорить</div><div class="tooltip-text">${escapeHtml(data.speedup)}</div></div>`
      : `<div class="tooltip-section tooltip-empty"><div class="tooltip-section-title">⚡ Как ускорить</div><div class="tooltip-text">Предложений нет.</div></div>`}
  `;
  el.classList.add("visible");
  positionTooltip(target);
}
function positionTooltip(target) {
  if (!tooltipEl) return;
  const rect = target.getBoundingClientRect();
  const tr = tooltipEl.getBoundingClientRect();
  const gap = 12;
  let top = rect.bottom + gap + window.scrollY;
  let left = rect.left + window.scrollX;
  if (left + tr.width > window.innerWidth - 12) left = window.innerWidth - tr.width - 12 + window.scrollX;
  if (left < 12) left = 12 + window.scrollX;
  if (rect.bottom + gap + tr.height > window.innerHeight) {
    top = rect.top - tr.height - gap + window.scrollY;
    tooltipEl.classList.add("above");
  } else {
    tooltipEl.classList.remove("above");
  }
  tooltipEl.style.top = top + "px";
  tooltipEl.style.left = left + "px";
}
function hideTooltip() { if (tooltipEl) tooltipEl.classList.remove("visible"); }
function attachTooltip(rowEl, data) {
  rowEl.addEventListener("mouseenter", () => showTooltip(rowEl, data));
  rowEl.addEventListener("mouseleave", hideTooltip);
  rowEl.addEventListener("focus", () => showTooltip(rowEl, data));
  rowEl.addEventListener("blur", hideTooltip);
}
window.addEventListener("scroll", hideTooltip, { passive: true });
window.addEventListener("resize", hideTooltip);

// ============================================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================================
function renderAll() {
  renderDirectionSwitch();
  renderHero();
  renderSummary();
  renderGanttCharts();
  renderGantt();
  renderTargetScheme();
}

function init() {
  renderAll();

  // Переключение направлений
  document.getElementById("directionSwitch").addEventListener("click", (e) => {
    const btn = e.target.closest(".direction-switch__btn");
    if (btn) {
      state.currentDirection = btn.dataset.dir;
      state.collapsed.clear();
      renderAll();
    }
  });

  // Переключение табов (Аналитика / Целевая схема)
  document.querySelectorAll(".mode-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".mode-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".view-block").forEach(v => v.classList.remove("active"));
      
      tab.classList.add("active");
      const targetId = "view" + tab.dataset.mode.charAt(0).toUpperCase() + tab.dataset.mode.slice(1);
      document.getElementById(targetId).classList.add("active");
    });
  });

  // Фильтры
  document.getElementById("filterOptional").addEventListener("change", e => { state.showOptional = e.target.checked; renderGantt(); });
  document.getElementById("sortMode").addEventListener("change", e => { state.sortMode = e.target.value; renderGantt(); });
}

document.addEventListener("DOMContentLoaded", init);
