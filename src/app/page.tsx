import Hero from '@/components/sections/Hero';
import ServicesGrid from '@/components/sections/ServicesGrid';
import ProcessSteps from '@/components/sections/ProcessSteps';
import CaseStudies from '@/components/sections/CaseStudies';
import PricingPreview from '@/components/sections/PricingPreview';
import FAQ from '@/components/sections/FAQ';
import FinalCTA from '@/components/sections/FinalCTA';

export const metadata = {
  title: 'Web SOS Code | Magento & Adobe Commerce Engineering',
  description: 'Especialistas en Magento Cloud, optimización de performance, soporte técnico y desarrollo de ecommerce.',
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <ProcessSteps />
      <CaseStudies />
      <PricingPreview />
      <FAQ />
      <FinalCTA />
    </>
  );
}
