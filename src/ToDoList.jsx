import React,{useState} from "react"

function ToDoList(){
    const [tasks, setTasks]=useState(["Eat breakfast", "Take a shower", "Walk the dog"]);
    const [newTasks, setNewTasks]=useState([]);

    function handleInputChange(event){
            setNewTasks(event.target.value)
    }
    function addTask(){
                setTasks(t=>[...t,newTasks]);
                setNewTasks("");
    }
    function deletetask(index){

    }
    function moveTaskUp(){


    }


    function moveTaskDown(){

        
    }
    return(<div className="to-do-list">
            <h1>To-Do-List</h1>

            <div>
                <input 
                    type="text"
                    placeholder="Enter a task..."
                    value={newTasks}
                    onChange={handleInputChange}   />
                <button className="add-button" onChange={addTask}>
                        Add 
                </button>
            </div>
            <ol>
                {tasks.map((task, index)=>
                <li key={index}>
                        <span className="text">{task}</span>
                        <button className="delete-button" onClick={()=>deletetask(index)}>
                                Delete
                        </button>
                        <button className="move-button" onClick={()=> moveTaskUp(index)}>
                               👆
                        </button>
                        <button className="move-button" onClick={()=> moveTaskDown(index)}>
                               👇
                        </button>
                </li>)}
            </ol>
            </div>);
}
export default ToDoList