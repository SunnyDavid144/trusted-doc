import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { doctors, categories } from '../data/doctors'
import { useApp } from '../context/AppContext'
import BottomNav from '../components/BottomNav'
import './HomeScreen.css'

function HomeScreen() {
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite, unreadCount, upcomingAppointments } = useApp()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState(null)

  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory
      ? doc.category === categories.find(c => c.id === activeCategory)?.name
      : true
    return matchesSearch && matchesCategory
  })

  const nextAppointment = upcomingAppointments[0]

  return (
    <div className="home-screen">
      <div className="home-header">
        <div className="header-top">
          <div>
            <p className="greeting">Hello, David 👋</p>
          </div>
          <button
            className="notification-btn"
            onClick={() => navigate('/notifications')}
            aria-label="Notifications"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {unreadCount > 0 && <span className="notification-dot"></span>}
          </button>
        </div>
        <h1 className="header-title">Let's find<br/>your top doctor!</h1>
        <div className="search-container">
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke="#8e9bab" strokeWidth="2"/>
            <path d="M21 21L16.65 16.65" stroke="#8e9bab" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search doctors, specialties..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search for doctors"
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>
      </div>

      <div className="home-content">
        {/* Upcoming Appointment — subtle card */}
        {nextAppointment && !searchQuery && (
          <button className="upcoming-banner" onClick={() => navigate('/appointments')}>
            <div className="upcoming-avatar" style={{ backgroundColor: nextAppointment.bgColor }}>
              <img src={nextAppointment.image} alt="" />
            </div>
            <div className="upcoming-info">
              <span className="upcoming-label">Upcoming</span>
              <span className="upcoming-doctor">{nextAppointment.doctorName}</span>
              <span className="upcoming-time">{nextAppointment.date} • {nextAppointment.time}</span>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="var(--gray-text)" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        )}

        {/* Categories */}
        <div className="categories-row">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`category-item ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
              aria-label={cat.name}
            >
              <div className="category-icon-bg" style={{ backgroundColor: activeCategory === cat.id ? 'var(--blue-primary)' : cat.color }}>
                <span className="category-icon">{cat.icon}</span>
              </div>
              <span className="category-name">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Doctors */}
        <div className="doctors-list">
          {filteredDoctors.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">🔍</span>
              <p className="empty-text">No doctors found</p>
            </div>
          ) : (
            filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="doctor-card">
                <button
                  className="doctor-card-main"
                  onClick={() => navigate(`/doctor/${doctor.id}`)}
                >
                  <div className="doctor-avatar" style={{ backgroundColor: doctor.bgColor }}>
                    <img src={doctor.image} alt="" loading="lazy" />
                  </div>
                  <div className="doctor-info">
                    <h3 className="doctor-name">{doctor.name}</h3>
                    <p className="doctor-specialty">{doctor.specialty}</p>
                    <div className="doctor-meta">
                      <span className="doctor-rating">⭐ {doctor.rating}</span>
                      <span className="doctor-distance">📍 {doctor.distance}</span>
                    </div>
                  </div>
                </button>
                <button
                  className={`favorite-btn ${isFavorite(doctor.id) ? 'active' : ''}`}
                  onClick={() => toggleFavorite(doctor.id)}
                  aria-label={isFavorite(doctor.id) ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={isFavorite(doctor.id) ? '#ef4444' : 'none'}>
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke={isFavorite(doctor.id) ? '#ef4444' : '#d0d5dd'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

export default HomeScreen
