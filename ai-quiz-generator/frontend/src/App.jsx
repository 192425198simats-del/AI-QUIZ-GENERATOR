import React, { useState, useEffect } from 'react'
import { NotificationProvider } from './components/Notification'
import HomePage from './pages/HomePage'
import GeneratePage from './pages/GeneratePage'
import AttemptPage from './pages/AttemptPage'
import ResultsPage from './pages/ResultsPage'

export default function App() {
  const [page, setPage] = useState('home')
  const [quiz, setQuiz] = useState(null)
  const [results, setResults] = useState(null)
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark')
      document.documentElement.setAttribute('data-theme', 'dark')
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    if (newTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
  }

  return (
    <NotificationProvider>
      <div className="min-h-screen p-4 md:p-6 lg:p-8">
        <header className="max-w-6xl mx-auto mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI-Powered Quiz Generator
            </h1>
            <p className="text-sm text-gray-500 mt-1">Generate intelligent quizzes from any document</p>
          </div>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 border rounded-lg btn hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
          >
            {theme === 'light' ? '🌙' : '☀️'}
            <span className="hidden sm:inline">{theme === 'light' ? 'Dark' : 'Light'}</span>
          </button>
        </header>

        <main className="max-w-6xl mx-auto">
          {page === 'home' && (
            <HomePage onNext={(text) => { setPage('generate'); setQuiz({ text }) }} />
          )}
          {page === 'generate' && (
            <GeneratePage quiz={quiz} onGenerated={(q) => { setQuiz(q); setPage('attempt') }} onBack={() => setPage('home')} />
          )}
          {page === 'attempt' && (
            <AttemptPage quiz={quiz} onFinished={(res) => { setResults(res); setPage('results') }} onBack={() => setPage('generate')} />
          )}
          {page === 'results' && (
            <ResultsPage quiz={quiz} results={results} onBack={() => setPage('attempt')} onHome={() => setPage('home')} />
          )}
        </main>

        <footer className="max-w-6xl mx-auto mt-12 text-center text-sm text-gray-500">
          <p>AI Developer + Web Developer | Capstone Project 2025</p>
        </footer>
      </div>
    </NotificationProvider>
  )
}
