import Saludo from './components/Saludo';
import './App.css';

function App(){
    return (
        <div className='App'>
            <h1>Guia de tareas - semana 1 </h1>
            <hr />
            {/* Renderizamos nuestro componente modularizado */}
            <Saludo />
        </div>
    );
}

export default App;