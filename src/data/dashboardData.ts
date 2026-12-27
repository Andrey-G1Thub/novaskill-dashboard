// Период исходных данных
export const DATA_PERIOD = 'Июнь — август 2026'

// Среднее количество контактов в день
export const leadsByMonth = [
  {
    month: 'Июнь',
    warm: 92,
    hot: 9,
  },
  {
    month: 'Июль',
    warm: 127,
    hot: 14,
  },
  {
    month: 'Август',
    warm: 176,
    hot: 18,
  },
] as const

// Пиковая нагрузка во время активного запуска
export const launchMetrics = {
  averageDailyContacts: 420,
  maximumDailyContacts: 690,
  peakHotLeads: 86,
  durationDays: 2,
} as const

// Дополнительные показатели потока
export const contactMetrics = {
  augustWarmToHotRatio: 9.8,
  eveningSharePercent: 64,
  eveningStart: '18:30',
  eveningEnd: '22:30',
  workingDaysPerWeek: 7,
} as const

// Показатели действующего аутсорсингового отдела
export const outsourcingMetrics = {
  totalManagers: 12,
  averageManagersPerShift: 9.2,
  callsPerManagerPerDay: 96,
  messagesPerManagerPerDay: 118,
  phoneActivityMinutesPerDay: 128,
  recordedActivityHoursPerDay: 6.2,
} as const

// Скорость обработки обращений
export const responseMetrics = {
  medianFirstTouchMinutes: 520,
  responseWithin15MinutesPercent: 6,
  responseWithinThreeWorkingHoursPercent: 34,
  automationOnlyFirstMessagePercent: 65,
} as const

// Воронка продаж на 100 исходных лидов
// Значения накопительные, не конверсия между соседними этапами.
export const salesFunnel = {
  warm: [
    { stage: 'Начало диалога', value: 64 },
    { stage: 'Заказ / предоплата', value: 18 },
    { stage: 'Полная оплата за 14 дней', value: 7 },
  ],
  hot: [
    { stage: 'Начало диалога', value: 82 },
    { stage: 'Заказ / предоплата', value: 61 },
    { stage: 'Полная оплата за 14 дней', value: 43 },
  ],
} as const

// Исходные условия для расчёта собственного отдела
export const staffingAssumptions = {
  requiredUsefulHoursPerDay: 48,
  usefulHoursPerManagerPerShift: 7,
  workingDaysPerWeek: 7,
  reservePercent: 20,
} as const
