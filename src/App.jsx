
import CurrentTasks from "./components/currentTasks"
import AddEitTask from "./components/AddEitTasks"
import CompletedTask from "./components/CompletetTask"


function App() {
  return (
    <div className="container"><h1>
      Task managements </h1>
      <div className="main-content">

        <CurrentTasks />
        <AddEitTask />
        
      </div>
      {/* completed task */}
      <CompletedTask />
    </div>
  )
}

export default App