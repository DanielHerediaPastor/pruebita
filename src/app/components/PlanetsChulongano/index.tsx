import { PlanetsT } from "@/app/types/StarWars";
import "./styles.css";

const PlanetsChulongano = ({ planet }: { planet: PlanetsT }) => {

    return (
        <div className="ContainerPlanetChulongano">
            <div className="InfoPlanetContainer">
                <h1>{planet.name}</h1>
                <p><strong>Climate:</strong> {planet.climate}</p>
                <p><strong>Terrain:</strong> {planet.terrain}</p>
                <p><strong>Population:</strong> {planet.population}</p>
            </div>
        </div>
    )
};

export default PlanetsChulongano;