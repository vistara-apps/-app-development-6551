import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, AlertTriangle, CheckCircle, Clock, ExternalLink, Play, RefreshCw } from 'lucide-react'
import { useApp } from '../context/AppContext'
import TroubleshootingGuide from '../components/TroubleshootingGuide'

export default function ProjectDetail() {
  const { id } = useParams()
  const { projects, scanProject, resolveIssue, loading } = useApp()
  
  const project = projects.find(p => p.id === id)

  if (!project) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-dark-text-primary mb-2">
          Project not found
        </h2>
        <Link to="/" className="btn-primary">
          Back to Dashboard
        </Link>
      </div>
    )
  }

  const unresolvedIssues = project.issues?.filter(issue => !issue.isResolved) || []
  const resolvedIssues = project.issues?.filter(issue => issue.isResolved) || []

  const handleScan = () => {
    scanProject(project.id)
  }

  const handleResolveIssue = (issueId) => {
    resolveIssue(project.id, issueId)
  }

  const statusConfig = {
    healthy: { icon: CheckCircle, color: 'text-accent', bgColor: 'bg-accent/10' },
    warning: { icon: AlertTriangle, color: 'text-yellow-500', bgColor: 'bg-yellow-500/10' },
    error: { icon: AlertTriangle, color: 'text-destructive', bgColor: 'bg-destructive/10' }
  }

  const config = statusConfig[project.status] || statusConfig.healthy
  const StatusIcon = config.icon

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link
          to="/"
          className="p-2 hover:bg-dark-border rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-dark-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-dark-text-primary">{project.name}</h1>
          <p className="text-dark-text-secondary">{project.repoUrl}</p>
        </div>
        <button
          onClick={handleScan}
          disabled={loading}
          className="btn-secondary flex items-center"
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Scan Now
        </button>
      </div>

      {/* Project Status */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-dark-text-primary">Project Status</h2>
          <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${config.bgColor}`}>
            <StatusIcon className={`h-5 w-5 ${config.color}`} />
            <span className={`font-medium capitalize ${config.color}`}>{project.status}</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-dark-text-primary">{unresolvedIssues.length}</div>
            <div className="text-sm text-dark-text-secondary">Active Issues</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-dark-text-primary">{resolvedIssues.length}</div>
            <div className="text-sm text-dark-text-secondary">Resolved Issues</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-dark-text-primary">
              {new Date(project.lastScanAt).toLocaleDateString()}
            </div>
            <div className="text-sm text-dark-text-secondary">Last Scan</div>
          </div>
        </div>
      </div>

      {/* Active Issues */}
      {unresolvedIssues.length > 0 && (
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-dark-text-primary mb-4">
            Active Issues ({unresolvedIssues.length})
          </h2>
          <div className="space-y-4">
            {unresolvedIssues.map((issue) => (
              <IssueCard
                key={issue.id}
                issue={issue}
                onResolve={() => handleResolveIssue(issue.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Resolved Issues */}
      {resolvedIssues.length > 0 && (
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-dark-text-primary mb-4">
            Resolved Issues ({resolvedIssues.length})
          </h2>
          <div className="space-y-4">
            {resolvedIssues.map((issue) => (
              <IssueCard
                key={issue.id}
                issue={issue}
                resolved={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* No Issues */}
      {unresolvedIssues.length === 0 && resolvedIssues.length === 0 && (
        <div className="card p-12 text-center">
          <CheckCircle className="h-16 w-16 text-accent mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-dark-text-primary mb-2">
            All Clear!
          </h3>
          <p className="text-dark-text-secondary">
            No issues detected in this project. Keep up the great work!
          </p>
        </div>
      )}
    </div>
  )
}

function IssueCard({ issue, onResolve, resolved = false }) {
  const severityConfig = {
    high: 'bg-destructive/10 border-destructive/30 text-destructive',
    medium: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-500',
    low: 'bg-blue-500/10 border-blue-500/30 text-blue-500'
  }

  return (
    <div className={`border rounded-lg p-4 ${resolved ? 'opacity-60' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3 flex-1">
          <div className={`px-2 py-1 rounded text-xs font-medium border ${severityConfig[issue.severity]}`}>
            {issue.severity.toUpperCase()}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-dark-text-primary">{issue.title}</h3>
            <p className="text-sm text-dark-text-secondary mt-1">{issue.description}</p>
          </div>
        </div>
        {resolved && (
          <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
        )}
      </div>
      
      {!resolved && (
        <div className="mt-4">
          <TroubleshootingGuide issue={issue} onResolve={onResolve} />
        </div>
      )}
    </div>
  )
}