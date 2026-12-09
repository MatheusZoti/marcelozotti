// Script da planilha da lista de espera (scripts/apps-script/lista-de-espera.gs).
// Roda o arquivo .gs de verdade num contexto isolado, com dublês dos serviços do Google
// Apps Script que ele usa. Rodar com: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { casosWhatsApp } from './casos-whatsapp.ts';

const codigo = readFileSync(
  new URL('../scripts/apps-script/lista-de-espera.gs', import.meta.url),
  'utf8',
);

type Saida = { conteudo: string; tipo?: string };

function criarAmbiente({ travaLivre = true } = {}) {
  const linhas: unknown[][] = [];
  let abaCriada = false;

  const intervalo = {
    setFontWeight: () => intervalo,
    setNumberFormat: () => intervalo,
  };
  const aba = {
    appendRow(linha: unknown[]) {
      linhas.push(linha);
      return aba;
    },
    getLastRow: () => linhas.length,
    setFrozenRows: () => aba,
    getRange: () => intervalo,
  };
  const planilha = {
    getSheetByName: (nome: string) => (abaCriada && nome === 'Inscrições' ? aba : null),
    insertSheet: (nome: string) => {
      assert.equal(nome, 'Inscrições');
      abaCriada = true;
      return aba;
    },
    setSpreadsheetTimeZone: (fuso: string) => assert.equal(fuso, 'America/Sao_Paulo'),
  };
  const cache = new Map<string, string>();

  const contexto = vm.createContext({
    SpreadsheetApp: { getActiveSpreadsheet: () => planilha },
    CacheService: {
      getScriptCache: () => ({
        get: (chave: string) => cache.get(chave) ?? null,
        put: (chave: string, valor: string) => void cache.set(chave, valor),
      }),
    },
    LockService: {
      getScriptLock: () => ({ tryLock: () => travaLivre, releaseLock: () => {} }),
    },
    ContentService: {
      MimeType: { JSON: 'JSON', TEXT: 'TEXT' },
      createTextOutput(conteudo: string) {
        const saida = {
          conteudo,
          tipo: 'TEXT',
          setMimeType(tipo: string) {
            saida.tipo = tipo;
            return saida;
          },
        };
        return saida;
      },
    },
    HtmlService: {
      createHtmlOutput(conteudo: string) {
        const saida = {
          conteudo,
          tipo: 'HTML',
          setTitle: () => saida,
          addMetaTag: () => saida,
        };
        return saida;
      },
    },
  });
  vm.runInContext(codigo, contexto);

  // e.parameter de um POST de formulário: cada campo como texto
  const enviar = (campos: Record<string, string>): Saida =>
    contexto.doPost({
      parameter: campos,
      parameters: Object.fromEntries(Object.entries(campos).map(([k, v]) => [k, [v]])),
      postData: {
        type: 'application/x-www-form-urlencoded',
        contents: new URLSearchParams(campos).toString(),
      },
      queryString: '',
      contextPath: '',
    });

  return { contexto, linhas, enviar };
}

const inscricao = {
  nome: 'Ana Souza',
  whatsapp: '(41) 99999-9999',
  email: 'ANA@Email.com',
  origem: 'hero',
  utm_source: 'instagram',
  utm_medium: 'bio',
  utm_campaign: '',
  utm_content: '',
  utm_term: '',
  pagina: 'https://marcelozotti.com.br/curso/',
  referencia: 'https://l.instagram.com/',
  mensagem: '', // a isca, vazia como chega de gente de verdade
  js: '1',
};

const json = (saida: Saida) => {
  assert.equal(saida.tipo, 'JSON');
  return JSON.parse(saida.conteudo);
};

test('normalizarWhatsApp_ do script chega ao mesmo resultado que o site', () => {
  const { contexto } = criarAmbiente();
  for (const [entrada, esperado] of casosWhatsApp) {
    assert.equal(contexto.normalizarWhatsApp_(entrada), esperado, `entrada: "${entrada}"`);
  }
});

test('inscrição válida cria o cabeçalho e grava cada dado na sua coluna', () => {
  const { linhas, enviar } = criarAmbiente();
  const resposta = json(enviar(inscricao));

  assert.deepEqual(resposta, { ok: true });
  assert.equal(linhas.length, 2);
  const [cabecalho, linha] = linhas;
  assert.equal(linha.length, cabecalho.length);
  const coluna = (nome: string) => linha[cabecalho.indexOf(nome)];
  assert.equal(Object.prototype.toString.call(coluna('Data')), '[object Date]');
  assert.equal(coluna('Nome'), 'Ana Souza');
  assert.equal(coluna('WhatsApp'), "'5541999999999");
  assert.equal(coluna('Link WhatsApp'), 'https://wa.me/5541999999999');
  assert.equal(coluna('E-mail'), 'ana@email.com');
  assert.equal(coluna('Origem'), 'hero');
  assert.equal(coluna('utm_source'), 'instagram');
  assert.equal(coluna('utm_medium'), 'bio');
  assert.equal(coluna('Página'), 'https://marcelozotti.com.br/curso/');
  assert.equal(coluna('Referência'), 'https://l.instagram.com/');
});

// A isca como o formulário a escreve (src/components/curso/Formulario.astro): nome do campo e
// texto do rótulo. Assim os testes conferem que o site e o script falam do mesmo campo.
const formulario = readFileSync(
  new URL('../src/components/curso/Formulario.astro', import.meta.url),
  'utf8',
);
const blocoIsca = formulario.match(/class="lista__isca"[\s\S]*?<\/div>/)?.[0] ?? '';
const isca = {
  nome: blocoIsca.match(/name="([^"]+)"/)?.[1] ?? '',
  rotulo: blocoIsca.match(/<label[^>]*>([^<]+)<\/label>/)?.[1].trim() ?? '',
};

test('a isca do formulário, preenchida, responde sucesso sem gravar', () => {
  const { linhas, enviar } = criarAmbiente();
  assert.ok(isca.nome, 'isca não encontrada no formulário');
  assert.deepEqual(json(enviar({ ...inscricao, [isca.nome]: 'spam' })), { ok: true });
  assert.equal(linhas.length, 0);
});

// O preenchimento automático do navegador (e o do navegador do Instagram) completa até campo
// escondido, quando reconhece o nome ou o rótulo. Uma isca com cara de "empresa" seria preenchida
// para quem tem empresa salva no perfil, e a inscrição sumiria sem aviso.
test('a isca não tem nome nem rótulo que o navegador preenche sozinho', () => {
  const reconheciveis =
    /empresa|company|organiza|nome|name|e-?mail|telefone|phone|whats|celular|endere|address|cep|cidade|city|estado|pa[ií]s|country/i;
  assert.doesNotMatch(isca.nome, reconheciveis);
  assert.doesNotMatch(isca.rotulo, reconheciveis);
});

test('campo "empresa" preenchido pelo navegador não descarta a inscrição', () => {
  const { linhas, enviar } = criarAmbiente();
  assert.deepEqual(json(enviar({ ...inscricao, empresa: 'Loja X' })), { ok: true });
  assert.equal(linhas.length, 2); // cabeçalho + a inscrição
});

test('o mesmo WhatsApp enviado de novo em seguida não vira linha nova', () => {
  const { linhas, enviar } = criarAmbiente();
  enviar(inscricao);
  assert.deepEqual(json(enviar({ ...inscricao, whatsapp: '+55 41 99999-9999' })), { ok: true });
  assert.equal(linhas.length, 2); // cabeçalho + 1 inscrição
});

test('dados inválidos respondem erro sem gravar', () => {
  const { linhas, enviar } = criarAmbiente();
  assert.deepEqual(json(enviar({ ...inscricao, whatsapp: '123' })), { ok: false, erro: 'dados' });
  assert.deepEqual(json(enviar({ ...inscricao, email: 'ana@email' })), { ok: false, erro: 'dados' });
  assert.deepEqual(json(enviar({ ...inscricao, nome: ' ' })), { ok: false, erro: 'dados' });
  assert.equal(linhas.length, 0);
});

test('texto que começa com = + - ou @ não vira fórmula na planilha', () => {
  const { linhas, enviar } = criarAmbiente();
  enviar({ ...inscricao, nome: '=HYPERLINK("x")', utm_campaign: '+teste', referencia: '@x' });
  const [cabecalho, linha] = linhas;
  const coluna = (nome: string) => linha[cabecalho.indexOf(nome)];
  assert.equal(coluna('Nome'), `'=HYPERLINK("x")`);
  assert.equal(coluna('utm_campaign'), "'+teste");
  assert.equal(coluna('Referência'), "'@x");
});

test('planilha ocupada responde erro para a pessoa tentar de novo, sem gravar', () => {
  const { linhas, enviar } = criarAmbiente({ travaLivre: false });
  assert.equal(json(enviar(inscricao)).ok, false);
  assert.equal(linhas.length, 0);
});

test('sem JavaScript a resposta é uma página que leva ao obrigado (ou de volta, se der erro)', () => {
  const { linhas, enviar } = criarAmbiente();
  const { js, ...semJs } = inscricao;

  const sucesso = enviar(semJs);
  assert.equal(sucesso.tipo, 'HTML');
  assert.match(sucesso.conteudo, /href="https:\/\/marcelozotti\.com\.br\/curso\/obrigado\/"/);
  assert.match(sucesso.conteudo, /<base target="_top">/);
  assert.equal(linhas.length, 2);

  const erro = enviar({ ...semJs, whatsapp: '123' });
  assert.match(erro.conteudo, /href="https:\/\/marcelozotti\.com\.br\/curso\/#inscricao"/);
});
