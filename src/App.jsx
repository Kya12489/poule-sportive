
import { useEffect } from 'react';
import { getClubInfo } from './models/services/api/poule_info';
import { Club } from './models/classes/club';
import { db } from './models/services/database/database';
import './App.css';

function App() {
    //exemple d'utilisation de la classe Club et de l'API pour récupérer les informations d'un club et calculer les distances avec les autres clubs
    useEffect(() => {
        async function initialize() {
            try {
               
                
                //debut exemple de creation de club
                const pinData = await getClubInfo(
                    "POITEVINIERE LE PIN",
                    "PDL0049084"
                );

                const pin = new Club(
                    pinData.code,
                    pinData.nom,
                    pinData.cartographie.latitude,
                    pinData.cartographie.longitude
                );
                //permet d'attendre que le club soit enregistré et que les distances soient calculées avant de continuer
                await pin.ready;
                //fin exemple de creation de club
                const brainData = await getClubInfo(
                    "ANDARD BRAIN",
                    "PDL0049004"
                );

                const brain = new Club(
                    brainData.code,
                    brainData.nom,
                    brainData.cartographie.latitude,
                    brainData.cartographie.longitude
                );
                
                const MACAIREDATA = await getClubInfo(
                    "SAINT MACAIRE EN MAUGES",
                    "PDL0049164"
                );

                const MACAIRE = new Club(
                    MACAIREDATA.code,
                    MACAIREDATA.nom,
                    MACAIREDATA.cartographie.latitude,
                    MACAIREDATA.cartographie.longitude
                );

                await brain.ready;

            } catch (error) {
                console.error(error);
            }
        }
        
        console.log(Club.clubList);
        initialize();
    }, []);

    return <></>;
}

export default App;
