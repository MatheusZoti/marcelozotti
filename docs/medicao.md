# Medição do site: GTM, Analytics e Meta

O site só envia eventos para o `dataLayer` (`src/scripts/medir.ts`). O contêiner **GTM-MCLQB7R9**
distribui para o Google Analytics 4 (`G-S7F685SD58`) e para o Pixel do Meta
(**MZ Mentorias - Pixel Principal**, `380220492982239`).

Não instale GA4 nem Pixel direto no site: o GTM lê os dois caminhos e cada conversão contaria em dobro.

## Eventos

| Evento | Onde | Parâmetros | GA4 | Meta |
|---|---|---|---|---|
| `generate_lead` | `/curso/`, depois que a planilha confirma | `origem` (hero, final), `formulario` | sim | `Lead` |
| `entrar_grupo` | `/curso/obrigado/`, clique no botão do grupo | `origem` | sim | `CompleteRegistration` |
| `whatsapp_click` | botões de WhatsApp | `cta`; no botão final, também `momento`, `formato`, `marketplace` | sim | `Contact` |
| `lista_erro` | `/curso/`, o envio falhou | `origem`, `motivo` | sim | não |
| `link_click` | `/links/` e 404 | `destino` | sim | não |
| `pagina_404` | 404 | `caminho`, `origem` | sim | não |

O clique no WhatsApp ou no grupo não garante que a conversa começou ou que a pessoa entrou.

## Privacidade

- O site mede até a pessoa recusar (`src/scripts/privacidade.ts`). Quem recusa não carrega o GTM.
- A política (`/privacidade/`) afirma que nome, WhatsApp e e-mail não vão para o Google Analytics
  nem para o Meta. Por isso a **correspondência avançada** do Pixel fica desligada.

## Configuração do GTM

As tags, acionadores e variáveis estão em `docs/gtm/GTM-MCLQB7R9.json`. Para refazer o contêiner:
GTM › Administrador › Importar contêiner.
