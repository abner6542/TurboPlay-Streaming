# Turbo Play Streaming 🎬

![Project Screenshot](https://github.com/user-attachments/assets/d84e8980-63fd-47ba-8811-82e4ed6ff92e)

## 📄 Sobre o Projeto

**Turbo Play Streaming** é uma landing page moderna e de alta conversão para um serviço de streaming. O design é focado em atrair novos assinantes, destacando os principais recursos, conteúdos em alta e planos de assinatura de forma clara e atraente.

Este projeto foi desenvolvido como uma demonstração de habilidades em desenvolvimento front-end, utilizando tecnologias modernas para criar uma interface de usuário responsiva, interativa e visualmente agradável.

## ✨ Funcionalidades

-   **Header Fixo e Transparente**: Navegação sempre acessível com links para redes sociais e um botão de CTA (Call-to-Action) para teste gratuito.
-   **Seção Hero Atraente**: Título impactante e CTAs claros para diferentes plataformas (Android, iPhone, TV), direcionando o usuário para o WhatsApp.
-   **Conteúdo em Alta**: Uma grade de pôsteres de filmes populares, com um efeito de hover interativo.
-   **Categorias de Conteúdo**: Apresentação visual das categorias disponíveis (Filmes, Séries, Desenhos, Esportes, Animes).
-   **Planos de Preços**: Exibição clara dos planos de assinatura, com um plano em destaque como "Melhor Escolha" para incentivar a conversão.
-   **FAQ Interativo**: Uma seção de perguntas frequentes com um componente de acordeão (accordion) para economizar espaço e melhorar a UX.
-   **Prova Social Dinâmica**: Um pop-up de notificação que simula novos usuários se inscrevendo, aumentando a confiança e o senso de urgência.
-   **Totalmente Responsivo**: Design adaptável que oferece uma experiência de usuário consistente em desktops, tablets e smartphones.

## 🛠️ Tecnologias Utilizadas

O projeto foi construído com as seguintes tecnologias:

-   **[React](https://reactjs.org/)**: Biblioteca JavaScript para criar interfaces de usuário.
-   **[TypeScript](https://www.typescriptlang.org/)**: Superset do JavaScript que adiciona tipagem estática (usado nos arquivos `.tsx`).
-   **[Tailwind CSS](https://tailwindcss.com/)**: Framework CSS utility-first para estilização, incluído via CDN.
-   **ES Modules Nativos**: O projeto utiliza módulos ES6 diretamente no navegador através de um `importmap` no `index.html`, eliminando a necessidade de um bundler para desenvolvimento.


## 🚀 Como Executar o Projeto

Este projeto foi configurado para ser executado diretamente no navegador sem a necessidade de um processo de build.

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/abner6542/TurboPlay-Streaming.git
    ```

2.  **Navegue até o diretório do projeto:**
    ```bash
    cd TurboPlay-Streaming
    ```

3.  **Abra o arquivo `index.html`:**
    Você pode abrir o arquivo `index.html` diretamente no seu navegador.

    Para uma melhor experiência de desenvolvimento, é recomendado usar um servidor local simples. Se você tem o Python instalado, pode usar:
    ```bash
    # Para Python 3
    python -m http.server
    ```
    Ou se você tem o Node.js instalado, pode usar o pacote `serve`:
    ```bash
    # Instale o 'serve' globalmente (se ainda não tiver)
    npm install -g serve
    
    # Inicie o servidor
    serve .
    ```
    Depois, acesse `http://localhost:8000` (ou a porta indicada) no seu navegador.

## 📂 Estrutura do Projeto

A estrutura de arquivos do projeto é simples e direta:

```
/
├── index.html            # Arquivo HTML principal, onde a aplicação é montada.
├── index.tsx             # Ponto de entrada da aplicação React.
├── App.tsx               # Componente principal que contém toda a UI e lógica da landing page.
└── metadata.json         # Metadados da aplicação.
```

## 🤝 Contribuições

Contribuições são bem-vindas! Se você tiver sugestões para melhorar este projeto, sinta-se à vontade para criar um *fork* do repositório e abrir um *pull request*.

1.  Faça um *Fork* do projeto
2.  Crie uma nova *Branch* (`git checkout -b feature/AmazingFeature`)
3.  Faça o *Commit* de suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4.  Faça o *Push* para a *Branch* (`git push origin feature/AmazingFeature`)
5.  Abra um *Pull Request*

## 📄 Licença

Este projeto está sob a licença MIT.

---
Feito por [Abner](https://github.com/abner6542)
