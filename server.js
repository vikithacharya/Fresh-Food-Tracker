import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const distDir = path.join(__dirname, 'dist');
const serveDir = fs.existsSync(distDir) ? distDir : __dirname;

app.use(express.static(serveDir));

app.get('/', (req, res) => {
  const indexFile = path.join(serveDir, 'index.html');
  const foodFile = path.join(serveDir, 'food.html');
  res.sendFile(fs.existsSync(indexFile) ? indexFile : foodFile);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
