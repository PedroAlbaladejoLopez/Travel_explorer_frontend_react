import { useState } from 'react'
import './ActivityCard.css'


function ActivityCard({ activity }) {
    const [participants, setParticipants] = useState(0);
    if (activity.isBorrado) {
        return null;
    }
    return (
        <div className="activity-card">
            <div className="activity-image-container">
                <img className="activity-image" src={activity.image} alt={activity.name} />
            </div>
            <div className="activity-content">
                <h2 className="activity-name">{activity.name}</h2>
                <p className="activity-description">{activity.description}</p>
                <hr />
                <div className="activity-details">
                    <p className="activity-duration">Duración: {activity.duration > 120 ? "larga duración" : activity.duration + " min"}</p>
                    <p className="activity-price">Precio: {activity.price === 0 ? "Gratis" : activity.price + " €"}</p>
                </div>
                {participants < 1 ?

                    <button className="activity-select-button" onClick={() => setParticipants(prev => prev + 1)}>+ Seleccionar</button> :

                    <div className="activity-participants">
                        <p className="activity-participants-label"><b>Participantes</b></p>
                        <div className="activity-participants-controls">
                            <button className="activity-decrement-button" onClick={() => setParticipants(prev => prev - 1)}>-</button>
                            <p>{participants}</p>
                            <button className="activity-increment-button" onClick={() => setParticipants(prev => prev + 1)}>+</button>
                        </div>
                        <p className="activity-total-cost">Coste total: {participants * activity.price} €</p>
                        <button className="activity-deselect-button" onClick={() => setParticipants(0)}>- Deseleccionar</button>
                    </div>
                }
            </div>
        </div>
    )
}

export default ActivityCard