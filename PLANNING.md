# Projeto VB - Sistema de Gestão de Condomínios Inteligente

## 1. Visão Geral
Sistema SaaS para gestão de condomínios focado em segurança, eficiência e modernidade. O diferencial principal é a gestão de encomendas via QR Code e a facilidade de uso para porteiros e moradores.

## 2. Objetivos do MVP (Produto Mínimo Viável)
Validar a hipótese de valor com funcionalidades essenciais:
1.  **Gestão de Encomendas com QR Code**:
    -   Registro rápido pelo porteiro.
    -   Geração automática de QR Code único.
    -   Confirmação de retirada via escaneamento.
    -   Histórico auditável.
2.  **Gestão de Reservas**:
    -   Calendário de áreas comuns.
    -   Solicitação e aprovação.
3.  **Controle de Acesso Básico**:
    -   Cadastro de moradores e unidades.

## 3. Arquitetura Técnica
-   **Frontend**: Next.js 14 (App Router) + React.
-   **Estilização**: Tailwind CSS + Shadcn/UI (para componentes modernos e acessíveis).
-   **Backend**: API Routes do Next.js (Server Actions).
-   **Banco de Dados**: SQLite (para protótipo local) ou PostgreSQL (Supabase) para produção.
-   **Autenticação**: NextAuth.js (ou similar).
-   **QR Code**: Biblioteca `qrcode.react` ou similar.

## 4. Estrutura de Dados (Esboço)

### Usuários (Users)
-   `id`: UUID
-   `nome`: String
-   `email`: String
-   `tipo`: Enum ('admin', 'sindico', 'porteiro', 'morador')
-   `unidade`: String (Apto/Bloco)

### Encomendas (Deliveries)
-   `id`: UUID
-   `destinatario_id`: UUID (User)
-   `porteiro_id`: UUID (User)
-   `descricao`: String
-   `data_chegada`: DateTime
-   `codigo_rastreio`: String (opcional)
-   `status`: Enum ('pendente', 'entregue')
-   `qr_code_hash`: String (único para validação)
-   `data_retirada`: DateTime
-   `retirado_por_id`: UUID (User)

### Reservas (Reservations)
-   `id`: UUID
-   `area_comum`: String
-   `data_reserva`: DateTime
-   `solicitante_id`: UUID
-   `status`: Enum ('pendente', 'aprovado', 'rejeitado')

## 5. Próximos Passos (Roadmap)
1.  [x] Planejamento Inicial.
2.  [ ] Configuração do Ambiente (Next.js + Tailwind).
3.  [ ] Implementação do Banco de Dados (Schema).
4.  [ ] Desenvolvimento do Módulo de Encomendas (QR Code).
5.  [ ] Desenvolvimento do Dashboard (Porteiro/Morador).
6.  [ ] Testes e Validação.

## 6. Diferenciais Competitivos (Baseado nos Docs)
-   **Tecnologia Percebida**: O uso de QR Code moderniza a imagem do condomínio.
-   **Segurança Jurídica**: Registro digital elimina "disse-me-disse" sobre entregas.
-   **Escalabilidade**: Modelo SaaS permite atender múltiplos condomínios com a mesma base.
