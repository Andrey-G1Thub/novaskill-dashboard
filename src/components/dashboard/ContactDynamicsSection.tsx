import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  // Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { leadsByMonth, launchMetrics } from '../../data/dashboardData'

type Month = (typeof leadsByMonth)[number]['month']

function ContactDynamicsSection() {
  const [selectedMonth, setSelectedMonth] = useState<Month>('Август')

  const selectedData =
    leadsByMonth.find((item) => item.month === selectedMonth) ?? leadsByMonth[2]

  const chartData = [
    { type: 'Тёплые лиды', value: selectedData.warm },
    { type: 'Горячие лиды', value: selectedData.hot },
  ]

  return (
    <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Динамика входящих контактов</h2>
          <p className="mt-1 text-sm text-slate-500">
            Среднее количество контактов в день
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {leadsByMonth.map((item) => (
            <button
              key={item.month}
              type="button"
              onClick={() => setSelectedMonth(item.month)}
              aria-pressed={selectedMonth === item.month}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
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

      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-orange-50 p-4">
          <p className="text-sm text-orange-700">Тёплые лиды</p>
          <p className="mt-1 text-2xl font-bold text-orange-900">
            {selectedData.warm}
          </p>
          <p className="text-xs text-orange-700">Контактов в день</p>
        </div>

        <div className="rounded-lg bg-blue-50 p-4">
          <p className="text-sm text-blue-700">Горячие лиды</p>
          <p className="mt-1 text-2xl font-bold text-blue-900">
            {selectedData.hot}
          </p>
          <p className="text-xs text-blue-700">Контактов в день</p>
        </div>
      </div>

      <div className="h-72 w-full">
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

      <div className="mt-6 border-t border-slate-100 pt-5">
        <h3 className="mb-3 text-sm font-semibold text-slate-700">
          Пиковая нагрузка во время запуска
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">Среднее за день</p>
            <p className="mt-1 text-xl font-bold">
              {launchMetrics.averageDailyContacts}
            </p>
            <p className="text-xs text-slate-400">Контактов</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Максимум за день</p>
            <p className="mt-1 text-xl font-bold">
              {launchMetrics.maximumDailyContacts}
            </p>
            <p className="text-xs text-slate-400">Контактов</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Пик горячих лидов</p>
            <p className="mt-1 text-xl font-bold">
              {launchMetrics.peakHotLeads}
            </p>
            <p className="text-xs text-slate-400">
              В день · около {launchMetrics.durationDays} дней
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactDynamicsSection
