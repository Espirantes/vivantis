import { useState, useRef, type FormEvent } from 'react';

export interface LabelFormData {
  palletNumber: string;
  weight: number;
}

interface LabelFormProps {
  onSubmit: (data: LabelFormData) => void;
  isLoading: boolean;
}

export function LabelForm({ onSubmit, isLoading }: LabelFormProps) {
  const [palletNumber, setPalletNumber] = useState('');
  const [weight, setWeight] = useState('');
  const palletInputRef = useRef<HTMLInputElement>(null);

  const isValid = palletNumber.trim() !== '' && weight !== '' && Number(weight) > 0;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    onSubmit({ palletNumber: palletNumber.trim(), weight: Number(weight) });
  }

  function handleReset() {
    setPalletNumber('');
    setWeight('');
    palletInputRef.current?.focus();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="palletNumber" className="block text-sm font-medium text-gray-700 mb-1">
          Číslo palety
        </label>
        <input
          ref={palletInputRef}
          id="palletNumber"
          type="text"
          value={palletNumber}
          onChange={(e) => setPalletNumber(e.target.value)}
          placeholder="Naskenujte nebo zadejte číslo"
          autoFocus
          className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
        />
      </div>

      <div>
        <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-1">
          Váha (kg)
        </label>
        <input
          id="weight"
          type="number"
          step="0.1"
          min="0.1"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Zadejte váhu v kg"
          className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
        />
      </div>

      {isValid && (
        <div className={`p-3 rounded-lg text-sm font-medium ${
          Number(weight) > 15
            ? 'bg-red-50 text-red-800 border border-red-200'
            : 'bg-green-50 text-green-800 border border-green-200'
        }`}>
          {Number(weight) > 15
            ? '⚠ Těžká paleta — štítek s výstrahou'
            : 'Standardní štítek'}
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={!isValid || isLoading}
          className="flex-1 py-3 px-6 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Zpracovávám...' : 'Zobrazit štítek'}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="py-3 px-6 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
