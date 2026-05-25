"use client";
import "./styles.css";
import { useEffect, useState } from "react";
import { ResultStarshipsT } from "../types/StarWars";
import api from "@/api/api";
import StarshipsChulongano from "../components/StarshipsChulongano";
import Paginador from "../components/Paginador/page";

const StarshipsPage = () => {
    const [resultStarships, setResultStarships] = useState<ResultStarshipsT | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const fetchStarships = () => {
        try{
            api.get(`/starships/?page=${page}`).then((e)=>{
                const {data}: {data: ResultStarshipsT} = e;
                setResultStarships(data);

            }).finally(()=>{
                setLoading(false);
            })

        }catch(e){
            alert(String(e));
        }
    }

    useEffect(()=>{
        fetchStarships();
    },[page]);

    if(loading){
        return(<h1>Loading...</h1>)
    }

    return (
        <div className="ContainerStarships">
            {resultStarships && resultStarships.results.map((e)=>(<StarshipsChulongano key={e.url} starship={e}/>))}
            <Paginador
                next={!!resultStarships?.next}
                previous={!!resultStarships?.previous}
                page={page}
                setPage={(e)=>{
                    setPage(e);
                }}
            />

        </div>
    )
};

export default StarshipsPage;