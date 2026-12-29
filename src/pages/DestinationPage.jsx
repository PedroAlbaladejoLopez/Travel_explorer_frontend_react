import './DestinationPage.css'
import { useParams } from 'react-router-dom'

function DestinationPage() {
  return (
    <div className="destination-page">
      <h1>Página de destino con id {useParams().id}</h1>
    </div>
  )
}

export default DestinationPage