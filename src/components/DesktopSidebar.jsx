import { forwardRef } from "react";
import ProfileIntro, { SocialLinks } from "./ProfileIntro";

const DesktopSidebar = forwardRef(function DesktopSidebar(
  { activeSection, navItems, onNavigate, onContact, profile, ui },
  ref,
) {
  return (
    <aside ref={ref} className="desktop-sidebar no-scrollbar">
      <div>
        <ProfileIntro profile={profile} onContact={onContact} />
        <nav aria-label={ui.nav} className="section-index">
          <ul>
            {navItems
              .filter((item) => item.href !== "#home")
              .map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(event) => onNavigate(event, item.href)}
                    aria-current={activeSection === item.href ? "location" : undefined}
                  >
                    <span className="index-line" aria-hidden="true" />
                    {item.label}
                  </a>
                </li>
              ))}
          </ul>
        </nav>
      </div>
      <SocialLinks profile={profile} label={ui.social} />
    </aside>
  );
});

export default DesktopSidebar;
