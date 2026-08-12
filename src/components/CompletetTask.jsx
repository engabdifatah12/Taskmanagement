import React from 'react'

const CompletedTask = () => {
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
            <tr>
                <td>
                    <input type="checkbox" />
                </td>
                <td>fix errors module</td>
                <td>13/3/2025</td>
                <td  className="priority-high">high</td>
            </tr>
        </tbody>
      </table>
       
    </div>
  )
}

export default CompletedTask