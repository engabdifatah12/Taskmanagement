
import { FaEdit, FaTrash } from "react-icons/fa"

const CurrentTasks = () => {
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
    <tr>
      <td><input type="checkbox" /></td>
      <td>create login page</td>
      <td>1/2/2025</td>
      <td>2/3/2025</td>
      <td className="priority-medium">medium</td>
      <td><button className="btn-edit"> <FaEdit/> </button>
      <button className="btn-delete"> <FaTrash/> </button>
      </td>
    </tr>
     <tr>
      <td><input type="checkbox" /></td>
      <td>fix errors module</td>
      <td>1/2/2025</td>
      <td>2/3/2025</td>
      <td className="priority-high">high</td>
      <td><button className="btn-edit"> <FaEdit/> </button>
      <button className="btn-delete"> <FaTrash/> </button>
      </td>
    </tr>
     <tr>
      <td><input type="checkbox" /></td>
      <td>databse oumation </td>
      <td>1/2/2025</td>
      <td>2/3/2025</td>
      <td className="priority-low">low</td>
      <td><button className="btn-edit"> <FaEdit/> </button>
      <button className="btn-delete"> <FaTrash/> </button>
      </td>
    </tr>
  </tbody>
</table>
       </div>
  )
}

export default CurrentTasks
