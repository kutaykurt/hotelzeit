import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Hinweis: Dies ist die Vorbereitung für die Amadeus API oder eine ähnliche Hotel-API.
// Die Endpunkte sind so gestaltet, dass sie leicht an echte API-Strukturen angepasst werden können.

// Dummy-Daten für Fallbacks (vor allem für die Türkei und Europa)
const fallbackHotels = [
    {
        id: '1',
        name: 'Grand Istanbul Hotel',
        city: 'Istanbul',
        country: 'Türkei',
        stars: 5,
        description: 'Ein luxuriöses Hotel im Herzen von Istanbul mit Blick auf den Bosporus.',
        price: 150,
        image: 'https://images.unsplash.com/photo-1551882547-ff43c63fedfe?auto=format&fit=crop&w=800&q=80',
        amenities: ['Pool', 'Spa', 'WLAN', 'Frühstück'],
    },
    {
        id: '2',
        name: 'Antalya Sun Resort',
        city: 'Antalya',
        country: 'Türkei',
        stars: 4,
        description: 'Perfektes Resort für Familien direkt am Strand von Antalya.',
        price: 90,
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
        amenities: ['Privatstrand', 'Pool', 'All-Inclusive'],
    },
    {
        id: '3',
        name: 'Berlin City Palace',
        city: 'Berlin',
        country: 'Deutschland',
        stars: 5,
        description: 'Moderne Architektur trifft auf klassischen Luxus in Berlin Mitte.',
        price: 200,
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        amenities: ['Fitnessstudio', 'Business Center', 'WLAN'],
    },
];

export const hotelApi = createApi({
    reducerPath: 'hotelApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://test.api.amadeus.com/v1', // Beispiel-Basis-URL
        prepareHeaders: (headers) => {
            // Nutzt Umgebungsvariablen für Sicherheit (Vercel/GitHub ready)
            const token = import.meta.env.VITE_AMADEUS_API_KEY;
            if (token && token !== 'YOUR_API_KEY_HERE') {
                headers.set('authorization', `Bearer ${token}`);
            }
            return headers;
        },
    }),
    tagTypes: ['Hotel'],
    endpoints: (builder) => ({
        searchHotels: builder.query({
            query: (params) => ({
                url: '/reference-data/locations/hotels/by-city',
                params: {
                    cityCode: params.cityCode,
                    radius: 5,
                    radiusUnit: 'KM',
                    hotelSource: 'ALL',
                },
            }),
            // Fallback-Logik direkt im Endpoint (für Demo-Zwecke)
            transformResponse: (response) => {
                if (!response || response.length === 0) return fallbackHotels;
                return response;
            },
            // In einer echten App würde man hier onQueryStarted nutzen oder Fehler abfangen
        }),
        getHotelDetails: builder.query({
            query: (id) => `/reference-data/locations/hotels/${id}`,
            transformResponse: (response, meta, arg) => {
                const hotel = fallbackHotels.find(h => h.id === arg);
                return hotel || fallbackHotels[0];
            },
            providesTags: (result, error, id) => [{ type: 'Hotel', id }],
        }),
    }),
});

export const { useSearchHotelsQuery, useGetHotelDetailsQuery } = hotelApi;
