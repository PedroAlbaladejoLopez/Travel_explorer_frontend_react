import './App.css'
import DestinationCard from './components/DestinationCard'
import ActivityCard from './components/ActivityCard'

const destination = {
  name: "Roma",
  image: "./roma_italia.jpg",
  title: "Roma",
  location: "Italia - Europa",
  description: "Ciudad histórica conocida por sus monumentos y su cultura."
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
      <DestinationCard 
        name={destination.name} 
        image={destination.image} 
        title={destination.title} 
        location={destination.location}
        description={destination.description} 
      />

      <hr />

      <ActivityCard 
        name={activity.name}
        image={activity.image}
        description={activity.description}
        duration={activity.duration}
        price={activity.price}
      />
    </>
  )
}

export default App
