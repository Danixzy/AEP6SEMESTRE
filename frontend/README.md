# Dev Planner Frontend

Interface React (Vite + TailwindCSS) para o Dev Planner. Permite visualizar projetos e tarefas em um quadro Kanban com drag-and-drop, além de realizar autenticação JWT.

## Pré-requisitos

- Node.js 18 ou superior
- npm (instalado com o Node)
- Backend Dev Planner executando em `http://localhost:5000` (padrão)

## Configuração do ambiente

1. Copie o arquivo de variáveis de ambiente:
   ```bash
   cp .env.example .env
   ```
2. Ajuste `VITE_API_BASE_URL` se o backend estiver em outro endereço.

## Instalação

```bash
npm install
```

## Scripts Disponíveis

- `npm run dev`: inicia o Vite em modo desenvolvimento (porta 5173)
- `npm run build`: gera build de produção na pasta `dist`
- `npm run preview`: serve a build de produção para testes locais

## Execução

```bash
npm run dev
```

A aplicação abrirá em `http://localhost:5173`. O Vite já possui proxy configurado para `/api` apontando para `http://localhost:5000`.

## Fluxo básico

1. Acesse `/register` para criar usuário ou `/login` se já possuir credenciais.
2. Crie novos projetos no dashboard e acesse a tela de Kanban.
3. Adicione tarefas, arraste entre colunas e edite pelo modal.

## Estrutura resumida

```
src/
├── App.jsx                 # Rotas e composição principal
├── main.jsx                # Bootstrap React + BrowserRouter
├── api/                    # Clientes Axios (auth, projects, tasks)
├── components/             # Navbar, KanbanBoard, modais, etc.
├── context/AuthContext.jsx # Autenticação e sessão (localStorage)
├── hooks/useAuth.js        # Hook auxiliar para obter contexto
└── pages/                  # Telas: Login, Register, Dashboard, Board
```

## Integração com backend

- O token JWT é armazenado no `localStorage` e injetado no Axios.
- Rotas protegidas utilizam `ProtectedRoute` para redirecionar usuários não autenticados.
- Movimentação de tarefas atualiza o estado local e sincroniza com a API.

## Próximos passos sugeridos

- Adicionar testes com React Testing Library e Vitest.
- Implementar feedbacks de sucesso/toasts ao criar ou editar tarefas.
- Configurar CI/CD para deploy (Netlify, Vercel ou GitHub Pages + API hospedada).
