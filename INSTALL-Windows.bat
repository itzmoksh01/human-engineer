@echo off
title human-engineer installer
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get it from https://nodejs.org , install it, then double-click this file again.
  pause
  exit /b 1
)
echo.
echo human-engineer installer
echo.
echo Drag your PROJECT FOLDER into this window and press Enter.
echo (Or just press Enter to install for ALL your projects.)
set "PROJ="
set /p PROJ=Folder: 
set "PROJ=%PROJ:"=%"
if "%PROJ%"=="" (
  node "%~dp0install.js" --user --yes
) else (
  node "%~dp0install.js" --project "%PROJ%" --yes
)
echo.
echo Finished. Restart Claude Code, then type /he-doctor
pause
