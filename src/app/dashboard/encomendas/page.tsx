import EncomendasList from '@/components/encomendas/EncomendasList';

export default function EncomendasPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
          Encomendas
        </h1>
        <p className="text-slate-800 dark:text-slate-200 font-semibold text-lg">
          Gerencie o recebimento e entrega de encomendas com QR Code.
        </p>
      </div>
      
      <EncomendasList />
    </div>
  );
}
