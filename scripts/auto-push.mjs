import { execFileSync } from 'node:child_process';

const msg = process.argv.slice(2).join(' ') || `chore: sync site update (${new Date().toISOString().slice(0, 19).replace('T', ' ')})`;

const env = {
  ...process.env,
  GIT_TERMINAL_PROMPT: '0',
  GCM_INTERACTIVE: 'never',
};

function runGit(args, timeoutMs = 25000) {
  return execFileSync('git', args, {
    encoding: 'utf8',
    env,
    timeout: timeoutMs,
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

try {
  const status = runGit(['status', '--porcelain'], 10000);
  if (!status) {
    console.log('[auto-push] No local changes to commit. Checking push status...');
    runGit(['push', '-u', 'origin', 'main'], 25000);
    console.log('[auto-push] Remote is up to date.');
    process.exit(0);
  }

  runGit(['add', '-A'], 15000);
  runGit(['commit', '-m', msg], 15000);
  const out = runGit(['push', '-u', 'origin', 'main'], 30000);
  console.log(`[auto-push] Pushed to origin/main successfully.${out ? '\n' + out : ''}`);
} catch (err) {
  const stderr = err.stderr ? String(err.stderr).trim() : err.message;
  console.error(`[auto-push] Failed without hanging: ${stderr}`);
  process.exit(1);
}
