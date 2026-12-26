import { Component } from '@angular/core';

/** The teacher's gradebook. Averages leave out the draft column and `EX` scores. */
@Component({
  selector: 'app-gradebook-screen',
  template: `
    <div class="screen" lang="es" aria-hidden="true">
      <div class="head">
        <span class="screen-title">Matemáticas · 4.° B</span>
        <span class="publish">Publicar calificaciones</span>
      </div>
      <table>
        <thead>
          <tr class="buckets">
            <th></th>
            <th colspan="2">Ejercicios · 50 %</th>
            <th colspan="2">Pruebas · 50 %</th>
            <th></th>
          </tr>
          <tr>
            <th class="name">Estudiante</th>
            <th>Taller 1</th>
            <th>Taller 2</th>
            <th>Prueba 1</th>
            <th class="draft">Prueba 2 <small>Borrador</small></th>
            <th>Promedio</th>
          </tr>
        </thead>
        <tbody>
          @for (row of rows; track row.name) {
            <tr>
              <td class="name">{{ row.name }}</td>
              @for (score of row.scores; track $index) {
                <td class="num" [class.draft]="$last" [class.low]="+score < 3">{{ score }}</td>
              }
              <td class="num average" [class.low]="+row.average < 3">{{ row.average }}</td>
            </tr>
          }
        </tbody>
      </table>
      <p class="change">
        <strong>Luis Rodríguez, Prueba 1: de 2.3 a 2.6</strong
        ><span class="muted">Motivo: error en la suma · Prof. Rivera, hoy 10:12 a. m.</span>
      </p>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 16px 20px;
    }
    .publish {
      padding: 8px 16px;
      border-radius: 999px;
      background: var(--brand);
      color: #fff;
      font-weight: 600;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th,
    td {
      padding: 13px 8px;
      border-top: 1px solid var(--line);
      text-align: center;
    }
    th {
      font-weight: 500;
      font-size: 13px;
      color: var(--ink-muted);
      vertical-align: middle;
    }
    .buckets th {
      padding-block: 8px;
      background: var(--surface-raised);
    }
    .buckets th[colspan],
    .buckets th:last-child {
      border-left: 1px solid var(--line);
    }
    .name {
      padding-left: 20px;
      text-align: left;
      font-weight: 500;
    }
    small {
      display: block;
      font-size: 12px;
      color: var(--warning);
    }
    td.draft {
      color: var(--ink-muted);
    }
    td.draft,
    th.draft {
      background: var(--surface-raised);
    }
    .average {
      font-weight: 600;
    }
    .change {
      padding: 14px 20px;
      border-top: 1px solid var(--line);
      background: var(--brand-subtle);
    }
    .change strong {
      font-weight: 600;
    }
    .change .muted {
      display: block;
    }
    .low {
      color: var(--danger);
    }
    @media (max-width: 560px) {
      th,
      td {
        padding-inline: 4px;
        font-size: 13px;
      }
      th {
        font-size: 12px;
      }
      .name {
        padding-left: 14px;
      }
      small {
        font-size: 11px;
      }
    }
  `,
})
export class GradebookScreen {
  protected readonly rows = [
    { name: 'Ana Castillo', scores: ['4.5', '4.7', '4.2', '4.4'], average: '4.4' },
    { name: 'Camila Batista', scores: ['4.0', '4.4', '4.2', '4.5'], average: '4.2' },
    { name: 'Diego Morales', scores: ['3.8', 'EX', '3.6', '3.9'], average: '3.7' },
    { name: 'José Quintero', scores: ['4.6', '4.2', '4.0', '4.1'], average: '4.2' },
    { name: 'Luis Rodríguez', scores: ['3.0', '3.0', '2.6', '3.4'], average: '2.8' },
    { name: 'Sara Tuñón', scores: ['3.5', '3.9', '4.1', '3.7'], average: '3.9' },
    { name: 'Sofía Pérez', scores: ['4.8', '5.0', '4.7', '4.9'], average: '4.8' },
  ];
}
