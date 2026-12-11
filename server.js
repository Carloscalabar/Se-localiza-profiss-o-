// Servidor estático mínimo para o PWA "Se localiza".
// Uso: npm install && npm start  (abre em http://localhost:3000)
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, "public");

app.disable("x-powered-by");

app.use(express.static(PUBLIC, {
  setHeaders(res, file) {
    if (file.endsWith(".webmanifest")) res.type("application/manifest+json");
    // O service worker e o HTML nunca podem ficar presos no cache do navegador,
    // senão as atualizações do app não chegam.
    if (file.endsWith("sw.js") || file.endsWith("index.html")) {
      res.setHeader("Cache-Control", "no-cache");
    }
  }
}));

app.listen(PORT, () => {
  console.log(`Se localiza rodando em http://localhost:${PORT}`);
});
