# Status — Projeto Evolução 2.0

## Entrega integrada pessoal

A experiência estática local-first foi conectada ao `index.html` e implementa as áreas principais em uma única aplicação. Os dados são persistidos no IndexedDB do navegador e há exportação/importação JSON.

### Implementado no cliente
- Central de Comando e navegação responsiva.
- Corpo, Mente, Espírito e Financeiro com formulários e histórico local.
- Cronômetro de treino com gravação da duração.
- Calendário mensal, eventos e tarefas.
- Metas, diário livre/guiado, temporadas e missões manuais.
- Perfil com nome e codinome.
- Patentes/medalhas como estrutura inicial.
- Assistente local baseado em regras e agregações simples.
- Busca, arquivamento, restauração e exclusão com confirmação.
- Temas e cores por pilar.
- Backup manual e fila local de operações pendentes.
- PWA com cache de arquivos estáticos.

### Não ativado / requer credenciais e validação externa
- Autenticação Supabase, recuperação de conta e sessão multiaparelho.
- Sincronização remota e resolução de conflitos em servidor.
- Backup automático na nuvem.
- Biometria/PIN seguro do sistema operacional.
- Criptografia ponta a ponta/criptografia de dados em repouso.
- Integração com LLM por backend seguro.
- Push notifications agendadas quando o app estiver fechado.
- Integração com Google Calendar, bancos, corretoras ou pagamentos.

### Verificações realizadas
- `node --check public/app.js` sem erros de sintaxe.
- Caminhos relativos para publicação em subdiretório.
- Não foi possível validar build Vite ou testes reais de navegador nesta sessão; o Chromium headless não concluiu a execução. O build estático sem dependências foi executado separadamente. Fazer teste em navegador Android/desktop antes de usar com dados importantes.

### Segurança
A base local não deve ser descrita como criptografada. O SQL Supabase é um ponto de partida e requer revisão, testes RLS, configuração de Auth e auditoria antes de ativar nuvem ou armazenar dados sensíveis.
