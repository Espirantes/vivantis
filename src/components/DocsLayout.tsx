import { Link } from 'react-router-dom';

interface DocsLayoutProps {
  title: string;
  children: React.ReactNode;
}

export function DocsLayout({ title, children }: DocsLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/">
            <img src="/vivantis-logo.png" alt="Vivantis" className="h-8" />
          </Link>
          <div className="h-6 w-px bg-gray-300" />
          <nav className="flex items-center gap-4 text-sm">
            <Link to="/" className="text-gray-500 hover:text-gray-900">Aplikace</Link>
            <Link to="/docs/user" className="text-gray-500 hover:text-gray-900">Uživatelská příručka</Link>
            <Link to="/docs/technical" className="text-gray-500 hover:text-gray-900">Technická dokumentace</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">{title}</h1>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 prose prose-gray max-w-none">
          {children}
        </div>
      </main>
    </div>
  );
}
