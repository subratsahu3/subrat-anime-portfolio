@echo off
title Deploy subratsahu3-portfolio to Cloudflare (24/7)
cd /d "%~dp0"
echo.
echo Deploying to permanent 24/7 Cloudflare URL...
call npm run deploy
echo.
echo Done! Live URL: https://subratsahu3-portfolio.edge-node-6eade761.workers.dev
pause
