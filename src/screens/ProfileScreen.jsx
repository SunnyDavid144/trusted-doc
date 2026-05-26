import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { doctors } from '../data/doctors'
import BottomNav from '../components/BottomNav'
import './ProfileScreen.css'

function ProfileScreen() {
  const navigate = useNavigate()
  const { favorites, appointments, medications, medicationsTaken } = useApp()

  const favoriteDoctors = doctors.filter(d => favorites.includes(d.id))
  const completedVisits = appointments.filter(a => a.status === 'completed').length

  const menuItems = [
    { icon: '👤', label: 'Personal Information', desc: 'Name, DOB, contact' },
    { icon: '🛡️', label: 'Insurance & Coverage', desc: 'Aetna PPO Active' },
    { icon: '📋', label: 'Medical Records', desc: '3 documents' },
    { icon: '💊', label: 'Medications', desc: `${medicationsTaken}/${medications.length} taken today`, action: () => navigate('/health') },
    { icon: '🔔', label: 'Notifications', desc: 'Push, email, SMS' },
    { icon: '🔒', label: 'Privacy & Security', desc: 'HIPAA compliant' },
    { icon: '❓', label: 'Help & Support', desc: '24/7 available' },
  ]

  return (
    <div className="profile-screen">
      <div className="profile-header">
        <div className="profile-cover"></div>
        <div className="profile-user-card">
          <div className="profile-user-avatar">
            <span>D</span>
          </div>
          <h1 className="profile-user-name">David Johnson</h1>
          <p className="profile-user-email">david.johnson@email.com</p>
          <div className="profile-member-badge">
            <span>⭐ Premium Member</span>
          </div>
          <div className="profile-stats">
            <div className="profile-stat">
              <span className="profile-stat-value">{completedVisits + appointments.filter(a => a.status === 'upcoming').length}</span>
              <span className="profile-stat-label">Visits</span>
            </div>
            <div className="profile-stat-divider"></div>
            <div className="profile-stat">
              <span className="profile-stat-value">{favorites.length}</span>
              <span className="profile-stat-label">Saved</span>
            </div>
            <div className="profile-stat-divider"></div>
            <div className="profile-stat">
              <span className="profile-stat-value">A+</span>
              <span className="profile-stat-label">Blood</span>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-content">
        {favoriteDoctors.length > 0 && (
          <section className="profile-section">
            <h2 className="profile-section-title">My Doctors</h2>
            <div className="saved-doctors-row">
              {favoriteDoctors.map((doc) => (
                <button key={doc.id} className="saved-doctor-item" onClick={() => navigate(`/doctor/${doc.id}`)}>
                  <div className="saved-doctor-avatar" style={{ backgroundColor: doc.bgColor }}>
                    <img src={doc.image} alt="" />
                  </div>
                  <span className="saved-doctor-name">{doc.name.split(' ').slice(-1)[0]}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="profile-section">
          <h2 className="profile-section-title">Account</h2>
          <div className="profile-menu">
            {menuItems.map((item, index) => (
              <button key={index} className="profile-menu-item" onClick={item.action || undefined}>
                <span className="menu-item-icon">{item.icon}</span>
                <div className="menu-item-content">
                  <span className="menu-item-label">{item.label}</span>
                  <span className="menu-item-desc">{item.desc}</span>
                </div>
                <svg className="menu-item-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ))}
          </div>
        </section>

        <div className="profile-footer">
          <button className="logout-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 17L21 12L16 7M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Log Out
          </button>
          <p className="app-version">TrustedDoc v2.1.0 • HIPAA Compliant</p>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

export default ProfileScreen
