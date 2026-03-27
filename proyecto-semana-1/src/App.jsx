import Saludo from './components/Saludo';
import Usuario from './components/Usuario'; // Importamos el nuevo componente
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Guía de Tareas - Semana 1</h1>
      <Saludo />
      
      <hr />
      <h2>Lista de Usuarios (Props)</h2>
      
      {/* Instanciamos el componente con diferentes datos */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Usuario nombre="Ana" rol="Administradora" colorFondo="skyblue" />
        <Usuario nombre="Juan" rol="Editor" colorFondo="lightgreen" />
        <Usuario nombre="Marta" rol="Visitante" colorFondo="#ffccbc" />
      </div>

    </div>
  );
}

export default App;