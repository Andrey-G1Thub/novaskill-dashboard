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

  const workloadWidth = Math.min(calculation.workloadPercent, 100)

  return (
    <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">
          Модель собственного отдела
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Расчёт мощности смены и необходимой штатной численности
        </p>
      </div>

      {/* Интерактивная модель смены */}
      <div className="rounded-lg bg-slate-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="managers-range"
            className="text-sm font-semibold text-slate-700"
          >
            Менеджеров одновременно в смене
          </label>

          <span className="text-2xl font-bold tabular-nums text-slate-900">
            {managers}
          </span>
        </div>

        <input
          id="managers-range"
          type="range"
          min="1"
          max="15"
          step="1"
          value={managers}
          onChange={(event) => setManagers(Number(event.target.value))}
          className="mt-4 w-full cursor-pointer accent-blue-600"
        />

        <div className="flex justify-between text-xs text-slate-400">
          <span>1 менеджер</span>
          <span>15 менеджеров</span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <p className="text-xs leading-5 text-slate-500">Доступно часов</p>
            <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
              {calculation.availableHours}
            </p>
          </div>

          <div>
            <p className="text-xs leading-5 text-slate-500">Требуется часов</p>
            <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
              {calculation.requiredHours}
            </p>
          </div>

          <div>
            <p className="text-xs leading-5 text-slate-500">Загрузка смены</p>
            <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
              {calculation.workloadPercent.toFixed(1)}%
            </p>
          </div>

          <div>
            <p className="text-xs leading-5 text-slate-500">Состояние</p>
            <span
              className={`mt-1 inline-block rounded-md px-2.5 py-1 text-sm font-semibold ${statusColors[calculation.status]}`}
            >
              {statusLabels[calculation.status]}
            </span>
          </div>
        </div>

        {/* Индикатор загрузки */}
        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs text-slate-500">
            <span>Использование доступной мощности</span>
            <span className="tabular-nums">
              {calculation.workloadPercent.toFixed(1)}%
            </span>
          </div>

          <div
            className="h-2.5 overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-label="Загрузка смены"
            aria-valuenow={calculation.workloadPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className={`h-full rounded-full transition-all ${
                calculation.status === 'deficit'
                  ? 'bg-red-500'
                  : calculation.status === 'balanced'
                    ? 'bg-blue-500'
                    : 'bg-green-500'
              }`}
              style={{ width: `${workloadWidth}%` }}
            />
          </div>
        </div>

        <div className="mt-4 rounded-lg bg-white p-3">
          {calculation.status === 'deficit' && (
            <p className="text-sm leading-5 text-red-700">
              Не хватает {calculation.deficitHours} полезных часов в день.
            </p>
          )}

          {calculation.status === 'balanced' && (
            <p className="text-sm leading-5 text-blue-700">
              Доступная мощность соответствует расчётной потребности.
            </p>
          )}

          {calculation.status === 'reserve' && (
            <p className="text-sm leading-5 text-green-700">
              Резерв составляет {calculation.reserveHours} полезный час в день.
            </p>
          )}
        </div>
      </div>

      {/* Штатная численность */}
      <div className="mt-6">
        <h3 className="mb-1 text-sm font-semibold text-slate-800">
          Необходимая численность команды
        </h3>
        <p className="mb-4 text-xs leading-5 text-slate-500">
          Расчёт для покрытия потребности 48 полезных часов ежедневно, 7 дней в
          неделю
        </p>

        <div className="space-y-3">
          <div className="rounded-lg border border-slate-200 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-slate-900">График 6/1</p>
              <span className="text-xs text-slate-500">6 рабочих дней</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500">Базовый штат</p>
                <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
                  {scheduleSixOne.baseStaff}
                </p>
                <p className="text-xs text-slate-400">человек</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">С резервом 20%</p>
                <p className="mt-1 text-2xl font-bold tabular-nums text-blue-700">
                  {scheduleSixOne.staffWithReserve}
                </p>
                <p className="text-xs text-slate-400">человек</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-slate-900">График 5/2</p>
              <span className="text-xs text-slate-500">5 рабочих дней</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500">Базовый штат</p>
                <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
                  {scheduleFiveTwo.baseStaff}
                </p>
                <p className="text-xs text-slate-400">человек</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">С резервом 20%</p>
                <p className="mt-1 text-2xl font-bold tabular-nums text-blue-700">
                  {scheduleFiveTwo.staffWithReserve}
                </p>
                <p className="text-xs text-slate-400">человек</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Методика */}
      <div className="mt-5 rounded-lg bg-blue-50 p-4">
        <p className="text-sm font-semibold text-blue-900">Основа расчёта</p>
        <p className="mt-2 text-sm leading-6 text-blue-800">
          Один менеджер обеспечивает{' '}
          {staffingAssumptions.usefulHoursPerManagerPerShift} полезных часов за
          смену. Для покрытия ежедневной потребности в 48 часах требуется
          минимум 7 менеджеров одновременно в смене.
        </p>
        <p className="mt-2 text-xs leading-5 text-blue-700">
          Резерв 20% — условное допущение для сценарной оценки, а не
          подтверждённая потребность.
        </p>
      </div>
    </section>
  )
}

export default StaffingSection
