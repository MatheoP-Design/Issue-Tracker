import { useState } from 'react'
import { createIssue } from '../services/api'

const IssueForm = ({ dispatch, apiUrl }) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('MEDIUM')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!title.trim() || !description.trim()) {
      return
    }

    setIsSubmitting(true)
    try {
      const newIssue = await createIssue(
        { title: title.trim(), description: description.trim(), priority },
        apiUrl
      )
      dispatch({ type: 'ADD_ISSUE', payload: newIssue })
      
      // Réinitialiser le formulaire
      setTitle('')
      setDescription('')
      setPriority('MEDIUM')
    } catch (error) {
      dispatch({ type: 'FETCH_ERROR', payload: error.message })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-xl border border-teal-100 p-4 sm:p-5 md:p-6 mb-4 sm:mb-6 md:mb-8">
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div className="w-1 h-6 sm:h-8 bg-gradient-to-b from-teal-500 to-emerald-500 rounded-full"></div>
        <h2 className="text-xl sm:text-2xl font-bold text-teal-800">Créer une issue</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        <div>
          <label htmlFor="title" className="block text-xs sm:text-sm font-semibold text-teal-700 mb-1 sm:mb-2">
            Titre
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Bug login"
            className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border-2 border-teal-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-400 transition-all bg-white/50"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-xs sm:text-sm font-semibold text-teal-700 mb-1 sm:mb-2">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Décris le problème..."
            rows="4"
            className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border-2 border-teal-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-400 transition-all bg-white/50 resize-none"
            required
          />
        </div>

        <div>
          <label htmlFor="priority" className="block text-xs sm:text-sm font-semibold text-teal-700 mb-1 sm:mb-2">
            Priorité
          </label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border-2 border-teal-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-400 transition-all bg-white/50 font-medium"
          >
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-2.5 sm:py-3 px-4 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base hover:from-teal-700 hover:to-emerald-700 focus:outline-none focus:ring-4 focus:ring-teal-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] transition-all shadow-lg hover:shadow-xl"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Création...
            </span>
          ) : (
            'Créer'
          )}
        </button>
      </form>
    </div>
  )
}

export default IssueForm
