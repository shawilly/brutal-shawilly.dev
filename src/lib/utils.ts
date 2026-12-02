import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Splits "a **b** c" into segments, marking text inside ** as bold.
export function splitBold(text: string) {
  return text.split('**').map((part, i) => ({ text: part, bold: i % 2 === 1 }))
}
