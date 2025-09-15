@echo off
@chcp 65001 >nul
echo Đang khởi chạy tất cả dịch vụ...

set "BATCH_DIR=%~dp0"

echo Đang khởi chạy Nginx...
cd /D "%BATCH_DIR%nginx"
start "Nginx Server" nginx.exe

echo Đang khởi chạy Backend (Node.js)...
cd /D "%BATCH_DIR%back-end"
start "Backend Server" npm run start

echo Đang khởi chạy Frontend (Next.js)...
cd /D "%BATCH_DIR%front-end"
start "Frontend Server" npm run dev

echo.
echo Tất cả các dịch vụ đã được khởi chạy trong các cửa sổ riêng biệt.
echo Vui lòng kiểm tra từng cửa sổ để xem trạng thái và nhật ký.
echo Bản quyền được viết bởi Sung A Xenh.

pause