import type { Employee, Holiday } from './types';

export const initialEmployees: Employee[] = [
  { id: 1, name: 'Ahmed Hassan', annualBalance: 21, sickBalance: 30, isChristian: false },
  { id: 2, name: 'Mariam Saeed', annualBalance: 21, sickBalance: 30, isChristian: true },
  { id: 3, name: 'Youssef Adel', annualBalance: 21, sickBalance: 30, isChristian: false },
  { id: 4, name: 'Mina Wagdy', annualBalance: 21, sickBalance: 30, isChristian: true },
  { id: 5, name: 'Fatma Ibrahim', annualBalance: 21, sickBalance: 30, isChristian: false },
];

export const holidays: Holiday[] = [
  { id: 1, name: "New Year's Day", date: '2026-01-01', type: 'government' },
  { id: 2, name: 'Coptic Christmas', date: '2026-01-07', type: 'christian' },
  { id: 3, name: 'Coptic Easter', date: '2026-04-12', type: 'christian' },
  { id: 4, name: 'Sinai Liberation Day', date: '2026-04-25', type: 'government' },
  { id: 5, name: 'Labor Day', date: '2026-05-01', type: 'government' },
  { id: 6, name: 'Eid al-Fitr', date: '2026-03-20', type: 'government' },
  { id: 7, name: 'Eid al-Adha', date: '2026-05-27', type: 'government' },
  { id: 8, name: 'Revolution Day', date: '2026-07-23', type: 'government' },
  { id: 9, name: 'Armed Forces Day', date: '2026-10-06', type: 'government' },
];
