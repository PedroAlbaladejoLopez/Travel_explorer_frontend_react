import './DestinationList.css';
import DestinationCard from './DestinationCard';
import { useState } from 'react';
import Destination from '../../models/Destination';

function DestinationList({ destinations }) {

    const [destinationsState, setDestinations] = useState(destinations);

    const [search, setSearch] = useState('');

    const filteredDestinations = destinationsState.filter((dest) =>
        dest.name.toLowerCase().includes(search.toLowerCase())
    );

    const destination = new Destination(
        Date.now(),
        "Nuevo Destino",
        "./nuevo_destino.jpg",
        "País",
        "Ciudad",
        "Descripción del nuevo destino.",
        true
    );

    const addDestination = () => {
        setDestinations([...destinationsState, destination]);
    };

    const removeDestination = (id) => {
        setDestinations(destinationsState.filter((dest) => dest.id !== id));
    };

    const editDestination = (updatedDestination) => {
        setDestinations(destinationsState.map((dest) =>
            dest.id === updatedDestination.id ? updatedDestination : dest
        ));
    };

    return (
        <div>
            <div className="search-create-container">
                <input
                    type="text"
                    placeholder="Buscar destino..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button onClick={addDestination}>Agregar destino</button>
            </div>
            <div className="destination-list">
                {filteredDestinations.map((dest) => (
                    <DestinationCard key={dest.id} destination={dest} onRemove={() => removeDestination(dest.id)} onEdit={editDestination} />
                ))}
            </div>
        </div>
    );
}

export default DestinationList;