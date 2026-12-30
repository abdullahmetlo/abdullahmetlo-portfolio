import { NextResponse } from "next/server";

// GitHub contribution calendar for abdullahmetlo, refreshed hourly.
// Preferred source when configured: GitHub GraphQL API with a server-only
// GITHUB_TOKEN (Vercel env var, never exposed to the client). A token with
// read:user scope plus "private contributions" enabled on the GitHub profile
// also counts private-repository activity.
// Without a token this falls back to GitHub's public contributions page,
// which needs no credentials and shows public activity only.
export const revalidate = 3600;

const USERNAME = "abdullahmetlo";

type Day = { date: string; count: number; level: number };

const LEVEL_MAP: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchViaGraphQL(token: string): Promise<{ total: number; days: Day[] }> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "abdullahmetlo-portfolio",
    },
    body: JSON.stringify({
      query: `query ($login: String!) {
        user(login: $login) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays { date contributionCount contributionLevel }
              }
            }
          }
        }
      }`,
      variables: { login: USERNAME },
    }),
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`GitHub GraphQL ${res.status}`);
  const json = await res.json();
  const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar?.weeks) throw new Error("GitHub GraphQL: no calendar");
  const days: Day[] = calendar.weeks.flatMap(
    (week: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }) =>
      week.contributionDays.map((d) => ({
        date: d.date,
        count: d.contributionCount,
        level: LEVEL_MAP[d.contributionLevel] ?? 0,
      }))
  );
  return { total: calendar.totalContributions, days };
}

async function fetchViaPublicPage(): Promise<{ total: number; days: Day[] }> {
  const res = await fetch(`https://github.com/users/${USERNAME}/contributions`, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (compatible; abdullahmetlo-portfolio/1.0; +https://www.abdullahmetlo.com)",
      Accept: "text/html",
    },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`GitHub contributions page ${res.status}`);
  const html = await res.text();

  // Per-day counts live in <tool-tip for="contribution-day-component-...">.
  const counts = new Map<string, number>();
  for (const match of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g)) {
    const text = match[2].trim();
    const count = /^No contributions/i.test(text)
      ? 0
      : parseInt(text.replace(/,/g, ""), 10) || 0;
    counts.set(match[1], count);
  }

  const days: Day[] = [];
  for (const match of html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g)) {
    const tag = match[0];
    const level = parseInt(tag.match(/\bdata-level="(\d)"/)?.[1] ?? "0", 10);
    const id = tag.match(/\bid="([^"]+)"/)?.[1];
    days.push({ date: match[1], count: (id && counts.get(id)) || 0, level });
  }
  if (days.length < 300) throw new Error("GitHub contributions page: too few days parsed");

  days.sort((a, b) => a.date.localeCompare(b.date));
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
  const total = totalMatch
    ? parseInt(totalMatch[1].replace(/,/g, ""), 10)
    : days.reduce((sum, d) => sum + d.count, 0);
  return { total, days };
}

export async function GET() {
  try {
    const token = process.env.GITHUB_TOKEN;
    let result: { total: number; days: Day[] };
    if (token) {
      try {
        result = await fetchViaGraphQL(token);
      } catch {
        result = await fetchViaPublicPage();
      }
    } else {
      result = await fetchViaPublicPage();
    }
    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "contributions unavailable" },
      { status: 502, headers: { "Cache-Control": "public, s-maxage=300" } }
    );
  }
}
