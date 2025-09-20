import React from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, CheckCircle, Clock, ExternalLink, RefreshCw } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function ProjectCard({ project }) {
  const { scanProject, loading } = useApp()

  const statusConfig = {
    healthy: {
      icon: CheckCircle,
      color: 'text-accent border-accent/30 bg-accent/10',
      bgColor: 'bg-accent/5'
    },
    warning: {
      icon: AlertTriangle,
      color: 'text-yellow-500 border-yellow-500/30 bg-yellow-500/10',
      bgColor: 'bg-yellow-500/5'
    },
    error: {
      icon: AlertTriangle,
      color: 'text-destructive border-destructive/30 bg-destructive/10',
      bgColor: 'bg-destructive/5'
    }
  }

  const config = statusConfig[project.status] || statusConfig.healthy
  const StatusIcon = config.icon

  const unresolvedIssues = project.issues?.filter(issue => !issue.isResolved) || []
  const highSeverityIssues = unresolvedIssues.filter(issue => issue.severity === 'high')

  const handleScan = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    await scanProject(project.id)
  }

  return (
    <Link to={`/project/${project.id}`} className="block">
      <div className={`card p-6 hover:shadow-lg transition-all duration-200 ${config.bgColor} hover:scale-[1.02]`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-dark-text-primary truncate">
              {project.name}
            </h3>
            <p className="text-sm text-dark-text-secondary truncate">
              {project.repoUrl?.replace('https://github.com/', '')}
            </p>
          </div>
          <div className="flex items-center space-x-2 ml-3">
            <button
              onClick={handleScan}
              disabled={loading}
              className="p-1 hover:bg-dark-border rounded transition-colors"
              title="Scan project"
            >
              <RefreshCw className={`h-4 w-4 text-dark-text-secondary ${loading ? 'animate-spin' : ''}`} />
            </button>
            <ExternalLink className="h-4 w-4 text-dark-text-secondary" />
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center space-x-3 mb-4">
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border ${config.color}`}>
            <StatusIcon className="h-4 w-4" />
            <span className="text-sm font-medium capitalize">{project.status}</span>
          </div>
          {unresolvedIssues.length > 0 && (
            <span className="text-sm text-dark-text-secondary">
              {unresolvedIssues.length} issue{unresolvedIssues.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        {/* Issues Preview */}
        {unresolvedIssues.length > 0 && (
          <div className="space-y-2 mb-4">
            {unresolvedIssues.slice(0, 2).map((issue) => (
              <div key={issue.id} className="text-sm">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    issue.severity === 'high' ? 'bg-destructive' :
                    issue.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`}></div>
                  <span className="text-dark-text-primary font-medium truncate">
                    {issue.title}
                  </span>
                </div>
              </div>
            ))}
            {unresolvedIssues.length > 2 && (
              <div className="text-xs text-dark-text-secondary">
                +{unresolvedIssues.length - 2} more issue{unresolvedIssues.length - 2 !== 1 ? 's' : ''}
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-dark-text-secondary">
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3" />
            <span>
              Last scan: {new Date(project.lastScanAt).toLocaleDateString()}
            </span>
          </div>
          {highSeverityIssues.length > 0 && (
            <span className="text-destructive font-medium">
              {highSeverityIssues.length} critical
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}