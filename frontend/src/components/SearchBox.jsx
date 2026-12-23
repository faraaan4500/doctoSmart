import Form from 'react-bootstrap/Form'

export default function SearchBox({ value, onChange }) {
  return (
    <Form.Control
      type="search"
      placeholder="Search by name"
      aria-label="Search patients by name"
      style={{ maxWidth: 280 }}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}