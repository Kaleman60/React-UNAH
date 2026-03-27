import { useState } from 'react'; // 1. Importamos el Hook
import Saludo from './components/Saludo';
import Usuario from './components/Usuario';
import './App.css';

function App() {
  // 2. Definimos el estado: [valor, función_para_actualizar]
  const [contador, setContador] = useState(0);

  // 3. Función para manejar el evento clic
  const incrementar = () => {
    setContador(contador + 1);
  };

  return (
    <div className="App">
      <h1>Guía de Tareas - Semana 1</h1>
      <Saludo />
      
      <hr />
      
      {/* SECCIÓN DEL CONTADOR (Tarea 4) */}
      <div style={{ padding: '20px', border: '2px solid #646cff', borderRadius: '10px', margin: '20px' }}>
        <h2>Contador de Clics</h2>
        <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{contador}</p>
        
        <button onClick={incrementar} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Sumar clic
        </button>

        {/* 4. Lógica Condicional */}
        {contador > 10 && (
          <p style={{ color: 'red', fontWeight: 'bold', marginTop: '10px' }}>
            ¡Has superado el límite!
          </p>
        )}
      </div>

      <hr />
      <h2>Lista de Usuarios</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Usuario nombre="Ana" rol="Administradora" colorFondo="skyblue" />
        <Usuario nombre="Juan" rol="Editor" colorFondo="lightgreen" />
        <Usuario nombre="Marta" rol="Visitante" colorFondo="#ffccbc" />
      </div>
    </div>
  );
}

export default App;