@echo off
setlocal
cd /d "%~dp0..\.."
set "RUNTIME=node"
if exist "node_modules\.sulcop5-node24\node.exe" set "RUNTIME=node_modules\.sulcop5-node24\node.exe"
echo Mizore Player  http://127.0.0.1:4750/edit/
"%RUNTIME%" tools\mizore\editor.mjs --open
if errorlevel 1 pause
