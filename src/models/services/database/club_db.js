
import { db } from './database';

export async function saveClub(club) {
    if (!club || !club.code) {
        throw new Error("Le club est invalide ou n'a pas de code.");
    }

    if(db.clubs.get(club.code) !== undefined){
        throw new Error("Le club existe déjà dans la base de données.");
    }
    
    return await db.clubs.put({
        code:club.code,
        nom:club.nom,
        latitude: club.latitude,
        longitude: club.longitude
    });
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
