import { useState } from 'react';
import TodoItem from './TodoItem';
import './App.css';

function App() {
    const[tasks,setTasks] = useState([]);
    const [input,setInput] = useState("");

    function addTask() {
        if(input ==="")return;

        const newTask ={
            id:Date.now(),
            text: input,
            completed: false
        };
        setTasks([...tasks,newTask]);
        setInput("");
    }
    function toggleTask(id) {
        setTasks(tasks.map((task)=>
        task.id === id?{...task,completed:!task.completed}:task
    ));

    }
    function deleteTask(id) {
        setTasks (tasks.filter((task)=>task.id!==id));
    }
    return (
        <div className="container">
            <h1>My Todo List</h1>

            <div className="input-box">
                <input
                type="text"
                placeholder="Naya task likho..."
                value={input}
                onChange={(e)=> setInput(e.target.value)}
                onKeyDown={(e)=> e.key==="Enter"&&addTask()}
                />
                
                <button onClick={addTask}>Add</button>
            </div>
            <ul>
                {tasks.map((task)=>(
                    <TodoItem
                    key={task.id}
                    text={task.text}
                    completed={task.completed}
                    onToggle={()=>toggleTask(task.id)}
                    onDelete={()=>deleteTask(task.id)}
                    />
                ))}
            </ul>
        </div>
    );
}

export default App;