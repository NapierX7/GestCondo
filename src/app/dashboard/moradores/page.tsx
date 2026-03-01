import { Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function MoradoresPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Moradores
        </h1>
        <p className="text-slate-900 dark:text-white font-semibold text-lg">
          Gerencie o cadastro de moradores e unidades.
        </p>
      </div>

      <div className="flex items-center space-x-2">
        <Input className="max-w-sm border-slate-400 dark:border-slate-600 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 dark:bg-slate-900 font-medium" placeholder="Buscar por nome ou apartamento..." />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Placeholder cards */}
        {['João Silva (101)', 'Maria Oliveira (205)', 'Pedro Santos (302)'].map((morador) => (
          <Card key={morador} className="hover:shadow-md transition-shadow border-slate-300 dark:border-slate-600 dark:bg-slate-900">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Residente
              </CardTitle>
              <Users className="h-4 w-4 text-purple-700 dark:text-purple-300" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-slate-950 dark:text-white">{morador.split('(')[0].trim()}</div>
              <p className="text-sm text-slate-800 dark:text-slate-200 mt-2 font-bold">
                Apto {morador.split('(')[1].replace(')', '')}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
