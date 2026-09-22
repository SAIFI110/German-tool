import { Kuendigungsart } from "../types/kuendigung";

/**
 * Calculates the earliest legally valid termination date according to § 622 BGB.
 *
 * @param zugangsdatumStr Date of receipt/handover in 'YYYY-MM-DD'
 * @param art Type of termination
 * @returns Date in 'YYYY-MM-DD'
 */
export function calculateEarliestExitDate(
  zugangsdatumStr: string,
  art: Kuendigungsart
): string {
  if (!zugangsdatumStr) return "";

  const zugang = new Date(zugangsdatumStr);
  if (isNaN(zugang.getTime())) return "";

  if (art === "fristlos") {
    // Fristlos takes effect immediately on receipt date
    return zugangsdatumStr;
  }

  if (art === "probezeit") {
    // § 622 Abs. 3 BGB: 2 Wochen zu jedem beliebigen Tag
    const exitDate = new Date(zugang);
    exitDate.setDate(exitDate.getDate() + 14);
    return toISODateString(exitDate);
  }

  if (art === "ordentlich") {
    // § 622 Abs. 1 BGB: 4 Wochen (28 Tage) zum 15. oder zum Monatsende
    const minExitDate = new Date(zugang);
    minExitDate.setDate(minExitDate.getDate() + 28);

    const year = minExitDate.getFullYear();
    const month = minExitDate.getMonth(); // 0-indexed
    const day = minExitDate.getDate();

    // 15th of the current month
    const fifteenthThisMonth = new Date(year, month, 15);
    // End of the current month (day 0 of next month)
    const endOfThisMonth = new Date(year, month + 1, 0);

    if (minExitDate <= fifteenthThisMonth) {
      return toISODateString(fifteenthThisMonth);
    } else if (minExitDate <= endOfThisMonth) {
      return toISODateString(endOfThisMonth);
    } else {
      // Moves to 15th of the next month
      const fifteenthNextMonth = new Date(year, month + 1, 15);
      return toISODateString(fifteenthNextMonth);
    }
  }

  if (art === "aufhebung") {
    // Default to end of current month or end of next month
    const endOfMonth = new Date(zugang.getFullYear(), zugang.getMonth() + 1, 0);
    return toISODateString(endOfMonth);
  }

  return zugangsdatumStr;
}

/**
 * Formats YYYY-MM-DD to German readable date, e.g. "31. Oktober 2026"
 */
export function formatGermanDate(
  isoDateStr?: string,
  style: "long" | "short" = "long"
): string {
  if (!isoDateStr) return "";
  const d = new Date(isoDateStr);
  if (isNaN(d.getTime())) return isoDateStr;

  if (style === "short") {
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}.${month}.${year}`;
  }

  const months = [
    "Januar",
    "Februar",
    "März",
    "April",
    "Mai",
    "Juni",
    "Juli",
    "August",
    "September",
    "Oktober",
    "November",
    "Dezember",
  ];

  return `${d.getDate()}. ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function toISODateString(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
