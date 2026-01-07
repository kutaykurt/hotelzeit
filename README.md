# 🏨 HotelZeit - Premium Hotel-Plattform

Eine moderne, visuell hochwertige Hotel-Suchplattform entwickelt mit **React 19**, **Redux Toolkit** und **RTK Query**. Dieses Projekt ist als High-End Portfolio-Stück konzipiert und zeigt Best Practices in UI/UX Design und Software-Architektur.

[![Vercel Deployment](https://img.shields.io/badge/Deploy-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/)
[![React 19](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)

## ✨ Live Demo
[Link zu deiner Vercel-URL einfügen]

## 🚀 Features

- 🌟 **Modernes UI/UX**: Klarer, luxuriöser Look mit Fokus auf Typografie und Abstände.
- 🌓 **Light & Dark Mode**: Integrierter Theme-Umschalter mit LocalStorage Persistenz.
- 🏢 **Industrie-Standard API**: Vorbereitet für die **Amadeus Travel API**.
- 📱 **Mobile First**: Vollständig responsiv für Smartphone, Tablet und Desktop.
- ❤️ **Favoriten & Reviews**: Funktionales State-Management für Nutzerinteraktionen.
- 🏗️ **Clean Architecture**: Klare Trennung von Logik, UI und globalem State.

## 🛠️ Technologie-Stack

- **Core**: React 19 (Vite)
- **State**: Redux Toolkit & RTK Query
- **Routing**: React Router 7
- **Icons**: Lucide React
- **Styling**: Modern Vanilla CSS (keine schweren Frameworks für maximale Performance)

## 📦 Installation & Setup

1. **Repository klonen**:
   ```bash
   git clone https://github.com/DEIN_USERNAME/hotelzeit.git
   cd hotelzeit
   ```

2. **Abhängigkeiten installieren**:
   ```bash
   npm install
   ```

3. **Umgebungsvariablen konfigurieren**:
   Erstelle eine `.env` Datei basierend auf der `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Trage deinen [Amadeus API Key](https://developers.amadeus.com/) ein.

4. **Entwicklungsserver starten**:
   ```bash
   npm run dev
   ```

## 🌍 Deployment (Vercel)

Dieses Projekt ist für das Deployment auf **Vercel** optimiert:

1. Verbinde dein GitHub-Repo mit Vercel.
2. Füge in den Vercel **Environment Variables** folgende Keys hinzu:
   - `VITE_AMADEUS_API_KEY`
   - `VITE_AMADEUS_API_SECRET`
3. Vercel erkennt das Vite-Projekt automatisch und führt den Build aus.

## 📄 Lizenz
Dieses Projekt dient ausschließlich zu Portfolio- und Demonstrationszwecken.

---
*Entwickelt mit ❤️ für moderne Web-Erlebnisse.*
