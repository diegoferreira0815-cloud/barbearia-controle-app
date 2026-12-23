# Controle de Cortes — aplicativo para celular

**Link de acesso (Android, iOS e computador): https://diegoferreira0815-cloud.github.io/barbearia-controle-app/**

Painel de barbearia em formato de **aplicativo de celular (PWA)**: instala na tela inicial, abre em tela cheia, com navegação inferior (Início, Lançar, Histórico, Ajustes) e botões grandes para lançar o atendimento em poucos toques.

Os barbeiros lançam seus atendimentos e veem apenas os próprios ganhos. O administrador acompanha o faturamento por barbeiro, por dia e por período, com comissões, formas de pagamento e relatórios.

## O que melhorou nesta versão

- **App de celular de verdade**: instalável (Android e iPhone), ícone próprio, tela cheia, navegação inferior flutuante com botão central de lançamento e respeito à área segura do aparelho.
- **Visual moderno azul**: tema escuro azul-marinho/azul vivo por padrão (alternável para claro no botão do topo), cartões arredondados com sombra suave, indicador principal em destaque azul, serviços com ícone e brilho ao selecionar, ícone do app combinando.
- **Agenda de horários**: o barbeiro (ou o admin) marca data e hora para o cliente, com serviço, duração, telefone e observação; o app bloqueia marcar por cima de outro cliente do mesmo barbeiro, mostra os horários do dia e os próximos na tela inicial, e tem status (agendado, confirmado, atendido, faltou, cancelado), botão de WhatsApp para confirmar com o cliente e botão “Atender” que já abre o lançamento preenchido e marca o horário como atendido ao salvar.
- **Notificação para o barbeiro**: em Ajustes, cada barbeiro ativa as notificações no próprio celular e escolhe o lembrete (15, 30 ou 60 min antes). Ele é avisado quando um horário novo é marcado para ele, quando é confirmado/cancelado e no lembrete antes do atendimento, com vibração. Os avisos chegam com o app aberto ou em segundo plano; para notificação com o app totalmente fechado, é preciso adicionar Firebase Cloud Messaging com um servidor enviando os pushes (não incluído nesta versão estática).
- **Lançamento rápido**: serviços em cartões grandes, toque para adicionar e quantidade com +/−, botão “Repetir último atendimento”, cliente opcional, hora automática e total sempre visível no botão de salvar.
- **Pagamento e desconto**: Pix, Dinheiro, Cartão ou Outro, com desconto e total editável.
- **Comissão por barbeiro**: percentual cadastrado por barbeiro; cada lançamento já guarda a comissão e quanto fica para a barbearia.
- **Início com indicadores**: faturado no período, atendimentos, ticket médio, comissões, gráfico dos últimos 7 dias, ranking de barbeiros, pagamentos e serviços mais feitos.
- **Histórico de verdade**: agrupado por dia, com busca por cliente/serviço/barbeiro e apagar lançamento (barbeiro apaga só os próprios; admin apaga todos).
- **Relatórios**: PDF do período (com comissões e pagamentos), exportação CSV para Excel/Planilhas e resumo pronto para compartilhar no WhatsApp.
- **Serviços com tempo estimado** e opção de desativar sem apagar o histórico.
- **Modo de teste embutido**: sem configurar nada, o app abre com dados de exemplo só neste aparelho — ideal para testar no celular antes de colocar no ar.
- **Cache offline do app** e, com Firebase, cache local dos dados: lança mesmo com internet fraca e sincroniza depois.

## Testar agora (sem configurar nada)

Abra o `index.html` no navegador do celular ou do computador. Como o `firebaseConfig` está vazio, ele entra em **modo de teste**:

- `admin` / `admin123` — administrador
- `joao` / `123456` — barbeiro (pede troca de senha no primeiro acesso, comissão de 50%)
- `carlos` / `123456` — barbeiro (comissão de 40%)

Os dados de teste ficam só naquele aparelho/navegador. Em Ajustes (como admin) dá para zerar o teste.

## Colocar no ar para vários celulares (Firebase)

1. Crie um projeto em [console.firebase.google.com](https://console.firebase.google.com).
2. Em **Authentication**, ative o provedor **E-mail/senha**.
3. Em **Firestore Database**, crie o banco e, na aba **Regras**, cole o conteúdo de `firestore.rules` e publique.
4. Em **Configurações do projeto**, adicione um app Web e cole o objeto `firebaseConfig` no `index.html`, na linha `const firebaseConfig = {};`.
5. Crie o administrador: em **Authentication**, adicione o usuário `admin@barbearia.local` com uma senha e copie o UID. No Firestore, crie a coleção `usuarios` com um documento cujo ID seja esse UID e os campos:
   - `nome` (texto), `login` = `admin`, `papel` = `admin`
   - `trocarSenha` = `false` (booleano), `comissao` = `0` (número), `ativo` = `true` (booleano)
6. Publique a pasta inteira (incluindo `manifest.webmanifest`, `sw.js` e `icons/`) em qualquer hospedagem estática com HTTPS: Netlify, GitHub Pages, Firebase Hosting etc.

> A chave do `firebaseConfig` não é secreta: quem protege os dados são as regras do Firestore. Nunca coloque senha de administrador no código.

Registros antigos continuam valendo: lançamentos sem pagamento/comissão aparecem normalmente, e serviços antigos sem tempo/ativo são tratados como ativos.

## Android e iOS

É **um único aplicativo para Android e iOS** (PWA): o mesmo código roda nos dois, instala na tela inicial, abre em tela cheia com ícone próprio e recebe as notificações de horário. Não precisa de dois projetos separados nem de publicar em loja para usar na barbearia.

Com o app publicado em HTTPS:

- **Android (Chrome):** abra o endereço → menu ⋮ → **Instalar app** (ou o botão “Instalar” dentro do app, quando aparecer). Depois, em Ajustes do app, toque em **Ativar notificações**.
- **iPhone/iPad (Safari, iOS 16.4 ou mais novo):** abra o endereço → **Compartilhar** → **Adicionar à Tela de Início**. Abra pelo ícone criado e, em Ajustes do app, toque em **Ativar notificações** (no iOS a notificação só funciona com o app adicionado à Tela de Início).

Depois disso ele abre pelo ícone, em tela cheia, igual a um aplicativo da loja. Se um dia quiser publicar nas lojas (Google Play e App Store), o mesmo app pode ser empacotado com Capacitor reaproveitando este código — aí entram as contas de desenvolvedor das lojas.

## Estrutura

- `index.html` — o aplicativo inteiro (telas, regras e modo de teste)
- `manifest.webmanifest` + `sw.js` + `icons/` — instalação como app e cache offline
- `firestore.rules` — regras de segurança do banco
- `README.md` — este guia
