const Usuario = ({ nombre, rol, colorFondo }) => {
    
  const estiloTarjeta = {
    backgroundColor: colorFondo,
    padding: '15px',
    margin: '10px auto',
    borderRadius: '8px',
    width: '300px',
    color: '#333',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  };

  return (
    <div style={estiloTarjeta}>
      <h3 style={{ margin: 0 }}>Nombre: {nombre}</h3>
      <p style={{ fontWeight: 'bold' }}>Rol: {rol}</p>
    </div>
  );
};

export default Usuario;