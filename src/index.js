import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Member from './Member';
import Language from './Languages/Language';


const communityboard = (<>
    <p className='titre'>Bienvenue dans Python Community, nous somme le {(new Date()).toISOString()} </p> 
    <p>Nous sommes une communautée qui aime faire de la programmation avec le language Python</p>
</> )

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {communityboard}
    <App />
    <App />
    <App />
    <Member/>
    <table>
        <thead>
            <tr>
            <th scope="col">Language</th>
            <th scope="col">Niveau</th>
            </tr>
        </thead>
        <tbody>
        <Language nom='Python' niveau='facile'/>
        </tbody>
    
    </table>
    
  </React.StrictMode>
);
// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
