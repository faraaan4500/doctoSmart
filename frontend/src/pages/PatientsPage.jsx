import { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button'
import Container from 'react-bootstrap/Container'
import Spinner from 'react-bootstrap/Spinner'
import StatusMessage from '../components/StatusMessage'
import { usePatients } from '../hooks/usePatients'
import PatientTable from '../components/patientTable'
import Pagination from '../components/pagination'
import SearchBox from '../components/searchBox'

const PAGE_SIZE = 10
const SEARCH_DELAY_MS = 300

export default function PatientsPage() {
  const [searchText, setSearchText] = useState('')
  const [{ query, page }, setRequest] = useState({ query: '', page: 1 })

  useEffect(() => {
    const timer = setTimeout(() => {
      const next = searchText.trim()
      setRequest((prev) => (prev.query === next ? prev : { query: next, page: 1 }))
    }, SEARCH_DELAY_MS)
    return () => clearTimeout(timer)
  }, [searchText])

  const { patients, total, loading, error, retry } = usePatients({
    query,
    page,
    pageSize: PAGE_SIZE,
  })

  function renderContent() {
    if (loading) {
      return (
        <StatusMessage>
          <Spinner size="sm" className="me-2" aria-hidden="true" />
          Loading patients…
        </StatusMessage>
      )
    }
    if (error) {
      return (
        <StatusMessage type="error">
          <p>Could not load patients. {error.message}</p>
          <Button variant="outline-danger" onClick={retry}>
            Try again
          </Button>
        </StatusMessage>
      )
    }
    if (patients.length === 0) return <StatusMessage>No patients found.</StatusMessage>
    return (
      <>
        <PatientTable patients={patients} />
        <Pagination
          page={page}
          pageSize={PAGE_SIZE}
          total={total}
          onPageChange={(nextPage) => setRequest({ query, page: nextPage })}
        />
      </>
    )
  }

  return (
    <Container as="main" fluid className="px-3 py-4" style={{ maxWidth: 1100 }}>
      <header className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
        <h1 className="h2 mb-0">Patients</h1>
        <SearchBox value={searchText} onChange={setSearchText} />
      </header>
      {renderContent()}
    </Container>
  )
}