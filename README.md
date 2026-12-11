# Se localiza mapa profissional (PWA)

App de orientação para jovens do ensino médio: questionário, mapa de perfil, caminhos (faculdade, técnico, trabalho, empreender) e cursos.

## Rodar no Termux (ou em qualquer computador)

    pkg install nodejs unzip      # só no Termux
    unzip se-localiza-pwa.zip
    cd se-localiza-pwa
    npm install
    npm start

Abra `http://localhost:3000` no Chrome e use o menu > "Instalar app" (ou o botão "Instalar o app no celular" da tela inicial).
`localhost` já conta como endereço seguro, então a instalação funciona sem HTTPS.

## Colocar online (para instalar em outros celulares)

Para instalar fora do `localhost`, o endereço precisa ser HTTPS. Como o app é só arquivos estáticos,
basta publicar a pasta `public/` em GitHub Pages, Netlify, Cloudflare Pages ou similar.

## Atualizar o app

Depois de mudar qualquer arquivo de `public/`, aumente a versão em `public/sw.js`
(`const CACHE = "se-localiza-v1"` para `v2`, `v3`...). Sem isso, quem já instalou continua vendo a versão antiga em cache.

## Arquivos

- `public/index.html`: o app inteiro (HTML, CSS e JS)
- `public/manifest.webmanifest`: nome, cores e ícones para instalar
- `public/sw.js`: service worker (funciona offline)
- `public/icon-*.png`, `apple-touch-icon.png`: ícones
- `server.js`: servidor Express opcional que serve a pasta `public/`
