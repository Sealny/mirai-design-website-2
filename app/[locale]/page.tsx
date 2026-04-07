import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { ClientHero } from '@/components/providers/client-hero';
import { Services } from '@/components/sections/Services';
import { Portfolio } from '@/components/sections/Portfolio';
import { Pricing } from '@/components/sections/Pricing';
import { Process } from '@/components/sections/Process';
import { About } from '@/components/sections/About';
import { FAQ } from '@/components/sections/FAQ';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Footer } from '@/components/layout/Footer';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <ClientHero />
      <Services />
      <Portfolio />
      <Pricing />
      <Process />
      <About />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
