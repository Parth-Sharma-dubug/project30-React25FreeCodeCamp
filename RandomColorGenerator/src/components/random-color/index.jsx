
import React from "react";
import { useEffect, useState } from 'react'

function RandomColor() {
const [typeOfColor,setTypeOfColor]=useState('hex');
const [color,setColor]=useState('#000000');

const RandomNumberGenerator=(length)=>{
    return Math.floor(Math.random()*length);
}

const handleCreateRandomHexColor=()=>{
    const hex=[0,1,2,3,4,5,6,7,8,9,"A","B","C","D","E","F"];
    let hexColor="#";
    for(let i=0;i<6;i++){
        hexColor+=hex[RandomNumberGenerator(hex.length)];
    }
    setColor(hexColor);
}

const handleCreateRandomRgbColor=()=>{
    const r=RandomNumberGenerator(256);
    const g=RandomNumberGenerator(256);
    const b=RandomNumberGenerator(256);
    let rgbColor=`rgb(${r},${g},${b})`;
    setColor(rgbColor);
}

useEffect(()=>{
    if(typeOfColor==='rgb')handleCreateRandomRgbColor()
    else handleCreateRandomHexColor()
},[typeOfColor])


  return (
    <div style={{
        width:'100vw',
        height:'100vh',
        background:color
    }}>
      <button onClick={()=>setTypeOfColor('hex')}>Create Hex Color</button>
      <button onClick={()=>setTypeOfColor('rgb')}>Create RGB Color</button>
      <button onClick={
        typeOfColor==="hex"
        ?handleCreateRandomHexColor
        :handleCreateRandomRgbColor
      }>Generate Random Color</button>
      <div style={{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        color:'white',
        fontSize:'60px',
        marginTop:'50px',
        flexDirection:'column',
        gap:'20px'
      }}>

        <h1>{color}</h1>
      </div>
    </div>
  )
}

export default RandomColor
