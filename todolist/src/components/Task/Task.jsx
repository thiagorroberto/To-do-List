import { CheckCircle, Circle, Trash } from "phosphor-react"
import styles from "./Task.module.css"
import { useContext } from "react"
import { TaskContext } from "../contexts/TaskContext"

export function Task(props) {

    const { removeTask, completeTask } = useContext(TaskContext)

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                {props.completed === false ? (
                    <Circle size={28} color="#6C63FF" className={styles.button} onClick={() => completeTask(props.id)}/>
                ) : (
                    <CheckCircle size={28} color="#6C63FF" className={styles.button} onClick={() => completeTask(props.id)}/>
                )}
                <strong style={props.completed === true ? {textDecoration: "line-through"} : {textDecoration: "none"}}>{props.task}</strong>
            </div>
            <Trash size={28} color="#6C63FF" className={styles.button} onClick={() => removeTask(props.id)} />
        </div>
    )
}