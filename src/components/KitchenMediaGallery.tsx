
"use client";

import { useEffect, useRef, useState } from "react";
import "./KitchenMediaGallery.css";

type KitchenMediaGalleryProps = {
  image: string;
  videos: string[];
  title?: string;
};

export default function KitchenMediaGallery({
  image,
  videos,
  title = "Kitchen Set / Custom Furniture",
}: KitchenMediaGalleryProps) {
  const [activeVideo, setActiveVideo] = useState(0);
  const [imageFullscreen, setImageFullscreen] = useState(false);
  const videoWrapRef = useRef<HTMLDivElement>(null);

  // Tutup foto fullscreen dengan tombol Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setImageFullscreen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Navigasi video
  const changeVideo = (index: number) => {
    if (videos.length === 0) return;

    const nextIndex = (index + videos.length) % videos.length;
    setActiveVideo(nextIndex);
  };

  // Fullscreen video
  const toggleVideoFullscreen = async () => {
    const element = videoWrapRef.current;

    if (!element) return;

    try {
      if (!document.fullscreenElement) {
        await element.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Tidak dapat membuka fullscreen:", error);
    }
  };

  return (
    <div className="kitchen-gallery">

      {/* FOTO UTAMA */}
      <button
        type="button"
        className="kitchen-main-photo"
        onClick={() => setImageFullscreen(true)}
        aria-label="Lihat foto dalam layar penuh"
      >
        <img
          src={image}
          alt={title}
        />

        <span className="photo-fullscreen-icon">
          ⛶
        </span>
      </button>

      {/* DAFTAR VIDEO */}
      {videos.length > 0 && (
        <div className="kitchen-video-section">

          {/* VIDEO PLAYER */}
          <div
            className="kitchen-video-wrap"
            ref={videoWrapRef}
          >
            <video
              key={videos[activeVideo]}
              className="kitchen-video"
              src={videos[activeVideo]}
              controls
              playsInline
              preload="metadata"
            />

            <button
              type="button"
              className="video-fullscreen-button"
              onClick={toggleVideoFullscreen}
              aria-label="Buka video fullscreen"
            >
              ⛶
            </button>
          </div>

          {/* NAVIGASI VIDEO */}
          {videos.length > 1 && (
            <div className="video-navigation">

              <button
                type="button"
                className="video-nav-button"
                onClick={() => changeVideo(activeVideo - 1)}
                aria-label="Video sebelumnya"
              >
                ←
              </button>

              <span className="video-counter">
                Video {activeVideo + 1} / {videos.length}
              </span>

              <div className="video-dots">
                {videos.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`video-dot ${
                      activeVideo === index ? "active" : ""
                    }`}
                    onClick={() => changeVideo(index)}
                    aria-label={`Buka video ${index + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                className="video-nav-button"
                onClick={() => changeVideo(activeVideo + 1)}
                aria-label="Video berikutnya"
              >
                →
              </button>

            </div>
          )}

        </div>
      )}

      {/* FOTO FULLSCREEN */}
      {imageFullscreen && (
        <div
          className="image-lightbox"
          onClick={() => setImageFullscreen(false)}
          role="presentation"
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setImageFullscreen(false)}
            aria-label="Tutup fullscreen"
          >
            ×
          </button>

          <img
            src={image}
            alt={title}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

    </div>
  );
}
