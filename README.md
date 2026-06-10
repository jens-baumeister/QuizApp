# QuizApp

Eine interaktive Quiz-Webanwendung in deutsch mit multiple-choice Fragen, Fortschrittsanzeige und Rückmeldung für richtige oder falsche Antworten.

## ✨ Übersicht

`QuizApp` ist ein kleines Frontend-Projekt, das ein Quiz in Form einer responsiven Webseite darstellt. Nutzer können nacheinander Fragen beantworten, erhalten sofortiges Feedback und sehen am Ende ihre Punktzahl.

## 🚀 Features

- 20 Multiple-Choice-Fragen aus verschiedenen Themenbereichen
- Anzeige des aktuellen Fortschritts
- Audiofeedback bei richtigen/falschen Antworten
- Ergebnisbildschirm mit Anzahl der richtigen Antworten
- Neustart-Funktion für neues Spiel
- Bootstrap-Design für ein modernes Layout

## 🧩 Technologie

- HTML
- CSS
- JavaScript
- Bootstrap 5

## 📁 Projektstruktur

- `index.html` – Hauptseite der Quiz-App
- `style.css` – Styling der Anwendung
- `script.js` – Spiel-Logik und Benutzerinteraktion
- `scripts/questiondb.js` – Fragen-Datenbank
- `scripts/template.js` – eventuell verwendete Template-Funktionen
- `assets/` – Bilder und Sounds

## 💻 Installation

Dieses Projekt ist eine statische Webseite und benötigt keine komplexe Installation.

1. Repository klonen:

```bash
git clone <dein-repo-url>
```

2. In das Projektverzeichnis wechseln:

```bash
cd QuizApp
```

3. `index.html` im Browser öffnen oder einen lokalen Webserver starten.

> Hinweis: Für beste Ergebnisse solltest du das Projekt über einen lokalen Server öffnen, damit Audio und relative Pfade zuverlässig funktionieren.

## ▶️ Nutzung

- Öffne `index.html` im Browser.
- Klicke auf die Antwort deiner Wahl.
- Nach jeder Antwort kannst du mit dem Button `Nächste Frage` fortfahren.
- Am Ende siehst du deine Punktzahl und kannst den Quizlauf mit `Erneut spielen` neu starten.

## 🛠️ Entwicklung

Für Änderungswünsche kannst du die Dateien im Projekt bearbeiten:

- Fragen anpassen: `scripts/questiondb.js`
- UI ändern: `style.css` oder `index.html`
- Logik erweitern: `script.js`

## 📌 Hinweise

- Das Projekt verwendet Bootstrap über `node_modules`. Stelle sicher, dass `npm install` ausgeführt wurde, falls du Bootstrap lokal nutzen möchtest.

```bash
npm install
```

## 📄 Lizenz

Dieses Repository enthält keinen spezifischen Lizenzhinweis. Füge bei Bedarf eine `LICENSE`-Datei hinzu.
