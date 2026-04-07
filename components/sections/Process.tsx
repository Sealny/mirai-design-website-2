'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

export function Process() {
  const t = useTranslations('process');

  const steps = [0, 1, 2, 3].map((i) => ({
    number: t(`steps.${i}.number`),
    title: t(`steps.${i}.title`),
    desc: t(`steps.${i}.desc`),
  }));

  return (
    <section id="process" className="section-padding bg-[#141416]">
      <div className="container-main">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-xs font-semibold text-[#0066ff] uppercase tracking-widest mb-3">
            {t('label')}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-2xl mx-auto leading-tight">
            {t('title')}
          </h2>
          <p className="mt-4 text-[#a1a1a6] max-w-xl mx-auto">{t('sub')}</p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-[#0066ff]/40 via-white/10 to-transparent" />

          <div className="space-y-10 md:space-y-16">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-12 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                style={{ willChange: 'transform, opacity' }}
              >
                {/* Content */}
                <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <p className="text-5xl font-black text-white/5 mb-2">{step.number}</p>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-[#a1a1a6] leading-relaxed max-w-sm">{step.desc}</p>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex relative z-10 w-12 h-12 shrink-0 rounded-full bg-[#0066ff] items-center justify-center text-white font-bold text-sm shadow-lg shadow-[#0066ff]/30">
                  {i + 1}
                </div>

                {/* Empty side */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
