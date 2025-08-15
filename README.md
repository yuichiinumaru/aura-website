# Website Institucional - Aura Facilities

Este é o repositório do site institucional da Aura Facilities, desenvolvido para apresentar a empresa, seus serviços, diferenciais e conteúdo relevante para clientes e parceiros.

## ✨ Visão Geral

O site foi construído como uma Single Page Application (SPA) moderna, com foco em performance, design limpo e responsividade. Ele serve como o principal canal de marketing digital da empresa.

## 🚀 Tecnologias Utilizadas

- **Framework:** [React](https://react.dev/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
- **Componentes UI:** [shadcn/ui](https://ui.shadcn.com/)
- **Roteamento:** [React Router](https://reactrouter.com/)
- **Validação de Formulários:** [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

## 📂 Estrutura de Arquivos

A estrutura do projeto foi organizada para ser intuitiva e escalável.

```
/
├── public/             # Arquivos estáticos (logo.png, favicon.ico, etc.)
├── src/
│   ├── components/     # Componentes reutilizáveis
│   │   ├── ui/         # Componentes base do shadcn/ui (não edite)
│   │   ├── blog/       # Componentes específicos da seção Blog
│   │   ├── casos/      # Componentes específicos da seção Estudos de Caso
│   │   ├── contato/    # Componentes específicos da seção Contato
│   │   ├── home/       # Componentes da página inicial
│   │   └── ...         # Outros componentes (Header.tsx, Footer.tsx, etc.)
│   │
│   ├── pages/          # Componentes de página (cada arquivo é uma rota)
│   │   ├── Index.tsx   # Página Inicial
│   │   ├── Blog.tsx    # Página de listagem do Blog
│   │   └── ...         # Outras páginas
│   │
│   ├── lib/            # Funções utilitárias (ex: cn para classes)
│   ├── App.tsx         # Arquivo principal que define as rotas
│   ├── globals.css     # Estilos globais e variáveis de cor do Tailwind
│   └── main.tsx        # Ponto de entrada da aplicação React
│
├── tailwind.config.ts  # Configurações do Tailwind CSS
└── README.md           # Este arquivo
```

## ✏️ Como Modificar o Conteúdo

A maior parte do conteúdo do site está diretamente nos arquivos de componentes, facilitando a edição.

### Textos e Imagens Gerais

- **Página Inicial:** Edite o arquivo `src/pages/Index.tsx`. Os componentes de cada seção (ex: `Differentiators.tsx`, `Testimonial.tsx`) estão em `src/components/home/`.
- **Outras Páginas:** Para alterar o conteúdo de páginas como "Soluções" ou "Nosso Diferencial", edite os arquivos correspondentes em `src/pages/` (ex: `src/pages/Solucoes.tsx`).

### Navegação

- **Menu Superior (Header):** Para adicionar, remover ou alterar links do menu, edite o array `navItems` no arquivo `src/components/Header.tsx`.
- **Rodapé (Footer):** As informações e links do rodapé podem ser alterados em `src/components/Footer.tsx`.

### Estudos de Caso e Blog

Atualmente, o conteúdo do blog e dos estudos de caso é "mockado", ou seja, está escrito diretamente no código. Para uma solução mais robusta, o ideal seria integrar um CMS (Content Management System).

- **Para editar os posts existentes:**
  1.  **Listagem:** Altere o array `blogPosts` em `src/pages/Blog.tsx` ou `caseStudies` em `src/pages/Casos.tsx`.
  2.  **Página de Detalhe:** Altere o objeto `blogPostsData` em `src/pages/BlogDetalhe.tsx` ou `caseStudiesData` em `src/pages/CasoDetalhe.tsx`. O conteúdo principal do post está no formato HTML dentro de uma string.

### Aparência e Estilos

- **Cores e Fontes:** As cores principais e as fontes do site são definidas em `src/globals.css` (nas variáveis CSS) e `tailwind.config.ts`. Alterar esses arquivos mudará a aparência de todo o site.
- **Estilos de Componentes:** A estilização é feita com classes do Tailwind CSS diretamente nos arquivos `.tsx`.

---

Este projeto foi desenvolvido com as melhores práticas para garantir uma base sólida e de fácil manutenção.