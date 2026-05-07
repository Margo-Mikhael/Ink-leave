import type { Employee, Holiday } from '../types';

interface Props {
  holidays: Holiday[];
  employee: Employee;
}

export function HolidaysList({ holidays, employee }: Props) {
  const sorted = [...holidays].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div>
      <div className="helper" style={{ marginBottom: 12 }}>
        Government holidays apply to all employees. Christian-only holidays are
        available only when <strong>isChristian</strong> is true.
      </div>
      {sorted.map((h) => {
        const eligible = h.type === 'government' || employee.isChristian;
        return (
          <div className="holiday-row" key={h.id}>
            <div>
              <div className="holiday-name">{h.name}</div>
              <div className="holiday-date">{h.date}</div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span className={`badge ${h.type}`}>
                {h.type === 'government' ? 'Government' : 'Christian'}
              </span>
              <span
                className={`badge ${eligible ? 'approved' : 'rejected'}`}
                title={eligible ? 'Eligible' : 'Not eligible'}
              >
                {eligible ? 'Eligible' : 'Not eligible'}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
