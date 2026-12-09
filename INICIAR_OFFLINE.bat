@echo off
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel%==0 (
  node server.js
  pause
  exit /b
)
echo Node.js nao encontrado. Instale Node.js para iniciar o Chavinho Groove.
pause
