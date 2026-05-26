import { useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './BottomNav.css'

function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()
  const { unreadCount, chats } = useApp()

  const chatUnread = chats.reduce((sum, c) => sum + c.unread, 0)

  const tabs = [
    { path: '/', label: 'Home', icon: 'home' },
    { path: '/appointments', label: 'Schedule', icon: 'calendar' },
    { path: '/chat', label: 'Chat', icon: 'chat', badge: chatUnread },
    { path: '/profile', label: 'Profile', icon: 'user' },
  ]

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  const renderIcon = (icon, active) => {
    switch (icon) {
      case 'home':
        return (
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
            <path d="M3 9.5L12 3L21 9.5V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill={active ? 'currentColor' : 'none'}/>
          </svg>
        )
      case 'calendar':
        return (
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" fill={active ? 'currentColor' : 'none'}/>
            <path d="M16 2V6M8 2V6M3 10H21" stroke={active ? 'white' : 'currentColor'} strokeWidth="2" strokeLinecap="round"/>
          </svg>
        )
      case 'chat':
        return (
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
            <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill={active ? 'currentColor' : 'none'}/>
          </svg>
        )
      case 'user':
        return (
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
            <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill={active ? 'currentColor' : 'none'}/>
            <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" fill={active ? 'currentColor' : 'none'}/>
          </svg>
        )
      default: return null
    }
  }

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {tabs.map((tab) => (
        <button
          key={tab.path}
          className={`nav-item ${isActive(tab.path) ? 'active' : ''}`}
          onClick={() => navigate(tab.path)}
          aria-label={tab.label}
          aria-current={isActive(tab.path) ? 'page' : undefined}
        >
          <div className="nav-icon-wrapper">
            {renderIcon(tab.icon, isActive(tab.path))}
            {tab.badge > 0 && (
              <span className="nav-badge">{tab.badge}</span>
            )}
          </div>
          <span className="nav-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}

export default BottomNav
