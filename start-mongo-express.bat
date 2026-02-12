@echo off
REM ================================================================
REM  Mongo-Express Admin Interface Starter
REM  Web-based MongoDB Administration Tool
REM ================================================================

setlocal enabledelayedexpansion

echo.
echo ================================================================
echo  MONGO-EXPRESS ADMIN INTERFACE
echo ================================================================
echo.
echo Starting Mongo-Express server...
echo.

REM Check if MongoDB is running
echo Checking MongoDB connection...
netstat -ano | find "27017" >nul 2>&1

if errorlevel 1 (
    echo.
    echo WARNING: MongoDB may not be running on port 27017
    echo Please start MongoDB first with: node start-mongod.js
    echo.
    pause
) else (
    echo [OK] MongoDB is running on port 27017
    echo.
)

echo ================================================================
echo  LOGIN CREDENTIALS
echo ================================================================
echo.
echo Username: admin
echo Password: pass
echo Admin Mode: Enabled
echo.

echo ================================================================
echo  ACCESS INFORMATION
echo ================================================================
echo.
echo Web Interface: http://127.0.0.1:8081/
echo.
echo Open this URL in your web browser to manage MongoDB
echo.

echo ================================================================
echo  STARTING SERVER
echo ================================================================
echo.

REM Start Mongo-Express with admin privileges
call node_modules\.bin\mongo-express.cmd -u admin -p pass -a

echo.
echo ================================================================
echo  SERVER STOPPED
echo ================================================================
echo.
