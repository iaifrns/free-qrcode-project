import type { photonFeature, photonResponse } from "../types/photon";

export const searchAddresses = async (query: string, countryCode ?: string):Promise<photonFeature[]> => {
    if(!query || query.trim().length < 3) {
        return [];
    }

    const params = new URLSearchParams({
        q: query,
        limit: "5",
        lang: "en",
    });

    if(countryCode) {
        params.append("countrycode", countryCode);
    }

    const response = await fetch(`https://photon.komoot.io/api/?${params.toString()}`);

    if (!response.ok) {
        console.error("Error fetching addresses:", response.statusText);
        return [];
    }

    const data: photonResponse = await response.json();
    return data.features;
}