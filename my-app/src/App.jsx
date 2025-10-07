import React from 'react';
import Grilla from './components/Grilla';

const usuarios = [
  {id:1, nombre:"Jose", Puntaje:50}, {id:15, nombre:"Maria", Puntaje:20}, {id:14, nombre:"Juan", Puntaje:99},
  {id:2, nombre:"Lucia", Puntaje:35}, {id:3, nombre:"Carlos", Puntaje:80}, {id:4, nombre:"Ana", Puntaje:42},
  {id:5, nombre:"Pedro", Puntaje:67}, {id:6, nombre:"Laura", Puntaje:71}, {id:7, nombre:"Andres", Puntaje:53},
  {id:8, nombre:"Camila", Puntaje:46}, {id:9, nombre:"Felipe", Puntaje:88}, {id:10, nombre:"Valentina", Puntaje:77},
  {id:11, nombre:"Mateo", Puntaje:64}, {id:12, nombre:"Isabella", Puntaje:59}, {id:13, nombre:"Sofia", Puntaje:82},
  {id:16, nombre:"Diego", Puntaje:47}, {id:17, nombre:"Manuela", Puntaje:91}, {id:18, nombre:"Daniel", Puntaje:38}
];

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Lista de Usuarios</h1>
      <Grilla usuarios={usuarios} />
    </div>
  );
}

export default App;
