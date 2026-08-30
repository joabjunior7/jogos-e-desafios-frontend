# Jogos e Desafios Front-End (2021 - 2022)

Coleção de mini-jogos, desafios práticos e exercícios de front-end desenvolvidos entre **2021 e 2022**, durante bootcamps da **Digital Innovation One (DIO)** e cursos de formação front-end da **Alura**.

O objetivo deste repositório é consolidar o histórico de estudos práticos do início da minha jornada em desenvolvimento web, reunindo projetos focados em manipulação de DOM, renderização em Canvas, física 2D simples, consumo de APIs e reprodução de áudio com JavaScript puro (Vanilla JS).

---

## 🎮 Projetos Inclusos

### 1. Jogo da Cobrinha (`projetos/01-jogo-cobrinha`)
*Desenvolvido em 2021 no Bootcamp da Digital Innovation One (DIO).*  
Recriação do jogo clássico da cobrinha em HTML5 Canvas. Implementa grade bidimensional, controle de movimentação por setas do teclado (e teclas WASD), detecção de colisão contra as bordas/corpo e sistema de pontuação.

<p align="center">
  <img src="projetos/01-jogo-cobrinha/docs/preview.png" alt="Preview Jogo da Cobrinha" width="650"/>
</p>

---

### 2. Jogo do Dinossauro (`projetos/02-jogo-dinossauro`)
*Desenvolvido em 2021 no Bootcamp da Digital Innovation One (DIO).*  
Mini-game no estilo do jogo offline do Google Chrome. Contém simulação de pulo e gravidade com a barra de espaço, geração dinâmica de obstáculos (cactos), animações em CSS e salvamento de recorde de pontuação com `LocalStorage`.

<p align="center">
  <img src="projetos/02-jogo-dinossauro/docs/preview.png" alt="Preview Jogo do Dinossauro" width="650"/>
</p>

---

### 3. Clone da Interface Netflix (`projetos/03-clone-netflix`)
*Desenvolvido em 2022 no Bootcamp da Digital Innovation One (DIO).*  
Interface inspirada no catálogo de streaming da Netflix, com layout responsivo para desktop e mobile, navegação de categorias e carrossel dinâmico de filmes utilizando a biblioteca Owl Carousel e jQuery.

<p align="center">
  <img src="projetos/03-clone-netflix/docs/preview.png" alt="Preview Clone Netflix" width="650"/>
</p>

---

### 4. Alura MIDI (`projetos/04-aluramidi`)
*Desenvolvido em 2022 na Formação JavaScript da Alura.*  
Bateria eletrônica virtual interativa. Toca arquivos de áudio ao clicar nas teclas da interface ou através dos atalhos do teclado, aplicando conceitos de manipulação de elementos `<audio>` e escuta de eventos (`keydown`/`keyup`).

<p align="center">
  <img src="projetos/04-aluramidi/docs/preview.png" alt="Preview Alura MIDI" width="650"/>
</p>

---

### 5. Robotron 2000 (`projetos/05-robotron-2000`)
*Desenvolvido em 2022 no curso "JavaScript: Manipulando o DOM" da Alura.*  
Painel interativo para customização de um robô de combate. Utiliza `data-attributes` para calcular atributos de força, poder, energia e velocidade em tempo real conforme as peças são adicionadas, além de permitir a troca das cores do robô.

<p align="center">
  <img src="projetos/05-robotron-2000/docs/preview.png" alt="Preview Robotron 2000" width="650"/>
</p>

---

### 6. Validação de Formulários & ViaCEP (`projetos/06-formulario-validacoes`)
*Desenvolvido em 2022 no curso de JavaScript da Alura.*  
Páginas de cadastro de clientes e produtos com validações em tempo real: verificação matemática dos dígitos verificadores de CPF, validação de maioridade por data de nascimento, formatação monetária e autopreenchimento de endereço consultando a API do ViaCEP via `fetch` assíncrono.

<p align="center">
  <img src="projetos/06-formulario-validacoes/docs/preview.png" alt="Preview Validação de Formulários" width="650"/>
</p>

---

## 📁 Estrutura de Arquivos do Repositório

```
jogos-e-desafios-frontend/
├── .gitignore
├── README.md
└── projetos/
    ├── 01-jogo-cobrinha/
    │   ├── index.html
    │   ├── style.css
    │   ├── script.js
    │   └── docs/preview.png
    │
    ├── 02-jogo-dinossauro/
    │   ├── index.html
    │   ├── style.css
    │   ├── script.js
    │   ├── dino.png
    │   ├── cactus.png
    │   ├── background.png
    │   └── docs/preview.png
    │
    ├── 03-clone-netflix/
    │   ├── index.html
    │   ├── img/
    │   ├── js/ (main.js, owl.carousel.min.js, jquery.min.js)
    │   ├── style/ (main.css, responsive.css, owl.carousel.min.css)
    │   └── docs/preview.png
    │
    ├── 04-aluramidi/
    │   ├── index.html
    │   ├── main.js
    │   ├── css/ (estilos.css, reset.css)
    │   ├── images/ (bateria.png)
    │   ├── sounds/ (keya.wav ... keyz.wav)
    │   └── docs/preview.png
    │
    ├── 05-robotron-2000/
    │   ├── index.html
    │   ├── js/ (main.js)
    │   ├── css/ (style.css)
    │   ├── img/ (robotron-*.png, estrutura.png)
    │   └── docs/preview.png
    │
    └── 06-formulario-validacoes/
        ├── index.html
        ├── cadastro.html
        ├── cadastro_concluido.html
        ├── cadastro_produto.html
        ├── cadastro_produto_concluido.html
        ├── js/ (app.js, validacao.js)
        ├── assets/ (css/, img/)
        └── docs/preview.png
```

---

## 💻 Como Rodar Localmente

Como todos os projetos foram desenvolvidos com tecnologias nativas do navegador, basta abrir o arquivo `index.html` de qualquer um dos projetos:

1. Clone o repositório:
```bash
git clone https://github.com/joabjunior7/jogos-e-desafios-frontend.git
```

2. Abra o arquivo `index.html` da pasta desejada no seu navegador (ou execute via extensão Live Server no VS Code).
