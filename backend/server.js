import express from 'express'
import cors from 'cors'
import { initializeDatabase, runAsync, getAsync, allAsync } from './database.js'

const app = express()

app.use(cors())
app.use(express.json())

// Initialize Database
await initializeDatabase()

// Stats Route
app.get('/api/stats', async (req, res) => {
  try {
    const pending = await getAsync('SELECT COUNT(*) as count FROM reels_queue WHERE status = ?', ['pending'])
    const edited = await getAsync('SELECT COUNT(*) as count FROM reels_queue WHERE status = ?', ['edited'])
    const uploaded = await getAsync('SELECT COUNT(*) as count FROM reels_queue WHERE status = ?', ['uploaded'])

    res.json({
      downloaded: pending?.count || 0,
      edited: edited?.count || 0,
      uploaded: uploaded?.count || 0,
    })
  } catch (err) {
    console.error('Error fetching stats:', err)
    res.status(500).json({ error: 'Failed to fetch stats' })
  }
})

// Profiles Routes
app.get('/api/profiles', async (req, res) => {
  try {
    const profiles = await allAsync('SELECT * FROM target_profiles ORDER BY added_at DESC')
    res.json(profiles)
  } catch (err) {
    console.error('Error fetching profiles:', err)
    res.status(500).json({ error: 'Failed to fetch profiles' })
  }
})

app.post('/api/profiles', async (req, res) => {
  try {
    const { url } = req.body
    const username = url.replace(/\//g, '').split('@').pop() || url

    const result = await runAsync(
      'INSERT INTO target_profiles (url, username) VALUES (?, ?)',
      [url, username]
    )

    const profile = await getAsync('SELECT * FROM target_profiles WHERE id = ?', [result.id])
    res.json(profile)
  } catch (err) {
    console.error('Error adding profile:', err)
    res.status(500).json({ error: 'Failed to add profile' })
  }
})

app.delete('/api/profiles/:id', async (req, res) => {
  try {
    const { id } = req.params
    await runAsync('DELETE FROM target_profiles WHERE id = ?', [id])
    res.json({ success: true })
  } catch (err) {
    console.error('Error deleting profile:', err)
    res.status(500).json({ error: 'Failed to delete profile' })
  }
})

// Fetch Reels Route (Mock Implementation)
app.post('/api/fetch-reels', async (req, res) => {
  try {
    const { profileIds } = req.body

    // Mock reel data - in production, this would call Instagram API
    for (const profileId of profileIds) {
      const mockReels = [
        {
          reel_url: `https://instagram.com/p/mock${profileId}-1`,
          thumbnail: `https://via.placeholder.com/400x500?text=Reel+${profileId}-1`,
        },
        {
          reel_url: `https://instagram.com/p/mock${profileId}-2`,
          thumbnail: `https://via.placeholder.com/400x500?text=Reel+${profileId}-2`,
        },
      ]

      for (const reel of mockReels) {
        await runAsync(
          'INSERT INTO reels_queue (profile_id, reel_url, thumbnail, status) VALUES (?, ?, ?, ?)',
          [profileId, reel.reel_url, reel.thumbnail, 'pending']
        )
      }
    }

    res.json({ success: true, message: 'Reels fetched successfully' })
  } catch (err) {
    console.error('Error fetching reels:', err)
    res.status(500).json({ error: 'Failed to fetch reels' })
  }
})

// Reels Routes
app.get('/api/reels', async (req, res) => {
  try {
    const reels = await allAsync(
      'SELECT * FROM reels_queue ORDER BY created_at DESC'
    )
    res.json(reels)
  } catch (err) {
    console.error('Error fetching reels:', err)
    res.status(500).json({ error: 'Failed to fetch reels' })
  }
})

app.get('/api/reels/:id', async (req, res) => {
  try {
    const { id } = req.params
    const reel = await getAsync('SELECT * FROM reels_queue WHERE id = ?', [id])
    if (!reel) return res.status(404).json({ error: 'Reel not found' })
    res.json(reel)
  } catch (err) {
    console.error('Error fetching reel:', err)
    res.status(500).json({ error: 'Failed to fetch reel' })
  }
})

app.patch('/api/reels/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { caption, hashtags, status, scheduled_time } = req.body

    await runAsync(
      'UPDATE reels_queue SET caption = ?, hashtags = ?, status = ?, scheduled_time = ? WHERE id = ?',
      [caption, hashtags, status, scheduled_time, id]
    )

    const updated = await getAsync('SELECT * FROM reels_queue WHERE id = ?', [id])
    res.json(updated)
  } catch (err) {
    console.error('Error updating reel:', err)
    res.status(500).json({ error: 'Failed to update reel' })
  }
})

app.delete('/api/reels/:id', async (req, res) => {
  try {
    const { id } = req.params
    await runAsync('DELETE FROM reels_queue WHERE id = ?', [id])
    res.json({ success: true })
  } catch (err) {
    console.error('Error deleting reel:', err)
    res.status(500).json({ error: 'Failed to delete reel' })
  }
})

// Hashtag Packs Routes
app.get('/api/hashtag-packs', async (req, res) => {
  try {
    const packs = await allAsync('SELECT * FROM hashtag_packs ORDER BY created_at DESC')
    
    // Parse tags from JSON string
    const parsedPacks = packs.map(pack => ({
      ...pack,
      tags: JSON.parse(pack.tags)
    }))
    
    res.json(parsedPacks)
  } catch (err) {
    console.error('Error fetching hashtag packs:', err)
    res.status(500).json({ error: 'Failed to fetch hashtag packs' })
  }
})

app.post('/api/hashtag-packs', async (req, res) => {
  try {
    const { name, tags } = req.body
    const tagsJson = JSON.stringify(tags)

    const result = await runAsync(
      'INSERT INTO hashtag_packs (name, tags) VALUES (?, ?)',
      [name, tagsJson]
    )

    const pack = await getAsync('SELECT * FROM hashtag_packs WHERE id = ?', [result.id])
    res.json({
      ...pack,
      tags: JSON.parse(pack.tags)
    })
  } catch (err) {
    console.error('Error creating hashtag pack:', err)
    res.status(500).json({ error: 'Failed to create hashtag pack' })
  }
})

app.delete('/api/hashtag-packs/:id', async (req, res) => {
  try {
    const { id } = req.params
    await runAsync('DELETE FROM hashtag_packs WHERE id = ?', [id])
    res.json({ success: true })
  } catch (err) {
    console.error('Error deleting hashtag pack:', err)
    res.status(500).json({ error: 'Failed to delete hashtag pack' })
  }
})

// Settings Routes
app.get('/api/settings', async (req, res) => {
  try {
    const rows = await allAsync('SELECT key, value FROM settings')
    const settings = {}
    rows.forEach(row => {
      settings[row.key] = row.value
    })
    res.json(settings)
  } catch (err) {
    console.error('Error fetching settings:', err)
    res.status(500).json({ error: 'Failed to fetch settings' })
  }
})

app.post('/api/settings', async (req, res) => {
  try {
    const { instagram_token, cloudinary_key, cloudinary_secret, rapidapi_key } = req.body

    // Upsert settings
    const settings = [
      { key: 'instagram_token', value: instagram_token },
      { key: 'cloudinary_key', value: cloudinary_key },
      { key: 'cloudinary_secret', value: cloudinary_secret },
      { key: 'rapidapi_key', value: rapidapi_key },
    ]

    for (const setting of settings) {
      await runAsync(
        'INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)',
        [setting.key, setting.value]
      )
    }

    res.json({ success: true })
  } catch (err) {
    console.error('Error saving settings:', err)
    res.status(500).json({ error: 'Failed to save settings' })
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Backend running on port ${PORT}`)
})