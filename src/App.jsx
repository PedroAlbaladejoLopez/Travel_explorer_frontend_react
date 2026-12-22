import './App.css'
import DestinationCard from './components/DestinationCard'
import ActivityCard from './components/ActivityCard'
import Panel from './components/Panel'

const destination = {
  name: "Roma",
  image: "./roma_italia.jpg",
  title: "Roma",
  location: "Italia - Europa",
  description: "Ciudad histórica conocida por sus monumentos y su cultura."
}

const destination2 = {
  name: "Kioto",
  image: "./kioto.jpg",
  title: "Kioto",
  location: "Japón - Asia",
  description: "Ciudad histórica conocida por sus templos y jardines tradicionales."
}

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
          name={destination.name}
          image={destination.image}
          title={destination.title}
          location={destination.location}
          description={destination.description}
        />
        <DestinationCard
          name={destination2.name}
          image={destination2.image}
          title={destination2.title}
          location={destination2.location}
          description={destination2.description}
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
