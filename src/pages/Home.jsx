import React from 'react';
import Hero from '../components/Hero';
import ProductSelector from '../components/ProductSelector';

export default function Home({ products, onOpenProduct, onOpenAI }) {
  return (
    <main id="main-content">
      <Hero products={products} onOpenProduct={onOpenProduct} onOpenAI={onOpenAI} />
      <ProductSelector products={products} onOpenProduct={onOpenProduct} />
    </main>
  );
}
