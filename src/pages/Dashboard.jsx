import { Users, Shield, CheckCircle, TrendingUp, Globe, Radio, Tv, Smartphone } from 'lucide-react'
import { dashboardStats, watermarkedTracks } from '../data/mockData'

const StatCard = ({ icon, label, value, trend, color }) => {
  const Icon = icon
  return (
    <div className="glass-card p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-dark-400 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold text-white mt-2">{value}</p>
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-success text-sm font-medium">{trend}</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  )
}

const MediaIcon = ({ type }) => {
  switch (type) {
    case 'TV': return <Tv className="w-4 h-4" />
    case 'Radio': return <Radio className="w-4 h-4" />
    case 'Streaming': return <Smartphone className="w-4 h-4" />
    default: return <Globe className="w-4 h-4" />
  }
}

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-dark-400 mt-1">Welcome back! Here's what's happening with your voice platform.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Users} 
          label="Total Voice Talents" 
          value={dashboardStats.totalTalents.toLocaleString()}
          trend="+12% this month"
          color="bg-gradient-to-br from-primary-500 to-primary-600"
        />
        <StatCard 
          icon={Shield} 
          label="Active Watermarks" 
          value={dashboardStats.activeWatermarks.toLocaleString()}
          trend="+8% this week"
          color="bg-gradient-to-br from-accent-500 to-accent-600"
        />
        <StatCard 
          icon={CheckCircle} 
          label="Pending Approvals" 
          value={dashboardStats.pendingApprovals}
          color="bg-gradient-to-br from-warning to-orange-500"
        />
        <StatCard 
          icon={Globe} 
          label="Total Detections" 
          value={(dashboardStats.totalDetections / 1000000).toFixed(1) + 'M'}
          trend="+24% this month"
          color="bg-gradient-to-br from-success to-emerald-600"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Watermark Detections */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Recent Watermark Detections</h2>
            <button className="text-primary-400 text-sm font-medium hover:text-primary-300">
              View All →
            </button>
          </div>
          
          <div className="space-y-4">
            {watermarkedTracks.slice(0, 3).map((track) => (
              <div key={track.id} className="bg-dark-700/50 rounded-xl p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-primary-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{track.title}</h3>
                      <p className="text-sm text-dark-400">{track.talent} • {track.client}</p>
                    </div>
                  </div>
                  <span className={`status-badge ${track.status === 'active' ? 'status-approved' : 'status-pending'}`}>
                    {track.status}
                  </span>
                </div>
                
                <div className="mt-4 flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2 text-dark-300">
                    <span className="font-mono text-xs bg-dark-600 px-2 py-1 rounded">
                      {track.watermarkId}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-dark-400">
                    <Globe className="w-4 h-4" />
                    <span>{track.detections.length} detections</span>
                  </div>
                  <div className="flex items-center gap-2 text-dark-400">
                    <TrendingUp className="w-4 h-4" />
                    <span>{(track.totalPlays / 1000000).toFixed(1)}M plays</span>
                  </div>
                </div>

                {/* Recent Detection Locations */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {track.detections.slice(0, 3).map((detection, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-dark-600/50 px-3 py-1.5 rounded-lg text-xs">
                      <MediaIcon type={detection.channel} />
                      <span className="text-dark-300">{detection.media}</span>
                      <span className="text-dark-500">•</span>
                      <span className="text-dark-400">{detection.region}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Media Distribution */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold text-white mb-6">Media Distribution</h2>
          
          <div className="space-y-4">
            {dashboardStats.mediaBreakdown.map((media) => (
              <div key={media.type}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MediaIcon type={media.type} />
                    <span className="text-sm font-medium text-white">{media.type}</span>
                  </div>
                  <span className="text-sm text-dark-400">{media.count.toLocaleString()}</span>
                </div>
                <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${(media.count / 5500) * 100}%`,
                      backgroundColor: media.color 
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Region Breakdown */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-white mb-4">Top Regions</h3>
            <div className="space-y-3">
              {dashboardStats.topRegions.map((region) => (
                <div key={region.name} className="flex items-center justify-between">
                  <span className="text-sm text-dark-300">{region.name}</span>
                  <span className="text-sm font-medium text-white">{region.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-card p-6">
        <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="btn-primary flex items-center justify-center gap-2">
            <Shield className="w-5 h-5" />
            Generate New Watermark
          </button>
          <button className="btn-secondary flex items-center justify-center gap-2">
            <Users className="w-5 h-5" />
            Browse Voice Talents
          </button>
          <button className="btn-accent flex items-center justify-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Review Pending Approvals
          </button>
        </div>
      </div>
    </div>
  )
}
