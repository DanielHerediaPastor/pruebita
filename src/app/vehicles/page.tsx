"use client";
import "./styles.css";
import { useEffect, useState } from "react";
import { ResultVehiclesT } from "../types/StarWars";
import api from "@/api/api";
import VehiclesChulongano from "../components/VehiclesChulongano";
import Paginador from "../components/Paginador/page";

const VehiclesPage = () => {
    const [resultVehicles, setResultVehicles] = useState<ResultVehiclesT | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const fetchVehicles = () => {
        try{
            api.get(`/vehicles/?page=${page}`).then((e)=>{
                const {data}: {data: ResultVehiclesT} = e;
                setResultVehicles(data);

            }).finally(()=>{
                setLoading(false);
            })

        }catch(e){
            alert(String(e));
        }
    }

    useEffect(()=>{
        fetchVehicles();
    },[page]);

    if(loading){
        return(<h1>Loading...</h1>)
    }

    return (
        <div className="ContainerVehicles">
            {resultVehicles && resultVehicles.results.map((e)=>(<VehiclesChulongano key={e.url} vehicle={e}/>))}
            <Paginador
                next={!!resultVehicles?.next}
                previous={!!resultVehicles?.previous}
                page={page}
                setPage={(e)=>{
                    setPage(e);
                }}
            />

        </div>
    )
};

export default VehiclesPage;