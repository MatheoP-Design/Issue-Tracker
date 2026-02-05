const API_URL = 'http://localhost:3001'

export const fetchIssues = async (baseUrl = API_URL) => {
  const response = await fetch(`${baseUrl}/issues`)
  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des issues')
  }
  return response.json()
}

export const createIssue = async (issue, baseUrl = API_URL) => {
  const response = await fetch(`${baseUrl}/issues`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(issue)
  })
  if (!response.ok) {
    throw new Error('Erreur lors de la création de l\'issue')
  }
  return response.json()
}

export const updateIssueStatus = async (id, status, baseUrl = API_URL) => {
  const response = await fetch(`${baseUrl}/issues/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ status })
  })
  if (!response.ok) {
    throw new Error('Erreur lors de la mise à jour du statut')
  }
  return response.json()
}

export const deleteIssue = async (id, baseUrl = API_URL) => {
  const response = await fetch(`${baseUrl}/issues/${id}`, {
    method: 'DELETE'
  })
  if (!response.ok) {
    throw new Error('Erreur lors de la suppression de l\'issue')
  }
}
