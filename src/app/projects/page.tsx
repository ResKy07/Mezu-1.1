"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language-provider";

interface Project {
  id: string;
  category: string;
  title: string;
  image?: string;
  videos?: string[];
}

interface MediaSlide {
  type: "image" | "video";
  src: string;
  label: string;
}

const projects: Project[] = [
  {
    id: "01",
    category: "Residential",
    title: "Kitchen Set / Custom Furniture",
    image: "/images/kitchen/kitchen.jpg",
    videos: [
      "/videos/kitchen_set/kitchen_set_2.mp4",
      "/videos/kitchen_set/kitchen_set_1.mp4",
    ],
  },
  {
    id: "02",
    category: "Commercial",
    title: "Interior Café",
    image: "/images/cafe/cafe.jpg",
    videos: [
      "/videos/cafe/interior_cafe_1.mp4",
    ],
  },
  {
    id: "03",
    category: "Residential",
    title: "Master Bedroom",
    image: "/images/bedroom/bedroom.jpg",
    videos: [
      "/videos/bedroom/bedroom_1.mp4",
    ],
  },
  {
    id: "04",
    category: "Religious Space",
    title: "Musholla",
    image: "/images/musholla/musholla.jpg",
    videos: [
      "/videos/musholla/musholla_1.mp4",
    ],
  },
  {
    id: "05",
    category: "Renovation",
    title: "Residential Renovation",
    image: "/images/renovation/renovation.jpg",
    videos: [
      "/videos/renovation/renovation.mp4",
    ],
  },
  {
    id: "06",
    category: "Residential",
    title: "Bunk Bed",
    image: "/images/bunkbed/bunkbed.jpg",
    videos: [
      "/videos/bunk_bed/bunkbed_1.mp4",
    ],
  },
];

// ==========================================
// MEDIA CAROUSEL (SLIDE 1 FOTO, SISANYA VIDEO)
// ==========================================

function ProjectMediaCarousel({ project }: { project: Project }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides: MediaSlide[] = [
    ...(project.image
      ? [{ type: "image" as const, src: project.image, label: "PHOTO" }]
      : []),
    ...(project.videos
      ? project.videos.map((src, idx) => ({
          type: "video" as const,
          src,
          label: `VIDEO ${idx + 1}`,
        }))
      : []),
  ];

  const total = slides.length;
  const currentSlide = slides[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  if (!currentSlide) return null;

  return (
    <div className="kitchen-player-wrap">
      <div className="kitchen-player">
        {currentSlide.type === "image" ? (
          <img
            src={currentSlide.src}
            alt={project.title}
            className="project-main-image"
            loading="lazy"
          />
        ) : (
          <video
            key={currentSlide.src}
            src={currentSlide.src}
            controls
            playsInline
            preload="metadata"
            aria-label={`${project.title} - ${currentSlide.label}`}
          />
        )}
      </div>

      {total > 1 && (
        <div className="video-navigation">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous media"
          >
            ‹
          </button>

          <span>
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")} — {currentSlide.label}
          </span>

          <div className="video-dots">
            {slides.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                className={idx === activeIndex ? "active" : ""}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to ${slide.label}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next media"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}

// ==========================================
// PROJECTS PAGE
// ==========================================

export default function Projects() {
  const { t } = useLanguage();

  return (
    <div className="page-wrap">
      <p className="eyebrow">{t("SELECTED WORK / PORTFOLIO")}</p>

      <h1>
        {t("Spaces made")}
        <br />
        {t("with")} <em>{t("purpose.")}</em>
      </h1>

      <p className="page-lead">
        {t(
          "A selection of MEZU projects. Replace each image with your own project photography."
        )}
      </p>

      <div className="project-grid">
        {projects.map((project) => {
          const hasMedia =
            Boolean(project.image) ||
            Boolean(project.videos && project.videos.length > 0);

          return (
            <article className="project-card" key={project.id}>
              {hasMedia ? (
                <ProjectMediaCarousel project={project} />
              ) : (
                <div className="project-photo image-placeholder">
                  <span className="placeholder-tag">
                    {project.id} / {t("IMAGE SLOT")}
                  </span>

                  <span className="image-path">{project.image}</span>
                </div>
              )}

              <div className="project-info">
                <span>{t(project.category)}</span>

                <h3>{t(project.title)}</h3>

                <span>↗</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}