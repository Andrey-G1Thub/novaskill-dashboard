import { useState } from 'react'
import {
  Cell,
  Funnel,
  FunnelChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

import {
  contactMetrics,
  responseMetrics,
  salesFunnel,
} from '../../data/dashboardData'

type LeadType = 'warm' | 'hot'

const stageColors = ['#93c5fd', '#3b82f6', '#1d4ed8']

const medianHours = Math.floor(responseMetrics.medianFirstTouchMinutes / 60)
const medianMinutes = responseMetrics.medianFirstTouchMinutes % 60

const responseKpis = [
  {
    label: 'Медиана первого касания',
    value: `${medianHours} ч ${medianMinutes} мин`,
  },
  {
    label: 'Ответ за 15 минут',
    value: `${responseMetrics.responseWithin15MinutesPercent}%`,
  },
  {
    label: 'Ответ за 3 рабочих часа',
    value: `${responseMetrics.responseWithinThreeWorkingHoursPercent}%`,
  },
  {
    label: 'Первое сообщение — автоматизация',
    value: `${responseMetrics.automationOnlyFirstMessagePercent}%`,
  },
]

function LeadProcessingSection() {
  const [selectedType, setSelectedType] = useState<LeadType>('warm')

  const funnelData = salesFunnel[selectedType]
  const fullPayment = funnelData[2].value

  return (
    <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">
          Обработка обращений и результат продаж
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Показатели обработки лидов и результаты по их типам
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Скорость обработки */}
        <div className="min-w-0">
          <h3 className="mb-4 text-sm font-semibold text-slate-800">
            Обработка обращений
          </h3>

          <div className="grid grid-cols-2 gap-x-4 gap-y-5">
            {responseKpis.map((metric) => (
              <div key={metric.label}>
                <p className="text-xs leading-5 text-slate-500">
                  {metric.label}
                </p>
                <p className="mt-1 text-xl font-bold tracking-tight tabular-nums text-slate-900">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-lg bg-slate-50 p-3">
            <p className="text-sm font-semibold text-slate-800">
              Вечерние обращения
            </p>
            <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
              {contactMetrics.eveningSharePercent}%
            </p>
            <p className="text-xs text-slate-500">
              Поступают с {contactMetrics.eveningStart} до{' '}
              {contactMetrics.eveningEnd}
            </p>
          </div>

          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3">
            <p className="text-sm font-semibold text-amber-900">
              Что стоит проверить
            </p>
            <p className="mt-2 text-xs leading-5 text-amber-800">
              В 65% случаев первое сообщение отправляет только автоматизация.
              Стоит проверить фактическое время подключения менеджера после
              автоматического сообщения.
            </p>
            <p className="mt-2 text-xs leading-5 text-amber-800">
              Доля вечерних обращений сама по себе не доказывает недостаточность
              покрытия. Для оценки нужно сопоставить время поступления заявок с
              расписанием смен и фактическим временем первого касания.
            </p>
          </div>
        </div>

        {/* Воронка продаж */}
        <div className="min-w-0 border-t border-slate-200 pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-800">
                Воронка продаж
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                На 100 исходных лидов
              </p>
            </div>

            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedType('warm')}
                aria-pressed={selectedType === 'warm'}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedType === 'warm'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Тёплые
              </button>

              <button
                type="button"
                onClick={() => setSelectedType('hot')}
                aria-pressed={selectedType === 'hot'}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedType === 'hot'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Горячие
              </button>
            </div>
          </div>

          <div className="mx-auto h-64 w-full max-w-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <Tooltip
                  formatter={(value) => [`${value} из 100 лидов`, 'Количество']}
                />

                <Funnel
                  dataKey="value"
                  data={funnelData}
                  nameKey="stage"
                  isAnimationActive
                >
                  {funnelData.map((item, index) => (
                    <Cell key={item.stage} fill={stageColors[index]} />
                  ))}

                  <LabelList
                    dataKey="value"
                    position="center"
                    fill="#ffffff"
                    stroke="none"
                    fontSize={14}
                    fontWeight={600}
                  />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 rounded-lg bg-blue-50 p-4">
            <p className="text-sm text-blue-800">Полная оплата за 14 дней</p>
            <p className="mt-1 text-3xl font-bold tabular-nums text-blue-900">
              {fullPayment}%
            </p>
            <p className="mt-1 text-xs text-blue-700">
              {selectedType === 'warm' ? 'Тёплые' : 'Горячие'} лиды · от
              первоначальных 100 лидов
            </p>
          </div>

          <p className="mt-3 text-xs leading-5 text-slate-500">
            Значения на графике — накопительные показатели относительно 100
            исходных лидов, а не конверсии между соседними этапами.
          </p>
        </div>
      </div>
    </section>
  )
}

export default LeadProcessingSection
