import React, { useState, useEffect } from 'react';
import UserList from './components/UserList';

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nuevoUsuario, setNuevoUsuario] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsuarios(data))
      .catch((err) => console.error(err));
  }, []);

  const agregarUsuario = (e) => {
    e.preventDefault();
    if (nuevoUsuario.trim() === "") return;
    const usuario = {
      id: Date.now(),
      name: nuevoUsuario
    };

    setUsuarios([...usuarios, usuario]);
    setNuevoUsuario("");
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Lista de Usuarios</h1>

      <form onSubmit={agregarUsuario}>
        <input
          type="text"
          value={nuevoUsuario}
          onChange={(e) => setNuevoUsuario(e.target.value)}
          placeholder="Ingrese un nuevo usuario"
        />
        <button type="submit">Agregar Usuario</button>
      </form>

      <UserList usuarios={usuarios} />
    </div>
  );
}

export default App;