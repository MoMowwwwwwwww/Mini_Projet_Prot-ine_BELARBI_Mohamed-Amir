import { useState } from "react";
import "./App.css";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function App() {

  /* ===========================
     STATES EN STRING
  =========================== */

  // Je stocke les valeurs des inputs en string
  // Cela me permet d'éviter que React affiche automatiquement 0
  // quand le champ est vide
  const [minWeight, setMinWeight] = useState<string>("");
  const [maxWeight, setMaxWeight] = useState<string>("");
  const [rows, setRows] = useState<string>("");

  // Je définis les objectifs avec leurs coefficients min et max
  // Ces valeurs correspondent aux recommandations en g/kg/jour
  const objectives = {
    sedentary: { label: "Sédentaire", min: 0.8, max: 1.0 },
    endurance: { label: "Endurance", min: 1.2, max: 1.6 },
    maintain: { label: "Conservation masse musculaire", min: 1.6, max: 1.8 },
    bulk: { label: "Prise de masse musculaire", min: 1.8, max: 2.2 },
  };

  // Je stocke les objectifs sélectionnés par l’utilisateur
  const [selectedObjectives, setSelectedObjectives] = useState<string[]>([]);

  // Je crée une fonction pour ajouter ou retirer un objectif
  // lorsque l'utilisateur clique sur une checkbox
  const handleObjectiveChange = (key: string) => {
    setSelectedObjectives((prev) =>
      prev.includes(key)
        ? prev.filter((obj) => obj !== key)
        : [...prev, key]
    );
  };

  /* ===========================
     CONVERSION EN NUMBER
  =========================== */

  // Je convertis les strings en nombres pour pouvoir faire des calculs
  const min = Number(minWeight);
  const max = Number(maxWeight);
  const rowCount = Number(rows);

  /* ===========================
     VALIDATION DES DONNÉES
  =========================== */

  // Je vérifie que :
  // - Les champs ne sont pas vides
  // - Les valeurs sont positives
  // - Le nombre de lignes est au moins 2
  // - Le poids minimum est inférieur au maximum
  const isValid =
    minWeight !== "" &&
    maxWeight !== "" &&
    rows !== "" &&
    min > 0 &&
    max > 0 &&
    rowCount >= 2 &&
    min < max;

  /* ===========================
     GÉNÉRATION DES POIDS
  =========================== */

  // Je génère dynamiquement les poids entre min et max
  // en fonction du nombre de lignes choisi
  const generateWeights = () => {
    if (!isValid) return [];

    const step = (max - min) / (rowCount - 1);

    return Array.from({ length: rowCount }, (_, i) =>
      Math.round(min + i * step)
    );
  };

  // Je récupère le tableau des poids calculés
  const weights = generateWeights();

  /* ===========================
     EXPORT CSV
  =========================== */

  // Je crée une fonction pour exporter le tableau en CSV
  // compatible avec Excel (séparateur ;)
  const exportCSV = () => {
    if (selectedObjectives.length === 0 || !isValid) return;

    let csvContent = "Poids (kg);";

    // J’ajoute les colonnes correspondant aux objectifs sélectionnés
    selectedObjectives.forEach((key) => {
      csvContent += objectives[key].label + ";";
    });

    csvContent += "\n";

    // Je remplis les lignes du tableau
    weights.forEach((weight) => {
      csvContent += weight + ";";

      selectedObjectives.forEach((key) => {
        const minProtein = Math.round(weight * objectives[key].min);
        const maxProtein = Math.round(weight * objectives[key].max);
        csvContent += `${minProtein} - ${maxProtein} g;`;
      });

      csvContent += "\n";
    });

    // Je crée un blob pour télécharger le fichier
    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "tableau_besoins_proteines.csv";
    link.click();
  };

  /* ===========================
     EXPORT PDF
  =========================== */

  // Je génère un PDF stylé avec jsPDF et autoTable
  const exportPDF = () => {
    if (selectedObjectives.length === 0 || !isValid) return;

    const doc = new jsPDF();
    const today = new Date().toLocaleDateString();

    // Je mets un titre
    doc.setFontSize(18);
    doc.text("Tableau des besoins en protéines", 14, 20);

    // J’ajoute la date de génération
    doc.setFontSize(11);
    doc.text(`Généré le : ${today}`, 14, 28);

    const tableColumn = [
      "Poids (kg)",
      ...selectedObjectives.map((key) => objectives[key].label),
    ];

    const tableRows = weights.map((weight) => {
      const row = [weight.toString()];

      selectedObjectives.forEach((key) => {
        const minProtein = Math.round(weight * objectives[key].min);
        const maxProtein = Math.round(weight * objectives[key].max);
        row.push(`${minProtein} - ${maxProtein} g`);
      });

      return row;
    });

    // Je génère le tableau PDF
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 35,
      styles: { halign: "center" },
      headStyles: {
        fillColor: [52, 152, 219],
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: [240, 240, 240],
      },
    });

    doc.save("tableau_besoins_proteines.pdf");
  };

  /* ===========================
     RENDER
  =========================== */

  return (
    <div className="app">
      <div className="container">
        <h1>Générateur de besoins en protéines</h1>

        {/* Formulaire */}
        <div className="form-section">
          <div className="input-group">
            <label>Poids minimum</label>
            <input
              type="number"
              value={minWeight}
              placeholder="Ex: 50"
              onChange={(e) => setMinWeight(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Poids maximum</label>
            <input
              type="number"
              value={maxWeight}
              placeholder="Ex: 100"
              onChange={(e) => setMaxWeight(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Nombre de lignes</label>
            <input
              type="number"
              value={rows}
              placeholder="Ex: 6"
              onChange={(e) => setRows(e.target.value)}
            />
          </div>
        </div>

        {/* Message d'erreur */}
        {!isValid && (
          <div className="error">
            Je dois remplir correctement les champs :
            <br />
            • Valeurs positives
            <br />
            • Min &lt; Max
            <br />
            • Au moins 2 lignes
          </div>
        )}

        {/* Objectifs */}
        <div className="objectives">
          <h2>Objectifs</h2>
          <div className="checkbox-grid">
            {Object.entries(objectives).map(([key, obj]) => (
              <label key={key} className="checkbox-card">
                <input
                  type="checkbox"
                  checked={selectedObjectives.includes(key)}
                  onChange={() => handleObjectiveChange(key)}
                />
                {obj.label}
              </label>
            ))}
          </div>
        </div>

        {/* Tableau */}
        {selectedObjectives.length > 0 && isValid && (
          <div className="table-wrapper">
            <h2>Tableau des besoins</h2>

            <div className="export-buttons">
              <button onClick={exportCSV}>Exporter CSV</button>
              <button onClick={exportPDF}>Exporter PDF</button>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Poids (kg)</th>
                  {selectedObjectives.map((key) => (
                    <th key={key}>{objectives[key].label}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {weights.map((weight, index) => (
                  <tr key={index}>
                    <td>{weight}</td>
                    {selectedObjectives.map((key) => {
                      const minProtein = Math.round(
                        weight * objectives[key].min
                      );
                      const maxProtein = Math.round(
                        weight * objectives[key].max
                      );

                      return (
                        <td key={key}>
                          {minProtein} – {maxProtein} g
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;