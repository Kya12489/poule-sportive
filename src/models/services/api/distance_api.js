
export async function calculateClubDistance(club1,club2) {
    // Vérification des coordonnées
    const coordinates = [latitude1, longitude1, latitude2, longitude2];

    if (!coordinates.every(Number.isFinite)) {
        throw new Error("Coordonnées GPS invalides.");
    }

    // OSRM attend longitude,latitude
    const url = `https://router.project-osrm.org/route/v1/driving/${club1.longitude},${club1.latitude};${club2.longitude},${club2.latitude}?overview=false`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
    }

    const data = await response.json();

    if (data.code !== "Ok" || !data.routes?.length) {
        throw new Error("Aucun itinéraire trouvé.");
    }

    // Distance renvoyée en mètres
    const distanceMeters = data.routes[0].distance;

    // Conversion en kilomètres, avec 2 décimales
    return Math.round(distanceMeters / 10) / 100;
}
