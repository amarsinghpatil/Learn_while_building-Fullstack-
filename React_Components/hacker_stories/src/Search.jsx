import React from 'react'

function Search() {

    const handleChange = (event) => {
        // synthetic event
        console.log(event);
        
        // value of the input
        console.log(event.target.value);
    };

  return (

    <div>
      <label htmlFor="search">Search: </label>
      <input type="text" id="search" onChange={handleChange} />
    </div>

  )
}

export default Search