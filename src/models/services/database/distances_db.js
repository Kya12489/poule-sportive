
import { db } from "./database";
import { calculateClubDistance } from "../api/distance_api";
import { getAllClubs } from "./club_db";
export async function saveDistance(
    clubOrigin,
    clubDestination,
    distanceKm
) {
    return await db.distances.put({
        clubOrigin,
        clubDestination,
        distanceKm
    });
}

export async function getClubDistance(codeClub1, codeClub2) {
    return await db.distances.get([codeClub1, codeClub2]);
}

export async function getAllDistancesOf(codeClub) {
    const distances = await db.distances
        .filter(distance =>
            distance.clubOrigin === codeClub ||
            distance.clubDestination === codeClub
        )
        .toArray();

    return distances.map(distance => ({
        code: distance.clubOrigin === codeClub
            ? distance.clubDestination
            : distance.clubOrigin,
        origine: distance.clubOrigin === codeClub,
        distance: distance.distanceKm
    }));
}

export async function updateAllDistancesOf(club) {
    // Récupérer les clubs déjà enregistrés
    const clubs = await db.clubs.toArray();


    await Promise.all(
        clubs
            .filter(existingClub => existingClub.code !== club.code)
            .map(async existingClub => {
                const distance = await calculateClubDistance(
                    club,
                    existingClub
                );
                await saveDistance(
                    club.code,
                    existingClub.code,
                    distance
                );
                existingClub.distances = await getAllDistancesOf(existingClub.code);  
            })
        
    );
}
