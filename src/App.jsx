import {useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import axios from "axios"
import CardActor from './assets/components/CardActor';


function App() {
 
const [actors, setActors] = useState ([]);


useEffect(() =>{
  axios.get("https://lanciweb.github.io/demo/api/actors/")
  .then(res => {
    setActors(res.data)
  })
})

  return (
    <>
     <div>
      <h1>Ecco qui i tuoi attori</h1>
     </div>
    </>
  )
}

export default App
