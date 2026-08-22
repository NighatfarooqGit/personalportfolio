import { motion } from 'framer-motion'

export default function SectionHeader({ index, center, right }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="section-pad border-t hairline pt-6 pb-6 flex items-center justify-between text-xs"
    >
      <span className="text-muted tracking-widest2">[ {index} ]</span>
      {center && <span className="hidden md:inline text-muted">{center}</span>}
      {right && <span className="text-muted">{right}</span>}
    </motion.div>
  )
}
