import { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import axios from "axios"
import CardActor from './assets/components/CardActor';


function App() {

  const [actors, setActors] = useState([]);


  useEffect(() => {
    axios.get("https://lanciweb.github.io/demo/api/actors/")
      .then(res => {
        setActors(res.data)
      })
  },[])

  return (
    <>
      <div className='container mt-4'>
        <div className='row justify-content-center gap-3'>
          <h1 className='text-center text-primary'>Ecco qui i tuoi attori</h1>


          {actors.map(actor => (
            <CardActor
              key={actor.id}
              actor={actor}
            />
          ))}

        </div>
      </div>
    </>
  )
}

export default App
