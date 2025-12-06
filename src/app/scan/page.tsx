'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ScanFormData } from '@/lib/types/scan';

export default function ScanPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<ScanFormData>>({
    wantsPsraFollowup: false,
    hsCodeKnown: false,
    tradeFlow: 'EXPORT',
    originCountries: [],
    destinationCountries: [],
    cbamIndicator: 'UNKNOWN',
  });

  const updateFormData = (data: Partial<ScanFormData>) => {
    setFormData({ ...formData, ...data });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success && result.assessmentId) {
        router.push(`/results/${result.assessmentId}`);
      } else {
        alert(result.error || 'Er is een fout opgetreden');
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
      alert('Er is een fout opgetreden bij het verzenden van de scan');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 mx-1 rounded ${
                  s <= step ? 'bg-teal-600' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-gray-600 text-center">
            Stap {step} van 4
          </p>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          {step === 1 && <Step1 formData={formData} updateFormData={updateFormData} />}
          {step === 2 && <Step2 formData={formData} updateFormData={updateFormData} />}
          {step === 3 && <Step3 formData={formData} updateFormData={updateFormData} />}
          {step === 4 && <Step4 formData={formData} updateFormData={updateFormData} />}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Vorige
              </button>
            )}
            {step < 4 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="ml-auto px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
              >
                Volgende
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="ml-auto px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50"
              >
                {loading ? 'Verwerken...' : 'Scan Voltooien'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Step 1: Company & Contact
function Step1({
  formData,
  updateFormData,
}: {
  formData: Partial<ScanFormData>;
  updateFormData: (data: Partial<ScanFormData>) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Bedrijfs- en Contactgegevens
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Bedrijfsnaam *
          </label>
          <input
            type="text"
            value={formData.companyName || ''}
            onChange={(e) => updateFormData({ companyName: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email *
          </label>
          <input
            type="email"
            value={formData.email || ''}
            onChange={(e) => updateFormData({ email: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Land *
          </label>
          <input
            type="text"
            value={formData.country || ''}
            onChange={(e) => updateFormData({ country: e.target.value })}
            placeholder="bijv. Nederland"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sector (optioneel)
          </label>
          <input
            type="text"
            value={formData.sector || ''}
            onChange={(e) => updateFormData({ sector: e.target.value })}
            placeholder="bijv. Automotive, Electronics"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Opmerkingen (optioneel)
          </label>
          <textarea
            value={formData.notes || ''}
            onChange={(e) => updateFormData({ notes: e.target.value })}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>
        <div className="flex items-start">
          <input
            type="checkbox"
            checked={formData.wantsPsraFollowup || false}
            onChange={(e) => updateFormData({ wantsPsraFollowup: e.target.checked })}
            className="mt-1 h-4 w-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
          />
          <label className="ml-2 text-sm text-gray-700">
            Ja, ik wil graag meer informatie over het volledige PSRA-platform
          </label>
        </div>
      </div>
    </div>
  );
}

// Step 2: Product
function Step2({
  formData,
  updateFormData,
}: {
  formData: Partial<ScanFormData>;
  updateFormData: (data: Partial<ScanFormData>) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Productinformatie</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Productbeschrijving *
          </label>
          <textarea
            value={formData.productDescription || ''}
            onChange={(e) => updateFormData({ productDescription: e.target.value })}
            rows={4}
            placeholder="Beschrijf uw product zo gedetailleerd mogelijk"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            required
          />
        </div>
        <div className="flex items-start">
          <input
            type="checkbox"
            checked={formData.hsCodeKnown || false}
            onChange={(e) => updateFormData({ hsCodeKnown: e.target.checked })}
            className="mt-1 h-4 w-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
          />
          <label className="ml-2 text-sm text-gray-700">
            Ik ken de HS-code van mijn product
          </label>
        </div>
        {formData.hsCodeKnown && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              HS-code
            </label>
            <input
              type="text"
              value={formData.hsCode || ''}
              onChange={(e) => updateFormData({ hsCode: e.target.value })}
              placeholder="bijv. 8471.30"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
        )}
      </div>
    </div>
  );
}

// Step 3: Trade Flows
function Step3({
  formData,
  updateFormData,
}: {
  formData: Partial<ScanFormData>;
  updateFormData: (data: Partial<ScanFormData>) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Handelsstromen</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Type handel *
          </label>
          <div className="space-y-2">
            {['EXPORT', 'IMPORT', 'BOTH'].map((flow) => (
              <label key={flow} className="flex items-center">
                <input
                  type="radio"
                  name="tradeFlow"
                  value={flow}
                  checked={formData.tradeFlow === flow}
                  onChange={(e) => updateFormData({ tradeFlow: e.target.value as any })}
                  className="h-4 w-4 text-teal-600 border-gray-300 focus:ring-teal-500"
                />
                <span className="ml-2 text-sm text-gray-700">
                  {flow === 'EXPORT' ? 'Export' : flow === 'IMPORT' ? 'Import' : 'Beide'}
                </span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Oorspronglanden *
          </label>
          <input
            type="text"
            value={formData.originCountries?.join(', ') || ''}
            onChange={(e) =>
              updateFormData({
                originCountries: e.target.value.split(',').map((c) => c.trim()),
              })
            }
            placeholder="bijv. NL, DE, CN (gescheiden door komma's)"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Bestemmingslanden *
          </label>
          <input
            type="text"
            value={formData.destinationCountries?.join(', ') || ''}
            onChange={(e) =>
              updateFormData({
                destinationCountries: e.target.value.split(',').map((c) => c.trim()),
              })
            }
            placeholder="bijv. FR, BE, US (gescheiden door komma's)"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            required
          />
        </div>
      </div>
    </div>
  );
}

// Step 4: Materials & CBAM
function Step4({
  formData,
  updateFormData,
}: {
  formData: Partial<ScanFormData>;
  updateFormData: (data: Partial<ScanFormData>) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Materialen & CBAM
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Materialen (optioneel)
          </label>
          <textarea
            value={formData.materials || ''}
            onChange={(e) => updateFormData({ materials: e.target.value })}
            rows={3}
            placeholder="Welke materialen worden gebruikt in uw product?"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bevat uw product CBAM-plichtige materialen? *
          </label>
          <p className="text-sm text-gray-600 mb-2">
            (bijv. staal, aluminium, cement, kunstmest, elektriciteit, waterstof)
          </p>
          <div className="space-y-2">
            {['YES', 'NO', 'UNKNOWN'].map((indicator) => (
              <label key={indicator} className="flex items-center">
                <input
                  type="radio"
                  name="cbamIndicator"
                  value={indicator}
                  checked={formData.cbamIndicator === indicator}
                  onChange={(e) => updateFormData({ cbamIndicator: e.target.value as any })}
                  className="h-4 w-4 text-teal-600 border-gray-300 focus:ring-teal-500"
                />
                <span className="ml-2 text-sm text-gray-700">
                  {indicator === 'YES' ? 'Ja' : indicator === 'NO' ? 'Nee' : 'Weet ik niet'}
                </span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Geschatte jaarwaarde (€) (optioneel)
          </label>
          <input
            type="number"
            value={formData.annualValueEstimate || ''}
            onChange={(e) =>
              updateFormData({ annualValueEstimate: parseFloat(e.target.value) || undefined })
            }
            placeholder="bijv. 500000"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>
      </div>
    </div>
  );
}
