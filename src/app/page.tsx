import Hero from '@/components/Hero';
import AboutUs from '@/components/AboutUs';
import Events from '@/components/Events';
import Sermons from '@/components/Sermons';
import Contact from '@/components/Contact';
import ScrollAnimationWrapper from '@/components/ScrollAnimationWrapper';

export default function Home() {
  return (
    <main>
      <Hero />
      <ScrollAnimationWrapper>
        <AboutUs />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper>
        <Events />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper>
        <Sermons />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper>
        <Contact />
      </ScrollAnimationWrapper>
    </main>
  );
}
