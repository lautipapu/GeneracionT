import React from 'react';
import Usuario from './Usuario';
import './Grilla.css';

function Grilla({ usuarios }) {
  return (
    <div className="grilla">
      {usuarios.map(usuario => (
        <Usuario key={usuario.id} nombre={usuario.nombre} puntaje={usuario.Puntaje} />
      ))}
    </div>
  );
}

export default Grilla;
