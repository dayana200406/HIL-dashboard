import { useEffect, useState } from 'react'

export const DESKTOP_MIN_WIDTH = 1024

function getIsDesktopViewport() {
  return window.matchMedia(`(min-width: ${DESKTOP_MIN_WIDTH}px)`).matches
}

function ViewportBlocked() {
  return (
    <div
      className="viewport-blocked"
      role="alert"
      aria-live="assertive"
    >
      <div className="viewport-blocked__panel card">
        <div className="viewport-blocked__icon" aria-hidden>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2.5 4 6v6c0 5.25 3.4 10.15 8 11.5 4.6-1.35 8-6.25 8-11.5V6l-8-3.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M12 8v4m0 3h.01"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <p className="viewport-blocked__message">
          Invalid access attempt. Your activities may be monitored and notified.
        </p>
      </div>
    </div>
  )
}

export function DesktopOnlyGate({ children }) {
  const [isDesktop, setIsDesktop] = useState(getIsDesktopViewport)

  useEffect(() => {
    const media = window.matchMedia(`(min-width: ${DESKTOP_MIN_WIDTH}px)`)
    const onChange = () => setIsDesktop(media.matches)
    onChange()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('viewport--blocked', !isDesktop)
    return () => document.documentElement.classList.remove('viewport--blocked')
  }, [isDesktop])

  if (!isDesktop) {
    return <ViewportBlocked />
  }

  return children
}
