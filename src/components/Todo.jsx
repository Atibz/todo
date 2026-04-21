import React, { useEffect, useRef, useState } from 'react'
import todo_icon from '../assets/todo_icon.png'
import TodoItems from './TodoItems'
const Todo = () => {

const [todoList, setTodoList] = useState(localStorage.getItem("todos")? JSON.parse(localStorage.getItem("todos")) : []);

  const inputRef = useRef();

const add = () => {
  const inputText = inputRef.current.value.trim();

  if (inputText === ""){
return null;
  }

  const newTodo = {
    id: Date.now(),
    text: inputText,
    isComplete: false,
  }
setTodoList((prev)=> [...prev, newTodo]);
inputRef.current.value = "";
}

const deleteTodo = (id)=>{
  setTodoList ((prevTodos)=>{
    return prevTodos.filter((todo) => todo.id !== id)
  })
}

const toggle = (id) =>{
  setTodoList((prevTodos)=>{
    return prevTodos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, isComplete: !todo.isComplete };
      }
      return todo;
    });
  });
}

const moveUp = (id) => {
  setTodoList((prevTodos) => {
    const index = prevTodos.findIndex((todo) => todo.id === id);
    if (index > 0) {
      const newTodos = [...prevTodos];
      [newTodos[index - 1], newTodos[index]] = [newTodos[index], newTodos[index - 1]];
      return newTodos;
    }
    return prevTodos;
  });
};

const moveDown = (id) => {
  setTodoList((prevTodos) => {
    const index = prevTodos.findIndex((todo) => todo.id === id);
    if (index < prevTodos.length - 1) {
      const newTodos = [...prevTodos];
      [newTodos[index], newTodos[index + 1]] = [newTodos[index + 1], newTodos[index]];
      return newTodos;
    }
    return prevTodos;
  });
};


useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
}, [todoList])

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

    <div className='bg-slate-500 place-self-center w-full sm:w-11/12 
 max-w-md flex flex-col p-7 min-h-screen sm:min-h-[450px] rounded-none sm:rounded-xl mt-0 sm:m-12'>

{/* ------ title----- */}

<div className='flex items-center mt-7 gap-2'>
<img className='w-8' src={todo_icon} alt="Todo Icon"/>
<h1 className='text-3xl font-semibold'>To-do List</h1>
</div>

{/* ------ input box----- */}

<div className="flex items-center my-7 bg-gray-200 rounded-full overflow-hidden">
  
  <input
    ref={inputRef}
    className="bg-transparent border-0 outline-none flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600 min-w-0"
    type="text"
    placeholder="Add your task"
    onKeyDown={(e) => {
    if (e.key === "Enter") {
      add();
    }
  }}
  />

  <button
    onClick={add}
    className="border-none bg-amber-700 h-14 px-4 sm:px-6 text-white text-sm sm:text-lg font-medium"
  >
    ADD +
  </button>

</div>

{/* ------ todo list----- */}

<div>

{todoList.map((item, index)=>{
return <TodoItems key={index} text={item.text} id={item.id} 
isComplete={item.isComplete} deleteTodo={deleteTodo} toggle={toggle} moveUp={moveUp} moveDown={moveDown}/>
})}
  
  
</div>

    </div>
    </div>
  )
}

export default Todo