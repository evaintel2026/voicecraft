import { useState } from 'react'
import { Search, Filter, Play, Pause, Star, Globe, Mic2, Clock, DollarSign } from 'lucide-react'
import { voiceTalents } from '../data/mockData'

const AudioPlayer = ({ demo, isPlaying, onToggle }) => (
  <div className="flex items-center gap-3 bg-dark-700/50 rounded-lg p-3">
    <button 
      onClick={onToggle}
      className="w-10 h-10 rounded-full bg-primary-500 hover:bg-primary-400 flex items-center justify-center transition-all"
    >
      {isPlaying ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white ml-0.5" />}
    </button>
    <div className="flex-1">
      <p className="text-sm font-medium text-white">{demo.title}</p>
      <p className="text-xs text-dark-400">{demo.duration}</p>
    </div>
    {/* Waveform visualization */}
    <div className="flex items-center gap-0.5 h-8">
      {[...Array(20)].map((_, i) => (
        <div 
          key={i}
          className={`w-1 rounded-full transition-all duration-150 ${isPlaying ? 'bg-primary-400' : 'bg-dark-500'}`}
          style={{
            height: `${30 + Math.sin(i * 0.8) * 50 + Math.cos(i * 1.2) * 20}%`,
            animationDelay: `${i * 50}ms`
          }}
        />
      ))}
    </div>
  </div>
)

const TalentCard = ({ talent }) => {
  const [playingDemo, setPlayingDemo] = useState(null)

  return (
    <div className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300">
      <div className="flex items-start gap-4">
        <img 
          src={talent.avatar} 
          alt={talent.name}
          className="w-16 h-16 rounded-xl object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold text-white">{talent.name}</h3>
            {talent.cloneEnabled && (
              <span className="px-2 py-0.5 text-xs font-medium bg-primary-500/20 text-primary-400 rounded-full">
                Clone Ready
              </span>
            )}
          </div>
          <div className="flex items-center gap-4 mt-1 text-sm text-dark-400">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-warning fill-warning" />
              <span>{talent.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Globe className="w-4 h-4" />
              <span>{talent.languages.join(', ')}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">${talent.hourlyRate}</p>
          <p className="text-xs text-dark-400">per hour</p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="px-3 py-1 text-xs font-medium bg-dark-700 text-dark-300 rounded-full">
          {talent.gender}
        </span>
        <span className="px-3 py-1 text-xs font-medium bg-dark-700 text-dark-300 rounded-full">
          {talent.accent}
        </span>
        <span className="px-3 py-1 text-xs font-medium bg-dark-700 text-dark-300 rounded-full">
          {talent.ageRange}
        </span>
        {talent.styles.slice(0, 2).map((style) => (
          <span key={style} className="px-3 py-1 text-xs font-medium bg-primary-500/10 text-primary-400 rounded-full">
            {style}
          </span>
        ))}
      </div>

      {/* Demos */}
      <div className="mt-4 space-y-2">
        <p className="text-sm font-medium text-dark-400 mb-2">Demo Reels</p>
        {talent.demos.slice(0, 2).map((demo) => (
          <AudioPlayer 
            key={demo.id}
            demo={demo}
            isPlaying={playingDemo === demo.id}
            onToggle={() => setPlayingDemo(playingDemo === demo.id ? null : demo.id)}
          />
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-4 pt-4 border-t border-white/5">
        <button className="btn-primary flex-1 py-2 text-sm">
          Add to Casting
        </button>
        <button className="btn-secondary flex-1 py-2 text-sm">
          View Profile
        </button>
      </div>
    </div>
  )
}

export default function VoiceTalents() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState('all')
  const [selectedGender, setSelectedGender] = useState('all')

  const filteredTalents = voiceTalents.filter((talent) => {
    const matchesSearch = talent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          talent.styles.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesLanguage = selectedLanguage === 'all' || talent.languages.includes(selectedLanguage)
    const matchesGender = selectedGender === 'all' || talent.gender.toLowerCase() === selectedGender
    return matchesSearch && matchesLanguage && matchesGender
  })

  const languages = [...new Set(voiceTalents.flatMap(t => t.languages))]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Voice Talents</h1>
        <p className="text-dark-400 mt-1">Discover and cast professional voice artists for your projects.</p>
      </div>

      {/* Search & Filters */}
      <div className="glass-card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[300px] relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
            <input
              type="text"
              placeholder="Search by name, style, or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-12"
            />
          </div>
          
          <select 
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="input-field w-auto"
          >
            <option value="all">All Languages</option>
            {languages.map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>

          <select
            value={selectedGender}
            onChange={(e) => setSelectedGender(e.target.value)}
            className="input-field w-auto"
          >
            <option value="all">All Genders</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <button className="btn-secondary flex items-center gap-2">
            <Filter className="w-4 h-4" />
            More Filters
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-dark-400">
          Showing <span className="text-white font-medium">{filteredTalents.length}</span> voice talents
        </p>
        <select className="input-field w-auto text-sm">
          <option>Sort by: Rating</option>
          <option>Sort by: Price (Low)</option>
          <option>Sort by: Price (High)</option>
          <option>Sort by: Name</option>
        </select>
      </div>

      {/* Talents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTalents.map((talent) => (
          <TalentCard key={talent.id} talent={talent} />
        ))}
      </div>
    </div>
  )
}
