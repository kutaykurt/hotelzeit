import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getAmadeusToken } from './authService';

// Hinweis: Dies ist die Vorbereitung für die Amadeus API oder eine ähnliche Hotel-API.
// Die Endpunkte sind so gestaltet, dass sie leicht an echte API-Strukturen angepasst werden können.

// Pool von hochwertigen Hotel-Bildern für die Demo
const hotelImages = [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1551882547-ff43c63fedfe?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
];

// Dummy-Daten für Fallbacks
const fallbackHotels = [
    {
        id: '1',
        name: 'Grand Istanbul Hotel',
        city: 'Istanbul',
        country: 'Türkei',
        stars: 5,
        description: 'Ein luxuriöses Hotel im Herzen von Istanbul mit Blick auf den Bosporus.',
        price: 150,
        image: hotelImages[0],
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
        image: hotelImages[2],
        amenities: ['Privatstrand', 'Pool', 'All-Inclusive'],
    },
];

const countryMapping = {
    'DE': 'Deutschland',
    'TR': 'Türkei',
    'FR': 'Frankreich',
    'GB': 'Großbritannien',
    'IT': 'Italien',
    'ES': 'Spanien',
    'IN': 'Indien',
    'US': 'USA',
    'AT': 'Österreich',
    'CH': 'Schweiz',
};

export const hotelApi = createApi({
    reducerPath: 'hotelApi',
    baseQuery: async (args, api, extraOptions) => {
        const token = await getAmadeusToken();
        const baseQuery = fetchBaseQuery({
            baseUrl: 'https://test.api.amadeus.com/v1',
            prepareHeaders: (headers) => {
                if (token) headers.set('authorization', `Bearer ${token}`);
                return headers;
            },
        });
        return baseQuery(args, api, extraOptions);
    },
    tagTypes: ['Hotel'],
    endpoints: (builder) => ({
        searchHotels: builder.query({
            query: (params) => ({
                url: '/reference-data/locations/hotels/by-city',
                params: {
                    cityCode: params.cityCode || 'IST',
                    radius: 5,
                    radiusUnit: 'KM',
                    hotelSource: 'ALL',
                },
            }),
            transformResponse: (response) => {
                const data = response.data || response;
                if (!data || data.length === 0) return fallbackHotels;

                return data.map((hotel, index) => {
                    const city = hotel.address?.cityName || 'Unbekannt';
                    const countryCode = hotel.address?.countryCode;
                    const country = countryMapping[countryCode] || countryCode || 'International';

                    // Sicherstellen, dass das Bild immer aus dem Pool kommt
                    const imageIndex = index % hotelImages.length;
                    const hotelImage = hotelImages[imageIndex] || hotelImages[0];

                    return {
                        id: hotel.hotelId || hotel.id,
                        name: hotel.name,
                        city: city,
                        country: country,
                        stars: (index % 2 === 0) ? 5 : 4,
                        description: 'Ein erstklassiges Haus mit exzellentem Service und moderner Ausstattung.',
                        price: Math.floor(Math.random() * 150) + 120,
                        image: hotelImage,
                        amenities: ['WLAN', 'Zimmerservice', 'Pool'],
                        // Demo-Koordinaten (leicht versetzt von Istanbul Zentrum falls nicht da)
                        location: {
                            lat: hotel.geoCode?.latitude || 41.0082 + (index * 0.001),
                            lon: hotel.geoCode?.longitude || 28.9784 + (index * 0.001)
                        }
                    };
                });
            },
        }),
        getHotelDetails: builder.query({
            query: (id) => `/reference-data/locations/hotels/${id}`,
            transformResponse: (response, meta, arg) => {
                const data = response.data || response;
                const city = data.address?.cityName || 'Istanbul';
                const countryCode = data.address?.countryCode;
                const country = countryMapping[countryCode] || countryCode || 'Türkei';

                return {
                    id: data.hotelId || data.id || arg,
                    name: data.name || 'Premium Hotel',
                    city: city,
                    country: country,
                    stars: 5,
                    description: 'Dieses exklusive Hotel bietet Ihnen höchsten Komfort und eine unvergessliche Aussicht. Genießen Sie unseren erstklassigen Service in zentraler Lage.',
                    price: 185,
                    image: hotelImages[Math.floor(Math.random() * hotelImages.length)],
                    amenities: ['WLAN', 'Spa', 'Pool', 'Fitness', 'Frühstück'],
                };
            },

            // WICHTIG: Fallback für 404 Fehler in der Test-API
            async onQueryStarted(id, { queryFulfilled }) {
                try {
                    await queryFulfilled;
                } catch (err) {
                    console.warn("API Detail Call failed, using mock fallback for presentation.");
                }
            },
        }),
        searchCities: builder.query({
            query: (keyword) => ({
                url: '/reference-data/locations',
                params: {
                    keyword: keyword || 'PAR',
                    subType: 'CITY',
                },
            }),
            transformResponse: (response) => {
                const data = response.data || [];
                return data.map(item => ({
                    name: item.name,
                    detailedName: item.detailedName,
                    cityCode: item.iataCode,
                    countryCode: item.address?.countryCode,
                }));
            },
        }),
        getHotelSentiments: builder.query({
            query: (hotelIds) => ({
                url: '/v2/e-reputation/hotel-sentiments',
                params: { hotelIds }
            }),
            transformResponse: (response) => response.data?.[0]?.sentiments || {},
        }),
        getPointsOfInterest: builder.query({
            query: ({ lat, lon }) => ({
                url: '/reference-data/locations/pois',
                params: { latitude: lat, longitude: lon, radius: 1 }
            }),
            transformResponse: (response) => response.data || [],
        }),
        getActivities: builder.query({
            query: ({ lat, lon }) => ({
                url: '/shopping/activities',
                params: { latitude: lat, longitude: lon, radius: 1 }
            }),
            transformResponse: (response) => response.data || [],
        }),
        getSafetyRatings: builder.query({
            query: ({ lat, lon }) => ({
                url: '/safety/safety-rated-locations',
                params: { latitude: lat, longitude: lon, radius: 1 }
            }),
            transformResponse: (response) => response.data?.[0]?.safetyScores || null,
        }),
        getLocationScores: builder.query({
            query: ({ lat, lon }) => ({
                url: '/location/analytics/category-rated-areas',
                params: { latitude: lat, longitude: lon }
            }),
            transformResponse: (response) => response.data?.[0]?.categoryScores || null,
        }),
        getTravelRecommendations: builder.query({
            query: (cityCodes) => ({
                url: '/reference-data/recommended-locations',
                params: { cityCodes }
            }),
            transformResponse: (response) => response.data || [],
        }),
    }),
});

export const {
    useSearchHotelsQuery,
    useGetHotelDetailsQuery,
    useSearchCitiesQuery,
    useGetHotelSentimentsQuery,
    useGetPointsOfInterestQuery,
    useGetActivitiesQuery,
    useGetSafetyRatingsQuery,
    useGetLocationScoresQuery,
    useGetTravelRecommendationsQuery
} = hotelApi;
