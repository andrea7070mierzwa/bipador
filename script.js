const categorias = {
  "PRETO E AMARELO": [
    "ERA UMA VEZ",
    "FÁBRICA DE RISADAS",
    "AMIGOS DE PATAS",
    "BRINCANDO COM AS PALAVRAS",
  ],
  "PRETO E VERDE": [
    "REINOS E MAGIA",
    "LUGAR DE CORAGEM",
    "PORTAL DA IMAGINAÇÃO",
    "PAPO DA GALERA",
    "FÁBRICA DE RISADAS",
  ],
  "PRETO E LARANJA": [
    "HISTÓRIAS FANTÁSTICAS",
    "CAMINHOS DO CORAÇÃO",
    "OUTROS MUNDOS",
    "ENIGMA",
    "MISSÃO AVENTURA",
  ],
  "PRETO E BRANCO": [
    "Grandes Crushes",
    "Amor em Guerra",
    "Realidade em Fuga",
    "Não Abra",
    "Made in Brazil",
    "Cidadãos do Mundo",
    "A Vida como Ela É",
    "Futuros (Im)prováveis",
  ],
};

// Atualiza o menu de classificação conforme a cor
document
  .getElementById("selectLocalizacao")
  .addEventListener("change", function () {
    const classifSelect = document.getElementById("selectClassificacao");
    const cor = this.value;
    classifSelect.innerHTML =
      '<option value="---">Selecione a Classificação</option>';

    if (categorias[cor]) {
      categorias[cor].forEach((cat) => {
        const opt = document.createElement("option");
        opt.value = cat;
        opt.textContent = cat;
        classifSelect.appendChild(opt);
      });
    }
  });

document.getElementById("btnBuscar").addEventListener("click", buscarLivro);

async function buscarLivro() {
  const isbn = document
    .getElementById("isbnInput")
    .value.trim()
    .replace(/-/g, "");
  const resultadoDiv = document.getElementById("resultado");
  const btnCopiarGeral = document.getElementById("btnCopiar");

  if (!isbn) return;
  resultadoDiv.innerHTML = "🔍 Buscando...";

  try {
    const resp = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}`
    );
    const data = await resp.json();
    if (data.totalItems === 0) throw new Error();

    const item = data.items[0].volumeInfo;
    const dados = {
      Título: item.title || "---",
      "Sub-título": item.subtitle || "---",
      Autor: item.authors ? item.authors.join(", ") : "---",
      Editora: item.publisher || "---",
      Ano: item.publishedDate ? item.publishedDate.split("-")[0] : "---",
      Idioma: item.language === "pt" ? "Português" : item.language,
      Sinopse: item.description || "---",
      ISBN: isbn,
    };

    exibirResultados(dados);
    btnCopiarGeral.style.display = "block";
    btnCopiarGeral.onclick = () => copiarTudo(dados);
  } catch (err) {
    resultadoDiv.innerHTML = "❌ Não encontrado. Tente digitar o ISBN.";
  }
}

function exibirResultados(dados) {
  let html = `<div style="font-weight:bold; color:green; margin-bottom:10px;">✅ Sucesso!</div>`;
  for (const [campo, valor] of Object.entries(dados)) {
    html += `
            <div class="campo-individual">
                <span title="${valor}"><strong>${campo}:</strong> ${valor.substring(
      0,
      30
    )}...</span>
                <button onclick="copiarTexto('${valor.replace(
                  /'/g,
                  "\\'"
                )}')" style="width:auto; margin:0; padding:2px 5px; font-size:10px; background:#6c757d;">Copiar</button>
            </div>`;
  }
  document.getElementById("resultado").innerHTML = html;
}

function copiarTudo(dados) {
  const localizacao = document.getElementById("selectLocalizacao").value;
  const classificacao = document.getElementById("selectClassificacao").value;

  let textoFull = Object.entries(dados)
    .map(([k, v]) => `${k}: ${v}`)
    .join(" | ");
  textoFull += ` | Localização: ${localizacao} | Classificação: ${classificacao} | Local: EMEB LUIZ GONZAGA AYROSO`;

  copiarTexto(textoFull);
  alert("Tudo copiado! Agora use o Robô no Setti.");
}

function copiarTexto(txt) {
  navigator.clipboard.writeText(txt);
}
