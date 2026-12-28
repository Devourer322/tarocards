@echo off
setlocal
cd /d "%~dp0.."
if not exist "android\keystore.properties" (
  echo Missing android\keystore.properties
  exit /b 1
)
for /f "usebackq tokens=1,* delims==" %%A in ("android\keystore.properties") do (
  if "%%A"=="storePassword" set "KS_PASS=%%B"
)
keytool -list -v -alias upload -keystore android\app\upload-keystore.jks -storepass "%KS_PASS%"