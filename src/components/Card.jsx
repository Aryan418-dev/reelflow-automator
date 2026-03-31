export default function Card({ children, className = '' }) {
  return (
    <div className={`bg-gray-900 rounded-lg border border-gray-800 ${className}`}>
      {children}
    </div>
  )
}