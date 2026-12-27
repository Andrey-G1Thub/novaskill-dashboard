import { useState } from 'react'
import {
  Cell,
  Funnel,
  FunnelChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

import { salesFunnel } from '../../data/dashboardData'

type LeadType = 'warm' | 'hot'

const stageColors = ['#93c5fd', '#3b82f6', '#1d4ed8']

function SalesFunnelSection() {
  const [selectedType, setSelectedType] = useState<LeadType>('warm')

  const funnelData = salesFunnel[selectedType]
  const fullPayment = funnelData[2].value

  return (
    <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Воронка продаж</h2>
          <p className="mt-1 text-sm text-slate-500">
            Показатели на 100 исходных лидов
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSelectedType('warm')}
            aria-pressed={selectedType === 'warm'}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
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
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              selectedType === 'hot'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Горячие
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:items-center">
        <div className="h-64 w-full">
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

        <div className="space-y-3">
          {funnelData.map((item, index) => (
            <div
              key={item.stage}
              className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-3 w-3 shrink-0 rounded-sm"
                  style={{ backgroundColor: stageColors[index] }}
                />

                <span className="text-sm text-slate-600">{item.stage}</span>
              </div>

              <span className="shrink-0 font-semibold tabular-nums">
                {item.value} из 100
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-lg bg-blue-50 p-4">
        <p className="text-sm text-blue-800">Полная оплата за 14 дней</p>

        <p className="mt-1 text-2xl font-bold text-blue-900">{fullPayment}%</p>

        <p className="mt-1 text-xs text-blue-700">
          {selectedType === 'warm' ? 'Тёплые' : 'Горячие'} лиды · от
          первоначальных 100 лидов
        </p>
      </div>
    </section>
  )
}

export default SalesFunnelSection
