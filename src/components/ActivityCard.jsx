import './ActivityCard.css'

function ActivityCard({name, image, description, duration, price}) {
    return (
        <div className="activity-card">
            <div className="activity-image-container">
                <img className="activity-image" src={image} alt={name} />
            </div>
            <div className="activity-content">
                <h2 className="activity-name">{name}</h2>
                <p className="activity-description">{description}</p>
                <hr />
                <div className="activity-details">
                <p className="activity-duration">Duración: {duration}</p>
                <p className="activity-price">Precio: {price}</p>
                </div>
            </div>
        </div>
    )
}

export default ActivityCard