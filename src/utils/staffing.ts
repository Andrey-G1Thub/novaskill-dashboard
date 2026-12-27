import { staffingAssumptions } from '../data/dashboardData'

// Результат расчёта загрузки смены
export interface ShiftCalculation {
  managers: number
  availableHours: number
  requiredHours: number
  workloadPercent: number
  deficitHours: number
  reserveHours: number
  status: 'deficit' | 'balanced' | 'reserve'
}

// Расчёт загрузки смены
export function calculateShift(managers: number): ShiftCalculation {
  const { requiredUsefulHoursPerDay, usefulHoursPerManagerPerShift } =
    staffingAssumptions

  const availableHours = managers * usefulHoursPerManagerPerShift

  const workloadPercent =
    availableHours > 0 ? (requiredUsefulHoursPerDay / availableHours) * 100 : 0

  const deficitHours = Math.max(requiredUsefulHoursPerDay - availableHours, 0)

  const reserveHours = Math.max(availableHours - requiredUsefulHoursPerDay, 0)

  let status: ShiftCalculation['status']

  if (availableHours < requiredUsefulHoursPerDay) {
    status = 'deficit'
  } else if (availableHours === requiredUsefulHoursPerDay) {
    status = 'balanced'
  } else {
    status = 'reserve'
  }

  return {
    managers,
    availableHours,
    requiredHours: requiredUsefulHoursPerDay,
    workloadPercent,
    deficitHours,
    reserveHours,
    status,
  }
}

// Результат расчёта штатной численности
export interface StaffingCalculation {
  schedule: '6/1' | '5/2'
  workingDaysPerWeek: number
  weeklyHoursPerEmployee: number
  baseStaff: number
  staffWithReserve: number
}

// Расчёт штатной численности
export function calculateStaffing(
  schedule: '6/1' | '5/2',
): StaffingCalculation {
  const {
    requiredUsefulHoursPerDay,
    usefulHoursPerManagerPerShift,
    workingDaysPerWeek,
    reservePercent,
  } = staffingAssumptions

  const workingDays = schedule === '6/1' ? 6 : 5

  const weeklyRequiredHours = requiredUsefulHoursPerDay * workingDaysPerWeek

  const weeklyHoursPerEmployee = usefulHoursPerManagerPerShift * workingDays

  const baseStaff = Math.ceil(weeklyRequiredHours / weeklyHoursPerEmployee)

  const staffWithReserve = Math.ceil(baseStaff * (1 + reservePercent / 100))

  return {
    schedule,
    workingDaysPerWeek: workingDays,
    weeklyHoursPerEmployee,
    baseStaff,
    staffWithReserve,
  }
}
