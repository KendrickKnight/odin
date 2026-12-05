import { useState } from 'react'

import Greet from "./components/greetings"
import Chungus from './components/chungus'

import './App.css'

function App() {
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

    </>
  )
}

export default App
