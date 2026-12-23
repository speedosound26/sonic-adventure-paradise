const sapThemes = {
    default: { dark: "#071c39", main: "#123d70", card: "#08264a", border: "#76b9e8", accent: "#a9dfff", top: "#318bd0", bottom: "#07519a" },
    sonic:   { dark: "#021836", main: "#0b57c2", card: "#053375", border: "#4ce6ff", accent: "#b3f3ff", top: "#1e90ff", bottom: "#0052cc" },
    tails:   { dark: "#3b2300", main: "#7a4900", card: "#4f2f00", border: "#ffbe4d", accent: "#ffe099", top: "#f09800", bottom: "#9e5e00" },
    knuckles:{ dark: "#380707", main: "#731414", card: "#4a0a0a", border: "#ff7070", accent: "#ffb3b3", top: "#d92626", bottom: "#850d0d" },
    amy:     { dark: "#3b0b22", main: "#781b48", card: "#4f0f2e", border: "#ff8cc6", accent: "#ffc2e0", top: "#e64595", bottom: "#941956" },
    big:     { dark: "#1f0e38", main: "#432273", card: "#2b144d", border: "#b88cff", accent: "#dcc2ff", top: "#7c47cc", bottom: "#461e80" },
    gamma:   { dark: "#181c20", main: "#363e47", card: "#22272e", border: "#a3b1bf", accent: "#d4dee8", top: "#687685", bottom: "#39414a" }
};

(function() {
    const saved = localStorage.getItem("sap_theme") || "default";
    const t = sapThemes[saved] || sapThemes.default;

    const style = document.createElement("style");
    style.textContent = `
        body { background-color: ${t.dark} !important; }
        .main { background: ${t.main} !important; border-color: ${t.border} !important; }
        .subtitle, h1, h2, .section-heading, .language, .caption, .date-tag, .presented { color: ${t.accent} !important; }
        hr, .section, .update, .whats-new-box, .gallery-item, .music, .music-box, .info-box, .retro-counter, .legal-box { border-color: ${t.border} !important; }
        .update, .gallery-item, .music, .music-box, .info-box, .legal-box { background: ${t.card} !important; }
        .go, .back, .language[href$=".html"], .language[target="_blank"] {
            background: linear-gradient(${t.top}, ${t.bottom}) !important;
            border-color: ${t.accent} !important;
        }
    `;
    document.head.appendChild(style);
})();
