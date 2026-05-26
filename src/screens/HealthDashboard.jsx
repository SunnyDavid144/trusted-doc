import { useNavigate } from 'react-router-dom'
import { healthMetrics } from '../data/doctors'
import { useApp } from '../context/AppContext'
import BottomNav from '../components/BottomNav'
import './HealthDashboard.css'

function HealthDashboard() {
  const navigate = useNavigate()
  const { medications, toggleMedication, medicationsTaken } = useApp()

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return '↑'
      case 'down': return '↓'
      default: return '→'
    }
  }

  const getTrendColor = (trend, metric) => {
    if (metric === 'weight' && trend === 'down') return 'var(--success)'
    if (trend === 'up') return 'var(--success)'
    if (trend === 'down') return 'var(--danger)'
    return 'var(--gray-text)'
  }

  return (
    <div className="health-screen">
      <div className="health-header">
        <button className="back-btn" onClick={() => navigate(-1)} aria-label="Go back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="health-title">Health Dashboard</h1>
        <div style={{ width: 40 }}></div>
      </div>

      <div className="health-content">
        {/* Vitals Grid */}
        <section className="health-section">
          <h2 className="hs-title">Today's Vitals</h2>
          <div className="vitals-grid">
            {Object.entries(healthMetrics).map(([key, metric]) => (
              <div key={key} className="vital-card">
                <div className="vital-top">
                  <span className="vital-icon">{metric.icon}</span>
                  <span className="vital-trend" style={{ color: getTrendColor(metric.trend, key) }}>
                    {getTrendIcon(metric.trend)}
                  </span>
                </div>
                <span className="vital-value">{metric.value}</span>
                <span className="vital-unit">{metric.unit}</span>
                <span className="vital-label">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Steps Progress */}
        <section className="health-section">
          <h2 className="hs-title">Daily Steps</h2>
          <div className="steps-card">
            <div className="steps-visual">
              <svg className="steps-ring" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--gray-border)" strokeWidth="8"/>
                <circle
                  cx="50" cy="50" r="42"
                  fill="none"
                  stroke="var(--blue-primary)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${(healthMetrics.steps.value / healthMetrics.steps.goal) * 264} 264`}
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="steps-center">
                <span className="steps-number">{healthMetrics.steps.value.toLocaleString()}</span>
                <span className="steps-goal">/ {healthMetrics.steps.goal.toLocaleString()}</span>
              </div>
            </div>
            <div className="steps-info">
              <p className="steps-percent">{Math.round((healthMetrics.steps.value / healthMetrics.steps.goal) * 100)}% of daily goal</p>
              <p className="steps-remaining">{(healthMetrics.steps.goal - healthMetrics.steps.value).toLocaleString()} steps to go</p>
            </div>
          </div>
        </section>

        {/* Medications */}
        <section className="health-section">
          <div className="hs-header">
            <h2 className="hs-title">Medications</h2>
            <span className="hs-badge">{medicationsTaken}/{medications.length} taken</span>
          </div>
          <div className="meds-list">
            {medications.map((med) => (
              <div key={med.id} className={`med-card ${med.taken ? 'taken' : ''}`}>
                <div className="med-indicator" style={{ background: med.color }}></div>
                <div className="med-info">
                  <span className="med-name">{med.name}</span>
                  <span className="med-details">{med.dosage} • {med.frequency}</span>
                  <span className="med-time">⏰ {med.time}</span>
                </div>
                <button
                  className={`med-check ${med.taken ? 'checked' : ''}`}
                  onClick={() => toggleMedication(med.id)}
                  aria-label={med.taken ? `Mark ${med.name} as not taken` : `Mark ${med.name} as taken`}
                >
                  {med.taken ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : (
                    <span className="med-check-empty"></span>
                  )}
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  )
}

export default HealthDashboard
