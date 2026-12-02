// Rastreia todo clique em link de WhatsApp marcado com data-cta.
// O link funciona sozinho (href completo); este script só avisa o Analytics (e o GTM, quando entrar).
import { registrar } from './medir';

document.addEventListener('click', (evento) => {
  const alvo = evento.target;
  if (!(alvo instanceof Element)) return;

  const link = alvo.closest<HTMLAnchorElement>('a[data-cta]');
  if (!link) return;

  registrar('whatsapp_click', { cta: link.dataset.cta });
});
