import { useEffect, useState } from 'react';
import UserCard from '../components/UserCard';

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Fetch a una API de prueba [cite: 28, 29]
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      <h2>Usuarios del Sistema</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {users.map(u => <UserCard key={u.id} user={u} />)}
      </div>
    </div>
  );
};

export default Users;