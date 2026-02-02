import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import VoiceTalents from './pages/VoiceTalents'
import Watermarking from './pages/Watermarking'
import CloneApprovals from './pages/CloneApprovals'
import VoiceDirector from './pages/VoiceDirector'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'talents':
        return <VoiceTalents />
      case 'watermarking':
        return <Watermarking />
      case 'approvals':
        return <CloneApprovals />
      case 'director':
        return <VoiceDirector />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex min-h-screen bg-dark-900">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 ml-64 p-8">
        {renderPage()}
      </main>
    </div>
  )
}

export default App
