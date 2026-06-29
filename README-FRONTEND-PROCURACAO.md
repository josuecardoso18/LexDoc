# Correção do frontend - Emitir Procuração

Este pacote foi corrigido para incluir uma opção clara no menu principal do app:

- **Emitir Procuração**

## Arquivos adicionados

- `LexappNovo1-corrigido/screens/EmitirProcuracao.js`
- `LexappNovo1-corrigido/utils/procuracaoPdf.js`

## Arquivos alterados

- `LexappNovo1-corrigido/navigation/AppNavigator.js`
- `LexappNovo1-corrigido/screens/Home.js`

## Como usar

1. Inicie o backend Spring Boot.
2. Inicie o app Expo.
3. Faça login como advogado.
4. Na tela inicial, toque em **Emitir Procuração**.
5. Selecione o cliente.
6. Toque em **Emitir procuração em PDF**.

O PDF será gerado com os dados do cliente selecionado e do advogado logado.
