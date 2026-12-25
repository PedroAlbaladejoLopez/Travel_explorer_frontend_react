import './App.css'
import DestinationCard from './components/DestinationCard'
import ActivityCard from './components/ActivityCard'
import Panel from './components/Panel'
import Destination from './models/Destination'
import Activity from './models/Activity'

const destination = new Destination(
  "Roma",
  "./roma_italia.jpg",
  "Italia - Europa",
  "Ciudad histórica conocida por sus monumentos y su cultura."
)
const destination2 = new Destination(
  "Kioto",
  "./kioto.jpg",
  "Japón - Asia",
  "Ciudad histórica conocida por sus templos y jardines tradicionales."
)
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
      <Panel>
        <DestinationCard
          destination={destination}
        />
        <DestinationCard
          destination={destination2}
        />

        <ActivityCard
        activity={activity}
      />
      </Panel>
    </>
  )
}

export default App
