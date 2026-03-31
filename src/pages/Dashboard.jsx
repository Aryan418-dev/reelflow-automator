import { useState, useEffect } from 'react'
import { Download, Edit3, Upload, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  const [stats, setStats] = useState({
    videos_downloaded: 0,
    videos_edited: 0,
    videos_uploaded: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/stats')
      const data = await res.json()
      setStats(data)
    } catch (err) {
      console.error('Error fetching stats:', err)
    } finally {
      setLoading(false)
    }
  }

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-orange-600 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium">{label}</p>
          <p className="text-4xl font-bold mt-2 text-white">{loading ? '-' : value}</p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
    </div>
  )

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Overview of your Instagram automation platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          icon={Download}
          label="Videos Downloaded"
          value={stats.videos_downloaded}
          color="bg-blue-600"
        />
        <StatCard
          icon={Edit3}
          label="Videos Edited"
          value={stats.videos_edited}
          color="bg-purple-600"
        />
        <StatCard
          icon={Upload}
          label="Videos Uploaded"
          value={stats.videos_uploaded}
          color="bg-green-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="text-orange-500" size={24} />
            <h2 className="text-xl font-bold text-white">Getting Started</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-400">
            <p>1. Add Instagram profiles in the Profiles page</p>
            <p>2. Fetch reels from your target accounts</p>
            <p>3. Edit captions and add hashtags</p>
            <p>4. Schedule content for upload</p>
            <p>5. Track your automation metrics</p>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Quick Info</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Conversion Rate:</span>
              <span className="text-white font-medium">
                {stats.videos_edited > 0
                  ? ((stats.videos_edited / stats.videos_downloaded) * 100).toFixed(0) + '%'
                  : '0%'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Upload Success Rate:</span>
              <span className="text-white font-medium">
                {stats.videos_uploaded > 0
                  ? ((stats.videos_uploaded / stats.videos_edited) * 100).toFixed(0) + '%'
                  : '0%'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Total Processed:</span>
              <span className="text-white font-medium">
                {stats.videos_downloaded + stats.videos_edited + stats.videos_uploaded}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}