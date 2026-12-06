@echo off
setlocal
title MedOps - Veritabani Sifirla ve Yeniden Baslat
cd /d "%~dp0"

echo [1/3] Docker konteyneri ve gorev_verisi veritabani volume'u sifirlaniyor...
docker compose down -v

if exist gorevler.db (
    del /f /q gorevler.db
    echo Yerel gorevler.db dosyasi da temizlendi.
)

echo [2/3] Guncel kodlar ile Docker imaji yeniden derlenip baslatiliyor...
docker compose up -d --build --force-recreate
if %errorlevel% neq 0 (
    echo [HATA] Docker baslatilamadi. Docker Desktop acik oldugundan emin olun.
    pause
    exit /b 1
)

echo [3/3] Hazir! Tarayici aciliyor: http://localhost:8001
timeout /t 3 /nobreak >nul
start "" http://localhost:8001
endlocal
exit /b 0
