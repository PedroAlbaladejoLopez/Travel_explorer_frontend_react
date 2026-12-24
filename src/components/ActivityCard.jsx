import { act } from 'react'
import './ActivityCard.css'

function ActivityCard({activity}) {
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
            </div>
        </div>
    )
}

export default ActivityCard