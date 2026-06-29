import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, deleteTask } from "./feature/taskSlice";
import "./index.css";

function App() {
  const [task, setTask] = useState("");
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  function add() {
    if (task === "") return;

    dispatch(
      addTask({
        id: Date.now(),
        name: task,
      })
    );

    setTask("");
  }

  return (
    <div className="container">
      <h2>Task Manager</h2>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={add}>Add Task</button>

      <hr />

      {tasks.map((item) => (
        <div key={item.id}>
          <p>{item.name}</p>
          <button onClick={() => dispatch(deleteTask(item.id))}>
            Delete
          </button>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;