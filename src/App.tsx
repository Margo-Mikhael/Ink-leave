import { useMemo, useState } from 'react';
import { initialEmployees, holidays } from './data';
import type { Employee, LeaveRequest } from './types';
import { EmployeeList } from './components/EmployeeList';
import { EmployeeHeader } from './components/EmployeeHeader';
import { RequestForm } from './components/RequestForm';
import { RequestHistory } from './components/RequestHistory';
import { HolidaysList } from './components/HolidaysList';

type Tab = 'request' | 'history' | 'holidays';

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [selectedId, setSelectedId] = useState<number>(initialEmployees[0].id);
  const [tab, setTab] = useState<Tab>('request');

  const employee = useMemo(
    () => employees.find((e) => e.id === selectedId)!,
    [employees, selectedId],
  );

  const employeeRequests = useMemo(
    () => requests.filter((r) => r.employeeId === selectedId),
    [requests, selectedId],
  );

  const handleSubmit = (updated: Employee, request: LeaveRequest) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === updated.id ? updated : e)),
    );
    setRequests((prev) => [...prev, request]);
  };

  return (
    <div className="app">
      <div className="app-header">
        <div>
          <h1>HR Leave Management</h1>
          <div className="subtitle">
            Annual, sick, government and Christian-only leave with half-day
            support
          </div>
        </div>
      </div>

      <div className="layout">
        <EmployeeList
          employees={employees}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />

        <div>
          <EmployeeHeader employee={employee} />

          <div className="card">
            <div className="tabs">
              <button
                className={`tab ${tab === 'request' ? 'active' : ''}`}
                onClick={() => setTab('request')}
              >
                Submit request
              </button>
              <button
                className={`tab ${tab === 'history' ? 'active' : ''}`}
                onClick={() => setTab('history')}
              >
                History ({employeeRequests.length})
              </button>
              <button
                className={`tab ${tab === 'holidays' ? 'active' : ''}`}
                onClick={() => setTab('holidays')}
              >
                Holidays
              </button>
            </div>

            {tab === 'request' && (
              <RequestForm employee={employee} onSubmit={handleSubmit} />
            )}
            {tab === 'history' && (
              <RequestHistory requests={employeeRequests} />
            )}
            {tab === 'holidays' && (
              <HolidaysList holidays={holidays} employee={employee} />
            )}

            <div className="legend">
              <strong>Deduction rules</strong> — Sick + medical excuse → sick
              balance. Sick without excuse → annual balance. Annual → annual
              balance. Government / Christian holidays → no deduction. Project
              allocation changes are not tracked here (per spec, they aren't
              leave).
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
