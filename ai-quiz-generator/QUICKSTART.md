# AI Quiz Generator - Quick Start

## Prerequisites
- Python 3.9+ installed
- Node.js 16+ and npm installed

## Installation & Run

### Option 1: Quick Start (Automated)
Run the provided startup script:
```powershell
.\start.bat
```

### Option 2: Manual Start

#### 1. Backend Setup
```powershell
cd backend
pip install -r requirements.txt
python app.py
```
Backend will run on http://127.0.0.1:5000

#### 2. Frontend Setup (in a new terminal)
```powershell
cd frontend
npm install
npm run dev
```
Frontend will run on http://localhost:3000

## Usage

1. **Open** http://localhost:3000 in your browser
2. **Upload** a PDF/DOCX/PPT/TXT file OR paste text
3. **Generate** quiz by clicking "Generate Quiz"
4. **Attempt** the quiz interactively
5. **View** results with performance chart
6. **Export** results as PDF

## Features Demo

### Upload Files
- Supports: PDF, Word (.docx), PowerPoint (.pptx), TXT
- Auto-extracts text content

### Generate Quiz
- AI-powered question generation
- Types: MCQ, True/False, Short Answer
- Difficulty: Easy, Medium, Hard

### Attempt Quiz
- Interactive question interface
- Multiple choice radio buttons
- True/False buttons
- Short answer text input

### Results
- Score breakdown
- Performance pie chart
- Correct/incorrect highlighting
- PDF export with score summary

## Theme Toggle
Click "Toggle Theme" button in header to switch between Light/Dark mode

## Troubleshooting

### Backend won't start
- Ensure Python 3.9+ is installed: `python --version`
- Reinstall dependencies: `pip install -r requirements.txt --force-reinstall`

### Frontend won't start
- Ensure Node.js is installed: `node --version`
- Clear cache and reinstall: `rm -rf node_modules package-lock.json; npm install`

### AI model is slow
- First run downloads the model (~500MB)
- Subsequent runs load from cache
- Generation takes 30-60s depending on hardware

## Tech Stack
- Backend: Flask + Hugging Face Transformers (T5)
- Frontend: React + Vite + Tailwind CSS + Chart.js
- File Parsing: PyPDF2, python-docx, python-pptx

## Team
- AI Developer: Implemented NLP models, question generation, auto-grading
- Web Developer: Built UI/UX, animations, PDF export, responsive design
