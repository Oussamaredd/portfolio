import EducationSection from "./EducationSection";
import ExperienceSection from "./ExperienceSection";
import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";
import SkillsSection from "./SkillsSection";
import "./career.css";

function CareerBlock({ id, title, children }) {
  return (
    <section className="career-block" data-section={id} aria-labelledby={id}>
      <h3 className="career-block-heading" id={id} tabIndex={-1}>
        <Icon name={id} className="icon" />
        {title}
      </h3>
      {children}
    </section>
  );
}

export default function CareerSection({ content }) {
  const { sectionTitles, ui } = content;
  return (
    <section className="career-section" aria-labelledby="career">
      <SectionHeading id="career" title={ui.career.title} />
      <div className="career-stack">
        <CareerBlock id="experience" title={sectionTitles.experience}>
          <ExperienceSection items={content.experiences} label={ui.career.roles} />
        </CareerBlock>
        <CareerBlock id="skills" title={sectionTitles.skills}>
          <SkillsSection items={content.skills} />
        </CareerBlock>
        <CareerBlock id="education" title={sectionTitles.education}>
          <EducationSection
            items={content.educationItems}
            languages={content.languages}
            languagesLabel={ui.languages}
            certifications={content.certifications}
            certificationsLabel={ui.career.certifications}
          />
        </CareerBlock>
      </div>
    </section>
  );
}
