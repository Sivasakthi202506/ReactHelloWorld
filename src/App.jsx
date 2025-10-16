import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 const currDate = new Date();


  return (
    <>
    <h1>Hello World</h1>
    <h2>The time now is {currDate.toLocaleTimeString()}.</h2>
    </>
  )
}

export default App
