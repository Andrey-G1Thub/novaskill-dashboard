import { useState } from 'react'

import { staffingAssumptions } from '../../data/dashboardData'
import { calculateShift, calculateStaffing } from '../../utils/staffing'

function StaffingSection() {
  const [managers, setManagers] = useState(7)

  const calculation = calculateShift(managers)
  const scheduleSixOne = calculateStaffing('6/1')
  const scheduleFiveTwo = calculateStaffing('5/2')

  const statusLabels = {
    deficit: 'Дефицит',
    balanced: 'Баланс',
    reserve: 'Резерв',
  }

  const statusColors = {
    deficit: 'bg-red-50 text-red-700',
    balanced: 'bg-blue-50 text-blue-700',
    reserve: 'bg-green-50 text-green-700',
  }

  return (
    <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">
          Расчёт численности собственного отдела
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Интерактивная оценка доступной мощности смены
        </p>
      </div>

      {/* Изменение количества менеджеров */}
      <div className="mb-6 rounded-lg bg-slate-50 p-4">
        <div className="mb-4 flex items-center justify-between gap-3">
          <label
            htmlFor="managers-range"
            className="text-sm font-medium text-slate-700"
          >
            Менеджеров в смене
          </label>

          <span className="text-2xl font-bold tabular-nums">{managers}</span>
        </div>

        <input
          id="managers-range"
          type="range"
          min="1"
          max="15"
          step="1"
          value={managers}
          onChange={(event) => setManagers(Number(event.target.value))}
          className="w-full cursor-pointer accent-blue-600"
        />

        <div className="mt-2 flex justify-between text-xs text-slate-400">
          <span>1 менеджер</span>
          <span>15 менеджеров</span>
        </div>
      </div>

      {/* Расчёт смены */}
      <div className="mb-6">
        <h3 className="mb-3 text-sm font-semibold text-slate-700">
          Результат расчёта смены
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-500">Доступные полезные часы</p>
            <p className="mt-2 text-2xl font-bold tabular-nums">
              {calculation.availableHours}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-500">Требуется часов</p>
            <p className="mt-2 text-2xl font-bold tabular-nums">
              {calculation.requiredHours}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-500">Загрузка смены</p>
            <p className="mt-2 text-2xl font-bold tabular-nums">
              {calculation.workloadPercent.toFixed(1)}%
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-500">Состояние смены</p>
            <span
              className={`mt-2 inline-block rounded-md px-3 py-1 text-sm font-semibold ${statusColors[calculation.status]}`}
            >
              {statusLabels[calculation.status]}
            </span>
          </div>
        </div>

        <div className="mt-3 rounded-lg bg-slate-50 p-4">
          {calculation.status === 'deficit' && (
            <p className="text-sm text-red-700">
              Дефицит: не хватает {calculation.deficitHours} полезных часов в
              день.
            </p>
          )}

          {calculation.status === 'balanced' && (
            <p className="text-sm text-blue-700">
              Доступная мощность соответствует необходимой нагрузке.
            </p>
          )}

          {calculation.status === 'reserve' && (
            <p className="text-sm text-green-700">
              Резерв: {calculation.reserveHours} полезный час в день.
            </p>
          )}
        </div>
      </div>

      {/* Штатная численность */}
      <div className="border-t border-slate-200 pt-5">
        <h3 className="mb-3 text-sm font-semibold text-slate-700">
          Расчёт штатной численности
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-3 pr-4 font-medium">График</th>
                <th className="px-3 py-3 font-medium">Без резерва</th>
                <th className="px-3 py-3 font-medium">С резервом 20%</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">6/1</td>
                <td className="px-3 py-3 tabular-nums">
                  {scheduleSixOne.baseStaff}
                </td>
                <td className="px-3 py-3 font-semibold tabular-nums">
                  {scheduleSixOne.staffWithReserve}
                </td>
              </tr>

              <tr>
                <td className="py-3 pr-4 font-medium">5/2</td>
                <td className="px-3 py-3 tabular-nums">
                  {scheduleFiveTwo.baseStaff}
                </td>
                <td className="px-3 py-3 font-semibold tabular-nums">
                  {scheduleFiveTwo.staffWithReserve}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-4 rounded-lg bg-blue-50 p-4">
          <p className="text-sm font-semibold text-blue-900">
            Минимальная потребность — 7 менеджеров одновременно в смене
          </p>
          <p className="mt-1 text-xs leading-5 text-blue-700">
            Один менеджер обеспечивает{' '}
            {staffingAssumptions.usefulHoursPerManagerPerShift} полезных часов
            за смену. Расчётный резерв 20% — условное допущение.
          </p>
        </div>
      </div>
    </section>
  )
}

export default StaffingSection
