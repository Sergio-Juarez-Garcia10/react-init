import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Card, CardHeader, CardBody, Image} from "@heroui/react";


function App() {
  const [count, setCount] = useState(0)

  const nombres = ['Juan', 'María', 'Pedro', 'Ana']

  return (
    <>  
    <Card>
      <CardHeader>
        <h2>Lista de Nombres</h2>
      </CardHeader>
      <CardBody>
        <ul>
          {nombres.map((nombre, index) => (
            <li key={index}>{nombre}</li>
          ))}
        </ul>
      </CardBody>
    </Card>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
