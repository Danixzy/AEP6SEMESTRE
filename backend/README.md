# Dev Planner API

API REST construída com Node.js, Express e MongoDB para o projeto Dev Planner. Responsável pela autenticação, gerenciamento de projetos e tarefas em formato Kanban.

## Pré-requisitos

- Node.js 18 ou superior
- npm (instalado com o Node)
- Instância do MongoDB (local ou na nuvem)

## Configuração do ambiente

1. Copie o arquivo de variáveis de ambiente:
   ```bash
   cp .env.example .env
   ```
2. Edite `.env` informando:
   - `MONGODB_URI`: string de conexão do MongoDB
   - `JWT_SECRET`: chave segura para assinar tokens JWT
   - `PORT`: porta opcional (padrão 5000)

## Instalação

```bash
npm install
```

## Scripts Disponíveis

- `npm run dev`: inicia o servidor com Nodemon (recarga automática)
- `npm start`: executa o servidor em modo produção

## Execução

```bash
npm run dev
```

O servidor iniciará em `http://localhost:5000`. Use o endpoint `/health` para checar o status.

## Estrutura resumida

```
src/
├── app.js             # instancia Express, middlewares e rotas
├── server.js          # inicia servidor e conecta ao MongoDB
├── config/db.js       # conexão com banco
├── controllers/       # regras de negócio (auth, projects, tasks)
├── middleware/        # tratamentos de erro, auth, validação
├── models/            # schemas Mongoose (User, Project, Task)
├── routes/            # rotas agrupadas por recurso
└── validators/        # validações com express-validator
```

## Rotas principais

| Método | Rota                              | Descrição                            |
| ------ | --------------------------------- | ------------------------------------ |
| POST   | `/api/auth/register`              | Criar usuário                        |
| POST   | `/api/auth/login`                 | Autenticar e obter token             |
| GET    | `/api/projects`                   | Listar projetos do usuário logado    |
| POST   | `/api/projects`                   | Criar novo projeto Kanban            |
| PUT    | `/api/projects/:id`               | Atualizar projeto                    |
| DELETE | `/api/projects/:id`               | Excluir projeto (e suas tarefas)     |
| GET    | `/api/projects/:projectId/tasks`  | Listar tarefas de um projeto         |
| POST   | `/api/projects/:projectId/tasks`  | Criar tarefa                         |
| PATCH  | `/api/projects/:projectId/tasks/:taskId` | Atualizar tarefa            |
| DELETE | `/api/projects/:projectId/tasks/:taskId` | Excluir tarefa              |

> Todas as rotas `/api/projects` e `/api/projects/:projectId/tasks` exigem header `Authorization: Bearer <token>`.

## Teste rápido com cURL

```bash
# Cadastro
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Estudante","email":"user@example.com","password":"123456"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"123456"}'
```

## Próximos passos sugeridos

- Automatizar testes com Jest e Supertest.
- Adicionar documentação Swagger/OpenAPI.
- Preparar Dockerfile e docker-compose para API + MongoDB.
