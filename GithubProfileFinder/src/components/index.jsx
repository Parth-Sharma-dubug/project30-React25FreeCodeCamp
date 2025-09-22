/* eslint-disable no-unused-vars */
// import React from 'react'
import './styles.css'

import { useEffect, useState } from "react"
import User from "./User";

function GithubProfileFinder() {

    const [userName,setUserName]=useState('Parth-Sharma-dubug')
    const [userData,setUserData]=useState(null);
    const [loading,setLoading]=useState(true)
    
    async function fetchGithubUserData(){
        setLoading(true)
        const res=await fetch(`https://api.github.com/users/${userName}`)
        const data=await res.json();
        console.log(data)
        if(data){
            setUserData(data)
            setLoading(false)
            setUserName('')
        }
    }

    function handleSubmit(){
        fetchGithubUserData()
    }


    useEffect(()=>{
        fetchGithubUserData()
    },[])

if(loading){
    return <h1>Loading data | Please wait</h1>
}

  return (
    <div className="github-profile-container">
      <div className="input-wrapper">
        <input onChange={(event)=>setUserName(event.target.value)} type="text" name="search-by-username" placeholder="Search GitHub Username....." value={userName}/>
        <button onClick={handleSubmit}>
            Search
        </button>
      </div>
      {
        userData!==null?<User user={userData}/>:null
      }
    </div>
  )
}

export default GithubProfileFinder
