import { useEffect, useState } from 'react'
import { fetchPatients } from '../api/patients'

export function usePatients({ query, page, pageSize }) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null, patients: [], total: 0, error: null })


  const key = JSON.stringify([query, page, pageSize, attempt])

  useEffect(() => {

    const controller = new AbortController()

    fetchPatients({
      query,
      limit: pageSize,
      skip: (page - 1) * pageSize,
      signal: controller.signal,
    })
      .then((data) => {
        if (!controller.signal.aborted) setResult({ key, ...data, error: null })
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ key, patients: [], total: 0, error })
      })

    return () => controller.abort()
  }, [key, query, page, pageSize])

  return {
    patients: result.patients,
    total: result.total,
    error: result.error,
    loading: result.key !== key,
    retry: () => setAttempt((n) => n + 1),
  }
}