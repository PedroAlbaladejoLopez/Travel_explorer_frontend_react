import './App.css'
import DestinationCard from './components/Destinations/DestinationCard'
import DestinationList from './components/Destinations/DestinationList'
import Destination from './models/Destination'
import Activity from './models/Activity'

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


function App() {
  return (
    <>
      <DestinationList destinations={destinations}>
        {destinations.map((dest) => (
          <DestinationCard
            key={dest.id}
            destination={dest}
          />
        ))}
      </DestinationList>
    </>
  )
}

export default App
