import { TaskProvider } from "./components/contexts/TaskContext";
import { Form } from "./components/Form/Form";
import { List } from "./components/List/List";


export function App() {

  return (
    <TaskProvider>
      <Form/>
      <List/>
    </TaskProvider>
  )
}

