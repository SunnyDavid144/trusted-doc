import { useState } from 'react'
import { useApp } from '../context/AppContext'
import './OnboardingScreen.css'

const slides = [
  {
    icon: '🏥',
    title: 'Find Trusted Doctors',
    subtitle: 'Access top-rated, verified healthcare professionals near you with real patient reviews.',
    color: '#51A8FF',
  },
  {
    icon: '📅',
    title: 'Book Instantly',
    subtitle: 'Schedule in-person or video consultations in seconds. No phone calls needed.',
    color: '#22c55e',
  },
  {
    icon: '💊',
    title: 'Track Your Health',
    subtitle: 'Monitor medications, vitals, and health goals all in one place. Stay on top of your wellness.',
    color: '#8b5cf6',
  },
]

function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const { setHasSeenOnboarding } = useApp()

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      setHasSeenOnboarding(true)
    }
  }

  const handleSkip = () => {
    setHasSeenOnboarding(true)
  }

  const slide = slides[currentSlide]

  return (
    <div className="onboarding-screen" style={{ background: `linear-gradient(160deg, ${slide.color} 0%, ${slide.color}dd 100%)` }}>
      <button className="skip-btn" onClick={handleSkip}>Skip</button>

      <div className="onboarding-content">
        <div className="onboarding-icon-wrapper">
          <span className="onboarding-icon">{slide.icon}</span>
        </div>
        <div className="onboarding-brand">
          <h1 className="brand-name">TrustedDoc</h1>
          <span className="brand-badge">+</span>
        </div>
        <h2 className="onboarding-title">{slide.title}</h2>
        <p className="onboarding-subtitle">{slide.subtitle}</p>
      </div>

      <div className="onboarding-footer">
        <div className="slide-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button className="onboarding-next-btn" onClick={handleNext}>
          {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

export default OnboardingScreen
