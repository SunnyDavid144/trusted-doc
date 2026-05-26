import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { doctors } from '../data/doctors'
import { useApp } from '../context/AppContext'
import './DoctorDetail.css'

function DoctorDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addAppointment, isFavorite, toggleFavorite } = useApp()
  const doctor = doctors.find(d => d.id === parseInt(id))

  const [selectedDate, setSelectedDate] = useState(2)
  const [selectedTime, setSelectedTime] = useState(1)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [bioExpanded, setBioExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState('about')
  const [appointmentType, setAppointmentType] = useState('in-person')

  if (!doctor) {
    return (
      <div className="detail-screen">
        <div className="detail-empty">
          <span>🔍</span>
          <p>Doctor not found</p>
          <button className="back-link" onClick={() => navigate('/')}>Go back home</button>
        </div>
      </div>
    )
  }

  const handleBookAppointment = () => {
    const newAppointment = {
      id: Date.now(),
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      image: doctor.image,
      date: `${doctor.availableDates[selectedDate]?.weekday}, Jan ${doctor.availableDates[selectedDate]?.day}`,
      time: doctor.availableTimes[selectedTime],
      status: 'upcoming',
      bgColor: doctor.bgColor,
      type: appointmentType,
      location: appointmentType === 'video' ? 'Video Consultation' : doctor.hospital,
    }
    addAppointment(newAppointment)
    setShowConfirmation(true)
  }

  return (
    <div className="detail-screen">
      <div className="detail-header">
        <button className="back-btn" onClick={() => navigate(-1)} aria-label="Go back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="detail-title">Doctor Profile</h1>
        <button
          className={`detail-fav-btn ${isFavorite(doctor.id) ? 'active' : ''}`}
          onClick={() => toggleFavorite(doctor.id)}
          aria-label={isFavorite(doctor.id) ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={isFavorite(doctor.id) ? '#ef4444' : 'none'}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke={isFavorite(doctor.id) ? '#ef4444' : '#8e9bab'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <div className="detail-content">
        {/* Profile Card */}
        <div className="doctor-profile-card">
          <div className="profile-avatar" style={{ backgroundColor: doctor.bgColor }}>
            <img src={doctor.image} alt={doctor.name} />
          </div>
          <div className="profile-info">
            <h2 className="profile-name">{doctor.name}</h2>
            <p className="profile-specialty">{doctor.specialty}</p>
            <div className="profile-rating">
              <span className="star">⭐</span>
              <span className="rating-num">{doctor.rating}</span>
              <span className="rating-count">({doctor.reviewCount} reviews)</span>
            </div>
            <div className="profile-tags">
              {doctor.videoConsultation && <span className="profile-tag video">📹 Video</span>}
              {doctor.acceptsInsurance && <span className="profile-tag insurance">✓ Insurance</span>}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-row">
          <div className="stat-item">
            <div className="stat-icon">🏥</div>
            <span className="stat-value">{doctor.experience}</span>
            <span className="stat-label">Experience</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-icon">👥</div>
            <span className="stat-value">{doctor.patients}</span>
            <span className="stat-label">Patients</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-icon">💰</div>
            <span className="stat-value">{doctor.consultationFee}</span>
            <span className="stat-label">Per Visit</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="detail-tabs">
          <button className={`tab-btn ${activeTab === 'about' ? 'active' : ''}`} onClick={() => setActiveTab('about')}>About</button>
          <button className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`} onClick={() => setActiveTab('reviews')}>Reviews</button>
          <button className={`tab-btn ${activeTab === 'schedule' ? 'active' : ''}`} onClick={() => setActiveTab('schedule')}>Book</button>
        </div>

        {/* About Tab */}
        {activeTab === 'about' && (
          <div className="tab-content">
            <section className="bio-section">
              <h3 className="section-label">Biography</h3>
              <p className="bio-text">
                {bioExpanded ? doctor.biography : `${doctor.biography.slice(0, 140)}...`}
                <button className="read-more-btn" onClick={() => setBioExpanded(!bioExpanded)}>
                  {bioExpanded ? 'Show Less' : 'Read More'}
                </button>
              </p>
            </section>

            <section className="specialities-section">
              <h3 className="section-label">Specialities</h3>
              <div className="specialities-row">
                {doctor.specialities.map((spec, i) => (
                  <span key={i} className="speciality-chip">{spec}</span>
                ))}
              </div>
            </section>

            <section className="insurance-section">
              <h3 className="section-label">Insurance Accepted</h3>
              <div className="insurance-list">
                {doctor.insuranceProviders.map((ins, i) => (
                  <div key={i} className="insurance-item">
                    <span className="insurance-check">✓</span>
                    <span className="insurance-name">{ins}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="hospital-section">
              <h3 className="section-label">Practice Location</h3>
              <div className="hospital-card">
                <div className="hospital-icon">📍</div>
                <div className="hospital-info">
                  <p className="hospital-name">{doctor.hospital}</p>
                  <p className="hospital-distance">{doctor.distance} away</p>
                </div>
                <button className="directions-btn">Directions</button>
              </div>
            </section>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="tab-content">
            <div className="reviews-summary">
              <div className="reviews-score">
                <span className="score-number">{doctor.rating}</span>
                <div className="score-stars">{'⭐'.repeat(Math.floor(doctor.rating))}</div>
                <span className="score-count">{doctor.reviewCount} reviews</span>
              </div>
            </div>
            <div className="reviews-list">
              {doctor.reviews.map((review) => (
                <div key={review.id} className="review-card">
                  <div className="review-header">
                    <div className="review-avatar">{review.avatar}</div>
                    <div className="review-meta">
                      <span className="review-user">{review.user}</span>
                      <span className="review-date">{review.date}</span>
                    </div>
                    <div className="review-stars">{'⭐'.repeat(review.rating)}</div>
                  </div>
                  <p className="review-text">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Schedule/Book Tab */}
        {activeTab === 'schedule' && (
          <div className="tab-content">
            {/* Appointment Type */}
            <section className="type-section">
              <h3 className="section-label-bold">Consultation Type</h3>
              <div className="type-row">
                <button
                  className={`type-btn ${appointmentType === 'in-person' ? 'active' : ''}`}
                  onClick={() => setAppointmentType('in-person')}
                >
                  <span className="type-icon">🏥</span>
                  <span className="type-label">In-Person</span>
                </button>
                {doctor.videoConsultation && (
                  <button
                    className={`type-btn ${appointmentType === 'video' ? 'active' : ''}`}
                    onClick={() => setAppointmentType('video')}
                  >
                    <span className="type-icon">📹</span>
                    <span className="type-label">Video Call</span>
                  </button>
                )}
              </div>
            </section>

            <section className="date-section">
              <h3 className="section-label-bold">Select Date</h3>
              <div className="dates-row">
                {doctor.availableDates.map((date, index) => (
                  <button
                    key={index}
                    className={`date-item ${selectedDate === index ? 'active' : ''}`}
                    onClick={() => setSelectedDate(index)}
                    aria-label={`${date.weekday} ${date.day}`}
                  >
                    <span className="date-day">{date.day}</span>
                    <span className="date-weekday">{date.weekday}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="time-section">
              <h3 className="section-label-bold">Select Time</h3>
              <div className="times-row">
                {doctor.availableTimes.map((time, index) => (
                  <button
                    key={index}
                    className={`time-item ${selectedTime === index ? 'active' : ''}`}
                    onClick={() => setSelectedTime(index)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </section>

            {/* Cost Summary */}
            <div className="cost-summary">
              <div className="cost-row">
                <span className="cost-label">Consultation Fee</span>
                <span className="cost-value">{doctor.consultationFee}</span>
              </div>
              {doctor.acceptsInsurance && (
                <div className="cost-row insurance-note">
                  <span className="cost-label">✓ Insurance may cover this visit</span>
                </div>
              )}
            </div>

            <button className="book-btn" onClick={handleBookAppointment}>
              <span>Book {appointmentType === 'video' ? 'Video' : ''} Appointment</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="confirmation-overlay">
          <div className="confirmation-modal" role="alert">
            <div className="confirm-icon">✓</div>
            <h3 className="confirm-title">Appointment Booked!</h3>
            <p className="confirm-text">
              {doctor.name}<br />
              <strong>{appointmentType === 'video' ? '📹 Video Call' : '🏥 In-Person'}</strong><br />
              {doctor.availableDates[selectedDate]?.weekday}, Jan {doctor.availableDates[selectedDate]?.day} at {doctor.availableTimes[selectedTime]}
            </p>
            <button className="confirm-btn" onClick={() => { setShowConfirmation(false); navigate('/appointments'); }}>
              View My Appointments
            </button>
            <button className="confirm-btn-secondary" onClick={() => setShowConfirmation(false)}>
              Continue Browsing
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default DoctorDetail
