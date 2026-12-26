import { Component } from '@angular/core';

/** A channel post as staff see it: read figures and who still has to confirm. */
@Component({
  selector: 'app-notice-screen',
  template: `
    <div class="screen" lang="es" aria-hidden="true">
      <div class="post">
        <div class="author">
          <span class="avatar night">MR</span>
          <p>
            <strong>Prof. Rivera</strong
            ><span class="muted">Familias de 4.° B · hoy, 9:41 a. m.</span>
          </p>
        </div>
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
            <span class="who"
              ><span class="avatar" [class]="person.tone">{{ person.initials }}</span
              ><span
                >{{ person.name }}<span class="muted">Acudiente de {{ person.child }}</span></span
              ></span
            >
            <span class="state" [class.unread]="!person.read">{{
              person.read ? 'Leyó, sin confirmar' : 'Sin leer'
            }}</span>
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
    .author,
    .who {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .author .muted,
    .who .muted {
      display: block;
    }
    .message {
      margin-top: 16px;
    }
    li {
      align-items: center;
    }
    .state {
      color: var(--warning);
      font-size: 13px;
    }
    .state.unread {
      color: var(--ink-muted);
    }
  `,
})
export class NoticeScreen {
  protected readonly pending = [
    { name: 'Marta Him', initials: 'MH', tone: 'sun', child: 'Diego Morales', read: true },
    { name: 'Raúl Batista', initials: 'RB', tone: '', child: 'Camila Batista', read: true },
    { name: 'Yessenia Ortega', initials: 'YO', tone: 'leaf', child: 'Luis Rodríguez', read: false },
    { name: 'Iván Tuñón', initials: 'IT', tone: 'sun', child: 'Sara Tuñón', read: false },
  ];
}
