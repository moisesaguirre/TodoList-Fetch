import React, { useEffect, useState } from 'react'
import "./TodoList.css"


export default function TodoList() {

    const [tasks, setTasks] = useState([]);
    const [task, setTask] = useState({
        titulo: ""
    })

    const getTask = () => {
        fetch("https://playground.4geeks.com/todo/users/moises", {
            method: "GET",
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((response) => {
                console.log(response)
                return response.json()
            })
            .then((datos) => {
                console.log(datos)
                setTasks(datos.todos)
            })
    }

    const createTask = () => {
        if (!task.titulo || !task.titulo.trim()) {
            console.log("Tarea vacía");
            return;
        }

        fetch("https://playground.4geeks.com/todo/todos/moises", {
            method: "POST",
            body: JSON.stringify({
                label: task.titulo.trim(),
                done: false
            }),
            headers: {
                'Content-Type': "application/json"
            }
        })
            .then((response) => {
                console.log(response)
                return response.json()
            })
            .then((datos) => {
                console.log(datos)
                console.log(datos)
                getTask()
                setTask({ titulo: "" });


            })
    }

    const deleteTaks = (id) => {
        fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
            method: "DELETE",
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then(() => {

                setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
            })
            .catch(err => console.log(err));


    }


    useEffect(() => {
        getTask()

    }, [])

    const handleChange = (e) => {
        setTask({ titulo: e.target.value });
    };

    const handleDelete = (id) => {
        deleteTaks(id);
    };

    return (
        <div className='container'>
            <h1>TodoList-React</h1>
            <div className='todo-list'>
                <div className='tarea'>
                    <input type='text' placeholder='Ingresar una tarea' name="tarea" value={task.titulo} onChange={handleChange} />
                <div className='btn-add'><i className="fa-solid fa-check" onClick={createTask}></i></div>
                </div>
                
                {tasks.map((task) => (
                    <ul key={task.id}>
                        <li>{task.label}                       
                             <i className="fa-solid fa-trash" onClick={() => handleDelete(task.id)}></i></li>
                    </ul>

                ))}

            </div>

        </div>
    )
}
