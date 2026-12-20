import React from 'react'

function Button(props) {
  return (
    <div>
      <button style={{
        backgroundColor:props.bgcolor,
        color:props.color
      }}>
        {props.text}
      </button>
    </div>
  )
}

export default Button
