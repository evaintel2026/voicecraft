import { 
  LayoutDashboard, 
  Users, 
  Shield, 
  CheckCircle, 
  Mic2,
  Settings,
  HelpCircle,
  AudioWaveform
} from 'lucide-react'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'talents', label: 'Voice Talents', icon: Users },
  { id: 'watermarking', label: 'Watermarking', icon: Shield },
  { id: 'approvals', label: 'Clone Approvals', icon: CheckCircle },
  { id: 'director', label: 'Voice Director', icon: Mic2 },
]

const bottomItems = [
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'help', label: 'Help Center', icon: HelpCircle },
]

export default function Sidebar({ currentPage, setCurrentPage }) {
  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-dark-800 border-r border-white/5 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
            <AudioWaveform className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">VoiceCraft</h1>
            <p className="text-xs text-dark-400">Naru Studio </p>
          </div>
        </div>
      </div>

      {/* Main Menu */}
      <nav className="flex-1 p-4">
        <p className="text-xs font-semibold text-dark-400 uppercase tracking-wider mb-4 px-3">
          Main Menu
        </p>
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.id
            return (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentPage(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                    isActive 
                      ? 'bg-primary-500/10 text-primary-400' 
                      : 'text-dark-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-primary-400' : ''}`} />
                  <span className="font-medium">{item.label}</span>
                  {item.id === 'approvals' && (
                    <span className="ml-auto bg-accent-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      3
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom Menu */}
      <div className="p-4 border-t border-white/5">
        <ul className="space-y-1">
          {bottomItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.id}>
                <button
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-all duration-200"
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3">
          <img 
            src="https://poc-general-resources.s3.eu-central-1.amazonaws.com/profiles/Screenshot+2026-02-02+at+12.58.36.png" 
            alt="User" 
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Marcos Núñez</p>
            <p className="text-xs text-dark-400 truncate">Naru Labs</p>
          </div>
        </div>
      </div>
    </div>
  )
}
