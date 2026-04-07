'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { NAV_LINKS, CONTACT } from '@/content/site';

export function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');

  return (
    <footer className="border-t border-white/[0.06] bg-[#0a0a0b]">
      <div className="container-main py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="text-white font-bold text-xl tracking-tight">
              Mirai<span className="text-[#0066ff]">.</span>
            </Link>
            <p className="mt-3 text-sm text-[#6b6b70] max-w-xs">{t('tagline')}</p>
            <div className="mt-4 flex items-center gap-4">
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#6b6b70] hover:text-white transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-sm text-[#6b6b70] hover:text-white transition-colors"
              >
                Email
              </a>
              <a
                href={CONTACT.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#6b6b70] hover:text-white transition-colors"
              >
                Calendly
              </a>
            </div>
          </div>

          {/* Pages */}
          <div>
            <p className="text-xs font-semibold text-[#6b6b70] uppercase tracking-widest mb-4">
              {t('pages')}
            </p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#a1a1a6] hover:text-white transition-colors"
                  >
                    {tNav(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-xs font-semibold text-[#6b6b70] uppercase tracking-widest mb-4">
              {t('legal')}
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link href="/privacy" className="text-sm text-[#a1a1a6] hover:text-white transition-colors">
                  {t('privacy')}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-[#a1a1a6] hover:text-white transition-colors">
                  {t('terms')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#6b6b70]">
            © {new Date().getFullYear()} Mirai Design. {t('rights')}
          </p>
          <p className="text-xs text-[#6b6b70]">
            {CONTACT.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
