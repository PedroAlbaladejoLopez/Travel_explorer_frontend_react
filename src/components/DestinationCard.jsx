import './DestinationCard.css'

function DestinationCard() {
    return (
        <div className="destination-card">
            <div className="destination-image-container">
                <img className="destination-image" src="./roma_italia.jpg" alt="Rome" />
            </div>
            <div className="destination-content">
                <div className="destination-text">
                    <h2 className="destination-title">Roma</h2>
                    <p className="destination-location">Italia - Europa</p>
                    <p className="destination-description">Ciudad histórica conocida por sus monumentos y su cultura.</p>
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