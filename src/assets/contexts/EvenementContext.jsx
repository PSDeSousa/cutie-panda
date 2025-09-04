import { createContext, useContext, useState, useEffect, useRef } from "react";
import { usePerso } from "./PersoContext";
// Tableau décrivant les événements
const EvenementContext = createContext([]);

const initEvenement=[
    {
        id:1,
        libelle:"travailler",
        energie:-30,
        humeur:-10,
        argent:40,
        type:"action"
    },
    {
        id:2,
        libelle:"dormir",
        energie:50,
        humeur:-5,
        argent:0,
        type:"action"
    },
    {
        id:3,
        libelle:"s'amuser",
        energie:-10,
        humeur:30,
        argent:-20,
        type:"action"
    },
    {
        id:4,
        libelle:"manger",
        energie:20,
        humeur:-5,
        argent:-10,
        type:"action"
    },
    {
        id:5,
        libelle:"degradation",
        energie:-5,
        humeur:-5,
        argent:0,
        type:"auto"
    },
    {
        id:6,
        libelle:"Vous trouvez un billet de 20€ par terre !",
        energie:0,
        humeur:0,
        argent:20,
        type:"aleatoire"
    },
    {
        id:7,
        libelle:"Vous avez oublié de payer votre loyer…",
        energie:0,
        humeur:0,
        argent:-30,
        type:"aleatoire"
    },
    {
        id:8,
        libelle:"Un ami vous invite au cinéma gratuitement !",
        energie:0,
        humeur:10,
        argent:0,
        type:"aleatoire"
    },
    {
        id:9,
        libelle:"Vous tombez malade…",
        energie:-15,
        humeur:0,
        argent:0,
        type:"aleatoire"
    }
];

export default function EvenementProvider({children}){

    const [evenement, setEvenement] = useState(initEvenement);
    const {stat, updateStat} = usePerso();
    const [message, setMessage] = useState([]); 

/*
    useEffect(()=>{
        // Rôle :	Lancer l'évévement dégradation toutes les 10 secondes
        // Paramètres :	Aucun
        // Retour :	Aucun

        // Opération à répéter
        let compteur = setInterval(() => {
            playEvenement(5); // joue "dégradation"
        }, 1000);

        
        let compteurAlea = setInterval(() => {
            aleaEvenement(); // joue "aleaEvenement"
        }, 10000);

        // fonction de nettoyage sinon les décomptes s'empilent
        return () => {
            clearInterval(compteur);
            //clearInterval( compteurAlea);
        }

    }, []);

    */

    function useInterval(callback, delay) {
        const ref = useRef(callback);
        useEffect(() => { ref.current = callback; }, [callback]);
        useEffect(() => {
            if (delay == null) return;
            const id = setInterval(() => ref.current(), delay);
            return () => clearInterval(id);
        }, [delay]);
    }

    // usage
    useInterval(() => playEvenement(5), 10000);
    useInterval(() => aleaEvenement(), 50000);



    function playEvenement(id) {
        // Rôle : Modifie les statistiques du personnage en fonction des données de l'événement joué
        // Paramètres : Action : id de l'événement
        // Retour : Aucun

        
        // On cherche l'evenement d'après son id
        let evt = evenement.find(e => e.id===id);

        // On met à jour le personnage en fonction de l'événement
        let ste = stat.energie;
        let sth = stat.humeur;
        let sta = stat.argent;

        updateStat("energie", ste + evt.energie);
        updateStat("humeur", sth + evt.humeur);
        updateStat("argent", sta + evt.argent);
        
    }


    function aleaEvenement(){
        // Rôle : Lancer un événement aléatoire
        // Paramètres : Aucun
        // Retour : Aucun

        // On filtre uniquement les événements de type aleatoire
        let evts = evenement.filter(e => e.type==="aleatoire");

        // On détermine un nombre de 0 à nb d'événements aléatoires
        let n = Math.floor(Math.random() * evts.length);
        // On tire l'événement aléatoire
        let evt = evts[n];

        // On met à jour le personnage en fonction de l'événement
        let ste = stat.energie;
        let sth = stat.humeur;
        let sta = stat.argent;

        updateStat("energie", ste + evt.energie);
        updateStat("humeur", sth + evt.humeur);
        updateStat("argent", sta + evt.argent);
        
        // On enregistre le message à afficher
        setMessage(
                <div className="line-text">
                    {evt.energie + evt.humeur + evt.argent < 0 ?<p>😒 {evt.libelle}</p>: <p>😊 {evt.libelle}</p>}
                </div>
        );

    }


    return(
        <EvenementContext.Provider value={{evenement, setEvenement, playEvenement, message, setMessage}}>
            {children}
        </EvenementContext.Provider>
    )

}


export function useEvenement(){
    return useContext(EvenementContext);
}