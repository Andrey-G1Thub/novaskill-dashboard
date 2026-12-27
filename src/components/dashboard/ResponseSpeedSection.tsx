import { contactMetrics, responseMetrics } from '../../data/dashboardData'

const medianHours = Math.floor(responseMetrics.medianFirstTouchMinutes / 60)

const medianMinutes = responseMetrics.medianFirstTouchMinutes % 60

const metrics = [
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
    label: 'Ответ за 3 рабочих часа',
    value: `${responseMetrics.responseWithinThreeWorkingHoursPercent}%`,
    description: 'От всех обращений',
  },
  {
    label: 'Первое сообщение — автоматизация',
    value: `${responseMetrics.automationOnlyFirstMessagePercent}%`,
    description: 'Менеджер подключается позднее или не подключается',
  },
  {
    label: 'Вечерние обращения',
    value: `${contactMetrics.eveningSharePercent}%`,
    description: `${contactMetrics.eveningStart}–${contactMetrics.eveningEnd}`,
  },
]

function ResponseSpeedSection() {
  return (
    <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold">Скорость обработки обращений</h2>

        <p className="mt-1 text-sm text-slate-500">
          Показатели текущего процесса обработки лидов
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {metrics.map((metric) => (
          <article key={metric.label} className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm leading-5 text-slate-500">{metric.label}</p>

            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              {metric.value}
            </p>

            <p className="mt-2 text-xs leading-5 text-slate-400">
              {metric.description}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm font-semibold text-amber-900">
          Гипотеза для дополнительной проверки
        </p>

        <p className="mt-2 text-sm leading-6 text-amber-800">
          Значительная доля обращений поступает вечером. Это может влиять на
          время подключения менеджера, однако имеющихся данных недостаточно,
          чтобы утверждать о недостаточном вечернем покрытии.
        </p>

        <p className="mt-2 text-sm leading-6 text-amber-800">
          Для проверки необходимо сопоставить время поступления обращений с
          расписанием смен и фактическим временем первого касания.
        </p>
      </div>
    </section>
  )
}

export default ResponseSpeedSection
