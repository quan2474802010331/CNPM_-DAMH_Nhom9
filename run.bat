@echo off
:menu
cls
echo ==================================================
echo       HE THONG QUAN LY LICH HOP CONG TY
echo ==================================================
echo.
echo Vui long chon cach khoi chay ung dung:
echo.
echo [1] Chay cuc bo (Node.js + React) - Dung JSON Database sieu nhe, khong can SQL Server
echo [2] Chay bang Docker (Full-stack tu dong gom ca SQL Server) - Khuyen dung
echo [3] Tat he thong Docker (Giai phong tai nguyen)
echo [4] Thoat
echo.
set /p choice="Nhap lua chon cua ban (1-4): "

if "%choice%"=="1" goto local
if "%choice%"=="2" goto docker_up
if "%choice%"=="3" goto docker_down
if "%choice%"=="4" goto end
goto menu

:local
cls
echo Dang cai dat cac thu vien Node.js...
call npm install
echo.
echo Dang khoi chay Giao dien (Port 3000) va API (Port 5000) voi JSON Database (Sieu nhe)...
call npm run dev-json
echo.
pause
goto menu

:docker_up
cls
echo Dang dong goi va khoi chay Docker (Frontend, Backend, SQL Server)...
docker-compose up --build -d
echo.
echo ==================================================
echo HE THONG DOCKER DA CHAY!
echo Ban co the truy cap Web tai: http://localhost
echo.
echo Luu y: Trong lan dau chay Docker, ban can mo SSMS ket noi vao 
echo localhost:1433 bang tai khoan 'sa' (mat khau: YourStrongPassword!) 
echo va chay file DAMH.sql de khoi tao bang du lieu nhe!
echo ==================================================
pause
goto menu

:docker_down
cls
echo Dang tat cac dich vu Docker...
docker-compose down
echo.
echo He thong Docker da duoc tat an toan.
pause
goto menu

:end
exit
