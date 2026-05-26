import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import BottomNav from '../components/BottomNav'
import './AppointmentsScreen.css'

function AppointmentsScreen() {
  const navigate = useNavigate()
  const { appointments, cancelAppointment } = useApp()
  const [activeFilter, setActiveFilter] = useState('upcoming')

  const filtered = appointments.filter(apt => apt.status === activeFilter)

  return (
    <div className="appointments-screen">
      <div className="appointments-header">
        <h1 className="page-title">My Appointments</h1>
        <p className="page-subtitle">{appointments.filter(a => a.status === 'upcoming').length} upcoming</p>
      </div>

      <div className="filter-tabs">
        <button className={`filter-tab ${activeFilter === 'upcoming' ? 'active' : ''}`} onClick={() => setActiveFilter('upcoming')}>
          Upcoming
        </button>
        <button className={`filter-tab ${activeFilter === 'completed' ? 'active' : ''}`} onClick={() => setActiveFilter('completed')}>
          Completed
        </button>
        <button className={`filter-tab ${activeFilter === 'cancelled' ? 'active' : ''}`} onClick={() => setActiveFilter('cancelled')}>
          Cancelled
        </button>
      </div>

      <div className="appointments-content">
        {filtered.length === 0 ? (
          <div className="empty-appointments">
            <span className="empty-apt-icon">{activeFilter === 'upcoming' ? '📅' : activeFilter === 'completed' ? '✅' : '❌'}</span>
            <p className="empty-apt-title">No {activeFilter} appointments</p>
            <p className="empty-apt-text">
              {activeFilter === 'upcoming' ? 'Book an appointment with a doctor to get started' : `You don't have any ${activeFilter} appointments`}
            </p>
            {activeFilter === 'upcoming' && (
              <button className="find-doctor-btn" onClick={() => navigate('/')}>Find a Doctor</button>
            )}
          </div>
        ) : (
          <div className="appointments-list">
            {filtered.map((apt) => (
              <div key={apt.id} className="appointment-card">
                <div className="apt-card-top">
                  <div className="apt-avatar" style={{ backgroundColor: apt.bgColor }}>
                    <img src={apt.image} alt="" />
                  </div>
                  <div className="apt-info">
                    <h3 className="apt-doctor">{apt.doctorName}</h3>
                    <p className="apt-specialty">{apt.specialty}</p>
                  </div>
                  <div className={`apt-status-badge ${apt.status}`}>{apt.status}</div>
                </div>
                <div className="apt-card-details">
                  <div className="apt-detail">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                      <path d="M16 2V6M8 2V6M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <span>{apt.date}</span>
                  </div>
                  <div className="apt-detail">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                      <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <span>{apt.time}</span>
                  </div>
                  <div className="apt-detail">
                    <span>{apt.type === 'video' ? '📹' : '📍'}</span>
                    <span>{apt.location}</span>
                  </div>
                </div>
                {apt.status === 'upcoming' && (
                  <div className="apt-actions">
                    <button className="apt-action-btn cancel" onClick={() => cancelAppointment(apt.id)}>Cancel</button>
                    <button className="apt-action-btn reschedule" onClick={() => navigate(`/doctor/${apt.doctorId}`)}>
                      {apt.type === 'video' ? 'Join Call' : 'Reschedule'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}

export default AppointmentsScreen
