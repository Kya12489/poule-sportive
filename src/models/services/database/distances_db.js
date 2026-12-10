import { Club } from "../../classes/club";
import { db } from "./database";

export async function saveDistance(clubOrigin,clubDestination,distanceKm){
    return await db.distances.put({
        clubOrigin:clubOrigin,
        clubDestination:clubDestination,
        distanceKm:distanceKm
    });
}

export async function getClubDistance(codeClub1, codeClub2) {
    return await db.distances.get([codeClub1, codeClub2]);
}

export async function getAllDistancesOf(codeClub) {
    return await db.distances.where("clubOrigin").equals(codeClub).toArray();
}

export async function updateAllDistancesOf(club) {
    club.distancesList.forEach(element => {
        print(Club.getClubFromCode(element[0]))
    });
}