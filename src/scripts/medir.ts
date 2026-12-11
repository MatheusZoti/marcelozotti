// Registro de eventos para as ferramentas de medição, num lugar só.
// Tudo vai para o dataLayer, e o Google Tag Manager distribui para o Analytics, o Google Ads e o Meta
// (tags e acionadores em docs/medicao.md). Nunca enviar também por gtag(): o GTM lê os dois
// caminhos e contaria cada evento em dobro.
import { recusouCookies } from './privacidade';

type EventoDataLayer = { event: string; [chave: string]: unknown };

declare global {
  interface Window {
    dataLayer?: EventoDataLayer[];
  }
}

export function registrar(evento: string, parametros: Record<string, unknown> = {}): void {
  if (recusouCookies()) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: evento, ...parametros });
}
