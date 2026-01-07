let cachedToken = null;
let tokenExpiry = 0;

export const getAmadeusToken = async () => {
    // Wenn der Token noch gültig ist (plus 10 Sek Puffer), gib ihn zurück
    if (cachedToken && Date.now() < tokenExpiry - 10000) {
        return cachedToken;
    }

    try {
        // In Produktion rufen wir unsere lokale Serverless Function auf
        // In der Entwicklung nutzen wir direkt die Amadeus API (für Einfachheit auf Localhost)
        const isDevelopment = import.meta.env.DEV;
        let response;

        if (isDevelopment) {
            // Localhost: Direkter Austausch (Vorsicht: Secret ist in .env lokal sichtbar)
            response = await fetch('https://test.api.amadeus.com/v1/security/oauth2/token', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: `grant_type=client_credentials&client_id=${import.meta.env.VITE_AMADEUS_API_KEY}&client_secret=${import.meta.env.VITE_AMADEUS_API_SECRET}`,
            });
        } else {
            // Vercel: Sicher über unsere API Route
            response = await fetch('/api/token');
        }

        const data = await response.json();

        if (data.access_token) {
            cachedToken = data.access_token;
            tokenExpiry = Date.now() + data.expires_in * 1000;
            return cachedToken;
        }
        throw new Error('Token exchange failed');
    } catch (error) {
        console.error('Auth Error:', error);
        return null;
    }
};
