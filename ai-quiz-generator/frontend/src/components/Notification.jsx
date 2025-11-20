import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

let showNotificationFunc = null

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([])

  showNotificationFunc = (message, type = 'info') => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 5000)
  }

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  return (
    <>
      {children}
      <div className="fixed top-4 right-4 z-50 space-y-2 max-w-md">
        <AnimatePresence>
          {notifications.map((notif) => (
            <Notification key={notif.id} {...notif} onClose={() => removeNotification(notif.id)} />
          ))}
        </AnimatePresence>
      </div>
    </>
  )
}

function Notification({ message, type, onClose }) {
  const colors = {
    success: 'bg-green-500 border-green-600',
    error: 'bg-red-500 border-red-600',
    warning: 'bg-yellow-500 border-yellow-600',
    info: 'bg-blue-500 border-blue-600'
  }

  const icons = {
    success: '✓',
    error: '✗',
    warning: '⚠',
    info: 'ℹ'
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 100, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.8 }}
      className={`${colors[type] || colors.info} text-white px-6 py-4 rounded-lg shadow-2xl border-l-4 flex items-start gap-3 min-w-[300px]`}
    >
      <div className="text-2xl font-bold">{icons[type]}</div>
      <div className="flex-1 text-sm whitespace-pre-line">{message}</div>
      <button onClick={onClose} className="text-white hover:text-gray-200 font-bold text-xl leading-none">
        ×
      </button>
    </motion.div>
  )
}

export function showNotification(message, type = 'info') {
  if (showNotificationFunc) {
    showNotificationFunc(message, type)
  } else {
    // Fallback to alert if provider not mounted
    alert(message)
  }
}
