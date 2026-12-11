// Rastreia todo clique em link de WhatsApp marcado com data-cta.
// O link funciona sozinho (href completo); este script só avisa o GTM.
// O qualificador da seção 13 deixa as respostas em data-respostas (JSON), e elas vão no evento.
import { registrar } from './medir';

document.addEventListener('click', (evento) => {
  const alvo = evento.target;
  if (!(alvo instanceof Element)) return;

  const link = alvo.closest<HTMLAnchorElement>('a[data-cta]');
  if (!link) return;

  const respostas = JSON.parse(link.dataset.respostas ?? '{}');
  // os três campos vão sempre, mesmo vazios: o GTM guarda o último valor, e sem isso um clique
  // em outro botão levaria as respostas de um clique anterior
  registrar('whatsapp_click', {
    cta: link.dataset.cta,
    momento: respostas.momento,
    formato: respostas.formato,
    marketplace: respostas.marketplace,
  });
});
