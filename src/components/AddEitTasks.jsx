import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { createTask, addTaskLocal, updateTask, editTaskLocal, setEditingTask, clearEditingTask } from "../store/api/taskSlice"
const AddEitTask = () => {
  const dispatch = useDispatch()
  const [taskDate, setTaskDate] =useState({
    title:"",
    priority:"",
    createdAt: new Date(),
    dueDate:"",
    completedAt:"",
    status:"pending",
  })
  // `editingTask` is set when user clicks Edit in the task list.
  // When present, the form loads the task data for modification.
  const editingTask = useSelector((state) => state.task.editingTask)

  useEffect(() => {
    if (editingTask) {
      // Populate form fields from the editing task so the user can modify them
      setTaskDate({
        title: editingTask.title || '',
        priority: editingTask.priority || '',
        createdAt: editingTask.createdAt ? new Date(editingTask.createdAt) : new Date(),
        dueDate: editingTask.dueDate || '',
        completedAt: editingTask.completedAt || '',
        status: editingTask.status || 'pending',
        id: editingTask.id,
      })
    }
  }, [editingTask])
  // function serve as service
  const handleSubmit = async (e) => {
    // Handle both Add and Save (Edit) actions.
    // - If `editingTask` exists, this is a Save (edit existing task).
    // - Otherwise, this is creating a new task.
    e.preventDefault();
    if (!taskDate.title || taskDate.title.trim() === "") return; // prevent empty tasks
    // Editing existing task
    if (editingTask) {
      const updates = { title: taskDate.title, priority: taskDate.priority, dueDate: taskDate.dueDate };
      // Apply optimistic local update so the UI updates instantly
      dispatch(editTaskLocal({ id: editingTask.id, updates }));
      // Persist change to server
      dispatch(updateTask({ id: editingTask.id, updates }));
      // Clear editing state and the form
      dispatch(clearEditingTask());
      setTaskDate({ title: "", priority: "", createdAt: new Date(), dueDate: "", completedAt: "", status: "pending" });
      return;
    }

    // Create new task (optimistic flow): generate a temporary id, insert locally,
    // then let the createTask thunk replace it when server returns the real task.
    const tempId = `temp-${Date.now()}`;
    const clientTask = { ...taskDate, id: tempId, clientTempId: tempId };
    // optimistic add
    dispatch(addTaskLocal(clientTask));
    // persist
    dispatch(createTask(clientTask));
    // clear form
    setTaskDate({ title: "", priority: "", createdAt: new Date(), dueDate: "", completedAt: "", status: "pending" });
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
        {/* The button label changes based on whether we're editing or adding */}
        <button type="submit">{editingTask ? 'Save' : 'Add Task'}</button>
        {editingTask && (
          // Cancel clears the editing state and resets the form
          <button type="button" onClick={() => { dispatch(clearEditingTask()); setTaskDate({ title: "", priority: "", createdAt: new Date(), dueDate: "", completedAt: "", status: "pending" }) }}>Cancel</button>
        )}
      </form>
    </div>
  )
}

export default AddEitTask