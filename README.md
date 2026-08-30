# Jogos e Desafios Front-End

Repositório que reúne pequenos projetos, desafios práticos e exercícios de front-end desenvolvidos com JavaScript puro, HTML5 e CSS3 durante cursos e bootcamps (Alura e DIO).

O objetivo deste repositório é manter esses exercícios organizados em um único lugar, servindo como histórico de aprendizado e consulta de conceitos de manipulação de DOM, canvas, áudio e eventos.

---

## Projetos

### 1. Jogo da Cobrinha (`projetos/01-jogo-cobrinha`)
Jogo clássico da cobrinha feito com a API Canvas do HTML5. Possui controle por setas do teclado (e WASD), contagem de pontos e detecção de colisões.

<p align="center">
  <img src="projetos/01-jogo-cobrinha/docs/preview.png" alt="Preview Jogo da Cobrinha" width="650"/>
</p>

---

### 2. Jogo do Dinossauro (`projetos/02-jogo-dinossauro`)
Mini-game no estilo do jogo offline do Google Chrome. Implementa simulação de salto com a barra de espaço, geração aleatória de obstáculos e salvamento de recorde no `localStorage`.

<p align="center">
  <img src="projetos/02-jogo-dinossauro/docs/preview.png" alt="Preview Jogo do Dinossauro" width="650"/>
</p>

---

### 3. Clone Netflix (`projetos/03-clone-netflix`)
Recriação da página principal da Netflix com layout responsivo e carrossel de filmes utilizando a biblioteca Owl Carousel.

<p align="center">
  <img src="projetos/03-clone-netflix/docs/preview.png" alt="Preview Clone Netflix" width="650"/>
</p>

---

### 4. Alura MIDI (`projetos/04-aluramidi`)
Bateria eletrônica virtual interativa. Toca os sons percussivos ao clicar nos botões ou ao pressionar as teclas correspondentes no teclado.

<p align="center">
  <img src="projetos/04-aluramidi/docs/preview.png" alt="Preview Alura MIDI" width="650"/>
</p>

---

### 5. Robotron 2000 (`projetos/05-robotron-2000`)
Página interativa onde é possível customizar um robô alterando peças (braços, blindagem, núcleos) e vendo as estatísticas de combate mudarem na hora através de `data-attributes`, além de alternar as cores do robô.

<p align="center">
  <img src="projetos/05-robotron-2000/docs/preview.png" alt="Preview Robotron 2000" width="650"/>
</p>

---

### 6. Validação de Formulários (`projetos/06-formulario-validacoes`)
Formulários com validação de campos (CPF com verificação matemática de dígitos, formatos de data, campos obrigatórios) e busca automática de endereço consultando a API do ViaCEP via `fetch`.

<p align="center">
  <img src="projetos/06-formulario-validacoes/docs/preview.png" alt="Preview Validação de Formulários" width="650"/>
</p>

---

## Estrutura do Repositório

```
jogos-e-desafios-frontend/
├── projetos/
│   ├── 01-jogo-cobrinha/
│   │   └── docs/preview.png
│   ├── 02-jogo-dinossauro/
│   │   └── docs/preview.png
│   ├── 03-clone-netflix/
│   │   └── docs/preview.png
│   ├── 04-aluramidi/
│   │   └── docs/preview.png
│   ├── 05-robotron-2000/
│   │   └── docs/preview.png
│   └── 06-formulario-validacoes/
│       └── docs/preview.png
├── .gitignore
└── README.md
```

---

## Como Rodar

Basta abrir a pasta de qualquer um dos projetos e executar o arquivo `index.html` correspondente diretamente no navegador ou utilizando uma extensão como o Live Server no VS Code.
