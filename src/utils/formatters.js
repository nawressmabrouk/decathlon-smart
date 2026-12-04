export function formatPrice(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—';
  }
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(Number(value));
}

export function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '').trim();
}

export function getPrimaryModel(product) {
  if (!product?.models?.length) return null;
  const available = product.models.find((m) => m.isModelAvailable && m.images?.length);
  return available || product.models[0];
}

export function getBestSkuForModel(model, selectedSize) {
  if (!model?.skus?.length) return null;
  if (selectedSize) {
    const match = model.skus.find((s) => s.size === selectedSize);
    if (match) return match;
  }
  return model.skus.find((s) => s.availableOnline) || model.skus[0];
}
