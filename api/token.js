// Diese Datei ist für Vercel (Serverless Function) gedacht.
// Sie tauscht Client ID und Secret sicher gegen einen Access Token aus.

export default async function handler(req, res) {
    const clientId = process.env.VITE_AMADEUS_API_KEY;
    const clientSecret = process.env.VITE_AMADEUS_API_SECRET;

    if (!clientId || !clientSecret) {
        return res.status(500).json({ error: 'API Credentials missing' });
    }

    try {
        const response = await fetch('https://test.api.amadeus.com/v1/security/oauth2/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `grant_type=client_credentials&client_id=${clientId}&client_secret=${clientSecret}`,
        });

        const data = await response.json();
        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch Amadeus token' });
    }
}
