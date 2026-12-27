import { leadsByMonth, staffingAssumptions } from '../../data/dashboardData'

const augustMetrics = leadsByMonth[2]

const kpis = [
  {
    label: 'Тёплые контакты',
    value: augustMetrics.warm.toString(),
    unit: 'в день',
  },
  {
    label: 'Горячие контакты',
    value: augustMetrics.hot.toString(),
    unit: 'в день',
  },
  {
    label: 'Полезная работа',
    value: staffingAssumptions.requiredUsefulHoursPerDay.toString(),
    unit: 'часов ежедневно',
  },
]

function ManagementKpiSection() {
  return (
    <section className="mb-8">
      <div className="mb-5">
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Управленческий вывод
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
          Рекомендуется рассмотреть переход от аутсорсинга к собственной команде
          через пилотный запуск. Текущий объём обращений и расчётная потребность
          в обработке позволяют оценить необходимую численность и проверить
          новую модель на практике.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {kpis.map((kpi) => (
          <article
            key={kpi.label}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
          >
            <p className="text-sm font-medium text-slate-500">{kpi.label}</p>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight text-slate-900">
                {kpi.value}
              </span>
              <span className="text-sm text-slate-500">{kpi.unit}</span>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-5 text-amber-900">
        Экономическая выгода собственной команды пока не доказана: для сравнения
        необходимы данные о стоимости аутсорсинга, фонде оплаты труда и
        сопутствующих расходах.
      </p>
    </section>
  )
}

export default ManagementKpiSection
