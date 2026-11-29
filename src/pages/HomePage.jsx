import { memo, useCallback, useEffect, useRef, useState } from "react";
import AboutSection from "../components/AboutSection";
import CareerSection, { careerTabs } from "../components/CareerSection";
import ContactDialog from "../components/ContactDialog";
import CyberBackground from "../components/CyberBackground";
import DesktopSidebar from "../components/DesktopSidebar";
import DeferredGitHubSection from "../components/DeferredGitHubSection";
import { Icon } from "../components/Icons";
import LocaleSwitch from "../components/LocaleSwitch";
import MobileNav from "../components/MobileNav";
import ProfileIntro, { SocialLinks } from "../components/ProfileIntro";
import ProjectsSection from "../components/ProjectsSection";
import StatusBadge from "../components/StatusBadge";

const DESKTOP_QUERY = "(min-width: 1024px)";
const DESKTOP_NAVIGATION_OFFSET = 28;
const MOBILE_NAVIGATION_OFFSET = 82;

const applyScrollDelta = (element, deltaY) => {
  if (!element) return deltaY;

  const start = element.scrollTop;
  const max = Math.max(0, element.scrollHeight - element.clientHeight);
  const next = Math.min(Math.max(start + deltaY, 0), max);
  element.scrollTop = next;
  return deltaY - (next - start);
};

const PortfolioContent = memo(function PortfolioContent({
  content,
  locale,
  careerTab,
  onCareerSelect,
  onContact,
}) {
  const { sectionTitles, profile, ui } = content;
  return (
    <>
      <AboutSection about={content.about} title={sectionTitles.about} />
      <ProjectsSection
        featured={content.featured}
        items={content.projects}
        profileUrl={content.githubActivity.profileUrl}
        title={sectionTitles.projects}
        ui={ui}
      />
      <CareerSection content={content} selected={careerTab} onSelect={onCareerSelect} />
      <div className="closing-sections">
        <DeferredGitHubSection
          config={content.githubActivity}
          labels={ui.github}
          locale={locale}
          title={sectionTitles.github}
        />
        <footer className="contact-footer">
          <h2>{ui.contactTitle}</h2>
          <p>{ui.contactText}</p>
          <button
            className="contact-email"
            type="button"
            aria-haspopup="dialog"
            onClick={onContact}
          >
            {profile.email}
          </button>
          <div className="contact-footer-links">
            <a className="text-link" href={profile.cvHref} target="_blank" rel="noreferrer">
              <Icon name="resume" className="icon" />
              {profile.cvLabel}
            </a>
            <SocialLinks profile={profile} label={ui.social} />
          </div>
        </footer>
      </div>
    </>
  );
});

export default function HomePage({ content, locale }) {
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(DESKTOP_QUERY).matches);
  const [activeSection, setActiveSection] = useState(isDesktop ? "#about" : "#home");
  const [careerTab, setCareerTab] = useState(() => {
    const id = window.location.hash.slice(1);
    return careerTabs.includes(id) ? id : "experience";
  });
  const dialogRef = useRef(null);
  const openContact = useCallback(() => dialogRef.current.showModal(), []);
  const selectCareer = useCallback((id) => {
    setCareerTab(id);
    setActiveSection("#" + id);
    window.history.replaceState(null, "", "#" + id);
  }, []);
  const mainRef = useRef(null);
  const sidebarRef = useRef(null);
  const contentRef = useRef(null);
  const { profile, ui, navItems } = content;

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);
    const handleChange = () => setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const main = mainRef.current;
    const scrollRoot = isDesktop ? main : window;
    let offsets = [];
    let frame = 0;
    let needsMeasure = true;
    const update = () => {
      frame = 0;
      const top = isDesktop ? main.scrollTop : window.scrollY;
      if (needsMeasure) {
        const origin = isDesktop ? main.getBoundingClientRect().top : 0;
        const offset = isDesktop ? 100 : MOBILE_NAVIGATION_OFFSET + 4;
        offsets = Array.from(main.querySelectorAll("[data-section]"), (section) => ({
          href: `#${section.dataset.section}`,
          top: section.getBoundingClientRect().top - origin + top - offset,
        }));
        needsMeasure = false;
      }
      let active = isDesktop ? "#about" : "#home";
      for (const section of offsets) {
        if (section.top > top + 1) break;
        active = section.href;
      }
      const end = isDesktop
        ? main.scrollHeight - main.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;
      if (end > 0 && top >= end - 2 && offsets.length) active = offsets[offsets.length - 1].href;
      setActiveSection(active);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const measure = () => {
      needsMeasure = true;
      schedule();
    };
    const resizeObserver =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    resizeObserver?.observe(contentRef.current);
    if (!isDesktop) resizeObserver?.observe(main);
    scrollRoot.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      scrollRoot.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, [isDesktop, careerTab]);

  useEffect(() => {
    if (!isDesktop) return;
    const main = mainRef.current;
    const sidebar = sidebarRef.current;
    const handOffWheel = (event, first, second) => {
      if (event.ctrlKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? first.clientHeight : 1;
      const remaining = applyScrollDelta(first, event.deltaY * unit);
      if (remaining) applyScrollDelta(second, remaining);
    };
    const handleDesktopMainWheel = (event) => handOffWheel(event, main, sidebar);
    const handleDesktopSidebarWheel = (event) => handOffWheel(event, sidebar, main);
    // These listeners cancel native scrolling so each delta is consumed exactly once.
    main.addEventListener("wheel", handleDesktopMainWheel, { passive: false });
    sidebar.addEventListener("wheel", handleDesktopSidebarWheel, { passive: false });
    return () => {
      main.removeEventListener("wheel", handleDesktopMainWheel);
      sidebar.removeEventListener("wheel", handleDesktopSidebarWheel);
    };
  }, [isDesktop]);

  const scrollToSection = useCallback(
    (href, behavior, focus) => {
      if (!navItems.some((item) => item.href === href)) return;
      const id = href.slice(1);
      const careerLink = careerTabs.includes(id);
      if (careerLink) setCareerTab(id);
      const main = mainRef.current;
      const root = isDesktop ? main : window;
      const heading = document.getElementById(href === "#home" ? "profile-name" : href.slice(1));
      if (!heading) return;
      const section = heading.closest("[data-section]");
      let top = 0;
      if (section) {
        top = isDesktop
          ? section.getBoundingClientRect().top -
            main.getBoundingClientRect().top +
            main.scrollTop -
            DESKTOP_NAVIGATION_OFFSET
          : section.getBoundingClientRect().top + window.scrollY - MOBILE_NAVIGATION_OFFSET;
      } else if (isDesktop) {
        sidebarRef.current?.scrollTo({ top: 0, behavior });
      }
      root.scrollTo({ top, behavior });
      if (focus)
        (careerLink ? document.getElementById("tab-" + id) : heading).focus({
          preventScroll: true,
        });
    },
    [isDesktop, navItems],
  );

  useEffect(() => {
    const followHash = () => scrollToSection(window.location.hash || "#home", "instant", false);
    const frame = window.requestAnimationFrame(() => {
      if (window.location.hash) followHash();
    });
    window.addEventListener("hashchange", followHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", followHash);
    };
  }, [scrollToSection]);

  const handleNavigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth";
    scrollToSection(href, behavior, true);
    window.history.replaceState(null, "", href);
  };

  return (
    <div id="home" className="portfolio-page">
      <CyberBackground />
      <div className="page-shell">
        <a href="#about" className="skip-link" onClick={(event) => handleNavigate(event, "#about")}>
          {ui.skip}
        </a>
        <header className="masthead">
          <div className="masthead-inner">
            <a
              className="wordmark"
              href="#home"
              aria-label={`${ui.brand} — ${ui.home}`}
              onClick={(event) => handleNavigate(event, "#home")}
            >
              <img src="/favicon.svg" alt="" width="32" height="32" />
              <span>{ui.brand}</span>
            </a>
            <div className="masthead-tools">
              {isDesktop && <StatusBadge>{profile.status}</StatusBadge>}
              <LocaleSwitch locale={locale} label={ui.localeNav} />
              {!isDesktop && (
                <MobileNav
                  activeSection={activeSection}
                  navItems={navItems}
                  onNavigate={handleNavigate}
                  ui={ui}
                />
              )}
            </div>
          </div>
        </header>
        <div className="portfolio-layout">
          {isDesktop && (
            <DesktopSidebar
              ref={sidebarRef}
              activeSection={activeSection}
              navItems={navItems}
              onNavigate={handleNavigate}
              onContact={openContact}
              profile={profile}
              ui={ui}
            />
          )}
          <main ref={mainRef} className="content-pane no-scrollbar">
            {!isDesktop && (
              <div className="mobile-profile">
                <ProfileIntro profile={profile} onContact={openContact} />
                <div className="mobile-profile-links">
                  <StatusBadge>{profile.status}</StatusBadge>
                  <SocialLinks label={ui.social} profile={profile} />
                </div>
              </div>
            )}
            <div ref={contentRef} className="content-column">
              <PortfolioContent
                content={content}
                locale={locale}
                careerTab={careerTab}
                onCareerSelect={selectCareer}
                onContact={openContact}
              />
            </div>
          </main>
        </div>
      </div>
      <ContactDialog
        dialogRef={dialogRef}
        email={profile.email}
        labels={ui.contact}
        closeLabel={ui.close}
      />
    </div>
  );
}
