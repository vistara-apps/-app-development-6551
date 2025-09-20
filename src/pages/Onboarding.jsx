import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, ArrowRight, Check, Github, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Onboarding() {
  const navigate = useNavigate()
  const { completeOnboarding } = useApp()
  const [currentStep, setCurrentStep] = useState(0)
  const [vercelToken, setVercelToken] = useState('')
  const [selectedProjects, setSelectedProjects] = useState([])

  const steps = [
    {
      title: 'Welcome to Vercel Sentinel',
      description: 'Proactive deployment monitoring and troubleshooting for your Vercel projects.',
      component: WelcomeStep
    },
    {
      title: 'Connect Your Vercel Account',
      description: 'We need access to monitor your deployments and detect issues.',
      component: ConnectStep
    },
    {
      title: 'Select Projects to Monitor',
      description: 'Choose which projects you want Vercel Sentinel to watch.',
      component: ProjectsStep
    },
    {
      title: 'You\'re All Set!',
      description: 'Vercel Sentinel is now monitoring your projects for issues.',
      component: CompleteStep
    }
  ]

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      completeOnboarding()
      navigate('/')
    }
  }

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  function WelcomeStep() {
    return (
      <div className="text-center space-y-6">
        <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto">
          <Shield className="h-8 w-8 text-white" />
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-dark-text-primary">
            Welcome to Vercel Sentinel
          </h2>
          <p className="text-lg text-dark-text-secondary max-w-md mx-auto">
            Proactively detect and resolve deployment issues before they impact your users.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="p-4 bg-dark-surface rounded-lg border border-dark-border">
            <Zap className="h-8 w-8 text-accent mb-3" />
            <h3 className="font-semibold text-dark-text-primary mb-2">Early Detection</h3>
            <p className="text-sm text-dark-text-secondary">
              Catch issues before they cause production failures
            </p>
          </div>
          <div className="p-4 bg-dark-surface rounded-lg border border-dark-border">
            <Github className="h-8 w-8 text-accent mb-3" />
            <h3 className="font-semibold text-dark-text-primary mb-2">Smart Analysis</h3>
            <p className="text-sm text-dark-text-secondary">
              Analyze your code and configuration for problems
            </p>
          </div>
          <div className="p-4 bg-dark-surface rounded-lg border border-dark-border">
            <Check className="h-8 w-8 text-accent mb-3" />
            <h3 className="font-semibold text-dark-text-primary mb-2">Guided Fixes</h3>
            <p className="text-sm text-dark-text-secondary">
              Get step-by-step solutions to resolve issues
            </p>
          </div>
        </div>
      </div>
    )
  }

  function ConnectStep() {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-dark-text-primary mb-2">
            Connect Your Vercel Account
          </h2>
          <p className="text-dark-text-secondary">
            We need access to your Vercel projects to monitor deployments and detect issues.
          </p>
        </div>
        
        <div className="space-y-4">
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
              Create a token in your Vercel account settings
            </p>
          </div>
          
          <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
            <h3 className="font-medium text-dark-text-primary mb-2">How to get your token:</h3>
            <ol className="text-sm text-dark-text-secondary space-y-1 list-decimal list-inside">
              <li>Go to Vercel Dashboard → Settings → Tokens</li>
              <li>Click "Create Token"</li>
              <li>Give it a name like "Vercel Sentinel"</li>
              <li>Copy the token and paste it above</li>
            </ol>
          </div>
        </div>
      </div>
    )
  }

  function ProjectsStep() {
    const mockProjects = [
      { id: '1', name: 'my-nextjs-app', framework: 'Next.js' },
      { id: '2', name: 'portfolio-site', framework: 'React' },
      { id: '3', name: 'api-service', framework: 'Node.js' },
      { id: '4', name: 'blog-app', framework: 'Gatsby' },
    ]

    const toggleProject = (projectId) => {
      setSelectedProjects(prev => 
        prev.includes(projectId)
          ? prev.filter(id => id !== projectId)
          : [...prev, projectId]
      )
    }

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-dark-text-primary mb-2">
            Select Projects to Monitor
          </h2>
          <p className="text-dark-text-secondary">
            Choose which projects you want Vercel Sentinel to watch for issues.
          </p>
        </div>
        
        <div className="space-y-3">
          {mockProjects.map((project) => (
            <div
              key={project.id}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedProjects.includes(project.id)
                  ? 'border-accent bg-accent/10'
                  : 'border-dark-border bg-dark-surface hover:border-dark-text-secondary'
              }`}
              onClick={() => toggleProject(project.id)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-dark-text-primary">{project.name}</h3>
                  <p className="text-sm text-dark-text-secondary">{project.framework}</p>
                </div>
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                  selectedProjects.includes(project.id)
                    ? 'border-accent bg-accent'
                    : 'border-dark-border'
                }`}>
                  {selectedProjects.includes(project.id) && (
                    <Check className="h-3 w-3 text-white" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <p className="text-sm text-dark-text-secondary text-center">
          You can add or remove projects later in your dashboard.
        </p>
      </div>
    )
  }

  function CompleteStep() {
    return (
      <div className="text-center space-y-6">
        <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto">
          <Check className="h-8 w-8 text-white" />
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-dark-text-primary">
            You're All Set!
          </h2>
          <p className="text-lg text-dark-text-secondary max-w-md mx-auto">
            Vercel Sentinel is now monitoring your projects. We'll notify you of any issues we detect.
          </p>
        </div>
        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <h3 className="font-semibold text-dark-text-primary mb-4">What happens next?</h3>
          <div className="space-y-3 text-left">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-dark-text-secondary">
                We'll run initial scans on your selected projects
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-dark-text-secondary">
                You'll receive notifications for any detected issues
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-dark-text-secondary">
                Use our guided troubleshooting to resolve problems quickly
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const CurrentStepComponent = steps[currentStep].component

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-dark-text-secondary mb-2">
            <span>Step {currentStep + 1} of {steps.length}</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-dark-border rounded-full h-2">
            <div 
              className="bg-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-dark-surface border border-dark-border rounded-lg p-8 mb-8">
          <CurrentStepComponent />
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={previousStep}
            disabled={currentStep === 0}
            className={`px-6 py-3 rounded-md font-medium transition-opacity ${
              currentStep === 0
                ? 'opacity-50 cursor-not-allowed text-dark-text-secondary'
                : 'btn-secondary'
            }`}
          >
            Previous
          </button>
          <button
            onClick={nextStep}
            className="btn-primary flex items-center"
          >
            {currentStep === steps.length - 1 ? 'Get Started' : 'Continue'}
            <ArrowRight className="h-4 w-4 ml-2" />
          </button>
        </div>
      </div>
    </div>
  )
}