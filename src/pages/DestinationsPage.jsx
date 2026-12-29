import DestinationList from '../components/Destinations/DestinationList';
import Destination from '../models/Destination';

const destination = new Destination(
    1,
    "Roma",
    "./roma_italia.jpg",
    "Italia - Europa",
    "Ciudad histórica conocida por sus monumentos y su cultura."
)
const destination2 = new Destination(
    2,
    "Kioto",
    "./kioto.jpg",
    "Japón - Asia",
    "Ciudad histórica conocida por sus templos y jardines tradicionales."
)
const destinations = [destination, destination2]

function DestinationsPage() {
    return (
        <div>
            <h2 className="page-title">Pagina de destinos</h2>
            <DestinationList destinations={destinations} />
        </div>
    );
}

export default DestinationsPage;