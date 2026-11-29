import { getPathForLocale } from "../lib/portfolioLocale";

const options = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
];

const target = (code) => getPathForLocale(code) + window.location.hash;

export default function LocaleSwitch({ locale, label }) {
  return (
    <nav className="locale-switch" aria-label={label}>
      {options.map(({ code, label: name }) => (
        <a
          key={code}
          href={target(code)}
          lang={code}
          hrefLang={code}
          aria-label={`${code.toUpperCase()} — ${name}`}
          title={name}
          aria-current={locale === code ? "page" : undefined}
          onClick={(event) => {
            event.currentTarget.href = target(code);
          }}
        >
          {code.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
