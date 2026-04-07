'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { DEMOS } from '@/content/site';
import { cn } from '@/lib/utils';

export function Portfolio() {
  const t = useTranslations('portfolio');

  return (
    <section id="work" className="section-padding bg-[#141416]">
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

        {/* Grid — first 3 live demos prominent, last 3 coming soon smaller */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {DEMOS.slice(0, 3).map((demo, i) => (
            <motion.div
              key={demo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative card-base overflow-hidden"
              style={{ willChange: 'transform, opacity' }}
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1d]">
                <div className="absolute inset-0 flex items-center justify-center text-[#6b6b70] text-sm">
                  {demo.name}
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  {demo.url && (
                    <a
                      href={demo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0066ff] text-white text-sm font-semibold hover:bg-[#0052cc] transition-colors"
                    >
                      {t('live')} <ArrowRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {demo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#a1a1a6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-semibold text-white">{demo.name}</h3>
                <p className="text-sm text-[#6b6b70] mt-1">{demo.location}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coming soon row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DEMOS.slice(3).map((demo, i) => (
            <motion.div
              key={demo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-base p-5 flex items-center gap-4 opacity-50"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#6b6b70] text-xs font-bold shrink-0">
                {demo.category.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h4 className="font-medium text-white text-sm">{demo.name}</h4>
                <p className="text-xs text-[#6b6b70] mt-0.5">{t('coming_soon')}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
