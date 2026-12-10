// ============================================================
// SWISS STYLE · 3 DIRECTIONS · UNIFIED STAGES
// ============================================================

const UNIFIED_STAGES = [
  { id: "prep",     name: "Подготовительный",      targetDays: 0.5 },
  { id: "research", name: "Проработка",            targetDays: 4   },
  { id: "build",    name: "Реализация",            targetDays: 10  },
  { id: "docs",     name: "Подготовка артефактов", targetDays: 15  },
  { id: "finish",   name: "Завершение",            targetDays: 1   },
];

const DIRECTIONS = {
  // ============================================================
  // 1. МОБИЛЬНЫЕ СЕРВИСЫ ПБиОТ — лист «Общая схема (ЗНИ ПБиОТ)»
  // ============================================================
  pbot: {
    id: "pbot",
    title: "Мобильные сервисы ПБиОТ",
    source: "Ускорение разработки → Общая схема (ЗНИ ПБиОТ)",
    unit: "нед.",
    steps: [
      // --- Подготовительный ---
      { name: "Построить/Скорректировать Vision продукта", stage: "prep",
        duration: 3.0, optDuration: 0.0, importance: "Опциональный", parallel: true,
        speedup: "Можно не делать в случае маленьких/понятных разработок." },
      { name: "Сформировать драфт бэклога и дорожной карты. Оценка", stage: "prep",
        duration: 1.0, optDuration: 0.1, importance: "Опциональный", parallel: false,
        speedup: "Автоматизировать построение дорожной карты. Шаблон с типовыми шагами и артефактами." },
      { name: "Выделение ресурсов", stage: "prep",
        duration: 4.0, optDuration: 1.0, importance: "Обязательный", parallel: false,
        speedup: "Шаблон дорожной карты с типовыми шагами и артефактами." },
      // --- Проработка ---
      { name: "Сформировать бизнес требования", stage: "research",
        duration: 3.0, optDuration: 1.5, importance: "Обязательный", parallel: false,
        speedup: "Внутренний шаблон БТ. Проработка по ПБиОТ — 2 встречи (~1,5 нед). БТ на основании готовых прототипов." },
      { name: "Согласовать инициативу с архитектурой", stage: "research",
        duration: 5.0, optDuration: 1.0, importance: "Обязательный", parallel: true,
        speedup: "Деревья принятия решений по типовым запросам. Чеклист для арх. оценки." },
      { name: "Определить критичность данных. Согласовать лист ИКИА", stage: "research",
        duration: 3.0, optDuration: 0.5, importance: "Обязательный", parallel: true,
        speedup: "Деревья принятия решений совместно с ИБ — класс критичности формируется автоматически." },
      { name: "Получить требования со стороны ИБ", stage: "research",
        duration: 2.0, optDuration: 1.0, importance: "Обязательный", parallel: true,
        speedup: "Типовой опросный лист ИКИА и шаблон запроса в Отдел ИБ." },
      { name: "Проработка выделения инфраструктуры", stage: "research",
        duration: 12.0, optDuration: 10.0, importance: "Опциональный", parallel: false,
        speedup: "Подготовка дев-среды и автоматизация пайплайнов." },
      // --- Реализация ---
      { name: "Создать ЗНИ на команду СЛ исполнителя", stage: "build",
        duration: 1.0, optDuration: 1.0, importance: "Обязательный", parallel: true,
        speedup: "Стандартизировать список артефактов и формат ЗНИ." },
      { name: "Разработка макетов, UI/UX тестирование, согласование", stage: "build",
        duration: 2.5, optDuration: 1.0, importance: "Опциональный", parallel: false,
        speedup: "Автоматически формировать дизайн и кликабельный прототип от БТ." },
      { name: "Разработка/настройка функционала, доработка интеграций", stage: "build",
        duration: 8.0, optDuration: 4.0, importance: "Обязательный", parallel: false,
        speedup: "Генерировать фронт и бэк на основании макетов и БТ." },
      { name: "Внутреннее тестирование", stage: "build",
        duration: 2.0, optDuration: 2.0, importance: "Обязательный", parallel: false,
        speedup: "AI QA Tower: агенты и инструкции по запуску QA-пайплайнов." },
      // --- Подготовка артефактов ---
      { name: "Разработка ПР по ИБ", stage: "docs",
        duration: 6.0, optDuration: 2.0, importance: "Обязательный", parallel: true,
        speedup: "Библиотека согласованных типовых компонентов ИБ + лояльный путь согласования." },
      { name: "Разработка ПР по интеграции", stage: "docs",
        duration: 6.0, optDuration: 6.0, importance: "Опциональный", parallel: true,
        speedup: "Скилл для подготовки ПРИ, транскрибация встреч, диаграммы из EATool." },
      { name: "Спецификация на разработку", stage: "docs",
        duration: 1.0, optDuration: 1.0, importance: "Обязательный", parallel: true,
        speedup: "Генерировать на основании проекта (сорскрафт)." },
      { name: "Разработка/обновление эксплуатационной документации", stage: "docs",
        duration: 3.0, optDuration: 1.0, importance: "Обязательный", parallel: true,
        speedup: "Типовой документ, генерировать на основании проекта." },
      // --- Завершение ---
      { name: "Внутреннее тестирование (финальное)", stage: "finish",
        duration: 2.0, optDuration: 2.0, importance: "Обязательный", parallel: false,
        speedup: "Единый шаблон паспорта проекта для AI-агентов." },
      { name: "П
