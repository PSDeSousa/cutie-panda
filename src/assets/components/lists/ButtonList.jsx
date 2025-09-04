import Button from "../buttons/Button";
import { useEvenement } from "../../contexts/EvenementContext";

export default function ButtonList() {
    const { evenement, playEvenement } = useEvenement();
    const actions = evenement.filter((e) => e.type === "action");

    return (
        <div className="button-list">
        {actions.map((evt) => (
            <Button key={evt.id} vPad="2rem" hPad="1.5rem" fSize="1.1rem"  wth="8rem" onClick={()=>playEvenement(evt.id)}>
            {evt.libelle}
            </Button>
        ))}
        </div>
    );
}