import React from 'react';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import ProductSection from '../components/ProductSection';
import SaleBanner from '../components/SaleBanner';
import FeatureCards from '../components/FeatureCards';
import { featuredProducts, newArrivals } from '../data/products';

export default function Home() {
  return (
    <main>
      <Hero />
      <CategorySection />
      
      <ProductSection 
        title="Featured Products" 
        subtitle="Handpicked by our fashion experts"
        badge="Top Picks"
        products={featuredProducts.slice(0, 8)} 
        viewAllLink="/shop?filter=featured" 
      />
      
      <SaleBanner />
      
      <ProductSection 
        title="New Arrivals" 
        subtitle="The latest styles just added to our collection"
        badge="Fresh Fits"
        products={newArrivals.slice(0, 8)} 
        viewAllLink="/shop?filter=new" 
      />
      
      <FeatureCards />
    </main>
  );
}
