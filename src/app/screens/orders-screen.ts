import { Component } from '@angular/core';

/** The school store's orders board. */
@Component({
  selector: 'app-orders-screen',
  template: `
    <div class="screen" lang="es" aria-hidden="true">
      <div class="head">
        <span class="screen-title">Pedidos</span>
        <span class="open">Abierta</span>
      </div>
      <div class="board">
        @for (column of columns; track column.title) {
          <div class="column">
            <p class="column-title">
              <i [style.background]="column.color"></i>{{ column.title }}
              <span class="muted">{{ column.orders.length }}</span>
            </p>
            @for (order of column.orders; track order.id) {
              <div class="order">
                <p class="row">
                  <strong>{{ order.child }}</strong
                  ><span class="num">{{ order.total }}</span>
                </p>
                <p>{{ order.lines }}</p>
                <p class="muted">#{{ order.id }} · {{ order.delivery }}</p>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      padding: 18px 20px;
      border-bottom: 1px solid var(--line);
    }
    .board {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    .column {
      padding: 16px 14px 20px;
    }
    .column + .column {
      border-left: 1px solid var(--line);
    }
    .column-title {
      padding: 0 4px;
      font-weight: 600;
    }
    .order {
      margin-top: 10px;
      padding: 12px;
      border: 1px solid var(--line);
      border-radius: 10px;
    }
    .order p + p {
      margin-top: 4px;
    }
    .row {
      display: flex;
      justify-content: space-between;
      gap: 8px;
    }
    strong {
      font-weight: 600;
    }
    @media (max-width: 900px) {
      .board {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .column:nth-child(3) {
        border-left: 0;
      }
      .column:nth-child(n + 3) {
        border-top: 1px solid var(--line);
      }
    }
    @media (max-width: 560px) {
      .board {
        grid-template-columns: minmax(0, 1fr);
      }
      .column + .column {
        border-left: 0;
        border-top: 1px solid var(--line);
      }
      .order:nth-of-type(n + 2) {
        display: none;
      }
      .column-title .muted {
        display: none;
      }
    }
    .column-title i {
      display: inline-block;
      width: 8px;
      height: 8px;
      margin-right: 8px;
      border-radius: 50%;
    }
    .open {
      padding: 4px 12px;
      border-radius: 999px;
      background: #e6f4ea;
      color: #166534;
      font-size: 13px;
      font-weight: 600;
    }
  `,
})
export class OrdersScreen {
  protected readonly columns = [
    {
      title: 'Nuevos',
      color: 'var(--accent)',
      orders: [
        {
          id: 1048,
          child: 'Mateo Castillo',
          lines: '2 polos de diario, talla 8',
          total: '$24.00',
          delivery: 'Salón 4.° B',
        },
        {
          id: 1047,
          child: 'Camila Batista',
          lines: 'Agenda escolar',
          total: '$8.50',
          delivery: 'Retiro',
        },
      ],
    },
    {
      title: 'Preparando',
      color: 'var(--brand)',
      orders: [
        {
          id: 1045,
          child: 'Sofía Pérez',
          lines: 'Falda talla 10, suéter talla 10',
          total: '$41.00',
          delivery: 'Salón 4.° B',
        },
        {
          id: 1044,
          child: 'José Quintero',
          lines: 'Útiles básicos',
          total: '$32.00',
          delivery: 'Retiro',
        },
      ],
    },
    {
      title: 'Listos para retirar',
      color: 'var(--success)',
      orders: [
        {
          id: 1041,
          child: 'Diego Morales',
          lines: 'Uniforme de educación física, talla 12',
          total: '$28.00',
          delivery: 'Retiro',
        },
        { id: 1039, child: 'Sara Tuñón', lines: 'Lonchera', total: '$15.00', delivery: 'Retiro' },
      ],
    },
    {
      title: 'Entregados hoy',
      color: 'var(--ink-muted)',
      orders: [
        {
          id: 1036,
          child: 'Lucía Castillo',
          lines: '2 entradas, Festival navideño',
          total: '$10.00',
          delivery: 'Digital',
        },
        {
          id: 1032,
          child: 'Ana Quirós',
          lines: 'Pantalón talla 14',
          total: '$19.00',
          delivery: 'Salón 7.° A',
        },
      ],
    },
  ];
}
