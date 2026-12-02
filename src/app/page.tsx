"use client";
import { useLanguage } from '@/components/language-provider';

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <section className="hero">
        {/* Architectural Drafting & Daylight Sweep Background */}
        <div className="arch-bg" aria-hidden="true">
          <div className="arch-paper-grid" />
          <div className="arch-daylight-beam" />
          <div className="arch-bay arch-bay-primary" />
          <div className="arch-bay arch-bay-secondary" />
          <div className="arch-datum-x" />
          <div className="arch-datum-y" />
          <span className="arch-crosshair arch-cross-1">+</span>
          <span className="arch-crosshair arch-cross-2">+</span>
          <span className="arch-meta-tag">SEC. 01 — SPACE &amp; FORM</span>
        </div>

        <div className="page-wrap">
          <div className="hero-content">
            <p className="eyebrow">{t('ARCHITECTURE · INTERIOR · CONTRACTOR')}</p>
            <h1>
              {t('Creating spaces.')}
              <br />
              <span>{t('Building experiences.')}</span>
            </h1>
            <p className="page-lead">
              {t(
                'MEZU brings architecture, interior design, furniture, and construction together to create spaces that inspire the way you live and work.'
              )}
            </p>
            <div className="hero-actions">
              <a href="/projects" className="button-primary">
                {t('Explore Projects')}
              </a>
              <a href="/contact" className="button-secondary">
                {t('Contact Us')}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="page-wrap two-col">
        <div>
          <p className="eyebrow">{t('WHO WE ARE')}</p>
          <h2>{t('Thoughtful design. Meaningful spaces.')}</h2>
        </div>
        <div>
          <p className="page-lead">
            {t(
              'We believe every space has a story. Through thoughtful planning, creative design, and careful execution, MEZU turns ideas into spaces with purpose.'
            )}
          </p>
        </div>
      </section>

      <section className="page-wrap">
        <p className="eyebrow">{t('WHAT WE DO')}</p>
        <h2>{t('Our Expertise')}</h2>
        <div className="project-grid">
          <article className="service-card">
            <h3>{t('Architecture')}</h3>
            <p>{t('Designing spaces with character and purpose.')}</p>
          </article>
          <article className="service-card">
            <h3>{t('Interior Design')}</h3>
            <p>{t('Creating interiors that balance beauty and function.')}</p>
          </article>
          <article className="service-card">
            <h3>{t('Furniture')}</h3>
            <p>{t('Thoughtful details that complete every space.')}</p>
          </article>
          <article className="service-card">
            <h3>{t('Contractor')}</h3>
            <p>{t('Bringing concepts to life through quality execution.')}</p>
          </article>
        </div>
      </section>

      <section className="page-wrap cta-section">
        <p className="eyebrow">{t("LET'S BUILD SOMETHING")}</p>
        <h2>{t('Your vision deserves the right space.')}</h2>
        <p className="page-lead">
          {t('Discover our work and follow the process behind every project.')}
        </p>
        <a href="/documentation" className="button-primary">
          {t('View Documentation')}
        </a>
      </section>
    </>
  );
}