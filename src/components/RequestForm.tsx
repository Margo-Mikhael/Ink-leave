import { useState } from 'react';
import type { Employee, LeaveRequest, LeaveType } from '../types';
import { submitLeaveRequest } from '../leaveService';

interface Props {
  employee: Employee;
  onSubmit: (updated: Employee, request: LeaveRequest) => void;
}

const initialState = {
  leaveType: 'annual' as LeaveType,
  startDate: '2026-05-10',
  endDate: '2026-05-10',
  duration: 1,
  medicalExcuse: false,
};

export function RequestForm({ employee, onSubmit }: Props) {
  const [form, setForm] = useState(initialState);
  const [banner, setBanner] = useState<
    { kind: 'success' | 'error'; text: string } | null
  >(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { request, updatedEmployee } = submitLeaveRequest(employee, form);
    onSubmit(updatedEmployee, request);

    if (request.status === 'approved') {
      const note =
        request.deductedFrom === 'none'
          ? 'no deduction'
          : `${request.duration} day(s) deducted from ${request.deductedFrom} balance`;
      setBanner({
        kind: 'success',
        text: `Approved — ${note}.`,
      });
      setForm({ ...initialState });
    } else {
      setBanner({
        kind: 'error',
        text: `Rejected — ${request.rejectionReason}`,
      });
    }
  };

  const showMedical = form.leaveType === 'sick';

  return (
    <form onSubmit={handleSubmit}>
      {banner && (
        <div className={`banner ${banner.kind}`}>{banner.text}</div>
      )}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="leaveType">Leave type</label>
          <select
            id="leaveType"
            value={form.leaveType}
            onChange={(e) =>
              setForm({ ...form, leaveType: e.target.value as LeaveType })
            }
          >
            <option value="annual">Annual leave</option>
            <option value="sick">Sick leave</option>
            <option value="government">Government holiday</option>
            <option value="christian">Christian holiday</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="duration">Duration (days)</label>
          <input
            id="duration"
            type="number"
            step="0.5"
            min="0.5"
            value={form.duration}
            onChange={(e) =>
              setForm({ ...form, duration: parseFloat(e.target.value) || 0 })
            }
          />
          <div className="helper">Half-day allowed (0.5, 1, 1.5, …)</div>
        </div>

        <div className="field">
          <label htmlFor="start">Start date</label>
          <input
            id="start"
            type="date"
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
          />
        </div>

        <div className="field">
          <label htmlFor="end">End date</label>
          <input
            id="end"
            type="date"
            value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
          />
        </div>

        {showMedical && (
          <div className="field full">
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={form.medicalExcuse}
                onChange={(e) =>
                  setForm({ ...form, medicalExcuse: e.target.checked })
                }
              />
              Medical excuse provided
            </label>
            <div className="helper">
              {form.medicalExcuse
                ? 'Will deduct from sick balance.'
                : 'No medical excuse — will deduct from annual balance.'}
            </div>
          </div>
        )}

        {form.leaveType === 'christian' && !employee.isChristian && (
          <div className="field full">
            <div className="banner error" style={{ marginBottom: 0 }}>
              This employee is not Christian. The request will be rejected.
            </div>
          </div>
        )}

        {(form.leaveType === 'government' || form.leaveType === 'christian') && (
          <div className="field full">
            <div className="helper">
              Holidays do not deduct from any balance.
            </div>
          </div>
        )}
      </div>

      <div className="actions">
        <button
          type="button"
          className="button secondary"
          onClick={() => {
            setForm({ ...initialState });
            setBanner(null);
          }}
        >
          Reset
        </button>
        <button type="submit" className="button">
          Submit request
        </button>
      </div>
    </form>
  );
}
