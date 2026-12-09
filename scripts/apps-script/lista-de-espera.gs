/**
 * Lista de espera do curso "Do Zero às Primeiras Vendas no Mercado Livre".
 *
 * Recebe o formulário de https://marcelozotti.com.br/curso/ e grava uma linha por inscrição
 * na aba "Inscrições" desta planilha. Instalação passo a passo: docs/planilha-lista-de-espera.md
 * (no repositório do site).
 *
 * A regra do WhatsApp é a mesma de src/scripts/lista-regras.ts: mudou lá, mude aqui também.
 * Testes: tests/apps-script.test.ts (npm test).
 */

var ABA = 'Inscrições';
var FUSO = 'America/Sao_Paulo';
var SITE = 'https://marcelozotti.com.br';
var CABECALHO = [
  'Data',
  'Nome',
  'WhatsApp',
  'Link WhatsApp',
  'E-mail',
  'Origem',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'Página',
  'Referência',
];
var SEGUNDOS_SEM_REPETIR = 600; // o mesmo WhatsApp em menos de 10 minutos não vira linha nova
var LIMITE_TEXTO = 150;

// Abrir o link do app da Web no navegador mostra se a instalação deu certo.
function doGet() {
  var planilha = SpreadsheetApp.getActiveSpreadsheet();
  return ContentService.createTextOutput(
    planilha ? 'Lista de espera: ok' : 'Lista de espera: planilha não encontrada'
  );
}

function doPost(e) {
  var campos = (e && e.parameter) || {};
  var porJavaScript = campos.js === '1';

  // Isca para robôs: campo escondido que gente de verdade não preenche. O nome "mensagem" é de
  // propósito: o preenchimento automático do navegador não reconhece esse campo e não o completa
  // sozinho (um campo "empresa" seria completado para quem tem empresa salva no perfil, e a
  // inscrição dessa pessoa seria descartada sem aviso).
  if (texto_(campos.mensagem)) return responder_(porJavaScript, true);

  var nome = texto_(campos.nome);
  var whatsapp = normalizarWhatsApp_(texto_(campos.whatsapp));
  var email = texto_(campos.email).toLowerCase();
  if (nome.length < 2 || !whatsapp || !emailValido_(email)) {
    return responder_(porJavaScript, false, 'dados');
  }

  var trava = LockService.getScriptLock();
  if (!trava.tryLock(10000)) return responder_(porJavaScript, false, 'ocupado');
  try {
    var cache = CacheService.getScriptCache();
    var chave = 'wa:' + whatsapp;
    if (!cache.get(chave)) {
      abaInscricoes_().appendRow([
        new Date(),
        seguro_(nome),
        "'" + whatsapp, // como texto, para a planilha não transformar em número
        'https://wa.me/' + whatsapp,
        seguro_(email),
        seguro_(texto_(campos.origem)),
        seguro_(texto_(campos.utm_source)),
        seguro_(texto_(campos.utm_medium)),
        seguro_(texto_(campos.utm_campaign)),
        seguro_(texto_(campos.utm_content)),
        seguro_(texto_(campos.utm_term)),
        seguro_(texto_(campos.pagina)),
        seguro_(texto_(campos.referencia)),
      ]);
      cache.put(chave, '1', SEGUNDOS_SEM_REPETIR);
    }
  } finally {
    trava.releaseLock();
  }
  return responder_(porJavaScript, true);
}

/** "55" + DDD + número, ou null. Celular: 9 dígitos começando com 9. Fixo: 8 dígitos de 2 a 5. */
function normalizarWhatsApp_(texto) {
  var digitos = String(texto || '').replace(/\D/g, '');
  if ((digitos.length === 12 || digitos.length === 13) && digitos.indexOf('55') === 0) {
    digitos = digitos.slice(2);
  }
  digitos = digitos.replace(/^0+/, '');

  var ddd = digitos.slice(0, 2);
  var numero = digitos.slice(2);
  if (!/^[1-9]{2}$/.test(ddd)) return null;

  var celular = numero.length === 9 && numero.charAt(0) === '9';
  var fixo = numero.length === 8 && /^[2-5]/.test(numero);
  return celular || fixo ? '55' + ddd + numero : null;
}

function emailValido_(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function texto_(valor) {
  return String(valor == null ? '' : valor)
    .trim()
    .slice(0, LIMITE_TEXTO);
}

// Texto que começa com = + - @ seria lido pela planilha como fórmula.
function seguro_(valor) {
  return /^[=+\-@]/.test(valor) ? "'" + valor : valor;
}

function abaInscricoes_() {
  var planilha = SpreadsheetApp.getActiveSpreadsheet();
  var aba = planilha.getSheetByName(ABA) || planilha.insertSheet(ABA);
  if (aba.getLastRow() === 0) {
    planilha.setSpreadsheetTimeZone(FUSO);
    aba.appendRow(CABECALHO);
    aba.setFrozenRows(1);
    aba.getRange(1, 1, 1, CABECALHO.length).setFontWeight('bold');
    aba.getRange('A:A').setNumberFormat('dd/mm/yyyy hh:mm:ss');
  }
  return aba;
}

// Com JavaScript (o normal), o site recebe JSON e leva a pessoa à página de obrigado.
// Sem JavaScript, o navegador abre esta página simples, com o link para continuar.
function responder_(porJavaScript, ok, erro) {
  if (porJavaScript) {
    var corpo = ok ? { ok: true } : { ok: false, erro: erro };
    return ContentService.createTextOutput(JSON.stringify(corpo)).setMimeType(
      ContentService.MimeType.JSON
    );
  }

  var titulo = ok ? 'Inscrição recebida' : 'Não conseguimos registrar';
  var texto = ok
    ? 'Falta só um passo: entrar no grupo de espera no WhatsApp.'
    : 'Confira seu nome, o WhatsApp com DDD e o e-mail, e tente de novo.';
  var destino = ok ? SITE + '/curso/obrigado/' : SITE + '/curso/#inscricao';
  var botao = ok ? 'Continuar' : 'Voltar ao formulário';

  var html =
    '<!DOCTYPE html><html lang="pt-BR"><head><base target="_top"><style>' +
    'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0B1F3B;' +
    'color:#F4F7FB;font-family:Manrope,system-ui,sans-serif;text-align:center;padding:24px}' +
    'h1{font-size:1.6rem;margin:0 0 12px}p{margin:0 0 28px;line-height:1.5;opacity:.85}' +
    'a{display:inline-block;padding:16px 28px;border-radius:999px;background:#F59E0B;' +
    'color:#0B1F3B;font-weight:700;text-decoration:none}' +
    '</style></head><body><main><h1>' +
    titulo +
    '</h1><p>' +
    texto +
    '</p><a href="' +
    destino +
    '">' +
    botao +
    '</a></main></body></html>';

  return HtmlService.createHtmlOutput(html)
    .setTitle(titulo)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
