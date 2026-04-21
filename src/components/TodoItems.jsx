import React from 'react'
import tick from '../assets/tick.png'
import not_tick from '../assets/not_tick.png'
import { Trash } from "lucide-react";
import { ArrowUp, ArrowDown } from "lucide-react";


const TodoItems = ({text, id, isComplete, deleteTodo, toggle, moveUp, moveDown}) => {
  return (
    <div className='flex items-center my-6 gap-2'>
         <div className='flex flex-1 items-center cursor-pointer break-normal'>
            <img  onClick={()=>{toggle(id)}} src={isComplete ? tick : not_tick} alt="" className='w-7'/>
            <p className={`text-white ml-4 text-[17px] ${isComplete ? 'line-through' : ''}`}>{text}</p>
         </div>

<div className='flex flex-row mr-2'>
      <ArrowUp onClick={()=> {moveUp(id)}} className="text-stone-900 cursor-pointer bg-white mr-1.5" />
<ArrowDown onClick={()=> {moveDown(id)}} className="text-stone-900 cursor-pointer bg-white" />
</div>

    <Trash onClick={()=>{deleteTodo(id)}} className='w-4.5 cursor-pointer text-white' />
    </div>
  )
}

export default TodoItems