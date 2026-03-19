function InputToDo({text, setText}) {
  return (
    <>
      <input className="input-to-do" type="text" value={text} onChange={(e) => setText(e.target.value)}></input>
    </>
  )
}

export default InputToDo