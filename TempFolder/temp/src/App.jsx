// import { useState } from 'react'
// import './App.css'
import Nav from "./components/Nav"
import Home from "./components/Home"
import { Outlet } from "react-router-dom"
function App() {
  // const [count, setCount] = useState(0)

  return (<div>
   <Home/>
   <Outlet/>
   </div>
  )
}

export default App
