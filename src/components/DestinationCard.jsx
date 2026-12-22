import './DestinationCard.css'

function DestinationCard({image, title, location, description}) {
    return (
        <div className="destination-card">
            <div className="destination-image-container">
                <img className="destination-image" src={image} alt={title} />
            </div>
            <div className="destination-content">
                <div className="destination-text">
                    <h2 className="destination-title">{title}</h2>
                    <p className="destination-location">{location}</p>
                    <p className="destination-description">{description}</p>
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