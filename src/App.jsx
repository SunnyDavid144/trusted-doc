import { Routes, Route, useLocation } from 'react-router-dom'
import { useApp } from './context/AppContext'
import StatusBar from './components/StatusBar'
import OnboardingScreen from './screens/OnboardingScreen'
import HomeScreen from './screens/HomeScreen'
import DoctorDetail from './screens/DoctorDetail'
import AppointmentsScreen from './screens/AppointmentsScreen'
import NotificationsScreen from './screens/NotificationsScreen'
import ProfileScreen from './screens/ProfileScreen'
import ChatListScreen from './screens/ChatListScreen'
import ChatScreen from './screens/ChatScreen'
import HealthDashboard from './screens/HealthDashboard'
import './App.css'

function App() {
  const location = useLocation()
  const { hasSeenOnboarding } = useApp()

  const lightStatusPages = ['/', '/onboarding', '/health']
  const isLight = lightStatusPages.some(p => location.pathname === p)

  if (!hasSeenOnboarding && location.pathname === '/') {
    return (
      <div className="app-container">
        <StatusBar light={true} />
        <div className="screen-wrapper">
          <OnboardingScreen />
        </div>
        <div className="home-indicator home-indicator-light" aria-hidden="true"></div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <StatusBar light={isLight} />
      <div className="screen-wrapper" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/doctor/:id" element={<DoctorDetail />} />
          <Route path="/appointments" element={<AppointmentsScreen />} />
          <Route path="/notifications" element={<NotificationsScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/chat" element={<ChatListScreen />} />
          <Route path="/chat/:doctorId" element={<ChatScreen />} />
          <Route path="/health" element={<HealthDashboard />} />
        </Routes>
      </div>
      <div className="home-indicator" aria-hidden="true"></div>
    </div>
  )
}

export default App
