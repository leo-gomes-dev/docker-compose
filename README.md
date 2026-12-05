# Contador de Visitas com Express, Redis e Docker

Aplicação Node.js simples utilizando **Express** e **Redis** totalmente conteinerizada com **Docker** e **Docker Compose**. A API contabiliza e exibe quantas vezes a página principal foi atualizada, armazenando o estado em memória no Redis.

## Tecnologias Utilizadas

- **Node.js** (v24)
- **Express**
- **Redis** (via `ioredis`)
- **Docker & Docker Compose**

## Estrutura do Projeto

```text
.
├── docker-compose.yml   # Orquestração dos serviços (app e redis)
└── src/
    ├── Dockerfile       # Imagem da aplicação Node.js
    ├── index.js         # Servidor Express e conexão com Redis
    └── package.json     # Dependências do projeto
```
