
import { FaEdit, FaTrash } from "react-icons/fa"
import { useEffect } from "react"
import moment from "moment"
import { fetchTasks, toggleTaskLocal, updateTask, deleteTask, removeTaskLocal, setEditingTask } from "../store/api/taskSlice"
import { useSelector,useDispatch } from "react-redux"

// Component: CurrentTasks
// - Shows tasks that are not completed.
// - Supports: optimistic checkbox toggle (complete), Edit (opens Add/Edit form), and Delete (with confirmation).

const CurrentTasks = ({ search = '' }) => {

  const  dispatch = useDispatch()
  const tasks = useSelector((state) => state.task.tasks || [])

  const isCompleted = (task) => {
    // Determine whether a task is considered completed.
    // We check both `status` (case-insensitive, substring match) and whether `completedAt` is set.
    const status = (task.status || '').toString().toLowerCase();
    const completedByStatus = status.includes('comp');
    const completedByDate = task.completedAt && task.completedAt.toString().trim() !== '';
    return completedByStatus || completedByDate;
  }

  const handleToggle = (task) => {
    // Toggle completed state optimistically:
    // 1) update local Redux state so the UI moves the task immediately
    // 2) send a PATCH to persist the change
    const completed = !isCompleted(task);
    dispatch(toggleTaskLocal({ id: task.id, completed }));
    dispatch(updateTask({ id: task.id, updates: { status: completed ? 'Completed' : 'Pending', completedAt: completed ? new Date().toISOString() : '' } }));
  }

  const handleDelete = (task) => {
    // Delete with confirmation and optimistic removal:
    // - show confirmation prompt
    // - remove locally so UI updates instantly
    // - dispatch deleteTask to remove on the server
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    dispatch(removeTaskLocal(task.id));
    dispatch(deleteTask(task.id));
  }


useEffect(()=>{
dispatch(fetchTasks())
},[dispatch]);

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
    {(() => {
      // Apply two filters:
      // 1) exclude completed tasks to show only current tasks
      // 2) filter by the `search` prop (case-insensitive match on title)
      const filtered = (tasks || []).filter((task) => {
        const status = (task.status || '').toString().toLowerCase();
        const completedByStatus = status.includes('comp');
        const completedByDate = task.completedAt && task.completedAt.toString().trim() !== '';
        return !(completedByStatus || completedByDate);
      }).filter((task) => task.title && task.title.toLowerCase().includes((search || '').toLowerCase()));
      if (filtered.length === 0) return <tr><td colSpan={6}>No tasks found.</td></tr>
      return filtered.map((task, index) => {
        const pr = (task.priority ?? "").toString().trim().toLowerCase();
        const priorityClass = pr === "high" ? "priority-high" : pr === "medium" ? "priority-medium" : "priority-low";
        return (
          <tr key={task.id ?? task._id ?? index}>
            {/* checkbox toggles completion */}
            <td><input type="checkbox" checked={isCompleted(task)} onChange={() => handleToggle(task)} /></td>
            <td>{task.title}</td>
            <td>{moment(task.createdAt).format("DD-MM-YYYY")}</td>
            <td>{moment(task.dueDate).format("DD-MM-YYYY")}</td>
            <td className={priorityClass}>{task.priority}</td>
            <td>
              {/* Edit opens the same Add form but populates it via `setEditingTask` */}
              <button className="btn-edit" onClick={() => dispatch(setEditingTask(task))}> <FaEdit/> </button>
              {/* Delete asks for confirmation then removes the task */}
              <button className="btn-delete" onClick={() => handleDelete(task)}> <FaTrash/> </button>
            </td>
          </tr>
        )
      })
    })()}
  </tbody>
</table>
       </div>
  )
}

export default CurrentTasks
