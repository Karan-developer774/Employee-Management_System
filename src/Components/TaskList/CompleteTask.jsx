import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div className='h-full flex-shrink-0 w-[300px] p-5 bg-yellow-400 rounded-xl'>
        <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 text-s px-3 py-1 rounded'>{data.taskCategory}</h3>
            <h4 className='text-sm'>{data.taskDate}</h4>
        </div>
        <h2 className='text-xl p-3 font-bold'>{data.taskTitle}</h2>
        <p className='text-sm '>
           {data.taskDescription}
        </p>
        <div className='mt-2'>
            <button className='w-full'>Completed</button>
        </div>
      </div>
  )
}

export default CompleteTask
