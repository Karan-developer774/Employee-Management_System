import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    const [newTask, setNewTask] = useState([])

    const submitHandler = (e)=>{
        e.preventDefault()
        setNewTask({taskTitle,taskDescription,taskDate,category,active:false,newTask:true,failed:false,completed:false})
        const data = userData.employees
        
        data.forEach(function(elem){
            if(asignTo == elem.firstName){
                elem.tasks.push(newTask)
                elem.taskNo.newTask = elem.taskNo.newTask+1
            }
        })
        
        localStorage.setItem('employees', JSON.stringify(data))
        setTaskTitle('')
        setTaskDescription('')
        setTaskDate('')
        setAsignTo('')
        setCategory('')
    }

  return (
    <div className='p-5 bg-[#1c1c1c] rounded' >
        <form
        onSubmit={(e)=>{
            submitHandler(e)
        }} 
        className='flex w-full flex-wrap items-start justify-between'>
            <div className='w-1/2'>
                <div>
                    <h3 className='text-sm text-gray-300'>Task Title</h3>
                    <input 
                    value={taskTitle}
                    onChange={(e)=>{
                        setTaskTitle(e.target.value)
                    }}
                    className='text-sm py-1 px-2 mb-4 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' 
                    type='text' 
                    placeholder='Make a Ul design' />
                </div>
                <div>
                    <h3 className='text-sm text-gray-300'>Date</h3>
                    <input 
                    value={taskDate}
                    onChange={(e)=>{
                        setTaskDate(e.target.value)
                    }}
                    className='text-sm py-1 px-2 w-4/5 mb-4 rounded outline-none bg-transparent border-[1px] border-gray-400'
                     type="date" />
                </div>
                <div>
                    <h3 className='text-sm text-gray-300 '>Assign To</h3>
                    <input 
                    value={asignTo}
                    onChange={(e)=>{
                        setAsignTo(e.target.value)
                    }}
                    className='text-sm py-1 px-2 w-4/5 mb-4 rounded outline-none bg-transparent border-[1px] border-gray-400' 
                    type="text" 
                    placeholder='Employee Name' />
                </div>
                <div>
                    <h3 className='text-sm text-gray-300 '>Category</h3>
                    <input 
                    value={category}
                    onChange={(e)=>{
                        setCategory(e.target.value)
                    }}
                     className='text-sm py-1 px-2 w-4/5 mb-4 rounded outline-none bg-transparent border-[1px] border-gray-400'
                    type="text" 
                    placeholder='Design/Dev'/>
                </div>
            </div>
            <div className='w-2/5 flex flex-col items-start'>
                <h3 className='text-sm text-gray-300 '>Description</h3>
                <textarea 
                value={taskDescription}
                    onChange={(e)=>{
                        setTaskDescription(e.target.value)
                    }}
                className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400'
                name="" id=""></textarea>

                 <button className='mt-5 active:scale-95 bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm w-full'>Create Task</button>
            </div>
            
           
        </form>
      </div>
  )
}

export default CreateTask