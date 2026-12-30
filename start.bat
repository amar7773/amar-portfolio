@echo off
rem Double-click to install (first run only) and open the site in your browser.
cd /d "%~dp0"
if not exist node_modules call npm install
call npm run dev
pause
