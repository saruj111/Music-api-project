import { spawn } from 'child_process';

const backend = spawn('node', ['server.js'], { cwd: 'music-explorer-backend', stdio: 'inherit', shell: true });
const frontend = spawn('npm', ['run', 'dev'], { cwd: 'music-explorer', stdio: 'inherit', shell: true });

console.log('Started backend and frontend services.');
