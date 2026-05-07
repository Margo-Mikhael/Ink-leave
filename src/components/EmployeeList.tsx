import type { Employee } from '../types';

interface Props {
  employees: Employee[];
  selectedId: number;
  onSelect: (id: number) => void;
}

const initials = (name: string) =>
  name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

export function EmployeeList({ employees, selectedId, onSelect }: Props) {
  return (
    <div className="card">
      <h2>Employees</h2>
      <div className="employee-list">
        {employees.map((e) => (
          <button
            key={e.id}
            className={`employee-item ${e.id === selectedId ? 'active' : ''}`}
            onClick={() => onSelect(e.id)}
          >
            <div className="avatar">{initials(e.name)}</div>
            <div className="employee-meta">
              <div className="employee-name">{e.name}</div>
              <div className="employee-sub">
                {e.isChristian ? 'Christian' : 'Non-Christian'} · A{' '}
                {e.annualBalance} / S {e.sickBalance}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
