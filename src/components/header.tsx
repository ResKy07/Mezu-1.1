"use client";
import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';
import { useLanguage } from './language-provider';
const links = [['About','/about'],['Services','/services'],['Projects','/projects'],['Documentation','/documentation'],['Contact','/contact']];
export function Header() {
  const { language, setLanguage, t } = useLanguage();
  return <header className="site-header"><Link className="brand" href="/" aria-label="MEZU home"><img className="brand-logo" src="/mezu-logo.png" alt="MEZU" /></Link><nav>{links.map(([label,href])=><Link key={href} href={href}>{t(label)}</Link>)}</nav><div className="header-actions"><div className="language-switch" aria-label="Pilih bahasa"><button type="button" onClick={()=>setLanguage('id')} aria-pressed={language==='id'}>ID</button><span>/</span><button type="button" onClick={()=>setLanguage('en')} aria-pressed={language==='en'}>EN</button></div><ThemeToggle/><Link className="header-cta" href="/contact">{t('Let’s Talk')} <span>↗</span></Link></div></header>;
}
