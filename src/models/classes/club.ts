
import { getAllDistancesOf } from "../services/database/distances_db";
import { saveClub } from "../services/database/club_db";

export class Club {
    static clubList: Club[] = [];

    code: string;
    clubNom: string;
    latitude: number;
    longitude: number;

    distances: {code: string;origine: boolean;distance: number; }[] = [];

    ready: Promise<void>;

    constructor(clubNumero: string,clubNom: string,latitude: number,longitude: number
    ) {
        this.code = clubNumero;
        this.clubNom = clubNom;
        this.latitude = latitude;
        this.longitude = longitude;

        const existingClub = Club.getClubFromCode(this.code);

        if (!existingClub) {
            Club.clubList.push(this);

            this.ready = saveClub(this)
                .then(() => this.loadDistances())
                .catch((error) => {
                    Club.clubList = Club.clubList.filter(club => club.code !== this.code);
                    console.error(
                        "Erreur lors de l'enregistrement du club ou du chargement des distances :",
                        error
                    );
                    throw error;
                });
        } else {
            this.distances = existingClub.distances;
            this.ready = Promise.resolve();
        }
    }

    async loadDistances(){
        this.distances = await getAllDistancesOf(this.code);
    }

    static getClubFromCode(codeClub: string){
        return this.clubList.find(club => club.code === codeClub);
    }
}
