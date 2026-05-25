import { FilmsT } from "@/app/types/StarWars";
import "./styles.css";

const FilmChulongano = ({ film }: { film: FilmsT }) => {
    return (
        <div className="ContainerFilmChulongano">
            <div className="InfoFilmContainer">
                <h1>{film.title}</h1>
                <p><strong>Episode:</strong> {film.episode_id}</p>
                <p><strong>Director:</strong> {film.director}</p>
                <p><strong>Release:</strong> {film.release_date}</p>
            </div>

        </div>
    )
};

export default FilmChulongano;