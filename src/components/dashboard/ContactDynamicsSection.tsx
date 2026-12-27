import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import {
  leadsByMonth,
  launchMetrics,
  outsourcingMetrics,
} from '../../data/dashboardData'

type Month = (typeof leadsByMonth)[number]['month']

const outsourcingKpis = [
  {
    label: 'Менеджеров в штате',
    value: outsourcingMetrics.totalManagers.toString(),
  },
  {
    label: 'В среднем в смене',
    value: outsourcingMetrics.averageManagersPerShift.toString(),
  },
  {
    label: 'Звонков на менеджера',
    value: outsourcingMetrics.callsPerManagerPerDay.toString(),
    unit: 'в день',
  },
  {
    label: 'Сообщений на менеджера',
    value: outsourcingMetrics.messagesPerManagerPerDay.toString(),
    unit: 'в день',
  },
  {
    label: 'Телефонная активность',
    value: `${outsourcingMetrics.phoneActivityMinutesPerDay}`,
    unit: 'минут в день',
  },
  {
    label: 'Зафиксированная активность',
    value: outsourcingMetrics.recordedActivityHoursPerDay
      .toFixed(1)
      .replace('.', ','),
    unit: 'часа на менеджера',
  },
]

function ContactDynamicsSection() {
  const [selectedMonth, setSelectedMonth] = useState<Month>('Август')

  const selectedData =
    leadsByMonth.find((item) => item.month === selectedMonth) ?? leadsByMonth[2]

  const chartData = [
    { type: 'Тёплые', value: selectedData.warm },
    { type: 'Горячие', value: selectedData.hot },
  ]

  return (
    <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">
          Поток обращений и текущая модель аутсорсинга
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Среднедневной объём обращений и параметры действующей команды
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Динамика контактов */}
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-800">
              Динамика контактов
            </h3>

            <div className="flex gap-1.5">
              {leadsByMonth.map((item) => (
                <button
                  key={item.month}
                  type="button"
                  onClick={() => setSelectedMonth(item.month)}
                  aria-pressed={selectedMonth === item.month}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    selectedMonth === item.month
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {item.month}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-3 flex gap-5">
            <div>
              <p className="text-xs text-slate-500">Тёплые</p>
              <p className="text-xl font-bold text-orange-700">
                {selectedData.warm}
                <span className="ml-1 text-xs font-normal text-slate-500">
                  в день
                </span>
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Горячие</p>
              <p className="text-xl font-bold text-blue-700">
                {selectedData.hot}
                <span className="ml-1 text-xs font-normal text-slate-500">
                  в день
                </span>
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="type" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value) => [`${value} контактов`, 'Количество']}
                />
                <Bar
                  dataKey="value"
                  name="Контакты в день"
                  fill="#3b82f6"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Профиль аутсорсинговой команды */}
        <div className="border-t border-slate-200 pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <h3 className="mb-4 text-sm font-semibold text-slate-800">
            Профиль аутсорсинговой команды
          </h3>

          <div className="grid grid-cols-2 gap-x-4 gap-y-5">
            {outsourcingKpis.map((kpi) => (
              <div key={kpi.label}>
                <p className="text-xs leading-5 text-slate-500">{kpi.label}</p>
                <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
                  {kpi.value}
                </p>
                {kpi.unit && (
                  <p className="text-xs text-slate-400">{kpi.unit}</p>
                )}
              </div>
            ))}
          </div>

          <p className="mt-5 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-500">
            Телефонная активность, включая гудки и ожидание, и зафиксированная
            активность — независимые показатели. Они не складываются между
            собой.
          </p>
        </div>
      </div>

      {/* Пиковая нагрузка */}
      <div className="mt-6 border-t border-slate-200 pt-5">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-slate-800">
            Пиковая нагрузка во время запуска
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Отдельный сценарий повышенного потока, не среднедневные показатели
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <p className="text-xs leading-5 text-slate-500">Среднее за день</p>
            <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
              {launchMetrics.averageDailyContacts}
            </p>
            <p className="text-xs text-slate-400">контактов</p>
          </div>

          <div>
            <p className="text-xs leading-5 text-slate-500">Максимум за день</p>
            <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
              {launchMetrics.maximumDailyContacts}
            </p>
            <p className="text-xs text-slate-400">контактов</p>
          </div>

          <div>
            <p className="text-xs leading-5 text-slate-500">Пик горячих</p>
            <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
              {launchMetrics.peakHotLeads}
            </p>
            <p className="text-xs text-slate-400">
              в день · около {launchMetrics.durationDays} дней
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactDynamicsSection
