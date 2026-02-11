@echo off
echo ========================================
echo    SNAKE GAME - Compilation Windows
echo ========================================
echo.

REM Vérifier si node_modules existe
if not exist "node_modules\" (
    echo ERREUR : Les dependances ne sont pas installees.
    echo Veuillez d'abord executer : npm install
    echo Ou lancez LANCER_JEU.bat
    echo.
    pause
    exit /b 1
)

echo Compilation de l'application...
echo.
echo Etapes :
echo 1. Compilation de React
echo 2. Creation de l'installateur NSIS (.exe)
echo 3. Creation de la version portable (.exe)
echo.
echo Cela peut prendre 5-10 minutes...
echo.
pause

call npm run dist-win

if errorlevel 1 (
    echo.
    echo ERREUR : La compilation a echoue.
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo    COMPILATION TERMINEE !
echo ========================================
echo.
echo Les fichiers ont ete crees dans le dossier : dist\
echo.
echo Vous trouverez :
echo - Snake Game Setup 1.0.0.exe (Installateur)
echo - Snake Game 1.0.0.exe (Version portable)
echo.
echo Ouvrir le dossier dist ? (O/N)
set /p choice=

if /i "%choice%"=="O" (
    start dist
)

echo.
echo Merci d'avoir compile Snake Game !
pause
