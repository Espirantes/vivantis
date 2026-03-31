import { useState, useEffect } from 'react';
import { getZebraStatus, printZpl, type ZebraStatus } from '../lib/zebra';
import { generateZpl, type LabelData } from '../lib/zpl';
import { downloadLabelPdf } from '../lib/pdf';

interface PrintActionsProps {
  palletNumber: string;
  weight: number;
}

export function PrintActions({ palletNumber, weight }: PrintActionsProps) {
  const [zebraStatus, setZebraStatus] = useState<ZebraStatus | null>(null);
  const [printing, setPrinting] = useState(false);
  const [printResult, setPrintResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    getZebraStatus().then(setZebraStatus);
  }, []);

  const labelData: LabelData = { palletNumber, weight };

  async function handleZebraPrint() {
    setPrinting(true);
    setPrintResult(null);
    const zpl = generateZpl(labelData);
    const result = await printZpl(zpl, zebraStatus?.device?.uid);
    setPrintResult({
      success: result.success,
      message: result.success ? 'Štítek odeslán na tiskárnu' : result.error || 'Tisk selhal',
    });
    setPrinting(false);
  }

  async function handlePdfDownload() {
    await downloadLabelPdf({
      palletNumber,
      weight,
      logoUrl: '/vivantis-logo.png',
    });
  }

  return (
    <div className="space-y-3">
      {/* Zebra Print */}
      <button
        onClick={handleZebraPrint}
        disabled={!zebraStatus?.available || printing}
        className="w-full py-3 px-6 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
      >
        <PrinterIcon />
        {printing ? 'Tisknu...' : 'Tisknout na Zebru'}
      </button>

      {zebraStatus && !zebraStatus.available && (
        <p className="text-xs text-amber-600">
          Zebra Browser Print není dostupný. {zebraStatus.error}
        </p>
      )}

      {zebraStatus?.available && zebraStatus.device && (
        <p className="text-xs text-green-600">
          Připojeno: {zebraStatus.device.name}
        </p>
      )}

      {/* PDF Download */}
      <button
        onClick={handlePdfDownload}
        className="w-full py-3 px-6 bg-white border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
      >
        <DownloadIcon />
        Stáhnout PDF
      </button>

      {/* Print result */}
      {printResult && (
        <div className={`p-3 rounded-lg text-sm ${
          printResult.success
            ? 'bg-green-50 text-green-800 border border-green-200'
            : 'bg-red-50 text-red-800 border border-red-200'
        }`}>
          {printResult.message}
        </div>
      )}
    </div>
  );
}

function PrinterIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}
