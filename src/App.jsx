import { useState,useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { getClubInfo } from './models/services/api/poule_info';
import './App.css'


function App() {

    useEffect(() => {
        async function fetchClub() {
            try{
              const data = await getClubInfo("TRELAZE BASKET", "PDL0049130");
              console.log(data);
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
