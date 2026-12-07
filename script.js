// Hält alle Watchlist-Einträge während der Nutzung im Speicher.
const beispiele = [ // Startliste für den ersten Besuch.
  { id: 1, titel: "The Good Place", genre: "Comedy", staffeln: 4, status: "geplant", beschreibung: "Ein überraschender Blick auf das Leben nach dem Tod – mit viel Humor." }, // Beispielserie.
  { id: 2, titel: "Stranger Things", genre: "Mystery", staffeln: 4, status: "aktuell", beschreibung: "Eine Gruppe Freund:innen erlebt seltsame Dinge in einer kleinen Stadt." }, // Beispielserie.
  { id: 3, titel: "Avatar: Der Herr der Elemente", genre: "Fantasy", staffeln: 3, status: "gesehen", beschreibung: "Ein junger Luftbändiger macht sich auf, die Welt ins Gleichgewicht zu bringen." } // Beispielserie.
]; // Diese Beispiele erscheinen beim ersten Besuch.
const schluessel = "meine-watchlist"; // Unter diesem Namen liegt die Liste im Browser.
let serien = JSON.parse(localStorage.getItem(schluessel)) || beispiele; // Lädt gespeicherte Daten oder Beispiele.
const formular = document.querySelector("#serien-form"); // Findet das Eingabeformular.
const karten = document.querySelector("#karten"); // Findet den Kartenbereich.
const abbrechen = document.querySelector("#abbrechen"); // Findet die Abbrechen-Schaltfläche.
const feld = id => document.querySelector(`#${id}`); // Findet ein Formularfeld anhand seiner ID.
function speichern() { localStorage.setItem(schluessel, JSON.stringify(serien)); } // Speichert die Liste als JSON.
function anzeigen() { // Baut alle Karten aus den Einträgen neu auf.
  karten.replaceChildren(); // Entfernt die bisher angezeigten Karten.
  serien.forEach((serie, index) => { // Geht jeden Eintrag der Liste durch.
    const karte = document.createElement("article"); // Erstellt eine neue Karte.
    karte.className = "karte"; // Übernimmt das Karten-Design.
    const etikett = document.createElement("span"); // Erstellt das Status-Etikett.
    etikett.className = `status ${serie.status}`; // Wählt die passende Statusfarbe.
    etikett.textContent = { geplant: "Möchte ich sehen", aktuell: "Schaue ich gerade", gesehen: "Schon gesehen" }[serie.status]; // Zeigt den Status.
    const titel = document.createElement("h3"); titel.textContent = serie.titel; // Zeigt den Serientitel.
    const details = document.createElement("p"); details.className = "details"; details.textContent = `${serie.genre} · ${serie.staffeln} Staffeln`; // Zeigt Genre und Staffeln.
    const text = document.createElement("p"); text.textContent = serie.beschreibung; // Zeigt die Beschreibung.
    const bearbeiten = document.createElement("button"); bearbeiten.textContent = "Bearbeiten"; bearbeiten.dataset.aktion = "bearbeiten"; // Erstellt die Bearbeiten-Schaltfläche.
    const loeschen = document.createElement("button"); loeschen.textContent = "Löschen"; loeschen.dataset.aktion = "löschen"; // Erstellt die Löschen-Schaltfläche.
    bearbeiten.dataset.index = index; loeschen.dataset.index = index; // Merkt, zu welchem Eintrag die Schaltflächen gehören.
    karte.append(etikett, titel, details, text, bearbeiten, loeschen); karten.append(karte); // Fügt die fertige Karte ein.
  }); // Beendet das Anzeigen aller Einträge.
} // Beendet die Anzeigefunktion.
formular.addEventListener("submit", event => { // Reagiert auf das Absenden des Formulars.
  event.preventDefault(); // Verhindert das Neuladen der Seite.
  const eintrag = { titel: feld("titel").value.trim(), genre: feld("genre").value.trim(), staffeln: Number(feld("staffeln").value), status: feld("status").value, beschreibung: feld("beschreibung").value.trim() }; // Liest die Eingaben.
  const id = feld("serien-id").value; // Prüft, ob ein bestehender Eintrag bearbeitet wird.
  if (id) Object.assign(serien.find(serie => serie.id === Number(id)), eintrag); // Aktualisiert den passenden Eintrag.
  else serien.push({ id: Date.now(), ...eintrag }); // Fügt einen neuen Eintrag hinzu.
  speichern(); anzeigen(); formular.reset(); feld("serien-id").value = ""; // Speichert, zeigt und leert das Formular.
  feld("formular-titel").textContent = "Serie hinzufügen"; abbrechen.hidden = true; // Setzt den Formularmodus zurück.
}); // Beendet die Formularbehandlung.
karten.addEventListener("click", event => { // Reagiert auf Klicks in den Serienkarten.
  const knopf = event.target.closest("button"); if (!knopf) return; // Ignoriert Klicks außerhalb der Schaltflächen.
  const index = Number(knopf.dataset.index); const serie = serien[index]; // Findet den betroffenen Eintrag.
  if (knopf.dataset.aktion === "löschen") { serien.splice(index, 1); if (Number(feld("serien-id").value) === serie.id) abbrechen.click(); } // Entfernt den Eintrag und beendet nötigenfalls seine Bearbeitung.
  else { // Füllt das Formular mit den Daten zum Bearbeiten.
    Object.entries(serie).forEach(([name, wert]) => { if (feld(name)) feld(name).value = wert; }); // Setzt alle passenden Felder.
    feld("serien-id").value = serie.id; feld("formular-titel").textContent = "Serie bearbeiten"; abbrechen.hidden = false; // Schaltet in den Bearbeiten-Modus.
  } // Beendet die Bearbeitungsalternative.
  speichern(); anzeigen(); // Speichert Änderungen und aktualisiert die Karten.
}); // Beendet die Kartenbehandlung.
abbrechen.addEventListener("click", () => { formular.reset(); feld("serien-id").value = ""; feld("formular-titel").textContent = "Serie hinzufügen"; abbrechen.hidden = true; }); // Bricht die Bearbeitung ab.
anzeigen(); // Zeigt die gespeicherte Watchlist beim Laden.
if ("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js").catch(fehler => console.error("App-Installation nicht verfügbar:", fehler)); // Registriert den Offline-Service-Worker.
