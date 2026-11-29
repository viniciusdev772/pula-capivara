# 🐹 Pula Capivara

Um jogo simples de navegador feito do zero com **HTML + JavaScript**, sem biblioteca nenhuma.
A capivara pula troncos no Pantanal, os pontos sobem, o jogo fica mais rápido e o seu recorde fica salvo.

Feito no tutorial do canal **Vinícius Dev** no YouTube.

## Como jogar

- **Jogue online:** https://pula-capivara.vercel.app
- Ou abra o `index.html` no navegador.
- **Espaço**, **seta pra cima**, clique ou toque na tela para pular.

## O que tem no código (`jogo.js`)

1. **Imagens** — carrega o cenário, a capivara (correndo e pulando) e o tronco.
2. **Estado do jogo** — chão, gravidade, força do pulo, pontos e recorde.
3. **Controles** — teclado, mouse e toque chamam a mesma função `pular()`.
4. **Física** — a gravidade soma na velocidade a cada quadro; `Math.min` segura a capivara no chão.
5. **Colisão** — dois retângulos se encostando, com uma margem pra ser justo.
6. **Pontos e dificuldade** — a velocidade cresce junto com os pontos; o recorde vai pro `localStorage`.
7. **Desenho** — fundo, troncos, capivara e placar, em camadas.
8. **Laço principal** — `requestAnimationFrame` chama tudo de novo, ~60 vezes por segundo.

Bônus: um bip de pulo gerado pelo próprio navegador (Web Audio), sem arquivo de som.

## Desafios

- 🪙 Moedas pra pegar
- ⏫ Pulo duplo
- 🐦 Um tuiuiú voando como obstáculo

## Arte

As imagens em `assets/` foram geradas com IA (modelo de imagem via OpenRouter) num fundo magenta, que depois foi removido por script.

## Licença

MIT — use, modifique e compartilhe à vontade.
