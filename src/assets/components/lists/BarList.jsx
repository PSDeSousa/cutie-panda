
import { usePerso } from "../../contexts/PersoContext";
import Progression from '../bars/Progression';

export default function BarList() {
    const { stat, isOrange, isRouge, statFeatures } = usePerso();
    // On transforme l'objet en tableau pour le parcourir
    let statTab = Object.entries(stat);
    

    return (
        <div className="bar-list">
        {statTab.map(([idStat, st]) => (
            <Progression key={idStat}  Icon={statFeatures[idStat].icone} statMin={statFeatures[idStat].min} statMax={statFeatures[idStat].max} 
            statColor = {isRouge(idStat)? 'var(--alert-color)' : isOrange(idStat)? 'var(--info-color)' : 'var(--secondary-color)'}
            statValue={st}>
            </Progression>
        ))}
        </div>
    );
}