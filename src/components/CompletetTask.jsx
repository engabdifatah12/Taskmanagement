import { fetchTasks, toggleTaskLocal, updateTask } from "../store/api/taskSlice"
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import { useEffect } from "react"
import moment from "moment"

// Component: CompletedTask
// - Shows tasks that are completed.
// - Checkbox allows unchecking to move a task back to the Current list (optimistic + persist).
// - Accepts `search` prop to filter completed tasks by title.
const CompletedTask = ({ search = '' }) => {
  const dispatch =useDispatch()
    useEffect(()=>{
    dispatch(fetchTasks())
    },[dispatch]);
    const tasks = useSelector((state) => state.task.tasks || [])
    // Utility: determine if a task is completed (status text OR completedAt timestamp)
    const isCompleted = (task) => {
      const status = (task.status || '').toString().toLowerCase();
      const completedByStatus = status.includes('comp');
      const completedByDate = task.completedAt && task.completedAt.toString().trim() !== '';
      return completedByStatus || completedByDate;
    }

    // Toggle completion state: when unchecking in Completed list we move the task back
    // to Current tasks optimistically and persist with updateTask.
    const handleToggle = (task) => {
      const completed = !isCompleted(task);
      dispatch(toggleTaskLocal({ id: task.id, completed }));
      dispatch(updateTask({ id: task.id, updates: { status: completed ? 'Completed' : 'Pending', completedAt: completed ? new Date().toISOString() : '' } }));
    }
  return (
     <div className="completed-tasks">
      <h2>completed Taks</h2>
      <table>
        <thead>
            <tr>
                <th></th>
                <th>Task</th>
                <th>completed At</th>
                <th>priority</th>
            </tr>
        </thead>
        <tbody>
            {/* completed tasks */}
        {(() => {
          const filtered = (tasks || []).filter((task) => {
            const status = (task.status || '').toString().toLowerCase();
            const completedByStatus = status.includes('comp');
            const completedByDate = task.completedAt && task.completedAt.toString().trim() !== '';
            return completedByStatus || completedByDate;
          }).filter((task) => task.title && task.title.toLowerCase().includes((search || '').toLowerCase()));
          // If search yields no results, show a friendly message inside the table
          if (filtered.length === 0) return <tr><td colSpan={4}>No tasks found.</td></tr>
          return filtered.map((task, index) => {
          const pr = (task.priority ?? "").toString().trim().toLowerCase();
          const priorityClass = pr === "high" ? "priority-high" : pr === "medium" ? "priority-medium" : "priority-low";
          return (
            <tr key={task.id ?? task._id ?? index}>
              <td>
                <input type="checkbox" checked={isCompleted(task)} onChange={() => handleToggle(task)} />
              </td>
              <td>{task.title}</td>
              <td>{moment(task.completedAt || task.updatedAt || task.createdAt).format("DD-MM-YYYY")}</td>
              <td className={priorityClass}>{task.priority}</td>
            </tr>
          )
        })
        })()}
           
        </tbody>
      </table>
       
    </div>
  )
}

export default CompletedTask