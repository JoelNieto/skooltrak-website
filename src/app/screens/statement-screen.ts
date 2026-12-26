import { Component } from '@angular/core';

/** The family account statement, grouped by child. */
@Component({
  selector: 'app-statement-screen',
  template: `
    <div class="screen" lang="es" aria-hidden="true">
      <div class="head">
        <p class="muted">Familia Castillo Pérez</p>
        <p class="screen-title">Estado de cuenta</p>
      </div>
      @for (group of groups; track group.title) {
        <p class="group">
          <span class="avatar" [class]="group.tone">{{ group.initials }}</span
          >{{ group.title }}
        </p>
        @for (charge of group.charges; track charge.title) {
          <div class="charge">
            <span
              >{{ charge.title }}<span class="muted">{{ charge.detail }}</span></span
            >
            <span class="num amount"
              >{{ charge.amount
              }}<span [class]="charge.paid ? 'paid' : 'muted'">{{
                charge.paid ? 'Pagado' : 'Pendiente'
              }}</span></span
            >
          </div>
        }
      }
      <div class="total"><span>Saldo pendiente</span><span class="num">$309.00</span></div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .head {
      padding: 18px 20px;
    }
    .group {
      padding: 8px 20px;
      background: var(--surface-raised);
      border-block: 1px solid var(--line);
      font-weight: 600;
    }
    .charge {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      padding: 12px 20px;
    }
    .charge span span {
      display: block;
      font-size: 13px;
    }
    .amount {
      text-align: right;
    }
    .paid {
      color: var(--success);
      font-weight: 500;
    }
    .total {
      display: flex;
      justify-content: space-between;
      padding: 16px 20px;
      border-top: 1px solid var(--line);
      font-weight: 600;
      font-size: 16px;
    }
    .group {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  `,
})
export class StatementScreen {
  protected readonly groups = [
    {
      title: 'Mateo · 4.° B',
      initials: 'MC',
      tone: '',
      charges: [
        {
          title: 'Mensualidad de abril',
          detail: 'Vence el 5 de abril',
          amount: '$285.00',
          paid: false,
        },
        {
          title: 'Tienda, pedido #1048',
          detail: '2 polos de diario',
          amount: '$24.00',
          paid: false,
        },
      ],
    },
    {
      title: 'Lucía · Kínder',
      initials: 'LC',
      tone: 'sun',
      charges: [
        {
          title: 'Mensualidad de abril',
          detail: 'Yappy, recibo 000412',
          amount: '$240.00',
          paid: true,
        },
      ],
    },
  ];
}
