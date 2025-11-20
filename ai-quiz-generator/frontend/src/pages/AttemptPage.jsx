import React, { useState } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import { showNotification } from '../components/Notification'
import { API_ENDPOINTS } from '../config/api'

export default function AttemptPage({ quiz, onFinished, onBack }) {
  const [answers, setAnswers] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (idx, val) => {
    setAnswers(a => ({ ...a, [idx]: val }))
  }

  const submit = async () => {
    const unanswered = quiz.questions.length - Object.keys(answers).length
    if (unanswered > 0) {
      const confirmed = window.confirm(`⚠️ You have ${unanswered} unanswered question${unanswered > 1 ? 's' : ''}.\n\nSubmit anyway?`)
      if (!confirmed) return
    }
    
    setSubmitting(true)
    showNotification('⏳ Evaluating your answers...', 'info')
    
    try {
      const res = await axios.post(API_ENDPOINTS.evaluate, { 
        quiz, 
        answers 
      }, {
        timeout: 10000
      })
      showNotification(`✅ Quiz evaluated!\n\nYour score: ${res.data.score}/${res.data.total}`, 'success')
      onFinished(res.data)
    } catch (err) {
      console.error('Evaluation error:', err)
      
      if (err.code === 'ERR_NETWORK' || err.message.includes('Network Error')) {
        showNotification('❌ Backend connection lost\n\nThe backend might have stopped. Please restart it.', 'error')
      } else if (err.response?.data?.error) {
        showNotification(`❌ ${err.response.data.error}`, 'error')
      } else {
        showNotification(`❌ Evaluation failed\n\n${err.message}`, 'error')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto"
    >
      <div className="mb-6 flex items-center justify-between">
        <button onClick={onBack} className="px-4 py-2 border rounded-lg btn hover:bg-gray-100 dark:hover:bg-gray-700">
          ← Back
        </button>
        <div className="text-lg font-semibold">
          📝 {quiz.questions.length} Questions | {Object.keys(answers).length} Answered
        </div>
      </div>

      <div className="space-y-5">
        {quiz.questions.map((q, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card p-5 rounded-xl shadow-lg"
          >
            <div className="flex gap-3 mb-3">
              <span className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-semibold">
                {i + 1}
              </span>
              <div className="flex-1">
                <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-200 mb-2">
                  {q.type}
                </span>
                <div className="font-medium text-lg">{q.question}</div>
              </div>
            </div>

            <div className="ml-11">
              {q.type === 'MCQ' && q.options && (
                <div className="space-y-2">
                  {q.options.map((opt, oi) => (
                    <label
                      key={oi}
                      className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition ${
                        answers[String(i)] === opt ? 'bg-blue-50 border-blue-500 dark:bg-blue-900' : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q${i}`}
                        checked={answers[String(i)] === opt}
                        onChange={() => handleChange(String(i), opt)}
                        className="w-4 h-4"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              )}
              {q.type === 'True/False' && (
                <div className="flex gap-3">
                  <button
                    onClick={() => handleChange(String(i), 'True')}
                    className={`flex-1 py-3 rounded-lg border font-semibold transition ${
                      answers[String(i)] === 'True' ? 'bg-green-500 text-white border-green-600' : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    ✓ True
                  </button>
                  <button
                    onClick={() => handleChange(String(i), 'False')}
                    className={`flex-1 py-3 rounded-lg border font-semibold transition ${
                      answers[String(i)] === 'False' ? 'bg-red-500 text-white border-red-600' : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    ✗ False
                  </button>
                </div>
              )}
              {q.type === 'Short Answer' && (
                <input
                  type="text"
                  value={answers[String(i)] || ''}
                  onChange={(e) => handleChange(String(i), e.target.value)}
                  placeholder="Type your answer..."
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={submit}
          disabled={submitting}
          className="px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl btn font-semibold text-lg disabled:opacity-50"
        >
          {submitting ? '⏳ Submitting...' : '✅ Submit Quiz'}
        </button>
      </div>
    </motion.div>
  )
}
