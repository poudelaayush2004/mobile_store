import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import AnnouncementBar from '../components/layout/AnnouncementBar'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import ScrollToTopButton from '../components/common/ScrollToTopButton'
import { ToastContainer } from '../components/ui/Toast'

function MainLayout() {
  const location = useLocation()

  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <Suspense fallback={
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="size-8 animate-spin rounded-full border-4 border-neutral-200 border-t-brand-700" />
          </div>
        }>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="w-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
      <ScrollToTopButton />
      <ToastContainer />
    </div>
  )
}

export default MainLayout