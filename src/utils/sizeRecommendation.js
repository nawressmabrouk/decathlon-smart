/**
 * Computes a strictly grounded size recommendation from verified Decathlon product datasheets.
 */

export function recommendSocksSize({ euSize = 40, fitPreference = 'standard' }) {
  const effectiveEu = Math.max(35, Math.min(46, Math.round(Number(euSize) || 40)));

  if (effectiveEu <= 38) {
    if (effectiveEu === 38 && fitPreference === 'relaxed') {
      return {
        recommendedSize: '39/42',
        confidence: 'Confort souple (charnière 38 EU)',
        explanation:
          "À 38 EU avec préférence pour un chaussant souple, le lot 39/42 offre plus d'aisance aux orteils tout en conservant le maintien assuré par le 1% d'élasthanne.",
      };
    }
    return {
      recommendedSize: '35/38',
      confidence: 'Correspondance directe',
      explanation: `Pour une pointure ${effectiveEu} EU, la taille officielle 35/38 épouse la forme du pied et aligne les renforts bouclettes sous le talon, les orteils et la plante.`,
    };
  }

  if (effectiveEu <= 42) {
    if (effectiveEu === 42 && fitPreference === 'relaxed') {
      return {
        recommendedSize: '43/46',
        confidence: 'Confort souple (charnière 42 EU)',
        explanation:
          "À 42 EU avec préférence souple, le lot 43/46 réduit la tension sur l'avant-pied tout en conservant la tige mi-mollet.",
      };
    }
    return {
      recommendedSize: '39/42',
      confidence: 'Correspondance directe',
      explanation: `Pour une pointure ${effectiveEu} EU, le lot 39/42 positionne idéalement la tige formée (79% coton, 1% élasthanne) et les zones bouclettes anti-irritations.`,
    };
  }

  return {
    recommendedSize: '43/46',
    confidence: 'Correspondance directe',
    explanation: `Pour une pointure ${effectiveEu} EU, la taille 43/46 assure un maintien mi-mollet adapté sans sur-tension des renforts talon et pointe.`,
  };
}

export function recommendBikeSize({
  heightCm = 176,
  ridingStyle = 'comfort',
  geometryMatrix = [],
}) {
  const height = Math.max(150, Math.min(210, Number(heightCm) || 176));

  // Official velo.json height brackets
  const boundaries = [
    { size: 'XS', min: 154, max: 165 },
    { size: 'S', min: 165, max: 173 },
    { size: 'M', min: 173, max: 180 },
    { size: 'L', min: 180, max: 188 },
    { size: 'XL', min: 188, max: 200 },
    { size: 'XXL', min: 200, max: 215 },
  ];

  const exactBoundary = boundaries.find((b, idx) => idx > 0 && idx < 5 && Math.abs(height - b.min) <= 1);
  let chosen =
    height < 154
      ? boundaries[0]
      : boundaries.find((b) => height >= b.min && height < b.max) || boundaries[boundaries.length - 1];

  let boundaryNote = '';

  if (height < 154) {
    boundaryNote =
      'Votre stature est légèrement inférieure au seuil officiel XS (154–165 cm) ; la taille XS reste la plus compacte disponible (cintre 400 mm, potence 60 mm).';
  } else if (height >= 200) {
    chosen = boundaries[5];
    boundaryNote =
      'La taille XXL (SKU 4661273) est disponible à la commande pour les statures supérieures à 200 cm. Les cotes détaillées XXL ne sont pas précisées dans la fiche officielle.';
  } else if (exactBoundary) {
    const smallerIdx = Math.max(0, boundaries.indexOf(exactBoundary) - 1);
    const smaller = boundaries[smallerIdx];
    if (ridingStyle === 'comfort') {
      chosen = smaller;
      boundaryNote = `Règle officielle Van Rysel : entre deux tailles (${smaller.size} et ${exactBoundary.size}), privilégiez la plus petite (${smaller.size}) pour une position plus confortable et plus maniable sur chemins gravel.`;
    } else {
      chosen = exactBoundary;
      const stem = geometryMatrix.find((g) => g.size === exactBoundary.size)?.stemMm;
      boundaryNote = `À la charnière ${smaller.size}/${exactBoundary.size}, la taille ${exactBoundary.size} offre un poste légèrement plus allongé${stem ? ` (potence ${stem} mm)` : ''} pour privilégier la stabilité à haute vitesse.`;
    }
  } else {
    boundaryNote = `Votre stature (${height} cm) correspond directement à la plage officielle Van Rysel ${chosen.size} (${chosen.min}–${chosen.max} cm).`;
  }

  const geo = geometryMatrix.find((g) => g.size === chosen.size) || geometryMatrix[2] || null;

  return {
    recommendedSize: chosen.size,
    confidence: exactBoundary ? 'Charnière (2 tailles possibles)' : 'Plage officielle directe',
    explanation: boundaryNote,
    geometry: geo,
  };
}
