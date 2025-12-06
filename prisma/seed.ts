import { PrismaClient, RiskLevel } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Seed checklist items
  const checklistItems: Array<{
    id: string;
    riskLevel: RiskLevel;
    title: string;
    description: string;
    sortOrder: number;
    active: boolean;
  }> = [
    // LOW risk items
    {
      id: 'LOW-1',
      riskLevel: 'LOW',
      title: 'Controleer uw HS-codes',
      description:
        'Zorg ervoor dat alle producten correct geclassificeerd zijn volgens de HS-nomenclatuur.',
      sortOrder: 1,
      active: true,
    },
    {
      id: 'LOW-2',
      riskLevel: 'LOW',
      title: 'Bewaar handelsdocumenten',
      description:
        'Bewaar facturen, pakbonnen en vervoersdocumenten gedurende minimaal 5 jaar.',
      sortOrder: 2,
      active: true,
    },
    {
      id: 'LOW-3',
      riskLevel: 'LOW',
      title: 'Blijf op de hoogte van regelgeving',
      description:
        'Abonneer u op updates van de Douane en EU-wetgeving om wijzigingen tijdig op te merken.',
      sortOrder: 3,
      active: true,
    },

    // MEDIUM risk items
    {
      id: 'MEDIUM-1',
      riskLevel: 'MEDIUM',
      title: 'Verifieer oorsprongsregels',
      description:
        'Controleer of uw producten in aanmerking komen voor preferentiële oorsprong en welke documentatie vereist is.',
      sortOrder: 1,
      active: true,
    },
    {
      id: 'MEDIUM-2',
      riskLevel: 'MEDIUM',
      title: 'Stel een compliance-checklist op',
      description:
        'Maak een interne checklist voor elke zending om te zorgen dat alle vereiste documenten aanwezig zijn.',
      sortOrder: 2,
      active: true,
    },
    {
      id: 'MEDIUM-3',
      riskLevel: 'MEDIUM',
      title: 'Overweeg een AEO-vergunning',
      description:
        "Een Authorized Economic Operator (AEO) status kan uw douaneprocessen versnellen en risico's verminderen.",
      sortOrder: 3,
      active: true,
    },
    {
      id: 'MEDIUM-4',
      riskLevel: 'MEDIUM',
      title: 'CBAM-verplichtingen nagaan',
      description:
        'Als u CBAM-plichtige goederen importeert, zorg dan dat u op de hoogte bent van de rapportageverplichtingen per 2026.',
      sortOrder: 4,
      active: true,
    },

    // HIGH risk items
    {
      id: 'HIGH-1',
      riskLevel: 'HIGH',
      title: 'Raadpleeg een douane-adviseur',
      description:
        "Bij hoge risico's is professioneel advies essentieel. Neem contact op met een gespecialiseerde douane-adviseur of advocaat.",
      sortOrder: 1,
      active: true,
    },
    {
      id: 'HIGH-2',
      riskLevel: 'HIGH',
      title: 'Implementeer een Trade Compliance Management Systeem',
      description:
        "Overweeg een geautomatiseerd systeem zoals PSRA om uw compliance-processen te stroomlijnen en fouten te minimaliseren.",
      sortOrder: 2,
      active: true,
    },
    {
      id: 'HIGH-3',
      riskLevel: 'HIGH',
      title: 'Voer een volledige compliance-audit uit',
      description:
        'Laat een externe partij een audit uitvoeren van uw huidige processen om zwakke punten te identificeren.',
      sortOrder: 3,
      active: true,
    },
    {
      id: 'HIGH-4',
      riskLevel: 'HIGH',
      title: 'Stel een escalatieprocedure op',
      description:
        'Zorg ervoor dat uw team weet hoe te handelen bij douane-inspecties of geschillen.',
      sortOrder: 4,
      active: true,
    },
    {
      id: 'HIGH-5',
      riskLevel: 'HIGH',
      title: 'CBAM-rapportage voorbereiden',
      description:
        'Als u CBAM-plichtige goederen importeert, begin dan nu met het verzamelen van emissiegegevens en het opzetten van rapportageprocessen.',
      sortOrder: 5,
      active: true,
    },
    {
      id: 'HIGH-6',
      riskLevel: 'HIGH',
      title: 'Overweeg een bindende tariefinlichting (BTI)',
      description:
        'Voor complexe producten kan een BTI zekerheid bieden over de juiste HS-classificatie.',
      sortOrder: 6,
      active: true,
    },
  ];

  for (const item of checklistItems) {
    await prisma.checklistItem.upsert({
      where: { id: item.id },
      update: item,
      create: item,
    });
  }

  console.log('✅ Seeding complete!');
  console.log(`   - ${checklistItems.length} checklist items created`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
