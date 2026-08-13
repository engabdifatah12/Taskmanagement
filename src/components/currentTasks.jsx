
import { FaEdit, FaTrash } from "react-icons/fa"
import { useState,useEffect } from "react"
import moment from "moment"

const CurrentTasks = () => {

const [tasks, setTasks] = useState([])

useEffect(()=>{
const fethTasks = async()=>{
try {
  const res = await fetch("http://localhost:5000/tasks");
  const data = await res.json()
  setTasks(data)
} catch (error) {
  console.log(error)
}
}
fethTasks()
},[]);
console.log(tasks)
  return (
    <div className="tasks-column">
<h2>currenty task</h2>
<table>
  <thead>
    <tr>
        <th></th>
      <th>Task</th>
      <th>Created at</th>
      <th>Due date</th>
      <th>priority</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
    {tasks && tasks.filter((task) => task.status !== "completed").map((task, index) => {
      const pr = (task.priority ?? "").toString().trim().toLowerCase();
      const priorityClass = pr === "high" ? "priority-high" : pr === "medium" ? "priority-medium" : "priority-low";
      return (
        <tr key={task.id ?? task._id ?? index}>
          <td><input type="checkbox" /></td>
          <td>{task.title}</td>
          <td>{moment(task.createdAt).format("DD-MM-YYYY")}</td>
          <td>{moment(task.dueDate).format("DD-MM-YYYY")}</td>
          <td className={priorityClass}>{task.priority}</td>
          <td>
            <button className="btn-edit"> <FaEdit/> </button>
            <button className="btn-delete"> <FaTrash/> </button>
          </td>
        </tr>
      )
    })}
  
   
  </tbody>
</table>
       </div>
  )
}

export default CurrentTasks
