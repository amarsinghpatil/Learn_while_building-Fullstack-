import React, { useEffect, useState } from 'react';
import api from './api/client'; // Importing your instance

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Calling the API using your instance
    api.get('/users')
      .then(res => setUsers(res.data))
      .catch(err => console.error("Error fetching:", err));
  }, []);

  return (
    <div>
      <h1>Axios Practice</h1>
      <ul>

        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
        
      </ul>
    </div>
  );
}

export default App;