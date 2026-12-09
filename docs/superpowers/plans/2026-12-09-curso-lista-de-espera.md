# Lista de espera do curso: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Páginas `/curso/` (lista de espera com formulário) e `/curso/obrigado/` (leva ao grupo do WhatsApp) no site atual, gravando cada inscrição numa Planilha Google.

**Architecture:** Duas páginas Astro estáticas que reaproveitam tokens, `luz.css`, `movimento.css`, placas e scripts do site. O formulário envia por `fetch` (ou POST nativo, sem JS) para um Google Apps Script publicado como app da Web, ligado à planilha. As regras de validação ficam em funções puras testadas com `node --test`.

**Tech Stack:** Astro 7, TypeScript, CSS puro, Google Apps Script, `node:test` (Node 24, sem dependência nova), sharp (já instalado).

**Spec:** `docs/superpowers/specs/2026-12-09-curso-lista-de-espera-design.md`

## Global Constraints

- Mesmo visual do site: só cores da paleta (+ degradê do ML na palavra "Mercado Livre"), luz a 67,5°, cortes a 45°, Manrope + JetBrains Mono, **um único foco laranja por tela**, nunca texto branco sobre laranja chapado.
- Sem promessa de resultado ou faturamento; sem "segredo", "dinheiro fácil", "garantido"; sem números ou escassez inventados.
- Mobile first: conferir em 390, 768 e 1440 px. Imagens entregues ≤ ~300 KB. Conteúdo visível sem JS. `prefers-reduced-motion` respeitado. Português do Brasil.
- Nenhum dado pessoal na URL. Nenhum segredo no código (repositório público).
- **Sem commit nem push**: todo push na `main` publica. Commit só quando o usuário pedir.
- A página da mentoria (`/`) não muda de comportamento nem de visual.
- Textos com dado pendente de confirmação levam o comentário `// PENDENTE:` em `src/conteudo/curso.ts`.

## Review Focus

1. WhatsApp digitado com `+55`, `0` na frente, espaços ou DDD 55: deve virar `55DDDNÚMERO` sem confundir DDD 55 com o código do país (testes na Task 1 e na Task 2).
2. Rede lenta ou Apps Script demorando (primeira execução): a pessoa vê "Enviando…", depois erro claro se passar de 12 s, e pode reenviar sem duplicar linha (anti-duplicidade de 10 min, teste na Task 2).
3. JavaScript desligado: o formulário ainda grava (POST nativo) e a resposta leva ao obrigado (teste de resposta HTML na Task 2; atributos `action`, `method` e `name` conferidos na Task 4).
4. Visita direta a `/curso/obrigado/` ou em outra aba: título genérico "Falta só um passo." sem quebrar (verificação na Task 6).
5. Links pendentes vazios em produção: o formulário mostra erro em vez de fingir que enviou, e `/curso/` fica fora do sitemap (Tasks 3 e 4).
6. Nome com `=`, `+`, `-` ou `@` no começo não pode virar fórmula na planilha (teste na Task 2).
7. Dois formulários na mesma página: nenhum `id` duplicado, cada rótulo ligado ao seu campo (verificação na Task 5).

---

### Task 1: Regras do formulário (funções puras) e configuração

**Files:**
- Create: `src/scripts/lista-regras.ts`
- Create: `tests/casos-whatsapp.ts` (casos compartilhados com a Task 2)
- Create: `tests/lista-regras.test.ts`
- Modify: `src/config/site.ts` (constantes novas no fim do bloco de configuração)
- Modify: `package.json` (script `"test": "node --test \"tests/**/*.test.ts\""`)

**Interfaces:**
- Produces (`src/scripts/lista-regras.ts`):
  - `apenasDigitos(texto: string): string`
  - `normalizarWhatsApp(texto: string): string | null` → `'55' + DDD + número` (12 ou 13 dígitos) ou `null`
  - `mascararWhatsApp(texto: string): string` → máscara progressiva `(41) 99999-9999` / `(41) 3333-4444`; com `55` + 10/11 dígitos, prefixa `+55 `
  - `nomeValido(texto: string): boolean` (2+ caracteres sem espaços nas pontas e pelo menos uma letra)
  - `emailValido(texto: string): boolean` (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`)
  - `primeiroNome(texto: string): string` (primeira palavra, inicial maiúscula e o resto minúsculo)
  - `CHAVES_UTM = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'] as const`
  - `lerUtms(busca: string): Partial<Record<(typeof CHAVES_UTM)[number], string>>` (valores com `trim`, até 150 caracteres)
- Produces (`src/config/site.ts`):
  - `PLANILHA_URL = ''` (PENDENTE), `GRUPO_WHATSAPP_URL = ''` (PENDENTE), `INSTAGRAM_URL = 'https://www.instagram.com/marcelozotti_/'`
  - `CURSO_PRONTO: boolean` = os dois links preenchidos
- Produces (`tests/casos-whatsapp.ts`): `export const casosWhatsApp: [entrada: string, esperado: string | null][]`

Regra de `normalizarWhatsApp`: tira não dígitos; com 12 ou 13 dígitos começando por `55`, tira o `55`; tira zeros à esquerda; aceita 10 dígitos ou 11 dígitos com `9` logo depois do DDD; DDD sem `0` (11 a 99).

- [ ] **Step 1: Escrever os casos e os testes**

`tests/casos-whatsapp.ts`:
```ts
export const casosWhatsApp: [string, string | null][] = [
  ['(41) 99999-9999', '5541999999999'],
  ['+55 41 99999-9999', '5541999999999'],
  ['5541999999999', '5541999999999'],
  ['041 99999-9999', '5541999999999'],
  ['(41) 3333-4444', '554133334444'],
  ['41 9962-6962', '554199626962'],
  ['55 99999-8888', '5555999998888'], // DDD 55 (RS), não é o código do país
  ['(01) 99999-9999', null],
  ['(41) 89999-9999', null],
  ['9999-9999', null],
  ['(41) 99999-99999', null],
  ['', null],
];
```

`tests/lista-regras.test.ts` (com `node:test` e `node:assert/strict`, importando `../src/scripts/lista-regras.ts`):
- `normalizarWhatsApp` passa em todos os `casosWhatsApp`.
- `mascararWhatsApp('41999999999') === '(41) 99999-9999'`; `('4133334444') === '(41) 3333-4444'`; `('41') === '(41'`; `('419') === '(41) 9'`; `('5541999999999') === '+55 (41) 99999-9999'`; `('419999999999999') === '(41) 99999-9999'` (corta o excesso).
- `nomeValido('Ana') === true`; `('Jo') === true`; `(' A ') === false`; `('12') === false`.
- `emailValido('ana@email.com') === true`; `('ana@email') === false`; `('ana email.com') === false`; `('ana@email.c') === false`.
- `primeiroNome('  ana   maria ') === 'Ana'`; `('JOÃO silva') === 'João'`; `('') === ''`.
- `lerUtms('?utm_source=ig&utm_medium=paid&x=1')` é `{ utm_source: 'ig', utm_medium: 'paid' }`; `lerUtms('')` é `{}`.

- [ ] **Step 2: Rodar e ver falhar**

Run: `npm test`
Expected: FAIL (módulo `lista-regras.ts` não existe)

- [ ] **Step 3: Implementar `src/scripts/lista-regras.ts`, as constantes em `site.ts` e o script `test`**

- [ ] **Step 4: Rodar e ver passar**

Run: `npm test`
Expected: todos os testes passam

---

### Task 2: Apps Script da planilha e passo a passo

**Files:**
- Create: `scripts/apps-script/lista-de-espera.gs`
- Create: `docs/planilha-lista-de-espera.md`
- Create: `tests/apps-script.test.ts`

**Interfaces:**
- Consumes: `casosWhatsApp` (Task 1) para provar que a normalização do servidor é igual à do site.
- Produces (no `.gs`, funções globais): `doPost(e)`, `doGet()`, `normalizarWhatsApp_(texto)`.
- Campos recebidos (nomes exatos, usados pela Task 4): `nome`, `whatsapp`, `email`, `origem`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `pagina`, `referencia`, `empresa` (isca), `js` (`'1'` quando enviado por JavaScript).
- Aba `Inscrições`, cabeçalho: `Data`, `Nome`, `WhatsApp`, `Link WhatsApp`, `E-mail`, `Origem`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `Página`, `Referência`.
- Resposta com `js=1`: JSON `{"ok":true}` ou `{"ok":false,"erro":"dados"}`. Sem `js`: HTML com link para `https://marcelozotti.com.br/curso/obrigado/` (sucesso) ou para `https://marcelozotti.com.br/curso/` (erro), com `<base target="_top">`.

Comportamento do `doPost`: isca preenchida → responde sucesso sem gravar; dados inválidos → erro sem gravar; mesmo WhatsApp gravado há menos de 10 min (`CacheService`, 600 s) → sucesso sem gravar; senão grava com `LockService` (espera até 10 s). `Data` é um `Date` (a planilha recebe o fuso `America/Sao_Paulo` ao criar o cabeçalho). WhatsApp gravado como texto (`'` na frente). Qualquer texto que comece com `=`, `+`, `-` ou `@` ganha `'` na frente. Textos cortados em 150 caracteres.

- [ ] **Step 1: Escrever `tests/apps-script.test.ts`**

Carrega o `.gs` com `node:vm` num contexto com dublês de `SpreadsheetApp` (aba em memória com `appendRow`, `getLastRow`, `setFrozenRows`, `getRange().setFontWeight()`), `CacheService`, `LockService`, `ContentService` (`createTextOutput(t).setMimeType()`, `MimeType.JSON`) e `HtmlService` (`createHtmlOutput(h)`). Testes:
- `normalizarWhatsApp_` passa em todos os `casosWhatsApp`.
- inscrição válida (`nome: 'Ana Souza'`, `whatsapp: '(41) 99999-9999'`, `email: 'ANA@Email.com'`, `origem: 'hero'`, `js: '1'`) → cabeçalho + 1 linha; `linha[1] === 'Ana Souza'`, `linha[2] === "'5541999999999"`, `linha[3] === 'https://wa.me/5541999999999'`, `linha[4] === 'ana@email.com'`, `linha[5] === 'hero'`; resposta JSON `{ ok: true }`.
- isca (`empresa: 'x'`) → nenhuma linha; resposta `{ ok: true }`.
- mesmo WhatsApp duas vezes → 1 linha só.
- `whatsapp: '123'` → nenhuma linha; resposta `{ ok: false, erro: 'dados' }`.
- `nome: '=HYPERLINK("x")'` → `linha[1]` começa com `'=`.
- sem `js` → resposta HTML contendo `/curso/obrigado/`.

- [ ] **Step 2: Rodar e ver falhar**

Run: `npm test`
Expected: FAIL (arquivo `.gs` não existe)

- [ ] **Step 3: Implementar `scripts/apps-script/lista-de-espera.gs`**

- [ ] **Step 4: Rodar e ver passar**

Run: `npm test`
Expected: todos os testes passam (Task 1 e Task 2)

- [ ] **Step 5: Escrever `docs/planilha-lista-de-espera.md`**

Passo a passo para quem não programa: criar a planilha → Extensões › Apps Script → colar o arquivo → Implantar › Nova implantação › App da Web, "Executar como: eu", "Quem pode acessar: qualquer pessoa" → autorizar → copiar o link `.../exec` → colar em `PLANILHA_URL` (`src/config/site.ts`) → testar abrindo o link (deve mostrar "Lista de espera: ok") → como atualizar (Gerenciar implantações › editar › nova versão, o link não muda). Inclui: onde colar o link do grupo, o limite de 1.024 pessoas por grupo e marcar `generate_lead` como evento principal no GA4.

---

### Task 3: Layout, sitemap e fotos

**Files:**
- Modify: `src/layouts/Base.astro` (prop `indexar?: boolean`, padrão `true`; `false` → `<meta name="robots" content="noindex, nofollow">`)
- Modify: `src/pages/sitemap.xml.ts` (inclui `'/curso/'` só se `CURSO_PRONTO`)
- Modify: `scripts/preparar-assets.mjs` (2 recortes novos + filtro opcional por nome: `npm run assets -- curso` processa só destinos que contêm `curso`)
- Create (gerados): `src/assets/fotos/curso-marcelo-galpao.jpg`, `src/assets/fotos/curso-marcelo-escritorio.jpg`

Recortes:
- `VISITA_BRAZOTTI-31.jpg` (4032×6048) → `curso-marcelo-galpao.jpg`: 4:5, `{ left: 0, top: 0, width: 4032, height: 5040 }`, largura 1200, qualidade 80.
- `VISITA_BRAZOTTI-122.jpg` (6048×4032) → `curso-marcelo-escritorio.jpg`: 5:4, `{ left: 1000, top: 0, width: 5040, height: 4032 }`, largura 1200, qualidade 80.

- [ ] **Step 1: Implementar as três mudanças e rodar `npm run assets -- curso`**

Expected: imprime só `foto  curso-marcelo-galpao.jpg` e `foto  curso-marcelo-escritorio.jpg`; `git status` não mostra as fotos antigas alteradas.

- [ ] **Step 2: Conferir as fotos geradas**

Abrir as duas imagens: rosto no terço de cima, nenhuma pessoa além do Marcelo, cada arquivo ≤ 300 KB.

- [ ] **Step 3: Build**

Run: `npm run build`
Expected: build sem erro; `dist/sitemap.xml` sem `/curso/` (links pendentes vazios).

---

### Task 4: Formulário (componente + comportamento)

**Files:**
- Create: `src/components/ui/BotaoAcao.astro`
- Create: `src/components/curso/Formulario.astro`
- Create: `src/scripts/lista.ts`

**Interfaces:**
- Consumes: Task 1 (`lista-regras.ts`, `PLANILHA_URL`), `registrar(evento, parametros)` de `src/scripts/medir.ts`.
- Produces:
  - `BotaoAcao.astro` props: `href?: string` (vira `<a>`; sem `href`, vira `<button>`), `tipo?: 'button' | 'submit'` (padrão `'submit'` quando é botão), `novaAba?: boolean`, `desativado?: boolean`, `class?: string`; slot padrão = texto, slot `icone` opcional. Mesmo visual de `.botao--acao` do `BotaoWhatsApp` (altura 60 px, `botao-luz`).
  - `Formulario.astro` props: `origem: 'hero' | 'final'`, `id: string` (âncora do `<form>`: `inscricao` no hero, `inscricao-final` no fim), `titulo?: string`. IDs internos prefixados pelo `id` (`${id}-nome` etc.).
  - `<form class="lista placa placa--acesa" action={PLANILHA_URL} method="post" data-lista novalidate>` com `name` igual aos campos da Task 2; isca `empresa` fora da tela (`aria-hidden`, `tabindex="-1"`, `autocomplete="off"`); região de status `role="status"` (`aria-live="polite"`); mensagens por campo ligadas com `aria-describedby`.
  - Eventos: `registrar('generate_lead', { origem, formulario: 'lista-espera-curso' })` no sucesso.
  - `sessionStorage`: `lista:utm` (JSON das UTMs da primeira página da sessão) e `lista:nome` (primeiro nome, lido pela Task 6).

Comportamento de `lista.ts`: máscara no campo WhatsApp ao digitar; no envio valida os três campos e mostra as mensagens "Digite seu nome.", "Digite um WhatsApp com DDD, como (41) 99999-9999." e "Digite um e-mail válido, como nome@email.com.", focando o primeiro campo inválido; preenche os ocultos (`js=1`, UTMs, `pagina`, `referencia`); botão vira "Enviando…" e fica bloqueado; `fetch` POST com `URLSearchParams` e `AbortController` de 12 s. Sucesso = resposta `ok` e JSON sem `ok:false`; aí grava `lista:nome`, registra o evento e vai para `/curso/obrigado/`. Falha → status "Não conseguimos enviar agora. Confira sua internet e tente de novo." e o botão volta. `PLANILHA_URL` vazio: em `import.meta.env.DEV` simula sucesso após 600 ms (com aviso no console); em produção mostra a mensagem de falha.

- [ ] **Step 1: Implementar os três arquivos**
- [ ] **Step 2: Verificar no navegador (depois da Task 5 montar a página)** — enviar vazio mostra as 3 mensagens e foca o nome; WhatsApp `41999999999` vira `(41) 99999-9999`; envio válido em dev vai para `/curso/obrigado/`; o HTML do formulário tem `action`, `method="post"` e `name` em todos os campos.

---

### Task 5: Página `/curso/`

**Files:**
- Create: `src/conteudo/curso.ts` (todos os textos; exata cópia do spec, seção 6, e das decisões abaixo)
- Create: `src/components/curso/Topo.astro`, `Hero.astro`, `Dores.astro`, `Conta.astro`, `Modulos.astro`, `Marcelo.astro`, `Fundador.astro`, `Faq.astro`, `Final.astro`, `Rodape.astro`, `BotaoFlutuante.astro`
- Create: `src/pages/curso/index.astro`

**Interfaces:**
- Consumes: `Formulario` e `BotaoAcao` (Task 4), `PlacaDado`, `SimboloIlimita`, `formatarReais` (`src/conteudo/causa.ts`), fotos da Task 3, classes globais (`container`, `placa`, `placa--acesa`, `feixe`, `rotulo`, `rotulo-digita`, `numero`, `holofote`, `marca-ml`, `visualmente-oculto`, `[data-revelar]`).
- Página: `<Base titulo="Do Zero às Primeiras Vendas no Mercado Livre · Lista de espera | Marcelo Zotti" descricao="Curso passo a passo para começar a vender no Mercado Livre com Marcelo Zotti, empresário que vende lá todos os dias. Entre na lista de espera e garanta a condição de fundador.">`.

Textos fixados (vão para `curso.ts`):
- Hero: selo "Lista de espera · Turma de fundadores"; H1 "Do zero às primeiras vendas no Mercado Livre." ("Mercado Livre" com `marca-ml`); apoio "O passo a passo de quem vende lá todos os dias, do produto certo ao primeiro pedido despachado. Entre na lista e garanta a condição de fundador."; título do formulário "Entre na lista de espera"; botão "Quero entrar na lista"; nota "Grátis · leva 20 segundos · sem spam"; privacidade "Seus dados ficam só com a equipe do Marcelo e servem apenas para avisos sobre o curso."; placas `4 · módulos`, `16 · aulas + bônus`, `1 · tarefa por aula`, `600 mil+ · pedidos na operação do Marcelo` (PENDENTE; alternativa `6+ · anos vendendo em marketplaces`).
- Dores: rótulo "Para quem é"; título "Você quer vender no Mercado Livre, mas ainda não sabe por onde começar?"; itens "Não sabe se dá para começar no CPF ou se precisa abrir MEI ou empresa.", "Não sabe onde comprar produto sem pagar caro demais.", "Tem medo de vender no prejuízo por não saber calcular tarifa, frete e imposto.", "Já anunciou, mas o anúncio não aparece na busca ou não vende."; franqueza "Não é para quem procura dinheiro fácil. É para quem quer aprender a vender do jeito certo, com método e pé no chão."
- Conta: rótulo "Antes do primeiro estoque"; título "Comprar por R$ 50 e vender por R$ 70 não é R$ 20 de lucro."; apoio "Antes do lucro, saem tarifa, frete, impostos, embalagem, operação e publicidade. Um exemplo do curso:"; extrato de R$ 100: custo do produto 40; envio (produto de 1 kg) 16,85; tarifa do ML 12% + impostos 8% + operação 5% + publicidade 5% = 30; embalagem 2; sobra 11,15 ("11,2% do preço"); nota "Exemplo da aula 8. Cada produto tem a sua conta, e o curso ensina você a fazer a sua antes de comprar."
- Módulos: rótulo "O caminho"; título "4 módulos, do primeiro passo ao primeiro pedido despachado."; apoio "Cada aula termina com uma tarefa prática. Você sai de cada módulo com algo pronto."; módulos e aulas exatamente como no spec (seção 6), aulas numeradas 01–16 e "Bônus" no Decola; "Você sai com": 01 "Sua conta criada e o formato da empresa decidido.", 02 "Um produto validado e o preço calculado.", 03 "Seu anúncio no ar, no nível Profissional.", 04 "Uma rotina para vender, despachar e cuidar da reputação."
- Marcelo: rótulo "Quem ensina"; título "Empresário que ensina o que faz. Não guru."; texto (PENDENTE, slide 2) "Depois de 18 anos na indústria farmacêutica, o Marcelo abriu a Brazotti Distribuidora nos fundos de casa, durante a pandemia." / "Hoje a Brazotti é a maior distribuidora especializada em conexões hidráulicas do Mercado Livre e da Shopee, com loja oficial nas duas plataformas." / "No curso, ele ensina o que aplica todos os dias na própria operação."; números `600 mil+ · pedidos realizados` (PENDENTE), `6+ · anos vendendo em marketplaces`, `2 · lojas oficiais, no Mercado Livre e na Shopee` (PENDENTE).
- Fundador (PENDENTE inteiro): rótulo "Turma de fundadores"; título "Quem entra agora, entra primeiro."; apoio "A primeira turma tem uma condição especial, só para quem estiver na lista quando as inscrições abrirem."; benefícios "Condição de fundador" / "A melhor condição que o curso vai ter, só para a primeira turma.", "Acesso antes de todo mundo" / "As inscrições abrem primeiro no grupo, antes de qualquer anúncio.", "Bônus de fundador" / "Um bônus exclusivo da primeira turma, revelado no grupo."; passos 01 "Deixe seu nome, WhatsApp e e-mail.", 02 "Entre no grupo de espera no WhatsApp. É só de avisos.", 03 "Na abertura, você recebe a condição de fundador antes de todo mundo."; botão "Quero entrar na lista" (`href="#inscricao-final"`).
- FAQ: as 6 perguntas e respostas do spec (seção 6, bloco 7) com estes textos: "Quando o curso abre?" / "Em breve. A data sai primeiro no grupo de espera, junto com a condição de fundador."; "Quanto vai custar?" / "O valor será apresentado na abertura. Quem está na lista recebe a condição de fundador antes de todo mundo."; "Preciso ter CNPJ para começar?" / "Não necessariamente. O módulo 1 compara CPF, MEI e LTDA e mostra quando cada um faz sentido. Para decidir o seu caso, converse também com um contador."; "Preciso já ter um produto para vender?" / "Não. O módulo 2 mostra onde encontrar fornecedores, como escolher o produto e como calcular o preço antes de comprar estoque."; "Já vendo no Mercado Livre. O curso serve para mim?" / "Se você ainda tem poucas vendas e quer arrumar a base (produto, preço, anúncio e operação), serve. Se já tem uma operação rodando e quer acompanhamento individual, a mentoria do Marcelo é o caminho mais indicado."; "Entrar na lista tem custo? Vou receber spam?" / "Não. A lista e o grupo são gratuitos. O grupo é só de avisos: só a equipe envia mensagens, e você pode sair quando quiser." (PENDENTE: grupo só de administradores).
- Final: rótulo "Lista de espera"; título "Garanta seu lugar na turma de fundadores."; resumo `4 módulos · 16 aulas + bônus · 1 tarefa por aula`; apoio "Leva 20 segundos. Na próxima tela, você entra no grupo."; `Formulario origem="final" id="inscricao-final"`.
- Rodapé: assinatura do logo (≥ 280 px), "Conteúdo educativo. Não há promessa de resultado ou faturamento.", "Seus dados são usados só para avisos sobre o curso e não são compartilhados.", "© {ano} Marcelo Zotti", crédito "Feito com amor" da Ilimita (como no rodapé atual). Marcado com `data-rodape`.
- Topo: só o símbolo MZ (não é link), como `Cabecalho.astro`.
- Botão flutuante (só < 768 px): "Quero entrar na lista", `href="#inscricao-final"`; aparece depois do hero; some quando `.curso-hero`, `.lista`, `.botao--acao` ou `[data-rodape]` estão na tela (mesma lógica de `BotaoFlutuante.astro`); começa escondido (sem JS, não aparece).

- [ ] **Step 1: Escrever `curso.ts`, os componentes e a página** (seguindo o ritmo de luz do spec e os padrões visuais do hero e das seções da mentoria)
- [ ] **Step 2: Abrir `/curso/` no preview em 390, 768 e 1440 px**: nada cortado, sem rolagem lateral, um único botão laranja por tela, sem `id` duplicado (`document.querySelectorAll('[id]')`), console sem erros.
- [ ] **Step 3: Rodar a verificação da Task 4 (Step 2)**

---

### Task 6: Página `/curso/obrigado/`

**Files:**
- Create: `src/pages/curso/obrigado.astro`

**Interfaces:**
- Consumes: `GRUPO_WHATSAPP_URL`, `INSTAGRAM_URL`, `BotaoAcao`, `IconeWhatsApp`, `registrar`, `sessionStorage['lista:nome']`.
- `<Base indexar={false} titulo="Falta só um passo · Lista de espera | Marcelo Zotti">`.

Textos: rótulo "Inscrição confirmada" (com ícone de check); H1 "Falta só um passo." (com JS e nome salvo: "Falta só um passo, Ana."); progresso em 2 etapas ("Inscrição" concluída, "Grupo" pendente); texto "A data de abertura e a condição de fundador saem primeiro no grupo. Entre agora para não perder o aviso."; botão "Entrar no grupo do WhatsApp" (nova aba; clique registra `entrar_grupo` com `{ origem: 'obrigado' }`); nota "O grupo é só de avisos: só a equipe envia mensagens."; rodapé discreto "Enquanto isso, acompanhe o Marcelo no Instagram: @marcelozotti_". Com `GRUPO_WHATSAPP_URL` vazio: botão desativado "Link do grupo em breve".

- [ ] **Step 1: Implementar**
- [ ] **Step 2: Verificar** — vindo do formulário mostra o nome; aberta direto mostra "Falta só um passo."; `<meta name="robots" content="noindex, nofollow">` presente; 390 / 768 / 1440 px sem cortes.

---

### Task 7: Verificação final

- [ ] **Step 1:** `npm test` → tudo passa.
- [ ] **Step 2:** `npm run build` → sem erro; `dist/curso/index.html` e `dist/curso/obrigado/index.html` existem; `dist/sitemap.xml` sem `/curso/`.
- [ ] **Step 3:** `/` (mentoria) abre igual a antes (hero e rodapé conferidos no preview).
- [ ] **Step 4:** Peso: imagens entregues em `/curso/` ≤ ~300 KB cada (aba de rede do preview).
- [ ] **Step 5:** Com "reduzir movimento" (`prefers-reduced-motion`) e sem JS, o conteúdo das duas páginas aparece inteiro.
