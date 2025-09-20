import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  projects: [],
  currentProject: null,
  onboardingComplete: false,
  subscriptionTier: 'free', // free, pro, team
  loading: false,
  error: null,
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_PROJECTS':
      return { ...state, projects: action.payload }
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] }
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(p => 
          p.id === action.payload.id ? { ...p, ...action.payload } : p
        )
      }
    case 'SET_CURRENT_PROJECT':
      return { ...state, currentProject: action.payload }
    case 'COMPLETE_ONBOARDING':
      return { ...state, onboardingComplete: true }
    case 'SET_SUBSCRIPTION':
      return { ...state, subscriptionTier: action.payload }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Initialize with mock data
  useEffect(() => {
    const mockUser = {
      id: '1',
      email: 'demo@example.com',
      subscriptionTier: 'pro'
    }
    
    const mockProjects = [
      {
        id: '1',
        name: 'my-nextjs-app',
        vercelProjectId: 'proj_abc123',
        repoUrl: 'https://github.com/user/my-nextjs-app',
        lastScanAt: new Date().toISOString(),
        status: 'error',
        issues: [
          {
            id: '1',
            type: 'environment',
            severity: 'high',
            title: 'Missing API_KEY environment variable',
            description: 'The API_KEY environment variable is required but not set in production.',
            suggestedFix: 'Add API_KEY to your Vercel environment variables.',
            isResolved: false
          },
          {
            id: '2',
            type: 'dependency',
            severity: 'medium',
            title: 'Dependency version conflict',
            description: 'React version mismatch between dependencies.',
            suggestedFix: 'Update React to version 18.2.0 in package.json.',
            isResolved: false
          }
        ]
      },
      {
        id: '2',
        name: 'portfolio-site',
        vercelProjectId: 'proj_def456',
        repoUrl: 'https://github.com/user/portfolio-site',
        lastScanAt: new Date().toISOString(),
        status: 'warning',
        issues: [
          {
            id: '3',
            type: 'performance',
            severity: 'low',
            title: 'Large bundle size detected',
            description: 'Bundle size is larger than recommended (>500KB).',
            suggestedFix: 'Consider code splitting and lazy loading.',
            isResolved: false
          }
        ]
      },
      {
        id: '3',
        name: 'api-service',
        vercelProjectId: 'proj_ghi789',
        repoUrl: 'https://github.com/user/api-service',
        lastScanAt: new Date().toISOString(),
        status: 'healthy',
        issues: []
      }
    ]

    dispatch({ type: 'SET_USER', payload: mockUser })
    dispatch({ type: 'SET_PROJECTS', payload: mockProjects })
    dispatch({ type: 'SET_SUBSCRIPTION', payload: mockUser.subscriptionTier })
    
    // Check if onboarding is complete
    const onboardingComplete = localStorage.getItem('vercel-sentinel-onboarding')
    if (onboardingComplete) {
      dispatch({ type: 'COMPLETE_ONBOARDING' })
    }
  }, [])

  const completeOnboarding = () => {
    localStorage.setItem('vercel-sentinel-onboarding', 'true')
    dispatch({ type: 'COMPLETE_ONBOARDING' })
  }

  const scanProject = async (projectId) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const project = state.projects.find(p => p.id === projectId)
    if (project) {
      const updatedProject = {
        ...project,
        lastScanAt: new Date().toISOString(),
        status: Math.random() > 0.7 ? 'error' : Math.random() > 0.4 ? 'warning' : 'healthy'
      }
      dispatch({ type: 'UPDATE_PROJECT', payload: updatedProject })
    }
    
    dispatch({ type: 'SET_LOADING', payload: false })
  }

  const resolveIssue = (projectId, issueId) => {
    const project = state.projects.find(p => p.id === projectId)
    if (project) {
      const updatedIssues = project.issues.map(issue =>
        issue.id === issueId ? { ...issue, isResolved: true } : issue
      )
      const unresolvedIssues = updatedIssues.filter(issue => !issue.isResolved)
      const newStatus = unresolvedIssues.length === 0 ? 'healthy' : 
                       unresolvedIssues.some(i => i.severity === 'high') ? 'error' : 'warning'
      
      dispatch({ type: 'UPDATE_PROJECT', payload: {
        ...project,
        issues: updatedIssues,
        status: newStatus
      }})
    }
  }

  const value = {
    ...state,
    dispatch,
    completeOnboarding,
    scanProject,
    resolveIssue,
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}