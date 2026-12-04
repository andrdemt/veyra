# Veyra PWA para iPhone

Esta é a versão web instalável criada a partir do arquivo `Veyra.js`. Não precisa do Scriptable.

## Publicação gratuita

1. Faça backup dos seus dados no Veyra original em **Configurações → Dados e recuperação → Exportar**; mantenha a cópia em local privado.
2. No GitHub `andrdemt/veyra-app`, abra **Add file → Upload files** e envie `index.html`, `manifest.webmanifest`, `sw.js` e a pasta `icons` com os três arquivos de ícone. Na interface web, confira se os arquivos estão nos caminhos mostrados.
3. Abra **Settings → Pages → Build and deployment** e escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e salve.
4. Quando a publicação terminar, acesse `https://andrdemt.github.io/veyra-app/` no Safari do iPhone. Use **Compartilhar → Adicionar à Tela de Início**.
5. O PWA começa com dados vazios. Para migrar o backup do Veyra Scriptable, use **Configurações → Exportar ou importar dados → Importar backup** e cole o JSON do backup pessoal **somente no seu próprio iPhone**. Não publique backup no GitHub.

## Segurança e privacidade

- Os arquivos do repositório contém **código**, interface e ícones. Não incluem `financias-data.json` nem valores financeiros reais.
- Os registros são salvos no `localStorage` da origem do site, separadamente em cada dispositivo/perfil. A hospedagem recebe pedidos dos arquivos estáticos, mas não os registros financeiros.
- O app usa uma política CSP que bloqueia conexões realizadas pelos scripts para outros servidores (`connect-src 'none'`). O navegador ainda faz solicitações para carregar/atualizar os arquivos de código e envia metadados técnicos comuns de acesso à hospedagem.
- Os dados **não são criptografados** no `localStorage`. Pessoas que tenham acesso desbloqueado ao iPhone/perfil do navegador ou código malicioso em uma atualização poderiam acessar os dados. Não é equivalente a um cofre protegido por Face ID.
- Limpeza de dados do Safari, modo privado e mudanças de origem/endereço podem apagar ou separar o armazenamento. **Exporte backups privados com frequência.**
- Este pacote não inclui as notificações nativas nem o widget do Scriptable. Os lembretes continuam na interface, sem disparo automático de notificações.
- Evite publicar versões alteradas sem revisão: quem controla o código do site pode mudar o JavaScript entregue aos usuários.

## Teste antes de usar com valores reais

Teste Receber, Gastar, Contas, Caixinhas, fechamento/reabertura, offline, exportação e importação usando valores fictícios. O comportamento real no Safari do iOS não foi testado pelo autor deste pacote.
