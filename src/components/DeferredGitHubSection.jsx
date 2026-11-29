import { Suspense, lazy, useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";

const GitHubSection = lazy(() => import("./GitHubSection"));

function GitHubSectionPlaceholder({ title }) {
  return (
    <section data-section="github" aria-labelledby="github" aria-busy="true">
      <SectionHeading id="github" title={title} />
      <div className="activity-placeholder" aria-hidden="true" />
    </section>
  );
}

export default function DeferredGitHubSection(props) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (shouldLoad) {
      return undefined;
    }

    const element = containerRef.current;
    if (!element) {
      return undefined;
    }

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [shouldLoad]);

  return (
    <div ref={containerRef}>
      {shouldLoad ? (
        <Suspense fallback={<GitHubSectionPlaceholder title={props.title} />}>
          <GitHubSection {...props} />
        </Suspense>
      ) : (
        <GitHubSectionPlaceholder title={props.title} />
      )}
    </div>
  );
}
