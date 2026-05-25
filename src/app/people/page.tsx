"use client";
import "./styles.css";
import { useEffect, useState } from "react";
import { ResultPeopleT } from "../types/StarWars";
import api from "@/api/api";
import PeopleChulangano from "../components/PeopleChulongano";
import Paginador from "../components/Paginador/page";

const PeoplePage = () => {
    const [resultPeople, setResultPeople] = useState<ResultPeopleT | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const fetchPeople = () => {
        try {
            api.get(`/people/?page=${page}`).then((e) => {
                const { data }: { data: ResultPeopleT } = e;
                setResultPeople(data);

            }).finally(() => {
                setLoading(false);
            });

        } catch (e) {
            alert(String(e));
        }
    };

    useEffect(() => {
        fetchPeople();
    }, [page]);

    if (loading) {
        return (<h1>Loading...</h1>);
    }

    return (
        <div className="ContainerPeople">
            {resultPeople && resultPeople.results.map((e) => (
                <PeopleChulangano key={e.url} people={e}/>
            ))}

            <Paginador
                next={!!resultPeople?.next}
                previous={!!resultPeople?.previous}
                page={page}
                setPage={(e) => {
                    setPage(e);
                }}
            />
        </div>
    );
};

export default PeoplePage;