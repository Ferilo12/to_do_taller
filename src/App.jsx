import { useState } from 'react'

import './App.css'
import InputToDo from './components/InputToDo'
import ListCategory from './components/ListCategory'
import Button from './components/button'

function App() {
  const [text, setText] = useState("")
  const [category, setCategory] = useState("")
  const [taskList, setTaskList] = useState([])

  function addTask() {
      setTaskList([...taskList, text + (category ? ` (${category})` : "")])
  };
  
  return (
    <>
      <InputToDo text={text} setText={setText}/>
      <p>Texto escrito: {text}</p>
      <ListCategory category={category} setCategory={setCategory} />
      <p>Categoría seleccionada: {category}</p>
      <Button onClick={addTask} />
      <div className="task-list">
        {taskList.map((task, index) => (
          <p key={index}>{task}</p>
        ))}
      </div>
    </>
  )
}

export default App
