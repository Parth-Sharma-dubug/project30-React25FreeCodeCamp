
import React from "react";
import RandomColor from './components/random-color'
import ImageSlider from "./components/imgSlider";

function App() {

  return (
    <>
      <RandomColor/>
      <ImageSlider url={'https"//picsum.photos/v2/list'} limit={10} page={1}/>
    </>
  )
}

export default App
