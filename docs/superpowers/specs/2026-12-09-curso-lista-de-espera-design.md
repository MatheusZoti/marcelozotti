# Desenho: lista de espera do curso "Do Zero às Primeiras Vendas no Mercado Livre"

> Status: aguardando aprovação · 09/12/2026
> Fontes: pedido do usuário, os 4 decks do curso no Figma (módulos 1 a 4), o site atual (`src/`), `CLAUDE.md` e o brand book (via `docs/PLANEJAMENTO.md`).

## 1. Intenção

O curso ainda não está à venda. Antes da abertura, a ideia é juntar interessados num **grupo de espera no WhatsApp**, com uma **condição especial para fundadores** como motivo para entrar agora. A página capta o contato (nome, WhatsApp e e-mail), grava na planilha e leva a pessoa para a página de obrigado, que tem um único trabalho: fazer a pessoa entrar no grupo.

Quando o curso abrir, uma VSL vai vender direto. Ela vai ocupar **o mesmo endereço** desta página, para que anúncios, links da bio e campanhas continuem valendo.

Tráfego esperado: anúncios (Instagram/Meta e Google) e bio do Instagram, quase tudo no celular.

## 2. Metas, não metas e anti-metas

**Metas**
- Muita gente de quem chega deixando o contato: formulário curto, já no topo e repetido no fim.
- Muita gente de quem se inscreve entrando no grupo: a página de obrigado tem um passo só.
- Cada inscrição chega na planilha com a origem (UTMs e qual formulário foi usado).
- Medição: evento `generate_lead` (GA4 + dataLayer) no envio, a página de obrigado como conversão de destino e evento de clique no grupo.

**Não metas (agora)**
- Vender, mostrar preço, checkout, VSL.
- Disparo automático de e-mail ou WhatsApp.
- Pixel da Meta e GTM: já são pendência do site inteiro (`GTM_ID` em `config/site.ts`); os eventos já saem no dataLayer para quando entrarem.

**Anti-metas (seria um fracasso mesmo funcionando)**
- Prometer vendas ou faturamento, usar "segredo", "dinheiro fácil", "garantido" (brand book).
- Escassez ou números falsos: contador de inscritos inventado, cronômetro sem data real, "últimas vagas" sem limite real.
- Uma página longa como a da mentoria.
- Perder inscrição em silêncio (o formulário "parece" enviar, mas não grava).
- Dados pessoais na URL.

## 3. Restrições

- Mesmo projeto Astro (estático). **Todo push na `main` vai ao ar** (GitHub Actions → branch `deploy` → Hostinger).
- Mesmo visual do site: tokens, `luz.css`, `movimento.css`, placas de vidro, feixes a 67,5°, cortes a 45°, números em JetBrains Mono, **um único foco laranja por tela** e nunca texto branco sobre laranja chapado.
- Repositório público: nenhum segredo no código. O link do Apps Script fica visível no HTML, o que é aceitável (ele só aceita gravar linhas novas).
- Mobile first (390 / 768 / 1440), imagens ≤ ~300 KB, conteúdo visível sem JavaScript, `prefers-reduced-motion` respeitado, português do Brasil.
- Brand book: voz didática, próxima, franca e prudente; o rosto do Marcelo como protagonista; cenas reais da operação; fotos com o parceiro ficam de fora (autorização pendente).

## 4. Abordagens consideradas

| Abordagem | Prós | Contras | Decisão |
|---|---|---|---|
| **Páginas no Astro + Google Apps Script gravando na Planilha Google** | Visual 100% da marca, controle total do fluxo e das UTMs, grátis, equipe vê cada inscrição na hora | Exige publicar o script uma vez (passo a passo entregue) | **Escolhida pelo usuário** |
| Google Forms incorporado | Zero código de envio | Visual fora da marca, sem UTMs, sem controle do redirecionamento | Descartada |
| Script PHP na Hostinger | Sem serviço de terceiros | Não roda no `astro dev`, consultar inscrições é pior | Descartada (opção 3) |
| Ferramenta de e-mail/CRM | Automação de mensagens | Hoje não existe nenhuma em uso | Descartada |

## 5. Endereços

- `/curso/`: lista de espera. Indexável e no sitemap (só quando os dois links pendentes estiverem preenchidos).
- `/curso/obrigado/`: obrigado. `noindex` e fora do sitemap.
- O símbolo MZ no topo **não** é link: página de captura sem saídas. O rodapé não tem links para fora além do crédito da Ilimita.

## 6. A página `/curso/` (8 blocos curtos)

Esboço no celular:

```
[símbolo MZ]

 ( LISTA DE ESPERA · TURMA DE FUNDADORES )
 Do zero às primeiras vendas
 no Mercado Livre.                         ← "Mercado Livre" com as cores do ML
 O passo a passo de quem vende lá todos os dias,
 do produto certo ao primeiro pedido despachado.
 ┌─────────────────────────────────┐
 │ Seu nome                        │  formulário numa placa acesa
 │ WhatsApp (com DDD)              │
 │ E-mail                          │
 │ [   Quero entrar na lista    ]  │  ← laranja (único foco)
 │ Grátis · leva 20 segundos       │
 └─────────────────────────────────┘
 [ foto: Marcelo explicando no galpão ]
 [4 módulos] [16 aulas + bônus] [1 tarefa por aula] [600 mil+ pedidos]
```

| # | Bloco | O que faz | Gatilhos |
|---|---|---|---|
| 1 | **Hero com formulário** | Selo "Lista de espera · Turma de fundadores", título com o nome do curso, apoio de uma linha, formulário, foto do Marcelo no galpão e 4 placas de dados em órbita (como o hero da mentoria) | Exclusividade, antecipação, autoridade, especificidade, facilidade |
| 2 | **Você se reconhece?** | 4 situações reais de quem quer começar (CNPJ ou CPF? onde comprar? medo de vender no prejuízo; anúncio que não aparece) + uma linha franca: "Não é para quem procura dinheiro fácil." | Identificação, honestidade (anti-guru) |
| 3 | **A conta que ninguém mostra** | "Comprar por R$ 50 e vender por R$ 70 não é R$ 20 de lucro." e a cascata do slide do módulo 2: de R$ 100 vendidos, sobram R$ 11,15 depois de produto, envio, tarifa, impostos, operação, publicidade e embalagem. Exemplo do curso, não promessa | Curiosidade, prova de método |
| 4 | **O caminho: 4 módulos** | Entender → Analisar → Anunciar → Operar, com as 16 aulas, o bônus do Programa Decola e o que você "sai com" de cada módulo (conta pronta, produto validado e preço calculado, anúncio no nível Profissional, operação pronta para despachar). Placas que acendem em sequência | Especificidade, progresso, compromisso |
| 5 | **Quem ensina** | Foto no escritório da Brazotti. "Empresário que ensina o que faz. Não guru." História do slide 2 (18 anos na indústria farmacêutica, Brazotti nos fundos de casa na pandemia, hoje loja oficial no ML e na Shopee) e números grandes | Autoridade, história, prova |
| 6 | **Condição de fundador** | 3 placas acesas com os benefícios + "como funciona" em 3 passos (inscreva-se → entre no grupo → receba a condição na abertura) + botão que leva ao formulário final | Exclusividade, reciprocidade, urgência real |
| 7 | **Perguntas rápidas** | 6 perguntas em `<details>`: quando abre, quanto custa, precisa de CNPJ, precisa ter produto, serve para quem já vende, o grupo tem custo ou spam | Quebra de objeções |
| 8 | **CTA final** | "Garanta seu lugar na turma de fundadores", resumo em mono (4 módulos · 16 aulas + bônus · 1 tarefa por aula) e o formulário de novo | Urgência, compromisso |
| — | **Rodapé enxuto** | Assinatura do logo, aviso "Conteúdo educativo. Não há promessa de resultado ou faturamento.", nota de privacidade, © e crédito da Ilimita | Confiança |

Extras: no celular, um botão flutuante "Quero entrar na lista" aparece depois do hero e some quando um formulário ou outro botão laranja está na tela (mesma lógica do botão flutuante da mentoria). Ele leva ao formulário final.

Ritmo de luz (como na mentoria): hero no máximo; blocos 2 e 7 apagados; bloco 3 com cara de painel de dados; bloco 4 acende em sequência; bloco 6 aceso; CTA final com o feixe de volta.

### Conteúdo dos módulos (fonte: decks do Figma)

- **01 · Entender** · Plataforma e primeiros passos: Por que vender no Mercado Livre · Como acontece uma venda (e quando o dinheiro cai) · Preparando a empresa e a conta (CPF, MEI ou LTDA) · Bônus: Programa Decola, o atalho oficial para começar.
- **02 · Analisar** · Produto e precificação: Onde encontrar o produto · Como escolher o produto certo · Analisando a concorrência · Quanto custa vender no Mercado Livre · Calculando o preço e aprovando o produto.
- **03 · Anunciar** · Anúncios que vendem: Anúncio profissional, seu melhor vendedor · Títulos e fotos que atraem cliques · Os detalhes que fazem o anúncio vender mais · Criando um anúncio do zero, na prática.
- **04 · Operar** · Gestão e crescimento: As primeiras vendas e as perguntas que viram venda · Vendeu! Do pedido ao despacho sem erros · Sua reputação vale dinheiro · A rotina de um vendedor de sucesso.

Ajustes de texto em relação aos slides: "O Segredo dos Anúncios que Atraem Cliques" vira "Títulos e fotos que atraem cliques" (brand book proíbe "segredo"); "ao vivo" vira "na prática" (o formato do curso ainda não foi informado).

## 7. A página `/curso/obrigado/`

```
[símbolo MZ]
 ✓ INSCRIÇÃO CONFIRMADA
 Falta só um passo, Ana.           ← nome guardado na sessão; sem nome: "Falta só um passo."
 [■■■■■■■■■■□□□□□]  inscrição ✓ · grupo
 A data de abertura e a condição de fundador
 saem primeiro no grupo. Entre agora para não perder.
 [  Entrar no grupo do WhatsApp  ]   ← laranja
 O grupo é só de avisos: só a equipe envia mensagens.
 ─────
 Enquanto isso, acompanhe o Marcelo no Instagram: @marcelozotti_
```

- Sem o link do grupo configurado, o botão aparece desativado como "Link do grupo em breve".
- Clique no grupo registra o evento `entrar_grupo`.
- Funciona sem JavaScript (o nome é só um extra).

## 8. Formulário e planilha

**Campos:** nome, WhatsApp e e-mail, os três obrigatórios. O e-mail entra porque quem não entrar no grupo ainda pode receber o aviso da abertura, e a plataforma do curso vai precisar dele para liberar o acesso.

**Campos ocultos:** `origem` (`hero` ou `final`), `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `pagina`, `referencia` e um campo-isca (`empresa`) escondido de pessoas, para barrar robôs. As UTMs são guardadas na sessão ao chegar, para sobreviverem a um recarregamento.

**Envio com JavaScript (caminho normal)**
1. Valida em português, na hora: nome com 2+ letras; WhatsApp com DDD (10 ou 11 dígitos, aceita "+55"); e-mail válido. Máscara `(41) 99999-9999` enquanto digita.
2. Botão vira "Enviando…" e fica bloqueado.
3. `fetch` POST (form-urlencoded, sem cabeçalhos extras) para o app da Web do Apps Script, com limite de 12 s.
4. Deu certo: guarda o primeiro nome na sessão, dispara `generate_lead` e vai para `/curso/obrigado/`.
5. Deu errado: mensagem "Não conseguimos enviar agora. Confira sua internet e tente de novo." e o botão volta.

**Sem JavaScript:** o próprio formulário faz POST para o Apps Script, que responde com uma página simples "Inscrição recebida" e um link para `/curso/obrigado/`.

**Apps Script (`scripts/apps-script/lista-de-espera.gs`)**
- `doPost`: ignora o envio se o campo-isca vier preenchido; valida; normaliza o WhatsApp para `55DDDNÚMERO`; ignora o mesmo WhatsApp repetido em menos de 10 minutos (clique duplo ou os dois formulários); grava com trava (LockService) uma linha com: data e hora (São Paulo), nome, WhatsApp, link `wa.me`, e-mail, origem, UTMs, página e referência. Cria o cabeçalho na primeira vez.
- Responde JSON `{ ok: true }` para o JavaScript e HTML para o envio sem JavaScript.
- Passo a passo de publicação em `docs/planilha-lista-de-espera.md` (criar a planilha, colar o script, publicar como app da Web "Qualquer pessoa", colar o link no site).

**Configuração (`src/config/site.ts`)**
- `PLANILHA_URL`: link do app da Web do Apps Script. PENDENTE.
- `GRUPO_WHATSAPP_URL`: link do grupo (ou de um redirecionador, se um grupo só não bastar: o grupo de WhatsApp lota em 1.024 pessoas). PENDENTE.

**Proteção contra publicar pela metade:** enquanto `PLANILHA_URL` estiver vazio, em desenvolvimento o envio é simulado (para testar o fluxo) e em produção mostra a mensagem de erro; `/curso/` só entra no sitemap com os dois links preenchidos; o build avisa no log. Mesmo assim: **não fazer push na `main` antes de preencher os dois links**, porque o push publica.

## 9. Arquivos

| Arquivo | O quê |
|---|---|
| `src/pages/curso/index.astro` | Monta a página |
| `src/pages/curso/obrigado.astro` | Obrigado |
| `src/components/curso/*.astro` | Topo, Hero, Dores, Conta, Modulos, Marcelo, Fundador, Faq, Final, Rodape, Formulario, BotaoFlutuante |
| `src/components/ui/BotaoAcao.astro` | Botão laranja que pode ser `<a>` ou `<button>` (o `BotaoWhatsApp` atual só faz link de WhatsApp) |
| `src/conteudo/curso.ts` | Todos os textos (módulos, dores, FAQ, condição de fundador com marcações PENDENTE) |
| `src/scripts/lista.ts` | Máscara, validação, UTMs e envio |
| `src/config/site.ts` | `PLANILHA_URL` e `GRUPO_WHATSAPP_URL` |
| `src/layouts/Base.astro` | Nova opção `indexar={false}` (noindex) |
| `src/pages/sitemap.xml.ts` | `/curso/` condicional |
| `scripts/preparar-assets.mjs` | 2 recortes novos: `VISITA_BRAZOTTI-31.jpg` (hero, 4:5) e `VISITA_BRAZOTTI-122.jpg` (quem ensina) |
| `scripts/apps-script/lista-de-espera.gs` + `docs/planilha-lista-de-espera.md` | Script da planilha e passo a passo |

A página da mentoria (`/`) não muda.

## 10. Decisões tomadas por mim (corrigíveis)

- E-mail obrigatório (motivo na seção 8).
- Endereço `/curso/` e obrigado em `/curso/obrigado/`.
- Título = nome do curso; o resto do texto fica no tom prudente ("passo a passo", "aprender"), com o aviso de "não há promessa" no rodapé.
- Formulário no topo e repetido no fim; botão flutuante no celular.
- Fotos: `VISITA_BRAZOTTI-31` (Marcelo explicando no galpão) no hero e `VISITA_BRAZOTTI-122` (escritório da Brazotti) em "Quem ensina". Nenhuma foto com o parceiro.
- Respostas do FAQ não afirmam formato do curso (gravado, ao vivo, tempo de acesso): "os detalhes saem primeiro no grupo".
- Nomes de evento: `generate_lead` (recomendado pelo GA4) e `entrar_grupo`.
- Anti-duplicidade de 10 minutos por WhatsApp e envio sem JavaScript funcionando.

## 11. Pendências com o cliente

1. **Condição de fundador:** o que é (desconto, bônus, acesso antecipado), até quando vale ou quantas vagas. Até lá, a página usa texto provisório marcado como PENDENTE, sem números.
2. **Dados da bio** que ainda não estão no site: "mais de 600 mil pedidos", "maior distribuidora especializada em conexões hidráulicas do Mercado Livre e da Shopee", "18 anos na indústria farmacêutica", "loja oficial nas duas plataformas". Fonte: slide 2 do módulo 1. Se algum não for confirmado, sai da página; no lugar da placa "600 mil+ pedidos" entra "6+ anos vendendo em marketplaces" (já publicado no site).
3. **Link do grupo** e se o grupo será só de avisos (só administradores enviam).
4. Data de abertura (opcional; sem ela, "em breve").
5. Política de privacidade (LGPD): por enquanto, aviso curto no formulário.
6. Imagem Open Graph (pendência geral do site).
7. No GA4, marcar `generate_lead` como evento principal (conversão).

## 12. O que fica com quem construir

Composição visual de cada bloco dentro do sistema existente, microtextos, animações de entrada (reaproveitando `revelar`, `contar`, `holofote` e `botao-luz`), e os testes em 390 / 768 / 1440 px.
