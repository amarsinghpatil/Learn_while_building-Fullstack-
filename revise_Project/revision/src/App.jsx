import React from 'react'

function App() {

  const [isShown, setIsShown] = useState(true)

  return (
    <div>
      <button onClick={()=> setIsShown(!isShown)}>
        {isShown ? "Hide" : "Show"} Message
      </button>

    </div>
  )
}

export default App