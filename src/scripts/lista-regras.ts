// Regras do formulário da lista de espera do curso, sem DOM: validação dos campos, máscara do
// WhatsApp e leitura das UTMs. Testadas em tests/lista-regras.test.ts (npm test).
// A regra do WhatsApp está repetida no Apps Script da planilha
// (scripts/apps-script/lista-de-espera.gs): mudou aqui, mude lá também.

export const CHAVES_UTM = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

export type ChaveUtm = (typeof CHAVES_UTM)[number];

export function apenasDigitos(texto: string): string {
  return texto.replace(/\D/g, '');
}

/**
 * Devolve "55" + DDD + número, ou null quando o número não serve.
 * Celular: 9 dígitos começando com 9. Fixo: 8 dígitos começando com 2 a 5.
 * Aceita +55 na frente e o 0 antes do DDD; DDD não tem 0 (11 a 99).
 */
export function normalizarWhatsApp(texto: string): string | null {
  let digitos = apenasDigitos(texto);
  if ((digitos.length === 12 || digitos.length === 13) && digitos.startsWith('55')) {
    digitos = digitos.slice(2);
  }
  digitos = digitos.replace(/^0+/, '');

  const ddd = digitos.slice(0, 2);
  const numero = digitos.slice(2);
  if (!/^[1-9]{2}$/.test(ddd)) return null;

  const celular = numero.length === 9 && numero.startsWith('9');
  const fixo = numero.length === 8 && /^[2-5]/.test(numero);
  return celular || fixo ? `55${ddd}${numero}` : null;
}

// (41) 99999-9999 ou (41) 3333-4444, montado aos poucos enquanto a pessoa digita.
function mascararNacional(digitos: string): string {
  const d = digitos.replace(/^0+/, '').slice(0, 11);
  if (d.length === 0) return '';
  if (d.length <= 2) return `(${d}`;

  const ddd = d.slice(0, 2);
  const resto = d.slice(2);
  if (resto.length <= 4) return `(${ddd}) ${resto}`;

  const corte = resto.length === 9 ? 5 : 4;
  return `(${ddd}) ${resto.slice(0, corte)}-${resto.slice(corte)}`;
}

export function mascararWhatsApp(texto: string): string {
  const digitos = apenasDigitos(texto);
  const comMais = texto.trim().startsWith('+');

  if (comMais && digitos.length <= 2) return `+${digitos}`;
  if ((comMais || digitos.length >= 12) && digitos.startsWith('55')) {
    return `+55 ${mascararNacional(digitos.slice(2))}`;
  }
  if (comMais) return `+${digitos}`;
  return mascararNacional(digitos);
}

export function nomeValido(texto: string): boolean {
  const nome = texto.trim();
  return nome.length >= 2 && /\p{L}/u.test(nome);
}

const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function emailValido(texto: string): boolean {
  return FORMATO_EMAIL.test(texto.trim());
}

/** "  ana   maria " → "Ana" (usado no título da página de obrigado). */
export function primeiroNome(texto: string): string {
  const [primeiro = ''] = texto.trim().split(/\s+/);
  if (!primeiro) return '';
  return (
    primeiro.charAt(0).toLocaleUpperCase('pt-BR') + primeiro.slice(1).toLocaleLowerCase('pt-BR')
  );
}

/** UTMs do endereço (?utm_source=...), sem espaços nas pontas e com até 150 caracteres. */
export function lerUtms(busca: string): Partial<Record<ChaveUtm, string>> {
  const parametros = new URLSearchParams(busca);
  const utms: Partial<Record<ChaveUtm, string>> = {};
  for (const chave of CHAVES_UTM) {
    const valor = parametros.get(chave)?.trim();
    if (valor) utms[chave] = valor.slice(0, 150);
  }
  return utms;
}
