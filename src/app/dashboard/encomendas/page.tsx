import EncomendasList from '@/components/encomendas/EncomendasList';

export default function EncomendasPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Encomendas
        </h1>
        <p className="text-muted-foreground text-slate-500">
          Gerencie o recebimento e entrega de encomendas com QR Code.
        </p>
      </div>
      
      <EncomendasList />
    </div>
  );
}
