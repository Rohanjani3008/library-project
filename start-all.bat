@echo off
setlocal

set "ROOT_DIR=%~dp0"
set "BACKEND_DIR=%ROOT_DIR%backend"
set "FRONTEND_DIR=%ROOT_DIR%frontend"

if exist "%BACKEND_DIR%\venv\Scripts\activate.bat" (
    set "VENV_ACTIVATE=%BACKEND_DIR%\venv\Scripts\activate.bat"
) else if exist "%BACKEND_DIR%\.venv\Scripts\activate.bat" (
    set "VENV_ACTIVATE=%BACKEND_DIR%\.venv\Scripts\activate.bat"
) else (
    echo Virtual environment not found in backend\venv or backend\.venv.
    echo Please create a virtual environment and run: pip install -r requirements.txt
    pause
    exit /b 1
)

if not exist "%FRONTEND_DIR%\node_modules" (
    echo node_modules not found in frontend.
    echo Please run: npm install
    pause
    exit /b 1
)

start "Backend Server" cmd /k "cd /d "%BACKEND_DIR%" && call "%VENV_ACTIVATE%" && python manage.py runserver"
start "Frontend Server" cmd /k "cd /d "%FRONTEND_DIR%" && npm run dev"
