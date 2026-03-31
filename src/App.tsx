import { useState } from 'react';
import { LabelForm, type LabelFormData } from './components/LabelForm';
import { LabelPreview } from './components/LabelPreview';
import { PrintActions } from './components/PrintActions';

function App() {
  const [labelData, setLabelData] = useState<LabelFormData | null>(null);

  function handleFormSubmit(data: LabelFormData) {
    setLabelData(data);
  }

  function handleBack() {
    setLabelData(null);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <img src="/vivantis-logo.png" alt="Vivantis" className="h-8" />
          <div className="h-6 w-px bg-gray-300" />
          <h1 className="text-lg font-semibold text-gray-900">Tisk štítků</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        {!labelData ? (
          /* Step 1: Form */
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Nový štítek</h2>
            <LabelForm onSubmit={handleFormSubmit} isLoading={false} />
          </div>
        ) : (
          /* Step 2: Preview + Print */
          <div className="space-y-6">
            <button
              onClick={handleBack}
              className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Zpět na formulář
            </button>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Náhled štítku</h2>
              <LabelPreview palletNumber={labelData.palletNumber} weight={labelData.weight} />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Tisk</h2>
              <PrintActions palletNumber={labelData.palletNumber} weight={labelData.weight} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
