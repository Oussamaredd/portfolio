import { useEffect, useState } from "react";
import { fetchGitHubContributions } from "../lib/githubContributions";
import ContributionCalendar from "./ContributionCalendar";
import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";
import "./activity.css";

const contributionGuide =
  "https://docs.github.com/en/account-and-profile/concepts/contributions-visible-on-your-profile";

export default function GitHubSection({ config, labels, locale, title }) {
  const [period, setPeriod] = useState("");
  const [calendars, setCalendars] = useState(() => new Map());
  const [attempt, setAttempt] = useState(0);
  const [failedKey, setFailedKey] = useState(null);
  const rollingKey = [config.username, locale, ""].join("/");
  const key = rollingKey + period;
  const data = calendars.get(key);
  const recent = calendars.get(rollingKey);
  const years = recent?.contributionYears ?? [];
  const failed = failedKey === key;

  useEffect(() => {
    if (data) return;
    const controller = new AbortController();
    fetchGitHubContributions({
      username: config.username,
      year: period,
      locale,
      signal: controller.signal,
    })
      .then((calendar) => {
        if (controller.signal.aborted) return;
        if (!Array.isArray(calendar?.weeks)) throw new Error("Missing contribution calendar");
        setCalendars((previous) => new Map(previous).set(key, calendar));
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailedKey(key);
      });
    return () => controller.abort();
  }, [config.username, data, key, locale, period, attempt]);

  return (
    <section data-section="github" aria-labelledby="github" className="activity-section">
      <SectionHeading id="github" title={title}>
        <a
          className="activity-profile text-link"
          href={config.profileUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="github" className="icon" />
          {labels.profile}
          <Icon name="external" className="icon" />
        </a>
      </SectionHeading>
      <div className="activity-toolbar">
        <h3 id="contribution-summary" className="calendar-summary" aria-live="polite">
          {data?.summary ?? (failed ? labels.error : labels.loading)}
        </h3>
        {years.length > 0 && (
          <label className="activity-period">
            <span className="sr-only">{labels.period}</span>
            <select
              value={period}
              onChange={(event) => {
                setFailedKey(null);
                setPeriod(event.target.value);
              }}
            >
              <option value="">{labels.rolling}</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      {data ? (
        <ContributionCalendar
          key={key}
          data={data}
          locale={locale}
          labels={labels}
          guide={contributionGuide}
        />
      ) : (
        <div className="activity-state" aria-busy={!failed}>
          {failed && (
            <button
              type="button"
              className="button button-secondary"
              onClick={() => {
                setFailedKey(null);
                setAttempt((value) => value + 1);
              }}
            >
              {labels.retry}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
