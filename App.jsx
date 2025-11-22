import React, { useState } from 'react'
const App = () => {
  const [Input, setInput] = useState('');
  const [List, setList] = useState([]);
  const trimmedInput = Input.trim();
   const HandleChange = (e) => {
    setInput(e.target.value);
   }
   const HandleListAdd = () => {
    if(trimmedInput === ''){
       InputAlert();
    }else if(Input !== ''){
      setList([...List, trimmedInput]);
      setInput('');
    }
   }
   const TaskDEL =()=>{
    setList([]);
   }
  return (
    <>
      <div>
        <h1>TODO-LIST</h1>
        <div id='container'>
        <input type="text" value={Input} onChange={HandleChange}/>
        <button onClick={HandleListAdd} id='inputbtn'>Add</button>
        </div>
        <ul>
          <button id='btn' onClick={TaskDEL}>X</button>
          {List.map((item, index) => (
            <li key={index}>{item}</li> 
          ))}     
          IsCompleted?<input type="checkbox"/>         
        </ul>
      </div>
    </>
  )
}

export default App