const initialState = {
  issues: [],
  loading: false,
  error: undefined
}

const issuesReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_START':
      return {
        ...state,
        loading: true,
        error: undefined
      }
    
    case 'FETCH_SUCCESS':
      return {
        ...state,
        issues: action.payload,
        loading: false,
        error: undefined
      }
    
    case 'FETCH_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload
      }
    
    case 'ADD_ISSUE':
      return {
        ...state,
        issues: [...state.issues, action.payload]
      }
    
    case 'UPDATE_STATUS':
      return {
        ...state,
        issues: state.issues.map(issue =>
          issue.id === action.payload.id
            ? { ...issue, status: action.payload.status }
            : issue
        )
      }
    
    case 'DELETE_ISSUE':
      return {
        ...state,
        issues: state.issues.filter(issue => issue.id !== action.payload)
      }
    
    default:
      return state
  }
}

export { issuesReducer, initialState }
