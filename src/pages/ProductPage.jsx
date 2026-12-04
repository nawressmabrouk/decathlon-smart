import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductHeader from '../components/ProductHeader';
import CategoryDeepDive from '../components/CategoryDeepDive';
import SizeGuide from '../components/SizeGuide';
import AccessoryRecommendations from '../components/AccessoryRecommendations';
import SecondLife from '../components/SecondLife';
import Repairability from '../components/Repairability';
import SmartDescriptionAI from '../components/SmartDescriptionAI';

export default function ProductPage({
  product,
  otherProduct,
  activeModel,
  activeSku,
  quantity,
  onSelectModel,
  onSelectSize,
  onSetQuantity,
  onAddToCart,
  onSwitchProduct,
  onOpenAI,
  speech,
  audioSummaryText,
}) {
  const isBike = product.themeKey === 'bike';
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAddMainProduct = () => {
    onAddToCart({
      cartKey: `${product.id}-${activeModel?.modelId}-${activeSku?.size}`,
      id: product.id,
      name: activeModel?.webLabel || product.name,
      meta: `Taille ${activeSku?.size} • ${activeModel?.colorLabel || ''}`,
      price: activeSku?.price || 0,
      quantity,
      image: activeModel?.images?.[0],
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const scrollToSizeGuide = () => {
    const el = document.getElementById('smart-size-guide');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main
      id="main-content"
      className={`min-h-screen transition-colors duration-500 ${
        isBike ? 'bg-[#F4F5FE] text-decathlon-navy' : 'bg-[#F8F8FE] text-decathlon-navy'
      }`}
    >
      <motion.div
        key={product.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* LEVEL 1: Caméléon 3D Stage & Dynamic Buybox */}
        <ProductHeader
          product={product}
          activeModel={activeModel}
          activeSku={activeSku}
          quantity={quantity}
          onSelectModel={onSelectModel}
          onSelectSize={onSelectSize}
          onSetQuantity={onSetQuantity}
          onAddToCart={handleAddMainProduct}
          onScrollToSizeGuide={scrollToSizeGuide}
          onAskAI={onOpenAI}
          speech={speech}
          audioSummaryText={audioSummaryText}
          addedFeedback={addedFeedback}
        />

        {/* CAMÉLÉON SECTION ARCHITECTURE (Distinct Order & Modules per Category) */}
        <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          {isBike ? (
            <>
              <CategoryDeepDive
                product={product}
                activeModel={activeModel}
                activeSize={activeSku?.size}
              />
              <SizeGuide
                product={product}
                activeModel={activeModel}
                activeSize={activeSku?.size}
                onApplySize={onSelectSize}
              />
              <SmartDescriptionAI
                product={product}
                comparisonProduct={otherProduct}
                activeModel={activeModel}
                activeSku={activeSku}
                speech={speech}
                onOpenFloatingAI={onOpenAI}
              />
              <AccessoryRecommendations
                product={product}
                activeModel={activeModel}
                otherProduct={otherProduct}
                onSwitchProduct={onSwitchProduct}
              />
              <Repairability product={product} />
              <SecondLife product={product} />
            </>
          ) : (
            <>
              <CategoryDeepDive
                product={product}
                activeModel={activeModel}
                activeSize={activeSku?.size}
              />
              <SmartDescriptionAI
                product={product}
                comparisonProduct={otherProduct}
                activeModel={activeModel}
                activeSku={activeSku}
                speech={speech}
                onOpenFloatingAI={onOpenAI}
              />
              <SizeGuide
                product={product}
                activeModel={activeModel}
                activeSize={activeSku?.size}
                onApplySize={onSelectSize}
              />
              <AccessoryRecommendations
                product={product}
                activeModel={activeModel}
                otherProduct={otherProduct}
                onSelectModel={onSelectModel}
                onAddToCart={onAddToCart}
                onSwitchProduct={onSwitchProduct}
              />
              <SecondLife product={product} />
              <Repairability product={product} />
            </>
          )}
        </div>
      </motion.div>
    </main>
  );
}
