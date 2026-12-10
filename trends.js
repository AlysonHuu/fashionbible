// Palette graphique Fashion Bible
const palette = {
    violet: "#8A2BE2",
    prune: "#502478",
    lilas: "#C4A0DF",
    creme: "#FCF8F2",
    jaune: "#F5EC9C",
    grille: "rgba(80, 36, 120, 0.15)"
};

// Paramètres communs aux graphiques
Chart.defaults.font.family = "'Chakra Petch', sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = palette.prune;

// Lecture des fichiers CSV
async function lireCSV(fichier) {
    const reponse = await fetch(fichier);

    if (!reponse.ok) {
        throw new Error("Impossible de charger " + fichier);
    }

    const texte = await reponse.text();
    return Papa.parse(texte, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true
    }).data;
}

// Graphique 1 : élasticité-revenu
async function graphiqueElasticite() {
    const canvas = document.getElementById("graphique-elasticite");
    if (!canvas) return;

    const donnees = await lireCSV("data/lipstick-elasticite.csv");

    new Chart(canvas, {
        type: "bar",
        data: {
            labels: donnees.map(d => d.periode),
            datasets: [{
                label: "Élasticité-revenu",
                data: donnees.map(d => d.elasticite_revenu),
                backgroundColor: [
                    palette.prune,
                    palette.lilas,
                    palette.prune
                ],
                borderColor: palette.prune,
                borderWidth: 1,
                borderRadius: 0,
                maxBarThickness: 85
            }]
        },
        options: {
            responsive: true,
            locale: "fr-FR",
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    suggestedMax: 0.4,
                    title: {
                        display: true,
                        text: "Coefficient d'élasticité-revenu"
                    },
                    grid: { color: palette.grille }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
}

// Graphique 2 : intentions d'achat
async function graphiqueConsommation() {
    const canvas = document.getElementById("graphique-consommation");
    if (!canvas) return;

    const donnees = await lireCSV("data/lipstick-consommation.csv");

    new Chart(canvas, {
        type: "bar",
        data: {
            labels: donnees.map(d => d.categorie.split(" ")),
            datasets: [
                {
                    label: "Groupe témoin",
                    data: donnees.map(d => d.controle),
                    backgroundColor: palette.lilas,
                    borderColor: palette.prune,
                    borderWidth: 1
                },
                {
                    label: "Contexte de récession",
                    data: donnees.map(d => d.recession),
                    backgroundColor: palette.prune,
                    borderColor: palette.prune,
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            locale: "fr-FR",
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        boxWidth: 14,
                        padding: 20
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 7,
                    title: {
                        display: true,
                        text: "Score moyen (échelle de 1 à 7)"
                    },
                    ticks: { stepSize: 1 },
                    grid: { color: palette.grille }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
}

// Chargement des graphiques
document.addEventListener("DOMContentLoaded", () => {
    graphiqueElasticite().catch(console.error);
    graphiqueConsommation().catch(console.error);
});
