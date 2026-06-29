# LexApp - projeto corrigido

## O que foi corrigido

- O login deixou de usar usuário fixo e passou a consumir `POST /api/auth/login`.
- O cadastro do profissional passou a consumir `POST /api/advogados`.
- A tela de clientes passou a consumir `GET /api/clientes`.
- A busca de clientes passou a consumir `GET /api/clientes?busca=texto`.
- O cadastro de cliente passou a consumir `POST /api/clientes`.
- A edição de cliente passou a consumir `PUT /api/clientes/{id}`.
- A exclusão/desativação passou a consumir `DELETE /api/clientes/{id}`.
- O arquivo `services/api.js` agora centraliza todas as chamadas da API.

## Atenção ao endereço da API

No arquivo `services/api.js`, ajuste a constante `API_BASE_URL` conforme o ambiente:

- Android Emulator: `http://10.0.2.2:8082/api`
- Expo Go no celular: `http://IP-DO-SEU-COMPUTADOR:8080/api`
- Navegador/local: `http://localhost:8080/api`

## Como rodar o app

```bash
npm install
npx expo start
```

## Backend compatível

Use o backend Spring Boot + MySQL disponibilizado junto com este projeto.
