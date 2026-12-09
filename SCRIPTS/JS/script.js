/* ==========================================================
   Projeto final - opções de acessibilidade
   Botões: A+ (aumentar fonte), A- (diminuir fonte) e Contraste.
   ========================================================== */

const CHAVE_FONTE = "tamanhoFonte";
const CHAVE_CONTRASTE = "altoContraste";

const FONTE_PADRAO = 100; // em %, é o valor de --tamanho-base no CSS
const FONTE_MIN = 80;
const FONTE_MAX = 150;
const PASSO = 10;

/* MEMÓRIA ENTRE PÁGINAS */
function lerSalvo(chave) {
  try {
    return localStorage.getItem(chave);
  } catch (erro) {
    return null;
  }
}

function salvar(chave, valor) {
  try {
    localStorage.setItem(chave, valor);
  } catch (erro) {
    /* sem armazenamento: o botão continua funcionando nesta página */
  }
}

/* TAMANHO DA FONTE */
let tamanhoFonte = Number(lerSalvo(CHAVE_FONTE));
if (!(tamanhoFonte >= FONTE_MIN && tamanhoFonte <= FONTE_MAX)) {
  tamanhoFonte = FONTE_PADRAO;
}

function aplicarFonte() {
  document.documentElement.style.setProperty("--tamanho-base", tamanhoFonte + "%");
  salvar(CHAVE_FONTE, tamanhoFonte);
}

function mudarFonte(variacao) {
  tamanhoFonte = Math.min(FONTE_MAX, Math.max(FONTE_MIN, tamanhoFonte + variacao));
  aplicarFonte();
}

/* ALTO CONTRASTE */
const botaoContraste = document.getElementById("btn-contraste");

function aplicarContraste(ativo) {
  document.body.classList.toggle("alto-contraste", ativo);
  if (botaoContraste) {
    /* aria-pressed avisa o leitor de tela se o botão está ligado */
    botaoContraste.setAttribute("aria-pressed", String(ativo));
  }
  salvar(CHAVE_CONTRASTE, ativo);
}

function alternarContraste() {
  const ativo = document.body.classList.contains("alto-contraste");
  aplicarContraste(!ativo); // segundo clique = volta ao normal
}

/* LIGAR OS BOTÕES E RESTAURAR A ESCOLHA */
const botaoAumentar = document.getElementById("btn-aumentar");
const botaoDiminuir = document.getElementById("btn-diminuir");

if (botaoAumentar) {
  botaoAumentar.addEventListener("click", function () {
    mudarFonte(PASSO);
  });
}

if (botaoDiminuir) {
  botaoDiminuir.addEventListener("click", function () {
    mudarFonte(-PASSO);
  });
}

if (botaoContraste) {
  botaoContraste.addEventListener("click", alternarContraste);
}

aplicarFonte();
aplicarContraste(lerSalvo(CHAVE_CONTRASTE) === "true");