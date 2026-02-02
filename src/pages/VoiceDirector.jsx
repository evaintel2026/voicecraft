import { useState, useRef, useEffect } from 'react'
import { 
  Mic, MicOff, Send, Play, Pause, RotateCcw, Download,
  Star, Sparkles, Volume2, Settings, Wand2, ThumbsUp, ThumbsDown,
  MessageCircle, Bot, User, Zap
} from 'lucide-react'
import { voiceTalents, directorSessions } from '../data/mockData'

const Message = ({ message, isLast }) => {
  const isClient = message.role === 'client'
  const isDirector = message.role === 'director'
  const isSystem = message.role === 'system'

  if (isSystem) {
    return (
      <div className="flex justify-center my-4">
        <div className="bg-dark-700/50 text-dark-400 text-xs px-4 py-2 rounded-full flex items-center gap-2">
          <Zap className="w-3 h-3 text-primary-400" />
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className={`flex gap-3 ${isClient ? 'flex-row-reverse' : ''}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isClient 
          ? 'bg-accent-500/20' 
          : 'bg-gradient-to-br from-primary-500 to-accent-500'
      }`}>
        {isClient ? <User className="w-4 h-4 text-accent-400" /> : <Bot className="w-4 h-4 text-white" />}
      </div>
      <div className={`max-w-[70%] ${isClient ? 'text-right' : ''}`}>
        <div className={`inline-block px-4 py-3 rounded-2xl ${
          isClient 
            ? 'bg-accent-500/20 text-white rounded-tr-sm' 
            : 'bg-dark-700 text-white rounded-tl-sm'
        }`}>
          <p className="text-sm">{message.content}</p>
        </div>
        <p className="text-xs text-dark-500 mt-1">{message.timestamp}</p>
      </div>
    </div>
  )
}

const TakeCard = ({ take, onPlay, isPlaying }) => (
  <div className="bg-dark-700/50 rounded-xl p-4 flex items-center gap-4">
    <button 
      onClick={onPlay}
      className="w-10 h-10 rounded-full bg-primary-500 hover:bg-primary-400 flex items-center justify-center transition-all flex-shrink-0"
    >
      {isPlaying ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white ml-0.5" />}
    </button>
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-white">Take {take.id}</span>
        <span className="text-xs text-dark-400">{take.timestamp}</span>
      </div>
      <p className="text-xs text-dark-400 truncate">{take.notes}</p>
    </div>
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star 
          key={i} 
          className={`w-4 h-4 ${i < take.rating ? 'text-warning fill-warning' : 'text-dark-600'}`} 
        />
      ))}
    </div>
    <div className="flex items-center gap-2">
      <button className="p-2 hover:bg-dark-600 rounded-lg transition-colors">
        <ThumbsUp className="w-4 h-4 text-dark-400 hover:text-success" />
      </button>
      <button className="p-2 hover:bg-dark-600 rounded-lg transition-colors">
        <Download className="w-4 h-4 text-dark-400 hover:text-white" />
      </button>
    </div>
  </div>
)

const VoiceRecorder = ({ onMessage }) => {
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const intervalRef = useRef(null)

  const startRecording = () => {
    setIsRecording(true)
    setRecordingTime(0)
    intervalRef.current = setInterval(() => {
      setRecordingTime(t => t + 1)
    }, 1000)
  }

  const stopRecording = () => {
    setIsRecording(false)
    clearInterval(intervalRef.current)
    // Simulate sending voice command
    if (recordingTime > 0) {
      onMessage("Can you make it sound more excited, like announcing a surprise?")
    }
    setRecordingTime(0)
  }

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="flex items-center gap-4">
      <button
        onMouseDown={startRecording}
        onMouseUp={stopRecording}
        onMouseLeave={isRecording ? stopRecording : undefined}
        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
          isRecording 
            ? 'bg-error animate-pulse scale-110' 
            : 'bg-gradient-to-br from-primary-500 to-accent-500 hover:scale-105'
        }`}
      >
        {isRecording ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-white" />}
      </button>
      {isRecording && (
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i}
                className="w-1 bg-error rounded-full animate-pulse"
                style={{ 
                  height: `${12 + Math.random() * 20}px`,
                  animationDelay: `${i * 100}ms`
                }}
              />
            ))}
          </div>
          <span className="text-error font-mono">{formatTime(recordingTime)}</span>
        </div>
      )}
      {!isRecording && (
        <span className="text-dark-400 text-sm">Hold to speak direction</span>
      )}
    </div>
  )
}

export default function VoiceDirector() {
  const [selectedTalent, setSelectedTalent] = useState(voiceTalents[0])
  const [messages, setMessages] = useState(directorSessions[0].messages)
  const [takes, setTakes] = useState(directorSessions[0].takes)
  const [inputText, setInputText] = useState('')
  const [playingTake, setPlayingTake] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (text) => {
    if (!text.trim()) return

    const newMessage = {
      role: 'client',
      content: text,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }
    setMessages(prev => [...prev, newMessage])
    setInputText('')

    // Simulate director response
    setIsGenerating(true)
    setTimeout(() => {
      const directorResponse = {
        role: 'director',
        content: getDirectorResponse(text),
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, directorResponse])

      // Simulate system generating
      setTimeout(() => {
        const systemMessage = {
          role: 'system',
          content: `Generated take ${takes.length + 1} with parameters: energy=high, emotion=excited, pace=upbeat`,
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        }
        setMessages(prev => [...prev, systemMessage])
        
        // Add new take
        setTakes(prev => [...prev, {
          id: prev.length + 1,
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          rating: 4,
          notes: 'Energetic delivery as requested'
        }])
        
        setIsGenerating(false)
      }, 2000)
    }, 1000)
  }

  const getDirectorResponse = (input) => {
    const lower = input.toLowerCase()
    if (lower.includes('excited') || lower.includes('energy')) {
      return "Got it! I'll dial up the energy and add more enthusiasm to the delivery. Adjusting pitch variation and pace for that excited feel."
    }
    if (lower.includes('slow') || lower.includes('calm')) {
      return "Understood. Slowing down the pace and softening the tone for a more relaxed, calming delivery."
    }
    if (lower.includes('serious') || lower.includes('professional')) {
      return "Switching to a more authoritative tone with measured pacing. Removing playfulness for a serious, professional delivery."
    }
    return "I understand what you're looking for. Let me adjust the voice parameters to match that direction and generate a new take."
  }

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Voice Director</h1>
          <p className="text-dark-400 mt-1">Direct the AI voice naturally — speak, don't prompt.</p>
        </div>
        <div className="flex items-center gap-3">
          <select 
            className="input-field w-auto"
            value={selectedTalent.id}
            onChange={(e) => setSelectedTalent(voiceTalents.find(t => t.id === parseInt(e.target.value)))}
          >
            {voiceTalents.filter(t => t.cloneEnabled).map(talent => (
              <option key={talent.id} value={talent.id}>{talent.name}</option>
            ))}
          </select>
          <button className="btn-secondary p-3">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex gap-6 min-h-0">
        {/* Chat Area */}
        <div className="flex-1 glass-card flex flex-col">
          {/* Selected Voice Info */}
          <div className="p-4 border-b border-white/5 flex items-center gap-4">
            <img 
              src={selectedTalent.avatar} 
              alt={selectedTalent.name}
              className="w-12 h-12 rounded-xl object-cover"
            />
            <div>
              <h3 className="font-semibold text-white">{selectedTalent.name}'s Voice</h3>
              <p className="text-sm text-dark-400">{selectedTalent.styles.join(' • ')}</p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-primary-400">AI Clone Active</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Intro Message */}
            <div className="text-center py-4">
              <div className="inline-flex items-center gap-2 bg-primary-500/10 text-primary-400 px-4 py-2 rounded-full text-sm">
                <Wand2 className="w-4 h-4" />
                <span>Session started — I'm your Voice Director</span>
              </div>
              <p className="text-dark-500 text-sm mt-2">
                Tell me what you want — tone, emotion, pacing. I'll translate your direction into the perfect voice.
              </p>
            </div>

            {messages.map((msg, idx) => (
              <Message key={idx} message={msg} isLast={idx === messages.length - 1} />
            ))}

            {isGenerating && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-dark-700 rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-white/5">
            <div className="flex items-center gap-4">
              <VoiceRecorder onMessage={handleSendMessage} />
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Or type your direction..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
                  className="input-field pr-12"
                />
                <button 
                  onClick={() => handleSendMessage(inputText)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-primary-500 hover:bg-primary-400 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
            
            {/* Quick Directions */}
            <div className="flex flex-wrap gap-2 mt-3">
              {['More energy', 'Slower pace', 'Add warmth', 'Professional tone', 'Playful', 'Whisper'].map((dir) => (
                <button 
                  key={dir}
                  onClick={() => handleSendMessage(`Make it ${dir.toLowerCase()}`)}
                  className="px-3 py-1.5 bg-dark-700 hover:bg-dark-600 text-dark-300 hover:text-white text-xs rounded-full transition-colors"
                >
                  {dir}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Takes Panel */}
        <div className="w-80 glass-card flex flex-col">
          <div className="p-4 border-b border-white/5">
            <h3 className="font-semibold text-white">Generated Takes</h3>
            <p className="text-xs text-dark-400 mt-1">{takes.length} take{takes.length !== 1 ? 's' : ''} in this session</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {takes.map((take) => (
              <TakeCard 
                key={take.id}
                take={take}
                isPlaying={playingTake === take.id}
                onPlay={() => setPlayingTake(playingTake === take.id ? null : take.id)}
              />
            ))}
          </div>

          {/* Actions */}
          <div className="p-4 border-t border-white/5 space-y-2">
            <button className="btn-primary w-full flex items-center justify-center gap-2">
              <Download className="w-4 h-4" />
              Export Selected
            </button>
            <button className="btn-secondary w-full flex items-center justify-center gap-2">
              <RotateCcw className="w-4 h-4" />
              New Session
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
