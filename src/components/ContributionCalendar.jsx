import { useEffect, useMemo, useRef, useState } from "react";

const levels = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];
const weekdays = [0, 1, 2, 3, 4, 5, 6];
const asDate = (iso) => new Date(iso + "T00:00:00Z");

function monthHeadings(data) {
  if (data.months?.every((month) => Number.isInteger(month.totalWeeks))) {
    return data.months.filter((month) => month.totalWeeks > 1);
  }

  // Older cached responses omit month spans. Each week belongs to its first day.
  const months = new Map();
  for (const week of data.weeks) {
    const date = week.contributionDays[0]?.date;
    if (!date) continue;
    const key = date.slice(0, 7);
    const month = months.get(key) ?? { firstDay: date, totalWeeks: 0 };
    month.totalWeeks += 1;
    months.set(key, month);
  }
  return [...months.values()].filter((month) => month.totalWeeks > 1);
}

function dayLevel(day, shades) {
  const level = levels.indexOf(day.contributionLevel);
  if (level >= 0) return level;
  // Cached responses from the earlier API identify the same levels by color.
  return day.contributionCount > 0 ? Math.max(1, shades.indexOf(day.color) + 1) : 0;
}

function dayDescription(day, format, locale) {
  const count = day.contributionCount;
  const quantity =
    count === 0
      ? locale === "fr"
        ? "Aucune contribution"
        : "No contributions"
      : count + (count === 1 ? " contribution" : " contributions");
  return quantity + (locale === "fr" ? " le " : " on ") + format.format(asDate(day.date));
}

export default function ContributionCalendar({ data, labels, locale, guide }) {
  const plot = useRef(null);
  const days = useMemo(() => data.weeks.flatMap((week) => week.contributionDays), [data.weeks]);
  const [tabDate, setTabDate] = useState(days[0]?.date);
  const [tip, setTip] = useState(null);
  const formats = useMemo(
    () => ({
      date: new Intl.DateTimeFormat(locale, {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }),
      month: new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" }),
      weekday: new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" }),
      fullWeekday: new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" }),
    }),
    [locale],
  );
  const months = useMemo(() => monthHeadings(data), [data]);
  const rows = useMemo(() => {
    const shades = data.colors?.slice(-4) ?? [];
    const byWeekday = weekdays.map(() => Array(data.weeks.length).fill(null));
    data.weeks.forEach((week, column) => {
      for (const day of week.contributionDays) {
        byWeekday[day.weekday][column] = {
          date: day.date,
          level: dayLevel(day, shades),
          description: dayDescription(day, formats.date, locale),
        };
      }
    });
    return byWeekday;
  }, [data, formats, locale]);

  const tooltipOpen = tip !== null;
  useEffect(() => {
    if (!tooltipOpen) return;
    const dismiss = (event) => {
      if (event.key === "Escape") setTip(null);
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [tooltipOpen]);

  function showTip(cell) {
    const area = plot.current.getBoundingClientRect();
    const rect = cell.getBoundingClientRect();
    const x = ((rect.left + rect.width / 2 - area.left) / area.width) * 100;
    const y = ((rect.top - area.top) / area.height) * 100;
    setTip({ text: cell.getAttribute("aria-label"), x, y });
  }

  function handleKey(event) {
    const date = event.target.dataset.date;
    if (!date) return;
    const index = days.findIndex((day) => day.date === date);
    const keys = {
      ArrowUp: index - 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 7,
      ArrowRight: index + 7,
      Home: 0,
      End: days.length - 1,
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    const next = days[Math.max(0, Math.min(days.length - 1, keys[event.key]))].date;
    plot.current.querySelector('[data-date="' + next + '"]').focus({ preventScroll: true });
  }

  if (!days.length) return <p className="activity-state">{labels.noData}</p>;

  return (
    <div className="contribution-frame">
      <div
        className="calendar-plot"
        ref={plot}
        onPointerLeave={() => setTip(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setTip(null);
        }}
      >
        <table
          className="contribution-grid"
          role="grid"
          aria-labelledby="contribution-summary"
          aria-readonly="true"
          onKeyDown={handleKey}
        >
          <colgroup>
            <col className="weekday-column" />
            <col span={data.weeks.length} />
          </colgroup>
          <thead>
            <tr>
              <td />
              {months.map((month) => (
                <th
                  scope="colgroup"
                  colSpan={month.totalWeeks}
                  className="calendar-month"
                  key={month.firstDay}
                >
                  <span>{formats.month.format(asDate(month.firstDay))}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, weekday) => {
              const date = new Date(Date.UTC(2023, 0, 1 + weekday));
              return (
                <tr key={weekday}>
                  <th
                    scope="row"
                    className="calendar-weekday"
                    aria-label={formats.fullWeekday.format(date)}
                  >
                    {[1, 3, 5].includes(weekday) && (
                      <span aria-hidden="true">{formats.weekday.format(date)}</span>
                    )}
                  </th>
                  {row.map((day, week) => {
                    if (!day) return <td key={week} />;
                    return (
                      <td
                        key={week}
                        className="calendar-cell"
                        role="gridcell"
                        tabIndex={day.date === tabDate ? 0 : -1}
                        data-date={day.date}
                        data-level={day.level}
                        aria-label={day.description}
                        onFocus={(event) => {
                          setTabDate(day.date);
                          showTip(event.currentTarget);
                        }}
                        onPointerEnter={(event) => {
                          if (event.pointerType === "mouse") showTip(event.currentTarget);
                        }}
                        onPointerLeave={(event) => {
                          if (event.pointerType === "mouse") setTip(null);
                        }}
                        onClick={(event) => {
                          event.currentTarget.focus({ preventScroll: true });
                          showTip(event.currentTarget);
                        }}
                      >
                        <span className="calendar-square" aria-hidden="true" />
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
        {tip && (
          <span
            role="tooltip"
            className="calendar-tooltip"
            style={{
              left: tip.x + "%",
              top: tip.y + "%",
              transform: "translate(-" + tip.x + "%, calc(-100% - 5px))",
            }}
          >
            {tip.text}
          </span>
        )}
      </div>
      <div className="calendar-footer">
        <a className="activity-guide" href={guide} rel="noreferrer" target="_blank">
          {labels.source}
        </a>
        <div className="calendar-legend">
          <span>{labels.less}</span>
          {levels.map((level, i) => (
            <i key={level} data-level={i} aria-hidden="true" />
          ))}
          <span>{labels.more}</span>
        </div>
      </div>
    </div>
  );
}
