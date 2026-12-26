import { Component } from '@angular/core';

/** A family's store order, ready to collect with its pickup code. */
@Component({
  selector: 'app-pickup-screen',
  template: `
    <div class="screen" lang="es" aria-hidden="true">
      <p class="line"><strong>Pedido #1041</strong><span class="ready">Listo para retirar</span></p>
      <p class="muted">Uniforme de educación física, talla 12 · para Diego</p>
      <div class="track"><span></span><i></i></div>
      <p class="steps">
        <span>Recibido</span><span>Preparando</span><span>Listo</span><span>Entregado</span>
      </p>
      <p class="code">
        <span class="muted">Muestra este código en la tienda</span><b class="num">4821</b>
      </p>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .screen {
      padding: 20px 22px;
    }
    strong {
      font-weight: 600;
      font-size: 16px;
    }
    .line,
    .steps,
    .code {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .ready {
      padding: 4px 12px;
      border-radius: 999px;
      background: #e6f4ea;
      color: #166534;
      font-size: 13px;
      font-weight: 600;
    }
    .muted {
      margin-top: 2px;
    }
    .track {
      position: relative;
      height: 12px;
      margin: 22px 0 12px;
      border-radius: 999px;
      background: var(--line);
    }
    .track span {
      position: absolute;
      inset: 0 32% 0 0;
      border-radius: 999px;
      background: var(--brand);
    }
    .track i {
      position: absolute;
      left: 66%;
      top: -5px;
      width: 22px;
      height: 22px;
      margin-left: -8px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 0 3px var(--surface);
    }
    .steps {
      font-size: 13px;
      color: var(--ink-muted);
    }
    .steps :nth-child(3) {
      color: var(--ink);
      font-weight: 600;
    }
    .code {
      margin-top: 18px;
      padding-top: 14px;
      border-top: 1px solid var(--line);
    }
    b {
      font-family: var(--display);
      font-size: 28px;
      line-height: 32px;
      letter-spacing: 0.06em;
    }
  `,
})
export class PickupScreen {}
