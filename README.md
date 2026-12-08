# Portfólio Profissional — Dev.AI

Aplicação web moderna e responsiva de Portfólio Profissional desenvolvida com **Next.js (App Router)**, **TypeScript** e **Tailwind CSS**, com tema escuro por padrão, efeitos de glassmorphism e **Painel de Controle** integrado para gerenciamento de projetos.

## Funcionalidades

- **Header / Navbar fixa**: Navegação suave entre seções e acesso rápido ao Painel de Controle e Contato.
- **Hero**: Apresentação profissional com chamadas para ação (CTAs).
- **Sobre Mim**: Resumo de experiência e métricas em destaque.
- **Tecnologias & Habilidades**: Grid organizado em 4 categorias (IA & Agentes, Frontend, Backend & Banco de Dados, DevOps & Ferramentas).
- **Projetos em Destaque**: Filtro por categoria, tags de tecnologias e links para Demo e Código Fonte.
- **Painel de Controle**: Modal interativo para adicionar novos projetos, remover itens ou restaurar a lista padrão (persistido em `localStorage`).
- **Contato & Rodapé**: Formulário com validação visual dos campos e links sociais.

## Stack Tecnológica

- **Framework**: Next.js 16 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS v4
- **Ícones**: Lucide React

## Como Executar Localmente

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento (com Webpack)
npx next dev --webpack

# Gerar build de produção
npm run build
```

Acesse `http://localhost:3000` no navegador.
