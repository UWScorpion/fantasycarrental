const { spawnSync } = require('child_process');

const major = parseInt(process.versions.node.split('.')[0], 10);
const env = { ...process.env };

if (major >= 17 && !(env.NODE_OPTIONS || '').includes('--openssl-legacy-provider')) {
  env.NODE_OPTIONS = [env.NODE_OPTIONS, '--openssl-legacy-provider']
    .filter(Boolean)
    .join(' ');
}

const reactScriptsBin = require.resolve('react-scripts/bin/react-scripts');
const result = spawnSync(
  process.execPath,
  [reactScriptsBin, ...process.argv.slice(2)],
  {
    stdio: 'inherit',
    env
  }
);

process.exit(result.status === null ? 1 : result.status);
