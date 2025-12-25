import React from 'react'
import ActiveTask from './ActiveTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import Failedtask from './Failedtask'

const TaskList = ({loggedInUserData}) => {
  return (
    <div id='tasklist' 
    className='h-[55%] w-full overflow-x-auto py-5 gap-5 flex-nowrap flex items-center justify-start '>

      {
        loggedInUserData.tasks.map((elem,idx)=>{
          if(elem.active){
            return <ActiveTask key={idx} data={elem} />
          }
          if(elem.newTask){
            return <NewTask key={idx} data={elem} />
          }
          if(elem.complted){
            return <CompleteTask key={idx} data={elem} />
          }
          if(elem.failed){
            return <Failedtask key={idx} data={elem} />
          }
        }
      )}

    </div>
  )
}

export default TaskList
