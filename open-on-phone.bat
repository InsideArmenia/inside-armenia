@echo off
title Inside Armenia - phone
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed: https://nodejs.org & pause & exit /b 1)
node build.mjs || (pause & exit /b 1)
node serve.mjs 4180 --phone
pause
