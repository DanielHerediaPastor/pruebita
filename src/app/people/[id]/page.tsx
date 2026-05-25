"use client";
import { useEffect, useState } from "react";
import "./styles.css";
import { useParams, useRouter } from "next/navigation";
import api from "@/api/api";
import { PeopleT } from "@/app/types/StarWars";

const PeopleDetailPage = () => {
    const params = useParams();
    const router = useRouter();

    const id = params.id;
    const [personaje, setPersonaje] = useState<PeopleT | null>(null);

    useEffect(() => {
        api.get(`/people/${id}`).then((e) => {
            setPersonaje(e.data);
        });
    }, []);

    if (!personaje) {
        return <h1>Loading...</h1>;
    }

    return (
        <div className="ContainerPeopleDetail">
            <div className="InfoPeopleDetail">
                <h1>{personaje.name}</h1>
                <p><strong>Gender:</strong> {personaje.gender}</p>
                <p><strong>Birth year:</strong> {personaje.birth_year}</p>
                <p><strong>Height:</strong> {personaje.height}</p>
                <p><strong>Mass:</strong> {personaje.mass}</p>
                <p><strong>Hair color:</strong> {personaje.hair_color}</p>
                <p><strong>Eye color:</strong> {personaje.eye_color}</p>
                <p><strong>Films:</strong> {personaje.films.length}</p>
                <p><strong>Vehicles:</strong> {personaje.vehicles.length}</p>
                <p><strong>Starships:</strong> {personaje.starships.length}</p>
                
                <button className="BackButton" onClick={() => router.back()}>
                    Volver
                </button>

            </div>

        </div>
    );
};

export default PeopleDetailPage;