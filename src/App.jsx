import './App.css'
import DestinationCard from './components/DestinationCard'
import ActivityCard from './components/ActivityCard'
import Panel from './components/Panel'
import Destination from './models/Destination'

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

const activity = {
  name: "Visita al Coliseo",
  image: "./visita_coliseo.jpg",
  description: "Famoso anfiteatro romano ubicado en el centro de Roma.",
  duration: "90 min",
  price: "18€"
}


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
        name={activity.name}
        image={activity.image}
        description={activity.description}
        duration={activity.duration}
        price={activity.price}
      />
      </Panel>
    </>
  )
}

export default App
