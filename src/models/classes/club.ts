import { getAllDistancesOf } from "../services/database/distances_db";
import { saveClub } from "../services/database/club_db";
export class Club {
    static clubList: Club[] = [];

    code: string;
    clubNom: string;
    latitude:number;
    longitude:number;
    distances;

    constructor(clubNumero: string, clubNom: string,latitude:number,longitude:number) {
        this.code = clubNumero;
        this.clubNom = clubNom;
        this.distances = getAllDistancesOf(clubNumero);
        this.latitude=latitude;
        this.longitude=longitude;
        Club.clubList.push(this);
        saveClub(this);
    }

   static getClubFromCode(codeClub: string): Club | undefined {
       return this.clubList?.find((club: Club) => club.code === codeClub);
   }
}