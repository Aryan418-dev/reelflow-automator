import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Save, X, AlertCircle } from 'lucide-react'

export default function Editor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [reel, setReel] = useState(null)
  const [caption, setCaption] = useState('')
  const [hashtags, setHashtags] = useState('')
  const [selectedPackId, setSelectedPackId] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  const [packs, setPacks] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([fetchReel(), fetchHashtagPacks()])
  }, [id])

  const fetchReel = async () => {
    try {
      const res = await fetch('/api/reels')
      const data = await res.json()
      const found = data.find((r) => r.id === parseInt(id))
      if (found) {
        setReel(found)
        setCaption(found.caption || '')
        setHashtags(found.hashtags || '')
        setScheduledTime(found.scheduled_time || '')
      }
    } catch (err) {
      setError('Failed to load reel')
    } finally {
      setLoading(false)
    }
  }

  const fetchHashtagPacks = async () => {
    try {
      const res = await fetch('/api/hashtag-packs')
      const data = await res.json()
      setPacks(data)
    } catch (err) {
      console.error('Error fetching hashtag packs:', err)
    }
  }

  const handlePackSelect = (packId) => {
    const pack = packs.find((p) => p.id === parseInt(packId))
    if (pack) {
      setSelectedPackId(packId)
      const tagsString = Array.isArray(pack.tags) ? pack.tags.join(' ') : pack.tags
      setHashtags(tagsString)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    setError('')
    try {
      const res = await fetch(`/api/reels/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caption,
          hashtags,
          status: 'edited',
          scheduled_time: scheduledTime || null,
        }),
      })

      if (!res.ok) throw new Error('Failed to save')
      navigate('/queue')
    } catch (err) {
      setError(err.message || 'Error saving reel')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center text-gray-400">Loading editor...</div>
      </div>
    )
  }

  if (!reel) {
    return (
      <div className="p-8">
        <div className="text-center text-red-500">Reel not found</div>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-white">Edit Reel</h1>
        <button
          onClick={() => navigate('/queue')}
          className="p-2 text-gray-400 hover:text-white transition"
        >
          <X size={24} />
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-900 border border-red-700 rounded-lg flex items-start gap-3">
          <AlertCircle size={20} className="text-red-500 mt-0.5" />
          <p className="text-red-200 text-sm">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="sticky top-8 bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            {reel.thumbnail && (
              <div className="aspect-square bg-gray-800 overflow-hidden">
                <img src={reel.thumbnail} alt="Reel preview" className="w-full h-full object-cover" />
              </div>
            )}
            <div className="p-4">
              <p className="text-xs text-gray-500 mb-2">From @{reel.username}</p>
              <p className="text-sm text-gray-300 line-clamp-3">{caption || 'No caption'}</p>
              {hashtags && (
                <p className="text-xs text-orange-500 mt-2 line-clamp-2">
                  {hashtags.split(' ').slice(0, 5).join(' ')}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">Caption</label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Enter your caption here. Use variables like {day}, {vibe}, {quote}"
              className="w-full h-32 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-600 resize-none"
            />
            <p className="mt-2 text-xs text-gray-500">
              Variables: {'{'}day{'}'}, {'{'}vibe{'}'}, {'{'}quote{'}'}
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">Hashtag Pack</label>
            <select
              value={selectedPackId}
              onChange={(e) => handlePackSelect(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-orange-600"
            >
              <option value="">Select a hashtag pack</option>
              {packs.map((pack) => (
                <option key={pack.id} value={pack.id}>
                  {pack.name}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">Hashtags</label>
            <textarea
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
              placeholder="Enter hashtags separated by spaces"
              className="w-full h-24 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-600 resize-none"
            />
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Schedule Upload (Optional)
            </label>
            <input
              type="datetime-local"
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-orange-600"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-700 font-medium transition"
          >
            <Save size={20} />
            {saving ? 'Saving...' : 'Save & Mark as Edited'}
          </button>
        </div>
      </div>
    </div>
  )
}