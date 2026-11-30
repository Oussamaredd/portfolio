export async function fetchGitHubContributions({ locale = "en", signal, username, year }) {
  const query = new URLSearchParams({ username, lang: locale, range: year ? "year" : "rolling" });

  if (year) {
    query.set("year", String(year));
  }

  const response = await fetch(`/api/github-contributions?${query.toString()}`, {
    method: "GET",
    signal,
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.error ?? "GitHub contribution data could not be loaded.");
  }

  return payload;
}
