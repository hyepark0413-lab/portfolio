@echo off
cd /d "%~dp0"
"C:\Users\tiger\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" node_modules\vite\bin\vite.js --host 127.0.0.1 --port 5173
pause
