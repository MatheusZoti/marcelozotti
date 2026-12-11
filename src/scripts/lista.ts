// Formulário da lista de espera do curso (/curso/): máscara do WhatsApp, validação com
// mensagens em português, envio para a Planilha Google e ida para a página de obrigado.
// Sem este script o formulário continua funcionando: POST comum para a planilha (Apps Script),
// com a validação nativa do navegador. As regras ficam em lista-regras.ts (testadas).
import { PLANILHA_URL } from '../config/site';
import { registrar } from './medir';
import {
  CHAVES_UTM,
  emailValido,
  lerUtms,
  mascararWhatsApp,
  nomeValido,
  normalizarWhatsApp,
  primeiroNome,
  type ChaveUtm,
} from './lista-regras';

const OBRIGADO = '/curso/obrigado/';
const LIMITE_MS = 12_000;

type Campo = 'nome' | 'whatsapp' | 'email';
const CAMPOS: Campo[] = ['nome', 'whatsapp', 'email'];

const REGRAS: Record<Campo, (valor: string) => boolean> = {
  nome: nomeValido,
  whatsapp: (valor) => normalizarWhatsApp(valor) !== null,
  email: emailValido,
};

const MENSAGENS: Record<Campo | 'envio', string> = {
  nome: 'Digite seu nome.',
  whatsapp: 'Digite um WhatsApp com DDD, como (41) 99999-9999.',
  email: 'Digite um e-mail válido, como nome@email.com.',
  envio: 'Não conseguimos enviar agora. Confira sua internet e tente de novo.',
};

const espera = (ms: number) => new Promise((pronto) => setTimeout(pronto, ms));

// UTMs do anúncio: as do endereço atual valem; sem elas, as guardadas na sessão
// (a pessoa pode recarregar ou voltar à página sem os parâmetros).
function utmsDaSessao(): Partial<Record<ChaveUtm, string>> {
  const atuais = lerUtms(location.search);
  try {
    if (Object.keys(atuais).length > 0) {
      sessionStorage.setItem('lista:utm', JSON.stringify(atuais));
      return atuais;
    }
    return JSON.parse(sessionStorage.getItem('lista:utm') ?? '{}');
  } catch {
    return atuais; // sessionStorage bloqueado (modo privado antigo): segue só com o endereço
  }
}

function entrada(form: HTMLFormElement, nome: string): HTMLInputElement | null {
  const elemento = form.elements.namedItem(nome);
  return elemento instanceof HTMLInputElement ? elemento : null;
}

// marca (ou limpa) o erro de um campo; devolve se o valor serve
function conferir(form: HTMLFormElement, nome: Campo): boolean {
  const campo = entrada(form, nome);
  const aviso = form.querySelector<HTMLElement>(`[data-erro-de="${nome}"]`);
  const valido = REGRAS[nome](campo?.value ?? '');
  campo?.setAttribute('aria-invalid', String(!valido));
  if (aviso) {
    aviso.textContent = valido ? '' : MENSAGENS[nome];
    aviso.hidden = valido;
  }
  return valido;
}

// devolve null se gravou, ou o motivo da falha (vai no evento lista_erro)
async function enviar(form: HTMLFormElement): Promise<string | null> {
  if (!PLANILHA_URL) {
    if (import.meta.env.DEV) {
      console.warn('[lista] PLANILHA_URL vazio: envio simulado (só no ambiente de desenvolvimento).');
      await espera(600);
      return null;
    }
    return 'sem-planilha';
  }

  const controle = new AbortController();
  const limite = setTimeout(() => controle.abort(), LIMITE_MS);
  try {
    const corpo = new URLSearchParams(new FormData(form) as unknown as Record<string, string>);
    const resposta = await fetch(PLANILHA_URL, {
      method: 'POST',
      body: corpo,
      signal: controle.signal,
    });
    if (!resposta.ok) return `http-${resposta.status}`;
    const resultado = await resposta.json().catch(() => null);
    return resultado?.ok === true ? null : (resultado?.erro ?? 'resposta');
  } catch {
    return controle.signal.aborted ? 'tempo' : 'rede'; // planilha lenta, sem internet ou fora do ar
  } finally {
    clearTimeout(limite);
  }
}

function iniciar(form: HTMLFormElement) {
  form.noValidate = true; // com JavaScript, as mensagens de erro são as nossas
  const origem = form.dataset.origem ?? '';
  const status = form.querySelector<HTMLElement>('[data-lista-status]');
  const botao = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const textoBotao = botao?.querySelector('span');
  const textoOriginal = textoBotao?.textContent ?? '';

  const whatsapp = entrada(form, 'whatsapp');
  whatsapp?.addEventListener('input', () => {
    // só reformata quem digita no fim, para o cursor não pular quando a pessoa corrige no meio
    if (whatsapp.selectionStart === whatsapp.value.length) {
      whatsapp.value = mascararWhatsApp(whatsapp.value);
    }
  });
  whatsapp?.addEventListener('blur', () => {
    whatsapp.value = mascararWhatsApp(whatsapp.value);
  });

  // o erro some assim que a pessoa corrige o campo
  for (const nome of CAMPOS) {
    entrada(form, nome)?.addEventListener('input', () => {
      if (entrada(form, nome)?.getAttribute('aria-invalid') === 'true') conferir(form, nome);
    });
  }

  const ocupado = (sim: boolean) => {
    form.toggleAttribute('data-enviando', sim);
    form.setAttribute('aria-busy', String(sim));
    if (botao) botao.disabled = sim;
    if (textoBotao) textoBotao.textContent = sim ? 'Enviando…' : textoOriginal;
  };

  // voltar do obrigado pelo botão do navegador pode restaurar a página "enviando"
  window.addEventListener('pageshow', (evento) => {
    if (evento.persisted) ocupado(false);
  });

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    if (form.hasAttribute('data-enviando')) return;
    if (status) status.textContent = '';

    const invalidos = CAMPOS.filter((nome) => !conferir(form, nome));
    if (invalidos.length > 0) {
      entrada(form, invalidos[0])?.focus();
      return;
    }

    const definir = (nome: string, valor: string) => {
      const campo = entrada(form, nome);
      if (campo) campo.value = valor;
    };
    const utms = utmsDaSessao();
    CHAVES_UTM.forEach((chave) => definir(chave, utms[chave] ?? ''));
    definir('js', '1');
    definir('pagina', location.origin + location.pathname);
    definir('referencia', document.referrer);

    ocupado(true);
    const falha = await enviar(form);
    if (falha) {
      registrar('lista_erro', { origem, motivo: falha });
      ocupado(false);
      if (status) status.textContent = MENSAGENS.envio;
      return;
    }

    try {
      sessionStorage.setItem('lista:nome', primeiroNome(entrada(form, 'nome')?.value ?? ''));
    } catch {
      // sem sessionStorage, o obrigado mostra o título sem o nome
    }
    registrar('generate_lead', { origem, formulario: 'lista-espera-curso' });
    await espera(300); // tempo para as tags de medição saírem antes de trocar de página
    location.assign(OBRIGADO);
  });
}

utmsDaSessao(); // guarda as UTMs já na chegada, mesmo que a pessoa só se inscreva depois
document.querySelectorAll<HTMLFormElement>('form[data-lista]').forEach(iniciar);
