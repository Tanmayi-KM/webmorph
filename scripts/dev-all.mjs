import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const serverDir = path.join(rootDir, 'server');
const isProd = process.argv.includes('--prod');

function prefixStream(stream, label, target) {
  let buffer = '';
  stream.on('data', (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      if (line.length > 0) {
        target.write(`[${label}] ${line}\n`);
      }
    }
  });
  stream.on('end', () => {
    if (buffer.length > 0) {
      target.write(`[${label}] ${buffer}\n`);
    }
  });
}

const backendArgs = isProd ? ['src/server.js'] : ['--watch', 'src/server.js'];
const backend = spawn(process.execPath, backendArgs, {
  cwd: serverDir,
  env: process.env,
  stdio: ['ignore', 'pipe', 'pipe'],
});

const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');
const frontendArgs = isProd
  ? [viteBin, 'preview', '--port', '5173', '--host', '127.0.0.1']
  : [viteBin, '--port', '5173', '--host', '127.0.0.1'];

const frontend = spawn(process.execPath, frontendArgs, {
  cwd: rootDir,
  env: process.env,
  stdio: ['ignore', 'pipe', 'pipe'],
});

prefixStream(backend.stdout, 'backend', process.stdout);
prefixStream(backend.stderr, 'backend', process.stderr);
prefixStream(frontend.stdout, 'frontend', process.stdout);
prefixStream(frontend.stderr, 'frontend', process.stderr);

let shuttingDown = false;
function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  if (!backend.killed) backend.kill();
  if (!frontend.killed) frontend.kill();
  setTimeout(() => process.exit(exitCode), 150);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

backend.on('exit', (code) => {
  if (!shuttingDown) {
    console.error(`[launcher] Backend exited with code ${code ?? 0}. Stopping frontend...`);
    shutdown(code ?? 1);
  }
});

frontend.on('exit', (code) => {
  if (!shuttingDown) {
    console.error(`[launcher] Frontend exited with code ${code ?? 0}. Stopping backend...`);
    shutdown(code ?? 1);
  }
});
