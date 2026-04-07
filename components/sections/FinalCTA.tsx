'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { CONTACT } from '@/content/site';

export function FinalCTA() {
  const t = useTranslations('cta');

  return (
    <section className="section-padding bg-[#0a0a0b]">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden bg-[#141416] border border-white/[0.08] p-10 md:p-16 text-center"
        >
          {/* Background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#0066ff]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-2xl mx-auto leading-tight">
              {t('title')}
            </h2>
            <p className="mt-4 text-[#a1a1a6] max-w-xl mx-auto">{t('sub')}</p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={CONTACT.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0066ff] hover:bg-[#0052cc] text-white font-semibold transition-colors"
              >
                {t('book')} <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-xl border border-white/20 hover:border-white/40 text-white/80 hover:text-white font-semibold transition-colors"
              >
                {t('whatsapp')}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="px-7 py-3.5 rounded-xl border border-white/20 hover:border-white/40 text-white/80 hover:text-white font-semibold transition-colors"
              >
                {t('email')}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
