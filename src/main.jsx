import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { Toaster } from 'sonner'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#F4C542',
            color: '#171717',
            border: '3px solid #171717',
            boxShadow: '4px 4px 0 0 #171717',
            borderRadius: '2px',
            fontFamily: 'var(--font-sans)',
            fontWeight: 600,
          },
          classNames: {
            description: '!text-ink !opacity-90 font-mono text-xs',
          },
        }}
      />
    </MotionConfig>
  </StrictMode>,
)
