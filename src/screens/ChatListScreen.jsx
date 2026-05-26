import { useNavigate } from 'react-router-dom'
import { doctors } from '../data/doctors'
import { useApp } from '../context/AppContext'
import BottomNav from '../components/BottomNav'
import './ChatListScreen.css'

function ChatListScreen() {
  const navigate = useNavigate()
  const { chats } = useApp()

  return (
    <div className="chatlist-screen">
      <div className="chatlist-header">
        <button className="back-btn" onClick={() => navigate(-1)} aria-label="Go back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="page-title">Messages</h1>
        <div style={{ width: 36 }}></div>
      </div>

      <div className="chatlist-content">
        <div className="chatlist-info">
          <div className="chatlist-info-icon">🔒</div>
          <p className="chatlist-info-text">Messages are encrypted and shared only with your care team</p>
        </div>

        {chats.map((chat) => {
          const doctor = doctors.find(d => d.id === chat.doctorId)
          if (!doctor) return null
          return (
            <button
              key={chat.doctorId}
              className="chat-item"
              onClick={() => navigate(`/chat/${chat.doctorId}`)}
            >
              <div className="chat-avatar" style={{ backgroundColor: doctor.bgColor }}>
                <img src={doctor.image} alt="" />
                <span className="chat-online-dot"></span>
              </div>
              <div className="chat-info">
                <div className="chat-top-row">
                  <span className="chat-name">{doctor.name}</span>
                  <span className="chat-time">{chat.lastTime}</span>
                </div>
                <div className="chat-bottom-row">
                  <p className="chat-last-msg">{chat.lastMessage}</p>
                  {chat.unread > 0 && (
                    <span className="chat-unread">{chat.unread}</span>
                  )}
                </div>
              </div>
            </button>
          )
        })}

        <div className="chatlist-empty-note">
          <p>Start a conversation with any doctor after booking an appointment.</p>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

export default ChatListScreen
