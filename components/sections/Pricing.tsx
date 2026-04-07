'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import { PRICING, CURRENCY_SYMBOLS, CONTACT } from '@/content/site';
import { cn } from '@/lib/utils';

type Currency = 'eur' | 'pln' | 'gbp' | 'cny' | 'jpy';

const CURRENCIES: { code: Currency; symbol: string; label: string }[] = [
  { code: 'eur', symbol: '€', label: 'EUR' },
  { code: 'pln', symbol: 'zł', label: 'PLN' },
  { code: 'gbp', symbol: '£', label: 'GBP' },
  { code: 'cny', symbol: '¥', label: 'CNY' },
  { code: 'jpy', symbol: '¥', label: 'JPY' },
];

function detectCurrency(): Currency {
  if (typeof navigator === 'undefined') return 'eur';
  const lang = navigator.language;
  if (lang.startsWith('pl')) return 'pln';
  if (lang.startsWith('en-GB') || lang === 'en-UK') return 'gbp';
  if (lang.startsWith('zh')) return 'cny';
  if (lang.startsWith('ja')) return 'jpy';
  return 'eur';
}

export function Pricing() {
  const t = useTranslations('pricing');
  const tCta = useTranslations('cta');
  const [currency, setCurrency] = useState<Currency>('eur');

  const plans = [
    {
      key: 'start' as const,
      name: t('plans.start.name'),
      desc: t('plans.start.desc'),
      features: [0, 1, 2, 3, 4, 5].map((i) => t(`plans.start.features.${i}`)),
      recommended: false,
    },
    {
      key: 'standard' as const,
      name: t('plans.standard.name'),
      desc: t('plans.standard.desc'),
      features: [0, 1, 2, 3, 4, 5, 6].map((i) => t(`plans.standard.features.${i}`)),
      recommended: true,
    },
    {
      key: 'pro' as const,
      name: t('plans.pro.name'),
      desc: t('plans.pro.desc'),
      features: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => t(`plans.pro.features.${i}`)),
      recommended: false,
    },
  ];

  return (
    <section id="pricing" className="section-padding bg-[#0a0a0b]">
      <div className="container-main">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-xs font-semibold text-[#0066ff] uppercase tracking-widest mb-3">
            {t('label')}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-2xl leading-tight">
            {t('title')}
          </h2>
          <p className="mt-4 text-[#a1a1a6] max-w-xl">{t('sub')}</p>
        </motion.div>

        {/* Currency switcher */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-8 flex flex-wrap gap-2"
        >
          {CURRENCIES.map((c) => (
            <button
              key={c.code}
              onClick={() => setCurrency(c.code)}
              className={cn(
                'px-4 py-1.5 rounded-lg text-sm font-medium transition-colors',
                currency === c.code
                  ? 'bg-[#0066ff] text-white'
                  : 'bg-white/5 border border-white/10 text-[#a1a1a6] hover:text-white hover:border-white/20'
              )}
            >
              {c.symbol} {c.label}
            </button>
          ))}
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan, i) => {
            const price = PRICING[plan.key][currency];
            const sym = CURRENCY_SYMBOLS[currency];
            return (
              <motion.div
                key={plan.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={cn(
                  'relative rounded-2xl p-6 flex flex-col',
                  plan.recommended
                    ? 'bg-[#0066ff]/10 border-2 border-[#0066ff]/50'
                    : 'card-base'
                )}
                style={{ willChange: 'transform, opacity' }}
              >
                {plan.recommended && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#0066ff] text-white text-xs font-semibold">
                    {t('recommended')}
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <p className="text-sm text-[#a1a1a6] mt-1">{plan.desc}</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-white">{sym}{price.setup.toLocaleString()}</span>
                    <span className="text-sm text-[#6b6b70]">{t('setup')}</span>
                  </div>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-xl font-semibold text-[#a1a1a6]">{sym}{price.monthly}</span>
                    <span className="text-sm text-[#6b6b70]">{t('monthly')}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature, fi) => (
                    <li key={fi} className="flex items-start gap-2.5 text-sm text-[#a1a1a6]">
                      <Check className="w-4 h-4 text-[#0066ff] mt-0.5 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={CONTACT.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'w-full py-3 rounded-xl text-sm font-semibold text-center transition-colors',
                    plan.recommended
                      ? 'bg-[#0066ff] hover:bg-[#0052cc] text-white'
                      : 'bg-white/5 hover:bg-white/10 border border-white/10 text-white'
                  )}
                >
                  {plan.recommended ? t('book_call') : t('get_started')}
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
