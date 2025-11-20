import React from 'react'
import { motion } from 'framer-motion'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Pie } from 'react-chartjs-2'
import jsPDF from 'jspdf'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function ResultsPage({ quiz, results, onBack, onHome }) {
  const data = {
    labels: ['Correct', 'Incorrect'],
    datasets: [{
      data: [results.score, results.total - results.score],
      backgroundColor: ['#22c55e', '#ef4444'],
      borderWidth: 0
    }]
  }

  const chartOptions = {
    plugins: {
      legend: {
        position: 'bottom',
        labels: { font: { size: 14 } }
      }
    }
  }

  const exportPDF = () => {
    const doc = new jsPDF()
    doc.setFontSize(18)
    doc.setTextColor(59, 130, 246)
    doc.text('Quiz Results', 105, 15, { align: 'center' })
    
    doc.setFontSize(12)
    doc.setTextColor(0, 0, 0)
    doc.text(`Topic: ${quiz.topic || 'General'}`, 20, 30)
    doc.text(`Difficulty: ${quiz.difficulty || 'Medium'}`, 20, 38)
    doc.text(`Score: ${results.score}/${results.total} (${Math.round(results.percent)}%)`, 20, 46)
    
    doc.setLineWidth(0.5)
    doc.line(20, 50, 190, 50)
    
    let y = 60
    results.details.forEach((d, i) => {
      const q = quiz.questions[i]
      const correct = d.correct
      
      // Question number and text
      doc.setFontSize(11)
      doc.setTextColor(0, 0, 0)
      const qText = `${i + 1}. ${q.question}`
      const qLines = doc.splitTextToSize(qText, 170)
      doc.text(qLines, 20, y)
      y += qLines.length * 6
      
      // Correct/Incorrect indicator
      if (correct) {
        doc.setTextColor(34, 197, 94)
        doc.text('✓ Correct', 25, y)
      } else {
        doc.setTextColor(239, 68, 68)
        doc.text('✗ Incorrect', 25, y)
      }
      y += 6
      
      // User answer
      doc.setTextColor(100, 100, 100)
      doc.setFontSize(10)
      doc.text(`Your answer: ${d.user_answer || '(no answer)'}`, 25, y)
      y += 5
      
      // Correct answer (highlight if wrong)
      if (!correct) {
        doc.setTextColor(34, 197, 94)
        doc.text(`Correct answer: ${d.correct_answer}`, 25, y)
        y += 5
      }
      
      y += 5
      
      // New page if needed
      if (y > 270) {
        doc.addPage()
        y = 20
      }
    })
    
    doc.save(`quiz_results_${Date.now()}.pdf`)
  }

  const getGrade = (percent) => {
    if (percent >= 90) return { grade: 'A+', color: 'text-green-600', emoji: '🏆' }
    if (percent >= 80) return { grade: 'A', color: 'text-green-500', emoji: '🌟' }
    if (percent >= 70) return { grade: 'B', color: 'text-blue-500', emoji: '👍' }
    if (percent >= 60) return { grade: 'C', color: 'text-yellow-500', emoji: '📚' }
    return { grade: 'D', color: 'text-red-500', emoji: '💪' }
  }

  const gradeInfo = getGrade(results.percent)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-5xl mx-auto"
    >
      <div className="mb-6 flex items-center justify-between">
        <button onClick={onBack} className="px-4 py-2 border rounded-lg btn hover:bg-gray-100 dark:hover:bg-gray-700">
          ← Back
        </button>
        <div className="flex gap-3">
          <button onClick={exportPDF} className="px-4 py-2 bg-indigo-600 text-white rounded-lg btn">
            📄 Export PDF
          </button>
          <button onClick={onHome} className="px-4 py-2 bg-purple-600 text-white rounded-lg btn">
            🏠 New Quiz
          </button>
        </div>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="card p-8 rounded-xl shadow-2xl mb-6 text-center"
      >
        <div className="text-6xl mb-4">{gradeInfo.emoji}</div>
        <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
        <div className={`text-6xl font-bold ${gradeInfo.color} mb-4`}>
          {gradeInfo.grade}
        </div>
        <div className="text-2xl font-semibold mb-2">
          Score: {results.score} / {results.total}
        </div>
        <div className="text-xl text-gray-600 dark:text-gray-400">
          {Math.round(results.percent)}% Correct
        </div>
        
        <div className="mt-6 w-64 mx-auto">
          <Pie data={data} options={chartOptions} />
        </div>
      </motion.div>

      <h3 className="text-2xl font-bold mb-4">📊 Detailed Results</h3>
      <div className="space-y-4">
        {results.details.map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
            className={`card p-5 rounded-xl ${
              d.correct ? 'border-l-4 border-green-500' : 'border-l-4 border-red-500'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                d.correct ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {d.correct ? '✓' : '✗'}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-lg mb-2">{i + 1}. {quiz.questions[i].question}</div>
                <div className="space-y-1 text-sm">
                  <div>
                    <span className="font-medium text-gray-600 dark:text-gray-400">Your answer:</span>{' '}
                    <span className={d.correct ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                      {d.user_answer || '(no answer)'}
                    </span>
                  </div>
                  {!d.correct && (
                    <div>
                      <span className="font-medium text-gray-600 dark:text-gray-400">Correct answer:</span>{' '}
                      <span className="text-green-600 font-semibold">{String(d.correct_answer)}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
