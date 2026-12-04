function officialProductData(product) {
  if (!product) return null;
  return {
    id: product.id,
    name: product.name,
    shortTitle: product.shortTitle,
    brand: product.brand,
    category: product.natureLabel,
    description: product.catchline,
    designedFor: product.designedFor,
    weight: product.weight,
    sports: (product.sports || [])
      .map((sport) => (typeof sport === 'string' ? sport : sport.sportLabel))
      .filter(Boolean),
    productBenefits: (product.productBenefits || []).map(({ productBenefitLabel, productBenefitValue }) => ({
      label: productBenefitLabel,
      value: productBenefitValue,
    })),
    functionalities: (product.functionalities || []).map(({ functionalityTitle, functionalityValue }) => ({
      title: functionalityTitle,
      detail: functionalityValue,
    })),
    characteristics: (product.structurationValues || [])
      .filter((item) => item.structurationValueLabel && !/non concerné/i.test(item.structurationValueLabel))
      .map(({ structurationTypeLabel, structurationValueLabel }) => ({
        label: structurationTypeLabel,
        value: structurationValueLabel,
      })),
    variants: (product.models || []).map((model) => ({
      modelId: model.modelId,
      name: model.webLabel,
      color: model.colorLabel || model.colors?.map((color) => color.colorLabel).join(', '),
      composition: model.composition,
      sizes: (model.skus || []).map((sku) => ({
        size: sku.size,
        price: sku.price,
        previousPrice: sku.previousPrice || null,
        discountRate: sku.discountRate || null,
        availableOnline: Boolean(sku.availableOnline ?? sku.availability),
      })),
    })),
    sizeGeometryMatrix: product.sizeGeometryMatrix || null,
    technicalSpecs: product.technicalSpecs || null,
    maintenance: product.maintenanceAdv,
    storage: product.storageAdv,
    usageRestriction: product.usageRestriction,
    warranty: product.guarantee,
    labTests: product.labTests,
    climateImpactKgCO2e: product.climateImpactKgCO2e,
    reviews: product.reviews,
  };
}

const TERM_TRANSLATIONS = {
  bike: {
    'Flare 16° & Reach 70mm': {
      beginner:
        'Un guidon légèrement évasé vers l’extérieur (16°) pour garder les bras détendus et le vélo facile à contrôler sur les graviers.',
      intermediate:
        'Cintre Alu 6061 T6 Ø31,8 mm avec flare de 16°, reach court de 70 mm et drop de 130 mm : compromis maniabilité tout-terrain et posture confort.',
      expert:
        'Cintre Alu 6061 T6 (Ø31,8 mm) · Flare 16° · Reach 70 mm · Drop 130 mm. Largeurs graduées par taille : XS 400 mm, S 420 mm, M/L 440 mm, XL 460 mm.',
    },
    'Mono-plateau 40T & Cassette 11/44T': {
      beginner:
        'Un seul plateau à l’avant et 12 vitesses à l’arrière : aucun réglage compliqué, vous passez les vitesses d’une seule main, même dans les côtes.',
      intermediate:
        'Transmission SRAM Apex 1×12 mécanique : plateau 40 dents associé à une cassette 11-44T pour grimper facilement sans dérailleur avant.',
      expert:
        'Groupe SRAM Apex 1×12 XPLR D1 : pédalier DUB WIDE 40T (manivelles 165/172,5/175 mm), cassette PG-1231 11/44T, chaîne 114 maillons, boîtier BSA 68 mm.',
    },
    'Freinage hydraulique Flatmount 160mm': {
      beginner:
        'Des freins très puissants et progressifs, faciles à doser d’un doigt même sous la pluie ou en descente sur chemin.',
      intermediate:
        'Freins hydrauliques SRAM Apex D1 Flatmount avec disques Paceline 160 mm Centerlock avant/arrière et plaquettes organiques.',
      expert:
        'Étriers hydrauliques SRAM Apex D1 Flatmount à actionnement simultané, disques Paceline 160 mm Centerlock AV/AR, garnitures Steel-backed organic.',
    },
    'Tubeless Ready (jante 27mm interne)': {
      beginner:
        'Les pneus Hutchinson Touareg 45 mm sont montés avec chambre à air, mais les roues permettent d’enlever la chambre plus tard pour rouler à plus basse pression.',
      intermediate:
        'Jantes Alu 6069 larges (27 mm interne) compatibles sans chambre à air avec les valves réf. 8551979 et le préventif réf. 8363393 (kit non fourni).',
      expert:
        'Jantes Alu 6069 (27 mm int. / 31,4 mm ext. / H 19 mm, 28 rayons, 1877 g), pneus Touareg 700×45c (590 g, 2,5–3,5 bar). Conversion Tubeless via réf. 8551979 & 8363393.',
    },
    'Axes traversants 12x100 / 12x142mm': {
      beginner:
        'Des axes de roue épais vissés directement dans le cadre : les roues restent parfaitement alignées et le vélo est plus rigide.',
      intermediate:
        'Axes traversants avant 12×100 mm et arrière 12×142 mm (pas M12×1.5) garantissant précision du freinage disque et rigidité latérale.',
      expert:
        'Standards traversants 12×100 mm (AV) et 12×142 mm (AR), filetage M12×1.5, moyeux Centerlock alignés pour étriers Flatmount.',
    },
    'Boîtier BSA 68mm DUB WIDE': {
      beginner:
        'La pièce centrale qui relie les pédales au cadre utilise un format fileté standard très fiable et facile à entretenir en atelier.',
      intermediate:
        'Boîtier fileté BSA 68 mm SRAM DUB ROAD WIDE : excellente étanchéité face à la boue et maintenance simplifiée sans outillage propriétaire presse-fit.',
      expert:
        'Boîtier fileté BSA 68 mm SRAM DUB ROAD WIDE couplé au pédalier 40T DUB WIDE, facilitant le dégagement pneu 50 mm et la réparabilité long terme.',
    },
  },
  socks: {
    'La bouclette': {
      beginner:
        'Des zones de tissu plus moelleuses placées sous le talon, les orteils et la plante du pied pour amortir chaque appui et limiter les ampoules.',
      intermediate:
        'Maillage bouclette localisé sous les 3 zones d’appui principales (talon, orteils, plante) pour combiner amorti coton et résistance à l’usure.',
      expert:
        'Tricotage bouclette densifié aux zones de friction (talon, pointe, voûte plantaire) sur base fine mi-mollet 79% coton / 18% polyester / 2% polyamide / 1% élasthanne.',
    },
    '79% Coton & 1% Élasthanne': {
      beginner:
        'Beaucoup de coton doux (79%) pour le confort dès qu’on les enfile, avec une touche d’élasthanne (1%) pour qu’elles ne glissent pas dans la chaussure.',
      intermediate:
        '79% coton pour la douceur, 18% polyester pour évacuer l’humidité, 2% polyamide pour la robustesse et 1% élasthanne pour le maintien mi-mollet.',
      expert:
        'Composition exacte : 79,0% Coton (confort), 18,0% Polyester (transfert d’humidité), 2,0% Polyamide (abrasion), 1,0% Élasthanne (élasticité tige formée). Poids fiche : 0,112 kg.',
    },
    'Renforts talon & pointe': {
      beginner:
        'Les endroits qui s’abîment le plus vite dans les baskets sont épaissis pour que vos 3 paires durent plus longtemps.',
      intermediate:
        'Zonage renforcé talon/pointe optimisé pour les démarrages et freinages latéraux sur court (tennis, padel, badminton).',
      expert:
        'Renforts structurels talon & pointe validés pour pratique faible intensité, couverts par garantie commerciale 1 an et tests abrasion Decathlon.',
    },
    "Tests d'abrasion labo": {
      beginner:
        'Chaque modèle est testé en laboratoire et sur de vrais terrains pour vérifier qu’il résiste bien aux frottements et aux lavages.',
      intermediate:
        'Validation double : tests labo (toxicologie, UV, abrasion, vieillissement accéléré, lavages répétés) + tests terrain en jeu réel.',
      expert:
        'Protocole Artengo : tests toxicologiques, tenue UV, abrasion mécanique, vieillissement accéléré, cycles de lavage répétés (40°C max) + validation terrain.',
    },
  },
};

function getStrengthsAndLimits(product) {
  const isBike = product.themeKey === 'bike';
  if (isBike) {
    return {
      pros: [
        'Transmission SRAM Apex 1×12 (40T / 11-44T) fiable et adaptée au dénivelé',
        'Freinage hydraulique Flatmount 160 mm + fourche carbone avec 3 inserts bikepacking',
        'Dégagement pneus jusqu’à 50 mm (livré en 700×45c Hutchinson Touareg)',
        'Boîte complète prête à rouler (clé dynamométrique, éclairages AV/AR, sonnette, cales)',
      ],
      cons: [
        'Fourche et châssis rigides, sans suspension ni assistance électrique',
        'Charge maximale limitée à 110 kg (cycliste + chargement)',
        'Livré en chambre à air & pédales plates (kit tubeless réf. 8551979/8363393 et pédales auto en option)',
      ],
    };
  }
  return {
    pros: [
      '79% coton doux avec bouclette ciblée sous le talon, les orteils et la plante',
      'Lot économique de 3 paires (3,79 € à 3,99 € en ligne, 3,00 € en fin de série noir)',
      'Validées sur 9 sports de raquette avec tests labo abrasion & lavages répétés',
    ],
    cons: [
      'Conçues pour une intensité faible / pratique débutante (épaisseur fine)',
      'Coloris noir classique (réf. 962376) et taille 43/46 blanc (8488911) épuisés en ligne',
      'Garantie commerciale 1 an, lavage délicat 40°C max sans repassage',
    ],
  };
}

function getStructuredInsights(product, activeModel, activeSku) {
  const isBike = product.themeKey === 'bike';
  if (isBike) {
    return [
      { label: 'Transmission', value: 'SRAM Apex 1×12', tone: 'cobalt' },
      { label: 'Poids taille M', value: '10,88 kg', tone: 'navy' },
      { label: 'Charge max', value: '110 kg total', tone: 'indigo' },
      { label: 'Note vérifiée', value: `${product.reviews?.notation}/5 (${product.reviews?.count} avis)`, tone: 'cobalt' },
    ];
  }
  const price = activeSku?.price ?? 3.99;
  const perPair = (price / 3).toFixed(2).replace('.', ',');
  return [
    { label: 'Matière', value: '79% Coton', tone: 'cobalt' },
    { label: 'Prix / paire', value: `${perPair} €`, tone: 'indigo' },
    { label: 'Impact CO2e', value: '1,45 kg / lot', tone: 'navy' },
    { label: 'Note vérifiée', value: `${product.reviews?.notation}/5 (${product.reviews?.count?.toLocaleString('fr-FR')} avis)`, tone: 'cobalt' },
  ];
}

function buildFollowUps(product, task) {
  const isBike = product.themeKey === 'bike';
  if (isBike) {
    const base = [
      'Quelle taille choisir pour 178 cm ?',
      'Comment passer les roues en Tubeless ?',
      'Quelles limites pour le bikepacking ?',
      'Comparer avec le mode Textile RS 100',
    ];
    return base.filter((_, idx) => (task === 'size' ? idx !== 0 : true)).slice(0, 3);
  }
  const base = [
    'Quelle différence entre les 4 coloris ?',
    'Est-ce adapté au padel intensif ?',
    'Comment choisir entre 39/42 et 43/46 ?',
  ];
  return base.slice(0, 3);
}

function localResponse({
  task,
  product,
  comparisonProduct,
  activeModel,
  activeSku,
  level = 'intermediate',
  term = '',
  need = '',
  message = '',
}) {
  const isBike = product.themeKey === 'bike';
  const data = officialProductData(product);
  const insights = getStructuredInsights(product, activeModel, activeSku);
  const followUps = buildFollowUps(product, task);

  // 1. Level-adapted product explanation (ultra-concise visual bullets)
  if (task === 'rewrite') {
    if (isBike) {
      const byLevel = {
        beginner:
          `Gravel polyvalent & accessible (1 149,99 € · -14%)\n• Pneus 45 mm stables sur route & chemins\n• 12 vitesses simples (1 seul plateau)\n• Freins hydrauliques progressifs 160 mm\n• Prêt à rouler : pédales, éclairages & clé inclus`,
        intermediate:
          `Alu 6061 DB + Fourche Carbone · 10,88 kg (M)\n• Transmission SRAM Apex 1×12 (40T / 11-44T)\n• Freinage Flatmount 160 mm Centerlock\n• Roues 6069 Tubeless Ready · max 50 mm\n• Charge max 110 kg · sans suspension`,
        expert:
          `Châssis Alu 6061 DB (1870 g M) · Fourche carbone 3 inserts\n• SRAM Apex 1×12 XPLR · PG-1231 11/44T · BSA 68 mm\n• Jantes 6069 (27 mm int., 1877 g) · 12×100 / 12×142 mm\n• Cintre flare 16° (reach 70, drop 130) · ISO 4210`,
      };
      return { text: byLevel[level] || byLevel.intermediate, insights, followUps };
    }

    const byLevel = {
      beginner:
        `Lot de 3 paires coton doux (dès 3,79 €)\n• 79% coton confortable dès l'enfilage\n• Bouclette amortissante talon & orteils\n• 1% élasthanne : zéro glissement`,
      intermediate:
        `RS 100 Mi-mollet · 9 sports de raquette\n• 79% Coton · 18% Polyester · 2% Polyamide · 1% Élasthanne\n• Renforts bouclettes anti-frottements\n• 1,45 kg CO2e / lot · 4,76/5 (6 927 avis)`,
      expert:
        `Artengo RS 100 (0,112 kg) · Intensité faible\n• Maille fine : 79% CO / 18% PES / 2% PA / 1% EL\n• Bouclette ciblée talon, pointe, plante\n• Tests labo UV, abrasion & lavages 40°C`,
    };
    return { text: byLevel[level] || byLevel.intermediate, insights, followUps };
  }

  // 2. Technical translator
  if (task === 'vocab') {
    const dict = isBike ? TERM_TRANSLATIONS.bike : TERM_TRANSLATIONS.socks;
    if (dict[term]?.[level]) {
      return { text: `${term}\n\n${dict[term][level]}`, insights, followUps };
    }
    const match =
      data.productBenefits.find((b) => b.label.toLowerCase() === term.toLowerCase()) ||
      data.characteristics.find((c) => c.label.toLowerCase() === term.toLowerCase());
    return {
      text: match
        ? `${match.label} : ${match.value}`
        : `Le terme « ${term} » n'est pas détaillé au-delà des spécifications officielles pour ${product.shortTitle}.`,
      insights,
      followUps,
    };
  }

  // 3. Review intelligence
  if (task === 'reviews') {
    const { pros, cons } = getStrengthsAndLimits(product);
    return {
      text: `Note officielle vérifiée : ${product.reviews.notation}/5 sur ${Number(product.reviews.count).toLocaleString('fr-FR')} avis clients.\n\nTransparence des données : le JSON source fournit uniquement la note globale et le volume d'avis (aucun verbatim ni note par sous-critère).\n\nForces objectives issues de la fiche :\n${pros.map((p) => `• ${p}`).join('\n')}\n\nLimites & points d'attention :\n${cons.map((c) => `• ${c}`).join('\n')}`,
      insights,
      prosCons: { pros, cons },
      followUps,
    };
  }

  // 4. Contextual fit & recommendation
  if (task === 'recommend') {
    const lower = (need || '').toLowerCase();
    if (isBike) {
      const weightMatch = lower.match(/(\d{2,3})\s*kg/);
      const overMax = weightMatch && Number(weightMatch[1]) > 110;
      const extremeMtb = /vtt|saut|descente engag|enduro|dh/.test(lower);
      const electric = /électrique|moteur|assistance|vae/.test(lower);

      let verdict = 'Excellente adéquation';
      let reason =
        'Le GRVL AF est conçu pour les sorties gravel régulières, le cyclotourisme et le bikepacking léger (3 inserts fourche, pneus 700×45c jusqu’à 50 mm, SRAM Apex 1×12).';

      if (overMax) {
        verdict = 'Contrainte technique détectée (Charge max 110 kg)';
        reason = `Attention : votre besoin mentionne ${weightMatch[1]} kg alors que la restriction officielle du GRVL AF fixe la charge maximale cycliste + chargement à 110 kg.`;
      } else if (extremeMtb) {
        verdict = 'Adéquation partielle — Usage hors programme';
        reason =
          'Le GRVL AF possède une fourche rigide carbone sans suspension : parfait pour chemins, graviers, sous-bois et rocaille modérée, mais inadapté aux sauts ou descentes VTT engagées.';
      } else if (electric) {
        verdict = 'Non compatible — Sans assistance électrique';
        reason = 'La fiche officielle précise que ce modèle est musculaire (sans assistance électrique ni batterie).';
      }

      return {
        text: `${verdict}\n\nBesoin analysé : « ${need} ».\n${reason}\n\nQuestion pour affiner : Quelle est votre taille en cm (entre 154 et 200+ cm) et roulez-vous plutôt chargé en bikepacking ou léger ?`,
        insights,
        recommendationCard: { verdict, need, productTitle: product.shortTitle },
        followUps,
      };
    }

    const highIntensity = /marathon|ultra|trail intensif|compétition|intensif/.test(lower);
    let verdict = 'Très bonne adéquation';
    let reason =
      'Parfaites pour le tennis loisir, le padel, le badminton ou le quotidien sportif à intensité faible grâce au 79% coton et aux renforts bouclettes.';
    if (highIntensity) {
      verdict = 'Usage conseillé plus technique';
      reason =
        'La fiche officielle classe les RS 100 pour un niveau débutant et une « intensité faible ». Pour un effort intensif prolongé, un modèle technique spécifique à évacuation renforcée sera plus adapté.';
    }
    return {
      text: `${verdict}\n\nBesoin analysé : « ${need} ».\n${reason}\n\nQuestion pour affiner : Quelle est votre pointure habituelle (entre 35 et 46) et préférez-vous le lot Blanc Ultra (3,99 €) ou Noir Fumé (3,99 €) ?`,
      insights,
      recommendationCard: { verdict, need, productTitle: product.shortTitle },
      followUps,
    };
  }

  // 5. Intelligent comparison (Bike vs Socks OR Variant Matrix)
  if (task === 'compare') {
    const other = comparisonProduct;
    if (other) {
      const comparisonRows = [
        { metric: 'Univers Caméléon', current: product.natureLabel, other: other.natureLabel },
        {
          metric: 'Prix en ligne',
          current: isBike ? '1 149,99 € (-14%)' : '3,79 € – 3,99 € / lot de 3',
          other: isBike ? '3,79 € – 3,99 € / lot de 3' : '1 149,99 € (-14%)',
        },
        { metric: 'Poids fiche', current: product.weight, other: other.weight },
        {
          metric: 'Niveau visé',
          current: isBike ? 'Confirmé' : 'Débutant / Tous niveaux (faible intensité)',
          other: isBike ? 'Débutant / Tous niveaux (faible intensité)' : 'Confirmé',
        },
        {
          metric: 'Note clients',
          current: `${product.reviews.notation}/5 (${product.reviews.count} avis)`,
          other: `${other.reviews.notation}/5 (${other.reviews.count} avis)`,
        },
      ];
      return {
        text: `Comparaison vérifiée entre ${product.shortTitle} et ${other.shortTitle} : deux extrêmes du catalogue Decathlon illustrant l'adaptation totale de l'interface Caméléon.`,
        insights,
        comparisonRows,
        followUps,
      };
    }
  }

  // 6. Smart size guidance
  if (task === 'size') {
    if (isBike) {
      return {
        text: `Grille officielle Van Rysel GRVL AF :\n• XS : 154–165 cm (10,50 kg)\n• S : 165–173 cm (10,70 kg)\n• M : 173–180 cm (10,88 kg)\n• L : 180–188 cm (10,95 kg)\n• XL : 188–200 cm (10,98 kg)\n• XXL : SKU 4661273 disponible (cotes non précisées dans la fiche)\n\nRègle officielle : entre 2 tailles, choisissez la plus petite pour plus de confort et de maniabilité.`,
        insights,
        followUps,
      };
    }
    return {
      text: `Pointures officielles des chaussettes RS 100 : 35/38, 39/42 et 43/46.\n\nAucune table de conversion en centimètres n'est fournie dans le JSON officiel : fiez-vous à votre pointure EU habituelle (le 1% d'élasthanne assure l'ajustement). Attention : en coloris Blanc classique (réf. 8488911), la taille 43/46 est indisponible en ligne.`,
      insights,
      followUps,
    };
  }

  // 7. Contextual recommendations
  if (task === 'accessories') {
    if (isBike) {
      return {
        text: `Équipements compatibles mentionnés dans la fiche officielle du GRVL AF :\n• Conversion Tubeless : valves réf. 8551979 + liquide préventif réf. 8363393 (jantes Alu 6069 déjà Tubeless Ready).\n• Protection bikepacking : stickers transparents cadre réf. 8486947.\n• Pédales automatiques : conseillées dans la notice boîte pour exploiter pleinement le vélo (pédales plates incluses).\n• Porte-bidons / sacoches : 3 inserts latéraux sur fourche carbone + fixations garde-boue/porte-bagages.\n(Prix accessoires non inclus dans le JSON vélo.)`,
        insights,
        followUps,
      };
    }
    return {
      text: `Compléments cohérents avec la fiche des RS 100 :\n• Autres coloris disponibles en ligne : Blanc Ultra (3,99 €, toutes tailles) et Noir Fumé (3,99 €, toutes tailles).\n• Pratique raquettes : chaussures adaptées aux 9 sports compatibles (Tennis, Padel, Badminton, Squash, Pickleball...).\n(Aucun prix d'accessoire tiers n'est inclus dans le JSON chaussettes.)`,
      insights,
      followUps,
    };
  }

  // 8. Conversational Chat & Discovery
  const q = (message || need || '').toLowerCase();
  if (/taille|size|cm|pointure|mesure|17|18|16|19|xs|xl/.test(q)) {
    const heightHit = q.match(/\b(1[5-9]\d|20\d)\b/);
    if (isBike && heightHit) {
      const h = Number(heightHit[1]);
      const match =
        h < 165 ? 'XS (154–165 cm)' : h < 173 ? 'S (165–173 cm)' : h < 180 ? 'M (173–180 cm)' : h < 188 ? 'L (180–188 cm)' : h <= 200 ? 'XL (188–200 cm)' : 'XXL (SKU 4661273)';
      return {
        text: `Pour une stature de ${h} cm, la plage officielle Van Rysel correspond à la taille ${match}.\n\nRègle officielle : si vous êtes à la frontière entre deux tailles (ex. 165, 173, 180 ou 188 cm), la taille inférieure offre une posture plus confortable et maniable sur graviers.`,
        insights,
        followUps,
      };
    }
    return localResponse({ task: 'size', product, comparisonProduct, activeModel, activeSku, level });
  }
  if (/avis|review|note|qualité|défaut|limite|avantage/.test(q)) {
    return localResponse({ task: 'reviews', product, comparisonProduct, activeModel, activeSku, level });
  }
  if (/compar|différence|vs|autre/.test(q)) {
    return localResponse({ task: 'compare', product, comparisonProduct, activeModel, activeSku, level });
  }
  if (/tubeless|accessoire|sacoche|pédale|bikepacking|valve|bidon/.test(q)) {
    return localResponse({ task: 'accessories', product, comparisonProduct, activeModel, activeSku, level });
  }
  if (/color|couleur|noir|blanc|stock|prix/.test(q)) {
    if (!isBike) {
      return {
        text: `4 coloris officiels pour les RS 100 :\n• Blanc Ultra (8795952) : 3,99 € — 35/38, 39/42, 43/46 en stock en ligne.\n• Noir Fumé (8795951) : 3,99 € — 35/38, 39/42, 43/46 en stock en ligne.\n• Blanc (8488911) : 3,79 € — 35/38 et 39/42 en stock (43/46 indisponible).\n• Noir fin de série (962376) : 3,00 € — épuisé en ligne.`,
        insights,
        followUps,
      };
    }
    return {
      text: `Le Van Rysel GRVL AF Beige Crème (réf. 8766974) est proposé en promotion à 1 149,99 € (-14% par rapport au prix précédent de 1 349,99 €) sur les 6 tailles XS à XXL en stock en ligne.`,
      insights,
      followUps,
    };
  }
  if (/entretien|lavage|garantie|co2|impact|durable|répar/.test(q)) {
    return {
      text: isBike
        ? `Durabilité & Entretien GRVL AF :\n• Garantie : cadre garanti à vie, fourche carbone 5 ans, peinture & composants 2 ans.\n• Entretien : proscrire le jet haute pression, essuyer après lavage, lubrifier la transmission SRAM Apex et vérifier la pression (2,5–3,5 bar).\n• Standards ouverts BSA 68 mm / Flatmount / axes 12 mm facilitant la réparation.`
        : `Durabilité & Impact RS 100 :\n• Empreinte carbone vérifiée : 1,45 kg CO2e (dont 0,44 kg usage, 0,038 kg transport, 0,014 kg fin de vie).\n• Lavage délicat à 40°C max, sans repassage ni blanchiment. Garantie commerciale 1 an.`,
      insights,
      followUps,
    };
  }

  // Dynamic match against technical terms or functionalities
  const matchingTerm = (product.technicalTerms || []).find((t) =>
    q.includes(t.term.split(' ')[0].toLowerCase())
  );
  if (matchingTerm) {
    return localResponse({
      task: 'vocab',
      product,
      comparisonProduct,
      activeModel,
      activeSku,
      level,
      term: matchingTerm.term,
    });
  }

  if (q && q.length > 4) {
    return localResponse({
      task: 'recommend',
      product,
      comparisonProduct,
      activeModel,
      activeSku,
      level,
      need: message || need,
    });
  }

  return localResponse({ task: 'rewrite', product, comparisonProduct, activeModel, activeSku, level });
}

export async function runSmartAI({
  task,
  product,
  comparisonProduct = null,
  activeModel = null,
  activeSku = null,
  level = 'intermediate',
  term = '',
  need = '',
  message = '',
  conversationHistory = [],
}) {
  const officialData = officialProductData(product);
  const compData = comparisonProduct ? officialProductData(comparisonProduct) : null;
  const fallback = localResponse({
    task,
    product,
    comparisonProduct,
    activeModel,
    activeSku,
    level,
    term,
    need,
    message,
  });

  try {
    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        task,
        product: officialData,
        comparisonProduct: compData,
        activeModel: activeModel
          ? { name: activeModel.webLabel, color: activeModel.colorLabel }
          : null,
        activeSku: activeSku
          ? {
              size: activeSku.size,
              price: activeSku.price,
              availableOnline: activeSku.availableOnline,
            }
          : null,
        level,
        term,
        need,
        message,
        conversationHistory,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.mode === 'groq' && data.text) {
        return {
          mode: 'groq',
          provider: data.provider,
          text: data.text,
          insights: fallback.insights,
          followUps: fallback.followUps,
          comparisonRows: fallback.comparisonRows,
          prosCons: fallback.prosCons,
          recommendationCard: fallback.recommendationCard,
        };
      }
    }
  } catch {
    // Graceful grounded fallback when optional Groq backend is offline
  }

  await new Promise((resolve) => setTimeout(resolve, 260));

  return {
    mode: 'demo',
    provider: 'Mode Démo Local · Fiche officielle vérifiée',
    ...fallback,
  };
}
