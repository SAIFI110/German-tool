import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a number to German currency format: 1.234,56 €
 */
export function formatEuro(amount: number, fractionDigits = 2): string {
  if (isNaN(amount)) return "0,00 €";
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: fractionDigits,
  }).format(amount);
}

/**
 * Formats a number to German percentage format: 18,60 %
 */
export function formatPercent(rate: number, fractionDigits = 2): string {
  if (isNaN(rate)) return "0,00 %";
  return new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(rate) + " %";
}

/**
 * Formats a number to standard German number format: 1.234
 */
export function formatGermanNumber(num: number, fractionDigits = 0): string {
  if (isNaN(num)) return "0";
  return new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(num);
}
