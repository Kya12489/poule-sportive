export async function getClubInfo(clubName, clubNumero) {
    try {
        const URL = "https://ffbb-api.desimone.fr/api/v1/search?query="
            + encodeURIComponent(clubName);

        const response = await fetch(URL);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(`Erreur HTTP ${response.status}`);
        }

        const club = data[0]?.hits?.find(
            club => club.code === clubNumero
        );

        if (!club) {
            throw new Error("Aucun club trouvé avec ce code !");
        }

        return club;

    } catch (e) {
        console.error(e);
        throw e;
    }
}