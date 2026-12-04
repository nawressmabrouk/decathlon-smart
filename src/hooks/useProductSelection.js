import { useState, useMemo, useCallback } from 'react';
import productsData from '../data/products.json';
import { getPrimaryModel, getBestSkuForModel } from '../utils/formatters';

export function useProductSelection() {
  const products = productsData.products;
  const [selectedProductId, setSelectedProductId] = useState(products[0].id);

  const product = useMemo(
    () => products.find((p) => p.id === selectedProductId) || products[0],
    [products, selectedProductId]
  );

  // Per-product model & size memory
  const [selectionsByProduct, setSelectionsByProduct] = useState(() => {
    const initial = {};
    for (const p of products) {
      const model = getPrimaryModel(p);
      const sku = getBestSkuForModel(model);
      initial[p.id] = {
        modelId: model?.modelId,
        size: sku?.size,
        quantity: 1,
      };
    }
    return initial;
  });

  const currentSelection = selectionsByProduct[product.id] || {};

  const activeModel = useMemo(() => {
    return (
      product.models.find((m) => m.modelId === currentSelection.modelId) ||
      getPrimaryModel(product)
    );
  }, [product, currentSelection.modelId]);

  const activeSku = useMemo(() => {
    return getBestSkuForModel(activeModel, currentSelection.size);
  }, [activeModel, currentSelection.size]);

  const selectProduct = useCallback((id) => {
    setSelectedProductId(id);
  }, []);

  const selectModel = useCallback(
    (modelId) => {
      const targetModel = product.models.find((m) => m.modelId === modelId);
      const bestSku = getBestSkuForModel(targetModel, currentSelection.size);
      setSelectionsByProduct((prev) => ({
        ...prev,
        [product.id]: {
          ...prev[product.id],
          modelId,
          size: bestSku?.size || prev[product.id]?.size,
        },
      }));
    },
    [product, currentSelection.size]
  );

  const selectSize = useCallback(
    (size) => {
      setSelectionsByProduct((prev) => ({
        ...prev,
        [product.id]: {
          ...prev[product.id],
          size,
        },
      }));
    },
    [product.id]
  );

  const setQuantity = useCallback(
    (qty) => {
      const safeQty = Math.max(1, Math.min(10, Number(qty) || 1));
      setSelectionsByProduct((prev) => ({
        ...prev,
        [product.id]: {
          ...prev[product.id],
          quantity: safeQty,
        },
      }));
    },
    [product.id]
  );

  return {
    products,
    product,
    activeModel,
    activeSku,
    quantity: currentSelection.quantity || 1,
    selectProduct,
    selectModel,
    selectSize,
    setQuantity,
  };
}
