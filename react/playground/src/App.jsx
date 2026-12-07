import { useState } from 'react'

import Greet from "./components/greetings"
import Chungus from './components/chungus'
import Propain from './components/propain'

import './App.css'

function App() {
  function handleExplosion(){
    alert("BOOOOOOM")
  }

  return (
    <>
      <h1>Hello World!</h1>
      <Greet />
      <Chungus />
      
      <div>
        <h1>Test title</h1>
        <svg>
          <circle cx="50" cy="75" r="25" stroke="orange" stroke-width="3" />
        </svg>
        <form>
          <input type="text" />
        </form>
      </div>
      
      <div>
        <div className="intro">
          <h1>Welcome to my website!</h1>
        </div>
        <p className="summary">
          You can find my thoughts here.
          <br/>
          <b>And <i>pictures</i></b> of scientists!
        </p>
      </div>

      <Propain text='World' color='red' fontSize={15} />
      <Propain text='Kendrick' color='yellow' fontSize={25} />
      <Propain text='Knight' color='orange' fontSize={20} />
      <Propain text='World' color='red' fontSize={15} handleClick={handleExplosion} />

      <h3>lerolerolero</h3>

    </>
  )
}

export default App
