@echo off
cd /d "%~dp0"
python -X utf8 build.py --serve --debug %*
if errorlevel 1 pause
