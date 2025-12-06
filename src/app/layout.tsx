import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sevensa Compliance Coach Lite",
  description: "Gratis customs en CBAM risicoscan met AI-assistent",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="antialiased min-h-screen flex flex-col">
        <header className="bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">
                Sevensa Compliance Coach <span className="text-teal-600">Lite</span>
              </h1>
              <nav className="flex gap-4">
                <a href="/" className="text-gray-600 hover:text-gray-900">Home</a>
                <a href="/scan" className="text-gray-600 hover:text-gray-900">Risicoscan</a>
              </nav>
            </div>
          </div>
        </header>
        
        <main className="flex-1">
          {children}
        </main>
        
        <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Over Sevensa</h3>
                <p className="text-sm text-gray-600">
                  Sevensa biedt AI-gedreven compliance oplossingen voor internationale handel.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Links</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li><a href="https://sevensa.nl" className="hover:text-gray-900">Sevensa.nl</a></li>
                  <li><a href="https://psra.nl" className="hover:text-gray-900">PSRA Platform</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Contact</h3>
                <p className="text-sm text-gray-600">
                  Email: <a href="mailto:info@sevensa.nl" className="hover:text-gray-900">info@sevensa.nl</a>
                </p>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
              © {new Date().getFullYear()} Sevensa. Dit is geen juridisch advies.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
