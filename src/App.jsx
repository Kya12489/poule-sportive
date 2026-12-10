import { useState,useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { getClubInfo } from './models/services/api/poule_info';
import './App.css'
import { Club } from './models/classes/club';


function App() {

    useEffect(() => {
        async function fetchClub() {
            try{
              const data = await getClubInfo("POITEVINIERE LE PIN", "PDL0049084");
              var club = new Club(data.code,data.nom,data.cartographie.latitude,data.cartographie.longitude)
              console.log(club);
            }catch(e){
              console.log(e)
            }
        }

        fetchClub();
    }, []);

    
  return (
    <>
      
    </>
  )
}

export default App
