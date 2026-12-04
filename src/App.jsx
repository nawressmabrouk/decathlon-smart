import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import AccessibilityPanel from './components/AccessibilityPanel';
import CartDrawer from './components/CartDrawer';
import FloatingAIAdvisor from './components/FloatingAIAdvisor';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import { useProductSelection } from './hooks/useProductSelection';
import { useAccessibility } from './hooks/useAccessibility';
import { useSpeech } from './hooks/useSpeech';
import { formatPrice } from './utils/formatters';

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'product'
  const [isA11yOpen, setIsA11yOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [pendingAIPrompt, setPendingAIPrompt] = useState('');
  const [cartItems, setCartItems] = useState([]);

  const {
    products,
    product,
    activeModel,
    activeSku,
    quantity,
    selectProduct,
    selectModel,
    selectSize,
    setQuantity,
  } = useProductSelection();

  const otherProduct = useMemo(
    () => products.find((p) => p.id !== product?.id) || null,
    [products, product]
  );

  const a11y = useAccessibility();
  const speech = useSpeech();

  const handleOpenProduct = (productId) => {
    speech.stop();
    selectProduct(productId);
    setCurrentView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProductFromNav = (productId) => {
    speech.stop();
    selectProduct(productId);
  };

  const handleOpenAI = (promptOrProductId) => {
    if (typeof promptOrProductId === 'string') {
      const matchedProduct = products.find((p) => p.id === promptOrProductId);
      if (matchedProduct) {
        selectProduct(matchedProduct.id);
      } else if (promptOrProductId.trim()) {
        setPendingAIPrompt(promptOrProductId);
      }
    }
    setIsAIOpen(true);
  };

  const handleAddToCart = (newItem) => {
    setCartItems((prev) => {
      const idx = prev.findIndex((i) => i.cartKey === newItem.cartKey);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + (newItem.quantity || 1),
        };
        return updated;
      }
      return [...prev, newItem];
    });
  };

  const handleUpdateCartQuantity = (cartKey, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: Math.min(20, nextQty) } : item
      )
    );
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0),
    [cartItems]
  );

  // Build dynamic audio summary for Web Speech API
  const audioSummaryText = useMemo(() => {
    if (currentView === 'home') {
      return 'Bienvenue sur Decathlon Smart : Every Product Has Its Own Experience. Choisissez entre les chaussettes de sport RS 100 et le vélo Gravel Van Rysel GRVL AF pour découvrir notre interface Caméléon et notre assistant IA.';
    }
    const price = formatPrice(activeSku?.price);
    const benefits = (product.productBenefits || [])
      .map((b) => `${b.productBenefitLabel} : ${b.productBenefitValue}`)
      .join('. ');
    return `${product.name}, marque ${product.brand}. Prix actuel : ${price}. Taille sélectionnée : ${activeSku?.size}. ${product.catchline} Atouts principaux : ${benefits}`;
  }, [currentView, product, activeSku]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        currentView={currentView}
        onNavigateHome={() => setCurrentView('home')}
        onNavigateProduct={() => setCurrentView('product')}
        products={products}
        selectedProduct={product}
        onSelectProduct={handleSelectProductFromNav}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onToggleA11y={() => setIsA11yOpen(true)}
        onOpenAI={handleOpenAI}
        a11ySettings={a11y.settings}
      />

      <div className="flex-1">
        {currentView === 'home' ? (
          <Home
            products={products}
            onOpenProduct={handleOpenProduct}
            onOpenAI={handleOpenAI}
          />
        ) : (
          <ProductPage
            product={product}
            otherProduct={otherProduct}
            activeModel={activeModel}
            activeSku={activeSku}
            quantity={quantity}
            onSelectModel={selectModel}
            onSelectSize={selectSize}
            onSetQuantity={setQuantity}
            onAddToCart={handleAddToCart}
            onSwitchProduct={handleOpenProduct}
            onOpenAI={handleOpenAI}
            speech={speech}
            audioSummaryText={audioSummaryText}
          />
        )}
      </div>

      <Footer
        onNavigateHome={() => setCurrentView('home')}
        onOpenAI={handleOpenAI}
      />

      <FloatingAIAdvisor
        isOpen={isAIOpen}
        onToggle={() => setIsAIOpen((v) => !v)}
        onClose={() => setIsAIOpen(false)}
        product={product}
        comparisonProduct={otherProduct}
        activeModel={activeModel}
        activeSku={activeSku}
        pendingPrompt={pendingAIPrompt}
        onConsumePendingPrompt={() => setPendingAIPrompt('')}
        speech={speech}
      />

      <AccessibilityPanel
        isOpen={isA11yOpen}
        onClose={() => setIsA11yOpen(false)}
        settings={a11y.settings}
        onToggleSimplified={a11y.toggleSimplified}
        onToggleHighContrast={a11y.toggleHighContrast}
        onSetFontSize={a11y.setFontSize}
        onResetAll={a11y.resetAll}
        speech={speech}
        audioSummaryText={audioSummaryText}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={(key) =>
          setCartItems((prev) => prev.filter((item) => item.cartKey !== key))
        }
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
