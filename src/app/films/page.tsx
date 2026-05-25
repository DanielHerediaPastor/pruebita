"use client";
import "./styles.css";
import { useEffect, useState } from "react";
import { ResultFilmsT } from "../types/StarWars";
import api from "@/api/api";
import FilmChulongano from "../components/FilmChulongano";
import Paginador from "../components/Paginador/page";

const FilmsPage = () => {
    const [resultFilms, setResultFilms] = useState<ResultFilmsT | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const fetchFilms = () => {
        try{
            api.get(`/films/?page=${page}`).then((e)=>{
                const {data}: {data: ResultFilmsT} = e;
                setResultFilms(data);

            }).finally(()=>{
                setLoading(false);
            })

        }catch(e){
            alert(String(e));
        }
    }

    useEffect(()=>{
        fetchFilms();
    },[page]);

    if(loading){
        return(<h1>Loading...</h1>)
    }

    return (
        <div className="ContainerFilms">
            {resultFilms && resultFilms.results.map((e)=>(<FilmChulongano key={e.url} film={e}/>))}
            <Paginador
                next={!!resultFilms?.next}
                previous={!!resultFilms?.previous}
                page={page}
                setPage={(e)=>{
                    setPage(e);
                }}
            />

        </div>
    )
};

export default FilmsPage;