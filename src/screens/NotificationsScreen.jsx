import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import BottomNav from '../components/BottomNav'
import './NotificationsScreen.css'

function NotificationsScreen() {
  const navigate = useNavigate()
  const { notifications, markNotificationRead, markAllNotificationsRead, unreadCount } = useApp()

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'appointment': return '📅'
      case 'reminder': return '💊'
      case 'promo': return '🎉'
      case 'system': return '⚙️'
      default: return '🔔'
    }
  }

  return (
    <div className="notifications-screen">
      <div className="notifications-header">
        <div className="notif-header-top">
          <button className="back-btn" onClick={() => navigate(-1)} aria-label="Go back">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <h1 className="page-title">Notifications</h1>
          {unreadCount > 0 && (
            <button className="mark-all-btn" onClick={markAllNotificationsRead}>
              Mark all read
            </button>
          )}
        </div>
        {unreadCount > 0 && (
          <p className="unread-count">{unreadCount} new notification{unreadCount > 1 ? 's' : ''}</p>
        )}
      </div>

      <div className="notifications-content">
        {notifications.length === 0 ? (
          <div className="empty-notifications">
            <span className="empty-notif-icon">🔔</span>
            <p className="empty-notif-title">No notifications</p>
            <p className="empty-notif-text">You're all caught up!</p>
          </div>
        ) : (
          <div className="notifications-list">
            {notifications.map((notif) => (
              <button
                key={notif.id}
                className={`notification-card ${!notif.read ? 'unread' : ''}`}
                onClick={() => markNotificationRead(notif.id)}
              >
                <div className="notif-icon-wrapper">
                  <span className="notif-icon">{getNotificationIcon(notif.type)}</span>
                </div>
                <div className="notif-body">
                  <div className="notif-title-row">
                    <h3 className="notif-title">{notif.title}</h3>
                    {!notif.read && <span className="unread-dot" aria-label="Unread"></span>}
                  </div>
                  <p className="notif-message">{notif.message}</p>
                  <span className="notif-time">{notif.time}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}

export default NotificationsScreen
