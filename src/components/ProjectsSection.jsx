import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";

function FeaturedProject({ project, label }) {
  return (
    <article className="featured-project">
      <div className="feature-spread">
        <img
          className="feature-art"
          src={project.cover}
          alt={project.coverAlt}
          width="1170"
          height="780"
        />
        <div className="feature-copy">
          <p className="feature-label">
            <span className="feature-symbol" aria-hidden="true">
              ✦
            </span>
            {label}
          </p>
          <h3>{project.title}</h3>
          <p className="feature-category">{project.category}</p>
          <p className="feature-summary">{project.summary}</p>
          <ul className="feature-stack" aria-label="Technologies">
            {project.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="feature-links">
        <a href={project.demo} className="text-link" target="_blank" rel="noreferrer">
          <Icon name="globe" className="icon" />
          {project.demoLabel}
        </a>
        <a href={project.source} className="text-link" target="_blank" rel="noreferrer">
          <Icon name="github" className="icon" />
          {project.sourceLabel}
        </a>
      </div>
      <details className="product-details">
        <summary>
          {project.detailsLabel}
          <span className="disclosure-mark" aria-hidden="true" />
        </summary>
        <div className="product-body">
          <div className="product-views">
            {project.views.map((view) => (
              <figure key={view.src}>
                <a
                  href={view.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${view.title} — ${project.imageLabel}`}
                  title={project.imageLabel}
                >
                  <img src={view.src} alt={view.title} loading="lazy" />
                </a>
                <figcaption>
                  <strong>{view.title}</strong>
                  {view.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <a className="text-link" href={project.docs} target="_blank" rel="noreferrer">
            <Icon name="projects" className="icon" />
            {project.docsLabel}
          </a>
        </div>
      </details>
    </article>
  );
}

export default function ProjectsSection({ featured, items, profileUrl, title, ui }) {
  return (
    <section data-section="projects" aria-labelledby="projects">
      <SectionHeading id="projects" title={title}>
        <span className="section-count">
          {items.length + 1} {ui.projectCount}
        </span>
      </SectionHeading>
      <FeaturedProject project={featured} label={ui.featuredLabel} />
      <ul className="project-list" aria-label={ui.moreProjects}>
        {items.map((project) => (
          <li key={project.repo}>
            <a
              href={`${profileUrl}/${project.repo}`}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              <div>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <p className="tool-line">{project.stack}</p>
              </div>
              <span className="repo-mark">
                <Icon name="github" className="icon" />
                <span className="sr-only">{ui.repoLabel}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
