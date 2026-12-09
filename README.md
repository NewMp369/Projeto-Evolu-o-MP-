# Projeto Evolução — Movimento Verdadeiro

Primeira versão funcional (PWA) do aplicativo pessoal.

## O que já funciona
- Painel diário dividido em manhã, tarde e noite.
- Checklist diário que salva marcações no próprio navegador.
- Programação semanal de treinos e recuperação.
- Catálogo dos exercícios físicos por dia.
- Três áreas mentais: inteligência emocional, disciplina, foco e memória.
- Mantras e afirmação 3–6–9 preservados.
- Espaço de gratidão.
- Avaliação semanal de 0 a 10.
- Histórico resumido.
- Exportação e importação de backup JSON.
- Instalação como aplicativo quando servido por HTTPS.
- Cache offline básico via Service Worker.

## Como testar rapidamente no computador
Abra `index.html` em um navegador moderno. O painel e os registros locais funcionam. A instalação PWA e o modo offline exigem servir o site por HTTPS ou localhost.

## Como colocar no ar gratuitamente
Uma opção simples é GitHub Pages:
1. Crie uma conta no GitHub.
2. Crie um repositório público chamado `projeto-evolucao`.
3. Envie todos os arquivos e pastas desta pasta para a raiz do repositório.
4. Em Settings > Pages, escolha Deploy from a branch, selecione `main` e `/root`, e salve.
5. Aguarde a URL publicada. Abra-a no Chrome do Android.
6. Use o menu do Chrome > Instalar app ou Adicionar à tela inicial.

Também pode usar outro serviço de hospedagem estática com HTTPS.

## Dados e privacidade
Os checklists, reflexões e avaliações ficam armazenados localmente no navegador do dispositivo (`localStorage`). Não há conta, sincronização em nuvem ou envio automático de dados. Se limpar os dados do navegador, o histórico pode ser perdido; use Exportar meus dados para guardar um backup JSON. A importação deve ser feita no mesmo aplicativo.

## Limitações desta versão
- Não há notificações automáticas programadas.
- Não há sincronização entre aparelhos.
- Não é um aplicativo nativo APK nem está publicado na Play Store.
- A seção das dez orações está reservada para preenchimento posterior.
- O conteúdo de treino é uma base inicial conservadora e deve ser ajustado à condição atual, técnica, equipamentos e recuperação do usuário.
- O Google Fonts depende de conexão; se estiver offline, o navegador usa fontes de reserva.

## Próximas melhorias possíveis
- Lembretes configuráveis.
- Temporizador de treino e descanso.
- Gráficos de evolução por semana e mês.
- Cadastro de medidas e cargas.
- Sincronização e autenticação, caso desejadas.
- Empacotamento Android (APK/AAB) depois de validar a versão PWA.
