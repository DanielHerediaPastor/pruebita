import { StarshipsT } from "@/app/types/StarWars";
import "./styles.css";

const StarshipsChulongano = ({ starship }: { starship: StarshipsT }) => {

    return (
        <div className="ContainerStarshipChulongano">
            <div className="InfoStarshipContainer">
                <h1>{starship.name}</h1>
                <p><strong>Model:</strong> {starship.model}</p>
                <p><strong>Manufacturer:</strong> {starship.manufacturer}</p>
                <p><strong>Class:</strong> {starship.starship_class}</p>
            </div>
        </div>
    );
};

export default StarshipsChulongano;