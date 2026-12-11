// Escolha da pessoa sobre os cookies de medição (Analytics, Google Ads e Meta).
// Regra decidida em dez/2026: o site mede até a pessoa recusar. Quem recusa não carrega mais o
// GTM (layouts/Base.astro confere esta mesma chave antes de carregar) e tem os cookies apagados.
import { GA_ID } from '../config/site';

const CHAVE = 'mz:cookies';
const COOKIES = /^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/;

type Escolha = 'aceito' | 'recusado';

// reserva para quando o navegador bloqueia o localStorage: vale só nesta página
let naPagina: Escolha | null = null;

export function escolhaCookies(): Escolha | null {
  try {
    const guardada = localStorage.getItem(CHAVE);
    if (guardada === 'aceito' || guardada === 'recusado') return guardada;
  } catch {
    // localStorage bloqueado
  }
  return naPagina;
}

export const recusouCookies = () => escolhaCookies() === 'recusado';

function guardar(escolha: Escolha): void {
  naPagina = escolha;
  try {
    localStorage.setItem(CHAVE, escolha);
  } catch {
    // localStorage bloqueado
  }
}

function apagarCookies(): void {
  const dominio = location.hostname.replace(/^www\./, '');
  for (const par of document.cookie.split('; ')) {
    const nome = par.split('=')[0];
    if (!COOKIES.test(nome)) continue;
    const vencido = `${nome}=; Max-Age=0; path=/`;
    document.cookie = vencido;
    document.cookie = `${vencido}; domain=.${dominio}`;
  }
}

export function aceitar(): void {
  const voltou = recusouCookies();
  guardar('aceito');
  if (voltou) location.reload(); // o GTM não foi carregado nesta página
}

export function recusar(): void {
  guardar('recusado');
  // o que já estava carregado nesta página para de enviar; nas próximas, nem carrega
  const janela = window as unknown as Record<string, unknown>;
  janela[`ga-disable-${GA_ID}`] = true;
  if (typeof janela.fbq === 'function') janela.fbq('consent', 'revoke');
  apagarCookies();
}
