import { DocsLayout } from '../components/DocsLayout';

export function UserDocs() {
  return (
    <DocsLayout title="Uživatelská příručka">
      <h2 className="text-xl font-semibold mt-0">Přehled</h2>
      <p>
        Aplikace Vivantis Tisk štítků slouží k rychlému generování a tisku štítků na palety.
        Na základě zadané váhy se automaticky vygeneruje správný typ štítku.
      </p>

      <h2 className="text-xl font-semibold mt-8">Jak tisknout štítek</h2>
      <ol className="space-y-3">
        <li>
          <strong>Zadejte číslo palety</strong> — naskenujte čtečkou nebo zadejte ručně do prvního pole.
        </li>
        <li>
          <strong>Zadejte váhu</strong> — váhu palety v kilogramech do druhého pole.
        </li>
        <li>
          <strong>Zobrazte štítek</strong> — klikněte na tlačítko „Zobrazit štítek". Zobrazí se náhled.
        </li>
        <li>
          <strong>Vytiskněte</strong> — zvolte jednu z možností:
          <ul className="mt-2 space-y-1">
            <li><strong>Tisknout na Zebru</strong> — odešle štítek přímo na připojenou Zebra tiskárnu.</li>
            <li><strong>Stáhnout PDF</strong> — stáhne štítek jako PDF soubor pro tisk na běžné tiskárně.</li>
          </ul>
        </li>
      </ol>

      <h2 className="text-xl font-semibold mt-8">Typy štítků</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2 pr-4">Váha</th>
              <th className="text-left py-2 pr-4">Typ štítku</th>
              <th className="text-left py-2">Popis</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-2 pr-4">do 15 kg</td>
              <td className="py-2 pr-4">Standardní</td>
              <td className="py-2">Logo, číslo palety, váha</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">nad 15 kg</td>
              <td className="py-2 pr-4">Těžká paleta</td>
              <td className="py-2">Logo, číslo palety, váha + výstražná ikona</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-semibold mt-8">Požadavky pro tisk na Zebru</h2>
      <p>Pro přímý tisk na Zebra tiskárnu je potřeba:</p>
      <ol className="space-y-2">
        <li>Zebra tiskárna připojená k počítači (USB nebo síť)</li>
        <li>
          Nainstalovaný <strong>Zebra Browser Print</strong> agent —{' '}
          <a
            href="https://www.zebra.com/us/en/support-downloads/printer-software/by-type/browser-print.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800"
          >
            stáhnout zde
          </a>
        </li>
        <li>Agent musí běžet na pozadí (ikona v systémové liště)</li>
      </ol>
      <p className="mt-3">
        Pokud Zebra Browser Print není dostupný, aplikace zobrazí upozornění a nabídne stažení PDF jako alternativu.
      </p>

      <h2 className="text-xl font-semibold mt-8">Rozměr štítku</h2>
      <p>
        Štítky jsou generovány v rozměru <strong>100 × 150 mm</strong> při rozlišení <strong>300 dpi</strong> (pro ZPL tisk).
        PDF verze má stejný rozměr stránky.
      </p>
    </DocsLayout>
  );
}
