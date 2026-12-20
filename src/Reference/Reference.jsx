import React, { useRef } from 'react'

function Reference() {
    console.log("Ref works..")
   const a=useRef();

   function display(){
    console.log(a.current.value)
   }
  return (
    <div>
      <form action="">
        <input type="text" ref={a} onChange={display}/>
        <h1>{a.current.value}</h1>
      </form>
    </div>
  )
}

export default Reference
