import { useEffect, useState } from 'react'

function App() {

  const [data, getData] = useState([]);
  const URL = "https://jsonplaceholder.typicode.com/users";

 

  const fetchdata = () => {
    fetch(URL)
      .then((response) => response.json()) // convert the response to JSON
      .then((data) => {  
        console.log(data); // display the data in the console
        getData(data);  //  this will update the state with the fetched data
      } )

  };

   useEffect(() => {
    fetchdata();
  }, []);

  return (
    <>
      <h1> How Display API data in Table in React JS</h1>

      <tbody>
        <tr>

          <th>User ID</th>
          <th>Name</th>
          <th>Username</th>
          <th>Email</th>
          <th>Address</th>

        </tr>

        {data.map((item) => (

          <tr key={item.id}> // key is used to uniquely identify each element in the list, which helps React optimize rendering and improve performance. In this case, we are using item.id as the key since it is a unique identifier for each user in the data array.

            <td>{item.id}</td>
            <td>{item.name}</td>
            <td>{item.username}</td>
            <td>{item.email}</td>
            <td>{item.address.city}</td>
            
          </tr>

        ))}

      </tbody>
    </>
  )
}

export default App
