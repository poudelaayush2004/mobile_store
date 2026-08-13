import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import router from './routes'
import './index.css'
import { ToastContainer } from './components/ui/Toast'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
      <ToastContainer />
    </MotionConfig>
  </StrictMode>,
)
