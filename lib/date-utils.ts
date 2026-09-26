import { WarrantyStatus } from './types';

/**
 * Adds months to a given date string (YYYY-MM-DD), handling leap years and month-end clamping.
 * Returns the calculated expiration date (usually purchase date + months - 1 day, or exact date).
 * E.g., Purchase Jan 12 2026 with 12 months -> Jan 11 2027.
 */
export function calculateWarrantyExpiry(
  purchaseDateStr: string,
  durationMonths: number,
  subtractOneDay = true
): string {
  if (!purchaseDateStr) return '';
  const [year, month, day] = purchaseDateStr.split('-').map(Number);
  if (!year || !month || !day) return '';

  const targetDate = new Date(Date.UTC(year, month - 1, day));
  
  // Add months
  const originalDay = targetDate.getUTCDate();
  targetDate.setUTCMonth(targetDate.getUTCMonth() + durationMonths);
  
  // Handle edge of month (e.g. Aug 31 + 1 month = Oct 1 instead of Sep 30)
  if (targetDate.getUTCDate() !== originalDay) {
    targetDate.setUTCDate(0); // set to last day of previous month
  }

  // Typically warranty expires on the day before the anniversary date
  if (subtractOneDay) {
    targetDate.setUTCDate(targetDate.getUTCDate() - 1);
  }

  return targetDate.toISOString().split('T')[0];
}

/**
 * Calculates remaining days from now until expiry date.
 */
export function calculateDaysRemaining(expiryDateStr: string): number {
  if (!expiryDateStr) return 0;
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  
  const [year, month, day] = expiryDateStr.split('-').map(Number);
  if (!year || !month || !day) return 0;
  
  const expiryUtc = Date.UTC(year, month - 1, day);
  const diffMs = expiryUtc - todayUtc;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

/**
 * Calculates warranty status based on days remaining.
 * > 30 days: Active
 * 0 to 30 days: Expiring Soon
 * < 0 days: Expired
 */
export function getWarrantyStatus(expiryDateStr: string): WarrantyStatus {
  const days = calculateDaysRemaining(expiryDateStr);
  if (days < 0) return 'Expired';
  if (days <= 30) return 'Expiring Soon';
  return 'Active';
}

/**
 * Returns formatted text like: "127 days remaining", "Expiring today", "Expired 14 days ago"
 */
export function getDaysRemainingText(expiryDateStr: string): string {
  const days = calculateDaysRemaining(expiryDateStr);
  if (days < 0) {
    const abs = Math.abs(days);
    return `Expired ${abs} day${abs === 1 ? '' : 's'} ago`;
  }
  if (days === 0) return 'Expires today';
  if (days === 1) return '1 day remaining';
  return `${days} days remaining`;
}

/**
 * Calculates percentage of warranty used (0% to 100%).
 */
export function calculateWarrantyProgress(
  startDateStr: string,
  expiryDateStr: string
): number {
  if (!startDateStr || !expiryDateStr) return 0;
  const [sy, sm, sd] = startDateStr.split('-').map(Number);
  const [ey, em, ed] = expiryDateStr.split('-').map(Number);
  const now = new Date();

  const startMs = Date.UTC(sy, sm - 1, sd);
  const expiryMs = Date.UTC(ey, em - 1, ed);
  const nowMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());

  const totalDuration = expiryMs - startMs;
  if (totalDuration <= 0) return 100;

  const elapsed = nowMs - startMs;
  const progress = Math.min(100, Math.max(0, Math.round((elapsed / totalDuration) * 100)));
  return progress;
}

/**
 * Formats a YYYY-MM-DD string into "12 January 2026"
 */
export function formatDateLong(dateStr: string): string {
  if (!dateStr) return '—';
  try {
    const [year, month, day] = dateStr.split('-').map(Number);
    if (!year || !month || !day) return dateStr;
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
  } catch {
    return dateStr;
  }
}

/**
 * Formats a YYYY-MM-DD string into "12 Jan 2026"
 */
export function formatDateShort(dateStr: string): string {
  if (!dateStr) return '—';
  try {
    const [year, month, day] = dateStr.split('-').map(Number);
    if (!year || !month || !day) return dateStr;
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
  } catch {
    return dateStr;
  }
}

/**
 * Formats currency amount
 */
export function formatCurrency(amount: number, currency = 'USD'): string {
  if (typeof amount !== 'number' || isNaN(amount)) return '—';
  try {
    const symbolMap: Record<string, string> = {
      INR: '₹',
      USD: '$',
      EUR: '€',
      GBP: '£',
      CAD: 'CA$',
      AUD: 'A$',
      JPY: '¥',
    };
    const symbol = symbolMap[currency] || `${currency} `;
    return `${symbol}${amount.toLocaleString('en-US')}`;
  } catch {
    return `${currency} ${amount}`;
  }
}
