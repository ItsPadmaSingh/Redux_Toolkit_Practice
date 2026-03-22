import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todo'

function App() {
  
  return (
    <>
      <div className='text-4xl text-amber-200'>Learning about redux toolkit</div>
      <AddTodo />
      <Todos />
    </>
  )
}

export default App
