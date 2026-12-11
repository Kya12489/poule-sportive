
import { db } from './database';
import { updateAllDistancesOf } from './distances_db';

export async function saveClub(club) {
    if (!club || !club.code) {
        throw new Error("Le club est invalide ou n'a pas de code.");
    }

    const existingClub = await db.clubs.get(club.code);

    if (existingClub) {
        console.log("Club déjà enregistré :", club.code);
        if (existingClub.latitude !== club.latitude || existingClub.longitude !== club.longitude) {
            console.log("Mise à jour des coordonnées du club :", club.code);
            await db.clubs.update(club.code, {
                latitude: club.latitude,
                longitude: club.longitude
            });
            await updateAllDistancesOf(club);
        }
        return existingClub;
    }

    const result = await db.clubs.put({
        code: club.code,
        nom: club.clubNom,
        latitude: club.latitude,
        longitude: club.longitude
    });

    await updateAllDistancesOf(club);

    return result;
}

export async function getClub(code) {
    return await db.clubs.get(code);
}

export async function getAllClubs() {
    return await db.clubs.toArray();
}

export async function deleteClub(code) {
    return await db.clubs.delete(code);
}
