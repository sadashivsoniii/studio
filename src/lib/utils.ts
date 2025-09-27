
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Category } from '@/types';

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

const categoryColors: Record<Category, string> = {
  Gardening: '#4ade80', // green-400
  Tutoring: '#facc15', // yellow-400
  Education: '#a78bfa', // violet-400
  Lending: '#60a5fa', // blue-400
  Repairs: '#f87171', // red-400
  Errands: '#fb923c', // orange-400
  'Pet Care': '#c084fc', // purple-400
  'Tech Help': '#38bdf8', // lightBlue-400
  Moving: '#a78bfa', // violet-400
  Advice: '#22d3ee', // cyan-400
  Volunteering: '#fb7185', // rose-400
  Other: '#9ca3af', // gray-400
};

export function getCategoryColor(category?: Category): string {
  if (!category || !categoryColors[category]) {
    return categoryColors['Other']; // Default color
  }
  return categoryColors[category];
}
