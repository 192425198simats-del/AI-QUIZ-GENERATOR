import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import { showNotification } from '../components/Notification'
import { API_ENDPOINTS } from '../config/api'

export default function HomePage({ onNext }) {
  const fileRef = useRef()
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)

  const upload = async (e) => {
    const f = fileRef.current.files[0]
    if (!f) {
      showNotification('⚠️ Please select a file first', 'warning')
      return
    }
    
    const form = new FormData()
    form.append('file', f)
    setLoading(true)
    
    try {
      const res = await axios.post(API_ENDPOINTS.upload, form, { 
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 30000
      })
      setText(res.data.text)
      showNotification(`✅ Success! ${res.data.text.length} characters extracted from ${res.data.filename}`, 'success')
    } catch (err) {
      console.error('Upload error:', err)
      
      if (err.code === 'ERR_NETWORK' || err.message.includes('Network Error')) {
        showNotification('❌ Backend Connection Failed\n\nTroubleshooting:\n1. Check if backend is running\n2. Open terminal and run: cd backend && python app.py\n3. Backend should start on http://127.0.0.1:5000\n4. Refresh this page once backend is running', 'error')
      } else if (err.response?.status === 400) {
        showNotification('❌ Invalid file format\n\nSupported: PDF, DOCX, PPTX, TXT', 'error')
      } else if (err.response?.data?.error) {
        showNotification(`❌ ${err.response.data.error}`, 'error')
      } else {
        showNotification(`❌ Upload failed\n\n${err.message || 'Unknown error'}`, 'error')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <section className="card p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          📁 Upload a Document
        </h2>
        <input
          ref={fileRef}
          type="file"
          className="mb-4 w-full p-2 border rounded-lg"
          accept=".pdf,.docx,.pptx,.txt"
        />
        <div className="flex gap-3">
          <button
            onClick={upload}
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg btn disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '⏳ Extracting...' : '📤 Upload & Extract'}
          </button>
          <button
            onClick={() => { fileRef.current.value = null; setText('') }}
            className="px-6 py-2 border rounded-lg btn hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            🗑️ Clear
          </button>
        </div>
        <p className="mt-3 text-sm text-gray-500">Supported: PDF, Word (.docx), PowerPoint (.pptx), TXT</p>
      </section>

      <div className="text-center text-gray-500 font-semibold">OR</div>

      <section className="card p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          ✍️ Paste Text Directly
        </h2>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={12}
          placeholder="Paste your content here... (minimum 50 characters)"
          className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <div className="mt-4 flex justify-between items-center">
          <span className="text-sm text-gray-500">{text.length} characters</span>
          <button
            onClick={() => {
              if (text.length < 50) {
                showNotification('⚠️ Please enter at least 50 characters', 'warning')
              } else {
                onNext(text)
              }
            }}
            className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg btn font-semibold"
          >
            🚀 Generate Quiz
          </button>
        </div>
      </section>
    </motion.div>
  )
}
