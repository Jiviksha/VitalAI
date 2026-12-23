/**
 * Utility helpers for formatting percentages, risk badges, and durations consistently.
 */

export function formatPercent(val: number | undefined | null): number {
  if (val == null || isNaN(val)) return 0;
  // Handle 0-1 scale decimal values (e.g. 0.6 -> 60, 0.18 -> 18)
  if (val > 0 && val <= 1) {
    return Math.round(val * 100);
  }
  return Math.min(100, Math.max(0, Math.round(val)));
}

export function formatDuration(number: number, unit: 'Days' | 'Hours' | 'Weeks'): string {
  const cleanNum = Math.max(1, number || 1);
  const cleanUnit = unit || 'Days';
  // Adjust singular vs plural if needed
  if (cleanNum === 1) {
    if (cleanUnit === 'Days') return '1 Day';
    if (cleanUnit === 'Hours') return '1 Hour';
    if (cleanUnit === 'Weeks') return '1 Week';
  }
  return `${cleanNum} ${cleanUnit}`;
}

export type NormalizedRiskLevel = 'LOW' | 'MODERATE' | 'HIGH';

export function normalizeRiskLevel(level: string | undefined | null): NormalizedRiskLevel {
  if (!level) return 'LOW';
  const upper = level.toUpperCase();
  if (upper.includes('HIGH') || upper.includes('SEVERE')) return 'HIGH';
  if (upper.includes('MOD') || upper.includes('MEDIUM')) return 'MODERATE';
  return 'LOW';
}
