import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-50 to-blue-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Sevensa Compliance Coach <span className="text-teal-600">Lite</span>
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Krijg snel inzicht in je customs en CBAM risico's met onze gratis AI-assistent. 
              Ontdek welke stappen je moet nemen voor volledige compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/scan"
                className="bg-teal-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-700 transition-colors text-lg"
              >
                Start gratis risicoscan →
              </Link>
              <a
                href="https://psra.nl/demo"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-teal-600 px-8 py-4 rounded-lg font-semibold border-2 border-teal-600 hover:bg-teal-50 transition-colors text-lg"
              >
                Plan een PSRA-demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Hoe werkt het?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-teal-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Vul je product- en handelsinfo in
              </h3>
              <p className="text-gray-600">
                Beantwoord een paar simpele vragen over je product, oorsprong en bestemmingen.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-teal-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Krijg je risicoprofiel
              </h3>
              <p className="text-gray-600">
                Onze AI analyseert je gegevens en geeft je een duidelijk risico-overzicht.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-teal-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Stel vragen aan de AI
              </h3>
              <p className="text-gray-600">
                Chat met onze compliance AI voor antwoorden op je specifieke vragen.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-teal-600">4</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Upgrade naar PSRA
              </h3>
              <p className="text-gray-600">
                Klaar voor volledige automatisering? Ontdek het volledige PSRA platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Waarom Sevensa?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-teal-600 text-3xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                AI-gedreven
              </h3>
              <p className="text-gray-600">
                Onze AI is getraind op duizenden compliance cases en blijft leren.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-teal-600 text-3xl mb-4">✓</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Compliance-first
              </h3>
              <p className="text-gray-600">
                Gebouwd door experts in customs, oorsprong en CBAM regelgeving.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-teal-600 text-3xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Snel & gratis
              </h3>
              <p className="text-gray-600">
                Krijg binnen 5 minuten inzicht in je risico's, zonder kosten.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-teal-600 to-blue-600 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Klaar om te starten?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Ontdek je compliance risico's in minder dan 5 minuten.
            </p>
            <Link
              href="/scan"
              className="inline-block bg-white text-teal-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg"
            >
              Start je gratis scan →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
