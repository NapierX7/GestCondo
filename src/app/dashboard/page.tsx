import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, CalendarDays, Users, AlertCircle } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Encomendas Pendentes
            </CardTitle>
            <Package className="h-4 w-4 text-blue-700 dark:text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-950 dark:text-white">12</div>
            <p className="text-sm text-slate-800 dark:text-slate-200 mt-1 font-bold">
              +2 novas hoje
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-green-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Reservas Hoje
            </CardTitle>
            <CalendarDays className="h-4 w-4 text-green-700 dark:text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-950 dark:text-white">3</div>
            <p className="text-sm text-slate-800 dark:text-slate-200 mt-1 font-bold">
              Salão de Festas (19h)
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-purple-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Total Moradores
            </CardTitle>
            <Users className="h-4 w-4 text-purple-700 dark:text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-950 dark:text-white">145</div>
            <p className="text-sm text-slate-800 dark:text-slate-200 mt-1 font-bold">
              Ativos no sistema
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-red-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Avisos Importantes
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-red-700 dark:text-red-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-950 dark:text-white">1</div>
            <p className="text-sm text-slate-800 dark:text-slate-200 mt-1 font-bold">
              Manutenção Elevador
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="col-span-1 shadow-md">
          <CardHeader>
            <CardTitle className="text-slate-950 dark:text-white text-xl font-bold">Últimas Encomendas</CardTitle>
            <CardDescription className="text-slate-800 dark:text-slate-200 font-semibold">
              Registradas recentemente na portaria.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between border-b border-slate-300 dark:border-slate-600 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full">
                      <Package className="h-4 w-4 text-blue-800 dark:text-blue-300" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-slate-950 dark:text-slate-50">Amazon Prime</p>
                      <p className="text-xs text-slate-700 dark:text-slate-300 font-bold">Apto 304 - Bloco A</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-900 dark:text-yellow-100 rounded-full border border-yellow-300 dark:border-yellow-600">
                    Pendente
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 shadow-md">
          <CardHeader>
            <CardTitle className="text-slate-950 dark:text-white text-xl font-bold">Próximas Reservas</CardTitle>
            <CardDescription className="text-slate-800 dark:text-slate-200 font-semibold">
              Agenda confirmada para os próximos dias.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4 border-l-4 border-green-600 pl-4 bg-green-50 dark:bg-green-900/20 p-3 rounded-r-lg shadow-sm">
                <div className="text-center min-w-[3rem]">
                  <span className="block text-xs text-green-800 dark:text-green-300 uppercase font-extrabold">Hoje</span>
                  <span className="block text-xl font-extrabold text-green-950 dark:text-green-50">19:00</span>
                </div>
                <div>
                  <h4 className="font-bold text-green-950 dark:text-green-50 text-sm">Salão de Festas</h4>
                  <p className="text-xs text-green-900 dark:text-green-200 font-bold">Aniversário Infantil - Apto 102</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 border-l-4 border-blue-600 pl-4 bg-blue-50 dark:bg-blue-900/20 p-3 rounded-r-lg shadow-sm">
                <div className="text-center min-w-[3rem]">
                  <span className="block text-xs text-blue-800 dark:text-blue-300 uppercase font-extrabold">Amanhã</span>
                  <span className="block text-xl font-extrabold text-blue-950 dark:text-blue-50">20:00</span>
                </div>
                <div>
                  <h4 className="font-bold text-blue-950 dark:text-blue-50 text-sm">Churrasqueira 1</h4>
                  <p className="text-xs text-blue-900 dark:text-blue-200 font-bold">Confraternização - Apto 505</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
