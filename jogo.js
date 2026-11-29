// PULA CAPIVARA — jogo feito no tutorial do canal Vinícius Dev
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");

// 1. Imagens
function img(arquivo) {
  const imagem = new Image();
  imagem.src = "assets/" + arquivo;
  return imagem;
}
const cenario = img("cenario.jpg");
const capivaraCorre = img("capivara.png");
const capivaraPula = img("capivara-pulo.png");
const troncoImg = img("tronco.png");

// 2. Estado do jogo
const CHAO = 470;        // linha do chão (em pixels)
const GRAVIDADE = 0.9;   // quanto a velocidade cai a cada quadro
const PULO = -17;        // impulso do pulo (negativo = para cima)
const capivara = { x: 140, y: CHAO, vy: 0, largura: 150, altura: 110 };
let troncos = [];
let velocidade = 7;
let pontos = 0;
let recorde = Number(localStorage.getItem("recorde") || 0);
let estado = "inicio";   // "inicio", "jogando" ou "fim"
let proximoTronco = 90;
let fundoX = 0;

// 3. Controles: espaço, seta pra cima, clique ou toque
function pular() {
  if (estado !== "jogando") return reiniciar();
  if (capivara.y >= CHAO) {
    capivara.vy = PULO;
    som(520);
  }
}
addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") pular();
});
tela.addEventListener("pointerdown", pular);

function reiniciar() {
  troncos = [];
  velocidade = 7;
  pontos = 0;
  capivara.y = CHAO;
  capivara.vy = 0;
  estado = "jogando";
}

// 4. Física e obstáculos (roda 60 vezes por segundo)
function atualizar() {
  if (estado !== "jogando") return;
  capivara.vy += GRAVIDADE;
  capivara.y = Math.min(CHAO, capivara.y + capivara.vy);

  if (--proximoTronco <= 0) {
    troncos.push({ x: tela.width, largura: 110, altura: 68 });
    proximoTronco = 60 + Math.random() * 70 - velocidade * 2;
  }
  for (const t of troncos) t.x -= velocidade;
  troncos = troncos.filter((t) => t.x > -t.largura);

  // 5. Colisão: retângulos se encostando (com uma margem pra ser justo)
  for (const t of troncos) {
    const encostou =
      capivara.x + 30 < t.x + t.largura - 10 &&
      capivara.x + capivara.largura - 30 > t.x + 10 &&
      capivara.y - 20 > CHAO - t.altura;
    if (encostou) return fimDeJogo();
  }

  // 6. Pontos e dificuldade
  pontos += 0.2;
  velocidade = 7 + pontos / 60;
  fundoX = (fundoX - velocidade * 0.3) % (tela.width * 2);
}

function fimDeJogo() {
  estado = "fim";
  recorde = Math.max(recorde, Math.floor(pontos));
  localStorage.setItem("recorde", recorde);
  som(140);
}

// 7. Desenho
function desenhar() {
  // o cenário tem a imagem + o espelho dela, então emenda sem costura
  const largura = tela.width * 2;
  ctx.drawImage(cenario, fundoX, 0, largura, tela.height);
  ctx.drawImage(cenario, fundoX + largura, 0, largura, tela.height);

  for (const t of troncos) {
    ctx.drawImage(troncoImg, t.x, CHAO - t.altura + 8, t.largura, t.altura);
  }

  const noAr = capivara.y < CHAO;
  const correndo = !noAr && estado === "jogando";
  const balanco = correndo ? Math.sin(Date.now() / 60) * 3 : 0;
  const sprite = noAr ? capivaraPula : capivaraCorre;
  const topo = capivara.y - capivara.altura + balanco;
  ctx.drawImage(sprite, capivara.x, topo, capivara.largura, capivara.altura);

  ctx.fillStyle = "#fff";
  ctx.font = "bold 32px sans-serif";
  const placar = `Pontos: ${Math.floor(pontos)}   Recorde: ${recorde}`;
  ctx.fillText(placar, 24, 48);
  if (estado !== "jogando") {
    ctx.fillStyle = "#0008";
    ctx.fillRect(0, 0, tela.width, tela.height);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "bold 64px sans-serif";
    const titulo = estado === "fim" ? "Fim de jogo!" : "Pula Capivara";
    ctx.fillText(titulo, tela.width / 2, 230);
    ctx.font = "bold 30px sans-serif";
    ctx.fillText("ESPAÇO ou toque pra jogar", tela.width / 2, 300);
    ctx.textAlign = "left";
  }
}

// 8. Laço principal
function loop() {
  atualizar();
  desenhar();
  requestAnimationFrame(loop);
}
loop();

// Som de "bip" sem arquivo nenhum
const audio = new AudioContext();
function som(frequencia) {
  const osc = audio.createOscillator();
  const volume = audio.createGain();
  osc.frequency.value = frequencia;
  volume.gain.setValueAtTime(0.2, audio.currentTime);
  const fim = audio.currentTime + 0.2;
  volume.gain.exponentialRampToValueAtTime(0.001, fim);
  osc.connect(volume).connect(audio.destination);
  osc.start();
  osc.stop(fim);
}
