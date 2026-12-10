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
      { name: "Разработка ПР по ИБ", stage: "docs", duration: 6.0, optDuration: 2.0, importance: "Обязательный", parallel: true, speedup: "Библиотека согласованных компонентов ИБ." },
      { name: "Разработка ПР по интеграции", stage: "docs", duration: 6.0, optDuration: 6.0, importance: "Опциональный", parallel: true, speedup: "Скилл для подготовки ПРИ." },
      { name: "Спецификация на разработку", stage:
