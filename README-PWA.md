# Meu Controle Financeiro 2.0 — PWA e modo offline

## Instalar no celular

### Android (Chrome)
1. Abra o site do projeto no Google Chrome.
2. Aguarde o carregamento completo com internet.
3. Use o botão **Como instalar** do painel ou o menu do Chrome (⋮) e escolha **Instalar app** / **Adicionar à tela inicial**.
4. Abra o aplicativo pelo ícone na tela inicial.

### iPhone ou iPad (Safari)
1. Abra o site no Safari.
2. Toque em **Compartilhar**.
3. Escolha **Adicionar à Tela de Início**.
4. Confirme e abra pelo ícone criado.

### Computador
No Chrome ou Edge, use o ícone de instalação da barra de endereço ou o menu do navegador.

## Como usar offline
- É necessário abrir o site pelo menos uma vez com internet para o navegador instalar o Service Worker e guardar a tela principal e os ícones.
- Depois disso, a tela principal abre sem internet e os lançamentos locais permanecem disponíveis.
- Contas, ganhos, gastos, perfis e reserva continuam gravados no armazenamento local do navegador/dispositivo.
- A biblioteca para importar PDFs é guardada no Cache Storage durante uma primeira abertura online; depois disso, a importação de PDF também pode funcionar offline.

## Onde ficam os dados
Os dados ficam no próprio aparelho, no armazenamento do navegador para este site. Não há conta online nem sincronização entre dispositivos. A senha do perfil é uma proteção dentro do app, não é criptografia do banco local.

**Importante:** não limpe os dados do site/navegador sem fazer um backup. Use a função **Exportar JSON** regularmente e guarde o arquivo em outro local. O navegador pode limitar ou limpar armazenamento em algumas situações.

## Relatórios financeiros
O painel calcula os gráficos com os registros existentes no perfil ativo. Para o histórico de contas pagas, o mês utilizado é o do vencimento, pois a versão atual não grava a data efetiva em que cada conta foi paga.

## Arquivos PWA
- `index.html`: aplicativo completo.
- `manifest.json`: configuração de instalação.
- `sw.js`: cache e abertura offline.
- `icons/icon-192.png` e `icons/icon-512.png`: ícones do aplicativo.
