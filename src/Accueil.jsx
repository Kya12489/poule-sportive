import './Accueil.css'
import MyDropzone from './models/Dropzone/DropBox.jsx'

function Accueil() {
  return (
    <div className="Accueil">
      <h1>Bienvenue sur l'application de gestion de Poule</h1>
        <div>
            <div>
                Pour commencer, veuillez déposer vos fichiers dans la zone ci-dessous :
            </div>
            <div className="box">
                <MyDropzone />
            </div>
        </div>
    </div>
  );
}

export default Accueil;
