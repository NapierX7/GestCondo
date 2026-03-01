export type StatusEncomenda = 'pendente' | 'entregue';

export interface Encomenda {
  id: string;
  morador: string;
  apto: string;
  descricao: string;
  dataChegada: Date;
  dataRetirada?: Date;
  status: StatusEncomenda;
  codigoRastreio?: string;
  qrCodeHash: string; // Hash único para gerar o QR Code
}

export interface User {
  id: string;
  nome: string;
  tipo: 'porteiro' | 'morador' | 'admin';
}
