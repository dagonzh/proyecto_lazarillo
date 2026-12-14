// Expresión de letras válida para las palabras y los límites de los personajes.
const letters = "a-záéíóúüñ";
const numberFormat = new Intl.NumberFormat("es");

// Cuenta todas las coincidencias de una expresión regular global.
function countMatches(text, pattern) {
  return Array.from(text.matchAll(pattern)).length;
}

function analyzeText(text) {
  const personBoundary = `(?![${letters}])`;
  const results = [
    ["Palabras", countMatches(text, new RegExp(`[${letters}]+`, "gi"))],
    ["Vocales", countMatches(text, /[aeiouáéíóúü]/gi)],
    ["Consonantes", countMatches(text, /[bcdfghjklmnñpqrstvwxyz]/gi)],
    [
      "Lázaro de Tormes",
      countMatches(text, new RegExp(`(?<![${letters}])lázaro${personBoundary}`, "gi")),
    ],
    ["El ciego", countMatches(text, new RegExp(`(?<![${letters}])ciego${personBoundary}`, "gi"))],
    ["El clérigo de Maqueda", countMatches(text, new RegExp(`(?<![${letters}])clérigo${personBoundary}`, "gi"))],
    [
      "El arcipreste de San Salvador",
      countMatches(text, new RegExp(`(?<![${letters}])arcipreste${personBoundary}`, "gi")),
    ],
    [
      "La mujer de Lázaro",
      countMatches(text, new RegExp(`(?<![${letters}])mi\\s+mujer${personBoundary}`, "gi")),
    ],
  ];

  return results;
}

function displayResults(results) {
  const tableBody = document.querySelector("#results");
  const rows = document.createDocumentFragment();

  for (const [label, value] of results) {
    const row = document.createElement("tr");
    const nameCell = document.createElement("th");
    const valueCell = document.createElement("td");

    nameCell.scope = "row";
    nameCell.textContent = label;
    valueCell.textContent = numberFormat.format(value);
    row.append(nameCell, valueCell);
    rows.append(row);
  }

  tableBody.replaceChildren(rows);
}

async function loadAndAnalyze() {
  const status = document.querySelector("#status");

  try {
    const response = await fetch("./lazarillo_limpio.txt");
    if (!response.ok) {
      throw new Error(`El servidor respondió con el estado ${response.status}.`);
    }

    const text = await response.text();
    displayResults(analyzeText(text));
    status.textContent = "Análisis completado.";
  } catch (error) {
    status.classList.add("error");
    status.textContent = `No se pudo cargar o analizar el texto: ${error.message}`;
  }
}

loadAndAnalyze();
