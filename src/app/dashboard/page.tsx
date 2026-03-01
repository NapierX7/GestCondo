import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, CalendarDays, Users, AlertCircle } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-700 dark:text-slate-200">
              Encomendas Pendentes
            </CardTitle>
            <Package className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">12</div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
              +2 novas hoje
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-green-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-700 dark:text-slate-200">
              Reservas Hoje
            </CardTitle>
            <CalendarDays className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">3</div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
              Salão de Festas (19h)
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-purple-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-700 dark:text-slate-200">
              Total Moradores
            </CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">145</div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
              Ativos no sistema
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-red-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-700 dark:text-slate-200">
              Avisos Importantes
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">1</div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
              Manutenção Elevador
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="col-span-1 shadow-md">
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white">Últimas Encomendas</CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-400">
              Registradas recentemente na portaria.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full">
                      <Package className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-slate-900 dark:text-slate-100">Amazon Prime</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Apto 304 - Bloco A</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 rounded-full border border-yellow-200 dark:border-yellow-700">
                    Pendente
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 shadow-md">
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white">Próximas Reservas</CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-400">
              Agenda confirmada para os próximos dias.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4 border-l-4 border-green-600 pl-4 bg-green-50 dark:bg-green-900/20 p-3 rounded-r-lg shadow-sm">
                <div className="text-center min-w-[3rem]">
                  <span className="block text-xs text-green-700 dark:text-green-400 uppercase font-bold">Hoje</span>
                  <span className="block text-xl font-bold text-green-900 dark:text-green-100">19:00</span>
                </div>
                <div>
                  <h4 className="font-bold text-green-900 dark:text-green-100 text-sm">Salão de Festas</h4>
                  <p className="text-xs text-green-800 dark:text-green-300 font-medium">Aniversário Infantil - Apto 102</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 border-l-4 border-blue-600 pl-4 bg-blue-50 dark:bg-blue-900/20 p-3 rounded-r-lg shadow-sm">
                <div className="text-center min-w-[3rem]">
                  <span className="block text-xs text-blue-700 dark:text-blue-400 uppercase font-bold">Amanhã</span>
                  <span className="block text-xl font-bold text-blue-900 dark:text-blue-100">20:00</span>
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 dark:text-blue-100 text-sm">Churrasqueira 1</h4>
                  <p className="text-xs text-blue-800 dark:text-blue-300 font-medium">Confraternização - Apto 505</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
