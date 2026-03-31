export default function StatCard({ icon: Icon, label, value, color }) {
  const colorClasses = {
    orange: 'bg-orange-500/10 text-orange-500 border-orange-500/30',
    amber: 'bg-amber-500/10 text-amber-500 border-amber-500/30',
    green: 'bg-green-500/10 text-green-500 border-green-500/30',
  }

  return (
    <div className={`${colorClasses[color]} rounded-lg p-6 border`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <Icon size={32} />
      </div>
    </div>
  )
}