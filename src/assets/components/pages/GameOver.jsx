import { NavLink } from "react-router";
import Button from "../buttons/Button";
import { usePerso } from "../../contexts/PersoContext";


export default function GameOver() {
    const {resetPerso, overMessage} = usePerso();

    return (
        <div className="container-fluide">
            <h1>Cutie Panda</h1>
            <div className="container">
                <div className="cell">
                    <img src="../images/game-over.png" alt="Cutie Panda est terminé" />
                </div>
                <div className="block">
                    {overMessage}
                </div>
                <NavLink to="/" style={{ textDecoration: "none", color: "inherit" }} >
                    <Button vPad="2rem" hPad="4rem" fSize="1.1rem" onClick={()=>resetPerso()}>Rejouer</Button>
                </NavLink>
            </div>
        </div>
    )
}
