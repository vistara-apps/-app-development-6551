import React from 'react'

export default function StatsCard({ title, value, icon: Icon, color = 'blue' }) {
  const colorConfig = {
    blue: 'text-primary bg-primary/10',
    green: 'text-accent bg-accent/10',
    yellow: 'text-yellow-500 bg-yellow-500/10',
    red: 'text-destructive bg-destructive/10',
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-dark-text-secondary">{title}</p>
          <p className="text-2xl font-bold text-dark-text-primary">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${colorConfig[color]}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  )
}