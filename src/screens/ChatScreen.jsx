import { useState, useRef, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { doctors } from '../data/doctors'
import { useApp } from '../context/AppContext'
import './ChatScreen.css'

function ChatScreen() {
  const { doctorId } = useParams()
  const navigate = useNavigate()
  const { chats, sendMessage } = useApp()
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)

  const doctor = doctors.find(d => d.id === parseInt(doctorId))
  const chat = chats.find(c => c.doctorId === parseInt(doctorId))

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chat?.messages])

  if (!doctor || !chat) {
    return (
      <div className="chat-screen">
        <p>Chat not found</p>
        <button onClick={() => navigate('/chat')}>Go back</button>
      </div>
    )
  }

  const handleSend = () => {
    if (!input.trim()) return
    sendMessage(doctor.id, input.trim())
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="chat-screen">
      <div className="chat-header">
        <button className="back-btn" onClick={() => navigate('/chat')} aria-label="Go back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="chat-header-info">
          <div className="chat-header-avatar" style={{ backgroundColor: doctor.bgColor }}>
            <img src={doctor.image} alt="" />
          </div>
          <div>
            <h1 className="chat-header-name">{doctor.name}</h1>
            <span className="chat-header-status">Online</span>
          </div>
        </div>
        <button className="chat-video-btn" aria-label="Start video call">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M23 7L16 12L23 17V7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <rect x="1" y="5" width="15" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </button>
      </div>

      <div className="chat-messages">
        <div className="chat-date-divider">
          <span>Today</span>
        </div>
        {chat.messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.sender === 'user' ? 'sent' : 'received'}`}>
            <div className="message-bubble">
              <p className="message-text">{msg.text}</p>
              <span className="message-time">{msg.time}</span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <button className="chat-attach-btn" aria-label="Attach file">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M21.44 11.05L12.25 20.24C11.1242 21.3658 9.59723 21.9983 8.005 21.9983C6.41277 21.9983 4.88584 21.3658 3.76 20.24C2.63416 19.1142 2.00166 17.5872 2.00166 15.995C2.00166 14.4028 2.63416 12.8758 3.76 11.75L12.33 3.18C13.0806 2.42975 14.0938 2.00891 15.15 2.00891C16.2062 2.00891 17.2194 2.42975 17.97 3.18C18.7203 3.93063 19.1411 4.94381 19.1411 6C19.1411 7.05619 18.7203 8.06937 17.97 8.82L9.41 17.39C9.03472 17.7653 8.52814 17.9757 8 17.9757C7.47186 17.9757 6.96528 17.7653 6.59 17.39C6.21472 17.0147 6.00428 16.5081 6.00428 15.98C6.00428 15.4519 6.21472 14.9453 6.59 14.57L15.07 6.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <input
          type="text"
          className="chat-input"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Message input"
        />
        <button
          className={`chat-send-btn ${input.trim() ? 'active' : ''}`}
          onClick={handleSend}
          disabled={!input.trim()}
          aria-label="Send message"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

export default ChatScreen
