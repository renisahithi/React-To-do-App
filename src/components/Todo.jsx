import { useState } from "react"

function Todo() {
const [Task, setTask] = useState([{id:1,text:'complete this assignment',completed:false},{id:2,text:"go to next assignment",completed:false},{id:3,text:"reading book",completed:false}])
const [newTask, setnewTask] = useState("")

function handleChange(e){
    const input =e.target.value

    setnewTask(input)
   console.log(input)
   
}


function handleAdd(){
if(newTask==="")return
 const newItem={
   id:Date.now(),
   text:newTask,
   completed:false
 }
   console.log("button clicked")
    setTask([...Task,newItem])
    
    setnewTask("")
}


 function handleDelete(id){
  const filterd =Task.filter((item)=>item.id !== id)
  setTask(filterd)
 }

function handleCheck(id){
 const updatedTask=Task.map((item)=>
item.id === id ? {...item,completed: !item.completed} :item)
 setTask(updatedTask) 
}


  return (
    <div className="bg-black  w-full min-h-screen text-white flex justify-center p-6 ">
        
        <div className=" max-w-auto  rounded-lg max-h-max   text-center  bg-gray-800 shadow-lg shadow-gary-500 flex gap-2 flex-col p-6 ">
         <h1 className="gap-3 px-4">To-Do List</h1>

         <div className="flex gap-2 ">
           
           
            <input type='text' 
            placeholder="Add a new task " 
            className="border rounded px-4 "
            value={newTask}
            onChange={handleChange}
            />
            
            <button className="border rounded px-2" onClick={handleAdd}>ADD

            </button>


         </div>


         <div className="flex   flex-col    ">
            <ul className=" flex flex-col gap-2" >
               {
               Task.map((Task)=>(
                  <li
                  key={Task.id}
                  className={`flex  justify-between p-1 ${Task.completed ? "line-through text-gray-500" : "text-white"} `}
                  >
                     <input type='checkbox'  
                     checked={Task.completed} 
                     onChange={()=>handleCheck(Task.id)}
                  
                     />
                     {Task.text}
                     <button className="border rounded" onClick={()=>handleDelete(Task.id)} >delete</button>
                  </li>
               ))}
                
            </ul>
         </div>

        </div>
        
      
        </div>
  )
}

export default Todo