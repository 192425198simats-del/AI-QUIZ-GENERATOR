import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import { showNotification } from '../components/Notification'
import { API_ENDPOINTS } from '../config/api'

export default function GeneratePage({ quiz, onGenerated, onBack }) {
  const [loading, setLoading] = useState(false)
  const [difficulty, setDifficulty] = useState('Medium')
  const [numQuestions, setNumQuestions] = useState(10)
  const [questionTypes, setQuestionTypes] = useState({
    MCQ: true,
    'True/False': true,
    'Short Answer': true
  })

  const handleTypeToggle = (type) => {
    setQuestionTypes(prev => ({ ...prev, [type]: !prev[type] }))
  }

  const generate = async () => {
    if (!quiz?.text || quiz.text.length < 50) {
      showNotification('⚠️ Text is too short\n\nPlease provide at least 50 characters', 'warning')
      return
    }
    
    // Check at least one type is selected
    const selectedTypes = Object.keys(questionTypes).filter(type => questionTypes[type])
    if (selectedTypes.length === 0) {
      showNotification('⚠️ Select at least one question type', 'warning')
      return
    }
    
    setLoading(true)
    showNotification(`🎯 Generating ${numQuestions} exam questions...\n\nThis may take ${Math.ceil(numQuestions / 10) * 5}-${Math.ceil(numQuestions / 10) * 10} seconds`, 'info')
    
    try {
      const res = await axios.post(API_ENDPOINTS.generateQuiz, { 
        text: quiz.text, 
        difficulty, 
        max_q: numQuestions,
        topic: 'Extracted Content',
        question_types: selectedTypes
      }, {
        timeout: Math.max(120000, numQuestions * 2000) // Scale timeout with question count
      })
      showNotification(`✅ Exam quiz generated!\n\n${res.data.questions.length} high-quality questions created`, 'success')
      onGenerated(res.data)
    } catch (err) {
      console.error('Generation error:', err)
      
      if (err.code === 'ECONNABORTED' || err.message.includes('timeout')) {
        showNotification('⏱️ Generation Timeout\n\nThe AI model took too long.\n\nTips:\n• Try with shorter text\n• Reduce number of questions\n• First generation loads model (slower)', 'warning')
      } else if (err.code === 'ERR_NETWORK' || err.message.includes('Network Error')) {
        showNotification('❌ Backend Connection Failed\n\nTroubleshooting:\n1. Ensure backend is running\n2. Check terminal for errors\n3. Backend URL: http://127.0.0.1:5000\n4. Restart: cd backend && python app.py', 'error')
      } else if (err.response?.status === 500) {
        showNotification('❌ Server error\n\nThe AI model crashed. Please restart the backend.', 'error')
      } else if (err.response?.data?.error) {
        showNotification(`❌ ${err.response.data.error}`, 'error')
      } else {
        showNotification(`❌ Generation failed\n\n${err.message}`, 'error')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="flex items-center justify-between mb-4">
        <button onClick={onBack} className="px-4 py-2 border rounded-lg btn hover:bg-gray-100 dark:hover:bg-gray-700">
          ← Back
        </button>
      </div>

      {/* Quiz Configuration Card */}
      <div className="card p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6">📝 Configure Your Exam Quiz</h2>
        
        {/* Number of Questions */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2">Number of Questions</label>
          <select 
            value={numQuestions} 
            onChange={(e) => setNumQuestions(Number(e.target.value))} 
            className="w-full border rounded-lg px-4 py-2 bg-white dark:bg-gray-800"
          >
            <option value={5}>5 Questions (Quick Quiz)</option>
            <option value={10}>10 Questions (Standard)</option>
            <option value={15}>15 Questions (Extended)</option>
            <option value={20}>20 Questions (Comprehensive)</option>
            <option value={30}>30 Questions (Full Test)</option>
            <option value={50}>50 Questions (Extended Exam)</option>
            <option value={100}>100 Questions (Maximum)</option>
          </select>
        </div>

        {/* Question Types */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-3">Select Question Types</label>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={questionTypes.MCQ}
                onChange={() => handleTypeToggle('MCQ')}
                className="w-5 h-5 rounded"
              />
              <span className="font-medium">Multiple Choice (MCQ)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={questionTypes['True/False']}
                onChange={() => handleTypeToggle('True/False')}
                className="w-5 h-5 rounded"
              />
              <span className="font-medium">True/False</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={questionTypes['Short Answer']}
                onChange={() => handleTypeToggle('Short Answer')}
                className="w-5 h-5 rounded"
              />
              <span className="font-medium">Short Answer</span>
            </label>
          </div>
        </div>

        {/* Difficulty Level */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2">Difficulty Level</label>
          <select 
            value={difficulty} 
            onChange={(e) => setDifficulty(e.target.value)} 
            className="w-full border rounded-lg px-4 py-2 bg-white dark:bg-gray-800"
          >
            <option value="Easy">Easy - Basic concepts</option>
            <option value="Medium">Medium - Standard difficulty</option>
            <option value="Hard">Hard - Advanced concepts</option>
          </select>
        </div>

        {/* Generate Button */}
        <button
          onClick={generate}
          disabled={loading}
          className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl btn font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <span className="loading">🎯</span>
              Generating {numQuestions} Questions... ({Math.ceil(numQuestions / 10) * 5}s)
            </>
          ) : (
            <>
              ✨ Generate Exam Quiz ({numQuestions} Questions)
            </>
          )}
        </button>
      </div>

      {/* Text Preview Card */}
      <section className="card p-6 rounded-xl shadow-lg">
        <h3 className="font-semibold mb-3 text-lg">📄 Source Text Preview</h3>
        <div className="max-h-96 overflow-auto p-4 border rounded-lg bg-gray-50 dark:bg-gray-800 text-sm">
          {quiz.text || 'No text available'}
        </div>
        <div className="mt-2 text-sm text-gray-500">
          {quiz.text?.length || 0} characters • Ready for exam question generation
        </div>
      </section>

      {/* Loading Indicator */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card p-6 rounded-xl text-center"
        >
          <div className="text-4xl mb-4 loading">🎓</div>
          <p className="text-lg font-medium">Generating exam-quality questions...</p>
          <p className="text-sm text-gray-500 mt-2">
            Creating {numQuestions} questions • ETA: {Math.ceil(numQuestions / 10) * 5}-{Math.ceil(numQuestions / 10) * 10} seconds
          </p>
        </motion.div>
      )}
    </motion.div>
  )
}
