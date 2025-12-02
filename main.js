
import ReactDOM from 'react-dom/client'
import { StrictMode } from 'react';
import './index.css';
// import PostarForm from "./components/PostarForm/PostarForm.jsx";
import Environment from "./components/environment/environment.jsx";
// import Perfil from "./components/perfilPage/perfil.jsx";

import Perfil from "./components/perfilPage/perfil-midia.jsx";
import TabsModalTeste from "./components/perfilPage/tabsModalTeste.jsx";

export function criarComponentePostar(idPerfil) {

  let usuarioAutenticado = { id: idPerfil, ativo: true, vip: false };

  const domContainer = Environment.REACT
    ? document.querySelector('#root')
    : document.querySelector('#criarMomento');

  // console.log('domContainer: ', domContainer);

  const root = ReactDOM.createRoot(domContainer);
  // root.render(<StrictMode><PostarForm usuarioAutenticado={usuarioAutenticado} /></StrictMode>);

  root.render(<StrictMode><Perfil /></StrictMode>);
  // root.render(<StrictMode><TabsModalTeste /></StrictMode>);
}

Environment.REACT ? criarComponentePostar(56621) : (window.criarComponentePostar = criarComponentePostar);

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


// import './style.css'
// import javascriptLogo from './javascript.svg'
// import viteLogo from '/vite.svg'
// import { setupCounter } from './counter.js'

// document.querySelector('#app').innerHTML = `
//   <div>
//     <a href="https://vitejs.dev" target="_blank">
//       <img src="${viteLogo}" class="logo" alt="Vite logo" />
//     </a>
//     <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
//       <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
//     </a>
//     <h1>Hello Vite!</h1>
//     <div class="card">
//       <button id="counter" type="button"></button>
//     </div>
//     <p class="read-the-docs">
//       Click on the Vite logo to learn more
//     </p>
//   </div>
// `

// setupCounter(document.querySelector('#counter'))
