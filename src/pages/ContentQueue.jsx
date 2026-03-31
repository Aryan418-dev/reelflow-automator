import { useState, useEffect } from 'react'
import { Edit2, Trash2, CheckCircle, Clock, MoreVertical } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ContentQueue() {
  const [reels, setReels] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedReels, setSelectedReels] = useState(new Set())
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    fetchReels()
  }, [])

  const fetchReels = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/reels')
      const data = await res.json()
      setReels(data)
    } catch (err) {
      console.error('Error fetching reels:', err)
    } finally {
      setLoading(false)
    }
  }

  const deleteReel = async (id) => {
    try {
      await fetch(`/api/reels/${id}`, { method: 'DELETE' })
      setReels(reels.filter(r => r.id !== id))
    } catch (err) {
      console.error('Error deleting reel:', err)
    }
  }

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`/api/reels/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (!res.ok) throw new Error('Failed to update')
      setReels(reels.map(r => r.id === id ? { ...r, status } : r))
    } catch (err) {
      console.error('Error updating reel:', err)
    }
  }

  const toggleReel = (id) => {
    const newSelected = new Set(selectedReels)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedReels(newSelected)
  }

  const filteredReels = filterStatus === 'all' 
    ? reels 
    : reels.filter(r => r.status === filterStatus)

  const statusColors = {
    pending: 'bg-gray-600 text-gray-200',
    edited: 'bg-blue-600 text-blue-200',
    scheduled: 'bg-purple-600 text-purple-200',
    uploaded: 'bg-green-600 text-green-200',
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8 flex justify-between items-start flex-col sm:flex-row gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Content Queue</h1>
          <p className="text-gray-400">Manage your reel editing and upload workflow</p>
        </div>
        <button
          onClick={fetchReels}
          className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded font-medium transition"
        >
          Refresh
        </button>
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {['all', 'pending', 'edited', 'scheduled', 'uploaded'].map(status => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded font-medium transition capitalize ${
              filterStatus === status
                ? 'bg-orange-500 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {status === 'all' ? 'All' : status}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading reels...</div>
      ) : filteredReels.length === 0 ? (
        <div className="bg-gray-900 rounded-lg p-12 border border-gray-800 text-center">
          <p className="text-gray-400 mb-4">No reels in queue</p>
          <Link to="/profiles" className="text-orange-500 hover:text-orange-600">
            Add profiles to fetch reels
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReels.map(reel => (
            <div
              key={reel.id}
              className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-orange-500 transition group"
            >
              <div className="relative aspect-square bg-gray-800 overflow-hidden">
                {reel.thumbnail && (
                  <img
                    src={reel.thumbnail}
                    alt="Reel thumbnail"
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <Link
                    to={`/editor/${reel.id}`}
                    className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded font-medium transition flex items-center gap-2"
                  >
                    <Edit2 size={18} />
                    Edit
                  </Link>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[reel.status]}`}>
                    {reel.status}
                  </span>
                  <button
                    onClick={() => deleteReel(reel.id)}
                    className="text-red-500 hover:text-red-600 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                {reel.caption && (
                  <p className="text-sm text-gray-300 line-clamp-2 mb-3">{reel.caption}</p>
                )}

                {reel.scheduled_time && (
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                    <Clock size={14} />
                    {new Date(reel.scheduled_time).toLocaleString()}
                  </div>
                )}

                <div className="flex gap-2 text-xs">
                  <button
                    onClick={() => updateStatus(reel.id, 'edited')}
                    className="flex-1 bg-gray-800 hover:bg-gray-700 py-1 rounded transition"
                  >
                    Mark Edited
                  </button>
                  <button
                    onClick={() => updateStatus(reel.id, 'uploaded')}
                    className="flex-1 bg-green-700 hover:bg-green-600 py-1 rounded transition"
                  >
                    Uploaded
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}