import { Sidebar } from '@/components/layout/Sidebar';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`min-h-screen bg-slate-50 flex ${inter.className}`}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 ml-64 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Painel de Controle
            </h1>
            <p className="text-slate-500 text-sm">Bem-vindo ao sistema VB</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="bg-white p-2 rounded-full shadow-sm border border-slate-200">
              <span className="h-8 w-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                JS
              </span>
            </div>
          </div>
        </header>

        <main>{children}</main>
      </div>
    </div>
  );
}
