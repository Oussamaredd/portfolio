import EducationSection from "./EducationSection";
import ExperienceSection from "./ExperienceSection";
import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";
import SkillsSection from "./SkillsSection";
import "./career.css";

export const careerTabs = ["experience", "skills", "education"];

export default function CareerSection({ content, selected, onSelect }) {
  const { sectionTitles, ui } = content;
  const labels = {
    experience: sectionTitles.experience,
    skills: ui.career.skills,
    education: ui.career.education,
  };

  function handleKey(event, index) {
    let next;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % careerTabs.length;
        break;
      case "ArrowLeft":
        next = (index + careerTabs.length - 1) % careerTabs.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = careerTabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    onSelect(careerTabs[next]);
    document.getElementById("tab-" + careerTabs[next]).focus({ preventScroll: true });
  }

  return (
    <section className="career-section" data-section={selected} aria-labelledby="career">
      <SectionHeading id="career" title={ui.career.title} />
      <div className="career-block">
        <div className="career-tabs" role="tablist" aria-label={ui.career.title}>
          {careerTabs.map((id, index) => (
            <button
              key={id}
              id={"tab-" + id}
              type="button"
              role="tab"
              aria-controls={"panel-" + id}
              aria-selected={selected === id}
              tabIndex={selected === id ? 0 : -1}
              onClick={() => onSelect(id)}
              onKeyDown={(event) => handleKey(event, index)}
            >
              <Icon name={id} className="icon" /> {labels[id]}
            </button>
          ))}
        </div>
        {careerTabs.map((id) => (
          <div
            key={id}
            id={"panel-" + id}
            role="tabpanel"
            aria-labelledby={"tab-" + id}
            hidden={selected !== id}
          >
            <h3 className="sr-only" id={id}>
              {sectionTitles[id]}
            </h3>
            {id === "experience" && (
              <ExperienceSection items={content.experiences} label={ui.career.roles} />
            )}
            {id === "skills" && <SkillsSection items={content.skills} />}
            {id === "education" && (
              <EducationSection
                items={content.educationItems}
                languages={content.languages}
                languagesLabel={ui.languages}
                certifications={content.certifications}
                certificationsLabel={ui.career.certifications}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
