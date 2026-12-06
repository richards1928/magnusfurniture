import { Hero } from '../components/sections/Hero';
import { LivingWorkspace } from '../components/sections/LivingWorkspace';
import { FeaturedProducts } from '../components/sections/FeaturedProducts';
import { BeforeAfterTransform } from '../components/sections/BeforeAfterTransform';
import { BrandStory } from '../components/sections/BrandStory';
import { Craftsmanship } from '../components/sections/Craftsmanship';
import { DesignYourOwn } from '../components/sections/DesignYourOwn';
import { TestimonialsCarousel } from '../components/sections/TestimonialsCarousel';

export function HomePage() {
  return (
    <>
      {/* 1. Immersive Interactive 3D Architectural Hero */}
      <Hero />

      {/* 2. The Living Workspace — Interactive Environment & Hotspots */}
      <LivingWorkspace />

      {/* 3. Redesigned Product Discovery Showcase */}
      <FeaturedProducts />

      {/* 4. Interactive Before & After Workspace Transformation */}
      <BeforeAfterTransform />

      {/* 5. Premium Editorial Brand Story */}
      <BrandStory />

      {/* 6. Engineering & Execution Protocol */}
      <Craftsmanship />

      {/* 7. 3D Workspace Configurator Showcase */}
      <DesignYourOwn />

      {/* 8. Verified Client Endorsements */}
      <TestimonialsCarousel />
    </>
  );
}
