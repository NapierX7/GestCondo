import { AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AvisosPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Avisos
        </h1>
        <p className="text-muted-foreground text-slate-600 dark:text-slate-400 font-medium">
          Mural de avisos importantes para o condomínio.
        </p>
      </div>

      <div className="grid gap-6">
        {/* Placeholder cards */}
        <Card className="border-l-4 border-l-red-600 bg-red-50 dark:bg-red-900/20 shadow-sm">
          <CardHeader className="flex flex-row items-center gap-2 pb-2">
            <AlertCircle className="h-5 w-5 text-red-700 dark:text-red-400" />
            <CardTitle className="text-lg font-bold text-red-900 dark:text-red-100">
              Manutenção no Elevador Social
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-800 dark:text-slate-200 font-medium">
              Prezados moradores, informamos que o elevador social passará por manutenção preventiva nesta sexta-feira (27/10), das 09h às 14h. Por favor, utilizem o elevador de serviço.
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-4 font-semibold">
              Postado em 25 de Outubro às 08:00
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-600 bg-blue-50 dark:bg-blue-900/20 shadow-sm">
          <CardHeader className="flex flex-row items-center gap-2 pb-2">
            <AlertCircle className="h-5 w-5 text-blue-700 dark:text-blue-400" />
            <CardTitle className="text-lg font-bold text-blue-900 dark:text-blue-100">
              Coleta de Lixo Reciclável
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-800 dark:text-slate-200 font-medium">
              Lembramos a todos que a coleta seletiva ocorre todas as terças e quintas. Por favor, deixem os resíduos devidamente separados na área de serviço até as 08h.
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-4 font-semibold">
              Postado em 20 de Outubro às 10:30
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
