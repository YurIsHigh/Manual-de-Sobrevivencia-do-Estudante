# Manual de Sobrevivência do Estudante — Universidade CEUMA

Protótipo web interativo desenvolvido como **Projeto Integrador** para auxiliar alunos calouros a se localizarem no campus, consultarem horários de atendimento dos setores e traçarem rotas em tempo real.

## Stack Tecnológica

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) com React 19 e TypeScript
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/) com suporte a Modo Escuro (Dark Mode)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Mapa Interativo:** SVG customizado com algoritmo de rota Dijkstra

## Funcionalidades

- 🔐 Login via RA (Registro Acadêmico) com validação
- 🗺️ Mapa interativo do campus com rotas animadas em tempo real
- 🏢 9 setores detalhados com horários, serviços e dicas de sobrevivência
- 📅 Agenda de eventos do campus
- 📚 Turnos de salas de estudo da Biblioteca com regras de agendamento
- 🌙 Alternância de Modo Escuro/Claro com persistência no `localStorage`
- 📱 Design mobile-first responsivo

## RAs de Teste

| RA      | Nome                            | Curso                                |
|---------|---------------------------------|--------------------------------------|
| 2026001 | Yuri Matheus Lima Santos        | Engenharia de Computação             |
| 2026002 | Mayra Ester Carvalho Mendonça   | Engenharia de Software               |
| 2026003 | Ilan Mateus Sousa Mendes Lopes  | Análise e Desenvolvimento de Sistemas|

Também é possível entrar como **Visitante / Calouro Teste** sem RA.

## Rodando Localmente

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse **http://localhost:3000** no navegador.

## Deploy no Vercel via GitHub

### 1. Enviar para o GitHub

```bash
# Na pasta do projeto (pela primeira vez)
git init
git add .
git commit -m "feat: Manual de Sobrevivência CEUMA — protótipo inicial"

# Crie um repositório no GitHub e conecte:
git remote add origin https://github.com/<seu-usuario>/<seu-repositorio>.git
git branch -M main
git push -u origin main
```

### 2. Importar no Vercel

1. Acesse [vercel.com/new](https://vercel.com/new) e faça login.
2. Clique em **"Import Git Repository"** e selecione o repositório recém-criado.
3. O Vercel detectará automaticamente o framework **Next.js**.
4. Clique em **Deploy** — nenhuma variável de ambiente é necessária.

A cada `git push origin main`, o Vercel fará um novo deploy automático.

## Estrutura do Projeto

```
├── app/
│   ├── globals.css        # Estilos globais, Tailwind, animações, dark mode
│   ├── layout.tsx         # Layout raiz com ThemeProvider
│   └── page.tsx           # Página principal (gerencia Login ↔ Dashboard)
├── components/
│   ├── LoginScreen.tsx    # Tela de identificação por RA
│   ├── Dashboard.tsx      # Painel principal com busca e grid de setores
│   ├── SectorDetail.tsx   # Detalhes do setor + mapa integrado
│   ├── CampusMap.tsx      # Mapa SVG interativo com rotas Dijkstra
│   ├── EventsList.tsx     # Seção de eventos do campus
│   ├── SectorIcon.tsx     # Componente de ícone por setor
│   ├── ThemeProvider.tsx  # Contexto de tema claro/escuro
│   └── ThemeToggle.tsx    # Botão de alternância Sol/Lua
├── data/
│   └── campusData.ts      # Dados dos alunos, setores, mapa e algoritmo de rota
└── postcss.config.mjs     # Configuração PostCSS com @tailwindcss/postcss
```

---

> Projeto Integrador — Universidade CEUMA • 2026
