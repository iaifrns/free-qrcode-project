export interface photonFeature {
    properties: {
        name?: string;
        housenumber?: string;
        street?: string;
        postcode?: string;
        city?: string;
        state?: string;
        country?: string;
        countrycode?: string;
        district?: string;
        county?: string;
    };
    geometry: {
        coordinates: [number, number];
    };
}

export interface photonResponse {
    features: photonFeature[];
}