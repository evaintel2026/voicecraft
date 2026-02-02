import { useState } from 'react'
import { 
  CheckCircle, XCircle, Clock, Play, Pause, AlertTriangle,
  DollarSign, Calendar, Building2, FileText, Volume2, ThumbsUp, ThumbsDown
} from 'lucide-react'
import { cloneApprovals, voiceTalents } from '../data/mockData'

const StatusBadge = ({ status }) => {
  const config = {
    pending: { icon: Clock, class: 'status-pending', label: 'Pending Review' },
    approved: { icon: CheckCircle, class: 'status-approved', label: 'Approved' },
    rejected: { icon: XCircle, class: 'status-rejected', label: 'Rejected' },
  }
  const { icon: Icon, class: className, label } = config[status]
  
  return (
    <span className={`status-badge ${className} flex items-center gap-1`}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  )
}

const ApprovalCard = ({ approval, viewMode }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showActions, setShowActions] = useState(false)
  const talent = voiceTalents.find(t => t.id === approval.talentId)

  if (viewMode === 'talent') {
    // Talent view - for voice artists to review requests
    return (
      <div className={`glass-card p-6 ${
        approval.status === 'pending' ? 'border-warning/30' : ''
      }`}>
        {approval.status === 'pending' && (
          <div className="flex items-center gap-2 text-warning text-sm mb-4 bg-warning/10 px-3 py-2 rounded-lg">
            <AlertTriangle className="w-4 h-4" />
            <span>Action Required - Review this clone request</span>
          </div>
        )}

        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center">
              <Building2 className="w-7 h-7 text-primary-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">{approval.client}</h3>
              <p className="text-sm text-dark-400">{approval.project}</p>
            </div>
          </div>
          <StatusBadge status={approval.status} />
        </div>

        {/* Script Preview */}
        <div className="mt-4 p-4 bg-dark-700/50 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-dark-400" />
            <span className="text-xs font-medium text-dark-400 uppercase tracking-wider">Script Preview</span>
          </div>
          <p className="text-white italic">"{approval.scriptPreview}"</p>
        </div>

        {/* Audio Preview */}
        <div className="mt-4 p-4 bg-dark-700/30 rounded-xl">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-12 h-12 rounded-full bg-primary-500 hover:bg-primary-400 flex items-center justify-center transition-all"
            >
              {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white ml-0.5" />}
            </button>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">Listen to AI-generated sample</p>
              <p className="text-xs text-dark-400">Generated with your cloned voice</p>
            </div>
            <Volume2 className={`w-5 h-5 ${isPlaying ? 'text-primary-400' : 'text-dark-500'}`} />
          </div>
          
          {/* Waveform */}
          <div className="mt-3 h-12 flex items-center gap-0.5">
            {[...Array(50)].map((_, i) => (
              <div 
                key={i}
                className={`w-1 rounded-full transition-all ${isPlaying ? 'bg-primary-400' : 'bg-dark-500'}`}
                style={{ height: `${20 + Math.sin(i * 0.4) * 40 + Math.random() * 20}%` }}
              />
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="p-3 bg-dark-700/30 rounded-lg">
            <div className="flex items-center gap-2 text-dark-400 mb-1">
              <Calendar className="w-4 h-4" />
              <span className="text-xs">Usage Period</span>
            </div>
            <p className="text-sm text-white">{approval.estimatedUsage}</p>
          </div>
          <div className="p-3 bg-dark-700/30 rounded-lg">
            <div className="flex items-center gap-2 text-dark-400 mb-1">
              <DollarSign className="w-4 h-4" />
              <span className="text-xs">Compensation</span>
            </div>
            <p className="text-sm text-white font-semibold text-success">{approval.compensation}</p>
          </div>
        </div>

        {/* Rejection Reason */}
        {approval.status === 'rejected' && approval.rejectionReason && (
          <div className="mt-4 p-3 bg-error/10 border border-error/20 rounded-lg">
            <p className="text-sm text-error">
              <span className="font-medium">Rejection reason:</span> {approval.rejectionReason}
            </p>
          </div>
        )}

        {/* Actions for pending */}
        {approval.status === 'pending' && (
          <div className="flex gap-3 mt-6 pt-4 border-t border-white/5">
            <button className="btn-secondary flex-1 py-3 flex items-center justify-center gap-2 hover:bg-error/20 hover:border-error/50 hover:text-error transition-all">
              <ThumbsDown className="w-5 h-5" />
              Reject
            </button>
            <button className="flex-1 py-3 bg-gradient-to-r from-success to-emerald-600 hover:from-success hover:to-emerald-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all">
              <ThumbsUp className="w-5 h-5" />
              Approve
            </button>
          </div>
        )}

        {/* Timestamps */}
        <div className="mt-4 text-xs text-dark-500">
          Requested: {approval.requestDate}
          {approval.approvedDate && ` • Approved: ${approval.approvedDate}`}
          {approval.rejectedDate && ` • Rejected: ${approval.rejectedDate}`}
        </div>
      </div>
    )
  }

  // Client view - simplified
  return (
    <div className="glass-card p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <img 
            src={talent?.avatar} 
            alt={approval.talent}
            className="w-12 h-12 rounded-xl object-cover"
          />
          <div>
            <h3 className="font-semibold text-white">{approval.talent}</h3>
            <p className="text-sm text-dark-400">{approval.project}</p>
          </div>
        </div>
        <StatusBadge status={approval.status} />
      </div>

      <p className="mt-4 text-sm text-dark-300 italic">"{approval.scriptPreview}"</p>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5 text-sm">
        <span className="text-dark-400">{approval.client}</span>
        <span className="text-dark-400">{approval.requestDate}</span>
      </div>
    </div>
  )
}

export default function CloneApprovals() {
  const [viewMode, setViewMode] = useState('talent') // 'talent' or 'client'
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredApprovals = cloneApprovals.filter(a => 
    statusFilter === 'all' || a.status === statusFilter
  )

  const pendingCount = cloneApprovals.filter(a => a.status === 'pending').length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Voice Clone Approvals</h1>
          <p className="text-dark-400 mt-1">Manage permission requests for AI-cloned voice usage.</p>
        </div>
        {pendingCount > 0 && (
          <div className="flex items-center gap-2 bg-warning/10 text-warning px-4 py-2 rounded-xl">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">{pendingCount} pending approval{pendingCount > 1 ? 's' : ''}</span>
          </div>
        )}
      </div>

      {/* View Toggle & Filters */}
      <div className="glass-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* View Mode Toggle */}
          <div className="flex items-center gap-2 bg-dark-700 rounded-xl p-1">
            <button 
              onClick={() => setViewMode('talent')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === 'talent' 
                  ? 'bg-primary-500 text-white' 
                  : 'text-dark-400 hover:text-white'
              }`}
            >
              🎤 Talent View
            </button>
            <button 
              onClick={() => setViewMode('client')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === 'client' 
                  ? 'bg-primary-500 text-white' 
                  : 'text-dark-400 hover:text-white'
              }`}
            >
              🏢 Client View
            </button>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            {['all', 'pending', 'approved', 'rejected'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  statusFilter === status 
                    ? 'bg-dark-600 text-white' 
                    : 'text-dark-400 hover:bg-dark-700 hover:text-white'
                }`}
              >
                {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
                {status === 'pending' && pendingCount > 0 && (
                  <span className="ml-2 bg-warning text-dark-900 text-xs font-bold px-1.5 py-0.5 rounded-full">
                    {pendingCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Info Banner for Talent View */}
      {viewMode === 'talent' && (
        <div className="glass-card p-4 border-l-4 border-primary-500">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-primary-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Your Voice, Your Control</h3>
              <p className="text-sm text-dark-400 mt-1">
                Clients can create content using your cloned voice, but they need your explicit approval before publishing. 
                Review each request, listen to the generated audio, and approve or reject based on your preferences.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Approvals Grid */}
      <div className={viewMode === 'talent' ? 'space-y-6' : 'grid grid-cols-1 lg:grid-cols-2 gap-6'}>
        {filteredApprovals.map((approval) => (
          <ApprovalCard key={approval.id} approval={approval} viewMode={viewMode} />
        ))}
      </div>

      {filteredApprovals.length === 0 && (
        <div className="text-center py-12">
          <CheckCircle className="w-16 h-16 text-dark-600 mx-auto mb-4" />
          <p className="text-xl font-medium text-dark-400">No {statusFilter !== 'all' ? statusFilter : ''} approvals</p>
          <p className="text-dark-500 mt-1">All caught up!</p>
        </div>
      )}
    </div>
  )
}
