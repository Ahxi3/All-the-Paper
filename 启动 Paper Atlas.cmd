@echo off
cd /d "%~dp0"
if not exist ".venv\Scripts\pythonw.exe" (
 uv venv --python 3.12 .venv || goto fail
 uv pip install -r requirements.txt || goto fail
)
start "" ".venv\Scripts\pythonw.exe" -X utf8 atlas.py
exit /b
:fail
pause
