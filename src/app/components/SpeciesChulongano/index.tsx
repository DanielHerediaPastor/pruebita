import { SpeciesT } from "@/app/types/StarWars";
import "./styles.css";

const SpeciesChulongano = ({ species }: { species: SpeciesT }) => {

    return (
        <div className="ContainerSpeciesChulongano">
            <div className="InfoSpeciesContainer">
                <h1>{species.name}</h1>
                <p><strong>Classification:</strong> {species.classification}</p>
                <p><strong>Language:</strong> {species.language}</p>
                <p><strong>Average lifespan:</strong> {species.average_lifespan}</p>
            </div>
        </div>
    );
};

export default SpeciesChulongano;