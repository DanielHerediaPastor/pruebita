"use client";
import "./styles.css";
import { useEffect, useState } from "react";
import api from "@/api/api";
import { PeopleT } from "../types/StarWars";
import PeopleChulangano from "../components/PeopleChulongano";

const RandomPage = () => {
    const [character, setCharacter] = useState<PeopleT | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchRandomCharacter = () => {
        try{
            setLoading(true);
            const randomId = Math.floor(Math.random() * 83) + 1;
            api.get(`/people/${randomId}`).then((e)=>{
                const {data}: {data: PeopleT} = e;
                setCharacter(data);

            }).finally(()=>{
                setLoading(false);
            })

        }catch(e){
            alert(String(e));
        }
    }

    useEffect(()=>{
        fetchRandomCharacter();
    },[]);

    if(loading){
        return(<h1>Loading...</h1>)
    }

    return(
        <div className="ContainerRandomPage">
            <h1>Random Character</h1>
            {character && <PeopleChulangano people={character}/>}
           

        </div>
    )
};

export default RandomPage;