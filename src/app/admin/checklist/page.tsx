'use client';

import { useEffect, useState } from 'react';

interface ChecklistItem {
  id: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  title: string;
  description: string;
  sortOrder: number;
  active: boolean;
}

export default function AdminChecklistPage() {
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<ChecklistItem> | null>(null);

  useEffect(() => {
    const savedPassword = sessionStorage.getItem('adminPassword');
    if (savedPassword) {
      setPassword(savedPassword);
      setAuthenticated(true);
      fetchItems(savedPassword);
    } else {
      setLoading(false);
    }
  }, []);

  const handleLogin = () => {
    sessionStorage.setItem('adminPassword', password);
    setAuthenticated(true);
    fetchItems(password);
  };

  const fetchItems = async (pwd: string) => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/checklist', {
        headers: {
          Authorization: `Bearer ${pwd}`,
        },
      });

      if (response.status === 401) {
        alert('Ongeldig wachtwoord');
        sessionStorage.removeItem('adminPassword');
        setAuthenticated(false);
        setPassword('');
        return;
      }

      const data = await response.json();
      setItems(data.items || []);
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveItem = async () => {
    if (!editingItem) return;

    try {
      const response = await fetch('/api/admin/checklist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${password}`,
        },
        body: JSON.stringify(editingItem),
      });

      if (response.ok) {
        setEditingItem(null);
        fetchItems(password);
      } else {
        alert('Er is een fout opgetreden');
      }
    } catch (error) {
      console.error('Error saving item:', error);
      alert('Er is een fout opgetreden');
    }
  };

  const deleteItem = async (id: string) => {
    if (!confirm('Weet u zeker dat u dit item wilt verwijderen?')) return;

    try {
      const response = await fetch(`/api/admin/checklist?id=${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${password}`,
        },
      });

      if (response.ok) {
        fetchItems(password);
      } else {
        alert('Er is een fout opgetreden');
      }
    } catch (error) {
      console.error('Error deleting item:', error);
      alert('Er is een fout opgetreden');
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-sm max-w-md w-full">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Login</h1>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Wachtwoord
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={handleLogin}
              className="w-full px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
            >
              Inloggen
            </button>
          </div>
        </div>
      </div>
    );
  }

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

  const groupedItems = {
    LOW: items.filter((item) => item.riskLevel === 'LOW'),
    MEDIUM: items.filter((item) => item.riskLevel === 'MEDIUM'),
    HIGH: items.filter((item) => item.riskLevel === 'HIGH'),
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Checklist Beheer</h1>
          <button
            onClick={() =>
              setEditingItem({
                riskLevel: 'LOW',
                title: '',
                description: '',
                sortOrder: 1,
                active: true,
              })
            }
            className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
          >
            + Nieuw Item
          </button>
        </div>

        {/* Edit Modal */}
        {editingItem && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {editingItem.id ? 'Item Bewerken' : 'Nieuw Item'}
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Risiconiveau
                  </label>
                  <select
                    value={editingItem.riskLevel || 'LOW'}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        riskLevel: e.target.value as any,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Titel
                  </label>
                  <input
                    type="text"
                    value={editingItem.title || ''}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, title: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Beschrijving
                  </label>
                  <textarea
                    value={editingItem.description || ''}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, description: e.target.value })
                    }
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sorteervolgorde
                  </label>
                  <input
                    type="number"
                    value={editingItem.sortOrder || 1}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        sortOrder: parseInt(e.target.value),
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={editingItem.active !== false}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, active: e.target.checked })
                    }
                    className="h-4 w-4 text-teal-600 border-gray-300 rounded"
                  />
                  <label className="ml-2 text-sm text-gray-700">Actief</label>
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Annuleren
                </button>
                <button
                  onClick={saveItem}
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
                >
                  Opslaan
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Items by Risk Level */}
        {(['LOW', 'MEDIUM', 'HIGH'] as const).map((level) => (
          <div key={level} className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {level === 'LOW' ? 'Laag' : level === 'MEDIUM' ? 'Gemiddeld' : 'Hoog'} Risico
            </h2>
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Volgorde
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Titel
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Status
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                      Acties
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {groupedItems[level].length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                        Geen items
                      </td>
                    </tr>
                  ) : (
                    groupedItems[level].map((item) => (
                      <tr key={item.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.sortOrder}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{item.title}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              item.active
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {item.active ? 'Actief' : 'Inactief'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => setEditingItem(item)}
                            className="text-teal-600 hover:text-teal-900 mr-4"
                          >
                            Bewerken
                          </button>
                          <button
                            onClick={() => deleteItem(item.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Verwijderen
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
