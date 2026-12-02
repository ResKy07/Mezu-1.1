"use client";
import Link from 'next/link';
import { useLanguage } from './language-provider';
export function Footer(){const {t}=useLanguage();return <footer className="footer"><div><Link className="brand" href="/" aria-label="MEZU home"><img className="brand-logo" src="/mezu-logo.png" alt="MEZU" /></Link><p>{t('Thoughtful spaces. Crafted with purpose.')}</p></div><div className="footer-meta"><span>{t('Depok, West Java')} · Indonesia</span><span>© {new Date().getFullYear()} MEZU. All rights reserved.</span><a href="https://instagram.com/mezuu2207" target="_blank" rel="noreferrer">Instagram ↗</a></div></footer>}
