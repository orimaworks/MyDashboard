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

const colorInput = document.getElementById("colorInput");
const hexInput = document.getElementById("hexInput");
const colorPreview = document.getElementById("colorPreview");
const copyHex = document.getElementById("copyHex");

// Validation HEX
const isValidHex = hex => /^#[0-9A-F]{6}$/i.test(hex);

// Calcul du contraste
function getContrastColor(hex) {
    const [r, g, b] = hex.match(/[0-9A-F]{2}/gi).map(v => parseInt(v, 16));

    return (0.299 * r + 0.587 * g + 0.114 * b) > 150
        ? "#000000"
        : "#FFFFFF";
}

// Synchronisation
function updateColor(color) {
    if (!isValidHex(color)) return;

    color = color.toUpperCase();

    colorInput.value = color;
    hexInput.value = color;

    colorPreview.style.backgroundColor = color;
    colorPreview.style.color = getContrastColor(color);
    colorPreview.textContent = color;
}

// Color picker
colorInput.addEventListener("input", () => {
    updateColor(colorInput.value);
});

// Saisie HEX
hexInput.addEventListener("input", () => {
    const hex = hexInput.value.trim();

    if (isValidHex(hex)) {
        updateColor(hex);
    }
});

// Copie HEX
copyHex.addEventListener("click", async () => {
    const hex = hexInput.value.trim();

    if (!isValidHex(hex)) return;

    try {
        await navigator.clipboard.writeText(hex.toUpperCase());
        copyHex.textContent = "✅";

        setTimeout(() => {
            copyHex.textContent = "📋";
        }, 1200);

    } catch (error) {
        console.error("Erreur de copie :", error);
    }
});

// Initialisation
updateColor(colorInput.value);