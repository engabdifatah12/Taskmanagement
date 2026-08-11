import CurrentTasks from "./components/currentTasks"
function App() {
  return (
    <div className="container"><h1>
      Task managements </h1>
      <div className="main-content">
       {/* current task */}
       <CurrentTasks />
       
       {/* add new task */}

      </div>
   </div>
  )
}

export default App