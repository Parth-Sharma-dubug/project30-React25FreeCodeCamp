// import React from 'react'
import Nav from "./Nav"
import "./home.scss"

function Home() {
  return (
    <div id="homeContainer">
      <Nav/>
      <div id="box1home">A</div>
      <div id="box2home">
        <div id="box2box1home">A</div>
        <div id="box2box1home">A</div>
      </div>
    </div>
  )
}

export default Home
