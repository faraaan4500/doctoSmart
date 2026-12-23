const BASE_URL = 'https://dummyjson.com/users'

async function request(path, params, signal) {
  const response = await fetch(`${BASE_URL}${path}?${new URLSearchParams(params)}`, { signal })
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const data = await response.json()
  return { patients: data.users ?? [], total: data.total ?? 0 }
}

export async function fetchPatients({ query, limit, skip, signal }) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)

  if (words.length === 0) return request('', { limit, skip }, signal)
  if (words.length === 1) return request('/search', { q: words[0], limit, skip }, signal)


  const longest = words.reduce((a, b) => (b.length > a.length ? b : a))
  const { patients } = await request('/search', { q: longest, limit: 0 }, signal)
  const matches = patients.filter((patient) => {
    const name = `${patient.firstName ?? ''} ${patient.lastName ?? ''}`.toLowerCase()
    return words.every((word) => name.includes(word))
  })

  return { patients: matches.slice(skip, skip + limit), total: matches.length }
}