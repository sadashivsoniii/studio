
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Calculates initials from a name string.
 * @param name The full name.
 * @returns A string of initials, e.g., "JS" for "John Smith".
 */
export function getInitials(name?: string): string {
  if (!name) return 'NA';
  const names = name.trim().split(' ');
  if (names.length === 1 && names[0]) return names[0][0].toUpperCase();
  if (names.length > 1) {
    const first = names[0][0];
    const last = names[names.length - 1][0];
    if (first && last) {
      return `${first}${last}`.toUpperCase();
    }
  }
  return 'NA'; // Fallback
}

    
