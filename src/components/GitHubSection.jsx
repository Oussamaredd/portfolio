import { useEffect, useState } from "react";
import { fetchGitHubContributions } from "../lib/githubContributions";
import ContributionCharts from "./ContributionCharts";
import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";
import "./activity.css";

const contributionGuide =
  "https://docs.github.com/en/account-and-profile/concepts/contributions-visible-on-your-profile";

export default function GitHubSection({ config, labels, locale, title }) {
  const [period, setPeriod] = useState("");
  const [view, setView] = useState("months");
  const [calendars, setCalendars] = useState(() => new Map());
  const [attempt, setAttempt] = useState(0);
  const [failedKey, setFailedKey] = useState(null);
  const rollingKey = [config.username, locale, ""].join("/");
  const key = rollingKey + period;
  const data = calendars.get(key);
  const recent = calendars.get(rollingKey);
  const pastYears = recent?.contributionYears?.filter((year) => year !== recent.selectedYear) ?? [];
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
      <div className="activity-board">
        <div className="activity-controls">
          <label className="activity-period">
            <span>{labels.period}</span>
            <select
              value={period}
              onChange={(event) => {
                setFailedKey(null);
                setPeriod(event.target.value);
              }}
            >
              <option value="">{labels.rolling}</option>
              {pastYears.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </label>
        </div>
        {data ? (
          <ContributionCharts
            key={key}
            data={data}
            locale={locale}
            labels={labels}
            view={view}
            onViewChange={setView}
          />
        ) : (
          <div className="activity-state" role="status">
            <p>{failed ? labels.error : labels.loading}</p>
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
      </div>
      <a
        className="activity-guide text-link"
        href={contributionGuide}
        target="_blank"
        rel="noreferrer"
      >
        {labels.source}
        <Icon name="external" className="icon" />
      </a>
    </section>
  );
}
