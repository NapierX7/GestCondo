import { CalendarDays } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReservasPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Reservas
        </h1>
        <p className="text-slate-900 dark:text-white font-semibold text-lg">
          Agende e gerencie reservas de áreas comuns.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Placeholder cards */}
        {['Salão de Festas', 'Churrasqueira 1', 'Churrasqueira 2', 'Quadra Poliesportiva'].map((area) => (
          <Card key={area} className="hover:shadow-md transition-shadow cursor-pointer border-slate-300 dark:border-slate-600 dark:bg-slate-900">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Área Comum
              </CardTitle>
              <CalendarDays className="h-4 w-4 text-blue-700 dark:text-blue-300" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-slate-950 dark:text-white">{area}</div>
              <p className="text-sm text-slate-800 dark:text-slate-200 mt-2 font-bold">
                Disponível para hoje
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
