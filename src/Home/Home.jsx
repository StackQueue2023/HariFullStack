import React, { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import './Home.css';
import Prop from '../Prop/Prop';

function Home() {
  let array=[10,20,3,4,5];
  let obj={name:"Stack", age:20}
  console.log({...obj,name:"hari"})
  let [a,b,c]=array; 
console.log(a)
console.log(b)


  const [Array,setArray]=useState([]);

  // function updateName(){
  //   setName(prev=>({...prev,mobile:7904925}))
  // }

  function addArray(){
    setArray(prev=>([...prev,"python"]))
  }

  return (
    <div>
      <h1>Welcome to Home in React.....</h1>
      <Prop obj={obj}/>
      <div className='links'>
      <NavLink to="/login" className={({isActive})=>isActive ? "navlink active" : "navlink"}>Login</NavLink>
      <NavLink to="/about" className={({isActive})=>isActive ? "navlink active" : "navlink"}>About</NavLink>
      <NavLink to="/contact" className={({isActive})=>isActive ? "navlink active" : "navlink"}>Contact</NavLink>
      <NavLink to="/product">Product</NavLink>
      </div>

      {/* <h1>Name: {name.mobile}</h1>
      <button onClick={updateName}>Update Age</button> */}
      <button onClick={addArray}>Add Item</button>
      {Array.map((data)=>(
        <h1>{data}</h1>
      ))}

      <Outlet /> 

    </div>
  )
}

export default Home
