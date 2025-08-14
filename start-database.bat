@echo off
echo Starting PostgreSQL database with Docker...
docker-compose up -d
echo.
echo Database is starting up...
echo Connection details:
echo   Host: localhost
echo   Port: 5432
echo   Database: gymbuddy
echo   Username: gymbuddy
echo   Password: password123
echo.
echo DATABASE_URL: postgresql://gymbuddy:password123@localhost:5432/gymbuddy
echo.
echo Waiting for database to be ready...
timeout /t 10 /nobreak
echo.
echo Database should now be ready!
echo You can now run: npm run db:push
pause

