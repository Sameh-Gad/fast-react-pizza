const API_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client";

export async function getAddress({ latitude, longitude }) {
    let response;

    try {
        const query = new URLSearchParams({
            latitude: String(latitude),
            longitude: String(longitude),
            localityLanguage: "en",
        });

        response = await fetch(`${API_URL}?${query.toString()}`);
    } catch {
        throw new Error(
            "Could not connect to the address service. Please enter your address manually.",
        );
    }

    if (!response.ok) {
        throw new Error(
            "The address service is unavailable. Please enter your address manually.",
        );
    }

    return response.json();
}
