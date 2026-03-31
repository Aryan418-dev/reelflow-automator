import { useState, useEffect } from 'react'
import { Plus, Trash2, Edit2, AlertCircle } from 'lucide-react'

export default function HashtagPacks() {
  const [packs, setPacks] = useState([])
  const [name, setName] = useState('')
  const [tags, setTags] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    fetchPacks()
  }, [])

  const fetchPacks = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/hashtag-packs')
      const data = await res.json()
      setPacks(data)
    } catch (err) {
      setError('Failed to load hashtag packs')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddPack = async (e) => {
    e.preventDefault()
    setError('')

    if (!name.trim() || !tags.trim()) {
      setError('Please enter both pack name and tags')
      return
    }

    setSaving(true)
    try {
      const tagArray = tags
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag) => tag)

      if (editingId) {
        const res = await fetch(`/api/hashtag-packs/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, tags: tagArray }),
        })
        if (!res.ok) throw new Error('Failed to update pack')
        setPacks(
          packs.map((p) =>
            p.id === editingId ? { ...p, name, tags: tagArray } : p
          )
        )
        setEditingId(null)
      } else {
        const res = await fetch('/api/hashtag-packs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, tags: tagArray }),
        })
        if (!res.ok) throw new Error('Failed to create pack')
        const data = await res.json()
        setPacks([data, ...packs])
      }

      setName('')
      setTags('')
    } catch (err) {
      setError(err.message || 'Error saving pack')
    } finally {
      setSaving(false)
    }
  }

  const handleDeletePack = async (id) => {
    if (!confirm('Are you sure?')) return

    try {
      const res = await fetch(`/api/hashtag-packs/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete pack')
      setPacks(packs.filter((p) => p.id !== id))
    } catch (err) {
      setError(err.message || 'Error deleting pack')
    }
  }

  const handleEditPack = (pack) => {
    setEditingId(pack.id)
    setName(pack.name)
    const tagsString = Array.isArray(pack.tags) ? pack.tags.join(', ') : pack.tags
    setTags(tagsString)
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Hashtag Packs</h1>
        <p className="text-gray-400">Create and manage your hashtag packs for quick application</p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">
          {editingId ? 'Edit Hashtag Pack' : 'Create New Hashtag Pack'}
        </h2>

        {error && (
          <div className="mb-4 p-4 bg-red-900 border border-red-700 rounded-lg flex items-start gap-3">
            <AlertCircle size={20} className="text-red-500 mt-0.5" />
            <p className="text-red-200 text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleAddPack} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Pack Name</label>
              <input
                type="text"
                placeholder="e.g., Viral Pack, Emotion Pack, Desi Pack"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Hashtags</label>
              <input
                type="text"
                placeholder="#viral, #instagood, #explorepage"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-600"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-700 transition"
            >
              <Plus size={20} />
              {saving ? 'Saving...' : editingId ? 'Update Pack' : 'Create Pack'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null)
                  setName('')
                  setTags('')
                }}
                className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white mb-4">Your Packs ({packs.length})</h2>

        {loading ? (
          <div className="text-center text-gray-400 py-8">Loading packs...</div>
        ) : packs.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center">
            <p className="text-gray-400">No hashtag packs yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {packs.map((pack) => (
              <div
                key={pack.id}
                className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-orange-600 transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">{pack.name}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditPack(pack)}
                      className="p-2 text-blue-500 hover:bg-blue-900 hover:bg-opacity-20 rounded-lg transition"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDeletePack(pack.id)}
                      className="p-2 text-red-500 hover:bg-red-900 hover:bg-opacity-20 rounded-lg transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {Array.isArray(pack.tags) ? (
                    pack.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs bg-orange-500 bg-opacity-20 text-orange-400 px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-gray-500">No tags</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}