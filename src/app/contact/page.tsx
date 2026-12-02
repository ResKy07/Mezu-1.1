"use client";
import { FaInstagram, FaEnvelope } from 'react-icons/fa';
import { useLanguage } from '@/components/language-provider';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <div className="page-wrap contact-page">
      <p className="eyebrow">{t('CONTACT / START A PROJECT')}</p>
      <h1>
        {t('Tell us what')}
        <br />
        {t('you’re')} <em>{t('imagining.')}</em>
      </h1>
      <p className="page-lead">
        {t(
          'Have a space to build, renovate, or rethink? Tell us a little about it and let’s start a conversation.'
        )}
      </p>

      <div className="contact-grid">
        <div>
          <div>
            <span className="eyebrow">{t('GET IN TOUCH')}</span>
            <a
              className="contact-big contact-link"
              href="https://instagram.com/mezuu2207"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram aria-hidden="true" />
              <span>Instagram ↗</span>
            </a>
            <p>
              {t('Depok, West Java')}
              <br />
              {t('Serving projects across Indonesia')}
            </p>
          </div>

          <div>
            <a
              className="contact-big contact-link"
              href="mailto:your-email@example.com"
            >
              <FaEnvelope aria-hidden="true" />
              <span>Email ↗</span>
            </a>
            <p>
              your-email@example.com
              <br />
              <small>{t('Replace with your official email address')}</small>
            </p>
          </div>
        </div>

        <div className="contact-panel">
          <p className="eyebrow">{t('PROJECT ENQUIRY')}</p>
          <p>
            {t(
              'Connect with MEZU through Instagram, or replace this panel with your preferred WhatsApp number and enquiry form.'
            )}
          </p>
          <a
            className="button button-dark"
            href="https://instagram.com/mezuu2207"
            target="_blank"
            rel="noreferrer"
          >
            {t('Message MEZU')} ↗
          </a>
          <small>Instagram: @mezuu2207</small>
        </div>
      </div>
    </div>
  );
}