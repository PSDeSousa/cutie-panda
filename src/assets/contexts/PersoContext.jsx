import { BatteryChargingIcon, SmileyIcon, MoneyIcon } from "@phosphor-icons/react";
import { createContext, useContext, useState, useEffect } from "react";

const PersoContext = createContext()
    // Valeurs par défaut des statistiques
    const initStat = {
        energie: 100,
        humeur: 100,
        argent: 50,
    };
    // Icônes associées aux statistiques (phosphore-icons)
    const statFeatures = {
        energie:
        {
            icone:BatteryChargingIcon,
            min:0,
            max:100
        }, 
        humeur:
        {
            icone:SmileyIcon,
            min:0,
            max:100
        },
        argent:
        {
            icone:MoneyIcon,
            min:0,
            max:100
        }, 
    };

export default function PersoProvider({children}){

    const [stat, setStat] = useState(JSON.parse(localStorage.getItem("stat")));
    const [chargement, setChargement] = useState(false);
    //Message en fin de partie
    const [overMessage, setOverMessage] = useState([]); 
    //Image état du Panda
    const [pandaState, setPandaState] = useState([]); 


    useEffect(()=>{
        // Rôle :	Récupérer les stat depuis localStorage ou afficher les valeurs par défaut des stats
        // Paramètres :	Aucun
        // Retour :	Aucun

        // On charge stats avec le local storage
        setStat(JSON.parse(localStorage.getItem("stat")));

        // Si stat n'est null
        if(!stat){
            // On charge stat avec initStat
            setStat(initStat);
        }

    }, []);

    useEffect(() => {
        // Rôle :	Enregistrer les stats dans localStorage
        // Paramètres :	Aucun
        // Retour :	Aucun
        
        if (chargement){
            try {
                localStorage.setItem("stat", JSON.stringify(stat));
            } catch (e) {
                console.error("Impossible d'écrire stat dans localStorage", e);
            }
        }else{
            setChargement(true);
        }
        
    }, [stat]);



    useEffect(() => {
        // Rôle : modifier l'image suivant l'état du Panda
        // Paramètres :	Aucun
        // Retour :	Aucun
            

        if (isRouge("energie")){
            setPandaState(
                <img src="../images/sommeil.png" alt= "Panda est fatigué"/>
            );
        }else if(isRouge("humeur")){
            setPandaState(
                <img src="../images/colere.png"  alt="Panda est de mauvais poil"/>
            )
        }else if (isRouge("argent")){
            setPandaState(
                <img src="../images/pauvre.png" alt="Panda est fauché"/>
            );
        }else{
            if (isOrange("energie") || isOrange("humeur") || isOrange("argent")){
                setPandaState(
                    <img src="../images/neutre.png" alt= "Panda n'est pas au mieux"/>
                );
            }else{
                setPandaState(
                    <img src="../images/joie.png" alt="Panda est au top"/>
                );
            }
        }
 

    }, [stat]);

    function updateStat(libStat, newValeur) {
        // Rôle :	Enregistrer la nouvelle valeur d'une statistique
        // Paramètres :
        //              libStat : libelle de la statistique (string)
        //              newValeur : nouvelle valeur de la statistique (int)
        // Retour :	Aucun
        
        //On met à jour l'attribut libStat de l'objet stat avec la valeur newValeur
        
        setStat((stats) => ({
            ...stats,
            [libStat]: newValeur,
        }));
    }


    function isMort(){
        // Rôle : Défini si le personnage est mort
        // Paramètres : Aucun
        // Retour : message à afficher si vrai / faux sinon

        //On parcours les valeurs des attribut de stat
        //Si un des attributs est à 0
        if (stat.energie <= 0){
            //On retourne le message qui correspond à l'attribut
            setOverMessage(
                <p><span>Cutie Panda</span> est tombé de fatigue il repose en paix</p>
            );
            return true;
        }else if (stat.humeur <= 0){
            //On retourne le message qui correspond à l'attribut
            setOverMessage(
                <p>La colère a emporté <span>Cutie Panda</span>, il est au paradis des bambous</p>
            );
            return true;
        }else if (stat.argent <= 0){
            //On retourne le message qui correspond à l'attribut
            setOverMessage(
                <p><span>Cutie Panda</span> a été rattrappé par ses créanciers</p>
            );
            return true;
        }else{
            return false;
        }

    }
    
    function isOrange(libStat){
        // Rôle : Défini si une statistique du personnage est orange
        // Paramètres : libStat : libelle de la statistique (string)
        // Retour : vrai si orange / faux sinon

        if(!stat) return;
        //Si la statistique est inférieure à 30
        if (stat[libStat] < 40){
            //On retourne l'image du panda neutre
            return true;
        }else{
            return false;
        }
    }

        
    function isRouge(libStat){
        // Rôle : Défini si une statistique du personnage est orange
        // Paramètres : libStat : libelle de la statistique (string)
        // Retour : vrai si rouge / faux sinon

        if(!stat) return;
        //Si la statistique est inférieure à 10
        if (stat[libStat] < 20){
            //On retourne l'image qui convient du panda
            if (libStat==="energie"){
                return true;
            }else if (libStat==="humeur"){
                return true;
            }else if (libStat==="argent"){
                return true;
            }            
        }else{
            return false;
        }
    }

    function resetPerso(){
        // Rôle : Remise à zéro du storage
        // Paramètres : aucun
        // Retour : aucun

        // Remise à zéro du LocalStorage
        localStorage.clear();
        // Rechargement de stat avec les données initiales
        setStat(initStat);
    }


    return(
        <PersoContext.Provider value={{stat, pandaState, overMessage, setOverMessage, setPandaState, updateStat, isMort, isOrange, isRouge, resetPerso, statFeatures}}>
            {children}
        </PersoContext.Provider>
    )

}





export function usePerso(){
    return useContext(PersoContext);
}