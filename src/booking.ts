/* ────────────────────────────────────────────────────────────
   Booking helpers — all dates/times are handled in Nepal time
   (UTC+05:45, no daylight saving), whatever the visitor's device says.
   ──────────────────────────────────────────────────────────── */

export type HoursRow = { dayIndexes: number[]; open: string; close: string };

const NEPAL_OFFSET_MIN = 5 * 60 + 45;
const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Current moment shifted so its getUTC*() values read as Nepal wall-clock time. */
const nepalClock = (now: Date) =>
  new Date(now.getTime() + NEPAL_OFFSET_MIN * 60_000);

/** Today's date in Nepal, as YYYY-MM-DD (for <input type="date" min>). */
export function nepalToday(now: Date = new Date()): string {
  const n = nepalClock(now);
  return `${n.getUTCFullYear()}-${pad(n.getUTCMonth() + 1)}-${pad(n.getUTCDate())}`;
}

/** Minutes since midnight right now in Nepal. */
export function nepalMinutesNow(now: Date = new Date()): number {
  const n = nepalClock(now);
  return n.getUTCHours() * 60 + n.getUTCMinutes();
}

export const toMinutes = (hhmm: string): number => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

const fromMinutes = (min: number): string =>
  `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;

/** "14:30" → "2:30 PM" */
export function fmtTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  return `${h % 12 === 0 ? 12 : h % 12}:${pad(m)} ${h >= 12 ? "PM" : "AM"}`;
}

/** "2026-12-26" → "Saturday 26 December 2026" */
export function fmtDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Day of week (0 = Sunday) for a YYYY-MM-DD string, independent of the device time zone. */
export function weekdayOf(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/** Opening hours that apply on this date, or null if the studio is closed that day. */
export function hoursFor(
  date: string,
  rows: ReadonlyArray<HoursRow>,
): HoursRow | null {
  const day = weekdayOf(date);
  return rows.find((r) => r.dayIndexes.includes(day)) ?? null;
}

/** Latest start time (HH:MM) on a given day, leaving `bufferMin` before closing. */
export const lastSlot = (row: HoursRow, bufferMin: number): string =>
  fromMinutes(Math.max(toMinutes(row.open), toMinutes(row.close) - bufferMin));

/** Friendly hint shown under the time field once a date is chosen. */
export function hoursHint(
  date: string,
  rows: ReadonlyArray<HoursRow>,
  bufferMin: number,
): string {
  if (!date) return "";
  const row = hoursFor(date, rows);
  if (!row) return `We're closed on ${WEEKDAYS[weekdayOf(date)]}s.`;
  return `Appointments ${fmtTime(row.open)} – ${fmtTime(lastSlot(row, bufferMin))}`;
}

export type SlotError = { field: "date" | "time"; message: string };

/**
 * Checks a requested date (and optionally time) against today's date and the opening hours.
 * Returns the first problem found, or null if the slot is fine.
 */
export function slotError(
  date: string,
  time: string,
  rows: ReadonlyArray<HoursRow>,
  opts: { lastSlotBufferMin?: number; now?: Date } = {},
): SlotError | null {
  const buffer = opts.lastSlotBufferMin ?? 0;
  const now = opts.now ?? new Date();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date))
    return { field: "date", message: "Please pick a valid date." };
  if (date < nepalToday(now))
    return { field: "date", message: "That date has already passed." };

  const row = hoursFor(date, rows);
  if (!row) {
    return {
      field: "date",
      message: `We're closed on ${WEEKDAYS[weekdayOf(date)]}s — please pick another day.`,
    };
  }

  if (!time) return null;
  if (!/^\d{2}:\d{2}$/.test(time))
    return { field: "time", message: "Please pick a valid time." };

  const t = toMinutes(time);
  const first = toMinutes(row.open);
  const last = toMinutes(lastSlot(row, buffer));
  if (t < first || t > last) {
    return {
      field: "time",
      message: `On ${WEEKDAYS[weekdayOf(date)]}s we take appointments between ${fmtTime(row.open)} and ${fmtTime(lastSlot(row, buffer))}.`,
    };
  }
  if (date === nepalToday(now) && t <= nepalMinutesNow(now)) {
    return { field: "time", message: "That time has already passed today." };
  }
  return null;
}
