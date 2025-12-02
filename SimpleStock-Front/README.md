# Avaliador de Projetos - Frontend Angular

Frontend Angular 20+ para gerenciamento de estoque integrado com o backend SimpleStock.

## 🚀 Início Rápido

### Pré-requisitos

- **Node.js** (v18+)
- **npm** (v9+)
- **Backend rodando** em `http://localhost:8081/avaliador-de-projetos`

### Instalação & Execução

```powershell
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm start
# ou
npm run start

# Build para produção
npm run build
```

Acesse `http://localhost:4200`

---

## 📋 Funcionalidades

### Autenticação

- ✅ **Login** — Autenticação com email e senha
- ✅ **Registro** — Criar nova conta de usuário
- ✅ **Token JWT** — Armazenamento seguro em localStorage
- ✅ **Guard de Rota** — Proteção de rotas privadas (`/home`)
- ✅ **Interceptor** — Anexação automática de Authorization Bearer em requisições

### CRUD

- ✅ **Produtos** — Listar, criar, editar, deletar
- ✅ **Categorias** — Listar, criar, editar, deletar
- ✅ **Movimentações** — Registrar entrada/saída de estoque (estrutura pronta)

### UI

- ✅ **Formulários Reativos** — Validação em tempo real
- ✅ **Mensagens de Erro** — Feedback visual de erros da API
- ✅ **Loading State** — Indicação de operações em andamento
- ✅ **Bootstrap + Angular Material** — Estilos responsivos

---

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── app.config.ts          # Configuração da app (interceptor, providers)
│   ├── app.routes.ts           # Rotas principais
│   ├── app.ts                  # Component raiz
│   └── app.css
│
├── core/
│   ├── models/                 # Interfaces TypeScript
│   │   ├── usuario.ts
│   │   ├── produto.ts
│   │   ├── categoria.ts
│   │   └── movimentacao.ts
│   │
│   ├── services/               # Serviços HTTP
│   │   ├── auth-service.ts     # Login, logout, token
│   │   ├── usuario-service.ts  # CRUD usuários
│   │   ├── produto-service.ts  # CRUD produtos
│   │   ├── categoria-service.ts # CRUD categorias
│   │   ├── movimentacao-service.ts # Movimentações
│   │   └── error-handler-service.ts # Tratamento de erros
│   │
│   └── security/               # Autenticação & Autorização
│       ├── auth-interceptor.ts # Interceptor (adiciona token)
│       └── home-guard.ts       # Guard de rota
│
├── modules/
│   ├── root/                   # Módulo de autenticação
│   │   ├── root-module.ts
│   │   ├── root-routing-module.ts
│   │   ├── login-component/    # Tela de login
│   │   └── registrar-component/ # Tela de registro
│   │
│   └── home/                   # Módulo protegido (após login)
│       ├── home-module.ts
│       ├── home-routing-module.ts
│       ├── home-component/     # Navbar + router-outlet
│       ├── dashboard-component/ # Home dashboard
│       ├── produto-component/  # CRUD produtos
│       └── categoria-component/ # CRUD categorias
│
├── environment/
│   ├── enviorenment.ts         # Dev config
│   └── environment.prod.ts     # Prod config
│
└── index.html                  # Entry point
```

---

## 🔧 Configuração

### URL da API

**Arquivo:** `src/environment/enviorenment.ts`

```typescript
export const env = {
  production: false,
  apiUrl: 'http://localhost:8081/avaliador-de-projetos', // Ajuste conforme necessário
};
```

Se o backend usa outra porta/contexto, altere aqui.

---

## 🌐 Endpoints Utilizados

### Autenticação

| Método | Rota        | Descrição                            |
| ------ | ----------- | ------------------------------------ |
| POST   | `/login`    | Login com email/senha, retorna token |
| POST   | `/usuarios` | Registrar novo usuário               |

### Usuários

| Método | Rota             | Descrição               |
| ------ | ---------------- | ----------------------- |
| GET    | `/usuarios`      | Listar usuários (admin) |
| PUT    | `/usuarios`      | Atualizar usuário       |
| DELETE | `/usuarios/{id}` | Deletar usuário         |

### Produtos

| Método | Rota             | Descrição                             |
| ------ | ---------------- | ------------------------------------- |
| GET    | `/produtos`      | Listar todos (com paginação opcional) |
| GET    | `/produtos/{id}` | Obter detalhe                         |
| POST   | `/produtos`      | Criar produto                         |
| PUT    | `/produtos`      | Atualizar produto                     |
| DELETE | `/produtos/{id}` | Deletar produto                       |

### Categorias

| Método | Rota               | Descrição           |
| ------ | ------------------ | ------------------- |
| GET    | `/categorias`      | Listar categorias   |
| POST   | `/categorias`      | Criar categoria     |
| PUT    | `/categorias`      | Atualizar categoria |
| DELETE | `/categorias/{id}` | Deletar categoria   |

### Movimentações

| Método | Rota             | Descrição               |
| ------ | ---------------- | ----------------------- |
| POST   | `/movimentacoes` | Registrar entrada/saída |
| GET    | `/movimentacoes` | Listar histórico        |

---

## 🔒 Segurança

### Token JWT

- Armazenado em `localStorage['auth_token']`
- Extraído automaticamente pela classe `AuthService.userFromToken()`
- Enviado em header `Authorization: Bearer <token>` via `authInterceptor`

### Guards

- **homeGuard:** Protege rotas sob `/home`. Redireciona para `/login` se não autenticado.

### Interceptor

- Adiciona automaticamente header `Authorization: Bearer <token>` em todas as requisições
- Ativa apenas se o token existe

---

## 📝 Fluxo de Login/Registro

```
┌─────────────────────────────────────┐
│       Tela de Login                 │
│  Email: _______________             │
│  Senha: _______________             │
│  [Entrar] [Registrar]               │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│ POST /login                         │
│ Body: {login, senha}                │
│ Response: {token: "..."}            │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│ AuthService.setToken(token)         │
│ - Salva em localStorage             │
│ - Extrai usuário do JWT             │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│ Redireciona para /home              │
│ (homeGuard valida token)            │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│       Home Dashboard                │
│ ┌──────────────────────────────────┐│
│ │ Navbar: [Home][Produtos][...]    ││
│ └──────────────────────────────────┘│
│ ┌──────────────────────────────────┐│
│ │ router-outlet (dashboard)        ││
│ └──────────────────────────────────┘│
└─────────────────────────────────────┘
```

---

## 🐛 Debug & Troubleshooting

### Erro: "Erro de conexão"

**Causa:** Backend offline  
**Solução:**

```powershell
cd c:\Users\arthu\Desktop\SimpleStock
.\mvnw.cmd spring-boot:run
```

### Erro: "Email ou senha incorretos" (401)

**Causa:** Credenciais inválidas  
**Solução:**

1. Verifique se o usuário existe no banco
2. Use `/registrar` para criar uma nova conta
3. Consulte `TESTE.md` para dados de teste

### Erro: "Dados inválidos" (400)

**Causa:** Formato de body incorreto  
**Solução:** Verifique se os nomes dos campos conferem com o backend:

- `login` (não `username`)
- `senha` (não `password`)
- `nome` (para registro)

### Erro: "Email já cadastrado" (409)

**Causa:** Email já existe  
**Solução:** Use outro email ou delete o usuário

### Requisições são 401 após login bem-sucedido

**Causa:** Token expirado ou não está sendo enviado  
**Solução:**

1. Verifique se `authInterceptor` está configurado em `app.config.ts`
2. Verifique se o token foi realmente armazenado em localStorage (F12 → Application → localStorage)

---

## 📖 Documentação Adicional

- **DEBUG.md** — Guia detalhado para debugging de requisições HTTP
- **TESTE.md** — Dados de teste e fluxo de teste completo

---

## 🔄 Próximas Melhorias

- [ ] **Paginação** — Adicionar paginação aos CRUDs
- [ ] **Filtros & Busca** — Buscar produtos/categorias por nome
- [ ] **Tabelas Responsivas** — Trocar listas por `mat-table`
- [ ] **Upload de Arquivo** — Importar produtos via CSV
- [ ] **Roles & Permissões** — Diferenciar admin de user
- [ ] **Notificações Toast** — Usar `ngx-toastr` ou `snackbar`
- [ ] **Temas** — Dark mode com Angular Material
- [ ] **Testes Unitários** — Jasmine/Karma
- [ ] **E2E** — Cypress ou Protractor

---

## 📞 Suporte

Para reportar erros ou sugestões, verifique:

1. **Console do navegador** (F12) — logs com detalhes
2. **Network tab** — status e response das requisições
3. **Arquivo DEBUG.md** — troubleshooting comum

---

## 📄 Licença

Projeto académico para fins educacionais.

**Desenvolvido com Angular 20+, TypeScript, Bootstrap 5 e Material Design.**

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
