@echo off
setlocal
cd /d "%~dp0.."
set "KEYSTORE=android\app\upload-keystore.jks"
set "ALIAS=upload"

if exist "%KEYSTORE%" (
  echo Keystore already exists: %CD%\%KEYSTORE%
  echo Delete manually if you need a new key.
  exit /b 1
)

echo Keystore: %CD%\%KEYSTORE%
echo alias: %ALIAS%
echo keytool - non-interactive with -dname (CN/O/L for Play are not critical).
echo.

keytool -genkeypair -v ^
  -keystore "%KEYSTORE%" ^
  -alias "%ALIAS%" ^
  -keyalg RSA ^
  -keysize 2048 ^
  -validity 10000 ^
  -dname "CN=Dev, OU=m7, O=m7, L=Bangkok, ST=Bangkok, C=TH"

if errorlevel 1 exit /b 1

echo.
echo Done. Next: copy android\keystore.properties.example android\keystore.properties
echo SHA-1: keytool -list -v -alias %ALIAS% -keystore "%KEYSTORE%"