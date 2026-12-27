import {
  contactMetrics,
  leadsByMonth,
  responseMetrics,
} from '../../data/dashboardData'

const augustMetrics = leadsByMonth[2]

const medianHours = Math.floor(responseMetrics.medianFirstTouchMinutes / 60)

const medianMinutes = responseMetrics.medianFirstTouchMinutes % 60

const kpis = [
  {
    label: 'Тёплые лиды в день',
    value: augustMetrics.warm.toString(),
    description: 'Август 2026',
  },
  {
    label: 'Горячие лиды в день',
    value: augustMetrics.hot.toString(),
    description: 'Август 2026',
  },
  {
    label: 'Медиана первого касания',
    value: `${medianHours} ч ${medianMinutes} мин`,
    description: 'Время до первого касания',
  },
  {
    label: 'Ответ в первые 15 минут',
    value: `${responseMetrics.responseWithin15MinutesPercent}%`,
    description: 'От всех обращений',
  },
  {
    label: 'Вечерние контакты',
    value: `${contactMetrics.eveningSharePercent}%`,
    description: `${contactMetrics.eveningStart}–${contactMetrics.eveningEnd}`,
  },
]

function ManagementKpiSection() {
  return (
    <>
      <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="mb-2 text-sm font-semibold text-slate-500">
          Управленческое наблюдение
        </p>

        <p className="text-sm leading-6 text-slate-700">
          Текущий процесс обработки обращений требует дополнительной оценки: в
          большинстве случаев первое сообщение отправляет автоматизация, поэтому
          важно проверить, насколько своевременно после этого подключается
          менеджер. Отдельного внимания заслуживает организация работы в
          вечерний период. Перед переходом на собственную модель необходимо
          оценить качество сопровождения лидов и распределение нагрузки между
          менеджерами.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-lg font-semibold">Ключевые показатели</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {kpis.map((kpi) => (
            <article
              key={kpi.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm leading-5 text-slate-500">{kpi.label}</p>

              <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                {kpi.value}
              </p>

              <p className="mt-2 text-xs text-slate-400">{kpi.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default ManagementKpiSection
