"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icons";

function CourtCover() {
  return (
    <div className="court-cover">
      <svg className="court-lines" viewBox="0 0 400 300" fill="none">
        <rect x="34" y="34" width="332" height="232" rx="6" />
        <line x1="200" y1="34" x2="200" y2="266" />
        <circle cx="200" cy="150" r="46" />
        <path d="M34 96h54v108H34M366 96h-54v108h54" />
        <path d="M34 116h24v68H34M366 116h-24v68h24" />
      </svg>
      <span className="court-mark">CR</span>
      <span className="court-name">CourtReady</span>
      <span className="court-sub">Court search &amp; booking</span>
    </div>
  );
}

function ProjectMedia({ project }) {
  if (project.coverStyle === "court") return <CourtCover />;

  return (
    <Image
      src={project.cover}
      alt={project.coverAlt}
      fill
      sizes="(max-width: 900px) 100vw, 55vw"
      className="project-cover-img"
    />
  );
}

export default function Projects({ projects }) {
  const [selected, setSelected] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const modalRef = useRef(null);

  const openProject = (project, event) => {
    triggerRef.current = event.currentTarget;
    setSelected(project);
  };

  const closeProject = () => {
    setSelected(null);
    setLightbox(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  useEffect(() => {
    if (!selected) return;

    const onKey = (event) => {
      if (event.key === "Escape") {
        if (lightbox) setLightbox(null);
        else closeProject();
        return;
      }

      if (event.key === "Tab" && !lightbox && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, lightbox]);

  useEffect(() => {
    if (selected && !lightbox) closeRef.current?.focus();
  }, [selected, lightbox]);

  return (
    <>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className={`project-card ${project.featured ? "is-featured" : ""}`}
          >
            <button
              type="button"
              className="project-media"
              onClick={(event) => openProject(project, event)}
            >
              <ProjectMedia project={project} />
              <span className="project-media-glow" aria-hidden="true" />
              <span className="project-media-label">
                View project <Icon name="arrow-up-right" size={16} />
              </span>
            </button>

            <div className="project-body">
              <div className="project-topline">
                <span className="project-category">{project.category}</span>
                {project.featured && <span className="project-featured">Featured</span>}
              </div>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <ul className="chips" aria-label={`${project.name} technologies`}>
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <button
                type="button"
                className="text-link"
                onClick={(event) => openProject(project, event)}
              >
                View Details <Icon name="arrow-right" size={17} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeProject();
          }}
        >
          <div
            ref={modalRef}
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-title-${selected.id}`}
          >
            <button
              ref={closeRef}
              type="button"
              className="icon-button modal-close"
              aria-label="Close project details"
              onClick={closeProject}
            >
              <Icon name="close" size={20} />
            </button>

            <div className="modal-scroll">
              <header className="modal-head">
                <span className="project-category">{selected.type}</span>
                <h3 id={`project-title-${selected.id}`}>{selected.name}</h3>
                <p className="modal-summary">{selected.summary}</p>
              </header>

              {selected.images.length > 0 && (
                <div className={`shot-grid ${selected.images.length === 1 ? "is-single" : ""}`}>
                  {selected.images.map((image) => (
                    <figure key={image.src} className="shot">
                      <button
                        type="button"
                        className="shot-button"
                        onClick={() => setLightbox(image)}
                        aria-label={`Enlarge screenshot: ${image.caption}`}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          sizes="(max-width: 900px) 92vw, 820px"
                        />
                        <span className="shot-zoom" aria-hidden="true">
                          <Icon name="arrow-up-right" size={16} />
                        </span>
                      </button>
                      <figcaption>{image.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}

              <div className="modal-grid">
                <div className="modal-main">
                  <h4>Purpose</h4>
                  <p>{selected.purpose}</p>

                  {selected.contribution && (
                    <>
                      <h4>My contribution</h4>
                      <p>{selected.contribution}</p>
                    </>
                  )}

                  <h4>Key features</h4>
                  <ul className="feature-list">
                    {selected.features.map((feature) => (
                      <li key={feature}>
                        <span className="feature-check" aria-hidden="true">
                          <Icon name="check" size={13} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <aside className="modal-side" aria-label="Project details">
                  {selected.role && (
                    <div className="meta-row">
                      <span>Role</span>
                      <strong>{selected.role}</strong>
                    </div>
                  )}
                  <div className="meta-row">
                    <span>Project type</span>
                    <strong>{selected.type}</strong>
                  </div>
                  <div className="meta-row">
                    <span>Technologies</span>
                    <ul className="chips">
                      {selected.tech.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </div>
                  {selected.link && (
                    <a
                      className="btn btn-small"
                      href={selected.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {selected.link.label}
                      <Icon name={selected.link.icon ?? "external"} size={16} />
                    </a>
                  )}
                </aside>
              </div>
            </div>
          </div>
        </div>
      )}

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLightbox(null);
          }}
        >
          <button
            type="button"
            className="icon-button lightbox-close"
            aria-label="Close image preview"
            onClick={() => setLightbox(null)}
          >
            <Icon name="close" size={22} />
          </button>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lightbox.src} alt={lightbox.alt} width={lightbox.width} height={lightbox.height} />
            <figcaption>{lightbox.caption}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
