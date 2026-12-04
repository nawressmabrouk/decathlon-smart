const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';

const LEVEL_GUIDANCE = {
  beginner:
    'Beginner athlete: explain concepts in simple, friendly everyday language focusing on practical comfort, confidence, and concrete benefits without unexplained jargon.',
  intermediate:
    'Intermediate athlete: balance practical riding/playing benefits with clear technical explanations and real verified figures from the datasheet.',
  expert:
    'Expert athlete: deliver sharp engineering and material analysis referencing exact specs, dimensions, weights, standards, and SKUs from the verified JSON.',
};

function buildPrompt({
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
  const safeLevel = LEVEL_GUIDANCE[level] || LEVEL_GUIDANCE.intermediate;
  const serializedSpecs = JSON.stringify(product, null, 2);
  const selectedContext = activeModel
    ? `Currently viewed variant: ${activeModel.name || activeModel.color || ''} | Size: ${activeSku?.size || 'N/A'} | Price: ${activeSku?.price ?? 'N/A'} EUR | Online stock: ${activeSku?.availableOnline ? 'Available' : 'Unavailable'}`
    : '';

  const baseSystem = `You are DECATHLON AI — Your Smart Sports Advisor.
STRICT GROUNDING RULES:
1. Use ONLY the verified product JSON data provided below. NEVER invent specifications, numbers, materials, weights, prices, availability, or customer reviews not present in the JSON.
2. If a requested detail is not in the JSON, explicitly state that it is not specified in the official datasheet.
3. Keep responses ULTRA-CONCISE, visual, and scannable (max ~95 words, max 4 short bullet points, zero long paragraphs). Match the user's language (French or English, defaulting to clear French while keeping exact Decathlon product names).
4. Adapt tone and technical depth strictly to: ${safeLevel}
${selectedContext}`;

  if (task === 'rewrite') {
    return {
      system: baseSystem,
      user: `Summarize and adapt the product presentation of "${product.name}" (${product.brand}) for a "${level}" athlete. Focus on practical impact and 3-4 key takeaways.
Verified JSON:
${serializedSpecs}`,
    };
  }

  if (task === 'vocab') {
    return {
      system: baseSystem,
      user: `Act as a Technical Translator. Explain "${term}" for "${product.name}" tailored to a "${level}" athlete, strictly referencing verified JSON data.
Verified JSON:
${serializedSpecs}`,
    };
  }

  if (task === 'reviews') {
    return {
      system: baseSystem,
      user: `Provide Review Intelligence for "${product.name}": state the exact aggregate rating (${product.reviews?.notation}/5 across ${product.reviews?.count} reviews) and note clearly that individual customer comments are not included in the source JSON. Then summarize 3 objective Strengths and 2 factual Limitations/Points of attention strictly derived from the verified specs.
Verified JSON:
${serializedSpecs}`,
    };
  }

  if (task === 'recommend') {
    return {
      system: baseSystem,
      user: `A customer shares their sporting need: "${need}".
Evaluate how well "${product.name}" fits using ONLY verified specs, highlight exact reasons, honest constraints (e.g., max load 110 kg, rigid suspension, low intensity, stock status), and ask 1 short discovery question to refine their choice.
Verified JSON:
${serializedSpecs}`,
    };
  }

  if (task === 'compare' && comparisonProduct) {
    return {
      system: baseSystem,
      user: `Compare "${product.name}" and "${comparisonProduct.name}" (or compare the variants of "${product.name}") strictly using verified JSON specs, highlighting category contrast, price, weight, materials, and intended use.
Primary Product JSON:
${serializedSpecs}
Secondary Product JSON:
${JSON.stringify(comparisonProduct, null, 2)}`,
    };
  }

  if (task === 'size') {
    return {
      system: baseSystem,
      user: `Give Smart Size Guidance for "${product.name}" for query: "${message || need}". Use ONLY official sizes/height brackets in the JSON (never invent missing measurements like foot cm for socks or XXL frame angles).
Verified JSON:
${serializedSpecs}`,
    };
  }

  if (task === 'accessories') {
    return {
      system: baseSystem,
      user: `Suggest contextual accessories or complementary setups for "${product.name}" based strictly on its actual datasheet characteristics and official part references (never invent prices or SKUs not in the JSON).
Verified JSON:
${serializedSpecs}`,
    };
  }

  if (task === 'chat') {
    return {
      system: baseSystem,
      user: `Customer message: "${message || need}".
Respond helpfully as DECATHLON AI — Your Smart Sports Advisor about "${product.name}". If helpful, end with 1 short clarifying question to understand their level, height/size, or terrain/sport.
Verified JSON:
${serializedSpecs}${comparisonProduct ? `\n\nOther product in catalog for comparison if needed:\n${JSON.stringify(comparisonProduct, null, 2)}` : ''}`,
    };
  }

  return {
    system: baseSystem,
    user: `Provide a smart personalized briefing for "${product.name}" (${level} level) strictly from:\n${serializedSpecs}`,
  };
}

export async function handleAiRequest(payload) {
  const apiKey = process.env.GROQ_API_KEY;
  const model = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';

  if (!payload || !payload.product) {
    return { status: 400, body: { error: 'Missing product payload.' } };
  }

  if (!apiKey) {
    return {
      status: 200,
      body: {
        mode: 'demo',
        provider: 'Mode Démo Local (Fiche officielle)',
        text: null,
        reason: 'GROQ_API_KEY is not configured on the server.',
      },
    };
  }

  const { system, user } = buildPrompt(payload);
  const history = Array.isArray(payload.conversationHistory)
    ? payload.conversationHistory
        .slice(-4)
        .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
        .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }))
    : [];

  try {
    const response = await fetch(GROQ_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.25,
        max_tokens: 460,
        messages: [
          { role: 'system', content: system },
          ...history,
          { role: 'user', content: user },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return {
        status: 200,
        body: {
          mode: 'demo',
          provider: 'Mode Démo Local (Repli Groq)',
          text: null,
          reason: `Groq API returned ${response.status}: ${errText.slice(0, 120)}`,
        },
      };
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content?.trim();

    if (!content) {
      return {
        status: 200,
        body: {
          mode: 'demo',
          provider: 'Mode Démo Local (Réponse vide)',
          text: null,
        },
      };
    }

    return {
      status: 200,
      body: {
        mode: 'groq',
        provider: `Groq Live AI · ${model}`,
        text: content,
      },
    };
  } catch (error) {
    return {
      status: 200,
      body: {
        mode: 'demo',
        provider: 'Mode Démo Local (Hors-ligne)',
        text: null,
        reason: error.message,
      },
    };
  }
}
