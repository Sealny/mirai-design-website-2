'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

export function About() {
  const t = useTranslations('about');

  const facts = [0, 1, 2, 3].map((i) => ({
    label: t(`facts.${i}.label`),
    value: t(`facts.${i}.value`),
  }));

  const values = [0, 1, 2].map((i) => ({
    title: t(`values.${i}.title`),
    desc: t(`values.${i}.desc`),
  }));

  return (
    <section id="about" className="section-padding bg-[#0a0a0b]">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-semibold text-[#0066ff] uppercase tracking-widest mb-3">
                {t('label')}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                {t('title')}
              </h2>
              <p className="mt-4 text-[#a1a1a6] leading-relaxed">{t('sub')}</p>
            </motion.div>

            {/* Facts grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10 grid grid-cols-2 gap-4"
            >
              {facts.map((fact, i) => (
                <div key={i} className="card-base p-5">
                  <p className="text-xl font-bold text-white">{fact.value}</p>
                  <p className="text-sm text-[#6b6b70] mt-1">{fact.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — values */}
          <div className="space-y-4">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="card-base card-hover p-6"
                style={{ willChange: 'transform, opacity' }}
              >
                <h3 className="font-semibold text-white mb-2">{val.title}</h3>
                <p className="text-sm text-[#a1a1a6] leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
