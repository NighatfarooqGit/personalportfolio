import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

// In-memory store — swap for a real database / email service in production.
const subscribers = []

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/contact', (req, res) => {
  const { email, name, message } = req.body || {}

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'A valid email is required.' })
  }

  const entry = { email, name: name || null, message: message || null, createdAt: new Date().toISOString() }
  subscribers.push(entry)

  console.log('New contact submission:', entry)
  res.status(201).json({ message: 'Thanks — we will be in touch soon.' })
})

app.get('/api/contact', (_req, res) => {
  // simple listing for local debugging
  res.json({ count: subscribers.length, subscribers })
})

app.listen(PORT, () => {
  console.log(`Media Diem backend listening on http://localhost:${PORT}`)
})
