"use client";
import "./styles.css";
import { useEffect, useState } from "react";
import { ResultSpeciesT } from "../types/StarWars";
import api from "@/api/api";
import SpeciesChulongano from "../components/SpeciesChulongano";
import Paginador from "../components/Paginador/page";

const SpeciesPage = () => {
    const [resultSpecies, setResultSpecies] = useState<ResultSpeciesT | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const fetchSpecies = () => {
        try{
            api.get(`/species/?page=${page}`).then((e)=>{
                const {data}: {data: ResultSpeciesT} = e;
                setResultSpecies(data);

            }).finally(()=>{
                setLoading(false);
            })

        }catch(e){
            alert(String(e));
        }
    }

    useEffect(()=>{
        fetchSpecies();
    },[page]);

    if(loading){
        return(<h1>Loading...</h1>)
    }

    return (
        <div className="ContainerSpecies">
            {resultSpecies && resultSpecies.results.map((e)=>(<SpeciesChulongano key={e.url} species={e}/>))}
            <Paginador
                next={!!resultSpecies?.next}
                previous={!!resultSpecies?.previous}
                page={page}
                setPage={(e)=>{
                    setPage(e);
                }}
            />

        </div>
    )
};

export default SpeciesPage;