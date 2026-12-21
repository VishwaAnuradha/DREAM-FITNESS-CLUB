import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import ProductsSection from '../components/sections/ProductsSection';
import BmiCalculator from '../components/sections/BmiCalculator';
import ContactSection from '../components/sections/ContactSection';

export default function HomePage({ onOpenTrial, onShowToast }) {
  return (
    <main>
      <HeroSection onOpenTrial={onOpenTrial} />
      <AboutSection />
      <ProductsSection />
      <BmiCalculator onOpenTrial={onOpenTrial} />
      <ContactSection onSubmitSuccess={onShowToast} />
    </main>
  );
}
