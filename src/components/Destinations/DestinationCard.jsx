import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './DestinationCard.css'

function DestinationCard({ destination, onRemove, onEdit }) {
    const navigate = useNavigate();

    const [isFavorito, setIsFavorito] = useState(false);

    const toggleFavorito = () => {
        setIsFavorito(prev => !prev);
    }

    const [isEditing, setIsEditing] = useState(false);

    const [editedDestination, setEditedDestination] = useState(destination);

    const handleEdit = () => {
        setIsEditing(prev => !prev);
    };

    const handleSaveEdit = (updatedDestination) => {
        setEditedDestination(updatedDestination);
        onEdit(updatedDestination);
    };
    const navigateDestinationDetail = () => {
        navigate(`/destinations/${destination.id}`);
    };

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

            {/* Botones de edición y eliminación */}
            {isEditing ? (

                null
            ) : (
                <div className="destination-edit-buttons">
                    <button className="delete-button" onClick={onRemove}>Eliminar</button>
                    <button className="edit-button" onClick={handleEdit}>Editar</button>
                </div>
            )}
            {/* Contenedor de imagen y favorito */}
            <div className="destination-image-container">
                <button className="favorito-button" onClick={toggleFavorito}>
                    {isFavorito ? "♥" : "♡"}
                </button>
                <img className="destination-image" src={destination.image} alt={destination.name} />
            </div>
            {/* Contenedor de información de destino */}
            <div className="destination-content">
                <div className="destination-text">
                    <h2 className="destination-name">{destination.name}</h2>
                    <p className="destination-location">{destination.country} - {destination.city}</p>
                    <p className="destination-description">{destination.description}</p>
                </div>

                {/* Separador */}
                <hr />
                {/* Opciones de actividades en el destino (por implementar) */}
                <div className="destination-options">
                    <button className="destination-detail-button" onClick={navigateDestinationDetail}>Ver detalle</button>
                </div>

                {/* Formulario de edición del destino */}
            </div>
            {isEditing && (
                <div className="destination-edit-form">
                    <label htmlFor="name">Nombre: </label>
                    <input
                        type="text"
                        value={editedDestination.name}
                        onChange={(e) => setEditedDestination({ ...editedDestination, name: e.target.value })}
                    />
                    <label htmlFor="country">País: </label>
                    {/* <input
                        type="text"
                        value={editedDestination.country}
                        onChange={(e) => setEditedDestination({ ...editedDestination, country: e.target.value })}
                    /> */}
                    <select value={editedDestination.country} onChange={(e) => setEditedDestination({ ...editedDestination, country: e.target.value })}>
                        <option value="Italia">Italia</option>
                        <option value="Japón">Japón</option>
                        {/* Agregar más opciones de países según sea necesario */}
                    </select>
                    <label htmlFor="city">Ciudad: </label>
                    {/* <input
                        type="text"
                        value={editedDestination.city}
                        onChange={(e) => setEditedDestination({ ...editedDestination, city: e.target.value })}
                    /> */}
                    <select value={editedDestination.city} onChange={(e) => setEditedDestination({ ...editedDestination, city: e.target.value })}>
                        <option value="Roma">Roma</option>
                        <option value="Kioto">Kioto</option>
                        {/* Agregar más opciones de ciudades según sea necesario */}
                    </select>
                    <label htmlFor="description">Descripción: </label>
                    <textarea
                        id="description"
                        value={editedDestination.description}
                        onChange={(e) => setEditedDestination({ ...editedDestination, description: e.target.value })}
                    />
                    <div className="destination-ue-checkbox">
                    <label htmlFor="ue">UE: </label>
                    <input className="ue-checkbox" id="ue" type="checkbox" checked={editedDestination.ue} onChange={(e) => setEditedDestination({ ...editedDestination, ue: e.target.checked })} />
                    </div>
                    {/* Removed duplicate description textarea */}
                    <div className="destination-edit-buttons">
                        <button className="save-button" onClick={() => { handleSaveEdit(editedDestination); handleEdit(); }}>Guardar</button>
                        <button className="cancel-button" onClick={handleEdit}>Cancelar</button>
                    </div>
                </div>
            )}

        </div>
    )
}

export default DestinationCard