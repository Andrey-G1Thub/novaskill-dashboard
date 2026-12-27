function App() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Шапка */}
        <header className="mb-8 flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xl font-bold tracking-tight">NovaSkill</p>
            <p className="mt-1 text-sm text-slate-500">
              Аналитика отдела продаж
            </p>
          </div>

          <div className="text-sm text-slate-500">Июнь — август 2026</div>
        </header>

        {/* Заголовок отчёта */}
        <section className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Аналитический дашборд
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Оценка текущей работы отдела продаж и расчёт потребности в
            собственной команде.
          </p>
        </section>

        {/* KPI */}
        <section className="mb-8">
          <h2 className="mb-4 text-lg font-semibold">Ключевые показатели</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {/* KPI-карточки добавим на следующем этапе */}
          </div>
        </section>

        {/* Динамика контактов */}
        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Динамика входящих контактов</h2>
        </section>

        {/* Воронка и скорость обработки */}
        <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Воронка продаж</h2>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">
              Скорость обработки обращений
            </h2>
          </section>
        </div>

        {/* Численность */}
        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">
            Расчёт численности собственного отдела
          </h2>
        </section>

        {/* Рекомендация */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Рекомендация руководителю</h2>
        </section>

        <footer className="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-400">
          NovaSkill · Аналитический отчёт · 2026
        </footer>
      </div>
    </main>
  )
}

export default App
