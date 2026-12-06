const projectData = {
  keyup: {
    title: "KeyUp",
    lead: "Um gerenciador de senhas e cofre digital construído com foco em privacidade, segurança e controle dos dados.",
    description: "O KeyUp é um projeto autoral que busca reunir senhas, notas privadas e arquivos em um único cofre digital. O frontend está sendo desenvolvido com React e TypeScript. O backend está em desenvolvimento com Java, Spring Boot e PostgreSQL. A arquitetura está sendo planejada com foco em Zero-Knowledge: a proposta é que os dados sensíveis sejam criptografados no dispositivo do usuário, reduzindo o que o servidor consegue acessar. Esse modelo ainda está em desenvolvimento e precisa ser implementado e validado.",
    features: [
      "Interface web construída com React, TypeScript e Vite.",
      "Backend em desenvolvimento com Java 21 e Spring Boot.",
      "Modelagem de dados para usuários, cofres, senhas, notas e arquivos.",
      "Planejamento de uma arquitetura de criptografia com foco em privacidade e Zero-Knowledge.",
      "Uso de agentes de IA como apoio durante etapas de implementação e desenvolvimento."
    ],
    learning: "Arquitetura frontend/backend, modelagem relacional, entidades JPA, APIs, segurança de aplicações e planejamento de criptografia aplicada. O projeto também envolve análise e revisão das implementações apoiadas por IA.",
    category: "Aplicação de segurança",
    tags: ["React", "TypeScript", "Java 21", "Spring Boot", "PostgreSQL", "Docker"],
    status: "Em desenvolvimento",
    github: "https://github.com/ThierryHenrymps/KeyUp",
    cover: "KeyUp"
  },
  towerrush: {
    title: "Tower Rush",
    lead: "Um jogo arcade mobile em que o objetivo é empilhar blocos com precisão e construir a maior torre possível.",
    description: "Tower Rush foi desenvolvido como projeto do Bootcamp Itaú. O jogo combina mecânica de empilhamento, progressão de dificuldade, personalização visual e uma experiência mobile em formato retrato. Ferramentas e agentes de Inteligência Artificial foram utilizados como apoio em etapas de implementação, experimentação e resolução de problemas.",
    features: [
      "Mecânica de empilhamento de blocos com pontuação e recorde.",
      "Interface mobile desenvolvida com Kotlin e Jetpack Compose.",
      "Personalização de blocos e loja dentro do jogo.",
      "Animações, efeitos sonoros e progressão de dificuldade.",
      "Uso de ferramentas de IA como apoio ao desenvolvimento e à depuração."
    ],
    learning: "Desenvolvimento Android, Kotlin, Jetpack Compose, integração de recursos de jogo, testes e uso consciente de ferramentas de IA para apoiar a implementação e a resolução de erros.",
    category: "Jogo mobile",
    tags: ["Kotlin", "Jetpack Compose", "Android Studio", "Gradle", "IA"],
    status: "Publicado em teste fechado",
    github: "https://github.com/ThierryHenrymps/tower-rush",
    cover: "Tower Rush"
  },
  agtstock: {
    title: "AGTStock",
    lead: "Sistema de gerenciamento de estoque para organizar produtos, clientes, fornecedores e operações.",
    description: "O AGTStock é um projeto acadêmico de gerenciamento de estoque. O backend utiliza Java 21 e Spring Boot para disponibilizar uma API REST, com PostgreSQL para persistência. O frontend utiliza HTML, CSS e JavaScript para apresentar as funcionalidades do sistema.",
    features: [
      "Cadastro e gerenciamento de produtos e categorias.",
      "Controle de quantidades em estoque.",
      "Cadastro de clientes e fornecedores.",
      "Estrutura para gerenciamento de vendas e relatórios.",
      "Integração entre frontend, API REST e PostgreSQL."
    ],
    learning: "Desenvolvimento backend com Java e Spring Boot, persistência com Spring Data JPA, modelagem de banco de dados, integração frontend/backend e versionamento com Git.",
    category: "Sistema de gestão",
    tags: ["Java 21", "Spring Boot", "Spring Data JPA", "PostgreSQL", "HTML", "CSS", "JavaScript"],
    status: "Em desenvolvimento",
    github: "https://github.com/ThierryHenrymps/Projeto-AGTstock",
    cover: "AGTStock"
  },
  vickbooks: {
    title: "VickBooks",
    lead: "Uma plataforma web para descobrir, organizar e acessar livros digitais.",
    description: "O VickBooks é uma plataforma de descoberta e organização de livros digitais. A proposta inclui busca por títulos, categorias, favoritos e recursos para facilitar o acesso aos arquivos e a transferência para leitores digitais. O backend está sendo construído com Java e Spring Boot, com persistência em PostgreSQL.",
    features: [
      "Busca e listagem de livros digitais.",
      "Organização de títulos por categorias.",
      "Área de usuário e sistema de favoritos planejados.",
      "Backend com Java e Spring Boot.",
      "Persistência de dados com PostgreSQL."
    ],
    learning: "Integração entre frontend e backend, construção de APIs REST, persistência relacional, autenticação e organização de funcionalidades de uma aplicação web.",
    category: "Plataforma web",
    tags: ["Java", "Spring Boot", "PostgreSQL", "JavaScript", "JWT"],
    status: "Em desenvolvimento",
    github: "https://github.com/ThierryHenrymps/VickBook",
    cover: "VickBooks"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }));
  }

  if (!document.getElementById("detailTitle")) return;

  const id = new URLSearchParams(window.location.search).get("id") || "keyup";
  const project = projectData[id] || projectData.keyup;
  document.title = `${project.title} | Thierry Henry`;

  document.getElementById("detailTitle").textContent = project.title;
  document.getElementById("detailEyebrow").textContent = `PROJETO / ${project.category.toUpperCase()}`;
  document.getElementById("detailLead").textContent = project.lead;
  document.getElementById("detailDescription").textContent = project.description;
  document.getElementById("detailLearning").textContent = project.learning;
  document.getElementById("detailCategory").textContent = project.category;
  document.getElementById("detailStatus").textContent = project.status;
  document.getElementById("coverTitle").textContent = project.cover;
  document.getElementById("detailFeatures").replaceChildren(
    ...project.features.map(item => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    })
  );
  document.getElementById("detailTags").replaceChildren(
    ...project.tags.map(tag => {
      const span = document.createElement("span");
      span.textContent = tag;
      return span;
    })
  );

  const githubLink = document.getElementById("githubLink");
  githubLink.href = project.github;
  githubLink.textContent = "Ver repositório no GitHub ↗";
  document.getElementById("linkedinLink").href = "https://www.linkedin.com/in/thierry-henry-moreira-pimenta-silva-5a1802433";
});