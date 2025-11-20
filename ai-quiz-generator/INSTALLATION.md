# ✅ Installation & Verification Checklist

## Pre-Installation Requirements

### Check Python Installation
```powershell
python --version
```
**Expected:** Python 3.9.0 or higher  
**If not installed:** Download from https://www.python.org/downloads/

### Check Node.js Installation
```powershell
node --version
npm --version
```
**Expected:** Node v16.0.0 or higher, npm 7.0.0 or higher  
**If not installed:** Download from https://nodejs.org/

---

## Installation Steps

### Step 1: Navigate to Project
```powershell
cd "c:\Users\ram charan\OneDrive\Desktop\AI 3\ai-quiz-generator"
```

### Step 2: Install Backend Dependencies
```powershell
cd backend
pip install -r requirements.txt
```

**Expected output:**
- Successfully installed flask, transformers, torch, etc.
- No error messages

**If errors occur:**
```powershell
pip install --upgrade pip
pip install -r requirements.txt --force-reinstall
```

### Step 3: Install Frontend Dependencies
```powershell
cd ..\frontend
npm install
```

**Expected output:**
- added 259 packages
- No critical errors (warnings are OK)

**If errors occur:**
```powershell
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

---

## Running the Application

### Terminal 1: Start Backend
```powershell
cd backend
python app.py
```

**Expected output:**
```
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
Press CTRL+C to quit
```

✅ **Verification:** Visit http://127.0.0.1:5000 (should show "404" - that's OK!)

### Terminal 2: Start Frontend
```powershell
cd frontend
npm run dev
```

**Expected output:**
```
VITE v5.4.21  ready in 561 ms
➜  Local:   http://localhost:3000/
```

✅ **Verification:** Visit http://localhost:3000 (should show the quiz app!)

---

## Testing the Application

### Test 1: Upload/Paste Text
1. Open http://localhost:3000
2. Paste this sample text:
   ```
   The water cycle is the continuous movement of water on, above, and below the surface of the Earth. 
   Water evaporates from oceans, forms clouds, falls as precipitation, and returns to the oceans. 
   This cycle is essential for life on Earth and helps regulate the planet's temperature.
   ```
3. Click "🚀 Generate Quiz"

**Expected:** Redirects to Generate page

### Test 2: Generate Quiz
1. Select difficulty: Medium
2. Select questions: 5
3. Click "✨ Generate AI Quiz"

**Expected:**
- Shows "Generating... (30-60s)" message
- First run: Downloads AI model (~250MB)
- After 30-60s: Shows quiz with 5 questions

### Test 3: Attempt Quiz
1. Answer all questions
2. Click "✅ Submit Quiz"

**Expected:** Shows results page with score and chart

### Test 4: Export PDF
1. Click "📄 Export PDF"

**Expected:** Downloads `quiz_results_[timestamp].pdf`

### Test 5: Theme Toggle
1. Click "🌙" or "☀️" button in header

**Expected:** Interface switches between light/dark theme

---

## Verification Checklist

- [ ] Python 3.9+ installed
- [ ] Node.js 16+ installed
- [ ] Backend dependencies installed (no errors)
- [ ] Frontend dependencies installed (no errors)
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can access http://localhost:3000
- [ ] Can paste/upload text
- [ ] Can generate quiz (first run takes 30-60s)
- [ ] Can attempt quiz
- [ ] Can view results with chart
- [ ] Can export PDF
- [ ] Theme toggle works
- [ ] No console errors in browser

---

## Common Issues & Solutions

### Issue: "Port already in use"

**Backend (Port 5000):**
```powershell
# Windows: Find and kill process
netstat -ano | findstr :5000
taskkill /PID [process_id] /F
```

**Frontend (Port 3000):**
```powershell
# Edit vite.config.js, change port:
server: { port: 3001 }
```

### Issue: "Module not found" errors

**Backend:**
```powershell
pip list  # Check installed packages
pip install [missing_package]
```

**Frontend:**
```powershell
npm list  # Check installed packages
npm install [missing_package]
```

### Issue: AI model download fails

**Solution:**
- Check internet connection
- Try again (downloads ~250MB)
- Or manually download model:
  ```powershell
  python -c "from transformers import AutoTokenizer, AutoModelForSeq2SeqLM; AutoTokenizer.from_pretrained('t5-small'); AutoModelForSeq2SeqLM.from_pretrained('t5-small')"
  ```

### Issue: Quiz generation takes too long

**Possible causes:**
- First run downloads model
- Low RAM (need 2GB+)
- Text too long

**Solution:**
- Reduce text length to <2000 characters
- Reduce max_q to 5 questions
- Close other applications

### Issue: PDF export doesn't work

**Check:**
- Browser allows downloads
- jsPDF is installed: `npm list jspdf`
- No console errors in browser DevTools (F12)

---

## Performance Benchmarks

### First Run
- Model download: 1-3 minutes (one-time)
- Quiz generation: 30-60 seconds
- Total: ~2-4 minutes

### Subsequent Runs
- Quiz generation: 20-40 seconds
- File upload: 1-3 seconds
- Evaluation: <1 second
- PDF export: <1 second

### Resource Usage
- RAM: 2-3 GB (AI model loaded)
- Disk: ~500 MB (model + dependencies)
- CPU: Moderate during generation

---

## Next Steps

### For Development
- Modify frontend: Edit files in `frontend/src/`
- Modify backend: Edit files in `backend/`
- Hot reload: Both servers auto-reload on file changes

### For Production
- Build frontend: `npm run build`
- Use production WSGI server (gunicorn/waitress)
- Set up reverse proxy (nginx/Apache)
- Configure environment variables

### For Deployment
- See `PROJECT_SUMMARY.md` for deployment guide
- Consider cloud platforms: Heroku, AWS, Azure
- Add authentication and database

---

## Support & Documentation

- **Quick Start:** See `QUICKSTART.md`
- **Full Documentation:** See `PROJECT_SUMMARY.md`
- **API Reference:** See `README.md`
- **Backend Test:** Run `python backend/test_backend.py`

---

## Success Criteria

✅ **Installation Successful If:**
1. Both servers start without errors
2. Can access frontend at http://localhost:3000
3. Can generate quiz from sample text
4. Can submit quiz and see results
5. Can export PDF
6. Theme toggle works

🎉 **Congratulations!** Your AI Quiz Generator is ready to use!

---

**Last Updated:** October 2025  
**Status:** ✅ Production Ready
