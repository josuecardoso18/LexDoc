# LexApp Backend - Spring Boot + MySQL

Backend reconstruído a partir das telas do app React Native/Expo.

## Como rodar
1. Crie o banco MySQL: `CREATE DATABASE lexapp_db;`
2. Ajuste usuário/senha em `src/main/resources/application.properties`.
3. Execute: `mvn spring-boot:run`
4. Base da API: `http://localhost:8080/api`

## Endpoints
- POST `/api/auth/login`
- POST `/api/advogados`
- GET `/api/advogados`
- GET `/api/advogados/{id}`
- GET `/api/clientes?busca=texto`
- POST `/api/clientes`
- GET `/api/clientes/{id}`
- PUT `/api/clientes/{id}`
- DELETE `/api/clientes/{id}` desativa o perfil.
