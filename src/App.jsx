
import CurrentTasks from "./components/currentTasks"
import AddEitTask from "./components/AddEitTasks"
function App() {
  return (
    <div className="container"><h1>
      Task managements </h1>
      <div className="main-content">
      
       <CurrentTasks />
       <AddEitTask/>
       

      </div>
   </div>
  )
}

export default App