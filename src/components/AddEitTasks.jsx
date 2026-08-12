const AddEitTask = () => {
  return (
    <div className="task-form">
      <h2>Add new Task</h2>
      <form>
        <div className="form-group">
        <label>Task:</label>
        <input type="text" required />
        </div>
         <div className="form-group">
        <label>priority:</label>
        <select required>
          <option value="high">high</option>
          <option value="medium">madium</option>
          <option value="low">low</option>
        </select>
        </div>
        <div className="form-group">
        <label>Dou Date</label>
        <input type="date"  required/>
        </div>
        <button type="submit">Add Task</button>
      </form>
    </div>
  )
}

export default AddEitTask