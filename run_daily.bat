@echo off
setlocal enabledelayedexpansion

cd /d "%~dp0"

if not exist "logs" mkdir logs

:: Timestamp for log file
for /f "usebackq delims=" %%t in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd_HH-mm-ss'"`) do set "STAMP=%%t"
set "LOG_FILE=logs\run-%STAMP%.log"

echo ============================================================================
echo   PlayLaunch Daily Content + SEO Pipeline
echo   Started: %STAMP%
echo   Log file: %LOG_FILE%
echo ============================================================================

:: 1. Verify required tools exist
where python >nul 2>&1
if errorlevel 1 (
  echo [FAIL] python not found on PATH.
  exit /b 1
)
where node >nul 2>&1
if errorlevel 1 (
  echo [FAIL] node not found on PATH.
  exit /b 1
)
where git >nul 2>&1
if errorlevel 1 (
  echo [FAIL] git not found on PATH.
  exit /b 1
)

:: 2. Check venv
if not exist "pipeline\.venv\Scripts\python.exe" (
  echo [FAIL] pipeline\.venv not found. Run setup_once.bat first.
  exit /b 1
)

call "pipeline\.venv\Scripts\activate.bat"

:: 3. Check lock file early
if exist "pipeline\pipeline.lock" (
  echo [INFO] Lock file detected at pipeline\pipeline.lock - preflight will verify whether another run is active.
)

:: 4. Build CLI args (default --run daily if not explicitly provided)
set "RAW_ARGS=%*"
set "HAS_RUN=0"
echo %RAW_ARGS% | findstr /i "\-\-run" >nul && set "HAS_RUN=1"
if "%HAS_RUN%"=="1" (
  set "FINAL_ARGS=%RAW_ARGS%"
) else (
  set "FINAL_ARGS=--run daily %RAW_ARGS%"
)

:: 5. Execute Python pipeline and tee output to timestamped log preserving exit code
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "& 'pipeline\.venv\Scripts\python.exe' -u 'pipeline\main.py' %FINAL_ARGS% 2>&1 | Tee-Object -FilePath '%LOG_FILE%'; exit $LASTEXITCODE"
set "EXIT_CODE=%ERRORLEVEL%"

echo.
if "%EXIT_CODE%"=="0" (
  echo ============================================================================
  echo   PIPELINE RESULT: PASS ^(exit code 0^)
  echo   Full log saved to %LOG_FILE%
  echo ============================================================================
) else (
  echo ============================================================================
  echo   PIPELINE RESULT: FAIL ^(exit code %EXIT_CODE%^)
  echo   Review log at %LOG_FILE%
  echo ============================================================================
)

exit /b %EXIT_CODE%
