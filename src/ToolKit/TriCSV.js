const fs = require("node:fs");
const path = require("node:path");

const FICHIER_CSV = "2026.08.18_-_engagements_1ere_phase_1_U21M.csv";

// Noms exacts des colonnes à conserver
const COLONNES_A_GARDER = [
    "CATEGORIE",
    "CATEGORIE_SEXE",
    "CLUB_NOM",
    "CLUB_NUMERO",
    "TYPE_EQUIPE",
    "EQUIPE_NUMERO",
    "NIVEAU",
];

function parseCsv(content) {
    const rows = [];
    let row = [];
    let field = "";
    let insideQuotes = false;

    for (let i = 0; i < content.length; i += 1) {
        const character = content[i];

        if (insideQuotes) {
            if (character === '"' && content[i + 1] === '"') {
            field += '"';
            i += 1;
            } else if (character === '"') {
                insideQuotes = false;
            } else {
                field += character;
            }
        } else if (character === '"' && field.length === 0) {
            insideQuotes = true;
        } else if (character === ",") {
            row.push(field);
            field = "";
        } else if (character === "\n" || character === "\r") {
            row.push(field);
            rows.push(row);
            row = [];
            field = "";
            if (character === "\r" && content[i + 1] === "\n") i += 1;
        } else {
            field += character;
        }
    }

    if (insideQuotes) throw new Error("Un champ CSV n'est pas fermé.");
    if (field || row.length) rows.push([...row, field]);
    return rows;
}

function escapeCsvField(field) {
    return /[",\r\n]/.test(field) ? `"${field.replace(/"/g, '""')}"` : field;
}

function main() {
    const inputPath = path.resolve(FICHIER_CSV);
    const { dir, name, ext } = path.parse(inputPath);
    const outputPath = path.join(dir, `${name}_test${ext}`);
    const rows = parseCsv(fs.readFileSync(inputPath, "utf8"));
    const cleanHeader = (value) => value.replace(/^\uFEFF/, "").trim();
    const headerIndex = rows.findIndex((row) => {
        const headers = row.map(cleanHeader);
        return COLONNES_A_GARDER.every((column) => headers.includes(column));
    });

    if (headerIndex === -1) {
        throw new Error("Une ou plusieurs colonnes demandées sont introuvables.");
    }

    const headers = rows[headerIndex].map(cleanHeader);
    const categoryIndex = headers.indexOf("CATEGORIE");
    if (categoryIndex === -1 || headers.indexOf("CATEGORIE", categoryIndex + 1) !== -1) {
        throw new Error("La colonne « CATEGORIE » est absente ou répétée.");
    }

    const columnIndexes = COLONNES_A_GARDER.map((column) => {
        const index = headers.indexOf(column);
        if (index === -1 || headers.indexOf(column, index + 1) !== -1) {
            throw new Error(`La colonne « ${column} » est absente ou répétée.`);
        }
        return index;
    });

    const output = rows
        .slice(headerIndex)
        .filter((row, index) => index === 0 || (row[categoryIndex] ?? "").trim() !== "")
        .map((row) => columnIndexes.map((index) => row[index] ?? ""))
        .map((row) => row.map(escapeCsvField).join(","))
        .join("\r\n");

    fs.writeFileSync(outputPath, output, "utf8");
    console.log(`CSV de test créé : ${outputPath}`);
}

main();
