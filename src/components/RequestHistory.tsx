import type { LeaveRequest } from '../types';

interface Props {
  requests: LeaveRequest[];
}

const typeLabel: Record<LeaveRequest['leaveType'], string> = {
  annual: 'Annual',
  sick: 'Sick',
  government: 'Government',
  christian: 'Christian',
};

const sourceLabel: Record<LeaveRequest['deductedFrom'], string> = {
  annual: 'Annual',
  sick: 'Sick',
  none: 'No deduction',
};

export function RequestHistory({ requests }: Props) {
  if (requests.length === 0) {
    return (
      <div className="empty">
        No requests yet. Submit one above to see it here.
      </div>
    );
  }

  const sorted = [...requests].sort((a, b) => b.id - a.id);

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Type</th>
          <th>Dates</th>
          <th>Days</th>
          <th>Medical</th>
          <th>Deducted from</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {sorted.map((r) => (
          <tr key={r.id}>
            <td>
              <span className={`badge ${r.leaveType}`}>
                {typeLabel[r.leaveType]}
              </span>
            </td>
            <td>
              {r.startDate}
              {r.startDate !== r.endDate && <> → {r.endDate}</>}
            </td>
            <td>{r.duration}</td>
            <td>
              {r.leaveType === 'sick' ? (r.medicalExcuse ? 'Yes' : 'No') : '—'}
            </td>
            <td>
              <span className={`badge ${r.deductedFrom}`}>
                {sourceLabel[r.deductedFrom]}
              </span>
            </td>
            <td>
              <span className={`badge ${r.status}`}>{r.status}</span>
              {r.status === 'rejected' && r.rejectionReason && (
                <div
                  style={{
                    fontSize: 12,
                    color: 'var(--muted)',
                    marginTop: 4,
                  }}
                >
                  {r.rejectionReason}
                </div>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
