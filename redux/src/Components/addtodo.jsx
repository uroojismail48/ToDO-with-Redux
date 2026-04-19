import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'

function AddTodo() {
  const [input, setInput] = useState('')
  const dispatch = useDispatch()

  const addtoHandler = (e) => {
    e.preventDefault()

    dispatch(addTodo(input))
    setInput('')
  }

  return (
    <div>
      <form onSubmit={addtoHandler}>
        <input
          type="text"
          placeholder="Enter"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button type="submit">
          ADD
        </button>
      </form>
    </div>
  )
}

export default AddTodo