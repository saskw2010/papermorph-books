@echo off
chcp 65001 >nul
setlocal
set "ROOT=%~dp0"
set "SITE=%ROOT%site"
set "SERVE=C:\Users\mosta\.agents\skills\papermorph\scripts\serve.py"

powershell -NoProfile -Command "if (-not (Test-NetConnection -ComputerName 127.0.0.1 -Port 8765 -InformationLevel Quiet)) { exit 1 }" >nul 2>&1
if errorlevel 1 (
  start "Papermorph Server" /MIN python "%SERVE%" 8765 "%SITE%"
  timeout /t 2 /nobreak >nul
)

start "" "http://127.0.0.1:8765/science-prep2-t1/"
endlocal
