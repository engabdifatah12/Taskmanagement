import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";

// Redux slice for tasks.
// - Provides async thunks to talk to the json-server backend.
// - Provides small local reducers used for optimistic UI updates (instant feedback).
// - Keeps a simple `editingTask` state so the Add/Edit form can load and save edits.
// The comments in this file explain why each thunk/reducer exists and how it is used.

// CRUD CREATE READ UPDATE AND DELETE

// get tasks
 export const fetchTasks = createAsyncThunk("task/fetchTasks",async()=>{
const res = await fetch("http://localhost:5000/tasks");
return res.json();
});
export const updateTask = createAsyncThunk("task/updateTask", async ({id, updates}) => {
    const res = await fetch(`http://localhost:5000/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
    });
    return res.json();
});
// `createTask` posts a new task to the backend. We perform an optimistic client-side
// insert before the server responds (addTaskLocal). When the server returns the created
// task (with an id), createTask.fulfilled will replace the temporary item.
export const createTask = createAsyncThunk("task/createTask", async (task) => {
    const res = await fetch(`http://localhost:5000/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task),
    });
    return res.json();
});

export const deleteTask = createAsyncThunk("task/deleteTask", async (id) => {
    await fetch(`http://localhost:5000/tasks/${id}`, { method: 'DELETE' });
    return id;
});
const initialState ={
    tasks:[],
    status:"idle",
    error:null,
    // `editingTask` is used to populate the Add/Edit form when user clicks Edit.
    // It is set with `setEditingTask(task)` and cleared with `clearEditingTask()`.
    editingTask: null,

}
    export const taskSlice = createSlice({
        name:"tasks",
        initialState,
        reducers: {
            // Optimistic toggle of a task's completed state.
            // This updates the local copy immediately so the UI moves the task
            // between Current and Completed lists without waiting for the network.
            toggleTaskLocal: (state, action) => {
                const { id, completed } = action.payload;
                const t = state.tasks.find((x) => x.id === id);
                if (!t) return;
                if (completed) {
                    t.status = 'Completed';
                    t.completedAt = new Date().toISOString();
                } else {
                    t.status = 'Pending';
                    t.completedAt = '';
                }
            },
            // Optimistic add: insert a client-side task (usually with a temporary id)
            // so the UI shows the new task immediately. The server response will
            // later replace the temp item with the authoritative object.
            addTaskLocal: (state, action) => {
                state.tasks.unshift(action.payload);
            },
            removeTaskLocal: (state, action) => {
                // Remove immediately on confirmation; server later confirms deletion.
                state.tasks = state.tasks.filter((t) => t.id !== action.payload);
            },
            editTaskLocal: (state, action) => {
                // Optimistically apply edits to the local task so the change appears instantly.
                const { id, updates } = action.payload;
                const t = state.tasks.find((x) => x.id === id);
                if (!t) return;
                Object.assign(t, updates);
            },
                        // Put a task into editing state so the Add/Edit form can load it.
                        setEditingTask: (state, action) => {
                            state.editingTask = action.payload || null;
                        },
                        // Clear the editing task (used after save or cancel).
                        clearEditingTask: (state) => {
                            state.editingTask = null;
                        },
        },
        extraReducers:(builder)=>{
        builder.addCase(fetchTasks.pending, (state)=>{
                state.status='loading',state.error=null
        }).addCase(fetchTasks.fulfilled,(state,action)=>{
                state.status = 'success',
                state.error=null
                state.tasks=action.payload
        }).addCase(fetchTasks.rejected,(state,action)=>{
                state.status="failure",state.error=action.error.message
        })
        .addCase(updateTask.fulfilled, (state, action) => {
            // When server returns an updated task, use it to replace the local copy.
            const updated = action.payload;
            const idx = state.tasks.findIndex((t) => t.id === updated.id);
            if (idx >= 0) state.tasks[idx] = updated;
        }).addCase(updateTask.rejected, (state, action) => {
            state.error = action.error.message;
                }).addCase(createTask.fulfilled, (state, action) => {
                    // Server returns created task. If a temporary client id was used, replace it
                    // so we don't have a duplicate. Otherwise, prepend the server task.
                    const serverTask = action.payload;
                    const clientTempId = serverTask.clientTempId;
                    if (clientTempId) {
                        const idx = state.tasks.findIndex((t) => t.id === clientTempId || t.clientTempId === clientTempId);
                        if (idx >= 0) state.tasks[idx] = serverTask;
                        else state.tasks.unshift(serverTask);
                    } else {
                        state.tasks.unshift(serverTask);
                    }
                    // If the created task was being edited client-side (temp id), update editingTask.
                    if (state.editingTask && state.editingTask.clientTempId === serverTask.clientTempId) {
                        state.editingTask = serverTask;
                    }
                }).addCase(createTask.rejected, (state, action) => {
                    state.error = action.error.message;
                }).addCase(deleteTask.fulfilled, (state, action) => {
                    const id = action.payload;
                    state.tasks = state.tasks.filter((t) => t.id !== id);
                    // If the deleted task was open in the editor, clear it.
                    if (state.editingTask && state.editingTask.id === id) state.editingTask = null;
                }).addCase(deleteTask.rejected, (state, action) => {
                    state.error = action.error.message;
                });
        },
});
export const { toggleTaskLocal, addTaskLocal, removeTaskLocal, editTaskLocal, setEditingTask, clearEditingTask } = taskSlice.actions;
export default taskSlice.reducer;