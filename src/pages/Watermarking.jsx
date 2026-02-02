import { useState } from 'react'
import { 
  Shield, Search, Upload, Play, Pause, MapPin, Clock, 
  Radio, Tv, Smartphone, Globe, Eye, Download, Copy,
  Activity, Fingerprint, Lock, CheckCircle
} from 'lucide-react'
import { watermarkedTracks } from '../data/mockData'

const WatermarkDemo = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showWatermark, setShowWatermark] = useState(false)

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
          <Fingerprint className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-white">Watermark Technology Demo</h3>
          <p className="text-xs text-dark-400">Inaudible, robust, and traceable</p>
        </div>
      </div>

      {/* Audio Visualization */}
      <div className="bg-dark-700/50 rounded-xl p-6">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-white ml-1" />}
          </button>
          <div className="flex-1">
            <p className="font-medium text-white">Sample Commercial Audio</p>
            <p className="text-sm text-dark-400">Duration: 0:30</p>
          </div>
          <button 
            onClick={() => setShowWatermark(!showWatermark)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              showWatermark 
                ? 'bg-primary-500 text-white' 
                : 'bg-dark-600 text-dark-300 hover:bg-dark-500'
            }`}
          >
            <Eye className="w-4 h-4 inline mr-2" />
            {showWatermark ? 'Hide' : 'Show'} Watermark
          </button>
        </div>

        {/* Waveform with optional watermark visualization */}
        <div className="relative h-24 bg-dark-800 rounded-lg overflow-hidden">
          {/* Main waveform */}
          <div className="absolute inset-0 flex items-center justify-center gap-0.5 px-4">
            {[...Array(80)].map((_, i) => (
              <div 
                key={i}
                className={`w-1 rounded-full transition-all duration-300 ${
                  isPlaying ? 'bg-primary-500' : 'bg-dark-500'
                }`}
                style={{
                  height: `${20 + Math.sin(i * 0.3) * 30 + Math.cos(i * 0.7) * 20}%`,
                }}
              />
            ))}
          </div>
          
          {/* Watermark overlay */}
          {showWatermark && (
            <div className="absolute inset-0 flex items-center justify-center gap-0.5 px-4 opacity-60">
              {[...Array(80)].map((_, i) => (
                <div 
                  key={i}
                  className="w-1 bg-accent-400 rounded-full"
                  style={{ 
                    height: `${5 + Math.sin(i * 0.5 + 2) * 10}%`,
                    marginTop: '10%'
                  }}
                />
              ))}
            </div>
          )}

          {/* Watermark ID overlay */}
          {showWatermark && (
            <div className="absolute bottom-2 right-4 font-mono text-xs text-accent-400 bg-dark-900/80 px-2 py-1 rounded">
              WM-2024-DEMO-X7K9
            </div>
          )}
        </div>

        <p className="text-xs text-dark-400 mt-3 text-center">
          {showWatermark 
            ? '🔴 Watermark signal visualized (normally inaudible to human ear)'
            : 'Play the audio - watermark is embedded but completely inaudible'}
        </p>
      </div>

      {/* Features */}
      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="text-center p-3 bg-dark-700/30 rounded-lg">
          <Lock className="w-5 h-5 text-primary-400 mx-auto mb-2" />
          <p className="text-xs text-dark-300">256-bit Encrypted</p>
        </div>
        <div className="text-center p-3 bg-dark-700/30 rounded-lg">
          <Activity className="w-5 h-5 text-success mx-auto mb-2" />
          <p className="text-xs text-dark-300">Survives Compression</p>
        </div>
        <div className="text-center p-3 bg-dark-700/30 rounded-lg">
          <Globe className="w-5 h-5 text-accent-400 mx-auto mb-2" />
          <p className="text-xs text-dark-300">Global Detection</p>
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

const TrackCard = ({ track }) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="glass-card p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            track.status === 'active' 
              ? 'bg-gradient-to-br from-success/20 to-success/10' 
              : 'bg-dark-700'
          }`}>
            <Shield className={`w-6 h-6 ${track.status === 'active' ? 'text-success' : 'text-dark-400'}`} />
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

      {/* Watermark ID */}
      <div className="mt-4 flex items-center gap-3">
        <div className="flex-1 bg-dark-700/50 rounded-lg px-4 py-2 font-mono text-sm text-primary-400">
          {track.watermarkId}
        </div>
        <button className="p-2 bg-dark-700 hover:bg-dark-600 rounded-lg transition-colors">
          <Copy className="w-4 h-4 text-dark-300" />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="text-center p-3 bg-dark-700/30 rounded-lg">
          <p className="text-2xl font-bold text-white">{track.detections.length}</p>
          <p className="text-xs text-dark-400">Detections</p>
        </div>
        <div className="text-center p-3 bg-dark-700/30 rounded-lg">
          <p className="text-2xl font-bold text-white">{(track.totalPlays / 1000000).toFixed(1)}M</p>
          <p className="text-xs text-dark-400">Total Plays</p>
        </div>
        <div className="text-center p-3 bg-dark-700/30 rounded-lg">
          <p className="text-2xl font-bold text-white">{track.duration}</p>
          <p className="text-xs text-dark-400">Duration</p>
        </div>
      </div>

      {/* Detection Timeline */}
      <div className="mt-4">
        <button 
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between py-2 text-sm text-dark-400 hover:text-white transition-colors"
        >
          <span>Detection History</span>
          <span>{expanded ? '▲' : '▼'}</span>
        </button>
        
        {expanded && (
          <div className="mt-2 space-y-2">
            {track.detections.map((detection, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-dark-700/30 rounded-lg">
                <div className="w-8 h-8 rounded-lg bg-dark-600 flex items-center justify-center">
                  <MediaIcon type={detection.channel} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{detection.media}</p>
                  <p className="text-xs text-dark-400">{detection.channel}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-dark-300">{detection.timestamp}</p>
                  <p className="text-xs text-dark-400 flex items-center gap-1 justify-end">
                    <MapPin className="w-3 h-3" />
                    {detection.region}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-4 pt-4 border-t border-white/5">
        <button className="btn-secondary flex-1 py-2 text-sm flex items-center justify-center gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </button>
        <button className="btn-primary flex-1 py-2 text-sm">
          View Details
        </button>
      </div>
    </div>
  )
}

export default function Watermarking() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTracks = watermarkedTracks.filter(track =>
    track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.talent.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.watermarkId.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Audio Watermarking</h1>
        <p className="text-dark-400 mt-1">Embed invisible watermarks and track usage across all media channels.</p>
      </div>

      {/* Demo Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WatermarkDemo />
        
        {/* Upload New */}
        <div className="glass-card p-6">
          <h3 className="font-semibold text-white mb-4">Generate New Watermark</h3>
          
          <div className="border-2 border-dashed border-dark-600 rounded-xl p-8 text-center hover:border-primary-500/50 transition-colors cursor-pointer">
            <Upload className="w-12 h-12 text-dark-400 mx-auto mb-4" />
            <p className="text-white font-medium">Drop audio file here</p>
            <p className="text-sm text-dark-400 mt-1">or click to browse</p>
            <p className="text-xs text-dark-500 mt-4">Supports MP3, WAV, FLAC up to 100MB</p>
          </div>

          <div className="mt-4 space-y-3">
            <input 
              type="text" 
              placeholder="Client name" 
              className="input-field"
            />
            <input 
              type="text" 
              placeholder="Project title" 
              className="input-field"
            />
            <select className="input-field">
              <option>Select voice talent</option>
              <option>Sarah Mitchell</option>
              <option>James Rodriguez</option>
              <option>Marcus Thompson</option>
            </select>
          </div>

          <button className="btn-primary w-full mt-4 flex items-center justify-center gap-2">
            <Shield className="w-5 h-5" />
            Generate Watermark
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="glass-card p-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
            <input
              type="text"
              placeholder="Search by title, talent, client, or watermark ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-12"
            />
          </div>
          <select className="input-field w-auto">
            <option>All Status</option>
            <option>Active</option>
            <option>Expired</option>
          </select>
        </div>
      </div>

      {/* Tracks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTracks.map((track) => (
          <TrackCard key={track.id} track={track} />
        ))}
      </div>
    </div>
  )
}
