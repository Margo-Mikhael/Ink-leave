import type {
  DeductionSource,
  Employee,
  LeaveRequest,
  LeaveType,
} from './types';

export interface LeaveDraft {
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  duration: number;
  medicalExcuse: boolean;
}

export interface SubmitOutcome {
  request: LeaveRequest;
  updatedEmployee: Employee;
}

let nextRequestId = 1;

const isHalfDayMultiple = (duration: number): boolean =>
  duration > 0 && Math.round(duration * 2) === duration * 2;

export function submitLeaveRequest(
  employee: Employee,
  draft: LeaveDraft,
): SubmitOutcome {
  const base = {
    id: nextRequestId++,
    employeeId: employee.id,
    leaveType: draft.leaveType,
    startDate: draft.startDate,
    endDate: draft.endDate,
    duration: draft.duration,
    medicalExcuse: draft.medicalExcuse,
    createdAt: new Date().toISOString(),
  };

  const reject = (reason: string): SubmitOutcome => ({
    request: {
      ...base,
      deductedFrom: 'none',
      status: 'rejected',
      rejectionReason: reason,
    },
    updatedEmployee: employee,
  });

  if (!draft.startDate || !draft.endDate) {
    return reject('Start and end dates are required');
  }
  if (draft.startDate > draft.endDate) {
    return reject('Start date must be on or before end date');
  }
  if (!isHalfDayMultiple(draft.duration)) {
    return reject('Duration must be a positive multiple of 0.5');
  }

  if (draft.leaveType === 'government') {
    return {
      request: { ...base, deductedFrom: 'none', status: 'approved' },
      updatedEmployee: employee,
    };
  }

  if (draft.leaveType === 'christian') {
    if (!employee.isChristian) {
      return reject('Christian-only holiday — employee is not Christian');
    }
    return {
      request: { ...base, deductedFrom: 'none', status: 'approved' },
      updatedEmployee: employee,
    };
  }

  const deductFrom: DeductionSource =
    draft.leaveType === 'sick' && draft.medicalExcuse ? 'sick' : 'annual';

  if (deductFrom === 'sick' && employee.sickBalance < draft.duration) {
    return reject(
      `Insufficient sick balance — ${employee.sickBalance} day(s) remaining, ${draft.duration} requested`,
    );
  }
  if (deductFrom === 'annual' && employee.annualBalance < draft.duration) {
    return reject(
      `Insufficient annual balance — ${employee.annualBalance} day(s) remaining, ${draft.duration} requested`,
    );
  }

  const updatedEmployee: Employee = {
    ...employee,
    sickBalance:
      deductFrom === 'sick'
        ? employee.sickBalance - draft.duration
        : employee.sickBalance,
    annualBalance:
      deductFrom === 'annual'
        ? employee.annualBalance - draft.duration
        : employee.annualBalance,
  };

  return {
    request: { ...base, deductedFrom: deductFrom, status: 'approved' },
    updatedEmployee,
  };
}
