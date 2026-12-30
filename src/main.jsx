import { StrictMode, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import './styles.css'
import App from './App'

const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
const mobileQuery = window.matchMedia('(hover: none) and (pointer: coarse), (max-width: 767px)')

function subscribeMotion(cb) {
  motionQuery.addEventListener('change', cb)
  return () => motionQuery.removeEventListener('change', cb)
}

function subscribeMobile(cb) {
  mobileQuery.addEventListener('change', cb)
  return () => mobileQuery.removeEventListener('change', cb)
}

function Root() {
  const reduced = useSyncExternalStore(subscribeMotion, () => motionQuery.matches)
  const isMobile = useSyncExternalStore(subscribeMobile, () => mobileQuery.matches)

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        smoothWheel: !reduced,
        syncTouch: false,
        lerp: 0.1,
      }}
    >
      <App reduced={reduced} isMobile={isMobile} />
    </ReactLenis>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>
)
