@echo off
REM Build local: cria dist\LOOPGEN-Setup-x.y.z.exe (precisa do Node.js 20+)
cd /d "%~dp0"
call npm install || goto :err
call npm run dist || goto :err
echo Instalador criado em dist\
pause
exit /b 0
:err
echo ERRO no build.
pause
exit /b 1
