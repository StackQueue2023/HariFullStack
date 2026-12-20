import React, { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom';
import style from './About.module.css'

function About() {

  const nav=useNavigate();

  const [count,setCount]=useState(0)

  function increasecount(){
    setCount(prev=>prev+1);
  }

  // useEffect -- After page render
  console.log("before rendering")

  const handlenav=()=>{
    nav("navigate")
  }

  // Dependency injection -- Every render runs
  useEffect(()=>{
    console.log("UseEffect console works...")
  },[count])

  console.log("After useeffect")

  return (
    <div className={style.div}>
      <h1>Welcome to about us page...</h1>
      <button onClick={increasecount} className={style.b}>Count</button>
      <h1>{count}</h1>
    <button onClick={handlenav} style={{backgroundColor:"pink",color:"yellow"}}>Navigate</button>

    <Outlet/>
    </div>
  )
}

export default About
