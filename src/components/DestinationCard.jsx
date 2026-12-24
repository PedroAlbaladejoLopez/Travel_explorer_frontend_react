import { useState } from 'react'
import './DestinationCard.css'

function DestinationCard({destination}) {

    const [isFavorito, setIsFavorito] = useState(false);

    const toggleFavorito = () => {
        setIsFavorito(prev => !prev);
    }

    return (
        <div className="destination-card">
            <div className="destination-image-container">
                <button className="favorito-button" onClick={toggleFavorito}>
                    {isFavorito ? "♥" : "♡"}
                </button>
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