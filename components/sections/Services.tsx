'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

const ICONS = ['✦', '◈', '◉', '⬡', '◇', '△'];

export function Services() {
  const t = useTranslations('services');

  const items = [0, 1, 2, 3, 4, 5].map((i) => ({
    title: t(`items.${i}.title`),
    desc: t(`items.${i}.desc`),
    icon: ICONS[i],
  }));

  return (
    <section id="services" className="section-padding bg-[#0a0a0b]">
      <div className="container-main">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-xs font-semibold text-[#0066ff] uppercase tracking-widest mb-3">
            {t('label')}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-2xl leading-tight">
            {t('title')}
          </h2>
          <p className="mt-4 text-[#a1a1a6] max-w-xl">{t('sub')}</p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="card-base card-hover p-6 group"
              style={{ willChange: 'transform, opacity' }}
            >
              <div className="mb-4 w-10 h-10 rounded-xl bg-[#0066ff]/10 border border-[#0066ff]/20 flex items-center justify-center text-[#0066ff] text-lg group-hover:bg-[#0066ff]/20 transition-colors">
                {item.icon}
              </div>
              <h3 className="font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-[#a1a1a6] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
