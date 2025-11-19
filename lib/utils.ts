import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatRelativeDate(date: Date): string {
  const now = new Date()
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

  if (diffInHours < 1) return 'Just now'
  if (diffInHours < 24) return `${diffInHours}h ago`
  if (diffInHours < 48) return 'Yesterday'
  return date.toLocaleDateString()
}

export function getTodayDateString(): string {
  return new Date().toISOString().split('T')[0]
}

export function getRandomLoadingMessage(): string {
  const messages = [
    'Analyzing your meal...',
    'Crunching the numbers...',
    'Processing nutrition data...',
    'Calculating macros...',
  ]
  return messages[Math.floor(Math.random() * messages.length)]
}
