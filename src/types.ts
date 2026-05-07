export type LeaveType = 'annual' | 'sick' | 'government' | 'christian';

export type DeductionSource = 'annual' | 'sick' | 'none';

export type RequestStatus = 'approved' | 'rejected';

export interface Employee {
  id: number;
  name: string;
  annualBalance: number;
  sickBalance: number;
  isChristian: boolean;
}

export interface Holiday {
  id: number;
  name: string;
  date: string;
  type: 'government' | 'christian';
}

export interface LeaveRequest {
  id: number;
  employeeId: number;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  duration: number;
  medicalExcuse: boolean;
  deductedFrom: DeductionSource;
  status: RequestStatus;
  rejectionReason?: string;
  createdAt: string;
}
