'use client';

import { useState } from 'react';
import { Encomenda } from '@/lib/types';
import { MOCK_ENCOMENDAS } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Package, QrCode, CheckCircle, Search, Plus } from 'lucide-react';
import { formatDate } from '@/lib/date-utils';
import { QRCodeSVG } from 'qrcode.react';

export default function EncomendasList() {
  const [encomendas, setEncomendas] = useState<Encomenda[]>(MOCK_ENCOMENDAS);
  const [showForm, setShowForm] = useState(false);
  const [selectedEncomenda, setSelectedEncomenda] = useState<Encomenda | null>(null);
  const [newEncomenda, setNewEncomenda] = useState({ morador: '', apto: '', descricao: '' });

  const handleAddEncomenda = (e: React.FormEvent) => {
    e.preventDefault();
    const nova: Encomenda = {
      id: `enc-${Date.now()}`,
      morador: newEncomenda.morador,
      apto: newEncomenda.apto,
      descricao: newEncomenda.descricao,
      dataChegada: new Date(),
      status: 'pendente',
      qrCodeHash: `hash-${Date.now()}`,
    };
    setEncomendas([nova, ...encomendas]);
    setNewEncomenda({ morador: '', apto: '', descricao: '' });
    setShowForm(false);
  };

  const handleConfirmarRetirada = (id: string) => {
    setEncomendas(encomendas.map(enc => 
      enc.id === id 
        ? { ...enc, status: 'entregue', dataRetirada: new Date() } 
        : enc
    ));
    setSelectedEncomenda(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Gerenciar Encomendas</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-700 hover:bg-blue-800 text-white shadow-md">
          <Plus className="mr-2 h-4 w-4" /> Nova Encomenda
        </Button>
      </div>

      {showForm && (
        <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/20 shadow-md">
          <CardHeader>
            <CardTitle className="text-blue-900 dark:text-blue-100">Registrar Nova Encomenda</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddEncomenda} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-500"
                  placeholder="Nome do Morador"
                  value={newEncomenda.morador}
                  onChange={(e) => setNewEncomenda({ ...newEncomenda, morador: e.target.value })}
                  required
                />
                <Input
                  className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-500"
                  placeholder="Apartamento / Bloco"
                  value={newEncomenda.apto}
                  onChange={(e) => setNewEncomenda({ ...newEncomenda, apto: e.target.value })}
                  required
                />
              </div>
              <Input
                className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-500"
                placeholder="Descrição (ex: Caixa Amazon, Envelope)"
                value={newEncomenda.descricao}
                onChange={(e) => setNewEncomenda({ ...newEncomenda, descricao: e.target.value })}
                required
              />
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700">
                  Cancelar
                </Button>
                <Button type="submit" variant="success" className="bg-green-700 hover:bg-green-800 text-white shadow-sm">
                  Salvar Registro
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {encomendas.map((enc) => (
          <Card key={enc.id} className={`transition-all shadow-sm ${enc.status === 'entregue' ? 'bg-slate-100 dark:bg-slate-900/50 border-slate-300 dark:border-slate-700' : 'bg-white dark:bg-slate-900 border-l-4 border-l-blue-600 shadow-md'}`}>
            <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full shadow-sm ${enc.status === 'entregue' ? 'bg-green-200 dark:bg-green-900/30' : 'bg-blue-100 dark:bg-blue-900/30'}`}>
                  <Package className={`h-6 w-6 ${enc.status === 'entregue' ? 'text-green-800 dark:text-green-400' : 'text-blue-700 dark:text-blue-400'}`} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-950 dark:text-white text-lg">{enc.descricao}</h3>
                  <p className="text-sm text-slate-800 dark:text-slate-200 font-bold">
                    {enc.morador} - Apto {enc.apto}
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 font-bold">
                    Chegou em: {formatDate(enc.dataChegada)}
                  </p>
                  {enc.status === 'entregue' && enc.dataRetirada && (
                    <p className="text-xs text-green-900 dark:text-green-200 font-bold mt-1 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full inline-block border border-green-300 dark:border-green-700">
                      Retirado em: {formatDate(enc.dataRetirada)}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                {enc.status === 'pendente' ? (
                  <>
                    <Button variant="outline" size="sm" onClick={() => setSelectedEncomenda(enc)} className="border-blue-600 text-blue-800 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:border-blue-700 transition-colors font-semibold">
                      <QrCode className="mr-2 h-4 w-4" /> Ver QR Code
                    </Button>
                    <Button size="sm" variant="success" onClick={() => handleConfirmarRetirada(enc.id)} className="bg-green-700 hover:bg-green-800 text-white shadow-sm transition-colors font-semibold">
                      <CheckCircle className="mr-2 h-4 w-4" /> Confirmar
                    </Button>
                  </>
                ) : (
                  <span className="flex items-center text-sm font-bold text-green-800 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-4 py-2 rounded-full border border-green-300 dark:border-green-800">
                    <CheckCircle className="mr-2 h-4 w-4" /> Entregue
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal de QR Code (Simulado) */}
      {selectedEncomenda && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl p-8 max-w-sm w-full shadow-2xl border-2 border-slate-200 dark:border-slate-700 scale-100 animate-in zoom-in-95 duration-200 dark:bg-slate-900">
            <div className="text-center space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-950 dark:text-white">Código de Retirada</h3>
                <p className="text-base font-bold text-slate-700 dark:text-slate-300 mt-2">Apresente este código na portaria</p>
              </div>
              
              <div className="flex justify-center p-6 bg-white rounded-xl border-4 border-slate-200 dark:border-slate-700 shadow-inner">
                <QRCodeSVG value={selectedEncomenda.qrCodeHash} size={200} />
              </div>
              
              <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg text-left text-sm border-2 border-slate-200 dark:border-slate-700">
                <p className="mb-2"><strong className="text-slate-900 dark:text-white text-base">Item:</strong> <span className="text-slate-800 dark:text-slate-200 font-bold ml-1 text-base">{selectedEncomenda.descricao}</span></p>
                <p><strong className="text-slate-900 dark:text-white text-base">Destinatário:</strong> <span className="text-slate-800 dark:text-slate-200 font-bold ml-1 text-base">{selectedEncomenda.morador}</span></p>
              </div>

              <Button className="w-full bg-slate-950 hover:bg-slate-800 text-white font-bold h-12 text-lg dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200" onClick={() => setSelectedEncomenda(null)}>
                Fechar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
