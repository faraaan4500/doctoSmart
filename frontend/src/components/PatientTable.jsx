import Table from 'react-bootstrap/Table'
import { formatField } from '../utils/format'

const COLUMNS = [
  { header: 'ID', align: 'text-end', render: (p) => formatField(p.id) },
  {
    header: 'Name',
    cellClass: 'fw-semibold',
    render: (p) => formatField([p.firstName, p.lastName]),
  },
  { header: 'Gender', cellClass: 'text-capitalize', render: (p) => formatField(p.gender) },
  { header: 'Age', align: 'text-end', render: (p) => formatField(p.age) },
  { header: 'Mobile', render: (p) => formatField(p.phone) },
  {
    header: 'Address',
    render: (p) => formatField([p.address?.address, p.address?.city], ', '),
  },
]

export default function PatientTable({ patients }) {
  return (
    <div className="bg-white border rounded overflow-hidden">
      <Table hover responsive className="patient-table mb-0 text-nowrap">
        <thead>
          <tr>
            {COLUMNS.map(({ header, align = '' }) => (
              <th key={header} scope="col" className={`text-secondary ${align}`}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              {COLUMNS.map(({ header, align = '', cellClass = '', render }) => (
                <td key={header} className={`${align} ${cellClass}`}>
                  {render(patient)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  )
}