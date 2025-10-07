import React from 'react';
import './Usuario.css';

function Usuario({ nombre, puntaje }) {
  return (
    <div className="usuario">
      <h3>{nombre}</h3>
      <p>Puntaje: {puntaje}</p>
    </div>
  );
}

export default Usuario;
