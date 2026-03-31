import React from 'react'

function MenuItem(props) {
  return (
    <div>
        <h3> {props.item} </h3>
        <p>Price: {props.price}</p>
        <button>Add</button>
        
    </div>
  )
}

export default MenuItem