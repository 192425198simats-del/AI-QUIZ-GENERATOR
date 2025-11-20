# 🚀 How to Run AI Quiz Generator

## Quick Start (Recommended)

### Option 1: Use the Batch File (Easiest!)
1. Double-click **`run.bat`** in the project folder
2. Two command windows will open automatically
3. Wait 10-15 seconds for servers to start
4. Open browser: **http://localhost:3001** (or 3000)

---

## Manual Start

### Step 1: Start Backend Server
Open a terminal and run:
```powershell
cd "c:\Users\ram charan\OneDrive\Desktop\AI 3\ai-quiz-generator\backend"
python app.py
```

**Expected Output:**
```
============================================================
🚀 AI Quiz Generator Backend Starting...
============================================================
📍 Server: http://127.0.0.1:5000
💚 Health Check: http://127.0.0.1:5000/health
🔌 API Endpoints: http://127.0.0.1:5000/api/...
============================================================

 * Running on http://127.0.0.1:5000
 * Debugger is active!
```

✅ **Backend is ready when you see**: `Running on http://127.0.0.1:5000`

---

### Step 2: Start Frontend Server
Open **another terminal** and run:
```powershell
cd "c:\Users\ram charan\OneDrive\Desktop\AI 3\ai-quiz-generator\frontend"
npm run dev
```

**Expected Output:**
```
  VITE v5.4.21  ready in 600 ms

  ➜  Local:   http://localhost:3001/
  ➜  press h + enter to show help
```

✅ **Frontend is ready when you see**: `Local: http://localhost:3001/`

---

### Step 3: Open in Browser
Navigate to: **http://localhost:3001** (or check the port shown in terminal)

---

## ❌ Troubleshooting

### Backend Won't Start
```powershell
# Check Python version (need 3.8+)
python --version

# Reinstall dependencies
cd backend
pip install -r requirements.txt

# Try starting again
python app.py
```

### Frontend Won't Start
```powershell
# Reinstall dependencies
cd frontend
npm install

# Try starting again
npm run dev
```

### "Backend Connection Failed" Error
1. **Check if backend is running** - Look for terminal window with Flask messages
2. **Verify URL** - Backend should be on `http://127.0.0.1:5000`
3. **Restart backend** - Close backend terminal and start again
4. **Check firewall** - Ensure port 5000 isn't blocked
5. **Test health endpoint** - Open `http://127.0.0.1:5000/health` in browser

### Port Already in Use
```powershell
# Backend (port 5000)
netstat -ano | findstr :5000
# Kill the process using that port

# Frontend will auto-switch to 3001 if 3000 is busy
```

---

## 🛑 How to Stop

- Press **`CTRL+C`** in each terminal window
- Or close the command windows directly

---

## ✅ Verify Everything is Working

1. **Backend Health Check**: http://127.0.0.1:5000/health
   - Should show: `{"status": "ok", "message": "Backend is running"}`

2. **Frontend**: http://localhost:3001
   - Should show the quiz generator homepage

3. **Test Upload**: Try uploading a .txt file or pasting text

---

## 📞 Need Help?

- Check the main `README.md` for full documentation
- Review `PROJECT_SUMMARY.md` for project details
- Look at backend terminal for error messages
- Frontend errors appear in browser console (F12)
