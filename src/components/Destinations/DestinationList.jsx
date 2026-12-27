import './DestinationList.css';
import DestinationCard from './DestinationCard';
import { useState } from 'react';

function DestinationList({ destinations }) {
    const [search, setSearch] = useState('');

    const filteredDestinations = destinations.filter((dest) =>
        dest.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <input
                type="text"
                placeholder="Buscar destino..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <div className="destination-list">
                {filteredDestinations.map((dest) => (
                    <DestinationCard key={dest.id} destination={dest} />
                ))}
            </div>

        </div>
    );
}

export default DestinationList;