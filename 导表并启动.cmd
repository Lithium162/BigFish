@echo off
cd /d "%~dp0"
python -X utf8 build.py --serve %*
if errorlevel 1 pause
