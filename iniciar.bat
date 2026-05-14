@echo off
echo.
echo  ============================================================
echo   VelozRent - Script de Inicio
echo  ============================================================
echo.

:: Verificar Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo  [ERROR] Node.js no esta instalado o no esta en el PATH.
    echo  Descargalo desde: https://nodejs.org
    pause
    exit /b 1
)

echo  [1/4] Instalando dependencias del backend...
cd backend
call npm install
if %errorlevel% neq 0 ( echo [ERROR] Fallo instalacion backend & pause & exit /b 1 )

echo.
echo  [2/4] Sembrando base de datos...
call npm run seed
if %errorlevel% neq 0 ( echo [ERROR] Fallo el seed & pause & exit /b 1 )

echo.
echo  [3/4] Instalando dependencias del frontend...
cd ..\frontend
call npm install
if %errorlevel% neq 0 ( echo [ERROR] Fallo instalacion frontend & pause & exit /b 1 )

echo.
echo  [4/4] Iniciando servidores...
echo.
echo  Backend: http://localhost:3001
echo  Frontend: http://localhost:5173
echo  Admin: admin@velozrent.com / Admin123!
echo  Cliente: ana.martinez@gmail.com / password123
echo.

:: Abrir el backend en segundo plano
start "VelozRent Backend" cmd /k "cd /d %~dp0backend && npm run dev"
timeout /t 3 /nobreak >nul

:: Abrir el frontend en segundo plano
start "VelozRent Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"
timeout /t 3 /nobreak >nul

:: Abrir el navegador
start http://localhost:5173

echo  Servidores iniciados. Revisa las ventanas abiertas.
pause
