import { useContext, useState } from "react"
import styles from "./Form.module.css"
import { TaskContext } from "../contexts/TaskContext"

export function Form() {

    const [input, setInput] = useState("")

    const {handleNewTask} = useContext(TaskContext)

    function newTask(event) {
        event.preventDefault()

        const task = {
            id: Date.now(),
            name: input,
            completed: false
        }
        handleNewTask(task)
        setInput("")
    }

    return (
        <form action="" className={styles.form} onSubmit={newTask}>
            <h1 className={styles.title}>To do List</h1>
            <div className={styles.formContent}>
                <input type="text" placeholder="Digite uma tarefa..." value={input} onChange={(e) => setInput(e.target.value)} className={styles.input}  />
                <button className={styles.button}>Adicionar</button>
            </div>
        </form>
    )
}