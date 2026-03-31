import { useState, useEffect } from 'react'
import { Plus, Trash2, AlertCircle } from 'lucide-react'

export default function Profiles() {
  const [profiles, setProfiles] = useState([])
  const [url, setUrl] = useState('')
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchProfiles()
  }, [])

  const fetchProfiles = async () => {
    try {
      const res = await fetch('/api/profiles')
      const data = await res.json()
      setProfiles(data)
    } catch (err) {
      console.error('Error fetching profiles:', err)
    }
  }

  const handleAddProfile = async (e) => {
    e.preventDefault()
    setError('')

    if (!url.trim() || !username.trim()) {
      setError('Please enter both URL and username')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/profiles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, username }),
      })

      if (!res.ok) throw new Error('Failed to add profile')

      const data = await res.json()
      setProfiles([data, ...profiles])
      setUrl('')
      setUsername('')
    } catch (err) {
      setError(err.message || 'Error adding profile')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProfile = async (id) => {
    if (!confirm('Are you sure?')) return

    try {
      const res = await fetch(`/api/profiles/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete profile')
      setProfiles(profiles.filter((p) => p.id !== id))
    } catch (err) {
      setError(err.message || 'Error deleting profile')
    }
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Profiles</h1>
        <p className="text-gray-400">Add Instagram profiles to fetch reels from</p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Add Instagram Profile</h2>

        {error && (
          <div className="mb-4 p-4 bg-red-900 border border-red-700 rounded-lg flex items-start gap-3">
            <AlertCircle size={20} className="text-red-500 mt-0.5" />
            <p className="text-red-200 text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleAddProfile} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Instagram Profile URL
              </label>
              <input
                type="text"
                placeholder="https://instagram.com/username"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Username</label>
              <input
                type="text"
                placeholder="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-600"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-700 transition"
          >
            <Plus size={20} />
            {loading ? 'Adding...' : 'Add Profile'}
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white mb-4">Your Profiles ({profiles.length})</h2>

        {profiles.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center">
            <p className="text-gray-400">No profiles added yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {profiles.map((profile) => (
              <div
                key={profile.id}
                className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-orange-600 transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white">{profile.username}</h3>
                    <p className="text-sm text-gray-500 truncate">{profile.url}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteProfile(profile.id)}
                    className="p-2 text-red-500 hover:bg-red-900 hover:bg-opacity-20 rounded-lg transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="text-xs text-gray-500">
                  Added {new Date(profile.added_at).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}