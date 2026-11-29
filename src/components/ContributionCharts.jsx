import { useEffect, useMemo, useRef, useState } from "react";

const thresholds = [0, 2, 5, 9, Infinity];
const ranges = ["0", "1–2", "3–5", "6–9", "10+"];
const asDate = (iso) => new Date(iso + "T00:00:00Z");

function groupMonths(days) {
  const months = new Map();
  for (const day of days) {
    const key = day.date.slice(0, 7);
    if (!months.has(key))
      months.set(key, { key, first: day.date, last: day.date, total: 0, peak: day });
    const month = months.get(key);
    month.last = day.date;
    month.total += day.contributionCount;
    if (day.contributionCount > month.peak.contributionCount) month.peak = day;
  }
  return [...months.values()];
}

function MonthChart({ months, formats, labels, onSelect }) {
  const maximum = Math.max(1, ...months.map((month) => month.total));
  return (
    <>
      <ol
        className="month-chart"
        style={{ "--months": months.length, "--rows": Math.ceil(months.length / 2) }}
        aria-label={labels.months}
        aria-describedby="month-hint"
      >
        {months.map((month, index) => {
          const start = asDate(month.first);
          const showYear = index === 0 || month.key.endsWith("-01");
          const fullLabel =
            formats.date.formatRange(start, asDate(month.last)) +
            " · " +
            labels.total +
            " · " +
            month.total;
          return (
            <li key={month.key}>
              <button
                type="button"
                className="month-column"
                onClick={() => onSelect(month.peak.date)}
                title={fullLabel}
                style={{ "--height": (month.total / maximum) * 100 + "%" }}
              >
                <span className="bar-track">
                  <span className={"month-bar" + (month.total ? "" : " zero-bar")} />
                </span>
                <span className="bar-count">{month.total}</span>
                <span className="bar-label">
                  {formats.month.format(start)}
                  {showYear && <small className="bar-year">’{month.key.slice(2, 4)}</small>}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p id="month-hint" className="month-hint">
        {labels.monthHelp}
      </p>
    </>
  );
}

function WeekGroup({ weeks, daysByDate, selected, onSelect, onKey, formats, labels }) {
  const monthTicks = [];
  for (let i = 0; i < weeks.length; i++) {
    const days = weeks[i].contributionDays;
    const first = days.find((day) => day.date.endsWith("-01"));
    if (first && i < weeks.length - 1) monthTicks.push({ i, date: first.date });
  }
  if (weeks[0]?.contributionDays.length && (!monthTicks.length || monthTicks[0].i > 2)) {
    monthTicks.unshift({ i: 0, date: weeks[0].contributionDays[0].date });
  }

  return (
    <div className="week-group" style={{ "--weeks": weeks.length }}>
      <div className="week-months" aria-hidden="true">
        {monthTicks.map(({ i, date }) => (
          <span key={date} style={{ gridColumn: i + 1 }}>
            {formats.month.format(asDate(date))}
          </span>
        ))}
      </div>
      <div className="week-grid">
        {weeks.map((week) => (
          <div key={week.firstDay} className="week-column">
            {week.contributionDays.map((day) => {
              const index = daysByDate.get(day.date);
              const description =
                formats.date.format(asDate(day.date)) +
                " · " +
                labels.total +
                " · " +
                day.contributionCount;
              return (
                <button
                  key={day.date}
                  type="button"
                  title={description}
                  aria-label={description}
                  className="day-cell"
                  data-day={day.date}
                  data-level={thresholds.findIndex((n) => day.contributionCount <= n)}
                  style={{ gridRow: day.weekday + 1 }}
                  aria-pressed={index === selected}
                  tabIndex={index === selected ? 0 : -1}
                  onClick={() => onSelect(index)}
                  onFocus={() => onSelect(index)}
                  onKeyDown={(event) => onKey(event, index)}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function DayChart({ weeks, days, initialDate, formats, labels }) {
  const [selected, setSelected] = useState(() => {
    const index = days.findIndex((day) => day.date === initialDate);
    return index < 0 ? days.length - 1 : index;
  });
  const board = useRef(null);
  useEffect(() => {
    if (initialDate)
      board.current
        .querySelector('[data-day="' + initialDate + '"]')
        ?.focus({ preventScroll: true });
  }, [initialDate]);
  const daysByDate = useMemo(() => new Map(days.map((day, i) => [day.date, i])), [days]);
  const middle = Math.ceil(weeks.length / 2);
  const selectedDay = days[selected];
  function navigate(event, index) {
    const keys = {
      ArrowUp: index - 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 7,
      ArrowRight: index + 7,
      Home: 0,
      End: days.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = days[Math.max(0, Math.min(days.length - 1, keys[event.key]))];
    board.current.querySelector('[data-day="' + next.date + '"]').focus({ preventScroll: true });
  }
  return (
    <div className="day-chart" ref={board}>
      <div
        className="calendar-grid"
        style={{
          gridTemplateColumns:
            middle < weeks.length ? middle + "fr " + (weeks.length - middle) + "fr" : "1fr",
        }}
      >
        {[weeks.slice(0, middle), weeks.slice(middle)]
          .filter((group) => group.length)
          .map((group) => (
            <WeekGroup
              key={group[0].firstDay}
              weeks={group}
              daysByDate={daysByDate}
              selected={selected}
              onSelect={setSelected}
              onKey={navigate}
              formats={formats}
              labels={labels}
            />
          ))}
      </div>
      <div className="calendar-key">
        <div className="day-readout">
          <label>
            <span>{labels.pickDay}</span>
            <input
              type="date"
              value={selectedDay.date}
              min={days[0].date}
              max={days[days.length - 1].date}
              onChange={(event) => {
                const index = daysByDate.get(event.target.value);
                if (index !== undefined) setSelected(index);
              }}
            />
          </label>
          <p aria-live="polite">
            {labels.total} · {selectedDay.contributionCount}
          </p>
        </div>
        <div className="day-legend">
          <span>{labels.scale}</span>
          <ul>
            {ranges.map((range, index) => (
              <li key={range}>
                <i aria-hidden="true" data-level={index} />
                {range}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="day-help">{labels.dailyHelp}</p>
    </div>
  );
}

export default function ContributionCharts({ data, locale, labels, view, onViewChange }) {
  const [initialDate, setInitialDate] = useState(null);
  const formats = useMemo(
    () => ({
      month: new Intl.DateTimeFormat(locale, { timeZone: "UTC", month: "short" }),
      date: new Intl.DateTimeFormat(locale, {
        timeZone: "UTC",
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      count: new Intl.NumberFormat(locale),
    }),
    [locale],
  );
  const days = useMemo(() => data.weeks.flatMap((week) => week.contributionDays), [data.weeks]);
  const months = useMemo(() => groupMonths(days), [days]);
  if (!days.length) return <p className="activity-state">{labels.noData}</p>;
  const range = formats.date.formatRange(asDate(days[0].date), asDate(days[days.length - 1].date));
  return (
    <>
      <div className="activity-summary">
        <p className="activity-range">{range}</p>
        <dl>
          <div>
            <dt>{labels.total}</dt>
            <dd>{formats.count.format(data.totalContributions)}</dd>
          </div>
          <div>
            <dt>{labels.active}</dt>
            <dd>{formats.count.format(days.filter((day) => day.contributionCount > 0).length)}</dd>
          </div>
        </dl>
      </div>
      <div className="activity-view" role="group" aria-label={labels.view}>
        {["months", "days"].map((mode) => (
          <button
            key={mode}
            type="button"
            aria-pressed={mode === view}
            onClick={() => {
              setInitialDate(null);
              onViewChange(mode);
            }}
          >
            {labels[mode]}
          </button>
        ))}
      </div>
      {view === "months" ? (
        <MonthChart
          months={months}
          formats={formats}
          labels={labels}
          onSelect={(date) => {
            setInitialDate(date);
            onViewChange("days");
          }}
        />
      ) : (
        <DayChart
          weeks={data.weeks}
          days={days}
          initialDate={initialDate}
          formats={formats}
          labels={labels}
        />
      )}
    </>
  );
}
