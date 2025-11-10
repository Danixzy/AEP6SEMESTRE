
# Dev Planner

Dev Planner é uma plataforma web leve que ajuda estudantes de Engenharia de Software a aplicar práticas ágeis através de quadros Kanban intuitivos. O projeto foi construído como uma base completa (frontend + backend) para estudos, demonstrações em sala e evolução futura.

## Visão Geral

- **Kanban interativo:** colunas "To Do", "Doing" e "Done" com drag-and-drop.
- **Gerenciamento de projetos:** cada usuário mantém seus próprios quadros, com descrição e colunas personalizáveis.
- **Autenticação JWT:** cadastro, login, hashing de senha e rotas protegidas.
- **REST API + MongoDB:** CRUD completo para usuários, projetos e tarefas.
- **Stack moderna:** Node.js, Express, React com Vite, TailwindCSS e React Beautiful DnD.

## Estrutura do Repositório

```
.
├── backend/   # API REST (Node.js + Express + Mongoose)
└── frontend/  # SPA React (Vite + TailwindCSS)
```

## Requisitos

- Node.js 18+
- MongoDB local ou remoto
- npm (ou pnpm/yarn, se preferir)

## Configuração Rápida

### 1. Backend

```bash
cd backend
cp .env.example .env   # ajuste URI do MongoDB e JWT_SECRET
npm install
npm run dev
```

O servidor sobe em `http://localhost:5000`. Endpoints principais:

| Método | Rota                              | Descrição                     |
| ------ | --------------------------------- | ----------------------------- |
| POST   | `/api/auth/register`              | Cria um novo usuário          |
| POST   | `/api/auth/login`                 | Login e emissão de JWT        |
| GET    | `/api/projects`                   | Lista projetos do usuário     |
| POST   | `/api/projects`                   | Cria projeto com Kanban       |
| PUT    | `/api/projects/:id`               | Atualiza metadados do projeto |
| DELETE | `/api/projects/:id`               | Remove projeto e tarefas      |
| GET    | `/api/projects/:projectId/tasks`  | Lista cards por coluna        |
| POST   | `/api/projects/:projectId/tasks`  | Cria novo card                |
| PATCH  | `/api/projects/:projectId/tasks/:taskId` | Atualiza card         |
| DELETE | `/api/projects/:projectId/tasks/:taskId` | Remove card           |

### 2. Frontend

```bash
cd frontend
cp .env.example .env   # configure VITE_API_BASE_URL se necessário
npm install
npm run dev
```

O Vite atende em `http://localhost:5173`. Há proxy automático para `/api` → `http://localhost:5000`.

## Destaques Técnicos

- **Autenticação:** JWT guardado no localStorage e anexado via Axios interceptor.
- **Arquitetura:** padrões MVC no backend, hooks + context API no frontend.
- **Drag-and-drop:** React Beautiful DnD com reordenação persistida no MongoDB.
- **Validação:** express-validator + middleware personalizado para mensagens limpas.
- **Feedback UX:** formulários com estados de carregamento, mensagens de erro e modal de edição.

## Próximos Passos Sugeridos

1. Adicionar testes automatizados (Jest/Supertest no backend, React Testing Library no frontend).
2. Internacionalização usando i18next (pt-BR/en).
3. Deploy usando Docker Compose (API + Mongo + frontend). 
4. Implementar comentários/comentários rápidos nos cards.

---

> **Créditos:** arquitetura base desenhada para a disciplina AEP – 6º semestre, com foco em práticas ágeis e desenvolvimento full-stack.
