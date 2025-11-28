import React from 'react'
import Top from './Components/Top'
import Pg1 from './Components/Pg1'
import Pg2 from './Components/Pg2'
import Pg3 from './Components/Pg3'
import Pg4 from './Components/Pg4'
import Pg5 from './Components/Pg5'
import Login from './Components/Login'
import { useState } from 'react'
import Signup from './Components/Signup'
import './App.css'


function App() {
  const [btn, setbtn] = useState(true)
  const[btn2,setbtn2]=useState(true)
  const [click, setclick] = useState(false)

  const func = () =>{
    setbtn(!btn)
  }

  const func2 = () =>{
    setbtn2(!btn2)
  }
  const visible=()=>{
    setclick(!click)
  }
  return (
    <div>

      <Top func={func} func2={func2} btn={btn} setclick={setclick} click={click} visible={visible}/> 
      <Signup btn2={btn2} btn={btn}/>
     <Login btn={btn} btn2={btn2} />
      <Pg1 visible={visible} setclick={setclick} click={click}/>
      <Pg2/>
      <Pg3/>
      <Pg4/>
      <Pg5/> 
       
    </div>
  )
}

export default App