import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

export default function Reveal({ children, delay = 0, y = 35, duration = 1.1, className = '', ...rest }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
