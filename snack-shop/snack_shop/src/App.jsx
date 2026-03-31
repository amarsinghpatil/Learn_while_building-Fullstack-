import React from "react"
import Header from "./components/Header"
import MenuItem from "./components/MenuItem"

function App() {
  
  return (
    <>

     <div>

      <Header />
      <MenuItem  item="Tea" price={10}/>
      <MenuItem  item="Coffee" price={15}/>
      <MenuItem  item="Samosa" price={20}/>

     </div>

    </>
  )
}

export default App
