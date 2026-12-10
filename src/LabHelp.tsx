import { useRef } from 'react'

export function LabHelp() {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button type="button" className="help-button" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        <span aria-hidden="true">?</span> Помощь
      </button>
      <dialog ref={dialog} className="help-dialog" aria-labelledby="help-title">
        <div className="help-header">
          <h2 id="help-title">Помощь по лабораторной работе</h2>
          <form method="dialog">
            <button type="submit" className="help-close" aria-label="Закрыть помощь">×</button>
          </form>
        </div>
        <div className="help-content">
          <section aria-labelledby="help-steps">
            <h3 id="help-steps">Как провести опыт</h3>
            <ol>
              <li>Выбери диаметр стальной струны и груз 100, 200 или 300 г. Груз повиснет на крючке выбранной струны.</li>
              <li>Возьмись за середину струны, потяни её вбок и отпусти. Можно также нажать «Щипнуть струну».</li>
              <li>Дождись показания частотомера. Поменяй груз или струну, повтори опыт и сравни измерения с расчётом в журнале.</li>
            </ol>
          </section>
          <section aria-labelledby="help-instruments">
            <h3 id="help-instruments">Приборы</h3>
            <dl>
              <dt>Частотомер</dt>
              <dd>Запускается после щипка и измеряет время пяти полных колебаний. Показывает частоту в физических герцах, в том числе при замедлении. При смене струны или груза показание сбрасывается.</dd>
              <dt>Секундомер</dt>
              <dd>Кнопки «Пуск», «Стоп» и «Сброс» управляют отсчётом времени модели. Включи «Замедление ×40», чтобы считать колебания глазами. Если за время Δt прошло N полных колебаний, частота равна N/Δt.</dd>
              <dt>График колебаний</dt>
              <dd>Показывает смещение середины струны во времени. Пунктир отмечает начало и конец измерения частоты.</dd>
            </dl>
          </section>
          <p>В реальном времени размытый контур показывает размах быстрых колебаний. В замедлении видно движение самой струны. Тон можно отключить переключателем «Звук».</p>
        </div>
      </dialog>
    </>
  )
}
