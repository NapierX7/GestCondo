import { Encomenda, User } from './types';

// Dados Mockados para Simulação
export const MOCK_USERS: User[] = [
  { id: '1', nome: 'João Silva', tipo: 'morador' },
  { id: '2', nome: 'Maria Oliveira', tipo: 'morador' },
  { id: '3', nome: 'Carlos Porteiro', tipo: 'porteiro' },
];

export const MOCK_ENCOMENDAS: Encomenda[] = [
  {
    id: 'enc-001',
    morador: 'João Silva',
    apto: '101',
    descricao: 'Caixa Amazon',
    dataChegada: new Date('2023-10-25T10:00:00'),
    status: 'pendente',
    qrCodeHash: 'hash-unico-001',
  },
  {
    id: 'enc-002',
    morador: 'Maria Oliveira',
    apto: '205',
    descricao: 'Envelope Banco',
    dataChegada: new Date('2023-10-24T14:30:00'),
    dataRetirada: new Date('2023-10-24T18:00:00'),
    status: 'entregue',
    qrCodeHash: 'hash-unico-002',
  },
];

// Função para simular busca de encomendas
export async function getEncomendas(): Promise<Encomenda[]> {
  // Simula delay de rede
  return new Promise((resolve) => {
    setTimeout(() => resolve([...MOCK_ENCOMENDAS]), 500);
  });
}
