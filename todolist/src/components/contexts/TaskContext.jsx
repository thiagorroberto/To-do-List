import { createContext, useState } from "react";


// eslint-disable-next-line react-refresh/only-export-components
export const TaskContext = createContext([])

export function TaskProvider({children}) {

    const [tasks, setTasks] = useState([])

    const handleNewTask = (newTask) => {
        setTasks(state => [...state, newTask])
    }

    const removeTask = (id) => {
        const newList = tasks.filter(task => task.id !== id)
        setTasks(newList)
    }

    const completeTask = (id) => {
        console.log("completed");
        
        setTasks((state) => state.map((task) => task.id === id ? {...task, completed: !task.completed} : task))
    }


    return (
        <TaskContext.Provider value={{ tasks, handleNewTask, removeTask, completeTask}}>
            {children}
        </TaskContext.Provider>
    )
}