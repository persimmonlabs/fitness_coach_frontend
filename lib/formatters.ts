import { format } from 'date-fns'

// Unit conversion constants
const KG_TO_LBS = 2.20462
const CM_TO_INCHES = 0.393701
const INCHES_TO_CM = 2.54

// Weight conversions
export function kgToLbs(kg: number): number {
  return kg * KG_TO_LBS
}

export function lbsToKg(lbs: number): number {
  return lbs / KG_TO_LBS
}

export function formatWeight(value: number, unit: string, targetUnit: string): number {
  if (unit === targetUnit) return value
  if (unit === 'kg' && targetUnit === 'lbs') return kgToLbs(value)
  if (unit === 'lbs' && targetUnit === 'kg') return lbsToKg(value)
  return value
}

export function displayWeight(value: number, fromUnit: string, userPreference: 'metric' | 'imperial'): string {
  const targetUnit = userPreference === 'metric' ? 'kg' : 'lbs'
  const converted = formatWeight(value, fromUnit, targetUnit)
  return `${converted.toFixed(1)} ${targetUnit}`
}

// Height conversions
export function cmToFeetInches(cm: number): { feet: number; inches: number } {
  const totalInches = cm * CM_TO_INCHES
  const feet = Math.floor(totalInches / 12)
  const inches = Math.round(totalInches % 12)
  return { feet, inches }
}

export function feetInchesToCm(feet: number, inches: number): number {
  const totalInches = feet * 12 + inches
  return totalInches * INCHES_TO_CM
}

export function displayHeight(cm: number, userPreference: 'metric' | 'imperial'): string {
  if (userPreference === 'metric') {
    return `${cm.toFixed(0)} cm`
  }
  const { feet, inches } = cmToFeetInches(cm)
  return `${feet}'${inches}"`
}

// Number formatting
export function formatNumber(value: number, decimals: number = 1): string {
  return value.toFixed(decimals)
}

export function formatCalories(calories: number): string {
  return Math.round(calories).toLocaleString()
}

export function formatMacro(grams: number): string {
  return `${Math.round(grams)}g`
}

// Date formatting
export function formatDate(date: string | Date): string {
  return format(new Date(date), 'MMM dd, yyyy')
}

export function formatTime(date: string | Date): string {
  return format(new Date(date), 'h:mm a')
}

export function formatDateTime(date: string | Date): string {
  return format(new Date(date), 'MMM dd, yyyy h:mm a')
}

export function formatDateShort(date: string | Date): string {
  return format(new Date(date), 'MMM dd')
}
