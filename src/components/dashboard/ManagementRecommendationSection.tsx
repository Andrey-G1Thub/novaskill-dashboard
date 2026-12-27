import { useState } from 'react'

function ManagementRecommendationSection() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Рекомендация руководителю
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Условия и критерии перехода к собственной команде продаж
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-expanded={isOpen}
          className="shrink-0 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          {isOpen ? 'Скрыть рекомендацию' : 'Показать рекомендацию'}
        </button>
      </div>

      {isOpen && (
        <div className="mt-6 space-y-6 border-t border-slate-200 pt-6">
          {/* Управленческое решение */}
          <div className="rounded-lg bg-blue-50 p-4">
            <h3 className="text-sm font-semibold text-blue-900">
              Рекомендуемое решение
            </h3>
            <p className="mt-2 text-sm leading-6 text-blue-900">
              Рассмотреть переход к собственному отделу продаж через
              ограниченный пилотный запуск, не отказываясь сразу от действующей
              модели. Рост потока обращений и расчётная потребность в 48
              полезных часах ежедневно позволяют обосновать проверку собственной
              команды. Однако имеющихся данных недостаточно, чтобы утверждать,
              что такой переход будет экономически выгоднее аутсорсинга.
            </p>
          </div>

          {/* Что показывают данные */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-slate-800">
              Что подтверждают исходные данные
            </h3>

            <ul className="space-y-2 text-sm leading-6 text-slate-600">
              <li>
                • Поток обращений вырос за рассматриваемый период, а во время
                запуска наблюдалась существенно более высокая пиковая нагрузка.
              </li>
              <li>
                • Результаты воронки различаются для тёплых и горячих лидов: это
                важно учитывать при оценке работы будущей команды.
              </li>
              <li>
                • Значительная часть первых сообщений отправляется
                автоматизацией, поэтому важно отдельно оценивать последующее
                подключение менеджера.
              </li>
              <li>
                • Расчётная потребность собственного отдела составляет 48
                полезных часов ежедневно.
              </li>
            </ul>
          </div>

          {/* Гипотезы */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-slate-800">
              Что необходимо проверить
            </h3>

            <ul className="space-y-2 text-sm leading-6 text-slate-600">
              <li>
                • Фактическое время подключения менеджера после автоматического
                сообщения.
              </li>
              <li>
                • Соответствие расписания смен времени поступления обращений,
                включая вечерний период.
              </li>
              <li>
                • Связь между своевременностью подключения менеджера и
                дальнейшим движением лида по воронке.
              </li>
            </ul>

            <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
              Это гипотезы для проверки, а не установленные причины текущих
              результатов. Исходные данные не доказывают недостаточность
              вечернего покрытия или прямое влияние скорости ответа на продажи.
            </p>
          </div>

          {/* Численность */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-slate-800">
              Расчётная численность собственного отдела
            </h3>

            <div className="space-y-3">
              <div className="rounded-lg border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-slate-800">
                    График 6/1
                  </span>
                  <span className="text-xs text-slate-500">
                    6 рабочих дней в неделю
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-slate-500">Базовый штат</p>
                    <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
                      8 человек
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">С резервом 20%</p>
                    <p className="mt-1 text-xl font-bold tabular-nums text-blue-700">
                      10 человек
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-slate-800">
                    График 5/2
                  </span>
                  <span className="text-xs text-slate-500">
                    5 рабочих дней в неделю
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-slate-500">Базовый штат</p>
                    <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
                      10 человек
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">С резервом 20%</p>
                    <p className="mt-1 text-xl font-bold tabular-nums text-blue-700">
                      12 человек
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              Для покрытия расчётной нагрузки требуется минимум 7 менеджеров
              одновременно в смене. Резерв 20% — условное допущение для
              сценарной оценки, а не подтверждённая потребность.
            </p>
          </div>

          {/* Критерии пилота */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-slate-800">
              Критерии оценки пилота
            </h3>

            <ul className="space-y-2 text-sm leading-6 text-slate-600">
              <li>
                • Фактическое время первого касания и подключения менеджера.
              </li>
              <li>• Доля лидов, переходящих к заказу и полной оплате.</li>
              <li>
                • Загрузка сотрудников и соответствие графика потоку обращений.
              </li>
              <li>• Полные затраты на содержание собственной команды.</li>
            </ul>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              До начала пилота следует определить его продолжительность,
              сопоставимые исходные показатели и критерии успешности. Это
              позволит оценить результаты без произвольных порогов.
            </p>
          </div>

          {/* Экономическое ограничение */}
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
            <h3 className="text-sm font-semibold text-amber-900">
              Экономическая выгода пока не доказана
            </h3>
            <p className="mt-2 text-sm leading-6 text-amber-800">
              Для сравнения моделей не хватает данных о стоимости аутсорсинга,
              фонде оплаты труда собственной команды, среднем чеке, выручке, а
              также расходах на найм, обучение и управление. Без этих
              показателей нельзя обоснованно утверждать, что собственный отдел
              окажется дешевле или прибыльнее.
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

export default ManagementRecommendationSection
