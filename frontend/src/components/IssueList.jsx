import { useState } from 'react'
import { updateIssueStatus, deleteIssue } from '../services/api'

const IssueList = ({ issues, dispatch, apiUrl }) => {
  const [filterStatus, setFilterStatus] = useState('ALL')
  const [updatingIds, setUpdatingIds] = useState(new Set())
  const [deletingIds, setDeletingIds] = useState(new Set())

  const filteredIssues = filterStatus === 'ALL' 
    ? issues 
    : issues.filter(issue => issue.status === filterStatus)

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingIds(prev => new Set(prev).add(id))
    try {
      await updateIssueStatus(id, newStatus, apiUrl)
      dispatch({ type: 'UPDATE_STATUS', payload: { id, status: newStatus } })
    } catch (error) {
      dispatch({ type: 'FETCH_ERROR', payload: error.message })
    } finally {
      setUpdatingIds(prev => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette issue ?')) {
      return
    }

    setDeletingIds(prev => new Set(prev).add(id))
    try {
      await deleteIssue(id, apiUrl)
      dispatch({ type: 'DELETE_ISSUE', payload: id })
    } catch (error) {
      dispatch({ type: 'FETCH_ERROR', payload: error.message })
    } finally {
      setDeletingIds(prev => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'OPEN':
        return 'bg-emerald-100 text-emerald-800 border border-emerald-300'
      case 'IN_PROGRESS':
        return 'bg-teal-100 text-teal-800 border border-teal-300'
      case 'DONE':
        return 'bg-teal-200 text-teal-900 border border-teal-400'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH':
        return 'bg-red-200 text-red-900 border border-red-400'
      case 'MEDIUM':
        return 'bg-amber-200 text-amber-900 border border-amber-400'
      case 'LOW':
        return 'bg-teal-100 text-teal-800 border border-teal-300'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-xl border border-teal-100 p-4 sm:p-5 md:p-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-1 h-6 sm:h-8 bg-gradient-to-b from-teal-500 to-emerald-500 rounded-full"></div>
          <h2 className="text-xl sm:text-2xl font-bold text-teal-800">
            Issues
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="filter" className="text-xs sm:text-sm font-semibold text-teal-700 whitespace-nowrap">
              Filtre:
            </label>
            <select
              id="filter"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="flex-1 sm:flex-none px-3 sm:px-4 py-2 text-sm sm:text-base border-2 border-teal-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-400 transition-all bg-white/50 font-medium"
            >
              <option value="ALL">Tous</option>
              <option value="OPEN">OPEN</option>
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="DONE">DONE</option>
            </select>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="px-3 sm:px-4 py-2 text-sm sm:text-base bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-lg sm:rounded-xl hover:from-teal-600 hover:to-emerald-600 focus:outline-none focus:ring-4 focus:ring-teal-300 transition-all shadow-md hover:shadow-lg font-semibold"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      <p className="text-xs sm:text-sm font-medium text-teal-700 mb-4 sm:mb-6 bg-teal-50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg inline-block">
        {filteredIssues.length} affichée(s)
      </p>

      {filteredIssues.length === 0 ? (
        <div className="text-center py-8 sm:py-12">
          <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">📋</div>
          <p className="text-teal-600 font-medium text-base sm:text-lg">Aucune issue à afficher</p>
        </div>
      ) : (
        <div className="space-y-3 sm:space-y-4">
          {filteredIssues.map((issue) => (
            <div
              key={issue.id}
              className="border-2 border-teal-200 rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 hover:shadow-lg transition-all bg-white/60 hover:bg-white/80 hover:border-teal-300"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-0 mb-2 sm:mb-3">
                <h3 className="text-base sm:text-lg font-bold text-teal-900 pr-0 sm:pr-4 break-words">{issue.title}</h3>
                <div className="flex gap-2 flex-shrink-0">
                  <span className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-md sm:rounded-lg text-xs font-bold ${getStatusColor(issue.status)}`}>
                    {issue.status}
                  </span>
                  <span className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-md sm:rounded-lg text-xs font-bold ${getPriorityColor(issue.priority)}`}>
                    {issue.priority}
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-teal-700 mb-3 sm:mb-4 leading-relaxed break-words">{issue.description}</p>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-stretch sm:items-center pt-3 border-t border-teal-200">
                <select
                  value={issue.status}
                  onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                  disabled={updatingIds.has(issue.id)}
                  className="flex-1 sm:flex-none px-3 sm:px-4 py-2 text-sm sm:text-base border-2 border-teal-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-400 disabled:opacity-50 transition-all bg-white/50 font-medium"
                >
                  <option value="OPEN">OPEN</option>
                  <option value="IN_PROGRESS">IN_PROGRESS</option>
                  <option value="DONE">DONE</option>
                </select>

                <button
                  onClick={() => handleDelete(issue.id)}
                  disabled={deletingIds.has(issue.id)}
                  className="px-3 sm:px-4 py-2 text-sm sm:text-base bg-red-500 text-white rounded-lg sm:rounded-xl hover:bg-red-600 focus:outline-none focus:ring-4 focus:ring-red-300 disabled:opacity-50 transition-all shadow-md hover:shadow-lg font-semibold"
                >
                  {deletingIds.has(issue.id) ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span className="hidden sm:inline">Suppression...</span>
                      <span className="sm:hidden">Suppr...</span>
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-1 sm:gap-2">
                      <span>🗑️</span>
                      <span className="hidden sm:inline">Supprimer</span>
                      <span className="sm:hidden">Suppr.</span>
                    </span>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default IssueList
