@echo off
rem Amadry Chart Pro: double-click this file to start it (Windows).
rem It starts the server on this computer and opens the page in your browser. Close the window to stop it.

cd /d "%~dp0"

set "PY="
where py >nul 2>nul && set "PY=py -3"
if not defined PY where python >nul 2>nul && set "PY=python"

if not defined PY goto nopython

%PY% tools\start.py
if errorlevel 1 pause
exit /b %errorlevel%

:nopython
echo Amadry Chart Pro needs Python 3.8 or newer, and it was not found on this computer.
echo.
echo Install it from https://www.python.org/downloads/
echo In the installer, tick "Add python.exe to PATH". Then start this file again.
echo.
pause
exit /b 1
