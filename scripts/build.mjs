import {spawnSync} from 'node:child_process';
const python = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3');
const check = process.argv[2] === 'browser';
const run = spawnSync(python,['-B',check ? 'tests/browser.py' : 'src/web_build.py'],{
  stdio: 'inherit', env: {...process.env,PYTHONUTF8:'1'}
});
if (run.error) throw run.error;
process.exitCode = run.status ?? 1;
