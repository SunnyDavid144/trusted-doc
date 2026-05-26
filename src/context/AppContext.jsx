import { createContext, useContext, useState } from 'react'
import { notifications as initialNotifications, medications as initialMeds, chatMessages as initialChats } from '../data/doctors'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctorId: 3,
      doctorName: 'Dr. Sarah Mitchell',
      specialty: 'Cardiologist',
      image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=200&h=200&fit=crop&crop=face',
      date: 'Tue, Jan 16',
      time: '11.30 AM',
      status: 'upcoming',
      bgColor: '#FFE0E0',
      type: 'in-person',
      location: 'Heart & Vascular Institute',
    },
    {
      id: 2,
      doctorId: 5,
      doctorName: 'Dr. Emily Chen',
      specialty: 'Therapist',
      image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=200&h=200&fit=crop&crop=face',
      date: 'Thu, Jan 18',
      time: '02.00 PM',
      status: 'upcoming',
      bgColor: '#FFF0F5',
      type: 'video',
      location: 'Video Consultation',
    },
    {
      id: 3,
      doctorId: 1,
      doctorName: 'Dr. Hayden Harris',
      specialty: 'Dental Surgeon',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
      date: 'Mon, Jan 8',
      time: '09.00 AM',
      status: 'completed',
      bgColor: '#FFF3E0',
      type: 'in-person',
      location: 'College Park Medical Center',
    },
  ])
  const [favorites, setFavorites] = useState([1, 3, 5])
  const [notifications, setNotifications] = useState(initialNotifications)
  const [medications, setMedications] = useState(initialMeds)
  const [chats, setChats] = useState(initialChats)
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false)

  const addAppointment = (appointment) => {
    setAppointments(prev => [appointment, ...prev])
  }

  const cancelAppointment = (id) => {
    setAppointments(prev =>
      prev.map(apt => apt.id === id ? { ...apt, status: 'cancelled' } : apt)
    )
  }

  const toggleFavorite = (doctorId) => {
    setFavorites(prev =>
      prev.includes(doctorId)
        ? prev.filter(id => id !== doctorId)
        : [...prev, doctorId]
    )
  }

  const isFavorite = (doctorId) => favorites.includes(doctorId)

  const markNotificationRead = (id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const toggleMedication = (id) => {
    setMedications(prev =>
      prev.map(m => m.id === id ? { ...m, taken: !m.taken } : m)
    )
  }

  const sendMessage = (doctorId, text) => {
    setChats(prev => prev.map(chat => {
      if (chat.doctorId === doctorId) {
        const newMsg = { id: Date.now(), sender: 'user', text, time: 'Just now' }
        return {
          ...chat,
          messages: [...chat.messages, newMsg],
          lastMessage: text,
          lastTime: 'Just now',
        }
      }
      return chat
    }))
  }

  const unreadCount = notifications.filter(n => !n.read).length
  const upcomingAppointments = appointments.filter(a => a.status === 'upcoming')
  const medicationsTaken = medications.filter(m => m.taken).length

  return (
    <AppContext.Provider value={{
      appointments,
      addAppointment,
      cancelAppointment,
      upcomingAppointments,
      favorites,
      toggleFavorite,
      isFavorite,
      notifications,
      markNotificationRead,
      markAllNotificationsRead,
      unreadCount,
      medications,
      toggleMedication,
      medicationsTaken,
      chats,
      sendMessage,
      hasSeenOnboarding,
      setHasSeenOnboarding,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}
