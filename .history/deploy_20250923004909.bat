@echo off
echo 🚀 Deploying AI Social Media Platform...
echo.

echo ✅ Building production version...
call npm run build

echo ✅ Build complete! 

echo 📝 Next steps:
echo 1. Push your code to GitHub:
echo    git add .
echo    git commit -m "Ready for deployment"
echo    git push origin main
echo.
echo 2. Deploy backend to Railway:
echo    - Go to railway.app
echo    - Connect your GitHub repo
echo    - Set environment variables
echo.
echo 3. Deploy frontend to Netlify:
echo    - Go to netlify.com  
echo    - Import from GitHub
echo    - Set VITE_API_URL environment variable
echo.
echo 📚 See DEPLOYMENT.md for detailed instructions
pause