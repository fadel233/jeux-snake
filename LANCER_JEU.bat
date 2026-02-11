@echo off
echo ========================================
echo    SNAKE GAME - Lancement automatique
echo ========================================
echo.

REM Vérifier si node_modules existe
if not exist "node_modules\" (
    echo Installation des dependances...
    echo Cela peut prendre quelques minutes...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo ERREUR : L'installation a echoue.
        echo Verifiez que Node.js est installe.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo Installation terminee !
    echo.
)

echo Lancement du jeu Snake...
echo.
echo REMARQUE :
echo - Le serveur de developpement va demarrer
echo - Electron ouvrira automatiquement la fenetre
echo - Appuyez sur Ctrl+C dans ce terminal pour arreter
echo.
pause

call npm run electron

pause
