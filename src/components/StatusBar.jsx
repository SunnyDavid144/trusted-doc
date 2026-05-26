import './StatusBar.css'

function StatusBar({ light = false }) {
  return (
    <div className={`status-bar ${light ? 'light' : 'dark'}`} aria-hidden="true">
      <span className="status-time">9:41</span>
      <div className="status-right">
        <svg className="status-signal" width="17" height="12" viewBox="0 0 17 12">
          <rect x="0" y="8" width="3" height="4" rx="0.5" fill="currentColor"/>
          <rect x="4.5" y="5" width="3" height="7" rx="0.5" fill="currentColor"/>
          <rect x="9" y="2" width="3" height="10" rx="0.5" fill="currentColor"/>
          <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="currentColor"/>
        </svg>
        <svg className="status-wifi" width="16" height="12" viewBox="0 0 16 12">
          <path d="M8 10.5C8.82843 10.5 9.5 9.82843 9.5 9C9.5 8.17157 8.82843 7.5 8 7.5C7.17157 7.5 6.5 8.17157 6.5 9C6.5 9.82843 7.17157 10.5 8 10.5Z" fill="currentColor"/>
          <path d="M4.93 6.93C5.74 6.12 6.83 5.65 8 5.65C9.17 5.65 10.26 6.12 11.07 6.93" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          <path d="M2.81 4.81C4.19 3.43 6.04 2.65 8 2.65C9.96 2.65 11.81 3.43 13.19 4.81" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          <path d="M0.69 2.69C2.63 0.75 5.24 -0.35 8 -0.35C10.76 -0.35 13.37 0.75 15.31 2.69" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        </svg>
        <div className="status-battery">
          <div className="battery-body">
            <div className="battery-fill"></div>
          </div>
          <div className="battery-cap"></div>
        </div>
      </div>
    </div>
  )
}

export default StatusBar
