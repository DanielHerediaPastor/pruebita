"use client";
import { useRouter } from "next/navigation";
import { PeopleT } from "@/app/types/StarWars";
import "./styles.css";

const PeopleChulangano = ({ people }: { people: PeopleT }) => {

    const router = useRouter();

    return (
        <div className="ContainerPeopleChulangano" onClick={() => router.push(`/people/${people.url.split("/")[5]}`)}>
            <div className="InfoPeopleContainer">
                <h1>{people.name}</h1>
                <p><strong>Gender:</strong> {people.gender}</p>
                <p><strong>Birth year:</strong> {people.birth_year}</p>
                <p><strong>Height:</strong> {people.height}</p>
            </div>
        </div>
    )
};

export default PeopleChulangano;