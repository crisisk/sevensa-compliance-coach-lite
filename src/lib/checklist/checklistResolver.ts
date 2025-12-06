import prisma from '../db/prisma';
import { RiskLevel } from '../risk/riskEngine';

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  sortOrder: number;
}

export async function getChecklistForRiskLevel(
  riskLevel: RiskLevel
): Promise<ChecklistItem[]> {
  const items = await prisma.checklistItem.findMany({
    where: {
      riskLevel: riskLevel,
      active: true,
    },
    orderBy: {
      sortOrder: 'asc',
    },
    select: {
      id: true,
      title: true,
      description: true,
      sortOrder: true,
    },
  });

  return items;
}

// Seed function to populate default checklist items
export async function seedDefaultChecklistItems() {
  const defaultItems = [
    // LOW risk items
    {
      riskLevel: 'LOW' as RiskLevel,
      title: 'Controleer uw HS-codes',
      description:
        'Zorg ervoor dat alle producten correct geclassificeerd zijn volgens de HS-nomenclatuur.',
      sortOrder: 1,
    },
    {
      riskLevel: 'LOW' as RiskLevel,
      title: 'Bewaar handelsdocumenten',
      description:
        'Bewaar facturen, pakbonnen en vervoersdocumenten gedurende minimaal 5 jaar.',
      sortOrder: 2,
    },
    {
      riskLevel: 'LOW' as RiskLevel,
      title: 'Blijf op de hoogte van regelgeving',
      description:
        'Abonneer u op updates van de Douane en EU-wetgeving om wijzigingen tijdig op te merken.',
      sortOrder: 3,
    },

    // MEDIUM risk items
    {
      riskLevel: 'MEDIUM' as RiskLevel,
      title: 'Verifieer oorsprongsregels',
      description:
        'Controleer of uw producten in aanmerking komen voor preferentiële oorsprong en welke documentatie vereist is.',
      sortOrder: 1,
    },
    {
      riskLevel: 'MEDIUM' as RiskLevel,
      title: 'Stel een compliance-checklist op',
      description:
        'Maak een interne checklist voor elke zending om te zorgen dat alle vereiste documenten aanwezig zijn.',
      sortOrder: 2,
    },
    {
      riskLevel: 'MEDIUM' as RiskLevel,
      title: 'Overweeg een AEO-vergunning',
      description:
        'Een Authorized Economic Operator (AEO) status kan uw douaneprocessen versnellen en risico\'s verminderen.',
      sortOrder: 3,
    },
    {
      riskLevel: 'MEDIUM' as RiskLevel,
      title: 'CBAM-verplichtingen nagaan',
      description:
        'Als u CBAM-plichtige goederen importeert, zorg dan dat u op de hoogte bent van de rapportageverplichtingen per 2026.',
      sortOrder: 4,
    },

    // HIGH risk items
    {
      riskLevel: 'HIGH' as RiskLevel,
      title: 'Raadpleeg een douane-adviseur',
      description:
        'Bij hoge risico\'s is professioneel advies essentieel. Neem contact op met een gespecialiseerde douane-adviseur of advocaat.',
      sortOrder: 1,
    },
    {
      riskLevel: 'HIGH' as RiskLevel,
      title: 'Implementeer een Trade Compliance Management Systeem',
      description:
        'Overweeg een geautomatiseerd systeem zoals PSRA om uw compliance-processen te stroomlijnen en fouten te minimaliseren.',
      sortOrder: 2,
    },
    {
      riskLevel: 'HIGH' as RiskLevel,
      title: 'Voer een volledige compliance-audit uit',
      description:
        'Laat een externe partij een audit uitvoeren van uw huidige processen om zwakke punten te identificeren.',
      sortOrder: 3,
    },
    {
      riskLevel: 'HIGH' as RiskLevel,
      title: 'Stel een escalatieprocedure op',
      description:
        'Zorg ervoor dat uw team weet hoe te handelen bij douane-inspecties of geschillen.',
      sortOrder: 4,
    },
    {
      riskLevel: 'HIGH' as RiskLevel,
      title: 'CBAM-rapportage voorbereiden',
      description:
        'Als u CBAM-plichtige goederen importeert, begin dan nu met het verzamelen van emissiegegevens en het opzetten van rapportageprocessen.',
      sortOrder: 5,
    },
    {
      riskLevel: 'HIGH' as RiskLevel,
      title: 'Overweeg een bindende tariefinlichting (BTI)',
      description:
        'Voor complexe producten kan een BTI zekerheid bieden over de juiste HS-classificatie.',
      sortOrder: 6,
    },
  ];

  for (const item of defaultItems) {
    await prisma.checklistItem.upsert({
      where: {
        // Use a composite unique constraint if available, or just create
        id: `${item.riskLevel}-${item.sortOrder}`,
      },
      update: item,
      create: {
        ...item,
        id: `${item.riskLevel}-${item.sortOrder}`,
      },
    });
  }

  console.log('✅ Default checklist items seeded');
}
