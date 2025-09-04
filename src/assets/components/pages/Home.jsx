import { NavLink } from "react-router";
import Button from "../buttons/Button";


export default function Home() {
  return (
    <div className="container-fluide">
        <h1>Cutie Panda</h1>
        <div className="container">
            <div className="cell">
                <img src="../images/joie.png" alt="Jeu Cutie Panda" />
            </div>
            <p>Aide <span>Cutie Panda</span>  à s’épanouir dans la vie, nourris le , fais le travailler, dormir et jouer, en evitant les embûches,  <span>prêt ?</span></p>
            <NavLink to="/game" style={{ textDecoration: "none", color: "inherit" }} >
                <Button vPad="2rem" hPad="4rem" fSize="1.1rem">Jouer</Button>
            </NavLink>
        </div>
    </div>
  )
}