import { Component } from '@angular/core';

/** A channel post as staff see it: read figures and who still has to confirm. */
@Component({
  selector: 'app-notice-screen',
  template: `
    <div class="screen" lang="es" aria-hidden="true">
      <div class="post">
        <p class="muted">Familias de 4.° B · Prof. Rivera · hoy, 9:41 a. m.</p>
        <p class="message">
          Gira al Biomuseo este viernes. La salida es a las 8:00 a. m. Los estudiantes deben traer
          almuerzo, agua y el uniforme de educación física.
        </p>
      </div>
      <div class="figures">
        <div class="row">
          <strong>24 de 28 confirmaron</strong><span class="muted">26 leyeron</span>
        </div>
        <div class="meter"><span></span></div>
      </div>
      <p class="pending-title">Faltan por confirmar</p>
      <ul>
        @for (person of pending; track person.name) {
          <li>
            <span
              >{{ person.name }}<span class="muted"> · acudiente de {{ person.child }}</span></span
            >
            <span class="muted">{{ person.state }}</span>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .post {
      padding: 24px;
    }
    .message {
      margin-top: 10px;
      font-size: 18px;
      line-height: 28px;
    }
    .figures {
      padding: 0 24px 20px;
    }
    .row,
    li {
      display: flex;
      justify-content: space-between;
      gap: 16px;
    }
    .row {
      align-items: baseline;
    }
    strong {
      font-weight: 600;
    }
    .meter {
      height: 10px;
      margin-top: 10px;
      border-radius: 999px;
      background: var(--line);
    }
    .meter span {
      display: block;
      width: 85.7%;
      height: 100%;
      border-radius: 999px;
      background: var(--brand);
    }
    .pending-title {
      padding: 12px 24px;
      font-weight: 600;
      background: var(--surface-raised);
      border-block: 1px solid var(--line);
    }
    li {
      padding: 12px 24px;
    }
    li + li {
      border-top: 1px solid var(--line);
    }
    li > :last-child {
      flex: none;
    }
  `,
})
export class NoticeScreen {
  protected readonly pending = [
    { name: 'Marta Him', child: 'Diego Morales', state: 'Leyó, sin confirmar' },
    { name: 'Raúl Batista', child: 'Camila Batista', state: 'Leyó, sin confirmar' },
    { name: 'Yessenia Ortega', child: 'Luis Rodríguez', state: 'Sin leer' },
    { name: 'Iván Tuñón', child: 'Sara Tuñón', state: 'Sin leer' },
  ];
}
