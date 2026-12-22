import './Panel.css'

function Panel({ children }) {
  return (
    <div className="panel">
      <h2>Panel de destinos</h2>
      <div className="panel-destinations">
        {children}
      </div>
    </div>
  )
}


export default Panel