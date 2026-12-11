
export async function calculateClubDistance(club1,club2) {
    if (!club1 || !club2 || club1.latitude == null || club1.longitude == null || club2.latitude == null || club2.longitude == null) {
        throw new Error("Les coordonnées des clubs sont invalides.");
    }

    const url = `https://router.project-osrm.org/route/v1/driving/${club1.longitude},${club1.latitude};${club2.longitude},${club2.latitude}?overview=false`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
    }

    const data = await response.json();

    if (data.code !== "Ok" || !data.routes?.length) {
        throw new Error("Aucun itinéraire trouvé.");
    }

    const distanceMeters = data.routes[0].distance;

    return Math.round(distanceMeters / 10) / 100;
}
