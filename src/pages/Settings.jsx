import React, { useState } from 'react'
import { Shield, Bell, CreditCard, User, Save } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Settings() {
  const { user, subscriptionTier } = useApp()
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    slack: false
  })
  const [vercelToken, setVercelToken] = useState('')

  const plans = [
    {
      name: 'Free',
      price: '$0',
      features: ['Up to 3 projects', 'Basic error detection', 'Email notifications'],
      current: subscriptionTier === 'free'
    },
    {
      name: 'Pro',
      price: '$15',
      features: ['Unlimited projects', 'Advanced diagnostics', 'Real-time monitoring', 'Priority support'],
      current: subscriptionTier === 'pro'
    },
    {
      name: 'Team',
      price: '$50',
      features: ['Everything in Pro', 'Team collaboration', 'Custom integrations', 'SLA guarantee'],
      current: subscriptionTier === 'team'
    }
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-dark-text-primary">Settings</h1>
        <p className="text-dark-text-secondary mt-1">
          Manage your account preferences and subscription
        </p>
      </div>

      {/* Account Settings */}
      <div className="card p-6">
        <div className="flex items-center space-x-3 mb-6">
          <User className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold text-dark-text-primary">Account</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-text-primary mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="input w-full opacity-60"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-dark-text-primary mb-2">
              Vercel API Token
            </label>
            <input
              type="password"
              value={vercelToken}
              onChange={(e) => setVercelToken(e.target.value)}
              placeholder="Enter your Vercel API token"
              className="input w-full"
            />
            <p className="text-xs text-dark-text-secondary mt-1">
              Used to monitor your Vercel projects and deployments
            </p>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="card p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Bell className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold text-dark-text-primary">Notifications</h2>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-dark-text-primary">Email Notifications</h3>
              <p className="text-sm text-dark-text-secondary">
                Receive alerts about deployment issues via email
              </p>
            </div>
            <button
              onClick={() => setNotifications(prev => ({ ...prev, email: !prev.email }))}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.email ? 'bg-primary' : 'bg-dark-border'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.email ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-dark-text-primary">Push Notifications</h3>
              <p className="text-sm text-dark-text-secondary">
                Get instant browser notifications for critical issues
              </p>
            </div>
            <button
              onClick={() => setNotifications(prev => ({ ...prev, push: !prev.push }))}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.push ? 'bg-primary' : 'bg-dark-border'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.push ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-dark-text-primary">Slack Integration</h3>
              <p className="text-sm text-dark-text-secondary">
                Send deployment alerts to your Slack workspace
              </p>
            </div>
            <button
              onClick={() => setNotifications(prev => ({ ...prev, slack: !prev.slack }))}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.slack ? 'bg-primary' : 'bg-dark-border'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.slack ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Subscription */}
      <div className="card p-6">
        <div className="flex items-center space-x-3 mb-6">
          <CreditCard className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold text-dark-text-primary">Subscription</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`border rounded-lg p-4 ${
                plan.current
                  ? 'border-primary bg-primary/5'
                  : 'border-dark-border'
              }`}
            >
              <div className="text-center mb-4">
                <h3 className="font-semibold text-dark-text-primary">{plan.name}</h3>
                <div className="text-2xl font-bold text-dark-text-primary mt-1">
                  {plan.price}
                  {plan.name !== 'Free' && <span className="text-sm font-normal">/month</span>}
                </div>
              </div>
              
              <ul className="space-y-2 mb-4">
                {plan.features.map((feature, index) => (
                  <li key={index} className="text-sm text-dark-text-secondary">
                    • {feature}
                  </li>
                ))}
              </ul>
              
              <button
                className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  plan.current
                    ? 'bg-primary/20 text-primary cursor-default'
                    : 'btn-primary'
                }`}
                disabled={plan.current}
              >
                {plan.current ? 'Current Plan' : 'Upgrade'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="btn-primary flex items-center">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </button>
      </div>
    </div>
  )
}