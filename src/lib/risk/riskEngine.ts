import { TradeFlow, CbamIndicator } from '../types/scan';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface RiskAssessment {
  score: number; // 0-100
  level: RiskLevel;
  explanation: string;
}

interface RiskInput {
  hsCodeKnown: boolean;
  tradeFlow: TradeFlow;
  originCountries: string[];
  destinationCountries: string[];
  cbamIndicator: CbamIndicator;
  annualValueEstimate?: number;
}

const EU_COUNTRIES = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU',
  'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE'
];

export function calculateRisk(input: RiskInput): RiskAssessment {
  let score = 0;
  const factors: string[] = [];

  // Factor 1: Unknown HS code (+15 risk)
  if (!input.hsCodeKnown) {
    score += 15;
    factors.push('HS-code onbekend');
  }

  // Factor 2: CBAM materials present (+20 risk)
  if (input.cbamIndicator === 'YES') {
    score += 20;
    factors.push('CBAM-plichtige materialen');
  } else if (input.cbamIndicator === 'UNKNOWN') {
    score += 10;
    factors.push('CBAM-status onduidelijk');
  }

  // Factor 3: Non-EU origins (+10 per country, max 30)
  const nonEuOrigins = input.originCountries.filter(
    (c) => !EU_COUNTRIES.includes(c.toUpperCase())
  );
  if (nonEuOrigins.length > 0) {
    const originRisk = Math.min(nonEuOrigins.length * 10, 30);
    score += originRisk;
    factors.push(`${nonEuOrigins.length} niet-EU oorspronglanden`);
  }

  // Factor 4: Non-EU destinations (+10 per country, max 30)
  const nonEuDestinations = input.destinationCountries.filter(
    (c) => !EU_COUNTRIES.includes(c.toUpperCase())
  );
  if (nonEuDestinations.length > 0) {
    const destRisk = Math.min(nonEuDestinations.length * 10, 30);
    score += destRisk;
    factors.push(`${nonEuDestinations.length} niet-EU bestemmingslanden`);
  }

  // Factor 5: High annual value (+10 risk if >€1M)
  if (input.annualValueEstimate && input.annualValueEstimate > 1000000) {
    score += 10;
    factors.push('Hoge jaarwaarde (>€1M)');
  }

  // Factor 6: Complex trade flow (BOTH = import + export, +5 risk)
  if (input.tradeFlow === 'BOTH') {
    score += 5;
    factors.push('Bidirectionele handel');
  }

  // Cap at 100
  score = Math.min(score, 100);

  // Determine level
  let level: RiskLevel;
  if (score < 30) {
    level = 'LOW';
  } else if (score < 60) {
    level = 'MEDIUM';
  } else {
    level = 'HIGH';
  }

  // Generate explanation
  const explanation = generateExplanation(level, score, factors);

  return { score, level, explanation };
}

function generateExplanation(
  level: RiskLevel,
  score: number,
  factors: string[]
): string {
  const factorList = factors.length > 0 ? factors.join(', ') : 'geen significante factoren';

  if (level === 'LOW') {
    return `Uw risicoscore is ${score}/100 (LAAG). Dit betekent dat uw handelsactiviteiten relatief weinig compliance-risico's met zich meebrengen. Geïdentificeerde factoren: ${factorList}. We raden aan om de checklist te bekijken voor best practices.`;
  } else if (level === 'MEDIUM') {
    return `Uw risicoscore is ${score}/100 (GEMIDDELD). Er zijn enkele compliance-aandachtspunten die nader onderzoek vereisen. Geïdentificeerde factoren: ${factorList}. We adviseren om de checklist zorgvuldig door te nemen en eventueel contact op te nemen met een specialist.`;
  } else {
    return `Uw risicoscore is ${score}/100 (HOOG). Uw handelsactiviteiten hebben significante compliance-risico's. Geïdentificeerde factoren: ${factorList}. We raden sterk aan om professioneel advies in te winnen en te overwegen om het volledige PSRA-platform te gebruiken voor geautomatiseerde compliance.`;
  }
}
