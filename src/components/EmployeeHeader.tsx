import type { Employee } from '../types';

interface Props {
  employee: Employee;
}

export function EmployeeHeader({ employee }: Props) {
  return (
    <div className="card" style={{ marginBottom: 16 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 16,
        }}
      >
        <div>
          <h2 style={{ marginBottom: 4 }}>{employee.name}</h2>
          <div style={{ fontSize: 13, color: 'var(--muted)' }}>
            Employee ID #{employee.id} ·{' '}
            {employee.isChristian ? 'Christian' : 'Non-Christian'}
          </div>
        </div>
      </div>
      <div className="balances">
        <div className="balance-tile">
          <div className="label">Annual balance</div>
          <div className="value">
            {employee.annualBalance}
            <span className="max"> / 21</span>
          </div>
        </div>
        <div className="balance-tile">
          <div className="label">Sick balance</div>
          <div className="value">
            {employee.sickBalance}
            <span className="max"> / 30</span>
          </div>
        </div>
      </div>
    </div>
  );
}
