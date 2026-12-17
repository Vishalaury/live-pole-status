import { DEFAULT_THEME, PollTheme, themeSchema } from "./validation";

const DATE_ONLY_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export type DistributionItem = {
  option: string;
  count: number;
  percentage: number;
  archived?: boolean;
};

export function safeParseJson<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function parsePollOptions(raw: string): string[] {
  const parsed = safeParseJson<unknown>(raw, []);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter((item): item is string => typeof item === "string");
}

export function parsePollTheme(raw: string): PollTheme {
  const parsed = safeParseJson<unknown>(raw, {});
  const result = themeSchema.safeParse(
    parsed && typeof parsed === "object" ? parsed : {}
  );
  return result.success ? result.data : DEFAULT_THEME;
}

export async function readJsonBody(
  request: Request
): Promise<{ ok: true; data: unknown } | { ok: false }> {
  try {
    return { ok: true, data: await request.json() };
  } catch {
    return { ok: false };
  }
}

function parseUtcDayStart(value: string): Date | null {
  const iso = DATE_ONLY_REGEX.test(value) ? `${value}T00:00:00.000Z` : value;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

function parseUtcDayEnd(value: string): Date | null {
  const iso = DATE_ONLY_REGEX.test(value) ? `${value}T23:59:59.999Z` : value;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function parseDateRange(
  from: string | null,
  to: string | null
):
  | { ok: true; filter: { gte?: Date; lte?: Date } }
  | { ok: false; error: string } {
  const filter: { gte?: Date; lte?: Date } = {};

  if (from && from.trim()) {
    const start = parseUtcDayStart(from.trim());
    if (!start) {
      return { ok: false, error: "Invalid 'From' date" };
    }
    filter.gte = start;
  }

  if (to && to.trim()) {
    const end = parseUtcDayEnd(to.trim());
    if (!end) {
      return { ok: false, error: "Invalid 'To' date" };
    }
    filter.lte = end;
  }

  if (filter.gte && filter.lte && filter.gte > filter.lte) {
    return { ok: false, error: "'From' date cannot be after 'To' date" };
  }

  return { ok: true, filter };
}

export function buildDistribution(
  configuredOptions: string[],
  grouped: { option: string; _count: { _all: number } }[],
  totalVotes: number
): DistributionItem[] {
  const countMap = new Map<string, number>();
  grouped.forEach((entry) => {
    countMap.set(entry.option, entry._count._all);
  });

  const seen = new Set<string>();
  const items: DistributionItem[] = [];

  for (const option of configuredOptions) {
    seen.add(option);
    const count = countMap.get(option) ?? 0;
    items.push({
      option,
      count,
      percentage: totalVotes ? Math.round((count / totalVotes) * 100) : 0,
    });
  }

  // Keep votes for options removed/renamed later so chart totals match totalVotes
  for (const [option, count] of Array.from(countMap.entries())) {
    if (!seen.has(option) && count > 0) {
      items.push({
        option,
        count,
        percentage: totalVotes ? Math.round((count / totalVotes) * 100) : 0,
        archived: true,
      });
    }
  }

  return items;
}

export function getLeadingSummary(distribution: DistributionItem[]) {
  const maxCount = distribution.reduce(
    (max, item) => (item.count > max ? item.count : max),
    0
  );

  if (maxCount === 0) {
    return {
      leadingOption: null,
      leadingOptions: [] as string[],
      isTie: false,
      leadingCount: 0,
    };
  }

  const leaders = distribution
    .filter((item) => item.count === maxCount)
    .map((item) => item.option);

  const isTie = leaders.length > 1;

  return {
    leadingOption: isTie ? `${leaders.join(" & ")} (Tie)` : leaders[0],
    leadingOptions: leaders,
    isTie,
    leadingCount: maxCount,
  };
}

export function getVoterCookieName(pollId: string): string {
  return `lps_voter_${pollId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

export function csvEscape(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}