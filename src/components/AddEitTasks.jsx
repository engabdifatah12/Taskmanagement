import { useState } from "react"
const AddEitTask = () => {
  const [taskDate, setTaskDate] =useState({
    title:"",
    priority:"",
    createdAt: new Date(),
    dueDate:"",
    completedAt:"",
    status:"pending",
  })
  // function serve as service
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskDate),
      });
      const data = await res.json();
      console.log("created", data);
    } catch (error) {
      console.log(error.message);
    }
  }
  // console.log(taskDate)
  return (
    <div className="task-form">
      <h2>Add new Task</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
        <label>Task:</label>
        <input 
        value={taskDate.title} 
        onChange={(e)=>
        setTaskDate({...taskDate, title: e.target.value})} 
        type="text" required />
        </div>
         <div className="form-group">
        <label>priority:</label>
        <select   value={taskDate.priority} 
        onChange={(e)=>
        setTaskDate({...taskDate, priority: e.target.value})}    required>
          <option value="high">high</option>
          <option value="medium">madium</option>
          <option value="low">low</option>
        </select>
        </div>
        <div className="form-group">
        <label>Dou Date</label>
        <input   value={taskDate.dueDate} 
        onChange={(e)=>
        setTaskDate({...taskDate, dueDate: e.target.value})}   type="date"  required/>
        </div>
        <button type="submit">Add Task</button>
      </form>
    </div>
  )
}

export default AddEitTask