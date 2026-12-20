import React, { useEffect, useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'

function Product() {
   const location= useLocation();
   const url=new URLSearchParams(location.search)
  const [state,setValue]=useState();

  function data(e){
    setValue(e.target.value);
    console.log(state);
  }

    async function setdata(e){
      e.preventDefault();
      console.log(e)
      await fetch("http://localhost:5478/insertdata",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name:state})
      })
    }

  async function getdata(e){
   const r= await fetch("http://localhost:5478/data").then(o=>o.json());
   console.log(r);
  }
 



  // fetch("http://localhost:5478/insertdata",{
  //   method:"POST",
  //   headers:{"Content-Type":"application/json"},
  //   body:JSON.stringify()
  // })

  return (
    <div>
      <h1>Welcome to Product Page</h1>
      <h1>{location.pathname}</h1>
        <h1>{location.search}</h1>
        <h1>{url.get("name")}</h1>
        <h1>{url.get("mark")}</h1>
        <form onSubmit={setdata}>
          <input type="text" placeholder='username' onChange={data}/>
          <button>Submit</button>
        </form>
        <button onClick={getdata}>getdata</button>
    </div>

  )
}

export default Product
