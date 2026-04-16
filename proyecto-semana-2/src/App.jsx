import React, { useState, useEffect } from 'react';
import UserList from './components/UserList';

function App() {
  // Corregido: useState en lugar de userState
  const [usuarios, setUsuarios] = useState([]);
  const [nuevoUsuario, setNuevoUsuario] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsuarios(data))
      .catch((err) => console.error("Error al cargar usuarios:", err)); // Buena práctica: manejar errores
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
          placeholder="Nuevo Usuario..."
          value={nuevoUsuario}
          onChange={(e) => setNuevoUsuario(e.target.value)}
          aria-label="Nombre del nuevo usuario" 
        />
        <button type="submit">Agregar</button>
      </form>

      <UserList usuarios={usuarios} />
    </div>
  );
} // llave de cierre agregada

export default App;