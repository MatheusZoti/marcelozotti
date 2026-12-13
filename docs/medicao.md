# Medição do site: GTM, Analytics, Google Ads e Meta

O site só envia eventos para o `dataLayer` (`src/scripts/medir.ts`). O contêiner **GTM-MCLQB7R9**
distribui para o Google Analytics 4 (`G-S7F685SD58`), para o Pixel do Meta
(**MZ Mentorias - Pixel Principal**, `380220492982239`) e para o Google Ads
(**Marcelo Zotti – Mentoria**, conta `391-063-4611`, `AW-18629693627`).

Não instale GA4 nem Pixel direto no site: o GTM lê os dois caminhos e cada conversão contaria em dobro.

## Eventos

| Evento | Onde | Parâmetros | GA4 | Meta | Google Ads |
|---|---|---|---|---|---|
| `generate_lead` | `/curso/`, depois que a planilha confirma | `origem` (hero), `formulario` | sim | `Lead` | Curso - Inscricao na lista de espera |
| `entrar_grupo` | `/curso/obrigado/`, clique no botão do grupo | `origem` | sim | `CompleteRegistration` | Curso - Entrada no grupo do WhatsApp |
| `whatsapp_click` | botões de WhatsApp | `cta`; no botão final, também `momento`, `formato`, `marketplace` | sim | `Contact` | Mentoria - Clique no WhatsApp |
| `lista_erro` | `/curso/`, o envio falhou | `origem`, `motivo` | sim | não | não |
| `link_click` | `/links/` e 404 | `destino` | sim | não | não |
| `depoimento_play` | `/curso/`, play num depoimento | `depoimento` (isa, alexandre, guilherme) | **ainda não**: falta incluir no acionador do GTM | não | não |
| `pagina_404` | 404 | `caminho`, `origem` | sim | não | não |

O clique no WhatsApp ou no grupo não garante que a conversa começou ou que a pessoa entrou.

## Google Ads

Ainda sem campanhas (dez/2026): só a medição está pronta.

- Cada conversão conta uma vez por clique no anúncio, com valor simbólico de R$ 1.
- Cada uma está numa categoria: lista de espera em **Enviar formulário de lead**, WhatsApp em
  **Contato**, grupo em **Inscrição**. Ao criar a campanha, escolha só a meta dela (curso ou mentoria).
- A entrada no grupo é **secundária** (só observação) e fica fora do padrão da conta: quem entra no
  grupo já contou na lista de espera.
- Não importe os mesmos eventos do GA4 como conversões: contariam em dobro.

## Privacidade

- O site mede até a pessoa recusar (`src/scripts/privacidade.ts`). Quem recusa não carrega o GTM.
- A política (`/privacidade/`) afirma que nome, WhatsApp e e-mail não vão para as ferramentas
  de medição. Por isso ficam desligadas a **correspondência avançada** do Pixel e, no Google Ads, as
  **conversões otimizadas** e as listas de clientes.

## Configuração do GTM

As tags, acionadores e variáveis estão em `docs/gtm/GTM-MCLQB7R9.json`. Para refazer o contêiner:
GTM › Administrador › Importar contêiner.
