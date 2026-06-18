import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo'

/**
 * SplashScreen — full navy overlay shown once per browser session, then fades out.
 */
export default function SplashScreen() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const KEY = 'icare-splash-shown'
    if (sessionStorage.getItem(KEY)) return
    sessionStorage.setItem(KEY, '1')
    setShow(true)
    const t = setTimeout(() => setShow(false), 1800)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <Logo variant="white" />
          </motion.div>
          <motion.span
            className="mt-5 h-1 w-24 overflow-hidden rounded-full bg-white/15"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.span
              className="block h-full bg-gold"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
