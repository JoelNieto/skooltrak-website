import { Component } from '@angular/core';

/** The school admin's home: today's track of class blocks, what needs them, and the numbers. */
@Component({
  selector: 'app-home-screen',
  template: `
    <div class="screen" lang="es" aria-hidden="true">
      <ul class="side">
        <li class="here">Inicio</li>
        <li>Mensajes</li>
        <li>Cursos</li>
        <li>Asistencia</li>
        <li>Finanzas</li>
        <li>Tienda</li>
      </ul>
      <div class="main">
        <p class="hello">Buenos días, Elena</p>
        <p class="muted">Jueves 9 de abril · Primer trimestre</p>

        <div class="day">
          <p class="line">
            <strong>La jornada de hoy</strong><span class="muted">3.ª hora, hasta 9:30</span>
          </p>
          <div class="track">
            <span class="done"></span><span class="done"></span
            ><span class="now"><em></em><i></i></span> <span class="gap"></span><span></span
            ><span></span><span></span>
          </div>
          <p class="muted">Asistencia tomada en 52 de 56 clases</p>
        </div>

        <strong>Para hoy</strong>
        <ul class="todo">
          @for (row of todo; track row.text) {
            <li>
              <span
                >{{ row.text }}<span class="muted">{{ row.detail }}</span></span
              >
              <span class="action">{{ row.action }}</span>
            </li>
          }
        </ul>

        <div class="numbers">
          @for (n of numbers; track n.label) {
            <p>
              <b class="num">{{ n.value }}</b
              ><span class="muted">{{ n.label }}</span>
            </p>
          }
        </div>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .screen {
      display: grid;
      grid-template-columns: 148px minmax(0, 1fr);
      border: 0;
    }
    .side {
      padding: 20px 12px;
      background: var(--surface-raised);
      border-right: 1px solid var(--line);
      color: var(--ink-muted);
    }
    .side li {
      padding: 8px 12px;
      border-radius: 999px;
    }
    .side .here {
      background: var(--surface);
      color: var(--brand);
      font-weight: 600;
    }
    .main {
      padding: 22px 24px 20px;
    }
    .hello {
      font-family: var(--display);
      font-weight: 700;
      font-size: 22px;
      line-height: 28px;
    }
    strong {
      font-weight: 600;
    }
    .day {
      margin: 18px 0;
      padding: 16px;
      border: 1px solid var(--line);
      border-radius: 12px;
    }
    .line {
      display: flex;
      justify-content: space-between;
      gap: 12px;
    }
    .track {
      display: flex;
      gap: 4px;
      margin: 14px 0 12px;
    }
    .track span {
      position: relative;
      flex: 1;
      height: 12px;
      border-radius: 999px;
      background: var(--line);
    }
    .track .done {
      background: var(--brand);
    }
    .track em {
      position: absolute;
      inset: 0 45% 0 0;
      border-radius: 999px;
      background: var(--brand);
    }
    .track .gap {
      flex: 0.4;
      background: none;
    }
    .track i {
      position: absolute;
      left: 55%;
      top: -4px;
      width: 20px;
      height: 20px;
      margin-left: -10px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 0 3px var(--surface);
    }
    .todo li {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 0;
      border-bottom: 1px solid var(--line);
    }
    .todo .muted,
    .numbers .muted {
      display: block;
    }
    .action {
      flex: none;
      padding: 6px 14px;
      border-radius: 999px;
      background: var(--brand-subtle);
      color: var(--brand);
      font-size: 13px;
      font-weight: 600;
    }
    .numbers {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-top: 16px;
    }
    b {
      font-family: var(--display);
      font-size: 22px;
      line-height: 28px;
    }
    @media (max-width: 560px) {
      .screen {
        grid-template-columns: minmax(0, 1fr);
      }
      .side {
        display: none;
      }
      .main {
        padding: 18px 16px;
      }
    }
  `,
})
export class HomeScreen {
  protected readonly todo = [
    { text: '4 clases sin asistencia', detail: 'Desde las 8:45', action: 'Revisar' },
    { text: '6 consultas sin responder', detail: 'Personal de la escuela', action: 'Responder' },
    { text: '4 pedidos por preparar', detail: 'Tienda, $105.50', action: 'Ver pedidos' },
  ];
  protected readonly numbers = [
    { value: '478', label: 'estudiantes' },
    { value: '96 %', label: 'asistencia hoy' },
    { value: '4.2', label: 'promedio' },
  ];
}
