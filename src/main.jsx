import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Header } from './componentes/Header.jsx'
import {Sobre} from './componentes/Sobre.jsx'
import { Contato } from './componentes/Contato.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Header/>
    <App />
    <Sobre categoria ="sobreMim"/>
    <Contato categoria="contato"/>
  </React.StrictMode>,
)
