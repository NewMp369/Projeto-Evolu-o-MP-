# Projeto Evolução 2.0 — versão pessoal integrada

Aplicativo pessoal mobile-first, instalável como PWA, com armazenamento local IndexedDB e exportação/importação de backup.

## Executar

Requer Node.js 20+ (não usa dependências externas para executar esta versão).

```bash
npm run dev
```

Para gerar a versão estática:

```bash
npm run build
npm run preview
```

A pasta `dist/` pode ser publicada em hospedagem estática. O build copia o shell PWA e seus arquivos sem depender de download de pacotes. Os caminhos são relativos para suportar publicação em subdiretório, inclusive GitHub Pages.

## Funcionalidades implementadas nesta entrega

- Central de Comando com indicadores derivados dos registros locais.
- Quatro pilares independentes: Corpo, Mente, Espírito e Financeiro.
- Registros locais para treinos com cronômetro de início/fim, medições e recuperação.
- Leituras, cursos, estudos e ideias.
- Orações, gratidão, meditação e reflexões.
- Movimentações financeiras, dívidas, recebíveis, negócios e investimentos (controle manual; sem conexão bancária).
- Calendário mensal e eventos por pilar.
- Metas com prazo e progresso.
- Diário livre e guiado.
- Desafios semanais rotativos para Corpo, Mente, Espírito e Financeiro; progresso e XP preservados em backup.
- Ciclos de 30 dias para orientar evolução de longo prazo.
- Laboratório local com 16 ideias de negócios, hipóteses de monetização e primeiros testes de validação; ideias podem virar projetos financeiros.
- Perfil com nome verdadeiro e codinome.
- Galeria inicial de patentes e raridades de medalhas.
- Assistente local demonstrativo com análises simples dos registros; não é um LLM conectado.
- Busca global, arquivamento, restauração e exclusão confirmada.
- Temas preto/dourado, grafite e claro; cores independentes por pilar.
- Ilustração vetorial original na Central de Comando e cache PWA atualizado para uso offline.
- Exportação e importação JSON, IndexedDB e fila local de operações pendentes.
- PWA e cache do shell para abrir a interface offline após a primeira visita.

## Limites que exigem configuração externa

Esta entrega é uma versão pessoal local-first funcional, não um serviço de nuvem já conectado. Login por e-mail, recuperação de senha, sincronização multiaparelho, backup automático remoto, biometria, criptografia ponta a ponta, notificações push com o app fechado e integração real com modelos de IA exigem serviços de servidor, credenciais e implementação/testes adicionais. Não há chave secreta no frontend. O armazenamento IndexedDB do navegador não é criptografia em repouso.

O SQL em `supabase/migrations/` é a base inicial de isolamento por espaço pessoal e RLS; deve ser revisado e testado em um projeto Supabase novo antes de receber dados reais. O motor de sincronização remoto não está ativado nesta entrega. A fila local registra alterações para integração futura.

## Dados e privacidade

- Os registros ficam no armazenamento local do navegador/aparelho.
- Use Configurações → Exportar backup com frequência.
- Limpar dados do navegador pode apagar os registros locais; mantenha cópias externas.
- Não use esta versão como substituto de um sistema bancário, prontuário ou cofre de senhas.
- Não coloque `service_role` ou segredos no cliente.

## Publicação no GitHub Pages

1. Envie os arquivos do projeto para o repositório.
2. Configure Pages para publicar a pasta raiz ou `dist/`, conforme seu fluxo de deploy.
3. Se publicar `dist/`, rode `npm run build` antes de enviar o conteúdo gerado.
4. Abra o endereço publicado uma vez com internet para instalar o shell PWA; depois teste modo avião.
5. Faça backup antes de qualquer atualização importante.

## Estrutura

- `public/app.js`: aplicação local e regras de interface.
- `public/app.css`: identidade visual responsiva.
- `public/sw.js`: service worker e cache offline.
- `public/manifest.webmanifest`: instalação PWA.
- `supabase/migrations/`: base SQL inicial para futura sincronização segura.
- `src/`: scaffold React/TypeScript inicial preservado como referência de arquitetura; a interface funcional desta entrega é o shell estático local-first sem dependências externas.
