import React, { useState } from 'react'
import { ChevronDown, ChevronRight, Play, Check, ExternalLink } from 'lucide-react'

export default function TroubleshootingGuide({ issue, onResolve }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState(new Set())

  const troubleshootingSteps = {
    environment: [
      {
        title: 'Check Vercel Environment Variables',
        description: 'Navigate to your Vercel project settings and verify the environment variable exists.',
        action: 'Go to Vercel Dashboard → Project → Settings → Environment Variables',
        link: 'https://vercel.com/docs/concepts/projects/environment-variables'
      },
      {
        title: 'Add Missing Variable',
        description: 'Add the missing API_KEY environment variable with your actual API key value.',
        action: 'Click "Add New" and enter: Name: API_KEY, Value: your-api-key',
        link: null
      },
      {
        title: 'Redeploy Your Project',
        description: 'Trigger a new deployment to pick up the environment variable changes.',
        action: 'Go to Deployments tab and click "Redeploy" on the latest deployment',
        link: null
      },
      {
        title: 'Verify Fix',
        description: 'Check that your application now works correctly with the environment variable.',
        action: 'Test your deployed application to ensure the API_KEY is working',
        link: null
      }
    ],
    dependency: [
      {
        title: 'Check Package.json',
        description: 'Review your package.json file for conflicting React versions.',
        action: 'Open package.json and look for React in dependencies and devDependencies',
        link: 'https://docs.npmjs.com/cli/v7/configuring-npm/package-json'
      },
      {
        title: 'Update React Version',
        description: 'Update React to a consistent version across all dependencies.',
        action: 'Run: npm install react@18.2.0 react-dom@18.2.0',
        link: null
      },
      {
        title: 'Clear Cache and Reinstall',
        description: 'Clear npm cache and reinstall dependencies to resolve conflicts.',
        action: 'Run: npm cache clean --force && rm -rf node_modules && npm install',
        link: null
      },
      {
        title: 'Test Build',
        description: 'Verify that your project builds successfully without errors.',
        action: 'Run: npm run build',
        link: null
      }
    ],
    performance: [
      {
        title: 'Analyze Bundle Size',
        description: 'Use bundle analyzer to identify large dependencies.',
        action: 'Install and run webpack-bundle-analyzer on your build',
        link: 'https://www.npmjs.com/package/webpack-bundle-analyzer'
      },
      {
        title: 'Implement Code Splitting',
        description: 'Split your code into smaller chunks using dynamic imports.',
        action: 'Use React.lazy() for component-level code splitting',
        link: 'https://reactjs.org/docs/code-splitting.html'
      },
      {
        title: 'Optimize Images',
        description: 'Compress and optimize images to reduce bundle size.',
        action: 'Use next/image or similar optimization tools',
        link: null
      }
    ]
  }

  const steps = troubleshootingSteps[issue.type] || []

  const handleStepComplete = (stepIndex) => {
    setCompletedSteps(prev => new Set([...prev, stepIndex]))
    if (stepIndex < steps.length - 1) {
      setCurrentStep(stepIndex + 1)
    }
  }

  const handleMarkResolved = () => {
    onResolve()
  }

  const allStepsCompleted = completedSteps.size === steps.length

  return (
    <div className="border border-dark-border rounded-lg">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-dark-border/50 transition-colors"
      >
        <div className="flex items-center space-x-3">
          <Play className="h-4 w-4 text-accent" />
          <span className="font-medium text-dark-text-primary">
            Start Troubleshooting Guide
          </span>
        </div>
        {isExpanded ? (
          <ChevronDown className="h-4 w-4 text-dark-text-secondary" />
        ) : (
          <ChevronRight className="h-4 w-4 text-dark-text-secondary" />
        )}
      </button>

      {isExpanded && (
        <div className="border-t border-dark-border p-4">
          <div className="space-y-4">
            <div className="mb-4">
              <h4 className="font-medium text-dark-text-primary mb-2">Suggested Fix:</h4>
              <p className="text-sm text-dark-text-secondary bg-dark-surface p-3 rounded">
                {issue.suggestedFix}
              </p>
            </div>

            <div className="space-y-3">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`border rounded-lg p-4 transition-all ${
                    completedSteps.has(index)
                      ? 'border-accent/30 bg-accent/5'
                      : currentStep === index
                      ? 'border-primary/30 bg-primary/5'
                      : 'border-dark-border'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">
                      {completedSteps.has(index) ? (
                        <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                          <Check className="h-4 w-4 text-white" />
                        </div>
                      ) : (
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          currentStep === index
                            ? 'border-primary bg-primary text-white'
                            : 'border-dark-border text-dark-text-secondary'
                        }`}>
                          <span className="text-sm font-medium">{index + 1}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h5 className="font-medium text-dark-text-primary mb-1">
                        {step.title}
                      </h5>
                      <p className="text-sm text-dark-text-secondary mb-2">
                        {step.description}
                      </p>
                      <div className="bg-dark-surface p-3 rounded text-sm font-mono text-dark-text-primary mb-3">
                        {step.action}
                      </div>
                      <div className="flex items-center justify-between">
                        {step.link && (
                          <a
                            href={step.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline flex items-center"
                          >
                            View Documentation
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </a>
                        )}
                        {!completedSteps.has(index) && currentStep === index && (
                          <button
                            onClick={() => handleStepComplete(index)}
                            className="btn-primary text-sm py-1 px-3"
                          >
                            Mark Complete
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {allStepsCompleted && (
              <div className="mt-6 p-4 bg-accent/10 border border-accent/30 rounded-lg">
                <h5 className="font-medium text-dark-text-primary mb-2">
                  Great job! You've completed all troubleshooting steps.
                </h5>
                <p className="text-sm text-dark-text-secondary mb-3">
                  If the issue is resolved, you can mark it as fixed.
                </p>
                <button
                  onClick={handleMarkResolved}
                  className="btn-primary"
                >
                  Mark Issue as Resolved
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}