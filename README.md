BoraAli — Universidade CEUMA • Campus Renascença

Protótipo web desenvolvido para auxiliar alunos calouros a se localizarem no campus do CEUMA

Tecnologias utilizadas

- Framework: [Next.js 16](https://nextjs.org/) (App Router) com React 19 e TypeScript
- Estilização: [Tailwind CSS v4](https://tailwindcss.com/) com suporte a Modo Escuro (Dark Mode)
- Ícones: [Lucide React](https://lucide.dev/)
- Mapa Interativo: SVG customizado com algoritmo de rota Dijkstra

Funcionalidades

- 🔐 Login via RA (Registro Acadêmico) com validação
- 🗺️ Mapa interativo do campus com rotas animadas em tempo real
- 🏢 9 setores detalhados com horários, serviços e dicas de sobrevivência
- 📅 Agenda de eventos do campus
- 📚 Turnos de salas de estudo da Biblioteca com regras de agendamento
- 🌙 Alternância de Modo Escuro/Claro com persistência no `localStorage`
- 📱 Design mobile-first responsivo

RAs de Teste

2026001         Usuário: ALUNO 1        Curso: Engenharia de Computação 
2026002         Usuário: ALUNO 2        Curso: Engenharia de Software
2026003         Usuário: ALUNO 3        Curso: Análise e Desenvolvimento de Sistemas

Também é possível entrar como Visitante / Calouro Teste sem RA.

Rodando Localmente

```bash

npm install

npm run dev
```

Acesse http://localhost:3000 no navegador.