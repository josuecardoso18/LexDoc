# Alteração incluída: Procuração em PDF

Arquivos alterados:

- `LexappNovo1-corrigido/package.json`
- `LexappNovo1-corrigido/services/api.js`
- `LexappNovo1-corrigido/screens/Login.js`
- `LexappNovo1-corrigido/screens/Home.js`
- `LexappNovo1-corrigido/screens/Clientes.js`

## Como rodar

No app:

```bash
cd LexappNovo1-corrigido
npm install
npx expo install expo-print expo-sharing
npx expo start
```

No backend:

```bash
cd lexapp-backend-spring
mvn spring-boot:run
```

## Funcionamento

1. O advogado faz login.
2. O app busca os dados completos do advogado pelo endpoint `/api/advogados/{id}`.
3. Ao abrir a tela de clientes, o advogado é passado para a tela.
4. Ao abrir um cliente, aparece o botão `Gerar procuração em PDF`.
5. O PDF é gerado com `expo-print` e compartilhado com `expo-sharing`.
