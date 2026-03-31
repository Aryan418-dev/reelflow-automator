import { useState, useEffect } from 'react'
import { Save, Trash2, Plus } from 'lucide-react'

export default function Settings() {
  const [activeTab, setActiveTab] = useState('api')
  const [credentials, setCredentials] = useState({
    instagram_token: '',
    cloudinary_key: '',
    cloudinary_secret: '',
    rapidapi_key: '',
  })
  const [hashtags, setHashtags] = useState([])
  const [newPack, setNewPack] = useState({ name: '', tags: '' })
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSettings()
    fetchHashtagPacks()
  }, [])

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings')
      const data = await res.json()
      setCredentials(data)
    } catch (err) {
      console.error('Error fetching settings:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchHashtagPacks = async () => {
    try {
      const res = await fetch('/api/hashtag-packs')
      const data = await res.json()
      setHashtags(data)
    } catch (err) {
      console.error('Error fetching hashtag packs:', err)
    }
  }

  const saveCredentials = async () => {
    try {
      setSaving(true)
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      })
      alert('Settings saved successfully!')
    } catch (err) {
      console.error('Error saving settings:', err)
      alert('Error saving settings')
    } finally {
      setSaving(false)
    }
  }

  const addHashtagPack = async (e) => {
    e.preventDefault()
    if (!newPack.name || !newPack.tags) return

    try {
      setSaving(true)
      const tags = newPack.tags.split(',').map(t => t.trim()).filter(t => t)
      const res = await fetch('/api/hashtag-packs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newPack.name, tags }),
      })
      const created = await res.json()
      setHashtags([...hashtags, created])
      setNewPack({ name: '', tags: '' })
    } catch (err) {
      console.error('Error adding hashtag pack:', err)
    } finally {
      setSaving(false)
    }
  }

  const deleteHashtagPack = async (id) => {
    try {
      await fetch(`/api/hashtag-packs/${id}`, { method: 'DELETE' })
      setHashtags(hashtags.filter(h => h.id !== id))
    } catch (err) {
      console.error('Error deleting hashtag pack:', err)
    }
  }

  if (loading) return <div className="text-center py-12">Loading...</div>

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Configure API credentials and manage hashtag packs</p>
      </div>

      <div className="flex gap-4 mb-8 border-b border-gray-800">
        <button
          onClick={() => setActiveTab('api')}
          className={`px-4 py-2 font-medium border-b-2 transition ${
            activeTab === 'api'
              ? 'border-orange-500 text-orange-500'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          API Credentials
        </button>
        <button
          onClick={() => setActiveTab('hashtags')}
          className={`px-4 py-2 font-medium border-b-2 transition ${
            activeTab === 'hashtags'
              ? 'border-orange-500 text-orange-500'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          Hashtag Packs
        </button>
      </div>

      {activeTab === 'api' && (
        <div className="space-y-6">
          <div className="bg-gray-900 rounded-lg border border-gray-800 p-6">
            <h2 className="text-xl font-bold mb-6 text-white">API Credentials</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Instagram Graph API Token
                </label>
                <input
                  type="password"
                  value={credentials.instagram_token}
                  onChange={(e) => setCredentials({ ...credentials, instagram_token: e.target.value })}
                  placeholder="Your Instagram Graph API token"
                  className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Get your token from Meta Developer Platform
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Cloudinary API Key
                </label>
                <input
                  type="text"
                  value={credentials.cloudinary_key}
                  onChange={(e) => setCredentials({ ...credentials, cloudinary_key: e.target.value })}
                  placeholder="Your Cloudinary API key"
                  className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Cloudinary API Secret
                </label>
                <input
                  type="password"
                  value={credentials.cloudinary_secret}
                  onChange={(e) => setCredentials({ ...credentials, cloudinary_secret: e.target.value })}
                  placeholder="Your Cloudinary API secret"
                  className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  RapidAPI Key
                </label>
                <input
                  type="password"
                  value={credentials.rapidapi_key}
                  onChange={(e) => setCredentials({ ...credentials, rapidapi_key: e.target.value })}
                  placeholder="Your RapidAPI key"
                  className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <button
              onClick={saveCredentials}
              disabled={saving}
              className="mt-6 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 w-full px-6 py-3 rounded font-bold transition flex items-center justify-center gap-2"
            >
              <Save size={20} />
              {saving ? 'Saving...' : 'Save Credentials'}
            </button>
          </div>
        </div>
      )}

      {activeTab === 'hashtags' && (
        <div className="space-y-6">
          {/* Add New Pack */}
          <div className="bg-gray-900 rounded-lg border border-gray-800 p-6">
            <h2 className="text-xl font-bold mb-6 text-white">Create Hashtag Pack</h2>
            <form onSubmit={addHashtagPack} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Pack Name</label>
                <input
                  type="text"
                  value={newPack.name}
                  onChange={(e) => setNewPack({ ...newPack, name: e.target.value })}
                  placeholder="e.g., Viral Pack, Emotion Pack"
                  className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Hashtags (comma-separated)
                </label>
                <textarea
                  value={newPack.tags}
                  onChange={(e) => setNewPack({ ...newPack, tags: e.target.value })}
                  placeholder="#viral, #instagood, #explorepage"
                  rows={3}
                  className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={saving}
                className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 w-full px-6 py-2 rounded font-medium transition flex items-center justify-center gap-2"
              >
                <Plus size={20} />
                Create Pack
              </button>
            </form>
          </div>

          {/* Existing Packs */}
          <div className="space-y-3">
            {hashtags.map(pack => (
              <div key={pack.id} className="bg-gray-900 rounded-lg border border-gray-800 p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-white mb-2">{pack.name}</h3>
                    <div className="flex flex-wrap gap-2">
                      {pack.tags && pack.tags.map((tag, i) => (
                        <span key={i} className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => deleteHashtagPack(pack.id)}
                    className="text-red-500 hover:text-red-600 transition"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {hashtags.length === 0 && (
            <div className="bg-gray-900 rounded-lg border border-gray-800 p-12 text-center text-gray-400">
              No hashtag packs created yet
            </div>
          )}
        </div>
      )}
    </div>
  )
}