import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Profiles from './pages/Profiles'
import ContentQueue from './pages/ContentQueue'
import Editor from './pages/Editor'
import Settings from './pages/Settings'
import HashtagPacks from './pages/HashtagPacks'

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gray-950">
        <Sidebar />
        <div className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profiles" element={<Profiles />} />
            <Route path="/queue" element={<ContentQueue />} />
            <Route path="/editor/:id" element={<Editor />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/hashtag-packs" element={<HashtagPacks />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}