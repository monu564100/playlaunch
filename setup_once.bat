@echo off
setlocal enabledelayedexpansion

cd /d "%~dp0"
echo ============================================================================
echo   PlayLaunch SEO + Content Pipeline - First-Time Setup
echo ============================================================================
echo.

set "NO_PROMPT=0"
if /i "%~1"=="--no-prompt" set "NO_PROMPT=1"

:: 1. Check Python >= 3.11
where python >nul 2>&1
if errorlevel 1 (
  echo [FAIL] Python not found on PATH. Install Python 3.11+ and retry.
  exit /b 1
)
python -c "import sys; assert sys.version_info >= (3, 11), f'Need Python 3.11+, got {sys.version}'"
if errorlevel 1 (
  echo [FAIL] Python 3.11 or newer is required.
  exit /b 1
)
for /f "delims=" %%v in ('python --version') do echo [OK] %%v

:: 2. Check Node.js
where node >nul 2>&1
if errorlevel 1 (
  echo [FAIL] Node.js not found on PATH.
  exit /b 1
)
for /f "delims=" %%v in ('node -v') do echo [OK] Node.js %%v

:: 3. Check Git
where git >nul 2>&1
if errorlevel 1 (
  echo [FAIL] Git not found on PATH.
  exit /b 1
)
for /f "delims=" %%v in ('git --version') do echo [OK] %%v

:: 4. Create venv if missing
if not exist "pipeline\.venv\Scripts\python.exe" (
  echo [INFO] Creating Python virtual environment at pipeline\.venv ...
  python -m venv pipeline\.venv
  if errorlevel 1 (
    echo [FAIL] Could not create virtual environment.
    exit /b 1
  )
) else (
  echo [OK] Virtual environment exists at pipeline\.venv
)

:: 5. Install requirements
echo [INFO] Installing pipeline dependencies ...
"pipeline\.venv\Scripts\python.exe" -m pip install --upgrade pip --quiet
"pipeline\.venv\Scripts\python.exe" -m pip install -r pipeline\requirements.txt
if errorlevel 1 (
  echo [FAIL] pip install failed.
  exit /b 1
)
echo [OK] Dependencies installed cleanly.

:: 6. Copy .env.example -> .env if missing
if not exist ".env" (
  copy /Y "pipeline\.env.example" ".env" >nul
  echo [OK] Created .env from pipeline\.env.example - fill in your API keys before live runs.
) else (
  echo [OK] Existing .env preserved.
)

:: 7. Ensure logs & data dirs
if not exist "logs" mkdir logs
if not exist "pipeline\data" mkdir pipeline\data
if not exist "pipeline\out\backlinks" mkdir pipeline\out\backlinks
if not exist "content\_drafts" mkdir content\_drafts

:: 8. Check git remote and credentials
echo.
echo [INFO] Checking Git remote and user config ...
git remote -v
git config user.name >nul 2>&1
if errorlevel 1 (
  echo [WARN] git user.name is not configured yet.
) else (
  for /f "delims=" %%u in ('git config user.name') do echo [OK] git user.name = %%u
)

:: 9. Optional Windows Task Scheduler daily 09:00 job
if "%NO_PROMPT%"=="0" (
  echo.
  set /p REGISTER_TASK="Register daily 09:00 Windows Task Scheduler job 'PlayLaunchDailySEO'? (y/N): "
  if /i "!REGISTER_TASK!"=="y" (
    schtasks /Create /TN "PlayLaunchDailySEO" /TR "\"%~dp0run_daily.bat\" --run daily" /SC DAILY /ST 09:00 /F
    if errorlevel 1 (
      echo [WARN] Could not register Task Scheduler job - you may need Administrator rights or can add it manually.
    ) else (
      echo [OK] Registered scheduled task 'PlayLaunchDailySEO' for 09:00 daily.
    )
  ) else (
    echo [SKIP] Task Scheduler registration skipped.
  )
) else (
  echo [SKIP] Non-interactive mode: Task Scheduler registration skipped.
)

echo.
echo [PASS] Setup complete. Next step: run "run_daily.bat --dry-run" to test end-to-end.
exit /b 0
