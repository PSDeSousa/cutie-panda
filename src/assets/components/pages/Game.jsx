
import ButtonList from '../lists/ButtonList'
import { usePerso } from '../../contexts/PersoContext';
import { useEvenement } from '../../contexts/EvenementContext';
import BarList from '../lists/BarList';
import { useNavigate } from 'react-router';

export default function Game() {
    const {stat, isMort, pandaState} = usePerso();
    const {message} = useEvenement();
    let navigate = useNavigate();

    if(isMort()){
        navigate("/gameover");
    }

  return (
    <div className="container-fluide">
        <h1>Cutie Panda</h1>
            <div className="cell bambou">
                {pandaState}
            </div>
            <div className="container">
                <BarList/>
            <div className="block">
                <ButtonList/>
            </div>
            <div className="block">
                {message}
            </div>
        </div>
    </div>
  )
}
