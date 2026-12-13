# Arquitetura — Projeto Evolução 2.0

## Direção
Aplicativo pessoal primeiro, com base preparada para uma futura edição comercial multi-tenant. O espaço pessoal permanece independente; nenhum dado ou personalização será compartilhado automaticamente.

## Camadas
- **Interface:** React + TypeScript + Vite.
- **Persistência local:** IndexedDB por Dexie.
- **Domínio:** tipos e serviços independentes da interface.
- **Sincronização:** outbox com IDs de operação, tentativas, backoff e estado de conflito.
- **Nuvem planejada:** PostgreSQL gerenciado por Supabase, usando Auth e RLS.
- **Distribuição inicial:** PWA instalável; empacotamento Android será avaliado depois.

## Regras de consistência
1. Salvar localmente antes de tentar sincronizar.
2. Cada operação tem UUID próprio; repetir uma tentativa não deve criar uma segunda operação lógica.
3. Nunca resolver conflitos por sobrescrita silenciosa.
4. Alterações independentes podem ser mescladas; conflitos reais devem preservar as versões e pedir decisão.
5. Arquivar é a primeira ação de exclusão.
6. Exclusão definitiva exige confirmação adicional e mantém tombstone até a política de retenção e sincronização permitir a purga segura.
7. Valores financeiros futuros devem usar `numeric`/decimal no PostgreSQL, nunca ponto flutuante binário.

## Isolamento
O primeiro espaço é pessoal e tem um único proprietário. A base usa `workspace_id` e `owner_user_id`; as políticas RLS verificam o usuário autenticado e sua associação como proprietário. O frontend recebe somente a chave pública anon. Segredos administrativos permanecem no servidor.

## Ambientes e implantação
Desenvolvimento, teste e produção devem ser separados. Migrações SQL são versionadas. A primeira migração ainda precisa ser aplicada e testada em projeto Supabase novo; não há conexão de nuvem nesta entrega.
