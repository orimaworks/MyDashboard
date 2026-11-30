//--------------------------------------
//             HORLOGE
//--------------------------------------

const footer = document.getElementById("site-footer") || document.querySelector("footer");

if (footer) {

    const clock = document.createElement("p");
    clock.id = "clock";
    footer.appendChild(clock);

    function updateClock() {

        const now = new Date();

        let date = now.toLocaleDateString("fr-FR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        // Met une majuscule au premier caractère
        date = date.charAt(0).toUpperCase() + date.slice(1);

		const hours = String(now.getHours()).padStart(2, "0");
		const minutes = String(now.getMinutes()).padStart(2, "0");

		clock.innerHTML = `
		🗓️	${date} |
		⌚	${hours}<span class="separator"> : </span>${minutes}
		`;

    }

    updateClock();

    // Premier rafraîchissement exactement au changement de minute
    const delay = (60 - new Date().getSeconds()) * 1000;

    setTimeout(() => {
        updateClock();
        setInterval(updateClock, 60000);
    }, delay);

}



//----------------------------
//          DARK THEME
//----------------------------

const btn = document.getElementById("themeBtn");

// Restauration du thème enregistré
const themeEnregistre = localStorage.getItem("theme");

if (themeEnregistre === "dark") {
    document.body.classList.add("dark");
    btn.checked = true;
}

// Enregistrement du changement de thème
btn.addEventListener("change", () => {

    const darkMode = btn.checked;
    document.body.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");

});


//--------------------------------------
//      AJOUT DE NOUVELLES CARDS
//--------------------------------------

cards.forEach(card => {

    // Recherche de la section correspondant à la catégorie
    const container = document.querySelector(
        `.mesCards[data-category="${card.category}"]`
    );

    // Si aucune section ne correspond, on ignore la card
    if (!container) {
        console.warn(`Catégorie introuvable : ${card.category}`);
        return;
    }

    const target = card.target ?? "_blank";

    const rel = target === "_blank"
        ? "noopener noreferrer"
        : "";

    const content = card.icon
        ? `<img src="${card.icon}" alt="${card.title}">`
        : `<span>${card.text ?? ""}</span>`;

    const color = card.color
        ? `--card-background:${card.color};`
        : "";

    container.insertAdjacentHTML("beforeend", `
        <div class="card-container">

            <a href="${card.url}"
               target="${target}"
               rel="${rel}">

                <div class="card tooltip-trigger"
                     style="${color}"
                     data-tooltip="${card.title}">
                    ${content}
                </div>

            </a>

            <label class="card-label">
                ${card.label ?? card.title}
            </label>

        </div>
    `);

});



//--------------------------------------
//      PICKUP COLORS
//--------------------------------------
document.addEventListener("DOMContentLoaded", () => {

    const colorInput = document.getElementById("colorInput");
    const hexInput = document.getElementById("hexInput");
    const colorPreview = document.getElementById("colorPreview");
    const copyHex = document.getElementById("copyHex");

    if (!colorInput || !hexInput || !colorPreview) {
        console.error("Color Picker : élément HTML introuvable.");
        return;
    }

    // Validation HEX
    const isValidHex = hex => /^#[0-9A-F]{6}$/i.test(hex);

    // Mise à jour de l'aperçu
    function updatePreview(color) {
        colorPreview.style.setProperty("background-color", color, "important");
        colorPreview.style.color = getContrastColor(color);
        colorPreview.textContent = color.toUpperCase();
    }

    // Contraste automatique
    function getContrastColor(hex) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);

        return (0.299 * r + 0.587 * g + 0.114 * b) > 150
            ? "#000000"
            : "#FFFFFF";
    }

    // Changement via le color picker
    colorInput.addEventListener("input", () => {
        const color = colorInput.value.toUpperCase();

        hexInput.value = color;
        updatePreview(color);
    });

    // Changement via le champ HEX
    hexInput.addEventListener("input", () => {
        const color = hexInput.value.trim();

        if (!isValidHex(color)) return;

        const normalizedColor = color.toUpperCase();

        colorInput.value = normalizedColor;
        updatePreview(normalizedColor);
    });

    // Copie HEX
    copyHex?.addEventListener("click", async () => {
        const color = hexInput.value.trim();

        if (!isValidHex(color)) return;

        try {
            await navigator.clipboard.writeText(color.toUpperCase());
            copyHex.textContent = "✅";

            setTimeout(() => {
                copyHex.textContent = "📋";
            }, 1200);

        } catch (error) {
            console.error("Erreur de copie :", error);
        }
    });

    // Initialisation
    updatePreview(colorInput.value);

});