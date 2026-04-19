import React from 'react'
import Todo from './Components/todos'
import Addtodo from './Components/addtodo'
function App() {
  return (
    <div>
    <h1>ADD TO DO with Redux</h1>
    <Addtodo />
    <Todo />
    </div>
  )
}

export default App
