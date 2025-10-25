import { useContext } from "react"
import { Task } from "../Task/Task"
import styles from "./List.module.css"
import { TaskContext } from "../contexts/TaskContext"
import notasks from "../../assets/notasks.svg"

export function List() {

    const { tasks } = useContext(TaskContext)

    return (
        <div className={styles.listContainer}>
            
            <ul className={styles.listContent}>

                {tasks.length !== 0 ? (
                    tasks.map(task => (
                        <li key={task.id}>
                            <Task task={task.name} completed={task.completed} id={task.id}/>
                        </li>
                    ))
                ) : (
                    <div className={styles.empty}>
                        <img src={notasks} alt="" />
                        <p style={{ color: "#6C63FF" }}>Nenhuma tarefa por enquanto...</p>
                    </div>

                    
                )}

                {}
            </ul>
        </div>
    )
}