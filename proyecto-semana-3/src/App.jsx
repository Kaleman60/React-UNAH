import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Users from './pages/Users';

// Componente Navbar interno para ver al usuario logueado [cite: 9]
const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <nav style={{ padding: '1rem', background: '#6c2841ff', display: 'flex', justifyContent: 'space-between' }}>
      <div>
        <Link to="/dashboard">Dashboard</Link> | <Link to="/users">Usuarios</Link> | <Link to="/profile">Perfil</Link>
      </div>
      {user && (
        <div>
          <span>Bienvenido, <strong>{user.name}</strong></span>
          <button onClick={logout} style={{ marginLeft: '10px' }}>Salir</button>
        </div>
      )}
    </nav>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoute><h2>Panel de Control</h2></ProtectedRoute>} />
          <Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><h2>Tu Perfil</h2></ProtectedRoute>} />
          <Route path="*" element={<Login />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;