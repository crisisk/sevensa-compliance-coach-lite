'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

interface Assessment {
  id: string;
  riskScore: number;
  riskLevel: string;
  riskExplanation: string;
  productDescription: string;
  lead: {
    companyName: string;
    email: string;
  };
}

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export default function ResultsPage() {
  const params = useParams();
  const assessmentId = params.id as string;

  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [emailSending, setEmailSending] = useState(false);

  useEffect(() => {
    fetchData();
  }, [assessmentId]);

  const fetchData = async () => {
    try {
      const response = await fetch(`/api/assessment/${assessmentId}`);
      const data = await response.json();

      if (data.assessment) {
        setAssessment(data.assessment);
        setChecklist(data.checklist || []);
        setChatMessages(
          (data.chatHistory || []).map((msg: any) => ({
            role: msg.role.toLowerCase(),
            content: msg.content,
          }))
        );
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendChatMessage = async () => {
    if (!chatInput.trim() || chatLoading) return;

    const userMessage = chatInput.trim();
    setChatInput('');
    setChatMessages([...chatMessages, { role: 'user', content: userMessage }]);
    setChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assessmentId, message: userMessage }),
      });

      const data = await response.json();

      if (data.message) {
        setChatMessages((prev) => [
          ...prev,
          { role: 'assistant', content: data.message },
        ]);
      } else {
        alert(data.error || 'Er is een fout opgetreden');
      }
    } catch (error) {
      console.error('Chat error:', error);
      alert('Er is een fout opgetreden bij het verzenden van uw vraag');
    } finally {
      setChatLoading(false);
    }
  };

  const sendEmailSummary = async () => {
    setEmailSending(true);
    try {
      const response = await fetch('/api/send-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assessmentId }),
      });

      const data = await response.json();

      if (data.success) {
        alert('Email succesvol verzonden!');
      } else {
        alert(data.error || 'Er is een fout opgetreden');
      }
    } catch (error) {
      console.error('Email error:', error);
      alert('Er is een fout opgetreden bij het verzenden van de email');
    } finally {
      setEmailSending(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Laden...</p>
        </div>
      </div>
    );
  }

  if (!assessment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Assessment niet gevonden
          </h1>
          <p className="text-gray-600">
            De gevraagde risicoscan bestaat niet of is verwijderd.
          </p>
        </div>
      </div>
    );
  }

  const riskColor =
    assessment.riskLevel === 'LOW'
      ? 'bg-green-100 text-green-800 border-green-300'
      : assessment.riskLevel === 'MEDIUM'
      ? 'bg-yellow-100 text-yellow-800 border-yellow-300'
      : 'bg-red-100 text-red-800 border-red-300';

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Uw Risicoscan Resultaat
          </h1>
          <p className="text-gray-600">
            {assessment.lead.companyName} - {assessment.productDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Risk & Checklist */}
          <div className="lg:col-span-2 space-y-6">
            {/* Risk Score Card */}
            <div className={`border-2 rounded-lg p-6 ${riskColor}`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">
                  Risicoscore: {assessment.riskScore}/100
                </h2>
                <span className="text-xl font-semibold">{assessment.riskLevel}</span>
              </div>
              <p className="text-sm">{assessment.riskExplanation}</p>
            </div>

            {/* Checklist */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Aanbevolen Acties
              </h2>
              {checklist.length > 0 ? (
                <ul className="space-y-4">
                  {checklist.map((item, index) => (
                    <li key={item.id} className="flex items-start">
                      <span className="flex-shrink-0 w-6 h-6 bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-semibold text-gray-900">{item.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-600">Geen checklist items beschikbaar.</p>
              )}
            </div>

            {/* Email Summary Button */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Ontvang een samenvatting per email
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                We sturen een overzicht van uw risicoscore en aanbevolen acties naar{' '}
                <strong>{assessment.lead.email}</strong>
              </p>
              <button
                onClick={sendEmailSummary}
                disabled={emailSending}
                className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50"
              >
                {emailSending ? 'Verzenden...' : 'Verstuur Email'}
              </button>
            </div>

            {/* CTA to PSRA */}
            <div className="bg-gradient-to-r from-teal-600 to-blue-600 rounded-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-2">
                Klaar voor volledige automatisering?
              </h3>
              <p className="mb-4 opacity-90">
                Het PSRA-platform automatiseert uw volledige compliance-proces, van
                oorsprongsbepaling tot certificaatgeneratie.
              </p>
              <a
                href="https://psra.nl/demo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
              >
                Plan een PSRA Demo →
              </a>
            </div>
          </div>

          {/* Right Column: AI Chat */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Stel een vraag aan de AI
              </h2>

              {/* Chat Messages */}
              <div className="h-96 overflow-y-auto mb-4 space-y-3 border border-gray-200 rounded-lg p-4">
                {chatMessages.length === 0 && (
                  <p className="text-sm text-gray-500 text-center">
                    Stel een vraag over customs, oorsprong of CBAM...
                  </p>
                )}
                {chatMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-2 rounded-lg ${
                        msg.role === 'user'
                          ? 'bg-teal-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                      <p className="text-sm">AI denkt na...</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                  placeholder="Typ uw vraag..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  disabled={chatLoading}
                />
                <button
                  onClick={sendChatMessage}
                  disabled={chatLoading || !chatInput.trim()}
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50"
                >
                  Verstuur
                </button>
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Deze AI biedt algemene informatie en geen juridisch advies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
