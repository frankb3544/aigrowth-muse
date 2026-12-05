/**
 * The monthly live build session: the first Thursday of the month,
 * 6:00 PM in Charlotte (America/New_York). Training follows on the
 * second Thursday of the month, also 6:00 PM. Pure helpers — the
 * caller passes "now" in, so no wall-clock reads happen during render.
 */

const NY_TZ = "America/New_York";

const WEEKDAYS: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function nyParts(ms: number) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: NY_TZ,
    weekday: "short",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date(ms));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    weekday: WEEKDAYS[get("weekday")] ?? 0,
    year: parseInt(get("year"), 10),
    month: parseInt(get("month"), 10),
    day: parseInt(get("day"), 10),
    hour: parseInt(get("hour"), 10) % 24,
    minute: parseInt(get("minute"), 10),
    second: parseInt(get("second"), 10),
  };
}

/** UTC timestamp for a wall-clock time in New York. */
function nyWallToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute = 0,
): number {
  const target = Date.UTC(year, month - 1, day, hour, minute, 0);
  let guess = target;
  for (let i = 0; i < 3; i++) {
    const p = nyParts(guess);
    const shown = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const diff = target - shown;
    if (diff === 0) break;
    guess += diff;
  }
  return guess;
}

/** Day of the month (1–7) on which the first Thursday falls. */
function firstThursdayDay(year: number, month: number): number {
  // Read the weekday of the 1st at midday New York time (midday keeps
  // the date safely inside the intended day), then step to Thursday.
  const weekday = nyParts(nyWallToUtc(year, month, 1, 12, 0)).weekday;
  return 1 + ((4 - weekday + 7) % 7);
}

/**
 * Timestamp of the next 6:00 PM New York session that falls on the
 * nth Thursday of the month (n = 1 for the build session, 2 for
 * Training). This month's session counts while it is still ahead;
 * once it has passed, the countdown rolls to next month's.
 */
function nthThursdaySessionTimestamp(nowMs: number, nth: number): number {
  const p = nyParts(nowMs);
  let year = p.year;
  let month = p.month;
  for (let i = 0; i < 3; i++) {
    const day = firstThursdayDay(year, month) + (nth - 1) * 7;
    const ts = nyWallToUtc(year, month, day, 18, 0);
    if (ts > nowMs) return ts;
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
  }
  // Unreachable in practice — a monthly session is always within reach.
  return nyWallToUtc(year, month, firstThursdayDay(year, month), 18, 0);
}

/**
 * Timestamp of the next live build session start: 6:00 PM New York
 * time on the first Thursday of the month.
 */
export function nextSessionTimestamp(nowMs: number): number {
  return nthThursdaySessionTimestamp(nowMs, 1);
}

/**
 * Timestamp of the next Training session start: 6:00 PM New York time
 * on the second Thursday of the month.
 */
export function nextTrainingTimestamp(nowMs: number): number {
  return nthThursdaySessionTimestamp(nowMs, 2);
}

/** "Thursday, January 7" — the session date, in New York time. */
export function formatSessionDate(ts: number): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: NY_TZ,
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date(ts));
}
