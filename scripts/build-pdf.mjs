import http from 'node:http';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, execSync } from 'node:child_process';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const distDir = path.join(rootDir, 'dist');
const publicPdfDir = path.join(rootDir, 'public', 'pdf');
const distPdfDir = path.join(distDir, 'pdf');
const editionsPath = path.join(rootDir, 'src', 'data', 'editions.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
};

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);

  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  throw new Error('Headless Chrome not found. Set CHROME_PATH environment variable.');
}

function startStaticServer(dir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(async (req, res) => {
      try {
        const url = new URL(req.url ?? '/', 'http://127.0.0.1');
        let rel = decodeURIComponent(url.pathname);
        if (rel === '/') rel = '/index.html';
        const filePath = path.join(dir, rel);
        if (!filePath.startsWith(dir)) {
          res.writeHead(403).end();
          return;
        }
        const data = await fs.readFile(filePath);
        const ext = path.extname(filePath);
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404).end('Not found');
      }
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function launchChrome(chromeBin) {
  const userDataDir = await fs.mkdtemp(path.join('/tmp', 'il-risotto-chrome-'));
  const proc = spawn(
    chromeBin,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = '';
    const timer = setTimeout(() => reject(new Error(`Timed out waiting for Chrome DevTools:\n${stderr}`)), 15000);
    proc.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });
    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited prematurely (${code}):\n${stderr}`));
    });
  });

  return {
    proc,
    wsUrl,
    async close() {
      proc.kill('SIGTERM');
      await fs.rm(userDataDir, { recursive: true, force: true }).catch(() => {});
    },
  };
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 0;
    this.pending = new Map();
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', () => resolve());
      this.ws.addEventListener('error', (err) => reject(err));
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }

  send(method, params = {}, sessionId) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
      this.ws.send(JSON.stringify(payload));
    });
  }

  close() {
    this.ws?.close();
  }
}

function countPdfPages(pdfBuffer) {
  const latin = pdfBuffer.toString('latin1');
  const matches = latin.match(/\/Type\s*\/Page\b(?!s)/g);
  return matches ? matches.length : 0;
}

async function renderEdition(cdp, baseUrl, lang) {
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });

  await cdp.send('Page.enable', {}, sessionId);
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 794,
    height: 1123,
    deviceScaleFactor: 1,
    mobile: false,
  }, sessionId);

  const url = `${baseUrl}/book.html?lang=${lang}`;
  await cdp.send('Page.navigate', { url }, sessionId);

  // Wait for document.body.dataset.ready === '1'
  let state = null;
  for (let i = 0; i < 120; i++) {
    const res = await cdp.send(
      'Runtime.evaluate',
      {
        expression: `JSON.stringify({
          ready: document.body.dataset.ready || '',
          sheets: Number(document.body.dataset.sheets || '0'),
          overflow: document.body.dataset.overflow || ''
        })`,
        returnByValue: true,
      },
      sessionId
    );
    state = JSON.parse(res.result.value);
    if (state.ready === '1') break;
    await new Promise((r) => setTimeout(r, 100));
  }

  if (!state || state.ready !== '1') {
    throw new Error(`[pdf:${lang}] Timed out waiting for book render ready state.`);
  }

  if (state.overflow) {
    throw new Error(`[pdf:${lang}] Layout overflow detected: ${state.overflow}`);
  }

  if (state.sheets !== 24) {
    throw new Error(`[pdf:${lang}] Expected 24 sheets, found data-sheets=${state.sheets}`);
  }

  const { data } = await cdp.send(
    'Page.printToPDF',
    {
      printBackground: true,
      preferCSSPageSize: true,
      marginTop: 0,
      marginBottom: 0,
      marginLeft: 0,
      marginRight: 0,
    },
    sessionId
  );

  await cdp.send('Target.closeTarget', { targetId });

  const pdfBuf = Buffer.from(data, 'base64');
  const pdfPages = countPdfPages(pdfBuf);

  if (pdfPages !== state.sheets) {
    throw new Error(`[pdf:${lang}] PDF page count mismatch: printed ${pdfPages} pages, expected ${state.sheets}`);
  }

  const outPublic = path.join(publicPdfDir, `il-risotto-${lang}.pdf`);
  const outDist = path.join(distPdfDir, `il-risotto-${lang}.pdf`);
  await fs.writeFile(outPublic, pdfBuf);
  await fs.writeFile(outDist, pdfBuf);

  console.log(`[pdf:${lang}] OK — ${pdfPages} pages, ${(pdfBuf.length / 1024).toFixed(1)} KB, zero overflow.`);
  return { pages: pdfPages, bytes: pdfBuf.length };
}

async function main() {
  if (!existsSync(path.join(distDir, 'book.html'))) {
    console.log('[pdf] dist/book.html missing — running npm run build first...');
    execSync('npm run build', { cwd: rootDir, stdio: 'inherit' });
  }

  await fs.mkdir(publicPdfDir, { recursive: true });
  await fs.mkdir(distPdfDir, { recursive: true });

  const chromeBin = findChrome();
  const { server, port } = await startStaticServer(distDir);
  const baseUrl = `http://127.0.0.1:${port}`;
  const chrome = await launchChrome(chromeBin);
  const cdp = new CDPClient(chrome.wsUrl);

  try {
    await cdp.connect();
    const ja = await renderEdition(cdp, baseUrl, 'ja');
    const en = await renderEdition(cdp, baseUrl, 'en');

    const manifest = { ja, en };
    await fs.writeFile(editionsPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf-8');
    console.log('[pdf] Updated src/data/editions.json');
  } finally {
    cdp.close();
    await chrome.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
