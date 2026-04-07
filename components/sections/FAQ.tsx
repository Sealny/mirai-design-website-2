'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export function FAQ() {
  const t = useTranslations('faq');
  const [open, setOpen] = useState<number | null>(null);

  const items = [0, 1, 2, 3, 4, 5, 6].map((i) => ({
    q: t(`items.${i}.q`),
    a: t(`items.${i}.a`),
  }));

  return (
    <section className="section-padding bg-[#141416]">
      <div className="container-main max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <p className="text-xs font-semibold text-[#0066ff] uppercase tracking-widest mb-3">
            {t('label')}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            {t('title')}
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-2">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card-base overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
              >
                <span className="font-medium text-white text-sm">{item.q}</span>
                <span
                  className={cn(
                    'shrink-0 w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-white/60 transition-all duration-200',
                    open === i && 'rotate-45 border-[#0066ff]/50 text-[#0066ff]'
                  )}
                >
                  +
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="px-5 pb-5 text-sm text-[#a1a1a6] leading-relaxed border-t border-white/[0.06] pt-4">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
