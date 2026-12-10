// Gera a imagem de compartilhamento (Open Graph, 1200 × 630) em public/og/.
// É o que aparece na prévia quando alguém manda o link no WhatsApp, Instagram, Facebook etc.
// Só o logo, centralizado sobre o navy com o feixe de luz: o WhatsApp no computador corta a
// prévia num quadrado pequeno, e um logo no centro continua inteiro e legível em qualquer corte.
// Uma imagem só para o site todo. Montada em HTML e fotografada pelo Chrome sem janela; o sharp
// converte para JPG leve.
// Uso: npm run og   (precisa do Google Chrome ou do Microsoft Edge instalado)
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const raiz = path.resolve(import.meta.dirname, '..');
const saida = path.join(raiz, 'public/og');
const arquivo = (relativo) => pathToFileURL(path.join(raiz, relativo)).href;

const navegadores = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
const navegador = navegadores.find((caminho) => existsSync(caminho));
if (!navegador) throw new Error('Chrome ou Edge não encontrado: instale um deles para gerar as imagens.');

const imagens = [{ nome: 'marcelo-zotti' }];

const html = () => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    position: relative;
    display: grid;
    place-items: center;
    background:
      radial-gradient(38% 60% at 50% 50%, rgba(37, 99, 235, 0.32) 0%, transparent 100%),
      radial-gradient(120% 90% at 50% 120%, #0b1f3b 0%, transparent 70%),
      #06111f;
  }
  /* feixe de luz a 67,5°, como no site, passando por trás do logo */
  .feixe {
    position: absolute;
    inset: -40% -10%;
    background: linear-gradient(157.5deg, transparent 47%, rgba(147, 178, 245, 0.16) 50%, transparent 53%);
  }
  .logo { position: relative; width: 500px; }
</style>
</head>
<body>
  <div class="feixe"></div>
  <img class="logo" src="${arquivo('src/assets/logos/logo-transparente-p-fundo-escuro.svg')}" alt="" />
</body>
</html>`;

await mkdir(saida, { recursive: true });
const temporaria = await mkdtemp(path.join(os.tmpdir(), 'og-'));

try {
  for (const imagem of imagens) {
    const pagina = path.join(temporaria, `${imagem.nome}.html`);
    const png = path.join(temporaria, `${imagem.nome}.png`);
    await writeFile(pagina, html(imagem));

    execFileSync(navegador, [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--allow-file-access-from-files',
      '--virtual-time-budget=4000',
      '--window-size=1200,630',
      `--screenshot=${png}`,
      pathToFileURL(pagina).href,
    ], { stdio: 'ignore' });

    const destino = path.join(saida, `${imagem.nome}.jpg`);
    await sharp(png)
      .resize(1200, 630, { fit: 'cover', position: 'left top' })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(destino);
    console.log('ok', path.relative(raiz, destino));
  }
} finally {
  await rm(temporaria, { recursive: true, force: true });
}
