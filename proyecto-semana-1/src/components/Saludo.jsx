import React from 'react';

const Saludo = () => {
  // Obtenemos la fecha actual
  const fecha = new Date().toLocaleDateString();

  return (
    // Usamos un Fragment <></> para agrupar los elementos
    <>
      <h2>¡Bienvenido a mi primera App en React!</h2>
      <p>Hoy es: {fecha}</p>
    </>
  );
};

export default Saludo;