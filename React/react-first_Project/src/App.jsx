
import './App.css'
import List from './List'

function App() {

  const list = [{
    url: 'https://reactjs.org/',
    author:'Jordan Walke',
    num_comments: 3,
    points: 4,
    objectID: 0,
  },
  {
    title: 'Redux',
    url: 'https://redux.js.org/',
    author: 'Dan Abramov, Andrew Clark',
    num_comments: 2,
    points: 5,
    objectID: 1,
  }
  ]
  
  return (
    <div>
      <h1>My hacker stories</h1>

      <label htmlFor="search">Search:</label>
      <input id="search" type="text" />
      </div>

   
    
      <List list={list} />
    </div>
  )
}

export default App
