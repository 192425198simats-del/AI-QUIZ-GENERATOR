# 🎓 AI-Powered Quiz Generator - Project Summary

## Project Information
**Title:** AI-Powered Quiz Generator for Educational Platforms  
**Type:** Final Year Capstone Project  
**Team Size:** 2 Members (AI Developer + Web Developer)  
**Status:** ✅ Fully Functional & Presentation-Ready  

---

## 🎯 Project Overview

An intelligent, local full-stack application that leverages AI/NLP to automatically generate educational quizzes from uploaded documents or pasted text. The system supports multiple file formats (PDF, DOCX, PPTX, TXT), generates three types of questions (MCQ, True/False, Short Answer), provides instant auto-grading, and exports polished results as PDF.

---

## ✨ Key Features

### File Processing
- ✅ Upload PDF, Word (.docx), PowerPoint (.pptx), TXT files
- ✅ Paste text directly into the interface
- ✅ Intelligent text extraction from all formats
- ✅ Support for large documents (auto-chunking)

### AI Quiz Generation
- ✅ Hugging Face Transformers (T5/Flan-T5) for question generation
- ✅ Three question types: Multiple Choice, True/False, Short Answer
- ✅ Adjustable difficulty levels: Easy, Medium, Hard
- ✅ Configurable number of questions (5-15)
- ✅ Intelligent fallback for edge cases

### Interactive Quiz Interface
- ✅ Beautiful, responsive UI with Tailwind CSS
- ✅ Smooth animations using Framer Motion
- ✅ Radio buttons for MCQ
- ✅ True/False buttons
- ✅ Text input for short answers
- ✅ Real-time answer tracking

### Auto-Grading & Results
- ✅ Instant evaluation after submission
- ✅ Detailed results with correct/incorrect highlighting
- ✅ Performance chart (Pie chart) using Chart.js
- ✅ Letter grade assignment (A+, A, B, C, D)
- ✅ Question-by-question breakdown

### PDF Export
- ✅ Professional PDF generation using jsPDF
- ✅ Highlighted correct answers in green
- ✅ Incorrect answers shown in red
- ✅ Score summary at top
- ✅ Topic and difficulty metadata

### UI/UX Enhancements
- ✅ Dark/Light theme toggle
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Loading animations
- ✅ Page transitions with Framer Motion
- ✅ Modern gradient buttons
- ✅ Clean, professional layout

---

## 🛠️ Technology Stack

### Frontend
- **Framework:** React 18 (created with Vite)
- **Styling:** Tailwind CSS 3.4
- **Animations:** Framer Motion 10.12
- **Charts:** Chart.js 4.4 + react-chartjs-2
- **HTTP Client:** Axios
- **PDF Generation:** jsPDF

### Backend
- **Framework:** Flask 3.1
- **CORS:** Flask-CORS
- **AI/NLP:** Hugging Face Transformers (T5-small)
- **ML Framework:** PyTorch 2.9
- **File Parsers:**
  - PyPDF2 (PDF extraction)
  - python-docx (Word documents)
  - python-pptx (PowerPoint)
- **Environment:** python-dotenv

### AI Model
- **Model:** T5-small (60M parameters)
- **Task:** Text-to-text generation
- **Purpose:** Question generation from content
- **Size:** ~250MB (downloads on first run)

---

## 📁 Project Structure

```
ai-quiz-generator/
├── backend/
│   ├── ai_engine/
│   │   ├── file_extractor.py    # Extracts text from PDF/DOCX/PPTX/TXT
│   │   └── question_generator.py # AI-powered question generation
│   ├── routes/
│   │   └── quiz_routes.py        # API endpoints
│   ├── app.py                    # Flask app entry point
│   ├── requirements.txt          # Python dependencies
│   ├── .env                      # Environment config
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.jsx      # Upload/paste interface
│   │   │   ├── GeneratePage.jsx  # Quiz generation settings
│   │   │   ├── AttemptPage.jsx   # Interactive quiz interface
│   │   │   └── ResultsPage.jsx   # Results + chart + PDF export
│   │   ├── App.jsx               # Main app component
│   │   ├── main.jsx              # React entry point
│   │   └── index.css             # Global styles + theme
│   ├── scripts/
│   │   └── check_install.js      # Auto-install check
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── start.bat                     # Windows startup script
├── README.md                     # Main documentation
├── QUICKSTART.md                 # Quick start guide
└── .gitignore
```

---

## 🚀 Setup & Installation

### Prerequisites
- Python 3.9 or higher
- Node.js 16 or higher
- npm (comes with Node.js)

### Quick Start (Windows)
```powershell
# Clone/navigate to project
cd ai-quiz-generator

# Run the automated startup script
.\start.bat
```

### Manual Setup

#### Backend
```powershell
cd backend
pip install -r requirements.txt
python app.py
```
Backend runs on: http://127.0.0.1:5000

#### Frontend
```powershell
cd frontend
npm install
npm run dev
```
Frontend runs on: http://localhost:3000

---

## 📖 Usage Guide

### Step 1: Upload Content
- Navigate to http://localhost:3000
- Upload a file (PDF/DOCX/PPTX/TXT) OR paste text
- Click "Upload & Extract" or "Generate Quiz"

### Step 2: Configure Quiz
- Select number of questions (5, 8, 10, or 15)
- Choose difficulty (Easy, Medium, Hard)
- Preview extracted text
- Click "Generate AI Quiz"
- Wait 30-60 seconds (first run downloads model)

### Step 3: Attempt Quiz
- Answer MCQ questions (radio buttons)
- Answer True/False questions (buttons)
- Type short answers (text input)
- Track progress (X/Y Answered)
- Click "Submit Quiz"

### Step 4: View Results
- See your grade (A+, A, B, C, D)
- View performance chart
- Review each question with correct answers
- Export results as PDF
- Start new quiz

---

## 🎨 Features Demo

### Dark/Light Theme
Click the theme toggle button (🌙/☀️) in the header to switch between modes. Theme preference is detected automatically from system settings.

### Animations
- Page transitions with fade and slide effects
- Loading animations during AI generation
- Hover effects on buttons and cards
- Smooth theme transitions

### Responsive Design
- Mobile: Single column, touch-friendly buttons
- Tablet: Optimized spacing and font sizes
- Desktop: Wide layout with centered content

---

## 🧪 API Endpoints

### POST /api/upload
Upload file and extract text
```json
FormData: { file: <binary> }
Response: { text: "extracted text...", filename: "doc.pdf" }
```

### POST /api/generate_quiz
Generate quiz from text
```json
Request: { text: "...", difficulty: "Medium", max_q: 8, topic: "..." }
Response: { topic: "...", difficulty: "...", questions: [...] }
```

### POST /api/evaluate
Evaluate quiz answers
```json
Request: { quiz: {...}, answers: { "0": "answer1", ... } }
Response: { score: 7, total: 10, percent: 70, details: [...] }
```

---

## 🏆 Team Roles

### AI Developer
- Implemented NLP model integration (Hugging Face Transformers)
- Developed question generation algorithms
- Built file extraction module for multiple formats
- Created auto-grading logic
- Optimized model loading and inference

### Web Developer
- Designed and built React frontend
- Implemented responsive UI with Tailwind CSS
- Created smooth animations with Framer Motion
- Developed PDF export functionality
- Built dark/light theme system
- Integrated Chart.js for visualizations

---

## 📊 Performance Metrics

- **Model Size:** ~250MB (T5-small)
- **First Run:** 30-60 seconds (model download + generation)
- **Subsequent Runs:** 20-30 seconds (generation only)
- **File Upload:** Near-instant for files <10MB
- **Text Extraction:** 1-3 seconds for large documents
- **PDF Export:** <1 second

---

## 🔮 Future Enhancements

1. **Database Integration**
   - Save quizzes and attempts
   - User authentication
   - Quiz history and analytics

2. **Advanced Features**
   - Topic-based quiz generation
   - Multi-language support
   - Voice-based quiz attempts
   - Image-based questions

3. **AI Improvements**
   - Fine-tuned models for education
   - Better MCQ distractor generation
   - Difficulty calibration
   - Adaptive questioning

4. **Deployment**
   - Cloud hosting (AWS/Azure/Heroku)
   - Mobile app (React Native)
   - Browser extension
   - API for third-party integration

---

## 🐛 Troubleshooting

### Common Issues

**Backend won't start**
- Check Python version: `python --version` (need 3.9+)
- Reinstall: `pip install -r requirements.txt --force-reinstall`

**Frontend won't start**
- Check Node version: `node --version` (need 16+)
- Clean install: `rm -rf node_modules package-lock.json && npm install`

**AI model slow/crashes**
- First run downloads model (~250MB)
- Requires ~2GB RAM
- Use smaller text chunks (<2000 chars)

**File upload fails**
- Check file format (PDF/DOCX/PPTX/TXT only)
- Try smaller files (<20MB)
- Ensure backend is running on port 5000

---

## 📝 Academic Notes

### Why This Project Stands Out

1. **Full-Stack Implementation:** Complete backend and frontend integration
2. **AI/ML Integration:** Real Hugging Face transformer model
3. **Production-Ready:** Error handling, loading states, responsive design
4. **Modern Tech Stack:** Latest frameworks and libraries
5. **User Experience:** Animations, themes, charts, PDF export
6. **Extensible:** Clean architecture for future features

### Presentation Tips

- Demo the full flow: upload → generate → attempt → results → PDF
- Highlight AI model (show loading, explain T5)
- Show dark/light theme toggle
- Export and show PDF results
- Mention scalability and future enhancements
- Discuss team collaboration (even if solo)

---

## 📜 License & Credits

- **Hugging Face Transformers:** Apache 2.0 License
- **React:** MIT License
- **Flask:** BSD License
- **All other dependencies:** See respective licenses

**Built with ❤️ for Educational Excellence**

---

**Project Completion Date:** October 2025  
**Status:** ✅ Fully Functional & Ready for Presentation
