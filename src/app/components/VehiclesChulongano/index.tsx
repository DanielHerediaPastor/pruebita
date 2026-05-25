import { VehiclesT } from "@/app/types/StarWars";
import "./styles.css";

const VehiclesChulongano = ({ vehicle }: { vehicle: VehiclesT }) => {

    return (
        <div className="ContainerVehicleChulongano">
            <div className="InfoVehicleContainer">
                <h1>{vehicle.name}</h1>
                <p><strong>Model:</strong> {vehicle.model}</p>
                <p><strong>Manufacturer:</strong> {vehicle.manufacturer}</p>
                <p><strong>Class:</strong> {vehicle.vehicle_class}</p>
            </div>
        </div>
    );
};

export default VehiclesChulongano;