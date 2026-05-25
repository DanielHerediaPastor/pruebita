"use client";
import "./styles.css";
import { useEffect, useState } from "react";
import { ResultPlanetsT } from "../types/StarWars";
import api from "@/api/api";
import PlanetsChulongano from "../components/PlanetsChulongano";
import Paginador from "../components/Paginador/page";

const PlanetsPage = () => {
    const [resultPlanets, setResultPlanets] = useState<ResultPlanetsT | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const fetchPlanets = () => {
        try{
            api.get(`/planets/?page=${page}`).then((e)=>{
                const {data}: {data: ResultPlanetsT} = e;
                setResultPlanets(data);

            }).finally(()=>{
                setLoading(false);
            })

        }catch(e){
            alert(String(e));
        }
    }

    useEffect(()=>{
        fetchPlanets();
    },[page]);

    if(loading){
        return(<h1>Loading...</h1>)
    }

    return (
        <div className="ContainerPlanets">
            {resultPlanets && resultPlanets.results.map((e)=>(<PlanetsChulongano key={e.url} planet={e}/>))}
            <Paginador
                next={!!resultPlanets?.next}
                previous={!!resultPlanets?.previous}
                page={page}
                setPage={(e)=>{
                    setPage(e);
                }}
            />

        </div>
    )
};

export default PlanetsPage;