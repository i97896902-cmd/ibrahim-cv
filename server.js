import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const bundleDir = path.join(__dirname, 'portfolio_site_bust-b4d6396c');

app.use(express.static(bundleDir));
app.use(express.static(__dirname));

app.get('*', (_req, res) => {
  res.sendFile(path.join(bundleDir, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
