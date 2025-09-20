import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { Shield, Settings, BarChart3, Bell } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Layout() {
  const location = useLocation()
  const { user, subscriptionTier } = useApp()

  const navigation = [
    { name: 'Dashboard', href: '/', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="bg-dark-surface border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-accent mr-3" />
              <span className="text-xl font-bold text-dark-text-primary">
                Vercel Sentinel
              </span>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-dark-text-secondary hover:text-dark-text-primary hover:bg-dark-border'
                    }`}
                  >
                    <item.icon className="h-4 w-4 mr-2" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center space-x-4">
              <Bell className="h-5 w-5 text-dark-text-secondary" />
              <div className="flex items-center space-x-2">
                <div className="text-right">
                  <div className="text-sm font-medium text-dark-text-primary">
                    {user?.email}
                  </div>
                  <div className="text-xs text-dark-text-secondary capitalize">
                    {subscriptionTier} Plan
                  </div>
                </div>
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {user?.email?.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}