import React, { useState } from 'react'
import Home from '../Home/Home'
import style from './Login.module.css'
import Button from '../Reusable Component/Button/Button'

import styled from "styled-components";

const Hari=styled.button`
background-color:blue;
color:white;
`;

function Login() {
  console.log("Login function starts....")
  const [value,setValue]=useState()

  function addArray(e){
    setValue(e.target.value)
  }

  return (
    <div>
      <h1>Welcome to Login page</h1>
      <input type="text" onChange={addArray}/>
      <h1>{value}</h1>
      {/* <button className={style.btn}>Login</button> */}
      <Button text="Login" bgcolor="red" color="white"/>

      <Hari>Click here</Hari>
    </div>
  )
}

export default Login
