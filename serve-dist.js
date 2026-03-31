import express from 'express'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = 8080

// Serve static files from dist
app.use(express.static(join(__dirname, 'dist')))

// Fallback to index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'dist', 'index.html'))
})

app.listen(PORT, () => {
  console.log(`\n📦 Production build served at http://localhost:${PORT}`)
  console.log(`\nNote: Make sure backend is running on port 3000 for API calls`)
})