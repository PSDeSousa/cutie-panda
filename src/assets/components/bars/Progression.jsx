import { usePerso } from "../../contexts/PersoContext";




export default function Progression({ Icon, iconeColor = "var(--terciary-color)", size = 24, weight = "regular", statMin, statMax, statColor, statValue }) {
    // Rôle : mettre en forme la barre de progression d'une stat
    // Paramètres : 
    
    let pct = 100 * (statValue / (statMax - statMin));


    return (
        <div className="bar-row">
            <Icon size={size} weight={weight} color={iconeColor} />
            <div className="bar">
                <div className="left-bar"
                    style={{
                        width: pct + "%",
                        backgroundColor: statColor
                    }}>
                </div>
            </div>
        </div>
    );
}