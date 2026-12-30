import { StrictMode, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import './styles.css'
import App from './App'

const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
const mobileQuery = window.matchMedia('(hover: none) and (pointer: coarse), (max-width: 767px)')

function subscribeMotion(callback) {
  motion.addEventListener('change', callback)
  return () => motion.removeEventListener('change', callback)
}

function subscribeMobile(callback) {
  mobileQuery.addEventListener('change', callback)
  return () => mobileQuery.removeEventListener('change', callback)
}

function Root() {
  const reduced = useSyncExternalStore(subscribeMotion, () => motion.matches)
  const isMobile = useSyncExternalStore(subscribeMobile, () => mobileQuery.matches)
  return (
    <ReactLenis root options={{ autoRaf: false, smoothWheel: !reduced, lerp: 0.12 }}>
      <App reduced={reduced} isMobile={isMobile} />
    </ReactLenis>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><Root /></StrictMode>)
