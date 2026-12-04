@echo off
title WebMorph Launcher
set "PATH=C:\Users\Lenovo\AppData\Local\Programs\nodejs;%PATH%"
cd /d "%~dp0"

if not exist "node_modules" (
  echo Installing frontend dependencies...
  call npm install --no-audit --no-fund
)

if not exist "server\node_modules" (
  echo Installing backend dependencies...
  pushd server
  call npm install --no-audit --no-fund
  call npx prisma generate
  popd
)

echo Starting WebMorph Backend (Port 5000)...
start "WebMorph Backend" /min cmd /c "set PATH=C:\Users\Lenovo\AppData\Local\Programs\nodejs;%PATH% && cd /d "%~dp0server" && node src/server.js"

echo Starting WebMorph Frontend (Port 5173)...
start "WebMorph Frontend" /min cmd /c "set PATH=C:\Users\Lenovo\AppData\Local\Programs\nodejs;%PATH% && cd /d "%~dp0" && npm run dev -- --port 5173 --host 127.0.0.1"

timeout /t 4 /nobreak >nul
start "" "http://127.0.0.1:5173"
echo WebMorph is running at http://127.0.0.1:5173
