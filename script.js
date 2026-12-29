```javascript
/* ==========================================
   CLUBMASTER — GAME ENGINE
   Version 1.0
========================================== */

const screens = {
    home: document.getElementById("home"),
    career: document.getElementById("careerScreen"),
    selection: document.getElementById("clubSelectionScreen"),
    creation: document.getElementById("createClubScreen")
};


/* ==========================================
   NAVIGATION ENTRE LES ÉCRANS
========================================== */

function showScreen(screenName) {

    Object.values(screens).forEach(screen => {
        if (screen) screen.hidden = true;
    });

    if (screens[screenName]) {
        screens[screenName].hidden = false;
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ==========================================
   ÉCRAN D'ACCUEIL
========================================== */

document.getElementById("newCareerBtn").addEventListener("click", () => {
    showScreen("career");
});


document.getElementById("loadCareerBtn").addEventListener("click", () => {

    const savedCareer = localStorage.getItem("clubmasterCareer");

    if (savedCareer) {
        alert("Une sauvegarde existe. Le chargement complet sera ajouté prochainement.");
    } else {
        alert("Aucune carrière sauvegardée pour le moment.");
    }

});


/* ==========================================
   CRÉATION DE CARRIÈRE
========================================== */

document.getElementById("backHomeBtn").addEventListener("click", () => {
    showScreen("home");
});


/* ==========================================
   CHOIX DU CLUB
========================================== */

document.getElementById("existingClubBtn").addEventListener("click", () => {
    showScreen("selection");
});


document.getElementById("createClubBtn").addEventListener("click", () => {
    showScreen("creation");
});


/* ==========================================
   RETOURS
========================================== */

document.getElementById("backCareerBtn").addEventListener("click", () => {
    showScreen("career");
});


document.getElementById("backCareerBtn2").addEventListener("click", () => {
    showScreen("career");
});


/* ==========================================
   INITIALISATION
========================================== */

showScreen("home");

console.log("CLUBMASTER — GAME ENGINE INITIALIZED");
```
