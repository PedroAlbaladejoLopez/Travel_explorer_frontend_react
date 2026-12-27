import { useState, useEffect } from 'react'
import './DestinationCard.css'

function DestinationCard({destination, onRemove}) {

    const [isFavorito, setIsFavorito] = useState(false);

    const toggleFavorito = () => {
        setIsFavorito(prev => !prev);
    }

    useEffect(() => {
        console.log(`DestinationCard updated for: ${destination.name}`);
    }); 

    useEffect(() => {
        console.log(`DestinationCard mounted for: ${destination.name}`);
    }, []);
    
    useEffect(() => {
        console.log(`Favorito status changed: ${isFavorito} for: ${destination.name}`);
    }, [isFavorito]);

    useEffect(() => {
          document.title = isFavorito ? `${destination.name} - Favorito` : `Travel Explorer`;
        return () => {
            document.title = 'Travel Explorer';
        }
    }, [isFavorito]);

    return (
        <div className="destination-card">
            <div className="destination-image-container">
                <button className="favorito-button" onClick={toggleFavorito}>
                    {isFavorito ? "♥" : "♡"}
                </button>
                <button onClick={onRemove}>Eliminar</button>
                <img className="destination-image" src={destination.image} alt={destination.name} />
            </div>
            <div className="destination-content">
                <div className="destination-text">
                    <h2 className="destination-name">{destination.name}</h2>
                    <p className="destination-location">{destination.location}</p>
                    <p className="destination-description">{destination.description}</p>
                </div>
                <hr />
                <div className="destination-options">
                    <a className="destination-activities-link" href="#">Ver actividades</a>
                </div>
            </div>
        </div>
    )
}

export default DestinationCard