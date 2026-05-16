# Vireon API

Backend de uma plataforma social focada em compartilhamento de imagens, conexões entre usuários e feed em tempo real.
O projeto foi desenvolvido com foco em arquitetura escalável, autenticação robusta, integridade de dados e performance de consultas.

---

## Sobre o projeto

O **Vireon API** é uma API REST construída em Node.js que permite:

- criação e autenticação de usuários
- publicação de imagens
- sistema de seguidores
- feed personalizado
- likes em posts
- gerenciamento seguro de sessões
- cache inteligente com Redis
- upload e processamento de imagens
- testes automatizados
- proteção contra abuso e ataques comuns

A proposta do projeto é simular um ambiente próximo de aplicações sociais modernas, priorizando:

- segurança
- consistência de dados
- escalabilidade
- boas práticas de backend
- organização de domínio

---

## Tecnologias utilizadas

### Backend

- Node.js
- Express
- PostgreSQL
- Redis
- Knex.js
- Socket.IO

### Segurança e autenticação

- JWT
- bcryptjs
- Zod
- express-rate-limit

### Upload e processamento

- Multer
- Sharp

### Testes

- Jest
- Supertest

---

## Funcionalidades

### Autenticação e segurança

- Login com email e senha
- JWT Access Token
- Refresh Token com rotação
- Logout e invalidação de sessão
- Recuperação de senha
- Verificação de email
- Middleware de autenticação
- Revogação de sessões ativas
- Rate limiting no login
- Bloqueio temporário por tentativas inválidas
- Hash seguro de senhas
- Expiração de tokens
- Auditoria básica de acesso
- Estrutura preparada para RBAC

### Posts e mídia

- CRUD completo de posts
- Upload de imagens
- Processamento e otimização de imagens
- Associação entre usuários e posts
- Validação de payloads com Zod

### Interações sociais

- Sistema de likes
- Sistema de seguidores
- Feed personalizado
- Contagem de likes por post
- Proteção contra duplicidade de likes
- Regra de integridade para follow/unfollow

### Performance

- Feed com paginação cursor-based
- Cache de feed com Redis
- Invalidação inteligente de cache
- Queries otimizadas
- Eliminação de N+1 queries
- Índices estratégicos no banco

### Qualidade e arquitetura

- Tratamento global de erros
- Respostas padronizadas
- Estrutura modular
- Testes automatizados
- Testes de autorização
- Testes de validação
- Testes de integridade
- Testes de cache

---

## Scripts disponíveis

```bash
# iniciar aplicação
npm run dev

# iniciar em produção
npm start

# executar testes
npm test

# modo watch
npm run test:watch

# cobertura de testes
npm run test:coverage
```

---

## Estrutura do projeto

```bash
src/
├── controllers/
├── services/
├── repositories/
├── middlewares/
├── routes/
├── validators/
├── utils/
├── jobs/
├── database/
├── tests/
└── server.js
```

---

## Arquitetura

A aplicação foi estruturada utilizando separação de responsabilidades:

- Controllers → camada HTTP
- Services → regras de negócio
- Repositories → acesso a dados
- Middlewares → autenticação, validação e tratamento
- Validators → schemas e validações
- Jobs → tarefas assíncronas e agendamentos

---

## Objetivos técnicos do projeto

Este projeto foi desenvolvido para aprofundar conhecimentos em:

- autenticação avançada
- arquitetura backend
- segurança de APIs
- escalabilidade
- modelagem relacional
- cache distribuído
- testes automatizados
- performance de consultas SQL
- processamento de imagens
- aplicações sociais em tempo real

---

## Status

Projeto em desenvolvimento contínuo.

Próximas evoluções planejadas:

- notificações em tempo real
- mensageria
- sistema de comentários
- upload distribuído
- observabilidade
- CI/CD
- deploy containerizado

---

## Licença

MIT License.
