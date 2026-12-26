@echo off
rem Starts the Just Signs website at http://127.0.0.1:5173 (pages only: no database, so forms, blog and downloads have no live data)
cd /d "%~dp0"
call npm run dev:web
pause
