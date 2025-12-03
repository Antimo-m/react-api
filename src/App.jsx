import {useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import axios from "axios"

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
     
    </>
  )
}

export default App
