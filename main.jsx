import ReactDOM from 'react-dom/client'
import { StrictMode } from 'react';
import './style.css';
import Perfil from "./src/components/perfil-midia.jsx";

export function criarComponentePostar() {
  const domContainer = document.querySelector('#app');
  const root = ReactDOM.createRoot(domContainer);
  root.render(<StrictMode><Perfil /></StrictMode>);
}

criarComponentePostar();

//?DESCOMENTAR CASO HAJA NESCESSIDADE DE VER OS CONSOLES EM AMBIENTES DIFERENTES (C# / REACT)
// if (Environment.REACT){
//   criarComponentePostar(56621);
//   console.log("AMBIENTE REACT.");
//   console.log("SEM funções globais ADICIONADAS AO WINDOW");
// }
// else{
//   document.addEventListener("DOMContentLoaded", function () {
//     window.criarComponentePostar = criarComponentePostar;
//     console.log("AMBIENTE C#.");
//     console.log("Adicionando funções globais do react");
//   });
// }
//?DESCOMENTAR CASO HAJA NESCESSIDADE DE VER OS CONSOLES EM AMBIENTES DIFERENTES (C# / REACT)