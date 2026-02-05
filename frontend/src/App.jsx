import { useReducer, useEffect } from 'react'
import { issuesReducer, initialState } from './reducers/issuesReducer'
import IssueForm from './components/IssueForm'
import IssueList from './components/IssueList'
import { fetchIssues } from './services/api'

const API_URL = 'http://localhost:3001'

function App() {
  const [state, dispatch] = useReducer(issuesReducer, initialState)

  useEffect(() => {
    const loadIssues = async () => {
      dispatch({ type: 'FETCH_START' })
      try {
        const issues = await fetchIssues(API_URL)
        dispatch({ type: 'FETCH_SUCCESS', payload: issues })
      } catch (error) {
        dispatch({ type: 'FETCH_ERROR', payload: error.message })
      }
    }

    loadIssues()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-teal-100 py-4 sm:py-6 md:py-8">
      <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6">
        <div className="mb-4 sm:mb-6 md:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent mb-2">
            Issue Tracker
          </h1>
          <div className="h-1 w-16 sm:w-20 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full"></div>
        </div>
        
        <IssueForm dispatch={dispatch} apiUrl={API_URL} />
        
        {state.loading && (
          <div className="text-center py-3 sm:py-4 text-teal-700 font-medium text-sm sm:text-base">
            <div className="inline-block animate-spin rounded-full h-5 w-5 sm:h-6 sm:w-6 border-b-2 border-teal-600 mr-2"></div>
            Chargement...
          </div>
        )}
        
        {state.error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-3 sm:px-4 py-2 sm:py-3 rounded mb-3 sm:mb-4 shadow-md text-sm sm:text-base">
            <strong>Erreur:</strong> {state.error}
          </div>
        )}
        
        <IssueList 
          issues={state.issues} 
          dispatch={dispatch} 
          apiUrl={API_URL}
        />
      </div>
    </div>
  )
}

export default App
