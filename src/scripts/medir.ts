// Registro de eventos para as ferramentas de medição, num lugar só.
// - dataLayer: o Google Tag Manager (quando entrar) lê daqui para Google Ads e Meta.
// - gtag: o Google Analytics 4 instalado direto no site (GA_ID em config/site.ts).
//   O gtag não lê os objetos { event } do dataLayer, por isso o evento vai também por ele.

type EventoDataLayer = { event: string; [chave: string]: unknown };

declare global {
  interface Window {
    dataLayer?: EventoDataLayer[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function registrar(evento: string, parametros: Record<string, unknown> = {}): void {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: evento, ...parametros });
  window.gtag?.('event', evento, parametros);
}
