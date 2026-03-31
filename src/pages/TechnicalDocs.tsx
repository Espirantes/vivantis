import { DocsLayout } from '../components/DocsLayout';

export function TechnicalDocs() {
  return (
    <DocsLayout title="Technická dokumentace">
      <h2 className="text-xl font-semibold mt-0">Architektura</h2>
      <p>
        Čistě frontendová SPA (Single Page Application) bez backendu. Veškerá logika běží v prohlížeči.
      </p>

      <h3 className="text-lg font-semibold mt-6">Stack</h3>
      <ul className="space-y-1">
        <li><strong>Framework:</strong> Vite + React 19 + TypeScript</li>
        <li><strong>Styling:</strong> Tailwind CSS v4</li>
        <li><strong>PDF generování:</strong> jsPDF</li>
        <li><strong>Tisk:</strong> Zebra Browser Print (lokální agent)</li>
        <li><strong>Routing:</strong> React Router v7</li>
        <li><strong>Deploy:</strong> Vercel (auto-deploy z GitHub)</li>
      </ul>

      <h2 className="text-xl font-semibold mt-8">Struktura projektu</h2>
      <pre className="bg-gray-50 p-4 rounded-lg text-sm overflow-x-auto">{`src/
├── main.tsx                  # Entry point, routing
├── App.tsx                   # Hlavní stránka (formulář + tisk)
├── components/
│   ├── LabelForm.tsx         # Formulář: číslo palety + váha
│   ├── LabelPreview.tsx      # Vizuální náhled štítku
│   ├── PrintActions.tsx      # Tlačítka pro tisk/PDF
│   └── DocsLayout.tsx        # Layout pro dokumentační stránky
├── pages/
│   ├── UserDocs.tsx          # Uživatelská příručka
│   └── TechnicalDocs.tsx     # Technická dokumentace
├── lib/
│   ├── zpl.ts                # ZPL generátor (2 varianty štítků)
│   ├── zebra.ts              # Zebra Browser Print API
│   ├── pdf.ts                # PDF generátor (jsPDF)
│   └── logo-zpl.json         # Logo převedené do ZPL GRF formátu
└── index.css                 # Tailwind CSS import`}</pre>

      <h2 className="text-xl font-semibold mt-8">ZPL generování</h2>
      <p>Modul <code>src/lib/zpl.ts</code> generuje ZPL string pro Zebra tiskárnu.</p>

      <h3 className="text-lg font-semibold mt-6">Parametry štítku</h3>
      <ul className="space-y-1">
        <li><strong>Rozměr:</strong> 100 × 150 mm = 1181 × 1772 dots (300 dpi)</li>
        <li><strong>Práh váhy:</strong> 15 kg</li>
        <li><strong>Kódování:</strong> UTF-8 (^CI28)</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6">Logo v ZPL</h3>
      <p>
        Logo Vivantis je předkonvertováno do ZPL GRF formátu pomocí skriptu{' '}
        <code>scripts/logo-to-zpl.mjs</code> (používá sharp). Výsledek je uložen
        v <code>src/lib/logo-zpl.json</code> jako hex string, který se vkládá přímo do ZPL příkazu <code>^GFA</code>.
      </p>
      <p className="mt-2">
        Pro aktualizaci loga: nahraďte <code>public/vivantis-logo.png</code> a spusťte:
      </p>
      <pre className="bg-gray-50 p-4 rounded-lg text-sm">node scripts/logo-to-zpl.mjs</pre>

      <h2 className="text-xl font-semibold mt-8">Zebra Browser Print</h2>
      <p>
        Modul <code>src/lib/zebra.ts</code> komunikuje s lokálním Zebra Browser Print agentem
        přes HTTP na <code>http://localhost:9100</code>.
      </p>

      <h3 className="text-lg font-semibold mt-6">API flow</h3>
      <ol className="space-y-2">
        <li><code>GET /available</code> — ověří, že agent běží</li>
        <li><code>GET /default?type=printer</code> — získá výchozí tiskárnu</li>
        <li><code>POST /write</code> — odešle ZPL na tiskárnu</li>
      </ol>
      <p className="mt-3">
        Pokud agent neběží, aplikace zobrazí upozornění a nabídne PDF fallback.
      </p>

      <h2 className="text-xl font-semibold mt-8">PDF generování</h2>
      <p>
        Modul <code>src/lib/pdf.ts</code> generuje PDF pomocí jsPDF s rozměrem stránky 100 × 150 mm.
        Layout odpovídá ZPL verzi. Logo se načítá z <code>/vivantis-logo.png</code>.
      </p>

      <h2 className="text-xl font-semibold mt-8">Deploy</h2>
      <ul className="space-y-2">
        <li><strong>GitHub:</strong> <code>Espirantes/vivantis</code></li>
        <li><strong>Vercel:</strong> Auto-deploy při push na <code>main</code></li>
        <li><strong>Build:</strong> <code>tsc -b && vite build</code></li>
        <li><strong>Output:</strong> <code>dist/</code></li>
      </ul>

      <h2 className="text-xl font-semibold mt-8">Konfigurace</h2>
      <p>Aktuálně jsou všechny hodnoty hardcoded:</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2 pr-4">Parametr</th>
              <th className="text-left py-2 pr-4">Hodnota</th>
              <th className="text-left py-2">Soubor</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-2 pr-4">Práh váhy</td>
              <td className="py-2 pr-4">15 kg</td>
              <td className="py-2"><code>src/lib/zpl.ts</code>, <code>src/lib/pdf.ts</code></td>
            </tr>
            <tr className="border-b">
              <td className="py-2 pr-4">Rozměr štítku</td>
              <td className="py-2 pr-4">100 × 150 mm</td>
              <td className="py-2"><code>src/lib/zpl.ts</code>, <code>src/lib/pdf.ts</code></td>
            </tr>
            <tr className="border-b">
              <td className="py-2 pr-4">DPI</td>
              <td className="py-2 pr-4">300</td>
              <td className="py-2"><code>src/lib/zpl.ts</code></td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Zebra agent URL</td>
              <td className="py-2 pr-4">localhost:9100</td>
              <td className="py-2"><code>src/lib/zebra.ts</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </DocsLayout>
  );
}
