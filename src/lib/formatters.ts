import { format, formatDistanceToNow, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';

/**
 * Format a date string to Indonesian locale format.
 * e.g., "25 Februari 2026"
 */
export function formatDate(dateStr: string, pattern: string = 'd MMMM yyyy'): string {
    return format(parseISO(dateStr), pattern, { locale: id });
}

/**
 * Format a date string to time.
 * e.g., "08:30"
 */
export function formatTime(dateStr: string): string {
    return format(parseISO(dateStr), 'HH:mm');
}

/**
 * Format relative time distance.
 * e.g., "2 jam yang lalu"
 */
export function formatRelativeTime(dateStr: string): string {
    return formatDistanceToNow(parseISO(dateStr), {
        addSuffix: true,
        locale: id,
    });
}

/**
 * Format a number as Indonesian Rupiah currency.
 * e.g., "Rp 1.500.000"
 */
export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(amount);
}

/**
 * Format a number with Indonesian number separators.
 * e.g., 1500 → "1.500"
 */
export function formatNumber(num: number): string {
    return new Intl.NumberFormat('id-ID').format(num);
}
