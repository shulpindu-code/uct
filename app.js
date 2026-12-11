// ============================================================
// ДАННЫЕ
// ============================================================

const UNIFIED_STAGES = [
  { id: "prep",     name: "Подготовительный",      targetDays: 0.5 },
  { id: "research", name: "Проработка",            targetDays: 4   },
  { id: "build",    name: "Реализация",            targetDays: 10  },
  { id: "docs",     name: "Подготовка и согласование артефактов", targetDays: 15  },
  { id: "finish",   name: "Завершение",            targetDays: 1   },
];

const DIRECTIONS = {
  pbot: {
    id: "pbot",
    title: "Мобильные сервисы ПБиОТ",
    source: "Ускорение разработки → Общая схема (ЗНИ ПБиОТ)",
    unit: "нед.",
    steps: [
      { name: "Построить/Скорректировать Vision продукта", stage: "prep", duration: 3.0, importance: "Опциональный", parallel: true, speedup: "Можно не делать в случае маленьких/понятных разработок." },
      { name: "Сформировать драфт бэклога и дорожной карты. Оценка", stage: "prep", duration: 1.0, importance: "Опциональный", parallel: false, speedup: "Автоматизировать построение дорожной карты." },
      { name: "Выделение ресурсов", stage: "prep", duration: 4.0, importance: "Обязательный", parallel: false, speedup: "Шаблон дорожной карты с типовыми шагами." },
      
      { name: "Сформировать бизнес требования", stage: "research", duration: 3.0, importance: "Обязательный", parallel: false, speedup: "Внутренний шаблон БТ." },
      { name: "Согласовать инициативу с архитектурой", stage: "research", duration: 5.0, importance: "Обязательный", parallel: true, speedup: "Деревья принятия решений." },
      { name: "Определить критичность данных. Согласовать лист ИКИА", stage: "research", duration: 3.0, importance: "Обязательный", parallel: true, speedup: "Деревья принятия решений." },
      { name: "Получить требования со стороны ИБ", stage: "research", duration: 2.0, importance: "Обязательный", parallel: true, speedup: "Типовой опросный лист." },
      { name: "Проработка выделения инфраструктуры", stage: "research", duration: 12.0, importance: "Опциональный", parallel: false, speedup: "Подготовка дев-среды." },
      
      { name: "Создать ЗНИ на команду СЛ исполнителя", stage: "build", duration: 1.0, importance: "Обязательный", parallel: true, speedup: "Стандартизировать формат ЗНИ." },
      { name: "Разработка макетов, UI/UX тестирование", stage: "build", duration: 2.5, importance: "Опциональный", parallel: false, isDev: true, speedup: "Автоматически формировать дизайн." },
      { name: "Разработка/настройка функционала", stage: "build", duration: 8.0, importance: "Обязательный", parallel: false, isDev: true, speedup: "Генерировать фронт и бэк." },
      { name: "Внутреннее тестирование", stage: "build", duration: 2.0, importance: "Обязательный", parallel: false, speedup: "AI QA Tower." },
      
      { name: "Разработка ПР по ИБ", stage: "docs", duration: 6.0, importance: "Обязательный", parallel: true, speedup: "Библиотека компонентов." },
      { name: "Разработка ПР по интеграции", stage: "docs", duration: 6.0, importance: "Опциональный", parallel: true, speedup: "Скилл для ПРИ." },
      { name: "Спецификация на разработку", stage: "docs", duration: 1.0, importance: "Обязательный", parallel: true, speedup: "Генерировать на основании проекта." },
      { name: "Разработка/обновление экспл. документации", stage: "docs", duration: 3.0, importance: "Обязательный", parallel: true, speedup: "Типовой документ." },
      
      { name: "Внутреннее тестирование (финальное)", stage: "finish", duration: 2.0, importance: "Обязательный", parallel: false, speedup: "Единый шаблон паспорта." },
      { name: "ПСИ ИБ (подготовка)", stage: "finish", duration: 3.0, importance: "Обязательный", parallel: false, speedup: "Переиспользование компонентов." },
      { name: "ПСИ ИБ (проведение)", stage: "finish", duration: 1.0, importance: "Обязательный", parallel: true, speedup: "Согласовывать подтверждения." },
      { name: "ПСИ с бизнесом", stage: "finish", duration: 1.0, importance: "Обязательный", parallel: true, speedup: "AI-пайплайн." },
      { name: "Перенос в продуктив", stage: "finish", duration: 1.0, importance: "Обязательный", parallel: true, speedup: "—" },
      { name: "Закрытие", stage: "finish", duration: 1.0, importance: "Обязательный", parallel: true, speedup: "—" },
    ],
  },

  siz: {
    id: "siz",
    title: "АС СИЗ",
    source: "Ускорение разработки → ЗНИ Склемин",
    unit: "нед.",
    steps: [
      { name: "Проработка с вендором", stage: "research", duration: 2.0, importance: "Обязательный", parallel: false, speedup: "Шаблоны ТЗ." },
      { name: "Бюджетирование, закупки", stage: "research", duration: 4.0, importance: "Обязательный", parallel: true, speedup: "Автоматизация." },
      { name: "Проработка на дев стенде", stage: "build", duration: 1.0, importance: "Обязательный", parallel: true, isDev: true, speedup: "Автоматизация СУБД." },
      { name: "Переработка аутентификации", stage: "build", duration: 2.0, importance: "Обязательный", parallel: true, isDev: true, speedup: "Готовые модули." },
      { name: "Перевод решения на MSA (dev)", stage: "build", duration: 5.0, importance: "Обязательный", parallel: true, isDev: true, speedup: "Генерация архитектуры." },
      { name: "Тестирование на Dev стенде", stage: "build", duration: 2.0, importance: "Обязательный", parallel: true, isDev: true, speedup: "AI QA Tower." },
      { name: "Перевод на тест/препрод", stage: "build", duration: 1.0, importance: "Обязательный", parallel: true, isDev: true, speedup: "CI/CD." },
      
      { name: "Согласование заполненного опросника вендором по требованиям ИБ", stage: "docs", duration: 1.0, importance: "Обязательный", parallel: true, speedup: "Предзаполнение." },
      { name: "Разработка тестовых сценариев", stage: "docs", duration: 7.1, importance: "Обязательный", parallel: true, speedup: "Генерация тест-кейсов." },
      { name: "Написание документации (ПР по ИБ)", stage: "docs", duration: 5.9, importance: "Обязательный", parallel: true, speedup: "Библиотека." },
      { name: "Получение закупленных лицензий", stage: "docs", duration: 4.3, importance: "Обязательный", parallel: true, speedup: "Автоматизация." },
      { name: "Обновление пакета экспл. документации", stage: "docs", duration: 3.0, importance: "Обязательный", parallel: true, speedup: "Генерация." },
      { name: "Прохождение ПМИ", stage: "docs", duration: 8.6, importance: "Обязательный", parallel: true, speedup: "ИИ." },
      { name: "Настройки по миграции ОС", stage: "docs", duration: 1.0, importance: "Обязательный", parallel: true, speedup: "Скрипты." },
      { name: "Выполнение настроек ОС", stage: "docs", duration: 3.3, importance: "Обязательный", parallel: true, speedup: "Ansible." },
      { name: "Выполнение бекапов ОС", stage: "docs", duration: 4.3, importance: "Обязательный", parallel: true, speedup: "Автоматизация." },
      { name: "Перенос на прод", stage: "docs", duration: 1.0, importance: "Обязательный", parallel: true, speedup: "Деплой." },
      { name: "Регрессионное тестирование", stage: "docs", duration: 4.3, importance: "Обязательный", parallel: true, speedup: "Автотесты." },
      { name: "Исправление замечаний", stage: "docs", duration: 4.3, importance: "Обязательный", parallel: true, speedup: "Фиксы." },
    ],
  },

  hr: {
    id: "hr",
    title: "HR Аналитика",
    source: "hr-analitika-slide.html",
    unit: "дн.",
    steps: [
      { name: "Старт и аналитика", stage: "research", duration: 11, importance: "Обязательный", parallel: false, speedup: "Прототипы." },
      { name: "Роли и учётные записи", stage: "research", duration: 23, importance: "Обязательный", parallel: true, speedup: "Автоматизация." },
      { name: "Разработка (смартапп)", stage: "build", duration: 8, importance: "Обязательный", parallel: false, isDev: true, speedup: "Ускорение." },
      { name: "Разработка ПРИ", stage: "docs", duration: 20, importance: "Обязательный", parallel: true, speedup: "Транскрибация." },
      { name: "ИБ: ПР по ИБ", stage: "docs", duration: 26, importance: "Обязательный", parallel: true, speedup: "Библиотека." },
      { name: "Тестирование", stage: "finish", duration: 9, importance: "Обязательный", parallel: false, speedup: "QA Tower." },
      { name: "Пауза", stage: "finish", duration: 17, importance: "Опциональный", parallel: false, speedup: "Убрать паузу." },
    ],
  },
};

const TARGET_SCHEME = {
  pbot: [
    { 
      title: "Подготовительный", time: "0,5 р/д", 
      sub: [ { name: "Проработать оценку и выделение ресурсов", time: "0,5 р/д" }, { name: "Заключить договор", time: "0 р/д" } ],
      goal: "получение индикативной оценки, выделение ресурсов.",
      speedup: "за счёт библиотеки типовых кейсов, self-service калькулятора ресурсного плана, предзаполнения документов и ИИ-агентов для генерации кода и тестов."
    },
    { 
      title: "Проработка", time: "4 р/д", 
      sub: [ { name: "Сформировать и согласовать бизнес требования", time: "3 р/д" }, { name: "Разработать макеты (UI/UX)", time: "1 р/д" }, { name: "Согласовать Лист ИКИА, получить требования ИБ", time: "1 р/д" }, { name: "Согласовать инициативу с архитектурой", time: "1 р/д" }, { name: "Заполнить и согласовать карточку прототипа", time: "1 р/д" }, { name: "Проработать инфраструктуры", time: "? р/д", dashed: true } ],
      goal: "формирование бизнес-требования, согласовать с архитектурой площадку для реализации.",
      speedup: "Проработку БТ реализуем за две рабочие встречи. Прорабатываем с архитектурой и СЛ типовые решения, чтобы они полностью покрывались деревьями принятия решений. Прорабатываем с ИБ согласованный перечень типовых компонентов, шаблоны документов собираем автоматически через генератор документов. Согласованный ИКИА предзаполняется автоматически. Ускорение в части инфраструктуры за счет self-service калькулятор сайзинга, автоматизация заявок, автоматизация развертывания."
    },
    { 
      title: "Реализация", time: "10 р/д", 
      sub: [ { name: "Разработка", time: "10 р/д" }, { name: "Тестирование", time: "10 р/д" } ],
      goal: "реализовать и протестировать решение.",
      speedup: "Все шаги разработки (формирование макетов, разработка фронта и бэка, а также тестирование) делаем с помощью заранее настроенных агентов, специалисты выступают в роли контролирующих/связующих звеньев."
    },
    { 
      title: "Подготовка и согласование артефактов", time: "15 р/д", isAccent: true, 
      sub: [ { name: "Разработка и согласование ПР по ИБ", time: "15 р/д" }, { name: "Разработка и согласование ПР по интеграции", time: "15 р/д" }, { name: "Разработка/обновление экспл. документации", time: "1 р/д" } ],
      goal: "подготовить и согласовать ПР по ИБ, ПР по интеграции, заявки на инфраструктуру и т.д. Провести ПСИ со всеми заинтересованными лицами.",
      speedup: "За счёт чего ускоряем: заранее готовым и согласованным со смежниками шаблоны типовых решений, предзаполняем их автоматически с помощью генератора документов, уменьшаем количество итераций согласования."
    },
    { 
      title: "Завершение", time: "1 р/д", 
      sub: [ { name: "ПСИ", time: "1 р/д" }, { name: "Оценка результатов прототипирования", time: "—" } ],
      goal: "подписание протоколов и ввод в эксплуатацию.",
      speedup: "Переиспользуем компоненты с согласованными настройками ИБ, заранее формируем доказательства выполнения требований."
    }
  ]
};

const TARGET_IMPROVEMENTS = [
  { title: "Подготовительный этап", text: "Собираем библиотеку типовых кейсов, оценкой трудозатрат. Выделением в разрезе компетенций и возможными отклонениями. Разрабатываем агента для проработки уникальных случаев. Собираем всё в self-service калькулятор, учитывающий ресурсный план." },
  { title: "Проработка (БТ, Макеты, ИБ, Архитектура, Инфра)", text: "Проработку БТ реализуем за две рабочие встречи. Прорабатываем с архитектурой и СЛ типовые решения, чтобы они полностью покрывались деревьями принятия решений. Прорабатываем с ИБ согласованный перечень типовых компонентов, шаблоны документов собираем автоматически через генератор документов. Согласованный ИКИА предзаполняется автоматически. Ускорение в части инфраструктуры за счет self-service калькулятор сайзинга, автоматизация заявок, автоматизация развертывания." },
  { title: "Реализация (Разработка и Тестирование)", text: "Генерируем фронт и бэк на основании макетов и БТ. Пишем спеки и правила для кодогенерации. Используем единый комплект AI QA Tower: AI-агентов и готовые инструкции по запуску QA-пайплайнов." },
  { title: "Подготовка и согласование артефактов (ПР по ИБ, Интеграции, Документация)", text: "Дополняем генератор документов библиотекой заранее согласованных типовых компонентов ИБ. Скилл для подготовки ПРИ (транскрибация встреч). Генерируем документацию на основании проекта." },
  { title: "Завершение (ПСИ)", text: "Переиспользуем компоненты с согласованными настройками ИБ. Доказательства выполнения требований (протоколы, выгрузки) заранее формируем на стенде и направляем в ИБ. Готовим черновик программы ПСИ параллельно с разработкой." }
];

const state = {
  currentDirection: "pbot",
  currentChartSlide: 0,
  collapsed: new Set(),
  expandedScheme: new Set(),
};

const fmt = (n) => (n == null ? "—" : Number(n).toFixed(1).replace(/\.0$/, ""));
const isMandatory = (step) => step.importance === "Обязательный";

function byUnifiedStage(steps) {
  const map = new Map(UNIFIED_STAGES.map(s => [s.id, []]));
  for (const s of steps) if (map.has(s.stage)) map.get(s.stage).push(s);
  return map;
}

// ОБЪЕМ
function stageDurationEffort(steps) {
  return steps.filter(isMandatory).filter(s => s.duration != null).reduce((a, s) => a + s.duration, 0);
}

// КРИТИЧЕСКИЙ ПУТЬ
function stageDuration(steps) {
  const valid = steps.filter(isMandatory).filter(s => s.duration != null);
  if (!valid.length) return 0;
  
  const parallel = valid.filter(s => s.parallel);
  const sequential = valid.filter(s => !s.parallel);
  
  const seqSum = sequential.reduce((a, s) => a + s.duration, 0);
  const parMax = parallel.length ? Math.max(...parallel.map(s => s.duration)) : 0;
  
  return seqSum + parMax;
}

// ============================================================
// РЕНДЕР: ГЛАВНЫЙ ВЫВОД (Masthead)
// ============================================================
function renderMasthead() {
  const percentages = [];
  
  for (const key in DIRECTIONS) {
    const d = DIRECTIONS[key];
    const map = byUnifiedStage(d.steps);
    
    let totalEffort = 0;
    let buildEffort = 0;
    
    for (const [stageId, steps] of map) {
      totalEffort += stageDurationEffort(steps);
      if (stageId === "build") {
        buildEffort += stageDurationEffort(steps);
      }
    }
    
    if (totalEffort > 0) {
      percentages.push((buildEffort / totalEffort) * 100);
    }
  }

  const minPercent = Math.round(Math.min(...percentages));
  const maxPercent = Math.round(Math.max(...percentages));

  document.getElementById("mastheadSummary").innerHTML = `
    На разработку приходится в среднем <span>${minPercent}–${maxPercent}%</span> от объёма трудозатрат. Остальное — согласования, закупки, документы, тестирование и ожидание смежных команд.
  `;
}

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
  
  let totalOverview = 0;
  let totalEffort = 0;
  let buildOverview = 0;
  let buildEffort = 0;

  for (const [stageId, steps] of map) {
    totalOverview += stageDuration(steps);
    totalEffort += stageDurationEffort(steps);

    if (stageId === "build") {
      buildOverview += stageDuration(steps);
      buildEffort += stageDurationEffort(steps);
    }
  }

  const devPercentOverview = totalOverview > 0 ? (buildOverview / totalOverview) * 100 : 0;
  const devPercentEffort = totalEffort > 0 ? (buildEffort / totalEffort) * 100 : 0;

  document.getElementById("summary").innerHTML = `
    <div class="summary-card">
      <div class="label">Суммарная длительность</div>
      <div class="value">${fmt(totalOverview)} <small>${d.unit}</small></div>
    </div>
    <div class="summary-card">
      <div class="label">Доля разработки (Крит. путь)</div>
      <div class="value">${devPercentOverview.toFixed(0)}% <small>(${fmt(buildOverview)} ${d.unit})</small></div>
    </div>
    <div class="summary-card">
      <div class="label">Доля разработки (Объем)</div>
      <div class="value">${devPercentEffort.toFixed(0)}% <small>(${fmt(buildEffort)} ${d.unit})</small></div>
    </div>
  `;
}

function renderGanttCharts() {
  const d = DIRECTIONS[state.currentDirection];
  const map = byUnifiedStage(d.steps);
  const stages = UNIFIED_STAGES.filter(s => map.get(s.id).length > 0);

  const overviewRows = stages.map(stage => {
    const steps = map.get(stage.id);
    return { id: stage.id, name: stage.name, steps, durBase: stageDuration(steps), hasParallel: steps.filter(isMandatory).some(s => s.parallel), hasOnlyOptional: !steps.some(isMandatory) };
  });

  const effortRows = stages.map(stage => {
    const steps = map.get(stage.id);
    return { id: stage.id, name: stage.name, steps, durBase: stageDurationEffort(steps) };
  });

  const buildChartHTML = (rows, totalBase, isEffort) => {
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
          <div class="gantt-chart-row-label"><span>${b.name}</span><small>${fmt(b.durBase)} ${d.unit}</small></div>
          <div class="gantt-chart-row-track">
            <div class="gantt-chart-bar ${isEffort ? 'effort' : (b.hasParallel ? 'parallel' : '')} ${b.hasOnlyOptional ? 'optional' : ''}" style="left:${b.leftPct}%; width:${Math.max(b.widthPct, 0.5)}%;">
              ${b.widthPct > 6 ? `<span class="gantt-chart-bar-label">${fmt(b.durBase)}</span>` : ""}
            </div>
          </div>
        </div>
      `).join("")}
      <div class="gantt-chart-total"><span>Итого по всем этапам</span><span class="gantt-chart-total-value">${fmt(totalBase)} ${d.unit}</span></div>
    `;
  };

  const sumOverview = overviewRows.reduce((a, r) => a + r.durBase, 0);
  const sumEffort = effortRows.reduce((a, r) => a + r.durBase, 0);

  document.getElementById("ganttChartOverview").innerHTML = buildChartHTML(overviewRows, sumOverview, false);
  document.getElementById("ganttChartEffort").innerHTML = buildChartHTML(effortRows, sumEffort, true);

  initCarousel();
}

function renderGantt() {
  const el = document.getElementById("ganttList");
  el.innerHTML = "";
  hideTooltip();

  const d = DIRECTIONS[state.currentDirection];
  const map = byUnifiedStage(d.steps);
  const stages = UNIFIED_STAGES.filter(s => map.get(s.id).length > 0);
  const maxScale = Math.max(...stages.map(s => stageDuration(map.get(s.id))), 0.1);

  for (const stage of stages) {
    const steps = map.get(stage.id);
    const durBase = stageDuration(steps);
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

// ============================================================
// РЕНДЕР: ЦЕЛЕВОЙ ПРОЦЕСС
// ============================================================
function renderTargetProcess() {
  const schemeContainer = document.getElementById("targetFlow");
  
  const html = TARGET_SCHEME["pbot"].map((node, index) => {
    const isLast = index === TARGET_SCHEME["pbot"].length - 1;
    const isExpanded = state.expandedScheme.has(index);
    
    const hiddenContent = `
      <div class="flow-node-content" style="display: ${isExpanded ? 'block' : 'none'};">
        <div class="flow-sub-steps">
          ${node.sub.map(s => `
            <div class="flow-sub-step">
              <div class="flow-sub-step-box" style="${s.dashed ? 'border-style: dashed; color: var(--gray);' : ''}">${s.name}</div>
              <span class="flow-sub-step-time">${s.time}</span>
            </div>
          `).join('')}
        </div>
        <div class="flow-node-desc" style="margin-top: 16px; font-size: 0.75rem; color: var(--gray); line-height: 1.4; border-top: 1px dashed var(--line); padding-top: 12px;">
          <p style="margin-bottom: 6px;"><strong>Цель:</strong> ${node.goal}</p>
          <p><strong>Ускорение:</strong> ${node.speedup}</p>
        </div>
      </div>
    `;

    return `
      <div class="flow-node">
        <div class="flow-node-header ${node.isAccent ? 'is-accent' : ''}" style="cursor: pointer; display: flex; justify-content: space-between; align-items: center;" data-idx="${index}">
          <div style="text-align: left;">
            <h4>${node.title}</h4>
            <span>${node.time}</span>
          </div>
          <div style="font-size: 1.2rem; font-weight: 900;">${isExpanded ? '−' : '+'}</div>
        </div>
        ${hiddenContent}
      </div>
      ${!isLast ? '<div class="flow-arrow">→</div>' : ''}
    `;
  }).join('');
  
  schemeContainer.innerHTML = `<div class="flow-container" style="align-items: stretch;">${html}</div>`;

  schemeContainer.querySelectorAll('.flow-node-header').forEach(header => {
    header.addEventListener('click', () => {
      const idx = parseInt(header.dataset.idx, 10);
      if (state.expandedScheme.has(idx)) state.expandedScheme.delete(idx);
      else state.expandedScheme.add(idx);
      renderTargetProcess();
    });
  });

  const impList = document.getElementById("improvementsList");
  impList.innerHTML = TARGET_IMPROVEMENTS.map(imp => `
    <li style="display: grid; grid-template-columns: 300px 1fr; gap: 24px; border-bottom: 1px solid var(--line); padding-bottom: 16px;">
      <div style="font-weight: 700;">${imp.title}</div>
      <div style="color: var(--gray); font-size: 0.95rem;">${imp.text}</div>
    </li>
  `).join('');

  // 3. ДЕТАЛИЗИРОВАННЫЙ ГАНТ (как в new.html)
  const ganttContainer = document.getElementById("targetGanttChart");
  
  // Данные целевого процесса с учетом последовательности (seq)
  const targetRows = [
    { group: "Подготовительный", items: [
      { name: "Индикативная оценка", val: 0.5, seq: 1, isDev: false },
      { name: "Заключение договора", val: 0, seq: 2, isDev: false }
    ]},
    { group: "Проработка", items: [
      { name: "Бизнес-требования", val: 3, seq: 3, isDev: false },
      { name: "Макеты (UI/UX)", val: 1, seq: 3, isDev: true },
      { name: "Лист ИКИА, требования ИБ", val: 1, seq: 5, isDev: false },
      { name: "Проработка с архитектурой и СЛ", val: 1, seq: 5, isDev: false },
      { name: "Карточка прототипа", val: 1, seq: 5, isDev: false }
    ]},
    { group: "Реализация", items: [
      { name: "Разработка", val: 10, seq: 6, isDev: true },
      { name: "Тестирование", val: 10, seq: 6, isDev: false }
    ]},
    { group: "Подготовка и согласование артефактов", items: [
      { name: "ПР по ИБ", val: 15, seq: 6, isDev: false },
      { name: "ПР по интеграции", val: 15, seq: 6, isDev: false },
      { name: "Эксплуатационная документация", val: 1, seq: 6, isDev: false }
    ]},
    { group: "Завершение", items: [
      { name: "Проведение ПСИ", val: 0.5, seq: 7, isDev: false },
      { name: "Оценка результатов, согласование карточки", val: 0.5, seq: 8, isDev: false }
    ]}
  ];

  // Вычисляем начала и концы шагов с учетом параллельности (одинаковый seq)
  const seqs = [...new Set(targetRows.flatMap(g => g.items.map(i => i.seq)))].sort((a,b) => a-b);
  const seqStart = {};
  const seqLen = {};
  let time = 0;
  
  seqs.forEach(q => {
    const itemsInSeq = targetRows.flatMap(g => g.items).filter(i => i.seq === q);
    seqLen[q] = Math.max(...itemsInSeq.map(i => i.val));
    seqStart[q] = time;
    time += seqLen[q];
  });

  // Пересчитываем финальную длительность с учетом всех последовательностей
  const totalTarget = time;

  let chartHTML = `
    <div style="display: flex; margin-bottom: 16px; border-bottom: 1px solid #111; padding-bottom: 8px;">
      <div style="width: 250px; flex-shrink: 0; font-weight: 700; font-size: 0.8rem;">ЭТАП</div>
      <div style="flex: 1; display: flex; justify-content: space-between; font-size: 0.7rem; color: #666;">
        ${Array.from({ length: 11 }, (_, i) => `<span>${(i * totalTarget / 10).toFixed(1)}</span>`).join('')}
      </div>
    </div>
  `;

  targetRows.forEach(g => {
    chartHTML += `
      <div style="margin-bottom: 24px;">
        <div style="font-weight: 700; font-size: 0.9rem; margin-bottom: 12px;">${g.group}</div>
    `;
    
    g.items.forEach(item => {
      const start = seqStart[item.seq];
      const leftPct = (start / totalTarget) * 100;
      const widthPct = (item.val / totalTarget) * 100;
      
      chartHTML += `
        <div style="display: flex; align-items: center; margin-bottom: 8px; height: 24px;">
          <div style="width: 250px; flex-shrink: 0; font-size: 0.85rem; padding-right: 16px;">${item.name}</div>
          <div style="flex: 1; position: relative; height: 100%; background: #f0f0f0; border: 1px solid #ccc;">
            <div style="position: absolute; left: ${leftPct}%; width: ${Math.max(widthPct, 0.5)}%; height: 100%; background: ${item.isDev ? 'var(--accent)' : '#111'};"></div>
            <div style="position: absolute; left: ${leftPct + widthPct}%; margin-left: 8px; top: 50%; transform: translateY(-50%); font-size: 0.75rem; font-weight: 700; color: #666;">${item.val}</div>
          </div>
        </div>
      `;
    });
    chartHTML += `</div>`;
  });

  // Итоговая строка
  chartHTML += `
    <div style="display: flex; justify-content: space-between; padding-top: 16px; border-top: 2px solid #111; margin-top: 16px; font-weight: 700;">
      <span>ИТОГО ПО ВСЕМ ЭТАПАМ</span>
      <span style="color: var(--accent); font-size: 1.2rem;">${totalTarget.toFixed(1)} р.д.</span>
    </div>
  `;

  ganttContainer.innerHTML = chartHTML;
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
  renderMasthead();
  renderDirectionSwitch();
  renderHero();
  renderSummary();
  renderGanttCharts();
  renderGantt();
  renderTargetProcess();
}

function init() {
  renderAll();

  document.querySelectorAll(".global-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".global-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".view-section").forEach(v => v.classList.remove("active"));
      
      tab.classList.add("active");
      const targetId = "view" + tab.dataset.view.charAt(0).toUpperCase() + tab.dataset.view.slice(1);
      document.getElementById(targetId).classList.add("active");
    });
  });

  document.getElementById("directionSwitch").addEventListener("click", (e) => {
    const btn = e.target.closest(".direction-switch__btn");
    if (btn) {
      state.currentDirection = btn.dataset.dir;
      state.collapsed.clear();
      renderDirectionSwitch();
      renderHero();
      renderSummary();
      renderGanttCharts();
      renderGantt();
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
