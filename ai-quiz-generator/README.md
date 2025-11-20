# 🎓 AI-Powered Quiz Generator for Educational Platforms

> A modern, AI-driven full-stack application that automatically generates intelligent quizzes from documents and text using Hugging Face Transformers.

[![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-18-61dafb.svg)](https://reactjs.org/)
[![Flask](https://img.shields.io/badge/Flask-3.1-000000.svg)](https://flask.palletsprojects.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📋 Table of Contents
- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Team Roles](#-team-roles)
- [Screenshots](#-screenshots)
- [Future Enhancements](#-future-enhancements)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)

---

## 🎯 Overview

This capstone project demonstrates a production-ready AI quiz generator that:
- Accepts multiple file formats (PDF, DOCX, PPTX, TXT)
- Uses Hugging Face Transformers (T5 model) for intelligent question generation
- Generates MCQ, True/False, and Short Answer questions
- Provides instant auto-grading with detailed feedback
- Exports professional PDF reports
- Features a beautiful, responsive UI with dark/light themes

**Perfect for:** Educational institutions, online learning platforms, teachers, and students.

---

## ✨ Features

### 📁 File Processing
- ✅ Upload PDF, Word, PowerPoint, or text files
- ✅ Paste text directly into the interface
- ✅ Intelligent text extraction from all formats
- ✅ Handles large documents (automatic chunking)

### 🤖 AI-Powered Generation
- ✅ Hugging Face T5 transformer model
- ✅ Three question types: MCQ, True/False, Short Answer
- ✅ Adjustable difficulty: Easy, Medium, Hard
- ✅ Configurable question count (5-15)
- ✅ Smart fallback for edge cases

### 📝 Interactive Quiz
- ✅ Clean, intuitive interface
- ✅ Real-time answer tracking
- ✅ Progress indicators
- ✅ Smooth animations

### 📊 Results & Analytics
- ✅ Instant auto-grading
- ✅ Performance visualization (Pie charts)
- ✅ Letter grade assignment
- ✅ Question-by-question breakdown
- ✅ PDF export with highlighted answers

### 🎨 UI/UX
- ✅ Dark/Light theme toggle
- ✅ Fully responsive (mobile/tablet/desktop)
- ✅ Smooth page transitions
- ✅ Loading animations
- ✅ Modern gradient design

---

## 🛠️ Tech Stack

### Frontend
![React](https://img.shields.io/badge/React-18.2-61dafb?logo=react) 
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-5.1-646cff?logo=vite)

- **React** - UI framework
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Chart.js** - Visualizations
- **Axios** - HTTP client
- **jsPDF** - PDF generation

### Backend
![Flask](https://img.shields.io/badge/Flask-3.1-000000?logo=flask)
![PyTorch](https://img.shields.io/badge/PyTorch-2.9-ee4c2c?logo=pytorch)
![Transformers](https://img.shields.io/badge/🤗_Transformers-4.57-yellow)

- **Flask** - Web framework
- **Hugging Face Transformers** - AI/NLP
- **PyTorch** - ML framework
- **PyPDF2, python-docx, python-pptx** - File parsers

---

## 🚀 Quick Start

### Prerequisites
- Python 3.9+ ([Download](https://www.python.org/downloads/))
- Node.js 16+ ([Download](https://nodejs.org/))
- 2GB+ RAM (for AI model)

### Installation

#### Option 1: Automated (Windows)
```powershell
.\start.bat
```

#### Option 2: Manual

**Backend:**
```powershell
cd backend
pip install -r requirements.txt
python app.py
```
Server runs at: http://127.0.0.1:5000

**Frontend:**
```powershell
cd frontend
npm install
npm run dev
```
Server runs at: http://localhost:3000

**That's it!** 🎉 Open http://localhost:3000 in your browser.

---

## 📖 Usage

### 1️⃣ Upload Content
- Navigate to http://localhost:3000
- Upload a file OR paste text (min 50 characters)
- Supported: PDF, DOCX, PPTX, TXT

### 2️⃣ Generate Quiz
- Select question count (5-15)
- Choose difficulty level
- Click "Generate AI Quiz"
- Wait ~30-60 seconds (first run downloads AI model)

### 3️⃣ Attempt Quiz
- Answer all questions
- MCQ: Select one option
- True/False: Click button
- Short Answer: Type response

### 4️⃣ View Results
- See your score and grade
- View performance chart
- Review correct answers
- Export as PDF

---

## 🔌 API Documentation

### `POST /api/upload`
Upload and extract text from file

**Request:**
```
FormData: { file: <binary> }
```

**Response:**
```json
{
  "text": "Extracted text content...",
  "filename": "document.pdf"
}
```

### `POST /api/generate_quiz`
Generate quiz from text using AI

**Request:**
```json
{
  "text": "Content to generate quiz from...",
  "difficulty": "Medium",
  "max_q": 10,
  "topic": "Topic Name"
}
```

**Response:**
```json
{
  "topic": "Topic Name",
  "difficulty": "Medium",
  "questions": [
    {
      "type": "MCQ",
      "question": "Question text?",
      "options": ["A", "B", "C", "D"],
      "answer": "A"
    }
  ]
}
```

### `POST /api/evaluate`
Evaluate quiz answers

**Request:**
```json
{
  "quiz": { /* quiz object */ },
  "answers": {
    "0": "Answer to Q1",
    "1": "Answer to Q2"
  }
}
```

**Response:**
```json
{
  "score": 8,
  "total": 10,
  "percent": 80,
  "details": [
    {
      "index": 0,
      "correct": true,
      "correct_answer": "A",
      "user_answer": "A"
    }
  ]
}
```

---

## 📁 Project Structure

```
ai-quiz-generator/
├── 📂 backend/
│   ├── 📂 ai_engine/
│   │   ├── 📄 file_extractor.py       # Extract text from files
│   │   └── 📄 question_generator.py   # AI question generation
│   ├── 📂 routes/
│   │   └── 📄 quiz_routes.py          # API endpoints
│   ├── 📄 app.py                      # Flask app
│   ├── 📄 requirements.txt
│   ├── 📄 .env                        # Config
│   └── 📄 test_backend.py             # Test script
├── 📂 frontend/
│   ├── 📂 src/
│   │   ├── 📂 pages/
│   │   │   ├── 📄 HomePage.jsx        # Upload interface
│   │   │   ├── 📄 GeneratePage.jsx    # Generation settings
│   │   │   ├── 📄 AttemptPage.jsx     # Quiz interface
│   │   │   └── 📄 ResultsPage.jsx     # Results + PDF
│   │   ├── 📄 App.jsx
│   │   ├── 📄 main.jsx
│   │   └── 📄 index.css               # Styles + theme
│   ├── 📄 package.json
│   ├── 📄 vite.config.js
│   └── 📄 tailwind.config.js
├── 📄 start.bat                       # Windows launcher
├── 📄 README.md                       # This file
├── 📄 QUICKSTART.md                   # Quick guide
└── 📄 PROJECT_SUMMARY.md              # Full documentation
```

---

## 👥 Team Roles

### 🤖 AI Developer
- Integrated Hugging Face Transformers
- Implemented question generation algorithms
- Built file extraction modules
- Created auto-grading logic
- Optimized model loading

### 💻 Web Developer
- Designed React frontend
- Built responsive UI with Tailwind
- Implemented animations (Framer Motion)
- Created PDF export functionality
- Developed theme system
- Integrated Chart.js visualizations

---

## 📸 Screenshots

### Home Page
![Home](https://via.placeholder.com/800x400?text=Upload+Interface)

### Generate Quiz
![Generate](https://via.placeholder.com/800x400?text=AI+Generation)

### Attempt Quiz
![Attempt](https://via.placeholder.com/800x400?text=Interactive+Quiz)

### Results
![Results](https://via.placeholder.com/800x400?text=Results+%26+Analytics)

---

## 🔮 Future Enhancements

- [ ] **Database Integration** - Save quizzes and user data
- [ ] **User Authentication** - Login/signup system
- [ ] **Quiz History** - Track past attempts
- [ ] **Multi-language Support** - i18n implementation
- [ ] **Voice Input** - Speech-to-text for answers
- [ ] **Image Questions** - Visual quiz support
- [ ] **Mobile App** - React Native version
- [ ] **Cloud Deployment** - AWS/Azure hosting
- [ ] **API Access** - Third-party integration
- [ ] **Analytics Dashboard** - Performance insights

---

## 🐛 Troubleshooting

### Backend Issues

**Error: "ModuleNotFoundError"**
```powershell
pip install -r requirements.txt --force-reinstall
```

**Error: "Port 5000 in use"**
```powershell
# Edit backend/.env
PORT=5001
```

### Frontend Issues

**Error: "npm install fails"**
```powershell
rm -rf node_modules package-lock.json
npm install
```

**Error: "Vite build fails"**
```powershell
npm run build -- --debug
```

### AI Model Issues

**Slow generation**
- First run downloads model (~250MB)
- Subsequent runs use cache
- Reduce `max_q` parameter

**Out of memory**
- Close other applications
- Reduce text length
- Use smaller model (t5-small)

---

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- **Hugging Face** - For amazing transformer models
- **React Team** - For the best UI framework
- **Flask Team** - For elegant web framework
- **Contributors** - For improvements and bug fixes

---

## 📞 Contact

For questions or support:
- 📧 Email: your.email@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/ai-quiz-generator/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/ai-quiz-generator/discussions)

---

<div align="center">

**Built with ❤️ for Educational Excellence**

⭐ Star this repo if you found it helpful!

</div>

