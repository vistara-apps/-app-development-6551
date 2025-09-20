import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, AlertTriangle, CheckCircle, Clock, RefreshCw } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ProjectCard from '../components/ProjectCard'
import StatsCard from '../components/StatsCard'

export default function Dashboard() {
  const navigate = useNavigate()
  const { projects, onboardingComplete, loading, scanProject } = useApp()

  useEffect(() => {
    if (!onboardingComplete) {
      navigate('/onboarding')
    }
  }, [onboardingComplete, navigate])

  if (!onboardingComplete) {
    return null
  }

  const stats = {
    total: projects.length,
    healthy: projects.filter(p => p.status === 'healthy').length,
    warnings: projects.filter(p => p.status === 'warning').length,
    errors: projects.filter(p => p.status === 'error').length,
  }

  const handleScanAll = async () => {
    for (const project of projects) {
      await scanProject(project.id)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Dashboard</h1>
          <p className="text-dark-text-secondary mt-1">
            Monitor your Vercel deployments and resolve issues proactively
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <button
            onClick={handleScanAll}
            disabled={loading}
            className="btn-secondary flex items-center"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Scan All
          </button>
          <button className="btn-primary flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Projects"
          value={stats.total}
          icon={Clock}
          color="blue"
        />
        <StatsCard
          title="Healthy"
          value={stats.healthy}
          icon={CheckCircle}
          color="green"
        />
        <StatsCard
          title="Warnings"
          value={stats.warnings}
          icon={AlertTriangle}
          color="yellow"
        />
        <StatsCard
          title="Errors"
          value={stats.errors}
          icon={AlertTriangle}
          color="red"
        />
      </div>

      {/* Projects Grid */}
      <div>
        <h2 className="text-xl font-semibold text-dark-text-primary mb-4">
          Your Projects
        </h2>
        {projects.length === 0 ? (
          <div className="text-center py-12 bg-dark-surface border border-dark-border rounded-lg">
            <div className="text-dark-text-secondary mb-4">
              No projects connected yet
            </div>
            <button className="btn-primary">
              Connect Your First Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}