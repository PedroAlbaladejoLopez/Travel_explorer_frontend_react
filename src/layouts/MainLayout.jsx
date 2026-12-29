import Header from '../layouts/header/Header';
import Footer from '../layouts/footer/Footer';
import Activity from '../models/Activity';
import './MainLayout.css';
import Sidebar from './sidebar/Sidebar';
import { Outlet } from 'react-router-dom';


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
                    <Outlet />
                </main>
            </div>
            <Footer></Footer>

        </div>
    );
}

export default MainLayout;