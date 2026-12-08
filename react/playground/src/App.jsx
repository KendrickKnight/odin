import { useState } from 'react'

import Greet from "./components/greetings"
import Chungus from './components/chungus'
import Propain from './components/propain'
import Bliss from './components/bliss'
import Counter from './components/counter'

import './App.css'

function App() {
  function handleExplosion(){
    alert("BOOOOOOM")
  }

  const jojo_list = ["Jonathon joestar", "josoph joestar", "MOHAMMADU AVUDULU!","jotaro kujo" ,"Jolyn kujo"]
  const food_list = ["Spaghetti", "Scrambled egg", "Cake", "suasege", " steak", "ratatoi"]

  const [count, setCount] = useState(0)

  function increment(currentCount) {
    setCount((currentCount+1))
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

      <Bliss title="JOJOS" list={jojo_list}/>
      <Bliss title="Foods" list={food_list}/>

      <Counter count={count} handleClick={increment}/>

    </>
  )
}

export default App
