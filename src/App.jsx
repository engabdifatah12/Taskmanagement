
import CurrentTasks from "./components/currentTasks"
import AddEitTask from "./components/AddEitTasks"
import CompletedTask from "./components/CompletetTask"
import { useState } from "react"
import ThemeToggle from "./components/ThemeToggle"
import TaskSearch from "./components/TaskSearch"

function App() {
  // Live search string used to filter tasks in both lists. `TaskSearch` updates this.
  const [search, setSearch] = useState('')

  return (
    // Container no longer needs theme prop; ThemeToggle manages theme globally.
    <div className={`container`}>
      <header style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20}}>
        <h1>Task managements</h1>
        <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
          {/* TaskSearch: controlled search input component that updates `search` in App */}
          <TaskSearch onSearch={setSearch} />
          {/* ThemeToggle: handles theme state and persistence internally */}
          <ThemeToggle />
        </div>
      </header>
      <div className="main-content">
        <CurrentTasks search={search} />
        <AddEitTask />
      </div>
      <CompletedTask search={search} />
    </div>
  )
}

export default App