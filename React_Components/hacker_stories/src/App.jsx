import Items from "./Items";
import Search from "./Search";

function App() {

  const list = [
  {
    title: 'React',
    url: 'https://reactjs.org/',
    author: 'Jordan Walke',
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
  },

];

  return (
    
    <div>

      <h1>My Group Company</h1>

      <Search />
      
      <hr />
     
      <Items items={list}/>

   </div>

  );
}

export default App;
