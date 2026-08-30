# Jogos e Desafios Front-End

Repositório que reúne pequenos projetos, desafios práticos e exercícios de front-end desenvolvidos com JavaScript puro, HTML5 e CSS3 durante cursos e bootcamps (Alura e DIO).

O objetivo deste repositório é manter esses exercícios organizados em um único lugar, servindo como histórico de aprendizado e consulta de conceitos básicos de manipulação de DOM, canvas e eventos.

---

## Projetos

### 1. Jogo da Cobrinha (`projetos/01-jogo-cobrinha`)
Jogo clássico da cobrinha feito com a API Canvas do HTML5. Possui controle por setas do teclado, contagem de pontos e colisão.

### 2. Jogo do Dinossauro (`projetos/02-jogo-dinossauro`)
Mini-game no estilo do jogo offline do Chrome. Implementa pulo com a barra de espaço, geração de cactos e salvamento de pontuação recorde no navegador com `localStorage`.

### 3. Clone Netflix (`projetos/03-clone-netflix`)
Recriação da página principal da Netflix com layout responsivo e carrossel de filmes utilizando a biblioteca Owl Carousel.

### 4. Alura MIDI (`projetos/04-aluramidi`)
Bateria eletrônica virtual feita no curso da Alura. Toca arquivos de áudio ao clicar nos botões ou ao pressionar as teclas correspondentes no teclado.

### 5. Robotron 2000 (`projetos/05-robotron-2000`)
Página interativa onde é possível montar um robô alterando peças (braços, blindagem, núcleos) e vendo as estatísticas de força e velocidade mudarem na hora através de `data-attributes`. Permite também trocar a cor do robô.

### 6. Validação de Formulários (`projetos/06-formulario-validacoes`)
Formulários com validação de campos (CPF com verificação de dígitos, formatos de data, campos obrigatórios) e busca automática de endereço consultando a API do ViaCEP via `fetch`.

---

## Estrutura do Repositório

```
jogos-e-desafios-frontend/
├── projetos/
│   ├── 01-jogo-cobrinha/
│   ├── 02-jogo-dinossauro/
│   ├── 03-clone-netflix/
│   ├── 04-aluramidi/
│   ├── 05-robotron-2000/
│   └── 06-formulario-validacoes/
├── .gitignore
└── README.md
```

---

## Como Rodar

Basta abrir a pasta de qualquer um dos projetos e executar o arquivo `index.html` correspondente diretamente no navegador ou utilizando a extensão Live Server no VS Code.
