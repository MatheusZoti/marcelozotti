# Lista de espera do curso: planilha e grupo

Passo a passo para ligar a página `/curso/` a uma Planilha Google e ao grupo de espera no WhatsApp.
Leva uns 15 minutos e não precisa programar.

> **Antes de publicar:** a página só pode ir para o ar (push na `main`) depois que os dois links
> abaixo estiverem preenchidos em `src/config/site.ts`. Sem eles, o formulário não grava e o botão
> do grupo aparece desativado.

## 1. Criar a planilha e o script

1. No Google Drive da conta que vai guardar os contatos, crie uma planilha nova
   (sugestão de nome: **Lista de espera · Curso ML**).
2. Na planilha, abra **Extensões › Apps Script**.
3. Apague o que estiver no arquivo `Código.gs` e cole **todo** o conteúdo de
   `scripts/apps-script/lista-de-espera.gs` (deste repositório).
4. Dê um nome ao projeto (ex.: **Lista de espera do curso**) e salve (ícone de disquete).

## 2. Publicar como app da Web

1. Clique em **Implantar › Nova implantação**.
2. Na engrenagem ao lado de "Selecione o tipo", escolha **App da Web**.
3. Preencha:
   - Descrição: `Lista de espera`
   - Executar como: **Eu** (o seu e-mail)
   - Quem pode acessar: **Qualquer pessoa**
4. Clique em **Implantar** e autorize o acesso com a sua conta.
   - Se aparecer "O Google não verificou este app": clique em **Avançado › Acessar Lista de espera do curso**.
     O aviso aparece porque o script é seu e não passou pela verificação do Google.
     A única permissão pedida é ver e editar **esta** planilha.
5. Copie o **URL do app da Web** (termina em `/exec`).

## 3. Conferir e ligar ao site

1. Abra o link `/exec` numa aba do navegador. Deve aparecer **Lista de espera: ok**.
2. Cole o link em `PLANILHA_URL`, no arquivo `src/config/site.ts`.
3. Faça uma inscrição de teste com o seu próprio WhatsApp. Na planilha aparece a aba
   **Inscrições**, com cabeçalho e uma linha por pessoa: data e hora (horário de Brasília), nome,
   WhatsApp, link para abrir a conversa, e-mail, de qual formulário veio (topo ou fim da página),
   as UTMs do anúncio, a página e de onde a pessoa chegou.

O mesmo WhatsApp enviado de novo em menos de 10 minutos não vira linha repetida.

### Mudou o script depois?

Cole a versão nova, salve e vá em **Implantar › Gerenciar implantações › lápis (editar) ›
Versão: Nova versão › Implantar**. O link continua o mesmo.
(Uma **nova implantação** gera outro link, e aí é preciso trocar no site.)

## 4. Grupo de espera no WhatsApp

1. Crie o grupo e, em **Configurações do grupo › Enviar mensagens**, escolha **Somente admins**.
   A página promete que o grupo é só de avisos.
2. Em **Convidar via link**, copie o link (`https://chat.whatsapp.com/...`).
3. Cole em `GRUPO_WHATSAPP_URL`, no arquivo `src/config/site.ts`.

Um grupo comporta até **1.024 pessoas**. Se encher, crie outro grupo e troque o link no site,
ou use uma Comunidade do WhatsApp, cujo grupo de avisos comporta mais gente.

## 5. Google Analytics

Depois da primeira inscrição real, no GA4 vá em **Administrador › Eventos** e marque
`generate_lead` como **evento principal** (é a conversão da página). O clique no botão do grupo
chega como `entrar_grupo`.

## Cuidados com os dados

A planilha guarda dados pessoais (nome, WhatsApp e e-mail). Compartilhe só com quem trabalha
na lista e nunca com "qualquer pessoa com o link".
