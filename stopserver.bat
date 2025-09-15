@echo off
@chcp 65001 >nul
echo Đang dừng tất cả dịch vụ...

echo Đang dừng Nginx...
taskkill /IM nginx.exe /F /T >nul 2>&1
echo Đã dừng Nginx.

echo Đang dừng Backend (cổng 8082)...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8082 ^| findstr LISTENING') do (
    taskkill /PID %%a /F >nul 2>&1
)
echo Đã dừng Backend.

echo Đang dừng Frontend (cổng 3002)...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3002 ^| findstr LISTENING') do (
    taskkill /PID %%a /F >nul 2>&1
)
echo Đã dừng Frontend.

echo.
echo Bản quyền được viết bởi Sung A Xenh.

pause