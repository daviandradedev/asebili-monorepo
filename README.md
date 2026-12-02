# Asebili

An accessible EdTech platform that helps **deaf students who communicate in LIBRAS** learn **written Portuguese** through visual quizzes and an instructor dashboard.

- Instructor dashboard: [asebili-instructor.daviandrade.dev](https://asebili-instructor.daviandrade.dev)
- Student simulator: [asebili-student.daviandrade.dev](https://asebili-student.daviandrade.dev)

---

## English

### What it does

LIBRAS is used as the **instruction language** (videos and visual support so learners understand the task). Quizzes evaluate **written Portuguese literacy** (words, colors, vocabulary), not sign language knowledge.

- **Instructor dashboard (`apps/web`):** Manage classes and activities, preview sample data as a visitor, and follow real-time student leaderboard results.
- **Student simulator (`apps/mobile`):** Enter a name and class code, watch visual instructions, complete Portuguese word quizzes, and submit results.
- **Built-in accessibility:** Skip links, VLibras browser widget, PT/EN language toggle, light/dark themes, and `axe-core` checks. Consumes [`@daviandrade/ui`](https://www.npmjs.com/package/@daviandrade/ui) ([GitHub](https://github.com/daviandradedev/daviandrade-ui) · [Storybook](https://ui.daviandrade.dev)), authored by Davi Andrade, for shared UI primitives, footer, visitor patterns, and system pages.

### Try the demo in 3 minutes

1. Open the [Instructor dashboard](https://asebili-instructor.daviandrade.dev) (explore in visitor mode or sign in via [auth.daviandrade.dev](https://auth.daviandrade.dev) to auto-seed 2 classes and 4 activities).
2. Copy the class code for **Grade 3A - Morning** and open the [Student simulator](https://asebili-student.daviandrade.dev).
3. Enter any name + the class code, finish **Colors in Portuguese**, and refresh the instructor leaderboard to see your result.

### Monorepo structure

| Workspace | Purpose |
| --- | --- |
| `apps/web` | Next.js instructor dashboard, Better Auth SSO, and public API (`/api/public/*`) |
| `apps/mobile` | Expo Router student app exported as static web |
| `packages/database` | Shared Drizzle schema and quiz models |
| `packages/i18n` | Shared Portuguese and English strings |

### Stack

Next.js 16 · React 19 · `@daviandrade/ui` · Expo Router · Turborepo · pnpm · Drizzle ORM · PostgreSQL · Better Auth · VLibras · Vitest

### Run locally

```bash
git clone https://github.com/daviandradedev/asebili-monorepo.git
cd asebili-monorepo
pnpm install
pnpm db:migrate
pnpm --filter web dev
pnpm --filter mobile web
```

Additional documentation: [docs/PRODUCT.md](docs/PRODUCT.md) · [docs/EVALUATOR.md](docs/EVALUATOR.md) · [docs/deploy.md](docs/deploy.md)

---

## Português

### O que faz

A LIBRAS é usada como **língua de instrução** (vídeos e apoio visual para o aluno entender a tarefa). Os quizzes avaliam **letramento em português escrito** (palavras, cores, vocabulário), e não sinais de LIBRAS.

- **Painel do instrutor (`apps/web`):** Gerencia turmas e atividades, permite explorar em modo visitante e acompanha o placar dos alunos em tempo real.
- **Simulador do aluno (`apps/mobile`):** O aluno informa nome e código da turma, assiste às instruções visuais, responde quizzes de palavras em português e envia o resultado.
- **Acessibilidade nativa:** Skip link, widget VLibras no navegador, alternância PT/EN, tema claro/escuro e validações com `axe-core`. Consome [`@daviandrade/ui`](https://www.npmjs.com/package/@daviandrade/ui) ([GitHub](https://github.com/daviandradedev/daviandrade-ui) · [Storybook](https://ui.daviandrade.dev)), criado por Davi Andrade, para componentes compartilhados, footer, padrões de visitante e páginas de sistema.

### Como testar em 3 minutos

1. Abra o [Painel do instrutor](https://asebili-instructor.daviandrade.dev) (explore como visitante ou entre via [auth.daviandrade.dev](https://auth.daviandrade.dev) para gerar automaticamente 2 turmas e 4 atividades).
2. Copie o código da turma **Grade 3A - Morning** e abra o [Simulador do aluno](https://asebili-student.daviandrade.dev).
3. Digite seu nome e o código da turma, finalize **Colors in Portuguese** e atualize o placar no painel do instrutor.

### Estrutura do monorepo

| Workspace | Função |
| --- | --- |
| `apps/web` | Painel Next.js do instrutor, SSO Better Auth e API pública (`/api/public/*`) |
| `apps/mobile` | App Expo Router do aluno exportado como web estático |
| `packages/database` | Schema Drizzle e modelos de quiz compartilhados |
| `packages/i18n` | Textos compartilhados em português e inglês |

### Stack

Next.js 16 · React 19 · `@daviandrade/ui` · Expo Router · Turborepo · pnpm · Drizzle ORM · PostgreSQL · Better Auth · VLibras · Vitest

### Rodar localmente

```bash
git clone https://github.com/daviandradedev/asebili-monorepo.git
cd asebili-monorepo
pnpm install
pnpm db:migrate
pnpm --filter web dev
pnpm --filter mobile web
```

Mais detalhes na pasta [docs/](docs/).
