import Header from '../layouts/header/Header';
import Footer from '../layouts/footer/Footer';
import Destination from '../models/Destination';
import Activity from '../models/Activity';
import DestinationList from '../components/Destinations/DestinationList';
import './MainLayout.css';
import Sidebar from './sidebar/Sidebar';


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

const activity = new Activity(
    "Visita al Coliseo",
    "./visita_coliseo.jpg",
    "Famoso anfiteatro romano ubicado en el centro de Roma.",
    120,
    15
)
//activity.borrar()

function MainLayout() {

    return (
        <div className="layout">

            <Header></Header>
            <div className="center-container">
                {/* <Sidebar className="sidebar"></Sidebar> */}
                <main className="main-content">
                    <DestinationList destinations={destinations} />
                </main>
            </div>
            <Footer></Footer>

        </div>
    );
}

export default MainLayout;